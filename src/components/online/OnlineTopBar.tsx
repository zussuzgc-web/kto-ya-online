import { BookOpen, LogOut, Volume2, VolumeX, WifiOff } from 'lucide-react';
import type { ConnectionStatus } from '../../online/types';
import type { PlaySound } from '../../hooks/useSound';
import { Logo } from '../Logo';

interface OnlineTopBarProps {
  roomCode: string;
  status: ConnectionStatus;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onLeave: () => void;
  play: PlaySound;
}

/** Шапка онлайн-экранов: логотип, код комнаты, статус соединения и действия. */
export function OnlineTopBar({
  roomCode,
  status,
  onOpenRules,
  soundOn,
  onToggleSound,
  onLeave,
  play,
}: OnlineTopBarProps) {
  return (
    <header className="site-header container online-topbar">
      <Logo compact />
      <div className="online-topbar__center">
        <span className="room-chip">
          Комната <strong>{roomCode}</strong>
        </span>
        {status !== 'connected' ? (
          <span className="conn-chip" role="status">
            <WifiOff size={14} strokeWidth={3} aria-hidden="true" />
            {status === 'reconnecting' ? 'Переподключаемся…' : 'Подключаемся…'}
          </span>
        ) : null}
      </div>
      <div className="site-header__actions">
        <button
          type="button"
          className="icon-btn"
          aria-label="Как играть"
          onClick={() => {
            play('click');
            onOpenRules();
          }}
        >
          <BookOpen aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label={soundOn ? 'Выключить звук' : 'Включить звук'}
          aria-pressed={!soundOn}
          onClick={onToggleSound}
        >
          {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="Покинуть комнату"
          title="Покинуть комнату"
          onClick={() => {
            play('click');
            onLeave();
          }}
        >
          <LogOut aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
