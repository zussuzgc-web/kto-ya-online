import type { Brawler, ColorTag, Question, QuestionCategoryMeta } from '../game/types';
import { Eye, Eyes, INK, INK_STROKE, Sparkle, THIN_STROKE } from '../art/ink';
import type { PortraitMap, UniverseModule } from './types';

/* -------------------------------------------------------------------------- */
/*                                  Палитра                                   */
/* -------------------------------------------------------------------------- */

const SKIN = '#F2BE8C';
const SKIN_TAN = '#E3A26B';
const SKIN_PALE = '#FCE4D2';
const SKIN_BROWN = '#8A5A3C';

const BLACK = '#1B1D26';
const CHARCOAL = '#343A4A';
const SLATE = '#6F7C93';
const GREY = '#8E9BB0';
const SILVER = '#B8C4D6';
const WHITE = '#FFFDF5';
const ICE = '#EEF2F8';

const RED = '#E63946';
const RED_DARK = '#B92733';
const BLUE = '#2F6BFF';
const BLUE_DARK = '#1E4FD8';
const YELLOW = '#FFD23F';
const GOLD = '#FFC83D';
const GOLD_DARK = '#D99A00';
const ORANGE = '#FF8A1F';
const ORANGE_DARK = '#C85E00';
const GREEN = '#3DDC84';
const GREEN_DARK = '#1FA85C';
const LEAF = '#2FA84F';
const LIME = '#35AE4A';
const LIME_DARK = '#1F7A33';
const MINT = '#C8F7CE';
const PURPLE = '#8B5CF6';
const PURPLE_DARK = '#6D3FE0';
const PURPLE_LIGHT = '#B39BFF';
const BROWN = '#9C6B3F';

/* -------------------------------------------------------------------------- */
/*                                Персонажи                                   */
/* -------------------------------------------------------------------------- */

