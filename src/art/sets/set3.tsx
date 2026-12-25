import { Eye, Eyes, INK, INK_STROKE, Sparkle, type PortraitRenderer } from '../ink';

/**
 * Набор 3: Пэм, Тара, Дэррил, Пенни, Фрэнк, Леон, Джин, Карл.
 * Холст 160×160, плоские заливки, контур #111, без фона и градиентов.
 */

/** Пэм: красный хвост, синие гогглы на лбу, синий топ, оранжевый пояс с инструментами и косынка. */
const pam: PortraitRenderer = () => (
  <>
    {/* Красный хвост сбоку */}
    <path
      d="M108 68 C120 54 144 56 150 76 C162 88 160 116 142 132 C144 120 136 112 134 102 C122 98 112 88 108 78 Z"
      fill="#E8453C"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M126 68 C138 72 146 84 144 98" fill="none" stroke="#B92F28" strokeWidth={3} />
    <path d="M138 104 C142 114 138 122 135 127" fill="none" stroke="#B92F28" strokeWidth={3} />

    {/* Объём рыжих волос за головой */}
    <path
      d="M44 96 C36 62 54 36 80 36 C108 36 124 62 116 96 L112 96 C114 74 104 58 94 54 C82 48 64 50 56 62 C50 72 50 86 48 96 Z"
      fill="#E8453C"
      {...INK_STROKE}
      strokeWidth={5}
    />

    {/* Шея и плечи */}
    <path d="M70 114 L70 134 C76 139 86 139 91 134 L91 114 Z" fill="#F2BE8C" {...INK_STROKE} />
    <path
      d="M14 164 C16 142 38 132 60 129 L100 129 C122 132 144 142 146 164 Z"
      fill="#F2BE8C"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M46 139 C54 135 64 134 70 136" fill="none" stroke="#D99A6C" strokeWidth={3} />
    <path d="M114 139 C106 135 96 134 90 136" fill="none" stroke="#D99A6C" strokeWidth={3} />

    {/* Синий топ */}
    <path
      d="M55 132 L64 128 C72 137 88 137 96 128 L105 132 L116 164 L44 164 Z"
      fill="#2F80ED"
      {...INK_STROKE}
    />
    <path d="M60 135 C56 143 54 151 53 159" fill="none" stroke="#58A6FF" strokeWidth={3.2} />
    <path d="M100 138 C104 144 106 150 107 157" fill="none" stroke="#1F5FBF" strokeWidth={3} />

    {/* Оранжевый пояс с инструментами */}
    <path d="M53 147 C70 151 94 151 114 147 L119 166 L49 166 Z" fill="#FF8A1F" {...INK_STROKE} />
    <path d="M56 152 C72 155 96 155 112 152" fill="none" stroke="#FFC27A" strokeWidth={2.8} />
    {/* ключ слева */}
    <circle cx="66" cy="141" r="6.8" fill="#C9CED6" stroke={INK} strokeWidth={3.5} />
    <rect x="63.5" y="142" width="5" height="17" rx="2" fill="#C9CED6" stroke={INK} strokeWidth={3} />
    <rect x="62.5" y="133" width="7" height="6" fill="#2F80ED" />
    {/* подсумок */}
    <rect x="76" y="150" width="24" height="18" rx="4" fill="#8A5A3C" stroke={INK} strokeWidth={4} />
    <path d="M76 155 C84 159 92 159 100 155" fill="none" stroke={INK} strokeWidth={3} />
    <circle cx="88" cy="159" r="2.8" fill="#C9CED6" stroke={INK} strokeWidth={2.2} />
    {/* отвёртка справа */}
    <rect x="105" y="131" width="4.5" height="13" rx="2" fill="#C9CED6" stroke={INK} strokeWidth={3} />
    <rect x="102" y="140" width="10.5" height="15" rx="3" fill="#8A5A3C" stroke={INK} strokeWidth={3.5} />
    <path d="M107.2 143 L107.2 152" fill="none" stroke="#5E3B24" strokeWidth={2.4} />

    {/* Оранжевая косынка на плече */}
    <path d="M28 128 C40 126 52 130 58 139 L50 151 L24 148 Z" fill="#FF8A1F" {...INK_STROKE} />
    <path d="M27 138 L18 148 L30 153 Z" fill="#E06A0F" {...INK_STROKE} strokeWidth={4} />
    <circle cx="30" cy="135" r="6.5" fill="#FF8A1F" stroke={INK} strokeWidth={4} />
    <circle cx="38" cy="134" r="2" fill="#FFF1DC" />
    <circle cx="46" cy="138" r="2" fill="#FFF1DC" />
    <circle cx="36" cy="143" r="2" fill="#FFF1DC" />

    {/* Голова и ухо с оранжевой серёжкой */}
    <ellipse cx="80" cy="86" rx="33" ry="34" fill="#F2BE8C" stroke={INK} strokeWidth={4.5} />
    <ellipse cx="47" cy="90" rx="5" ry="7.5" fill="#F2BE8C" stroke={INK} strokeWidth={3.5} />
    <path d="M45 94 L50 99 L45 104 L40 99 Z" fill="#FF8A1F" stroke={INK} strokeWidth={3} />

    {/* Рыжая чёлка */}
    <path
      d="M48 86 C46 64 60 50 82 50 C100 50 112 62 112 83 C106 68 98 62 90 64 C88 68 85 72 83 77 C80 70 77 66 73 66 C69 70 66 74 63 81 C60 74 54 76 48 86 Z"
      fill="#E8453C"
      {...INK_STROKE}
    />

    {/* Синие гогглы на лбу (глаза открыты) */}
    <path d="M45 68 C60 58 100 58 115 68 L115 76 C100 66 60 66 45 76 Z" fill="#1F5FBF" stroke={INK} strokeWidth={4} />
    <circle cx="67" cy="58" r="11" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
    <circle cx="93" cy="58" r="11" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
    <circle cx="67" cy="58" r="6" fill="#58A6FF" stroke={INK} strokeWidth={3} />
    <circle cx="93" cy="58" r="6" fill="#58A6FF" stroke={INK} strokeWidth={3} />
    <path d="M63.5 55.5 Q67 52.5 70.5 55.5" fill="none" stroke="#FFFDF5" strokeWidth={2.8} />
    <path d="M89.5 55.5 Q93 52.5 96.5 55.5" fill="none" stroke="#FFFDF5" strokeWidth={2.8} />
    <rect x="76.5" y="54.5" width="7" height="7" rx="2" fill="#1F5FBF" stroke={INK} strokeWidth={3} />

    {/* Оранжевая резинка хвоста */}
    <path d="M109 66 L121 68 L119 84 L107 82 Z" fill="#FF8A1F" stroke={INK} strokeWidth={4} />

    {/* Лицо: уверенная улыбка и веснушки */}
    <path d="M56 77 Q64 72 73 76" fill="none" stroke="#B5352C" strokeWidth={4} />
    <path d="M87 76 Q96 72 104 77" fill="none" stroke="#B5352C" strokeWidth={4} />
    <Eyes cx={80} cy={87} gap={26} r={5.5} />
    <path d="M61 84 L57 81" stroke={INK} strokeWidth={2.8} fill="none" />
    <path d="M99 84 L103 81" stroke={INK} strokeWidth={2.8} fill="none" />
    <path d="M80 90 C86 94 86 99 79 100" fill="none" stroke={INK} strokeWidth={3.2} />
    <circle cx="57" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="62" cy="101" r="1.7" fill="#C25E35" />
    <circle cx="68" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="92" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="98" cy="101" r="1.7" fill="#C25E35" />
    <circle cx="103" cy="97" r="1.7" fill="#C25E35" />
    <path
      d="M62 101 C72 105 88 105 98 100 C97 112 90 118 80 118 C70 118 63 112 62 101 Z"
      fill="#7A2A22"
      stroke={INK}
      strokeWidth={4}
    />
    <ellipse cx="80" cy="114.5" rx="7" ry="3" fill="#E86A5C" />
    <path
      d="M66.5 103 C74 106 86 106 93.5 102.5 L92 108.5 C86 111 74 111 68 108.5 Z"
      fill="#FFFDF5"
      stroke={INK}
      strokeWidth={3}
    />
    <path d="M60 99 Q57 100 56 103" fill="none" stroke={INK} strokeWidth={3} />
    <path d="M100 98 Q103 99 104 102" fill="none" stroke={INK} strokeWidth={3} />
  </>
);

