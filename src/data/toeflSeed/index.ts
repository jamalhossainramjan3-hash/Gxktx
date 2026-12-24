import type { ToeflDbStats, ToeflOptionKey, ToeflQuestion } from '../../types/toeflEngine';
import { TOEFL_TARGET_TOTAL } from '../toeflSpec';
import { TOEFL_SEED_PART_1 } from './seedPart1';
import { TOEFL_SEED_PART_2 } from './seedPart2';
import { TOEFL_SEED_PART_3 } from './seedPart3';

const KEYS: ToeflOptionKey[] = ['A', 'B', 'C', 'D'];

function rotateStructureQuestion(q: ToeflQuestion, idx: number): ToeflQuestion {
  if (q.format !== 'structure') return q;
  // Target balanced distribution cycling through A, B, C, D (biased toward C/D to offset Part B)
  const targetOrder: ToeflOptionKey[] = ['D', 'C', 'D', 'C', 'D', 'B', 'A', 'D'];
  const desired = targetOrder[idx % targetOrder.length];
  const curIdx = KEYS.indexOf(q.correctAnswer);
  const desIdx = KEYS.indexOf(desired);
  if (curIdx === desIdx) return q;

  const shift = (desIdx - curIdx + 4) % 4;
  const newOptions: Record<ToeflOptionKey, string> = { A: '', B: '', C: '', D: '' };
  const newExpl: Partial<Record<ToeflOptionKey, string>> = {};
  for (let i = 0; i < 4; i++) {
    const oldKey = KEYS[i];
    const newKey = KEYS[(i + shift) % 4];
    newOptions[newKey] = q.options[oldKey];
    if (oldKey !== q.correctAnswer && q.explanationIncorrect[oldKey]) {
      newExpl[newKey] = q.explanationIncorrect[oldKey];
    }
  }
  return {
    ...q,
    options: newOptions,
    correctAnswer: desired,
    explanationIncorrect: newExpl,
  };
}

let structureIdx = 0;
export const TOEFL_SEED_QUESTIONS: ToeflQuestion[] = [
  ...TOEFL_SEED_PART_1,
  ...TOEFL_SEED_PART_2,
  ...TOEFL_SEED_PART_3,
].map((q) => (q.format === 'structure' ? rotateStructureQuestion(q, structureIdx++) : q));

export function computeToeflStats(
  questions: ToeflQuestion[],
  totalRejectedLogged = 0,
  totalDuplicatesBlocked = 0,
): ToeflDbStats {
  const byChapter: Record<string, number> = {};
  const byFormat = { structure: 0, written_expression: 0 };
  const byDifficulty = { easy: 0, medium: 0, hard: 0 };
  const byAnswerKey = { A: 0, B: 0, C: 0, D: 0 };
  const bySource = { curated_original: 0, gemini_validated: 0 };

  for (const q of questions) {
    byChapter[q.chapterId] = (byChapter[q.chapterId] || 0) + 1;
    byFormat[q.format] = (byFormat[q.format] || 0) + 1;
    byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
    byAnswerKey[q.correctAnswer] = (byAnswerKey[q.correctAnswer] || 0) + 1;
    bySource[q.source] = (bySource[q.source] || 0) + 1;
  }

  return {
    totalApproved: questions.length,
    targetTotal: TOEFL_TARGET_TOTAL,
    byChapter,
    byFormat,
    byDifficulty,
    byAnswerKey,
    bySource,
    totalRejectedLogged,
    totalDuplicatesBlocked,
  };
}
