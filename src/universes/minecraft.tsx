import { Blush, Eye, Eyes, INK, INK_STROKE, Sparkle, THIN_STROKE } from '../art/ink';
import type { Brawler, ColorTag, Question, QuestionCategoryMeta, Universe } from '../game/types';
import type { PortraitMap, UniverseModule } from './types';

/* ─────────────────────────────── Признаки ─────────────────────────────── */

/** Все признаки выключены по умолчанию; включённые перечисляем в overrides. */
const attrs = (on: Record<string, true> = {}): Record<string, boolean> => ({
  human: false,
  player: false,
  male: false,
  female: false,
  humanoid: false,
  mob: false,
  hostile: false,
  passive: false,
  animal: false,
  undead: false,
  boss: false,
  golem: false,
  pet: false,
  bird: false,
  predator: false,
  creature: false,
  ghost: false,
  quadruped: false,
  flies: false,
  teleports: false,
  bow: false,
  crossbow: false,
  explodes: false,
  snowballs: false,
  potions: false,
  spits: false,
  aquatic: false,
  greenSkin: false,
  clothes: false,
  bigNose: false,
  hat: false,
  spots: false,
  villager: false,
  nether: false,
  end: false,
  overworld: false,
  ...on,
});

const attr = (key: string) => (b: Brawler) => b.attrs?.[key] === true;
const hasColor = (tag: ColorTag) => (b: Brawler) => b.colors?.includes(tag) ?? false;

/* ─────────────────────────────── Категории ────────────────────────────── */

const CATEGORIES: QuestionCategoryMeta[] = [
  {
    id: 'mc-who',
    label: 'Кто это',
    hint: 'Смотрим на картинку и вспоминаем: игрок, животное, питомец, птица, хищник, голем, житель, враждебный моб или босс.',
    icon: 'users',
  },
  {
    id: 'mc-dimension',
    label: 'Измерение',
    hint: 'Вспомни, где персонаж встречается в игре: в Верхнем мире, Нижнем мире или Крае.',
    icon: 'globe',
  },
  {
    id: 'mc-skills',
    label: 'Умения',
    hint: 'Что персонаж умеет: летать, телепортироваться, стрелять из лука или арбалета, взрываться, бросать снежки или зелья, плеваться; кто живёт в воде.',
    icon: 'zap',
  },
  {
    id: 'mc-look',
    label: 'Внешность',
    hint: 'Смотрим на картинку: зелёные кожа или тело, одежда, пятна, шляпа, большой нос, четыре лапы или призрачный вид.',
    icon: 'glasses',
  },
  {
    id: 'mc-color',
    label: 'Цвета',
    hint: 'Считаем заметные цвета самого персонажа, а не фона карточки.',
    icon: 'palette',
  },
];

/* ─────────────────────────────── Вопросы ──────────────────────────────── */

const QUESTIONS: Question[] = [
  /* Кто это — 9 */
  {
    id: 'mc-who-female',
    category: 'mc-who',
    label: 'Девочка',
    text: 'Твой персонаж — девочка?',
    predicate: attr('female'),
  },
  {
    id: 'mc-who-human',
    category: 'mc-who',
    label: 'Человек',
    text: 'Твой персонаж — человек?',
    predicate: attr('human'),
  },
  {
    id: 'mc-who-animal',
    category: 'mc-who',
    label: 'Животное',
    text: 'Твой персонаж — животное?',
    predicate: attr('animal'),
  },
  {
    id: 'mc-who-hostile',
    category: 'mc-who',
    label: 'Враждебный моб',
    text: 'Твой персонаж — враждебный моб?',
    predicate: attr('hostile'),
  },
  {
    id: 'mc-who-boss',
    category: 'mc-who',
    label: 'Босс',
    text: 'Твой персонаж — босс?',
    predicate: attr('boss'),
  },
  {
    id: 'mc-who-golem',
    category: 'mc-who',
    label: 'Голем',
    text: 'Твой персонаж — голем?',
    predicate: attr('golem'),
  },
  {
    id: 'mc-who-undead',
    category: 'mc-who',
    label: 'Нежить',
    text: 'Твой персонаж — нежить?',
    predicate: attr('undead'),
  },
  {
    id: 'mc-who-pet',
    category: 'mc-who',
    label: 'Питомец',
    text: 'Твой персонаж — домашний питомец?',
    predicate: attr('pet'),
  },
  {
    id: 'mc-who-bird',
    category: 'mc-who',
    label: 'Птица',
    text: 'Твой персонаж — птица?',
    predicate: attr('bird'),
  },
  {
    id: 'mc-who-predator',
    category: 'mc-who',
    label: 'Хищник',
    text: 'Твой персонаж — хищник?',
    predicate: attr('predator'),
  },

  /* Измерение — 2 */
  {
    id: 'mc-dim-nether',
    category: 'mc-dimension',
    label: 'Нижний мир',
    text: 'Твой персонаж родом из Нижнего мира?',
    predicate: attr('nether'),
  },
  {
    id: 'mc-dim-end',
    category: 'mc-dimension',
    label: 'Край',
    text: 'Твой персонаж родом из Края?',
    predicate: attr('end'),
  },

  /* Умения — 9 */
  {
    id: 'mc-skill-flies',
    category: 'mc-skills',
    label: 'Летает',
    text: 'Твой персонаж умеет летать?',
    predicate: attr('flies'),
  },
  {
    id: 'mc-skill-teleports',
    category: 'mc-skills',
    label: 'Телепорт',
    text: 'Твой персонаж умеет телепортироваться?',
    predicate: attr('teleports'),
  },
  {
    id: 'mc-skill-bow',
    category: 'mc-skills',
    label: 'Лук',
    text: 'Твой персонаж стреляет из лука?',
    predicate: attr('bow'),
  },
  {
    id: 'mc-skill-crossbow',
    category: 'mc-skills',
    label: 'Арбалет',
    text: 'Твой персонаж стреляет из арбалета?',
    predicate: attr('crossbow'),
  },
  {
    id: 'mc-skill-explodes',
    category: 'mc-skills',
    label: 'Взрывается',
    text: 'Твой персонаж умеет взрываться?',
    predicate: attr('explodes'),
  },
  {
    id: 'mc-skill-snowballs',
    category: 'mc-skills',
    label: 'Снежки',
    text: 'Твой персонаж бросается снежками?',
    predicate: attr('snowballs'),
  },
  {
    id: 'mc-skill-potions',
    category: 'mc-skills',
    label: 'Зелья',
    text: 'Твой персонаж бросает зелья?',
    predicate: attr('potions'),
  },
  {
    id: 'mc-skill-spits',
    category: 'mc-skills',
    label: 'Плевок',
    text: 'Твой персонаж умеет плеваться?',
    predicate: attr('spits'),
  },
  {
    id: 'mc-skill-aquatic',
    category: 'mc-skills',
    label: 'Живёт в воде',
    text: 'Твой персонаж живёт в воде?',
    predicate: attr('aquatic'),
  },

  /* Внешность — 6 */
  {
    id: 'mc-look-green-skin',
    category: 'mc-look',
    label: 'Зелёная кожа',
    text: 'У твоего персонажа зелёные кожа или тело?',
    predicate: attr('greenSkin'),
  },
  {
    id: 'mc-look-clothes',
    category: 'mc-look',
    label: 'Одежда',
    text: 'На персонаже есть одежда?',
    predicate: attr('clothes'),
  },
  {
    id: 'mc-look-quadruped',
    category: 'mc-look',
    label: 'Четыре лапы',
    text: 'Твой персонаж — зверь на четырёх лапах?',
    predicate: attr('quadruped'),
  },
  {
    id: 'mc-look-ghost',
    category: 'mc-look',
    label: 'Призрак',
    text: 'Твой персонаж — призрак?',
    predicate: attr('ghost'),
  },
  {
    id: 'mc-look-big-nose',
    category: 'mc-look',
    label: 'Большой нос',
    text: 'У твоего персонажа большой длинный нос?',
    predicate: attr('bigNose'),
  },
  {
    id: 'mc-look-hat',
    category: 'mc-look',
    label: 'Шляпа',
    text: 'На персонаже есть шляпа?',
    predicate: attr('hat'),
  },
  {
    id: 'mc-look-spots',
    category: 'mc-look',
    label: 'Пятна',
    text: 'На теле персонажа есть пятна?',
    predicate: attr('spots'),
  },

  /* Цвета — 8 */
  {
    id: 'mc-color-green',
    category: 'mc-color',
    label: 'Зелёный',
    text: 'В образе твоего персонажа есть зелёный цвет?',
    predicate: hasColor('green'),
  },
  {
    id: 'mc-color-blue',
    category: 'mc-color',
    label: 'Синий',
    text: 'В образе твоего персонажа есть синий цвет?',
    predicate: hasColor('blue'),
  },
  {
    id: 'mc-color-pink',
    category: 'mc-color',
    label: 'Розовый',
    text: 'В образе твоего персонажа есть розовый цвет?',
    predicate: hasColor('pink'),
  },
  {
    id: 'mc-color-purple',
    category: 'mc-color',
    label: 'Фиолетовый',
    text: 'В образе твоего персонажа есть фиолетовый цвет?',
    predicate: hasColor('purple'),
  },
  {
    id: 'mc-color-white',
    category: 'mc-color',
    label: 'Белый',
    text: 'В образе твоего персонажа есть белый цвет?',
    predicate: hasColor('white'),
  },
  {
    id: 'mc-color-black',
    category: 'mc-color',
    label: 'Чёрный',
    text: 'В образе твоего персонажа есть чёрный цвет?',
    predicate: hasColor('black'),
  },
  {
    id: 'mc-color-yellow',
    category: 'mc-color',
    label: 'Жёлтый',
    text: 'В образе твоего персонажа есть жёлтый цвет?',
    predicate: hasColor('yellow'),
  },
  {
    id: 'mc-color-teal',
    category: 'mc-color',
    label: 'Бирюзовый',
    text: 'В образе твоего персонажа есть тёмно-бирюзовый (сине-зелёный) цвет?',
    predicate: hasColor('teal'),
  },
];