/** Тара: фиолетовые бинты, один глаз, жёлтый «третий глаз», оранжевый шарф. */
const tara: PortraitRenderer = () => (
  <>
    {/* Развевающиеся концы бинтов */}
    <path d="M112 72 C126 68 140 74 148 88 C138 86 126 86 114 90 Z" fill="#7B3FCB" {...INK_STROKE} />
    <path d="M114 100 C128 98 140 106 146 122 C136 114 126 112 114 114 Z" fill="#A970EE" {...INK_STROKE} />

    {/* Оранжевая шаль на плечах */}
    <path
      d="M10 166 C14 146 34 132 56 130 C68 140 92 140 104 130 C126 132 146 146 150 166 Z"
      fill="#FF8A1F"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M20 158 C28 146 42 140 54 136" fill="none" stroke="#FFC93C" strokeWidth={4} />
    <path d="M140 158 C132 146 118 140 106 136" fill="none" stroke="#FFC93C" strokeWidth={4} />
    <circle cx="28" cy="151" r="2.3" fill="#FFC93C" />
    <circle cx="132" cy="151" r="2.3" fill="#FFC93C" />

    {/* Шарф вокруг шеи, узел и свисающий конец */}
    <path
      d="M48 112 C60 126 100 126 112 112 C122 120 122 132 110 140 C94 150 66 150 50 140 C38 132 38 120 48 112 Z"
      fill="#FF8A1F"
      {...INK_STROKE}
    />
    <path d="M58 138 C72 146 90 146 104 138" fill="none" stroke="#D96A0C" strokeWidth={3} />
    <path d="M52 136 L36 156 L49 162 L61 142 Z" fill="#FFA044" {...INK_STROKE} strokeWidth={4} />
    <circle cx="58" cy="137" r="8" fill="#FF8A1F" stroke={INK} strokeWidth={4} />
    <circle cx="43" cy="153" r="2.3" fill="#FFC93C" />
    <circle cx="52" cy="149" r="2.3" fill="#FFC93C" />
    <circle cx="72" cy="140" r="2" fill="#FFC93C" />
    <circle cx="92" cy="141" r="2" fill="#FFC93C" />

    {/* Голова: фиолетовые бинты и смуглое лицо */}
    <path
      d="M80 42 C106 42 120 62 118 86 C116 110 102 126 80 126 C58 126 44 110 42 86 C40 62 54 42 80 42 Z"
      fill="#8B4DD9"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <ellipse cx="81" cy="86" rx="27" ry="30" fill="#C98A5B" stroke={INK} strokeWidth={4} />

    {/* Виток через лоб */}
    <path d="M54 64 C66 50 94 44 112 58 L109 68 C94 58 72 60 60 74 Z" fill="#A970EE" {...INK_STROKE} />
    <path d="M66 56 C78 51.5 92 52 102 57" fill="none" stroke="#5A2AA8" strokeWidth={2.8} />

    {/* Виток, закрывающий левый глаз */}
    <path d="M46 72 C58 66 74 64 88 68 L86 94 C72 92 58 94 44 100 Z" fill="#7B3FCB" {...INK_STROKE} />
    <path d="M53 77 C62 74 71 74 80 76" fill="none" stroke="#5A2AA8" strokeWidth={2.8} />
    <path d="M51 89 C60 87 69 87 78 89" fill="none" stroke="#5A2AA8" strokeWidth={2.8} />

    {/* Виток на нижней части лица */}
    <path
      d="M45 99 C62 94 76 98 92 101 C101 103 110 100 118 95 L116 112 C108 122 92 128 78 128 C64 128 52 120 45 110 Z"
      fill="#9B62E8"
      {...INK_STROKE}
    />
    <path d="M57 108 C70 112 88 114 104 111" fill="none" stroke="#5A2AA8" strokeWidth={2.8} />
    <path d="M62 119 C74 122 90 122 100 120" fill="none" stroke="#5A2AA8" strokeWidth={2.6} />

    {/* Единственный видимый глаз */}
    <Eye cx={96} cy={86} r={6} look="left" />
    <path d="M88 73 Q97 68.5 106 74" fill="none" stroke={INK} strokeWidth={4.5} />
    <path d="M90 95 L101 94" fill="none" stroke={INK} strokeWidth={3} />

    {/* Жёлтая эмблема «третьего глаза» */}
    <path d="M80 57 C89 63 89 76 80 82 C71 76 71 63 80 57 Z" fill="#FFC93C" stroke={INK} strokeWidth={4} />
    <circle cx="80" cy="69.5" r="4.6" fill="#4B1F8A" stroke={INK} strokeWidth={2.4} />
    <circle cx="78.6" cy="68" r="1.6" fill="#FFFDF5" />
    <path d="M74 54 Q80 51 86 54" fill="none" stroke="#FF8A1F" strokeWidth={3.5} />
  </>
);

