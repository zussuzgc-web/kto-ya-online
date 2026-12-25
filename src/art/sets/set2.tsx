import { INK, type PortraitRenderer } from '../ink';

/** Локальные SVG-атрибуты обводки: толстый контур и контур для мелких деталей. */
const LINE = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const FINE = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/**
 * Вторая семёрка портретов: Барли, Поко, Мортис, Ворон, Бо, Рико, Пайпер.
 * Холст 160×160, плоские заливки, контур #111, без фона и градиентов.
 * В каждом портрете используются только цвета из brawlers.ts + нейтральные.
 */
export const set2: Record<string, PortraitRenderer> = {
  // ─────────────────────────────────────────────────────────────
  // БАРЛИ — робот-бармен: фиолетовый котелок, стеклянный купол,
  // один глаз с зелёной радужкой, белые усы, зелёный жилет и бутылка.
  // ─────────────────────────────────────────────────────────────
  barley: () => (
    <>
      {/* Рубашка (голубая) */}
      <path
        d="M80 124 C58 124 38 134 28 150 C24 156 22 164 20 174 L140 174 C138 164 136 156 132 150 C122 134 102 124 80 124 Z"
        fill="#B9E1FF"
        {...LINE}
      />

      {/* Зелёный жилет */}
      <path
        d="M68 128 C54 131 42 140 36 152 C34 158 33 164 32 174 L64 174 C65 158 65 140 68 128 Z"
        fill="#3FAE5A"
        {...LINE}
      />
      <path
        d="M92 128 C106 131 118 140 124 152 C126 158 127 164 128 174 L96 174 C95 158 95 140 92 128 Z"
        fill="#3FAE5A"
        {...LINE}
      />
      <path d="M69 136 C66 148 66 160 66 172" fill="none" stroke="#2A8247" strokeWidth={4} strokeLinecap="round" />
      <path d="M91 136 C94 148 94 160 94 172" fill="none" stroke="#2A8247" strokeWidth={4} strokeLinecap="round" />
      {/* Пуговицы жилета */}
      <circle cx="57" cy="156" r="3.2" fill="#B8C4D6" {...FINE} />
      <circle cx="57" cy="165" r="3.2" fill="#B8C4D6" {...FINE} />
      <circle cx="103" cy="156" r="3.2" fill="#B8C4D6" {...FINE} />
      <circle cx="103" cy="165" r="3.2" fill="#B8C4D6" {...FINE} />

      {/* Металлический воротник-кольцо */}
      <rect x="54" y="113" width="52" height="15" rx="7.5" fill="#B8C4D6" {...LINE} />
      <circle cx="63" cy="120.5" r="2.2" fill={INK} />
      <circle cx="97" cy="120.5" r="2.2" fill={INK} />

      {/* Белые крылья воротничка и зелёная бабочка */}
      <path d="M70 124 L80 138 L58 139 Z" fill="#FFFDF5" {...FINE} />
      <path d="M90 124 L80 138 L102 139 Z" fill="#FFFDF5" {...FINE} />
      <path d="M78 131 L56 121 C53 128 53 138 57 145 Z" fill="#3FAE5A" {...LINE} />
      <path d="M82 131 L104 121 C107 128 107 138 103 145 Z" fill="#3FAE5A" {...LINE} />
      <path d="M75 127 C78 125 82 125 85 127 L85 140 C82 142 78 142 75 140 Z" fill="#2F9E4E" {...LINE} />
      <circle cx="80" cy="133.5" r="2.2" fill="#FFFDF5" />

      {/* Зелёная бутылка слева */}
      <path
        d="M29 115 L37 115 L37 131 C37 136 48 138 48 147 L48 174 L18 174 L18 147 C18 138 29 136 29 131 Z"
        fill="#3FAE5A"
        {...LINE}
      />
      <rect x="26" y="107" width="14" height="9" rx="3" fill="#2A8247" {...LINE} />
      <path d="M18 147 C25 151 41 151 48 147 L48 159 C41 163 25 163 18 159 Z" fill="#FFFDF5" {...FINE} />
      <circle cx="33" cy="154.5" r="3.4" fill="#3FAE5A" {...FINE} />
      <path d="M24 142 C23 148 23 154 24 160" fill="none" stroke="#A7E8A0" strokeWidth={3} strokeLinecap="round" />

      {/* Стеклянный купол-голова */}
      <circle cx="80" cy="84" r="38" fill="#9AD8FF" stroke={INK} strokeWidth={5} />
      <path d="M50 74 C52 62 60 52 72 47" fill="none" stroke="#E8F7FF" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M48.5 88 C49.5 96 52.5 103 58 109" fill="none" stroke="#E8F7FF" strokeWidth={4} strokeLinecap="round" />
      <circle cx="57" cy="61" r="3.2" fill="#FFFFFF" />
      <circle cx="51.5" cy="86" r="2.2" fill="#5AA9D6" />
      <circle cx="108.5" cy="86" r="2.2" fill="#5AA9D6" />

      {/* Один большой глаз с зелёной радужкой */}
      <ellipse cx="80" cy="79" rx="16.5" ry="17.5" fill="#FFFDF5" {...LINE} />
      <circle cx="84" cy="80" r="8" fill="#3FAE5A" {...FINE} />
      <circle cx="85" cy="80.5" r="3.9" fill={INK} />
      <circle cx="81.6" cy="76.6" r="2.7" fill="#FFFFFF" />
      <circle cx="87.4" cy="84" r="1.3" fill="#FFFFFF" />

      {/* Фиолетовый котелок */}
      <path d="M49 41 C49 22 61 12 80 12 C99 12 111 22 111 41 Z" fill="#8B4DD9" {...LINE} />
      <path d="M50 27 C63 35 97 35 110 27 L111 41 C97 48 63 48 49 41 Z" fill="#5B32A8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M58 29 C59 23 64 18 71 16" fill="none" stroke="#B992F2" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx="80" cy="46" rx="41" ry="9.5" fill="#8B4DD9" {...LINE} />
      <path d="M52 43 C60 39 70 37.5 80 37.5" fill="none" stroke="#B992F2" strokeWidth={3.2} strokeLinecap="round" />

      {/* Пышные белые усы */}
      <path
        d="M81 95 C74 86 58 85 48 92 C39 98 39 111 48 114 C57 117 65 110 63 102 C68 104 76 102 82 98 Z"
        fill="#FFFDF5"
        {...LINE}
      />
      <path
        d="M79 95 C86 86 102 85 112 92 C121 98 121 111 112 114 C103 117 95 110 97 102 C92 104 84 102 78 98 Z"
        fill="#FFFDF5"
        {...LINE}
      />
      <path d="M52 101 C55 97 60 97 64 100" fill="none" stroke="#C9D3E0" strokeWidth={3} strokeLinecap="round" />
      <path d="M108 101 C105 97 100 97 96 100" fill="none" stroke="#C9D3E0" strokeWidth={3} strokeLinecap="round" />

      {/* Серая металлическая клешня справа */}
      <path d="M96 172 C96 160 102 150 112 144 L126 155 C118 160 112 164 110 172 Z" fill="#B8C4D6" {...LINE} />
      <path d="M104 164 C106 157 110 152 116 148" fill="none" stroke="#7E8BA0" strokeWidth={3} strokeLinecap="round" />
      <path d="M126 142 C126 130 136 122 150 126 L146 135 C140 134 137 137 137 143 Z" fill="#B8C4D6" {...LINE} />
      <path d="M128 150 C137 145 147 148 152 156 L143 160 C141 154 136 153 129 155 Z" fill="#B8C4D6" {...LINE} />
      <path d="M134 132 C139 129 143 130 146 132" fill="none" stroke="#E4ECF5" strokeWidth={3} strokeLinecap="round" />
      <path d="M136 152 C141 151 145 153 147 156" fill="none" stroke="#E4ECF5" strokeWidth={3} strokeLinecap="round" />
      <circle cx="122" cy="148" r="10" fill="#9AA9BF" {...LINE} />
      <circle cx="122" cy="148" r="3.4" fill={INK} />
    </>
  ),

  // ─────────────────────────────────────────────────────────────
  // ПОКО — весёлый скелет-марьячи: жёлтый череп с улыбкой, чёрное
  // сомбреро с белой отделкой и розовой лентой, розовая гитара.
  // ─────────────────────────────────────────────────────────────
  poco: () => (
    <>
      {/* Чёрный костюм */}
      <path
        d="M80 134 C58 134 36 142 26 157 C22 162 20 168 18 176 L142 176 C140 168 138 162 134 157 C124 142 102 134 80 134 Z"
        fill="#1D1D24"
        {...LINE}
      />
      {/* Белая рубашка */}
      <path d="M65 134 L80 156 L95 134 C90 132 70 132 65 134 Z" fill="#FFFDF5" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* Лацканы */}
      <path d="M64 136 C56 142 50 148 45 157 L56 150 L60 157 L69 142 Z" fill="#2E2E39" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M96 136 C104 142 110 148 115 157 L104 150 L100 157 L91 142 Z" fill="#2E2E39" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      {/* Розовые пуговицы */}
      <circle cx="58" cy="161" r="3.6" fill="#FF6FAE" {...FINE} />
      <circle cx="102" cy="161" r="3.6" fill="#FF6FAE" {...FINE} />
      <circle cx="61" cy="170" r="3.6" fill="#FF6FAE" {...FINE} />
      <circle cx="99" cy="170" r="3.6" fill="#FF6FAE" {...FINE} />

      {/* Розовая гитара за плечом (гриф и корпус видны) */}
      <g transform="translate(100 156) rotate(26)">
        {/* Колки */}
        <circle cx="-12.5" cy="-84" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
        <circle cx="12.5" cy="-84" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
        <circle cx="-12.5" cy="-74.5" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
        <circle cx="12.5" cy="-74.5" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
        {/* Гриф */}
        <rect x="-4.5" y="-73" width="9" height="48" fill="#E0448C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-4 -64 H4 M-4 -56 H4 M-4 -48 H4 M-4 -40 H4" fill="none" stroke="#FFFDF5" strokeWidth={2.4} strokeLinecap="round" />
        {/* Головка грифа */}
        <rect x="-10" y="-89" width="20" height="20" rx="5" fill="#FF6FAE" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* Корпус */}
        <path
          d="M-15 -28 C-25 -22 -25 -6 -13 -1 C-26 4 -27 24 -13 33 C-5 38 5 38 13 33 C27 24 26 4 13 -1 C25 -6 25 -22 15 -28 C8 -34 -8 -34 -15 -28 Z"
          fill="#FF6FAE"
          stroke={INK}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Резонаторное отверстие с белой розеткой */}
        <circle cx="0" cy="-7" r="9.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.4} />
        <circle cx="0" cy="-7" r="5.8" fill="#2A1A20" stroke={INK} strokeWidth={2.4} />
        {/* Белый пикгард */}
        <path d="M10 -12 C17 -8 19 1 14 11 C11 4 9 -2 10 -12 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* Струны */}
        <path d="M-2.4 -70 V0 M0 -70 V0 M2.4 -70 V0" fill="none" stroke="#FFFDF5" strokeWidth={1.6} strokeLinecap="round" />
        {/* Белый ромбик на корпусе */}
        <path d="M-11 -27 L-7 -22 L-11 -17 L-15 -22 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      </g>

      {/* Жёлтый череп */}
      <path
        d="M80 54 C58 54 44 66 44 84 C44 98 50 106 58 111 L60 126 C60 134 68 139 80 139 C92 139 100 134 100 126 L102 111 C110 106 116 98 116 84 C116 66 102 54 80 54 Z"
        fill="#FFD23F"
        {...LINE}
      />
      <path d="M56 74 C58 68 64 63 71 61" fill="none" stroke="#FFE47A" strokeWidth={4} strokeLinecap="round" />

      {/* Тёмные глазницы со светлыми огоньками */}
      <ellipse cx="63" cy="86" rx="9.5" ry="11" transform="rotate(-6 63 86)" fill="#1A1414" {...LINE} />
      <ellipse cx="97" cy="86" rx="9.5" ry="11" transform="rotate(6 97 86)" fill="#1A1414" {...LINE} />
      <circle cx="66" cy="88" r="3.6" fill="#FFF3B0" />
      <circle cx="94" cy="87" r="3.6" fill="#FFF3B0" />
      <circle cx="65" cy="87" r="1.5" fill="#FFFFFF" />
      <circle cx="93" cy="86" r="1.5" fill="#FFFFFF" />

      {/* Нос-сердечко */}
      <path d="M80 95 C77 100 73 104 76 107 C78 109 79 107 80 105 C81 107 82 109 84 107 C87 104 83 100 80 95 Z" fill="#1A1414" {...FINE} />

      {/* Огромная улыбка: зубы и розовый язык */}
      <path d="M54 111 C64 117 96 117 106 111 C105 125 95 133 80 133 C65 133 55 125 54 111 Z" fill="#1A1414" {...LINE} />
      <path d="M59 113 C68 118 92 118 101 113 L100 120 C92 125 68 125 60 120 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M68.5 116.5 V123 M76.8 117.5 V124 M85.2 117.5 V124 M93.5 116.5 V123" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M72 127 C75 123 85 123 88 127 C84 131 76 131 72 127 Z" fill="#FF6FAE" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />

      {/* Сомбреро: тулья */}
      <path d="M54 45 C51 29 61 16 80 16 C99 16 109 29 106 45 C94 50 66 50 54 45 Z" fill="#1D1D24" {...LINE} />
      <path d="M64 30 C67 24 73 21 80 21" fill="none" stroke="#4A4A55" strokeWidth={3.5} strokeLinecap="round" />
      {/* Розовая лента */}
      <path d="M55 34 C68 41 92 41 105 34 L106 45 C92 51 68 51 54 45 Z" fill="#FF6FAE" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      {/* Поля */}
      <path
        d="M12 58 C18 48 42 43 80 43 C118 43 142 48 148 58 C151 66 138 68 124 65 C108 62 94 65 80 65 C66 65 52 62 36 65 C22 68 9 66 12 58 Z"
        fill="#1D1D24"
        {...LINE}
      />
      {/* Белая отделка: кант и горошины */}
      <path d="M25 55 C38 48 58 47 80 47 C102 47 122 48 135 55" fill="none" stroke="#FFFDF5" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="31" cy="61.5" r="2.3" fill="#FFFDF5" />
      <circle cx="45" cy="62.5" r="2.3" fill="#FFFDF5" />
      <circle cx="59" cy="63.2" r="2.3" fill="#FFFDF5" />
      <circle cx="73" cy="63.8" r="2.3" fill="#FFFDF5" />
      <circle cx="87" cy="63.8" r="2.3" fill="#FFFDF5" />
      <circle cx="101" cy="63.2" r="2.3" fill="#FFFDF5" />
      <circle cx="115" cy="62.5" r="2.3" fill="#FFFDF5" />
      <circle cx="129" cy="61.5" r="2.3" fill="#FFFDF5" />

      {/* Розовые хвостики ленты у тульи */}
      <path d="M104 45 C112 41 121 41 128 45 L122 51 C116 48 111 48 106 51 Z" fill="#FF6FAE" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M105 52 C112 53 119 58 123 64 L116 63 C112 59 108 56 103 54 Z" fill="#FF6FAE" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <circle cx="104" cy="49" r="5.5" fill="#FF6FAE" {...FINE} />
    </>
  ),

  // ─────────────────────────────────────────────────────────────
  // МОРТИС — бледный сиреневый вампир: фиолетовый помпадур, острые
  // уши, камзол с высоким воротником, жёлтый галстук и летучая мышь,
  // золотая рукоять лопаты. Без цилиндра, маски, усов и очков.
  // ─────────────────────────────────────────────────────────────
  mortis: () => (
    <>
      {/* Золотая рукоять лопаты за правым плечом */}
      <g transform="rotate(-8 142 120)">
        <rect x="137.5" y="86" width="9" height="94" fill="#FFC400" {...LINE} />
        <path d="M140.5 98 V168" fill="none" stroke="#FFE066" strokeWidth={2.6} strokeLinecap="round" />
        <rect x="133.5" y="85" width="17" height="10" rx="3" fill="#D99B00" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* D-образная рукоятка: внешний контур + жёлтая середина */}
        <path d="M134 92 L134 73 C134 61 150 61 150 73 L150 92" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d="M134 92 L134 73 C134 61 150 61 150 73 L150 92" fill="none" stroke="#FFC400" strokeWidth={6.5} strokeLinecap="round" />
        <path d="M135.5 74 C136 64.5 148 64.5 148.5 74" fill="none" stroke="#FFE066" strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Высокий вампирский воротник (сзади) */}
      <path d="M36 154 C20 128 20 96 28 66 C42 82 54 102 60 124 L68 150 Z" fill="#6B3BC0" {...LINE} />
      <path d="M38 140 C29 118 29 98 32 82 C40 94 48 108 53 124 Z" fill="#A77BF3" />
      <path d="M124 154 C140 128 140 96 132 66 C118 82 106 102 100 124 L92 150 Z" fill="#6B3BC0" {...LINE} />
      <path d="M122 140 C131 118 131 98 128 82 C120 94 112 108 107 124 Z" fill="#A77BF3" />

      {/* Камзол (высокий, прямо под подбородком) */}
      <path
        d="M80 120 C58 126 34 140 24 157 L18 176 L142 176 L136 157 C126 140 102 126 80 120 Z"
        fill="#7C46D6"
        {...LINE}
      />
      <path d="M34 158 C30 164 28 170 27 176" fill="none" stroke="#9B6FE8" strokeWidth={4} strokeLinecap="round" />
      <path d="M126 158 C130 164 132 170 133 176" fill="none" stroke="#9B6FE8" strokeWidth={4} strokeLinecap="round" />

      {/* Фигурные лацканы */}
      <path d="M72 120 L76 139 L66 149 L60 143 L52 157 C52 143 60 130 72 120 Z" fill="#9B6FE8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M88 120 L84 139 L94 149 L100 143 L108 157 C108 143 100 130 88 120 Z" fill="#9B6FE8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M57 163 C55 167 55 171 55 176" fill="none" stroke="#5B32A8" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M103 163 C105 167 105 171 105 176" fill="none" stroke="#5B32A8" strokeWidth={3.4} strokeLinecap="round" />

      {/* Жёлтый галстук-жабо */}
      <path d="M75 134 L85 134 L89 148 L80 157 L71 148 Z" fill="#FFC400" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M77 140 L80 151 L84 139" fill="none" stroke="#D99B00" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M74 121 C78 119 82 119 86 121 L85 135 C81 138 79 138 75 135 Z" fill="#FFC400" stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* Жёлтая эмблема-летучая мышь на груди */}
      <g transform="translate(116 149)">
        <path d="M-5 -5 L-5.5 -11 L-1.5 -8 Z M5 -5 L5.5 -11 L1.5 -8 Z" fill="#FFC400" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path
          d="M0 -5 C-4 -9 -10 -10 -16 -8 C-14 -5 -12 -3 -11 0 C-9 -2 -7 -2 -6 0 C-5 2 -3 4 -2 6 L0 3 L2 6 C3 4 5 2 6 0 C7 -2 9 -2 11 0 C12 -3 14 -5 16 -8 C10 -10 4 -9 0 -5 Z"
          fill="#FFC400"
          stroke={INK}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <circle cx="-3.5" cy="-2" r="1.2" fill={INK} />
        <circle cx="3.5" cy="-2" r="1.2" fill={INK} />
      </g>

      {/* Острые уши */}
      <path d="M58 66 C48 62 40 56 30 50 C36 64 44 82 58 94 Z" fill="#DCC6F5" {...LINE} />
      <path d="M51 72 C46 69 42 65 38 60" fill="none" stroke="#B79CE0" strokeWidth={3} strokeLinecap="round" />
      <path d="M102 66 C112 62 120 56 130 50 C124 64 116 82 102 94 Z" fill="#DCC6F5" {...LINE} />
      <path d="M109 72 C114 69 118 65 122 60" fill="none" stroke="#B79CE0" strokeWidth={3} strokeLinecap="round" />

      {/* Голова с округлым подбородком */}
      <path
        d="M80 42 C64 42 54 52 54 68 C54 79 56 88 60 97 C64 107 71 116 80 121 C89 116 96 107 100 97 C104 88 106 79 106 68 C106 52 96 42 80 42 Z"
        fill="#DCC6F5"
        {...LINE}
      />
      <path d="M58 94 C60 98 63 100 66 101" fill="none" stroke="#BCA0E4" strokeWidth={3} strokeLinecap="round" />
      <path d="M102 94 C100 98 97 100 94 101" fill="none" stroke="#BCA0E4" strokeWidth={3} strokeLinecap="round" />

      {/* Фиолетовый зачёсанный помпадур с высокой прядью-волной */}
      <path
        d="M50 64 C42 52 48 36 58 30 C56 20 68 12 80 16 C90 12 102 17 108 26 C120 32 124 48 116 62 C114 56 110 50 104 46 C94 40 80 42 70 48 C62 52 56 58 50 64 Z"
        fill="#8B4DD9"
        {...LINE}
      />
      <path d="M60 44 C64 30 78 21 92 22" fill="none" stroke="#C9A6FA" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M70 24 C78 19 88 19 96 23" fill="none" stroke="#5B32A8" strokeWidth={3} strokeLinecap="round" />
      <path d="M62 52 C66 44 72 38 80 34" fill="none" stroke="#5B32A8" strokeWidth={3} strokeLinecap="round" />

      {/* Высокомерные прищуренные глаза с жёлтой радужкой */}
      <ellipse cx="66" cy="82" rx="8.3" ry="5.8" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="69" cy="83" r="3.8" fill="#FFC400" stroke={INK} strokeWidth={2.2} />
      <circle cx="69.7" cy="83.2" r="1.8" fill={INK} />
      <circle cx="67.8" cy="81.6" r="1.1" fill="#FFFFFF" />
      <ellipse cx="94" cy="82" rx="8.3" ry="5.8" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="97" cy="83" r="3.8" fill="#FFC400" stroke={INK} strokeWidth={2.2} />
      <circle cx="97.7" cy="83.2" r="1.8" fill={INK} />
      <circle cx="95.8" cy="81.6" r="1.1" fill="#FFFFFF" />
      {/* Тяжёлые веки */}
      <path d="M57 80 C61 75 71 75 75.5 81" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M84.5 81 C88 75 99 75 103 79.5" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {/* Брови: одна поднята */}
      <path d="M56 70 C62 66 70 66 76 70" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M84 66 C91 60 100 61 106 66" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />

      {/* Нос */}
      <path d="M80 86 L77.5 93.5 C79 95.5 82 95.5 84 93.5" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />

      {/* Высокомерная зубастая ухмылка с клычком (под ней остаётся подбородок) */}
      <path d="M65 98 C73 104 87 103 97 94 C96 103 89 109 80 109 C72 109 67 104 65 98 Z" fill="#2B1A2C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M68 99 C75 103.5 86 103 95 95 L93.5 101 C85 106.5 75 106.5 69 103 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M70 102 L72.5 108 L75 103.5 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────
  // ВОРОН — голова ворона с хохолком, серый клюв, белые белки и
  // синяя радужка, чёрный плащ с перьевым воротником, синяя рубашка-
  // шарф и синие перчатки у плеч. Без шляпы, маски и очков.
  // ─────────────────────────────────────────────────────────────
  crow: () => {
    const glove = (
      <g>
        <rect x="-17" y="9" width="34" height="15" rx="5" fill="#1E5FC4" {...LINE} />
        <rect x="-14.5" y="-27" width="7.5" height="19" rx="3.7" fill="#2F80ED" stroke={INK} strokeWidth={3.8} strokeLinejoin="round" />
        <rect x="-6.5" y="-30" width="7.5" height="22" rx="3.7" fill="#2F80ED" stroke={INK} strokeWidth={3.8} strokeLinejoin="round" />
        <rect x="1.5" y="-28" width="7.5" height="20" rx="3.7" fill="#2F80ED" stroke={INK} strokeWidth={3.8} strokeLinejoin="round" />
        <rect x="9" y="-24" width="7.5" height="17" rx="3.7" fill="#2F80ED" stroke={INK} strokeWidth={3.8} strokeLinejoin="round" />
        <path d="M-15 -8 C-17 -15 -10 -18 -5 -16 L9 -16 C15 -18 19 -12 16 -5 L14 9 C12 16 -12 16 -14 9 Z" fill="#2F80ED" {...LINE} />
        <rect x="12" y="-13" width="8.5" height="18" rx="4.2" transform="rotate(36 16 -4)" fill="#2F80ED" {...LINE} />
        <path d="M-8 -8 C-2 -11 6 -10 10 -6" fill="none" stroke="#8CC4FF" strokeWidth={3} strokeLinecap="round" />
      </g>
    );

    const ruff = (
      <g>
        <path d="M70 104 C60 94 46 88 30 90 C40 100 54 110 68 118 Z" fill="#3E5068" {...LINE} />
        <path d="M66 118 C52 108 34 106 18 110 C30 118 46 124 64 130 Z" fill="#2C3A4E" {...LINE} />
        <path d="M62 130 C48 126 30 128 16 136 C30 140 46 142 62 142 Z" fill="#3E5068" {...LINE} />
        <path d="M60 138 C48 142 36 150 28 162 C42 158 54 152 64 146 Z" fill="#2C3A4E" {...LINE} />
        <path d="M66 108 C58 101 48 95 38 92" fill="none" stroke="#607898" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M62 120 C52 114 40 112 28 111" fill="none" stroke="#607898" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M58 133 C48 132 36 134 26 136" fill="none" stroke="#607898" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M60 144 C52 148 44 153 36 158" fill="none" stroke="#607898" strokeWidth={2.8} strokeLinecap="round" />
      </g>
    );

    return (
      <>
        {/* Хохолок из перьев */}
        <path d="M58 50 C50 40 45 30 41 20 C53 28 62 36 68 44 Z" fill="#232C3B" {...LINE} />
        <path d="M70 44 C68 30 74 18 82 12 C86 24 88 34 88 44 Z" fill="#232C3B" {...LINE} />
        <path d="M88 44 C94 32 104 24 118 20 C114 32 106 42 100 50 Z" fill="#232C3B" {...LINE} />
        <path d="M84 22 C84 30 84 36 84 42" fill="none" stroke="#3E4E66" strokeWidth={3} strokeLinecap="round" />
        <path d="M54 38 C60 40 64 43 67 46" fill="none" stroke="#3E4E66" strokeWidth={3} strokeLinecap="round" />
        <path d="M106 34 C102 38 98 42 95 46" fill="none" stroke="#3E4E66" strokeWidth={3} strokeLinecap="round" />

        {/* Чёрный плащ */}
        <path
          d="M80 128 C56 130 32 142 22 160 L16 176 L144 176 L138 160 C128 142 104 130 80 128 Z"
          fill="#1F2836"
          {...LINE}
        />
        <path d="M34 158 C30 162 28 166 26 172" fill="none" stroke="#3A4A61" strokeWidth={3.6} strokeLinecap="round" />
        <path d="M126 158 C130 162 132 166 134 172" fill="none" stroke="#3A4A61" strokeWidth={3.6} strokeLinecap="round" />

        {/* Ярко-синяя рубашка */}
        <path d="M62 130 L98 130 L108 176 L52 176 Z" fill="#2F80ED" {...LINE} />
        <path d="M64 146 L100 146" fill="none" stroke="#1E5FC4" strokeWidth={3.4} strokeLinecap="round" />
        <circle cx="82" cy="158" r="3" fill="#BFE3FF" stroke={INK} strokeWidth={2.4} />

        {/* Синий шарф */}
        <path
          d="M56 124 C66 134 94 134 104 124 C108 131 104 139 96 142 C88 146 72 146 64 142 C56 139 52 131 56 124 Z"
          fill="#5AB8FF"
          {...LINE}
        />
        <path d="M72 140 L88 140 L92 147 L80 158 L68 147 Z" fill="#5AB8FF" {...LINE} />
        <path d="M75 144 L79 151 M85 144 L81 151" fill="none" stroke="#1E5FC4" strokeWidth={2.6} strokeLinecap="round" />

        {/* Перьевой воротник (слева и зеркально справа) */}
        {ruff}
        <g transform="translate(160 0) scale(-1 1)">{ruff}</g>

        {/* Синие перчатки у плеч */}
        <g transform="translate(36 143) rotate(22)">{glove}</g>
        <g transform="translate(124 143) rotate(-22) scale(-1 1)">{glove}</g>

        {/* Голова ворона */}
        <path d="M48 94 C40 98 34 104 30 112 C40 110 48 106 54 102 Z" fill="#232C3B" {...LINE} />
        <path d="M112 94 C120 98 126 104 130 112 C120 110 112 106 106 102 Z" fill="#232C3B" {...LINE} />
        <path
          d="M80 42 C60 42 46 54 44 72 C42 88 48 102 58 110 C64 116 72 120 80 120 C88 120 96 116 102 110 C112 102 118 88 116 72 C114 54 100 42 80 42 Z"
          fill="#232C3B"
          {...LINE}
        />
        {/* Лёгкие «маски» вокруг глаз */}
        <path d="M48 76 C50 64 62 62 72 66 C74 74 72 86 66 92 C56 92 48 86 48 76 Z" fill="#2F3C50" />
        <path d="M112 76 C110 64 98 62 88 66 C86 74 88 86 94 92 C104 92 112 86 112 76 Z" fill="#2F3C50" />
        <path d="M52 60 C58 54 66 51 74 50" fill="none" stroke="#3E4E66" strokeWidth={3} strokeLinecap="round" />

        {/* Глаза: белые белки и синяя радужка */}
        <ellipse cx="61" cy="77" rx="10.5" ry="11.5" transform="rotate(-8 61 77)" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
        <circle cx="64.5" cy="79" r="5.6" fill="#2F80ED" stroke={INK} strokeWidth={2.6} />
        <circle cx="65.5" cy="79.6" r="2.7" fill={INK} />
        <circle cx="63" cy="76.8" r="1.9" fill="#FFFFFF" />
        <path d="M68 83.5 C66.5 84.8 64 85 62 84.2" fill="none" stroke="#8CC4FF" strokeWidth={1.8} strokeLinecap="round" />
        <ellipse cx="99" cy="77" rx="10.5" ry="11.5" transform="rotate(8 99 77)" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
        <circle cx="95.5" cy="79" r="5.6" fill="#2F80ED" stroke={INK} strokeWidth={2.6} />
        <circle cx="94.5" cy="79.6" r="2.7" fill={INK} />
        <circle cx="93.2" cy="76.8" r="1.9" fill="#FFFFFF" />
        <path d="M92 83.5 C93.5 84.8 96 85 98 84.2" fill="none" stroke="#8CC4FF" strokeWidth={1.8} strokeLinecap="round" />
        {/* Наглые брови */}
        <path d="M48 67 C54 60 64 60 72 65" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M88 65 C96 60 106 60 112 67" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />

        {/* Серый клюв: нижняя часть (приоткрыта в ухмылке) */}
        <path d="M63 97 C72 104 82 110 91 121 C96 112 99 102 99 93 C90 102 76 103 63 97 Z" fill="#8494AA" {...LINE} />
        {/* Верхняя часть клюва */}
        <path
          d="M80 85 C73 86 66 89 62 94 C62 99 70 103 78 106 C82 108 85 113 86 121 C90 113 94 105 99 98 C101 93 98 88 91 86 C87 85 83 85 80 85 Z"
          fill="#C2CEDD"
          {...LINE}
        />
        <path d="M70 92 C73 89 77 87 82 86.5" fill="none" stroke="#EAF1F8" strokeWidth={3.2} strokeLinecap="round" />
        <circle cx="76" cy="91.5" r="1.6" fill={INK} />
        <circle cx="83" cy="91.5" r="1.6" fill={INK} />
        {/* Белый зубик в уголке ухмылки */}
        <path d="M91 103 L99 97 L98 106 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      </>
    );
  },

  // ─────────────────────────────────────────────────────────────
  // БО — тёмная кожа, белый головной убор-орёл с жёлтым клювом и
  // жёлтыми перьями, зелёный жилет, зелёные боевые полосы,
  // коричневый лук со стрелой за плечом. Лицо открыто.
  // ─────────────────────────────────────────────────────────────
  bo: () => {
    const feathers = (
      <g>
        <path d="M66 42 C52 36 36 38 20 48 C34 54 50 56 64 52 Z" fill="#FFC400" {...LINE} />
        <path d="M60 47 C48 45 36 45 26 47" fill="none" stroke="#D99B00" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M64 52 C48 50 28 56 12 72 C28 74 46 70 62 62 Z" fill="#FFC400" {...LINE} />
        <path d="M58 58 C46 60 34 64 22 68" fill="none" stroke="#D99B00" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M64 62 C48 66 32 78 20 96 C36 94 52 84 64 74 Z" fill="#FFC400" {...LINE} />
        <path d="M58 70 C48 76 38 84 30 90" fill="none" stroke="#D99B00" strokeWidth={2.8} strokeLinecap="round" />
      </g>
    );

    return (
      <>
        {/* Коричневый лук за левым плечом */}
        <path d="M46 102 C18 112 12 146 36 168" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M46 102 C18 112 12 146 36 168" fill="none" stroke="#8A5A3C" strokeWidth={7.5} strokeLinecap="round" />
        <path d="M46 102 C40 108 34 113 28 117" fill="none" stroke="#B87745" strokeWidth={2.6} strokeLinecap="round" />
        <path d="M12 134 L24 142 M11 142 L23 150" fill="none" stroke="#5E3A24" strokeWidth={4} strokeLinecap="round" />
        <path d="M46 102 L37 166" fill="none" stroke="#FFFDF5" strokeWidth={2.8} strokeLinecap="round" />
        {/* Стрела с жёлтым наконечником и оперением */}
        <path d="M45 141 L12 114" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M44 140 L13 115" fill="none" stroke="#B87745" strokeWidth={3.4} strokeLinecap="round" />
        <path d="M8 110 L23 115.5 L15.5 124 Z" fill="#FFC400" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M37 131 L39 125 L50 134.5 L45 141 Z" fill="#FFC400" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M35 133 L29 139 L40 148 L45 141 Z" fill="#FFC400" stroke={INK} strokeWidth={3} strokeLinejoin="round" />

        {/* Жёлтые перья за головным убором */}
        {feathers}
        <g transform="translate(160 0) scale(-1 1)">{feathers}</g>

        {/* Уши */}
        <circle cx="50" cy="88" r="7" fill="#8A5A3C" {...LINE} />
        <circle cx="110" cy="88" r="7" fill="#8A5A3C" {...LINE} />

        {/* Шея */}
        <rect x="69" y="112" width="22" height="24" fill="#8A5A3C" {...LINE} />

        {/* Плечи и руки (тёмная кожа) */}
        <path
          d="M80 128 C56 130 34 140 24 156 C20 162 18 168 16 176 L144 176 C142 168 140 162 136 156 C126 140 104 130 80 128 Z"
          fill="#8A5A3C"
          {...LINE}
        />

        {/* Зелёный жилет с V-вырезом */}
        <path d="M64 128 L80 152 L80 176 L34 176 C34 164 36 152 42 144 C48 137 56 132 64 128 Z" fill="#3FAE5A" {...LINE} />
        <path d="M96 128 L80 152 L80 176 L126 176 C126 164 124 152 118 144 C112 137 104 132 96 128 Z" fill="#3FAE5A" {...LINE} />
        <path d="M64 128 L80 152 L74 156 L54 134 Z" fill="#2A8247" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M96 128 L80 152 L86 156 L106 134 Z" fill="#2A8247" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M46 158 C44 164 44 168 44 174" fill="none" stroke="#2A8247" strokeWidth={3.4} strokeLinecap="round" />
        <path d="M114 158 C116 164 116 168 116 174" fill="none" stroke="#2A8247" strokeWidth={3.4} strokeLinecap="round" />

        {/* Ожерелье из белых зубов */}
        <path d="M64 131 C70 145 90 145 96 131" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
        <path d="M67 139 C68 135 72 135 73 139 C73 143 70 146 68 146 C66 144 66 141 67 139 Z" fill="#FFFDF5" {...FINE} />
        <path d="M75 144 C76 140 80 140 81 144 C81 148 78 151 76 151 C74 149 74 146 75 144 Z" fill="#FFFDF5" {...FINE} />
        <path d="M83 144 C84 140 88 140 89 144 C89 148 86 151 84 151 C82 149 82 146 83 144 Z" fill="#FFFDF5" {...FINE} />
        <path d="M91 139 C92 135 96 135 97 139 C97 143 94 146 92 146 C90 144 90 141 91 139 Z" fill="#FFFDF5" {...FINE} />

        {/* Лицо (открытое) */}
        <path
          d="M80 58 C62 58 50 68 50 84 C50 98 56 110 66 118 C71 122 76 124 80 124 C84 124 89 122 94 118 C104 110 110 98 110 84 C110 68 98 58 80 58 Z"
          fill="#8A5A3C"
          {...LINE}
        />

        {/* Глаза */}
        <ellipse cx="66" cy="88" rx="7.5" ry="6.6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
        <circle cx="69" cy="89" r="3.6" fill="#2B1A12" />
        <circle cx="69.7" cy="89.4" r="1.7" fill={INK} />
        <circle cx="67.6" cy="87.2" r="1.3" fill="#FFFFFF" />
        <ellipse cx="94" cy="88" rx="7.5" ry="6.6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
        <circle cx="96" cy="89" r="3.6" fill="#2B1A12" />
        <circle cx="96.5" cy="89.4" r="1.7" fill={INK} />
        <circle cx="94.4" cy="87.2" r="1.3" fill="#FFFFFF" />
        <path d="M55 79 C61 75 69 76 75 81" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M85 81 C91 76 99 75 105 79" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />

        {/* Зелёные боевые полосы на щеках */}
        <path d="M53 94 L66 98 L65 103 L52 99 Z" fill="#3FAE5A" {...FINE} />
        <path d="M53 103 L64 107 L63 112 L52 108 Z" fill="#3FAE5A" {...FINE} />
        <path d="M107 94 L94 98 L95 103 L108 99 Z" fill="#3FAE5A" {...FINE} />
        <path d="M107 103 L96 107 L97 112 L108 108 Z" fill="#3FAE5A" {...FINE} />

        {/* Нос */}
        <path d="M80 88 L76 99 C78 102 82 102 85 99" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />

        {/* Уверенная улыбка с зубами */}
        <path d="M65 109 C74 115 88 115 97 106 C95 116 89 121 80 121 C72 121 67 117 65 109 Z" fill="#2A1712" {...LINE} />
        <path d="M70 111 C76 114 86 114 93 108 L91 113 C86 117 77 117 71 115 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />

        {/* Белый головной убор-орёл */}
        {/* Перьевые хохолки на затылке орла */}
        <path d="M46 55 L31 52 L44 63 Z" fill="#FFFDF5" {...LINE} />
        <path d="M45 63 L33 68 L48 70 Z" fill="#FFFDF5" {...LINE} />
        {/* Белая голова орла */}
        <path
          d="M44 60 C42 44 54 28 74 21 C92 16 108 22 116 36 C110 36 104 40 102 46 C106 52 100 60 90 63 C84 68 74 71 64 70 C55 69 48 66 44 60 Z"
          fill="#FFFDF5"
          {...LINE}
        />
        {/* Перьевые штрихи */}
        <path d="M56 52 C60 44 66 38 74 34" fill="none" stroke="#C9D2DE" strokeWidth={3} strokeLinecap="round" />
        <path d="M52 60 C57 52 64 45 72 41" fill="none" stroke="#C9D2DE" strokeWidth={3} strokeLinecap="round" />
        <path d="M64 62 C70 56 78 52 86 52" fill="none" stroke="#C9D2DE" strokeWidth={3} strokeLinecap="round" />
        {/* Глаз орла и надбровная дуга */}
        <circle cx="95" cy="42" r="5" fill="#FFC400" stroke={INK} strokeWidth={2.8} />
        <circle cx="96" cy="42.2" r="2.2" fill={INK} />
        <circle cx="94.6" cy="40.4" r="1.1" fill="#FFFFFF" />
        <path d="M84 37 C91 32 101 33 108 39" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        {/* Жёлтый крючковатый клюв */}
        <path
          d="M100 38 C112 34 125 39 131 50 C134 58 131 68 123 71 C126 64 123 57 115 54 C108 53 103 50 99 46 Z"
          fill="#FFC400"
          {...LINE}
        />
        <path d="M108 42 C116 42 123 46 126 52" fill="none" stroke="#FFE066" strokeWidth={3} strokeLinecap="round" />
        <circle cx="108" cy="45.5" r="1.5" fill={INK} />
      </>
    );
  },

  // ─────────────────────────────────────────────────────────────
  // РИКО — робот: сине-фиолетовая круглая голова-купол, фиолетовая
  // кепка, один большой жёлтый глаз, синие плечи, стеклянный корпус
  // с синими/фиолетовыми/жёлтыми шарами и жёлтые наконечники бластеров.
  // ─────────────────────────────────────────────────────────────
  rico: () => {
    const blaster = (
      <g>
        <rect x="-9" y="-24" width="18" height="46" rx="5" fill="#2F80ED" {...LINE} />
        <rect x="-12" y="-6" width="24" height="10" rx="3.5" fill="#8B4DD9" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-4 -18 V-8" fill="none" stroke="#8CC4FF" strokeWidth={3} strokeLinecap="round" />
        <rect x="-13" y="-40" width="26" height="18" rx="6" fill="#FFC400" {...LINE} />
        <ellipse cx="0" cy="-40" rx="13" ry="5.5" fill="#FFD84D" stroke={INK} strokeWidth={4} />
        <ellipse cx="0" cy="-40" rx="5.5" ry="2.2" fill={INK} />
      </g>
    );

    const ball = (cx: number, cy: number, r: number, fill: string) => (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={fill} {...FINE} />
        <circle cx={cx - r * 0.32} cy={cy - r * 0.34} r={r * 0.24} fill="#FFFFFF" />
      </g>
    );

    return (
      <>
        {/* Синие плечи (сзади) */}
        <path d="M14 174 C10 152 22 134 42 130 C54 128 62 134 64 142 L64 174 Z" fill="#2F80ED" {...LINE} />
        <path d="M146 174 C150 152 138 134 118 130 C106 128 98 134 96 142 L96 174 Z" fill="#2F80ED" {...LINE} />
        <path d="M26 148 C32 140 42 136 52 136" fill="none" stroke="#7FB6FF" strokeWidth={4} strokeLinecap="round" />
        <path d="M134 148 C128 140 118 136 108 136" fill="none" stroke="#7FB6FF" strokeWidth={4} strokeLinecap="round" />
        <circle cx="32" cy="158" r="3" fill="#1E5FC4" />
        <circle cx="128" cy="158" r="3" fill="#1E5FC4" />

        {/* Шея-шарнир */}
        <rect x="68" y="108" width="24" height="24" rx="7" fill="#B8C4D6" {...LINE} />
        <path d="M70 117 H90 M70 123 H90" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

        {/* Прозрачный корпус с шарами */}
        <path
          d="M60 124 C54 124 50 128 50 134 L46 176 L114 176 L110 134 C110 128 106 124 100 124 Z"
          fill="#D9F0FF"
          {...LINE}
        />
        {ball(66, 137, 8, '#2F80ED')}
        {ball(83, 134, 8, '#8B4DD9')}
        {ball(97, 140, 7.5, '#FFC400')}
        {ball(61, 152, 8, '#8B4DD9')}
        {ball(78, 150, 8.5, '#FFC400')}
        {ball(94, 154, 8, '#2F80ED')}
        {ball(68, 165, 8, '#2F80ED')}
        {ball(86, 166, 8, '#8B4DD9')}
        {/* Блики стекла */}
        <path d="M56 136 C55 144 55 152 56 160" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
        <path d="M59 130 C62 127 66 126 70 126" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
        <path d="M105 141 V151" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />

        {/* Бластеры с жёлтыми наконечниками */}
        <g transform="translate(34 156) rotate(-20)">{blaster}</g>
        <g transform="translate(126 156) rotate(20) scale(-1 1)">{blaster}</g>

        {/* Круглая голова-купол */}
        <circle cx="80" cy="82" r="36" fill="#4C86F5" stroke={INK} strokeWidth={5} />
        {/* Боковые «уши»-диски */}
        <circle cx="43" cy="82" r="8.5" fill="#8B4DD9" {...LINE} />
        <circle cx="43" cy="82" r="3" fill="#5B32A8" />
        <circle cx="117" cy="82" r="8.5" fill="#8B4DD9" {...LINE} />
        <circle cx="117" cy="82" r="3" fill="#5B32A8" />
        {/* Фиолетовая нижняя дужка купола */}
        <path
          d="M48 96 C54 112 66 118 80 118 C94 118 106 112 112 96 C104 106 94 110 80 110 C66 110 56 106 48 96 Z"
          fill="#8B4DD9"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx="60" cy="110" r="2.3" fill="#B8C4D6" stroke={INK} strokeWidth={2.2} />
        <circle cx="100" cy="110" r="2.3" fill="#B8C4D6" stroke={INK} strokeWidth={2.2} />

        {/* Один большой жёлтый глаз */}
        <circle cx="80" cy="82" r="20" fill="#DCEBFF" {...LINE} />
        <circle cx="80" cy="82" r="15" fill="#FFC400" stroke={INK} strokeWidth={4} />
        <circle cx="80" cy="82" r="10" fill="none" stroke="#D99B00" strokeWidth={2.8} />
        <circle cx="84" cy="83" r="5.6" fill={INK} />
        <circle cx="81" cy="79" r="2.5" fill="#FFFFFF" />
        <circle cx="86.5" cy="86" r="1.3" fill="#FFFFFF" />

        {/* Фиолетовая кепка */}
        <path d="M104 51 C118 48 132 52 137 61 C127 67 113 67 101 62 Z" fill="#6B3FC4" {...LINE} />
        <path d="M47 56 C47 36 61 23 80 23 C99 23 113 36 113 56 C100 62 60 62 47 56 Z" fill="#8B4DD9" {...LINE} />
        <path d="M80 25 V58" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d="M63 33 C59 41 58 50 59 58" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d="M97 33 C101 41 102 50 101 58" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d="M55 43 C57 36 62 30 68 27" fill="none" stroke="#B992F2" strokeWidth={3.2} strokeLinecap="round" />
        <circle cx="80" cy="23" r="5" fill="#FFC400" {...FINE} />
      </>
    );
  },

  // ─────────────────────────────────────────────────────────────
  // ПАЙПЕР — блондинка с жёлтой элегантной причёской, синий бант,
  // светло-голубое платье, розовый зонт-винтовка за плечом, родинка,
  // белые перчатки, кокетливая улыбка. Без шляпы и очков.
  // ─────────────────────────────────────────────────────────────
  piper: () => (
    <>
      {/* Розовый зонт-винтовка за левым плечом: купол */}
      <g transform="translate(2 16) rotate(-14 46 92)">
        {/* Купол зонта */}
        <path
          d="M8 80 C10 56 26 42 46 40 C66 42 82 56 84 80 Q75 93 65 81 Q55 94 46 82 Q37 94 27 81 Q17 93 8 80 Z"
          fill="#FF6FAE"
          {...LINE}
        />
        <path d="M8 80 C10 56 26 42 46 40 C36 51 29 64 27 81 Q17 93 8 80 Z" fill="#FFA3CE" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M46 40 C42 53 42 67 46 82 Q55 94 65 81 C58 67 52 53 46 40 Z" fill="#FFA3CE" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M46 40 C52 53 58 67 65 81" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
        <path d="M18 68 C21 58 28 50 36 45" fill="none" stroke="#FFE1F0" strokeWidth={3.5} strokeLinecap="round" />
        {/* Наконечник */}
        <rect x="42.5" y="28" width="7" height="14" rx="3" fill="#FF6FAE" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx="46" cy="26.5" r="4" fill="#B8C4D6" stroke={INK} strokeWidth={3.4} />
      </g>

      {/* Задние волосы */}
      <path
        d="M80 24 C56 24 40 42 40 68 C40 92 44 108 54 122 C58 114 64 108 70 102 L90 102 C96 108 102 114 106 122 C116 108 120 92 120 68 C120 42 104 24 80 24 Z"
        fill="#FFD23F"
        {...LINE}
      />
      {/* Пучок на макушке */}
      <path d="M57 44 C49 32 58 14 80 14 C102 14 110 30 102 44 C94 38 66 38 57 44 Z" fill="#FFD23F" {...LINE} />
      <path d="M64 38 C66 28 76 21 88 21" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M72 33 C79 27 90 26 98 31" fill="none" stroke="#D99B00" strokeWidth={3} strokeLinecap="round" />
      <path d="M64 22 C70 17 82 15 91 18" fill="none" stroke="#FFE98A" strokeWidth={4} strokeLinecap="round" />

      {/* Стержень-ствол зонта, который она придерживает перчаткой */}
      <g transform="translate(2 16) rotate(-14 46 92)">
        <path d="M46 90 L46 168" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M46 90 L46 168" fill="none" stroke="#C7D2E0" strokeWidth={5.5} strokeLinecap="round" />
        <path d="M46 128 L46 146" fill="none" stroke="#8E9CB2" strokeWidth={3} strokeLinecap="round" />
        <rect x="40" y="106" width="12" height="9" rx="2.5" fill="#FF6FAE" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx="55" cy="111" r="3.2" fill="#B8C4D6" stroke={INK} strokeWidth={2.6} />
      </g>

      {/* Шея */}
      <rect x="72" y="110" width="16" height="25" fill="#FAD9BE" {...LINE} />

      {/* Открытые плечи */}
      <path
        d="M80 126 C58 126 38 134 28 148 C24 153 22 157 20 164 L140 164 C138 157 136 153 132 148 C122 134 102 126 80 126 Z"
        fill="#FAD9BE"
        {...LINE}
      />

      {/* Светло-голубое платье с сердечком-вырезом */}
      <path
        d="M34 146 C42 140 52 140 60 146 C67 151 74 152 80 148 C86 152 93 151 100 146 C108 140 118 140 126 146 L136 166 L24 166 Z"
        fill="#8FD3FF"
        {...LINE}
      />
      <path d="M36 146 C44 141 53 142 60 148 C67 153 74 153 80 149 C86 153 93 153 100 148 C107 142 116 141 124 146" fill="none" stroke="#FFFDF5" strokeWidth={3} strokeLinecap="round" />
      <path d="M62 158 C60 161 60 164 60 168" fill="none" stroke="#5FB4EE" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M98 158 C100 161 100 164 100 168" fill="none" stroke="#5FB4EE" strokeWidth={3.6} strokeLinecap="round" />
      {/* Розовая брошь-розочка на вырезе */}
      <circle cx="80" cy="150" r="4.4" fill="#FF6FAE" stroke={INK} strokeWidth={3} />
      <circle cx="80" cy="150" r="1.4" fill="#FFD0E6" />

      {/* Жемчужное ожерелье */}
      <circle cx="68" cy="131" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
      <circle cx="73.5" cy="134" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
      <circle cx="79.5" cy="135.5" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
      <circle cx="85.5" cy="134.5" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
      <circle cx="91.5" cy="131.5" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />

      {/* Голубые рукава-фонарики */}
      <path d="M48 141 C38 136 24 140 18 151 C15 157 20 161 28 159 C36 158 44 152 50 146 Z" fill="#8FD3FF" {...LINE} />
      <path d="M112 141 C122 136 136 140 142 151 C145 157 140 161 132 159 C124 158 116 152 110 146 Z" fill="#8FD3FF" {...LINE} />
      <path d="M28 148 C34 145 40 146 45 149" fill="none" stroke="#5FB4EE" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M132 148 C126 145 120 146 115 149" fill="none" stroke="#5FB4EE" strokeWidth={3.2} strokeLinecap="round" />

      {/* Белая перчатка на левой руке, придерживающая зонт */}
      <path d="M28 162 C28 152 34 142 42 136 L50 146 C43 150 38 157 36 166 Z" fill="#FFFDF5" {...LINE} />
      <g transform="translate(46 136) rotate(-6)">
        <rect x="-17" y="-10" width="21" height="25" rx="8" fill="#FFFDF5" {...LINE} />
        <rect x="-7" y="-11" width="18" height="7.2" rx="3.6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <rect x="-6" y="-3.2" width="19" height="7.2" rx="3.6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <rect x="-7" y="4.6" width="17" height="7.2" rx="3.6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <rect x="-13" y="-22" width="7.6" height="16" rx="3.8" transform="rotate(-24 -9 -14)" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-13 6 C-10 9 -5 9 -2 7" fill="none" stroke="#C9D3E0" strokeWidth={2.6} strokeLinecap="round" />
      </g>

      {/* Белая перчатка на правой руке (кокетливый жест) */}
      <g transform="translate(130 141) rotate(14)">
        <rect x="-11" y="6" width="22" height="18" rx="5" fill="#FFFDF5" {...LINE} />
        <path d="M-8 13 H8" fill="none" stroke="#C9D3E0" strokeWidth={2.6} strokeLinecap="round" />
        <rect x="-10.5" y="-23" width="6.6" height="20" rx="3.3" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <rect x="-3.5" y="-27" width="6.6" height="24" rx="3.3" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <rect x="3.5" y="-24" width="6.6" height="21" rx="3.3" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-12 -10 C-14 -16 -8 -18 -3 -16 L8 -16 C14 -18 16 -12 14 -6 L12 9 C10 15 -10 15 -12 9 Z" fill="#FFFDF5" {...LINE} />
        <rect x="-20" y="-10" width="8" height="17" rx="4" transform="rotate(-34 -16 -2)" fill="#FFFDF5" {...LINE} />
        <path d="M-7 -8 C-2 -11 5 -10 9 -6" fill="none" stroke="#C9D3E0" strokeWidth={2.8} strokeLinecap="round" />
      </g>

      {/* Лицо */}
      <path
        d="M80 50 C64 50 54 62 54 80 C54 94 62 108 74 115 C77 117 83 117 86 115 C98 108 106 94 106 80 C106 62 96 50 80 50 Z"
        fill="#FAD9BE"
        {...LINE}
      />

      {/* Чёлка набок */}
      <path
        d="M55 72 C54 56 64 42 82 40 C98 39 108 50 108 66 C102 59 96 55 88 55 C81 62 72 67 62 68 C59 70 57 71 55 72 Z"
        fill="#FFD23F"
        {...LINE}
      />
      <path d="M66 54 C74 46 86 45 96 49" fill="none" stroke="#FFE98A" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M72 60 C80 56 88 54 94 55" fill="none" stroke="#D99B00" strokeWidth={3} strokeLinecap="round" />

      {/* Кокетливые локоны у щёк */}
      <circle cx="48" cy="96" r="9" fill="#FFD23F" {...LINE} />
      <path d="M44 92 C48 89 53 92 52 97 C51 101 46 101 45 98" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="112" cy="96" r="9" fill="#FFD23F" {...LINE} />
      <path d="M116 92 C112 89 107 92 108 97 C109 101 114 101 115 98" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Синий бант на причёске */}
      <path d="M102 54 C110 60 118 66 124 74 L118 80 C112 72 105 66 98 59 Z" fill="#1E5FC4" stroke={INK} strokeWidth={4.2} strokeLinejoin="round" />
      <path d="M100 53 C107 62 115 72 122 84 L114 88 C107 77 100 66 95 56 Z" fill="#2F80ED" stroke={INK} strokeWidth={4.2} strokeLinejoin="round" />
      <path d="M95 47 C87 36 75 32 71 40 C68 48 81 55 95 52 Z" fill="#2F80ED" {...LINE} />
      <path d="M82 41 C86 39 90 41 93 44" fill="none" stroke="#7FB6FF" strokeWidth={3} strokeLinecap="round" />
      <path d="M102 47 C110 35 122 33 125 42 C127 51 114 56 102 52 Z" fill="#2F80ED" {...LINE} />
      <path d="M108 43 C112 40 117 40 121 42" fill="none" stroke="#7FB6FF" strokeWidth={3} strokeLinecap="round" />
      <path d="M94 46 C98 43 102 43 105 46 C108 50 107 55 103 57 C99 59 95 57 94 53 C93 50 93 48 94 46 Z" fill="#5AA5FF" {...LINE} />

      {/* Брови и глаза с синей радужкой */}
      <path d="M58 75 C63 71 70 71 75 74" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M85 73.5 C90 69.5 97 69.5 102 72.5" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <ellipse cx="67" cy="86" rx="7" ry="7.8" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="68" cy="87.4" r="4.2" fill="#2F80ED" stroke={INK} strokeWidth={2.4} />
      <circle cx="68.6" cy="87.8" r="2" fill={INK} />
      <circle cx="66.8" cy="85.4" r="1.5" fill="#FFFFFF" />
      <ellipse cx="93" cy="86" rx="7" ry="7.8" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="92" cy="87.4" r="4.2" fill="#2F80ED" stroke={INK} strokeWidth={2.4} />
      <circle cx="91.4" cy="87.8" r="2" fill={INK} />
      <circle cx="89.6" cy="85.4" r="1.5" fill="#FFFFFF" />
      {/* Ресницы */}
      <path d="M60.5 82 L56.5 78.5 M62 79.5 L59 75.5" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M99.5 82 L103.5 78.5 M98 79.5 L101 75.5" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Румянец */}
      <g fill="#FF6FAE" opacity="0.35">
        <ellipse cx="64" cy="98" rx="5.5" ry="3.2" />
        <ellipse cx="96" cy="98" rx="5.5" ry="3.2" />
      </g>

      {/* Носик и родинка */}
      <path d="M80 92.5 C82 95.5 81.5 97.5 79 98.7" fill="none" stroke={INK} strokeWidth={2.9} strokeLinecap="round" />
      <circle cx="98.5" cy="97" r="2.3" fill={INK} />

      {/* Кокетливые розовые губки */}
      <path d="M69 105.5 C72.5 102 77 102 80 104.5 C83 101.5 88 101 92 103.5 C87 106 74 107 69 105.5 Z" fill="#FF6FAE" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M70 106 C74 112.5 86 112.5 92 103.5 C87 108.5 75 108.5 70 106 Z" fill="#FFA6CF" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M76 109 C78.5 109.8 82 109.8 85 108.8" fill="none" stroke="#FFE1F0" strokeWidth={1.8} strokeLinecap="round" />
    </>
  ),
};
