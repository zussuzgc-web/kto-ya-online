import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { DEFAULT_UNIVERSE_ID, UNIVERSES } from './data/universes';
import { useSound } from './hooks/useSound';
import { useRoom } from './online/useRoomTransport';
import { OfflineFlow, type OfflineSession } from './components/offline/OfflineFlow';
import { HomeScreen } from './components/HomeScreen';
import { Logo } from './components/Logo';
import { RulesModal } from './components/RulesModal';
import { LobbyScreen } from './components/online/LobbyScreen';
import { OnlineResultScreen } from './components/online/OnlineResultScreen';
import { PickSecretScreen } from './components/online/PickSecretScreen';
import { PlayScreen } from './components/online/PlayScreen';

const UNIVERSE_KEY = 'kto-ya-selected-universe-v1';
const OFFLINE_SESSION_KEY = 'kto-ya-offline-session-v1';

function readOfflineSession(): OfflineSession | null {
  try {
    const raw = window.localStorage.getItem(OFFLINE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfflineSession>;
    if (
      typeof parsed.universeId === 'string' &&
      UNIVERSES.some((u) => u.id === parsed.universeId) &&
      (parsed.secretId === null || typeof parsed.secretId === 'string') &&
      typeof parsed.round === 'number' &&
      parsed.round >= 1
    ) {
      return {
        universeId: parsed.universeId,
        secretId: parsed.secretId ?? null,
        round: parsed.round,
        createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : Date.now(),
      };
    }
  } catch {
    // ignore
  }
  return null;
}

function readStoredUniverse(): string {
  try {
    const stored = window.localStorage.getItem(UNIVERSE_KEY);
    if (stored && UNIVERSES.some((u) => u.id === stored)) return stored;
  } catch {
    // ignore
  }
  return DEFAULT_UNIVERSE_ID;
}

function readInitialJoinCode(): string {
  try {
    const room = new URLSearchParams(window.location.search).get('room') ?? '';
    return room
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 4);
  } catch {
    return '';
  }
}

function RestoringScreen({ status }: { status: 'connecting' | 'connected' | 'reconnecting' }) {
  return (
    <div className="app-shell bg-comic restore-screen">
      <header className="site-header container">
        <Logo />
      </header>
      <main className="restore-main container">
        <section className="restore-card panel">
          <span className="restore-icon" aria-hidden="true">
            <LoaderCircle size={34} strokeWidth={2.8} className="spin" />
          </span>
          <h1 className="restore-title">Возвращаемся в комнату…</h1>
          <p className="restore-text">
            {status === 'reconnecting'
              ? 'Соединение с сервером потерялось. Переподключаемся — комната и твои отметки сохранятся.'
              : 'Восстанавливаем твою комнату. Если ты уже был в игре, она продолжится с того же места.'}
          </p>
        </section>
      </main>
    </div>
  );
}

export function App() {
  const online = useRoom();
  const { soundOn, toggleSound, play } = useSound();
  const [rulesOpen, setRulesOpen] = useState(false);
  const [selectedUniverseId, setSelectedUniverseId] = useState<string>(readStoredUniverse);
  const [initialJoinCode] = useState<string>(readInitialJoinCode);
  const [offlineSession, setOfflineSession] = useState<OfflineSession | null>(readOfflineSession);

  useEffect(() => {
    try {
      if (offlineSession) window.localStorage.setItem(OFFLINE_SESSION_KEY, JSON.stringify(offlineSession));
      else window.localStorage.removeItem(OFFLINE_SESSION_KEY);
    } catch {
      // localStorage может быть недоступен — играем без сохранения.
    }
  }, [offlineSession]);

  const startOffline = useCallback(() => {
    setOfflineSession({
      universeId: selectedUniverseId,
      secretId: null,
      round: 1,
      createdAt: Date.now(),
    });
  }, [selectedUniverseId]);

  const updateOffline = useCallback((patch: Partial<OfflineSession>) => {
    setOfflineSession((previous) => (previous ? { ...previous, ...patch } : previous));
  }, []);

  const exitOffline = useCallback(() => setOfflineSession(null), []);

  const openRules = useCallback(() => setRulesOpen(true), []);
  const closeRules = useCallback(() => setRulesOpen(false), []);

  const selectUniverse = useCallback((universeId: string) => {
    setSelectedUniverseId(universeId);
    try {
      window.localStorage.setItem(UNIVERSE_KEY, universeId);
    } catch {
      // ignore
    }
  }, []);

  const { room, you } = online;
  // В облачном транспорте уведомление об уходе гостя может прийти в поле error — показываем его как notice.
  const guestLeftFallback = online.error === 'Игрок 2 покинул комнату.' ? online.error : null;
  const homeError = guestLeftFallback ? null : online.error;
  const homeNotice = online.notice ?? guestLeftFallback;

  let screen: ReactNode;
  if (offlineSession) {
    screen = (
      <OfflineFlow
        session={offlineSession}
        onUpdate={updateOffline}
        onExit={exitOffline}
        onOpenRules={openRules}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        play={play}
      />
    );
  } else if (online.restoring) {
    screen = <RestoringScreen status={online.status} />;
  } else if (room && you) {
    switch (room.phase) {
      case 'lobby':
        screen = (
          <LobbyScreen
            key={`${room.code}-lobby`}
            room={room}
            you={you}
            status={online.status}
            onSetUniverse={online.setUniverse}
            onToggleReady={online.toggleReady}
            onLeave={online.leaveRoom}
            onOpenRules={openRules}
            soundOn={soundOn}
            onToggleSound={toggleSound}
            play={play}
          />
        );
        break;
      case 'pick':
        screen = (
          <PickSecretScreen
            key={`${room.code}-${room.round}-pick-${you.playerId}`}
            room={room}
            you={you}
            status={online.status}
            onPick={online.pickSecret}
            onLeave={online.leaveRoom}
            onOpenRules={openRules}
            soundOn={soundOn}
            onToggleSound={toggleSound}
            play={play}
          />
        );
        break;
      case 'play':
        screen = (
          <PlayScreen
            key={`${room.code}-${room.round}-play-${you.playerId}`}
            room={room}
            you={you}
            status={online.status}
            onDeclareWin={online.declareWin}
            onLeave={online.leaveRoom}
            onOpenRules={openRules}
            soundOn={soundOn}
            onToggleSound={toggleSound}
            play={play}
          />
        );
        break;
      case 'finished':
        screen = (
          <OnlineResultScreen
            key={`${room.code}-${room.round}-result-${you.playerId}`}
            room={room}
            you={you}
            status={online.status}
            onRematch={online.rematch}
            onLeave={online.leaveRoom}
            onOpenRules={openRules}
            soundOn={soundOn}
            onToggleSound={toggleSound}
            play={play}
          />
        );
        break;
      default:
        screen = null;
    }
  } else {
    screen = (
      <HomeScreen
        universes={UNIVERSES}
        selectedUniverseId={selectedUniverseId}
        onSelectUniverse={selectUniverse}
        onCreate={online.createRoom}
        onJoin={online.joinRoom}
        onStartOffline={startOffline}
        onOpenRules={openRules}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        play={play}
        busy={online.status !== 'connected'}
        error={homeError}
        notice={homeNotice}
        onDismissError={online.dismissError}
        onDismissNotice={online.dismissNotice}
        initialJoinCode={initialJoinCode}
      />
    );
  }

  return (
    <>
      {screen}
      <RulesModal open={rulesOpen} onClose={closeRules} />
    </>
  );
}
