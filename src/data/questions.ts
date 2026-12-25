import type {
  ColorTag,
  Question,
  QuestionCategoryMeta,
  Rarity,
  Role,
} from '../game/types';
import { ROLE_LABEL } from '../game/labels';

export type { Question, QuestionCategoryMeta } from '../game/types';

export const QUESTION_CATEGORIES: QuestionCategoryMeta[] = [
  { id: 'type', label: 'Пол и тип', hint: 'Девочка, мальчик или робот — выбирай один из трёх вариантов.', icon: 'users' },
  { id: 'rarity', label: 'Редкость', hint: 'Редкость подписана под именем бойца на карточке.', icon: 'gem' },
  { id: 'year', label: 'Год', hint: 'Год первого появления тоже указан под именем на карточке.', icon: 'calendar' },
  { id: 'role', label: 'Класс', hint: 'Иконка класса — в правом верхнем углу карточки. Поднеси курсор, чтобы увидеть подсказку.', icon: 'swords' },
  { id: 'look', label: 'Детали', hint: 'Смотрим на портрет: головной убор, маску, усы или бороду, очки и гогглы.', icon: 'glasses' },
  { id: 'color', label: 'Цвета', hint: 'Считаем заметные цвета самого персонажа, а не фона карточки.', icon: 'palette' },
];

const RARITIES: Rarity[] = ['common', 'rare', 'superRare', 'epic', 'mythic', 'legendary'];
const RARITY_ADJECTIVE: Record<Rarity, string> = {
  common: 'обычная',
  rare: 'редкая',
  superRare: 'сверхредкая',
  epic: 'эпическая',
  mythic: 'мифическая',
  legendary: 'легендарная',
};
const RARITY_CHIP: Record<Rarity, string> = {
  common: 'Обычный',
  rare: 'Редкий',
  superRare: 'Сверхредкий',
  epic: 'Эпический',
  mythic: 'Мифический',
  legendary: 'Легендарный',
};

const ROLES: Role[] = ['damage', 'tank', 'support', 'controller', 'marksman', 'assassin', 'artillery'];

const COLORS: { tag: ColorTag; chip: string; adjective: string }[] = [
  { tag: 'red', chip: 'Красный', adjective: 'красный' },
  { tag: 'blue', chip: 'Синий', adjective: 'синий' },
  { tag: 'green', chip: 'Зелёный', adjective: 'зелёный' },
  { tag: 'yellow', chip: 'Жёлтый', adjective: 'жёлтый' },
  { tag: 'orange', chip: 'Оранжевый', adjective: 'оранжевый' },
  { tag: 'purple', chip: 'Фиолетовый', adjective: 'фиолетовый' },
  { tag: 'pink', chip: 'Розовый', adjective: 'розовый' },
];

export const QUESTIONS: Question[] = [
  /* ------------------------------- Пол и тип ------------------------------ */
  {
    id: 'type-female',
    category: 'type',
    label: 'Девочка',
    text: 'Твой персонаж — девочка?',
    predicate: (b) => b.traits!.gender === 'female',
  },
  {
    id: 'type-male',
    category: 'type',
    label: 'Мальчик',
    text: 'Твой персонаж — мальчик?',
    predicate: (b) => b.traits!.gender === 'male',
  },
  {
    id: 'type-robot',
    category: 'type',
    label: 'Робот',
    text: 'Твой персонаж — робот?',
    predicate: (b) => b.traits!.gender === 'robot',
  },

  /* ------------------------------- Редкость ------------------------------- */
  ...RARITIES.map<Question>((rarity) => ({
    id: `rarity-${rarity}`,
    category: 'rarity',
    label: RARITY_CHIP[rarity],
    text: `У твоего бойца ${RARITY_ADJECTIVE[rarity]} редкость?`,
    predicate: (b) => b.traits!.rarity === rarity,
  })),

  /* --------------------------------- Год ---------------------------------- */
  ...([2017, 2018, 2019] as const).map<Question>((year) => ({
    id: `year-${year}`,
    category: 'year',
    label: String(year),
    text: `Твой боец появился в ${year} году?`,
    predicate: (b) => b.traits!.year === year,
  })),
  {
    id: 'year-before-2019',
    category: 'year',
    label: 'До 2019',
    text: 'Твой боец появился раньше 2019 года?',
    predicate: (b) => b.traits!.year < 2019,
  },

  /* -------------------------------- Класс --------------------------------- */
  ...ROLES.map<Question>((role) => ({
    id: `role-${role}`,
    category: 'role',
    label: ROLE_LABEL[role],
    text: `Класс твоего бойца — «${ROLE_LABEL[role]}»?`,
    predicate: (b) => b.traits!.role === role,
  })),

  /* ------------------------------- Детали --------------------------------- */
  {
    id: 'look-headwear',
    category: 'look',
    label: 'Головной убор',
    text: 'На персонаже есть головной убор: шляпа, шлем, капюшон или чалма?',
    predicate: (b) => b.traits!.headwear,
  },
  {
    id: 'look-mask',
    category: 'look',
    label: 'Маска',
    text: 'На лице у персонажа есть маска?',
    predicate: (b) => b.traits!.mask,
  },
  {
    id: 'look-facial-hair',
    category: 'look',
    label: 'Усы или борода',
    text: 'У персонажа заметные усы или борода?',
    predicate: (b) => b.traits!.facialHair,
  },
  {
    id: 'look-eyewear',
    category: 'look',
    label: 'Очки или гогглы',
    text: 'У персонажа есть очки или гогглы?',
    predicate: (b) => b.traits!.eyewear,
  },

  /* -------------------------------- Цвета --------------------------------- */
  ...COLORS.map<Question>(({ tag, chip, adjective }) => ({
    id: `color-${tag}`,
    category: 'color',
    label: chip,
    text: `В образе твоего персонажа есть ${adjective} цвет?`,
    predicate: (b) => b.colors!.includes(tag),
  })),
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((question) => [question.id, question]),
);
