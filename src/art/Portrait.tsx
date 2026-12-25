import type { PortraitRenderer } from './ink';
import { UNIVERSE_MODULES } from '../universes';
import { spike } from './example-spike';
import { set1 } from './sets/set1';
import { set2 } from './sets/set2';
import { set3 } from './sets/set3';
import { set4 } from './sets/set4';

const PORTRAITS: Record<string, PortraitRenderer> = {
  ...set1,
  ...set2,
  ...set3,
  ...set4,
  spike,
};

for (const module of UNIVERSE_MODULES) {
  for (const [id, render] of Object.entries(module.portraits)) {
    if (!(id in PORTRAITS)) PORTRAITS[id] = render;
  }
}

interface BrawlerPortraitProps {
  id: string;
  className?: string;
}

/**
 * Оригинальный стилизованный портрет бойца (не официальный арт).
 * SVG-холст 160×160, прозрачный фон, рисуется поверх цветной подложки карточки.
 */
export function BrawlerPortrait({ id, className = '' }: BrawlerPortraitProps) {
  const render = PORTRAITS[id];
  return (
    <svg
      viewBox="0 0 160 160"
      className={`portrait ${className}`.trim()}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      data-portrait={id}
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {render ? (
          render()
        ) : (
          <>
            <circle cx="80" cy="84" r="46" fill="#FFC400" stroke="#111111" strokeWidth="5" />
            <path
              d="M64 74c0-11 7-18 16-18s16 7 16 18c0 8-4 12-10 16-4 3-5 5-5 9"
              fill="none"
              stroke="#111111"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="81" cy="112" r="5" fill="#111111" />
          </>
        )}
      </g>
    </svg>
  );
}
