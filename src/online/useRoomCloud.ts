import { useCallback, useEffect, useRef, useState } from 'react';
import mqtt, { type IClientOptions, type MqttClient } from 'mqtt';
import type { OnlinePlayerId } from './types';
import type { RoomApi } from './roomApi';
import type { ConnectionStatus, RoomState, YouState } from './types';
import {
  CODE_LENGTH,
  applyHostAction,
  createHostRoom,
  generateRoomCode,
  getOrCreateClientId,
  isAllowedUniverse,
  isValidCode,
  normalizeCode,
  parseJsonObject,
  parseRoomState,
  parseYouState,
  publicRoom,
  randomToken,
  readCloudSession,
  readHostRoom,
  readInitialCloudUi,
  saveCloudSession,
  saveHostRoom,
  stateMessage,
  toGuestTopic,
  upTopic,
  type CloudRole,
  type CloudSession,
  type GuestUpMessage,
  type HostAction,
  type HostActionType,
  type HostOutcome,
  type HostRoom,
} from './cloudLogic';

export type { RoomApi } from './roomApi';

/**
 * Облачный транспорт комнаты: публичный MQTT-брокер поверх WebSocket.
 * Сервер не нужен — статическая сборка (GitHub Pages) работает у двух игроков из разных сетей.
 *
 * Роли: создатель комнаты — host (p1, авторитетное состояние), второй игрок — guest (p2).
 * Топики: `kto-ya/v3/r/<code>/up` (гость → хост) и `kto-ya/v3/r/<code>/to/<guestClientId>` (хост → гость).
 */

// HiveMQ первым: он сохраняет retained-сообщения (state и roomClosed для офлайн-гостя),
// EMQX — запасной (живая доставка работает и без retain).
const BROKER_URLS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'] as const;
const MQTT_CONNECT_TIMEOUT_MS = 8000;
/** Чуть больше connectTimeout mqtt.js: если брокер «завис» без события error, всё равно пробуем запасной. */
const BROKER_ATTEMPT_TIMEOUT_MS = 8500;
const MQTT_KEEPALIVE_SEC = 25;
const MQTT_RECONNECT_PERIOD_MS = 1500;

const JOIN_TIMEOUT_MS = 12000;
const PING_INTERVAL_MS = 1000;
/** Если хост не отвечал дольше — локально помечаем p1 отключённым (до следующего state). */
const HOST_SILENCE_LIMIT_MS = 8000;

const ERR_BROKERS_DOWN = 'Не удалось подключиться к облачному серверу. Проверь интернет и попробуй ещё раз.';
const ERR_BAD_CODE = 'Код комнаты состоит из 4 символов. Проверь код на первом устройстве.';
const ERR_ROOM_NOT_FOUND = 'Комната не найдена или создатель не в сети.';
const ERR_BAD_UNIVERSE = 'Неизвестная вселенная.';
const GUEST_LEFT_MESSAGE = 'Игрок 2 покинул комнату.';
const HOST_LEFT_MESSAGE = 'Игрок 1 покинул комнату.';
const DEFAULT_ROOM_CLOSED_MESSAGE = 'Комната закрыта.';

/* ----------------------- MQTT-соединение с failover ----------------------- */

interface CloudConnectionHandlers {
  /** Успешный CONNACK (первый и каждый реконнект). */
  onConnect: (conn: CloudConnection) => void;
  /** Связь потеряна после успешного подключения (mqtt.js переподключается сам). */
  onDisconnect: (conn: CloudConnection) => void;
  /** Ни один брокер так и не ответил до первого connect. */
  onFail: (conn: CloudConnection) => void;
  onMessage: (conn: CloudConnection, topic: string, payload: string) => void;
}

interface PublishOptions {
  retain?: boolean;
}

/**
 * Одно логическое подключение к облаку: пробует основной брокер, при неудаче до первого connect —
 * запасной. После успешного connect переподключениями занимается сам mqtt.js (reconnectPeriod).
 */
