import { INK, INK_STROKE, THIN_STROKE, Eye, Eyes, Blush, Sparkle } from '../art/ink';
import type { Brawler, ColorTag, Question, QuestionCategoryMeta } from '../game/types';
import type { PortraitMap, UniverseModule } from './types';

/* ══════════════════════════════════════════════════════════════════════════
   ПЕРСОНАЖИ
   ══════════════════════════════════════════════════════════════════════════ */

const hpCharacters: Brawler[] = [
  {
    id: 'hp-harry',
    name: 'Гарри Поттер',
    latin: 'Harry Potter',
    artBg: '#F2B950',
    artAccent: '#D6453D',
    image: '/images/harry-potter/hp-harry.jpg',
    meta: 'Гриффиндор · маг',
    icon: 'hero',
    iconLabel: 'Волшебник',
    colors: ['red', 'yellow'],
    attrs: {
      female: false,
      male: true,
      student: true,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: true,
      eyewear: true,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'dark',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-hermione',
    name: 'Гермиона Грейнджер',
    latin: 'Hermione Granger',
    artBg: '#F3C48F',
    artAccent: '#B93A3A',
    image: '/images/harry-potter/hp-hermione.jpg',
    meta: 'Гриффиндор · маг',
    icon: 'mage',
    iconLabel: 'Волшебница',
    colors: ['red', 'yellow'],
    attrs: {
      female: true,
      male: false,
      student: true,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-dumbledore',
    name: 'Альбус Дамблдор',
    latin: 'Albus Dumbledore',
    artBg: '#C7B0F2',
    artAccent: '#F5B83D',
    image: '/images/harry-potter/hp-dumbledore.jpg',
    meta: 'Директор · маг',
    icon: 'royal',
    iconLabel: 'Волшебник',
    colors: ['purple', 'yellow'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: true,
      eyewear: true,
      beard: true,
      hat: true,
      hood: false,
      headwear: true,
      lightHair: false,
      redHair: false,
      hair: 'silver',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: true,
    },
  },
  {
    id: 'hp-snape',
    name: 'Северус Снегг',
    latin: 'Severus Snape',
    artBg: '#A9CDB3',
    artAccent: '#1E5A47',
    image: '/images/harry-potter/hp-snape.jpg',
    meta: 'Слизерин · маг',
    icon: 'mage',
    iconLabel: 'Волшебник',
    colors: ['black', 'green'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'black',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: false,
    },
  },
  {
    id: 'hp-ron',
    name: 'Рон Уизли',
    latin: 'Ron Weasley',
    artBg: '#F5A56F',
    artAccent: '#D24B32',
    image: '/images/harry-potter/hp-ron.jpg',
    meta: 'Гриффиндор · маг',
    icon: 'scout',
    iconLabel: 'Волшебник',
    colors: ['red', 'yellow'],
    attrs: {
      female: false,
      male: true,
      student: true,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: true,
      hair: 'red',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-voldemort',
    name: 'Волан-де-Морт',
    latin: 'Lord Voldemort',
    artBg: '#AFC5BA',
    artAccent: '#274C3C',
    image: '/images/harry-potter/hp-voldemort.jpg',
    meta: 'Тёмный маг',
    icon: 'villain',
    iconLabel: 'Тёмный маг',
    colors: ['black', 'green'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: true,
      headwear: true,
      lightHair: false,
      redHair: false,
      hair: 'none',
      dark: true,
      villain: true,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-draco',
    name: 'Драко Малфой',
    latin: 'Draco Malfoy',
    artBg: '#C5D6E0',
    artAccent: '#2C7A62',
    image: '/images/harry-potter/hp-draco.jpg',
    meta: 'Слизерин · ученик',
    icon: 'royal',
    iconLabel: 'Волшебник',
    colors: ['green', 'white'],
    attrs: {
      female: false,
      male: true,
      student: true,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: true,
      redHair: false,
      hair: 'platinum',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-hagrid',
    name: 'Рубеус Хагрид',
    latin: 'Rubeus Hagrid',
    artBg: '#D4AE88',
    artAccent: '#7A5236',
    image: '/images/harry-potter/hp-hagrid.jpg',
    meta: 'Полувеликан',
    icon: 'creature',
    iconLabel: 'Великан',
    colors: ['brown'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: false,
      wand: false,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: true,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: true,
      mentor: true,
      elder: false,
    },
  },
  {
    id: 'hp-dobby',
    name: 'Добби',
    latin: 'Dobby',
    artBg: '#EAD8B7',
    artAccent: '#64856B',
    image: '/images/harry-potter/hp-dobby.jpg',
    meta: 'Домовой эльф',
    icon: 'creature',
    iconLabel: 'Эльф',
    colors: ['green'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: false,
      wand: false,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'none',
      dark: false,
      villain: false,
      elf: true,
      creature: true,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-luna',
    name: 'Полумна Лавгуд',
    latin: 'Luna Lovegood',
    artBg: '#B9C9F2',
    artAccent: '#E9B949',
    image: '/images/harry-potter/hp-luna.jpg',
    meta: 'Когтевран · маг',
    icon: 'scout',
    iconLabel: 'Волшебница',
    colors: ['blue', 'yellow'],
    attrs: {
      female: true,
      male: false,
      student: true,
      magic: true,
      wand: true,
      house: 'ravenclaw',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: true,
      redHair: false,
      hair: 'blonde',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },

  /* ------------------------- Новые 18 персонажей ------------------------- */
  {
    id: 'hp-sirius',
    name: 'Сириус Блэк',
    latin: 'Sirius Black',
    artBg: '#B89B72',
    artAccent: '#3F3A36',
    image: '/images/harry-potter/hp-sirius.jpg',
    meta: 'Крёстный Гарри',
    icon: 'warrior',
    iconLabel: 'Волшебник',
    colors: ['brown'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: true,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-lupin',
    name: 'Римус Люпин',
    latin: 'Remus Lupin',
    artBg: '#A8906E',
    artAccent: '#5A614B',
    image: '/images/harry-potter/hp-lupin.jpg',
    meta: 'Оборотень · маг',
    icon: 'mage',
    iconLabel: 'Волшебник',
    colors: ['brown'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: false,
    },
  },
  {
    id: 'hp-mcgonagall',
    name: 'Минерва Макгонагалл',
    latin: 'Minerva McGonagall',
    artBg: '#B9A7D6',
    artAccent: '#2E7D5B',
    image: '/images/harry-potter/hp-mcgonagall.jpg',
    meta: 'Профессор · маг',
    icon: 'mage',
    iconLabel: 'Волшебница',
    colors: ['black'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: true,
      hood: false,
      headwear: true,
      lightHair: false,
      redHair: false,
      hair: 'grey',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: true,
    },
  },
  {
    id: 'hp-neville',
    name: 'Невилл Долгопупс',
    latin: 'Neville Longbottom',
    artBg: '#9CB07A',
    artAccent: '#6B4F2A',
    image: '/images/harry-potter/hp-neville.jpg',
    meta: 'Гриффиндор · маг',
    icon: 'hero',
    iconLabel: 'Волшебник',
    colors: ['brown'],
    attrs: {
      female: false,
      male: true,
      student: true,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-ginny',
    name: 'Джинни Уизли',
    latin: 'Ginny Weasley',
    artBg: '#E9A07A',
    artAccent: '#B83A2E',
    image: '/images/harry-potter/hp-ginny.jpg',
    meta: 'Гриффиндор · маг',
    icon: 'scout',
    iconLabel: 'Волшебница',
    colors: ['red', 'black'],
    attrs: {
      female: true,
      male: false,
      student: true,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: true,
      hair: 'red',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-bellatrix',
    name: 'Беллатриса Лестрейндж',
    latin: 'Bellatrix Lestrange',
    artBg: '#7B6C8F',
    artAccent: '#1D1D24',
    image: '/images/harry-potter/hp-bellatrix.jpg',
    meta: 'Тёмная ведьма',
    icon: 'villain',
    iconLabel: 'Злодей',
    colors: ['black'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'black',
      dark: true,
      villain: true,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-lucius',
    name: 'Люциус Малфой',
    latin: 'Lucius Malfoy',
    artBg: '#B7BEC8',
    artAccent: '#1F1F24',
    image: '/images/harry-potter/hp-lucius.jpg',
    meta: 'Аристократ · маг',
    icon: 'royal',
    iconLabel: 'Тёмный маг',
    colors: ['black'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: true,
      redHair: false,
      hair: 'platinum',
      dark: true,
      villain: true,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-pettigrew',
    name: 'Питер Петтигрю',
    latin: 'Peter Pettigrew',
    artBg: '#9A8A78',
    artAccent: '#4A4038',
    image: '/images/harry-potter/hp-pettigrew.jpg',
    meta: 'Предатель · маг',
    icon: 'villain',
    iconLabel: 'Злодей',
    colors: ['black'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'gryffindor',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: true,
      villain: true,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-moody',
    name: 'Аластор Грюм',
    latin: 'Alastor Moody',
    artBg: '#7C8B7A',
    artAccent: '#5A4632',
    image: '/images/harry-potter/hp-moody.jpg',
    meta: 'Грозный Глаз',
    icon: 'warrior',
    iconLabel: 'Волшебник',
    colors: ['brown'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'grey',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: false,
    },
  },
  {
    id: 'hp-umbridge',
    name: 'Долорес Амбридж',
    latin: 'Dolores Umbridge',
    artBg: '#F2A7C2',
    artAccent: '#C94C7C',
    image: '/images/harry-potter/hp-umbridge.jpg',
    meta: 'Профессор · маг',
    icon: 'villain',
    iconLabel: 'Злодей',
    colors: ['pink'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: true,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: true,
      elder: false,
    },
  },
  {
    id: 'hp-cedric',
    name: 'Седрик Диггори',
    latin: 'Cedric Diggory',
    artBg: '#E7C35A',
    artAccent: '#2E2A28',
    image: '/images/harry-potter/hp-cedric.jpg',
    meta: 'Пуффендуй · маг',
    icon: 'hero',
    iconLabel: 'Волшебник',
    colors: ['yellow'],
    attrs: {
      female: false,
      male: true,
      student: true,
      magic: true,
      wand: true,
      house: 'hufflepuff',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-fleur',
    name: 'Флёр Делакур',
    latin: 'Fleur Delacour',
    artBg: '#C9D6E8',
    artAccent: '#8E7CC3',
    image: '/images/harry-potter/hp-fleur.jpg',
    meta: 'Шармбатон · маг',
    icon: 'mage',
    iconLabel: 'Волшебница',
    colors: ['white'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: true,
      redHair: false,
      hair: 'blonde',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-krum',
    name: 'Виктор Крам',
    latin: 'Viktor Krum',
    artBg: '#B55A4A',
    artAccent: '#3E2A24',
    image: '/images/harry-potter/hp-krum.jpg',
    meta: 'Дурмстранг',
    icon: 'scout',
    iconLabel: 'Волшебник',
    colors: ['red'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-cho',
    name: 'Чжоу Чанг',
    latin: 'Cho Chang',
    artBg: '#7A8FC7',
    artAccent: '#C9A05A',
    image: '/images/harry-potter/hp-cho.jpg',
    meta: 'Когтевран · маг',
    icon: 'scout',
    iconLabel: 'Волшебница',
    colors: ['blue'],
    attrs: {
      female: true,
      male: false,
      student: true,
      magic: true,
      wand: true,
      house: 'ravenclaw',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'black',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-tonks',
    name: 'Нимфадора Тонкс',
    latin: 'Nymphadora Tonks',
    artBg: '#D48CC7',
    artAccent: '#2F2A38',
    image: '/images/harry-potter/hp-tonks.jpg',
    meta: 'Аврор · маг',
    icon: 'warrior',
    iconLabel: 'Волшебница',
    colors: ['pink', 'black'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'hufflepuff',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'pink',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-narcissa',
    name: 'Нарцисса Малфой',
    latin: 'Narcissa Malfoy',
    artBg: '#A6B5B0',
    artAccent: '#1F2A26',
    image: '/images/harry-potter/hp-narcissa.jpg',
    meta: 'Леди Малфой',
    icon: 'royal',
    iconLabel: 'Волшебница',
    colors: ['black'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'slytherin',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: true,
      redHair: false,
      hair: 'blonde',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-kingsley',
    name: 'Кингсли Бруствер',
    latin: 'Kingsley Shacklebolt',
    artBg: '#5D77B5',
    artAccent: '#D9A441',
    image: '/images/harry-potter/hp-kingsley.jpg',
    meta: 'Министр магии',
    icon: 'royal',
    iconLabel: 'Волшебник',
    colors: ['blue'],
    attrs: {
      female: false,
      male: true,
      student: false,
      magic: true,
      wand: true,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: true,
      hood: false,
      headwear: true,
      lightHair: false,
      redHair: false,
      hair: 'bald',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: false,
      mentor: false,
      elder: false,
    },
  },
  {
    id: 'hp-maxime',
    name: 'Олимпия Максим',
    latin: 'Olympe Maxime',
    artBg: '#C98B6B',
    artAccent: '#7A2E2E',
    image: '/images/harry-potter/hp-maxime.jpg',
    meta: 'Полувеликанша',
    icon: 'creature',
    iconLabel: 'Великан',
    colors: ['red'],
    attrs: {
      female: true,
      male: false,
      student: false,
      magic: true,
      wand: true,
      house: 'none',
      glasses: false,
      eyewear: false,
      beard: false,
      hat: false,
      hood: false,
      headwear: false,
      lightHair: false,
      redHair: false,
      hair: 'brown',
      dark: false,
      villain: false,
      elf: false,
      creature: false,
      halfGiant: true,
      mentor: true,
      elder: false,
    },
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   ВОПРОСЫ
   ══════════════════════════════════════════════════════════════════════════ */

const hpCategories: QuestionCategoryMeta[] = [
  {
    id: 'hp-who',
    label: 'Кто это',
    hint: 'Пол, учёба в Хогвартсе, преподавание и природа персонажа: человек, эльф или великан.',
    icon: 'users',
  },
  {
    id: 'hp-house',
    label: 'Факультет',
    hint: 'Четыре факультета Хогвартса. Смотрим на герб, галстук, шарф или мантию персонажа.',
    icon: 'shield',
  },
  {
    id: 'hp-look',
    label: 'Внешность',
    hint: 'Очки, борода, шляпа и цвет волос — всё это видно на портрете.',
    icon: 'glasses',
  },
  {
    id: 'hp-magic',
    label: 'Магия и цвета',
    hint: 'Волшебная палочка, тёмная магия и самые заметные цвета в образе персонажа.',
    icon: 'palette',
  },
];

const hasAttr = (b: Brawler, key: string): boolean => b.attrs?.[key] === true;

const hasHouse = (b: Brawler, house: string): boolean => b.attrs?.house === house;

const hasColor = (b: Brawler, color: ColorTag): boolean => b.colors?.includes(color) ?? false;

const COLOR_QUESTIONS: { tag: ColorTag; label: string; adjective: string }[] = [
  { tag: 'red', label: 'Красный', adjective: 'красный' },
  { tag: 'green', label: 'Зелёный', adjective: 'зелёный' },
  { tag: 'yellow', label: 'Жёлтый', adjective: 'жёлтый' },
  { tag: 'blue', label: 'Синий', adjective: 'синий' },
  { tag: 'purple', label: 'Фиолетовый', adjective: 'фиолетовый' },
  { tag: 'pink', label: 'Розовый', adjective: 'розовый' },
  { tag: 'black', label: 'Чёрный', adjective: 'чёрный' },
];

const hpQuestions: Question[] = [
  /* ------------------------------- Кто это ------------------------------- */
  {
    id: 'hp-who-female',
    category: 'hp-who',
    label: 'Женщина',
    text: 'Твой персонаж — женщина?',
    predicate: (b) => hasAttr(b, 'female'),
  },
  {
    id: 'hp-who-student',
    category: 'hp-who',
    label: 'Ученик',
    text: 'Твой персонаж учится в Хогвартсе?',
    predicate: (b) => hasAttr(b, 'student'),
  },
  {
    id: 'hp-who-teacher',
    category: 'hp-who',
    label: 'Преподаватель',
    text: 'Твой персонаж — преподаватель или директор школы?',
    predicate: (b) => hasAttr(b, 'mentor'),
  },
  {
    id: 'hp-who-wizard',
    category: 'hp-who',
    label: 'Волшебник',
    text: 'Твой персонаж — волшебник или волшебница?',
    predicate: (b) => hasAttr(b, 'magic'),
  },
  {
    id: 'hp-who-nonhuman',
    category: 'hp-who',
    label: 'Не человек',
    text: 'Твой персонаж — не человек (эльф или великан)?',
    predicate: (b) => hasAttr(b, 'elf') || hasAttr(b, 'creature') || hasAttr(b, 'halfGiant'),
  },
  {
    id: 'hp-who-villain',
    category: 'hp-who',
    label: 'Злодей',
    text: 'Твой персонаж — злодей?',
    predicate: (b) => hasAttr(b, 'villain'),
  },

  /* ------------------------------- Факультет ------------------------------ */
  {
    id: 'hp-house-gryffindor',
    category: 'hp-house',
    label: 'Гриффиндор',
    text: 'Твой персонаж из Гриффиндора?',
    predicate: (b) => hasHouse(b, 'gryffindor'),
  },
  {
    id: 'hp-house-slytherin',
    category: 'hp-house',
    label: 'Слизерин',
    text: 'Твой персонаж из Слизерина?',
    predicate: (b) => hasHouse(b, 'slytherin'),
  },
  {
    id: 'hp-house-ravenclaw',
    category: 'hp-house',
    label: 'Когтевран',
    text: 'Твой персонаж из Когтеврана?',
    predicate: (b) => hasHouse(b, 'ravenclaw'),
  },
  {
    id: 'hp-house-hufflepuff',
    category: 'hp-house',
    label: 'Пуффендуй',
    text: 'Твой персонаж из Пуффендуя?',
    predicate: (b) => hasHouse(b, 'hufflepuff'),
  },

  /* ------------------------------- Внешность ------------------------------ */
  {
    id: 'hp-look-glasses',
    category: 'hp-look',
    label: 'Очки',
    text: 'Твой персонаж носит очки?',
    predicate: (b) => hasAttr(b, 'glasses'),
  },
  {
    id: 'hp-look-beard',
    category: 'hp-look',
    label: 'Борода',
    text: 'У твоего персонажа есть борода?',
    predicate: (b) => hasAttr(b, 'beard'),
  },
  {
    id: 'hp-look-hat',
    category: 'hp-look',
    label: 'Шляпа',
    text: 'Твой персонаж носит шляпу или шапку?',
    predicate: (b) => hasAttr(b, 'hat'),
  },
  {
    id: 'hp-look-light-hair',
    category: 'hp-look',
    label: 'Светлые волосы',
    text: 'У твоего персонажа светлые волосы?',
    predicate: (b) => hasAttr(b, 'lightHair'),
  },
  {
    id: 'hp-look-red-hair',
    category: 'hp-look',
    label: 'Рыжие волосы',
    text: 'У твоего персонажа рыжие волосы?',
    predicate: (b) => hasAttr(b, 'redHair'),
  },

  /* ---------------------------- Магия и цвета ----------------------------- */
  {
    id: 'hp-magic-wand',
    category: 'hp-magic',
    label: 'Палочка',
    text: 'У твоего персонажа есть волшебная палочка?',
    predicate: (b) => hasAttr(b, 'wand'),
  },
  {
    id: 'hp-magic-dark',
    category: 'hp-magic',
    label: 'Тёмная магия',
    text: 'Твой персонаж владеет тёмной магией?',
    predicate: (b) => hasAttr(b, 'dark'),
  },
  ...COLOR_QUESTIONS.map<Question>(({ tag, label, adjective }) => ({
    id: `hp-color-${tag}`,
    category: 'hp-magic',
    label,
    text: `В образе твоего персонажа есть ${adjective} цвет?`,
    predicate: (b) => hasColor(b, tag),
  })),
];

/* ══════════════════════════════════════════════════════════════════════════
   ПОРТРЕТЫ
   ══════════════════════════════════════════════════════════════════════════ */

interface WandProps {
  x: number;
  y: number;
  angle: number;
  wood: string;
  spark?: string;
  length?: number;
}

/** Волшебная палочка в руке: рисуется до кисти и рукава. */
function Wand({ x, y, angle, wood, spark = '#FFFDF5', length = 42 }: WandProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 4 L0 ${-length}`} fill="none" stroke={INK} strokeWidth={9.5} strokeLinecap="round" />
      <path d={`M0 4 L0 ${-length}`} fill="none" stroke={wood} strokeWidth={4.6} strokeLinecap="round" />
      <path
        d={`M-2.4 ${-length + 8} L2.4 ${-length + 8}`}
        fill="none"
        stroke={wood}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Sparkle x={0} y={-length - 7} size={7} fill={spark} stroke={INK} />
    </g>
  );
}

const hpPortraits: PortraitMap = {
  // ─────────────────────────────────────────────────────────────────────────
  // ГАРРИ ПОТТЕР — взъерошенные чёрные волосы, круглые очки, шрам-молния,
  // красно-золотой шарф Гриффиндора и волшебная палочка.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-harry': () => (
    <>
      {/* Тёмная мантия */}
      <path
        d="M80 122 C58 122 34 133 22 151 C17 158 15 167 13 176 L147 176 C145 167 143 158 138 151 C126 133 102 122 80 122 Z"
        fill="#35313A"
        {...INK_STROKE}
      />
      {/* Красно-золотая вставка на груди */}
      <path d="M65 129 L80 154 L95 129 L101 136 L80 169 L59 136 Z" fill="#C93A32" {...THIN_STROKE} />
      <path d="M60 137 C57 145 55 153 54 161" fill="none" stroke="#FFC83D" strokeWidth={4} strokeLinecap="round" />
      <path d="M100 137 C103 145 105 153 106 161" fill="none" stroke="#FFC83D" strokeWidth={4} strokeLinecap="round" />

      {/* Шея */}
      <path d="M67 102 L67 122 C72 128 88 128 93 122 L93 102 Z" fill="#F5C9A2" {...INK_STROKE} />

      {/* Свисающий конец шарфа */}
      <path d="M57 122 C52 134 49 148 51 161 L69 161 C67 148 69 135 73 125 Z" fill="#D93A32" {...INK_STROKE} />
      <path d="M50 146 C55 149 61 150 67 149 L68 156 C62 157 56 156 51 153 Z" fill="#FFC83D" {...THIN_STROKE} />

      {/* Шарф вокруг шеи */}
      <path
        d="M46 108 C57 123 103 123 114 108 L116 125 C104 141 56 141 44 125 Z"
        fill="#D93A32"
        {...INK_STROKE}
      />
      <path d="M49 117 C51 121 54 125 58 128 L55 134 C50 131 47 126 46 121 Z" fill="#FFC83D" {...THIN_STROKE} />
      <path d="M70 126 C76 128 84 128 90 126 L91 134 C84 137 76 137 69 134 Z" fill="#FFC83D" {...THIN_STROKE} />
      <path d="M102 128 C106 125 109 121 111 116 L114 121 C112 127 108 132 104 135 Z" fill="#FFC83D" {...THIN_STROKE} />

      {/* Палочка в правой руке */}
      <Wand x={132} y={139} angle={13} wood="#6B4630" spark="#FFE27A" />
      <path d="M121 149 C126 141 136 140 143 146 L148 168 L122 168 Z" fill="#35313A" {...INK_STROKE} />
      <circle cx="132" cy="139" r="7" fill="#F5C9A2" {...INK_STROKE} />
      <path d="M128 139 C131 141 134 141 136 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />

      {/* Задняя масса волос */}
      <path
        d="M49 88 C43 67 50 45 65 38 C70 31 77 33 80 37 C86 31 93 33 96 39 C108 41 117 58 113 80 L109 92 C108 76 104 64 97 58 C91 64 82 65 74 61 C69 69 62 73 56 78 L55 92 Z"
        fill="#1D1D24"
        {...INK_STROKE}
      />

      {/* Уши и лицо */}
      <circle cx="52" cy="85" r="6.5" fill="#F5C9A2" {...INK_STROKE} />
      <circle cx="108" cy="85" r="6.5" fill="#F5C9A2" {...INK_STROKE} />
      <path
        d="M80 51 C96 51 107 63 107 81 C107 98 96 112 80 114 C64 112 53 98 53 81 C53 63 64 51 80 51 Z"
        fill="#F8D0A8"
        {...INK_STROKE}
      />

      <Blush cx={80} cy={95} gap={38} rx={6} ry={3.6} />
      {/* Нос и улыбка */}
      <path d="M80 84 C82 89 84 93 82 96 C80 98 78 97 76 95" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M71 101 Q80 109 89 101" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M77 107 Q80 109 83 107" fill="none" stroke="#B97B60" strokeWidth={2.4} strokeLinecap="round" />

      {/* Взъерошенная чёлка и вихры */}
      <path
        d="M54 76 C57 58 68 45 84 42 C80 50 74 56 65 61 C72 63 77 62 81 60 C86 54 92 48 100 46 C101 54 98 61 92 66 C99 65 104 63 108 60 C110 70 108 82 106 92 C103 74 94 63 82 61 C70 62 61 69 56 84 Z"
        fill="#1D1D24"
        {...INK_STROKE}
      />
      <path d="M56 54 L48 44 L63 48 Z" fill="#1D1D24" {...INK_STROKE} />
      <path d="M98 48 L111 41 L107 57 Z" fill="#1D1D24" {...INK_STROKE} />
      <path d="M62 43 L61 34 L70 40 Z" fill="#1D1D24" {...INK_STROKE} />
      <path d="M61 60 C68 52 76 46 86 43" fill="none" stroke="#3D3D4B" strokeWidth={3} strokeLinecap="round" />

      {/* Шрам-молния */}
      <path
        d="M70 55 L66 62 L72 62 L68 70"
        fill="none"
        stroke="#D93A32"
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Брови, глаза и круглые очки */}
      <path d="M61 71 Q67 67 74 70" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M99 71 Q93 67 86 70" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <Eyes cx={80} cy={82} gap={25} r={5.2} />
      <circle cx="67.5" cy="82" r="11" fill="none" stroke={INK} strokeWidth={4} />
      <circle cx="92.5" cy="82" r="11" fill="none" stroke={INK} strokeWidth={4} />
      <path
        d="M78.5 81 Q80 79 81.5 81 M56.5 81 L51.5 79 M103.5 81 L108.5 79"
        fill="none"
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // ГЕРМИОНА ГРЕЙНДЖЕР — пышные каштановые волосы, красно-золотая мантия
  // с белой блузкой, тёплая улыбка и волшебная палочка. Без очков.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-hermione': () => (
    <>
      {/* Задние объёмные волосы: кудри-выступы, затем основная масса */}
      <circle cx="46" cy="54" r="9" fill="#7A4A2A" {...INK_STROKE} />
      <circle cx="114" cy="54" r="9" fill="#7A4A2A" {...INK_STROKE} />
      <circle cx="38" cy="79" r="8" fill="#7A4A2A" {...INK_STROKE} />
      <circle cx="122" cy="79" r="8" fill="#7A4A2A" {...INK_STROKE} />
      <circle cx="41" cy="102" r="8" fill="#7A4A2A" {...INK_STROKE} />
      <circle cx="119" cy="102" r="8" fill="#7A4A2A" {...INK_STROKE} />
      <path
        d="M80 32 C66 26 52 33 50 46 C40 50 35 61 39 72 C31 81 32 97 42 104 C38 116 47 127 59 125 C65 134 83 136 93 127 C107 134 122 124 120 112 C132 104 133 86 123 78 C128 66 121 53 110 49 C108 36 95 28 80 32 Z"
        fill="#7A4A2A"
        {...INK_STROKE}
      />
      <path
        d="M45 76 C40 84 41 95 48 101 M116 76 C121 85 120 96 113 102 M55 115 C50 112 46 108 44 103 M106 115 C111 112 114 108 116 102"
        fill="none"
        stroke="#9C643C"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {/* Шея */}
      <path d="M68 102 L68 124 C72 131 88 131 92 124 L92 102 Z" fill="#F5C7A0" {...INK_STROKE} />

      {/* Красная мантия */}
      <path
        d="M80 124 C58 124 35 134 23 152 C18 158 16 167 14 176 L146 176 C144 167 142 158 137 152 C125 134 102 124 80 124 Z"
        fill="#C93832"
        {...INK_STROKE}
      />
      {/* Белая блузка */}
      <path d="M67 125 C71 134 76 140 80 144 C84 140 89 134 93 125 Z" fill="#FFFDF5" {...INK_STROKE} />
      {/* Золотые лацканы */}
      <path d="M64 127 C54 136 46 149 41 163 L55 164 C58 151 64 138 73 131 Z" fill="#FFC83D" {...INK_STROKE} />
      <path d="M96 127 C106 136 114 149 119 163 L105 164 C102 151 96 138 87 131 Z" fill="#FFC83D" {...INK_STROKE} />
      <path d="M49 158 C51 150 55 143 60 137" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M111 158 C109 150 105 143 100 137" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <circle cx="80" cy="160" r="4" fill="#FFC83D" {...THIN_STROKE} />

      {/* Палочка в правой руке */}
      <Wand x={131} y={139} angle={15} wood="#6B4630" spark="#FFE27A" />
      <path d="M120 149 C125 141 135 140 142 146 L148 168 L121 168 Z" fill="#C93832" {...INK_STROKE} />
      <path d="M124 146 C129 141 136 141 142 146" fill="none" stroke="#FFC83D" strokeWidth={5} strokeLinecap="round" />
      <circle cx="131" cy="139" r="7" fill="#F5C7A0" {...INK_STROKE} />
      <path d="M127 139 C130 141 133 141 135 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />

      {/* Уши и лицо */}
      <circle cx="53.5" cy="85" r="6" fill="#F5C7A0" {...INK_STROKE} />
      <circle cx="106.5" cy="85" r="6" fill="#F5C7A0" {...INK_STROKE} />
      <path
        d="M80 51 C96 51 106 63 106 81 C106 98 96 112 80 114 C64 112 54 98 54 81 C54 63 64 51 80 51 Z"
        fill="#F8D0A8"
        {...INK_STROKE}
      />

      <Blush cx={80} cy={94} gap={38} rx={6.5} ry={3.6} />
      <path d="M80 85 C82 90 84 94 81 97 C79 98 77 97 76 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* Открытая улыбка */}
      <path d="M68 98 Q80 101 92 98 Q89 110 80 110 Q71 110 68 98 Z" fill="#6E2A28" {...THIN_STROKE} />
      <path d="M72 100 Q80 103 88 100 L86 104 Q80 106 74 104 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />

      {/* Пышная чёлка и боковые локоны */}
      <path
        d="M64 46 C74 34 96 32 108 46 C114 54 114 68 110 80 C108 68 104 60 97 56 C95 63 89 68 82 69 C84 61 81 56 76 54 C71 61 65 66 58 72 C60 62 61 54 64 46 Z"
        fill="#7A4A2A"
        {...INK_STROKE}
      />
      <path
        d="M64 46 C54 52 48 66 48 82 C48 94 50 104 56 109 C55 98 56 84 62 72 C64 64 68 54 74 48 Z"
        fill="#7A4A2A"
        {...INK_STROKE}
      />
      <path
        d="M100 48 C110 55 114 68 114 84 C114 96 112 104 106 110 C107 98 106 86 100 74 C98 66 96 56 92 50 Z"
        fill="#7A4A2A"
        {...INK_STROKE}
      />
      <path
        d="M68 42 C59 48 55 58 55 68 M111 68 C114 78 113 92 110 102 M58 82 C55 91 55 100 57 106"
        fill="none"
        stroke="#A56B3F"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path d="M84 42 C92 46 98 51 102 58" fill="none" stroke="#A56B3F" strokeWidth={3.6} strokeLinecap="round" />

      {/* Брови, ресницы и глаза */}
      <path d="M62 71 Q68 67 75 70" fill="none" stroke="#5E361E" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M98 71 Q92 67 85 70" fill="none" stroke="#5E361E" strokeWidth={3.6} strokeLinecap="round" />
      <Eyes cx={80} cy={82} gap={23} r={5.4} />
      <path d="M62.5 80 L59 77.5 M97.5 80 L101 77.5" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // АЛЬБУС ДАМБЛДОР — длинная серебристая борода, полулунные очки,
  // фиолетовая мантия и остроконечная шляпа с золотой отделкой.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-dumbledore': () => (
    <>
      {/* Фиолетовая мантия */}
      <path
        d="M80 124 C56 124 32 135 20 152 C15 159 13 168 11 176 L149 176 C147 168 145 159 140 152 C128 135 104 124 80 124 Z"
        fill="#7B46C8"
        {...INK_STROKE}
      />
      {/* Светло-фиолетовые лацканы */}
      <path d="M62 127 C51 136 43 150 39 164 L59 164 C61 151 67 138 76 131 Z" fill="#9A66E0" {...INK_STROKE} />
      <path d="M98 127 C109 136 117 150 121 164 L101 164 C99 151 93 138 84 131 Z" fill="#9A66E0" {...INK_STROKE} />
      {/* Золотая отделка лацканов */}
      <path d="M67 132 C61 142 58 152 57 164" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M67 132 C61 142 58 152 57 164" fill="none" stroke="#FFC83D" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M93 132 C99 142 102 152 103 164" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M93 132 C99 142 102 152 103 164" fill="none" stroke="#FFC83D" strokeWidth={4.2} strokeLinecap="round" />
      <Sparkle x={34} y={146} size={7} fill="#FFC83D" />
      <Sparkle x={126} y={147} size={7} fill="#FFC83D" />

      {/* Шея */}
      <path d="M68 104 L68 130 C73 135 87 135 92 130 L92 104 Z" fill="#EBC29C" {...INK_STROKE} />

      {/* Длинные серебристые волосы по бокам */}
      <path d="M51 58 C43 70 41 90 46 108 C48 118 53 123 59 125 C56 110 55 92 59 72 Z" fill="#DDDDDA" {...INK_STROKE} />
      <path d="M109 58 C117 70 119 90 114 108 C112 118 107 123 101 125 C104 110 105 92 101 72 Z" fill="#DDDDDA" {...INK_STROKE} />
      <path d="M49 74 C46 85 47 97 51 107 M111 74 C114 85 113 97 109 107" fill="none" stroke="#B5B9C4" strokeWidth={3.4} strokeLinecap="round" />

      {/* Палочка в правой руке */}
      <Wand x={133} y={139} angle={14} wood="#D9D2C4" spark="#FFE27A" length={44} />
      <path d="M121 149 C126 141 137 140 144 146 L148 168 L122 168 Z" fill="#7B46C8" {...INK_STROKE} />
      <path d="M124 146 C130 140 138 140 144 146" fill="none" stroke="#FFC83D" strokeWidth={5} strokeLinecap="round" />
      <circle cx="133" cy="139" r="7" fill="#EBC29C" {...INK_STROKE} />
      <path d="M129 139 C132 141 135 141 137 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />

      {/* Лицо */}
      <path
        d="M80 50 C96 50 108 62 108 81 C108 99 97 114 80 116 C63 114 52 99 52 81 C52 62 64 50 80 50 Z"
        fill="#F2CBA6"
        {...INK_STROKE}
      />

      {/* Глаза с лукавинкой */}
      <Eye cx={68.5} cy={82} r={4.7} />
      <Eye cx={91.5} cy={82} r={4.7} />

      {/* Пушистые серебристые брови */}
      <path d="M57 72 C63 66 70 66 77 70 C70 71 63 73 58 77 Z" fill="#ECEBE5" {...THIN_STROKE} />
      <path d="M103 72 C97 66 90 66 83 70 C90 71 97 73 102 77 Z" fill="#ECEBE5" {...THIN_STROKE} />

      {/* Нос */}
      <path
        d="M80 80 C81 87 85 92 84 96 C82 99 77 99 75 96 C77 91 79 86 80 80 Z"
        fill="#E8B88F"
        {...THIN_STROKE}
      />

      {/* Полулунные очки в золотой оправе */}
      <path d="M56 85 L79 85 C79 94 74 99 67.5 99 C61 99 56 94 56 85 Z" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M56 85 L79 85 C79 94 74 99 67.5 99 C61 99 56 94 56 85 Z" fill="none" stroke="#FFC83D" strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M81 85 L104 85 C104 94 99 99 92.5 99 C86 99 81 94 81 85 Z" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M81 85 L104 85 C104 94 99 99 92.5 99 C86 99 81 94 81 85 Z" fill="none" stroke="#FFC83D" strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M79 85 Q80 82.5 81 85 M56 84 L50 82 M104 84 L110 82" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />

      {/* Длинная серебристая борода */}
      <path
        d="M55 97 C51 111 55 124 63 131 C65 142 72 153 80 160 C88 153 95 142 97 131 C105 124 109 111 105 97 C99 106 92 111 85 113 C82 110 78 110 75 113 C68 111 61 106 55 97 Z"
        fill="#E9E8E4"
        {...INK_STROKE}
      />
      <path
        d="M67 114 C67 127 72 140 78 150 M93 114 C93 127 88 140 82 150 M80 122 C79 132 79 141 80 148"
        fill="none"
        stroke="#B9BEC8"
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Рот и усы */}
      <path d="M73 110 Q80 115 87 110" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M80 103 C74 97 64 97 58 102 C62 107 68 109 74 108 C77 107 79 106 80 104 Z" fill="#F6F5F0" {...THIN_STROKE} />
      <path d="M80 103 C86 97 96 97 102 102 C98 107 92 109 86 108 C83 107 81 106 80 104 Z" fill="#F6F5F0" {...THIN_STROKE} />

      {/* Остроконечная шляпа */}
      <path d="M85 11 C80 25 70 39 57 54 L103 54 C93 42 89 28 85 11 Z" fill="#7B46C8" {...INK_STROKE} />
      <path d="M64 41 C74 45 91 44 101 40 L104 47 C92 52 73 52 61 48 Z" fill="#FFC83D" {...THIN_STROKE} />
      <Sparkle x={82} y={28} size={7} fill="#FFC83D" />
      <Sparkle x={93} y={37} size={4} fill="#FFE27A" />
      <path
        d="M38 55 C52 45 110 44 126 55 C131 60 120 66 103 63 C88 68 68 67 54 63 C42 64 33 60 38 55 Z"
        fill="#8D5AD8"
        {...INK_STROKE}
      />
      <path d="M48 57 C62 52 98 51 116 57" fill="none" stroke="#B38BEA" strokeWidth={3.4} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // СЕВЕРУС СНЕГГ — мрачное бледное лицо, сальные чёрные волосы,
  // чёрная мантия с высоким воротом и зелёной отделкой, суровый взгляд.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-snape': () => (
    <>
      {/* Чёрная мантия */}
      <path
        d="M80 123 C58 123 34 134 22 152 C17 159 15 168 13 176 L147 176 C145 168 143 159 138 152 C126 134 102 123 80 123 Z"
        fill="#1E1E27"
        {...INK_STROKE}
      />
      {/* Зелёная жилетка под мантией */}
      <path d="M65 126 L80 156 L95 126 Z" fill="#2F9E5B" {...INK_STROKE} />
      {/* Чёрные лацканы */}
      <path d="M62 126 C54 137 49 150 46 164 L60 164 C62 149 66 137 71 129 Z" fill="#2B2B37" {...INK_STROKE} />
      <path d="M98 126 C106 137 111 150 114 164 L100 164 C98 149 94 137 89 129 Z" fill="#2B2B37" {...INK_STROKE} />
      <path d="M51 155 C53 147 56 141 61 136 M109 155 C107 147 104 141 99 136" fill="none" stroke="#3D3D4C" strokeWidth={3.2} strokeLinecap="round" />

      {/* Шея */}
      <path d="M69 104 L69 126 C74 131 86 131 91 126 L91 104 Z" fill="#D8D0BE" {...INK_STROKE} />
      {/* Зелёный галстук-пластрон */}
      <path
        d="M70 123 C74 131 77 135 80 138 C83 135 86 131 90 123 L94 129 C88 138 83 143 80 146 C77 143 72 138 66 129 Z"
        fill="#2F9E5B"
        {...INK_STROKE}
      />
      <path d="M80 137 L80 145" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

      {/* Задняя масса прямых чёрных волос */}
      <path
        d="M49 82 C45 58 57 38 80 36 C103 38 115 58 111 82 L113 112 C108 119 102 121 97 118 L99 92 L61 92 L63 118 C58 121 52 119 47 112 Z"
        fill="#1B1B22"
        {...INK_STROKE}
      />

      {/* Лицо */}
      <path
        d="M80 50 C94 50 103 61 103 78 C103 95 95 111 80 117 C65 111 57 95 57 78 C57 61 66 50 80 50 Z"
        fill="#DCD3C0"
        {...INK_STROKE}
      />

      {/* Сальные пряди, обрамляющие лицо */}
      <path
        d="M54 84 C50 62 60 42 80 40 C100 42 110 62 106 84 C104 68 95 58 80 57 C65 58 56 68 54 84 Z"
        fill="#1B1B22"
        {...INK_STROKE}
      />
      <path
        d="M80 43 C68 45 59 56 57 76 C56 93 54 106 47 118 C56 113 62 102 64 90 C65 79 66 70 71 63 C75 58 78 54 80 43 Z"
        fill="#1B1B22"
        {...INK_STROKE}
      />
      <path
        d="M80 43 C92 45 101 56 103 76 C104 93 106 106 113 118 C104 113 98 102 96 90 C95 79 94 70 89 63 C85 58 82 54 80 43 Z"
        fill="#1B1B22"
        {...INK_STROKE}
      />
      <path
        d="M65 59 C59 71 58 86 57 99 M95 59 C101 71 102 86 103 99 M68 48 C74 42 86 42 92 48"
        fill="none"
        stroke="#3F4554"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Глаза и тяжёлые брови */}
      <Eyes cx={80} cy={82} gap={23} r={4.1} />
      <path d="M65 72 L77 75 M95 72 L83 75" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />

      {/* Крючковатый нос */}
      <path
        d="M81 79 C82 86 84 94 86 99 C83 103 77 102 73 99 C76 92 79 86 81 79 Z"
        fill="#D6CCB8"
        stroke={INK}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      <path d="M77 95 C78 98 80 99 82 99" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />

      {/* Тонкая язвительная усмешка */}
      <path d="M70 105 C76 103 85 103 91 101" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M91 101 Q93 101 94 99" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M75 110 Q80 112 85 110" fill="none" stroke="#AFA58F" strokeWidth={2.4} strokeLinecap="round" />

      {/* Высокий воротник с зелёной подкладкой */}
      <path d="M39 134 C36 118 40 101 48 88 L58 106 C53 114 54 124 60 135 Z" fill="#2C2C3A" {...INK_STROKE} />
      <path d="M51 99 C48 109 48 118 52 127 L56 132 L59 126 C56 118 56 109 59 103 Z" fill="#2F9E5B" {...THIN_STROKE} />
      <path d="M121 134 C124 118 120 101 112 88 L102 106 C107 114 106 124 100 135 Z" fill="#2C2C3A" {...INK_STROKE} />
      <path d="M109 99 C112 109 112 118 108 127 L104 132 L101 126 C104 118 104 109 101 103 Z" fill="#2F9E5B" {...THIN_STROKE} />
      <path d="M43 128 C41 116 44 104 49 94 M117 128 C119 116 116 104 111 94" fill="none" stroke="#4A4A5E" strokeWidth={3} strokeLinecap="round" />

      {/* Палочка в правой руке */}
      <Wand x={132} y={138} angle={11} wood="#5A4636" spark="#E6F4EA" />
      <path d="M121 148 C126 141 136 140 143 146 L148 168 L122 168 Z" fill="#1E1E27" {...INK_STROKE} />
      <path d="M123 146 C128 141 136 140 143 146" fill="none" stroke="#2F9E5B" strokeWidth={4.6} strokeLinecap="round" />
      <circle cx="132" cy="138" r="7" fill="#D8D0BE" {...INK_STROKE} />
      <path d="M128 138 C131 140 134 140 136 137" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // РОН УИЗЛИ — рыжие волосы, веснушки, широкая улыбка, красно-золотой
  // шарф Гриффиндора и волшебная палочка.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-ron': () => (
    <>
      {/* Задняя масса рыжих волос */}
      <path
        d="M50 86 C44 66 52 45 68 38 L74 31 L82 36 L92 32 L97 39 C108 43 118 60 112 82 Z"
        fill="#D1492E"
        {...INK_STROKE}
      />
      <path d="M66 42 L60 32 L74 38 Z" fill="#D1492E" {...INK_STROKE} />
      <path d="M76 36 L82 28 L88 36 Z" fill="#D1492E" {...INK_STROKE} />
      <path d="M92 38 L102 31 L99 44 Z" fill="#D1492E" {...INK_STROKE} />

      {/* Тёмная мантия */}
      <path
        d="M80 123 C58 123 34 134 22 152 C17 159 15 168 13 176 L147 176 C145 168 143 159 138 152 C126 134 102 123 80 123 Z"
        fill="#36333A"
        {...INK_STROKE}
      />
      {/* Красно-золотая вставка на груди */}
      <path d="M66 129 L80 153 L94 129 L100 135 L80 168 L60 135 Z" fill="#C93A32" {...THIN_STROKE} />
      <path d="M68 140 L80 160 L92 140" fill="none" stroke="#FFC83D" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />

      {/* Шея */}
      <path d="M68 102 L68 123 C72 128 88 128 92 123 L92 102 Z" fill="#EEC096" {...INK_STROKE} />

      {/* Свисающий конец шарфа */}
      <path d="M88 130 C92 142 96 153 100 164 L82 164 C82 152 81 141 79 131 Z" fill="#D64532" {...INK_STROKE} />
      <path d="M82 149 C87 151 93 152 98 151 L100 158 C95 159 88 158 83 156 Z" fill="#FFC83D" {...THIN_STROKE} />

      {/* Шарф вокруг шеи */}
      <path
        d="M45 108 C56 124 104 124 115 108 L118 126 C106 143 54 143 42 126 Z"
        fill="#D64532"
        {...INK_STROKE}
      />
      <path d="M49 116 C51 122 55 127 60 130 L57 137 C51 134 46 128 44 121 Z" fill="#FFC83D" {...THIN_STROKE} />
      <path d="M70 127 C76 129 82 129 88 127 L89 136 C83 139 76 139 69 136 Z" fill="#FFC83D" {...THIN_STROKE} />
      <path d="M102 130 C107 127 111 122 113 116 L116 121 C114 128 109 134 104 137 Z" fill="#FFC83D" {...THIN_STROKE} />

      {/* Палочка в правой руке */}
      <Wand x={132} y={139} angle={15} wood="#6B4630" spark="#FFE27A" />
      <path d="M121 149 C126 141 136 140 143 146 L148 168 L122 168 Z" fill="#36333A" {...INK_STROKE} />
      <circle cx="132" cy="139" r="7" fill="#F2C49A" {...INK_STROKE} />
      <path d="M128 139 C131 141 134 141 136 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />

      {/* Уши и лицо */}
      <circle cx="50" cy="86" r="8" fill="#F0BE92" {...INK_STROKE} />
      <circle cx="110" cy="86" r="8" fill="#F0BE92" {...INK_STROKE} />
      <path d="M47 84 Q50 81 53 84 M113 84 Q110 81 107 84" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <path
        d="M80 51 C98 51 109 63 109 82 C109 100 97 113 80 115 C63 113 51 100 51 82 C51 63 62 51 80 51 Z"
        fill="#F4C79C"
        {...INK_STROKE}
      />

      <Blush cx={80} cy={95} gap={42} rx={6.8} ry={4} />

      {/* Взъерошенная рыжая чёлка */}
      <path
        d="M54 82 C55 61 66 45 82 42 C78 50 72 56 65 60 C73 62 82 59 91 52 C90 60 86 65 79 68 C87 69 95 66 101 61 C104 69 106 79 106 88 C101 74 92 65 81 63 C69 64 60 71 56 86 Z"
        fill="#D1492E"
        {...INK_STROKE}
      />
      <path d="M57 66 L48 57 L63 58 Z" fill="#D1492E" {...INK_STROKE} />
      <path d="M103 61 L114 53 L107 66 Z" fill="#D1492E" {...INK_STROKE} />
      <path
        d="M69 50 C77 45 86 43 95 45 M64 64 C72 59 82 57 91 58"
        fill="none"
        stroke="#A63A26"
        strokeWidth={3.2}
        strokeLinecap="round"
      />

      {/* Глаза и брови */}
      <Eyes cx={80} cy={83} gap={25} r={5.3} />
      <path d="M62 72 Q68 68 75 71 M98 72 Q92 68 85 71" fill="none" stroke="#7E2A1B" strokeWidth={3.8} strokeLinecap="round" />

      {/* Веснушки */}
      <g fill="#A9532D">
        <circle cx="58" cy="91" r="1.6" />
        <circle cx="63" cy="94" r="1.5" />
        <circle cx="68" cy="92" r="1.6" />
        <circle cx="61" cy="97" r="1.4" />
        <circle cx="70" cy="96" r="1.4" />
        <circle cx="102" cy="91" r="1.6" />
        <circle cx="97" cy="94" r="1.5" />
        <circle cx="92" cy="92" r="1.6" />
        <circle cx="99" cy="97" r="1.4" />
        <circle cx="90" cy="96" r="1.4" />
        <circle cx="77" cy="92" r="1.3" />
        <circle cx="83" cy="92" r="1.3" />
      </g>

      {/* Нос */}
      <path d="M81 86 C83 91 84 94 82 97 C80 99 77 98 75 95" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Широкая улыбка с зубами */}
      <path d="M66 99 Q80 104 94 99 Q91 110 80 110 Q69 110 66 99 Z" fill="#5E2420" {...THIN_STROKE} />
      <path d="M70 101 Q80 105 90 101 L88 105 Q80 108 72 105 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // ВОЛАН-ДЕ-МОРТ — бледное змеиное лицо без волос, маленькие красные глаза,
  // чёрный капюшон с тёмно-зелёной подкладкой и зелёные искры тёмной магии.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-voldemort': () => (
    <>
      {/* Чёрная мантия */}
      <path
        d="M80 124 C56 124 32 136 20 154 C15 160 13 168 11 176 L149 176 C147 168 145 160 140 154 C128 136 104 124 80 124 Z"
        fill="#1B1B25"
        {...INK_STROKE}
      />
      <path d="M30 152 C36 146 42 141 50 138 M130 152 C124 146 118 141 110 138" fill="none" stroke="#343444" strokeWidth={3.6} strokeLinecap="round" />

      {/* Чёрный капюшон */}
      <path
        d="M80 24 C55 24 34 48 30 80 C26 103 30 124 39 141 L121 141 C130 124 134 103 130 80 C126 48 105 24 80 24 Z"
        fill="#1B1B25"
        {...INK_STROKE}
      />
      <path d="M44 60 C37 78 38 103 47 122 M116 60 C123 78 122 103 113 122" fill="none" stroke="#343444" strokeWidth={4} strokeLinecap="round" />

      {/* Тёмно-зелёная подкладка капюшона */}
      <path
        d="M80 38 C100 38 116 56 116 80 C116 102 101 122 80 126 C59 122 44 102 44 80 C44 56 60 38 80 38 Z"
        fill="#1F7A4D"
        {...INK_STROKE}
      />

      {/* Бледное змеиное лицо */}
      <path
        d="M80 44 C97 44 109 58 109 79 C109 98 98 118 80 124 C62 118 51 98 51 79 C51 58 63 44 80 44 Z"
        fill="#D8D2C2"
        {...INK_STROKE}
      />
      <path
        d="M58 67 C61 61 66 56 72 53 M102 67 C99 61 94 56 88 53 M58 98 C61 105 66 111 72 115 M102 98 C99 105 94 111 88 115 M70 59 Q80 56 90 59"
        fill="none"
        stroke="#A3AEA0"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Надбровные дуги и узкие красные глаза */}
      <path d="M57 71 C64 70 71 72 77 76 M103 71 C96 70 89 72 83 76" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M62 80 Q68.5 75.6 75 80 Q68.5 84.4 62 80 Z" fill="#D32F2F" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M98 80 Q91.5 75.6 85 80 Q91.5 84.4 98 80 Z" fill="#D32F2F" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M68.5 77.5 L68.5 82.5 M91.5 77.5 L91.5 82.5" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M76 84 C75 89 74 93 75 97 M84 84 C85 89 86 93 85 97" fill="none" stroke="#98A294" strokeWidth={2.4} strokeLinecap="round" />

      {/* Змеиные ноздри */}
      <path d="M80 83 L80 90" fill="none" stroke="#A3AEA0" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M76 92 Q78.5 95 76 98 M84 92 Q81.5 95 84 98" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Угрюмая складка рта и впалые щёки */}
      <path d="M67 108 C74 104.5 86 104.5 93 108" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M67 108 Q65 108 64 106 M93 108 Q95 107 95 105" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M75 112 Q80 113 85 111 M60 95 C61 99 63 103 66 105 M100 95 C99 99 97 103 94 105" fill="none" stroke="#989D8E" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M78 68 L79 73 M82 68 L81 73" fill="none" stroke="#7F8C7E" strokeWidth={2.4} strokeLinecap="round" />

      {/* Палочка в правой руке и зелёные искры */}
      <Wand x={132} y={137} angle={13} wood="#E3DBCB" spark="#8FE3A5" />
      <Sparkle x={148} y={82} size={5} fill="#8FE3A5" />
      <Sparkle x={136} y={73} size={3.5} fill="#8FE3A5" />
      <path d="M121 147 C126 140 136 139 143 145 L148 168 L122 168 Z" fill="#1B1B25" {...INK_STROKE} />
      <path d="M123 145 C129 140 137 140 143 146" fill="none" stroke="#2F9E5B" strokeWidth={4.6} strokeLinecap="round" />
      <circle cx="132" cy="137" r="7" fill="#D8D2C2" {...INK_STROKE} />
      <path d="M128 137 C131 139 134 139 136 136" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // ДРАКО МАЛФОЙ — платиновый блонд, надменная ухмылка, зелёная мантия
  // Слизерина с серебристыми лацканами и серебряная змейка на плече.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-draco': () => (
    <>
      {/* Шея */}
      <path d="M69 107 L69 128 C73 133 87 133 91 128 L91 107 Z" fill="#F3D0B7" {...INK_STROKE} />

      {/* Зелёная мантия Слизерина */}
      <path
        d="M80 125 C58 124 34 134 22 152 C17 159 15 168 13 176 L147 176 C145 168 143 159 138 152 C126 134 102 124 80 125 Z"
        fill="#24805B"
        {...INK_STROKE}
      />
      {/* Белая рубашка */}
      <path d="M66 125 C70 134 76 141 80 145 C84 141 90 134 94 125 Z" fill="#F4F3EE" {...INK_STROKE} />
      {/* Серебристые лацканы */}
      <path d="M62 128 C52 137 44 150 40 164 L54 164 C57 151 63 139 71 132 Z" fill="#E3E7EA" {...INK_STROKE} />
      <path d="M98 128 C108 137 116 150 120 164 L106 164 C103 151 97 139 89 132 Z" fill="#E3E7EA" {...INK_STROKE} />
      <path d="M68 139 C63 147 60 155 59 164 M92 139 C97 147 100 155 101 164" fill="none" stroke="#AEB8C2" strokeWidth={3} strokeLinecap="round" />
      {/* Серебряная змейка на плече */}
      <path d="M34 146 C41 147 40 153 34 154 C28 155 29 161 37 161" fill="none" stroke={INK} strokeWidth={6.6} strokeLinecap="round" />
      <path d="M34 146 C41 147 40 153 34 154 C28 155 29 161 37 161" fill="none" stroke="#EDF1F3" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="32.5" cy="145.5" r="3" fill="#EDF1F3" stroke={INK} strokeWidth={2.2} />

      {/* Короткие волосы на затылке */}
      <path
        d="M51 82 C48 62 58 44 79 39 C101 39 112 58 109 82 L107 88 C103 74 97 65 89 60 L71 60 C63 65 57 74 54 88 Z"
        fill="#E9E7DD"
        {...INK_STROKE}
      />

      {/* Уши и лицо с острым подбородком */}
      <circle cx="52.5" cy="85" r="6" fill="#F5D3BA" {...INK_STROKE} />
      <circle cx="107.5" cy="85" r="6" fill="#F5D3BA" {...INK_STROKE} />
      <path
        d="M80 51 C95 51 106 62 106 80 C106 96 96 111 80 117 C64 111 54 96 54 80 C54 62 65 51 80 51 Z"
        fill="#F6D6BE"
        {...INK_STROKE}
      />

      {/* Платиновые волосы, зачёсанные набок */}
      <path
        d="M52 83 C49 64 57 45 74 40 C77 38 81 38 84 39 C99 40 111 54 109 76 C107 65 101 58 93 55 C94 59 92 62 88 63 C89 60 87 57 83 55 C76 58 69 59 63 58 C59 63 56 72 56 84 Z"
        fill="#EFECE2"
        {...INK_STROKE}
      />
      <path d="M68 45 C66 49 64 54 62 58" fill="none" stroke="#A9A493" strokeWidth={3} strokeLinecap="round" />
      <path
        d="M69 47 C79 45 91 48 98 56 M71 51 C80 50 89 53 95 59 M96 47 C101 51 104 57 105 64 M63 53 C61 57 59 61 58 65"
        fill="none"
        stroke="#C2BEB0"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M52 83 L55 93 L58 85 Z" fill="#EFECE2" {...THIN_STROKE} />
      <path d="M108 83 L105 93 L102 85 Z" fill="#EFECE2" {...THIN_STROKE} />

      {/* Глаза, брови и надменная ухмылка */}
      <Eyes cx={80} cy={83} gap={23} r={5} />
      <path d="M62 73 Q68 69 75 72" fill="none" stroke="#8D846C" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M85 69 Q92 65 99 69" fill="none" stroke="#8D846C" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M81 85 C82 90 84 94 81 97 C79 98 77 97 76 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M70 104 C77 106 86 104 92 99" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M92 99 Q94 98 94 96" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M77 108 Q81 109 85 106" fill="none" stroke="#C89B83" strokeWidth={2.6} strokeLinecap="round" />

      {/* Палочка в правой руке с белой манжетой */}
      <Wand x={131} y={139} angle={17} wood="#5E4A3A" spark="#EEF7F1" />
      <path d="M120 149 C125 141 135 140 142 146 L148 168 L121 168 Z" fill="#1E6B4F" {...INK_STROKE} />
      <path d="M124 145 C129 140 136 140 143 146 L145 151 C138 145 131 145 126 150 Z" fill="#F4F3EE" {...THIN_STROKE} />
      <circle cx="131" cy="139" r="6.5" fill="#F5D3BA" {...INK_STROKE} />
      <path d="M127 139 C130 141 133 141 135 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // РУБЕУС ХАГРИД — огромный полувеликан: буйные коричневые волосы и борода,
  // добродушные глаза, массивное коричневое пальто. Без палочки, очков и шляпы.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-hagrid': () => (
    <>
      {/* Вихры на макушке */}
      <path d="M56 29 L46 16 L66 23 Z" fill="#7B5130" {...INK_STROKE} />
      <path d="M104 29 L114 16 L94 23 Z" fill="#7B5130" {...INK_STROKE} />
      <path d="M78 22 L82 7 L86 22 Z" fill="#7B5130" {...INK_STROKE} />

      {/* Огромное коричневое пальто */}
      <path
        d="M80 118 C49 118 18 130 6 152 C2 158 0 168 -2 178 L162 178 C160 168 158 158 154 152 C142 130 111 118 80 118 Z"
        fill="#7A5538"
        {...INK_STROKE}
      />
      {/* Широкие лацканы */}
      <path d="M60 121 C48 132 40 146 36 164 L58 166 C60 150 66 136 76 127 Z" fill="#966C48" {...INK_STROKE} />
      <path d="M100 121 C112 132 120 146 124 164 L102 166 C100 150 94 136 84 127 Z" fill="#966C48" {...INK_STROKE} />
      <path d="M25 148 C29 140 34 134 41 129 M135 148 C131 140 126 134 119 129" fill="none" stroke="#5D3E27" strokeWidth={4} strokeLinecap="round" />
      <path d="M46 140 C44 148 43 156 43 164 M114 140 C116 148 117 156 117 164" fill="none" stroke="#5D3E27" strokeWidth={3.4} strokeLinecap="round" />
      <circle cx="54" cy="158" r="4.5" fill="#4F3723" {...THIN_STROKE} />
      <circle cx="106" cy="158" r="4.5" fill="#4F3723" {...THIN_STROKE} />

      {/* Буйная копна волос */}
      <path
        d="M80 24 C66 18 48 26 44 42 C32 46 26 62 32 74 C24 86 28 102 42 106 C46 116 58 120 68 114 L92 114 C102 120 114 116 118 106 C132 102 136 86 128 74 C134 62 128 46 116 42 C112 26 94 18 80 24 Z"
        fill="#7B5130"
        {...INK_STROKE}
      />
      <path
        d="M50 58 C43 68 38 80 39 92 M110 58 C117 68 122 80 121 92 M58 38 C64 31 72 28 80 27 M103 38 C97 31 89 28 81 27"
        fill="none"
        stroke="#A5764C"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {/* Большие уши */}
      <circle cx="47" cy="82" r="8.5" fill="#E7B688" {...INK_STROKE} />
      <circle cx="113" cy="82" r="8.5" fill="#E7B688" {...INK_STROKE} />
      <path d="M44 80 Q47 77 50 80 M116 80 Q113 77 110 80" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

      {/* Широкое лицо */}
      <path
        d="M80 44 C99 44 112 57 112 79 C112 99 99 115 80 117 C61 115 48 99 48 79 C48 57 61 44 80 44 Z"
        fill="#E7B688"
        {...INK_STROKE}
      />

      {/* Отросшая чёлка */}
      <path
        d="M49 75 C47 56 60 40 80 38 C100 40 113 56 111 75 C105 62 97 55 88 53 C85 59 80 63 74 64 C71 57 66 54 60 57 C55 63 53 70 53 79 Z"
        fill="#7B5130"
        {...INK_STROKE}
      />

      {/* Добрые глаза и косматые брови */}
      <Eyes cx={80} cy={77} gap={27} r={4.7} />
      <path d="M55 68 C62 62 71 62 77 66 M105 68 C98 62 89 62 83 66" fill="none" stroke="#5B3B22" strokeWidth={6} strokeLinecap="round" />

      {/* Большой тёплый нос */}
      <ellipse cx="80" cy="91" rx="10" ry="8.5" fill="#D89570" {...INK_STROKE} />
      <path d="M73 92 Q75 95 78 94 M87 92 Q85 95 82 94" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

      {/* Огромная борода */}
      <path
        d="M48 90 C46 106 54 118 64 124 C66 138 74 150 80 156 C86 150 94 138 96 124 C106 118 114 106 112 90 C104 102 96 106 88 108 C84 104 78 104 72 108 C64 106 56 102 48 90 Z"
        fill="#7B5130"
        {...INK_STROKE}
      />
      <path
        d="M64 114 C66 128 72 140 78 150 M96 114 C94 128 88 140 82 150 M80 118 C80 128 79 137 80 146 M55 108 C56 118 60 126 65 132 M105 108 C104 118 100 126 95 132"
        fill="none"
        stroke="#A3754B"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {/* Улыбка в бороде */}
      <path d="M70 103 Q80 110 90 103" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />

      {/* Пышные усы */}
      <path d="M76 99 C69 91 56 91 48 100 C43 107 49 115 58 112 C65 110 71 106 76 102 Z" fill="#8B5D39" {...INK_STROKE} />
      <path d="M84 99 C91 91 104 91 112 100 C117 107 111 115 102 112 C95 110 89 106 84 102 Z" fill="#8B5D39" {...INK_STROKE} />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // ДОББИ — домовой эльф с огромными ушами-локаторами, большими зелёными
  // глазами, длинным носом и серо-бежевой набедренной повязке. Без палочки.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-dobby': () => (
    <>
      {/* Огромные уши */}
      <path d="M54 76 C43 62 26 56 10 64 C18 68 23 76 27 84 C33 96 44 102 56 95 Z" fill="#C9C3A0" {...INK_STROKE} />
      <path d="M106 76 C117 62 134 56 150 64 C142 68 137 76 133 84 C127 96 116 102 104 95 Z" fill="#C9C3A0" {...INK_STROKE} />
      <path d="M22 71 C32 74 40 81 45 90 M138 71 C128 74 120 81 115 90" fill="none" stroke="#857F61" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M26 82 C31 88 36 92 42 94 M134 82 C129 88 124 92 118 94" fill="none" stroke="#857F61" strokeWidth={2.8} strokeLinecap="round" />

      {/* Шея */}
      <path d="M69 114 L69 136 C74 141 86 141 91 136 L91 114 Z" fill="#B8B28D" {...INK_STROKE} />

      {/* Серо-бежевая повязка-туника */}
      <path
        d="M80 129 C64 129 48 136 39 150 C34 158 31 168 29 176 L131 176 C129 168 126 158 121 150 C112 136 96 129 80 129 Z"
        fill="#D8C6A4"
        {...INK_STROKE}
      />
      <path d="M56 146 C54 154 53 162 53 170 M104 146 C106 154 107 162 107 170" fill="none" stroke="#A89572" strokeWidth={4} strokeLinecap="round" />
      <path d="M59 133 C67 142 93 142 101 133" fill="none" stroke="#8E826A" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M67 136 L70 139 M76 139 L79 142 M86 139 L89 142 M95 135 L98 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      {/* Зелёная заплатка на тунике */}
      <rect x="94" y="147" width="18" height="15" rx="3.5" fill="#9CB58F" stroke={INK} strokeWidth={3} />
      <path d="M98 151 L108 151 M98 155 L108 155 M99 148 L101 150 M105 148 L107 150" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />

      {/* Голова */}
      <path
        d="M80 48 C99 48 113 63 113 86 C113 107 99 124 80 124 C61 124 47 107 47 86 C47 63 61 48 80 48 Z"
        fill="#C9C3A0"
        {...INK_STROKE}
      />

      {/* Морщинки на лбу */}
      <path d="M67 61 Q80 57 93 61 M71 65 Q80 62 89 65" fill="none" stroke="#7E795D" strokeWidth={2.6} strokeLinecap="round" />

      {/* Длинный нос */}
      <path
        d="M80 86 C86 86 89 91 89 96 C89 101 85 105 80 105 C75 105 71 101 71 96 C71 91 74 86 80 86 Z"
        fill="#B1AA85"
        {...INK_STROKE}
      />

      {/* Огромные зелёные глаза */}
      <ellipse cx="65.5" cy="79" rx="10" ry="11.5" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
      <ellipse cx="94.5" cy="79" rx="10" ry="11.5" fill="#FFFDF5" stroke={INK} strokeWidth={4} />
      <circle cx="67" cy="81" r="6.6" fill="#3FAE5A" stroke={INK} strokeWidth={3} />
      <circle cx="93" cy="81" r="6.6" fill="#3FAE5A" stroke={INK} strokeWidth={3} />
      <circle cx="68" cy="81.8" r="3.4" fill={INK} />
      <circle cx="92" cy="81.8" r="3.4" fill={INK} />
      <circle cx="65" cy="78" r="2.2" fill="#FFFFFF" />
      <circle cx="89" cy="78" r="2.2" fill="#FFFFFF" />
      <path d="M56 66 Q64 61 73 65 M104 66 Q96 61 87 65" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Широкая счастливая улыбка */}
      <path d="M65 110 Q80 114 95 110 Q90 121 80 121 Q70 121 65 110 Z" fill="#3F2F27" {...THIN_STROKE} />
      <path d="M70 112 Q80 115 90 112 L88 116 Q80 118 72 116 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    </>
  ),

  // ─────────────────────────────────────────────────────────────────────────
  // ПОЛУМНА ЛАВГУД — длинные светло-золотистые волосы, мечтательный взгляд,
  // серьги-редиски, синяя мантия с жёлтой отделкой и волшебная палочка.
  // ─────────────────────────────────────────────────────────────────────────
  'hp-luna': () => (
    <>
      {/* Длинные волосы (задний план) */}
      <path
        d="M80 30 C58 30 43 48 42 74 C40 98 34 116 35 138 C36 152 42 162 48 168 L55 162 L60 168 C58 150 56 128 58 106 L102 106 C104 128 102 150 100 168 L105 162 L112 168 C118 162 124 152 125 138 C126 116 120 98 118 74 C117 48 102 30 80 30 Z"
        fill="#EFD486"
        {...INK_STROKE}
      />

      {/* Шея */}
      <path d="M69 105 L69 128 C73 133 86 133 91 128 L91 105 Z" fill="#F3C9A9" {...INK_STROKE} />

      {/* Синяя мантия */}
      <path
        d="M80 125 C58 125 35 135 23 152 C18 159 16 168 14 176 L146 176 C144 168 142 159 137 152 C125 135 102 125 80 125 Z"
        fill="#3E7FD8"
        {...INK_STROKE}
      />
      {/* Золотистая окантовка по плечам */}
      <path d="M26 153 C36 141 50 134 64 130" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M26 153 C36 141 50 134 64 130" fill="none" stroke="#FFC83D" strokeWidth={4} strokeLinecap="round" />
      <path d="M134 153 C124 141 110 134 96 130" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M134 153 C124 141 110 134 96 130" fill="none" stroke="#FFC83D" strokeWidth={4} strokeLinecap="round" />
      {/* Жёлтый воротник */}
      <path
        d="M62 128 C68 140 74 148 80 153 C86 148 92 140 98 128 C92 124 68 124 62 128 Z"
        fill="#FFC83D"
        {...INK_STROKE}
      />
      <path d="M70 133 C74 140 77 145 80 149 C83 145 86 140 90 133" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={36} y={151} size={7} fill="#FFC83D" />
      <Sparkle x={124} y={150} size={7} fill="#FFC83D" />

      {/* Палочка в правой руке */}
      <Wand x={131} y={139} angle={18} wood="#C9A66B" spark="#FFE27A" />
      <path d="M120 149 C125 141 135 140 142 146 L148 168 L121 168 Z" fill="#3E7FD8" {...INK_STROKE} />
      <path d="M123 146 C128 141 136 140 143 146" fill="none" stroke="#FFC83D" strokeWidth={5} strokeLinecap="round" />
      <circle cx="131" cy="139" r="7" fill="#F6D2B6" {...INK_STROKE} />
      <path d="M127 139 C130 141 133 141 135 138" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />

      {/* Уши и лицо */}
      <circle cx="54" cy="85" r="6.5" fill="#F3C9A9" {...INK_STROKE} />
      <circle cx="106" cy="85" r="6.5" fill="#F3C9A9" {...INK_STROKE} />
      <path
        d="M80 51 C95 51 105 63 105 82 C105 99 95 113 80 115 C65 113 55 99 55 82 C55 63 65 51 80 51 Z"
        fill="#F8D6BC"
        {...INK_STROKE}
      />

      <Blush cx={80} cy={96} gap={38} rx={6.5} ry={3.8} fill="#F0BC68" opacity={0.6} />
      {/* Мечтательная улыбка */}
      <path d="M71 100 Q80 108 89 100" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M77 107 Q80 109 83 107" fill="none" stroke="#C6907C" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M80 86 C82 91 84 94 81 97 C79 98 77 97 76 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

      {/* Длинные светлые пряди и чёлка */}
      <path
        d="M68 33 C52 43 44 63 44 86 C44 108 38 130 42 156 C45 165 52 168 56 160 C52 140 55 116 56 94 C56 76 62 60 74 48 Z"
        fill="#F2D98A"
        {...INK_STROKE}
      />
      <path
        d="M92 33 C108 43 116 63 116 86 C116 108 122 130 118 156 C115 165 108 168 104 160 C108 140 105 116 104 94 C104 76 98 60 86 48 Z"
        fill="#F2D98A"
        {...INK_STROKE}
      />
      <path
        d="M55 80 C52 58 64 37 82 34 C100 36 110 52 108 74 C102 60 92 52 82 52 C70 53 61 63 58 80 Z"
        fill="#F2D98A"
        {...INK_STROKE}
      />
      <path
        d="M51 84 C48 106 47 130 49 150 M109 84 C112 106 113 130 111 150 M65 50 C71 42 78 38 86 37"
        fill="none"
        stroke="#FFF2C4"
        strokeWidth={3.8}
        strokeLinecap="round"
      />
      <path
        d="M59 76 C56 98 57 120 54 141 M101 76 C104 98 103 120 106 141 M82 36 C82 43 85 48 91 51"
        fill="none"
        stroke="#D8C07A"
        strokeWidth={3.2}
        strokeLinecap="round"
      />

      {/* Глаза, ресницы и брови */}
      <Eyes cx={80} cy={83} gap={24} r={5.8} look="right" />
      <path d="M61.5 80 L58 77.5 M98.5 80 L102 77.5" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M62 70 Q68 66 75 69 M98 70 Q92 66 85 69" fill="none" stroke="#B0914A" strokeWidth={3.4} strokeLinecap="round" />

      {/* Серьги-редиски */}
      <path d="M53 92 L53 96 M107 92 L107 96" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M51 93 L48 89 M53 92 L53 88 M55 93 L58 89 M105 93 L102 89 M107 92 L107 88 M109 93 L112 89" fill="none" stroke="#2E6FD0" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M49 96 C49 91 55 91 55 96 C55 101 53 106 52 112 C51 106 49 101 49 96 Z" fill="#FFC83D" {...THIN_STROKE} />
      <path d="M103 96 C103 91 109 91 109 96 C109 101 107 106 106 112 C105 106 103 101 103 96 Z" fill="#FFC83D" {...THIN_STROKE} />
    </>
  ),
};

/* ══════════════════════════════════════════════════════════════════════════
   МОДУЛЬ ВСЕЛЕННОЙ
   ══════════════════════════════════════════════════════════════════════════ */

export const hpModule: UniverseModule = {
  universe: {
    id: 'harry-potter',
    name: 'Гарри Поттер',
    tagline: 'Магия Хогвартса',
    description:
      'Двадцать восемь героев Хогвартса — от Гарри, Гермионы и Дамблдора до профессоров, авроров и тёмных волшебников. Задавай вопросы о факультетах, палочках, внешности и цветах, вычисляй персонажа и не дай себя запутать!',
    meta: '28 персонажей · Магия',
    unit: ['персонаж', 'персонажа', 'персонажей'],
    badge: 'Магия',
    accent: '#8B4DD9',
    accent2: '#FFC400',
    characters: hpCharacters,
    questions: hpQuestions,
    categories: hpCategories,
  },
  portraits: hpPortraits,
};
