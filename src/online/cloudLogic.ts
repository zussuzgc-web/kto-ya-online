import type {
  ConnectionStatus,
  OnlinePlayerId,
  RoomPhase,
  RoomPlayer,
  RoomState,
  YouState,
} from './types';

/**
 * Чистая логика облачного транспорта (MQTT-over-WebSocket, публичные брокеры).
 *
 * Модель — host-authoritative: создатель комнаты (p1) держит состояние у себя
 * и обрабатывает действия гостя (p2) так же, как это делал server.mjs.
 * Здесь нет ни React, ни MQTT — только протокол, редьюсер комнаты и storage.
 */

export const CLOUD_TOPIC_ROOT = 'kto-ya/v3/r';
export const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 4;

export const ALLOWED_UNIVERSE_IDS: readonly string[] = [
  'brawl',
  'marvel',
  'dc',
  'harry-potter',
  'minecraft',
  'star-wars',
];
const ALLOWED_UNIVERSE_SET: ReadonlySet<string> = new Set(ALLOWED_UNIVERSE_IDS);

export function isAllowedUniverse(value: unknown): value is string {
  return typeof value === 'string' && ALLOWED_UNIVERSE_SET.has(value);
}

/** Ключи sessionStorage. CLIENT_ID совпадает с WebSocket-версией (useRoom.ts). */
export const CLIENT_ID_STORAGE_KEY = 'kto-ya-online-client-id';
export const CLOUD_SESSION_STORAGE_KEY = 'kto-ya-cloud-session';
export const HOST_ROOM_STORAGE_KEY = 'kto-ya-cloud-host-room';

const PLAYER_IDS: readonly OnlinePlayerId[] = ['p1', 'p2'];
const ROOM_PHASES: readonly RoomPhase[] = ['lobby', 'pick', 'play', 'finished'];

/* ------------------------------ Протокол --------------------------------- */

export function upTopic(code: string): string {
  return `${CLOUD_TOPIC_ROOT}/${code}/up`;
}

export function toGuestTopic(code: string, guestClientId: string): string {
  return `${CLOUD_TOPIC_ROOT}/${code}/to/${guestClientId}`;
}

export interface StateMessage {
  type: 'state';
  room: RoomState;
  you: YouState;
}

export interface ErrorMessage {
  type: 'error';
  code: string;
  message: string;
}

export interface RoomClosedMessage {
  type: 'roomClosed';
  message: string;
  /** Код закрытой комнаты: защищает от устаревшего retained-сообщения при входе в другую комнату. */
  code: string;
}

export type HostToGuestMessage = StateMessage | ErrorMessage | RoomClosedMessage;

/** Сообщения гостя в топик `up`. */
export type GuestUpMessage =
  | { type: 'joinRoom'; code: string; clientId: string; connId: string }
  | { type: 'ping'; clientId: string; connId: string }
  | { type: 'setUniverse'; clientId: string; connId: string; universeId: string }
  | { type: 'toggleReady'; clientId: string; connId: string; ready: boolean }
  | { type: 'pickSecret'; clientId: string; connId: string; secretId: string }
  | { type: 'declareWin'; clientId: string; connId: string }
  | { type: 'rematch'; clientId: string; connId: string }
  | { type: 'leaveRoom'; clientId: string; connId: string }
  | { type: 'guestGone'; clientId: string; connId: string };

/* ------------------------------ Утилиты ---------------------------------- */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseJsonObject(raw: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function normalizeCode(raw: string): string {
  return String(raw ?? '').trim().toUpperCase();
}

export function isValidCode(code: string): boolean {
  return /^[A-Z0-9]{4}$/.test(code);
}

/** Код комнаты: 4 символа из CODE_ALPHABET (без 0/O/1/I). */
export function generateRoomCode(random: () => number = Math.random): string {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    const index = Math.min(CODE_ALPHABET.length - 1, Math.floor(random() * CODE_ALPHABET.length));
    code += CODE_ALPHABET[Math.max(0, index)];
  }
  return code;
}

