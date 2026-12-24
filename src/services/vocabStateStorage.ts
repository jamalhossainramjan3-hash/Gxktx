import {
  AppSettings,
  DailyActivityStat,
  DailyLearningRecord,
  PersistedAppState,
  PracticeCategory,
  PRACTICE_CATEGORIES,
  VocabWord,
  WordProgress,
} from '../types';

export const STORAGE_KEY = 'mentor_vocab_english_state_v2';
export const DEFAULT_DAILY_ANCHOR_GROUP = 38;

export const LEITNER_INTERVAL_DAYS: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 14,
  5: 30,
};

export type MasteryEffortTier = 'quick' | 'steady' | 'hard_won' | 'manual';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(isoOrDate: Date, days: number): string {
  const copy = new Date(isoOrDate.getTime());
  copy.setDate(copy.getDate() + days);
  return copy.toISOString();
}

export function createEmptyCategoryStats(): Record<
  PracticeCategory,
  { attempted: number; correct: number; incorrect: number }
> {
  const stats = {} as Record<
    PracticeCategory,
    { attempted: number; correct: number; incorrect: number }
  >;
  for (const c of PRACTICE_CATEGORIES) {
    stats[c.id] = { attempted: 0, correct: 0, incorrect: 0 };
  }
  return stats;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y || 2026, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

export function diffLocalCalendarDays(fromDateKey: string, toDateKey: string): number {
  const from = parseLocalDateKey(fromDateKey).getTime();
  const to = parseLocalDateKey(toDateKey).getTime();
  return Math.round((to - from) / 86400000);
}

export interface DailyGroupCompletionStats {
  groupNumber: number;
  totalCount: number;
  studiedCount: number;
  masteredCount: number;
  requiredMastered: number;
  isComplete: boolean;
}

export function getDailyGroupCompletionStats(
  words: VocabWord[],
  progressMap: Record<string, WordProgress>,
  groupNumber: number,
  minMastered: number = 12
): DailyGroupCompletionStats {
  const groupWords = words.filter((w) => w.d === groupNumber);
  const totalCount = groupWords.length;
  let studiedCount = 0;
  let masteredCount = 0;
  for (const w of groupWords) {
    const p = progressMap[w.id];
    if (p && (p.status !== 'new' || Boolean(p.lastStudiedAt))) {
      studiedCount++;
    }
    if (p?.status === 'mastered') {
      masteredCount++;
    }
  }
  const requiredMastered = totalCount > 0 ? Math.min(minMastered, totalCount) : 0;
  const isComplete =
    totalCount > 0 && studiedCount === totalCount && masteredCount >= requiredMastered;
  return {
    groupNumber,
    totalCount,
    studiedCount,
    masteredCount,
    requiredMastered,
    isComplete,
  };
}

export function computeCurrentDailyGroup(
  anchorGroup: number,
  _anchorDate: string,
  maxGroup: number,
  _dateKey: string = getLocalDateKey()
): number {
  const raw = anchorGroup >= 1 ? anchorGroup : DEFAULT_DAILY_ANCHOR_GROUP;
  return Math.min(Math.max(1, maxGroup), Math.max(1, raw));
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  textSize: 'standard',
  dailyTarget: 15,
  dailyAnchorGroup: DEFAULT_DAILY_ANCHOR_GROUP,
  dailyAnchorDate: getLocalDateKey(),
  dailyProgressionV2: true,
  dailyProgressionV3: true,
  defaultPracticeCount: 15,
  defaultMockCount: 25,
  defaultMockDurationMinutes: 20,
  positiveMark: 1,
  negativeMark: 0.25,
  soundEnabled: true,
  speechAccent: 'US',
};

export function createInitialState(): PersistedAppState {
  const today = getLocalDateKey();
  return {
    version: 2,
    customWords: [],
    wordOverrides: {},
    deletedWordIds: [],
    progressMap: {},
    bookmarkedQBankIds: [],
    bookmarkedMentorIds: [],
    searchHistory: [],
    dailyHistory: {},
    activityByDate: {},
    categoryStats: createEmptyCategoryStats(),
    examHistory: [],
    missedQuestions: {},
    defectiveQuestionKeys: [],
    settings: { ...DEFAULT_SETTINGS, dailyAnchorDate: today },
    lastResume: null,
  };
}

/**
 * Returns how many attempts a mastered (or previously mastered) word took to reach mastery.
 * Falls back cleanly to recorded total attempts for legacy mastered records from older backups.
 */
export function getWordAttemptsToMaster(p: WordProgress | undefined | null): number | null {
  if (!p) return null;
  if (typeof p.attemptsToMaster === 'number' && p.attemptsToMaster > 0) {
    return p.attemptsToMaster;
  }
  if (typeof p.firstMasteredAttempts === 'number' && p.firstMasteredAttempts > 0) {
    return p.firstMasteredAttempts;
  }
  const totalAttempts =
    (p.practiceCorrect || 0) +
    (p.practiceIncorrect || 0) +
    (p.mockCorrect || 0) +
    (p.mockIncorrect || 0);
  if ((p.status === 'mastered' || Boolean(p.lastMasteredAt)) && totalAttempts > 0) {
    return totalAttempts;
  }
  return null;
}

/**
 * Classifies how hard it was to master a word so we can reinforce hard-won words more frequently.
 */
export function getMasteryEffortTier(p: WordProgress | undefined | null): MasteryEffortTier {
  if (!p) return 'manual';
  const attempts = getWordAttemptsToMaster(p);
  const wrong = (p.practiceIncorrect || 0) + (p.mockIncorrect || 0);
  const lapses = p.returnedToBox1Count || 0;
  if (attempts === null) return 'manual';
  if (attempts >= 8 || wrong >= 3 || lapses >= 2) return 'hard_won';
  if (attempts >= 5 || wrong >= 1 || lapses >= 1) return 'steady';
  return 'quick';
}

export function getMasteryTierLabel(tier: MasteryEffortTier): string {
  switch (tier) {
    case 'quick':
      return 'Quick';
    case 'steady':
      return 'Steady';
    case 'hard_won':
      return 'Hard-Won';
    default:
      return 'Manual';
  }
}

/**
 * Adaptive review spacing: words that took many attempts or lapsed stay on tighter review cycles
 * even after reaching mastery (Box 4/5).
 */
export function getAdaptiveReviewIntervalDays(
  box: 1 | 2 | 3 | 4 | 5,
  p?: WordProgress | null
): number {
  const base = LEITNER_INTERVAL_DAYS[box] ?? 1;
  if (!p || box <= 3) return base;
  const tier = getMasteryEffortTier(p);
  if (tier === 'hard_won') {
    return Math.max(3, Math.round(base * 0.3)); // Box 4 -> 4d, Box 5 -> 9d
  }
  if (tier === 'steady') {
    return Math.max(5, Math.round(base * 0.6)); // Box 4 -> 8d, Box 5 -> 18d
  }
  return base;
}

/**
 * True when a mastered word should be pulled back into practice for reinforcement — either
 * because its adaptive review window has passed, or because it was hard-won/lapsed and hasn't
 * been tested recently.
 */
export function isMasteredDueForReinforcement(
  p: WordProgress | undefined | null,
  nowIso: string = new Date().toISOString()
): boolean {
  if (!p || p.status !== 'mastered') return false;
  const nowMs = Date.parse(nowIso);
  if (p.nextReviewAt && Date.parse(p.nextReviewAt) <= nowMs) {
    return true;
  }
  const tier = getMasteryEffortTier(p);
  const wrong = (p.practiceIncorrect || 0) + (p.mockIncorrect || 0);
  const lapses = p.returnedToBox1Count || 0;
  if (tier === 'hard_won' || lapses >= 1 || wrong >= 2) {
    const adaptiveDays = getAdaptiveReviewIntervalDays(p.leitnerBox, p);
    const lastTouch = p.lastAttemptedAt || p.lastReviewedAt || p.lastMasteredAt;
    if (!lastTouch) return true;
    const elapsedDays = (nowMs - Date.parse(lastTouch)) / 86400000;
    return elapsedDays >= adaptiveDays;
  }
  return false;
}

/**
 * Higher score = higher urgency to show in practice.
 * Unmastered repeatedly-wrong words always rank at the very top, followed by active learning
 * words, followed by due/hard-won mastered words for active retention.
 */
export function computeWordPriorityScore(
  p: WordProgress | undefined | null,
  nowIso: string = new Date().toISOString()
): number {
  if (!p) return 100; // unseen new word
  const correct = (p.practiceCorrect || 0) + (p.mockCorrect || 0);
  const wrong = (p.practiceIncorrect || 0) + (p.mockIncorrect || 0);
  const total = correct + wrong;
  const lapses = p.returnedToBox1Count || 0;
  const nowMs = Date.parse(nowIso);
  const isDue = Boolean(p.nextReviewAt && Date.parse(p.nextReviewAt) <= nowMs);
  const overdueDays =
    isDue && p.nextReviewAt
      ? Math.min(30, Math.max(0, (nowMs - Date.parse(p.nextReviewAt)) / 86400000))
      : 0;
  const accuracy = total > 0 ? correct / total : 0.5;
  const streak = p.consecutiveCorrect ?? 0;

  if (p.status !== 'mastered') {
    if (wrong > 0 || lapses > 0) {
      return (
        1000 +
        Math.min(10, wrong) * 55 +
        Math.min(6, lapses) * 85 +
        Math.round((1 - accuracy) * 180) +
        (isDue ? 90 + Math.round(overdueDays * 4) : 0) +
        (streak === 0 ? 70 : -Math.min(40, streak * 20))
      );
    }
    if (p.status === 'learning' || Boolean(p.lastStudiedAt)) {
      return 620 + (isDue ? 80 + Math.round(overdueDays * 3) : 0) + (streak === 0 ? 40 : 0);
    }
    return 120;
  }

  // Mastered word: still prioritize if due for reinforcement or hard-won / lapsed
  const tier = getMasteryEffortTier(p);
  const reinforceDue = isMasteredDueForReinforcement(p, nowIso);
  const attempts = getWordAttemptsToMaster(p) ?? 0;
  if (reinforceDue) {
    return (
      480 +
      (tier === 'hard_won' ? 120 : tier === 'steady' ? 55 : 0) +
      Math.min(6, lapses) * 40 +
      Math.min(12, attempts) * 8 +
      Math.round(overdueDays * 5)
    );
  }
  if (tier === 'hard_won' || lapses >= 1) {
    return 360 + Math.min(6, lapses) * 25 + Math.min(12, attempts) * 5;
  }
  if (tier === 'steady' && wrong >= 1) {
    return 190 + Math.min(6, wrong) * 10;
  }
  return 20;
}

const IDB_NAME = 'vocab_offline_db';
const IDB_STORE = 'app_state_store';
const IDB_KEY = 'primary_state';

export function normalizeLoadedState(parsed: Partial<PersistedAppState>): PersistedAppState {
  const fallback = createInitialState();
  const today = getLocalDateKey();
  const parsedSettings = parsed.settings as Partial<AppSettings> | undefined;
  const isMigratedToV3 = Boolean(parsedSettings?.dailyProgressionV3);
  const rawAnchor =
    typeof parsedSettings?.dailyAnchorGroup === 'number' && parsedSettings.dailyAnchorGroup >= 1
      ? Math.round(parsedSettings.dailyAnchorGroup)
      : DEFAULT_DAILY_ANCHOR_GROUP;
  const nextAnchorGroup = isMigratedToV3
    ? rawAnchor
    : Math.max(DEFAULT_DAILY_ANCHOR_GROUP, rawAnchor);
  const anchorChanged = !isMigratedToV3 && nextAnchorGroup !== rawAnchor;

  const rawDailyHistory = parsed.dailyHistory ? { ...parsed.dailyHistory } : {};
  const todayEntry = rawDailyHistory[today];
  if (
    anchorChanged &&
    todayEntry &&
    typeof todayEntry.groupNumber === 'number' &&
    todayEntry.groupNumber !== nextAnchorGroup
  ) {
    delete rawDailyHistory[today];
  }

  return {
    ...fallback,
    ...parsed,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(parsedSettings || {}),
      dailyProgressionV2: true,
      dailyProgressionV3: true,
      dailyAnchorGroup: nextAnchorGroup,
      dailyAnchorDate:
        isMigratedToV3 || !anchorChanged
          ? typeof parsedSettings?.dailyAnchorDate === 'string' && parsedSettings.dailyAnchorDate.length >= 8
            ? parsedSettings.dailyAnchorDate
            : today
          : today,
    },
    categoryStats: {
      ...createEmptyCategoryStats(),
      ...(parsed.categoryStats || {}),
    },
    customWords: Array.isArray(parsed.customWords) ? parsed.customWords : [],
    deletedWordIds: Array.isArray(parsed.deletedWordIds) ? parsed.deletedWordIds : [],
    bookmarkedQBankIds: Array.isArray(parsed.bookmarkedQBankIds) ? parsed.bookmarkedQBankIds : [],
    bookmarkedMentorIds: Array.isArray(parsed.bookmarkedMentorIds) ? parsed.bookmarkedMentorIds : [],
    searchHistory: Array.isArray(parsed.searchHistory) ? parsed.searchHistory : [],
    examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    wordOverrides: parsed.wordOverrides || {},
    progressMap: parsed.progressMap || {},
    dailyHistory: rawDailyHistory,
    activityByDate: parsed.activityByDate || {},
    missedQuestions: parsed.missedQuestions || {},
    defectiveQuestionKeys: Array.isArray(parsed.defectiveQuestionKeys)
      ? parsed.defectiveQuestionKeys
      : [],
  };
}

