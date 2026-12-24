import {
  CustomExamSelection,
  CustomSectionId,
  DailyActivityStat,
  MockExamAttempt,
  PersistedAppState,
  PRACTICE_CATEGORIES,
  PracticeCategory,
  PracticeCategoryMeta,
  VocabWord,
  WordAttentionFilter,
  WordProgress,
} from '../types';
import {
  DEFAULT_DAILY_ANCHOR_GROUP,
  getLocalDateKey,
  getMasteryEffortTier,
  getWordAttemptsToMaster,
  getWordProgress,
  isMasteredDueForReinforcement,
  MasteryEffortTier,
  parseLocalDateKey,
} from './storageService';
import { matchesSourceFilter, SOURCE_FILTER_OPTIONS } from '../components/WordExampleAndSource';

export type ActivityTimeSpan = 'today' | 7 | 30 | 90 | 'all';

export interface WordAttentionEntry {
  word: VocabWord;
  progress: WordProgress;
  wrong: number;
  right: number;
  attempts: number;
  accuracy: number | null;
  leitnerBox: 1 | 2 | 3 | 4 | 5;
  returnedToBox1Count: number;
  isRelapsed: boolean;
  reasonLabel: string;
}

export interface CategoryPerformanceRow extends PracticeCategoryMeta {
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number | null;
  recent7Accuracy: number | null;
  prev7Accuracy: number | null;
  improvementDelta: number | null;
}

export interface ActivityTimelinePoint {
  date: string;
  label: string;
  wordsStudied: number;
  wordsReviewed: number;
  wordsMastered: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number | null;
  isActive: boolean;
}

export interface CalendarDayEntry {
  date: string;
  active: boolean;
  studied: number;
  reviewed: number;
  mastered: number;
  hasReviewTracking: boolean;
  attempted: number;
  correct: number;
  accuracy: number | null;
  completedDailyWords: number;
  isToday: boolean;
}

export interface AggregatedPeriodRow {
  key: string;
  label: string;
  activeDays: number;
  totalDays: number;
  isCurrent: boolean;
  hasReviewTracking: boolean;
  wordsStudied: number;
  wordsReviewed: number;
  wordsMastered: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number | null;
}

export interface PerformanceRecommendation {
  id: string;
  title: string;
  subtitle: string;
  metricBadge: string;
  tone: 'rose' | 'amber' | 'indigo' | 'emerald';
  actionLabel: string;
  actionType: 'practice' | 'mock_custom' | 'flashcards';
  wordIds?: string[];
  categories?: PracticeCategory[];
  difficulty?: 'easy' | 'medium' | 'hard' | 'mixed';
  customSelection?: CustomExamSelection;
  flashcardMode?: 'all' | 'key_words' | 'unmastered' | 'weak' | 'bookmarked';
}

export interface HardestMasteredEntry {
  word: VocabWord;
  attempts: number;
  wrong: number;
  lapses: number;
  tier: MasteryEffortTier;
  isDue: boolean;
}

export interface MasteryAttemptsSummary {
  measuredCount: number;
  averageAttempts: number;
  quickCount: number;
  steadyCount: number;
  hardWonCount: number;
  manualCount: number;
  dueMasteredReinforcementWords: VocabWord[];
  hardestMasteredWords: HardestMasteredEntry[];
}

export interface VocabAnalyticsSnapshot {
  // Unique word counts (invariant: totalUniqueWords === studiedWords + notStudiedWords; studiedWords === learningWords + masteredWords)
  totalUniqueWords: number;
  studiedWords: number;
  notStudiedWords: number;
  learningWords: number;
  masteredWords: number;
  consistentlyMasteredWords: number;
  manuallyOrRecentMasteredWords: number;
  bookmarkedWordsCount: number;

  // Revision & queue lists
  weakWords: VocabWord[];
  dueWords: VocabWord[];
  overdueWords: VocabWord[];
  incorrectWords: VocabWord[];
  neverAnsweredCorrectlyWords: VocabWord[];
  recentlyIncorrectWords: VocabWord[];
  mostFrequentlyMissedWords: VocabWord[];
  stuckBox1Words: VocabWord[];
  masteredWordsList: VocabWord[];
  learningWordsList: VocabWord[];
  bookmarkedWordsList: VocabWord[];

  // Leitner boxes (ONLY studied words: box1 + box2 + box3 + box4 + box5 === studiedWords)
  leitnerBoxes: Record<1 | 2 | 3 | 4 | 5, number>;
  boxWords: Record<1 | 2 | 3 | 4 | 5, VocabWord[]>;
  totalInRevisionBoxes: number;

  // Attempt & Accuracy summary
  totalQuestionsAttempted: number;
  totalQuestionsCorrect: number;
  totalQuestionsIncorrect: number;
  overallAccuracy: number;
  wordReviewAttempts: number;
  wordReviewCorrect: number;
  wordReviewIncorrect: number;
  revisionSuccessRate: number | null;
  practiceRight: number;
  practiceWrong: number;
  practiceAcc: number | null;
  mockRight: number;
  mockWrong: number;
  mockAcc: number | null;

  // Revision analytics
  masteredThroughRepetitionCount: number;
  returnedToBox1Total: number;
  mostReviewedWords: Array<{ word: VocabWord; attempts: number; right: number; wrong: number }>;

  // Key vs Standard & Groups & Book Sources
  keyTotal: number;
  keyStudied: number;
  keyMastered: number;
  regTotal: number;
  regMastered: number;
  groupHeatmap: Array<{ group: number; total: number; studied: number; mastered: number }>;
  sourceStats: Array<{ id: string; label: string; total: number; studied: number; mastered: number }>;

  // Categories
  categoryRows: CategoryPerformanceRow[];
  strongestCategory: CategoryPerformanceRow | null;
  weakestCategory: CategoryPerformanceRow | null;

  // Streaks & Active Days
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  activeInLast7: number;
  activeInLast35: number;
  weeklyConsistencyPct: number;
  activeDatesSet: Set<string>;
  calendarLast35Days: CalendarDayEntry[];