export function getOrCreateClientId(): string {
  try {
    const existing = window.sessionStorage.getItem(CLIENT_ID_STORAGE_KEY);
    if (existing && existing.length >= 6) return existing;
    const fresh =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `c-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.sessionStorage.setItem(CLIENT_ID_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return `c-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

/** Короткий случайный токен для MQTT clientId и connId. */
export function randomToken(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(2);
      crypto.getRandomValues(buf);
      return `${buf[0].toString(36)}${buf[1].toString(36)}`;
    }
  } catch {
    // ignore
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

/* ------------------------------ Сессия ----------------------------------- */

export type CloudRole = 'host' | 'guest';

export interface CloudSession {
  code: string;
  role: CloudRole;
  clientId: string;
}

export function readCloudSession(): CloudSession | null {
  try {
    const raw = window.sessionStorage.getItem(CLOUD_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    const { code, role, clientId } = parsed;
    if (typeof code !== 'string' || !isValidCode(code)) return null;
    if (role !== 'host' && role !== 'guest') return null;
    if (typeof clientId !== 'string' || !clientId) return null;
    return { code, role, clientId };
  } catch {
    return null;
  }
}

export function saveCloudSession(session: CloudSession | null): void {
  try {
    if (session) window.sessionStorage.setItem(CLOUD_SESSION_STORAGE_KEY, JSON.stringify(session));
    else window.sessionStorage.removeItem(CLOUD_SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/* --------------------------- Состояние хоста ----------------------------- */

export interface HostPlayer {
  id: OnlinePlayerId;
  name: string;
  clientId: string;
  /** Идентификатор MQTT-подключения гостя (для LWT/пингов). У p1 всегда null. */
  connId: string | null;
  connected: boolean;
  ready: boolean;
  secretReady: boolean;
  secretId: string | null;
}

export interface HostRoom {
  code: string;
  universeId: string;
  phase: RoomPhase;
  round: number;
  scores: Record<OnlinePlayerId, number>;
  winnerId: OnlinePlayerId | null;
  players: { p1: HostPlayer; p2: HostPlayer | null };
  updatedAt: number;
}

export function makeHostPlayer(
  id: OnlinePlayerId,
  name: string,
  clientId: string,
  connId: string | null = null,
): HostPlayer {
  return {
    id,
    name,
    clientId,
    connId,
    connected: true,
    ready: false,
    secretReady: false,
    secretId: null,
  };
}

export function createHostRoom(
  code: string,
  universeId: string,
  hostClientId: string,
  now: number = Date.now(),
): HostRoom {
  return {
    code,
    universeId,
    phase: 'lobby',
    round: 1,
    scores: { p1: 0, p2: 0 },
    winnerId: null,
    players: { p1: makeHostPlayer('p1', 'Игрок 1', hostClientId), p2: null },
    updatedAt: now,
  };
}

function cloneHostRoom(room: HostRoom): HostRoom {
  return {
    ...room,
    scores: { ...room.scores },
    players: {
      p1: { ...room.players.p1 },
      p2: room.players.p2 ? { ...room.players.p2 } : null,
    },
  };
}

function resetSecrets(room: HostRoom): void {
  for (const id of PLAYER_IDS) {
    const player = room.players[id];
    if (!player) continue;
    player.secretId = null;
    player.secretReady = false;
  }
}

function parseHostPlayer(raw: unknown, id: OnlinePlayerId): HostPlayer | null {
  if (!isRecord(raw)) return null;
  const { name, clientId, connId, connected, ready, secretReady, secretId } = raw;
  if (typeof name !== 'string' || typeof clientId !== 'string' || !clientId) return null;
  return {
    id,
    name,
    clientId,
    connId: typeof connId === 'string' && connId ? connId : null,
    connected: Boolean(connected),
    ready: Boolean(ready),
    secretReady: Boolean(secretReady),
    secretId: typeof secretId === 'string' && secretId ? secretId : null,
  };
}

export function readHostRoom(): HostRoom | null {
  try {
    const raw = window.sessionStorage.getItem(HOST_ROOM_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    const { code, universeId, phase, round, scores, winnerId, players } = parsed;
    if (typeof code !== 'string' || !isValidCode(code)) return null;
    if (typeof universeId !== 'string' || !isAllowedUniverse(universeId)) return null;
    if (typeof phase !== 'string' || !(ROOM_PHASES as readonly string[]).includes(phase)) return null;
    if (!isRecord(players)) return null;
    const p1 = parseHostPlayer(players.p1, 'p1');
    if (!p1) return null;
    const p2 = players.p2 == null ? null : parseHostPlayer(players.p2, 'p2');
    if (players.p2 != null && !p2) return null;
    const scoresRaw = isRecord(scores) ? scores : {};
    return {
      code,
      universeId,
      phase: phase as RoomPhase,
      round: typeof round === 'number' && Number.isFinite(round) && round >= 1 ? Math.floor(round) : 1,
      scores: {
        p1: typeof scoresRaw.p1 === 'number' && Number.isFinite(scoresRaw.p1) ? scoresRaw.p1 : 0,
        p2: typeof scoresRaw.p2 === 'number' && Number.isFinite(scoresRaw.p2) ? scoresRaw.p2 : 0,
      },
      winnerId: winnerId === 'p1' || winnerId === 'p2' ? winnerId : null,
      players: { p1, p2 },
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveHostRoom(room: HostRoom | null): void {
  try {
    if (room) window.sessionStorage.setItem(HOST_ROOM_STORAGE_KEY, JSON.stringify(room));
    else window.sessionStorage.removeItem(HOST_ROOM_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/* --------------------- Публичное состояние и гварды ---------------------- */

/** Публичное состояние комнаты: без clientId/connId, секреты раскрываются только в finished. */
export function publicRoom(room: HostRoom): RoomState {
  const players: Partial<Record<OnlinePlayerId, RoomPlayer>> = {};
  for (const id of PLAYER_IDS) {
    const player = room.players[id];
    if (!player) continue;
    players[id] = {
      id: player.id,
      name: player.name,
      connected: player.connected,
      ready: player.ready,
      secretReady: player.secretReady,
      secretId: room.phase === 'finished' ? player.secretId : null,
    };
  }
  return {
    code: room.code,
    universeId: room.universeId,
    phase: room.phase,
    round: room.round,
    scores: { ...room.scores },
    winnerId: room.winnerId,
    hostId: 'p1',
    players,
  };
}

/** `you.secretId` всегда несёт собственный секрет игрока (даже пока фаза не finished). */
export function stateMessage(room: HostRoom, playerId: OnlinePlayerId): StateMessage {
  return {
    type: 'state',
    room: publicRoom(room),
    you: {
      playerId,
      secretId: room.players[playerId]?.secretId ?? null,
    },
  };
}

function parseRoomPlayer(raw: unknown, id: OnlinePlayerId): RoomPlayer | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.name !== 'string') return null;
  return {
    id,
    name: raw.name,
    connected: Boolean(raw.connected),
    ready: Boolean(raw.ready),
    secretReady: Boolean(raw.secretReady),
    secretId: typeof raw.secretId === 'string' ? raw.secretId : null,
  };
}

export function parseRoomState(raw: unknown): RoomState | null {
  if (!isRecord(raw)) return null;
  const { code, universeId, phase, round, scores, winnerId, players } = raw;
  if (typeof code !== 'string' || typeof universeId !== 'string') return null;
  if (typeof phase !== 'string' || !(ROOM_PHASES as readonly string[]).includes(phase)) return null;
  if (typeof round !== 'number' || !Number.isFinite(round)) return null;
  if (!isRecord(scores) || !isRecord(players)) return null;
  const p1 = parseRoomPlayer(players.p1, 'p1');
  if (!p1) return null;
  const p2 = players.p2 == null ? undefined : parseRoomPlayer(players.p2, 'p2');
  if (players.p2 != null && !p2) return null;
  return {
    code,
    universeId,
    phase: phase as RoomPhase,
    round,
    scores: {
      p1: typeof scores.p1 === 'number' && Number.isFinite(scores.p1) ? scores.p1 : 0,
      p2: typeof scores.p2 === 'number' && Number.isFinite(scores.p2) ? scores.p2 : 0,
    },
    winnerId: winnerId === 'p1' || winnerId === 'p2' ? winnerId : null,
    hostId: 'p1',
    players: p2 ? { p1, p2 } : { p1 },
  };
}

export function parseYouState(raw: unknown): YouState | null {
  if (!isRecord(raw)) return null;
  if (raw.playerId !== 'p1' && raw.playerId !== 'p2') return null;
  return {
    playerId: raw.playerId,
    secretId: typeof raw.secretId === 'string' ? raw.secretId : null,
  };
}

/* ------------------------ Редьюсер хоста (p1) ----------------------------- */

export type HostActionType =
  | 'joinRoom'
  | 'ping'
  | 'guestGone'
  | 'setUniverse'
  | 'toggleReady'
  | 'pickSecret'
  | 'declareWin'
  | 'rematch'
  | 'leaveRoom';

export interface HostAction {
  type: HostActionType;
  /** `host` — действие p1 из локального UI, `guest` — сообщение из топика `up`. */
  origin: 'host' | 'guest';
  clientId?: unknown;
  connId?: unknown;
  universeId?: unknown;
  ready?: unknown;
  secretId?: unknown;
}

export interface HostOutcome {
  /** Новая комната или null, если комната закрыта (leaveRoom). */
  room: HostRoom | null;
  /** Состояние изменилось: сохранить host-room и опубликовать retained state (если есть p2). */
  changed: boolean;
  /** Кому из гостя ответить разовым state без retain (heartbeat-ответ на ping). */
  replyTo: string | null;
  /** Кому и какую ошибку отправить (p1 — локально в error, остальным — в to/<clientId>). */
  error: { clientId: string | null; code: string; message: string } | null;
  /** Комната закрыта через leaveRoom. */
  closed: { by: OnlinePlayerId; notifyGuest: boolean } | null;
  /** Уведомление для UI хоста (гость покинул комнату). */
  notice: string | null;
}

function unchanged(room: HostRoom): HostOutcome {
  return { room, changed: false, replyTo: null, error: null, closed: null, notice: null };
}

/**
 * Единственная точка изменения комнаты. Зеркало обработчиков server.mjs.
 * Не мутирует исходный room — возвращает новый объект при изменении.
 */
export function applyHostAction(room: HostRoom, action: HostAction): HostOutcome {
  const clientId = typeof action.clientId === 'string' ? action.clientId : '';
  const connId = typeof action.connId === 'string' ? action.connId : '';

  if (action.origin === 'guest') {
    switch (action.type) {
      case 'joinRoom': {
        if (!clientId) {
          return {
            ...unchanged(room),
            error: { clientId: null, code: 'BAD_CLIENT', message: 'Некорректный идентификатор клиента.' },
          };
        }
        // Хост в комнате один и тот же clientId не использует — защита от эха.
        if (clientId === room.players.p1.clientId) return unchanged(room);

        const draft = cloneHostRoom(room);
        const existing = draft.players.p2;
        if (existing && existing.clientId === clientId) {
          // Возврат гостя (перезагрузка/обрыв): тот же clientId, новое MQTT-подключение.
          existing.connected = true;
          if (connId) existing.connId = connId;
          return { ...unchanged(room), room: draft, changed: true };
        }
        if (!existing && draft.phase === 'lobby') {
          draft.players.p2 = makeHostPlayer('p2', 'Игрок 2', clientId, connId || null);
          return { ...unchanged(room), room: draft, changed: true };
        }
        if (existing) {
          return {
            ...unchanged(room),
            error: { clientId, code: 'ROOM_FULL', message: 'В этой комнате уже два игрока.' },
          };
        }
        return {
          ...unchanged(room),
          error: { clientId, code: 'ROOM_FULL', message: 'Игра в этой комнате уже началась.' },
        };
      }

      case 'ping': {
        const p2 = room.players.p2;
        if (!p2 || !clientId || clientId !== p2.clientId) return unchanged(room);
        if (!connId || connId !== p2.connId) return unchanged(room);
        if (p2.connected) return { ...unchanged(room), replyTo: p2.clientId };
        const draft = cloneHostRoom(room);
        draft.players.p2!.connected = true;
        return { ...unchanged(room), room: draft, changed: true };
      }

      case 'guestGone': {
        const p2 = room.players.p2;
        if (!p2 || !clientId || clientId !== p2.clientId) return unchanged(room);
        if (!connId || connId !== p2.connId) return unchanged(room);
        if (!p2.connected) return unchanged(room);
        const draft = cloneHostRoom(room);
        draft.players.p2!.connected = false;
        return { ...unchanged(room), room: draft, changed: true };
      }

      default:
        break;
    }
  }

  const actorId: OnlinePlayerId | null =
    action.origin === 'host'
      ? clientId && clientId === room.players.p1.clientId
        ? 'p1'
        : null
      : room.players.p2 && clientId && clientId === room.players.p2.clientId
        ? 'p2'
        : null;

  if (!actorId) return unchanged(room);
  const draft = cloneHostRoom(room);

  switch (action.type) {
    case 'setUniverse': {
      if (actorId !== 'p1') {
        return {
          ...unchanged(room),
          error: { clientId, code: 'FORBIDDEN', message: 'Вселенную выбирает создатель комнаты — Игрок 1.' },
        };
      }
      if (draft.phase !== 'lobby') {
        return {
          ...unchanged(room),
          error: { clientId, code: 'BAD_PHASE', message: 'Вселенную можно менять только в лобби.' },
        };
      }
      if (!isAllowedUniverse(action.universeId)) {
        return { ...unchanged(room), error: { clientId, code: 'BAD_UNIVERSE', message: 'Неизвестная вселенная.' } };
      }
      if (draft.universeId === action.universeId) return unchanged(room);
      draft.universeId = action.universeId;
      for (const id of PLAYER_IDS) {
        const player = draft.players[id];
        if (player) player.ready = false;
      }
      return { ...unchanged(room), room: draft, changed: true };
    }

    case 'toggleReady': {
      if (draft.phase !== 'lobby') {
        return { ...unchanged(room), error: { clientId, code: 'BAD_PHASE', message: 'Сейчас не фаза лобби.' } };
      }
      draft.players[actorId]!.ready = Boolean(action.ready);
      const p2 = draft.players.p2;
      if (p2 && draft.players.p1.ready && p2.ready) {
        draft.phase = 'pick';
        resetSecrets(draft);
      }
      return { ...unchanged(room), room: draft, changed: true };
    }

    case 'pickSecret': {
      if (draft.phase !== 'pick') {
        return {
          ...unchanged(room),
          error: { clientId, code: 'BAD_PHASE', message: 'Сейчас нельзя выбирать секрет.' },
        };
      }
      const secretId = typeof action.secretId === 'string' ? action.secretId.trim() : '';
      if (!secretId || secretId.length > 80) {
        return { ...unchanged(room), error: { clientId, code: 'BAD_SECRET', message: 'Некорректный персонаж.' } };
      }
      const player = draft.players[actorId]!;
      player.secretId = secretId;
      player.secretReady = true;
      const p2 = draft.players.p2;
      if (p2 && draft.players.p1.secretReady && p2.secretReady) {
        draft.phase = 'play';
        draft.winnerId = null;
      }
      return { ...unchanged(room), room: draft, changed: true };
    }

    case 'declareWin': {
      if (draft.phase !== 'play') {
        return { ...unchanged(room), error: { clientId, code: 'BAD_PHASE', message: 'Раунд сейчас не идёт.' } };
      }
      draft.phase = 'finished';
      draft.winnerId = actorId;
      draft.scores[actorId] = (draft.scores[actorId] ?? 0) + 1;
      return { ...unchanged(room), room: draft, changed: true };
    }

    case 'rematch': {
      if (draft.phase !== 'finished') {
        return {
          ...unchanged(room),
          error: { clientId, code: 'BAD_PHASE', message: 'Реванш доступен только после завершения раунда.' },
        };
      }
      draft.phase = 'pick';
      draft.round += 1;
      draft.winnerId = null;
      for (const id of PLAYER_IDS) {
        const player = draft.players[id];
        if (!player) continue;
        player.ready = false;
        player.secretId = null;
        player.secretReady = false;
      }
      return { ...unchanged(room), room: draft, changed: true };
    }

    case 'leaveRoom': {
      if (actorId === 'p2') {
        const p2 = room.players.p2!;
        if (!connId || connId !== p2.connId) return unchanged(room);
        return {
          ...unchanged(room),
          room: null,
          changed: true,
          closed: { by: 'p2', notifyGuest: false },
          notice: 'Игрок 2 покинул комнату.',
        };
      }
      return {
        ...unchanged(room),
        room: null,
        changed: true,
        closed: { by: 'p1', notifyGuest: Boolean(room.players.p2) },
        notice: null,
      };
    }

    default:
      return unchanged(room);
  }
}

/* --------------------- Начальное состояние UI хука ----------------------- */

export interface InitialCloudUi {
  status: ConnectionStatus;
  room: RoomState | null;
  you: YouState | null;
  restoring: boolean;
}

/**
 * Синхронный снимок для первого рендера (до эффектов и без создания MQTT-клиента):
 * - host с сохранённой комнатой сразу видит комнату (status='connecting');
 * - guest с сохранённой сессией видит экран восстановления (restoring=true);
 * - без валидной сессии — Home с активными кнопками (status='connected').
 */
export function readInitialCloudUi(clientId: string): InitialCloudUi {
  const session = readCloudSession();
  if (session && session.clientId === clientId) {
    if (session.role === 'host') {
      const hostRoom = readHostRoom();
      if (hostRoom && hostRoom.code === session.code && hostRoom.players.p1.clientId === clientId) {
        return {
          status: 'connecting',
          room: publicRoom(hostRoom),
          you: { playerId: 'p1', secretId: hostRoom.players.p1.secretId },
          restoring: false,
        };
      }
    } else {
      return { status: 'connecting', room: null, you: null, restoring: true };
    }
  }
  return { status: 'connected', room: null, you: null, restoring: false };
}
