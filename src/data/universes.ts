import { UNIVERSE_MODULES } from '../universes';
import type { Brawler, Question, QuestionCategoryMeta, Universe } from '../game/types';

export const DEFAULT_UNIVERSE_ID = 'brawl';

export interface Deck {
  universe: Universe;
  characters: Brawler[];
  questions: Question[];
  categories: QuestionCategoryMeta[];
  questionById: Record<string, Question>;
  characterById: Record<string, Brawler>;
}

export const UNIVERSES: Universe[] = UNIVERSE_MODULES.map((module) => module.universe);
export const UNIVERSE_BY_ID: Record<string, Universe> = Object.fromEntries(
  UNIVERSES.map((universe) => [universe.id, universe]),
);

function buildDeck(universe: Universe): Deck {
  return {
    universe,
    characters: universe.characters,
    questions: universe.questions,
    categories: universe.categories,
    questionById: Object.fromEntries(universe.questions.map((q) => [q.id, q])),
    characterById: Object.fromEntries(universe.characters.map((c) => [c.id, c])),
  };
}

const DECKS: Record<string, Deck> = Object.fromEntries(
  UNIVERSE_MODULES.map((module) => [module.universe.id, buildDeck(module.universe)]),
);

export function getUniverse(id: string): Universe {
  return UNIVERSE_BY_ID[id] ?? UNIVERSE_BY_ID[DEFAULT_UNIVERSE_ID];
}

export function getDeck(id: string): Deck {
  return DECKS[id] ?? DECKS[DEFAULT_UNIVERSE_ID];
}
