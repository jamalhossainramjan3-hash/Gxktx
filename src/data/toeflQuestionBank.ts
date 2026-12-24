import {
  ToeflAuditSummary,
  ToeflDifficulty,
  ToeflLesson,
  ToeflMiniTest,
  ToeflQuestion,
  ToeflSubLesson,
} from '../types/toefl';
import { TOEFL_LESSONS } from './toeflCurriculum';
import { TOEFL_SEED_QUESTIONS } from './toeflSeed';
import { buildAdaptedToeflBank } from './toeflOxAdapter';

export { TOEFL_LESSONS };

const INITIAL_BANK = buildAdaptedToeflBank(TOEFL_SEED_QUESTIONS);

export const TOEFL_LESSON_QUESTIONS: ToeflQuestion[] = INITIAL_BANK.lessonQuestions;
export const TOEFL_MINI_TESTS: ToeflMiniTest[] = INITIAL_BANK.miniTests;
export const TOEFL_MINI_TEST_QUESTIONS: ToeflQuestion[] = INITIAL_BANK.miniTestQuestions;
export const ALL_TOEFL_QUESTIONS: ToeflQuestion[] = INITIAL_BANK.allQuestions;

export const TOEFL_LESSON_BY_ID: Record<string, ToeflLesson> = Object.fromEntries(
  TOEFL_LESSONS.map((lesson) => [lesson.id, lesson])
);

export const TOEFL_ALL_SUB_LESSONS: ToeflSubLesson[] = TOEFL_LESSONS.flatMap(
  (lesson) => lesson.subLessons
);

export const TOEFL_SUB_LESSON_BY_ID: Record<string, ToeflSubLesson> = Object.fromEntries(
  TOEFL_ALL_SUB_LESSONS.map((sub) => [sub.id, sub])
);

export const TOEFL_QUESTION_BY_ID: Record<string, ToeflQuestion> = INITIAL_BANK.questionById;
export const TOEFL_MINI_TEST_BY_ID: Record<string, ToeflMiniTest> = INITIAL_BANK.miniTestById;

function normalizePromptForAudit(q: ToeflQuestion): string {
  const sourceText = q.weMarkup ? `${q.prompt} ${q.weMarkup}` : q.prompt;
  const base = sourceText
    .toLowerCase()
    .replace(/___+/g, ' BLANK ')
    .replace(/\[([a-d])\|([^\]]+)\]/gi, '$2')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (q.category === 'Select the sentence') {
    return `${base}::${q.options.map((o) => o.toLowerCase().trim()).join('|')}`;
  }
  return base;
}

export function computeToeflAuditSummary(
  lessonQuestionsInput: ToeflQuestion[] = TOEFL_LESSON_QUESTIONS,
  miniTestsInput: ToeflMiniTest[] = TOEFL_MINI_TESTS
): ToeflAuditSummary {
  const miniTestQuestions = miniTestsInput.flatMap((t) => t.questions);
  const allQuestions = [...lessonQuestionsInput, ...miniTestQuestions];

  const difficultyCounts: Record<ToeflDifficulty, number> = {
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };

  let missingExplanationCount = 0;
  let missingAnswerCount = 0;
  let missingCorrectSentenceCount = 0;
  let duplicatePromptsCount = 0;

  const seenPrompts = new Set<string>();
  const subCounts = new Map<string, { total: number; easy: number; medium: number; hard: number }>();
  const lessonCounts = new Map<string, { total: number; easy: number; medium: number; hard: number }>();

  for (const sub of TOEFL_ALL_SUB_LESSONS) {
    subCounts.set(sub.id, { total: 0, easy: 0, medium: 0, hard: 0 });
  }
  for (const lesson of TOEFL_LESSONS) {
    lessonCounts.set(lesson.id, { total: 0, easy: 0, medium: 0, hard: 0 });
  }

  for (const q of allQuestions) {
    difficultyCounts[q.difficulty] = (difficultyCounts[q.difficulty] || 0) + 1;
    if (!q.explanation || q.explanation.trim().length < 5) missingExplanationCount += 1;
    if (q.correctIndex < 0 || q.correctIndex > 3 || !q.options?.[q.correctIndex]) {
      missingAnswerCount += 1;
    }
    if (!q.correctSentence || q.correctSentence.trim().length < 3) {
      missingCorrectSentenceCount += 1;
    }

    const key = normalizePromptForAudit(q);
    if (seenPrompts.has(key)) {
      duplicatePromptsCount += 1;
    } else {
      seenPrompts.add(key);
    }
  }

  for (const q of lessonQuestionsInput) {
    const s = subCounts.get(q.subLessonId);
    if (s) {
      s.total += 1;
      if (q.difficulty === 'Easy') s.easy += 1;
      else if (q.difficulty === 'Medium') s.medium += 1;
      else s.hard += 1;
    }
    const l = lessonCounts.get(q.lessonId);
    if (l) {
      l.total += 1;
      if (q.difficulty === 'Easy') l.easy += 1;
      else if (q.difficulty === 'Medium') l.medium += 1;
      else l.hard += 1;
    }
  }

  const subLessonsBelowTarget = TOEFL_ALL_SUB_LESSONS.map((sub) => {
    const c = subCounts.get(sub.id) || { total: 0, easy: 0, medium: 0, hard: 0 };
    return {
      code: sub.code,
      title: sub.title,
      total: c.total,
      easy: c.easy,
      medium: c.medium,
      hard: c.hard,
    };
  }).filter((row) => row.total < 30 || row.easy < 10 || row.medium < 10 || row.hard < 10);

  const perLessonCounts = TOEFL_LESSONS.map((lesson) => {
    const c = lessonCounts.get(lesson.id) || { total: 0, easy: 0, medium: 0, hard: 0 };
    return {
      lessonNumber: lesson.lessonNumber,
      title: lesson.t,
      total: c.total,
      easy: c.easy,
      medium: c.medium,
      hard: c.hard,
      subCount: lesson.subLessons.length,
    };
  });

  const mt1 = miniTestsInput.find((t) => t.id === 'mt1')?.questions.length ?? 0;
  const mt2 = miniTestsInput.find((t) => t.id === 'mt2')?.questions.length ?? 0;

  return {
    totalQuestions: allQuestions.length,
    lessonQuestionsCount: lessonQuestionsInput.length,
    miniTest1Count: mt1,
    miniTest2Count: mt2,
    lessonCount: TOEFL_LESSONS.length,
    subLessonCount: TOEFL_ALL_SUB_LESSONS.length,
    difficultyCounts,
    duplicatePromptsCount,
    missingExplanationCount,
    missingAnswerCount,
    missingCorrectSentenceCount,
    subLessonsBelowTarget,
    perLessonCounts,
  };
}
