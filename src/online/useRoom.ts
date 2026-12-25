import { useCallback, useEffect, useRef, useState } from 'react';
import type { RoomApi } from './roomApi';
import type { ConnectionStatus, RoomState, YouState } from './types';

export type { RoomApi } from './roomApi';

const CLIENT_KEY = 'kto-ya-online-client-id';
const SESSION_KEY = 'kto-ya-online-session';

interface StoredSession {
  code: string;
  clientId: string;
}

function readSession(): StoredSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    if (typeof parsed.code === 'string' && typeof parsed.clientId === 'string') {
      return { code: parsed.code, clientId: parsed.clientId };
    }
  } catch {
    // ignore
  }
  return null;
}

function saveSession(session: StoredSession | null) {
  try {
    if (session) window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

function getClientId(): string {
  try {
    const existing = window.sessionStorage.getItem(CLIENT_KEY);
    if (existing && existing.length >= 6) return existing;
    const fresh =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `c-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.sessionStorage.setItem(CLIENT_KEY, fresh);
    return fresh;
  } catch {
    return `c-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

/**
 * WebSocket-клиент комнаты на 2 игроков.
 * Соединение живёт в одном хуке; при обрыве переподключается и возвращается в комнату.
 */
export function useRoom(): RoomApi {
  const clientIdRef = useRef<string>('');
  if (!clientIdRef.current) clientIdRef.current = getClientId();

  const [initialSession] = useState<StoredSession | null>(() => readSession());
  const sessionRef = useRef<StoredSession | null>(
    initialSession ? { ...initialSession, clientId: clientIdRef.current } : null,
  );
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const attemptsRef = useRef(0);
  const disposedRef = useRef(false);

  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const [room, setRoom] = useState<RoomState | null>(null);
  const [you, setYou] = useState<YouState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [restoring, setRestoring] = useState<boolean>(() => Boolean(initialSession && initialSession.code));

  const resetLocal = useCallback((clearNotice = true) => {
    sessionRef.current = null;
    saveSession(null);
    setRoom(null);
    setYou(null);
    setRestoring(false);
    if (clearNotice) setNotice(null);
  }, []);

  useEffect(() => {
    disposedRef.current = false;

    const scheduleReconnect = () => {
      if (disposedRef.current) return;
      setStatus('reconnecting');
      attemptsRef.current += 1;
      const delay = Math.min(5000, 700 * attemptsRef.current);
      if (reconnectTimerRef.current !== null) window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = window.setTimeout(() => {
        reconnectTimerRef.current = null;
        openSocket();
      }, delay);
    };

    const openSocket = () => {
      if (disposedRef.current) return;
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
        wsRef.current = ws;

        ws.onopen = () => {
          if (disposedRef.current || wsRef.current !== ws) return;
          attemptsRef.current = 0;
          setStatus('connected');
          const session = sessionRef.current;
          if (session) {
            ws.send(
              JSON.stringify({
                type: 'rejoinRoom',
                code: session.code,
                clientId: clientIdRef.current,
              }),
            );
          } else {
            setRestoring(false);
          }
        };

        ws.onmessage = (event) => {
          if (disposedRef.current || wsRef.current !== ws) return;
          let msg: any;
          try {
            msg = JSON.parse(String(event.data));
          } catch {
            return;
          }
          if (!msg || typeof msg !== 'object') return;

          if (msg.type === 'state' && msg.room && msg.you) {
            const nextRoom = msg.room as RoomState;
            const nextYou = msg.you as YouState;
            sessionRef.current = { code: nextRoom.code, clientId: clientIdRef.current };
            saveSession(sessionRef.current);
            setRoom(nextRoom);
            setYou(nextYou);
            setError(null);
            setNotice(null);
            setRestoring(false);
            return;
          }

          if (msg.type === 'error') {
            const message = typeof msg.message === 'string' ? msg.message : 'Что-то пошло не так.';
            if (msg.code === 'ROOM_NOT_FOUND' && sessionRef.current) {
              resetLocal(false);
            }
            setRestoring(false);
            setError(message);
            return;
          }

          if (msg.type === 'roomClosed') {
            const message = typeof msg.message === 'string' ? msg.message : 'Комната закрыта.';
            resetLocal(false);
            setError(null);
            setNotice(message);
          }
        };

        ws.onclose = () => {
          if (wsRef.current !== ws) return;
          wsRef.current = null;
          if (disposedRef.current) return;
          scheduleReconnect();
        };

        ws.onerror = () => {
          // Закрытие обработает onclose и запустит переподключение.
        };
      } catch {
        scheduleReconnect();
      }
    };

    openSocket();

    return () => {
      disposedRef.current = true;
      if (reconnectTimerRef.current !== null) window.clearTimeout(reconnectTimerRef.current);
      const ws = wsRef.current;
      wsRef.current = null;
      if (ws) {
        ws.onclose = null;
        ws.onmessage = null;
        ws.onopen = null;
        ws.onerror = null;
        try {
          ws.close();
        } catch {
          // ignore
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendOrError = useCallback((payload: Record<string, unknown>): boolean => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
      return true;
    }
    setError('Соединение с сервером потеряно. Переподключаемся — попробуй ещё раз через секунду.');
    return false;
  }, []);

  const createRoom = useCallback(
    (universeId: string) => {
      setError(null);
      setNotice(null);
      sendOrError({ type: 'createRoom', clientId: clientIdRef.current, universeId });
    },
    [sendOrError],
  );

  const joinRoom = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      if (code.length !== 4) {
        setError('Код комнаты состоит из 4 символов. Проверь код на первом устройстве.');
        return;
      }
      setError(null);
      setNotice(null);
      sendOrError({ type: 'joinRoom', code, clientId: clientIdRef.current });
    },
    [sendOrError],
  );

  const setUniverse = useCallback(
    (universeId: string) => {
      const code = sessionRef.current?.code;
      if (!code) return;
      sendOrError({ type: 'setUniverse', code, universeId });
    },
    [sendOrError],
  );

  const toggleReady = useCallback(
    (ready: boolean) => {
      const code = sessionRef.current?.code;
      if (!code) return;
      sendOrError({ type: 'toggleReady', code, ready });
    },
    [sendOrError],
  );

  const pickSecret = useCallback(
    (secretId: string) => {
      sendOrError({ type: 'pickSecret', secretId });
    },
    [sendOrError],
  );

  const declareWin = useCallback(() => {
    sendOrError({ type: 'declareWin' });
  }, [sendOrError]);

  const rematch = useCallback(() => {
    sendOrError({ type: 'rematch' });
  }, [sendOrError]);

  const leaveRoom = useCallback(() => {
    sendOrError({ type: 'leaveRoom' });
    resetLocal(true);
    setError(null);
  }, [resetLocal, sendOrError]);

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