/** Дэррил: робот-пират в деревянной бочке, фиолетовая треуголка с черепом, синие пушки-руки. */
const darryl: PortraitRenderer = () => (
  <>
    {/* Синие металлические пушки-руки */}
    <g transform="rotate(-26 30 124)">
      <rect x="12" y="112" width="52" height="24" rx="7" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
      <rect x="8" y="108" width="11" height="32" rx="4" fill="#1F5FBF" stroke={INK} strokeWidth={4.5} />
      <ellipse cx="13.5" cy="124" rx="2.5" ry="9" fill={INK} />
      <rect x="22" y="117" width="26" height="5.5" rx="2.75" fill="#58A6FF" />
      <circle cx="55" cy="118" r="2.6" fill="#1F5FBF" />
      <circle cx="55" cy="130" r="2.6" fill="#1F5FBF" />
      <rect x="61" y="110" width="6" height="28" rx="3" fill="#1F5FBF" stroke={INK} strokeWidth={3.5} />
    </g>
    <g transform="rotate(26 130 124)">
      <rect x="96" y="112" width="52" height="24" rx="7" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
      <rect x="137" y="108" width="11" height="32" rx="4" fill="#1F5FBF" stroke={INK} strokeWidth={4.5} />
      <ellipse cx="141.5" cy="124" rx="2.5" ry="9" fill={INK} />
      <rect x="108" y="117" width="26" height="5.5" rx="2.75" fill="#58A6FF" />
      <circle cx="105" cy="118" r="2.6" fill="#1F5FBF" />
      <circle cx="105" cy="130" r="2.6" fill="#1F5FBF" />
      <rect x="93" y="110" width="6" height="28" rx="3" fill="#1F5FBF" stroke={INK} strokeWidth={3.5} />
    </g>

    {/* Концы синей банданы */}
    <path d="M114 71 C128 69 140 75 147 87 C138 85 128 83 116 81 Z" fill="#2F80ED" {...INK_STROKE} />
    <path d="M114 79 C126 85 132 98 134 112 C128 100 122 93 114 89 Z" fill="#2F80ED" {...INK_STROKE} />

    {/* Тёмный проём бочки за роботом */}
    <ellipse cx="80" cy="110" rx="50" ry="11" fill="#241F33" stroke={INK} strokeWidth={4.5} />

    {/* Тёмная голова робота с круглыми белыми глазами */}
    <path d="M52 114 C48 86 60 68 80 68 C100 68 112 86 108 114 Z" fill="#2A2438" stroke={INK} strokeWidth={4.5} />
    <circle cx="68" cy="91" r="10.5" fill="#7C8594" stroke={INK} strokeWidth={3.5} />
    <circle cx="92" cy="91" r="10.5" fill="#7C8594" stroke={INK} strokeWidth={3.5} />
    <circle cx="68" cy="91" r="7.4" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <circle cx="92" cy="91" r="7.4" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <circle cx="70" cy="92.3" r="3.4" fill={INK} />
    <circle cx="94" cy="92.3" r="3.4" fill={INK} />
    <circle cx="68.8" cy="90.7" r="1.5" fill="#FFFFFF" />
    <circle cx="92.8" cy="90.7" r="1.5" fill="#FFFFFF" />

    {/* Синяя бандана под шляпой */}
    <path d="M47 64 C64 71 96 71 112 64 L114 73 C96 80 64 80 46 73 Z" fill="#2F80ED" {...INK_STROKE} />
    <circle cx="62" cy="72.5" r="2" fill="#FFFDF5" />
    <circle cx="78" cy="74.5" r="2" fill="#FFFDF5" />
    <circle cx="94" cy="73" r="2" fill="#FFFDF5" />
    <circle cx="114" cy="75" r="6" fill="#2F80ED" stroke={INK} strokeWidth={4} />

    {/* Фиолетовая пиратская треуголка */}
    <path d="M54 54 C52 36 64 26 80 26 C96 26 108 36 106 54 Z" fill="#9B62E8" stroke={INK} strokeWidth={4.5} />
    <path
      d="M28 62 C30 46 52 40 80 40 C108 40 130 46 132 62 C132 72 122 74 112 67 C102 63 92 65 80 76 C68 65 58 63 48 67 C38 74 28 72 28 62 Z"
      fill="#7B3FCB"
      stroke={INK}
      strokeWidth={5}
    />
    <path d="M36 62 C42 51 58 47 80 47 C102 47 118 51 124 62" fill="none" stroke="#B48BEA" strokeWidth={3.2} />

    {/* Череп на шляпе */}
    <path
      d="M70 57 C69 49 74 44 80 44 C86 44 91 49 90 57 C90 60 88 61 87 62 L87 69 C87 72 73 72 73 69 L73 62 C72 61 70 60 70 57 Z"
      fill="#FFF7E6"
      stroke={INK}
      strokeWidth={3.8}
    />
    <circle cx="76.5" cy="55.5" r="2.8" fill="#2A1F3D" />
    <circle cx="83.5" cy="55.5" r="2.8" fill="#2A1F3D" />
    <path d="M80 58 L82 62 L78 62 Z" fill="#2A1F3D" />
    <path d="M77 65 L77 70 M80 65 L80 70.5 M83 65 L83 70" fill="none" stroke={INK} strokeWidth={2} />
    <path d="M84 47 L82 50 L85 52" fill="none" stroke={INK} strokeWidth={1.8} />

    {/* Деревянная бочка */}
    <path d="M30 108 C58 103 102 103 130 108 L130 166 L30 166 Z" fill="#A9713E" {...INK_STROKE} strokeWidth={5} />
    <path d="M34 111 C40 109 48 107 57 106 L55 163 L36 163 C33 146 32 128 34 111 Z" fill="#B67B45" />
    <path d="M83 105 C92 105 100 106 106 108 L107 163 L83 163 Z" fill="#B67B45" />
    <path d="M108 108 C114 109 120 111 126 112 C127 128 127 146 126 163 L110 163 Z" fill="#99622F" />
    <path d="M57 106 C55 124 55 146 56 163" fill="none" stroke={INK} strokeWidth={3.5} />
    <path d="M83 105 C83 124 83 146 83 163" fill="none" stroke={INK} strokeWidth={3.5} />
    <path d="M107 108 C108 126 108 146 107 163" fill="none" stroke={INK} strokeWidth={3.5} />

    {/* Серые обручи с клёпками */}
    <path d="M29 115 C56 123 104 123 131 115 L131 125 C104 133 56 133 29 125 Z" fill="#B9C0CC" {...INK_STROKE} />
    <path d="M29 141 C56 149 104 149 131 141 L131 152 C104 160 56 160 29 152 Z" fill="#B9C0CC" {...INK_STROKE} />
    <circle cx="46" cy="123" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="68" cy="125.5" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="94" cy="125.5" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="116" cy="123" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="46" cy="149.5" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="68" cy="152" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="94" cy="152" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />
    <circle cx="116" cy="149.5" r="3" fill="#E3E7EE" stroke={INK} strokeWidth={2.5} />

    {/* Текстура дерева между обручами */}
    <path d="M44 137 L53 138" fill="none" stroke="#7A4E28" strokeWidth={2.6} />
    <path d="M66 139 L75 139" fill="none" stroke="#7A4E28" strokeWidth={2.6} />
    <path d="M92 139 L101 139" fill="none" stroke="#7A4E28" strokeWidth={2.6} />
    <path d="M114 137 L122 138" fill="none" stroke="#7A4E28" strokeWidth={2.6} />
  </>
);

