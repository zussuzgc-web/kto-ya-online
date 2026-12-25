import { INK, INK_STROKE, type PortraitRenderer } from './ink';

/**
 * Эталонный портрет для художников-агентов: кактус-бойца Спайка.
 * Холст 160×160, плоские заливки, обводка INK 4–4.5, без градиентов и фильтров.
 */
export const spike: PortraitRenderer = () => (
  <>
    {/* Задние колючки */}
    <path d="M47 78 L29 68 L49 91 Z" fill="#8BDD72" {...INK_STROKE} />
    <path d="M113 78 L131 68 L111 91 Z" fill="#8BDD72" {...INK_STROKE} />
    <path d="M37 116 L19 114 L38 129 Z" fill="#8BDD72" {...INK_STROKE} />
    <path d="M123 116 L141 114 L122 129 Z" fill="#8BDD72" {...INK_STROKE} />
    <path d="M46 143 L29 148 L50 154 Z" fill="#8BDD72" {...INK_STROKE} />
    <path d="M114 143 L131 148 L110 154 Z" fill="#8BDD72" {...INK_STROKE} />

    {/* Тело-кактус */}
    <path
      d="M80 62 C50 62 35 88 35 120 C35 148 52 170 80 170 C108 170 125 148 125 120 C125 88 110 62 80 62 Z"
      fill="#46B85B"
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d="M52 138 C58 156 103 158 110 138" fill="none" stroke="#2D9248" strokeWidth={4} strokeLinecap="round" />

    {/* Лицо */}
    <ellipse cx="65" cy="104" rx="5" ry="8.5" fill={INK} />
    <circle cx="63.4" cy="101" r="1.9" fill="#FFFDF5" />
    <ellipse cx="95" cy="104" rx="5" ry="8.5" fill={INK} />
    <circle cx="93.4" cy="101" r="1.9" fill="#FFFDF5" />

    <path d="M55 120 Q80 149 105 120 Z" fill="#2A1A12" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M69 138 Q80 131 91 138 Q86 146 80 146 Q74 146 69 138 Z" fill="#FF5D8F" stroke={INK} strokeWidth={3} />

    {/* Розовый цветок на макушке */}
    <circle cx="80" cy="25" r="12" fill="#FF7EB3" {...INK_STROKE} />
    <circle cx="62" cy="36" r="12" fill="#FF7EB3" {...INK_STROKE} />
    <circle cx="98" cy="36" r="12" fill="#FF7EB3" {...INK_STROKE} />
    <circle cx="64" cy="56" r="12" fill="#FF7EB3" {...INK_STROKE} />
    <circle cx="96" cy="56" r="12" fill="#FF7EB3" {...INK_STROKE} />
    <circle cx="80" cy="43" r="12.5" fill="#FFD23F" {...INK_STROKE} />
    <circle cx="76" cy="39" r="3" fill="#FFF3B0" />
  </>
);