/* ────────────────────────────── Персонажи ─────────────────────────────── */

const CHARACTERS: Brawler[] = [
  {
    id: 'mc-steve',
    name: 'Стив',
    latin: 'Steve',
    artBg: '#FFD166',
    artAccent: '#2E86DE',
    image: '/images/minecraft/mc-steve.png',
    meta: 'Игрок · человек',
    icon: 'hero',
    iconLabel: 'Игрок',
    colors: ['blue'],
    attrs: attrs({ human: true, player: true, male: true, humanoid: true, clothes: true, overworld: true }),
  },
  {
    id: 'mc-creeper',
    name: 'Крипер',
    latin: 'Creeper',
    artBg: '#FF8E6E',
    artAccent: '#2F9E4F',
    image: '/images/minecraft/mc-creeper.png',
    meta: 'Враждебный моб',
    icon: 'villain',
    iconLabel: 'Монстр',
    colors: ['green'],
    attrs: attrs({ mob: true, hostile: true, creature: true, explodes: true, greenSkin: true, overworld: true }),
  },
  {
    id: 'mc-alex',
    name: 'Алекс',
    latin: 'Alex',
    artBg: '#F7B2D9',
    artAccent: '#F26A3D',
    image: '/images/minecraft/mc-alex.png',
    meta: 'Игрок · человек',
    icon: 'scout',
    iconLabel: 'Игрок',
    colors: ['green'],
    attrs: attrs({ human: true, player: true, female: true, humanoid: true, clothes: true, overworld: true }),
  },
  {
    id: 'mc-enderman',
    name: 'Эндермен',
    latin: 'Enderman',
    artBg: '#CDB4F6',
    artAccent: '#6C3FD1',
    image: '/images/minecraft/mc-enderman.png',
    meta: 'Враждебный моб',
    icon: 'creature',
    iconLabel: 'Монстр',
    colors: ['purple', 'black'],
    attrs: attrs({ mob: true, hostile: true, creature: true, teleports: true, end: true }),
  },
  {
    id: 'mc-zombie',
    name: 'Зомби',
    latin: 'Zombie',
    artBg: '#FFB454',
    artAccent: '#7B4BD6',
    image: '/images/minecraft/mc-zombie.png',
    meta: 'Враждебный моб',
    icon: 'creature',
    iconLabel: 'Моб',
    colors: ['green', 'blue', 'purple'],
    attrs: attrs({
      mob: true,
      hostile: true,
      humanoid: true,
      undead: true,
      creature: true,
      greenSkin: true,
      clothes: true,
      overworld: true,
    }),
  },
  {
    id: 'mc-skeleton',
    name: 'Скелет',
    latin: 'Skeleton',
    artBg: '#6FA8FF',
    artAccent: '#F2F5FA',
    image: '/images/minecraft/mc-skeleton.png',
    meta: 'Враждебный моб',
    icon: 'warrior',
    iconLabel: 'Моб',
    colors: ['white'],
    attrs: attrs({
      mob: true,
      hostile: true,
      humanoid: true,
      undead: true,
      creature: true,
      bow: true,
      overworld: true,
    }),
  },
  {
    id: 'mc-pig',
    name: 'Свинья',
    latin: 'Pig',
    artBg: '#9FE0F5',
    artAccent: '#FF7FA8',
    image: '/images/minecraft/mc-pig.png',
    meta: 'Мирное животное',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['pink'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, overworld: true }),
  },
  {
    id: 'mc-cow',
    name: 'Корова',
    latin: 'Cow',
    artBg: '#B9E769',
    artAccent: '#8B5A3C',
    image: '/images/minecraft/mc-cow.png',
    meta: 'Мирное животное',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['brown', 'white'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, spots: true, overworld: true }),
  },
  {
    id: 'mc-villager',
    name: 'Житель',
    latin: 'Villager',
    artBg: '#BFD9FF',
    artAccent: '#3FAE5A',
    image: '/images/minecraft/mc-villager.png',
    meta: 'Житель деревни',
    icon: 'scout',
    iconLabel: 'Житель',
    colors: ['brown', 'green'],
    attrs: attrs({
      mob: true,
      humanoid: true,
      passive: true,
      creature: true,
      clothes: true,
      bigNose: true,
      villager: true,
      overworld: true,
    }),
  },
  {
    id: 'mc-ghast',
    name: 'Гаст',
    latin: 'Ghast',
    artBg: '#9D8DF1',
    artAccent: '#FFFFFF',
    image: '/images/minecraft/mc-ghast.png',
    meta: 'Летающий моб',
    icon: 'supernatural',
    iconLabel: 'Моб',
    colors: ['white'],
    attrs: attrs({
      mob: true,
      hostile: true,
      creature: true,
      ghost: true,
      flies: true,
      explodes: true,
      nether: true,
    }),
  },
  {
    id: 'mc-sheep',
    name: 'Овца',
    latin: 'Sheep',
    artBg: '#8ED6F7',
    artAccent: '#F4A261',
    image: '/images/minecraft/mc-sheep.png',
    meta: 'Мирное животное',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['white'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, overworld: true }),
  },
  {
    id: 'mc-chicken',
    name: 'Курица',
    latin: 'Chicken',
    artBg: '#FFC857',
    artAccent: '#E8552F',
    image: '/images/minecraft/mc-chicken.png',
    meta: 'Домашняя птица',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['white', 'yellow'],
    attrs: attrs({ mob: true, passive: true, animal: true, bird: true, overworld: true }),
  },
  {
    id: 'mc-horse',
    name: 'Лошадь',
    latin: 'Horse',
    artBg: '#A8E063',
    artAccent: '#7A4A26',
    image: '/images/minecraft/mc-horse.png',
    meta: 'Верховой конь',
    icon: 'speedster',
    iconLabel: 'Животное',
    colors: ['brown'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, overworld: true }),
  },
  {
    id: 'mc-wolf',
    name: 'Волк',
    latin: 'Wolf',
    artBg: '#9FB8FF',
    artAccent: '#4E63C8',
    image: '/images/minecraft/mc-wolf.png',
    meta: 'Верный питомец',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['white'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, pet: true, predator: true, overworld: true }),
  },
  {
    id: 'mc-cat',
    name: 'Кот',
    latin: 'Cat',
    artBg: '#FFD166',
    artAccent: '#7C4DDB',
    image: '/images/minecraft/mc-cat.png',
    meta: 'Домашний питомец',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['black'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, pet: true, predator: true, overworld: true }),
  },
  {
    id: 'mc-fox',
    name: 'Лиса',
    latin: 'Fox',
    artBg: '#8FD9C9',
    artAccent: '#F28A3C',
    image: '/images/minecraft/mc-fox.png',
    meta: 'Рыжий хитрец',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['orange', 'white'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, predator: true, overworld: true }),
  },
  {
    id: 'mc-bee',
    name: 'Пчела',
    latin: 'Bee',
    artBg: '#B79CFF',
    artAccent: '#FFC400',
    image: '/images/minecraft/mc-bee.png',
    meta: 'Полосатая пчела',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['yellow', 'black'],
    attrs: attrs({ mob: true, passive: true, animal: true, flies: true, overworld: true }),
  },
  {
    id: 'mc-squid',
    name: 'Спрут',
    latin: 'Squid',
    artBg: '#FFB48A',
    artAccent: '#2E6FD8',
    image: '/images/minecraft/mc-squid.png',
    meta: 'Морской житель',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['blue'],
    attrs: attrs({ mob: true, passive: true, animal: true, aquatic: true, overworld: true }),
  },
  {
    id: 'mc-llama',
    name: 'Лама',
    latin: 'Llama',
    artBg: '#FFB3C7',
    artAccent: '#3FAE5A',
    image: '/images/minecraft/mc-llama.png',
    meta: 'Упрямая лама',
    icon: 'creature',
    iconLabel: 'Животное',
    colors: ['white'],
    attrs: attrs({ mob: true, passive: true, animal: true, quadruped: true, spits: true, overworld: true }),
  },
  {
    id: 'mc-iron-golem',
    name: 'Железный голем',
    latin: 'Iron Golem',
    artBg: '#F7A072',
    artAccent: '#5FA052',
    image: '/images/minecraft/mc-iron-golem.png',
    meta: 'Защитник деревни',
    icon: 'warrior',
    iconLabel: 'Голем',
    colors: ['white', 'green'],
    attrs: attrs({ mob: true, golem: true, passive: true, overworld: true }),
  },
  {
    id: 'mc-snow-golem',
    name: 'Снежный голем',
    latin: 'Snow Golem',
    artBg: '#7FB3FF',
    artAccent: '#FF8A3D',
    image: '/images/minecraft/mc-snow-golem.png',
    meta: 'Снежный сторож',
    icon: 'scout',
    iconLabel: 'Голем',
    colors: ['white', 'orange'],
    attrs: attrs({ mob: true, golem: true, passive: true, snowballs: true, overworld: true }),
  },
  {
    id: 'mc-witch',
    name: 'Ведьма',
    latin: 'Witch',
    artBg: '#FFE08A',
    artAccent: '#6C3FD1',
    image: '/images/minecraft/mc-witch.png',
    meta: 'Ведьма из хижины',
    icon: 'mage',
    iconLabel: 'Монстр',
    colors: ['purple', 'black'],
    attrs: attrs({
      mob: true,
      hostile: true,
      humanoid: true,
      clothes: true,
      hat: true,
      potions: true,
      overworld: true,
    }),
  },
  {
    id: 'mc-pillager',
    name: 'Разбойник',
    latin: 'Pillager',
    artBg: '#FF9AA2',
    artAccent: '#3D5A80',
    image: '/images/minecraft/mc-pillager.png',
    meta: 'Гроза деревень',
    icon: 'scout',
    iconLabel: 'Монстр',
    colors: ['brown'],
    attrs: attrs({
      mob: true,
      hostile: true,
      humanoid: true,
      clothes: true,
      crossbow: true,
      overworld: true,
    }),
  },
  {
    id: 'mc-piglin',
    name: 'Пиглин',
    latin: 'Piglin',
    artBg: '#7FD8C4',
    artAccent: '#E8A33D',
    image: '/images/minecraft/mc-piglin.png',
    meta: 'Воин Нижнего мира',
    icon: 'warrior',
    iconLabel: 'Моб',
    colors: ['pink', 'brown', 'yellow'],
    attrs: attrs({
      mob: true,
      hostile: true,
      humanoid: true,
      clothes: true,
      nether: true,
    }),
  },
  {
    id: 'mc-blaze',
    name: 'Блейз',
    latin: 'Blaze',
    artBg: '#FF8A5B',
    artAccent: '#FFD23F',
    image: '/images/minecraft/mc-blaze.png',
    meta: 'Огненный дух',
    icon: 'creature',
    iconLabel: 'Моб',
    colors: ['yellow'],
    attrs: attrs({
      mob: true,
      hostile: true,
      creature: true,
      flies: true,
      nether: true,
    }),
  },
  {
    id: 'mc-wither',
    name: 'Иссушитель',
    latin: 'Wither',
    artBg: '#FFE066',
    artAccent: '#4A4A5A',
    image: '/images/minecraft/mc-wither.png',
    meta: 'Трёхголовый босс',
    icon: 'villain',
    iconLabel: 'Босс',
    colors: ['black'],
    attrs: attrs({
      mob: true,
      hostile: true,
      boss: true,
      undead: true,
      creature: true,
      flies: true,
    }),
  },
  {
    id: 'mc-ender-dragon',
    name: 'Дракон Края',
    latin: 'Ender Dragon',
    artBg: '#F4A6D7',
    artAccent: '#8B3FD9',
    image: '/images/minecraft/mc-ender-dragon.png',
    meta: 'Главный босс Края',
    icon: 'royal',
    iconLabel: 'Босс',
    colors: ['black', 'purple'],
    attrs: attrs({
      mob: true,
      hostile: true,
      boss: true,
      creature: true,
      flies: true,
      end: true,
    }),
  },
  {
    id: 'mc-warden',
    name: 'Страж',
    latin: 'Warden',
    artBg: '#FFB86B',
    artAccent: '#1FB5A8',
    image: '/images/minecraft/mc-warden.png',
    meta: 'Хозяин глубин',
    icon: 'supernatural',
    iconLabel: 'Монстр',
    colors: ['black', 'teal'],
    attrs: attrs({
      mob: true,
      hostile: true,
      creature: true,
      overworld: true,
    }),
  },
];