const characters: Brawler[] = [
  {
    id: 'dc-batman',
    name: 'Бэтмен',
    latin: 'Batman',
    artBg: '#FFC533',
    artAccent: '#2F6BFF',
    image: '/images/dc/dc-batman.jpg',
    meta: 'Герой · детектив',
    icon: 'scout',
    iconLabel: 'Детектив',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: true,
      armor: false,
      robot: false,
      mask: true,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: false,
      bat: true,
    },
    colors: ['black', 'yellow'],
  },
  {
    id: 'dc-superman',
    name: 'Супермен',
    latin: 'Superman',
    artBg: '#5B9DFF',
    artAccent: '#FFC533',
    image: '/images/dc/dc-superman.png',
    meta: 'Герой · пришелец',
    icon: 'hero',
    iconLabel: 'Герой',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: true,
      ring: false,
      female: false,
      flies: true,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: false,
      bat: false,
    },
    colors: ['blue', 'red', 'yellow'],
  },
  {
    id: 'dc-wonder-woman',
    name: 'Чудо-женщина',
    latin: 'Wonder Woman',
    artBg: '#FF8A6B',
    artAccent: '#FFC533',
    image: '/images/dc/dc-wonder-woman.webp',
    meta: 'Герой · амазонка',
    icon: 'warrior',
    iconLabel: 'Воин',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: false,
      ring: false,
      female: true,
      flies: true,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: true,
      robot: false,
      mask: false,
      cape: false,
      headwear: true,
      facialHair: false,
      bald: false,
      weapon: true,
      mad: false,
      bat: false,
    },
    colors: ['red', 'blue', 'yellow'],
  },
  {
    id: 'dc-joker',
    name: 'Джокер',
    latin: 'Joker',
    artBg: '#A77BFF',
    artAccent: '#3DDC84',
    image: '/images/dc/dc-joker.png',
    meta: 'Злодей · шут',
    icon: 'villain',
    iconLabel: 'Злодей',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: true,
      bat: false,
    },
    colors: ['green', 'purple', 'red'],
  },
  {
    id: 'dc-harley-quinn',
    name: 'Харли Квинн',
    latin: 'Harley Quinn',
    artBg: '#FF7EB6',
    artAccent: '#2F6BFF',
    image: '/images/dc/dc-harley-quinn.png',
    meta: 'Бунтарка · молот',
    icon: 'villain',
    iconLabel: 'Антигероиня',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      ring: false,
      female: true,
      blonde: true,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      mad: true,
      bat: false,
    },
    colors: ['red', 'blue', 'yellow'],
  },
  {
    id: 'dc-flash',
    name: 'Флэш',
    latin: 'The Flash',
    artBg: '#FFE45E',
    artAccent: '#E63946',
    image: '/images/dc/dc-flash.png',
    meta: 'Герой · скорость',
    icon: 'speedster',
    iconLabel: 'Скорость',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: true,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: false,
      bat: false,
    },
    colors: ['red', 'yellow'],
  },
  {
    id: 'dc-aquaman',
    name: 'Аквамен',
    latin: 'Aquaman',
    artBg: '#4FD1B5',
    artAccent: '#FFC533',
    image: '/images/dc/dc-aquaman.png',
    meta: 'Царь Атлантиды',
    icon: 'royal',
    iconLabel: 'Царство',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: true,
      bald: false,
      weapon: true,
      mad: false,
      bat: false,
    },
    colors: ['orange', 'green', 'yellow'],
  },
  {
    id: 'dc-zatanna',
    name: 'Затанна',
    latin: 'Zatanna',
    artBg: '#C4A1FF',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-zatanna.jpg',
    meta: 'Героиня · маг',
    icon: 'mage',
    iconLabel: 'Маг',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      ring: false,
      female: true,
      flies: false,
      superstrength: false,
      magic: true,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: true,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: false,
      bat: false,
    },
    colors: ['purple', 'black'],
  },
  {
    id: 'dc-lex-luthor',
    name: 'Лекс Лютор',
    latin: 'Lex Luthor',
    artBg: '#A6E84F',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-lex-luthor.png',
    meta: 'Злодей · гений',
    icon: 'tech',
    iconLabel: 'Гений',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: true,
      armor: true,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: true,
      weapon: false,
      mad: false,
      bat: false,
    },
    colors: ['green', 'purple'],
  },
  {
    id: 'dc-cyborg',
    name: 'Киборг',
    latin: 'Cyborg',
    artBg: '#8FD3FF',
    artAccent: '#E63946',
    image: '/images/dc/dc-cyborg.jpg',
    meta: 'Герой · киборг',
    icon: 'tech',
    iconLabel: 'Технологии',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: false,
      ring: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: true,
      armor: true,
      robot: true,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      mad: false,
      bat: false,
    },
    colors: ['white', 'red', 'blue'],
  },

  /* --------------------------- Новые 18 героев ---------------------------- */
  {
    id: 'dc-green-lantern',
    name: 'Зелёный Фонарь',
    latin: 'Green Lantern',
    artBg: '#2ECC71',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-green-lantern.webp',
    meta: 'Герой · кольцо',
    icon: 'cosmic',
    iconLabel: 'Страж',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: false,
      flies: true,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: true,
    },
    colors: ['green', 'black'],
  },
  {
    id: 'dc-martian-manhunter',
    name: 'Марсианский Охотник',
    latin: 'Martian Manhunter',
    artBg: '#FF9F43',
    artAccent: '#2F6BFF',
    image: '/images/dc/dc-martian-manhunter.webp',
    meta: 'Герой · марсианин',
    icon: 'cosmic',
    iconLabel: 'Марсианин',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: true,
      female: false,
      flies: true,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: true,
      weapon: false,
      ring: false,
    },
    colors: ['green', 'blue', 'red'],
  },
  {
    id: 'dc-green-arrow',
    name: 'Зелёная Стрела',
    latin: 'Green Arrow',
    artBg: '#9BE564',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-green-arrow.webp',
    meta: 'Герой · лучник',
    icon: 'scout',
    iconLabel: 'Лучник',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: true,
      facialHair: true,
      bald: false,
      weapon: true,
      ring: false,
    },
    colors: ['green'],
  },
  {
    id: 'dc-black-canary',
    name: 'Чёрная Канарейка',
    latin: 'Black Canary',
    artBg: '#5FD0FF',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-black-canary.webp',
    meta: 'Героиня · крик',
    icon: 'warrior',
    iconLabel: 'Крикунья',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: true,
      blonde: true,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['black', 'yellow', 'blue'],
  },
  {
    id: 'dc-nightwing',
    name: 'Найтвинг',
    latin: 'Nightwing',
    artBg: '#4F7BFF',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-nightwing.webp',
    meta: 'Герой · акробат',
    icon: 'scout',
    iconLabel: 'Акробат',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: false,
    },
    colors: ['black', 'blue'],
  },
  {
    id: 'dc-starfire',
    name: 'Старфайр',
    latin: 'Starfire',
    artBg: '#B07CFF',
    artAccent: '#FF9F1C',
    image: '/images/dc/dc-starfire.webp',
    meta: 'Героиня · огонь',
    icon: 'cosmic',
    iconLabel: 'Звезда',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: true,
      female: true,
      flies: true,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['orange', 'red', 'purple'],
  },
  {
    id: 'dc-supergirl',
    name: 'Супергёрл',
    latin: 'Supergirl',
    artBg: '#FF6B8B',
    artAccent: '#2F6BFF',
    image: '/images/dc/dc-supergirl.webp',
    meta: 'Кузина Супермена',
    icon: 'hero',
    iconLabel: 'Героиня',
    attrs: {
      hero: true,
      villain: false,
      human: false,
      alien: true,
      female: true,
      blonde: true,
      flies: true,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['blue', 'red', 'yellow'],
  },
  {
    id: 'dc-shazam',
    name: 'Шазам',
    latin: 'Shazam',
    artBg: '#FFD43B',
    artAccent: '#E63946',
    image: '/images/dc/dc-shazam.webp',
    meta: 'Герой · молния',
    icon: 'chosen',
    iconLabel: 'Избранник',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: false,
      flies: true,
      superstrength: true,
      magic: true,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['red', 'yellow', 'white'],
  },
  {
    id: 'dc-batgirl',
    name: 'Бэтгёрл',
    latin: 'Batgirl',
    artBg: '#E58CFF',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-batgirl.webp',
    meta: 'Героиня · хакерша',
    icon: 'tech',
    iconLabel: 'Хакерша',
    attrs: {
      hero: true,
      villain: false,
      human: true,
      alien: false,
      female: true,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: true,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['black', 'yellow', 'red'],
  },
  {
    id: 'dc-darkseid',
    name: 'Дарксайд',
    latin: 'Darkseid',
    artBg: '#FF5A3C',
    artAccent: '#7B3FF2',
    image: '/images/dc/dc-darkseid.webp',
    meta: 'Бог зла · тиран',
    icon: 'cosmic',
    iconLabel: 'Тиран',
    attrs: {
      hero: false,
      villain: true,
      human: false,
      alien: true,
      female: false,
      flies: false,
      superstrength: true,
      magic: false,
      speedster: false,
      tech: false,
      armor: true,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: true,
      weapon: false,
      ring: false,
    },
    colors: ['red', 'orange', 'black'],
  },
  {
    id: 'dc-deathstroke',
    name: 'Дэфстроук',
    latin: 'Deathstroke',
    artBg: '#38B6FF',
    artAccent: '#FF8A1F',
    image: '/images/dc/dc-deathstroke.webp',
    meta: 'Злодей · наёмник',
    icon: 'villain',
    iconLabel: 'Наёмник',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: true,
      robot: false,
      mask: true,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: false,
    },
    colors: ['orange', 'blue'],
  },
  {
    id: 'dc-scarecrow',
    name: 'Пугало',
    latin: 'Scarecrow',
    artBg: '#FFB84D',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-scarecrow.webp',
    meta: 'Злодей · страх',
    icon: 'villain',
    iconLabel: 'Кошмар',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: true,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['brown', 'black'],
  },
  {
    id: 'dc-two-face',
    name: 'Двуликий',
    latin: 'Two-Face',
    artBg: '#FF7A59',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-two-face.webp',
    meta: 'Злодей · монетка',
    icon: 'villain',
    iconLabel: 'Судья',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['orange', 'black', 'white'],
  },
  {
    id: 'dc-penguin',
    name: 'Пингвин',
    latin: 'Penguin',
    artBg: '#6FD6E8',
    artAccent: '#FFD43B',
    image: '/images/dc/dc-penguin.webp',
    meta: 'Злодей · зонт',
    icon: 'villain',
    iconLabel: 'Джентльмен',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: true,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: false,
    },
    colors: ['black', 'white'],
  },
  {
    id: 'dc-catwoman',
    name: 'Женщина-кошка',
    latin: 'Catwoman',
    artBg: '#FFD43B',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-catwoman.webp',
    meta: 'Воровка · хлыст',
    icon: 'scout',
    iconLabel: 'Воровка',
    attrs: {
      hero: false,
      villain: true,
      human: true,
      alien: false,
      female: true,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: true,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: false,
    },
    colors: ['purple', 'black'],
  },
  {
    id: 'dc-poison-ivy',
    name: 'Ядовитый Плющ',
    latin: 'Poison Ivy',
    artBg: '#FF8FB1',
    artAccent: '#2FA84F',
    image: '/images/dc/dc-poison-ivy.webp',
    meta: 'Злодейка · флора',
    icon: 'supernatural',
    iconLabel: 'Флора',
    attrs: {
      hero: false,
      villain: true,
      human: false,
      alien: false,
      female: true,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: false,
      ring: false,
    },
    colors: ['green', 'red', 'pink'],
  },
  {
    id: 'dc-brainiac',
    name: 'Брейниак',
    latin: 'Brainiac',
    artBg: '#5CE1E6',
    artAccent: '#FF5CA8',
    image: '/images/dc/dc-brainiac.webp',
    meta: 'Злодей · андроид',
    icon: 'robot',
    iconLabel: 'Андроид',
    attrs: {
      hero: false,
      villain: true,
      human: false,
      alien: true,
      female: false,
      flies: false,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: true,
      armor: true,
      robot: true,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: true,
      weapon: false,
      ring: false,
    },
    colors: ['green', 'pink', 'black'],
  },
  {
    id: 'dc-sinestro',
    name: 'Синестро',
    latin: 'Sinestro',
    artBg: '#FFE45E',
    artAccent: '#6D3FE0',
    image: '/images/dc/dc-sinestro.webp',
    meta: 'Злодей · кольцо',
    icon: 'cosmic',
    iconLabel: 'Диктатор',
    attrs: {
      hero: false,
      villain: true,
      human: false,
      alien: true,
      female: false,
      flies: true,
      superstrength: false,
      magic: false,
      speedster: false,
      tech: false,
      armor: false,
      robot: false,
      mask: false,
      cape: false,
      headwear: false,
      facialHair: false,
      bald: false,
      weapon: true,
      ring: true,
    },
    colors: ['yellow', 'black', 'purple'],
  },
];

