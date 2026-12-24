import {
  ToeflAnalyticsSnapshot,
  ToeflLesson,
  ToeflLessonMasteryRow,
  ToeflPersistedState,
  ToeflQuestion,
  ToeflQuestionStat,
  ToeflSubLessonMasteryRow,
} from '../types/toefl';
import { getToeflLocalDateKey, TOEFL_BOX_INTERVAL_DAYS } from './toeflStorageService';

export interface ToeflWrongQueueItem {
  question: ToeflQuestion;
  stat: ToeflQuestionStat;
  wrongAt: number;
  wrongCount: number;
  isDueNow: boolean;
  isActive: boolean;
  everMastered: boolean;
  intervalLabel: string;
  priorityScore: number;
}

function getBoxLabel(box: 1 | 2 | 3 | 4 | 5): string {
  if (box >= 5) return '14d / Mastered';
  const days = TOEFL_BOX_INTERVAL_DAYS[box];
  return days === 0 ? '1d review' : `${days}d review`;
}

export function computeToeflStreak(act: ToeflPersistedState['act'], now: Date = new Date()): number {
  let streak = 0;
  const cursor = new Date(now.getTime());
  for (let i = 0; i < 365; i += 1) {
    const key = getToeflLocalDateKey(cursor);
    const entry = act[key];
    if (entry && (entry.n > 0 || (entry.ex ?? 0) > 0)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Allow streak to continue if user hasn't studied yet today but studied yesterday
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function computeToeflWrongItems(
  allQuestions: ToeflQuestion[],
  state: ToeflPersistedState,
  nowMs: number = Date.now()
): {
  activeItems: ToeflWrongQueueItem[];
  masteredItems: ToeflWrongQueueItem[];
} {
  const activeItems: ToeflWrongQueueItem[] = [];
  const masteredItems: ToeflWrongQueueItem[] = [];

  for (const q of allQuestions) {
    const stat = state.a[q.id];
    const inWr = q.id in state.wr;
    const wrongCount = stat?.wc ?? (inWr || stat?.w === 1 ? 1 : 0);

    if (!inWr && !stat?.w && !stat?.em && wrongCount === 0) {
      continue;
    }

    const effectiveStat: ToeflQuestionStat = stat || {
      n: 1,
      c: 0,
      s: 0,
      b: 1,
      d: 0,
      w: 1,
      rb: 0,
      la: null,
      lw: state.wr[q.id] || nowMs,
      wc: 1,
      em: 0,
    };

    const isActive = inWr || effectiveStat.w === 1;
    const wrongAt = state.wr[q.id] || effectiveStat.lw || effectiveStat.laAt || 0;
    const isDueNow = isActive && (effectiveStat.d <= nowMs || effectiveStat.b === 1);
    const everMastered = effectiveStat.em === 1;

    // Prioritize repeat-missed / reset questions, due reviews, low Leitner boxes, and most recent errors
    const priorityScore =
      (isDueNow ? 500 : 0) +
      effectiveStat.rb * 180 +
      wrongCount * 90 +
      (6 - effectiveStat.b) * 25;

    const item: ToeflWrongQueueItem = {
      question: q,
      stat: effectiveStat,
      wrongAt,
      wrongCount: Math.max(1, wrongCount),
      isDueNow,
      isActive,
      everMastered,
      intervalLabel: getBoxLabel(effectiveStat.b),
      priorityScore,
    };

    if (isActive) {
      activeItems.push(item);
    } else if (wrongCount > 0 || everMastered) {
      masteredItems.push(item);
    }
  }

  activeItems.sort((a, b) => b.priorityScore - a.priorityScore || b.wrongAt - a.wrongAt);
  masteredItems.sort((a, b) => b.wrongAt - a.wrongAt);

  return { activeItems, masteredItems };
}

export function computeToeflAnalytics(
  lessons: ToeflLesson[],
  lessonQuestions: ToeflQuestion[],
  allQuestions: ToeflQuestion[],
  state: ToeflPersistedState,
  now: Date = new Date()
): ToeflAnalyticsSnapshot {
  const nowMs = now.getTime();
  const todayKey = getToeflLocalDateKey(now);

  const subLessonQMap = new Map<string, ToeflQuestion[]>();
  for (const q of lessonQuestions) {
    const arr = subLessonQMap.get(q.subLessonId) || [];
    arr.push(q);
    subLessonQMap.set(q.subLessonId, arr);
  }

  let attemptedUniqueCount = 0;
  let totalAttempts = 0;
  let totalCorrect = 0;

  for (const q of allQuestions) {
    const st = state.a[q.id];
    if (st && st.n > 0) {
      attemptedUniqueCount += 1;
      totalAttempts += st.n;
      totalCorrect += st.c;
    }
  }

  const totalWrong = Math.max(0, totalAttempts - totalCorrect);
  const overallAccuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 1000) / 10 : null;

  const practiceAttempts = state.pr.n;
  const practiceCorrect = state.pr.c;
  const practiceAccuracy =
    practiceAttempts > 0
      ? Math.round((practiceCorrect / practiceAttempts) * 1000) / 10
      : null;

  let mockAttempts = 0;
  let mockCorrect = 0;
  for (const ex of state.ex) {
    const attempted = Math.max(0, ex.n - ex.sk);
    mockAttempts += attempted;
    mockCorrect += ex.c;
  }
  const mockAccuracy =
    mockAttempts > 0 ? Math.round((mockCorrect / mockAttempts) * 1000) / 10 : null;

  const { activeItems, masteredItems } = computeToeflWrongItems(allQuestions, state, nowMs);
  const dueRevisionCount = activeItems.filter((item) => item.isDueNow).length;

  let bookmarkedQuestionsCount = 0;
  let bookmarkedLessonsCount = 0;
  for (const key of Object.keys(state.bm)) {
    if (key.startsWith('l') && key.includes('-s') && !key.includes('-x') && !/^l\d+-s\d+-\d+$/.test(key)) {
      bookmarkedLessonsCount += 1;
    } else if (/^l\d+$/.test(key)) {
      bookmarkedLessonsCount += 1;
    } else {
      bookmarkedQuestionsCount += 1;
    }
  }

  const allSubRows: ToeflSubLessonMasteryRow[] = [];
  const lessonRows: ToeflLessonMasteryRow[] = lessons.map((lesson) => {
    let lTotal = 0;
    let lAttempted = 0;
    let lCorrectAttempts = 0;
    let lTotalAttempts = 0;
    let lWrongActive = 0;
    let lMastered = 0;

    const subRows: ToeflSubLessonMasteryRow[] = lesson.subLessons.map((sub) => {
      const qs = subLessonQMap.get(sub.id) || [];
      let sAttempted = 0;
      let sCorrectAttempts = 0;
      let sTotalAttempts = 0;
      let sWrongActive = 0;
      let sMastered = 0;

      for (const q of qs) {
        const st = state.a[q.id];
        if (st && st.n > 0) {
          sAttempted += 1;
          sCorrectAttempts += st.c;
          sTotalAttempts += st.n;
          if (st.w === 1 || q.id in state.wr) {
            sWrongActive += 1;
          } else if (st.c > 0 && (st.b >= 2 || st.s >= 1)) {
            sMastered += 1;
          }
        }
      }

      lTotal += qs.length;
      lAttempted += sAttempted;
      lCorrectAttempts += sCorrectAttempts;
      lTotalAttempts += sTotalAttempts;
      lWrongActive += sWrongActive;
      lMastered += sMastered;

      const accuracyPercent =
        sTotalAttempts > 0
          ? Math.round((sCorrectAttempts / sTotalAttempts) * 1000) / 10
          : null;
      const masteryPercent =
        qs.length > 0 ? Math.round((sMastered / qs.length) * 1000) / 10 : 0;

      const row: ToeflSubLessonMasteryRow = {
        subLessonId: sub.id,
        code: sub.code,
        title: sub.title,
        lessonId: lesson.id,
        lessonNumber: lesson.lessonNumber,
        totalQuestions: qs.length,
        attemptedCount: sAttempted,
        correctCount: sCorrectAttempts,
        wrongActiveCount: sWrongActive,
        masteredCount: sMastered,
        accuracyPercent,
        masteryPercent,
      };
      allSubRows.push(row);
      return row;
    });

    return {
      lessonId: lesson.id,
      lessonNumber: lesson.lessonNumber,
      title: lesson.t,
      totalQuestions: lTotal,
      attemptedCount: lAttempted,
      correctCount: lCorrectAttempts,
      wrongActiveCount: lWrongActive,
      masteredCount: lMastered,
      accuracyPercent:
        lTotalAttempts > 0
          ? Math.round((lCorrectAttempts / lTotalAttempts) * 1000) / 10
          : null,
      masteryPercent:
        lTotal > 0 ? Math.round((lMastered / lTotal) * 1000) / 10 : 0,
      subLessons: subRows,
    };
  });

  const weakestSubLessons = [...allSubRows]
    .filter((row) => row.attemptedCount > 0 || row.wrongActiveCount > 0)
    .sort(
      (a, b) =>
        b.wrongActiveCount - a.wrongActiveCount ||
        (a.accuracyPercent ?? 100) - (b.accuracyPercent ?? 100)
    )
    .slice(0, 8);

  const recentDailyActivity: Array<{ date: string; n: number; c: number; acc: number }> = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(now.getTime());
    d.setDate(d.getDate() - i);
    const key = getToeflLocalDateKey(d);
    const entry = state.act[key] || { n: 0, c: 0 };
    recentDailyActivity.push({
      date: key,
      n: entry.n,
      c: entry.c,
      acc: entry.n > 0 ? Math.round((entry.c / entry.n) * 100) : 0,
    });
  }

  const todayEntry = state.act[todayKey] || { n: 0, c: 0 };

  return {
    totalQuestions: allQuestions.length,
    lessonQuestionCount: lessonQuestions.length,
    miniTestQuestionCount: allQuestions.length - lessonQuestions.length,
    attemptedUniqueCount,
    unseenCount: Math.max(0, allQuestions.length - attemptedUniqueCount),
    totalAttempts,
    totalCorrect,
    totalWrong,
    overallAccuracy,
    practiceAttempts,
    practiceCorrect,
    practiceAccuracy,
    mockAttempts,
    mockCorrect,
    mockAccuracy,
    activeWrongCount: activeItems.length,
    dueRevisionCount,
    previouslyMasteredCount: masteredItems.length,
    bookmarkedQuestionsCount,
    bookmarkedLessonsCount,
    streakDays: computeToeflStreak(state.act, now),
    todayAttempted: todayEntry.n,
    todayCorrect: todayEntry.c,
    lessonRows,
    weakestSubLessons,
    recentDailyActivity,
    recentMocks: state.ex.slice(0, 12),
  };
}