/* ─────────────────────────────── Портреты ─────────────────────────────── */

/* Стив — игрок в бирюзовой футболке и синих штанах */
const mcSteve = () => (
  <>
    {/* Шея */}
    <rect x="68" y="101" width="24" height="27" rx="6" fill="#E8AC78" {...INK_STROKE} />
    <path d="M70 111 C75 117 85 117 90 111 L90 121 C85 126 75 126 70 121 Z" fill="#CC8F5E" />

    {/* Футболка */}
    <path d="M16 166 C18 143 42 130 64 125 L96 125 C118 130 142 143 144 166 Z" fill="#2FB8D9" {...INK_STROKE} />
    <path d="M33 142 C41 135 51 130 62 127" fill="none" stroke="#7ADCEF" strokeWidth={4} strokeLinecap="round" />
    <path d="M112 130 C124 135 134 143 140 154" fill="none" stroke="#1F8FAE" strokeWidth={4} strokeLinecap="round" />
    <path d="M104 140 L112 148 L108 156" fill="none" stroke="#1F8FAE" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    {/* Ворот */}
    <path d="M61 126 C64 140 96 140 99 126 L92 127 C89 135 71 135 68 127 Z" fill="#1F8FAE" {...THIN_STROKE} />
    {/* Синие штаны */}
    <path d="M34 158 C58 152 102 152 126 158 L130 168 L30 168 Z" fill="#3556C9" {...INK_STROKE} />
    <path d="M62 156 L58 168 M98 156 L102 168" fill="none" stroke="#22399A" strokeWidth={3.5} strokeLinecap="round" />

    {/* Уши */}
    <rect x="33" y="72" width="13" height="20" rx="5" fill="#F2BE8C" {...INK_STROKE} />
    <rect x="114" y="72" width="13" height="20" rx="5" fill="#F2BE8C" {...INK_STROKE} />
    <path d="M39 78 L39 86 M121 78 L121 86" fill="none" stroke="#CC8F5E" strokeWidth={3} strokeLinecap="round" />

    {/* Голова */}
    <rect x="43" y="33" width="74" height="78" rx="12" fill="#F2BE8C" stroke={INK} strokeWidth={4.5} />
    <rect x="49" y="98" width="62" height="8" rx="4" fill="#E6AA79" />

    {/* Глаза */}
    <rect x="57" y="74" width="16" height="15" rx="4" fill="#FFFDF5" {...THIN_STROKE} />
    <rect x="87" y="74" width="16" height="15" rx="4" fill="#FFFDF5" {...THIN_STROKE} />
    <rect x="62" y="78" width="7" height="8" rx="2" fill="#2E6FD8" />
    <rect x="91" y="78" width="7" height="8" rx="2" fill="#2E6FD8" />
    <circle cx="63.5" cy="80" r="1.8" fill="#FFFDF5" />
    <circle cx="92.5" cy="80" r="1.8" fill="#FFFDF5" />
    {/* Брови */}
    <path d="M56 68 L72 66 M104 68 L88 66" fill="none" stroke="#5C3A21" strokeWidth={5} strokeLinecap="round" />
    {/* Нос */}
    <rect x="75" y="86" width="10" height="12" rx="3" fill="#E2A16C" {...THIN_STROKE} />
    {/* Улыбка */}
    <path d="M68 101 Q80 110 92 101" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />

    {/* Пиксельная чёлка */}
    <path
      d="M42 58 L42 42 C42 30 52 24 64 24 L96 24 C108 24 118 30 118 42 L118 58 L108 58 L108 48 L100 48 L100 55 L86 55 L86 48 L74 48 L74 56 L58 56 L58 48 L52 48 L52 58 Z"
      fill="#6B4226"
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <rect x="58" y="31" width="20" height="6" rx="3" fill="#8B5A3C" />
    <rect x="94" y="31" width="10" height="6" rx="3" fill="#8B5A3C" />
    {/* Бакенбарды */}
    <path d="M42 56 L52 56 L52 74 L43 72 Z" fill="#6B4226" {...INK_STROKE} />
    <path d="M118 56 L108 56 L108 70 L117 68 Z" fill="#6B4226" {...INK_STROKE} />
  </>
);