/** Пенни: ярко-розовый хвост, череп-заколка, щербинка, полосатая синяя рубашка, красный платок и мешок. */
const penny: PortraitRenderer = () => (
  <>
    {/* Розовый хвост набок */}
    <path
      d="M110 66 C124 54 146 60 148 80 C160 92 156 120 138 132 C140 120 132 112 130 100 C120 96 112 86 110 76 Z"
      fill="#FF4FA3"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M124 68 C136 72 142 84 140 98" fill="none" stroke="#D62F82" strokeWidth={3} />
    <path d="M136 104 C140 114 136 122 132 126" fill="none" stroke="#D62F82" strokeWidth={3} />

    {/* Розовые волосы за головой */}
    <path
      d="M45 96 C37 62 54 38 80 38 C108 38 123 62 115 96 L111 96 C114 74 104 58 93 54 C82 48 64 50 56 62 C50 72 49 86 48 96 Z"
      fill="#FF4FA3"
      {...INK_STROKE}
      strokeWidth={5}
    />

    {/* Шея и синяя полосатая рубашка */}
    <path d="M70 114 L69 134 C76 139 86 139 91 134 L90 114 Z" fill="#F2BE8C" {...INK_STROKE} />
    <path
      d="M12 166 C14 144 38 132 60 129 L100 129 C122 132 146 144 148 166 Z"
      fill="#2F80ED"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M30 144 C52 138 108 138 130 144" fill="none" stroke="#9DC6FF" strokeWidth={5.5} />
    <path d="M23 154 C50 148 110 148 137 154" fill="none" stroke="#9DC6FF" strokeWidth={5.5} />
    <path d="M17 164 C48 158 112 158 143 164" fill="none" stroke="#9DC6FF" strokeWidth={5.5} />

    {/* Красный шейный платок */}
    <path d="M58 128 C68 138 92 138 102 128 L107 137 C94 148 66 148 53 137 Z" fill="#E8453C" {...INK_STROKE} />
    <circle cx="70" cy="136.5" r="2.2" fill="#FFFDF5" />
    <circle cx="84" cy="138" r="2.2" fill="#FFFDF5" />
    <circle cx="94" cy="135" r="2.2" fill="#FFFDF5" />
    <path d="M106 137 L124 145 L112 152 Z" fill="#E8453C" stroke={INK} strokeWidth={4} />
    <path d="M104 144 L110 164 L96 154 Z" fill="#D6342B" stroke={INK} strokeWidth={4} />
    <circle cx="103" cy="141" r="7.5" fill="#E8453C" stroke={INK} strokeWidth={4} />
    <circle cx="117" cy="145" r="1.8" fill="#FFFDF5" />

    {/* Красный мешок с монетами у плеча */}
    <path d="M2 166 C0 148 8 136 26 136 C44 136 54 148 54 166 Z" fill="#E8453C" {...INK_STROKE} strokeWidth={5} />
    <circle cx="11" cy="129" r="4.2" fill="#B9C0CC" stroke={INK} strokeWidth={3} />
    <circle cx="32" cy="123" r="6" fill="#DDE2EA" stroke={INK} strokeWidth={3.2} />
    <path d="M29.5 120.5 A3.4 3.4 0 1 1 34.5 125.5" fill="none" stroke="#7C8594" strokeWidth={2} />
    <circle cx="21" cy="126" r="7" fill="#C9CED6" stroke={INK} strokeWidth={3.2} />
    <circle cx="21" cy="126" r="3.4" fill="none" stroke="#7C8594" strokeWidth={2} />
    <path d="M16 130 C23 137 36 137 43 130 L48 143 C37 150 23 150 12 143 Z" fill="#E8453C" stroke={INK} strokeWidth={4.5} />
    <path d="M13 141 Q27 148 48 140 L48.5 145 Q27 153 12.5 146 Z" fill="#B98A4A" stroke={INK} strokeWidth={3} />
    <path d="M14 152 C16 148 19 146 23 145" fill="none" stroke="#B9342C" strokeWidth={2.5} />
    <path d="M26 156 L34 156 M30 152 L30 160" fill="none" stroke="#B9342C" strokeWidth={2.6} />

    {/* Голова и ухо с серьгой */}
    <ellipse cx="80" cy="86" rx="31" ry="33" fill="#F2BE8C" stroke={INK} strokeWidth={4.5} />
    <ellipse cx="49" cy="90" rx="5" ry="7" fill="#F2BE8C" stroke={INK} strokeWidth={3.5} />
    <circle cx="48" cy="98" r="4.5" fill="#C9CED6" stroke={INK} strokeWidth={3} />

    {/* Розовая чёлка */}
    <path
      d="M49 84 C48 62 62 46 82 46 C101 46 112 60 112 80 C106 66 98 60 90 62 C88 66 85 70 83 75 C80 68 77 64 73 64 C69 68 66 72 64 79 C61 72 54 72 49 84 Z"
      fill="#FF5FAE"
      {...INK_STROKE}
    />

    {/* Красная резинка и череп-заколка */}
    <path d="M108 60 L121 62 L119 82 L106 80 Z" fill="#E8453C" stroke={INK} strokeWidth={4.5} />
    <path
      d="M110 61 C109 54 113 50 118 50 C123 50 127 54 126 61 C126 63 124 64 123 65 L123 70 C123 73 113 73 113 70 L113 65 C112 64 110 63 110 61 Z"
      fill="#FFF7E6"
      stroke={INK}
      strokeWidth={3.5}
    />
    <circle cx="115.2" cy="59.5" r="2.2" fill="#2A2A33" />
    <circle cx="120.8" cy="59.5" r="2.2" fill="#2A2A33" />
    <path d="M118 62 L119.6 65 L116.4 65 Z" fill="#2A2A33" />
    <path d="M116 67 L116 71 M118 67 L118 71.5 M120 67 L120 71" fill="none" stroke={INK} strokeWidth={1.8} />

    {/* Лицо: веснушки и улыбка с щербинкой */}
    <path d="M57 78 Q65 73 73 77" fill="none" stroke="#C4326B" strokeWidth={4} />
    <path d="M87 77 Q95 73 103 78" fill="none" stroke="#C4326B" strokeWidth={4} />
    <Eyes cx={80} cy={88} gap={26} r={6} />
    <path d="M60 86 L56 83" stroke={INK} strokeWidth={2.8} fill="none" />
    <path d="M100 86 L104 83" stroke={INK} strokeWidth={2.8} fill="none" />
    <path d="M80 91 C86 95 86 100 79 100" fill="none" stroke={INK} strokeWidth={3.2} />
    <circle cx="57" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="62" cy="101" r="1.7" fill="#C25E35" />
    <circle cx="68" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="92" cy="98" r="1.7" fill="#C25E35" />
    <circle cx="98" cy="101" r="1.7" fill="#C25E35" />
    <circle cx="103" cy="98" r="1.7" fill="#C25E35" />
    <path
      d="M62 102 C72 107 88 107 98 101 C96 114 88 121 78 120 C68 119 64 112 62 102 Z"
      fill="#6E241E"
      stroke={INK}
      strokeWidth={4}
    />
    <ellipse cx="80" cy="116.5" rx="7" ry="3.2" fill="#E8665C" />
    <path d="M66.5 104.5 L78.5 106.6 L78 111.2 L67.5 109.4 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />
    <path d="M84.5 106.6 L94 104.5 L92.5 109.6 L84 111.2 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />
    <path d="M98 101 Q102 100 103 96" fill="none" stroke={INK} strokeWidth={3.5} />
  </>
);