export function hasLocalStorageState(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

function openOfflineDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveStateToIndexedDB(state: PersistedAppState): Promise<void> {
  const db = await openOfflineDB();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(state, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IndexedDB errors
  } finally {
    db.close();
  }
}

export async function loadStateFromIndexedDB(): Promise<PersistedAppState | null> {
  const db = await openOfflineDB();
  if (!db) return null;
  try {
    return await new Promise<PersistedAppState | null>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(normalizeLoadedState(req.result as Partial<PersistedAppState>));
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  } finally {
    db.close();
  }
}

export function loadPersistedState(): PersistedAppState {
  const fallback = createInitialState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return normalizeLoadedState(parsed);
  } catch {
    return fallback;
  }
}

function buildCompactLocalCopy(state: PersistedAppState): PersistedAppState {
  const compactExams = state.examHistory.map((attempt) => ({
    ...attempt,
    reviews: Array.isArray(attempt.reviews)
      ? attempt.reviews.map(({ explanationDetail: _drop, ...rest }) => rest)
      : [],
  }));
  const compactMissed: PersistedAppState['missedQuestions'] = {};
  if (state.missedQuestions) {
    for (const [k, rec] of Object.entries(state.missedQuestions)) {
      const { explanationDetail: _drop, ...rest } = rec;
      compactMissed[k] = rest;
    }
  }
  return {
    ...state,
    examHistory: compactExams,
    missedQuestions: compactMissed,
  };
}