/* Крипер — зелёный моб без рук со знаменитой мордой */
const mcCreeper = () => (
  <>
    {/* Тело-столб */}
    <path d="M56 110 L104 110 L104 170 L56 170 Z" fill="#3FAE4E" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="62" y="120" width="12" height="11" fill="#2F8E3E" />
    <rect x="86" y="131" width="12" height="10" fill="#63CE5C" />
    <rect x="64" y="141" width="10" height="9" fill="#2F8E3E" />
    <rect x="88" y="150" width="10" height="8" fill="#2F8E3E" />

    {/* Передние лапы */}
    <rect x="37" y="143" width="27" height="30" rx="6" fill="#379C46" stroke={INK} strokeWidth={4.5} />
    <rect x="96" y="143" width="27" height="30" rx="6" fill="#379C46" stroke={INK} strokeWidth={4.5} />
    <rect x="44" y="149" width="9" height="7" fill="#5BC65A" />
    <rect x="107" y="149" width="9" height="7" fill="#5BC65A" />
    <path d="M50 160 L50 168 M110 160 L110 168" fill="none" stroke="#1F6B2C" strokeWidth={3.2} strokeLinecap="round" />

    {/* Квадратная голова */}
    <rect x="40" y="36" width="80" height="80" rx="11" fill="#4FC24E" stroke={INK} strokeWidth={4.5} />
    {/* Пиксельная текстура */}
    <rect x="48" y="42" width="12" height="7" fill="#6AD45F" />
    <rect x="100" y="42" width="12" height="7" fill="#3BA33F" />
    <rect x="45" y="86" width="7" height="12" fill="#3BA33F" />
    <rect x="108" y="88" width="7" height="11" fill="#6AD45F" />
    <rect x="108" y="72" width="7" height="8" fill="#6AD45F" />
    <rect x="63" y="108" width="11" height="5" fill="#3BA33F" />
    <rect x="88" y="109" width="10" height="5" fill="#6AD45F" />

    {/* Глаза */}
    <rect x="50" y="46" width="20" height="20" rx="3" fill={INK} />
    <rect x="90" y="46" width="20" height="20" rx="3" fill={INK} />
    {/* Фирменный рот */}
    <path
      d="M70 66 L90 66 L90 76 L100 76 L100 96 L110 96 L110 106 L90 106 L90 96 L70 96 L70 106 L50 106 L50 96 L60 96 L60 76 L70 76 Z"
      fill={INK}
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </>
);

