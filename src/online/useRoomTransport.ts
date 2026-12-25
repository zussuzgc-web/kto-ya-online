import { useRoom as useWsRoom } from './useRoom';
import { useRoomCloud } from './useRoomCloud';
import type { RoomApi } from './roomApi';

/**
 * Переключатель транспорта комнаты:
 *   VITE_TRANSPORT=mqtt → облако (публичный MQTT-over-WebSocket, статический хостинг);
 *   иначе               → локальный WebSocket-сервер server.mjs (как раньше).
 */
const useRoomImpl: () => RoomApi = import.meta.env.VITE_TRANSPORT === 'mqtt' ? useRoomCloud : useWsRoom;

export const useRoom = useRoomImpl;