let pendingVocabState: PersistedAppState | null = null;
let vocabSaveTimer: number | null = null;

export function cancelScheduledVocabSave(): void {
  if (vocabSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(vocabSaveTimer);
    vocabSaveTimer = null;
  }
  pendingVocabState = null;
}

export function savePersistedState(state: PersistedAppState): void {
  if (typeof window === 'undefined') return;
  cancelScheduledVocabSave();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota fallback: strip bulky explanationDetail only from the localStorage mirror;
    // full state is still persisted intact in IndexedDB below.
    try {
      const compact = buildCompactLocalCopy(state);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      try {
        const lean = buildCompactLocalCopy({
          ...state,
          examHistory: state.examHistory.slice(0, 10),
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lean));
      } catch {
        // IndexedDB remains primary backup
      }
    }
  }
  void saveStateToIndexedDB(state);
}

export function flushPersistedState(): void {
  if (vocabSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(vocabSaveTimer);
    vocabSaveTimer = null;
  }
  if (pendingVocabState) {
    const toWrite = pendingVocabState;
    pendingVocabState = null;
    savePersistedState(toWrite);
  }
}

export function scheduleSavePersistedState(state: PersistedAppState, delayMs = 350): void {
  if (typeof window === 'undefined') return;
  pendingVocabState = state;
  if (vocabSaveTimer !== null) {
    window.clearTimeout(vocabSaveTimer);
  }
  vocabSaveTimer = window.setTimeout(() => {
    vocabSaveTimer = null;
    if (pendingVocabState) {
      const toWrite = pendingVocabState;
      pendingVocabState = null;
      savePersistedState(toWrite);
    }
  }, delayMs);
}

