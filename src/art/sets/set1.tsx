import { Eye, INK, INK_STROKE, type PortraitRenderer } from '../ink';

/**
 * Набор 1: Шелли, Кольт, Булл, Брок, Эль Примо, Нита, Джесси, Динамайк.
 * Оригинальные стилизованные портреты 160×160: плоские заливки, контур #111,
 * без фона, градиентов и фильтров. Верхние углы свободны под бейджи карточки.
 */
export const set1: Record<string, PortraitRenderer> = {
  // ───────────────────────────── ШЕЛЛИ ─────────────────────────────
  shelly: () => (
    <>
      {/* Дробовик за плечом */}
      <path d="M102 162 L108 140 L124 148 L120 162 Z" fill="#7A4A26" {...INK_STROKE} />
      <path d="M114 140 L138 102 L147 108 L123 146 Z" fill="#B8C4D6" {...INK_STROKE} />
      <path d="M122 133 L141 106" fill="none" stroke="#E4EAF2" strokeWidth={3} strokeLinecap="round" />
      <rect x="115" y="115" width="13" height="28" rx="4" transform="rotate(32 121.5 129)" fill="#8A5A32" {...INK_STROKE} />
      <circle cx="143" cy="104" r="8" fill="#DCE4EF" {...INK_STROKE} />
      <circle cx="143.5" cy="103.5" r="3.3" fill="#262C38" stroke={INK} strokeWidth={2.6} />

      {/* Объёмные фиолетовые волосы сзади */}
      <path
        d="M80 32 C106 32 126 52 126 84 C126 102 120 116 112 127 C110 119 104 115 98 119 C94 125 88 129 82 129 C79 122 72 120 67 125 C62 127 56 122 54 116 C46 120 39 113 36 104 C32 96 29 90 30 84 C32 56 52 32 80 32 Z"
        fill="#8B4DD9"
        {...INK_STROKE}
      />
      <path d="M40 92 C42 104 48 114 56 120" fill="none" stroke="#6A38B8" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M120 92 C118 104 112 112 104 118" fill="none" stroke="#6A38B8" strokeWidth={3.5} strokeLinecap="round" />

      {/* Шея */}
      <rect x="70" y="108" width="20" height="26" rx="6" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M72 114 C75 121 85 121 88 114 L88 122 C84 127 76 127 72 122 Z" fill="#D99A62" />

      {/* Жёлтый топ и тёмные лямки */}
      <path d="M24 164 C28 146 44 136 63 130 L97 130 C116 136 132 146 136 164 Z" fill="#FFC83D" {...INK_STROKE} />
      <path d="M55 133 L67 130 L62 164 L46 164 Z" fill="#2B2233" {...INK_STROKE} />
      <path d="M105 133 L93 130 L98 164 L114 164 Z" fill="#2B2233" {...INK_STROKE} />
      <circle cx="59" cy="152" r="3" fill="#FFC83D" stroke={INK} strokeWidth={2.4} />
      <circle cx="101" cy="152" r="3" fill="#FFC83D" stroke={INK} strokeWidth={2.4} />

      {/* Жёлтая бандана */}
      <path d="M102 128 C112 126 124 128 130 136 C120 138 110 138 104 136 Z" fill="#FFD23F" {...INK_STROKE} />
      <path d="M102 134 C112 138 118 148 116 158 C108 154 100 146 98 138 Z" fill="#FFC83D" {...INK_STROKE} />
      <path d="M58 122 C68 132 92 132 102 122 L106 136 C94 148 66 148 54 136 Z" fill="#FFC21A" {...INK_STROKE} />
      <circle cx="103" cy="132" r="7" fill="#FFD23F" {...INK_STROKE} />
      <path d="M60 134 C70 143 90 143 100 134" fill="none" stroke="#D99812" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="69" cy="138.5" r="2" fill="#D99812" />
      <circle cx="80" cy="141" r="2" fill="#D99812" />
      <circle cx="91" cy="138.5" r="2" fill="#D99812" />
      <path d="M108 140 C112 144 114 148 114 153" fill="none" stroke="#D99812" strokeWidth={3} strokeLinecap="round" />

      {/* Пряди у лица */}
      <path d="M49 95 C43 104 39 114 42 127 C47 121 51 110 54 99 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M111 95 C117 104 121 114 118 127 C113 121 109 110 106 99 Z" fill="#8B4DD9" {...INK_STROKE} />

      {/* Лицо */}
      <path d="M48 85 C48 61 62 47 80 47 C98 47 112 61 112 85 C112 108 100 124 80 125 C60 124 48 108 48 85 Z" fill="#F2BE8C" {...INK_STROKE} />
      <ellipse cx="60" cy="107" rx="6.2" ry="3.6" fill="#E88A6C" opacity={0.55} />
      <ellipse cx="100" cy="107" rx="6.2" ry="3.6" fill="#E88A6C" opacity={0.55} />
      <Eye cx={68} cy={93.5} r={6.2} pupil={INK} look="right" />
      <Eye cx={92} cy={93.5} r={6.2} pupil={INK} look="right" />
      <path d="M60 84 Q67 79 75 83" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M85 83 Q93 79 100 84" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M79 96 C84 98 84 102 79 103" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M64 104 C72 110 88 110 96 103 C95 115 90 122 80 122.5 C70 122 65 115 64 104 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M71 117.5 C75 120.5 85 120.5 89 117" fill="none" stroke="#E9C3A8" strokeWidth={3} strokeLinecap="round" />
      <path d="M97 101 Q101 103 99 107" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Косая чёлка */}
      <path d="M45 93 C39 66 52 37 81 33 C105 31 121 51 117 90 C113 80 109 71 102 62 C94 73 79 79 63 75 C58 79 54 86 50 95 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M58 52 C69 42 86 41 100 49" fill="none" stroke="#B58CF5" strokeWidth={4} strokeLinecap="round" />
      <path d="M53 66 C58 60 64 57 71 56" fill="none" stroke="#B58CF5" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M102 62 C108 70 113 80 115 92" fill="none" stroke="#6A38B8" strokeWidth={3.5} strokeLinecap="round" />
    </>
  ),

  // ───────────────────────────── КОЛЬТ ─────────────────────────────
  colt: () => (
    <>
      {/* Шея */}
      <rect x="71" y="104" width="18" height="28" rx="6" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M73 112 C76 119 84 119 87 112 L87 122 C84 126 76 126 73 122 Z" fill="#D99A62" />

      {/* Синяя рубашка */}
      <path d="M26 164 C28 146 44 134 62 128 L98 128 C116 134 132 146 134 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M80 134 L80 149" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx="80" cy="139" r="2.6" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />
      <circle cx="80" cy="145.5" r="2.6" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />

      {/* Фиолетовый жилет */}
      <path d="M62 128 L74 135 L70 164 L38 164 C40 148 50 135 62 128 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M98 128 L86 135 L90 164 L122 164 C120 148 110 135 98 128 Z" fill="#8B4DD9" {...INK_STROKE} />
      <path d="M73 137 L69 164" fill="none" stroke="#6A38B8" strokeWidth={4} strokeLinecap="round" />
      <path d="M87 137 L91 164" fill="none" stroke="#6A38B8" strokeWidth={4} strokeLinecap="round" />
      <circle cx="63" cy="139" r="2.7" fill="#DCE4EF" stroke={INK} strokeWidth={2.5} />
      <circle cx="62" cy="146" r="2.7" fill="#DCE4EF" stroke={INK} strokeWidth={2.5} />
      <circle cx="97" cy="139" r="2.7" fill="#DCE4EF" stroke={INK} strokeWidth={2.5} />
      <circle cx="98" cy="146" r="2.7" fill="#DCE4EF" stroke={INK} strokeWidth={2.5} />

      {/* Воротник рубашки */}
      <path d="M62 127 C68 126 75 128 80 135 C74 139 65 141 57 138 C57 134 59 130 62 127 Z" fill="#3E8EF7" {...INK_STROKE} />
      <path d="M98 127 C92 126 85 128 80 135 C86 139 95 141 103 138 C103 134 101 130 98 127 Z" fill="#3E8EF7" {...INK_STROKE} />

      {/* Коричневый ремень с пряжкой */}
      <path d="M32 149 C58 155 102 155 128 149 L132 164 L28 164 Z" fill="#7A4A26" {...INK_STROKE} />
      <path d="M38 155 C58 159 102 159 122 155" fill="none" stroke="#B07745" strokeWidth={2.6} strokeDasharray="5 5" strokeLinecap="round" />
      <rect x="68" y="147" width="24" height="20" rx="5" fill="#DCE4EF" {...INK_STROKE} />
      <rect x="74" y="152" width="12" height="10" rx="2.5" fill="#93A2B8" stroke={INK} strokeWidth={2.8} />

      {/* Кобура с револьвером слева */}
      <circle cx="42" cy="151" r="8" fill="#B8C4D6" {...INK_STROKE} />
      <circle cx="44" cy="149" r="1.8" fill="#6F7C90" />
      <path d="M20 145 C18 137 26 130 34 134 L44 148 L30 155 Z" fill="#8A5A32" {...INK_STROKE} />
      <path d="M25 139 L35 149" fill="none" stroke="#5E3A20" strokeWidth={3} strokeLinecap="round" />
      <path d="M16 164 C16 156 23 151 32 152 L54 155 L60 164 Z" fill="#5E3A20" {...INK_STROKE} />
      <path d="M24 160 C30 156 40 156 48 159" fill="none" stroke="#C89B6A" strokeWidth={2.6} strokeDasharray="4 4" strokeLinecap="round" />

      {/* Голова */}
      <circle cx="48" cy="94" r="7" fill="#F2BE8C" {...INK_STROKE} />
      <circle cx="112" cy="94" r="7" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M49 84 C49 60 62 47 80 47 C98 47 111 60 111 84 C111 103 101 120 80 124 C59 120 49 103 49 84 Z" fill="#F2BE8C" {...INK_STROKE} />
      <ellipse cx="61" cy="108" rx="6" ry="3.4" fill="#E88A6C" opacity={0.45} />
      <ellipse cx="99" cy="108" rx="6" ry="3.4" fill="#E88A6C" opacity={0.45} />
      <Eye cx={68} cy={96} r={6.4} pupil={INK} look="right" />
      <Eye cx={92} cy={96} r={6.4} pupil={INK} look="right" />
      <path d="M60 91.5 L76 92.5" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M84 92.5 L100 91.5" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M60 86 Q67 79 75 83" fill="none" stroke="#7A1F2B" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M85 82 Q92 77 101 82" fill="none" stroke="#7A1F2B" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M79 99 C84 101 84 105 80 106" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M65 105 C76 111.5 89 110.5 100 100.5 C100 114 93 121.5 82 122 C72 122 66 115.5 65 105 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M91 117 C94 114.5 96.5 111 98 107.5 L98.5 112 C97 116 94.5 119 91 121 Z" fill="#4A1B2E" />
      <path d="M98 98.5 Q103.5 100.5 100.5 106" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M74 122.5 C78 123.8 84 123.5 88 121.5" fill="none" stroke="#D99A62" strokeWidth={3} strokeLinecap="round" />

      {/* Красный помпадур */}
      <path d="M48 88 C44 66 54 46 74 40 C92 35 108 42 112 58 C114 68 113 80 110 90 C106 80 100 72 92 68 C80 72 64 72 54 66 C52 74 50 82 48 88 Z" fill="#E63B3B" {...INK_STROKE} />
      <path d="M46 76 C39 56 51 34 74 28 C93 23 108 34 112 50 C102 42 90 42 82 48 C94 52 102 62 102 74 C92 60 74 58 58 68 C54 72 50 76 46 76 Z" fill="#E63B3B" {...INK_STROKE} />
      <path d="M58 45 C70 34 88 33 100 43" fill="none" stroke="#FF7A66" strokeWidth={4} strokeLinecap="round" />
      <path d="M53 62 C61 56 71 54 81 56" fill="none" stroke="#FF7A66" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M48 84 L54 86 L54 104 L49 98 Z" fill="#E63B3B" {...INK_STROKE} />
      <path d="M112 84 L106 86 L106 104 L111 98 Z" fill="#E63B3B" {...INK_STROKE} />

      {/* Револьвер в руке справа */}
      <g transform="translate(131 141) rotate(12)">
        <path d="M-8 -4 C-12 6 -11 18 -4 25 L6 23 C11 14 9 4 7 -4 Z" fill="#8A5A32" {...INK_STROKE} />
        <path d="M-3 5 C-4 11 -4 16 -2 21" fill="none" stroke="#5E3A20" strokeWidth={3} strokeLinecap="round" />
        <circle cx="-1" cy="12" r="2.2" fill="#B8C4D6" stroke={INK} strokeWidth={2} />
        <rect x="-5.5" y="-35" width="11" height="26" rx="3" fill="#B8C4D6" {...INK_STROKE} />
        <path d="M-2.2 -30 L-2.2 -14" fill="none" stroke="#E4EAF2" strokeWidth={2.6} strokeLinecap="round" />
        <ellipse cx="0" cy="-35" rx="5.5" ry="2.4" fill="#6F7C90" stroke={INK} strokeWidth={2.8} />
        <rect x="-10" y="-13" width="22" height="13" rx="3.5" fill="#DCE4EF" {...INK_STROKE} />
        <circle cx="1.5" cy="-5" r="8.5" fill="#B8C4D6" {...INK_STROKE} />
        <circle cx="4.5" cy="-8" r="2" fill="#6F7C90" />
        <circle cx="-1.5" cy="-2.5" r="2" fill="#6F7C90" />
        <circle cx="4.5" cy="-1.5" r="2" fill="#6F7C90" />
        <path d="M3 3 Q0 11 8 9.5" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      </g>
    </>
  ),

  // ───────────────────────────── БУЛЛ ─────────────────────────────
  bull: () => (
    <>
      {/* Мощные плечи */}
      <path d="M6 164 C6 146 22 132 50 126 L110 126 C138 132 154 146 154 164 Z" fill="#D99A62" {...INK_STROKE} />
      <path d="M16 154 C20 142 32 136 44 138" fill="none" stroke="#B87745" strokeWidth={4} strokeLinecap="round" />
      <path d="M144 154 C140 142 128 136 116 138" fill="none" stroke="#B87745" strokeWidth={4} strokeLinecap="round" />
      <path d="M24 147 C30 141 38 139 46 141" fill="none" stroke="#F0BC86" strokeWidth={4} strokeLinecap="round" />
      <path d="M136 147 C130 141 122 139 114 141" fill="none" stroke="#F0BC86" strokeWidth={4} strokeLinecap="round" />

      {/* Бинт на руке */}
      <g transform="translate(26 150) rotate(-24)">
        <rect x="-20" y="-11" width="40" height="22" rx="6" fill="#EFE6D2" {...INK_STROKE} />
        <path d="M-8 -9 C-5 -3 -5 3 -8 9" fill="none" stroke="#BFAE8E" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M6 -9 C9 -3 9 3 6 9" fill="none" stroke="#BFAE8E" strokeWidth={3.2} strokeLinecap="round" />
      </g>

      {/* Шея */}
      <rect x="66" y="106" width="28" height="40" rx="7" fill="#D99A62" {...INK_STROKE} />
      <path d="M69 114 C73 123 87 123 91 114 L91 124 C86 130 74 130 69 124 Z" fill="#B87745" />

      {/* Белая майка */}
      <path d="M57 127 L67 127 C67 137 72 142 80 142 C88 142 93 137 93 127 L103 127 C111 134 115 147 117 164 L43 164 C45 147 49 134 57 127 Z" fill="#FFFDF5" {...INK_STROKE} />

      {/* Синие лямки и джинсы */}
      <path d="M56 128 L67 127 L62 164 L49 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M104 128 L93 127 L98 164 L111 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M60 136 L57 148" fill="none" stroke="#8FC2FF" strokeWidth={2.6} strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M100 136 L103 148" fill="none" stroke="#8FC2FF" strokeWidth={2.6} strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M30 151 C56 157 104 157 130 151 L134 164 L26 164 Z" fill="#2563C9" {...INK_STROKE} />
      <path d="M64 157 C72 160 88 160 96 157" fill="none" stroke="#8FC2FF" strokeWidth={3} strokeDasharray="5 4" strokeLinecap="round" />
      <path d="M42 155 C46 158 52 160 58 160" fill="none" stroke="#8FC2FF" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M118 155 C114 158 108 160 102 160" fill="none" stroke="#8FC2FF" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M80 158 L80 164" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx="57" cy="156" r="4.2" fill="#DCE4EF" stroke={INK} strokeWidth={3} />
      <circle cx="103" cy="156" r="4.2" fill="#DCE4EF" stroke={INK} strokeWidth={3} />

      {/* Голова */}
      <circle cx="51" cy="94" r="7" fill="#D99A62" {...INK_STROKE} />
      <circle cx="109" cy="94" r="7" fill="#D99A62" {...INK_STROKE} />
      <path d="M51 84 C51 61 63 50 80 50 C97 50 109 61 109 84 C109 102 101 117 88 123 C84 126 76 126 72 123 C59 117 51 102 51 84 Z" fill="#D99A62" {...INK_STROKE} />

      {/* Глаза, брови, нос */}
      <ellipse cx="68" cy="95" rx="6.5" ry="5.2" fill="#FFFDF5" stroke={INK} strokeWidth={3} />
      <circle cx="69.5" cy="95.6" r="3.1" fill={INK} />
      <circle cx="68.4" cy="94.4" r="1.1" fill="#FFFFFF" />
      <ellipse cx="92" cy="95" rx="6.5" ry="5.2" fill="#FFFDF5" stroke={INK} strokeWidth={3} />
      <circle cx="90.5" cy="95.6" r="3.1" fill={INK} />
      <circle cx="89.4" cy="94.4" r="1.1" fill="#FFFFFF" />
      <path d="M62 92.5 L74.5 95.5" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M98 92.5 L85.5 95.5" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M58 80 L75 87" fill="none" stroke="#1F1F29" strokeWidth={5.5} strokeLinecap="round" />
      <path d="M102 80 L85 87" fill="none" stroke="#1F1F29" strokeWidth={5.5} strokeLinecap="round" />
      <path d="M74 100 C73 104 76 106 80 106 C84 106 87 104 86 100" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Серебряное кольцо в носу */}
      <path d="M75 105 C74 112 86 112 85 105" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M75 105 C74 112 86 112 85 105" fill="none" stroke="#D6DEE8" strokeWidth={4.2} strokeLinecap="round" />
      <circle cx="77" cy="109.8" r="1.5" fill="#FFFFFF" />

      {/* Суровый рот и царапина */}
      <path d="M68 118.5 C74 115 86 115 92 118.5" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M75 122 C78.5 123.3 82.5 123.3 86 122" fill="none" stroke="#B87745" strokeWidth={3} strokeLinecap="round" />
      <path d="M92 104 L97 110" fill="none" stroke="#B87745" strokeWidth={3} strokeLinecap="round" />

      {/* Чёрный помпадур */}
      <path d="M49 88 C44 68 50 48 66 40 C78 34 96 34 106 42 C114 50 114 68 111 90 C108 80 104 74 98 70 C86 76 66 76 56 68 C53 74 51 82 49 88 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M47 74 C41 52 54 32 77 28 C96 25 110 36 113 52 C103 44 90 44 83 50 C95 56 103 66 101 78 C91 64 72 62 58 70 C53 73 50 74 47 74 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M60 44 C72 33 90 34 101 45" fill="none" stroke="#3B3B47" strokeWidth={4} strokeLinecap="round" />
      <path d="M54 60 C62 54 72 54 80 58" fill="none" stroke="#3B3B47" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M51 84 L57 86 L57 103 L52 97 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M109 84 L103 86 L103 103 L108 97 Z" fill="#1F1F29" {...INK_STROKE} />
    </>
  ),

  // ───────────────────────────── БРОК ─────────────────────────────
  brock: () => (
    <>
      {/* Гранатомёт за плечом */}
      <path d="M120 95 L141 101 L119 171 L98 165 Z" fill="#B8C4D6" {...INK_STROKE} />
      <path d="M111 119 L133 126 L131 134 L109 127 Z" fill="#7C8AA0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M121 113 L110 149" fill="none" stroke="#E4EAF2" strokeWidth={3.5} strokeLinecap="round" />
      <ellipse cx="130" cy="98" rx="12.5" ry="7.6" transform="rotate(18 130 98)" fill="#DCE4EF" {...INK_STROKE} />
      <ellipse cx="130" cy="98" rx="6.6" ry="4" transform="rotate(18 130 98)" fill="#262C38" />

      {/* Шея */}
      <rect x="70" y="106" width="20" height="28" rx="6" fill="#8A5A3C" {...INK_STROKE} />
      <path d="M72 113 C75 120 85 120 88 113 L88 122 C84 127 76 127 72 122 Z" fill="#6B4630" />

      {/* Белая футболка */}
      <path d="M22 164 C24 146 42 134 62 128 L98 128 C118 134 136 146 138 164 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M65 128 C68 140 92 140 95 128 L101 135 C92 146 68 146 59 135 Z" fill="#EFEADF" {...INK_STROKE} />

      {/* Синий жилет */}
      <path d="M60 128 L74 135 L70 164 L36 164 C38 148 48 136 60 128 Z" fill="#2563C9" {...INK_STROKE} />
      <path d="M100 128 L86 135 L90 164 L124 164 C122 148 112 136 100 128 Z" fill="#2563C9" {...INK_STROKE} />
      <path d="M60 128 L75 135 L70 148 L55 137 Z" fill="#4C93F5" {...INK_STROKE} />
      <path d="M100 128 L85 135 L90 148 L105 137 Z" fill="#4C93F5" {...INK_STROKE} />
      <path d="M49 149 C57 146 64 146 71 149" fill="none" stroke="#1B4BA0" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M46 157 C56 154 64 154 70 157" fill="none" stroke="#1B4BA0" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M111 149 C103 146 96 146 89 149" fill="none" stroke="#1B4BA0" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M114 157 C104 154 96 154 90 157" fill="none" stroke="#1B4BA0" strokeWidth={3.5} strokeLinecap="round" />

      {/* Голова */}
      <circle cx="49" cy="92" r="7" fill="#8A5A3C" {...INK_STROKE} />
      <circle cx="111" cy="92" r="7" fill="#8A5A3C" {...INK_STROKE} />
      <path d="M46 92 C48 90 51 90 53 92" fill="none" stroke="#6B4630" strokeWidth={3} strokeLinecap="round" />
      <path d="M114 92 C112 90 109 90 107 92" fill="none" stroke="#6B4630" strokeWidth={3} strokeLinecap="round" />
      <path d="M50 84 C50 62 63 50 80 50 C97 50 110 62 110 84 C110 104 99 120 80 122 C61 120 50 104 50 84 Z" fill="#8A5A3C" {...INK_STROKE} />

      {/* Высокий ярко-синий флэт-топ */}
      <path d="M50 64 L55 32 C56 29.5 58 28.5 61 28.5 L99 28.5 C102 28.5 104 29.5 105 32 L110 64 C106 62 102 61 98 61 L94 70 L88 62 C85 61 83 61 80 62 L76 70 L70 62 C67 61 65 61 62 62 L58 69 L54 61 C52 61 51 62 50 64 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M50 64 L58 63 L59 83 L55 80 L52 74 Z" fill="#1F5CB8" {...INK_STROKE} />
      <path d="M110 64 L102 63 L101 83 L105 80 L108 74 Z" fill="#1F5CB8" {...INK_STROKE} />
      <path d="M63 34.5 L97 34.5" fill="none" stroke="#8CC4FF" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M69 43 L67 54" fill="none" stroke="#6FB1FF" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M83 42 L83 54" fill="none" stroke="#6FB1FF" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M95 44 L97 54" fill="none" stroke="#6FB1FF" strokeWidth={3.2} strokeLinecap="round" />

      {/* Брови и чёрные солнцезащитные очки */}
      <path d="M58 76 Q66 72 75 76" fill="none" stroke="#14151C" strokeWidth={5} strokeLinecap="round" />
      <path d="M85 75 Q93 70 101 74" fill="none" stroke="#14151C" strokeWidth={5} strokeLinecap="round" />
      <path d="M48 85 Q64 78 80 81 Q96 78 112 85" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M50 85 Q62 80 76 83 Q78 85 77 91 L75 98 Q71 103 62 103 Q53 103 51 96 Q50 90 50 85 Z" fill="#15161D" {...INK_STROKE} />
      <path d="M110 85 Q98 80 84 83 Q82 85 83 91 L85 98 Q89 103 98 103 Q107 103 109 96 Q110 90 110 85 Z" fill="#15161D" {...INK_STROKE} />
      <path d="M58 87 L53 94" fill="none" stroke="#5B6884" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M65 87 L61 92" fill="none" stroke="#5B6884" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M92 87 L88 92" fill="none" stroke="#5B6884" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M99 87 L94 94" fill="none" stroke="#5B6884" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M50 86 L45 88" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M110 86 L115 88" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />

      {/* Нос и уверенная ухмылка */}
      <path d="M77 102 C75 105 78 107 81 106" fill="none" stroke="#14151C" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M60 109 C62 111 65 111.5 67 111" fill="none" stroke="#A06B48" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M67 112 C74 118 88 118 95 110" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M96 108 Q100 108 98 113" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M74 119.5 C78 121 84 121 88 119.5" fill="none" stroke="#6B4630" strokeWidth={3.4} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────── ЭЛЬ ПРИМО ───────────────────────────
  'el-primo': () => (
    <>
      {/* Мощный торс */}
      <path d="M6 156 C6 142 18 134 34 130 C46 127 54 126 62 122 L98 122 C106 126 114 127 126 130 C142 134 154 142 154 156 L154 164 L6 164 Z" fill="#C97A45" {...INK_STROKE} />
      <path d="M18 146 C22 138 30 134 40 134" fill="none" stroke="#E09A66" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M142 146 C138 138 130 134 120 134" fill="none" stroke="#E09A66" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M42 134 C48 136 54 138 60 140" fill="none" stroke="#A85F33" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M118 134 C112 136 106 138 100 140" fill="none" stroke="#A85F33" strokeWidth={3.6} strokeLinecap="round" />

      {/* Шея */}
      <rect x="67" y="108" width="26" height="24" rx="6" fill="#C97A45" {...INK_STROKE} />
      <path d="M68 114 C73 124 87 124 92 114 L92 122 C86 129 74 129 68 122 Z" fill="#A85F33" />

      {/* Красный чемпионский пояс */}
      <path d="M10 138 C40 146 120 146 150 138 L150 150 C120 158 40 158 10 150 Z" fill="#E63946" {...INK_STROKE} />
      <circle cx="38" cy="147.5" r="6.5" fill="#FFC83D" stroke={INK} strokeWidth={3.5} />
      <circle cx="122" cy="147.5" r="6.5" fill="#FFC83D" stroke={INK} strokeWidth={3.5} />
      <circle cx="38" cy="147.5" r="2" fill="#E3A21A" />
      <circle cx="122" cy="147.5" r="2" fill="#E3A21A" />
      <ellipse cx="80" cy="150" rx="17.5" ry="10.2" fill="#FFC83D" {...INK_STROKE} />
      <ellipse cx="80" cy="150" rx="12" ry="6.4" fill="none" stroke="#E3A21A" strokeWidth={3.2} />
      <path d="M80 144.6 L85.4 150 L80 155.4 L74.6 150 Z" fill="#E63946" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />

      {/* Синие штаны */}
      <path d="M10 150 C40 158 120 158 150 150 L152 164 L8 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M24 155 C29 159 36 161 44 162" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M136 155 C131 159 124 161 116 162" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M80 158 L80 164" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />

      {/* Синяя маска лучадора */}
      <path d="M44 86 C42 58 58 38 80 38 C102 38 118 58 116 86 C115 104 106 118 94 125 L66 125 C54 118 45 104 44 86 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M62 44 C56 50 52 58 50 68" fill="none" stroke="#6FB1FF" strokeWidth={4} strokeLinecap="round" />
      <path d="M104 46 C108 52 110 60 111 68" fill="none" stroke="#6FB1FF" strokeWidth={4} strokeLinecap="round" />
      <path d="M80 38 L80 53" fill="none" stroke="#1F5CB8" strokeWidth={4} strokeLinecap="round" />
      <path d="M80 52 L87 59 L80 66 L73 59 Z" fill="#6FB1FF" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M80 66 L80 83" fill="none" stroke="#1F5CB8" strokeWidth={3.5} strokeLinecap="round" />

      {/* Красная окантовка вокруг глаз */}
      <path d="M52 82 C57 74 68 72 76 79 C77 83 75 89 71 93 C64 97 56 94 53 88 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M108 82 C103 74 92 72 84 79 C83 83 85 89 89 93 C96 97 104 94 107 88 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M56 83.5 C61 78 68 78 73 82.5 C73 87.5 69 91.5 64 91.5 C60 91.5 57 88.5 56 83.5 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M104 83.5 C99 78 92 78 87 82.5 C87 87.5 91 91.5 96 91.5 C100 91.5 103 88.5 104 83.5 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <circle cx="66" cy="85.8" r="3.6" fill="#15161D" />
      <circle cx="64.8" cy="84.4" r="1.4" fill="#FFFFFF" />
      <circle cx="94" cy="85.8" r="3.6" fill="#15161D" />
      <circle cx="92.8" cy="84.4" r="1.4" fill="#FFFFFF" />

      {/* Нос */}
      <path d="M75 89 C78 86 82 86 85 89 C85 93 83 96 80 96 C77 96 75 93 75 89 Z" fill="#6FB1FF" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

      {/* Открытая улыбка */}
      <path d="M62 104 C68 100 92 100 98 104 C102 115 95 128 80 129 C65 128 58 115 62 104 Z" fill="#C97A45" {...INK_STROKE} />
      <path d="M66 109 C72 113 88 113 94 109 C94 119 88 125 80 125.5 C72 125 66 119 66 109 Z" fill="#4A1717" {...INK_STROKE} />
      <path d="M69 110.5 C75 114.5 85 114.5 91 110.5 L89 116 C84 119 76 119 71 116 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M73 121.5 C76 118.5 84 118.5 87 121.5 C85 124.5 82 125.5 80 125.5 C78 125.5 75 124.5 73 121.5 Z" fill="#E63946" />
    </>
  ),

  // ───────────────────────────── НИТА ─────────────────────────────
  nita: () => (
    <>
      {/* Ушки медвежьего капюшона */}
      <circle cx="51" cy="47" r="14" fill="#E43B3B" {...INK_STROKE} />
      <circle cx="109" cy="47" r="14" fill="#E43B3B" {...INK_STROKE} />
      <circle cx="51" cy="47" r="7" fill="#B92B32" />
      <circle cx="109" cy="47" r="7" fill="#B92B32" />
      <path d="M44 42 C46 39 49 38 52 39" fill="none" stroke="#FF8A7A" strokeWidth={3} strokeLinecap="round" />
      <path d="M102 42 C104 39 107 38 110 39" fill="none" stroke="#FF8A7A" strokeWidth={3} strokeLinecap="round" />

      {/* Красный капюшон */}
      <path d="M40 96 C34 68 50 40 80 40 C110 40 126 68 120 96 C118 116 104 126 96 130 L64 130 C56 126 42 116 40 96 Z" fill="#E43B3B" {...INK_STROKE} />
      <path d="M86 42 C98 44 108 52 113 64" fill="none" stroke="#FF7A66" strokeWidth={4} strokeLinecap="round" />
      <path d="M80 41 L80 57" fill="none" stroke="#B92B32" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M75.5 46.5 L84.5 46.5" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M75.5 51.5 L84.5 51.5" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />

      {/* Плечи */}
      <path d="M18 164 C22 148 40 138 60 132 L100 132 C120 138 138 148 142 164 Z" fill="#7A4E33" {...INK_STROKE} />
      <path d="M26 154 C32 144 42 140 52 142" fill="none" stroke="#96603F" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M134 154 C128 144 118 140 108 142" fill="none" stroke="#96603F" strokeWidth={4.5} strokeLinecap="round" />

      {/* Зелёный топ с лямками */}
      <path d="M58 131 L69 130 L71 141 L60 142 Z" fill="#46B85B" {...INK_STROKE} />
      <path d="M102 131 L91 130 L89 141 L100 142 Z" fill="#46B85B" {...INK_STROKE} />
      <path d="M55 164 C54 152 58 142 66 138 L94 138 C102 142 106 152 105 164 Z" fill="#46B85B" {...INK_STROKE} />
      <path d="M62 152 C72 157 88 157 98 152" fill="none" stroke="#2F8A48" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M80 149 C78 144 73 142 69 144 C71 148 75 150 80 149 Z" fill="#7BDB7E" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M80 149 C82 144 87 142 91 144 C89 148 85 150 80 149 Z" fill="#7BDB7E" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />

      {/* Шея */}
      <rect x="69" y="116" width="22" height="22" rx="6" fill="#7A4E33" {...INK_STROKE} />
      <path d="M71 122 C74 128 86 128 89 122 L89 130 C86 134 74 134 71 130 Z" fill="#5C3A26" />

      {/* Окантовка капюшона вокруг лица */}
      <path d="M46 96 C46 70 60 56 80 56 C100 56 114 70 114 96 C114 116 100 130 80 131 C60 130 46 116 46 96 Z" fill="#B92B32" {...INK_STROKE} />
      <path d="M50 96 C50 73 62 60 80 60 C98 60 110 73 110 96 C110 114 97 127 80 128 C63 127 50 114 50 96 Z" fill="#7A4E33" {...INK_STROKE} />

      {/* Строчка по окантовке */}
      <path d="M44 82 L52 84" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M42 94 L50 94" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M44 106 L51 104" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M47 116 L54 112" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M116 82 L108 84" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M118 94 L110 94" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M116 106 L109 104" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />
      <path d="M113 116 L106 112" fill="none" stroke="#FFE3C9" strokeWidth={3} strokeLinecap="round" />

      {/* Румянец, большие любопытные глаза */}
      <ellipse cx="59" cy="107" rx="5.5" ry="3.4" fill="#C96A45" opacity={0.55} />
      <ellipse cx="101" cy="107" rx="5.5" ry="3.4" fill="#C96A45" opacity={0.55} />
      <Eye cx={68} cy={92} r={8.6} pupil="#14151C" look="right" />
      <Eye cx={92} cy={92} r={8.6} pupil="#14151C" look="right" />
      <circle cx="73.2" cy="96" r="1.5" fill="#FFFFFF" />
      <circle cx="97.2" cy="96" r="1.5" fill="#FFFFFF" />
      <path d="M59 86 L55 83" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M101 86 L105 83" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M56 77 Q63 70 72 74" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M88 74 Q97 70 104 77" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />

      {/* Нос и улыбка */}
      <path d="M77 99 Q80 102.5 83 99" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M65 108 C72 114 88 114 95 108 C94.5 119.5 89 125 80 125.5 C71 125 65.5 119.5 65 108 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M73.5 122 C76.5 119.8 83.5 119.8 86.5 122 C85 124.2 82.5 125.2 80 125.2 C77.5 125.2 75 124.2 73.5 122 Z" fill="#E43B3B" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    </>
  ),

  // ───────────────────────────── ДЖЕССИ ─────────────────────────────
  jessie: () => (
    <>
      {/* Красные хвостики */}
      <path d="M50 96 C38 90 23 94 17 106 C25 105 30 109 28 118 C36 116 46 110 52 104 Z" fill="#E8433A" {...INK_STROKE} />
      <path d="M110 96 C122 90 137 94 143 106 C135 105 130 109 132 118 C124 116 114 110 108 104 Z" fill="#E8433A" {...INK_STROKE} />
      <path d="M32 98 C36 97 40 99 43 102" fill="none" stroke="#FF8A6E" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M128 98 C124 97 120 99 117 102" fill="none" stroke="#FF8A6E" strokeWidth={3.2} strokeLinecap="round" />
      <ellipse cx="47.5" cy="101" rx="4.8" ry="9" transform="rotate(-24 47.5 101)" fill="#FFC83D" {...INK_STROKE} />
      <ellipse cx="112.5" cy="101" rx="4.8" ry="9" transform="rotate(24 112.5 101)" fill="#FFC83D" {...INK_STROKE} />

      {/* Красная рубашка */}
      <path d="M18 164 C20 144 36 130 58 125 L102 125 C124 130 140 144 142 164 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M34 150 C32 154 31 158 31 163" fill="none" stroke="#B92B38" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M126 150 C128 154 129 158 129 163" fill="none" stroke="#B92B38" strokeWidth={3.5} strokeLinecap="round" />

      {/* Шея */}
      <rect x="72" y="108" width="16" height="38" rx="5" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M74 114 C76 121 84 121 86 114 L86 123 C84 126 76 126 74 123 Z" fill="#D99A62" />

      {/* Синий комбинезон: лямки, нагрудник, карман */}
      <path d="M46 128 L58 128 L62 143 L52 146 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M114 128 L102 128 L98 143 L108 146 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M55 143 L105 143 C109 150 112 157 112 164 L48 164 C48 157 51 150 55 143 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M58 148.5 L102 148.5" fill="none" stroke="#9CCBFF" strokeWidth={3} strokeDasharray="5 4" strokeLinecap="round" />
      <rect x="68" y="152" width="24" height="14" rx="4" fill="#3B8CFF" stroke={INK} strokeWidth={3.5} />
      <circle cx="80" cy="158.5" r="3.4" fill="#FFC83D" stroke={INK} strokeWidth={2.8} />
      <circle cx="59" cy="144.5" r="4.2" fill="#FFC83D" stroke={INK} strokeWidth={3.2} />
      <circle cx="101" cy="144.5" r="4.2" fill="#FFC83D" stroke={INK} strokeWidth={3.2} />

      {/* Лицо */}
      <path d="M48 86 C48 64 62 52 80 52 C98 52 112 64 112 86 C112 108 99 126 80 127 C61 126 48 108 48 86 Z" fill="#F2BE8C" {...INK_STROKE} />
      <ellipse cx="60" cy="110" rx="5.5" ry="3.2" fill="#E8705A" opacity={0.4} />
      <ellipse cx="100" cy="110" rx="5.5" ry="3.2" fill="#E8705A" opacity={0.4} />
      <circle cx="57" cy="108" r="1.6" fill="#C97A4A" />
      <circle cx="62.5" cy="110.5" r="1.6" fill="#C97A4A" />
      <circle cx="57.5" cy="112.5" r="1.5" fill="#C97A4A" />
      <circle cx="103" cy="108" r="1.6" fill="#C97A4A" />
      <circle cx="97.5" cy="110.5" r="1.6" fill="#C97A4A" />
      <circle cx="102.5" cy="112.5" r="1.5" fill="#C97A4A" />
      <Eye cx={68} cy={99} r={6} pupil={INK} />
      <Eye cx={92} cy={99} r={6} pupil={INK} />
      <path d="M61 96 L58 94" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M99 96 L102 94" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M58 92 Q65 87 73 90" fill="none" stroke="#C42A2A" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M102 92 Q95 87 87 90" fill="none" stroke="#C42A2A" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M78 104 Q81 107 84 104" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M65 109.5 C72 115 88 115 95 109.5 C94.5 121 89 125.5 80 126 C71 125.5 65.5 121 65 109.5 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M78.6 112.4 L82.4 112.4 L82 119.6 L79.4 119.6 Z" fill="#4A1B22" />
      <path d="M73.5 122.2 C76.5 119.8 83.5 119.8 86.5 122.2 C85 124.5 82.5 125.5 80 125.5 C77.5 125.5 75 124.5 73.5 122.2 Z" fill="#E8433A" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />

      {/* Синий шлем с гребнем */}
      <path d="M74 33 L71 53 L89 53 L86 33 Z" fill="#6FB1FF" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M38 82 C36 54 54 32 80 32 C106 32 124 54 122 82 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M46 68 C48 55 57 43 68 37" fill="none" stroke="#6FB1FF" strokeWidth={4} strokeLinecap="round" />
      <path d="M114 68 C112 55 103 43 92 37" fill="none" stroke="#6FB1FF" strokeWidth={4} strokeLinecap="round" />
      <path d="M33 79 C48 70 112 70 127 79 C130 84 127 88 122 88 C106 80 54 80 38 88 C33 88 30 84 33 79 Z" fill="#3F8FF7" {...INK_STROKE} />

      {/* Жёлтые заклёпки на шлеме */}
      <circle cx="40" cy="82" r="3.2" fill="#FFC83D" stroke={INK} strokeWidth={2.6} />
      <circle cx="53" cy="77.5" r="3.2" fill="#FFC83D" stroke={INK} strokeWidth={2.6} />
      <circle cx="107" cy="77.5" r="3.2" fill="#FFC83D" stroke={INK} strokeWidth={2.6} />
      <circle cx="120" cy="82" r="3.2" fill="#FFC83D" stroke={INK} strokeWidth={2.6} />

      {/* Синие гогглы на шлеме */}
      <rect x="51" y="50" width="58" height="26" rx="13" fill="#1F5CB8" {...INK_STROKE} />
      <path d="M59 54.5 C67 51.5 93 51.5 101 54.5" fill="none" stroke="#4C93F5" strokeWidth={2.8} strokeLinecap="round" />
      <circle cx="66.5" cy="63" r="8.4" fill="#8FD4FF" stroke={INK} strokeWidth={3.2} />
      <circle cx="93.5" cy="63" r="8.4" fill="#8FD4FF" stroke={INK} strokeWidth={3.2} />
      <path d="M62 62.5 L66 58.5" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      <circle cx="70" cy="60" r="1.8" fill="#FFFFFF" />
      <path d="M89 62.5 L93 58.5" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      <circle cx="97" cy="60" r="1.8" fill="#FFFFFF" />

      {/* Гаечный ключ у плеча */}
      <g transform="translate(128 118) rotate(20)">
        <rect x="-5.5" y="-18" width="11" height="70" rx="4.5" fill="#B8C4D6" {...INK_STROKE} />
        <path d="M-8 -14 L-13 -28 C-15 -37 -10 -45 -4 -45 L-3 -33 L3 -33 L4 -45 C10 -45 15 -37 13 -28 L8 -14 Z" fill="#C4CFDF" {...INK_STROKE} />
        <rect x="-6.5" y="8" width="13" height="14" rx="3.5" fill="#FFC83D" stroke={INK} strokeWidth={3.6} />
        <path d="M-1.5 -6 L-1.5 4" fill="none" stroke="#E4EAF2" strokeWidth={2.8} strokeLinecap="round" />
      </g>
    </>
  ),

  // ─────────────────────────── ДИНАМАЙК ───────────────────────────
  dynamike: () => (
    <>
      {/* Связка динамита у плеча */}
      <g transform="rotate(-8 132 140)">
        <rect x="115" y="108" width="12" height="46" rx="4.5" fill="#E63946" {...INK_STROKE} />
        <rect x="137" y="105" width="12" height="49" rx="4.5" fill="#E63946" {...INK_STROKE} />
        <rect x="126" y="100" width="12" height="52" rx="4.5" fill="#E63946" {...INK_STROKE} />
        <path d="M119.5 114 L119.5 140" fill="none" stroke="#FF8A7A" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M130.5 107 L130.5 134" fill="none" stroke="#FF8A7A" strokeWidth={2.8} strokeLinecap="round" />
        <path d="M141.5 112 L141.5 138" fill="none" stroke="#FF8A7A" strokeWidth={2.8} strokeLinecap="round" />
        <rect x="112" y="121" width="40" height="8" rx="2" fill="#3A2222" stroke={INK} strokeWidth={3.8} />
        <path d="M132 101 C132 94 138 95 138 88" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M132 101 C132 94 138 95 138 88" fill="none" stroke="#E6DFD2" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M143 106 C146 100 150 99 148 91" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M143 106 C146 100 150 99 148 91" fill="none" stroke="#E6DFD2" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M139 80 L141 85 L146 87 L141 89 L139 94 L137 89 L132 87 L137 85 Z" fill="#FFE07A" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <circle cx="149.5" cy="88.5" r="3.4" fill="#FFE07A" stroke={INK} strokeWidth={3} />
      </g>

      {/* Шея */}
      <rect x="69" y="112" width="22" height="22" rx="6" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M71 118 C74 125 86 125 89 118 L89 126 C86 131 74 131 71 126 Z" fill="#D99A62" />

      {/* Красная рубашка */}
      <path d="M20 164 C24 146 42 134 62 128 L98 128 C118 134 136 146 140 164 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M80 140 L80 164" fill="none" stroke="#B92B38" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx="80" cy="152" r="3" fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
      <path d="M62 127 C68 127 75 131 80 138 C74 142 64 143 56 139 C56 134 58 130 62 127 Z" fill="#F14D55" {...INK_STROKE} />
      <path d="M98 127 C92 127 85 131 80 138 C86 142 96 143 104 139 C104 134 102 130 98 127 Z" fill="#F14D55" {...INK_STROKE} />

      {/* Коричневые подтяжки */}
      <path d="M48 132 L60 130 L54 164 L40 164 Z" fill="#8A5A32" {...INK_STROKE} />
      <path d="M112 132 L100 130 L106 164 L120 164 Z" fill="#8A5A32" {...INK_STROKE} />
      <path d="M53 137 L48 158" fill="none" stroke="#C89B6A" strokeWidth={2.6} strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M107 137 L112 158" fill="none" stroke="#C89B6A" strokeWidth={2.6} strokeDasharray="4 4" strokeLinecap="round" />
      <rect x="45" y="148" width="14" height="10" rx="2.5" fill="#DCE4EF" stroke={INK} strokeWidth={3.2} />
      <rect x="101" y="148" width="14" height="10" rx="2.5" fill="#DCE4EF" stroke={INK} strokeWidth={3.2} />

      {/* Лицо */}
      <path d="M49 88 C49 66 62 54 80 54 C98 54 111 66 111 88 C111 106 100 120 80 123 C60 120 49 106 49 88 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Голубые глаза и белые брови */}
      <path d="M55 84 C61 79.5 69 79.5 75 83" fill="none" stroke={INK} strokeWidth={7.2} strokeLinecap="round" />
      <path d="M55 84 C61 79.5 69 79.5 75 83" fill="none" stroke="#FFFDF5" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M105 84 C99 79.5 91 79.5 85 83" fill="none" stroke={INK} strokeWidth={7.2} strokeLinecap="round" />
      <path d="M105 84 C99 79.5 91 79.5 85 83" fill="none" stroke="#FFFDF5" strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx="66.5" cy="92.5" rx="6" ry="6.4" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="67.5" cy="93" r="3.9" fill="#3F8CF0" stroke={INK} strokeWidth={2} />
      <circle cx="67.9" cy="93.3" r="1.8" fill={INK} />
      <circle cx="66.1" cy="91.5" r="1.3" fill="#FFFFFF" />
      <ellipse cx="93.5" cy="92.5" rx="6" ry="6.4" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
      <circle cx="92.5" cy="93" r="3.9" fill="#3F8CF0" stroke={INK} strokeWidth={2} />
      <circle cx="92.1" cy="93.3" r="1.8" fill={INK} />
      <circle cx="90.3" cy="91.5" r="1.3" fill="#FFFFFF" />

      {/* Большая белая борода */}
      <path d="M51 102 C44 114 44 128 56 137 C62 146 72 145 76 140 C80 146 92 145 96 138 C108 136 117 126 110 102 C104 112 94 116 80 114 C66 116 56 112 51 102 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M63 130 C67 136 71 138 76 138" fill="none" stroke="#CFCBC2" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M86 135 C91 135 95 133 98 129" fill="none" stroke="#CFCBC2" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M80 138 L80 143" fill="none" stroke="#CFCBC2" strokeWidth={3} strokeLinecap="round" />

      {/* Рот в бороде */}
      <path d="M70 115 C75 119 85 119 90 115 C89 123 85 127 80 127.5 C75 127 71 123 70 115 Z" fill="#4A1B22" {...INK_STROKE} />
      <path d="M75.5 123 C77.5 120.5 82.5 120.5 84.5 123 C83.5 126 81.5 127.5 80 127.5 C78.5 127.5 76.5 126 75.5 123 Z" fill="#E63946" />

      {/* Пышные белые усы и круглый нос */}
      <path d="M80 110 C74 105 66 103.5 57 107.5 C50 110.5 44 106 45 100 C47 93.5 57 93.5 64 99.5 C69 103 75 106 80 110 C85 106 91 103 96 99.5 C103 93.5 113 93.5 115 100 C116 106 110 110.5 103 107.5 C94 103.5 86 105 80 110 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M52 102 C56 100 60 102 64 105" fill="none" stroke="#CFCBC2" strokeWidth={3} strokeLinecap="round" />
      <path d="M108 102 C104 100 100 102 96 105" fill="none" stroke="#CFCBC2" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx="80" cy="105" rx="8" ry="7" fill="#EFA57F" {...INK_STROKE} />
      <ellipse cx="77" cy="102.3" rx="2.4" ry="1.7" fill="#FFD3BA" />

      {/* Жёлтая шахтёрская каска */}
      <path d="M37 72 C34 44 54 24 80 24 C106 24 126 44 123 72 Z" fill="#FFC83D" {...INK_STROKE} />
      <path d="M73 25 C70 38 68 54 68 72 L92 72 C92 54 90 38 87 25 Z" fill="#FFD95A" {...INK_STROKE} />
      <path d="M49 62 C50 48 58 36 68 29" fill="none" stroke="#E3A21A" strokeWidth={4} strokeLinecap="round" />
      <path d="M111 62 C110 48 102 36 92 29" fill="none" stroke="#E3A21A" strokeWidth={4} strokeLinecap="round" />
      <path d="M30 70 C46 60 114 60 130 70 C133 75 131 81 126 81 C108 72 52 72 34 81 C29 81 27 75 30 70 Z" fill="#FFD24A" {...INK_STROKE} />
      <circle cx="41" cy="75.5" r="2.8" fill="#8C99AD" stroke={INK} strokeWidth={2.6} />
      <circle cx="119" cy="75.5" r="2.8" fill="#8C99AD" stroke={INK} strokeWidth={2.6} />

      {/* Фонарь на каске: белая линза в сером корпусе */}
      <rect x="67" y="63" width="26" height="10" rx="3.5" fill="#6F7C90" {...INK_STROKE} />
      <path d="M67 53 C67 48 70 46 75 46 L85 46 C90 46 93 48 93 53 L91 69 L69 69 Z" fill="#8C99AD" {...INK_STROKE} />
      <circle cx="80" cy="58" r="9.5" fill="#F7FAFD" {...INK_STROKE} />
      <circle cx="80" cy="58" r="5.6" fill="#DCE7F2" stroke="#B8C4D6" strokeWidth={2.2} />
      <path d="M75 56 C76 53 79 51.5 82 51.5" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      <circle cx="84" cy="60.5" r="1.8" fill="#FFFFFF" />
    </>
  ),
};