/* Алекс — игрок с рыжими волосами, косой и светло-зелёной туникой */
const mcAlex = () => (
  <>
    {/* Волосы сзади */}
    <path
      d="M46 50 C44 26 60 16 80 16 C102 16 118 28 118 52 L120 98 C120 110 112 118 102 120 L58 120 C48 118 40 110 40 98 Z"
      fill="#E8752B"
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />

    {/* Шея */}
    <rect x="69" y="102" width="22" height="27" rx="6" fill="#EFB98C" {...INK_STROKE} />
    <path d="M71 112 C76 118 84 118 89 112 L89 122 C85 126 75 126 71 122 Z" fill="#D99A6C" />

    {/* Светло-зелёная туника */}
    <path d="M18 166 C20 144 42 130 64 125 L96 125 C118 130 140 144 142 166 Z" fill="#86D96A" {...INK_STROKE} />
    <path d="M62 125 C66 140 94 140 98 125 L92 126 C89 134 71 134 68 126 Z" fill="#4FA83E" {...THIN_STROKE} />
    <path d="M34 140 C42 134 52 130 62 127" fill="none" stroke="#B6EE9E" strokeWidth={4} strokeLinecap="round" />
    <path d="M112 131 C122 136 132 143 137 152" fill="none" stroke="#4FA83E" strokeWidth={4} strokeLinecap="round" />
    {/* Коричневые штаны */}
    <path d="M20 148 C50 152 110 152 140 148 L148 174 L12 174 Z" fill="#8B5A3C" {...INK_STROKE} />
    <path d="M80 152 L80 174" fill="none" stroke="#6E452C" strokeWidth={3.5} strokeLinecap="round" />
    {/* Зелёный пояс с пряжкой */}
    <path d="M27 139 C54 144 106 144 133 139 L134 146 C106 150 54 150 25 146 Z" fill="#4FA83E" {...INK_STROKE} />
    <rect x="69" y="139" width="22" height="11" rx="4" fill="#F2EEDF" {...THIN_STROKE} />
    <rect x="75" y="142.5" width="10" height="4" rx="2" fill="#B9B3A1" />

    {/* Уши */}
    <rect x="38" y="72" width="12" height="18" rx="6" fill="#F6C79B" {...INK_STROKE} />
    <rect x="110" y="72" width="12" height="18" rx="6" fill="#F6C79B" {...INK_STROKE} />

    {/* Голова */}
    <rect x="46" y="34" width="68" height="76" rx="17" fill="#F6C79B" stroke={INK} strokeWidth={4.5} />
    {/* Щёчки и веснушки */}
    <ellipse cx="57" cy="92" rx="7" ry="4" fill="#F0B391" />
    <ellipse cx="103" cy="92" rx="7" ry="4" fill="#F0B391" />
    <g fill="#D68A5C">
      <circle cx="53" cy="93" r="1.7" />
      <circle cx="58" cy="95.5" r="1.7" />
      <circle cx="53.5" cy="97.5" r="1.5" />
      <circle cx="107" cy="93" r="1.7" />
      <circle cx="102" cy="95.5" r="1.7" />
      <circle cx="106.5" cy="97.5" r="1.5" />
    </g>

    {/* Глаза с зелёными радужками и ресницами */}
    <ellipse cx="64" cy="80" rx="8" ry="10" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <ellipse cx="96" cy="80" rx="8" ry="10" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <circle cx="65" cy="81.5" r="4.6" fill="#3AA33E" stroke={INK} strokeWidth={2.4} />
    <circle cx="95" cy="81.5" r="4.6" fill="#3AA33E" stroke={INK} strokeWidth={2.4} />
    <circle cx="65" cy="81.5" r="1.9" fill={INK} />
    <circle cx="95" cy="81.5" r="1.9" fill={INK} />
    <circle cx="63.5" cy="79" r="1.7" fill="#FFFDF5" />
    <circle cx="93.5" cy="79" r="1.7" fill="#FFFDF5" />
    <path d="M56.5 74 L51.5 71.5 M58 77.5 L53 77" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M103.5 74 L108.5 71.5 M102 77.5 L107 77" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {/* Брови */}
    <path d="M55 68 Q62 63 71 66" fill="none" stroke="#C45F1E" strokeWidth={4} strokeLinecap="round" />
    <path d="M105 68 Q98 63 89 66" fill="none" stroke="#C45F1E" strokeWidth={4} strokeLinecap="round" />
    {/* Нос и улыбка */}
    <path d="M80 85 Q84.5 89 80 92" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M69 99 Q80 109 92 98" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />

    {/* Рыжая чёлка набок */}
    <path
      d="M45 72 C41 46 54 23 82 21 C104 19 118 37 118 66 C111 56 104 49 96 45 C86 58 68 64 50 62 C48 66 46 69 45 72 Z"
      fill="#F28A3C"
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <path d="M58 44 C68 34 84 31 98 37" fill="none" stroke="#FFB25E" strokeWidth={4} strokeLinecap="round" />
    <path d="M52 56 C60 52 68 50 77 50" fill="none" stroke="#FFB25E" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M97 46 C104 53 111 62 116 74" fill="none" stroke="#C85E1E" strokeWidth={3.5} strokeLinecap="round" />
    {/* Пряди у висков */}
    <path d="M47 66 C42 82 43 98 50 110 C55 100 54 84 56 72 Z" fill="#E8752B" {...INK_STROKE} />
    <path d="M117 64 C121 78 120 92 114 102 C111 92 112 78 111 68 Z" fill="#E8752B" {...INK_STROKE} />

    {/* Коса через плечо */}
    <ellipse cx="40" cy="112" rx="10" ry="12" fill="#F28A3C" {...INK_STROKE} />
    <ellipse cx="36" cy="130" rx="10" ry="12" fill="#E8752B" {...INK_STROKE} />
    <ellipse cx="40" cy="147" rx="9.5" ry="11" fill="#F28A3C" {...INK_STROKE} />
    <rect x="31" y="153" width="18" height="8" rx="4" fill="#4FA83E" {...THIN_STROKE} />
    <path d="M35 160 L31 173 L38 166 L44 173 L43 160 Z" fill="#E8752B" {...INK_STROKE} />
  </>
);

/* Эндермен — высокий чёрный моб с фиолетовыми глазами и частицами телепорта */
const mcEnderman = () => (
  <>
    {/* Частицы телепорта */}
    <Sparkle x={30} y={64} size={8} fill="#C77DFF" />
    <Sparkle x={131} y={88} size={7} fill="#C77DFF" />
    <Sparkle x={34} y={124} size={6} fill="#E2B8FF" />
    <Sparkle x={126} y={62} size={5} fill="#E2B8FF" />
    <rect x="22" y="92" width="9" height="9" rx="2" fill="#9B5DE5" stroke={INK} strokeWidth={2.6} />
    <rect x="130" y="114" width="8" height="8" rx="2" fill="#9B5DE5" stroke={INK} strokeWidth={2.6} />

    {/* Длинные руки */}
    <path d="M54 82 L66 86 L60 172 L40 172 Z" fill="#252533" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M106 82 L94 86 L100 172 L120 172 Z" fill="#252533" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />

    {/* Шея и торс */}
    <rect x="73" y="60" width="14" height="22" fill="#2B2B3C" stroke={INK} strokeWidth={4.5} />
    <path d="M62 72 C70 69 90 69 98 72 L104 172 L56 172 Z" fill="#2B2B3C" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="68" y="90" width="10" height="8" fill="#3A3A52" />
    <rect x="84" y="112" width="9" height="10" fill="#3A3A52" />
    <rect x="64" y="132" width="9" height="7" fill="#1C1C28" />
    <rect x="88" y="146" width="9" height="8" fill="#3A3A52" />
    <rect x="70" y="154" width="8" height="7" fill="#1C1C28" />

    {/* Голова */}
    <rect x="54" y="30" width="52" height="43" rx="8" fill="#2B2B3C" stroke={INK} strokeWidth={4.5} />
    <rect x="59" y="35" width="10" height="6" fill="#3A3A52" />
    <rect x="93" y="34" width="8" height="6" fill="#1C1C28" />
    <rect x="58" y="65" width="6" height="4" fill="#3A3A52" />
    <rect x="97" y="64" width="6" height="4" fill="#3A3A52" />

    {/* Светящиеся фиолетовые глаза */}
    <g transform="rotate(8 66 54)">
      <rect x="57" y="47" width="18" height="13" rx="4.5" fill="#C77DFF" stroke={INK} strokeWidth={3.2} />
      <rect x="60" y="50" width="10" height="5" rx="2.5" fill="#F0DBFF" />
    </g>
    <g transform="rotate(-8 94 54)">
      <rect x="85" y="47" width="18" height="13" rx="4.5" fill="#C77DFF" stroke={INK} strokeWidth={3.2} />
      <rect x="90" y="50" width="10" height="5" rx="2.5" fill="#F0DBFF" />
    </g>
  </>
);

