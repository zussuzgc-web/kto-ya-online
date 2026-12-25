import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  Lock,
  LogOut,
  MousePointerClick,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { getDeck } from '../../data/universes';
import { getCharacterMeta } from '../../game/labels';
import { plural } from '../../game/plural';
import type { PlaySound } from '../../hooks/useSound';
import { BrawlerCard } from '../BrawlerCard';
import { Button } from '../Button';
import { CharacterVisual } from '../CharacterVisual';
import { Logo } from '../Logo';
import { Modal } from '../Modal';

export interface OfflineSession {
  universeId: string;
  secretId: string | null;
  round: number;
  createdAt: number;
}

interface OfflineFlowProps {
  session: OfflineSession;
  onUpdate: (patch: Partial<OfflineSession>) => void;
  onExit: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

type EliminatedMap = Record<string, true>;

function boardStorageKey(universeId: string, round: number): string {
  return `kto-ya-offline-board:${universeId}:r${round}`;
}

function loadBoard(key: string, validIds: Set<string>): EliminatedMap {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return {};
    const next: EliminatedMap = {};
    for (const id of parsed) {
      if (typeof id === 'string' && validIds.has(id)) next[id] = true;
    }
    return next;
  } catch {
    return {};
  }
}

interface TopBarProps {
  round: number;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onExit: () => void;
  play: PlaySound;
}