export function createDefaultWordProgress(wordId: string): WordProgress {
  return {
    wordId,
    status: 'new',
    bookmarked: false,
    leitnerBox: 1,
    consecutiveCorrect: 0,
    practiceCorrect: 0,
    practiceIncorrect: 0,
    mockCorrect: 0,
    mockIncorrect: 0,
    lastStudiedAt: null,
    lastAttemptedAt: null,
    nextReviewAt: null,
  };
}

export function getWordProgress(
  progressMap: Record<string, WordProgress>,
  wordId: string
): WordProgress {
  const existing = progressMap[wordId];
  if (!existing) return createDefaultWordProgress(wordId);
  const clampedBox = (
    existing.leitnerBox >= 1 && existing.leitnerBox <= 5 ? existing.leitnerBox : 1
  ) as 1 | 2 | 3 | 4 | 5;
  const consecutiveCorrect =
    typeof existing.consecutiveCorrect === 'number'
      ? existing.consecutiveCorrect
      : existing.status === 'mastered'
      ? 3
      : 0;
  if (clampedBox === existing.leitnerBox && typeof existing.consecutiveCorrect === 'number') {
    return existing;
  }
  return {
    ...existing,
    leitnerBox: clampedBox,
    consecutiveCorrect,
  };
}

/**
 * Generates or retrieves today's single-group vocabulary list.
 * Strictly loads words from ONE group only (starting at Day 38 by default,
 * advancing to the next day only once ALL words are studied and >= 12 words are mastered).
 */
