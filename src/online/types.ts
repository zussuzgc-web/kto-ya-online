export type OnlinePlayerId = 'p1' | 'p2';

export type RoomPhase = 'lobby' | 'pick' | 'play' | 'finished';

export interface RoomPlayer {
  id: OnlinePlayerId;
  name: string;
  connected: boolean;
  ready: boolean;
  secretReady: boolean;
  /** Заполнен только в фазе finished (или для самого игрока в you.secretId). */
  secretId: string | null;
}

export interface RoomState {
  code: string;
  universeId: string;
  phase: RoomPhase;
  round: number;
  scores: Record<OnlinePlayerId, number>;
  winnerId: OnlinePlayerId | null;
  hostId: OnlinePlayerId;
  players: Partial<Record<OnlinePlayerId, RoomPlayer>>;
}

export interface YouState {
  playerId: OnlinePlayerId;
  secretId: string | null;
}

export type ConnectionStatus = 'connecting' | 'connected' | 'reconnecting';

export function otherOnlinePlayer(playerId: OnlinePlayerId): OnlinePlayerId {
  return playerId === 'p1' ? 'p2' : 'p1';
}

export function onlinePlayerLabel(playerId: OnlinePlayerId): string {
  return playerId === 'p1' ? 'Игрок 1' : 'Игрок 2';
}

export function onlinePlayerIndex(playerId: OnlinePlayerId): 1 | 2 {
  return playerId === 'p1' ? 1 : 2;
}
