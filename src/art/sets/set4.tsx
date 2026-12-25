import { Blush, INK, INK_STROKE, THIN_STROKE, type PortraitRenderer } from '../ink';

/** Пятиконечная звезда (для колпака Сэнди). */
function Star({
  cx,
  cy,
  r,
  fill,
  stroke = INK,
  strokeWidth = 4,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.46;
    return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />;
}

/** Левая металлическая клешня-пушка Тика (правая — зеркальная копия). */
function TickCannon() {
  return (
    <g transform="rotate(38 46 138)">
      <path d="M26 126 L8 115 L14 136 Z" fill="#B8C4D6" {...INK_STROKE} />
      <path d="M26 150 L8 161 L14 140 Z" fill="#B8C4D6" {...INK_STROKE} />
      <circle cx="20" cy="138" r="7.5" fill="#1E4E9E" {...THIN_STROKE} />
      <rect x="24" y="124" width="44" height="28" rx="8" fill="#8E99AB" {...INK_STROKE} />
      <rect x="30" y="129" width="28" height="6" rx="3" fill="#C6D0DF" />
      <path d="M42 124 L42 152 M54 124 L54 152" fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
}

/** Левая жёлтая перчатка Макс (правая — зеркальная копия). */
function MaxGlove() {
  return (
    <g>
      <path d="M40 140 L56 144 L52 166 L36 162 Z" fill="#E0A800" {...INK_STROKE} />
      <path
        d="M10 142 C10 130 24 122 36 128 C46 132 48 144 44 152 C40 162 26 164 16 158 C10 154 8 148 10 142 Z"
        fill="#FFC400"
        {...INK_STROKE}
      />
      <path d="M26 128 C32 121 43 124 44 133 C44 139 36 142 29 138" fill="#FFC400" {...INK_STROKE} />
      <path d="M14 146 Q22 149 29 146 M16 153 Q24 156 31 152" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

export const set4: Record<string, PortraitRenderer> = {
  // 1. Роза — [purple, green]: тёмная кожа, фиолетовые волосы, росток, топ, «листовые» перчатки.
  rosa: () => (
    <>
      {/* Задний объём волос */}
      <path
        d="M80 44 C62 44 52 52 46 62 C36 64 29 76 32 88 C23 96 23 112 35 118 C38 128 52 132 62 128 L98 128 C108 132 122 128 125 118 C137 112 137 96 128 88 C131 76 124 64 114 62 C108 52 98 44 80 44 Z"
        fill="#8B4DD9"
        {...INK_STROKE}
      />
      <circle cx="38" cy="80" r="10" fill="#8B4DD9" {...INK_STROKE} />
      <circle cx="39" cy="104" r="9" fill="#8B4DD9" {...INK_STROKE} />
      <circle cx="122" cy="80" r="10" fill="#8B4DD9" {...INK_STROKE} />
      <circle cx="121" cy="104" r="9" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M50 70 C54 60 62 54 72 52" fill="none" stroke="#B07BF0" strokeWidth={4} strokeLinecap="round" />
      <path d="M96 54 C104 58 108 64 110 72" fill="none" stroke="#B07BF0" strokeWidth={4} strokeLinecap="round" />

      {/* Зелёный росток на макушке */}
      <path d="M80 54 C80 46 80 40 80 32" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <path d="M80 54 C80 46 80 40 80 32" fill="none" stroke="#58C95C" strokeWidth={5} strokeLinecap="round" />
      <path d="M80 37 C70 23 54 21 46 27 C54 39 70 41 80 37 Z" fill="#58C95C" {...INK_STROKE} />
      <path d="M80 37 C90 23 106 21 114 27 C106 39 90 41 80 37 Z" fill="#58C95C" {...INK_STROKE} />
      <path d="M56 29 C64 31 72 34 79 36 M104 29 C96 31 88 34 81 36" fill="none" stroke="#2C8B47" strokeWidth={3} strokeLinecap="round" />
      <path d="M80 36 C82 29 87 23 93 21 C95 29 89 36 80 36 Z" fill="#8BE07A" {...THIN_STROKE} />
      <path d="M80 36 C78 29 73 23 67 21 C65 29 71 36 80 36 Z" fill="#58C95C" {...THIN_STROKE} />

      {/* Фиолетовый топ */}
      <path d="M58 126 C42 130 32 142 28 166 L132 166 C128 142 118 130 102 126 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M64 134 Q80 144 96 134" fill="none" stroke="#6C35B8" strokeWidth={5} strokeLinecap="round" />

      {/* Шея */}
      <path d="M68 116 L92 116 L94 132 L66 132 Z" fill="#8A5A3C" {...INK_STROKE} />

      {/* Уши и зелёные серьги-кольца */}
      <circle cx="51" cy="96" r="8" fill="#8A5A3C" {...INK_STROKE} />
      <circle cx="109" cy="96" r="8" fill="#8A5A3C" {...INK_STROKE} />
      <circle cx="49" cy="109" r="6" fill="#58C95C" {...THIN_STROKE} />
      <circle cx="111" cy="109" r="6" fill="#58C95C" {...THIN_STROKE} />

      {/* Лицо */}
      <ellipse cx="80" cy="93" rx="28" ry="31" fill="#8A5A3C" {...INK_STROKE} />

      {/* Передняя чёлка */}
      <path
        d="M50 90 C48 66 62 54 82 54 C100 54 111 66 110 90 C104 76 96 70 86 70 C82 76 74 80 64 78 C58 80 54 84 50 90 Z"
        fill="#8B4DD9"
        {...INK_STROKE}
      />
      <path d="M62 68 C68 62 76 59 86 60" fill="none" stroke="#B07BF0" strokeWidth={3.5} strokeLinecap="round" />

      {/* Брови, глаза, нос */}
      <path d="M60 85 Q66 82 73 86" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M100 85 Q94 82 87 86" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx="68" cy="94" rx="6.5" ry="5.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="69.5" cy="95" r="3.4" fill={INK} />
      <circle cx="68.5" cy="93.6" r="1.3" fill="#FFFFFF" />
      <ellipse cx="92" cy="94" rx="6.5" ry="5.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="93.5" cy="95" r="3.4" fill={INK} />
      <circle cx="92.5" cy="93.6" r="1.3" fill="#FFFFFF" />
      <path d="M77 100 Q80 104 84 101" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />

      {/* Уверенная широкая улыбка */}
      <path d="M60 102 Q80 107 100 102 Q97 120 80 120 Q63 120 60 102 Z" fill="#35191A" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M64 105 Q80 109 96 105 L93 111 Q80 115 67 111 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3} strokeLinejoin="round" />

      {/* Левая перчатка-лист */}
      <rect x="34" y="142" width="22" height="24" rx="6" transform="rotate(-38 45 154)" fill="#2C8B47" {...INK_STROKE} />
      <path d="M28 114 C12 120 4 138 8 150 C14 164 38 166 50 152 C58 142 48 122 28 114 Z" fill="#46B85B" {...INK_STROKE} />
      <path d="M22 124 C14 132 11 142 13 150" fill="none" stroke="#8BE07A" strokeWidth={4} strokeLinecap="round" />
      <path d="M28 132 L36 138 M22 140 L34 146 M20 148 L30 153" fill="none" stroke="#2C8B47" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M46 130 C54 128 60 136 56 144 C52 150 44 148 42 142" fill="#58C95C" {...INK_STROKE} />

      {/* Правая перчатка-лист */}
      <g transform="translate(160 0) scale(-1 1)">
        <rect x="34" y="142" width="22" height="24" rx="6" transform="rotate(-38 45 154)" fill="#2C8B47" {...INK_STROKE} />
        <path d="M28 114 C12 120 4 138 8 150 C14 164 38 166 50 152 C58 142 48 122 28 114 Z" fill="#46B85B" {...INK_STROKE} />
        <path d="M22 124 C14 132 11 142 13 150" fill="none" stroke="#8BE07A" strokeWidth={4} strokeLinecap="round" />
        <path d="M28 132 L36 138 M22 140 L34 146 M20 148 L30 153" fill="none" stroke="#2C8B47" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M46 130 C54 128 60 136 56 144 C52 150 44 148 42 142" fill="#58C95C" {...INK_STROKE} />
      </g>
    </>
  ),

  // 2. Биби — [pink, purple]: чёрный помпадур, жвачка, розовая куртка, фиолетовый топ, бита на плече.
  bibi: () => (
    <>
      {/* Розовая куртка */}
      <path d="M54 124 C36 130 24 144 20 166 L140 166 C136 144 124 130 106 124 Z" fill="#FF6FAE" {...INK_STROKE} />
      <path d="M30 142 C38 134 46 130 56 127" fill="none" stroke="#E24C92" strokeWidth={5} strokeLinecap="round" />
      <path d="M130 142 C122 134 114 130 104 127" fill="none" stroke="#E24C92" strokeWidth={5} strokeLinecap="round" />

      {/* Фиолетовый топ и лацканы */}
      <path d="M64 128 L80 148 L96 128 L106 166 L54 166 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M58 123 C64 133 72 142 80 150 L68 158 C58 150 50 139 46 131 Z" fill="#FF86BC" {...INK_STROKE} />
      <path d="M102 123 C96 133 88 142 80 150 L92 158 C102 150 110 139 114 131 Z" fill="#FF86BC" {...INK_STROKE} />
      <circle cx="67" cy="140" r="3" fill="#8B4DD9" stroke={INK} strokeWidth={2.5} />
      <circle cx="93" cy="140" r="3" fill="#8B4DD9" stroke={INK} strokeWidth={2.5} />

      {/* Шея */}
      <path d="M69 114 L91 114 L94 130 L66 130 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Серая бейсбольная бита на плече */}
      <g transform="rotate(10 132 112)">
        <rect x="125" y="110" width="14" height="62" rx="7" fill="#E3E8F0" {...INK_STROKE} />
        <path d="M126 132 L138 132 M126 142 L138 142" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <rect x="118" y="52" width="28" height="68" rx="13" fill="#B8C4D6" {...INK_STROKE} />
        <ellipse cx="132" cy="57" rx="8" ry="3.5" fill="#DCE3EC" />
        <path d="M125 80 C129 78 135 78 139 80" fill="none" stroke="#8E99AB" strokeWidth={4} strokeLinecap="round" />
      </g>

      {/* Задний объём чёрных волос */}
      <path d="M50 98 C40 76 46 50 66 39 C84 29 108 33 114 54 C118 68 114 82 106 90 L58 106 Z" fill="#1C1C22" {...INK_STROKE} />

      {/* Уши */}
      <circle cx="52" cy="94" r="7" fill="#F2BE8C" {...INK_STROKE} />
      <circle cx="108" cy="94" r="7" fill="#F2BE8C" {...INK_STROKE} />

      {/* Лицо */}
      <ellipse cx="80" cy="92" rx="26" ry="29" fill="#F2BE8C" {...INK_STROKE} />

      {/* Помпадур */}
      <path
        d="M49 82 C42 62 52 38 78 32 C100 27 118 40 114 60 C112 68 108 74 104 78 C100 68 88 62 74 66 C64 69 56 76 49 82 Z"
        fill="#1C1C22"
        {...INK_STROKE}
      />
      <path d="M62 54 C72 42 90 40 102 48" fill="none" stroke="#454552" strokeWidth={4} strokeLinecap="round" />
      <path d="M56 66 C64 56 76 52 88 54" fill="none" stroke="#454552" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M58 64 C48 68 44 80 50 90 C52 80 56 74 64 72 Z" fill="#1C1C22" {...INK_STROKE} />

      {/* Фиолетовые серьги */}
      <circle cx="51" cy="103" r="4.5" fill="#8B4DD9" stroke={INK} strokeWidth={3} />
      <circle cx="109" cy="103" r="4.5" fill="#8B4DD9" stroke={INK} strokeWidth={3} />

      {/* Глаза с приспущенными веками и стрелками */}
      <ellipse cx="68" cy="88" rx="7" ry="6" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="70" cy="89.5" r="3.6" fill={INK} />
      <circle cx="68.8" cy="88" r="1.3" fill="#FFFFFF" />
      <path d="M59 88 Q67 81 76 87" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M59 88 L55 84" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <ellipse cx="93" cy="88" rx="7" ry="6" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="95" cy="89.5" r="3.6" fill={INK} />
      <circle cx="93.8" cy="88" r="1.3" fill="#FFFFFF" />
      <path d="M85 87 Q94 81 102 88" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M102 88 L106 84" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M60 77 Q67 72 75 76" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M100 76 Q94 72 86 76" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M78 97 Q81 101 85 98" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />

      <Blush cx={80} cy={100} gap={48} rx={7} ry={4} fill="#FF6FAE" opacity={0.4} />

      {/* Розовый пузырь жвачки */}
      <path d="M72 104 Q77 101 82 104" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx="79" cy="109" rx="5" ry="4.2" fill="#E24C92" {...THIN_STROKE} />
      <circle cx="90" cy="111" r="12.5" fill="#FF7EB3" {...INK_STROKE} />
      <path d="M82 106 C84 102 89 100 94 101" fill="none" stroke="#FFD1E6" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M84 119 C88 122 93 122 97 118" fill="none" stroke="#E24C92" strokeWidth={3} strokeLinecap="round" />
    </>
  ),

  // 3. Тик — [blue, red]: робот-бомба, зубастая улыбка, бандана с черепом, клешни-пушки.
  tick: () => (
    <>
      {/* Металлические клешни-пушки по бокам */}
      <g transform="translate(4 0)">
        <TickCannon />
      </g>
      <g transform="translate(156 0) scale(-1 1)">
        <TickCannon />
      </g>

      {/* Торс */}
      <path d="M54 136 C42 142 34 152 30 170 L130 170 C126 152 118 142 106 136 Z" fill="#1E4E9E" {...INK_STROKE} />
      <circle cx="64" cy="156" r="3.5" fill="#B8C4D6" {...THIN_STROKE} />
      <circle cx="96" cy="156" r="3.5" fill="#B8C4D6" {...THIN_STROKE} />

      {/* Голова-бомба */}
      <circle cx="80" cy="84" r="44" fill="#1E4E9E" {...INK_STROKE} />
      <path d="M45 68 C49 54 61 45 75 44" fill="none" stroke="#3F7AD8" strokeWidth={5} strokeLinecap="round" />

      {/* Маленькие злые глаза */}
      <path d="M58 73 L76 79 L73 86 L60 83 Z" fill="#FFFDF5" {...THIN_STROKE} />
      <circle cx="67" cy="81.5" r="3.2" fill={INK} />
      <path d="M102 73 L84 79 L87 86 L100 83 Z" fill="#FFFDF5" {...THIN_STROKE} />
      <circle cx="93" cy="81.5" r="3.2" fill={INK} />
      <path d="M56 64 L75 71" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M104 64 L85 71" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />

      {/* Огромная зубастая улыбка */}
      <path d="M45 89 Q80 99 115 89 Q111 118 80 120 Q49 118 45 89 Z" fill="#FFFDF5" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path
        d="M59 93 L59 108 M69.5 95 L69.5 115 M80 96 L80 118 M90.5 95 L90.5 115 M101 93 L101 108"
        fill="none"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Красная бандана с черепом */}
      <path d="M62 140 L98 140 L80 159 Z" fill="#E63946" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M42 120 Q80 137 118 120 L120 132 Q80 153 40 132 Z" fill="#E63946" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path
        d="M80 127 C75 127 72 130 72 134 C72 137 74 139 76 140 L76 145 C76 147 78 147 79 147 L81 147 C82 147 84 147 84 145 L84 140 C86 139 88 137 88 134 C88 130 85 127 80 127 Z"
        fill="#FFFDF5"
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <circle cx="77" cy="134" r="2" fill={INK} />
      <circle cx="83" cy="134" r="2" fill={INK} />
      <path d="M80 136.5 L79 138.8 L81 138.8 Z" fill={INK} />
      <path d="M80 141 L80 145" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />

      {/* Красная кнопка-детонатор и фитиль */}
      <rect x="67" y="32" width="26" height="12" rx="4" fill="#8E99AB" {...INK_STROKE} />
      <path d="M68 34 C68 20 92 20 92 34 Z" fill="#E63946" {...INK_STROKE} />
      <ellipse cx="75" cy="27" rx="3.5" ry="2" fill="#FF8A8A" />
      <path d="M92 34 C100 28 104 22 110 22" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M92 34 C100 28 104 22 110 22" fill="none" stroke="#E63946" strokeWidth={4} strokeLinecap="round" />
      <Star cx={114} cy={21} r={7.5} fill="#E63946" strokeWidth={3.5} />
    </>
  ),

  // 4. 8-Бит — [blue, red]: аркадный автомат, синяя кепка, светящиеся глаза, красный нос и кнопки.
  '8-bit': () => (
    <>
      {/* Корпус-автомат */}
      <rect x="36" y="54" width="88" height="118" rx="12" fill="#2F80ED" stroke={INK} strokeWidth={5} />
      <rect x="38.5" y="86" width="5" height="20" rx="2.5" fill="#E63946" />
      <rect x="38.5" y="110" width="5" height="8" rx="2.5" fill="#E63946" />
      <rect x="116.5" y="86" width="5" height="20" rx="2.5" fill="#E63946" />
      <rect x="116.5" y="110" width="5" height="8" rx="2.5" fill="#E63946" />

      {/* Белая передняя панель */}
      <rect x="46" y="60" width="68" height="114" rx="8" fill="#F4F7FB" {...INK_STROKE} />

      {/* Экран */}
      <rect x="50" y="67.5" width="60" height="45.5" rx="7" fill="#2F80ED" {...INK_STROKE} />
      <rect x="55" y="71.5" width="50" height="37" rx="4" fill="#16264F" {...THIN_STROKE} />
      <text x="80" y="82" textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight="900" fontSize="13" fill="#7FE9FF">
        8
      </text>
      {/* Светящиеся пиксельные глаза */}
      <rect x="58.5" y="84" width="11" height="10" rx="1" fill="#5FD8FF" />
      <rect x="60.5" y="85.5" width="4.5" height="3.5" rx="0.5" fill="#D9FAFF" />
      <rect x="90.5" y="84" width="11" height="10" rx="1" fill="#5FD8FF" />
      <rect x="92.5" y="85.5" width="4.5" height="3.5" rx="0.5" fill="#D9FAFF" />

      {/* Большой красный нос */}
      <circle cx="80" cy="101" r="9" fill="#E63946" {...INK_STROKE} />
      <ellipse cx="76.5" cy="97" rx="3" ry="2" fill="#FF9B9B" />

      {/* Панель управления */}
      <rect x="50" y="117" width="60" height="42" rx="7" fill="#DCE9F8" {...INK_STROKE} />
      {/* Джойстик */}
      <path d="M64 136 L60 121" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx="64" cy="136" rx="7.5" ry="5" fill="#E63946" {...THIN_STROKE} />
      <circle cx="59" cy="119" r="6" fill="#E63946" stroke={INK} strokeWidth={3.5} />
      <circle cx="57.3" cy="117.3" r="1.6" fill="#FFFDF5" />
      {/* Красные кнопки */}
      <circle cx="84" cy="129" r="5.5" fill="#E63946" stroke={INK} strokeWidth={3.5} />
      <circle cx="97" cy="129" r="5.5" fill="#E63946" stroke={INK} strokeWidth={3.5} />
      <circle cx="90.5" cy="139" r="4.5" fill="#E63946" stroke={INK} strokeWidth={3.5} />
      <circle cx="82.3" cy="127.3" r="1.4" fill="#FFFDF5" />
      <circle cx="95.3" cy="127.3" r="1.4" fill="#FFFDF5" />
      <circle cx="89" cy="137.3" r="1.2" fill="#FFFDF5" />
      {/* Монетоприёмник */}
      <rect x="74" y="147" width="12" height="8" rx="2" fill="#16264F" {...THIN_STROKE} />
      <path d="M80 148.5 L80 153.5" fill="none" stroke="#7FE9FF" strokeWidth={2} strokeLinecap="round" />

      {/* Синяя кепка */}
      <path d="M46 60 C46 26 114 26 114 60 Z" fill="#2F80ED" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cx="80" cy="34.5" r="5" fill="#E63946" stroke={INK} strokeWidth={3.5} />
      <circle cx="80" cy="48" r="6" fill="#FFFDF5" stroke={INK} strokeWidth={3} />
      <path d="M78 45 L84 48 L78 51 Z" fill="#2F80ED" />
      <path d="M41 58 C56 52 104 52 119 58 C122 62 120 67 114 68 L46 68 C40 67 38 62 41 58 Z" fill="#1E63D6" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    </>
  ),

  // 5. Сэнди — [purple, pink, yellow]: спальный колпак со звездой, закрытые глаза, розовая толстовка, белый пузырь.
  sandy: () => (
    <>
      {/* Розовая толстовка */}
      <path d="M54 122 C40 126 30 136 26 146 L16 172 L144 172 L134 146 C130 136 120 126 106 122 Z" fill="#FF6FAE" {...INK_STROKE} />

      {/* Жёлтые манжеты */}
      <path d="M14 148 L44 152 L40 172 L8 172 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M146 148 L116 152 L120 172 L152 172 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M22 153 L18 168 M30 154 L26 168 M38 155 L34 168" fill="none" stroke="#D9A300" strokeWidth={3} strokeLinecap="round" />
      <path d="M138 153 L142 168 M130 154 L134 168 M122 155 L126 168" fill="none" stroke="#D9A300" strokeWidth={3} strokeLinecap="round" />

      {/* Шея */}
      <path d="M68 114 L92 114 L94 130 L66 130 Z" fill="#F8D9BD" {...INK_STROKE} />

      {/* Жёлтый воротник-капюшон */}
      <path d="M50 124 C56 142 104 142 110 124 L118 129 C110 152 50 152 42 129 Z" fill="#FFC400" {...INK_STROKE} />
      {/* Шнурки */}
      <path d="M70 142 L66 164 M90 142 L94 164" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M70 142 L66 164 M90 142 L94 164" fill="none" stroke="#FFC400" strokeWidth={4} strokeLinecap="round" />

      {/* Лицо */}
      <ellipse cx="80" cy="94" rx="27" ry="28" fill="#F8D9BD" {...INK_STROKE} />

      {/* Хвост колпака (за капюшоном) */}
      <path d="M100 44 C116 40 130 52 128 68 C126 78 128 84 134 88 L122 98 C112 88 110 76 114 66 C116 58 110 52 100 54 Z" fill="#8B4DD9" {...INK_STROKE} />

      {/* Фиолетовый колпак-капюшон */}
      <path
        d="M40 106 C36 64 54 38 82 38 C110 38 126 62 122 104 C116 92 113 86 108 82 C102 72 92 68 80 68 C68 68 58 72 52 84 C47 90 43 98 40 106 Z"
        fill="#8B4DD9"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path d="M62 54 C54 66 48 82 46 98" fill="none" stroke="#6C35B8" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M52 52 C60 45 70 41 82 41" fill="none" stroke="#B07BF0" strokeWidth={5} strokeLinecap="round" />

      {/* Жёлтая звезда-эмблема на колпаке */}
      <Star cx={82} cy={57} r={10} fill="#FFC400" />
      <circle cx="79.5" cy="55" r="2" fill="#FFE27A" />

      {/* Звезда-помпон на конце хвоста */}
      <Star cx={133} cy={96} r={11.5} fill="#FFC400" />

      {/* Закрытые глаза, румянец, рот */}
      <path d="M62 93 Q68 99 74 93 M86 93 Q92 99 98 93" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M62 93 L58.5 91 M98 93 L101.5 91" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <Blush cx={80} cy={104} gap={40} rx={6} ry={3.5} fill="#FF6FAE" opacity={0.35} />
      <path d="M78 99 Q81 103 85 100" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M71 108 Q78 110 85 108 Q82 116 78 116 Q74 116 71 108 Z" fill="#8A3E4A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* Белый полупрозрачный пузырь из носа */}
      <ellipse cx="89" cy="104.5" rx="4" ry="3.2" fill="#FFFFFF" fillOpacity={0.85} stroke={INK} strokeWidth={3.5} />
      <circle cx="99" cy="112" r="10.5" fill="#FFFFFF" fillOpacity={0.88} stroke={INK} strokeWidth={4} />
      <path d="M92 108 C93.5 105 96 103 99 103" fill="none" stroke="#DDE6EC" strokeWidth={3} strokeLinecap="round" />
      <circle cx="94" cy="106" r="2" fill="#DDE6EC" />
    </>
  ),

  // 6. Эмз — [purple, pink]: небрежный пучок, пластырь на носу и щеке, надменное лицо, куртка, лак для волос.
  emz: () => (
    <>
      {/* Задний объём волос */}
      <path d="M46 100 C38 76 48 54 72 48 C98 42 118 58 116 84 C116 98 112 110 104 118 L54 118 C48 114 44 108 46 100 Z" fill="#6C35B8" {...INK_STROKE} />

      {/* Розовая куртка */}
      <path d="M54 124 C38 130 26 144 22 166 L138 166 C134 144 122 130 106 124 Z" fill="#FF6FAE" {...INK_STROKE} />
      <path d="M30 142 C38 134 46 130 56 127" fill="none" stroke="#E24C92" strokeWidth={5} strokeLinecap="round" />
      <path d="M130 142 C122 134 114 130 104 127" fill="none" stroke="#E24C92" strokeWidth={5} strokeLinecap="round" />

      {/* Тёмно-фиолетовый топ и фиолетовые лацканы */}
      <path d="M64 128 L80 146 L96 128 L106 166 L54 166 Z" fill="#5B2E9E" {...INK_STROKE} />
      <path d="M58 123 C64 132 72 140 80 147 L68 155 C58 147 50 137 46 130 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M102 123 C96 132 88 140 80 147 L92 155 C102 147 110 137 114 130 Z" fill="#8B4DD9" {...INK_STROKE} />

      {/* Баллончик лака для волос у плеча */}
      <g>
        <circle cx="20" cy="103" r="3.5" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
        <circle cx="15" cy="97" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
        <circle cx="12" cy="90" r="2.3" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} />
        <rect x="15" y="124" width="28" height="46" rx="7" fill="#8B4DD9" stroke={INK} strokeWidth={4.5} />
        <rect x="15" y="136" width="28" height="14" fill="#FF6FAE" stroke={INK} strokeWidth={3.5} />
        <path d="M29 147 C22 142 24 137 29 141 C34 137 36 142 29 147 Z" fill="#FFFDF5" />
        <rect x="23" y="112" width="12" height="14" rx="3" fill="#FF6FAE" stroke={INK} strokeWidth={4} />
        <rect x="27" y="106" width="4" height="7" rx="1.5" fill="#B8C4D6" stroke={INK} strokeWidth={3} />
      </g>

      {/* Шея */}
      <path d="M69 116 L91 116 L93 130 L67 130 Z" fill="#F0D9CE" {...INK_STROKE} />

      {/* Лицо */}
      <ellipse cx="80" cy="92" rx="26" ry="30" fill="#F0D9CE" {...INK_STROKE} />

      {/* Небрежный высокий пучок и пряди */}
      <circle cx="86" cy="36" r="19" fill="#8B4DD9" {...INK_STROKE} />
      <circle cx="64" cy="46" r="11" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M72 25 C66 17 72 10 80 14" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M99 23 C105 14 115 17 115 27" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M51 40 C43 35 43 27 49 23" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M75 34 C82 24 94 26 98 36 C90 32 82 34 79 42 Z" fill="#FF6FAE" {...THIN_STROKE} />
      <rect x="66" y="44" width="38" height="10" rx="5" transform="rotate(-6 85 49)" fill="#FF6FAE" {...THIN_STROKE} />
      <path d="M74 44 C84 40 94 40 102 46" fill="none" stroke="#B07BF0" strokeWidth={3.5} strokeLinecap="round" />

      {/* Боковые пряди */}
      <path d="M52 82 C45 93 45 106 51 117 C54 104 54 92 58 84 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M108 82 C115 93 115 106 109 117 C106 104 106 92 102 84 Z" fill="#8B4DD9" {...INK_STROKE} />

      {/* Чёлка */}
      <path d="M51 88 C48 66 62 53 82 53 C102 53 114 66 110 88 C104 76 94 70 82 70 C72 72 60 78 51 88 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M64 67 C72 61 82 59 90 61" fill="none" stroke="#B07BF0" strokeWidth={4} strokeLinecap="round" />

      {/* Надменные полуприкрытые глаза (взгляд искоса) */}
      <ellipse cx="67" cy="88" rx="7" ry="5.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="65.3" cy="89" r="3.4" fill="#4B2388" />
      <circle cx="64.3" cy="87.9" r="1.2" fill="#FFFFFF" />
      <path d="M58 88 Q67 81 76 87" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M58 88 L54 84" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <ellipse cx="93" cy="88" rx="7" ry="5.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="91.3" cy="89" r="3.4" fill="#4B2388" />
      <circle cx="90.3" cy="87.9" r="1.2" fill="#FFFFFF" />
      <path d="M84 87 Q93 81 102 88" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M102 88 L106 84" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M57 76 Q65 70 75 75" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M85 76 Q93 72 101 77" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />

      <Blush cx={80} cy={105} gap={44} rx={6} ry={3.5} fill="#FF6FAE" opacity={0.35} />

      {/* Пластырь поперёк носа и щеки */}
      <g transform="rotate(6 80 98)">
        <rect x="63" y="92.5" width="40" height="10.5" rx="4" fill="#F1E4CF" {...THIN_STROKE} />
        <rect x="73.5" y="92.5" width="13" height="10.5" fill="#E2D0B6" {...THIN_STROKE} />
        <circle cx="78" cy="97.8" r="1.2" fill="#B9A488" />
        <circle cx="82" cy="97.8" r="1.2" fill="#B9A488" />
        <path d="M67 97.8 L70.5 97.8 M89.5 97.8 L96 97.8" fill="none" stroke="#C9B79C" strokeWidth={2.5} strokeLinecap="round" />
      </g>

      {/* Недовольный кривящийся рот */}
      <path d="M92 111 Q85 119 76 117 Q71 116 69 111" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M69 111 Q80 106 92 111 Q85 119 76 117 Q71 116 69 111 Z" fill="#9A4A5A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M67 112 L65 116" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    </>
  ),

  // 7. Беа — [yellow, purple, orange]: шлем-пчела с усиками, жёлтые гогглы, оранжевые кудри, наушники.
  bea: () => (
    <>
      {/* Купол шлема-пчелы */}
      <path
        d="M36 102 C32 62 52 34 80 34 C108 34 128 62 124 102 C124 112 119 120 110 126 L50 126 C41 120 36 112 36 102 Z"
        fill="#FFC400"
        {...INK_STROKE}
      />
      {/* Фиолетовые полосы на шлеме */}
      <path
        d="M57 51 C47 68 44 88 48 111 C52 115 56 117 60 117 C56 97 58 75 66 53 C63 51 60 51 57 51 Z"
        fill="#8B4DD9"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M103 51 C113 68 116 88 112 111 C108 115 104 117 100 117 C104 97 102 75 94 53 C97 51 100 51 103 51 Z"
        fill="#8B4DD9"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M74 42 C70 44 67 47 65 51" fill="none" stroke="#FFE27A" strokeWidth={4} strokeLinecap="round" />

      {/* Костюм пчелы */}
      <path d="M52 124 C36 130 24 144 20 166 L140 166 C136 144 124 130 108 124 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M52 124 C40 128 30 138 24 150 L42 160 C47 147 57 137 68 132 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M108 124 C120 128 130 138 136 150 L118 160 C113 147 103 137 92 132 Z" fill="#8B4DD9" {...INK_STROKE} />

      {/* Шея и фиолетовый воротник */}
      <path d="M69 114 L91 114 L93 130 L67 130 Z" fill="#F8D9BD" {...INK_STROKE} />
      <path d="M54 124 Q80 140 106 124 L112 131 Q80 150 48 131 Z" fill="#8B4DD9" {...INK_STROKE} />
      {/* Соты-эмблема на груди */}
      <path d="M80 144 L86.5 147.5 L86.5 154.5 L80 158 L73.5 154.5 L73.5 147.5 Z" fill="#8B4DD9" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx="80" cy="151" r="2.2" fill="#FFC400" />

      {/* Оранжевые кудри по бокам */}
      <g>
        <circle cx="44" cy="112" r="9" fill="#FF7A1A" {...INK_STROKE} />
        <circle cx="40" cy="124" r="8.5" fill="#FF7A1A" {...INK_STROKE} />
        <circle cx="50" cy="130" r="8" fill="#FF7A1A" {...INK_STROKE} />
        <path d="M40 112 C42 108 46 108 48 111 M36 124 C38 120 42 120 44 123" fill="none" stroke="#D95E00" strokeWidth={2.8} strokeLinecap="round" />
      </g>
      <g>
        <circle cx="116" cy="112" r="9" fill="#FF7A1A" {...INK_STROKE} />
        <circle cx="120" cy="124" r="8.5" fill="#FF7A1A" {...INK_STROKE} />
        <circle cx="110" cy="130" r="8" fill="#FF7A1A" {...INK_STROKE} />
        <path d="M120 112 C118 108 114 108 112 111 M124 124 C122 120 118 120 116 123" fill="none" stroke="#D95E00" strokeWidth={2.8} strokeLinecap="round" />
      </g>

      {/* Лицо */}
      <ellipse cx="80" cy="96" rx="25" ry="27" fill="#F8D9BD" {...INK_STROKE} />

      {/* Фиолетовый ободок шлема над гогглами */}
      <path d="M48 74 C56 58 104 58 112 74 C102 66 58 66 48 74 Z" fill="#8B4DD9" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {/* Оранжевая чёлка, выглядывающая из-под шлема */}
      <circle cx="70" cy="69" r="5.5" fill="#FF7A1A" stroke={INK} strokeWidth={3.5} />
      <circle cx="80" cy="67.5" r="5" fill="#FF7A1A" stroke={INK} strokeWidth={3.5} />
      <circle cx="90" cy="69" r="5.5" fill="#FF7A1A" stroke={INK} strokeWidth={3.5} />

      {/* Большие круглые жёлтые гогглы-глаза */}
      <circle cx="64" cy="87" r="16" fill="#8B4DD9" stroke={INK} strokeWidth={5} />
      <circle cx="64" cy="87" r="11.5" fill="#FFC400" stroke={INK} strokeWidth={4} />
      <path d="M55 84 C56 80.5 59 78.5 62 78.5" fill="none" stroke="#FFE27A" strokeWidth={3} strokeLinecap="round" />
      <circle cx="65.5" cy="88.5" r="4.3" fill={INK} />
      <circle cx="64" cy="86.6" r="1.6" fill="#FFFDF5" />
      <circle cx="96" cy="87" r="16" fill="#8B4DD9" stroke={INK} strokeWidth={5} />
      <circle cx="96" cy="87" r="11.5" fill="#FFC400" stroke={INK} strokeWidth={4} />
      <path d="M87 84 C88 80.5 91 78.5 94 78.5" fill="none" stroke="#FFE27A" strokeWidth={3} strokeLinecap="round" />
      <circle cx="97.5" cy="88.5" r="4.3" fill={INK} />
      <circle cx="96" cy="86.6" r="1.6" fill="#FFFDF5" />
      <rect x="77.5" y="82" width="5" height="9" rx="2" fill="#8B4DD9" stroke={INK} strokeWidth={3.5} />

      {/* Весёлая улыбка */}
      <Blush cx={80} cy={107} gap={36} rx={5.5} ry={3.5} fill="#FF7A1A" opacity={0.3} />
      <path d="M68 109.5 Q80 113.5 92 109.5 Q88 121 80 121 Q72 121 68 109.5 Z" fill="#7A2E3F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M71 110.5 Q80 113.5 89 110.5 L87 114.5 Q80 116.5 73 114.5 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />

      {/* Жёлтая дуга наушников */}
      <path d="M34 90 C34 34 126 34 126 90" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M34 90 C34 34 126 34 126 90" fill="none" stroke="#FFC400" strokeWidth={5} strokeLinecap="round" />

      {/* Усики-антенны */}
      <path d="M68 40 C62 27 56 23 50 24 M92 40 C98 27 104 23 110 24" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <circle cx="47" cy="24" r="7.5" fill="#FFC400" {...INK_STROKE} />
      <circle cx="113" cy="24" r="7.5" fill="#FFC400" {...INK_STROKE} />

      {/* Круглые жёлтые наушники */}
      <circle cx="34" cy="96" r="12.5" fill="#FFC400" stroke={INK} strokeWidth={5} />
      <circle cx="34" cy="96" r="5" fill="#8B4DD9" stroke={INK} strokeWidth={3.5} />
      <path d="M27 91 C29 88 32 87 35 87" fill="none" stroke="#FFE27A" strokeWidth={3} strokeLinecap="round" />
      <circle cx="126" cy="96" r="12.5" fill="#FFC400" stroke={INK} strokeWidth={5} />
      <circle cx="126" cy="96" r="5" fill="#8B4DD9" stroke={INK} strokeWidth={3.5} />
      <path d="M119 91 C121 88 124 87 127 87" fill="none" stroke="#FFE27A" strokeWidth={3} strokeLinecap="round" />
    </>
  ),

  // 8. Макс — [red, yellow, blue]: красно-жёлтый шлем, ярко-синий визор, комбинезон с молнией, перчатки, молния-эмблема.
  max: () => (
    <>
      {/* Красно-жёлтый комбинезон */}
      <path d="M54 124 C38 130 26 144 22 166 L138 166 C134 144 122 130 106 124 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M50 124 C38 128 28 136 22 146 L36 154 C41 145 49 138 60 134 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M110 124 C122 128 132 136 138 146 L124 154 C119 145 111 138 100 134 Z" fill="#FFC400" {...INK_STROKE} />

      {/* Шея и жёлтый воротник */}
      <path d="M69 114 L91 114 L94 130 L66 130 Z" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M56 124 Q80 140 104 124 L108 134 Q80 154 52 134 Z" fill="#FFC400" {...INK_STROKE} />

      {/* Молния */}
      <path d="M80 144 L80 166" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M80 144 L80 166" fill="none" stroke="#FFFDF5" strokeWidth={4} strokeLinecap="round" />
      <rect x="76" y="145" width="8" height="11" rx="2" fill="#B8C4D6" stroke={INK} strokeWidth={3} />
      <circle cx="80" cy="153.5" r="1.6" fill={INK} />

      {/* Белая эмблема-молния на груди */}
      <path d="M109 133 L92 147 L100 147 L93 160 L112 144 L104 144 L110 133 Z" fill="#FFFDF5" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />

      {/* Жёлтые перчатки */}
      <MaxGlove />
      <g transform="translate(160 0) scale(-1 1)">
        <MaxGlove />
      </g>

      {/* Задняя часть шлема */}
      <path
        d="M34 102 C28 60 50 30 80 30 C110 30 132 60 126 102 C124 112 118 118 110 122 L50 122 C42 118 36 112 34 102 Z"
        fill="#E63946"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Жёлтая гоночная полоса */}
      <path d="M71 31 C67 44 65 56 67 70 L93 70 C95 56 93 44 89 31 Z" fill="#FFC400" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {/* Жёлтые боковые панели шлема */}
      <path d="M38 92 C38 102 42 112 50 118 L58 110 C52 104 48 96 46 86 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M122 92 C122 102 118 112 110 118 L102 110 C108 104 112 96 114 86 Z" fill="#FFC400" {...INK_STROKE} />

      {/* Лицо */}
      <ellipse cx="80" cy="98" rx="25" ry="27" fill="#F2BE8C" {...INK_STROKE} />

      {/* Боковые щитки шлема */}
      <path d="M38 96 C38 107 43 117 51 123 L61 112 C55 108 50 101 48 92 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M122 96 C122 107 117 117 109 123 L99 112 C105 108 110 101 112 92 Z" fill="#E63946" {...INK_STROKE} />

      {/* Ярко-синий визор-гогглы */}
      <path
        d="M39 82 C48 69 112 69 121 82 C125 91 119 101 107 102 C93 105 67 105 53 102 C41 101 35 91 39 82 Z"
        fill="#1677F2"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path d="M45 84 C48 80 52 77.5 57 76.5 L59 80.5 C55 81.5 51 83.5 48 87 Z" fill="#6FB0FF" />
      <path d="M114 100 C112 101.5 110 102 108 102.3 L107 99 C109 98.5 111 97.5 113 96 Z" fill="#6FB0FF" />
      {/* Решительные глаза за визором */}
      <ellipse cx="67" cy="89" rx="6.5" ry="5.5" fill="#EAF4FF" stroke={INK} strokeWidth={3.2} />
      <circle cx="68.5" cy="89.5" r="3.4" fill={INK} />
      <circle cx="67.4" cy="88.3" r="1.2" fill="#FFFFFF" />
      <ellipse cx="93" cy="89" rx="6.5" ry="5.5" fill="#EAF4FF" stroke={INK} strokeWidth={3.2} />
      <circle cx="94.5" cy="89.5" r="3.4" fill={INK} />
      <circle cx="93.4" cy="88.3" r="1.2" fill="#FFFFFF" />
      <path d="M58 82 L74 86" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M102 82 L86 86" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />

      {/* Нос и решительная улыбка */}
      <path d="M77 106 Q80 110 84 107" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M67 111 Q80 115 93 111 Q88 123 80 123 Q72 123 67 111 Z" fill="#7A2E3A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M70 112.5 Q80 115.5 90 112.5 L88 116 Q80 118 72 116 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    </>
  ),
};
