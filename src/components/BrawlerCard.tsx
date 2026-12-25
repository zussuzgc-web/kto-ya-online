import type { CSSProperties, ReactNode } from 'react';
import { Check } from 'lucide-react';
import { getCharacterBadgeLabel, getCharacterMeta } from '../game/labels';
import type { Brawler } from '../game/types';
import { CharacterVisual } from './CharacterVisual';
import { CharacterBadgeIcon } from './RoleIcon';

type CardVariant = 'board' | 'pick' | 'hero' | 'result';

interface BrawlerCardProps {
  brawler: Brawler;
  index?: number;
  variant?: CardVariant;
  eliminated?: boolean;
  selected?: boolean;
  /** Запустить анимацию вычёркивания (только в момент, когда игрок убрал карточку). */
  justEliminated?: boolean;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  decorative?: boolean;
}

const FX_PARTICLES = [
  { dx: '-36px', dy: '-34px', rot: '-140deg', color: 'var(--sun)', delay: '20ms', size: 10, round: false },
  { dx: '36px', dy: '-38px', rot: '160deg', color: 'var(--red)', delay: '50ms', size: 9, round: true },
  { dx: '-42px', dy: '6px', rot: '-90deg', color: 'var(--teal-bright)', delay: '30ms', size: 8, round: false },
  { dx: '40px', dy: '10px', rot: '110deg', color: 'var(--orange)', delay: '70ms', size: 10, round: true },
  { dx: '-20px', dy: '-48px', rot: '-200deg', color: 'var(--card-accent)', delay: '0ms', size: 7, round: false },
  { dx: '22px', dy: '36px', rot: '80deg', color: 'var(--surface)', delay: '60ms', size: 8, round: true },
];

export function BrawlerCard({
  brawler,
  index,
  variant = 'board',
  eliminated = false,
  selected = false,
  justEliminated = false,
  onClick,
  className = '',
  style,
  decorative = false,
}: BrawlerCardProps) {
  const meta = getCharacterMeta(brawler);
  const badgeLabel = getCharacterBadgeLabel(brawler);
  const interactive = Boolean(onClick);

  const cardStyle = {
    '--card-bg': brawler.artBg,
    '--card-accent': brawler.artAccent,
    ...style,
  } as CSSProperties;

  const classes = [
    'brawler-card',
    `brawler-card--${variant}`,
    eliminated ? 'is-eliminated' : '',
    eliminated && justEliminated ? 'just-eliminated' : '',
    selected ? 'is-selected' : '',
    interactive ? 'is-interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = onClick
    ? variant === 'pick'
      ? `Загадать персонажа ${brawler.name}. ${meta}${badgeLabel ? `. ${badgeLabel}` : ''}`
      : eliminated
        ? `${brawler.name} — вычеркнут. Вернуть в кандидаты`
        : `${brawler.name} — кандидат. Вычеркнуть`
    : undefined;

  const iconSize = variant === 'hero' || variant === 'result' ? 18 : 14;

  const content = (
    <>
      <span className="brawler-card__art">
        <span className="brawler-card__rays" aria-hidden="true" />
        <CharacterVisual character={brawler} className="brawler-card__portrait" />
        {index ? (
          <span className="brawler-card__num" aria-hidden="true">
            {selected ? <Check size={15} strokeWidth={3.4} /> : String(index).padStart(2, '0')}
          </span>
        ) : null}
        <span className="brawler-card__role" title={badgeLabel}>
          <CharacterBadgeIcon character={brawler} size={iconSize} />
        </span>
      </span>
      <span className="brawler-card__stripe" aria-hidden="true" />
      <span className="brawler-card__info">
        <span className="brawler-card__name">{brawler.name}</span>
        {meta ? (
          <span className="brawler-card__meta">{variant === 'result' && decorative ? '' : meta}</span>
        ) : null}
      </span>
      {eliminated ? (
        <>
          <span className="brawler-card__slash" aria-hidden="true" />
          <span className="brawler-card__fx" aria-hidden="true">
            {FX_PARTICLES.map((particle, i) => (
              <i
                key={i}
                style={
                  {
                    '--fx-dx': particle.dx,
                    '--fx-dy': particle.dy,
                    '--fx-rot': particle.rot,
                    '--fx-color': particle.color,
                    '--fx-delay': particle.delay,
                    '--fx-size': `${particle.size}px`,
                    '--fx-radius': particle.round ? '50%' : '2px',
                  } as CSSProperties
                }
              />
            ))}
          </span>
          <span className="brawler-card__stamp" aria-hidden="true">
            Вычеркнут
          </span>
        </>
      ) : null}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        style={cardStyle}
        onClick={onClick}
        aria-pressed={variant === 'pick' ? selected : eliminated}
        aria-label={ariaLabel}
        data-brawler={brawler.id}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={classes} style={cardStyle} data-brawler={brawler.id}>
      {content}
    </div>
  );
}

/** Мини-карточка для итогов и списков (без meta-строки). */
export function MiniBrawlerCard({
  brawler,
  className = '',
  children,
}: {
  brawler: Brawler;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`brawler-card brawler-card--mini ${className}`.trim()}
      style={{ '--card-bg': brawler.artBg, '--card-accent': brawler.artAccent } as CSSProperties}
    >
      <span className="brawler-card__art">
        <span className="brawler-card__rays" aria-hidden="true" />
        <CharacterVisual character={brawler} className="brawler-card__portrait" />
      </span>
      <span className="brawler-card__stripe" aria-hidden="true" />
      <span className="brawler-card__info">
        <span className="brawler-card__name">{brawler.name}</span>
        {children}
      </span>
    </div>
  );
}
