export type Rarity =
  | 'common'
  | 'rare'
  | 'superRare'
  | 'epic'
  | 'mythic'
  | 'legendary';

export type Role =
  | 'damage'
  | 'tank'
  | 'support'
  | 'controller'
  | 'marksman'
  | 'assassin'
  | 'artillery';

export type Gender = 'male' | 'female' | 'robot';

export type ColorTag =
  | 'red'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'purple'
  | 'pink'
  | 'orange'
  | 'teal'
  | 'brown'
  | 'black'
  | 'white';

export interface BrawlerTraits {
  gender: Gender;
  rarity: Rarity;
  year: 2017 | 2018 | 2019;
  role: Role;
  /** Шляпа, шлем, каска, панама, сомбреро, цилиндр, капюшон, чалма и т.п. */
  headwear: boolean;
  /** Маска на лице (луча либре, бандана-маска и т.п.). */
  mask: boolean;
  /** Видимые усы или борода. */
  facialHair: boolean;
  /** Очки, очки-гогглы, визор. */
  eyewear: boolean;
}

/** Иконка-бейдж для персонажей не из Brawl Stars. */
export type CharacterIcon =
  | 'hero'
  | 'villain'
  | 'robot'
  | 'creature'
  | 'warrior'
  | 'mage'
  | 'royal'
  | 'speedster'
  | 'cosmic'
  | 'supernatural'
  | 'chosen'
  | 'scout'
  | 'tech';

/** Универсальные признаки для вопросов в других вселенных. */
export type CharacterAttrValue = string | number | boolean | string[];

export interface Brawler {
  id: string;
  name: string;
  latin: string;
  artBg: string;
  artAccent: string;
  /** Путь к локальной копии изображения персонажа из интернета (необязательно). */
  image?: string;
  /** Как вписывать изображение в квадрат карточки (по умолчанию: contain для png/webp, cover для jpg). */
  imageFit?: 'cover' | 'contain';
  /** Только для Brawl Stars: дата релиза и игровые признаки. */
  released?: string;
  traits?: BrawlerTraits;
  colors?: ColorTag[];
  /** Для других вселенных: короткая строка под именем на карточке. */
  meta?: string;
  /** Для других вселенных: иконка-бейдж на карточке. */
  icon?: CharacterIcon;
  iconLabel?: string;
  /** Свободные признаки, по которым строятся вопросы вселенной. */
  attrs?: Record<string, CharacterAttrValue>;
}

export type CategoryIcon =
  | 'users'
  | 'gem'
  | 'calendar'
  | 'swords'
  | 'glasses'
  | 'palette'
  | 'zap'
  | 'globe'
  | 'star'
  | 'shield';

export interface QuestionCategoryMeta {
  id: string;
  label: string;
  hint: string;
  icon: CategoryIcon;
}

export interface Question {
  id: string;
  category: string;
  /** Короткая подпись для истории ходов. */
  label: string;
  /** Полный текст вопроса, который задают сопернику. */
  text: string;
  predicate: (b: Brawler) => boolean;
}

export interface Universe {
  id: string;
  /** Название вселенной: «Brawl Stars», «Marvel», «DC»… */
  name: string;
  tagline: string;
  description: string;
  /** Строка-сводка: «32 бойца · 2017–2019». */
  meta: string;
  /** Формы слова для счётчика: [1, 2–4, 5+]. */
  unit: [one: string, few: string, many: string];
  /** Короткая подпись для звезды на главной. */
  badge: string;
  accent: string;
  accent2?: string;
  characters: Brawler[];
  questions: Question[];
  categories: QuestionCategoryMeta[];
}