  // Exam Analytics
  totalExams: number;
  avgExamScorePct: number | null;
  highestExamScorePct: number | null;
  lowestExamScorePct: number | null;
  avgExamAccuracyPct: number | null;
  bestExamCategory: CategoryPerformanceRow | null;
  weakestExamCategory: CategoryPerformanceRow | null;
  recent7Exams: MockExamAttempt[];

  // Mastery attempts & adaptive retention
  masteryAttempts: MasteryAttemptsSummary;

  // Attention words & Practice Recommendations
  attentionAll: WordAttentionEntry[];
  recommendations: PerformanceRecommendation[];
}

export const CUSTOM_SECTION_LABELS: Record<CustomSectionId, string> = {
  weak: 'Weak Words',
  due: 'Due Now',
  overdue: 'Overdue',
  box_1: 'Box 1',
  box_2: 'Box 2',
  box_3: 'Box 3',
  box_4: 'Box 4',
  box_5: 'Box 5',
  mastered: 'Mastered',
  learning: 'Learning',
  incorrect: 'Incorrectly Answered',
  bookmarked: 'Bookmarked',
};

function getDayWordsStudiedCount(act?: DailyActivityStat): number {
  if (!act) return 0;
  if (Array.isArray(act.studiedWordIds) && act.studiedWordIds.length > 0) {
    return new Set(act.studiedWordIds).size;
  }
  return Math.max(0, act.wordsStudied || 0);
}

function getDayWordsReviewedCount(act?: DailyActivityStat): number {
  if (!act) return 0;
  if (Array.isArray(act.reviewedWordIds) && act.reviewedWordIds.length > 0) {
    return new Set(act.reviewedWordIds).size;
  }
  return Math.max(0, act.wordsReviewed || 0);
}

function getDayWordsMasteredCount(act?: DailyActivityStat): number {
  if (!act) return 0;
  if (Array.isArray(act.masteredWordIds) && act.masteredWordIds.length > 0) {
    return new Set(act.masteredWordIds).size;
  }
  return Math.max(0, act.wordsMastered || 0);
}

export function isWordDueNow(p: WordProgress, nowIso: string): boolean {
  if (p.status === 'new' || p.status === 'mastered') return false;
  return Boolean(p.nextReviewAt && p.nextReviewAt <= nowIso);
}

export function isWordOverdue(p: WordProgress, todayStartIso: string): boolean {
  if (p.status === 'new' || p.status === 'mastered') return false;
  return Boolean(p.nextReviewAt && p.nextReviewAt < todayStartIso);
}

export function isWordWeak(p: WordProgress, missedWordIds: Set<string>): boolean {
  if (p.status === 'mastered') return false;
  const wrong = p.practiceIncorrect + p.mockIncorrect;
  return wrong > 0 || missedWordIds.has(p.wordId) || (p.returnedToBox1Count ?? 0) > 0;
}

export function deduplicateWords(words: VocabWord[]): VocabWord[] {
  const seen = new Set<string>();
  const out: VocabWord[] = [];
  for (const w of words) {
    if (!seen.has(w.id)) {
      seen.add(w.id);
      out.push(w);
    }
  }
  return out;
}

export function resolveCustomSectionsPool(
  words: VocabWord[],
  state: PersistedAppState,
  selection: CustomExamSelection,
  now: Date = new Date()
): { pool: VocabWord[]; sectionLabels: string[] } {
  const uniqueWords = deduplicateWords(words);
  const nowIso = now.toISOString();
  const todayStartIso = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  ).toISOString();

  const missedWordIds = new Set(
    Object.values(state.missedQuestions || {})
      .map((m) => m.wordId)
      .filter((id): id is string => Boolean(id))
  );

  const selectedDaySet = new Set(selection.selectedDays);
  const selectedSectionSet = new Set(selection.selectedSections);

  const pool: VocabWord[] = [];
  const seenPoolIds = new Set<string>();

  for (const w of uniqueWords) {
    const p = getWordProgress(state.progressMap, w.id);
    const wrong = p.practiceIncorrect + p.mockIncorrect;
    let matches = selectedDaySet.has(w.d);

    if (!matches && selectedSectionSet.size > 0) {
      if (selectedSectionSet.has('weak') && isWordWeak(p, missedWordIds)) matches = true;
      else if (selectedSectionSet.has('due') && isWordDueNow(p, nowIso)) matches = true;
      else if (selectedSectionSet.has('overdue') && isWordOverdue(p, todayStartIso)) matches = true;
      else if (selectedSectionSet.has('box_1') && p.status !== 'new' && p.leitnerBox === 1) matches = true;
      else if (selectedSectionSet.has('box_2') && p.status !== 'new' && p.leitnerBox === 2) matches = true;
      else if (selectedSectionSet.has('box_3') && p.status !== 'new' && p.leitnerBox === 3) matches = true;
      else if (selectedSectionSet.has('box_4') && p.status !== 'new' && p.leitnerBox === 4) matches = true;
      else if (selectedSectionSet.has('box_5') && p.status !== 'new' && p.leitnerBox === 5) matches = true;
      else if (selectedSectionSet.has('mastered') && p.status === 'mastered') matches = true;
      else if (selectedSectionSet.has('learning') && p.status === 'learning') matches = true;
      else if (selectedSectionSet.has('incorrect') && wrong > 0) matches = true;
      else if (selectedSectionSet.has('bookmarked') && p.bookmarked) matches = true;
    }

    if (matches && !seenPoolIds.has(w.id)) {
      seenPoolIds.add(w.id);
      pool.push(w);
    }
  }

  const sectionLabels: string[] = [];
  const sortedDays = [...selection.selectedDays].sort((a, b) => a - b);
  if (sortedDays.length > 0) {
    if (sortedDays.length <= 4) {
      sectionLabels.push(...sortedDays.map((d) => `Day ${d}`));
    } else {
      sectionLabels.push(`${sortedDays.length} Days (${sortedDays[0]}–${sortedDays[sortedDays.length - 1]})`);
    }
  }
  for (const sec of selection.selectedSections) {
    sectionLabels.push(CUSTOM_SECTION_LABELS[sec]);
  }

  return { pool, sectionLabels };
}

