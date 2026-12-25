import type { Brawler, Question } from './types';

/** Сколько персонажей из оставшихся ответят «да» и «нет» на вопрос. */
export function getQuestionSplit(
  remaining: Brawler[],
  question: Question,
): { yes: number; no: number; total: number; trivial: boolean } {
  let yes = 0;
  for (const character of remaining) {
    if (question.predicate(character)) yes += 1;
  }
  const total = remaining.length;
  const no = total - yes;
  return { yes, no, total, trivial: yes === 0 || no === 0 };
}
