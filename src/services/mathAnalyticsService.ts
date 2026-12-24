import {
  MATH_CHAPTERS,
  MathChapter,
  MathMockAttempt,
  MathPersistedState,
  MathQuestion,
  MathWrongRevisionRecord,
} from '../types/math';
import { getMathQuestionStats } from './mathStorageService';

export interface MathChapterStatRow {
  chapter: MathChapter;
  chapterNumber: string;
  shortLabel: string;
  description: string;
  totalQuestions: number;
  mainCount: number;
  practiceCount: number;
  attemptedQuestions: number;
  unattemptedQuestions: number;
  correctAttempts: number;
  incorrectAttempts: number;
  totalAttempts: number;
  accuracyPercent: number | null;
  masteredCount: number;
  activeWrongCount: number;
}

export interface MathImportantItem {
  question: MathQuestion;
  isManual: boolean;
  isRecommended: boolean;
  reasons: string[];
  wrongCount: number;
}

export interface MathWrongQueueEntry {
  question: MathQuestion;
  revision: MathWrongRevisionRecord;
  isDueNow: boolean;
  priorityScore: number;
  intervalLabel: string;
}

export interface MathAnalyticsSnapshot {
  totalQuestions: number;
  pdfMainCount: number;
  pdfPracticeCount: number;
  aiGeneratedCount: number;
  attemptedUniqueCount: number;
  unattemptedCount: number;
  totalAttempts: number;
  totalCorrect: number;
  totalIncorrect: number;
  overallAccuracy: number | null;
  activeWrongCount: number;
  dueRevisionCount: number;
  graduatedWrongCount: number;
  bookmarkedCount: number;
  manualImportantCount: number;
  recommendedImportantCount: number;
  totalImportantCount: number;
  importantCompletedCount: number;
  chapterRows: MathChapterStatRow[];
  mostDifficultChapters: MathChapterStatRow[];
  wrongQueue: MathWrongQueueEntry[];
  graduatedQueue: MathWrongQueueEntry[];
  mostMissedQuestions: Array<{ question: MathQuestion; wrongCount: number; attempts: number }>;
  importantItems: MathImportantItem[];
  recentExams: MathMockAttempt[];
  avgExamAccuracy: number | null;
  avgExamScorePercent: number | null;
  examTrend: Array<{
    id: string;
    label: string;
    date: string;
    accuracyPercent: number;
    scorePercent: number;
    totalQuestions: number;
  }>;
}

const STEP_LABELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: '1 day',
  1: '3 days',
  2: '7 days',
  3: '14 days',
  4: 'Mastered',
};

