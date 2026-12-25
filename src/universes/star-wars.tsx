import { INK, INK_STROKE, Eyes, Blush, Sparkle, type PortraitRenderer } from '../art/ink';
import type { Brawler, CharacterAttrValue, ColorTag, Question, QuestionCategoryMeta } from '../game/types';
import type { UniverseModule } from './types';

/* ─────────────────────────────── Персонажи ─────────────────────────────── */

/** Полная заготовка признаков: каждый новый персонаж задаёт только отличия. */
const blankAttrs: Record<string, CharacterAttrValue> = {
  male: false,
  female: false,
  hero: false,
  villain: false,
  jedi: false,
  sith: false,
  darkSide: false,
  bountyHunter: false,
  pilot: false,
  mentor: false,
  force: false,
  lightsaber: false,
  greenSaber: false,
  blueSaber: false,
  redSaber: false,
  purpleSaber: false,
  whiteSaber: false,
  blaster: false,
  weapon: false,
  jetpack: false,
  flies: false,
  lightning: false,
  robot: false,
  droid: false,
  mask: false,
  headwear: false,
  hood: false,
  armor: false,
  cape: false,
  beard: false,
  alien: false,
  creature: false,
  greenSkin: false,
  fur: false,
  small: false,
  human: false,
  clone: false,
  mandalorian: false,
  royalty: false,
  debut: 'original',
};

const attrsOf = (overrides: Record<string, CharacterAttrValue>): Record<string, CharacterAttrValue> => ({
  ...blankAttrs,
  ...overrides,
});

