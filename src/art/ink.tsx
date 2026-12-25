import type { ReactNode } from 'react';

/** Общий чёрный контур всех портретов. */
export const INK = '#111111';

/** Базовые цвета кожи/материалов (можно смело брать свои оттенки). */
export const SKIN = {
  porcelain: '#F8D9BD',
  peach: '#F2BE8C',
  tan: '#D99A62',
  bronze: '#B87745',
  umber: '#8A5A3C',
  deep: '#6B4630',
  paleGreen: '#A9C47F',
  undead: '#D9D4C7',
  ghostPurple: '#9A78D1',
  metal: '#B8C4D6',
} as const;

export const INK_STROKE = {
  stroke: INK,
  strokeWidth: 4.5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

export const THIN_STROKE = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

interface EyeProps {
  cx: number;
  cy: number;
  r?: number;
  pupil?: string;
  /** Куда смотрит зрачок. */
  look?: 'center' | 'left' | 'right';
  /** Прищур: 0 — обычный глаз, 1 — уверенный/сердитый. */
  squint?: 0 | 1 | 2;
}

/** Один мультяшный глаз: белок, зрачок и блик. */
export function Eye({ cx, cy, r = 5.5, pupil = INK, look = 'center', squint = 0 }: EyeProps) {
  const dx = look === 'left' ? -r * 0.35 : look === 'right' ? r * 0.35 : 0;
  const ry = r * (1.3 - squint * 0.12);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={ry} fill="#FFFDF5" stroke={INK} strokeWidth={2.8} />
      <circle cx={cx + dx} cy={cy + r * 0.2} r={r * 0.52} fill={pupil} />
      <circle cx={cx + dx - r * 0.2} cy={cy - r * 0.1} r={r * 0.2} fill="#FFFFFF" />
      {squint > 0 ? (
        <path
          d={`M${cx - r - 1} ${cy - ry - 1} L${cx + r + 1} ${cy - ry + r * 0.55}`}
          fill="none"
          stroke={INK}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
}

interface EyesProps {
  cx: number;
  cy: number;
  gap?: number;
  r?: number;
  pupil?: string;
  look?: 'center' | 'left' | 'right';
  squint?: 0 | 1 | 2;
}

/** Пара глаз, симметрично относительно cx. */
export function Eyes({ cx, cy, gap = 23, r = 5.5, pupil = INK, look = 'center', squint = 0 }: EyesProps) {
  return (
    <>
      <Eye cx={cx - gap / 2} cy={cy} r={r} pupil={pupil} look={look} squint={squint} />
      <Eye cx={cx + gap / 2} cy={cy} r={r} pupil={pupil} look={look} squint={squint} />
    </>
  );
}

/** Румянец на щеках. */
export function Blush({ cx, cy, gap = 36, rx = 7, ry = 4, fill = '#FF7E7E', opacity = 0.55 }: {
  cx: number;
  cy: number;
  gap?: number;
  rx?: number;
  ry?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g fill={fill} opacity={opacity}>
      <ellipse cx={cx - gap / 2} cy={cy} rx={rx} ry={ry} />
      <ellipse cx={cx + gap / 2} cy={cy} rx={rx} ry={ry} />
    </g>
  );
}

/** Маленькая четырёхлучевая искра (декоративная деталь, не перегружайте). */
export function Sparkle({ x, y, size = 8, fill = '#FFFDF5', stroke = INK }: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  stroke?: string;
}) {
  const s = size;
  return (
    <path
      d={`M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
  );
}

export type PortraitRenderer = () => ReactNode;