export function computeVocabAnalytics(
  rawWords: VocabWord[],
  state: PersistedAppState,
  groups: number[],
  currentDailyGroup: number = DEFAULT_DAILY_ANCHOR_GROUP,
  now: Date = new Date()
): VocabAnalyticsSnapshot {
  const words = deduplicateWords(rawWords);
  const nowIso = now.toISOString();
  const todayStartIso = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  ).toISOString();

  const missedWordIds = new Set(
    Object.values(state.missedQuestions || {})
      .map((m) => m.wordId)
      .filter((id): id is string => Boolean(id))
  );

  let studiedWords = 0;
  let notStudiedWords = 0;
  let learningWords = 0;
  let masteredWords = 0;
  let consistentlyMasteredWords = 0;
  let manuallyOrRecentMasteredWords = 0;
  let bookmarkedWordsCount = 0;

  let practiceRight = 0;
  let practiceWrong = 0;
  let mockRight = 0;
  let mockWrong = 0;

  let keyTotal = 0;
  let keyStudied = 0;
  let keyMastered = 0;
  let regTotal = 0;
  let regMastered = 0;

  let masteredThroughRepetitionCount = 0;
  let returnedToBox1Total = 0;

  let masteryMeasuredCount = 0;
  let masteryAttemptsTotal = 0;
  let masteryQuickCount = 0;
  let masterySteadyCount = 0;
  let masteryHardWonCount = 0;
  let masteryManualCount = 0;
  const dueMasteredReinforcementWords: VocabWord[] = [];
  const hardestMasteredCandidates: HardestMasteredEntry[] = [];

  const leitnerBoxes: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const boxWords: Record<1 | 2 | 3 | 4 | 5, VocabWord[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };

  const weakWords: VocabWord[] = [];
  const dueWords: VocabWord[] = [];
  const overdueWords: VocabWord[] = [];
  const incorrectWords: VocabWord[] = [];
  const neverAnsweredCorrectlyWords: VocabWord[] = [];
  const stuckBox1Words: VocabWord[] = [];
  const masteredWordsList: VocabWord[] = [];
  const learningWordsList: VocabWord[] = [];
  const bookmarkedWordsList: VocabWord[] = [];
  const mostReviewedList: Array<{ word: VocabWord; attempts: number; right: number; wrong: number }> = [];
  const attentionAll: WordAttentionEntry[] = [];

  const groupMap = new Map<
    number,
    { group: number; total: number; studied: number; mastered: number }
  >();
  for (const g of groups) {
    groupMap.set(g, { group: g, total: 0, studied: 0, mastered: 0 });
  }

  const sourceStats = SOURCE_FILTER_OPTIONS.filter((o) => o.id !== 'all').map((opt) => ({
    id: opt.id,
    label: opt.label,
    total: 0,
    studied: 0,
    mastered: 0,
  }));

  for (const w of words) {
    const p = getWordProgress(state.progressMap, w.id);
    const right = p.practiceCorrect + p.mockCorrect;
    const wrong = p.practiceIncorrect + p.mockIncorrect;
    const attempts = right + wrong;
    const returnedCount = p.returnedToBox1Count ?? (wrong > 0 && p.status !== 'mastered' && p.leitnerBox === 1 ? 1 : 0);

    if (p.status === 'mastered') {
      masteredWords++;
      studiedWords++;
      masteredWordsList.push(w);
      leitnerBoxes[p.leitnerBox]++;
      boxWords[p.leitnerBox].push(w);

      const isConsistent = (p.consecutiveCorrect ?? 0) >= 3 || right >= 3;
      if (isConsistent) {
        consistentlyMasteredWords++;
      } else {
        manuallyOrRecentMasteredWords++;
      }
      if (right >= 3 && (attempts >= 3 || (p.reviewCount ?? 0) >= 3)) {
        masteredThroughRepetitionCount++;
      }

      const effortTier = getMasteryEffortTier(p);
      const attemptsToMaster = getWordAttemptsToMaster(p);
      const reinforceDue = isMasteredDueForReinforcement(p, nowIso);
      if (effortTier === 'quick') masteryQuickCount++;
      else if (effortTier === 'steady') masterySteadyCount++;
      else if (effortTier === 'hard_won') masteryHardWonCount++;
      else masteryManualCount++;

      if (attemptsToMaster !== null && attemptsToMaster > 0) {
        masteryMeasuredCount++;
        masteryAttemptsTotal += attemptsToMaster;
        hardestMasteredCandidates.push({
          word: w,
          attempts: attemptsToMaster,
          wrong,
          lapses: p.returnedToBox1Count ?? 0,
          tier: effortTier,
          isDue: reinforceDue,
        });
      }
      if (reinforceDue) {
        dueMasteredReinforcementWords.push(w);
      }
    } else if (p.status === 'learning') {
      learningWords++;
      studiedWords++;
      learningWordsList.push(w);
      leitnerBoxes[p.leitnerBox]++;
      boxWords[p.leitnerBox].push(w);
    } else {
      // Unstudied ('new') words are NEVER added to Box 1–5 counts!
      notStudiedWords++;
    }

    if (p.bookmarked) {
      bookmarkedWordsCount++;
      bookmarkedWordsList.push(w);
    }

    if (w.k === 1) {
      keyTotal++;
      if (p.status !== 'new') keyStudied++;
      if (p.status === 'mastered') keyMastered++;
    } else {
      regTotal++;
      if (p.status === 'mastered') regMastered++;
    }

    const gEntry = groupMap.get(w.d) || { group: w.d, total: 0, studied: 0, mastered: 0 };
    gEntry.total++;
    if (p.status === 'mastered') {
      gEntry.mastered++;
      gEntry.studied++;
    } else if (p.status === 'learning') {
      gEntry.studied++;
    }
    groupMap.set(w.d, gEntry);

    for (const sRow of sourceStats) {
      if (matchesSourceFilter(w, sRow.id)) {
        sRow.total++;
        if (p.status === 'mastered') {
          sRow.mastered++;
          sRow.studied++;
        } else if (p.status === 'learning') {
          sRow.studied++;
        }
      }
    }

    practiceRight += p.practiceCorrect;
    practiceWrong += p.practiceIncorrect;
    mockRight += p.mockCorrect;
    mockWrong += p.mockIncorrect;
    returnedToBox1Total += p.returnedToBox1Count ?? 0;

    if (attempts > 0) {
      mostReviewedList.push({ word: w, attempts, right, wrong });
    }

    if (isWordDueNow(p, nowIso)) {
      dueWords.push(w);
    }
    if (isWordOverdue(p, todayStartIso)) {
      overdueWords.push(w);
    }
    if (wrong > 0) {
      incorrectWords.push(w);
      if (right === 0) {
        neverAnsweredCorrectlyWords.push(w);
      }
    }
    if (p.status !== 'new' && p.leitnerBox === 1 && (wrong > 0 || (attempts >= 2 && p.status !== 'mastered'))) {
      stuckBox1Words.push(w);
    }
    if (isWordWeak(p, missedWordIds)) {
      weakWords.push(w);
    }

    const isRelapsed =
      p.status !== 'mastered' &&
      ((p.returnedToBox1Count ?? 0) > 0 || Boolean(p.lastMasteredAt) || (wrong > 0 && right > 0 && p.leitnerBox === 1));

    if (wrong > 0 || (p.status === 'learning' && p.leitnerBox === 1 && attempts >= 2) || missedWordIds.has(w.id)) {
      const acc = attempts > 0 ? Math.round((right / attempts) * 1000) / 10 : null;
      let reasonLabel = `${wrong} wrong`;
      if (isRelapsed) reasonLabel = 'Relapsed to Box 1';
      else if (wrong > 0 && right === 0) reasonLabel = 'Never answered right';
      else if (p.leitnerBox === 1 && p.status !== 'mastered') reasonLabel = 'Stuck in Box 1';

      attentionAll.push({
        word: w,
        progress: p,
        wrong,
        right,
        attempts,
        accuracy: acc,
        leitnerBox: p.leitnerBox,
        returnedToBox1Count: returnedCount,
        isRelapsed,
        reasonLabel,
      });
    }
  }

  // Sort lists deterministically & usefully
  weakWords.sort((a, b) => {
    const pa = getWordProgress(state.progressMap, a.id);
    const pb = getWordProgress(state.progressMap, b.id);
    const wrongDiff =
      pb.practiceIncorrect + pb.mockIncorrect - (pa.practiceIncorrect + pa.mockIncorrect);
    if (wrongDiff !== 0) return wrongDiff;
    if (pa.leitnerBox !== pb.leitnerBox) return pa.leitnerBox - pb.leitnerBox;
    return (pb.lastAttemptedAt || '').localeCompare(pa.lastAttemptedAt || '');
  });

  const mostFrequentlyMissedWords = [...incorrectWords].sort((a, b) => {
    const pa = getWordProgress(state.progressMap, a.id);
    const pb = getWordProgress(state.progressMap, b.id);
    const diff = pb.practiceIncorrect + pb.mockIncorrect - (pa.practiceIncorrect + pa.mockIncorrect);
    if (diff !== 0) return diff;
    return (pb.lastAttemptedAt || '').localeCompare(pa.lastAttemptedAt || '');
  });

  const recentlyIncorrectWords = [...incorrectWords].sort((a, b) => {
    const pa = getWordProgress(state.progressMap, a.id);
    const pb = getWordProgress(state.progressMap, b.id);
    return (pb.lastAttemptedAt || '').localeCompare(pa.lastAttemptedAt || '');
  });

  dueWords.sort((a, b) => {
    const pa = getWordProgress(state.progressMap, a.id);
    const pb = getWordProgress(state.progressMap, b.id);
    return (pa.nextReviewAt || '').localeCompare(pb.nextReviewAt || '');
  });

  mostReviewedList.sort((a, b) => b.attempts - a.attempts || b.wrong - a.wrong);

  const hardestMasteredWords = hardestMasteredCandidates
    .sort(
      (a, b) =>
        b.attempts - a.attempts ||
        b.wrong - a.wrong ||
        b.lapses - a.lapses ||
        (b.isDue ? 1 : 0) - (a.isDue ? 1 : 0)
    )
    .slice(0, 12);

  dueMasteredReinforcementWords.sort((a, b) => {
    const pa = getWordProgress(state.progressMap, a.id);
    const pb = getWordProgress(state.progressMap, b.id);
    const ta = getMasteryEffortTier(pa) === 'hard_won' ? 1 : 0;
    const tb = getMasteryEffortTier(pb) === 'hard_won' ? 1 : 0;
    if (tb !== ta) return tb - ta;
    return (pa.nextReviewAt || pa.lastAttemptedAt || '').localeCompare(
      pb.nextReviewAt || pb.lastAttemptedAt || ''
    );
  });

  const masteryAttempts: MasteryAttemptsSummary = {
    measuredCount: masteryMeasuredCount,
    averageAttempts:
      masteryMeasuredCount > 0
        ? Math.round((masteryAttemptsTotal / masteryMeasuredCount) * 10) / 10
        : 0,
    quickCount: masteryQuickCount,
    steadyCount: masterySteadyCount,
    hardWonCount: masteryHardWonCount,
    manualCount: masteryManualCount,
    dueMasteredReinforcementWords,
    hardestMasteredWords,
  };

  const totalInRevisionBoxes =
    leitnerBoxes[1] + leitnerBoxes[2] + leitnerBoxes[3] + leitnerBoxes[4] + leitnerBoxes[5];

  // Category performance + previous 7d vs recent 7d delta
  const todayKey = getLocalDateKey(now);
  const recent7Start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
  const recent7StartKey = getLocalDateKey(recent7Start);
  const prev7Start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13);
  const prev7StartKey = getLocalDateKey(prev7Start);

  const recent7Cat = new Map<PracticeCategory, { attempted: number; correct: number }>();
  const prev7Cat = new Map<PracticeCategory, { attempted: number; correct: number }>();

  const bumpPeriodCat = (
    target: Map<PracticeCategory, { attempted: number; correct: number }>,
    cat: PracticeCategory,
    attempted: number,
    correct: number
  ) => {
    const cur = target.get(cat) || { attempted: 0, correct: 0 };
    cur.attempted += attempted;
    cur.correct += correct;
    target.set(cat, cur);
  };

  let hasDailyCatData = false;
  for (const [dateKey, act] of Object.entries(state.activityByDate)) {
    if (!act.categoryStats) continue;
    hasDailyCatData = true;
    const bucket =
      dateKey >= recent7StartKey && dateKey <= todayKey
        ? recent7Cat
        : dateKey >= prev7StartKey && dateKey < recent7StartKey
        ? prev7Cat
        : null;
    if (!bucket) continue;
    for (const [catKey, st] of Object.entries(act.categoryStats)) {
      if (!st) continue;
      bumpPeriodCat(bucket, catKey as PracticeCategory, st.attempted, st.correct);
    }
  }

  // Fallback for historical mock exams if daily categoryStats wasn't recorded earlier
  if (!hasDailyCatData && state.examHistory.length > 0) {
    for (const exam of state.examHistory) {
      const dKey = getLocalDateKey(new Date(exam.completedAt));
      const bucket =
        dKey >= recent7StartKey && dKey <= todayKey
          ? recent7Cat
          : dKey >= prev7StartKey && dKey < recent7StartKey
          ? prev7Cat
          : null;
      if (!bucket) continue;
      for (const rev of exam.reviews) {
        if (rev.selectedIndex === null) continue;
        bumpPeriodCat(bucket, rev.category, 1, rev.isCorrect ? 1 : 0);
      }
    }
  }

  let catAttempted = 0;
  let catCorrect = 0;
  let catIncorrect = 0;

  const categoryRows: CategoryPerformanceRow[] = PRACTICE_CATEGORIES.map((meta) => {
    const stat = state.categoryStats[meta.id] || { attempted: 0, correct: 0, incorrect: 0 };
    catAttempted += stat.attempted;
    catCorrect += stat.correct;
    catIncorrect += stat.incorrect;
    const acc = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 1000) / 10 : null;

    const r7 = recent7Cat.get(meta.id);
    const p7 = prev7Cat.get(meta.id);
    const recent7Accuracy =
      r7 && r7.attempted > 0 ? Math.round((r7.correct / r7.attempted) * 1000) / 10 : null;
    const prev7Accuracy =
      p7 && p7.attempted > 0 ? Math.round((p7.correct / p7.attempted) * 1000) / 10 : null;
    const improvementDelta =
      recent7Accuracy !== null && prev7Accuracy !== null
        ? Math.round((recent7Accuracy - prev7Accuracy) * 10) / 10
        : null;

    return {
      ...meta,
      ...stat,
      accuracy: acc,
      recent7Accuracy,
      prev7Accuracy,
      improvementDelta,
    };
  });

  const attemptedCategories = categoryRows.filter((r) => r.attempted > 0);
  const strongestCategory =
    attemptedCategories.length > 0
      ? [...attemptedCategories].sort((a, b) => (b.accuracy ?? 0) - (a.accuracy ?? 0))[0]
      : null;
  const weakestCategory =
    attemptedCategories.length > 0
      ? [...attemptedCategories].sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))[0]
      : null;

  const wordReviewCorrect = practiceRight + mockRight;
  const wordReviewIncorrect = practiceWrong + mockWrong;
  const wordReviewAttempts = wordReviewCorrect + wordReviewIncorrect;
  const revisionSuccessRate =
    wordReviewAttempts > 0 ? Math.round((wordReviewCorrect / wordReviewAttempts) * 1000) / 10 : null;

  const totalQuestionsAttempted = catAttempted > 0 ? catAttempted : wordReviewAttempts;
  const totalQuestionsCorrect = catAttempted > 0 ? catCorrect : wordReviewCorrect;
  const totalQuestionsIncorrect = catAttempted > 0 ? catIncorrect : wordReviewIncorrect;
  const overallAccuracy =
    totalQuestionsAttempted > 0
      ? Math.round((totalQuestionsCorrect / totalQuestionsAttempted) * 1000) / 10
      : 0;

  const practiceTotal = practiceRight + practiceWrong;
  const practiceAcc =
    practiceTotal > 0 ? Math.round((practiceRight / practiceTotal) * 1000) / 10 : null;
  const mockTotal = mockRight + mockWrong;
  const mockAcc = mockTotal > 0 ? Math.round((mockRight / mockTotal) * 1000) / 10 : null;

  // Streaks & Calendar
  const activeDatesSet = new Set<string>();
  for (const [dateKey, act] of Object.entries(state.activityByDate)) {
    if (
      getDayWordsStudiedCount(act) > 0 ||
      getDayWordsReviewedCount(act) > 0 ||
      act.questionsAttempted > 0
    ) {
      activeDatesSet.add(dateKey);
    }
  }
  for (const [dateKey, rec] of Object.entries(state.dailyHistory)) {
    if (rec.completedWordIds.length > 0) {
      activeDatesSet.add(dateKey);
    }
  }

  let currentStreak = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!activeDatesSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const key = getLocalDateKey(cursor);
    if (activeDatesSet.has(key)) {
      currentStreak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  let longestStreak = 0;
  const sortedActiveDates = Array.from(activeDatesSet).sort();
  let run = 0;
  let prevDateObj: Date | null = null;
  for (const dStr of sortedActiveDates) {
    const curDateObj = parseLocalDateKey(dStr);
    if (prevDateObj) {
      const diff = Math.round((curDateObj.getTime() - prevDateObj.getTime()) / 86400000);
      run = diff === 1 ? run + 1 : 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevDateObj = curDateObj;
  }

  let activeInLast7 = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    if (activeDatesSet.has(getLocalDateKey(d))) activeInLast7++;
  }
  const weeklyConsistencyPct = Math.round((activeInLast7 / 7) * 100);

  const calendarLast35Days: CalendarDayEntry[] = [];
  let activeInLast35 = 0;
  for (let i = 34; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = getLocalDateKey(d);
    const act = state.activityByDate[k];
    const dailyRec = state.dailyHistory[k];
    const active = activeDatesSet.has(k);
    if (active) activeInLast35++;
    const attemptedDay = act?.questionsAttempted ?? 0;
    const correctDay = act?.questionsCorrect ?? 0;
    calendarLast35Days.push({
      date: k,
      active,
      studied: getDayWordsStudiedCount(act),
      reviewed: getDayWordsReviewedCount(act),
      mastered: getDayWordsMasteredCount(act),
      hasReviewTracking: Boolean(
        act &&
          (Array.isArray(act.studiedWordIds) ||
            Array.isArray(act.reviewedWordIds) ||
            Array.isArray(act.masteredWordIds) ||
            act.wordsReviewed !== undefined ||
            act.wordsMastered !== undefined)
      ),
      attempted: attemptedDay,
      correct: correctDay,
      accuracy: attemptedDay > 0 ? Math.round((correctDay / attemptedDay) * 100) : null,
      completedDailyWords: dailyRec?.completedWordIds?.length ?? 0,
      isToday: k === todayKey,
    });
  }

  // Exam Analytics
  const totalExams = state.examHistory.length;
  const examScorePcts = state.examHistory.map((e) =>
    e.maxMarks > 0 ? Math.max(0, Math.round((e.totalMarks / e.maxMarks) * 1000) / 10) : e.accuracyPercent
  );
  const avgExamScorePct =
    totalExams > 0
      ? Math.round((examScorePcts.reduce((s, v) => s + v, 0) / totalExams) * 10) / 10
      : null;
  const highestExamScorePct = totalExams > 0 ? Math.max(...examScorePcts) : null;
  const lowestExamScorePct = totalExams > 0 ? Math.min(...examScorePcts) : null;
  const avgExamAccuracyPct =
    totalExams > 0
      ? Math.round(
          (state.examHistory.reduce((s, e) => s + e.accuracyPercent, 0) / totalExams) * 10
        ) / 10
      : null;

  const examCatMap = new Map<PracticeCategory, { attempted: number; correct: number; incorrect: number }>();
  for (const ex of state.examHistory) {
    for (const r of ex.reviews) {
      if (r.selectedIndex === null) continue;
      const cur = examCatMap.get(r.category) || { attempted: 0, correct: 0, incorrect: 0 };
      cur.attempted++;
      if (r.isCorrect) cur.correct++;
      else cur.incorrect++;
      examCatMap.set(r.category, cur);
    }
  }
  const examCatRows: CategoryPerformanceRow[] = Array.from(examCatMap.entries()).map(([cat, st]) => {
    const meta = PRACTICE_CATEGORIES.find((c) => c.id === cat)!;
    return {
      ...meta,
      ...st,
      accuracy: st.attempted > 0 ? Math.round((st.correct / st.attempted) * 1000) / 10 : null,
      recent7Accuracy: null,
      prev7Accuracy: null,
      improvementDelta: null,
    };
  });
  const bestExamCategory =
    examCatRows.length > 0
      ? [...examCatRows].sort((a, b) => (b.accuracy ?? 0) - (a.accuracy ?? 0) || b.attempted - a.attempted)[0]
      : null;
  const weakestExamCategory =
    examCatRows.length > 0
      ? [...examCatRows].sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0) || b.attempted - a.attempted)[0]
      : null;
  const recent7Exams = [...state.examHistory].slice(0, 7).reverse();

  // Practice Based on Performance Recommendations
  const recommendations: PerformanceRecommendation[] = [];
  if (dueWords.length > 0) {
    recommendations.push({
      id: 'rec-due',
      title: `Review Due Revision Queue`,
      subtitle: `${dueWords.length} studied word${dueWords.length === 1 ? '' : 's'} due for Leitner recall right now.`,
      metricBadge: `${dueWords.length} due`,
      tone: 'amber',
      actionLabel: 'Practice Due Words',
      actionType: 'practice',
      wordIds: dueWords.slice(0, 40).map((w) => w.id),
      difficulty: 'mixed',
    });
  }
  if (weakWords.length > 0) {
    recommendations.push({
      id: 'rec-weak',
      title: `Strengthen Weak & Missed Words`,
      subtitle: `${weakWords.length} word${weakWords.length === 1 ? '' : 's'} flagged from past mistakes or Box 1 relapses.`,
      metricBadge: `${weakWords.length} weak`,
      tone: 'rose',
      actionLabel: 'Quiz Weak Words',
      actionType: 'practice',
      wordIds: weakWords.slice(0, 40).map((w) => w.id),
      difficulty: 'mixed',
    });
  }
  if (dueMasteredReinforcementWords.length > 0 || masteryHardWonCount > 0) {
    const reinforcePool =
      dueMasteredReinforcementWords.length > 0
        ? dueMasteredReinforcementWords
        : hardestMasteredWords
            .filter((h) => h.tier === 'hard_won' || h.lapses > 0)
            .map((h) => h.word);
    if (reinforcePool.length > 0) {
      recommendations.push({
        id: 'rec-hard-won',
        title:
          dueMasteredReinforcementWords.length > 0
            ? 'Reinforce Due Mastered Words'
            : 'Reinforce Hard-Won Words',
        subtitle:
          dueMasteredReinforcementWords.length > 0
            ? `${dueMasteredReinforcementWords.length} mastered word${dueMasteredReinforcementWords.length === 1 ? '' : 's'} reached an adaptive retention check.`
            : `${masteryHardWonCount} mastered word${masteryHardWonCount === 1 ? '' : 's'} took extra attempts — test them before they fade.`,
        metricBadge:
          dueMasteredReinforcementWords.length > 0
            ? `${dueMasteredReinforcementWords.length} due`
            : `${masteryHardWonCount} hard-won`,
        tone: 'indigo',
        actionLabel: 'Practice Hard-Won',
        actionType: 'practice',
        wordIds: reinforcePool.slice(0, 30).map((w) => w.id),
        difficulty: 'mixed',
      });
    }
  }
  if (weakestCategory && (weakestCategory.accuracy ?? 100) < 88) {
    recommendations.push({
      id: 'rec-weak-cat',
      title: `Boost ${weakestCategory.label}`,
      subtitle: `Your lowest category accuracy is ${weakestCategory.accuracy}% across ${weakestCategory.attempted} attempts.`,
      metricBadge: `${weakestCategory.accuracy}%`,
      tone: 'indigo',
      actionLabel: `Practice ${weakestCategory.shortLabel}`,
      actionType: 'practice',
      categories: [weakestCategory.id],
      difficulty: 'medium',
    });
  }
  if (weakWords.length > 0 || dueWords.length > 0) {
    recommendations.push({
      id: 'rec-custom-revision',
      title: 'Custom Revision Mock Exam',
      subtitle: 'Combine Weak Words and Due Now into a focused exam without changing your progress history.',
      metricBadge: `${new Set([...weakWords.map((w) => w.id), ...dueWords.map((w) => w.id)]).size} words`,
      tone: 'emerald',
      actionLabel: 'Launch Revision Exam',
      actionType: 'mock_custom',
      customSelection: {
        selectedDays: [],
        selectedSections: [
          ...(weakWords.length > 0 ? (['weak'] as CustomSectionId[]) : []),
          ...(dueWords.length > 0 ? (['due'] as CustomSectionId[]) : []),
        ],
        useAllWords: false,
        timed: true,
      },
    });
  } else if (notStudiedWords > 0) {
    recommendations.push({
      id: 'rec-daily-group',
      title: `Practice Day ${currentDailyGroup} Words`,
      subtitle: `Test your recall on Day ${currentDailyGroup} vocabulary to advance toward mastery.`,
      metricBadge: `Day ${currentDailyGroup}`,
      tone: 'indigo',
      actionLabel: `Quiz Day ${currentDailyGroup}`,
      actionType: 'practice',
      wordIds: words.filter((w) => w.d === currentDailyGroup).map((w) => w.id),
      difficulty: 'mixed',
    });
  }

  return {
    totalUniqueWords: words.length,
    studiedWords,
    notStudiedWords,
    learningWords,
    masteredWords,
    consistentlyMasteredWords,
    manuallyOrRecentMasteredWords,
    bookmarkedWordsCount,

    weakWords,
    dueWords,
    overdueWords,
    incorrectWords,
    neverAnsweredCorrectlyWords,
    recentlyIncorrectWords,
    mostFrequentlyMissedWords,
    stuckBox1Words,
    masteredWordsList,
    learningWordsList,
    bookmarkedWordsList,

    leitnerBoxes,
    boxWords,
    totalInRevisionBoxes,

    totalQuestionsAttempted,
    totalQuestionsCorrect,
    totalQuestionsIncorrect,
    overallAccuracy,
    wordReviewAttempts,
    wordReviewCorrect,
    wordReviewIncorrect,
    revisionSuccessRate,
    practiceRight,
    practiceWrong,
    practiceAcc,
    mockRight,
    mockWrong,
    mockAcc,

    masteredThroughRepetitionCount,
    returnedToBox1Total,
    mostReviewedWords: mostReviewedList.slice(0, 10),

    keyTotal,
    keyStudied,
    keyMastered,
    regTotal,
    regMastered,
    groupHeatmap: Array.from(groupMap.values()).sort((a, b) => a.group - b.group),
    sourceStats,

    categoryRows,
    strongestCategory,
    weakestCategory,

    currentStreak,
    longestStreak,
    totalActiveDays: activeDatesSet.size,
    activeInLast7,
    activeInLast35,
    weeklyConsistencyPct,
    activeDatesSet,
    calendarLast35Days,

    totalExams,
    avgExamScorePct,
    highestExamScorePct,
    lowestExamScorePct,
    avgExamAccuracyPct,
    bestExamCategory,
    weakestExamCategory,
    recent7Exams,

    masteryAttempts,

    attentionAll,
    recommendations: recommendations.slice(0, 4),
  };
}