/* -------------------------------------------------------------------------- */
/*                          Категории и вопросы                               */
/* -------------------------------------------------------------------------- */

const categories: QuestionCategoryMeta[] = [
  {
    id: 'side',
    label: 'Сторона',
    hint: 'Герои защищают людей, злодеи строят козни. Вспомни, на чьей стороне твой персонаж.',
    icon: 'shield',
  },
  {
    id: 'origin',
    label: 'Происхождение',
    hint: 'Кто персонаж по происхождению: землянин, пришелец с другой планеты или киборг? Смотри на способности и внешность.',
    icon: 'globe',
  },
  {
    id: 'powers',
    label: 'Силы',
    hint: 'Летает, колдует, разгоняется быстрее молнии или полагается на технологии? Смотри, что умеет персонаж.',
    icon: 'zap',
  },
  {
    id: 'look',
    label: 'Внешность',
    hint: 'Маска, плащ, шляпа, тиара, борода или лысина — всё это можно заметить на портрете.',
    icon: 'glasses',
  },
  {
    id: 'gear',
    label: 'Снаряжение',
    hint: 'Фирменные вещи героев и злодеев: лук, кольцо силы, меч, хлыст, молот, трезубец или зонт.',
    icon: 'swords',
  },
  {
    id: 'color',
    label: 'Цвета',
    hint: 'Считаем заметные цвета костюма, кожи, волос и аксессуаров, а не фона карточки.',
    icon: 'palette',
  },
];

const has = (key: string) => (b: Brawler) => b.attrs?.[key] === true;
const hasColor = (tag: ColorTag) => (b: Brawler) => b.colors?.includes(tag) ?? false;

const COLOR_QUESTIONS: { tag: ColorTag; label: string; adjective: string }[] = [
  { tag: 'red', label: 'Красный', adjective: 'красный' },
  { tag: 'blue', label: 'Синий', adjective: 'синий' },
  { tag: 'green', label: 'Зелёный', adjective: 'зелёный' },
  { tag: 'yellow', label: 'Жёлтый', adjective: 'жёлтый' },
  { tag: 'purple', label: 'Фиолетовый', adjective: 'фиолетовый' },
  { tag: 'orange', label: 'Оранжевый', adjective: 'оранжевый' },
  { tag: 'black', label: 'Чёрный', adjective: 'чёрный' },
  { tag: 'white', label: 'Белый', adjective: 'белый' },
  { tag: 'pink', label: 'Розовый', adjective: 'розовый' },
  { tag: 'brown', label: 'Коричневый', adjective: 'коричневый' },
];

const questions: Question[] = [
  /* -------------------------------- Сторона ------------------------------- */
  {
    id: 'dc-side-hero',
    category: 'side',
    label: 'Герой',
    text: 'Сражается ли персонаж на стороне добра?',
    predicate: has('hero'),
  },
  {
    id: 'dc-side-villain',
    category: 'side',
    label: 'Злодей',
    text: 'Твой персонаж — злодей?',
    predicate: has('villain'),
  },

  /* ----------------------------- Происхождение ---------------------------- */
  {
    id: 'dc-origin-human',
    category: 'origin',
    label: 'Человек',
    text: 'Твой персонаж — человек?',
    predicate: has('human'),
  },
  {
    id: 'dc-origin-alien',
    category: 'origin',
    label: 'Пришелец',
    text: 'Твой персонаж — пришелец с другой планеты?',
    predicate: has('alien'),
  },
  {
    id: 'dc-origin-robot',
    category: 'origin',
    label: 'Робот или киборг',
    text: 'Твой персонаж — робот или киборг?',
    predicate: has('robot'),
  },

  /* --------------------------------- Силы --------------------------------- */
  {
    id: 'dc-powers-flies',
    category: 'powers',
    label: 'Летает',
    text: 'Твой персонаж умеет летать?',
    predicate: has('flies'),
  },
  {
    id: 'dc-powers-superstrength',
    category: 'powers',
    label: 'Суперсила',
    text: 'Есть ли у персонажа суперсила — сверхчеловеческая сила?',
    predicate: has('superstrength'),
  },
  {
    id: 'dc-powers-magic',
    category: 'powers',
    label: 'Магия',
    text: 'Владеет ли персонаж магией?',
    predicate: has('magic'),
  },
  {
    id: 'dc-powers-speed',
    category: 'powers',
    label: 'Скорость',
    text: 'Обладает ли персонаж суперскоростью?',
    predicate: has('speedster'),
  },
  {
    id: 'dc-powers-tech',
    category: 'powers',
    label: 'Технологии',
    text: 'Помогают ли персонажу высокотехнологичные гаджеты и кибернетика?',
    predicate: has('tech'),
  },

  /* ------------------------------- Внешность ------------------------------ */
  {
    id: 'dc-look-female',
    category: 'look',
    label: 'Женщина',
    text: 'Твой персонаж — женщина?',
    predicate: has('female'),
  },
  {
    id: 'dc-look-mask',
    category: 'look',
    label: 'Маска',
    text: 'На лице у персонажа есть маска?',
    predicate: has('mask'),
  },
  {
    id: 'dc-look-cape',
    category: 'look',
    label: 'Плащ',
    text: 'Носит ли персонаж плащ?',
    predicate: has('cape'),
  },
  {
    id: 'dc-look-headwear',
    category: 'look',
    label: 'Головной убор',
    text: 'Есть ли на голове персонажа шляпа, капюшон, тиара или другой головной убор?',
    predicate: has('headwear'),
  },
  {
    id: 'dc-look-facial-hair',
    category: 'look',
    label: 'Борода или усы',
    text: 'У персонажа есть борода или усы?',
    predicate: has('facialHair'),
  },
  {
    id: 'dc-look-bald',
    category: 'look',
    label: 'Лысый',
    text: 'Твой персонаж лысый?',
    predicate: has('bald'),
  },
  {
    id: 'dc-look-blonde',
    category: 'look',
    label: 'Светлые волосы',
    text: 'У персонажа светлые волосы?',
    predicate: has('blonde'),
  },

  /* ------------------------------ Снаряжение ------------------------------ */
  {
    id: 'dc-gear-weapon',
    category: 'gear',
    label: 'Оружие',
    text: 'Сражается ли персонаж с помощью оружия или фирменного предмета — лука, кольца, меча, хлыста или молота?',
    predicate: has('weapon'),
  },
  {
    id: 'dc-gear-ring',
    category: 'gear',
    label: 'Кольцо силы',
    text: 'Носит ли персонаж кольцо силы?',
    predicate: has('ring'),
  },

  /* -------------------------------- Цвета --------------------------------- */
  ...COLOR_QUESTIONS.map<Question>(({ tag, label, adjective }) => ({
    id: `dc-color-${tag}`,
    category: 'color',
    label,
    text: `Есть ли в образе персонажа ${adjective} цвет?`,
    predicate: hasColor(tag),
  })),
];

