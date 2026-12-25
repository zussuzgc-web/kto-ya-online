import type { CSSProperties, ReactNode } from 'react';

function starPoints(spikes: number, outer: number, inner: number, cx = 100, cy = 100): string {
  const points: string[] = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const angle = (Math.PI / spikes) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? outer : inner;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(' ');
}

interface StarburstProps {
  children: ReactNode;
  className?: string;
  fill?: string;
  style?: CSSProperties;
}

export function Starburst({ children, className = '', fill = 'var(--sun)', style }: StarburstProps) {
  const points = starPoints(14, 98, 80);
  return (
    <div className={`starburst ${className}`.trim()} style={style}>
      <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <polygon points={points} fill={fill} stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" />
      </svg>
      <span className="starburst__label">{children}</span>
    </div>
  );
}

/** Небольшая наклейка-звезда с текстом (для бейджей). */
export function MiniBurst({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`mini-burst ${className}`.trim()}>
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <polygon
          points={starPoints(12, 58, 46, 60, 60)}
          fill="var(--orange)"
          stroke="var(--ink)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="mini-burst__label">{children}</span>
    </span>
  );
}