/* Зомби — зеленокожий моб в синей рубашке и фиолетовых штанах */
const mcZombie = () => (
  <>
    {/* Шея */}
    <rect x="70" y="100" width="20" height="30" rx="6" fill="#55AD52" {...INK_STROKE} />
    <path d="M72 110 C76 116 84 116 88 110 L88 120 C84 124 76 124 72 120 Z" fill="#3F8A42" />

    {/* Синяя рубашка */}
    <path d="M18 166 C20 146 42 132 64 126 L96 126 C118 132 140 146 142 166 Z" fill="#3E8FE8" {...INK_STROKE} />
    <path d="M62 126 C66 141 94 141 98 126 L92 128 C89 136 71 136 68 128 Z" fill="#2F72C9" {...THIN_STROKE} />
    <path d="M34 143 C42 136 52 131 62 128" fill="none" stroke="#7FBBF7" strokeWidth={4} strokeLinecap="round" />
    <path d="M112 132 C122 137 132 145 137 154" fill="none" stroke="#2F72C9" strokeWidth={4} strokeLinecap="round" />
    {/* Карман */}
    <rect x="97" y="136" width="17" height="14" rx="3" fill="#2F72C9" {...THIN_STROKE} />
    <path d="M100 141 L111 141" fill="none" stroke="#7FBBF7" strokeWidth={2.6} strokeLinecap="round" />

    {/* Фиолетовые штаны */}
    <path d="M24 153 C54 147 106 147 136 153 L142 174 L18 174 Z" fill="#7B4BC9" {...INK_STROKE} />
    <path d="M80 150 L80 174" fill="none" stroke="#5B34A0" strokeWidth={3.5} strokeLinecap="round" />
    <rect x="46" y="154" width="11" height="5" fill="#5B34A0" />
    <rect x="103" y="154" width="11" height="5" fill="#5B34A0" />

    {/* Поднятая рука слева */}
    <path d="M10 172 C10 152 22 140 40 134 L58 150 L50 174 L10 174 Z" fill="#3E8FE8" {...INK_STROKE} />
    <path d="M20 156 C26 150 34 146 42 144" fill="none" stroke="#2F72C9" strokeWidth={3.5} strokeLinecap="round" />
    <g transform="rotate(-16 32 129)">
      <rect x="18" y="114" width="28" height="30" rx="7" fill="#63BD5C" stroke={INK} strokeWidth={4.5} />
      <rect x="23" y="118" width="6" height="5" fill="#7FD475" />
      <path d="M27 119 L27 127 M34 118 L34 127 M41 119 L41 127" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>

    {/* Уши */}
    <rect x="38" y="62" width="11" height="18" rx="5" fill="#63BD5C" stroke={INK} strokeWidth={4} />
    <rect x="111" y="62" width="11" height="18" rx="5" fill="#63BD5C" stroke={INK} strokeWidth={4} />

    {/* Голова */}
    <rect x="46" y="32" width="68" height="74" rx="11" fill="#63BD5C" stroke={INK} strokeWidth={4.5} />
    <rect x="52" y="38" width="12" height="8" fill="#4FA34C" />
    <rect x="88" y="38" width="10" height="6" fill="#7FD475" />
    <rect x="100" y="42" width="8" height="8" fill="#4FA34C" />
    <rect x="52" y="94" width="9" height="6" fill="#4FA34C" />
    <rect x="100" y="92" width="8" height="8" fill="#4FA34C" />

    {/* Безумные глаза */}
    <ellipse cx="64" cy="66" rx="10" ry="11.5" fill="#F4F1DF" stroke={INK} strokeWidth={3.5} />
    <ellipse cx="96" cy="66" rx="10" ry="11.5" fill="#F4F1DF" stroke={INK} strokeWidth={3.5} />
    <circle cx="62" cy="68" r="4.2" fill={INK} />
    <circle cx="99" cy="64" r="3.3" fill={INK} />
    <circle cx="60.6" cy="66.4" r="1.4" fill="#FFFDF5" />
    <circle cx="98" cy="62.9" r="1.1" fill="#FFFDF5" />
    <path d="M55 80 Q64 85 73 79" fill="none" stroke="#2F6B3A" strokeWidth={3} strokeLinecap="round" />
    <path d="M87 79 Q96 85 105 80" fill="none" stroke="#2F6B3A" strokeWidth={3} strokeLinecap="round" />
    {/* Брови */}
    <path d="M52 53 L74 57" fill="none" stroke="#235C2C" strokeWidth={5.5} strokeLinecap="round" />
    <path d="M108 52 L86 58" fill="none" stroke="#235C2C" strokeWidth={5.5} strokeLinecap="round" />

    {/* Нос */}
    <rect x="75" y="73" width="11" height="12" rx="4" fill="#55AD52" {...THIN_STROKE} />
    <circle cx="78.5" cy="82" r="1.5" fill="#24522C" />
    <circle cx="82.5" cy="82" r="1.5" fill="#24522C" />

    {/* Открытый рот с зубами */}
    <path d="M64 90 C71 87 89 87 96 90 C96 99 90 104 80 104 C70 104 64 99 64 90 Z" fill="#22331F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x="69" y="90" width="8" height="6.5" rx="1.5" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />
    <rect x="83" y="90" width="8" height="6.5" rx="1.5" fill="#FFFDF5" stroke={INK} strokeWidth={2.4} />
    <rect x="72.5" y="98" width="6.5" height="5" rx="1.5" fill="#FFFDF5" stroke={INK} strokeWidth={2.2} />
    {/* Слюнка */}
    <path d="M98 97 C102 102 102 106 98 107 C94 106 94 102 98 97 Z" fill="#B9E6A8" stroke={INK} strokeWidth={2.6} />
  </>
);

/* Скелет — белый лучник с пустыми глазницами и луком */
const mcSkeleton = () => (
  <>
    {/* Левая рука-кость */}
    <path d="M48 121 C40 133 36 146 40 160" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <path d="M48 121 C40 133 36 146 40 160" fill="none" stroke="#F4F1E4" strokeWidth={6.5} strokeLinecap="round" />

    {/* Рёбра и позвоночник: контуры */}
    <g fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round">
      <path d="M75 115 C64 111 55 113 49 120" />
      <path d="M85 115 C96 111 105 113 111 120" />
      <path d="M75 130 C64 126 53 129 47 137" />
      <path d="M85 130 C96 126 107 129 113 137" />
      <path d="M75 144 C67 141 57 144 51 150" />
      <path d="M85 144 C93 141 103 144 109 150" />
      <path d="M80 102 L80 168" />
    </g>
    {/* Рёбра и позвоночник: белые кости */}
    <g fill="none" stroke="#F4F1E4" strokeWidth={6.5} strokeLinecap="round">
      <path d="M75 115 C64 111 55 113 49 120" />
      <path d="M85 115 C96 111 105 113 111 120" />
      <path d="M75 130 C64 126 53 129 47 137" />
      <path d="M85 130 C96 126 107 129 113 137" />
      <path d="M75 144 C67 141 57 144 51 150" />
      <path d="M85 144 C93 141 103 144 109 150" />
      <path d="M80 102 L80 168" />
    </g>

    {/* Правая рука к луку */}
    <path d="M114 121 C122 123 130 121 138 119" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d="M114 121 C122 123 130 121 138 119" fill="none" stroke="#F4F1E4" strokeWidth={6} strokeLinecap="round" />

    {/* Тетива */}
    <path d="M125 80 L111 119 L118 154" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />

    {/* Лук */}
    <path d="M125 80 C158 92 158 144 118 154" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <path d="M125 80 C158 92 158 144 118 154" fill="none" stroke="#7B8794" strokeWidth={6.5} strokeLinecap="round" />
    <rect x="143" y="111" width="12" height="15" rx="3" fill="#58636E" stroke={INK} strokeWidth={3} />

    {/* Кисть на рукояти */}
    <circle cx="144" cy="119" r="8.5" fill="#F4F1E4" stroke={INK} strokeWidth={4} />

    {/* Стрела */}
    <path d="M108 119 L143 119" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M108 119 L143 119" fill="none" stroke="#D8D3C4" strokeWidth={3.6} strokeLinecap="round" />
    <path d="M107 119 L96 111 C94 114 95 117 97 119 C95 121 94 124 96 127 Z" fill="#C9D2DE" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M141 110.5 L155 119 L141 127.5 Z" fill="#E4E0D2" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />

    {/* Череп */}
    <path
      d="M44 58 C44 38 58 29 80 29 C102 29 116 38 116 58 L116 70 C116 80 110 86 104 88 L104 100 C104 107 98 111 90 111 L70 111 C62 111 56 107 56 100 L56 88 C50 86 44 80 44 70 Z"
      fill="#F4F1E4"
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    {/* Блики и трещинка на кости */}
    <rect x="60" y="35" width="22" height="5.5" rx="2.7" fill="#E2DDCE" />
    <rect x="90" y="36" width="12" height="5.5" rx="2.7" fill="#E2DDCE" />
    <rect x="62" y="101" width="8" height="5" rx="2.5" fill="#DDD8C8" />
    <path d="M60 38 L65 43 L59 47" fill="none" stroke="#B8B2A0" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

    {/* Пустые глазницы */}
    <ellipse cx="64" cy="65" rx="11" ry="12.5" fill="#2B2F36" stroke={INK} strokeWidth={4} transform="rotate(-8 64 65)" />
    <ellipse cx="96" cy="65" rx="11" ry="12.5" fill="#2B2F36" stroke={INK} strokeWidth={4} transform="rotate(8 96 65)" />
    <ellipse cx="60.5" cy="61" rx="3" ry="2" fill="#4A515C" transform="rotate(-25 60.5 61)" />
    <ellipse cx="99.5" cy="61" rx="3" ry="2" fill="#4A515C" transform="rotate(25 99.5 61)" />

    {/* Носовая полость */}
    <path d="M80 76 L74 88 Q80 92 86 88 Z" fill="#2B2F36" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />

    {/* Рот и зубы */}
    <path d="M62 96 Q80 94.5 98 96" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M69.5 97.5 L69.5 108 M77 97.5 L77 108.5 M83.5 97.5 L83.5 108.5 M91 97.5 L91 108" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
  </>
);