export function computeMathAnalytics(
  allQuestions: MathQuestion[],
  state: MathPersistedState,
  now: Date = new Date()
): MathAnalyticsSnapshot {
  const nowIso = now.toISOString();
  const manualSet = new Set(state.manualImportantIds);
  const bookmarkSet = new Set(state.bookmarkedIds);

  let pdfMainCount = 0;
  let pdfPracticeCount = 0;
  let aiGeneratedCount = 0;
  let attemptedUniqueCount = 0;
  let totalAttempts = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;

  const chapterMap = new Map<MathChapter, MathChapterStatRow>();
  for (const meta of MATH_CHAPTERS) {
    chapterMap.set(meta.id, {
      chapter: meta.id,
      chapterNumber: meta.chapterNumber,
      shortLabel: meta.shortLabel,
      description: meta.description,
      totalQuestions: 0,
      mainCount: 0,
      practiceCount: 0,
      attemptedQuestions: 0,
      unattemptedQuestions: 0,
      correctAttempts: 0,
      incorrectAttempts: 0,
      totalAttempts: 0,
      accuracyPercent: null,
      masteredCount: 0,
      activeWrongCount: 0,
    });
  }

  const wrongQueue: MathWrongQueueEntry[] = [];
  const graduatedQueue: MathWrongQueueEntry[] = [];
  const missedList: Array<{ question: MathQuestion; wrongCount: number; attempts: number }> = [];
  const importantItems: MathImportantItem[] = [];
  let manualImportantCount = 0;
  let recommendedImportantCount = 0;
  let importantCompletedCount = 0;
  let dueRevisionCount = 0;

  for (const q of allQuestions) {
    if (q.source === 'pdf_main') pdfMainCount++;
    else if (q.source === 'pdf_practice') pdfPracticeCount++;
    else aiGeneratedCount++;

    const stat = getMathQuestionStats(state.questionStats, q.id);
    const rev = state.wrongRevisions[q.id];
    const cRow = chapterMap.get(q.chapter)!;
    cRow.totalQuestions++;
    if (q.source === 'pdf_main') cRow.mainCount++;
    else if (q.source === 'pdf_practice') cRow.practiceCount++;

    if (stat.attemptedCount > 0) {
      attemptedUniqueCount++;
      cRow.attemptedQuestions++;
      cRow.correctAttempts += stat.correctCount;
      cRow.incorrectAttempts += stat.incorrectCount;
      cRow.totalAttempts += stat.attemptedCount;

      totalAttempts += stat.attemptedCount;
      totalCorrect += stat.correctCount;
      totalIncorrect += stat.incorrectCount;

      if (stat.correctCount > 0 && (!rev || rev.graduated)) {
        cRow.masteredCount++;
      }
    } else {
      cRow.unattemptedQuestions++;
    }

    if (rev) {
      const isDueNow = !rev.graduated && rev.nextReviewAt <= nowIso;
      if (!rev.graduated) {
        cRow.activeWrongCount++;
        if (isDueNow) dueRevisionCount++;
        const priorityScore = rev.wrongCount * 100 + (isDueNow ? 40 : 0) + (4 - rev.revisionStep) * 10;
        wrongQueue.push({
          question: q,
          revision: rev,
          isDueNow,
          priorityScore,
          intervalLabel: STEP_LABELS[rev.revisionStep],
        });
      } else {
        graduatedQueue.push({
          question: q,
          revision: rev,
          isDueNow: false,
          priorityScore: 0,
          intervalLabel: STEP_LABELS[4],
        });
      }
    }

    const totalMistakes = rev?.wrongCount ?? stat.incorrectCount;
    if (totalMistakes > 0) {
      missedList.push({
        question: q,
        wrongCount: totalMistakes,
        attempts: stat.attemptedCount,
      });
    }

    const isManual = manualSet.has(q.id);
    const dynamicReasons = [...q.autoRecommendReasons];
    if (totalMistakes >= 2) {
      dynamicReasons.push(`Repeated mistakes (${totalMistakes} wrong attempts)`);
    }
    const isRecommended = dynamicReasons.length > 0;

    if (isManual) manualImportantCount++;
    if (isRecommended) recommendedImportantCount++;

    if (isManual || isRecommended) {
      if (stat.correctCount > 0) importantCompletedCount++;
      importantItems.push({
        question: q,
        isManual,
        isRecommended,
        reasons: dynamicReasons,
        wrongCount: totalMistakes,
      });
    }
  }

  for (const row of chapterMap.values()) {
    row.accuracyPercent =
      row.totalAttempts > 0
        ? Math.round((row.correctAttempts / row.totalAttempts) * 1000) / 10
        : null;
  }

  const chapterRows = Array.from(chapterMap.values());
  const mostDifficultChapters = [...chapterRows]
    .filter((r) => r.totalAttempts > 0)
    .sort((a, b) => (a.accuracyPercent ?? 100) - (b.accuracyPercent ?? 100) || b.incorrectAttempts - a.incorrectAttempts);

  wrongQueue.sort(
    (a, b) =>
      b.priorityScore - a.priorityScore ||
      b.revision.lastWrongAt.localeCompare(a.revision.lastWrongAt)
  );
  missedList.sort((a, b) => b.wrongCount - a.wrongCount || b.attempts - a.attempts);
  importantItems.sort(
    (a, b) =>
      Number(b.isManual) - Number(a.isManual) ||
      b.wrongCount - a.wrongCount ||
      b.reasons.length - a.reasons.length
  );

  const recentExams = state.mockHistory.slice(0, 12);
  const examCount = state.mockHistory.length;
  const avgExamAccuracy =
    examCount > 0
      ? Math.round(
          (state.mockHistory.reduce((acc, ex) => acc + ex.accuracyPercent, 0) / examCount) * 10
        ) / 10
      : null;

  const avgExamScorePercent =
    examCount > 0
      ? Math.round(
          (state.mockHistory.reduce(
            (acc, ex) => acc + (ex.maxMarks > 0 ? Math.max(0, (ex.totalMarks / ex.maxMarks) * 100) : 0),
            0
          ) /
            examCount) *
            10
        ) / 10
      : null;

  const examTrend = [...state.mockHistory]
    .slice(0, 10)
    .reverse()
    .map((ex, idx) => ({
      id: ex.id,
      label: `#${idx + 1}`,
      date: ex.completedAt.slice(0, 10),
      accuracyPercent: ex.accuracyPercent,
      scorePercent:
        ex.maxMarks > 0 ? Math.max(0, Math.round((ex.totalMarks / ex.maxMarks) * 1000) / 10) : 0,
      totalQuestions: ex.totalQuestions,
    }));

  return {
    totalQuestions: allQuestions.length,
    pdfMainCount,
    pdfPracticeCount,
    aiGeneratedCount,
    attemptedUniqueCount,
    unattemptedCount: Math.max(0, allQuestions.length - attemptedUniqueCount),
    totalAttempts,
    totalCorrect,
    totalIncorrect,
    overallAccuracy:
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 1000) / 10 : null,
    activeWrongCount: wrongQueue.length,
    dueRevisionCount,
    graduatedWrongCount: graduatedQueue.length,
    bookmarkedCount: bookmarkSet.size,
    manualImportantCount,
    recommendedImportantCount,
    totalImportantCount: importantItems.length,
    importantCompletedCount,
    chapterRows,
    mostDifficultChapters,
    wrongQueue,
    graduatedQueue,
    mostMissedQuestions: missedList.slice(0, 15),
    importantItems,
    recentExams,
    avgExamAccuracy,
    avgExamScorePercent,
    examTrend,
  };
}
