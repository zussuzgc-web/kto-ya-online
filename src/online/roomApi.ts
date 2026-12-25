import type { ConnectionStatus, RoomState, YouState } from './types';

/** Единый интерфейс комнаты для локального WebSocket-сервера и облачного MQTT-транспорта. */
export interface RoomApi {
  status: ConnectionStatus;
  room: RoomState | null;
  you: YouState | null;
  error: string | null;
  notice: string | null;
  restoring: boolean;
  createRoom: (universeId: string) => void;
  joinRoom: (code: string) => void;
  setUniverse: (universeId: string) => void;
  toggleReady: (ready: boolean) => void;
  pickSecret: (secretId: string) => void;
  declareWin: () => void;
  rematch: () => void;
  leaveRoom: () => void;
  dismissError: () => void;
  dismissNotice: () => void;
}