/** Фрэнк: фиолетовая кожа, плоская макушка, болты в шее, белые глаза, розовый галстук, рваный жилет и молот. */
const frank: PortraitRenderer = () => (
  <>
    {/* Огромные плечи */}
    <path
      d="M-8 166 C0 138 28 122 58 118 L102 118 C132 122 160 138 168 166 Z"
      fill="#8B4DD9"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M20 146 C28 138 38 134 48 132" fill="none" stroke="#6A35B5" strokeWidth={3.5} />
    <path d="M140 146 C132 138 122 134 112 132" fill="none" stroke="#6A35B5" strokeWidth={3.5} />

    {/* Толстая шея */}
    <path d="M62 108 L58 128 L102 128 L98 108 Z" fill="#8B4DD9" stroke={INK} strokeWidth={4.5} />

    {/* Розовый галстук в разрезе жилета */}
    <path
      d="M75 141 L85 141 C89 148 92 155 93 159 L80 168 L67 159 C68 155 71 148 75 141 Z"
      fill="#FF5FA8"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M75.5 146 L88 149.5" fill="none" stroke="#D62F82" strokeWidth={4} />
    <path d="M70.5 154 L91 158.5" fill="none" stroke="#D62F82" strokeWidth={4} />
    <path d="M73 128 L87 128 L85 141 L75 141 Z" fill="#FF5FA8" stroke={INK} strokeWidth={4} />

    {/* Тёмный рваный жилет */}
    <path
      d="M20 168 C18 152 26 136 40 126 L50 132 L60 118 L68 128 L66 140 L76 168 Z"
      fill="#3A3442"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path
      d="M140 168 C142 152 134 136 120 126 L110 132 L100 118 L92 128 L94 140 L84 168 Z"
      fill="#3A3442"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M32 168 L38 154 L44 168 Z" fill="#8B4DD9" stroke={INK} strokeWidth={3.2} />
    <path d="M122 168 L116 158 L112 168 Z" fill="#8B4DD9" stroke={INK} strokeWidth={3.2} />
    <circle cx="42" cy="148" r="3" fill="#B9C0CC" stroke={INK} strokeWidth={2.5} />
    <circle cx="118" cy="148" r="3" fill="#B9C0CC" stroke={INK} strokeWidth={2.5} />

    {/* Серые болты в шее */}
    <rect x="42" y="115" width="20" height="12" rx="6" fill="#B9C0CC" stroke={INK} strokeWidth={4} />
    <path d="M48 118 L48 125" stroke={INK} strokeWidth={2.8} fill="none" />
    <rect x="98" y="115" width="20" height="12" rx="6" fill="#B9C0CC" stroke={INK} strokeWidth={4} />
    <path d="M112 118 L112 125" stroke={INK} strokeWidth={2.8} fill="none" />

    {/* Плоская голова и чёрная макушка */}
    <path
      d="M55 52 L58 38 L102 38 L105 52 L108 94 C108 110 96 118 80 118 C64 118 52 110 52 94 Z"
      fill="#8B4DD9"
      stroke={INK}
      strokeWidth={5}
    />
    <path
      d="M54 52 C54 38 62 32 80 32 C98 32 106 38 106 52 L107 58 C94 51 66 51 53 58 Z"
      fill="#2A2533"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M64 42 C72 38 88 38 96 42" fill="none" stroke="#443E52" strokeWidth={2.8} />

    {/* Тяжёлые надбровные дуги */}
    <path d="M54 66 C62 60 74 62 80 70 L80 80 C72 82 62 80 56 76 Z" fill="#6A35B5" stroke={INK} strokeWidth={4.5} />
    <path d="M106 66 C98 60 86 62 80 70 L80 80 C88 82 98 80 104 76 Z" fill="#6A35B5" stroke={INK} strokeWidth={4.5} />

    {/* Белые глаза */}
    <circle cx="68" cy="89" r="8" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
    <circle cx="92" cy="89" r="8" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
    <circle cx="70" cy="90.5" r="3.3" fill={INK} />
    <circle cx="94" cy="90.5" r="3.3" fill={INK} />
    <circle cx="69" cy="89.2" r="1.3" fill="#FFFFFF" />
    <circle cx="93" cy="89.2" r="1.3" fill="#FFFFFF" />

    {/* Мешки под глазами и нос */}
    <path d="M59 99 Q67 103 75 99" fill="none" stroke="#5A2AA8" strokeWidth={3} />
    <path d="M85 99 Q93 103 101 99" fill="none" stroke="#5A2AA8" strokeWidth={3} />
    <path d="M76 94 C73 98 74 104 80 104 C86 104 87 98 84 94 Z" fill="#A970EE" stroke={INK} strokeWidth={3.8} />

    {/* Прошитый рот */}
    <path d="M63 109 C72 106 88 106 97 109" fill="none" stroke={INK} strokeWidth={4.5} />
    <path d="M97 109 Q101 108 102 105" fill="none" stroke={INK} strokeWidth={4} />
    <path d="M69 106 L69 112 M76 105.5 L76 111.5 M84 105.5 L84 111.5 M91 106 L91 112" fill="none" stroke={INK} strokeWidth={2.8} />

    {/* Шов на щеке */}
    <path d="M56 100 L59 111" fill="none" stroke="#5A2AA8" strokeWidth={3} />
    <path d="M53.5 104 L60 102.5 M55.5 108 L61.5 106.5" fill="none" stroke="#5A2AA8" strokeWidth={2.6} />

    {/* Рукоять и голова молота на переднем плане */}
    <g transform="translate(-10 18) rotate(14 40 150)">
      <rect x="34" y="130" width="14" height="46" rx="5" fill="#A9713E" stroke={INK} strokeWidth={4.5} />
      <path d="M41 140 L41 162" fill="none" stroke="#7A4E28" strokeWidth={2.8} />
      <rect x="8" y="112" width="62" height="28" rx="8" fill="#B9C0CC" stroke={INK} strokeWidth={5} />
      <rect x="14" y="118" width="22" height="6" rx="3" fill="#E3E7EE" />
      <path d="M52 113 L52 139 M58 113 L58 139" fill="none" stroke={INK} strokeWidth={3.5} />
      <circle cx="24" cy="129" r="2.6" fill="#7C8594" />
    </g>
  </>
);