function OfflineTopBar({ round, onOpenRules, soundOn, onToggleSound, onExit, play }: TopBarProps) {
  return (
    <header className="site-header container online-topbar">
      <Logo compact />
      <div className="online-topbar__center">
        <span className="room-chip">
          Раунд <strong>{round}</strong>
        </span>
        <span className="conn-chip offline-chip">
          <WifiOff size={13} strokeWidth={3} aria-hidden="true" />
          Без подключения · Discord
        </span>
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
          aria-label="Выйти в меню"
          title="Выйти в меню"
          onClick={() => {
            play('click');
            onExit();
          }}
        >
          <LogOut aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

/** Режим для игры в Discord: каждый игрок на своём компьютере, без комнаты и сети. */
export function OfflineFlow({ session, onUpdate, onExit, onOpenRules, soundOn, onToggleSound, play }: OfflineFlowProps) {
  const deck = getDeck(session.universeId);
  const secret = session.secretId ? deck.characterById[session.secretId] ?? null : null;

  if (secret) {
    return (
      <OfflineBoard
        key={`${session.universeId}:${session.round}`}
        session={session}
        secret={secret}
        onUpdate={onUpdate}
        onExit={onExit}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        play={play}
      />
    );
  }

  return (
    <OfflinePick
      session={session}
      onPick={(secretId) => onUpdate({ secretId })}
      onExit={onExit}
      onOpenRules={onOpenRules}
      soundOn={soundOn}
      onToggleSound={onToggleSound}
      play={play}
    />
  );
}

/* ------------------------------ Выбор секрета ----------------------------- */

interface OfflinePickProps {
  session: OfflineSession;
  onPick: (secretId: string) => void;
  onExit: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

function OfflinePick({ session, onPick, onExit, onOpenRules, soundOn, onToggleSound, play }: OfflinePickProps) {
  const deck = getDeck(session.universeId);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = selectedId ? deck.characterById[selectedId] ?? null : null;
  const total = deck.characters.length;

  function select(id: string, withScroll = false) {
    setSelectedId(id);
    play('select');
    if (withScroll) {
      window.setTimeout(() => {
        const node = document.querySelector<HTMLElement>(`.pick-grid [data-brawler="${id}"]`);
        node?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 30);
    }
  }

  function pickRandom() {
    const pool = deck.characters.filter((c) => c.id !== selectedId);
    const source = pool.length > 0 ? pool : deck.characters;
    const chosen = source[Math.floor(Math.random() * source.length)];
    if (chosen) select(chosen.id, true);
  }

  function confirm() {
    if (!selected) return;
    play('ask');
    onPick(selected.id);
  }

  return (
    <div className="app-shell bg-comic pick-screen online-pick-screen offline-pick-screen">
      <OfflineTopBar
        round={session.round}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onExit={onExit}
        play={play}
      />

      <main className="pick-main container">
        <div className="pick-head">
          <div>
            <span className="kicker kicker--sun pick-head__kicker offline-kicker">
              <WifiOff size={14} strokeWidth={3} aria-hidden="true" />
              Игра в Discord · {deck.universe.name} · Раунд {session.round}
            </span>
            <h1 className="pick-head__title">Кого загадаешь ты?</h1>
            <p className="pick-head__sub">
              Вы играете в Discord, каждый на своём компьютере. Приложение никуда не подключается. Выбери персонажа,
              которого будешь загадывать: про него ты будешь честно отвечать на вопросы соперника, а сам на этой же
              доске будешь вычислять его персонажа.
            </p>
            <div className="pick-opponent-note">
              <span className="chip chip--sun">
                <WifiOff size={13} strokeWidth={3} aria-hidden="true" />
                Соперник не видит твой экран — секрет останется на этом устройстве
              </span>
            </div>
          </div>
          <span className="pick-head__count" aria-hidden="true">
            <strong>{total}</strong>
            <span>кандидатов</span>
          </span>
        </div>

        <div className="brawler-grid pick-grid online-grid" role="group" aria-label="Выбери секретного персонажа">
          {deck.characters.map((brawler, index) => (
            <BrawlerCard
              key={brawler.id}
              brawler={brawler}
              index={index + 1}
              variant="pick"
              selected={selectedId === brawler.id}
              onClick={() => select(brawler.id)}
            />
          ))}
        </div>
      </main>

      <div className="pick-bar" role="region" aria-label="Подтверждение выбора">
        <div className="pick-bar__inner container">
          <div className="pick-bar__summary" aria-live="polite">
            {selected ? (
              <>
                <span className="pick-bar__swatch" style={{ background: selected.artBg }} aria-hidden="true" />
                <span className="pick-bar__summary-text">
                  <strong>{selected.name}</strong>
                  <small>{getCharacterMeta(selected)}</small>
                </span>
              </>
            ) : (
              <span className="pick-bar__summary-empty">
                <strong>Выбери карточку</strong>
                <small>Соперник не увидит, кого ты загадал</small>
              </span>
            )}
          </div>

          <div className="pick-bar__actions">
            <button
              type="button"
              className="icon-btn pick-bar__random-icon"
              onClick={pickRandom}
              aria-label="Выбрать случайного персонажа"
            >
              <Shuffle aria-hidden="true" />
            </button>
            <Button
              variant="secondary"
              icon={<Shuffle size={18} strokeWidth={2.8} />}
              onClick={pickRandom}
              className="pick-bar__random"
            >
              Мне повезёт
            </Button>
            <Button
              variant="primary"
              icon={<Lock size={18} strokeWidth={2.9} />}
              onClick={confirm}
              disabled={!selected}
              className="pick-bar__confirm"
            >
              {selected ? `Загадать: ${selected.name}` : 'Загадать персонажа'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Доска --------------------------------- */

interface OfflineBoardProps {
  session: OfflineSession;
  secret: NonNullable<ReturnType<typeof getDeck>['characterById'][string]>;
  onUpdate: (patch: Partial<OfflineSession>) => void;
  onExit: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

function OfflineBoard({
  session,
  secret,
  onUpdate,
  onExit,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
}: OfflineBoardProps) {
  const deck = getDeck(session.universeId);
  const total = deck.characters.length;
  const storageKey = boardStorageKey(session.universeId, session.round);
  const validIds = useMemo(() => new Set(deck.characters.map((c) => c.id)), [deck]);
  const [eliminated, setEliminated] = useState<EliminatedMap>(() => loadBoard(storageKey, validIds));
  const [onlyRemaining, setOnlyRemaining] = useState(false);
  const [justEliminatedId, setJustEliminatedId] = useState<string | null>(null);
  const [secretShown, setSecretShown] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fxTimerRef = useRef<number | null>(null);

  const indexById = useMemo(
    () => Object.fromEntries(deck.characters.map((c, i) => [c.id, i + 1])) as Record<string, number>,
    [deck],
  );

  const remaining = useMemo(() => deck.characters.filter((c) => !eliminated[c.id]), [deck, eliminated]);
  const remainingCount = remaining.length;
  const visible = onlyRemaining ? remaining : deck.characters;
  const oneLeft = remainingCount === 1;

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Object.keys(eliminated)));
    } catch {
      // localStorage может быть недоступен — просто играем без сохранения.
    }
  }, [eliminated, storageKey]);

  useEffect(() => {
    return () => {
      if (fxTimerRef.current !== null) window.clearTimeout(fxTimerRef.current);
    };
  }, []);

  function toggleCard(id: string) {
    const wasEliminated = Boolean(eliminated[id]);
    if (wasEliminated) {
      setEliminated((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setJustEliminatedId(null);
      play('select');
    } else {
      setEliminated((prev) => ({ ...prev, [id]: true }));
      setJustEliminatedId(id);
      if (fxTimerRef.current !== null) window.clearTimeout(fxTimerRef.current);
      fxTimerRef.current = window.setTimeout(() => setJustEliminatedId(null), 780);
      play('eliminate');
    }
  }

  function resetMarks() {
    play('click');
    setEliminated({});
    setJustEliminatedId(null);
  }

  function toggleSecret() {
    play('click');
    setSecretShown((value) => !value);
  }

  function startNewRound() {
    play('ask');
    setConfirmOpen(false);
    onUpdate({ secretId: null, round: session.round + 1 });
  }

  return (
    <div className="app-shell bg-comic online-screen online-play-screen offline-play-screen">
      <OfflineTopBar
        round={session.round}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onExit={onExit}
        play={play}
      />

      <main className="play-main container">
        <section className="play-top" aria-labelledby="offline-play-title">
          <div className="play-top__copy">
            <span className="kicker kicker--sun offline-kicker">
              <WifiOff size={14} strokeWidth={3} aria-hidden="true" />
              Твоя доска · {deck.universe.name} · Раунд {session.round}
            </span>
            <h1 className="play-title" id="offline-play-title">
              Кого загадал соперник?
            </h1>
            <p className="play-lead">
              Вы общаетесь в Discord. Задавай сопернику вопросы «да/нет» и вычёркивай на своей доске всех, кто не
              подходит: кликни по карточке. Вернуть персонажа — ещё один клик. Твой секрет соперник не видит.
            </p>
          </div>

          <div className="play-top__side">
            <div className={`my-secret ${secretShown ? 'is-shown' : ''}`}>
              <div className="my-secret__head">
                <span className="kicker">
                  <Lock size={12} strokeWidth={3} aria-hidden="true" />
                  Твой секрет
                </span>
                <button type="button" className="my-secret__toggle" aria-pressed={secretShown} onClick={toggleSecret}>
                  {secretShown ? (
                    <EyeOff size={15} strokeWidth={2.8} aria-hidden="true" />
                  ) : (
                    <Eye size={15} strokeWidth={2.8} aria-hidden="true" />
                  )}
                  {secretShown ? 'Скрыть' : 'Показать'}
                </button>
              </div>
              {secretShown ? (
                <div className="my-secret__revealed">
                  <span className="my-secret__art" style={{ background: secret.artBg }}>
                    <CharacterVisual character={secret} className="my-secret__visual" />
                  </span>
                  <span className="my-secret__info">
                    <strong>{secret.name}</strong>
                    <small>{getCharacterMeta(secret)}</small>
                    <em>Про него ты отвечаешь на вопросы в Discord</em>
                  </span>
                </div>
              ) : (
                <div className="my-secret__hidden">
                  <span className="my-secret__q" aria-hidden="true">
                    ?
                  </span>
                  <span className="my-secret__info">
                    <strong>Секрет скрыт</strong>
                    <small>Нажми «Показать», чтобы подсмотреть</small>
                  </span>
                </div>
              )}
            </div>

            <div className="play-meter">
              <div className="play-meter__top">
                <span>Осталось кандидатов</span>
                <strong>
                  {remainingCount}
                  <small> / {total}</small>
                </strong>
              </div>
              <div
                className="play-meter__track"
                role="progressbar"
                aria-label="Осталось кандидатов"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={remainingCount}
              >
                <span
                  style={{
                    width: `${Math.max(remainingCount === 0 ? 0 : 4, (remainingCount / total) * 100)}%`,
                  }}
                />
              </div>
              <p className="play-meter__hint">
                {oneLeft
                  ? 'Остался один кандидат! Проверь ответ вслух в Discord — и можно начинать новый раунд.'
                  : remainingCount === 0
                    ? 'Ты вычеркнул всех. Сбрось отметки или верни кого-нибудь кликом.'
                    : `Вычеркнуто ${total - remainingCount} из ${total}. Спрашивай, вычёркивай, думай.`}
              </p>
            </div>
          </div>
        </section>

        <div className="play-toolbar">
          <div className="play-toolbar__left">
            <span className="kicker">Доска кандидатов</span>
            <p>
              Отмечай вычеркнутых вручную. Прогресс хранится в этом браузере и никуда не отправляется. Когда угадаешь —
              скажи ответ в Discord и начни новый раунд.
            </p>
          </div>
          <div className="play-toolbar__actions">
            <button
              type="button"
              className={`board-toggle ${onlyRemaining ? 'is-active' : ''}`}
              aria-pressed={onlyRemaining}
              onClick={() => {
                play('click');
                setOnlyRemaining((value) => !value);
              }}
            >
              {onlyRemaining ? 'Показать всех' : 'Только оставшиеся'}
            </button>
            <button
              type="button"
              className="board-toggle board-toggle--light"
              onClick={resetMarks}
              disabled={remainingCount === total}
              title="Вернуть всех вычеркнутых"
            >
              <RotateCcw size={14} strokeWidth={2.8} aria-hidden="true" />
              Сбросить отметки
            </button>
            <Button
              variant="primary"
              icon={<RotateCcw size={18} strokeWidth={2.8} />}
              onClick={() => {
                play('click');
                setConfirmOpen(true);
              }}
              className="play-declare"
            >
              Новый раунд
            </Button>
          </div>
        </div>

        {onlyRemaining && remaining.length === 0 ? (
          <div className="board-empty panel">
            <p className="board-empty__title">На доске пусто</p>
            <p>Ты вычеркнул всех кандидатов. Верни кого-нибудь или сбрось отметки — и продолжай игру.</p>
            <Button variant="secondary" onClick={() => setOnlyRemaining(false)}>
              Показать всех персонажей
            </Button>
          </div>
        ) : (
          <div className="brawler-grid online-grid" role="group" aria-label={`Доска кандидатов: ${deck.universe.name}`}>
            {visible.map((brawler) => (
              <BrawlerCard
                key={brawler.id}
                brawler={brawler}
                index={indexById[brawler.id]}
                variant="board"
                eliminated={Boolean(eliminated[brawler.id])}
                justEliminated={justEliminatedId === brawler.id}
                onClick={() => toggleCard(brawler.id)}
              />
            ))}
          </div>
        )}

        <p className="board-footnote">
          <MousePointerClick size={15} strokeWidth={2.8} aria-hidden="true" />
          {onlyRemaining
            ? `Показаны только оставшиеся кандидаты: ${remainingCount} ${plural(remainingCount, ['персонаж', 'персонажа', 'персонажей'])}.`
            : 'Кликни по карточке, чтобы вычеркнуть персонажа. Вычеркнутые остаются на доске — так проще передумать.'}
        </p>
      </main>

      <div className="game-bar online-play-bar offline-play-bar" role="region" aria-label="Действия на доске">
        <div className="game-bar__inner container">
          <Button
            variant="secondary"
            icon={secretShown ? <EyeOff size={18} strokeWidth={2.8} /> : <Eye size={18} strokeWidth={2.8} />}
            onClick={toggleSecret}
            className="game-bar__btn"
          >
            {secretShown ? 'Скрыть секрет' : 'Мой секрет'}
          </Button>
          <Button
            variant="primary"
            icon={<RotateCcw size={18} strokeWidth={2.8} />}
            onClick={() => {
              play('click');
              setConfirmOpen(true);
            }}
            className="game-bar__btn"
          >
            Новый раунд
          </Button>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => {
          play('click');
          setConfirmOpen(false);
        }}
        labelledBy="offline-confirm-title"
        className="modal-panel--narrow"
      >
        <div className="modal-head">
          <span className="kicker kicker--pill">
            <LoaderCircle size={14} strokeWidth={3} aria-hidden="true" />
            Новый раунд
          </span>
          <h2 className="modal-title" id="offline-confirm-title">
            Начать новый раунд?
          </h2>
          <p className="modal-sub">
            Текущий секрет и все отметки на доске сбросятся. Ты снова выберешь персонажа и продолжишь игру в Discord.
            Раунд станет {session.round + 1}.
          </p>
        </div>
        <div className="declare-confirm__chips">
          <span className="chip chip--sun">Вселенная: {deck.universe.name}</span>
          <span className="chip">Осталось кандидатов: {remainingCount}</span>
        </div>
        <div className="exit-actions">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              play('click');
              setConfirmOpen(false);
            }}
          >
            Остаться
          </Button>
          <Button variant="primary" size="lg" icon={<Check size={19} strokeWidth={3} />} onClick={startNewRound}>
            Да, новый раунд
          </Button>
        </div>
      </Modal>
    </div>
  );
}