export function buildActivitySeries(
  state: PersistedAppState,
  span: ActivityTimeSpan,
  now: Date = new Date()
): {
  points: ActivityTimelinePoint[];
  weeklyRollup: AggregatedPeriodRow[];
  monthlyRollup: AggregatedPeriodRow[];
  totals: {
    wordsStudied: number;
    wordsReviewed: number;
    wordsMastered: number;
    attempted: number;
    correct: number;
    incorrect: number;
    accuracy: number | null;
  };
} {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let daysCount = 7;
  if (span === 'today') daysCount = 1;
  else if (typeof span === 'number') daysCount = span;
  else {
    const keys = Object.keys(state.activityByDate).sort();
    if (keys.length > 0) {
      const earliest = parseLocalDateKey(keys[0]);
      const diff = Math.round((today.getTime() - earliest.getTime()) / 86400000) + 1;
      daysCount = Math.max(7, Math.min(365, diff));
    } else {
      daysCount = 30;
    }
  }

  const points: ActivityTimelinePoint[] = [];
  let wordsStudied = 0;
  let wordsReviewed = 0;
  let wordsMastered = 0;
  let attempted = 0;
  let correct = 0;

  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const key = getLocalDateKey(d);
    const act = state.activityByDate[key];
    const studiedDay = getDayWordsStudiedCount(act);
    const reviewedDay = getDayWordsReviewedCount(act);
    const masteredDay = getDayWordsMasteredCount(act);
    const attDay = act?.questionsAttempted ?? 0;
    const corDay = act?.questionsCorrect ?? 0;
    const incDay = Math.max(0, attDay - corDay);
    const accDay = attDay > 0 ? Math.round((corDay / attDay) * 100) : null;
    const isActive = studiedDay > 0 || reviewedDay > 0 || attDay > 0;

    wordsStudied += studiedDay;
    wordsReviewed += reviewedDay;
    wordsMastered += masteredDay;
    attempted += attDay;
    correct += corDay;

    points.push({
      date: key,
      label:
        daysCount === 1
          ? 'Today'
          : daysCount <= 7
          ? d.toLocaleDateString(undefined, { weekday: 'short' })
          : `${d.getMonth() + 1}/${d.getDate()}`,
      wordsStudied: studiedDay,
      wordsReviewed: reviewedDay,
      wordsMastered: masteredDay,
      attempted: attDay,
      correct: corDay,
      incorrect: incDay,
      accuracy: accDay,
      isActive,
    });
  }

  // Weekly & Monthly rollups across all stored activityByDate
  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentDayOfWeek = (today.getDay() + 6) % 7;
  const currentWeekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDayOfWeek);
  const currentWeekKey = getLocalDateKey(currentWeekStart);
  const currentMonthKey = getLocalDateKey(today).slice(0, 7);

  const formatWeekRangeLabel = (start: Date, isCurrentWeek: boolean): string => {
    const end = isCurrentWeek
      ? today
      : new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
    const startMonth = MONTH_SHORT[start.getMonth()];
    const endMonth = MONTH_SHORT[end.getMonth()];
    if (start.getTime() === end.getTime()) {
      return `${startMonth} ${start.getDate()}`;
    }
    if (start.getFullYear() !== end.getFullYear()) {
      return `${startMonth} ${start.getDate()}, ${start.getFullYear()} – ${endMonth} ${end.getDate()}`;
    }
    if (start.getMonth() === end.getMonth()) {
      return `${startMonth} ${start.getDate()} – ${end.getDate()}`;
    }
    return `${startMonth} ${start.getDate()} – ${endMonth} ${end.getDate()}`;
  };

  const weekMap = new Map<string, AggregatedPeriodRow>();
  const monthMap = new Map<string, AggregatedPeriodRow>();

  const sortedAllKeys = Object.keys(state.activityByDate).sort();
  for (const key of sortedAllKeys) {
    const act = state.activityByDate[key];
    const d = parseLocalDateKey(key);
    const studiedDay = getDayWordsStudiedCount(act);
    const reviewedDay = getDayWordsReviewedCount(act);
    const masteredDay = getDayWordsMasteredCount(act);
    const attDay = act?.questionsAttempted ?? 0;
    const corDay = act?.questionsCorrect ?? 0;
    const incDay = Math.max(0, attDay - corDay);
    const dayHasReviewTracking = Boolean(
      Array.isArray(act.studiedWordIds) ||
        Array.isArray(act.reviewedWordIds) ||
        Array.isArray(act.masteredWordIds) ||
        act.wordsReviewed !== undefined ||
        act.wordsMastered !== undefined
    );
    const isActive = studiedDay > 0 || reviewedDay > 0 || attDay > 0;
    if (!isActive) continue;

    // Week start (Monday-aligned local date)
    const dayOfWeek = (d.getDay() + 6) % 7;
    const weekStart = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dayOfWeek);
    const weekKey = getLocalDateKey(weekStart);
    const isCurrentWeek = weekKey === currentWeekKey;
    const wRow = weekMap.get(weekKey) || {
      key: weekKey,
      label: formatWeekRangeLabel(weekStart, isCurrentWeek),
      activeDays: 0,
      totalDays: 7,
      isCurrent: isCurrentWeek,
      hasReviewTracking: false,
      wordsStudied: 0,
      wordsReviewed: 0,
      wordsMastered: 0,
      attempted: 0,
      correct: 0,
      incorrect: 0,
      accuracy: null,
    };
    wRow.activeDays += 1;
    if (dayHasReviewTracking) wRow.hasReviewTracking = true;
    wRow.wordsStudied += studiedDay;
    wRow.wordsReviewed += reviewedDay;
    wRow.wordsMastered += masteredDay;
    wRow.attempted += attDay;
    wRow.correct += corDay;
    wRow.incorrect += incDay;
    wRow.accuracy = wRow.attempted > 0 ? Math.round((wRow.correct / wRow.attempted) * 1000) / 10 : null;
    weekMap.set(weekKey, wRow);

    const monthKey = key.slice(0, 7);
    const isCurrentMonth = monthKey === currentMonthKey;
    const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const mRow = monthMap.get(monthKey) || {
      key: monthKey,
      label: `${MONTH_SHORT[d.getMonth()]} ${d.getFullYear()}`,
      activeDays: 0,
      totalDays: daysInMonth,
      isCurrent: isCurrentMonth,
      hasReviewTracking: false,
      wordsStudied: 0,
      wordsReviewed: 0,
      wordsMastered: 0,
      attempted: 0,
      correct: 0,
      incorrect: 0,
      accuracy: null,
    };
    mRow.activeDays += 1;
    if (dayHasReviewTracking) mRow.hasReviewTracking = true;
    mRow.wordsStudied += studiedDay;
    mRow.wordsReviewed += reviewedDay;
    mRow.wordsMastered += masteredDay;
    mRow.attempted += attDay;
    mRow.correct += corDay;
    mRow.incorrect += incDay;
    mRow.accuracy = mRow.attempted > 0 ? Math.round((mRow.correct / mRow.attempted) * 1000) / 10 : null;
    monthMap.set(monthKey, mRow);
  }

  const incorrect = Math.max(0, attempted - correct);
  return {
    points,
    weeklyRollup: Array.from(weekMap.values()).sort((a, b) => b.key.localeCompare(a.key)).slice(0, 8),
    monthlyRollup: Array.from(monthMap.values()).sort((a, b) => b.key.localeCompare(a.key)).slice(0, 6),
    totals: {
      wordsStudied,
      wordsReviewed,
      wordsMastered,
      attempted,
      correct,
      incorrect,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : null,
    },
  };
}