/** Леон: зелёный капюшон-хамелеон с оранжевой подкладкой, синие наушники, тёмная кожа, ухмылка. */
const leon: PortraitRenderer = () => (
  <>
    {/* Зелёная толстовка: плечи */}
    <path
      d="M8 166 C10 142 36 128 62 124 L98 124 C124 128 150 142 152 166 Z"
      fill="#3FBF5A"
      {...INK_STROKE}
      strokeWidth={5}
    />
    {/* Синие нашивки-полосы на плечах */}
    <path d="M12 160 L26 140 L40 146 L26 166 Z" fill="#2F80ED" stroke={INK} strokeWidth={4} />
    <path d="M148 160 L134 140 L120 146 L134 166 Z" fill="#2F80ED" stroke={INK} strokeWidth={4} />
    {/* Карман-кенгуру */}
    <path d="M48 166 C54 152 66 148 80 148 C94 148 106 152 112 166 Z" fill="#35A94F" stroke={INK} strokeWidth={4.5} />

    {/* Капюшон-хамелеон */}
    <path
      d="M80 34 C104 34 124 52 124 82 C124 106 112 122 96 128 L64 128 C48 122 36 106 36 82 C36 52 56 34 80 34 Z"
      fill="#3FBF5A"
      stroke={INK}
      strokeWidth={5}
    />
    {/* Гребешок хамелеона */}
    <path
      d="M62 48 C60 38 66 30 72 34 C74 28 86 28 88 34 C94 30 100 38 98 48 Z"
      fill="#58D46E"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M72 36 C72 40 70 44 68 46 M80 32 L80 44 M88 36 C88 40 90 44 92 46" fill="none" stroke="#2A8F45" strokeWidth={2.8} />

    {/* Глаза-бугры хамелеона на капюшоне */}
    <circle cx="53" cy="58" r="11" fill="#4ECB63" stroke={INK} strokeWidth={4.5} />
    <circle cx="53" cy="58" r="6" fill="#FF8A1F" stroke={INK} strokeWidth={3} />
    <ellipse cx="53" cy="58" rx="2.2" ry="4" fill={INK} />
    <circle cx="51.6" cy="56.4" r="1.4" fill="#FFFFFF" />
    <circle cx="107" cy="58" r="11" fill="#4ECB63" stroke={INK} strokeWidth={4.5} />
    <circle cx="107" cy="58" r="6" fill="#FF8A1F" stroke={INK} strokeWidth={3} />
    <ellipse cx="107" cy="58" rx="2.2" ry="4" fill={INK} />
    <circle cx="105.6" cy="56.4" r="1.4" fill="#FFFFFF" />

    {/* Оранжевая подкладка капюшона */}
    <ellipse cx="80" cy="93" rx="30" ry="32" fill="#FF8A1F" stroke={INK} strokeWidth={4.5} />
    <path d="M58 74 C64 66 72 62 80 62" fill="none" stroke="#FFB25C" strokeWidth={3} />

    {/* Лицо */}
    <ellipse cx="80" cy="94" rx="24.5" ry="27.5" fill="#8A5A3C" stroke={INK} strokeWidth={4.5} />

    {/* Синие наушники-вставки */}
    <circle cx="49" cy="98" r="9.5" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
    <circle cx="49" cy="98" r="5" fill="#58A6FF" stroke={INK} strokeWidth={2.8} />
    <circle cx="49" cy="98" r="2" fill={INK} />
    <circle cx="111" cy="98" r="9.5" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
    <circle cx="111" cy="98" r="5" fill="#58A6FF" stroke={INK} strokeWidth={2.8} />
    <circle cx="111" cy="98" r="2" fill={INK} />

    {/* Оранжевые шнурки */}
    <rect x="69" y="124" width="6.5" height="24" rx="3.2" fill="#FF8A1F" stroke={INK} strokeWidth={3.4} />
    <rect x="85.5" y="124" width="6.5" height="21" rx="3.2" fill="#FF8A1F" stroke={INK} strokeWidth={3.4} />

    {/* Брови, глаза, нос и озорная ухмылка */}
    <path d="M62 82.5 Q69 78 77 82" fill="none" stroke="#1F1510" strokeWidth={4.2} />
    <path d="M85 81.5 Q93 77 102 82" fill="none" stroke="#1F1510" strokeWidth={4.2} />
    <Eyes cx={80} cy={92} gap={24} r={5.5} look="right" />
    <path d="M63 89.5 Q68 86.2 73.5 89.5" fill="none" stroke={INK} strokeWidth={3.2} />
    <path d="M86.5 89.5 Q92 86.2 97.5 89.5" fill="none" stroke={INK} strokeWidth={3.2} />
    <path d="M79 95 C85 99 84 104 78 103" fill="none" stroke={INK} strokeWidth={3.2} />
    <path
      d="M65 105 C76 110 92 109 102 100 C102 113 90 122 77 119 C69 117 65 111 65 105 Z"
      fill="#3A1F16"
      stroke={INK}
      strokeWidth={4}
    />
    <ellipse cx="84" cy="117.5" rx="6" ry="2.6" fill="#C9564B" />
    <path
      d="M68 106.5 C78 110 90 109 99 102.5 C98 108.5 92 113.5 81 114 C73 113.5 69 110.5 68 106.5 Z"
      fill="#FFFDF5"
      stroke={INK}
      strokeWidth={2.6}
    />
    <path d="M101 101 Q106 99 107 94" fill="none" stroke={INK} strokeWidth={4} />
  </>
);