const characters: Brawler[] = [
  {
    id: 'sw-luke',
    name: 'Люк Скайуокер',
    latin: 'Luke Skywalker',
    artBg: '#FFB347',
    artAccent: '#FF7A00',
    image: '/images/star-wars/sw-luke.jpg',
    meta: 'Джедай · герой',
    icon: 'hero',
    iconLabel: 'Джедай',
    colors: ['green', 'black'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: true,
      villain: false,
      jedi: true,
      sith: false,
      bountyHunter: false,
      pilot: true,
      mentor: false,
      force: true,
      lightsaber: true,
      greenSaber: true,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: true,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-vader',
    name: 'Дарт Вейдер',
    latin: 'Darth Vader',
    artBg: '#7FB8FF',
    artAccent: '#FF3B3B',
    image: '/images/star-wars/sw-vader.jpg',
    meta: 'Ситх · злодей',
    icon: 'villain',
    iconLabel: 'Ситх',
    colors: ['black', 'red'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: true,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: false,
      villain: true,
      jedi: false,
      sith: true,
      bountyHunter: false,
      pilot: true,
      mentor: false,
      force: true,
      lightsaber: true,
      greenSaber: false,
      blueSaber: false,
      redSaber: true,
      blaster: false,
      weapon: true,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: true,
      headwear: true,
      hood: false,
      armor: true,
      cape: true,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-leia',
    name: 'Принцесса Лея',
    latin: 'Princess Leia',
    artBg: '#FF9EC4',
    artAccent: '#D9467E',
    image: '/images/star-wars/sw-leia.jpg',
    meta: 'Лидер повстанцев',
    icon: 'royal',
    iconLabel: 'Принцесса',
    colors: ['white'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: true,
      male: false,
      female: true,
      hero: true,
      villain: false,
      jedi: false,
      sith: false,
      bountyHunter: false,
      pilot: false,
      mentor: false,
      force: false,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: false,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: true,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-han',
    name: 'Хан Соло',
    latin: 'Han Solo',
    artBg: '#2EC4B6',
    artAccent: '#0B8C80',
    image: '/images/star-wars/sw-han.jpg',
    meta: 'Контрабандист',
    icon: 'scout',
    iconLabel: 'Герой',
    colors: ['white', 'black'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: true,
      villain: false,
      jedi: false,
      sith: false,
      bountyHunter: false,
      pilot: true,
      mentor: false,
      force: false,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: true,
      weapon: true,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-yoda',
    name: 'Йода',
    latin: 'Yoda',
    artBg: '#B9A2FF',
    artAccent: '#6C4FE0',
    image: '/images/star-wars/sw-yoda.jpg',
    meta: 'Магистр джедаев',
    icon: 'mage',
    iconLabel: 'Мудрец',
    colors: ['green', 'brown'],
    attrs: {
      debut: 'original',
      human: false,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: true,
      villain: false,
      jedi: true,
      sith: false,
      bountyHunter: false,
      pilot: false,
      mentor: true,
      force: true,
      lightsaber: true,
      greenSaber: true,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: true,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: false,
      alien: true,
      creature: true,
      greenSkin: true,
      fur: false,
      small: true,
    },
  },
  {
    id: 'sw-obi-wan',
    name: 'Оби-Ван Кеноби',
    latin: 'Obi-Wan Kenobi',
    artBg: '#FFD166',
    artAccent: '#E39A1C',
    image: '/images/star-wars/sw-obi-wan.jpg',
    meta: 'Джедай-наставник',
    icon: 'warrior',
    iconLabel: 'Джедай',
    colors: ['blue', 'brown'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: true,
      villain: false,
      jedi: true,
      sith: false,
      bountyHunter: false,
      pilot: true,
      mentor: true,
      force: true,
      lightsaber: true,
      greenSaber: false,
      blueSaber: true,
      redSaber: false,
      blaster: false,
      weapon: true,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: true,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-chewbacca',
    name: 'Чубакка',
    latin: 'Chewbacca',
    artBg: '#6FD3FF',
    artAccent: '#1A8ED6',
    image: '/images/star-wars/sw-chewbacca.jpg',
    meta: 'Вуки · напарник',
    icon: 'warrior',
    iconLabel: 'Герой',
    colors: ['brown'],
    attrs: {
      debut: 'original',
      human: false,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: true,
      villain: false,
      jedi: false,
      sith: false,
      bountyHunter: false,
      pilot: true,
      mentor: false,
      force: false,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: false,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: false,
      droid: false,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: false,
      alien: true,
      creature: true,
      greenSkin: false,
      fur: true,
      small: false,
    },
  },
  {
    id: 'sw-r2d2',
    name: 'R2-D2',
    latin: 'R2-D2',
    artBg: '#FF9F6B',
    artAccent: '#EF6C2D',
    image: '/images/star-wars/sw-r2d2.jpg',
    meta: 'Дроид-астромеханик',
    icon: 'robot',
    iconLabel: 'Дроид',
    colors: ['blue', 'white'],
    attrs: {
      debut: 'original',
      human: false,
      darkSide: false,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: false,
      female: false,
      hero: true,
      villain: false,
      jedi: false,
      sith: false,
      bountyHunter: false,
      pilot: false,
      mentor: false,
      force: false,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: false,
      jetpack: false,
      flies: false,
      lightning: false,
      robot: true,
      droid: true,
      mask: false,
      headwear: false,
      hood: false,
      armor: false,
      cape: false,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: true,
    },
  },
  {
    id: 'sw-boba-fett',
    name: 'Боба Фетт',
    latin: 'Boba Fett',
    artBg: '#FF7EB6',
    artAccent: '#C9186A',
    image: '/images/star-wars/sw-boba-fett.jpg',
    meta: 'Охотник за головами',
    icon: 'villain',
    iconLabel: 'Охотник',
    colors: ['green', 'red', 'yellow'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: false,
      clone: true,
      mandalorian: true,
      royalty: false,
      male: true,
      female: false,
      hero: false,
      villain: true,
      jedi: false,
      sith: false,
      bountyHunter: true,
      pilot: false,
      mentor: false,
      force: false,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: true,
      weapon: true,
      jetpack: true,
      flies: true,
      lightning: false,
      robot: false,
      droid: false,
      mask: true,
      headwear: true,
      hood: false,
      armor: true,
      cape: false,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },
  {
    id: 'sw-palpatine',
    name: 'Император Палпатин',
    latin: 'Emperor Palpatine',
    artBg: '#B8C7FF',
    artAccent: '#4257E8',
    image: '/images/star-wars/sw-palpatine.jpg',
    meta: 'Император · ситх',
    icon: 'villain',
    iconLabel: 'Злодей',
    colors: ['black', 'blue'],
    attrs: {
      debut: 'original',
      human: true,
      darkSide: true,
      clone: false,
      mandalorian: false,
      royalty: false,
      male: true,
      female: false,
      hero: false,
      villain: true,
      jedi: false,
      sith: true,
      bountyHunter: false,
      pilot: false,
      mentor: false,
      force: true,
      lightsaber: false,
      greenSaber: false,
      blueSaber: false,
      redSaber: false,
      blaster: false,
      weapon: false,
      jetpack: false,
      flies: false,
      lightning: true,
      robot: false,
      droid: false,
      mask: false,
      headwear: true,
      hood: true,
      armor: false,
      cape: false,
      beard: false,
      alien: false,
      creature: false,
      greenSkin: false,
      fur: false,
      small: false,
    },
  },

  /* ─────────────────────────── Новые 18 персонажей ─────────────────────── */
  {
    id: 'sw-darth-maul',
    name: 'Дарт Мол',
    latin: 'Darth Maul',
    artBg: '#FFD166',
    artAccent: '#B91C1C',
    image: '/images/star-wars/sw-darth-maul.jpg',
    meta: 'Ситх-забрак',
    icon: 'villain',
    iconLabel: 'Ситх',
    colors: ['red', 'black'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      villain: true,
      sith: true,
      darkSide: true,
      force: true,
      lightsaber: true,
      redSaber: true,
      weapon: true,
      alien: true,
    }),
  },
  {
    id: 'sw-count-dooku',
    name: 'Граф Дуку',
    latin: 'Count Dooku',
    artBg: '#C9B8FF',
    artAccent: '#5B3FD1',
    image: '/images/star-wars/sw-count-dooku.jpg',
    meta: 'Граф · ситх',
    icon: 'villain',
    iconLabel: 'Ситх',
    colors: ['red', 'brown', 'black'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      human: true,
      villain: true,
      sith: true,
      darkSide: true,
      force: true,
      lightsaber: true,
      redSaber: true,
      weapon: true,
      beard: true,
      cape: true,
      mentor: true,
    }),
  },
  {
    id: 'sw-qui-gon-jinn',
    name: 'Квай-Гон Джинн',
    latin: 'Qui-Gon Jinn',
    artBg: '#FFB86B',
    artAccent: '#D97706',
    image: '/images/star-wars/sw-qui-gon-jinn.jpg',
    meta: 'Мудрый наставник',
    icon: 'mage',
    iconLabel: 'Джедай',
    colors: ['brown', 'green'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      human: true,
      hero: true,
      jedi: true,
      force: true,
      lightsaber: true,
      greenSaber: true,
      weapon: true,
      beard: true,
      mentor: true,
    }),
  },
  {
    id: 'sw-mace-windu',
    name: 'Мейс Винду',
    latin: 'Mace Windu',
    artBg: '#FFD84D',
    artAccent: '#8B5CF6',
    image: '/images/star-wars/sw-mace-windu.jpg',
    meta: 'Мастер Винду',
    icon: 'warrior',
    iconLabel: 'Джедай',
    colors: ['purple', 'brown'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      human: true,
      hero: true,
      jedi: true,
      force: true,
      lightsaber: true,
      purpleSaber: true,
      weapon: true,
      mentor: true,
    }),
  },
  {
    id: 'sw-padme-amidala',
    name: 'Падме Амидала',
    latin: 'Padmé Amidala',
    artBg: '#7FD8FF',
    artAccent: '#E85D75',
    image: '/images/star-wars/sw-padme-amidala.jpg',
    meta: 'Королева Набу',
    icon: 'royal',
    iconLabel: 'Королева',
    colors: ['white', 'brown'],
    attrs: attrsOf({
      debut: 'prequel',
      female: true,
      human: true,
      hero: true,
      royalty: true,
      blaster: true,
      weapon: true,
    }),
  },
  {
    id: 'sw-ahsoka-tano',
    name: 'Асока Тано',
    latin: 'Ahsoka Tano',
    artBg: '#8FB8FF',
    artAccent: '#FF8A3D',
    image: '/images/star-wars/sw-ahsoka-tano.jpg',
    meta: 'Тогрута · джедай',
    icon: 'warrior',
    iconLabel: 'Джедай',
    colors: ['white', 'orange'],
    attrs: attrsOf({
      debut: 'prequel',
      female: true,
      hero: true,
      jedi: true,
      force: true,
      lightsaber: true,
      whiteSaber: true,
      weapon: true,
      alien: true,
      headwear: true,
      hood: true,
      cape: true,
      pilot: true,
    }),
  },
  {
    id: 'sw-captain-rex',
    name: 'Капитан Рекс',
    latin: 'Captain Rex',
    artBg: '#FFB347',
    artAccent: '#2F80ED',
    image: '/images/star-wars/sw-captain-rex.jpg',
    meta: 'Капитан-клон',
    icon: 'warrior',
    iconLabel: 'Клон',
    colors: ['blue', 'white', 'orange'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      human: true,
      hero: true,
      clone: true,
      blaster: true,
      weapon: true,
      armor: true,
      headwear: true,
      mask: true,
    }),
  },
  {
    id: 'sw-stormtrooper',
    name: 'Штурмовик',
    latin: 'Stormtrooper',
    artBg: '#FF8E72',
    artAccent: '#2B2D42',
    image: '/images/star-wars/sw-stormtrooper.jpg',
    meta: 'Солдат Империи',
    icon: 'villain',
    iconLabel: 'Штурмовик',
    colors: ['white', 'black'],
    attrs: attrsOf({
      debut: 'original',
      male: true,
      human: true,
      villain: true,
      blaster: true,
      weapon: true,
      armor: true,
      headwear: true,
      mask: true,
    }),
  },
  {
    id: 'sw-jabba-the-hutt',
    name: 'Джабба Хатт',
    latin: 'Jabba the Hutt',
    artBg: '#FFD166',
    artAccent: '#C97B2D',
    image: '/images/star-wars/sw-jabba-the-hutt.jpg',
    meta: 'Криминальный босс',
    icon: 'villain',
    iconLabel: 'Хатт',
    colors: ['brown', 'green'],
    attrs: attrsOf({
      debut: 'original',
      male: true,
      villain: true,
      alien: true,
      creature: true,
    }),
  },
  {
    id: 'sw-jango-fett',
    name: 'Джанго Фетт',
    latin: 'Jango Fett',
    artBg: '#FF9F6B',
    artAccent: '#3B82F6',
    image: '/images/star-wars/sw-jango-fett.jpg',
    meta: 'Мандалорский воин',
    icon: 'villain',
    iconLabel: 'Охотник',
    colors: ['blue', 'white'],
    attrs: attrsOf({
      debut: 'prequel',
      male: true,
      human: true,
      villain: true,
      bountyHunter: true,
      mandalorian: true,
      blaster: true,
      weapon: true,
      armor: true,
      headwear: true,
      mask: true,
      jetpack: true,
      flies: true,
      pilot: true,
    }),
  },
  {
    id: 'sw-mandalorian',
    name: 'Мандалорец',
    latin: 'The Mandalorian',
    artBg: '#7EE0C3',
    artAccent: '#2F80ED',
    image: '/images/star-wars/sw-mandalorian.jpg',
    meta: 'Охотник с сердцем',
    icon: 'warrior',
    iconLabel: 'Мандалорец',
    colors: ['blue', 'black'],
    attrs: attrsOf({
      debut: 'series',
      male: true,
      human: true,
      hero: true,
      bountyHunter: true,
      mandalorian: true,
      blaster: true,
      weapon: true,
      armor: true,
      headwear: true,
      mask: true,
      cape: true,
      jetpack: true,
      flies: true,
      pilot: true,
    }),
  },
  {
    id: 'sw-grogu',
    name: 'Грогу',
    latin: 'Grogu',
    artBg: '#FF9EC4',
    artAccent: '#7BC96F',
    image: '/images/star-wars/sw-grogu.jpg',
    meta: 'Одарённый Силой',
    icon: 'creature',
    iconLabel: 'Малыш',
    colors: ['green', 'brown'],
    attrs: attrsOf({
      debut: 'series',
      male: true,
      hero: true,
      force: true,
      alien: true,
      creature: true,
      greenSkin: true,
      small: true,
    }),
  },
  {
    id: 'sw-rey',
    name: 'Рей',
    latin: 'Rey',
    artBg: '#FFD166',
    artAccent: '#3B82F6',
    image: '/images/star-wars/sw-rey.jpg',
    meta: 'Девушка с Джакку',
    icon: 'hero',
    iconLabel: 'Джедай',
    colors: ['blue', 'white', 'brown'],
    attrs: attrsOf({
      debut: 'sequel',
      female: true,
      human: true,
      hero: true,
      jedi: true,
      force: true,
      lightsaber: true,
      blueSaber: true,
      weapon: true,
      pilot: true,
    }),
  },
  {
    id: 'sw-finn',
    name: 'Финн',
    latin: 'Finn',
    artBg: '#7FD8FF',
    artAccent: '#F26B3A',
    image: '/images/star-wars/sw-finn.jpg',
    meta: 'Бывший штурмовик',
    icon: 'scout',
    iconLabel: 'Герой',
    colors: ['brown', 'white', 'blue'],
    attrs: attrsOf({
      debut: 'sequel',
      male: true,
      human: true,
      hero: true,
      blaster: true,
      weapon: true,
    }),
  },
  {
    id: 'sw-kylo-ren',
    name: 'Кайло Рен',
    latin: 'Kylo Ren',
    artBg: '#9BB8FF',
    artAccent: '#E63946',
    image: '/images/star-wars/sw-kylo-ren.jpg',
    meta: 'Тёмный воин',
    icon: 'villain',
    iconLabel: 'Тёмный воин',
    colors: ['black', 'red'],
    attrs: attrsOf({
      debut: 'sequel',
      male: true,
      human: true,
      villain: true,
      darkSide: true,
      force: true,
      lightsaber: true,
      redSaber: true,
      weapon: true,
      pilot: true,
    }),
  },
  {
    id: 'sw-bb8',
    name: 'BB-8',
    latin: 'BB-8',
    artBg: '#7FB8FF',
    artAccent: '#FF9F1C',
    image: '/images/star-wars/sw-bb8.jpg',
    meta: 'Верный дроид',
    icon: 'robot',
    iconLabel: 'Дроид',
    colors: ['white', 'orange'],
    attrs: attrsOf({
      debut: 'sequel',
      hero: true,
      robot: true,
      droid: true,
      small: true,
    }),
  },
  {
    id: 'sw-c3po',
    name: 'C-3PO',
    latin: 'C-3PO',
    artBg: '#6C7BFF',
    artAccent: '#FFC400',
    image: '/images/star-wars/sw-c3po.jpg',
    meta: 'Дроид-переводчик',
    icon: 'robot',
    iconLabel: 'Дроид',
    colors: ['yellow'],
    attrs: attrsOf({
      debut: 'original',
      hero: true,
      robot: true,
      droid: true,
    }),
  },
  {
    id: 'sw-maz-kanata',
    name: 'Маз Каната',
    latin: 'Maz Kanata',
    artBg: '#7FD8FF',
    artAccent: '#F97316',
    image: '/images/star-wars/sw-maz-kanata.jpg',
    meta: 'Хозяйка таверны',
    icon: 'scout',
    iconLabel: 'Пиратка',
    colors: ['orange', 'brown'],
    attrs: attrsOf({
      debut: 'sequel',
      female: true,
      hero: true,
      alien: true,
      creature: true,
      small: true,
    }),
  },
];

/* ─────────────────────────────── Категории ─────────────────────────────── */

const categories: QuestionCategoryMeta[] = [
  {
    id: 'side',
    label: 'Сторона',
    hint: 'Герой или злодей, джедай, ситх или тёмная сторона Силы — выбирай лагерь персонажа.',
    icon: 'shield',
  },
  {
    id: 'powers',
    label: 'Силы',
    hint: 'Сила, световой меч, бластер, реактивный ранец и молнии Силы.',
    icon: 'zap',
  },
  {
    id: 'identity',
    label: 'Кто это',
    hint: 'Пол и вид: человек или инопланетянин, дроид, клон, мандалорец, охотник за головами.',
    icon: 'users',
  },
  {
    id: 'look',
    label: 'Внешность',
    hint: 'Смотрим на портрет: маска, головной убор, плащ, борода, броня и рост.',
    icon: 'glasses',
  },
  {
    id: 'color',
    label: 'Цвета',
    hint: 'Считаем заметные цвета самого персонажа, а не фона карточки.',
    icon: 'palette',
  },
  {
    id: 'era',
    label: 'Эпоха',
    hint: 'Где персонаж появился впервые: приквелы, оригинальная трилогия, сиквелы или сериал.',
    icon: 'calendar',
  },
];

/* ─────────────────────────────── Вопросы ───────────────────────────────── */

const COLOR_QUESTIONS: { tag: ColorTag; label: string; adjective: string }[] = [
  { tag: 'red', label: 'Красный', adjective: 'красный' },
  { tag: 'blue', label: 'Синий', adjective: 'синий' },
  { tag: 'green', label: 'Зелёный', adjective: 'зелёный' },
  { tag: 'yellow', label: 'Жёлтый', adjective: 'жёлтый' },
  { tag: 'orange', label: 'Оранжевый', adjective: 'оранжевый' },
  { tag: 'purple', label: 'Фиолетовый', adjective: 'фиолетовый' },
  { tag: 'black', label: 'Чёрный', adjective: 'чёрный' },
  { tag: 'white', label: 'Белый', adjective: 'белый' },
  { tag: 'brown', label: 'Коричневый', adjective: 'коричневый' },
];

const questions: Question[] = [
  /* Сторона */
  {
    id: 'sw-side-hero',
    category: 'side',
    label: 'Герой',
    text: 'Твой персонаж сражается на стороне добра?',
    predicate: (b) => b.attrs?.hero === true,
  },
  {
    id: 'sw-side-villain',
    category: 'side',
    label: 'Злодей',
    text: 'Твой персонаж — злодей?',
    predicate: (b) => b.attrs?.villain === true,
  },
  {
    id: 'sw-side-jedi',
    category: 'side',
    label: 'Джедай',
    text: 'Твой персонаж — джедай?',
    predicate: (b) => b.attrs?.jedi === true,
  },
  {
    id: 'sw-side-sith',
    category: 'side',
    label: 'Ситх',
    text: 'Твой персонаж — ситх?',
    predicate: (b) => b.attrs?.sith === true,
  },
  {
    id: 'sw-side-darkside',
    category: 'side',
    label: 'Тёмная сторона',
    text: 'Твой персонаж использует тёмную сторону Силы?',
    predicate: (b) => b.attrs?.darkSide === true,
  },

  /* Силы */
  {
    id: 'sw-power-force',
    category: 'powers',
    label: 'Сила',
    text: 'Твой персонаж владеет Силой?',
    predicate: (b) => b.attrs?.force === true,
  },
  {
    id: 'sw-power-lightsaber',
    category: 'powers',
    label: 'Световой меч',
    text: 'У твоего персонажа есть световой меч?',
    predicate: (b) => b.attrs?.lightsaber === true,
  },
  {
    id: 'sw-power-blaster',
    category: 'powers',
    label: 'Бластер',
    text: 'Твой персонаж пользуется бластером?',
    predicate: (b) => b.attrs?.blaster === true,
  },
  {
    id: 'sw-power-jetpack',
    category: 'powers',
    label: 'Реактивный ранец',
    text: 'Твой персонаж летает с реактивным ранцем?',
    predicate: (b) => b.attrs?.jetpack === true,
  },
  {
    id: 'sw-power-lightning',
    category: 'powers',
    label: 'Молнии Силы',
    text: 'Твой персонаж мечет молнии Силы?',
    predicate: (b) => b.attrs?.lightning === true,
  },

  /* Кто это */
  {
    id: 'sw-identity-droid',
    category: 'identity',
    label: 'Дроид',
    text: 'Твой персонаж — робот или дроид?',
    predicate: (b) => b.attrs?.droid === true,
  },
  {
    id: 'sw-identity-human',
    category: 'identity',
    label: 'Человек',
    text: 'Твой персонаж — человек?',
    predicate: (b) => b.attrs?.human === true,
  },
  {
    id: 'sw-identity-female',
    category: 'identity',
    label: 'Женщина',
    text: 'Твой персонаж — женщина?',
    predicate: (b) => b.attrs?.female === true,
  },
  {
    id: 'sw-identity-clone',
    category: 'identity',
    label: 'Клон',
    text: 'Твой персонаж — клон?',
    predicate: (b) => b.attrs?.clone === true,
  },
  {
    id: 'sw-identity-mandalorian',
    category: 'identity',
    label: 'Мандалорский шлем',
    text: 'Твой персонаж носит мандалорский шлем?',
    predicate: (b) => b.attrs?.mandalorian === true,
  },
  {
    id: 'sw-identity-bounty-hunter',
    category: 'identity',
    label: 'Охотник за головами',
    text: 'Твой персонаж — охотник за головами?',
    predicate: (b) => b.attrs?.bountyHunter === true,
  },
  {
    id: 'sw-identity-royalty',
    category: 'identity',
    label: 'Принцесса или королева',
    text: 'Твой персонаж — принцесса или королева?',
    predicate: (b) => b.attrs?.royalty === true,
  },
  {
    id: 'sw-identity-alien',
    category: 'identity',
    label: 'Инопланетянин',
    text: 'Твой персонаж — инопланетянин или покрытое шерстью существо?',
    predicate: (b) => b.attrs?.alien === true,
  },

  /* Внешность */
  {
    id: 'sw-look-mask',
    category: 'look',
    label: 'Маска',
    text: 'На лице твоего персонажа есть маска или глухой шлем?',
    predicate: (b) => b.attrs?.mask === true,
  },
  {
    id: 'sw-look-headwear',
    category: 'look',
    label: 'Головной убор',
    text: 'На голове у твоего персонажа шлем, капюшон или другой головной убор?',
    predicate: (b) => b.attrs?.headwear === true,
  },
  {
    id: 'sw-look-cape',
    category: 'look',
    label: 'Плащ',
    text: 'У твоего персонажа есть плащ или накидка?',
    predicate: (b) => b.attrs?.cape === true,
  },
  {
    id: 'sw-look-beard',
    category: 'look',
    label: 'Борода',
    text: 'У твоего персонажа есть борода?',
    predicate: (b) => b.attrs?.beard === true,
  },
  {
    id: 'sw-look-small',
    category: 'look',
    label: 'Маленький рост',
    text: 'Твой персонаж маленького роста?',
    predicate: (b) => b.attrs?.small === true,
  },
  {
    id: 'sw-look-armor',
    category: 'look',
    label: 'Броня',
    text: 'Твой персонаж носит броню?',
    predicate: (b) => b.attrs?.armor === true,
  },

  /* Цвета */
  ...COLOR_QUESTIONS.map<Question>(({ tag, label, adjective }) => ({
    id: `sw-color-${tag}`,
    category: 'color',
    label,
    text: `В образе твоего персонажа есть ${adjective} цвет?`,
    predicate: (b) => (b.colors ?? []).includes(tag),
  })),

  /* Эпоха */
  {
    id: 'sw-era-prequel',
    category: 'era',
    label: 'Приквелы',
    text: 'Твой персонаж впервые появился в эпохе приквелов (Эпизоды I–III и «Войны клонов»)?',
    predicate: (b) => b.attrs?.debut === 'prequel',
  },
  {
    id: 'sw-era-original',
    category: 'era',
    label: 'Оригинальная трилогия',
    text: 'Твой персонаж впервые появился в оригинальной трилогии (Эпизоды IV–VI)?',
    predicate: (b) => b.attrs?.debut === 'original',
  },
  {
    id: 'sw-era-sequel',
    category: 'era',
    label: 'Сиквелы',
    text: 'Твой персонаж впервые появился в трилогии сиквелов (Эпизоды VII–IX)?',
    predicate: (b) => b.attrs?.debut === 'sequel',
  },
  {
    id: 'sw-era-series',
    category: 'era',
    label: 'Сериал «Мандалорец»',
    text: 'Твой персонаж впервые появился в сериале «Мандалорец»?',
    predicate: (b) => b.attrs?.debut === 'series',
  },
];

/* ─────────────────────────────── Портреты ──────────────────────────────── */

const portraits: Record<string, PortraitRenderer> = {
  /* ───────────────────────────── Люк Скайуокер ───────────────────────────── */
  'sw-luke': () => (
    <>
      {/* Чёрная туника джедая */}
      <path d="M14 164 C16 143 36 129 62 122 L98 122 C124 129 144 143 146 164 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M62 122 L80 144 L72 164 L44 164 C48 146 54 133 62 122 Z" fill="#2E2E3A" {...INK_STROKE} />
      <path d="M98 122 L80 144 L88 164 L116 164 C112 146 106 133 98 122 Z" fill="#2E2E3A" {...INK_STROKE} />
      <path d="M80 144 L80 164" fill="none" stroke={INK} strokeWidth={3.4} />
      <path d="M36 146 C42 139 50 135 58 133" fill="none" stroke="#444454" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M124 146 C118 139 110 135 102 133" fill="none" stroke="#444454" strokeWidth={3.2} strokeLinecap="round" />

      {/* Шея */}
      <rect x="70" y="102" width="20" height="27" rx="7" fill="#E8B383" {...INK_STROKE} />
      <path d="M72 115 C76 121 84 121 88 115 L88 123 C84 127 76 127 72 123 Z" fill="#C9935F" />

      {/* Волосы сзади */}
      <path d="M45 86 C40 62 52 34 80 32 C108 34 120 62 115 86 L112 100 L48 100 Z" fill="#C9A05A" {...INK_STROKE} />
      <ellipse cx="48" cy="86" rx="7" ry="9" fill="#F2BE8C" {...INK_STROKE} />
      <ellipse cx="112" cy="86" rx="7" ry="9" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M46 85 C48 88 49 90 49 93" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M114 85 C112 88 111 90 111 93" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />

      {/* Лицо */}
      <path d="M50 82 C50 58 62 47 80 47 C98 47 110 58 110 82 C110 102 99 117 80 118 C61 117 50 102 50 82 Z" fill="#F4C193" {...INK_STROKE} />
      <Blush cx={80} cy={101} gap={44} rx={6} ry={3.2} fill="#EF8A66" opacity={0.3} />
      <Eyes cx={80} cy={83} gap={23} r={5.6} pupil="#2A2118" look="right" />
      <path d="M59 73 Q67 68 75 72" fill="none" stroke="#9A7438" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M85 72 Q93 68 101 73" fill="none" stroke="#9A7438" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M80 86 C83 90 83 93 79 94" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M69 101 Q81 108 93 99" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M93 99 Q96 97 96 94" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M78 111 Q80 112 82 111" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />

      {/* Светлые волосы: объём и чёлка */}
      <path d="M46 84 C40 58 54 30 80 29 C106 30 120 58 114 84 C112 72 108 62 100 56 C92 64 78 68 64 62 C58 68 53 75 50 86 Z" fill="#DBB56D" {...INK_STROKE} />
      <path d="M64 62 C72 48 88 42 102 54 C94 54 86 58 80 66 C74 64 68 63 64 62 Z" fill="#E9C784" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M48 84 C44 90 44 98 48 104 C52 98 53 90 53 84 Z" fill="#D3AC66" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M112 84 C116 90 116 98 112 104 C108 98 107 90 107 84 Z" fill="#D3AC66" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M58 48 C66 37 80 33 92 36" fill="none" stroke="#F3D491" strokeWidth={4} strokeLinecap="round" />
      <path d="M54 62 C58 52 66 44 76 40" fill="none" stroke="#B88E4A" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M96 44 C102 48 106 54 109 62" fill="none" stroke="#B88E4A" strokeWidth={3.2} strokeLinecap="round" />

      {/* Зелёный световой меч */}
      <path d="M110 164 C111 152 116 145 127 143 L134 164 Z" fill="#2E2E3A" {...INK_STROKE} />
      <path d="M124 131 L141 51" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M124 131 L141 51" fill="none" stroke="#4FE06B" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M125 128 L140 57" fill="none" stroke="#D8FFDC" strokeWidth={2.6} strokeLinecap="round" />
      <Sparkle x={137} y={70} size={5} fill="#D8FFDC" />
      <path d="M128 129 L118 160" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M128 129 L118 160" fill="none" stroke="#C8D2DE" strokeWidth={7} strokeLinecap="round" />
      <path d="M125 141 L121 153" fill="none" stroke="#3A3F48" strokeWidth={7} strokeLinecap="round" />
      <circle cx="128" cy="129" r="5" fill="#DCE4EF" stroke={INK} strokeWidth={3.4} />
      <circle cx="119" cy="145" r="9" fill="#262631" {...INK_STROKE} />
      <path d="M113 142 L124 143 M112 147 L123 148" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ───────────────────────────── Дарт Вейдер ────────────────────────────── */
  'sw-vader': () => (
    <>
      {/* Чёрный плащ */}
      <path d="M6 164 C8 136 30 116 60 109 L100 109 C130 116 152 136 154 164 Z" fill="#15151C" {...INK_STROKE} />
      <path d="M20 156 C22 146 28 138 38 132" fill="none" stroke="#2C2C3A" strokeWidth={4} strokeLinecap="round" />
      <path d="M140 156 C138 146 132 138 122 132" fill="none" stroke="#2C2C3A" strokeWidth={4} strokeLinecap="round" />

      {/* Наплечники */}
      <path d="M8 164 C10 146 24 131 46 122 L62 124 L56 164 Z" fill="#252530" {...INK_STROKE} />
      <path d="M152 164 C150 146 136 131 114 122 L98 124 L104 164 Z" fill="#252530" {...INK_STROKE} />
      <path d="M18 154 C22 144 30 136 42 131" fill="none" stroke="#3D3D4E" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M142 154 C138 144 130 136 118 131" fill="none" stroke="#3D3D4E" strokeWidth={3.8} strokeLinecap="round" />

      {/* Нагрудник */}
      <path d="M48 130 L80 138 L112 130 L118 164 L42 164 Z" fill="#1D1D27" {...INK_STROKE} />
      <path d="M56 136 L80 142 L104 136" fill="none" stroke="#353545" strokeWidth={3.2} strokeLinecap="round" />

      {/* Панель управления на груди */}
      <rect x="66" y="146" width="28" height="16" rx="3.5" fill="#33333F" {...INK_STROKE} />
      <circle cx="73" cy="152" r="2.6" fill="#FF3B3B" stroke={INK} strokeWidth={2.2} />
      <circle cx="80" cy="152" r="2.6" fill="#FF3B3B" stroke={INK} strokeWidth={2.2} />
      <rect x="85" y="148" width="5" height="4" rx="1" fill="#C8D2DE" stroke={INK} strokeWidth={1.8} />
      <rect x="85" y="155" width="5" height="4" rx="1" fill="#8B95A6" stroke={INK} strokeWidth={1.8} />

      {/* Шея */}
      <rect x="67" y="102" width="26" height="20" rx="5" fill="#121218" {...INK_STROKE} />

      {/* Боковые «уши» шлема */}
      <path d="M42 70 L28 104 C26 112 36 116 48 112 L56 106 Z" fill="#15151C" {...INK_STROKE} />
      <path d="M118 70 L132 104 C134 112 124 116 112 112 L104 106 Z" fill="#15151C" {...INK_STROKE} />

      {/* Купол и нижняя часть шлема */}
      <path d="M80 24 C104 24 121 44 121 70 L121 80 L39 80 L39 70 C39 44 56 24 80 24 Z" fill="#22222D" {...INK_STROKE} />
      <path d="M39 78 L121 78 L115 104 C110 113 96 117 80 117 C64 117 50 113 45 104 Z" fill="#1B1B24" {...INK_STROKE} />
      <path d="M56 50 C62 37 74 30 90 31 C78 36 67 44 61 57 Z" fill="#3E3E50" />
      <path d="M80 26 L80 56" fill="none" stroke="#4F4F63" strokeWidth={4} strokeLinecap="round" />
      <path d="M52 58 C48 48 52 38 60 32" fill="none" stroke="#343444" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M108 58 C112 48 108 38 100 32" fill="none" stroke="#343444" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M43 62 C56 54 104 54 117 62 L117 69 C104 62 56 62 43 69 Z" fill="#30303E" {...INK_STROKE} />

      {/* Глаза-линзы */}
      <path d="M51 71 L68 66 L72 76 L56 82 Z" fill="#0B0B0F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M109 71 L92 66 L88 76 L104 82 Z" fill="#0B0B0F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M56 75 L65 71 L67 75 L58 79 Z" fill="#FF3B3B" />
      <path d="M104 75 L95 71 L93 75 L102 79 Z" fill="#FF3B3B" />
      <circle cx="60" cy="74" r="1.5" fill="#FFD9D9" />
      <circle cx="100" cy="74" r="1.5" fill="#FFD9D9" />

      {/* Клыки-щёки */}
      <path d="M53 86 L62 89 L60 104 L51 97 Z" fill="#B8C2D0" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M107 86 L98 89 L100 104 L109 97 Z" fill="#B8C2D0" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

      {/* Респиратор */}
      <path d="M69 89 L91 89 L88 110 L72 110 Z" fill="#262632" {...INK_STROKE} />
      <path d="M76 92 L76 107 M80 92 L80 108 M84 92 L84 107" fill="none" stroke="#9AA4B5" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M64 79 L74 82 L76 89 L68 87 Z" fill="#2D2D3A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M96 79 L86 82 L84 89 L92 87 Z" fill="#2D2D3A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx="59" cy="106" r="2" fill="#8B95A6" />
      <circle cx="101" cy="106" r="2" fill="#8B95A6" />

      {/* Красный световой меч */}
      <path d="M6 164 C8 152 14 146 22 145 L32 164 Z" fill="#20202A" {...INK_STROKE} />
      <path d="M28 132 L47 54" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M28 132 L47 54" fill="none" stroke="#FF2D2D" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M29 128 L46 60" fill="none" stroke="#FFC2B8" strokeWidth={2.6} strokeLinecap="round" />
      <Sparkle x={43} y={72} size={5} fill="#FFD9D9" />
      <path d="M29 130 L22 160" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M29 130 L22 160" fill="none" stroke="#C8D2DE" strokeWidth={7} strokeLinecap="round" />
      <path d="M27 139 L24 150" fill="none" stroke="#3A3F48" strokeWidth={7} strokeLinecap="round" />
      <circle cx="29" cy="130" r="5" fill="#DCE4EF" stroke={INK} strokeWidth={3.4} />
      <circle cx="24" cy="147" r="9" fill="#262631" {...INK_STROKE} />
      <path d="M18 144 L29 145 M17 149 L28 150" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ───────────────────────────── Принцесса Лея ──────────────────────────── */
  'sw-leia': () => (
    <>
      {/* Белый плащ-накидка */}
      <path d="M10 164 C14 140 36 124 60 118 L100 118 C124 124 146 140 150 164 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M28 154 C34 143 44 136 54 133" fill="none" stroke="#D6D0E0" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M132 154 C126 143 116 136 106 133" fill="none" stroke="#D6D0E0" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M22 160 C24 152 28 146 34 142" fill="none" stroke="#D6D0E0" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M138 160 C136 152 132 146 126 142" fill="none" stroke="#D6D0E0" strokeWidth={3.2} strokeLinecap="round" />

      {/* Платье */}
      <path d="M62 122 L80 136 L98 122 L108 164 L52 164 Z" fill="#F8F4EA" {...INK_STROKE} />
      <path d="M80 138 L80 164" fill="none" stroke="#D6D0E0" strokeWidth={3} strokeLinecap="round" />

      {/* Шея */}
      <rect x="72" y="102" width="16" height="27" rx="6" fill="#F6CFAE" {...INK_STROKE} />
      <path d="M74 115 C77 120 83 120 86 115 L86 123 C83 127 77 127 74 123 Z" fill="#D9A886" />

      {/* Воротник-накидка и брошь */}
      <path d="M60 119 C50 124 42 132 36 142 C48 142 60 137 72 128 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M100 119 C110 124 118 132 124 142 C112 142 100 137 88 128 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M46 136 C52 131 58 128 64 126" fill="none" stroke="#D6D0E0" strokeWidth={3} strokeLinecap="round" />
      <path d="M114 136 C108 131 102 128 96 126" fill="none" stroke="#D6D0E0" strokeWidth={3} strokeLinecap="round" />
      <circle cx="80" cy="132" r="7.5" fill="#DCE4EF" {...INK_STROKE} />
      <circle cx="80" cy="132" r="3" fill="#8B95A6" stroke={INK} strokeWidth={2.4} />

      {/* Волосы сзади и знаменитые пучки */}
      <path d="M47 86 C44 58 58 40 80 40 C102 40 116 58 113 86 L111 96 L49 96 Z" fill="#5A3524" {...INK_STROKE} />
      <g>
        <circle cx="42" cy="57" r="17" fill="#5A3524" {...INK_STROKE} />
        <path d="M40 59 C38 53 43 49 48 51 C53 53 54 60 49 63 C45 65 40 62 40 58 C40 55 43 54 45 56" fill="none" stroke="#3F2417" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M31 51 C34 43 42 40 50 42" fill="none" stroke="#8A5638" strokeWidth={3.6} strokeLinecap="round" />
      </g>
      <g transform="translate(160 0) scale(-1 1)">
        <circle cx="42" cy="57" r="17" fill="#5A3524" {...INK_STROKE} />
        <path d="M40 59 C38 53 43 49 48 51 C53 53 54 60 49 63 C45 65 40 62 40 58 C40 55 43 54 45 56" fill="none" stroke="#3F2417" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M31 51 C34 43 42 40 50 42" fill="none" stroke="#8A5638" strokeWidth={3.6} strokeLinecap="round" />
      </g>

      {/* Лицо */}
      <path d="M51 82 C51 60 63 48 80 48 C97 48 109 60 109 82 C109 101 98 115 80 116 C62 115 51 101 51 82 Z" fill="#F6CFAE" {...INK_STROKE} />
      <Blush cx={80} cy={100} gap={42} rx={6} ry={3.4} fill="#F08A8A" opacity={0.35} />
      <Eyes cx={80} cy={83} gap={22} r={5.4} pupil="#3A2118" look="right" />
      <path d="M60 73 Q68 69 75 72" fill="none" stroke="#5A3524" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M85 72 Q92 69 100 73" fill="none" stroke="#5A3524" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M57 80 L53 78 M57 84 L53 85" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M103 80 L107 78 M103 84 L107 85" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M80 87 C83 91 83 94 79 95" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M72 102 Q80 106 88 102" fill="none" stroke="#C96F7E" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M69 101 Q80 110 91 101" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M74 106 Q80 110 86 106" fill="none" stroke="#D98C8C" strokeWidth={2.6} strokeLinecap="round" />

      {/* Волосы: пробор и обрамление */}
      <path d="M48 86 C44 58 58 38 80 38 C102 38 116 58 112 86 C110 76 106 67 98 62 C92 68 84 68 80 62 C76 68 68 68 62 62 C54 67 50 76 48 86 Z" fill="#5A3524" {...INK_STROKE} />
      <path d="M48 84 C45 92 46 100 50 105 C52 98 53 90 52 84 Z" fill="#5A3524" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M112 84 C115 92 114 100 110 105 C108 98 107 90 108 84 Z" fill="#5A3524" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M62 53 C68 45 76 42 84 43" fill="none" stroke="#8A5638" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M98 53 C92 45 84 42 76 43" fill="none" stroke="#8A5638" strokeWidth={3.6} strokeLinecap="round" />
    </>
  ),

  /* ─────────────────────────────── Хан Соло ─────────────────────────────── */
  'sw-han': () => (
    <>
      {/* Белая рубашка */}
      <path d="M16 164 C18 143 38 129 62 122 L98 122 C122 129 142 143 144 164 Z" fill="#FFFDF5" {...INK_STROKE} />

      {/* Чёрный жилет */}
      <path d="M62 122 C42 129 26 142 18 164 L68 164 L74 138 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M98 122 C118 129 134 142 142 164 L92 164 L86 138 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M38 144 C44 136 52 131 60 128" fill="none" stroke="#3C3C4A" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M122 144 C116 136 108 131 100 128" fill="none" stroke="#3C3C4A" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M34 154 C42 156 50 157 58 157" fill="none" stroke="#3C3C4A" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="44" cy="150" r="2.4" fill="#8B95A6" stroke={INK} strokeWidth={2} />
      <circle cx="116" cy="150" r="2.4" fill="#8B95A6" stroke={INK} strokeWidth={2} />

      {/* Шея */}
      <rect x="70" y="102" width="20" height="28" rx="7" fill="#E8B58A" {...INK_STROKE} />
      <path d="M72 115 C76 121 84 121 88 115 L88 123 C84 127 76 127 72 123 Z" fill="#C9925F" />

      {/* Воротник рубашки и планка */}
      <path d="M62 122 L80 138 L70 146 C62 140 57 131 57 124 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M98 122 L80 138 L90 146 C98 140 103 131 103 124 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M81 139 L84 164" fill="none" stroke="#CFC9DA" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="83.5" cy="149" r="2.4" fill="#E3DFEA" stroke={INK} strokeWidth={2.2} />
      <circle cx="84.5" cy="158" r="2.4" fill="#E3DFEA" stroke={INK} strokeWidth={2.2} />

      {/* Волосы сзади */}
      <path d="M45 86 C40 62 54 38 80 36 C106 38 120 62 115 86 L114 102 C108 105 102 100 100 94 L60 94 C58 100 52 105 46 102 Z" fill="#5B3A26" {...INK_STROKE} />
      <ellipse cx="48" cy="85" rx="6.5" ry="8.5" fill="#F2BE8C" {...INK_STROKE} />
      <ellipse cx="112" cy="85" rx="6.5" ry="8.5" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M46 84 C48 86 49 89 49 91" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M114 84 C112 86 111 89 111 91" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />

      {/* Лицо */}
      <path d="M51 82 C51 58 63 46 80 46 C97 46 109 58 109 82 C109 101 99 117 80 118 C61 117 51 101 51 82 Z" fill="#F2BE8C" {...INK_STROKE} />
      <Eyes cx={80} cy={84} gap={23} r={5.5} pupil={INK} look="left" />
      <path d="M58 75 Q66 70 75 74" fill="none" stroke="#3D2517" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M85 74 Q94 70 102 75" fill="none" stroke="#3D2517" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M81 87 C84 91 83 95 79 96" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M68 102 Q82 110 94 100" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M94 100 Q98 98 97 94" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M75 110 Q80 112 85 110" fill="none" stroke="#C98F60" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M56 96 Q58 100 61 102" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M104 96 Q102 100 99 102" fill="none" stroke="#C98F60" strokeWidth={2.6} strokeLinecap="round" />

      {/* Причёска: объёмная укладка с пробором */}
      <path d="M47 86 C42 60 54 36 82 35 C104 35 119 54 114 84 C112 74 108 66 102 60 C92 64 76 68 62 64 C56 70 51 78 49 88 Z" fill="#5B3A26" {...INK_STROKE} />
      <path d="M56 62 C62 48 80 40 98 44 C108 46 114 54 115 66 C108 60 100 58 92 60 C84 62 76 64 70 68 C66 66 60 64 56 62 Z" fill="#6B452D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M49 84 C46 92 46 100 50 106 C53 98 53 90 52 84 Z" fill="#5B3A26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M111 84 C114 92 114 100 110 106 C107 98 107 90 108 84 Z" fill="#5B3A26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 50 C70 40 86 38 98 46" fill="none" stroke="#8A5C3A" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M68 58 C76 52 86 50 94 52" fill="none" stroke="#8A5C3A" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M50 74 C52 64 58 54 66 48" fill="none" stroke="#3D2517" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M104 46 C110 52 113 60 114 68" fill="none" stroke="#3D2517" strokeWidth={3.2} strokeLinecap="round" />

      {/* Рукав, бластер и рука */}
      <path d="M24 164 C28 155 37 148 47 146 L58 164 Z" fill="#1F1F29" {...INK_STROKE} />
      <path d="M48 143 L17 113" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M48 143 L17 113" fill="none" stroke="#8B96A8" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M46 140 L20 116" fill="none" stroke="#C8D2DE" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx="17" cy="113" r="5.5" fill="#B8C2D0" stroke={INK} strokeWidth={3.4} />
      <circle cx="17" cy="113" r="2.2" fill="#2B3038" />
      <path d="M46 128 L25 105" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <path d="M46 128 L25 105" fill="none" stroke="#6C7688" strokeWidth={6} strokeLinecap="round" />
      <circle cx="25" cy="105" r="4" fill="#DCE4EF" stroke={INK} strokeWidth={3} />
      <path d="M47 143 L55 162" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M47 143 L55 162" fill="none" stroke="#3B3F4A" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx="50" cy="152" rx="10" ry="9" fill="#F2BE8C" {...INK_STROKE} />
      <path d="M43 150 L54 148 M43 155 L54 153" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ───────────────────────────────── Йода ───────────────────────────────── */
  'sw-yoda': () => (
    <>
      {/* Коричневая ряса */}
      <path d="M16 164 C18 144 38 129 60 122 L100 122 C122 129 142 144 144 164 Z" fill="#7B4A2B" {...INK_STROKE} />
      <path d="M26 156 C30 145 38 136 48 131" fill="none" stroke="#5A341D" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M134 156 C130 145 122 136 112 131" fill="none" stroke="#5A341D" strokeWidth={3.8} strokeLinecap="round" />

      {/* Светлая туника в вырезе */}
      <path d="M64 124 L80 150 L96 124 Z" fill="#E0C69A" {...INK_STROKE} />
      <path d="M80 133 L80 150" fill="none" stroke="#B79A6B" strokeWidth={3} strokeLinecap="round" />

      {/* Лацканы рясы */}
      <path d="M58 122 L66 124 L80 150 L78 164 L34 164 C40 144 48 131 58 122 Z" fill="#8E5A34" {...INK_STROKE} />
      <path d="M102 122 L94 124 L80 150 L82 164 L126 164 C120 144 112 131 102 122 Z" fill="#8E5A34" {...INK_STROKE} />
      <path d="M44 154 C48 143 54 135 62 130" fill="none" stroke="#B47A4A" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M116 154 C112 143 106 135 98 130" fill="none" stroke="#B47A4A" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M58 158 C62 152 66 148 72 146" fill="none" stroke="#5A341D" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M102 158 C98 152 94 148 88 146" fill="none" stroke="#5A341D" strokeWidth={3.2} strokeLinecap="round" />

      {/* Большие уши */}
      <path d="M58 76 C42 64 24 58 10 64 C16 73 28 87 54 94 Z" fill="#8FCB63" {...INK_STROKE} />
      <path d="M50 80 C38 71 26 67 18 68 C24 76 34 84 50 88 Z" fill="#6BA648" />
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M58 76 C42 64 24 58 10 64 C16 73 28 87 54 94 Z" fill="#8FCB63" {...INK_STROKE} />
        <path d="M50 80 C38 71 26 67 18 68 C24 76 34 84 50 88 Z" fill="#6BA648" />
      </g>

      {/* Голова */}
      <path d="M51 78 C51 58 63 47 80 47 C97 47 109 58 109 78 C111 96 102 112 80 118 C58 112 49 96 51 78 Z" fill="#93CE66" {...INK_STROKE} />
      <path d="M57 92 C59 102 66 110 74 114 C66 108 62 100 61 92 Z" fill="#7CB853" />
      <path d="M103 92 C101 102 94 110 86 114 C94 108 98 100 99 92 Z" fill="#7CB853" />

      {/* Морщины и глаза */}
      <path d="M63 59 Q80 55 97 59" fill="none" stroke="#4F8B34" strokeWidth={3} strokeLinecap="round" />
      <path d="M67 65 Q80 62 93 65" fill="none" stroke="#4F8B34" strokeWidth={2.8} strokeLinecap="round" />
      <Eyes cx={80} cy={82} gap={24} r={6.4} pupil="#1C2A12" look="center" />
      <path d="M57 77 Q66 72 75 76" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M85 76 Q94 72 103 77" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M59 90 Q67 94 75 90" fill="none" stroke="#3F7A2C" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M85 90 Q93 94 101 90" fill="none" stroke="#3F7A2C" strokeWidth={2.8} strokeLinecap="round" />

      {/* Белые кустистые брови */}
      <path d="M55 72 Q64 65 74 70" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M55 72 Q64 65 74 70" fill="none" stroke="#F7F3E8" strokeWidth={4} strokeLinecap="round" />
      <path d="M105 72 Q96 65 86 70" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M105 72 Q96 65 86 70" fill="none" stroke="#F7F3E8" strokeWidth={4} strokeLinecap="round" />

      {/* Нос и рот */}
      <path d="M80 82 L80 91" fill="none" stroke="#4F8B34" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M73 91 Q80 97 87 91" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx="76.5" cy="92.5" r="1.4" fill={INK} />
      <circle cx="83.5" cy="92.5" r="1.4" fill={INK} />
      <path d="M65 103 Q80 111 95 103" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M72 108 Q80 112 88 108" fill="none" stroke="#4F8B34" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M62 97 Q65 101 69 102" fill="none" stroke="#4F8B34" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M98 97 Q95 101 91 102" fill="none" stroke="#4F8B34" strokeWidth={2.8} strokeLinecap="round" />

      {/* Белые пряди у висков */}
      <path d="M52 72 C43 76 40 86 44 97 C49 92 52 86 54 78 Z" fill="#F5F1E6" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M108 72 C117 76 120 86 116 97 C111 92 108 86 106 78 Z" fill="#F5F1E6" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M46 80 C45 86 45 90 46 94" fill="none" stroke="#C9C2B0" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M114 80 C115 86 115 90 114 94" fill="none" stroke="#C9C2B0" strokeWidth={2.6} strokeLinecap="round" />

      {/* Зелёный световой меч */}
      <path d="M112 164 C114 152 119 146 126 146 L132 164 Z" fill="#8E5A34" {...INK_STROKE} />
      <path d="M127 132 L141 52" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M127 132 L141 52" fill="none" stroke="#55DF6F" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M128 128 L140 58" fill="none" stroke="#D8FFDC" strokeWidth={2.6} strokeLinecap="round" />
      <Sparkle x={137} y={70} size={5} fill="#D8FFDC" />
      <path d="M128 131 L121 158" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M128 131 L121 158" fill="none" stroke="#C8D2DE" strokeWidth={6.5} strokeLinecap="round" />
      <path d="M125 142 L122 152" fill="none" stroke="#3A3F48" strokeWidth={6.5} strokeLinecap="round" />
      <circle cx="128" cy="131" r="4.5" fill="#DCE4EF" stroke={INK} strokeWidth={3.2} />
      <ellipse cx="122" cy="144" rx="8.5" ry="8" fill="#93CE66" {...INK_STROKE} />
      <path d="M115 142 L124 142 M115 147 L124 147" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ───────────────────────────── Оби-Ван Кеноби ─────────────────────────── */
  'sw-obi-wan': () => (
    <>
      {/* Коричневая ряса джедая */}
      <path d="M14 164 C18 142 40 128 62 121 L98 121 C120 128 142 142 146 164 Z" fill="#8A5835" {...INK_STROKE} />
      <path d="M26 152 C30 141 38 133 48 128" fill="none" stroke="#5F3A20" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M134 152 C130 141 122 133 112 128" fill="none" stroke="#5F3A20" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M30 160 C32 152 36 146 42 141" fill="none" stroke="#A97146" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M130 160 C128 152 124 146 118 141" fill="none" stroke="#A97146" strokeWidth={3.4} strokeLinecap="round" />

      {/* Светлая туника */}
      <path d="M64 123 L80 148 L96 123 Z" fill="#EFE3CB" {...INK_STROKE} />
      <path d="M78 132 L82 146" fill="none" stroke="#C9B48C" strokeWidth={3} strokeLinecap="round" />

      {/* Лацканы рясы */}
      <path d="M58 121 L66 124 L80 148 L76 164 L32 164 C38 144 48 131 58 121 Z" fill="#9C6940" {...INK_STROKE} />
      <path d="M102 121 L94 124 L80 148 L84 164 L128 164 C122 144 112 131 102 121 Z" fill="#9C6940" {...INK_STROKE} />
      <path d="M42 156 C46 145 53 136 62 131" fill="none" stroke="#C08A58" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M118 156 C114 145 107 136 98 131" fill="none" stroke="#C08A58" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M54 160 C58 152 63 147 70 144" fill="none" stroke="#5F3A20" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M106 160 C102 152 97 147 90 144" fill="none" stroke="#5F3A20" strokeWidth={3.2} strokeLinecap="round" />

      {/* Капюшон за шеей */}
      <path d="M56 123 C60 113 68 108 80 108 C92 108 100 113 104 123 Z" fill="#6B4226" {...INK_STROKE} />

      {/* Шея */}
      <rect x="71" y="101" width="18" height="25" rx="6" fill="#E9B78B" {...INK_STROKE} />
      <path d="M73 114 C76 119 84 119 87 114 L87 122 C84 125 76 125 73 122 Z" fill="#C9925F" />

      {/* Рыжевато-каштановые волосы сзади */}
      <path d="M45 86 C41 60 55 36 80 35 C105 36 119 60 115 86 L113 100 L47 100 Z" fill="#A55D2D" {...INK_STROKE} />
      <ellipse cx="48" cy="85" rx="6.5" ry="8.5" fill="#EFC09A" {...INK_STROKE} />
      <ellipse cx="112" cy="85" rx="6.5" ry="8.5" fill="#EFC09A" {...INK_STROKE} />
      <path d="M46 84 C48 86 49 89 49 91" fill="none" stroke="#C9925F" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M114 84 C112 86 111 89 111 91" fill="none" stroke="#C9925F" strokeWidth={2.6} strokeLinecap="round" />

      {/* Лицо */}
      <path d="M51 82 C51 58 63 46 80 46 C97 46 109 58 109 82 C109 101 100 116 80 118 C60 116 51 101 51 82 Z" fill="#EFC09A" {...INK_STROKE} />
      <Eyes cx={80} cy={83} gap={23} r={5.4} pupil="#2F586E" look="center" />
      <path d="M58 74 Q67 69 76 73" fill="none" stroke="#7A4220" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M84 73 Q93 69 102 74" fill="none" stroke="#7A4220" strokeWidth={4.4} strokeLinecap="round" />
      <path d="M69 57 Q80 54 91 57" fill="none" stroke="#C98F63" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M80 85 C84 89 84 94 79 97" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M74 97 Q77 99 80 98" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M86 97 Q83 99 81 98" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />

      {/* Борода и усы */}
      <path d="M51 86 C51 102 56 106 63 108 C64 101 71 99 80 99 C89 99 96 101 97 108 C104 106 109 102 109 86 L111 100 C112 116 100 131 80 132 C60 131 48 116 49 100 Z" fill="#A55D2D" {...INK_STROKE} />
      <path d="M80 99 C72 98 64 100 60 106 C67 108 74 106 80 103 Z" fill="#A55D2D" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M80 99 C88 98 96 100 100 106 C93 108 86 106 80 103 Z" fill="#A55D2D" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M69 108 Q80 114 91 108" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M74 113 Q80 116 86 113" fill="none" stroke="#7A3E26" strokeWidth={3} strokeLinecap="round" />
      <path d="M59 117 C61 123 66 127 72 129" fill="none" stroke="#C97C45" strokeWidth={3} strokeLinecap="round" />
      <path d="M101 117 C99 123 94 127 88 129" fill="none" stroke="#C97C45" strokeWidth={3} strokeLinecap="round" />
      <path d="M65 108 C63 113 63 118 65 123" fill="none" stroke="#7A4220" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M95 108 C97 113 97 118 95 123" fill="none" stroke="#7A4220" strokeWidth={2.8} strokeLinecap="round" />

      {/* Причёска с пробором */}
      <path d="M47 86 C42 60 55 36 80 35 C105 36 118 60 113 86 C111 76 107 68 100 62 C94 68 86 70 80 64 C74 70 66 70 60 64 C53 70 49 78 47 86 Z" fill="#A55D2D" {...INK_STROKE} />
      <path d="M58 54 C66 44 78 40 90 42" fill="none" stroke="#C97C45" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M54 68 C58 60 64 54 72 50" fill="none" stroke="#C97C45" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M102 60 C106 68 109 76 111 86" fill="none" stroke="#7A4220" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M48 84 C46 90 48 96 51 100 L55 90 Z" fill="#A55D2D" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M112 84 C114 90 112 96 109 100 L105 90 Z" fill="#A55D2D" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />

      {/* Синий световой меч */}
      <path d="M114 164 C116 152 121 145 128 144 L134 164 Z" fill="#9C6940" {...INK_STROKE} />
      <path d="M128 132 L140 52" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M128 132 L140 52" fill="none" stroke="#3B8CFF" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M129 128 L139 58" fill="none" stroke="#C6E0FF" strokeWidth={2.6} strokeLinecap="round" />
      <Sparkle x={136} y={70} size={5} fill="#C6E0FF" />
      <path d="M128 132 L121 158" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M128 132 L121 158" fill="none" stroke="#C8D2DE" strokeWidth={7} strokeLinecap="round" />
      <path d="M125 143 L122 153" fill="none" stroke="#3A3F48" strokeWidth={7} strokeLinecap="round" />
      <circle cx="128" cy="132" r="4.5" fill="#DCE4EF" stroke={INK} strokeWidth={3.2} />
      <ellipse cx="122" cy="145" rx="8.5" ry="8" fill="#EFC09A" {...INK_STROKE} />
      <path d="M115 143 L124 143 M115 148 L124 148" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),

  /* ─────────────────────────────── Чубакка ──────────────────────────────── */
  'sw-chewbacca': () => (
    <>
      {/* Мохнатый торс */}
      <path d="M6 164 C8 142 22 125 46 116 L114 116 C138 125 152 142 154 164 Z" fill="#7A4A2B" {...INK_STROKE} />

      {/* Клочья шерсти на плечах */}
      <path d="M8 164 C6 148 14 132 30 122 C24 134 24 146 26 156 C20 158 14 160 8 164 Z" fill="#8E5A36" {...INK_STROKE} />
      <path d="M18 131 C20 121 28 114 38 111 C34 118 33 124 34 130 C28 128 22 129 18 131 Z" fill="#8E5A36" {...INK_STROKE} />
      <path d="M30 164 C30 148 36 136 46 129 C44 140 45 152 49 164 Z" fill="#86512E" {...INK_STROKE} />
      <path d="M152 164 C154 148 146 132 130 122 C136 134 136 146 134 156 C140 158 146 160 152 164 Z" fill="#8E5A36" {...INK_STROKE} />
      <path d="M142 131 C140 121 132 114 122 111 C126 118 127 124 126 130 C132 128 138 129 142 131 Z" fill="#8E5A36" {...INK_STROKE} />
      <path d="M130 164 C130 148 124 136 114 129 C116 140 115 152 111 164 Z" fill="#86512E" {...INK_STROKE} />

      {/* Пряди шерсти на груди */}
      <path d="M24 150 C26 144 30 140 36 137 M40 158 C41 150 44 144 49 140 M56 157 C56 150 58 145 62 141" fill="none" stroke="#4C2B16" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M136 150 C134 144 130 140 124 137 M120 158 C119 150 116 144 111 140 M104 157 C104 150 102 145 98 141" fill="none" stroke="#4C2B16" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M32 138 C36 132 42 128 48 126 M128 138 C124 132 118 128 112 126" fill="none" stroke="#A97146" strokeWidth={3.2} strokeLinecap="round" />

      {/* Патронташ через грудь */}
      <path d="M42 120 L124 164" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <path d="M42 120 L124 164" fill="none" stroke="#3B2718" strokeWidth={10} strokeLinecap="round" />
      <path d="M48 122 L120 161" fill="none" stroke="#5A3A22" strokeWidth={2.6} strokeLinecap="round" />
      <g transform="translate(58 129) rotate(28)">
        <rect x="-9" y="-7" width="18" height="14" rx="3" fill="#C8D2DE" stroke={INK} strokeWidth={3.4} />
        <path d="M-3 -7 L-3 7" fill="none" stroke={INK} strokeWidth={2.4} />
        <circle cx="3.5" cy="0" r="2.2" fill="#8B95A6" stroke={INK} strokeWidth={2} />
      </g>
      <g transform="translate(76.5 139) rotate(28)">
        <rect x="-9" y="-7" width="18" height="14" rx="3" fill="#B8C2D0" stroke={INK} strokeWidth={3.4} />
        <path d="M-3 -7 L-3 7" fill="none" stroke={INK} strokeWidth={2.4} />
        <circle cx="3.5" cy="0" r="2.2" fill="#7C8799" stroke={INK} strokeWidth={2} />
      </g>
      <g transform="translate(95 149) rotate(28)">
        <rect x="-9" y="-7" width="18" height="14" rx="3" fill="#C8D2DE" stroke={INK} strokeWidth={3.4} />
        <path d="M-3 -7 L-3 7" fill="none" stroke={INK} strokeWidth={2.4} />
        <circle cx="3.5" cy="0" r="2.2" fill="#8B95A6" stroke={INK} strokeWidth={2} />
      </g>
      <g transform="translate(113 158) rotate(28)">
        <rect x="-9" y="-7" width="18" height="14" rx="3" fill="#B8C2D0" stroke={INK} strokeWidth={3.4} />
        <path d="M-3 -7 L-3 7" fill="none" stroke={INK} strokeWidth={2.4} />
        <circle cx="3.5" cy="0" r="2.2" fill="#7C8799" stroke={INK} strokeWidth={2} />
      </g>

      {/* Голова: мохнатый силуэт */}
      <path d="M66 34 C66 24 72 16 80 14 C79 21 81 27 85 32 Z" fill="#8E5A36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M55 42 C52 31 55 22 63 17 C63 24 67 29 73 33 Z" fill="#86512E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M105 42 C108 31 105 22 97 17 C97 24 93 29 87 33 Z" fill="#86512E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M80 28 C104 28 121 46 121 70 C121 92 110 108 94 112 L66 112 C50 108 39 92 39 70 C39 46 56 28 80 28 Z" fill="#7A4A2B" {...INK_STROKE} />
      <path d="M43 68 C36 68 31 74 29 82 L34 80 L31 90 L38 86 L40 94 C43 86 45 78 46 72 Z" fill="#8E5A36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M46 92 C40 98 36 105 38 112 L43 107 L45 113 C48 106 52 102 56 102 Z" fill="#8E5A36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M117 68 C124 68 129 74 131 82 L126 80 L129 90 L122 86 L120 94 C117 86 115 78 114 72 Z" fill="#8E5A36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M114 92 C120 98 124 105 122 112 L117 107 L115 113 C112 106 108 102 104 102 Z" fill="#8E5A36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M56 43 C64 35 74 32 84 32" fill="none" stroke="#A97146" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M104 44 C96 36 86 33 76 33" fill="none" stroke="#A97146" strokeWidth={3.6} strokeLinecap="round" />
      <path d="M60 52 C66 47 74 46 80 48 M100 52 C94 47 86 46 80 48" fill="none" stroke="#4C2B16" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M50 54 C54 48 60 44 66 42 M110 54 C106 48 100 44 94 42" fill="none" stroke="#4C2B16" strokeWidth={3} strokeLinecap="round" />
      <path d="M74 34 C76 30 80 28 84 27" fill="none" stroke="#C98A5A" strokeWidth={3} strokeLinecap="round" />

      {/* Тёмная морда */}
      <path d="M55 66 C56 54 66 46 80 46 C94 46 104 54 105 66 C106 80 108 92 100 100 C94 106 66 106 60 100 C52 92 54 80 55 66 Z" fill="#5A3822" stroke={INK} strokeWidth={4.2} strokeLinejoin="round" />

      {/* Глаза и брови */}
      <ellipse cx="67" cy="68" rx="8" ry="8.5" fill="#3D2616" />
      <ellipse cx="93" cy="68" rx="8" ry="8.5" fill="#3D2616" />
      <ellipse cx="67" cy="69" rx="5.2" ry="6" fill="#0F0C0A" stroke={INK} strokeWidth={3} />
      <ellipse cx="93" cy="69" rx="5.2" ry="6" fill="#0F0C0A" stroke={INK} strokeWidth={3} />
      <circle cx="65.4" cy="66.8" r="1.9" fill="#FFFDF5" />
      <circle cx="91.4" cy="66.8" r="1.9" fill="#FFFDF5" />
      <path d="M56 61 C60 55 68 54 75 58 C69 59 63 62 59 67 Z" fill="#8E5A36" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M104 61 C100 55 92 54 85 58 C91 59 97 62 101 67 Z" fill="#8E5A36" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

      {/* Нос и открытая пасть */}
      <ellipse cx="80" cy="86" rx="17" ry="12.5" fill="#6B442A" stroke="#3F2515" strokeWidth={3.2} />
      <path d="M72 80 C74 76 86 76 88 80 C91 85 87 91 80 92 C73 91 69 85 72 80 Z" fill="#1F1410" stroke={INK} strokeWidth={3.4} />
      <circle cx="76" cy="84" r="1.4" fill="#5A4030" />
      <circle cx="84" cy="84" r="1.4" fill="#5A4030" />
      <path d="M64 96 C70 102 90 102 96 96 C95 108 88 112 80 112 C72 112 65 108 64 96 Z" fill="#23130D" stroke={INK} strokeWidth={3.8} />
      <path d="M69 99 C75 102 85 102 91 99 L89 105 C84 107 76 107 71 105 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M75 100.5 L75 106 M80 101.5 L80 107 M85 100.5 L85 106" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M70 110 C74 117 86 117 90 110 C86 119 74 119 70 110 Z" fill="#8E5A36" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
    </>
  ),

  /* ──────────────────────────────── R2-D2 ───────────────────────────────── */
  'sw-r2d2': () => (
    <>
      {/* Боковые ноги */}
      <g>
        <path d="M24 116 L42 112 L46 164 L14 164 Z" fill="#E4EAF2" {...INK_STROKE} />
        <path d="M27 124 L37 122 L39 164 L23 164 Z" fill="#2F80ED" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx="36" cy="108" r="12" fill="#FFFDF5" {...INK_STROKE} />
        <circle cx="36" cy="108" r="6" fill="#2F80ED" stroke={INK} strokeWidth={3} />
        <circle cx="36" cy="108" r="2" fill="#FFFDF5" />
      </g>
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M24 116 L42 112 L46 164 L14 164 Z" fill="#E4EAF2" {...INK_STROKE} />
        <path d="M27 124 L37 122 L39 164 L23 164 Z" fill="#2F80ED" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx="36" cy="108" r="12" fill="#FFFDF5" {...INK_STROKE} />
        <circle cx="36" cy="108" r="6" fill="#2F80ED" stroke={INK} strokeWidth={3} />
        <circle cx="36" cy="108" r="2" fill="#FFFDF5" />
      </g>

      {/* Белый корпус-бочка */}
      <path d="M46 76 L114 76 L116 164 L44 164 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M47 82 L59 82 L55 164 L44 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M113 82 L101 82 L105 164 L116 164 Z" fill="#2F80ED" {...INK_STROKE} />
      <path d="M63 85 C70 80 90 80 97 85" fill="none" stroke="#C9D3E0" strokeWidth={3.2} strokeLinecap="round" />

      {/* Синяя панель на груди */}
      <rect x="64" y="90" width="32" height="46" rx="7" fill="#2F80ED" {...INK_STROKE} />
      <rect x="69" y="97" width="22" height="11" rx="2.5" fill="#FFFDF5" stroke={INK} strokeWidth={3} />
      <path d="M72 103 Q75 99 78 103 T84 103 T88 103" fill="none" stroke="#2F80ED" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx="73" cy="117" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
      <circle cx="87" cy="117" r="3.2" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} />
      <rect x="72" y="124" width="16" height="4.6" rx="2.3" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />

      {/* Нижние вентиляционные решётки */}
      <path d="M62 144 L98 144 M62 150 L98 150 M62 156 L98 156" fill="none" stroke="#8D99AD" strokeWidth={3.4} strokeLinecap="round" />
      <circle cx="62" cy="87" r="2.2" fill="#AEB9C8" stroke={INK} strokeWidth={1.8} />
      <circle cx="98" cy="87" r="2.2" fill="#AEB9C8" stroke={INK} strokeWidth={1.8} />

      {/* Шея-кольцо */}
      <path d="M42 66 L118 66 L114 80 L46 80 Z" fill="#DCE4EF" {...INK_STROKE} />
      <path d="M47 70 L113 70 L111 76 L49 76 Z" fill="#2F80ED" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Купол */}
      <path d="M44 70 C44 44 60 28 80 28 C100 28 116 44 116 70 Z" fill="#FFFDF5" {...INK_STROKE} />
      <path d="M64 38 C70 32 90 32 96 38 L100 47 L60 47 Z" fill="#2F80ED" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M69 40 C75 36 85 36 91 40" fill="none" stroke="#9CCBFF" strokeWidth={3} strokeLinecap="round" />
      <path d="M47 62 C49 56 53 51 59 48 L62 57 C58 59 55 63 54 68 Z" fill="#2F80ED" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M113 62 C111 56 107 51 101 48 L98 57 C102 59 105 63 106 68 Z" fill="#2F80ED" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

      {/* Главный глаз-объектив и датчики */}
      <circle cx="80" cy="55" r="11.5" fill="#1E2430" stroke={INK} strokeWidth={4} />
      <circle cx="80" cy="55" r="7.6" fill="#2F80ED" stroke={INK} strokeWidth={2.8} />
      <circle cx="80" cy="55" r="3.2" fill="#111826" />
      <circle cx="77.2" cy="52.2" r="2.4" fill="#FFFDF5" />
      <circle cx="59" cy="59" r="4" fill="#2F80ED" stroke={INK} strokeWidth={3} />
      <circle cx="58" cy="58" r="1.2" fill="#FFFDF5" />
      <circle cx="101" cy="59" r="4" fill="#8D99AD" stroke={INK} strokeWidth={3} />
      <circle cx="100" cy="58" r="1.2" fill="#FFFDF5" />
      <path d="M52 65 C62 63 98 63 108 65" fill="none" stroke="#C9D3E0" strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),

  /* ─────────────────────────────── Боба Фетт ────────────────────────────── */
  'sw-boba-fett': () => (
    <>
      {/* Реактивный ранец: две ракеты за плечами */}
      <g>
        <path d="M27 40 L18 56 L36 56 Z" fill="#E63946" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x="18" y="54" width="18" height="82" rx="8" fill="#DCE4EF" {...INK_STROKE} />
        <path d="M19 78 L35 78 L35 98 L19 98 Z" fill="#2E9B52" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M19 108 L35 108 L35 116 L19 116 Z" fill="#E63946" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <circle cx="27" cy="66" r="2.4" fill="#FFC400" stroke={INK} strokeWidth={1.8} />
        <path d="M21 128 L33 128 L36 138 L18 138 Z" fill="#5B6675" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M27 40 L18 56 L36 56 Z" fill="#E63946" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x="18" y="54" width="18" height="82" rx="8" fill="#DCE4EF" {...INK_STROKE} />
        <path d="M19 78 L35 78 L35 98 L19 98 Z" fill="#2E9B52" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M19 108 L35 108 L35 116 L19 116 Z" fill="#E63946" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <circle cx="27" cy="66" r="2.4" fill="#FFC400" stroke={INK} strokeWidth={1.8} />
        <path d="M21 128 L33 128 L36 138 L18 138 Z" fill="#5B6675" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>

      {/* Комбинезон */}
      <path d="M8 164 C10 144 28 128 52 121 L108 121 C132 128 150 144 152 164 Z" fill="#3A4149" {...INK_STROKE} />

      {/* Зелёная нагрудная броня */}
      <path d="M56 124 L80 132 L104 124 L110 164 L50 164 Z" fill="#34A853" {...INK_STROKE} />
      <path d="M61 133 C63 142 63 152 61 160" fill="none" stroke="#62C97A" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M52 141 L60 143 L58 164 L48 164 Z" fill="#E63946" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M108 141 L100 143 L102 164 L112 164 Z" fill="#E63946" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M80 135 L87 143 L80 151 L73 143 Z" fill="#FFC400" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Зелёные наплечники */}
      <path d="M8 164 C8 144 22 129 44 121 L58 129 L50 164 Z" fill="#2E9B52" {...INK_STROKE} />
      <path d="M18 156 C20 145 28 137 40 132" fill="none" stroke="#5BCB7B" strokeWidth={3.8} strokeLinecap="round" />
      <rect x="26" y="141" width="15" height="10" rx="2" transform="rotate(-22 33.5 146)" fill="#FFC400" stroke={INK} strokeWidth={3} />
      <path d="M30 143 L35 148" fill="none" stroke="#E63946" strokeWidth={3} strokeLinecap="round" />
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M8 164 C8 144 22 129 44 121 L58 129 L50 164 Z" fill="#2E9B52" {...INK_STROKE} />
        <path d="M18 156 C20 145 28 137 40 132" fill="none" stroke="#5BCB7B" strokeWidth={3.8} strokeLinecap="round" />
        <rect x="26" y="141" width="15" height="10" rx="2" transform="rotate(-22 33.5 146)" fill="#FFC400" stroke={INK} strokeWidth={3} />
        <path d="M30 143 L35 148" fill="none" stroke="#E63946" strokeWidth={3} strokeLinecap="round" />
      </g>

      {/* Шея-уплотнитель */}
      <rect x="67" y="110" width="26" height="20" rx="5" fill="#2B3038" {...INK_STROKE} />
      <path d="M70 117 L90 117 M70 122 L90 122" fill="none" stroke="#4B5563" strokeWidth={2.6} strokeLinecap="round" />

      {/* Шлем мандалорца */}
      <path d="M80 29 C104 29 120 47 120 71 L120 91 C120 104 108 115 94 118 L66 118 C52 115 40 104 40 91 L40 71 C40 47 56 29 80 29 Z" fill="#36A65A" {...INK_STROKE} />
      <path d="M55 49 C62 38 74 32 88 33 C76 37 65 45 60 58 Z" fill="#59C77B" />
      <path d="M52 52 L58 45 L62 49 L56 56 Z" fill="#FFC400" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M108 52 L102 45 L98 49 L104 56 Z" fill="#FFC400" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M45 86 L58 82 L62 112 L56 110 C48 104 45 95 45 86 Z" fill="#2E9450" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M115 86 L102 82 L98 112 L104 110 C112 104 115 95 115 86 Z" fill="#2E9450" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />

      {/* Красная окантовка и чёрный Т-визор */}
      <path d="M48 60 L112 60 L110 82 L90 82 L90 115 L70 115 L70 82 L50 82 Z" fill="#E63946" stroke={INK} strokeWidth={4.2} strokeLinejoin="round" />
      <path d="M55 66 L105 66 L103 76 L86 76 L86 109 L74 109 L74 76 L57 76 Z" fill="#111318" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M62 71 L74 70 M82 71 L94 70 M80 82 L80 98" fill="none" stroke="#4B5563" strokeWidth={3} strokeLinecap="round" />
      <circle cx="66" cy="72.5" r="1.5" fill="#C8D2DE" />
      <circle cx="93" cy="72.5" r="1.5" fill="#C8D2DE" />
      <path d="M74 113 L86 113" fill="none" stroke="#FFC400" strokeWidth={3.2} strokeLinecap="round" />

      {/* Дальномер на шлеме */}
      <path d="M116 76 L128 54" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
      <path d="M116 76 L128 54" fill="none" stroke="#8D99AD" strokeWidth={3.4} strokeLinecap="round" />
      <g transform="translate(131 49) rotate(28)">
        <rect x="-10" y="-6" width="20" height="12" rx="3" fill="#FFC400" stroke={INK} strokeWidth={3.6} />
        <rect x="-3" y="-3" width="9" height="6" rx="1.5" fill="#E63946" stroke={INK} strokeWidth={2.4} />
      </g>

      {/* Бластер в руке */}
      <path d="M112 164 C112 154 116 149 122 148 L130 164 Z" fill="#343B44" {...INK_STROKE} />
      <path d="M116 139 L144 105" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d="M116 139 L144 105" fill="none" stroke="#667085" strokeWidth={8.5} strokeLinecap="round" />
      <path d="M118 136 L143 108" fill="none" stroke="#AAB4C4" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx="144" cy="105" r="6" fill="#DCE4EF" stroke={INK} strokeWidth={3.4} />
      <circle cx="144" cy="105" r="2.4" fill="#2B3038" />
      <path d="M110 131 L134 99" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <path d="M110 131 L134 99" fill="none" stroke="#8D99AD" strokeWidth={6} strokeLinecap="round" />
      <circle cx="135" cy="98" r="4.5" fill="#DCE4EF" stroke={INK} strokeWidth={3} />
      <path d="M117 141 L112 159" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M117 141 L112 159" fill="none" stroke="#303640" strokeWidth={8.5} strokeLinecap="round" />
      <ellipse cx="119" cy="147" rx="10" ry="9" fill="#2E9B52" {...INK_STROKE} />
      <path d="M112 144 L123 141 M111 150 L122 148" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      <rect x="118" y="151" width="8" height="4" rx="1.4" fill="#FFC400" stroke={INK} strokeWidth={2} />
    </>
  ),

  /* ─────────────────────────── Император Палпатин ───────────────────────── */
  'sw-palpatine': () => (
    <>
      {/* Чёрная мантия */}
      <path d="M8 164 C10 142 28 124 56 116 L104 116 C132 124 150 142 152 164 Z" fill="#1A1A23" {...INK_STROKE} />
      <path d="M26 158 C30 146 40 136 52 131 M134 158 C130 146 120 136 108 131 M44 160 C46 150 50 142 56 136 M116 160 C114 150 110 142 104 136" fill="none" stroke="#2E2E3D" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M50 126 C56 114 68 108 80 114 C92 108 104 114 110 126 C104 138 56 138 50 126 Z" fill="#24242F" {...INK_STROKE} />
      <circle cx="80" cy="137" r="5" fill="#6B7280" stroke={INK} strokeWidth={3} />

      {/* Капюшон */}
      <path d="M80 20 C98 20 112 32 120 50 C128 68 132 92 136 116 C122 124 104 120 96 110 L64 110 C56 120 38 124 24 116 C28 92 32 68 40 50 C48 32 62 20 80 20 Z" fill="#20202B" {...INK_STROKE} />
      <path d="M44 62 C50 44 60 32 74 25 C64 38 58 54 56 70 Z" fill="#2C2C3B" />
      <path d="M56 34 C48 44 42 58 38 72 M104 34 C112 44 118 58 122 72 M72 24 C68 30 64 36 62 44" fill="none" stroke="#3A3A4D" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M30 104 C38 104 46 102 52 98 M130 104 C122 104 114 102 108 98" fill="none" stroke="#3A3A4D" strokeWidth={3.4} strokeLinecap="round" />

      {/* Тёмный проём капюшона */}
      <path d="M54 58 C58 42 68 34 80 34 C92 34 102 42 106 58 C110 74 110 94 104 106 L96 114 L64 114 L56 106 C50 94 50 74 54 58 Z" fill="#0F0F15" {...INK_STROKE} />

      {/* Бледное морщинистое лицо */}
      <path d="M62 64 C62 50 70 44 80 44 C90 44 98 50 98 64 C101 76 99 90 94 100 C91 108 86 113 80 113 C74 113 69 108 66 100 C61 90 59 76 62 64 Z" fill="#DCD3C2" {...INK_STROKE} />
      <path d="M63 86 C66 92 69 98 72 104 C67 100 63 94 62 88 Z" fill="#B4A996" />
      <path d="M97 86 C94 92 91 98 88 104 C93 100 97 94 98 88 Z" fill="#B4A996" />
      <path d="M67 53 Q80 50 93 53 M69 58 Q80 55 91 58" fill="none" stroke="#9B8F7D" strokeWidth={2.8} strokeLinecap="round" />
      <path d="M76 65 L77 70 M84 65 L83 70" fill="none" stroke="#7C7163" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M62 68 Q60 72 61 77 M98 68 Q100 72 99 77" fill="none" stroke="#9B8F7D" strokeWidth={2.6} strokeLinecap="round" />

      {/* Впалые глазницы и жёлтые глаза */}
      <ellipse cx="70" cy="74" rx="8" ry="5" fill="#A89C8B" />
      <ellipse cx="90" cy="74" rx="8" ry="5" fill="#A89C8B" />
      <ellipse cx="70" cy="74" rx="5.6" ry="3.4" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      <ellipse cx="90" cy="74" rx="5.6" ry="3.4" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      <circle cx="70.8" cy="74" r="1.9" fill={INK} />
      <circle cx="89.2" cy="74" r="1.9" fill={INK} />
      <circle cx="69.6" cy="73" r="0.9" fill="#FFFDF5" />
      <circle cx="88" cy="73" r="0.9" fill="#FFFDF5" />
      <path d="M60 69 C66 66 73 67 77 72" fill="none" stroke="#3E3A36" strokeWidth={4.6} strokeLinecap="round" />
      <path d="M100 69 C94 66 87 67 83 72" fill="none" stroke="#3E3A36" strokeWidth={4.6} strokeLinecap="round" />
      <path d="M63 80 Q70 84 77 80 M83 80 Q90 84 97 80" fill="none" stroke="#8F8372" strokeWidth={2.6} strokeLinecap="round" />

      {/* Крючковатый нос */}
      <path d="M78 72 C78 80 82 86 86 89 C87 92 84 95 80 95 C76 95 74 92 74 90 C76 86 77 80 78 72 Z" fill="#D6CCB9" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

      {/* Злорадная ухмылка с зубами */}
      <path d="M64 99 C70 105 90 105 96 99 C94 109 88 114 80 114 C72 114 66 109 64 99 Z" fill="#3A1E22" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M68 101 C74 104 86 104 92 101 L89 107 C85 109 75 109 71 107 Z" fill="#FFFDF5" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M74 103 L74.5 108 M80 104 L80 109 M86 103 L85.5 108" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M72 92 C68 95 65 97 64 99 M88 92 C92 95 95 97 96 99" fill="none" stroke="#8F8372" strokeWidth={2.6} strokeLinecap="round" />

      {/* Синие молнии Силы слева и справа */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke={INK} strokeWidth={13} />
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke="#3B9BFF" strokeWidth={7.5} />
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke="#CDEBFF" strokeWidth={2.8} />
        <path d="M16 108 L7 102 L10 92" stroke={INK} strokeWidth={10} />
        <path d="M16 108 L7 102 L10 92" stroke="#3B9BFF" strokeWidth={5.4} />
        <path d="M16 108 L7 102 L10 92" stroke="#CDEBFF" strokeWidth={2.2} />
        <path d="M30 98 L40 92 L36 82" stroke={INK} strokeWidth={10} />
        <path d="M30 98 L40 92 L36 82" stroke="#3B9BFF" strokeWidth={5.4} />
        <path d="M30 98 L40 92 L36 82" stroke="#CDEBFF" strokeWidth={2.2} />
      </g>
      <g transform="translate(160 0) scale(-1 1)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke={INK} strokeWidth={13} />
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke="#3B9BFF" strokeWidth={7.5} />
        <path d="M25 122 L16 108 L30 98 L15 84 L24 74 L13 60 L20 50" stroke="#CDEBFF" strokeWidth={2.8} />
        <path d="M16 108 L7 102 L10 92" stroke={INK} strokeWidth={10} />
        <path d="M16 108 L7 102 L10 92" stroke="#3B9BFF" strokeWidth={5.4} />
        <path d="M16 108 L7 102 L10 92" stroke="#CDEBFF" strokeWidth={2.2} />
        <path d="M30 98 L40 92 L36 82" stroke={INK} strokeWidth={10} />
        <path d="M30 98 L40 92 L36 82" stroke="#3B9BFF" strokeWidth={5.4} />
        <path d="M30 98 L40 92 L36 82" stroke="#CDEBFF" strokeWidth={2.2} />
      </g>

      {/* Рукава и скрюченные пальцы, из которых бьют молнии */}
      <path d="M8 164 C10 152 18 144 28 142 L44 152 L38 164 Z" fill="#24242F" {...INK_STROKE} />
      <path d="M20 158 C24 152 28 148 34 147" fill="none" stroke="#3A3A4D" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M27 138 C25 132 25 126 27 122 M32 137 C32 131 32 126 34 122 M38 139 C40 134 42 130 45 128" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
      <path d="M27 138 C25 132 25 126 27 122 M32 137 C32 131 32 126 34 122 M38 139 C40 134 42 130 45 128" fill="none" stroke="#D6CCB9" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx="33" cy="142" rx="10" ry="8" fill="#D6CCB9" {...INK_STROKE} />
      <path d="M27 141 L38 140 M27 146 L37 145" fill="none" stroke="#8F8372" strokeWidth={2.6} strokeLinecap="round" />
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M8 164 C10 152 18 144 28 142 L44 152 L38 164 Z" fill="#24242F" {...INK_STROKE} />
        <path d="M20 158 C24 152 28 148 34 147" fill="none" stroke="#3A3A4D" strokeWidth={3.4} strokeLinecap="round" />
        <path d="M27 138 C25 132 25 126 27 122 M32 137 C32 131 32 126 34 122 M38 139 C40 134 42 130 45 128" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
        <path d="M27 138 C25 132 25 126 27 122 M32 137 C32 131 32 126 34 122 M38 139 C40 134 42 130 45 128" fill="none" stroke="#D6CCB9" strokeWidth={4} strokeLinecap="round" />
        <ellipse cx="33" cy="142" rx="10" ry="8" fill="#D6CCB9" {...INK_STROKE} />
        <path d="M27 141 L38 140 M27 146 L37 145" fill="none" stroke="#8F8372" strokeWidth={2.6} strokeLinecap="round" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 121 L38 112 L32 106" stroke={INK} strokeWidth={9} />
        <path d="M34 121 L38 112 L32 106" stroke="#3B9BFF" strokeWidth={4.6} />
        <path d="M34 121 L38 112 L32 106" stroke="#CDEBFF" strokeWidth={2} />
      </g>
      <g transform="translate(160 0) scale(-1 1)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 121 L38 112 L32 106" stroke={INK} strokeWidth={9} />
        <path d="M34 121 L38 112 L32 106" stroke="#3B9BFF" strokeWidth={4.6} />
        <path d="M34 121 L38 112 L32 106" stroke="#CDEBFF" strokeWidth={2} />
      </g>
    </>
  ),
};

/* ─────────────────────────────── Вселенная ─────────────────────────────── */

export const starwarsModule: UniverseModule = {
  universe: {
    id: 'star-wars',
    name: 'Звёздные войны',
    tagline: 'Давным-давно, в далёкой галактике',
    description:
      'Двадцать восемь легендарных героев, ситхов, дроидов и воинов далёкой галактики — от Люка и Вейдера до Грогу и Мандалорца. Выясни, кто прячется за вопросом: джедай со световым мечом, охотник за головами или сам Император.',
    meta: '28 персонажей · Star Wars',
    unit: ['персонаж', 'персонажа', 'персонажей'],
    badge: 'Star Wars',
    accent: '#FFC400',
    accent2: '#2F80ED',
    characters,
    questions,
    categories,
  },
  portraits,
};
