import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { UNIVERSES, getDeck } from '../data/universes';
import { getQuestionSplit } from './questionSplit';

describe('Вселенные', () => {
  it('их тринадцать, id уникальны, среди них есть Brawl Stars, Гравити Фолз и новые вселенные', () => {
    expect(UNIVERSES).toHaveLength(13);
    expect(new Set(UNIVERSES.map((u) => u.id)).size).toBe(13);
    expect(UNIVERSES.map((u) => u.id)).toContain('brawl');
    expect(UNIVERSES.map((u) => u.id)).toEqual(
      expect.arrayContaining([
        'marvel',
        'dc',
        'harry-potter',
        'minecraft',
        'star-wars',
        'gravity-falls',
        'star-princess',
        'games',
        'minecrafters',
        'youtubers',
        'anime',
        'clash-royale',
      ]),
    );
  });

  for (const universe of UNIVERSES) {
    describe(`Колода «${universe.name}»`, () => {
      const deck = getDeck(universe.id);

      it('заполнена: персонажи, вопросы, категории', () => {
        if (universe.id === 'brawl') {
          expect(deck.characters.length, 'в Brawl Stars должно быть 32 бойца').toBe(32);
        } else {
          expect(deck.characters.length, 'в каждой вселенной должно быть минимум 28 персонажей').toBeGreaterThanOrEqual(28);
        }
        expect(deck.questions.length, 'мало вопросов').toBeGreaterThanOrEqual(15);
        expect(deck.categories.length, 'мало категорий').toBeGreaterThanOrEqual(3);
        expect(universe.description.length).toBeGreaterThan(20);
        expect(universe.meta.length).toBeGreaterThan(3);
        expect(universe.name.length).toBeGreaterThan(1);
      });

      it('у каждого персонажа есть локальная картинка из интернета', () => {
        for (const c of deck.characters) {
          expect(c.image, `Нет image у ${c.id}`).toBeTruthy();
          const file = path.join(process.cwd(), 'public', String(c.image).replace(/^\//, ''));
          expect(existsSync(file), `Файл не найден: ${c.image}`).toBe(true);
          expect(statSync(file).size, `Файл слишком маленький: ${c.image}`).toBeGreaterThan(1000);
        }
      });

      it('у персонажей уникальные id, имена и корректные поля', () => {
        const ids = deck.characters.map((c) => c.id);
        const names = deck.characters.map((c) => c.name);
        expect(new Set(ids).size).toBe(ids.length);
        expect(new Set(names).size).toBe(names.length);
        for (const c of deck.characters) {
          expect(c.name.trim().length, c.id).toBeGreaterThan(1);
          expect(c.latin.trim().length, c.id).toBeGreaterThan(1);
          expect(c.artBg, c.id).toMatch(/^#[0-9a-fA-F]{6}$/);
          expect(c.artAccent, c.id).toMatch(/^#[0-9a-fA-F]{6}$/);
          if (universe.id === 'brawl') {
            expect(c.traits, c.id).toBeTruthy();
            expect(c.colors?.length, `colors у ${c.id}`).toBeGreaterThan(0);
            expect(c.image, `image у ${c.id}`).toBe('/images/brawl/' + c.id + '.webp');
          } else {
            expect((c.meta ?? '').length, `meta у ${c.id}`).toBeGreaterThan(2);
            expect(c.icon, `icon у ${c.id}`).toBeTruthy();
            expect(c.iconLabel, `iconLabel у ${c.id}`).toBeTruthy();
            expect(c.attrs, `attrs у ${c.id}`).toBeTruthy();
          }
        }
      });

      it('все категории вопросов существуют и не пустуют', () => {
        const categoryIds = new Set(deck.categories.map((c) => c.id));
        expect(categoryIds.size).toBe(deck.categories.length);
        for (const q of deck.questions) {
          expect(categoryIds.has(q.category), `Вопрос ${q.id} ссылается на неизвестную категорию ${q.category}`).toBe(true);
          expect(q.text.trim().length, q.id).toBeGreaterThan(5);
          expect(q.label.trim().length, q.id).toBeGreaterThan(1);
          expect(typeof q.predicate).toBe('function');
        }
        for (const category of deck.categories) {
          const count = deck.questions.filter((q) => q.category === category.id).length;
          expect(count, `Пустая категория ${category.id}`).toBeGreaterThan(0);
          expect(category.label.length).toBeGreaterThan(1);
        }
      });

      it('каждый вопрос имеет смысл: есть и «да», и «нет»', () => {
        for (const q of deck.questions) {
          const split = getQuestionSplit(deck.characters, q);
          expect(split.yes, `Вопрос ${q.id} всегда «нет»`).toBeGreaterThan(0);
          expect(split.no, `Вопрос ${q.id} всегда «да»`).toBeGreaterThan(0);
        }
      });

      it('любые два персонажа различаются хотя бы одним вопросом', () => {
        const collisions: string[] = [];
        for (let i = 0; i < deck.characters.length; i += 1) {
          for (let j = i + 1; j < deck.characters.length; j += 1) {
            const a = deck.characters[i];
            const b = deck.characters[j];
            const separates = deck.questions.some((q) => q.predicate(a) !== q.predicate(b));
            if (!separates) collisions.push(`${a.id} = ${b.id}`);
          }
        }
        expect(collisions).toEqual([]);
      });
    });
  }
});