/** Джинн: фиолетовая кожа, розовая чалма с жёлтой лампой и самоцветом, острые уши, жёлтые манжеты и лампа. */
const gene: PortraitRenderer = () => (
  <>
    {/* Хвостик чалмы справа */}
    <path d="M110 50 C122 48 130 54 134 64 C126 60 118 60 112 64 Z" fill="#FF5FA8" {...INK_STROKE} />
    <circle cx="134" cy="66" r="4" fill="#FFC93C" stroke={INK} strokeWidth={3} />

    {/* Острые уши и золотые серьги */}
    <path d="M52 82 C41 76 30 79 19 86 C30 90 40 99 53 99 Z" fill="#8B4DD9" {...INK_STROKE} />
    <path d="M30 86 C37 84 43 86 48 90" fill="none" stroke="#6A35B5" strokeWidth={3} />
    <path d="M108 82 C119 76 130 79 141 86 C130 90 120 99 107 99 Z" fill="#8B4DD9" {...INK_STROKE} />
    <path d="M130 86 C123 84 117 86 112 90" fill="none" stroke="#6A35B5" strokeWidth={3} />
    <circle cx="27" cy="97" r="6" fill="#FFC93C" stroke={INK} strokeWidth={3.5} />
    <circle cx="27" cy="97" r="2.2" fill="none" stroke="#D99A1F" strokeWidth={2} />
    <circle cx="133" cy="94" r="3.6" fill="#FFC93C" stroke={INK} strokeWidth={3} />

    {/* Плечи и жёлтые манжеты */}
    <path
      d="M6 166 C8 144 34 130 62 127 C72 136 88 136 98 127 C124 130 150 144 152 166 Z"
      fill="#8B4DD9"
      {...INK_STROKE}
      strokeWidth={5}
    />
    <path d="M52 138 Q64 134 72 136" fill="none" stroke="#6A35B5" strokeWidth={3.2} />
    <path d="M108 138 Q96 134 88 136" fill="none" stroke="#6A35B5" strokeWidth={3.2} />
    <path d="M8 148 L32 140 L37 153 L13 164 Z" fill="#FFC93C" stroke={INK} strokeWidth={4.5} />
    <path d="M15 150 L30 144" fill="none" stroke="#D99A1F" strokeWidth={3} />
    <path d="M152 148 L128 140 L123 153 L147 164 Z" fill="#FFC93C" stroke={INK} strokeWidth={4.5} />
    <path d="M145 150 L130 144" fill="none" stroke="#D99A1F" strokeWidth={3} />

    {/* Голова */}
    <path
      d="M80 48 C102 48 114 68 114 88 C114 110 100 125 80 125 C60 125 46 110 46 88 C46 68 58 48 80 48 Z"
      fill="#8B4DD9"
      stroke={INK}
      strokeWidth={5}
    />

    {/* Розовая чалма */}
    <path
      d="M46 62 C46 38 60 24 80 24 C100 24 114 38 114 62 C104 54 92 52 80 52 C68 52 56 54 46 62 Z"
      fill="#FF6FB2"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M56 36 C68 28 94 28 104 36" fill="none" stroke="#D62F82" strokeWidth={3.2} />
    <path d="M52 46 C66 38 96 38 108 46" fill="none" stroke="#D62F82" strokeWidth={3.2} />
    <path
      d="M43 66 C43 55 60 51 80 51 C100 51 117 55 117 66 C113 76 100 80 80 80 C60 80 47 76 43 66 Z"
      fill="#FF5FA8"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M50 68 C64 74 96 74 110 68" fill="none" stroke="#D62F82" strokeWidth={3} />

    {/* Самоцвет в золотой оправе */}
    <path d="M80 29 L90 38 L80 47 L70 38 Z" fill="#FFC93C" stroke={INK} strokeWidth={4} />
    <path d="M80 33 L86 38 L80 43 L74 38 Z" fill="#FF4FA3" stroke={INK} strokeWidth={2.8} />
    <circle cx="78" cy="36.2" r="1.6" fill="#FFFDF5" />

    {/* Жёлтая эмблема-лампа на чалме */}
    <path d="M65 63 C55 61 55 74 67 74" fill="none" stroke={INK} strokeWidth={6.5} />
    <path d="M65 63 C55 61 55 74 67 74" fill="none" stroke="#FFC93C" strokeWidth={2.6} />
    <path
      d="M93 67 C99 65 103 61 107 57 C109 59 109 62 107 64 C103 68 99 71 94 73 Z"
      fill="#FFC93C"
      stroke={INK}
      strokeWidth={3.4}
    />
    <path
      d="M62 68 C62 60 70 57 80 57 C90 57 96 61 96 68 C96 74 90 77 80 77 C70 77 62 74 62 68 Z"
      fill="#FFC93C"
      stroke={INK}
      strokeWidth={3.8}
    />
    <path d="M74 58 C76 53 84 53 86 58 Z" fill="#E9B02E" stroke={INK} strokeWidth={3} />
    <circle cx="80" cy="53.5" r="2.6" fill="#FFC93C" stroke={INK} strokeWidth={2.6} />
    <ellipse cx="70" cy="64" rx="5" ry="2.2" fill="#FFE38A" />
    <path d="M66 72 C72 75 88 75 94 71" fill="none" stroke="#D99A1F" strokeWidth={2.6} />

    {/* Лицо: хитрые брови, глаза, нос и ухмылка */}
    <path d="M57 86 Q66 81 75 84.5" fill="none" stroke="#2A1846" strokeWidth={4.5} />
    <path d="M85 84.5 Q94 81 103 86" fill="none" stroke="#2A1846" strokeWidth={4.5} />
    <Eyes cx={80} cy={94} gap={26} r={6} />
    <path d="M81 96 C84 99 86 103 84 106 C82 108 78 108 76 106" fill="none" stroke={INK} strokeWidth={3.4} />
    <path
      d="M64 108 C74 112 90 112 100 105 C97 115 88 120 77 119 C68 118 64 113 64 108 Z"
      fill="#3A1840"
      stroke={INK}
      strokeWidth={4}
    />
    <path
      d="M68 110 C77 113 89 112 96 107 C94 112 88 115 79 115 C73 115 69 113 68 110 Z"
      fill="#FFFDF5"
      stroke={INK}
      strokeWidth={2.4}
    />
    <path d="M100 105 Q104 104 106 100" fill="none" stroke={INK} strokeWidth={4} />

    {/* Золотая лампа внизу */}
    <path d="M52 147 C34 141 28 160 52 163" fill="none" stroke={INK} strokeWidth={8} />
    <path d="M52 147 C34 141 28 160 52 163" fill="none" stroke="#FFC93C" strokeWidth={3.8} />
    <path
      d="M108 149 C122 145 130 136 134 126 C138 134 132 149 110 158 Z"
      fill="#FFC93C"
      stroke={INK}
      strokeWidth={4.5}
    />
    <rect x="69" y="158" width="22" height="8" rx="3" fill="#E9B02E" stroke={INK} strokeWidth={4} />
    <path
      d="M50 151 C50 142 64 139 80 139 C96 139 110 142 110 151 C110 158 95 161 80 161 C65 161 50 158 50 151 Z"
      fill="#FFC93C"
      stroke={INK}
      strokeWidth={4.5}
    />
    <path d="M69 143 C73 134 87 134 91 143 Z" fill="#E9B02E" stroke={INK} strokeWidth={4} />
    <circle cx="80" cy="131" r="4.2" fill="#FFC93C" stroke={INK} strokeWidth={3.5} />
    <ellipse cx="68" cy="145" rx="7" ry="3" fill="#FFE38A" />
    <path d="M60 150 C70 155 90 155 100 150" fill="none" stroke="#D99A1F" strokeWidth={3} />
    <Sparkle x={140} y={114} size={6} fill="#FFC93C" />
  </>
);