export function filterAttentionWords(
  entries: WordAttentionEntry[],
  filter: WordAttentionFilter
): WordAttentionEntry[] {
  let list: WordAttentionEntry[];
  switch (filter) {
    case 'repeatedly_forgotten':
      list = entries.filter((e) => e.returnedToBox1Count > 0 || e.wrong >= 2 || e.isRelapsed);
      list.sort(
        (a, b) =>
          b.returnedToBox1Count - a.returnedToBox1Count || b.wrong - a.wrong
      );
      break;
    case 'lowest_accuracy':
      list = entries.filter((e) => e.attempts > 0);
      list.sort(
        (a, b) =>
          (a.accuracy ?? 0) - (b.accuracy ?? 0) || b.wrong - a.wrong
      );
      break;
    case 'stuck_box_1':
      list = entries.filter((e) => e.leitnerBox === 1 && e.progress.status !== 'mastered');
      list.sort((a, b) => b.wrong - a.wrong || b.attempts - a.attempts);
      break;
    case 'recently_relapsed':
      list = entries.filter((e) => e.isRelapsed || (e.wrong > 0 && e.progress.status !== 'mastered'));
      list.sort((a, b) =>
        (b.progress.lastAttemptedAt || '').localeCompare(a.progress.lastAttemptedAt || '')
      );
      break;
    case 'most_incorrect':
    default:
      list = entries.filter((e) => e.wrong > 0);
      list.sort((a, b) => b.wrong - a.wrong || a.leitnerBox - b.leitnerBox);
      break;
  }
  return list.slice(0, 20);
}