export function ensureDailyLearningRecord(
  words: VocabWord[],
  progressMap: Record<string, WordProgress>,
  dailyHistory: Record<string, DailyLearningRecord>,
  _targetCount: number,
  dateKey: string = getLocalDateKey(),
  dailyAnchorGroup: number = DEFAULT_DAILY_ANCHOR_GROUP,
  dailyAnchorDate: string = dateKey
): DailyLearningRecord {
  const maxGroup = words.reduce((acc, w) => Math.max(acc, w.d), 106);
  const activeGroup = computeCurrentDailyGroup(dailyAnchorGroup, dailyAnchorDate, maxGroup, dateKey);

  const groupWords = words
    .filter((w) => w.d === activeGroup)
    .sort((a, b) => a.n - b.n);

  const groupWordIds = groupWords.map((w) => w.id);
  const groupIdSet = new Set(groupWordIds);
  const existing = dailyHistory[dateKey];

  const completedSet = new Set<string>(
    existing ? existing.completedWordIds.filter((id) => groupIdSet.has(id)) : []
  );
  for (const id of groupWordIds) {
    const p = progressMap[id];
    if (p && (p.status !== 'new' || Boolean(p.lastStudiedAt))) {
      completedSet.add(id);
    }
  }
  const mergedCompletedIds = groupWordIds.filter((id) => completedSet.has(id));

  if (
    existing &&
    existing.groupNumber === activeGroup &&
    existing.wordIds.length === groupWordIds.length &&
    existing.wordIds.every((id, idx) => id === groupWordIds[idx]) &&
    existing.completedWordIds.length === mergedCompletedIds.length &&
    existing.completedWordIds.every((id, idx) => id === mergedCompletedIds[idx])
  ) {
    return existing;
  }

  return {
    date: dateKey,
    groupNumber: activeGroup,
    targetCount: groupWordIds.length,
    wordIds: groupWordIds,
    completedWordIds: mergedCompletedIds,
  };
}

