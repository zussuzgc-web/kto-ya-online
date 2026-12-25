import { useState } from 'react';
import { Check, LoaderCircle, Lock, Shuffle, WifiOff } from 'lucide-react';
import { getDeck } from '../../data/universes';
import { getCharacterMeta } from '../../game/labels';
import type { PlaySound } from '../../hooks/useSound';
import {
  onlinePlayerLabel,
  otherOnlinePlayer,
  type ConnectionStatus,
  type RoomState,
  type YouState,
} from '../../online/types';
import { BrawlerCard } from '../BrawlerCard';
import { Button } from '../Button';
import { OnlineTopBar } from './OnlineTopBar';

interface PickSecretScreenProps {
  room: RoomState;
  you: YouState;
  status: ConnectionStatus;
  onPick: (secretId: string) => void;
  onLeave: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

export function PickSecretScreen({
  room,
  you,
  status,
  onPick,
  onLeave,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
}: PickSecretScreenProps) {
  const deck = getDeck(room.universeId);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const me = room.players[you.playerId];
  const otherId = otherOnlinePlayer(you.playerId);
  const other = room.players[otherId] ?? null;
  const mySecret = you.secretId ? deck.characterById[you.secretId] ?? null : null;
  const selected = selectedId ? deck.characterById[selectedId] ?? null : null;

  if (!me) return null;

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
    const randomChoice = source[Math.floor(Math.random() * source.length)];
    if (randomChoice) select(randomChoice.id, true);
  }

  function confirm() {
    if (!selected) return;
    play('ask');
    onPick(selected.id);
  }

  /* --------------------- Секрет уже выбран: ждём соперника ---------------- */
  if (mySecret) {
    const waitingForOther = other?.connected && !other.secretReady;
    return (
      <div className="app-shell bg-comic online-screen pick-wait-screen">
        <OnlineTopBar
          roomCode={room.code}
          status={status}
          onOpenRules={onOpenRules}
          soundOn={soundOn}
          onToggleSound={onToggleSound}
          onLeave={onLeave}
          play={play}
        />
        <main className="pick-wait container">
          <section className="pick-wait__card panel" aria-labelledby="pick-wait-title">
            <span className="kicker kicker--sun">
              <Lock size={14} strokeWidth={3} aria-hidden="true" />
              Секрет принят · {deck.universe.name} · Раунд {room.round}
            </span>
            <h1 className="pick-wait__title" id="pick-wait-title">
              Твой персонаж спрятан!
            </h1>
            <p className="pick-wait__sub">
              Соперник не видит твой выбор. Как только он тоже подтвердит секрет, на твоём устройстве откроется доска
              кандидатов.
            </p>

            <div className="pick-wait__secret">
              <BrawlerCard brawler={mySecret} variant="result" />
              <span className="pick-wait__badge">
                <Lock size={13} strokeWidth={3} aria-hidden="true" />
                твой секрет
              </span>
            </div>

            <ul className="pick-wait__players" aria-label="Статус выбора секретов">
              <li className="is-done">
                <span className="pick-wait__status-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={3.2} />
                </span>
                <span>
                  <strong>{me.name} (ты)</strong>
                  <small>секрет подтверждён</small>
                </span>
              </li>
              <li className={other?.secretReady ? 'is-done' : other?.connected ? 'is-pending' : 'is-offline'}>
                <span className="pick-wait__status-icon" aria-hidden="true">
                  {other?.secretReady ? (
                    <Check size={16} strokeWidth={3.2} />
                  ) : other?.connected ? (
                    <LoaderCircle size={16} strokeWidth={3} className="spin" />
                  ) : (
                    <WifiOff size={16} strokeWidth={3} />
                  )}
                </span>
                <span>
                  <strong>{onlinePlayerLabel(otherId)}</strong>
                  <small>
                    {other?.secretReady
                      ? 'секрет подтверждён'
                      : !other
                        ? 'ещё не подключился'
                        : other.connected
                          ? 'выбирает персонажа…'
                          : 'отключился — ждём возвращения'}
                  </small>
                </span>
              </li>
            </ul>

            {waitingForOther || !other?.secretReady ? (
              <p className="pick-wait__hint" role="status">
                <LoaderCircle size={17} strokeWidth={2.8} className="spin" aria-hidden="true" />
                {!other
                  ? 'Ждём, пока второй игрок подключится к комнате…'
                  : other.connected
                    ? `Ждём, пока ${onlinePlayerLabel(otherId)} выберет секретного персонажа…`
                    : 'Соперник отключился. Комната сохранена — как только он вернётся, игра продолжится.'}
              </p>
            ) : (
              <p className="pick-wait__hint" role="status">
                <LoaderCircle size={17} strokeWidth={2.8} className="spin" aria-hidden="true" />
                Секреты готовы — открываем доску…
              </p>
            )}
            <p className="pick-wait__note">
              Можно не ждать у экрана: как только соперник подтвердит выбор, игра начнётся сама.
            </p>
          </section>
        </main>
      </div>
    );
  }

  /* ----------------------------- Выбор секрета ---------------------------- */
  const total = deck.characters.length;

  return (
    <div className="app-shell bg-comic pick-screen online-pick-screen">
      <OnlineTopBar
        roomCode={room.code}
        status={status}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onLeave={onLeave}
        play={play}
      />

      <main className="pick-main container">
        <div className="pick-head">
          <div>
            <span className={`kicker kicker--sun pick-head__kicker player-${you.playerId === 'p1' ? 1 : 2}`}>
              <Lock size={14} strokeWidth={3} aria-hidden="true" />
              Секретный выбор · {deck.universe.name} · Раунд {room.round} · {me.name} (ты)
            </span>
            <h1 className="pick-head__title">Кого загадаешь ты?</h1>
            <p className="pick-head__sub">
              Соперник тебя не видит: вы играете на разных устройствах. Выбери персонажа, которого будет вычислять
              соперник.
            </p>
            <div className="pick-opponent-note">
              {other?.connected ? (
                other.secretReady ? (
                  <span className="chip chip--green">
                    <Check size={13} strokeWidth={3.2} aria-hidden="true" />
                    Соперник уже выбрал секрет
                  </span>
                ) : (
                  <span className="chip">
                    <LoaderCircle size={13} strokeWidth={3} className="spin" aria-hidden="true" />
                    Соперник ещё выбирает
                  </span>
                )
              ) : other ? (
                <span className="chip chip--red">
                  <WifiOff size={13} strokeWidth={3} aria-hidden="true" />
                  Соперник отключился — ждём возвращения
                </span>
              ) : null}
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
