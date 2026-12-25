import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Crown,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  UserPlus,
  WifiOff,
} from 'lucide-react';
import { UNIVERSES, getDeck } from '../../data/universes';
import { plural } from '../../game/plural';
import type { PlaySound } from '../../hooks/useSound';
import {
  onlinePlayerLabel,
  otherOnlinePlayer,
  type ConnectionStatus,
  type OnlinePlayerId,
  type RoomState,
  type YouState,
} from '../../online/types';
import { Button } from '../Button';
import { MiniBrawlerCard } from '../BrawlerCard';
import { OnlineTopBar } from './OnlineTopBar';

interface LobbyScreenProps {
  room: RoomState;
  you: YouState;
  status: ConnectionStatus;
  onSetUniverse: (universeId: string) => void;
  onToggleReady: (ready: boolean) => void;
  onLeave: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

export function LobbyScreen({
  room,
  you,
  status,
  onSetUniverse,
  onToggleReady,
  onLeave,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
}: LobbyScreenProps) {
  const [copied, setCopied] = useState(false);
  const deck = getDeck(room.universeId);
  const me = room.players[you.playerId];
  const otherId = otherOnlinePlayer(you.playerId);
  const other = room.players[otherId] ?? null;
  const isHost = you.playerId === room.hostId;

  if (!me) return null;

  const myReady = me.ready;
  const iAmConnected = me.connected;
  const bothPresent = Boolean(other);
  const canChangeUniverse = isHost;
  const preview = deck.characters.slice(0, 4);
  const readyHint = (() => {
    if (!other) return 'Поделись кодом комнаты со вторым игроком. Когда он подключится, вы оба нажмёте «Готов».';
    if (myReady && other.ready) return 'Отлично, оба готовы! Открываем выбор секретных персонажей…';
    if (myReady) return 'Ты готов. Ждём, пока соперник нажмёт «Готов».';
    if (other.ready) return `${other.name} уже готов. Нажми «Готов», чтобы перейти к выбору секретов.`;
    return 'Когда оба нажмут «Готов», откроется выбор секретных персонажей.';
  })();

  async function copyCode() {
    const text = room.code;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand('copy');
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }
    play(ok ? 'select' : 'click');
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function changeUniverse(id: string) {
    if (!canChangeUniverse || id === room.universeId) return;
    play('select');
    onSetUniverse(id);
  }

  function toggleReady() {
    play(myReady ? 'click' : 'select');
    onToggleReady(!myReady);
  }

  return (
    <div className="app-shell bg-comic online-screen lobby-screen">
      <OnlineTopBar
        roomCode={room.code}
        status={status}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onLeave={onLeave}
        play={play}
      />

      <main className="lobby-main container">
        <div className="lobby-head">
          <span className="kicker kicker--sun">
            <Sparkles size={14} strokeWidth={3} aria-hidden="true" />
            Лобби · Раунд {room.round} · {deck.universe.name}
          </span>
          <h1 className="lobby-title">{bothPresent ? 'Оба в сборе!' : 'Ждём второго игрока'}</h1>
          <p className="lobby-sub">
            {bothPresent
              ? 'Игрок 1 выбирает вселенную, пока вы не начали. Когда оба нажмёте «Готов», каждый на своём устройстве выберет секретного персонажа.'
              : 'Ты создал комнату. Передай код второму игроку — как только он подключится, здесь появится его имя и статус.'}
          </p>
        </div>

        <div className="lobby-grid">
          <section className="lobby-card panel" aria-labelledby="lobby-code-title">
            <div className="room-code-block">
              <span className="kicker" id="lobby-code-title">
                Код комнаты
              </span>
              <div className="room-code-row">
                <div className="room-code" aria-label={`Код комнаты ${room.code.split('').join(' ')}`}>
                  {room.code.split('').map((symbol, index) => (
                    <span key={`${symbol}-${index}`}>{symbol}</span>
                  ))}
                </div>
                <Button
                  variant={copied ? 'primary' : 'secondary'}
                  icon={copied ? <Check size={18} strokeWidth={3} /> : <Copy size={18} strokeWidth={2.8} />}
                  onClick={copyCode}
                  aria-label="Скопировать код комнаты"
                >
                  {copied ? 'Скопировано!' : 'Копировать'}
                </Button>
              </div>
              <p className="room-code-hint">
                <UserPlus size={16} strokeWidth={2.8} aria-hidden="true" />
                Второй игрок открывает игру на своём устройстве по тому же адресу и вводит этот код в поле «Войти в
                комнату».
              </p>
            </div>

            <div className="lobby-players">
              <h2 className="lobby-section-title">Игроки</h2>
              <ul className="lobby-player-list">
                {(['p1', 'p2'] as OnlinePlayerId[]).map((id) => {
                  const player = room.players[id];
                  const isMe = id === you.playerId;
                  if (!player) {
                    return (
                      <li className="lobby-player is-empty" key={id}>
                        <span className="lobby-player__avatar" aria-hidden="true">
                          <LoaderCircle size={18} strokeWidth={2.8} />
                        </span>
                        <span className="lobby-player__copy">
                          <strong>{onlinePlayerLabel(id)}</strong>
                          <small>Ожидаем подключение…</small>
                        </span>
                        <span className="lobby-status lobby-status--waiting">Ждём</span>
                      </li>
                    );
                  }
                  const isHostPlayer = id === room.hostId;
                  return (
                    <li className={`lobby-player ${isMe ? 'is-me' : ''}`} key={id}>
                      <span className={`lobby-player__avatar player-${id === 'p1' ? 1 : 2}`} aria-hidden="true">
                        {id === 'p1' ? '1' : '2'}
                      </span>
                      <span className="lobby-player__copy">
                        <strong>
                          {player.name}
                          {isMe ? <em> (ты)</em> : null}
                        </strong>
                        <small>
                          {isHostPlayer ? 'Создатель комнаты' : 'Подключился по коду'}
                          {isMe ? ' · это твоё устройство' : ''}
                        </small>
                      </span>
                      {!player.connected ? (
                        <span className="lobby-status lobby-status--offline">
                          <WifiOff size={13} strokeWidth={3} aria-hidden="true" />
                          Отключился
                        </span>
                      ) : player.ready ? (
                        <span className="lobby-status lobby-status--ready">
                          <Check size={13} strokeWidth={3.2} aria-hidden="true" />
                          Готов
                        </span>
                      ) : (
                        <span className="lobby-status lobby-status--waiting">В лобби</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lobby-ready">
              <Button
                size="lg"
                variant={myReady ? 'secondary' : 'primary'}
                icon={myReady ? <Check size={20} strokeWidth={3} /> : <ShieldCheck size={20} strokeWidth={2.8} />}
                onClick={toggleReady}
                disabled={!iAmConnected}
                className="lobby-ready__btn"
              >
                {myReady ? 'Я передумал' : 'Я готов'}
              </Button>
              <p className="lobby-ready__hint" aria-live="polite">
                {readyHint}
              </p>
            </div>
          </section>

          <section className="lobby-universe panel" aria-labelledby="lobby-universe-title">
            <div className="lobby-universe__head">
              <span className="kicker">Вселенная комнаты</span>
              <h2 className="lobby-universe__title" id="lobby-universe-title">
                {deck.universe.name}
              </h2>
              <p className="lobby-universe__text">{deck.universe.description}</p>
              <div className="lobby-universe__meta">
                <span className="chip chip--sun">
                  {deck.characters.length} {plural(deck.characters.length, ['персонаж', 'персонажа', 'персонажей'])}
                </span>
                <span className="chip">
                  {deck.questions.length} {plural(deck.questions.length, ['вопрос', 'вопроса', 'вопросов'])}
                </span>
                <span className="chip chip--ink">{deck.universe.badge}</span>
              </div>
            </div>

            <div className="lobby-preview" aria-hidden="true">
              {preview.map((brawler) => (
                <div className="lobby-preview__item" key={brawler.id}>
                  <MiniBrawlerCard brawler={brawler} />
                </div>
              ))}
              <div className="lobby-preview__more">
                <strong>+{Math.max(0, deck.characters.length - preview.length)}</strong>
                <span>ещё</span>
              </div>
            </div>

            <div className="lobby-universe__choose">
              {canChangeUniverse ? (
                <>
                  <span className="kicker lobby-universe__choose-label">Сменить вселенную</span>
                  <div className="lobby-universe__tabs" role="group" aria-label="Выбери вселенную для комнаты">
                    {UNIVERSES.map((u) => {
                      const active = u.id === room.universeId;
                      return (
                        <button
                          key={u.id}
                          type="button"
                          className={`universe-tab ${active ? 'is-active' : ''}`}
                          aria-pressed={active}
                          onClick={() => changeUniverse(u.id)}
                        >
                          <span
                            className="universe-tab__dot"
                            style={{ background: u.accent }}
                            aria-hidden="true"
                          />
                          <span className="universe-tab__name">
                            {u.id === 'star-wars' ? 'Star Wars' : u.id === 'harry-potter' ? 'Гарри Поттер' : u.name}
                          </span>
                          <small>{u.characters.length}</small>
                        </button>
                      );
                    })}
                  </div>
                  <p className="lobby-universe__note">
                    <Crown size={15} strokeWidth={2.8} aria-hidden="true" />
                    Ты создатель комнаты: можешь сменить вселенную, пока оба не готовы. После смены готовность
                    сбрасывается.
                  </p>
                </>
              ) : (
                <p className="lobby-universe__note">
                  <Crown size={15} strokeWidth={2.8} aria-hidden="true" />
                  Вселенную выбирает создатель комнаты — Игрок 1. Если нужно сменить колоду, попроси его об этом до
                  старта.
                </p>
              )}
            </div>

            {other ? (
              <div className="lobby-next">
                <ArrowRight size={17} strokeWidth={3} aria-hidden="true" />
                Дальше: выбор секретного персонажа на каждом устройстве.
              </div>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
