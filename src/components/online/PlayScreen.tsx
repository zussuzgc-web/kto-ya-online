import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  MousePointerClick,
  RotateCcw,
  Trophy,
  WifiOff,
} from 'lucide-react';
import { getDeck } from '../../data/universes';
import { getCharacterMeta } from '../../game/labels';
import { plural } from '../../game/plural';
import type { PlaySound } from '../../hooks/useSound';
import {
  otherOnlinePlayer,
  type ConnectionStatus,
  type RoomState,
  type YouState,
} from '../../online/types';
import { BrawlerCard } from '../BrawlerCard';
import { Button } from '../Button';
import { CharacterVisual } from '../CharacterVisual';
import { Modal } from '../Modal';
import { OnlineTopBar } from './OnlineTopBar';

interface PlayScreenProps {
  room: RoomState;
  you: YouState;
  status: ConnectionStatus;
  onDeclareWin: () => void;
  onLeave: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

type EliminatedMap = Record<string, true>;

function boardStorageKey(code: string, playerId: string, round: number): string {
  return `kto-ya-board:${code}:${playerId}:r${round}`;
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

export function PlayScreen({
  room,
  you,
  status,
  onDeclareWin,
  onLeave,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
}: PlayScreenProps) {
  const deck = getDeck(room.universeId);
  const me = room.players[you.playerId];
  const otherId = otherOnlinePlayer(you.playerId);
  const other = room.players[otherId] ?? null;
  const total = deck.characters.length;
  const storageKey = boardStorageKey(room.code, you.playerId, room.round);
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

  const secret = you.secretId ? deck.characterById[you.secretId] ?? null : null;
  const remaining = useMemo(
    () => deck.characters.filter((c) => !eliminated[c.id]),
    [deck, eliminated],
  );
  const remainingCount = remaining.length;
  const visible = onlyRemaining ? remaining : deck.characters;
  const oneLeft = remainingCount === 1;

  // Сохраняем доску на устройстве: перезагрузка страницы не сотрёт отметки.
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Object.keys(eliminated)));
    } catch {
      // localStorage может быть недоступен — играем без сохранения.
    }
  }, [eliminated, storageKey]);

  useEffect(() => {
    return () => {
      if (fxTimerRef.current !== null) window.clearTimeout(fxTimerRef.current);
    };
  }, []);

  // Если сервер вернул нас в игру после перезагрузки, отметки могли ещё не загрузиться из-за смены ключа.
  useEffect(() => {
    setEliminated(loadBoard(storageKey, validIds));
    setJustEliminatedId(null);
    setOnlyRemaining(false);
  }, [storageKey, validIds]);

  if (!me) return null;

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
    play('select');
  }

  function toggleSecret() {
    play('click');
    setSecretShown((value) => !value);
  }

  function openConfirm() {
    play('click');
    setConfirmOpen(true);
  }

  function confirmDeclare() {
    play('ask');
    setConfirmOpen(false);
    onDeclareWin();
  }

  return (
    <div className="app-shell bg-comic online-screen online-play-screen">
      <OnlineTopBar
        roomCode={room.code}
        status={status}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onLeave={onLeave}
        play={play}
      />

      <main className="play-main container">
        {other && !other.connected ? (
          <div className="offline-banner" role="status">
            <WifiOff size={18} strokeWidth={3} aria-hidden="true" />
            <span>
              <strong>{other.name} отключился.</strong> Ждём возвращения — комната и твои отметки сохранятся. Как только
              соперник вернётся, игра продолжится с того же места.
            </span>
          </div>
        ) : null}

        <section className="play-top" aria-labelledby="play-title">
          <div className="play-top__copy">
            <span className="kicker kicker--sun">
              <span className={`player-dot player-dot--${you.playerId === 'p1' ? 1 : 2}`} aria-hidden="true" />
              Твоя доска · {deck.universe.name} · Раунд {room.round}
            </span>
            <h1 className="play-title" id="play-title">
              Кого загадал {other?.name ?? 'соперник'}?
            </h1>
            <p className="play-lead">
              Задавай вопросы {other?.name ?? 'сопернику'} сами — голосом или в чате. Когда получишь ответ, вычеркни на
              своей доске всех, кто не подходит: кликни по карточке. Вернуть персонажа — ещё один клик.
            </p>
          </div>

          <div className="play-top__side">
            <div className={`my-secret ${secretShown ? 'is-shown' : ''}`}>
              <div className="my-secret__head">
                <span className="kicker">
                  <Lock size={12} strokeWidth={3} aria-hidden="true" />
                  Твой секрет
                </span>
                <button
                  type="button"
                  className="my-secret__toggle"
                  aria-pressed={secretShown}
                  onClick={toggleSecret}
                >
                  {secretShown ? <EyeOff size={15} strokeWidth={2.8} aria-hidden="true" /> : <Eye size={15} strokeWidth={2.8} aria-hidden="true" />}
                  {secretShown ? 'Скрыть' : 'Показать'}
                </button>
              </div>
              {secretShown && secret ? (
                <div className="my-secret__revealed">
                  <span className="my-secret__art" style={{ background: secret.artBg }}>
                    <CharacterVisual character={secret} className="my-secret__visual" />
                  </span>
                  <span className="my-secret__info">
                    <strong>{secret.name}</strong>
                    <small>{getCharacterMeta(secret)}</small>
                    <em>Соперник не видит твой экран</em>
                  </span>
                </div>
              ) : (
                <div className="my-secret__hidden">
                  <span className="my-secret__q" aria-hidden="true">
                    ?
                  </span>
                  <span className="my-secret__info">
                    <strong>{secret ? 'Секрет скрыт' : 'Секрет не выбран'}</strong>
                    <small>{secret ? 'Нажми «Показать», чтобы подсмотреть' : 'Вернись в лобби и выбери персонажа'}</small>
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
                  ? 'Остался один кандидат! Если это он — жми «Я угадал!».'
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
              Отмечай вычеркнутых вручную. Прогресс хранится на этом устройстве и не отправляется сопернику.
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
              icon={<Trophy size={19} strokeWidth={2.8} />}
              onClick={openConfirm}
              className="play-declare"
            >
              Я угадал!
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

      <div className="game-bar online-play-bar" role="region" aria-label="Действия на доске">
        <div className="game-bar__inner container">
          <Button
            variant="secondary"
            icon={secretShown ? <EyeOff size={18} strokeWidth={2.8} /> : <Eye size={18} strokeWidth={2.8} />}
            onClick={toggleSecret}
            className="game-bar__btn"
          >
            {secretShown ? 'Скрыть секрет' : 'Мой секрет'}
          </Button>
          <Button variant="primary" icon={<Trophy size={19} strokeWidth={2.8} />} onClick={openConfirm} className="game-bar__btn">
            Я угадал!
          </Button>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => {
          play('click');
          setConfirmOpen(false);
        }}
        labelledBy="play-confirm-title"
        className="modal-panel--narrow"
      >
        <div className="modal-head">
          <span className="kicker kicker--pill">
            <Trophy size={14} strokeWidth={3} aria-hidden="true" />
            Финиш раунда
          </span>
          <h2 className="modal-title" id="play-confirm-title">
            Точно угадал?
          </h2>
          <p className="modal-sub">
            Нажимай, только если действительно вычислил персонажа. После подтверждения раунд завершится, оба секрета
            откроются, а очко за раунд достанется тебе.
          </p>
        </div>
        <div className="declare-confirm__chips">
          <span className="chip chip--sun">Осталось кандидатов: {remainingCount}</span>
          <span className="chip">Твой секрет: {secret?.name ?? '—'}</span>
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
            Ещё подумаю
          </Button>
          <Button variant="primary" size="lg" icon={<Trophy size={19} strokeWidth={2.8} />} onClick={confirmDeclare}>
            Да, я угадал!
          </Button>
        </div>
      </Modal>
    </div>
  );
}