class CloudConnection {
  private readonly handlers: CloudConnectionHandlers;
  private readonly will: { topic: string; payload: string } | null;
  private readonly clientId: string;
  private index = 0;
  private client: MqttClient | null = null;
  private detach: (() => void) | null = null;
  private attemptTimer: ReturnType<typeof setTimeout> | null = null;
  private closed = false;

  constructor(role: CloudRole, will: { topic: string; payload: string } | null, handlers: CloudConnectionHandlers) {
    this.will = will;
    this.handlers = handlers;
    this.clientId = `kto_${role}_${randomToken()}`;
    this.open(0);
  }

  get mqttClient(): MqttClient | null {
    return this.client;
  }

  get connected(): boolean {
    return !this.closed && Boolean(this.client?.connected);
  }

  publish(topic: string, payload: string, options: PublishOptions = {}): boolean {
    if (!this.connected || !this.client) return false;
    try {
      this.client.publish(topic, payload, { qos: 0, retain: Boolean(options.retain) });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Закрыть соединение. force=true — немедленно (LWT гостя сработает на брокере).
   * force=false — штатно (DISCONNECT после уже поставленных в очередь publish).
   */
  close(force = true): void {
    if (this.closed) return;
    this.closed = true;
    this.clearAttemptTimer();
    const detach = this.detach;
    this.detach = null;
    if (detach) detach();
    const client = this.client;
    this.client = null;
    if (!client) return;
    // end(false) при живом соединении шлёт DISCONNECT после уже записанных пакетов;
    // если соединения уже нет — корректно завершиться можно только принудительно.
    try {
      client.end(force || !client.connected);
    } catch {
      // ignore
    }
  }

  private open(index: number): void {
    if (this.closed) return;
    this.index = index;
    const url = BROKER_URLS[index];
    if (!url) return;
    const options: IClientOptions = {
      clientId: this.clientId,
      clean: true,
      keepalive: MQTT_KEEPALIVE_SEC,
      reconnectPeriod: MQTT_RECONNECT_PERIOD_MS,
      connectTimeout: MQTT_CONNECT_TIMEOUT_MS,
    };
    if (this.will) {
      options.will = { topic: this.will.topic, payload: this.will.payload, qos: 0, retain: false };
    }

    let client: MqttClient;
    try {
      client = mqtt.connect(url, options);
    } catch {
      this.failover(index);
      return;
    }
    this.client = client;

    let connectedOnce = false;
    const isCurrent = () => !this.closed && this.client === client;

    const handleConnect = () => {
      if (!isCurrent()) return;
      connectedOnce = true;
      this.clearAttemptTimer();
      this.handlers.onConnect(this);
    };
    const handleMessage = (topic: string, payload: Uint8Array) => {
      if (!isCurrent()) return;
      this.handlers.onMessage(this, topic, payload.toString());
    };
    const handleDisconnect = () => {
      if (!isCurrent() || !connectedOnce) return;
      this.handlers.onDisconnect(this);
    };
    const handleError = () => {
      if (!isCurrent()) return;
      // Ошибка до первого подключения — сразу пробуем запасной брокер.
      // После подключения это обычные обрывы: mqtt.js переподключится сам.
      if (!connectedOnce) this.failover(index);
    };

    client.on('connect', handleConnect);
    client.on('message', handleMessage);
    client.on('reconnect', handleDisconnect);
    client.on('offline', handleDisconnect);
    client.on('close', handleDisconnect);
    client.on('error', handleError);

    // Важно снимать только свои слушатели: у mqtt.js есть внутренние на 'connect'/'close'.
    this.detach = () => {
      client.removeListener('connect', handleConnect);
      client.removeListener('message', handleMessage);
      client.removeListener('reconnect', handleDisconnect);
      client.removeListener('offline', handleDisconnect);
      client.removeListener('close', handleDisconnect);
      client.removeListener('error', handleError);
    };

    this.attemptTimer = setTimeout(() => {
      if (!isCurrent() || connectedOnce) return;
      this.failover(index);
    }, BROKER_ATTEMPT_TIMEOUT_MS);
  }

  private failover(index: number): void {
    if (this.closed || index !== this.index) return;
    this.killCurrent();
    const next = index + 1;
    if (next < BROKER_URLS.length) {
      this.open(next);
      return;
    }
    this.closed = true;
    this.handlers.onFail(this);
  }

  private killCurrent(): void {
    this.clearAttemptTimer();
    const detach = this.detach;
    this.detach = null;
    if (detach) detach();
    const client = this.client;
    this.client = null;
    if (!client) return;
    try {
      client.end(true);
    } catch {
      // ignore
    }
  }

  private clearAttemptTimer(): void {
    if (this.attemptTimer !== null) {
      clearTimeout(this.attemptTimer);
      this.attemptTimer = null;
    }
  }
}

/* ------------------------------ Движок хука ------------------------------- */

interface EngineCallbacks {
  clientId: string;
  setStatus: (value: ConnectionStatus) => void;
  setRoom: (value: RoomState | null) => void;
  setYou: (value: YouState | null) => void;
  setError: (value: string | null) => void;
  setNotice: (value: string | null) => void;
  setRestoring: (value: boolean) => void;
}

interface CloudEngine {
  start: () => void;
  dispose: () => void;
  createRoom: (universeId: string) => void;
  joinRoom: (rawCode: string) => void;
  setUniverse: (universeId: string) => void;
  toggleReady: (ready: boolean) => void;
  pickSecret: (secretId: string) => void;
  declareWin: () => void;
  rematch: () => void;
  leaveRoom: () => void;
}

type LocalActionExtra = Partial<Pick<HostAction, 'universeId' | 'ready' | 'secretId'>>;

function createCloudEngine(cb: EngineCallbacks): CloudEngine {
  const { clientId, setStatus, setRoom, setYou, setError, setNotice, setRestoring } = cb;

  let disposed = true;
  let role: CloudRole | null = null;
  let session: CloudSession | null = null;

  let hostRoom: HostRoom | null = null;

  let guestJoined = false;
  let guestRoom: RoomState | null = null;
  let guestConnId = '';
  let lastHostSeen = 0;

  let conn: CloudConnection | null = null;
  let joinTimer: ReturnType<typeof setTimeout> | null = null;
  let pingTimer: ReturnType<typeof setInterval> | null = null;

  const alive = (c: CloudConnection): boolean => !disposed && c === conn;

  /* ----------------------------- Таймеры -------------------------------- */

  function clearJoinTimer(): void {
    if (joinTimer !== null) {
      clearTimeout(joinTimer);
      joinTimer = null;
    }
  }

  function stopPing(): void {
    if (pingTimer !== null) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
  }

  function dropConnection(graceful = false): void {
    clearJoinTimer();
    stopPing();
    const current = conn;
    conn = null;
    guestConnId = '';
    if (current) current.close(!graceful);
  }

  function wipeLocalState(): void {
    role = null;
    session = null;
    hostRoom = null;
    guestJoined = false;
    guestRoom = null;
    lastHostSeen = 0;
    saveCloudSession(null);
    saveHostRoom(null);
  }

  /** Вернуться на Home с ошибкой/уведомлением, оборвав соединение и очистив сессию. */
  function goHome(errorMessage: string | null, noticeMessage: string | null = null, graceful = false): void {
    dropConnection(graceful);
    wipeLocalState();
    setRoom(null);
    setYou(null);
    setRestoring(false);
    setStatus('connected');
    setError(errorMessage);
    setNotice(noticeMessage);
  }

  /* --------------------------- Хост (p1) -------------------------------- */

  function renderHostRoom(): void {
    const room = hostRoom;
    if (!room) return;
    room.updatedAt = Date.now();
    saveHostRoom(room);
    setRoom(publicRoom(room));
    setYou({ playerId: 'p1', secretId: room.players.p1.secretId });
  }

  function publishJson(topic: string, payload: unknown, retain: boolean): boolean {
    if (!conn) return false;
    return conn.publish(topic, JSON.stringify(payload), { retain });
  }

  /** Опубликовать гостю актуальный state (retain=true — чтобы пережил перезагрузку/обрыв гостя). */
  function publishHostState(retain: boolean): void {
    const room = hostRoom;
    const p2 = room?.players.p2;
    if (!room || !p2) return;
    publishJson(toGuestTopic(room.code, p2.clientId), stateMessage(room, 'p2'), retain);
  }

  function publishGuestError(targetClientId: string, code: string, message: string): void {
    const room = hostRoom;
    if (!room || !targetClientId) return;
    publishJson(toGuestTopic(room.code, targetClientId), { type: 'error', code, message }, false);
  }

  function handleHostConnect(c: CloudConnection): void {
    if (!alive(c) || role !== 'host' || !hostRoom) return;
    setStatus('connected');
    const client = c.mqttClient;
    if (!client) return;
    const code = hostRoom.code;
    // clean-сессия: после каждого (пере)подключения подписываемся заново и повторяем state.
    client.subscribe(upTopic(code), { qos: 0 }, (err) => {
      if (err || !alive(c) || !hostRoom || hostRoom.code !== code) return;
      publishHostState(true);
    });
  }

  function handleHostDisconnect(c: CloudConnection): void {
    if (!alive(c) || !hostRoom) return;
    setStatus('reconnecting');
  }

  function closeHostRoom(closed: { by: OnlinePlayerId; notifyGuest: boolean }): void {
    const room = hostRoom;
    const p2 = room?.players.p2 ?? null;
    if (closed.by === 'p1' && room && p2) {
      // Хост уходит: retained roomClosed заменит retained state на личном топике гостя.
      // Гость получит его сразу (если онлайн) или при следующем входе/восстановлении.
      if (conn && conn.connected) {
        conn.publish(
          toGuestTopic(room.code, p2.clientId),
          JSON.stringify({ type: 'roomClosed', code: room.code, message: HOST_LEFT_MESSAGE }),
          { retain: true },
        );
        // Штатное завершение: PUBLISH уходит раньше DISCONNECT и не теряется.
        dropConnection(true);
      } else {
        dropConnection();
      }
      goHome(null);
      return;
    }
    // Гость покинул комнату: закрываемся локально, roomClosed ему не шлём.
    goHome(null, closed.by === 'p2' ? GUEST_LEFT_MESSAGE : null);
  }

  function handleHostOutcome(outcome: HostOutcome): void {
    const current = hostRoom;
    if (!current) return;

    if (outcome.error) {
      const { clientId: target, code, message } = outcome.error;
      if (target && target === current.players.p1.clientId) setError(message);
      else if (target) publishGuestError(target, code, message);
    }

    if (outcome.closed) {
      closeHostRoom(outcome.closed);
      return;
    }

    if (outcome.notice) setNotice(outcome.notice);

    if (outcome.room) {
      hostRoom = outcome.room;
      if (outcome.changed) {
        renderHostRoom();
        publishHostState(true);
      }
      if (outcome.replyTo) publishHostState(false);
    }
  }

  function startHostConnection(): void {
    dropConnection();
    setStatus('connecting');
    const c = new CloudConnection('host', null, {
      onConnect: handleHostConnect,
      onDisconnect: handleHostDisconnect,
      onFail: handleBrokerFail,
      onMessage: handleHostMessage,
    });
    conn = c;
  }

  function handleHostMessage(c: CloudConnection, topic: string, payload: string): void {
    const current = hostRoom;
    if (!alive(c) || role !== 'host' || !current) return;
    if (topic !== upTopic(current.code)) return;
    const msg = parseJsonObject(payload);
    if (!msg || typeof msg.type !== 'string') return;

    const fromClientId = typeof msg.clientId === 'string' ? msg.clientId : '';
    const fromConnId = typeof msg.connId === 'string' ? msg.connId : undefined;

    switch (msg.type) {
      case 'joinRoom': {
        const outcome = applyHostAction(current, {
          type: 'joinRoom',
          origin: 'guest',
          clientId: fromClientId,
          connId: fromConnId,
        });
        if (outcome.changed && fromClientId) {
          // Снимаем возможный устаревший retained roomClosed/state на личном топике гостя.
          publishJson(toGuestTopic(current.code, fromClientId), '', true);
        }
        handleHostOutcome(outcome);
        return;
      }
      case 'ping':
      case 'guestGone':
        handleHostOutcome(applyHostAction(current, { type: msg.type, origin: 'guest', clientId: fromClientId, connId: fromConnId }));
        return;
      case 'setUniverse':
        handleHostOutcome(
          applyHostAction(current, {
            type: 'setUniverse',
            origin: 'guest',
            clientId: fromClientId,
            connId: fromConnId,
            universeId: msg.universeId,
          }),
        );
        return;
      case 'toggleReady':
        handleHostOutcome(
          applyHostAction(current, {
            type: 'toggleReady',
            origin: 'guest',
            clientId: fromClientId,
            connId: fromConnId,
            ready: msg.ready,
          }),
        );
        return;
      case 'pickSecret':
        handleHostOutcome(
          applyHostAction(current, {
            type: 'pickSecret',
            origin: 'guest',
            clientId: fromClientId,
            connId: fromConnId,
            secretId: msg.secretId,
          }),
        );
        return;
      case 'declareWin':
      case 'rematch':
      case 'leaveRoom':
        handleHostOutcome(
          applyHostAction(current, { type: msg.type, origin: 'guest', clientId: fromClientId, connId: fromConnId }),
        );
        return;
      default:
        // Неизвестные/чужие сообщения игнорируем.
        return;
    }
  }

  function dispatchHostAction(type: HostActionType, extra: LocalActionExtra = {}): void {
    if (disposed || role !== 'host' || !hostRoom) return;
    handleHostOutcome(applyHostAction(hostRoom, { type, origin: 'host', clientId, ...extra }));
  }

  function hostCreateRoom(universeId: string): void {
    if (!isAllowedUniverse(universeId)) {
      setError(ERR_BAD_UNIVERSE);
      return;
    }
    dropConnection();
    wipeLocalState();

    const code = generateRoomCode();
    const room = createHostRoom(code, universeId, clientId, Date.now());
    role = 'host';
    hostRoom = room;
    session = { code, role: 'host', clientId };
    saveHostRoom(room);
    saveCloudSession(session);

    setError(null);
    setNotice(null);
    setRestoring(false);
    renderHostRoom();
    startHostConnection();
  }

  /* ---------------------------- Гость (p2) ------------------------------- */

  function sendGuestAction(c: CloudConnection, payload: GuestUpMessage): void {
    if (!session || !c.connected) return;
    c.publish(upTopic(session.code), JSON.stringify(payload), { retain: false });
  }

  function armJoinTimeout(c: CloudConnection): void {
    clearJoinTimer();
    joinTimer = setTimeout(() => {
      joinTimer = null;
      if (!alive(c) || guestJoined) return;
      // Хост не ответил ни state, ни error: комнаты нет или создатель не в сети.
      goHome(ERR_ROOM_NOT_FOUND);
    }, JOIN_TIMEOUT_MS);
  }

  function refreshHostPresence(): void {
    if (!guestJoined || !guestRoom) return;
    if (Date.now() - lastHostSeen <= HOST_SILENCE_LIMIT_MS) return;
    const p1 = guestRoom.players.p1;
    if (!p1 || !p1.connected) return;
    const patched: RoomState = {
      ...guestRoom,
      players: { ...guestRoom.players, p1: { ...p1, connected: false } },
    };
    guestRoom = patched;
    setRoom(patched);
  }

  function startGuestPing(c: CloudConnection): void {
    stopPing();
    pingTimer = setInterval(() => {
      if (!alive(c)) return;
      if (!guestJoined) {
        // Хост мог ещё не успеть подписаться на up-топик после создания комнаты —
        // повторяем joinRoom, пока не получим первый state (или не истечёт joinTimeout).
        sendGuestAction(c, {
          type: 'joinRoom',
          code: session?.code ?? '',
          clientId,
          connId: guestConnId,
        });
        return;
      }
      refreshHostPresence();
      // Heartbeat: хост на каждый ping отвечает state (и заодно возвращает p2.connected=true).
      sendGuestAction(c, { type: 'ping', clientId, connId: guestConnId });
    }, PING_INTERVAL_MS);
  }

  function handleGuestConnect(c: CloudConnection): void {
    if (!alive(c) || role !== 'guest' || !session) return;
    setStatus('connected');
    const client = c.mqttClient;
    if (!client) return;
    const code = session.code;
    const guestClientId = clientId;
    client.subscribe(toGuestTopic(code, guestClientId), { qos: 0 }, (err) => {
      if (err || !alive(c) || !session || session.code !== code) return;
      sendGuestAction(c, { type: 'joinRoom', code, clientId: guestClientId, connId: guestConnId });
      startGuestPing(c);
      if (!guestJoined) armJoinTimeout(c);
    });
  }

  function handleGuestDisconnect(c: CloudConnection): void {
    if (!alive(c) || role !== 'guest') return;
    setStatus('reconnecting');
  }

  function handleGuestMessage(c: CloudConnection, topic: string, payload: string): void {
    if (!alive(c) || role !== 'guest' || !session) return;
    if (topic !== toGuestTopic(session.code, clientId)) return;
    const msg = parseJsonObject(payload);
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === 'state') {
      const nextRoom = parseRoomState(msg.room);
      const nextYou = parseYouState(msg.you);
      if (!nextRoom || !nextYou) return;
      if (!session || nextRoom.code !== session.code) return; // retained state из старой комнаты
      if (nextYou.playerId !== 'p2') return;

      guestJoined = true;
      guestRoom = nextRoom;
      lastHostSeen = Date.now();
      clearJoinTimer();
      saveCloudSession(session);
      setRoom(nextRoom);
      setYou(nextYou);
      setError(null);
      setNotice(null);
      setRestoring(false);
      return;
    }

    if (msg.type === 'error') {
      const message = typeof msg.message === 'string' && msg.message ? msg.message : 'Что-то пошло не так.';
      if (!guestJoined) {
        // Ошибка входа (ROOM_FULL, ROOM_NOT_FOUND, BAD_CLIENT…): на Home с понятным текстом.
        goHome(message);
      } else {
        setRestoring(false);
        setError(message);
      }
      return;
    }

    if (msg.type === 'roomClosed') {
      const closedCode = typeof msg.code === 'string' ? msg.code : '';
      if (closedCode && closedCode !== session.code) return; // закрытие другой (старой) комнаты
      const message = typeof msg.message === 'string' && msg.message ? msg.message : DEFAULT_ROOM_CLOSED_MESSAGE;
      // Снимаем retained roomClosed со своего топика и штатно закрываем соединение,
      // чтобы сообщение не «встретило» нас при следующем входе в комнату.
      if (c.connected) c.publish(toGuestTopic(session.code, clientId), '', { retain: true });
      goHome(null, message, true);
    }
  }

  function startGuestConnection(code: string, restoring: boolean): void {
    dropConnection();
    wipeLocalState();

    role = 'guest';
    session = { code, role: 'guest', clientId };
    guestJoined = false;
    guestRoom = null;
    lastHostSeen = 0;
    saveCloudSession(session);

    setRoom(null);
    setYou(null);
    setError(null);
    setNotice(null);
    setRestoring(restoring);
    setStatus('connecting');

    const newConnId = `${randomToken()}${randomToken()}`;
    guestConnId = newConnId;
    // LWT: если вкладка гостя закроется/пропадёт сеть без leaveRoom, брокер сам сообщит хосту.
    const will = {
      topic: upTopic(code),
      payload: JSON.stringify({ type: 'guestGone', clientId, connId: newConnId } satisfies GuestUpMessage),
    };
    const c = new CloudConnection('guest', will, {
      onConnect: handleGuestConnect,
      onDisconnect: handleGuestDisconnect,
      onFail: handleBrokerFail,
      onMessage: handleGuestMessage,
    });
    conn = c;
  }

  /* --------------------------- Общий failover ---------------------------- */

  function handleBrokerFail(c: CloudConnection): void {
    if (disposed || c !== conn) return;
    goHome(ERR_BROKERS_DOWN);
  }

  /* ------------------------------ Lifecycle ------------------------------ */

  function start(): void {
    disposed = false;
    const storedSession = readCloudSession();

    if (!storedSession || storedSession.clientId !== clientId) {
      // Сессии нет (или она от другого clientId) — Home с активными кнопками, MQTT не создаём.
      saveCloudSession(null);
      saveHostRoom(null);
      setStatus('connected');
      setRestoring(false);
      setRoom(null);
      setYou(null);
      return;
    }

    if (storedSession.role === 'host') {
      const storedRoom = readHostRoom();
      if (!storedRoom || storedRoom.code !== storedSession.code || storedRoom.players.p1.clientId !== clientId) {
        saveCloudSession(null);
        saveHostRoom(null);
        setStatus('connected');
        setRestoring(false);
        setRoom(null);
        setYou(null);
        return;
      }
      role = 'host';
      session = { code: storedRoom.code, role: 'host', clientId };
      hostRoom = storedRoom;
      hostRoom.players.p1.connected = true;
      guestJoined = false;
      guestRoom = null;
      lastHostSeen = 0;
      saveCloudSession(session);
      setError(null);
      setNotice(null);
      setRestoring(false);
      renderHostRoom();
      startHostConnection();
      return;
    }

    // Гость: показываем экран восстановления, переподключаемся и заново входим в комнату.
    startGuestConnection(storedSession.code, true);
  }

  function dispose(): void {
    disposed = true;
    // sessionStorage не трогаем: сессия и host-room должны пережить размонтирование/перезагрузку.
    dropConnection();
  }

  /* --------------------------- Публичные методы -------------------------- */

  function createRoom(universeId: string): void {
    if (disposed) return;
    hostCreateRoom(universeId);
  }

  function joinRoom(rawCode: string): void {
    if (disposed) return;
    const code = normalizeCode(rawCode);
    if (code.length !== CODE_LENGTH || !isValidCode(code)) {
      setError(ERR_BAD_CODE);
      return;
    }
    startGuestConnection(code, false);
  }

  function setUniverse(universeId: string): void {
    // Гость отправит действие хосту; хост ответит error FORBIDDEN (покажется в error).
    if (role === 'guest') {
      const c = conn;
      if (c && c.connected) sendGuestAction(c, { type: 'setUniverse', clientId, connId: guestConnId, universeId });
      return;
    }
    dispatchHostAction('setUniverse', { universeId });
  }

  function toggleReady(ready: boolean): void {
    if (role === 'guest') {
      const c = conn;
      if (c && c.connected) sendGuestAction(c, { type: 'toggleReady', clientId, connId: guestConnId, ready: Boolean(ready) });
      return;
    }
    dispatchHostAction('toggleReady', { ready: Boolean(ready) });
  }

  function pickSecret(secretId: string): void {
    if (role === 'guest') {
      const c = conn;
      if (c && c.connected) sendGuestAction(c, { type: 'pickSecret', clientId, connId: guestConnId, secretId });
      return;
    }
    dispatchHostAction('pickSecret', { secretId });
  }

  function declareWin(): void {
    if (role === 'guest') {
      const c = conn;
      if (c && c.connected) sendGuestAction(c, { type: 'declareWin', clientId, connId: guestConnId });
      return;
    }
    dispatchHostAction('declareWin');
  }

  function rematch(): void {
    if (role === 'guest') {
      const c = conn;
      if (c && c.connected) sendGuestAction(c, { type: 'rematch', clientId, connId: guestConnId });
      return;
    }
    dispatchHostAction('rematch');
  }

  function leaveRoom(): void {
    if (disposed) return;
    if (role === 'host') {
      if (hostRoom) dispatchHostAction('leaveRoom');
      return;
    }
    if (role !== 'guest') return;
    const c = conn;
    if (c && c.connected && session) {
      // Штатный уход: leaveRoom уходит брокеру, затем DISCONNECT (LWT не срабатывает).
      sendGuestAction(c, { type: 'leaveRoom', clientId, connId: guestConnId });
      goHome(null, null, true);
      return;
    }
    goHome(null);
  }

  return { start, dispose, createRoom, joinRoom, setUniverse, toggleReady, pickSecret, declareWin, rematch, leaveRoom };
}

/* --------------------------------- Хук ----------------------------------- */

export function useRoomCloud(): RoomApi {
  const clientIdRef = useRef('');
  if (!clientIdRef.current) clientIdRef.current = getOrCreateClientId();

  // Синхронный снимок для первого рендера: host сразу видит свою комнату, guest — экран восстановления.
  const initialRef = useRef<ReturnType<typeof readInitialCloudUi> | null>(null);
  if (!initialRef.current) initialRef.current = readInitialCloudUi(clientIdRef.current);
  const initial = initialRef.current;

  const [status, setStatus] = useState<ConnectionStatus>(initial.status);
  const [room, setRoom] = useState<RoomState | null>(initial.room);
  const [you, setYou] = useState<YouState | null>(initial.you);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [restoring, setRestoring] = useState<boolean>(initial.restoring);

  const engineRef = useRef<CloudEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = createCloudEngine({
      clientId: clientIdRef.current,
      setStatus,
      setRoom,
      setYou,
      setError,
      setNotice,
      setRestoring,
    });
  }
  const engine = engineRef.current;

  // MQTT-клиент создаётся лениво: только при createRoom/joinRoom или восстановлении сессии.
  useEffect(() => {
    engine.start();
    return () => engine.dispose();
  }, [engine]);

  const createRoom = useCallback((universeId: string) => engine.createRoom(universeId), [engine]);
  const joinRoom = useCallback((code: string) => engine.joinRoom(code), [engine]);
  const setUniverse = useCallback((universeId: string) => engine.setUniverse(universeId), [engine]);
  const toggleReady = useCallback((ready: boolean) => engine.toggleReady(ready), [engine]);
  const pickSecret = useCallback((secretId: string) => engine.pickSecret(secretId), [engine]);
  const declareWin = useCallback(() => engine.declareWin(), [engine]);
  const rematch = useCallback(() => engine.rematch(), [engine]);
  const leaveRoom = useCallback(() => engine.leaveRoom(), [engine]);
  const dismissError = useCallback(() => setError(null), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  return {
    status,
    room,
    you,
    error,
    notice,
    restoring,
    createRoom,
    joinRoom,
    setUniverse,
    toggleReady,
    pickSecret,
    declareWin,
    rematch,
    leaveRoom,
    dismissError,
    dismissNotice,
  };
}
