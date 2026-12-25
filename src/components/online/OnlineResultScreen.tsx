import { useEffect, useRef } from 'react';
import { LogOut, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { getDeck } from '../../data/universes';
import type { PlaySound } from '../../hooks/useSound';
import {
  onlinePlayerLabel,
  type ConnectionStatus,
  type OnlinePlayerId,
  type RoomState,
  type YouState,
} from '../../online/types';
import { BrawlerCard } from '../BrawlerCard';
import { Button } from '../Button';
import { Confetti } from './Confetti';
import { OnlineTopBar } from './OnlineTopBar';

interface OnlineResultScreenProps {
  room: RoomState;
  you: YouState;
  status: ConnectionStatus;
  onRematch: () => void;
  onLeave: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
}

export function OnlineResultScreen({
  room,
  you,
  status,
  onRematch,
  onLeave,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
}: OnlineResultScreenProps) {
  const deck = getDeck(room.universeId);
  const winnerId: OnlinePlayerId = room.winnerId ?? you.playerId;
  const winnerName = onlinePlayerLabel(winnerId);
  const isWinner = winnerId === you.playerId;
  const playedRef = useRef(false);

  useEffect(() => {
    if (playedRef.current) return;
    playedRef.current = true;
    play(isWinner ? 'win' : 'no');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lead = isWinner
    ? 'Ты первым сообщил, что вычислил персонажа. Оба секрета раскрыты — самое время проверить ответ вслух!'
    : `${winnerName} первым сообщил, что вычислил персонажа. Оба секрета раскрыты — проверьте ответ вслух!`;

  const ids: OnlinePlayerId[] = ['p1', 'p2'];

  return (
    <div className="app-shell result-screen online-result-screen">
      <Confetti />
      <OnlineTopBar
        roomCode={room.code}
        status={status}
        onOpenRules={onOpenRules}
        soundOn={soundOn}
        onToggleSound={onToggleSound}
        onLeave={onLeave}
        play={play}
      />

      <main className="result-main container online-result-main">
        <section className="result-copy" aria-labelledby="online-result-title">
          <span className="kicker kicker--sun">
            <Trophy size={14} strokeWidth={3} aria-hidden="true" />
            Раунд {room.round} · секреты раскрыты
          </span>
          <h1 className="result-title" id="online-result-title">
            {isWinner ? 'Ты угадал!' : `${winnerName} угадал!`}
          </h1>
          <p className="result-lead">{lead}</p>

          <div className="result-score">
            <span className="result-score__label">Счёт серии</span>
            <div className="result-score__row">
              {ids.map((id, index) => (
                <span key={id} className="result-score__fragment">
                  {index === 1 ? (
                    <span className="result-score__colon" aria-hidden="true">
                      :
                    </span>
                  ) : null}
                  <span
                    className={`result-score__pill score-chip--${id === 'p1' ? 1 : 2} ${
                      winnerId === id ? 'is-winner' : ''
                    }`}
                  >
                    <span className="result-score__name">
                      {onlinePlayerLabel(id)}
                      {id === you.playerId ? ' (ты)' : ''}
                    </span>
                    <strong>{room.scores[id] ?? 0}</strong>
                    {winnerId === id ? <Trophy size={15} strokeWidth={2.8} aria-label="Победитель раунда" /> : null}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="result-actions">
            <Button
              size="lg"
              icon={<RotateCcw size={20} strokeWidth={3} />}
              onClick={() => {
                play('ask');
                onRematch();
              }}
            >
              Реванш
            </Button>
            <Button
              size="lg"
              variant="secondary"
              icon={<LogOut size={20} strokeWidth={2.8} />}
              onClick={() => {
                play('click');
                onLeave();
              }}
            >
              Выйти из комнаты
            </Button>
          </div>
          <p className="result-next-note">
            <Sparkles size={15} strokeWidth={2.8} aria-hidden="true" />
            Реванш начнётся сразу с выбора новых секретов. Вселенная останется прежней: {deck.universe.name}.
          </p>
        </section>

        <section className="duel-stage" aria-label="Секреты раунда">
          <div className="result-stage__sun" aria-hidden="true" />
          <div className="duel-head">
            <span className="kicker kicker--sun">
              <Sparkles size={14} strokeWidth={3} aria-hidden="true" />
              Что было загадано
            </span>
            <h2 className="duel-title">Секреты раскрыты</h2>
          </div>

          <div className="duel-cards">
            {ids.map((id, index) => {
              const player = room.players[id];
              const secret = player?.secretId ? deck.characterById[player.secretId] ?? null : null;
              if (!player || !secret) return null;
              const isLoserCard = id !== winnerId;
              return (
                <article
                  key={id}
                  className={`duel-card duel-card--${index + 1} ${isLoserCard ? 'is-guessed' : 'is-winner-card'}`}
                >
                  <div className="duel-card__head">
                    <span className="duel-card__who">
                      <span
                        className={`player-dot player-dot--${id === 'p1' ? 1 : 2}`}
                        aria-hidden="true"
                      />
                      {player.name}
                      {id === you.playerId ? ' (ты)' : ''}
                    </span>
                    {id === winnerId ? (
                      <span className="duel-card__badge">
                        <Trophy size={12} strokeWidth={3} aria-hidden="true" />
                        победитель
                      </span>
                    ) : null}
                  </div>
                  <div className="duel-card__card">
                    <BrawlerCard brawler={secret} variant="result" />
                  </div>
                  {isLoserCard ? (
                    <span className="duel-card__ribbon" aria-label="Секрет разгадан">
                      разгадан!
                    </span>
                  ) : (
                    <span className="duel-card__foot">Секрет победителя</span>
                  )}
                  {!player.connected ? (
                    <span className="duel-card__offline">сейчас не в сети</span>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <p>
          Фанатский проект. Персонажи и их изображения принадлежат правообладателям; картинки взяты из открытых
          источников и используются в некоммерческих целях.
        </p>
        <span className="site-footer__tag">
          {deck.universe.name} · {deck.universe.meta}
        </span>
      </footer>
    </div>
  );
}