/* -------------------------------------------------------------------------- */
/*                                 Портреты                                   */
/* -------------------------------------------------------------------------- */

const portraits: PortraitMap = {
  /* -------------------------------- Бэтмен -------------------------------- */
  'dc-batman': () => (
    <>
      {/* Плащ за спиной */}
      <path d="M10 164 C10 122 32 102 58 96 L102 96 C128 102 150 122 150 164 Z" fill={BLACK} {...INK_STROKE} />

      {/* Уши капюшона */}
      <path d="M55 60 L49 22 L72 42 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M105 60 L111 22 L88 42 Z" fill={BLACK} {...INK_STROKE} />

      {/* Шея */}
      <path d="M66 100 H94 V126 H66 Z" fill={BLACK} {...INK_STROKE} />

      {/* Серый бронекостюм */}
      <path d="M32 164 C32 136 48 120 68 114 L92 114 C112 120 128 136 128 164 Z" fill={SLATE} {...INK_STROKE} />
      <path d="M46 139 Q62 131 80 135 Q98 131 114 139" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />
      <path d="M52 164 C53 151 58 143 66 138 M108 164 C107 151 102 143 94 138" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />

      {/* Плащ на плечах */}
      <path d="M65 112 C48 118 34 134 28 164 L50 164 C52 143 60 128 73 120 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M95 112 C112 118 126 134 132 164 L110 164 C108 143 100 128 87 120 Z" fill={BLACK} {...INK_STROKE} />

      {/* Эмблема-бэтсигнал */}
      <ellipse cx="80" cy="143" rx="25" ry="13.5" fill={YELLOW} {...INK_STROKE} />
      <path
        d="M80 135 L84 139 C90 135 96 137 101 142 C96 142 93 144 91 148 L86 146 L84 150 L80 147 L76 150 L74 146 L69 148 C67 144 64 142 59 142 C64 137 70 135 76 139 Z"
        fill={BLACK}
      />

      {/* Капюшон */}
      <path d="M45 84 C45 56 58 40 80 40 C102 40 115 56 115 84 C115 106 101 124 80 126 C59 124 45 106 45 84 Z" fill={BLACK} {...INK_STROKE} />
      {/* Открытый подбородок */}
      <path d="M55 92 C62 98 70 100 80 100 C90 100 98 98 105 92 C103 109 94 123 80 125 C66 123 57 109 55 92 Z" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* Нос и суровый рот */}
      <path d="M79 99 L77 104 Q80 107 85 105" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M69 112 Q80 109 91 113" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M75 118 Q80 120 85 118" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />

      {/* Линзы и брови капюшона */}
      <path d="M57 82 L72 76 L74 86 L60 90 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M103 82 L88 76 L86 86 L100 90 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M55 74 Q63 71 73 75" fill="none" stroke={CHARCOAL} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M105 74 Q97 71 87 75" fill="none" stroke={CHARCOAL} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M80 66 L80 91" fill="none" stroke={CHARCOAL} strokeWidth={3.2} strokeLinecap="round" />
    </>
  ),

  /* ------------------------------- Супермен ------------------------------- */
  'dc-superman': () => (
    <>
      {/* Красный плащ */}
      <path d="M14 164 C12 124 30 102 54 94 L106 94 C130 102 148 124 146 164 Z" fill={RED} {...INK_STROKE} />
      <path d="M34 160 C36 138 44 122 56 112" fill="none" stroke={RED_DARK} strokeWidth={4} strokeLinecap="round" />
      <path d="M126 160 C124 138 116 122 104 112" fill="none" stroke={RED_DARK} strokeWidth={4} strokeLinecap="round" />

      {/* Шея */}
      <path d="M67 102 H93 V128 H67 Z" fill={SKIN} {...INK_STROKE} />

      {/* Синий костюм */}
      <path d="M30 164 C32 138 48 122 68 116 L92 116 C112 122 128 138 130 164 Z" fill={BLUE} {...INK_STROKE} />

      {/* Плащ на плечах */}
      <path d="M65 116 C50 120 36 136 30 164 L51 164 C53 144 61 131 74 123 Z" fill={RED} {...INK_STROKE} />
      <path d="M95 116 C110 120 124 136 130 164 L109 164 C107 144 99 131 86 123 Z" fill={RED} {...INK_STROKE} />

      {/* Эмблема «S» */}
      <path d="M62 127 L98 127 L101 136 C99 147 90 154 80 157 C70 154 61 147 59 136 Z" fill={YELLOW} {...INK_STROKE} />
      <path
        d="M90 133 C86 128 71 128 70 134 C69 140 78 141 83 141 C90 142 91 148 86 150 C80 152 70 151 67 147"
        fill="none"
        stroke={RED}
        strokeWidth={5.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Уши */}
      <ellipse cx="47" cy="86" rx="6" ry="9" fill={SKIN} {...INK_STROKE} />
      <ellipse cx="113" cy="86" rx="6" ry="9" fill={SKIN} {...INK_STROKE} />

      {/* Голова */}
      <path d="M49 77 C49 53 62 41 80 41 C98 41 111 53 111 77 C111 96 99 113 80 116 C61 113 49 96 49 77 Z" fill={SKIN} {...INK_STROKE} />

      {/* Чёрные волосы с завитком */}
      <path d="M47 80 C44 56 58 38 80 38 C102 38 116 55 113 80 C110 68 104 60 96 57 C88 64 68 64 58 56 C53 63 49 71 47 80 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M78 58 C72 62 70 72 76 76 C82 79 88 74 86 68 C84 72 79 71 79 66 C79 64 80 62 82 61 Z" fill={BLACK} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />

      {/* Лицо */}
      <path d="M64 70 Q71 67 77 71" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M96 70 Q89 67 83 71" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <Eyes cx={80} cy={81} gap={24} r={5.2} />
      <path d="M80 84 Q83 93 86 96 Q83 99 78 98" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M67 103 Q80 112 93 103" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M86 101 Q88 100 90 102" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M74 109 Q80 112 86 109" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),

  /* ----------------------------- Чудо-женщина ----------------------------- */
  'dc-wonder-woman': () => (
    <>
      {/* Длинные чёрные волосы */}
      <path d="M30 164 C18 126 30 84 50 64 L110 64 C130 84 142 126 130 164 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M41 118 C37 134 40 148 46 160 M119 118 C123 134 120 148 114 160" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />

      {/* Плечи */}
      <path d="M34 164 C34 142 50 128 68 122 L92 122 C110 128 126 142 126 164 Z" fill={SKIN_TAN} {...INK_STROKE} />

      {/* Шея */}
      <path d="M68 104 H92 V132 H68 Z" fill={SKIN_TAN} {...INK_STROKE} />

      {/* Синяя основа доспеха */}
      <path d="M38 164 C38 148 48 135 62 128 C68 125 74 132 80 135 C86 132 92 125 98 128 C112 135 122 148 122 164 Z" fill={BLUE} {...INK_STROKE} />

      {/* Красная нагрудная пластина */}
      <path d="M59 164 C59 150 64 141 70 136 C74 142 86 142 90 136 C96 141 101 150 101 164 Z" fill={RED} {...INK_STROKE} />

      {/* Золотой орёл-«W» */}
      <path d="M64 142 L72 151 L80 145 L88 151 L96 142" fill="none" stroke={INK} strokeWidth={9.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 142 L72 151 L80 145 L88 151 L96 142" fill="none" stroke={GOLD} strokeWidth={5.2} strokeLinecap="round" strokeLinejoin="round" />

      {/* Золотой пояс */}
      <path d="M38 156 Q80 152 122 156 L122 166 L38 166 Z" fill={GOLD} {...INK_STROKE} />

      {/* Голова */}
      <path d="M49 79 C49 55 62 43 80 43 C98 43 111 55 111 79 C111 98 99 113 80 116 C61 113 49 98 49 79 Z" fill="#EDB089" {...INK_STROKE} />

      {/* Чёлка и обрамляющие пряди */}
      <path d="M47 82 C43 56 58 39 80 39 C102 39 117 56 113 82 C110 69 102 62 93 59 C86 63 74 63 67 59 C58 62 50 69 47 82 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M50 77 C44 93 46 111 53 127 C59 111 54 95 58 81 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M110 77 C116 93 114 111 107 127 C101 111 106 95 102 81 Z" fill={BLACK} {...INK_STROKE} />

      {/* Тиара со звездой */}
      <path d="M51 71 C59 62 101 62 109 71 L107 78 C98 70 62 70 53 78 Z" fill={GOLD} {...INK_STROKE} />
      <path d="M80 62 L82.4 67 L88 67.6 L83.8 71.2 L85 76.8 L80 73.9 L75 76.8 L76.2 71.2 L72 67.6 L77.6 67 Z" fill={RED} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />

      {/* Лицо */}
      <path d="M62 71 Q69 67 76 71" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M98 71 Q91 67 84 71" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <Eyes cx={80} cy={82} gap={24} r={5.3} pupil={BLUE_DARK} />
      <path d="M62 79 L57 76 M98 79 L103 76" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M80 84 Q83 93 85 95 Q82 97 79 96" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 102 Q75 99 80 101 Q85 99 89 102 Q85 109 80 109 Q75 109 71 102 Z" fill={RED} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </>
  ),

  /* -------------------------------- Джокер -------------------------------- */
  'dc-joker': () => (
    <>
      {/* Фиолетовый костюм */}
      <path d="M18 164 C20 140 40 126 62 122 L98 122 C120 126 140 140 142 164 Z" fill={PURPLE} {...INK_STROKE} />

      {/* Зелёная рубашка */}
      <path d="M64 123 L96 123 L88 164 L72 164 Z" fill={GREEN} {...INK_STROKE} />

      {/* Тёмно-фиолетовые лацканы */}
      <path d="M64 122 L75 164 L54 164 C50 148 54 132 64 122 Z" fill={PURPLE_DARK} {...INK_STROKE} />
      <path d="M96 122 L85 164 L106 164 C110 148 106 132 96 122 Z" fill={PURPLE_DARK} {...INK_STROKE} />

      {/* Красная бабочка */}
      <path d="M80 134 L65 126 L65 142 Z" fill={RED} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M80 134 L95 126 L95 142 Z" fill={RED} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx="80" cy="134" r="4.6" fill={RED} stroke={INK} strokeWidth={3.5} />

      {/* Шея */}
      <path d="M68 104 H92 V132 H68 Z" fill="#F8F4E8" {...INK_STROKE} />

      {/* Уши */}
      <ellipse cx="46" cy="86" rx="6" ry="9" fill="#F8F4E8" {...INK_STROKE} />
      <ellipse cx="114" cy="86" rx="6" ry="9" fill="#F8F4E8" {...INK_STROKE} />

      {/* Белое лицо */}
      <path d="M47 78 C47 54 60 42 80 42 C100 42 113 54 113 78 C113 100 104 118 80 126 C56 118 47 100 47 78 Z" fill="#F8F4E8" {...INK_STROKE} />

      {/* Зелёные зачёсанные волосы */}
      <path d="M45 86 C38 58 54 32 80 32 C106 32 122 58 115 86 C113 74 108 64 99 57 C93 67 84 70 78 70 C72 70 65 67 61 57 C52 64 47 74 45 86 Z" fill={GREEN} {...INK_STROKE} />
      <path d="M60 44 C70 36 92 36 102 46" fill="none" stroke={GREEN_DARK} strokeWidth={4} strokeLinecap="round" />
      <path d="M74 58 C74 67 82 71 88 66" fill="none" stroke={GREEN_DARK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Брови и глаза */}
      <path d="M57 71 Q65 64 74 69" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M103 71 Q95 64 86 69" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <Eye cx={67} cy={82} r={6} pupil="#128A4C" look="right" />
      <Eye cx={93} cy={82} r={5.2} pupil="#128A4C" look="right" />

      {/* Нос */}
      <path d="M80 86 L75 99 Q80 103 86 99 Z" fill="#F8F4E8" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Фирменная улыбка */}
      <path d="M51 97 Q45 102 50 109 M109 97 Q115 102 110 109" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M53 102 C66 110 94 110 107 102 C104 116 93 126 80 126 C67 126 56 116 53 102 Z" fill={RED} {...INK_STROKE} />
      <path d="M61 106 C70 110 90 110 99 106 C96 115 88 119 80 119 C72 119 64 115 61 106 Z" fill={WHITE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M63 112 Q80 117 97 112 M70 108 L70 117 M80 109 L80 118.5 M90 108 L90 117" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),

  /* ------------------------------ Харли Квинн ----------------------------- */
  'dc-harley-quinn': () => (
    <>
      {/* Двухцветный костюм */}
      <path d="M22 164 C24 140 42 124 64 118 L80 121 L80 164 Z" fill={RED} {...INK_STROKE} />
      <path d="M138 164 C136 140 118 124 96 118 L80 121 L80 164 Z" fill={BLUE} {...INK_STROKE} />

      {/* Шея */}
      <path d="M68 102 H92 V130 H68 Z" fill={SKIN_PALE} {...INK_STROKE} />

      {/* Белый воротник-жабо */}
      <circle cx="60" cy="130" r="13" fill={WHITE} {...INK_STROKE} />
      <circle cx="100" cy="130" r="13" fill={WHITE} {...INK_STROKE} />
      <circle cx="80" cy="135" r="14" fill={WHITE} {...INK_STROKE} />

      {/* Хвостики: светлые волосы с красным и синим кончиками */}
      <path d="M50 70 C26 66 14 84 20 104 C24 114 32 120 40 120 C34 110 36 96 44 88 C48 82 52 80 56 80 Z" fill={YELLOW} {...INK_STROKE} />
      <path d="M20 100 C22 112 30 120 40 120 C42 114 39 108 34 104 C30 101 25 100 20 100 Z" fill={RED} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M110 70 C132 66 146 82 142 98 C138 108 130 112 122 112 C126 104 124 94 116 88 C112 82 108 80 104 80 Z" fill={YELLOW} {...INK_STROKE} />
      <path d="M142 94 C140 104 132 112 122 112 C120 106 123 101 128 97 C132 94 137 93 142 94 Z" fill={BLUE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* Голова */}
      <path d="M48 80 C48 56 62 44 80 44 C98 44 112 56 112 80 C112 100 98 117 80 120 C62 117 48 100 48 80 Z" fill={SKIN_PALE} {...INK_STROKE} />

      {/* Светлая чёлка */}
      <path d="M47 82 C44 58 60 40 80 40 C100 40 116 58 113 82 C110 70 102 62 92 59 C86 64 74 64 68 59 C58 62 50 70 47 82 Z" fill={YELLOW} {...INK_STROKE} />

      {/* Резинки-ромбики */}
      <path d="M46 66 L55 76 L46 86 L37 76 Z" fill={RED} {...THIN_STROKE} />
      <path d="M114 66 L123 76 L114 86 L105 76 Z" fill={BLUE} {...THIN_STROKE} />

      {/* Лицо */}
      <path d="M62 72 Q69 68 76 72" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M98 72 Q91 68 84 72" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <Eyes cx={80} cy={86} gap={26} r={6} pupil={BLUE_DARK} />
      <path d="M60 82 L55 79 M100 82 L105 79" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M80 89 Q82 95 85 97" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M67 101 Q80 104 93 101 Q89 114 80 114 Q71 114 67 101 Z" fill={RED} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M72 103 Q80 105 88 103 Q85 109 80 109 Q75 109 72 103 Z" fill={WHITE} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />

      {/* Молот в руке */}
      <path d="M131 144 L112 172" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M131 144 L112 172" fill="none" stroke={BROWN} strokeWidth={7} strokeLinecap="round" />
      <g transform="rotate(-18 133 140)">
        <rect x="109" y="125" width="46" height="30" rx="10" fill={RED} {...INK_STROKE} />
        <rect x="125" y="125" width="16" height="30" fill={BLUE} stroke={INK} strokeWidth={4} />
        <path d="M117 137 Q120 132 126 131" fill="none" stroke="#FF8A8A" strokeWidth={3.4} strokeLinecap="round" />
      </g>
    </>
  ),

  /* --------------------------------- Флэш --------------------------------- */
  'dc-flash': () => (
    <>
      {/* Красный костюм */}
      <path d="M24 164 C26 138 44 122 66 116 L94 116 C116 122 134 138 136 164 Z" fill={RED} {...INK_STROKE} />

      {/* Жёлтые молнии на плечах */}
      <path d="M56 122 L46 131 L53 132 L44 144" fill="none" stroke={YELLOW} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M104 122 L114 131 L107 132 L116 144" fill="none" stroke={YELLOW} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />

      {/* Эмблема-молния */}
      <circle cx="80" cy="141" r="16.5" fill={YELLOW} {...INK_STROKE} />
      <path d="M85 126.5 L69 144 L79 144 L74 156 L93 135.5 L82 135.5 Z" fill={RED} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Шея */}
      <path d="M66 104 H94 V124 H66 Z" fill={RED} {...INK_STROKE} />

      {/* Молнии-уши */}
      <path d="M46 80 L33 72 L39 83 L32 87 L46 91 Z" fill={YELLOW} {...THIN_STROKE} />
      <path d="M114 80 L127 72 L121 83 L128 87 L114 91 Z" fill={YELLOW} {...THIN_STROKE} />

      {/* Красный капюшон */}
      <path d="M45 82 C45 54 60 40 80 40 C100 40 115 54 115 82 C115 102 104 120 80 124 C56 120 45 102 45 82 Z" fill={RED} {...INK_STROKE} />
      <path d="M52 60 C58 49 68 44 80 44" fill="none" stroke="#FF7A7A" strokeWidth={4} strokeLinecap="round" />

      {/* Открытая нижняя часть лица */}
      <path d="M56 91 C63 98 71 100 80 100 C89 100 97 98 104 91 C103 108 94 122 80 124 C66 122 57 108 56 91 Z" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* Белые линзы */}
      <path d="M56 83 C61 74 72 75 76 83 C72 90 62 90 56 83 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M104 83 C99 74 88 75 84 83 C88 90 98 90 104 83 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />

      {/* Нос и улыбка */}
      <path d="M80 92 Q84 100 86 102 Q83 105 78 103" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M67 108 Q81 118 95 107" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M74 115 Q81 119 88 115" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* -------------------------------- Аквамен ------------------------------- */
  'dc-aquaman': () => (
    <>
      {/* Трезубец */}
      <rect x="131" y="100" width="9" height="70" fill={GOLD} {...INK_STROKE} />
      <path d="M135.5 96 C120 96 118 82 118 64 M135.5 96 C151 96 153 82 153 64 M135.5 102 L135.5 60" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M135.5 96 C120 96 118 82 118 64 M135.5 96 C151 96 153 82 153 64 M135.5 102 L135.5 60" fill="none" stroke={GOLD} strokeWidth={5.5} strokeLinecap="round" />
      <rect x="127" y="88" width="17" height="18" rx="5" fill={GOLD} {...INK_STROKE} />

      {/* Золотистые волосы за спиной */}
      <path d="M42 84 C34 64 50 40 80 40 C110 40 126 64 118 84 L124 128 C120 136 110 134 106 128 L54 128 C50 134 40 136 36 128 Z" fill={GOLD} {...INK_STROKE} />
      <path d="M47 110 C45 118 43 124 41 128 M113 110 C115 118 117 124 119 128" fill="none" stroke={GOLD_DARK} strokeWidth={3.5} strokeLinecap="round" />

      {/* Шея */}
      <path d="M68 104 H92 V130 H68 Z" fill={SKIN_TAN} {...INK_STROKE} />

      {/* Оранжевая чешуйчатая броня */}
      <path d="M26 164 C28 140 46 124 68 118 L92 118 C114 124 132 140 134 164 Z" fill={ORANGE} {...INK_STROKE} />

      {/* Зелёные рукава */}
      <path d="M25 164 C27 142 42 126 60 120 C55 134 53 148 55 164 Z" fill={LEAF} {...INK_STROKE} />
      <path d="M135 164 C133 142 118 126 100 120 C105 134 107 148 105 164 Z" fill={LEAF} {...INK_STROKE} />

      {/* Чешуйки */}
      <path
        d="M58 131 Q63 139 68 131 M68 131 Q73 139 78 131 M78 131 Q83 139 88 131 M88 131 Q93 139 98 131 M53 142 Q58 150 63 142 M63 142 Q68 150 73 142 M73 142 Q78 150 83 142 M83 142 Q88 150 93 142 M93 142 Q98 150 103 142 M53 153 Q58 161 63 153 M63 153 Q68 161 73 153 M73 153 Q78 161 83 153 M83 153 Q88 161 93 153 M93 153 Q98 161 103 153"
        fill="none"
        stroke={ORANGE_DARK}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Уши */}
      <ellipse cx="47" cy="86" rx="6" ry="9" fill={SKIN_TAN} {...INK_STROKE} />
      <ellipse cx="113" cy="86" rx="6" ry="9" fill={SKIN_TAN} {...INK_STROKE} />

      {/* Голова */}
      <path d="M49 78 C49 54 62 42 80 42 C98 42 111 54 111 78 C111 96 99 112 80 115 C61 112 49 96 49 78 Z" fill={SKIN_TAN} {...INK_STROKE} />

      {/* Золотистые волосы */}
      <path d="M46 84 C40 58 56 37 80 37 C104 37 120 58 114 84 C110 70 102 62 92 58 C84 64 70 66 58 60 C52 66 48 74 46 84 Z" fill={GOLD} {...INK_STROKE} />
      <path d="M58 50 C68 42 90 41 102 50" fill="none" stroke={GOLD_DARK} strokeWidth={4} strokeLinecap="round" />
      <path d="M66 60 C70 54 76 50 82 48" fill="none" stroke={GOLD_DARK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Лицо */}
      <path d="M61 72 Q68 68 76 72" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M99 72 Q92 68 84 72" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Eyes cx={80} cy={83} gap={24} r={5.2} />
      <path d="M80 86 Q84 93 86 96 Q82 99 77 97" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />

      {/* Борода */}
      <path d="M48 86 C50 110 62 130 80 134 C98 130 110 110 112 86 C106 102 96 110 80 112 C64 110 54 102 48 86 Z" fill={GOLD} {...INK_STROKE} />
      <path d="M66 120 C68 126 74 130 80 131 M94 120 C92 126 86 130 80 131" fill="none" stroke={GOLD_DARK} strokeWidth={3.5} strokeLinecap="round" />

      {/* Усы и рот */}
      <path d="M72 108 Q80 113 88 108" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M80 99 C74 96 66 98 62 105 C68 107 74 105 80 103 C86 105 92 107 98 105 C94 98 86 96 80 99 Z" fill={GOLD} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    </>
  ),

  /* -------------------------------- Затанна ------------------------------- */
  'dc-zatanna': () => (
    <>
      {/* Длинные чёрные волосы */}
      <path d="M34 164 C26 128 38 88 52 66 L108 66 C122 88 134 128 126 164 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M44 120 C40 136 42 150 48 160 M116 120 C120 136 118 150 112 160" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />

      {/* Шея */}
      <path d="M68 104 H92 V128 H68 Z" fill={SKIN_PALE} {...INK_STROKE} />

      {/* Чёрный фрак */}
      <path d="M22 164 C24 138 42 122 66 116 L94 116 C118 122 136 138 138 164 Z" fill={BLACK} {...INK_STROKE} />

      {/* Белая рубашка */}
      <path d="M63 118 L97 118 L100 164 L60 164 Z" fill={WHITE} {...INK_STROKE} />

      {/* Фиолетовые лацканы */}
      <path d="M63 117 L80 149 L69 164 L46 164 C48 140 54 124 63 117 Z" fill={PURPLE} {...INK_STROKE} />
      <path d="M97 117 L80 149 L91 164 L114 164 C112 140 106 124 97 117 Z" fill={PURPLE} {...INK_STROKE} />

      {/* Чёрная бабочка */}
      <path d="M80 131 L66 123 L66 139 Z" fill={BLACK} {...THIN_STROKE} />
      <path d="M80 131 L94 123 L94 139 Z" fill={BLACK} {...THIN_STROKE} />
      <circle cx="80" cy="131" r="4.5" fill={PURPLE} {...THIN_STROKE} />

      {/* Голова */}
      <path d="M49 80 C49 56 62 44 80 44 C98 44 111 56 111 80 C111 100 98 116 80 119 C62 116 49 100 49 80 Z" fill="#FBDDC4" {...INK_STROKE} />

      {/* Лицо */}
      <path d="M62 72 Q69 68 76 72" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M98 72 Q91 68 84 72" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <Eyes cx={80} cy={84} gap={24} r={5.3} pupil={PURPLE_DARK} />
      <path d="M62 81 L57 78 M98 81 L103 78" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M80 87 Q83 94 85 96 Q82 98 79 97" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 104 Q75 101 80 103 Q85 101 89 104 Q85 110 80 110 Q75 110 71 104 Z" fill={PURPLE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />

      {/* Пряди у лица */}
      <path d="M51 76 C45 92 47 110 54 126 C60 110 55 94 59 80 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M109 76 C115 92 113 110 106 126 C100 110 105 94 101 80 Z" fill={BLACK} {...INK_STROKE} />

      {/* Цилиндр */}
      <path d="M55 60 L51 24 C51 18 64 15 80 15 C96 15 109 18 109 24 L105 60 Z" fill={BLACK} {...INK_STROKE} />
      <path d="M53 45 C68 51 92 51 107 45 L105 59 C92 65 68 65 55 59 Z" fill={PURPLE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <ellipse cx="80" cy="64" rx="42" ry="9" fill={BLACK} {...INK_STROKE} />
      <path d="M60 27 C68 24 82 23 92 24" fill="none" stroke={CHARCOAL} strokeWidth={3.4} strokeLinecap="round" />

      {/* Волшебные искры */}
      <Sparkle x={24} y={98} size={8} fill={WHITE} />
      <Sparkle x={137} y={112} size={9} fill={WHITE} />
      <Sparkle x={131} y={86} size={6} fill={WHITE} />
    </>
  ),

  /* ------------------------------ Лекс Лютор ------------------------------ */
  'dc-lex-luthor': () => (
    <>
      {/* Зелёная броня */}
      <path d="M18 164 C20 142 38 126 62 121 L98 121 C122 126 140 142 142 164 Z" fill={LIME} {...INK_STROKE} />

      {/* Фиолетовые наплечники */}
      <path d="M7 164 C7 138 21 120 43 120 C55 120 61 130 59 146 L57 164 Z" fill={PURPLE} {...INK_STROKE} />
      <path d="M153 164 C153 138 139 120 117 120 C105 120 99 130 101 146 L103 164 Z" fill={PURPLE} {...INK_STROKE} />
      <path d="M19 142 C23 133 31 127 42 126 M141 142 C137 133 129 127 118 126" fill="none" stroke={PURPLE_LIGHT} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M9 150 C18 143 36 141 52 146 M151 150 C142 143 124 141 108 146" fill="none" stroke={PURPLE_DARK} strokeWidth={4} strokeLinecap="round" />
      <path d="M19 154 L19 165 M29 152 L29 165 M40 154 L40 165 M141 154 L141 165 M131 152 L131 165 M120 154 L120 165" fill="none" stroke={PURPLE_DARK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Шея */}
      <path d="M68 102 H92 V134 H68 Z" fill={SKIN} {...INK_STROKE} />

      {/* Фиолетовый воротник */}
      <path d="M58 121 C68 130 92 130 102 121 L106 133 C94 141 66 141 54 133 Z" fill={PURPLE} {...INK_STROKE} />

      {/* Швы и реактор на груди */}
      <path d="M64 132 C62 140 62 150 64 160 M96 132 C98 140 98 150 96 160" fill="none" stroke={LIME_DARK} strokeWidth={4} strokeLinecap="round" />
      <path d="M80 134 L92 146 L80 158 L68 146 Z" fill={PURPLE} {...INK_STROKE} />
      <path d="M80 141 L85 146 L80 151 L75 146 Z" fill={MINT} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />

      {/* Уши */}
      <ellipse cx="48" cy="90" rx="6" ry="9" fill={SKIN} {...INK_STROKE} />
      <ellipse cx="112" cy="90" rx="6" ry="9" fill={SKIN} {...INK_STROKE} />

      {/* Лысая голова */}
      <path d="M50 80 C50 55 62 42 80 42 C98 42 110 55 110 80 C110 99 98 114 80 117 C62 114 50 99 50 80 Z" fill={SKIN} {...INK_STROKE} />
      <path d="M61 60 C64 54 70 49 77 47" fill="none" stroke="#FFD9B8" strokeWidth={4.5} strokeLinecap="round" />

      {/* Лицо */}
      <path d="M59 74 L75 79 M101 74 L85 79" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <Eyes cx={80} cy={86} gap={24} r={5.2} squint={1} look="right" />
      <path d="M80 88 Q84 96 86 99 Q82 102 77 100" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 108 Q82 113 94 103" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M94 103 Q97 101 98 98" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </>
  ),

  /* -------------------------------- Киборг -------------------------------- */
  'dc-cyborg': () => (
    <>
      {/* Белая броня */}
      <path d="M14 164 C16 138 36 120 62 114 L98 114 C124 120 144 138 146 164 Z" fill={ICE} {...INK_STROKE} />

      {/* Серые наплечники */}
      <path d="M14 164 C15 141 29 123 51 114 C45 130 42 147 43 164 Z" fill={SILVER} {...INK_STROKE} />
      <path d="M146 164 C145 141 131 123 109 114 C115 130 118 147 117 164 Z" fill={SILVER} {...INK_STROKE} />

      {/* Синие вставки на плечах */}
      <path d="M25 137 L38 129 L41 137 L29 145 Z" fill={BLUE} {...THIN_STROKE} />
      <path d="M135 137 L122 129 L119 137 L131 145 Z" fill={BLUE} {...THIN_STROKE} />

      {/* Металлическая шея */}
      <path d="M66 104 H94 V134 H66 Z" fill={GREY} {...INK_STROKE} />

      {/* Синий воротник */}
      <path d="M58 119 C68 128 92 128 102 119 L107 131 C93 140 67 140 53 131 Z" fill={BLUE} {...INK_STROKE} />

      {/* Грудной реактор */}
      <path d="M58 144 L67 147 L65 155 L56 152 Z" fill={BLUE} {...THIN_STROKE} />
      <path d="M102 144 L93 147 L95 155 L104 152 Z" fill={BLUE} {...THIN_STROKE} />
      <circle cx="80" cy="149" r="10.5" fill={RED} {...INK_STROKE} />
      <path d="M75 146 Q78 143 82 143" fill="none" stroke={WHITE} strokeWidth={3.2} strokeLinecap="round" />

      {/* Человеческое ухо */}
      <ellipse cx="47" cy="90" rx="6" ry="9" fill={SKIN_BROWN} {...INK_STROKE} />

      {/* Голова: человеческая половина */}
      <path d="M48 80 C48 54 62 42 80 42 C98 42 112 54 112 80 C112 100 100 120 80 123 C60 120 48 100 48 80 Z" fill={SKIN_BROWN} {...INK_STROKE} />

      {/* Металлическая половина с зубчатым швом */}
      <path
        d="M80 42 C98 42 112 54 112 80 C112 100 100 120 80 123 L80 113 L86 105 L81 95 L86 85 L81 75 L86 65 L81 55 Z"
        fill={SILVER}
        {...INK_STROKE}
      />
      <path d="M90 52 L99 60" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <circle cx="101" cy="65" r="2.4" fill={GREY} stroke={INK} strokeWidth={2} />
      <circle cx="102" cy="101" r="2.4" fill={GREY} stroke={INK} strokeWidth={2} />

      {/* Красный визор */}
      <path d="M85 79 L105 75 L107 87 L87 91 Z" fill={RED} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M90 82.5 L97 81" fill="none" stroke={WHITE} strokeWidth={2.6} strokeLinecap="round" />

      {/* Человеческий глаз и бровь */}
      <path d="M57 76 L73 74" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <Eye cx={66} cy={86} r={5.3} look="right" />

      {/* Нос и рот */}
      <path d="M77 95 Q80 101 86 100" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M68 108 Q80 114 92 107" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />

      {/* Металлический сенсор вместо уха */}
      <circle cx="113" cy="90" r="9" fill={SILVER} {...INK_STROKE} />
      <circle cx="113" cy="90" r="4" fill={BLUE} stroke={INK} strokeWidth={2.5} />
    </>
  ),
};

/* -------------------------------------------------------------------------- */
/*                                  Модуль                                    */
/* -------------------------------------------------------------------------- */

export const dcModule: UniverseModule = {
  universe: {
    id: 'dc',
    name: 'DC',
    tagline: 'Супергерои и злодеи DC',
    description:
      'Двадцать восемь легенд DC — от тёмного рыцаря Готэма и Зелёных Фонарей до богов Апоколипса. Задавай вопросы, вычёркивай лишних и выясни, кто прячется за маской: герой, злодей или кто-то посередине!',
    meta: '28 персонажей · DC',
    unit: ['персонаж', 'персонажа', 'персонажей'],
    badge: 'DC',
    accent: '#2F80ED',
    accent2: '#FFC400',
    characters,
    questions,
    categories,
  },
  portraits,
};