export function computeStudyStreak(
  activityByDate: Record<string, DailyActivityStat>,
  dailyHistory: Record<string, DailyLearningRecord>
): number {
  const activeDates = new Set<string>();
  for (const [date, act] of Object.entries(activityByDate)) {
    if (
      act.wordsStudied > 0 ||
      (act.wordsReviewed ?? 0) > 0 ||
      act.questionsAttempted > 0
    ) {
      activeDates.add(date);
    }
  }
  for (const [date, rec] of Object.entries(dailyHistory)) {
    if (rec.completedWordIds.length > 0) {
      activeDates.add(date);
    }
  }

  let streak = 0;
  const cursor = new Date();
  const todayKey = getLocalDateKey(cursor);

  if (!activeDates.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = getLocalDateKey(cursor);
    if (activeDates.has(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseImportedVocabPayload(
  rawText: string,
  startingNumber: number,
  targetGroup: number
): VocabWord[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const items: Array<Record<string, unknown>> = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed.words)
      ? parsed.words
      : [parsed];

    return items
      .map((item, index): VocabWord | null => {
        const w = String(item.w || item.word || '').trim();
        if (!w) return null;
        const m = String(item.m || item.definition || item.meaning || '').trim();
        const s = String(item.s || item.shortMeaning || m.split('/')[0] || 'Imported vocabulary').trim();
        const p = String(item.p || item.pos || item.partOfSpeech || 'Noun').trim();
        const x = String(item.x || item.example || `Example usage of ${w}.`).trim();
        const syRaw = item.sy || item.synonyms;
        const anRaw = item.an || item.antonyms;
        const sy = Array.isArray(syRaw)
          ? syRaw.map((v) => String(v).trim()).filter(Boolean)
          : typeof syRaw === 'string'
          ? syRaw.split(/[;|,]/).map((v) => v.trim()).filter(Boolean)
          : [];
        const an = Array.isArray(anRaw)
          ? anRaw.map((v) => String(v).trim()).filter(Boolean)
          : typeof anRaw === 'string'
          ? anRaw.split(/[;|,]/).map((v) => v.trim()).filter(Boolean)
          : [];
        const r = String(item.r || item.root || '').trim();
        const d = Number(item.d || item.group || targetGroup) || targetGroup;
        const examSource = String(item.examSource || item.es || item.source || 'Imported Collection').trim();
        const n = startingNumber + index;

        return {
          id: `custom-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
          n,
          w,
          p,
          s,
          m: m || s,
          x,
          sy,
          an,
          r,
          k: 0,
          d,
          examSource,
          isCustom: true,
        };
      })
      .filter((x): x is VocabWord => x !== null);
  }

  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];
  const firstCols = parseCsvLine(lines[0]).map((c) => c.toLowerCase());
  const startIdx = firstCols[0] === 'word' || firstCols[0] === 'w' ? 1 : 0;

  const imported: VocabWord[] = [];
  for (let i = startIdx; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const w = (cols[0] || '').trim();
    if (!w) continue;
    const p = (cols[1] || 'Noun').trim();
    const m = (cols[2] || '').trim();
    const x = (cols[3] || `Example sentence with ${w}.`).trim();
    const sy = (cols[4] || '').split(/[;|]/).map((s) => s.trim()).filter(Boolean);
    const an = (cols[5] || '').split(/[;|]/).map((s) => s.trim()).filter(Boolean);
    const d = Number(cols[6]) || targetGroup;

    imported.push({
      id: `custom-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      n: startingNumber + imported.length,
      w,
      p,
      s: m.split(/[.;/]/)[0] || w,
      m: m || `Definition for ${w}`,
      x,
      sy,
      an,
      r: (cols[7] || '').trim(),
      k: 0,
      d,
      examSource: 'CSV Import',
      isCustom: true,
    });
  }

  return imported;
}