/* Свинья — розовая свинка с пятачком */
const mcPig = () => (
  <>
    {/* Тело */}
    <path d="M14 166 C16 138 44 118 80 118 C116 118 144 138 146 166 Z" fill="#F58FAD" {...INK_STROKE} />
    <rect x="60" y="130" width="22" height="11" rx="3" fill="#FFC2D4" />
    <rect x="96" y="140" width="16" height="9" rx="3" fill="#E97D9C" />

    {/* Передние ноги с копытцами */}
    <rect x="30" y="124" width="30" height="44" rx="9" fill="#FA9FB9" stroke={INK} strokeWidth={4.5} />
    <rect x="100" y="124" width="30" height="44" rx="9" fill="#FA9FB9" stroke={INK} strokeWidth={4.5} />
    <path d="M30 148 L60 148 L60 158 C60 164 56 168 50 168 L40 168 C34 168 30 164 30 158 Z" fill="#4A3B3F" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M100 148 L130 148 L130 158 C130 164 126 168 120 168 L110 168 C104 168 100 164 100 158 Z" fill="#4A3B3F" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M45 150 L45 163 M115 150 L115 163" fill="none" stroke="#2E2428" strokeWidth={3} strokeLinecap="round" />

    {/* Ушки */}
    <path d="M44 52 C38 38 44 28 56 28 C64 28 70 36 72 46 Z" fill="#FF8FB0" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M116 52 C122 38 116 28 104 28 C96 28 90 36 88 46 Z" fill="#FF8FB0" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M51 44 C49 39 51 35 57 34" fill="none" stroke="#E37A9A" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M109 44 C111 39 109 35 103 34" fill="none" stroke="#E37A9A" strokeWidth={3.5} strokeLinecap="round" />

    {/* Голова */}
    <rect x="38" y="40" width="84" height="68" rx="23" fill="#FFA6C0" stroke={INK} strokeWidth={4.5} />
    <rect x="47" y="46" width="14" height="7" rx="3.5" fill="#FFC6D7" />
    <rect x="102" y="46" width="12" height="7" rx="3.5" fill="#FFC6D7" />
    <rect x="46" y="84" width="8" height="11" rx="4" fill="#F58FAD" />
    <rect x="106" y="84" width="8" height="11" rx="4" fill="#F58FAD" />

    {/* Румянец */}
    <Blush cx={80} cy={90} gap={64} rx={8} ry={4.5} fill="#FF6F96" opacity={0.45} />

    {/* Глазки */}
    <Eyes cx={80} cy={63} gap={38} r={7.2} pupil={INK} look="right" />

    {/* Пятачок */}
    <rect x="63" y="80" width="44" height="29" rx="12" fill="#FF8FB0" stroke={INK} strokeWidth={4.5} />
    <rect x="70" y="83.5" width="15" height="4.5" rx="2.2" fill="#FFC9D9" />
    <rect x="72" y="89" width="7" height="12.5" rx="3.5" fill="#6B3A46" stroke={INK} strokeWidth={2.8} />
    <rect x="91" y="89" width="7" height="12.5" rx="3.5" fill="#6B3A46" stroke={INK} strokeWidth={2.8} />
  </>
);

/* Корова — коричнево-белая корова с рогами */
const mcCow = () => (
  <>
    {/* Тело с пятнами */}
    <path d="M12 166 C14 138 42 120 80 120 C118 120 146 138 148 166 Z" fill="#8B5A3C" {...INK_STROKE} />
    <path d="M84 168 C82 148 94 132 114 124 C132 130 142 146 146 168 Z" fill="#F7F3EA" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M32 168 C34 152 44 138 58 130 C64 140 60 154 50 168 Z" fill="#F7F3EA" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="70" y="136" width="15" height="9" rx="3" fill="#A9714B" />

    {/* Рога */}
    <path d="M52 44 C46 34 48 22 60 20 C64 28 64 36 62 44 Z" fill="#EFE6D2" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M108 44 C114 34 112 22 100 20 C96 28 96 36 98 44 Z" fill="#EFE6D2" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M55 27 C54 32 54 36 55 40 M105 27 C106 32 106 36 105 40" fill="none" stroke="#C9BEA6" strokeWidth={3} strokeLinecap="round" />

    {/* Уши */}
    <path d="M42 62 C28 54 18 60 20 69 C22 78 34 80 46 75 Z" fill="#F7F3EA" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M118 62 C132 54 142 60 140 69 C138 78 126 80 114 75 Z" fill="#8B5A3C" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M27 66 Q33 65 39 69 M133 66 Q127 65 121 69" fill="none" stroke="#D8CFC0" strokeWidth={3.5} strokeLinecap="round" />

    {/* Голова */}
    <rect x="40" y="36" width="80" height="73" rx="18" fill="#F7F3EA" stroke={INK} strokeWidth={4.5} />
    {/* Коричневое пятно на голове */}
    <path d="M82 38 L106 38 C112 38 118 44 118 52 L118 80 C106 86 92 82 86 74 C80 66 78 50 82 38 Z" fill="#8B5A3C" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="92" y="46" width="12" height="6" rx="3" fill="#A9714B" />
    <ellipse cx="51" cy="53" rx="8" ry="6" fill="#8B5A3C" stroke={INK} strokeWidth={3.5} />

    {/* Глаза */}
    <Eye cx={62} cy={65} r={6.6} pupil={INK} look="right" />
    <Eye cx={99} cy={64} r={6.6} pupil={INK} look="right" />

    {/* Морда */}
    <rect x="57" y="80" width="46" height="28" rx="13" fill="#EFE2CF" stroke={INK} strokeWidth={4.5} />
    <rect x="65" y="83.5" width="14" height="4.5" rx="2.2" fill="#FBF6EC" />
    <ellipse cx="71" cy="93" rx="4.5" ry="5.8" fill="#5A3723" stroke={INK} strokeWidth={2.6} />
    <ellipse cx="89" cy="93" rx="4.5" ry="5.8" fill="#5A3723" stroke={INK} strokeWidth={2.6} />
    <path d="M71 102 Q80 106 89 102" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  </>
);