/** Карл: жёлтый робот-шахтёр, каска с фонарём, белые глаза, красный нос, синий комбинезон, красные перчатки и колесо. */
const carl: PortraitRenderer = () => (
  <>
    {/* Колесо за правым плечом */}
    <circle cx="128" cy="124" r="25" fill="#6B7686" stroke={INK} strokeWidth={5} />
    <circle cx="128" cy="124" r="16.5" fill="#B9C0CC" stroke={INK} strokeWidth={4} />
    <path
      d="M138 106.7 L140.25 102.8 M145.3 114 L149.2 111.75 M148 124 L152.5 124 M145.3 134 L149.2 136.25 M138 141.3 L140.25 145.2"
      fill="none"
      stroke="#2B313B"
      strokeWidth={2.6}
    />
    <circle cx="128" cy="112.5" r="2.2" fill="#6B7686" />
    <circle cx="128" cy="135.5" r="2.2" fill="#6B7686" />
    <circle cx="139.5" cy="124" r="2.2" fill="#6B7686" />
    <circle cx="128" cy="124" r="6.5" fill="#E8453C" stroke={INK} strokeWidth={4} />
    <circle cx="126.4" cy="122.4" r="1.8" fill="#FF9D94" />

    {/* Шея-воротник */}
    <rect x="69" y="120" width="22" height="14" rx="4" fill="#B9C0CC" stroke={INK} strokeWidth={4.5} />
    <rect x="74.5" y="123" width="11" height="8" rx="2" fill="#7C8594" />

    {/* Жёлтые плечи */}
    <path
      d="M8 168 C10 146 34 132 58 128 L102 128 C126 132 150 146 152 168 Z"
      fill="#FFC93C"
      {...INK_STROKE}
      strokeWidth={5}
    />

    {/* Синий комбинезон */}
    <path d="M53 140 L61 129 L71 132 L64 145 Z" fill="#2F80ED" stroke={INK} strokeWidth={4} />
    <path d="M107 140 L99 129 L89 132 L96 145 Z" fill="#2F80ED" stroke={INK} strokeWidth={4} />
    <path d="M52 138 C64 133 96 133 108 138 L117 168 L43 168 Z" fill="#2F80ED" stroke={INK} strokeWidth={4.5} />
    <path d="M80 138 L80 145" fill="none" stroke="#1F5FBF" strokeWidth={2.6} />
    <circle cx="62" cy="141" r="3.6" fill="#E3E7EE" stroke={INK} strokeWidth={3} />
    <circle cx="98" cy="141" r="3.6" fill="#E3E7EE" stroke={INK} strokeWidth={3} />
    <rect x="67" y="145" width="26" height="13" rx="4" fill="#E8453C" stroke={INK} strokeWidth={4} />
    <path d="M73 152 L87 152" fill="none" stroke="#B9342C" strokeWidth={2.6} />

    {/* Красные перчатки */}
    <path d="M10 166 C8 152 16 142 28 142 C40 142 46 152 44 166 Z" fill="#E8453C" stroke={INK} strokeWidth={5} />
    <path d="M40 148 C48 148 52 156 46 162 C42 162 38 156 40 148 Z" fill="#E8453C" stroke={INK} strokeWidth={4.5} />
    <path d="M20 152 C20 156 20 158 21 161 M30 151 C30 156 30 158 30 161" fill="none" stroke="#B9342C" strokeWidth={3} />
    <path d="M150 166 C152 152 144 142 132 142 C120 142 114 152 116 166 Z" fill="#E8453C" stroke={INK} strokeWidth={5} />
    <path d="M120 148 C112 148 108 156 114 162 C118 162 122 156 120 148 Z" fill="#E8453C" stroke={INK} strokeWidth={4.5} />
    <path d="M140 152 C140 156 140 158 139 161 M130 151 C130 156 130 158 130 161" fill="none" stroke="#B9342C" strokeWidth={3} />

    {/* Круглая жёлтая голова и уши-болты */}
    <circle cx="80" cy="94" r="32" fill="#FFC93C" stroke={INK} strokeWidth={5} />
    <circle cx="49" cy="98" r="8" fill="#B9C0CC" stroke={INK} strokeWidth={4.5} />
    <circle cx="49" cy="98" r="3" fill="#7C8594" />
    <circle cx="111" cy="98" r="8" fill="#B9C0CC" stroke={INK} strokeWidth={4.5} />
    <circle cx="111" cy="98" r="3" fill="#7C8594" />

    {/* Большая жёлтая каска */}
    <path
      d="M42 72 C42 46 58 33 80 33 C102 33 118 46 118 72 Z"
      fill="#FFD24A"
      stroke={INK}
      strokeWidth={5}
    />
    <path d="M50 62 C52 50 60 42 70 38" fill="none" stroke="#D99A1F" strokeWidth={3} />
    <path d="M110 62 C108 50 100 42 90 38" fill="none" stroke="#D99A1F" strokeWidth={3} />
    <path d="M74 37 C72 46 72 54 72 62 L88 62 C88 54 88 46 86 37 Z" fill="#FFE38A" stroke={INK} strokeWidth={3.8} />
    <Sparkle x={48} y={51} size={5} fill="#FFFDF5" />
    <path
      d="M34 74 C34 65 50 62 80 62 C110 62 126 65 126 74 C126 82 110 84 80 84 C50 84 34 82 34 74 Z"
      fill="#FFC93C"
      stroke={INK}
      strokeWidth={5}
    />

    {/* Фонарь на каске */}
    <rect x="66" y="49" width="28" height="21" rx="6" fill="#B9C0CC" stroke={INK} strokeWidth={4.5} />
    <circle cx="80" cy="59.5" r="8.5" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
    <circle cx="80" cy="59.5" r="4" fill="#E3E7EE" stroke="#8A94A3" strokeWidth={2.2} />
    <circle cx="77.4" cy="56.8" r="1.8" fill="#FFFFFF" />
    <circle cx="69.3" cy="59.5" r="1.7" fill="#7C8594" />
    <circle cx="90.7" cy="59.5" r="1.7" fill="#7C8594" />

    {/* Большие круглые глаза с белыми белками */}
    <Eyes cx={80} cy={97} gap={32} r={8.5} />

    {/* Круглый красный нос и дружелюбная улыбка */}
    <circle cx="80" cy="106.5" r="8.5" fill="#E8453C" stroke={INK} strokeWidth={4.5} />
    <circle cx="76.5" cy="103.2" r="2.6" fill="#FF9D94" />
    <path d="M67 118 C73 124 87 124 93 118" fill="none" stroke={INK} strokeWidth={4.5} />
  </>
);

export const set3: Record<string, PortraitRenderer> = {
  pam,
  tara,
  darryl,
  penny,
  frank,
  leon,
  gene,
  carl,
};
