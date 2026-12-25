import type { Brawler, Rarity, Role } from './types';

export const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Обычный',
  rare: 'Редкий',
  superRare: 'Сверхредкий',
  epic: 'Эпический',
  mythic: 'Мифический',
  legendary: 'Легендарный',
};

export const RARITY_COLOR: Record<Rarity, string> = {
  common: '#8e8776',
  rare: '#2e9e5b',
  superRare: '#2f72d6',
  epic: '#8b45c9',
  mythic: '#d9344a',
  legendary: '#e0a100',
};

export const ROLE_LABEL: Record<Role, string> = {
  damage: 'Боец',
  tank: 'Танк',
  support: 'Поддержка',
  controller: 'Контроллер',
  marksman: 'Стрелок',
  assassin: 'Убийца',
  artillery: 'Артиллерия',
};

/** Короткая строка под именем на карточке. */
export function getCharacterMeta(character: Brawler): string {
  if (character.traits) return `${RARITY_LABEL[character.traits.rarity]} · ${character.traits.year}`;
  return character.meta ?? '';
}

/** Подпись для иконки-бейджа в правом верхнем углу карточки. */
export function getCharacterBadgeLabel(character: Brawler): string {
  if (character.traits) return `Класс: ${ROLE_LABEL[character.traits.role]}`;
  return character.iconLabel ? `Тип: ${character.iconLabel}` : 'Персонаж';
}

/** Короткое название типа/класса для строки выбора. */
export function getCharacterTypeLabel(character: Brawler): string {
  if (character.traits) return ROLE_LABEL[character.traits.role];
  return character.iconLabel ?? '';
}

export function playerLabel(player: 0 | 1): string {
  return player === 0 ? 'Игрок 1' : 'Игрок 2';
}

export function formatYear(year: number): string {
  return String(year);
}