/* Житель — житель деревни с большой головой, длинным носом и изумрудной отделкой */
const mcVillager = () => (
  <>
    {/* Шея */}
    <rect x="69" y="102" width="22" height="26" rx="6" fill="#D9A074" {...INK_STROKE} />
    <path d="M71 112 C75 117 85 117 89 112 L89 122 C85 126 75 126 71 122 Z" fill="#B9825A" />

    {/* Коричневая ряса */}
    <path d="M18 166 C20 144 42 130 64 125 L96 125 C118 130 140 144 142 166 Z" fill="#8B5A3C" {...INK_STROKE} />
    <path d="M34 140 C40 135 48 131 58 128" fill="none" stroke="#A9714B" strokeWidth={4} strokeLinecap="round" />
    <path d="M126 140 C120 135 112 131 102 128" fill="none" stroke="#6E452C" strokeWidth={4} strokeLinecap="round" />

    {/* Изумрудный ворот и планка */}
    <path d="M62 125 L80 144 L98 125 L105 130 L80 152 L55 130 Z" fill="#3FAE5A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M80 150 L80 164" fill="none" stroke="#3FAE5A" strokeWidth={7} strokeLinecap="round" />
    <circle cx="80" cy="138" r="5.5" fill="#6FE08A" stroke={INK} strokeWidth={3} />
    <path d="M78 136.5 L78.5 140" fill="none" stroke="#D6FFE0" strokeWidth={2.2} strokeLinecap="round" />

    {/* Скрещённые руки в рукавах */}
    <path d="M22 158 C40 146 120 146 138 158 L142 172 L18 172 Z" fill="#9A6642" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M22 158 C44 153 62 153 80 156 M138 158 C116 153 98 153 80 156" fill="none" stroke="#7B4E2E" strokeWidth={3.5} strokeLinecap="round" />
    {/* Зелёные манжеты */}
    <rect x="61" y="150" width="17" height="14" rx="4" fill="#3FAE5A" stroke={INK} strokeWidth={3.4} />
    <rect x="82" y="150" width="17" height="14" rx="4" fill="#3FAE5A" stroke={INK} strokeWidth={3.4} />
    <path d="M69.5 152 L69.5 162 M90.5 152 L90.5 162" fill="none" stroke="#1F7A3D" strokeWidth={2.6} strokeLinecap="round" />

    {/* Большая голова */}
    <rect x="38" y="28" width="84" height="86" rx="15" fill="#E9B78B" stroke={INK} strokeWidth={4.5} />
    <rect x="54" y="32" width="28" height="6" rx="3" fill="#F3C9A2" />
    <rect x="92" y="32" width="12" height="6" rx="3" fill="#F3C9A2" />
    {/* Морщины на лбу */}
    <path d="M55 43 Q80 39 105 43 M60 50 Q80 47 100 50" fill="none" stroke="#C99266" strokeWidth={3} strokeLinecap="round" />

    {/* Глаза */}
    <ellipse cx="59" cy="81" rx="8.5" ry="9.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <ellipse cx="101" cy="81" rx="8.5" ry="9.5" fill="#FFFDF5" stroke={INK} strokeWidth={3.2} />
    <circle cx="61" cy="82" r="4.6" fill="#3FAE5A" stroke={INK} strokeWidth={2.3} />
    <circle cx="99" cy="82" r="4.6" fill="#3FAE5A" stroke={INK} strokeWidth={2.3} />
    <circle cx="61" cy="82" r="1.9" fill={INK} />
    <circle cx="99" cy="82" r="1.9" fill={INK} />
    <circle cx="59.6" cy="79.9" r="1.5" fill="#FFFDF5" />
    <circle cx="97.6" cy="79.9" r="1.5" fill="#FFFDF5" />
    <path d="M51 93 Q59 96.5 67 93 M93 93 Q101 96.5 109 93" fill="none" stroke="#C99266" strokeWidth={2.8} strokeLinecap="round" />

    {/* Хмурая сросшаяся бровь */}
    <path d="M50 67 C61 61 99 61 110 67 L107 73 C98 68 62 68 53 73 Z" fill="#6E452C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />

    {/* Огромный нос */}
    <path d="M80 71 C86 71 88 78 88 88 C88 96 85 102 80 102 C75 102 72 96 72 88 C72 78 74 71 80 71 Z" fill="#DBA278" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="75.5" y="77" width="5" height="12" rx="2.5" fill="#F0C8A3" />
    <ellipse cx="77.5" cy="97" rx="2.2" ry="1.6" fill="#7A4B2E" />
    <ellipse cx="82.5" cy="97" rx="2.2" ry="1.6" fill="#7A4B2E" />

    {/* Ворчливый рот */}
    <path d="M70 110 Q80 106 90 110" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </>
);

/* Гаст — белый летающий призрак с щупальцами и слезами */
const mcGhast = () => (
  <>
    {/* Искры и слёзы в полёте */}
    <Sparkle x={30} y={62} size={7} fill="#FFFDF5" />
    <Sparkle x={132} y={54} size={6} fill="#E3DFD5" />
    <Sparkle x={128} y={124} size={5} fill="#FFFDF5" />
    <path d="M128 92 C125 97 126 100 129 101 C132 100 132 97 130 92 Z" fill="#BFC9D6" stroke={INK} strokeWidth={2.6} />
    <path d="M33 110 C30 115 31 118 34 119 C37 118 37 115 35 110 Z" fill="#BFC9D6" stroke={INK} strokeWidth={2.6} />

    {/* Щупальца: контуры */}
    <g fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round">
      <path d="M56 102 C40 116 26 136 22 155" />
      <path d="M64 106 C56 124 48 144 46 168" />
      <path d="M74 108 C72 128 72 148 76 172" />
      <path d="M86 108 C88 128 88 148 84 172" />
      <path d="M96 106 C104 124 112 144 114 168" />
      <path d="M104 102 C120 116 134 136 138 155" />
    </g>
    {/* Щупальца: белые */}
    <g fill="none" stroke="#F7F4EC" strokeWidth={8} strokeLinecap="round">
      <path d="M56 102 C40 116 26 136 22 155" />
      <path d="M64 106 C56 124 48 144 46 168" />
      <path d="M74 108 C72 128 72 148 76 172" />
      <path d="M86 108 C88 128 88 148 84 172" />
      <path d="M96 106 C104 124 112 144 114 168" />
      <path d="M104 102 C120 116 134 136 138 155" />
    </g>

    {/* Кубическое тело */}
    <rect x="43" y="44" width="74" height="64" rx="18" fill="#F7F4EC" stroke={INK} strokeWidth={4.5} />
    <rect x="54" y="48" width="22" height="6" rx="3" fill="#E3DFD5" />
    <rect x="88" y="48" width="14" height="6" rx="3" fill="#E3DFD5" />

    {/* Грустные брови */}
    <path d="M52 67 Q60 61 69 62" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
    <path d="M108 67 Q100 61 91 62" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />

    {/* Глаза */}
    <ellipse cx="61" cy="76" rx="6.5" ry="8.5" fill="#3F4552" stroke={INK} strokeWidth={3.4} />
    <ellipse cx="99" cy="76" rx="6.5" ry="8.5" fill="#3F4552" stroke={INK} strokeWidth={3.4} />
    <circle cx="59" cy="73" r="2.2" fill="#FFFDF5" />
    <circle cx="97" cy="73" r="2.2" fill="#FFFDF5" />

    {/* Плачущий рот */}
    <path d="M67 89 C73 86 87 86 93 89 C93 97 88 102 80 102 C72 102 67 97 67 89 Z" fill="#3F4552" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M73 96 Q80 100 87 96" fill="none" stroke="#6B7482" strokeWidth={3} strokeLinecap="round" />

    {/* Слёзы-ручейки */}
    <path d="M57 86 C53 93 54 99 58 101 C63 99 63 93 59 86 Z" fill="#BFC9D6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M103 86 C107 93 106 99 102 101 C97 99 97 93 101 86 Z" fill="#BFC9D6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  </>
);

const PORTRAITS: PortraitMap = {
  'mc-steve': mcSteve,
  'mc-creeper': mcCreeper,
  'mc-alex': mcAlex,
  'mc-enderman': mcEnderman,
  'mc-zombie': mcZombie,
  'mc-skeleton': mcSkeleton,
  'mc-pig': mcPig,
  'mc-cow': mcCow,
  'mc-villager': mcVillager,
  'mc-ghast': mcGhast,
};

/* ─────────────────────────────── Вселенная ────────────────────────────── */

const UNIVERSE: Universe = {
  id: 'minecraft',
  name: 'Minecraft',
  tagline: 'Кубический мир и его обитатели',
  description:
    'Кубический мир, где можно встретить кого угодно: от игроков Стива и Алекс до шипящего Крипера, жителей деревни, Дракона Края и Стража из глубин. Загадай одного из двадцати восьми обитателей Верхнего мира, Нижнего мира и Края и выясни, кто прячется за кубической головой.',
  meta: '28 персонажей · Minecraft',
  unit: ['персонаж', 'персонажа', 'персонажей'],
  badge: 'Minecraft',
  accent: '#3FAE5A',
  accent2: '#8B5A3C',
  characters: CHARACTERS,
  questions: QUESTIONS,
  categories: CATEGORIES,
};

export const minecraftModule: UniverseModule = {
  universe: UNIVERSE,
  portraits: PORTRAITS,
};
