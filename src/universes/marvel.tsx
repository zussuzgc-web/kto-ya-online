import {
  Blush,
  Eyes,
  INK,
  INK_STROKE,
  Sparkle,
  THIN_STROKE,
  type PortraitRenderer,
} from '../art/ink';
import type { Brawler, ColorTag, Question, QuestionCategoryMeta } from '../game/types';
import type { UniverseModule } from './types';

/* -------------------------------------------------------------------------- */
/*                              Персонажи колоды                              */
/* -------------------------------------------------------------------------- */

const CHARACTERS: Brawler[] = [
  {
    id: 'mv-spider-man',
    name: 'Человек-паук',
    latin: 'Spider-Man',
    image: '/images/marvel/mv-spider-man.webp',
    artBg: '#FFB703',
    artAccent: '#1D4ED8',
    meta: 'Герой · ловкий',
    icon: 'hero',
    iconLabel: 'Герой',
    colors: ['red', 'blue'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-iron-man',
    name: 'Железный человек',
    latin: 'Iron Man',
    image: '/images/marvel/mv-iron-man.webp',
    artBg: '#22D3EE',
    artAccent: '#FFC400',
    meta: 'Герой · броня',
    icon: 'tech',
    iconLabel: 'Изобретатель',
    colors: ['red', 'yellow'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: true,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: true,
      mask: true,
      cape: false,
      headwear: true,
      armor: true,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-black-widow',
    name: 'Чёрная Вдова',
    latin: 'Black Widow',
    image: '/images/marvel/mv-black-widow.webp',
    artBg: '#FDE047',
    artAccent: '#E63946',
    meta: 'Герой · шпионка',
    icon: 'scout',
    iconLabel: 'Шпионка',
    colors: ['black', 'red'],
    attrs: {
      female: true,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-doctor-strange',
    name: 'Доктор Стрэндж',
    latin: 'Doctor Strange',
    image: '/images/marvel/mv-doctor-strange.webp',
    artBg: '#34D399',
    artAccent: '#7C3AED',
    meta: 'Герой · маг',
    icon: 'mage',
    iconLabel: 'Маг',
    colors: ['blue', 'red'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: true,
      magic: true,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: true,
      headwear: false,
      armor: false,
      facialHair: true,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-thor',
    name: 'Тор',
    latin: 'Thor',
    image: '/images/marvel/mv-thor.webp',
    artBg: '#3B82F6',
    artAccent: '#FFC400',
    meta: 'Герой · бог грома',
    icon: 'cosmic',
    iconLabel: 'Бог грома',
    colors: ['red', 'yellow', 'blue'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: true,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: true,
      headwear: false,
      armor: true,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-hulk',
    name: 'Халк',
    latin: 'Hulk',
    image: '/images/marvel/mv-hulk.webp',
    artBg: '#F472B6',
    artAccent: '#22C55E',
    meta: 'Герой · силач',
    icon: 'creature',
    iconLabel: 'Силач',
    colors: ['green', 'purple'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: true,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-captain-america',
    name: 'Капитан Америка',
    latin: 'Captain America',
    image: '/images/marvel/mv-captain-america.webp',
    artBg: '#FB923C',
    artAccent: '#1D4ED8',
    meta: 'Герой · щит',
    icon: 'warrior',
    iconLabel: 'Капитан',
    colors: ['blue', 'red', 'white'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: true,
      claws: false,
    },
  },
  {
    id: 'mv-wolverine',
    name: 'Росомаха',
    latin: 'Wolverine',
    image: '/images/marvel/mv-wolverine.webp',
    artBg: '#FF5C5C',
    artAccent: '#FFC400',
    meta: 'Мутант · когти',
    icon: 'hero',
    iconLabel: 'Мутант',
    colors: ['yellow', 'blue'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: true,
      tech: false,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: true,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: true,
    },
  },
  {
    id: 'mv-loki',
    name: 'Локи',
    latin: 'Loki',
    image: '/images/marvel/mv-loki.webp',
    artBg: '#A78BFA',
    artAccent: '#FFC400',
    meta: 'Злодей · магия',
    icon: 'royal',
    iconLabel: 'Бог обмана',
    colors: ['green', 'yellow'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: false,
      magic: true,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: true,
      headwear: true,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-thanos',
    name: 'Танос',
    latin: 'Thanos',
    image: '/images/marvel/mv-thanos.webp',
    artBg: '#2DD4BF',
    artAccent: '#E63946',
    meta: 'Злодей · титан',
    icon: 'villain',
    iconLabel: 'Титан',
    colors: ['purple', 'yellow'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: false,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: true,
      facialHair: false,
      unusualSkin: true,
      weapon: true,
      shield: false,
      claws: false,
    },
  },
  {
    id: 'mv-scarlet-witch',
    name: 'Алая Ведьма',
    latin: 'Scarlet Witch',
    image: '/images/marvel/mv-scarlet-witch.webp',
    artBg: '#38BDF8',
    artAccent: '#FFC400',
    meta: 'Герой · ведьма',
    icon: 'mage',
    iconLabel: 'Ведьма',
    colors: ['red', 'pink', 'black'],
    attrs: {
      female: true,
      hero: true,
      villain: false,
      flies: false,
      magic: true,
      superstrength: false,
      mutant: true,
      tech: false,
      mask: false,
      cape: true,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'mutant',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-vision',
    name: 'Вижн',
    latin: 'Vision',
    image: '/images/marvel/mv-vision.webp',
    artBg: '#E879F9',
    artAccent: '#FFC400',
    meta: 'Герой · андроид',
    icon: 'robot',
    iconLabel: 'Андроид',
    colors: ['green', 'yellow', 'red'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: true,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: true,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'android',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-black-panther',
    name: 'Чёрная Пантера',
    latin: 'Black Panther',
    image: '/images/marvel/mv-black-panther.webp',
    artBg: '#F97316',
    artAccent: '#7C3AED',
    meta: 'Герой · пантера',
    icon: 'royal',
    iconLabel: 'Король',
    colors: ['black'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: true,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-captain-marvel',
    name: 'Капитан Марвел',
    latin: 'Captain Marvel',
    image: '/images/marvel/mv-captain-marvel.webp',
    artBg: '#FACC15',
    artAccent: '#1D4ED8',
    meta: 'Герой · космос',
    icon: 'cosmic',
    iconLabel: 'Космогерой',
    colors: ['red', 'blue', 'yellow'],
    attrs: {
      female: true,
      hero: true,
      villain: false,
      flies: true,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-ant-man',
    name: 'Человек-муравей',
    latin: 'Ant-Man',
    image: '/images/marvel/mv-ant-man.webp',
    artBg: '#A3E635',
    artAccent: '#DC2626',
    meta: 'Герой · муравей',
    icon: 'hero',
    iconLabel: 'Муравей',
    colors: ['red', 'black'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: true,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: true,
      fur: false,
      bow: false,
      species: 'human',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-wasp',
    name: 'Оса',
    latin: 'Wasp',
    image: '/images/marvel/mv-wasp.webp',
    artBg: '#FB7185',
    artAccent: '#2563EB',
    meta: 'Герой · оса',
    icon: 'hero',
    iconLabel: 'Оса',
    colors: ['yellow', 'black'],
    attrs: {
      female: true,
      hero: true,
      villain: false,
      flies: true,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: true,
      fur: false,
      bow: false,
      species: 'human',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-hawkeye',
    name: 'Соколиный глаз',
    latin: 'Hawkeye',
    image: '/images/marvel/mv-hawkeye.webp',
    artBg: '#2DD4BF',
    artAccent: '#7C3AED',
    meta: 'Герой · лучник',
    icon: 'scout',
    iconLabel: 'Лучник',
    colors: ['purple', 'black'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: true,
      species: 'human',
      avengers: true,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-winter-soldier',
    name: 'Зимний солдат',
    latin: 'Winter Soldier',
    image: '/images/marvel/mv-winter-soldier.webp',
    artBg: '#F87171',
    artAccent: '#FACC15',
    meta: 'Герой · солдат',
    icon: 'warrior',
    iconLabel: 'Солдат',
    colors: ['black'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-star-lord',
    name: 'Звёздный Лорд',
    latin: 'Star-Lord',
    image: '/images/marvel/mv-star-lord.webp',
    artBg: '#0EA5E9',
    artAccent: '#FFC400',
    meta: 'Герой · пилот',
    icon: 'cosmic',
    iconLabel: 'Звёздный лорд',
    colors: ['red'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: true,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: false,
      guardians: true,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-gamora',
    name: 'Гамора',
    latin: 'Gamora',
    image: '/images/marvel/mv-gamora.webp',
    artBg: '#FDE047',
    artAccent: '#16A34A',
    meta: 'Герой · клинок',
    icon: 'warrior',
    iconLabel: 'Клинок',
    colors: ['green', 'black'],
    attrs: {
      female: true,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: true,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'alien',
      avengers: false,
      guardians: true,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-groot',
    name: 'Грут',
    latin: 'Groot',
    image: '/images/marvel/mv-groot.webp',
    artBg: '#60A5FA',
    artAccent: '#FACC15',
    meta: 'Герой · дерево',
    icon: 'creature',
    iconLabel: 'Дерево',
    colors: ['brown', 'green'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'flora',
      avengers: false,
      guardians: true,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-rocket',
    name: 'Ракета',
    latin: 'Rocket',
    image: '/images/marvel/mv-rocket.webp',
    artBg: '#C084FC',
    artAccent: '#FDE047',
    meta: 'Герой · енот',
    icon: 'creature',
    iconLabel: 'Енот',
    colors: ['brown', 'blue', 'red'],
    attrs: {
      female: false,
      hero: true,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: true,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: true,
      bow: false,
      species: 'animal',
      avengers: false,
      guardians: true,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-doctor-octopus',
    name: 'Доктор Осьминог',
    latin: 'Doctor Octopus',
    image: '/images/marvel/mv-doctor-octopus.webp',
    artBg: '#FBBF24',
    artAccent: '#16A34A',
    meta: 'Злодей · щупальца',
    icon: 'tech',
    iconLabel: 'Осьминог',
    colors: ['green', 'yellow'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: true,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-green-goblin',
    name: 'Зелёный Гоблин',
    latin: 'Green Goblin',
    image: '/images/marvel/mv-green-goblin.webp',
    artBg: '#F0ABFC',
    artAccent: '#16A34A',
    meta: 'Злодей · гоблин',
    icon: 'villain',
    iconLabel: 'Гоблин',
    colors: ['green', 'purple', 'orange'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: true,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-magneto',
    name: 'Магнето',
    latin: 'Magneto',
    image: '/images/marvel/mv-magneto.webp',
    artBg: '#FDBA74',
    artAccent: '#7C3AED',
    meta: 'Злодей · магнит',
    icon: 'villain',
    iconLabel: 'Магнетизм',
    colors: ['red', 'purple'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: true,
      magic: false,
      superstrength: false,
      mutant: true,
      tech: false,
      mask: false,
      cape: true,
      headwear: true,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'mutant',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: true,
    },
  },
  {
    id: 'mv-venom',
    name: 'Веном',
    latin: 'Venom',
    image: '/images/marvel/mv-venom.webp',
    artBg: '#FB923C',
    artAccent: '#FDE047',
    meta: 'Злодей · симбиот',
    icon: 'creature',
    iconLabel: 'Симбиот',
    colors: ['black', 'white'],
    attrs: {
      female: false,
      hero: false,
      villain: true,
      flies: false,
      magic: false,
      superstrength: true,
      mutant: false,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: false,
      shield: false,
      claws: true,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'symbiote',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-deadpool',
    name: 'Дэдпул',
    latin: 'Deadpool',
    image: '/images/marvel/mv-deadpool.webp',
    artBg: '#22D3EE',
    artAccent: '#FACC15',
    meta: 'Наёмник · шутник',
    icon: 'warrior',
    iconLabel: 'Наёмник',
    colors: ['red', 'black'],
    attrs: {
      female: false,
      hero: false,
      villain: false,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: false,
      tech: false,
      mask: true,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: false,
      weapon: true,
      shield: false,
      claws: false,
      antihero: true,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'human',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: false,
    },
  },
  {
    id: 'mv-mystique',
    name: 'Мистик',
    latin: 'Mystique',
    image: '/images/marvel/mv-mystique.webp',
    artBg: '#86EFAC',
    artAccent: '#E63946',
    meta: 'Злодейка · мутант',
    icon: 'scout',
    iconLabel: 'Оборотень',
    colors: ['blue', 'red', 'white'],
    attrs: {
      female: true,
      hero: false,
      villain: true,
      flies: false,
      magic: false,
      superstrength: false,
      mutant: true,
      tech: false,
      mask: false,
      cape: false,
      headwear: false,
      armor: false,
      facialHair: false,
      unusualSkin: true,
      weapon: true,
      shield: false,
      claws: false,
      antihero: false,
      sizeShifter: false,
      fur: false,
      bow: false,
      species: 'mutant',
      avengers: false,
      guardians: false,
      xmen: false,
      brotherhood: true,
    },
  },
];

/* -------------------------------------------------------------------------- */
/*                             Категории вопросов                            */
/* -------------------------------------------------------------------------- */

const CATEGORIES: QuestionCategoryMeta[] = [
  {
    id: 'who',
    label: 'Кто это',
    hint: 'Сторона и пол: перед тобой герой, злодей или наёмник-антигерой? А может, одна из шести девушек колоды?',
    icon: 'users',
  },
  {
    id: 'powers',
    label: 'Силы',
    hint: 'Как персонаж действует: летает, колдует, крушит стены, уменьшается, полагается на технологии или на мутацию?',
    icon: 'zap',
  },
  {
    id: 'look',
    label: 'Внешность',
    hint: 'Смотрим на картинку: маска, плащ, головной убор, броня, усы или борода, необычная кожа и шерсть.',
    icon: 'glasses',
  },
  {
    id: 'gear',
    label: 'Снаряжение',
    hint: 'Фирменные вещи героев и злодеев: молот, круглый щит, когти, лук и перчатка с камнями.',
    icon: 'swords',
  },
  {
    id: 'origin',
    label: 'Происхождение',
    hint: 'Кто персонаж по природе: бог, андроид, живое дерево, говорящее животное или инопланетный симбиот?',
    icon: 'globe',
  },
  {
    id: 'team',
    label: 'Команда',
    hint: 'С кем персонаж обычно действует: Мстители, Стражи Галактики, Люди Икс или Братство мутантов?',
    icon: 'star',
  },
  {
    id: 'color',
    label: 'Цвета',
    hint: 'Считаем заметные цвета самого персонажа — костюма, кожи и волос, а не фона карточки.',
    icon: 'palette',
  },
];

const COLOR_QUESTIONS: { tag: ColorTag; label: string; adjective: string }[] = [
  { tag: 'red', label: 'Красный', adjective: 'красный' },
  { tag: 'blue', label: 'Синий', adjective: 'синий' },
  { tag: 'yellow', label: 'Жёлтый', adjective: 'жёлтый' },
  { tag: 'green', label: 'Зелёный', adjective: 'зелёный' },
  { tag: 'purple', label: 'Фиолетовый', adjective: 'фиолетовый' },
  { tag: 'pink', label: 'Розовый', adjective: 'розовый' },
  { tag: 'orange', label: 'Оранжевый', adjective: 'оранжевый' },
  { tag: 'brown', label: 'Коричневый', adjective: 'коричневый' },
  { tag: 'black', label: 'Чёрный', adjective: 'чёрный' },
  { tag: 'white', label: 'Белый', adjective: 'белый' },
];

/**
 * Первые десять персонажей были добавлены раньше категорий «Происхождение» и «Команда»,
 * поэтому их постоянные признаки (боги, Мстители, Люди Икс) описаны здесь, а сами объекты не меняются.
 */
const FIRST_TEN_SPECIES: Record<string, string> = {
  'mv-thor': 'god',
  'mv-loki': 'god',
  'mv-wolverine': 'mutant',
  'mv-thanos': 'alien',
};

const FIRST_TEN_TEAMS: Record<string, string[]> = {
  'mv-spider-man': ['avengers'],
  'mv-iron-man': ['avengers'],
  'mv-black-widow': ['avengers'],
  'mv-thor': ['avengers'],
  'mv-hulk': ['avengers'],
  'mv-captain-america': ['avengers'],
  'mv-wolverine': ['xmen'],
};

/** Происхождение персонажа: у новых оно лежит в attrs.species, у первых десяти — в таблице выше. */
function speciesOf(b: Brawler): string {
  const value = b.attrs?.species;
  return typeof value === 'string' ? value : FIRST_TEN_SPECIES[b.id] ?? 'human';
}

/** Состоит ли персонаж в команде: у новых — булев признак в attrs, у первых десяти — таблица выше. */
function playsIn(b: Brawler, team: string): boolean {
  if (b.attrs?.[team] === true) return true;
  return FIRST_TEN_TEAMS[b.id]?.includes(team) ?? false;
}

/* -------------------------------------------------------------------------- */
/*                                  Вопросы                                   */
/* -------------------------------------------------------------------------- */

const QUESTIONS: Question[] = [
  /* ------------------------------- Кто это -------------------------------- */
  {
    id: 'mv-who-female',
    category: 'who',
    label: 'Женщина',
    text: 'Твой персонаж — женщина?',
    predicate: (b) => b.attrs?.female === true,
  },
  {
    id: 'mv-who-hero',
    category: 'who',
    label: 'Герой',
    text: 'Твой персонаж — герой?',
    predicate: (b) => b.attrs?.hero === true,
  },
  {
    id: 'mv-who-villain',
    category: 'who',
    label: 'Злодей',
    text: 'Твой персонаж — злодей?',
    predicate: (b) => b.attrs?.villain === true,
  },
  {
    id: 'mv-who-antihero',
    category: 'who',
    label: 'Антигерой',
    text: 'Твой персонаж — наёмник-антигерой, который не служит ни добру, ни злу?',
    predicate: (b) => b.attrs?.antihero === true,
  },

  /* --------------------------------- Силы --------------------------------- */
  {
    id: 'mv-powers-flies',
    category: 'powers',
    label: 'Летает',
    text: 'Твой персонаж умеет летать?',
    predicate: (b) => b.attrs?.flies === true,
  },
  {
    id: 'mv-powers-magic',
    category: 'powers',
    label: 'Магия',
    text: 'Твой персонаж владеет магией?',
    predicate: (b) => b.attrs?.magic === true,
  },
  {
    id: 'mv-powers-superstrength',
    category: 'powers',
    label: 'Суперсила',
    text: 'Твой персонаж обладает суперсилой и может голыми руками крушить стены?',
    predicate: (b) => b.attrs?.superstrength === true,
  },
  {
    id: 'mv-powers-mutant',
    category: 'powers',
    label: 'Мутант',
    text: 'Твой персонаж — мутант?',
    predicate: (b) => b.attrs?.mutant === true,
  },
  {
    id: 'mv-powers-tech',
    category: 'powers',
    label: 'Технологии',
    text: 'Сила твоего персонажа — в собственных высокотехнологичных изобретениях?',
    predicate: (b) => b.attrs?.tech === true,
  },
  {
    id: 'mv-powers-shrink',
    category: 'powers',
    label: 'Меняет размер',
    text: 'Твой персонаж умеет уменьшаться в размерах?',
    predicate: (b) => b.attrs?.sizeShifter === true,
  },

  /* ------------------------------- Внешность ------------------------------ */
  {
    id: 'mv-look-mask',
    category: 'look',
    label: 'Маска',
    text: 'На лице твоего персонажа есть маска?',
    predicate: (b) => b.attrs?.mask === true,
  },
  {
    id: 'mv-look-cape',
    category: 'look',
    label: 'Плащ',
    text: 'У твоего персонажа есть плащ?',
    predicate: (b) => b.attrs?.cape === true,
  },
  {
    id: 'mv-look-headwear',
    category: 'look',
    label: 'Головной убор',
    text: 'На голове у твоего персонажа шлем или головной убор?',
    predicate: (b) => b.attrs?.headwear === true,
  },
  {
    id: 'mv-look-armor',
    category: 'look',
    label: 'Броня',
    text: 'Твой персонаж носит броню?',
    predicate: (b) => b.attrs?.armor === true,
  },
  {
    id: 'mv-look-facial-hair',
    category: 'look',
    label: 'Усы и борода',
    text: 'У твоего персонажа есть заметные усы, борода или бакенбарды?',
    predicate: (b) => b.attrs?.facialHair === true,
  },
  {
    id: 'mv-look-skin',
    category: 'look',
    label: 'Необычная кожа',
    text: 'У твоего персонажа необычная кожа — зелёная, синяя или фиолетовая?',
    predicate: (b) => b.attrs?.unusualSkin === true,
  },
  {
    id: 'mv-look-fur',
    category: 'look',
    label: 'Шерсть',
    text: 'Твой персонаж покрыт шерстью?',
    predicate: (b) => b.attrs?.fur === true,
  },

  /* ------------------------------ Снаряжение ------------------------------ */
  {
    id: 'mv-gear-weapon',
    category: 'gear',
    label: 'Оружие',
    text: 'Есть ли у твоего персонажа оружие или боевой аксессуар — помимо брони и костюма?',
    predicate: (b) => b.attrs?.weapon === true,
  },
  {
    id: 'mv-gear-shield',
    category: 'gear',
    label: 'Щит',
    text: 'У твоего персонажа есть круглый щит?',
    predicate: (b) => b.attrs?.shield === true,
  },
  {
    id: 'mv-gear-claws',
    category: 'gear',
    label: 'Когти',
    text: 'Твой персонаж выпускает острые когти?',
    predicate: (b) => b.attrs?.claws === true,
  },
  {
    id: 'mv-gear-bow',
    category: 'gear',
    label: 'Лук',
    text: 'Твой персонаж сражается из лука?',
    predicate: (b) => b.attrs?.bow === true,
  },

  /* ----------------------------- Происхождение ---------------------------- */
  {
    id: 'mv-origin-god',
    category: 'origin',
    label: 'Бог',
    text: 'Твой персонаж — бог из мифов?',
    predicate: (b) => speciesOf(b) === 'god',
  },
  {
    id: 'mv-origin-android',
    category: 'origin',
    label: 'Андроид',
    text: 'Твой персонаж — робот или андроид?',
    predicate: (b) => speciesOf(b) === 'android',
  },
  {
    id: 'mv-origin-tree',
    category: 'origin',
    label: 'Дерево',
    text: 'Твой персонаж — живое дерево?',
    predicate: (b) => speciesOf(b) === 'flora',
  },
  {
    id: 'mv-origin-animal',
    category: 'origin',
    label: 'Животное',
    text: 'Твой персонаж — говорящее животное?',
    predicate: (b) => speciesOf(b) === 'animal',
  },
  {
    id: 'mv-origin-symbiote',
    category: 'origin',
    label: 'Симбиот',
    text: 'Твой персонаж — инопланетный симбиот?',
    predicate: (b) => speciesOf(b) === 'symbiote',
  },

  /* -------------------------------- Команда ------------------------------- */
  {
    id: 'mv-team-avengers',
    category: 'team',
    label: 'Мститель',
    text: 'Твой персонаж — Мститель?',
    predicate: (b) => playsIn(b, 'avengers'),
  },
  {
    id: 'mv-team-guardians',
    category: 'team',
    label: 'Страж Галактики',
    text: 'Твой персонаж — из команды Стражей Галактики?',
    predicate: (b) => playsIn(b, 'guardians'),
  },
  {
    id: 'mv-team-xmen',
    category: 'team',
    label: 'Люди Икс',
    text: 'Твой персонаж — из команды Люди Икс?',
    predicate: (b) => playsIn(b, 'xmen'),
  },
  {
    id: 'mv-team-brotherhood',
    category: 'team',
    label: 'Братство мутантов',
    text: 'Твой персонаж входит в Братство мутантов?',
    predicate: (b) => playsIn(b, 'brotherhood'),
  },

  /* --------------------------------- Цвета -------------------------------- */
  ...COLOR_QUESTIONS.map<Question>(({ tag, label, adjective }) => ({
    id: `mv-color-${tag}`,
    category: 'color',
    label,
    text: `В образе твоего персонажа есть ${adjective} цвет?`,
    predicate: (b) => (b.colors ?? []).includes(tag),
  })),
];

/* -------------------------------------------------------------------------- */
/*                              Портреты 160×160                              */
/* -------------------------------------------------------------------------- */

/** Координаты пятиконечной звезды для щита и костюма Капитана Америки. */
function starPoints(cx: number, cy: number, outer: number, inner: number): string {
  const points: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = ((-90 + i * 36) * Math.PI) / 180;
    points.push(`${(cx + Math.cos(angle) * radius).toFixed(1)} ${(cy + Math.sin(angle) * radius).toFixed(1)}`);
  }
  return `M${points.join(' L')} Z`;
}

const PORTRAITS: Record<string, PortraitRenderer> = {
  /* ------------------------------ Человек-паук ----------------------------- */
  'mv-spider-man': () => (
    <>
      {/* Плечи и грудь */}
      <path d="M12 166 C14 144 36 128 62 124 L98 124 C124 128 146 144 148 166 Z" fill="#2563EB" {...INK_STROKE} strokeWidth={5} />
      <path d="M58 126 L102 126 C110 136 114 150 114 166 L46 166 C46 150 50 136 58 126 Z" fill="#E63946" {...INK_STROKE} />

      {/* Эмблема паука */}
      <ellipse cx="80" cy="147" rx="5.5" ry="9" fill={INK} />
      <path
        d="M75 140 L64 133 M75 145 L61 144 M76 151 L63 155 M77 155 L68 161 M85 140 L96 133 M85 145 L99 144 M84 151 L97 155 M83 155 L92 161"
        fill="none"
        stroke={INK}
        strokeWidth={3.4}
        strokeLinecap="round"
      />

      {/* Голова в красно-синей маске */}
      <path d="M80 42 C104 42 118 60 118 82 C118 104 104 123 80 123 C56 123 42 104 42 82 C42 60 56 42 80 42 Z" fill="#E63946" {...INK_STROKE} strokeWidth={5} />

      {/* Паутина на маске */}
      <ellipse cx="80" cy="82" rx="13" ry="14" fill="none" stroke={INK} strokeWidth={2.8} />
      <ellipse cx="80" cy="82" rx="25" ry="27" fill="none" stroke={INK} strokeWidth={2.8} />
      <ellipse cx="80" cy="82" rx="35" ry="37.5" fill="none" stroke={INK} strokeWidth={2.8} />
      <path
        d="M80 44.5 V119.5 M45 82 H115 M55.3 55.5 L104.7 108.5 M104.7 55.5 L55.3 108.5"
        fill="none"
        stroke={INK}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* Большие белые глаза */}
      <path d="M50 72 C57 64 69 66 75 79 C71 91 59 94 52 88 C48 83 48 77 50 72 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M110 72 C103 64 91 66 85 79 C89 91 101 94 108 88 C112 83 112 77 110 72 Z" fill="#FFFDF5" {...INK_STROKE} />
    </>
  ),

  /* ------------------------------ Железный человек ------------------------- */
  'mv-iron-man': () => (
    <>
      {/* Красно-золотая броня: плечи */}
      <path d="M12 166 C14 144 36 128 62 124 L98 124 C124 128 146 144 148 166 Z" fill="#E63946" {...INK_STROKE} strokeWidth={5} />
      <path d="M14 166 C14 148 26 136 44 130 L56 140 L50 166 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M146 166 C146 148 134 136 116 130 L104 140 L110 166 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M26 148 L34 141 M134 148 L126 141" fill="none" stroke="#B91C1C" strokeWidth={4} strokeLinecap="round" />

      {/* Золотая нагрудная пластина и дуговой реактор */}
      <path d="M54 131 L106 131 C114 142 118 153 118 166 L42 166 C42 153 46 142 54 131 Z" fill="#FFC400" {...INK_STROKE} />
      <circle cx="80" cy="149" r="12.5" fill="#FFFDF5" {...INK_STROKE} />
      <Sparkle x={80} y={149} size={7.5} fill="#FFC400" />

      {/* Шея и золотой воротник */}
      <path d="M66 112 L94 112 L96 132 L64 132 Z" fill="#B91C1C" {...INK_STROKE} />
      <rect x="62" y="120" width="36" height="12" rx="6" fill="#FFC400" {...INK_STROKE} />

      {/* Шлем */}
      <path d="M80 36 C104 36 119 54 119 80 C119 104 104 122 80 122 C56 122 41 104 41 80 C41 54 56 36 80 36 Z" fill="#E63946" {...INK_STROKE} strokeWidth={5} />
      <path d="M52 62 C55 52 62 46 70 43" fill="none" stroke="#FF7A7A" strokeWidth={4} strokeLinecap="round" />

      {/* Золотая лицевая пластина */}
      <path d="M62 70 C62 61 70 57 80 57 C90 57 98 61 98 70 L99 95 C98 110 90 118 80 118 C70 118 62 110 61 95 Z" fill="#FFC400" {...INK_STROKE} />

      {/* Глаза-щели и рот */}
      <path d="M65 78 L75 82 L75 88 L66 84 Z" fill="#FFFDF5" {...THIN_STROKE} strokeWidth={3.5} />
      <path d="M95 78 L85 82 L85 88 L94 84 Z" fill="#FFFDF5" {...THIN_STROKE} strokeWidth={3.5} />
      <rect x="71" y="100" width="18" height="5.5" rx="2.7" fill={INK} />
      <path d="M63 93 L69 108 L76 114 M97 93 L91 108 L84 114" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),

  /* ------------------------------- Чёрная Вдова ---------------------------- */
  'mv-black-widow': () => (
    <>
      {/* Копна рыжих волос (сзади) */}
      <path
        d="M80 34 C50 34 32 56 34 86 C35 104 28 124 20 142 C32 150 46 146 54 136 L106 136 C114 146 128 150 140 142 C132 124 125 104 126 86 C128 56 110 34 80 34 Z"
        fill="#E63946"
        {...INK_STROKE}
        strokeWidth={5}
      />

      {/* Шея */}
      <path d="M69 114 L91 114 L92 134 L68 134 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Чёрный комбинезон */}
      <path d="M24 166 C26 146 42 132 62 127 L98 127 C118 132 134 146 136 166 Z" fill="#26262F" {...INK_STROKE} strokeWidth={5} />
      <path d="M66 127 L80 143 L94 127 Z" fill="#F2BE8C" {...INK_STROKE} strokeWidth={4} />
      <path d="M80 143 V152" fill="none" stroke="#9CA3AF" strokeWidth={3.4} strokeLinecap="round" />

      {/* Ремень с красными песочными часами */}
      <path d="M42 152 L118 152 L121 164 L39 164 Z" fill="#34343F" {...INK_STROKE} strokeWidth={4} />
      <path d="M74 153.5 L86 153.5 L80 158 Z" fill="#E63946" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M80 158 L86 162.5 L74 162.5 Z" fill="#E63946" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />

      {/* Лицо */}
      <path d="M80 46 C100 46 111 62 111 82 C111 103 98 119 80 119 C62 119 49 103 49 82 C49 62 60 46 80 46 Z" fill="#F8D9BD" {...INK_STROKE} strokeWidth={5} />

      {/* Передние пряди */}
      <path d="M47 88 C43 58 59 38 82 38 C104 38 118 56 113 86 C108 72 100 64 90 60 C78 68 62 74 47 88 Z" fill="#E63946" {...INK_STROKE} strokeWidth={5} />
      <path d="M48 82 C45 96 46 110 52 124 C58 120 60 112 57 102 C55 94 53 88 53 80 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M112 82 C115 96 114 110 108 124 C102 120 100 112 103 102 C105 94 107 88 107 80 Z" fill="#E63946" {...INK_STROKE} />

      {/* Черты лица */}
      <Eyes cx={80} cy={85} gap={25} r={5.2} />
      <path d="M62 82 L57 79 M98 82 L103 79" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M61 75 Q67 71 73 74 M87 74 Q93 71 99 75" fill="none" stroke="#B91C1C" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M80 88 L78 95 Q80 97 83 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Blush cx={80} cy={98} gap={40} rx={6} ry={3.5} fill="#FF8E8E" opacity={0.45} />
      <path d="M72 103 Q80 100 88 103 Q84 110 80 110 Q76 110 72 103 Z" fill="#E63946" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
    </>
  ),

  /* ------------------------------ Доктор Стрэндж --------------------------- */
  'mv-doctor-strange': () => (
    <>
      {/* Плащ левитации: высокий воротник */}
      <path
        d="M30 166 C20 132 21 88 34 54 C40 68 46 78 53 85 L107 85 C114 78 120 68 126 54 C139 88 140 132 130 166 Z"
        fill="#E63946"
        {...INK_STROKE}
        strokeWidth={5}
      />
      <path d="M35 84 C34 102 36 118 42 132 M125 84 C126 102 124 118 118 132" fill="none" stroke="#B91C1C" strokeWidth={4} strokeLinecap="round" />

      {/* Шея */}
      <path d="M69 112 L91 112 L93 132 L67 132 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Синяя туника */}
      <path d="M30 166 C32 146 46 132 64 127 L96 127 C114 132 128 146 130 166 Z" fill="#2563EB" {...INK_STROKE} strokeWidth={5} />
      <path d="M30 166 C30 146 42 134 60 128 L68 135 C54 141 46 152 44 166 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M130 166 C130 146 118 134 100 128 L92 135 C106 141 114 152 116 166 Z" fill="#E63946" {...INK_STROKE} />
      <path d="M64 127 L80 145 L96 127" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />

      {/* Серебряный глаз Агамотто */}
      <circle cx="80" cy="146" r="9.5" fill="#D9E2EC" {...INK_STROKE} strokeWidth={4} />
      <path d="M72.5 146 Q80 138.5 87.5 146 Q80 153.5 72.5 146 Z" fill="#FFFDF5" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx="80" cy="146" r="2.6" fill={INK} />

      {/* Голова */}
      <path d="M80 46 C101 46 111 62 110 82 C109 102 98 118 80 118 C62 118 51 102 50 82 C49 62 59 46 80 46 Z" fill="#F2BE8C" {...INK_STROKE} strokeWidth={5} />

      {/* Тёмные волосы с седыми висками */}
      <path d="M48 86 C43 62 54 40 80 40 C106 40 117 62 112 86 C111 76 108 68 103 63 C94 56 82 58 70 56 C60 56 53 66 52 80 Z" fill="#2B2B36" {...INK_STROKE} strokeWidth={5} />
      <path d="M48 84 C47 74 50 65 56 60 C57 68 56 78 55 86 Z" fill="#C9CED6" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M112 84 C113 74 110 65 104 60 C103 68 104 78 105 86 Z" fill="#C9CED6" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Черты лица */}
      <Eyes cx={80} cy={84} gap={24} r={5.2} />
      <path d="M62 75 Q68 71 74 74 M86 74 Q92 71 98 75" fill="none" stroke="#2B2B36" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M80 86 L78 95 Q80 97 83 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

      {/* Усы, бородка и рот */}
      <path d="M68 99 Q74 94 80 98 Q86 94 92 99 Q86 102 80 100 Q74 102 68 99 Z" fill="#2B2B36" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M73 104 Q80 107 87 103" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M78 106.5 L82 106.5 L80 111 Z" fill="#2B2B36" />
      <path d="M70 110 C73 108 77 108 80 110 C83 108 87 108 90 110 C89 119 86 123 80 123 C74 123 71 119 70 110 Z" fill="#2B2B36" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    </>
  ),

  /* ---------------------------------- Тор --------------------------------- */
  'mv-thor': () => (
    <>
      {/* Красный плащ */}
      <path d="M22 166 C18 138 28 108 48 94 L112 94 C132 108 142 138 138 166 Z" fill="#E63946" {...INK_STROKE} strokeWidth={5} />
      <path d="M34 138 C36 124 42 113 50 105 M126 138 C124 124 118 113 110 105" fill="none" stroke="#B91C1C" strokeWidth={4} strokeLinecap="round" />

      {/* Золотые волосы (сзади) */}
      <path
        d="M44 84 C40 54 56 36 80 36 C104 36 120 54 116 84 C120 102 126 118 124 136 L104 132 C107 118 104 104 100 96 L60 96 C56 104 53 118 56 132 L36 136 C34 118 40 102 44 84 Z"
        fill="#FFC400"
        {...INK_STROKE}
        strokeWidth={5}
      />

      {/* Шея */}
      <path d="M69 112 L91 112 L93 132 L67 132 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Синяя туника под бронёй */}
      <path d="M26 166 C28 146 44 132 62 126 L98 126 C116 132 132 146 134 166 Z" fill="#2563EB" {...INK_STROKE} strokeWidth={5} />

      {/* Серебристая броня */}
      <path d="M52 132 L108 132 C117 142 122 153 122 166 L38 166 C38 153 43 142 52 132 Z" fill="#C7D2DE" {...INK_STROKE} />
      <path d="M80 134 V166 M50 149 Q80 157 110 149" fill="none" stroke="#7F8EA3" strokeWidth={3.6} strokeLinecap="round" />
      <rect x="61" y="121" width="38" height="12" rx="6" fill="#FFC400" {...INK_STROKE} />
      <circle cx="56" cy="142" r="4.2" fill="#FFC400" stroke={INK} strokeWidth={2.8} />
      <circle cx="104" cy="142" r="4.2" fill="#FFC400" stroke={INK} strokeWidth={2.8} />
      <circle cx="56" cy="158" r="4.2" fill="#FFC400" stroke={INK} strokeWidth={2.8} />
      <circle cx="104" cy="158" r="4.2" fill="#FFC400" stroke={INK} strokeWidth={2.8} />

      {/* Голова */}
      <path d="M80 45 C99 45 112 60 112 81 C112 100 99 116 80 116 C61 116 48 100 48 81 C48 60 61 45 80 45 Z" fill="#F2BE8C" {...INK_STROKE} strokeWidth={5} />

      {/* Передние пряди волос */}
      <path d="M46 82 C42 54 58 34 80 34 C104 34 118 54 114 82 C110 68 102 58 92 54 C84 62 68 66 52 70 C50 74 47 78 46 82 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <path d="M47 78 C46 94 48 108 53 122 C59 118 60 108 58 98 C56 90 53 84 52 76 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M113 78 C114 94 112 108 107 122 C101 118 100 108 102 98 C104 90 107 84 108 76 Z" fill="#FFC400" {...INK_STROKE} />

      {/* Черты лица */}
      <Eyes cx={80} cy={85} gap={26} r={5.2} pupil="#1D4ED8" />
      <path d="M61 75 Q68 72 74 75 M86 75 Q92 72 99 75" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M80 88 L78 95 Q80 97 83 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 103 Q80 109 89 102" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />

      {/* Мьёльнир */}
      <rect x="124" y="152" width="10" height="16" rx="3" fill="#8A5A3C" {...INK_STROKE} strokeWidth={4} />
      <rect x="113" y="129" width="35" height="22" rx="4" fill="#C7D2DE" {...INK_STROKE} />
      <path d="M124 132 V148 M137 132 V148" fill="none" stroke="#7F8EA3" strokeWidth={3} strokeLinecap="round" />
      <rect x="124" y="150" width="10" height="5" rx="2" fill="#C7D2DE" stroke={INK} strokeWidth={3} />
    </>
  ),

  /* --------------------------------- Халк --------------------------------- */
  'mv-hulk': () => (
    <>
      {/* Огромные плечи и грудь */}
      <path d="M8 166 C10 138 30 114 58 108 L102 108 C130 114 150 138 152 166 Z" fill="#43B84E" {...INK_STROKE} strokeWidth={5} />

      {/* Мышцы груди */}
      <path d="M50 127 C58 135 70 135 76 129 M84 129 C90 135 102 135 110 127 M80 130 V142" fill="none" stroke="#2A8A36" strokeWidth={4} strokeLinecap="round" />

      {/* Рваные фиолетовые штаны */}
      <path
        d="M16 166 L20 150 L30 158 L42 142 L54 150 L66 138 L80 146 L94 138 L106 150 L118 142 L130 158 L140 150 L144 166 Z"
        fill="#8B5CF6"
        {...INK_STROKE}
        strokeWidth={5}
      />
      <path d="M34 163 Q40 157 46 161 M110 157 Q118 152 126 158" fill="none" stroke="#6D28D9" strokeWidth={3.4} strokeLinecap="round" />

      {/* Уши */}
      <ellipse cx="38" cy="82" rx="6.5" ry="10" fill="#43B84E" {...INK_STROKE} />
      <ellipse cx="122" cy="82" rx="6.5" ry="10" fill="#43B84E" {...INK_STROKE} />

      {/* Голова */}
      <path d="M80 30 C106 30 122 46 122 72 C122 92 120 106 108 114 C98 121 62 121 52 114 C40 106 38 92 38 72 C38 46 54 30 80 30 Z" fill="#43B84E" {...INK_STROKE} strokeWidth={5} />

      {/* Тёмно-зелёные волосы */}
      <path d="M50 56 C50 38 62 26 80 26 C98 26 110 38 110 56 C104 46 96 42 88 46 C84 38 76 36 70 40 C64 42 56 48 50 56 Z" fill="#1F6B31" {...INK_STROKE} strokeWidth={5} />

      {/* Глаза и тяжёлые брови */}
      <ellipse cx="66" cy="86" rx="7" ry="6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <ellipse cx="94" cy="86" rx="7" ry="6" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="68" cy="87" r="2.8" fill={INK} />
      <circle cx="92" cy="87" r="2.8" fill={INK} />
      <circle cx="67" cy="86" r="1" fill="#FFFDF5" />
      <circle cx="91" cy="86" r="1" fill="#FFFDF5" />
      <path d="M52 66 C62 64 72 68 78 76 L74 82 C68 76 60 73 52 74 Z" fill="#1F6B31" {...INK_STROKE} />
      <path d="M108 66 C98 64 88 68 82 76 L86 82 C92 76 100 73 108 74 Z" fill="#1F6B31" {...INK_STROKE} />

      {/* Нос */}
      <path d="M72 92 Q80 88 88 92 Q89 98 80 98 Q71 98 72 92 Z" fill="#2A8A36" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />

      {/* Огромная ухмылка с зубами */}
      <path d="M54 101 Q80 107 106 101 L100 116 Q80 122 60 116 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M67 103 V116 M73.5 104.5 V118 M86.5 104.5 V118 M93 103 V116" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ----------------------------- Капитан Америка --------------------------- */
  'mv-captain-america': () => (
    <>
      {/* Шея */}
      <path d="M69 112 L91 112 L93 132 L67 132 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Синий костюм */}
      <path d="M16 166 C18 144 38 130 62 125 L98 125 C122 130 142 144 144 166 Z" fill="#2563EB" {...INK_STROKE} strokeWidth={5} />

      {/* Красно-белые полосы */}
      <path d="M44 152 L116 152 L121 159 L39 159 Z" fill="#FFFDF5" {...INK_STROKE} strokeWidth={4} />
      <path d="M39 159 L121 159 L127 166 L33 166 Z" fill="#E63946" {...INK_STROKE} strokeWidth={4} />

      {/* Белая звезда на груди */}
      <path d={starPoints(80, 139, 11.5, 4.7)} fill="#FFFDF5" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

      {/* Голова */}
      <path d="M80 46 C100 46 110 60 110 80 C110 100 100 117 80 117 C60 117 50 100 50 80 C50 60 60 46 80 46 Z" fill="#F2BE8C" {...INK_STROKE} strokeWidth={5} />

      {/* Русые волосы */}
      <path d="M48 84 C44 58 58 38 80 38 C102 38 117 54 112 84 C110 72 104 62 94 58 C84 66 66 70 52 72 C50 76 49 80 48 84 Z" fill="#A97142" {...INK_STROKE} strokeWidth={5} />

      {/* Черты лица */}
      <Eyes cx={80} cy={84} gap={26} r={5.2} pupil="#1D4ED8" />
      <path d="M61 74 Q67 71 74 74 M86 74 Q93 71 99 74" fill="none" stroke="#7A4A21" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M80 87 L78 94 Q80 97 83 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 102 Q80 108 89 101" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />

      {/* Круглый щит со звездой */}
      <circle cx="34" cy="141" r="27" fill="#E63946" {...INK_STROKE} strokeWidth={5} />
      <circle cx="34" cy="141" r="19.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.6} />
      <circle cx="34" cy="141" r="12" fill="#E63946" stroke={INK} strokeWidth={3.6} />
      <circle cx="34" cy="141" r="7.5" fill="#2563EB" stroke={INK} strokeWidth={3.4} />
      <path d={starPoints(34, 141, 6.2, 2.5)} fill="#FFFDF5" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </>
  ),

  /* -------------------------------- Росомаха ------------------------------- */
  'mv-wolverine': () => (
    <>
      {/* Чёрные плавники маски */}
      <path d="M54 64 C40 58 28 50 20 42 C34 40 52 46 66 56 Z" fill="#17171C" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M106 64 C120 58 132 50 140 42 C126 40 108 46 94 56 Z" fill="#17171C" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />

      {/* Шея */}
      <path d="M69 112 L91 112 L93 132 L67 132 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Сине-жёлтый костюм */}
      <path d="M16 166 C18 144 38 130 62 125 L98 125 C122 130 142 144 144 166 Z" fill="#2563EB" {...INK_STROKE} strokeWidth={5} />
      <path d="M56 127 L104 127 C112 138 116 150 116 166 L44 166 C44 150 48 138 56 127 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M58 134 L52 146 M102 134 L108 146" fill="none" stroke="#1E3A8A" strokeWidth={4} strokeLinecap="round" />

      {/* Жёлтая маска */}
      <path d="M80 40 C104 40 117 58 117 78 C117 96 106 112 92 116 L68 116 C54 112 43 96 43 78 C43 58 56 40 80 40 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />

      {/* Открытая нижняя часть лица */}
      <path d="M60 82 C60 98 68 112 80 115 C92 112 100 98 100 82 C94 91 88 94 80 94 C72 94 66 91 60 82 Z" fill="#F2BE8C" {...INK_STROKE} />

      {/* Бакенбарды */}
      <path d="M58 86 C53 98 56 112 66 118 C71 115 71 108 68 102 C65 96 66 90 68 86 Z" fill="#5B3A21" {...INK_STROKE} />
      <path d="M102 86 C107 98 104 112 94 118 C89 115 89 108 92 102 C95 96 94 90 92 86 Z" fill="#5B3A21" {...INK_STROKE} />

      {/* Белые глаза-линзы */}
      <path d="M52 68 Q63 65 75 73 Q72 79 64 78 Q55 76 52 68 Z" fill="#FFFDF5" {...INK_STROKE} strokeWidth={4.2} />
      <path d="M108 68 Q97 65 85 73 Q88 79 96 78 Q105 76 108 68 Z" fill="#FFFDF5" {...INK_STROKE} strokeWidth={4.2} />

      {/* Нос и угрюмый рот */}
      <path d="M80 86 L77 94 Q80 97 84 94" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 104 Q80 99 89 104" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M76 108 Q80 110 84 108" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

      {/* Когти */}
      <path d="M52 166 L58 134 L66 166 Z" fill="#D7DEE8" {...INK_STROKE} strokeWidth={4.2} />
      <path d="M72 166 L79 130 L86 166 Z" fill="#D7DEE8" {...INK_STROKE} strokeWidth={4.2} />
      <path d="M92 166 L99 134 L106 166 Z" fill="#D7DEE8" {...INK_STROKE} strokeWidth={4.2} />
      <path d="M58 158 L58.5 146 M79 158 L79 142 M99 158 L98.5 146" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ---------------------------------- Локи --------------------------------- */
  'mv-loki': () => (
    <>
      {/* Тёмно-зелёный плащ */}
      <path d="M18 166 C16 140 26 116 46 102 L114 102 C134 116 144 140 142 166 Z" fill="#15803D" {...INK_STROKE} strokeWidth={5} />

      {/* Чёрные волосы (сзади) */}
      <path
        d="M50 70 C46 50 60 38 80 38 C100 38 114 50 110 70 C114 92 118 112 116 130 L102 126 L98 136 L62 136 L58 126 L44 130 C42 112 46 92 50 70 Z"
        fill="#1C1C22"
        {...INK_STROKE}
        strokeWidth={5}
      />

      {/* Шея */}
      <path d="M70 114 L90 114 L91 132 L69 132 Z" fill="#F6D7BE" {...INK_STROKE} />

      {/* Зелёная туника */}
      <path d="M26 166 C28 146 44 132 62 127 L98 127 C116 132 132 146 134 166 Z" fill="#22C55E" {...INK_STROKE} strokeWidth={5} />
      <path d="M26 166 C26 148 36 136 54 129 L64 135 C52 141 44 151 42 166 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M134 166 C134 148 124 136 106 129 L96 135 C108 141 116 151 118 166 Z" fill="#FFC400" {...INK_STROKE} />
      <path d="M64 128 L80 146 L96 128 L102 133 L80 155 L58 133 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={4} />

      {/* Голова */}
      <path d="M80 50 C99 50 109 65 109 84 C109 102 95 114 80 122 C65 114 51 102 51 84 C51 65 61 50 80 50 Z" fill="#F6D7BE" {...INK_STROKE} strokeWidth={5} />

      {/* Пряди по бокам */}
      <path d="M48 72 C45 90 44 108 40 126 C48 128 55 122 57 112 C55 100 54 88 55 74 Z" fill="#1C1C22" {...INK_STROKE} strokeWidth={5} />
      <path d="M112 72 C115 90 116 108 120 126 C112 128 105 122 103 112 C105 100 106 88 105 74 Z" fill="#1C1C22" {...INK_STROKE} strokeWidth={5} />

      {/* Черты лица */}
      <Eyes cx={80} cy={86} gap={25} r={5} pupil="#15803D" look="right" />
      <path d="M61 76 Q67 71 74 74 M86 73 Q93 69 99 75" fill="none" stroke="#1C1C22" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M80 89 L78 96 Q80 98 83 96" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 104 Q81 108 90 100" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />

      {/* Золотые рога и шлем */}
      <path d="M46 62 C34 58 31 42 42 20 C42 38 48 48 60 54 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <path d="M114 62 C126 58 129 42 118 20 C118 38 112 48 100 54 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <path d="M46 72 C46 48 60 34 80 34 C100 34 114 48 114 72 C106 62 94 58 80 58 C66 58 54 62 46 72 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <circle cx="80" cy="57" r="5" fill="#22C55E" stroke={INK} strokeWidth={3.2} />
    </>
  ),

  /* --------------------------------- Танос -------------------------------- */
  'mv-thanos': () => (
    <>
      {/* Золотая броня: плечи */}
      <path d="M10 166 C12 140 34 122 60 116 L100 116 C126 122 148 140 150 166 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <path d="M22 150 C26 138 36 128 48 123 M138 150 C134 138 124 128 112 123" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M30 158 C34 148 42 140 52 135 M130 158 C126 148 118 140 108 135" fill="none" stroke="#B45309" strokeWidth={3.4} strokeLinecap="round" />

      {/* Нагрудник */}
      <path d="M48 128 L112 128 C120 140 124 152 124 166 L36 166 C36 152 40 140 48 128 Z" fill="#FFD75E" {...INK_STROKE} />
      <path d="M58 138 L46 164 M102 138 L114 164" fill="none" stroke="#B45309" strokeWidth={3.6} strokeLinecap="round" />

      {/* Шея */}
      <path d="M64 110 L96 110 L99 130 L61 130 Z" fill="#8B5CF6" {...INK_STROKE} strokeWidth={5} />

      {/* Уши */}
      <ellipse cx="39" cy="86" rx="5.5" ry="8.5" fill="#8B5CF6" {...INK_STROKE} />
      <ellipse cx="121" cy="86" rx="5.5" ry="8.5" fill="#8B5CF6" {...INK_STROKE} />

      {/* Голова */}
      <path
        d="M80 32 C105 32 121 50 121 76 C121 94 116 108 104 118 C98 124 92 130 80 130 C68 130 62 124 56 118 C44 108 39 94 39 76 C39 50 55 32 80 32 Z"
        fill="#8B5CF6"
        {...INK_STROKE}
        strokeWidth={5}
      />

      {/* Глаза и тяжёлые надбровные дуги */}
      <Eyes cx={80} cy={86} gap={25} r={4.6} />
      <path d="M50 69 C60 63 72 67 78 75 L74 81 C68 75 59 73 51 77 Z" fill="#6D28D9" {...INK_STROKE} />
      <path d="M110 69 C100 63 88 67 82 75 L86 81 C92 75 101 73 109 77 Z" fill="#6D28D9" {...INK_STROKE} />

      {/* Нос и рот */}
      <path d="M73 95 Q80 91 87 95 Q86 99 80 99 Q74 99 73 95 Z" fill="#7C4DE0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M68 108 Q80 104 92 108" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M73 113 Q80 115 87 113" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

      {/* Массивный ребристый подбородок */}
      <path d="M67 117 Q80 122 93 117" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M72 119 L73 129 M80 121 V130 M88 119 L87 129" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Перчатка бесконечности */}
      <path d="M104 166 C100 152 106 138 118 131 C123 123 135 122 143 128 C151 134 155 146 152 160 L152 166 Z" fill="#FFC400" {...INK_STROKE} strokeWidth={5} />
      <path d="M118 143 Q127 137 137 140 M121 154 Q131 148 143 151" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="114" cy="145" r="3.8" fill="#EF4444" stroke={INK} strokeWidth={2.4} />
      <circle cx="124" cy="135" r="3.8" fill="#3B82F6" stroke={INK} strokeWidth={2.4} />
      <circle cx="135" cy="133" r="3.8" fill="#22C55E" stroke={INK} strokeWidth={2.4} />
      <circle cx="145" cy="140" r="3.8" fill="#A855F7" stroke={INK} strokeWidth={2.4} />
      <circle cx="148" cy="153" r="3.8" fill="#FFC400" stroke={INK} strokeWidth={2.4} />
      <circle cx="127" cy="145" r="3.8" fill="#F97316" stroke={INK} strokeWidth={2.4} />
    </>
  ),
};

/* -------------------------------------------------------------------------- */
/*                                  Модуль                                    */
/* -------------------------------------------------------------------------- */

export const marvelModule: UniverseModule = {
  universe: {
    id: 'marvel',
    name: 'Marvel',
    tagline: 'Супергерои и злодеи Marvel',
    description:
      'Двадцать восемь легендарных героев и злодеев Marvel — от Человека-паука и Таноса до Стражей Галактики, мутантов и их врагов. У каждого узнаваемая маска, броня, молот или суперсила: вычисляй по внешности, цветам, происхождению и команде.',
    meta: '28 персонажей · Marvel',
    unit: ['персонаж', 'персонажа', 'персонажей'],
    badge: 'Marvel',
    accent: '#E63946',
    accent2: '#FFC400',
    characters: CHARACTERS,
    questions: QUESTIONS,
    categories: CATEGORIES,
  },
  portraits: PORTRAITS,
};
