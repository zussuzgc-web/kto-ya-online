import { BRAWLERS } from '../data/brawlers';
import { QUESTIONS, QUESTION_CATEGORIES } from '../data/questions';
import type { UniverseModule } from './types';

export const brawlModule: UniverseModule = {
  universe: {
    id: 'brawl',
    name: 'Brawl Stars',
    tagline: 'Классические бойцы 2017–2019',
    description:
      '32 бойца Brawl Stars, появившихся до 2020 года. Только классика: от Шелли и Кольта до Сэнди, Эмз, Беа и Макс — никаких новичков.',
    meta: '32 бойца · 2017–2019',
    unit: ['боец', 'бойца', 'бойцов'],
    badge: '2017–2019',
    accent: '#FFC400',
    accent2: '#10B5A4',
    characters: BRAWLERS,
    questions: QUESTIONS,
    categories: QUESTION_CATEGORIES,
  },
  portraits: {},
};
