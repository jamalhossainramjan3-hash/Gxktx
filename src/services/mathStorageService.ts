import {
  MATH_CHAPTERS,
  MathChapter,
  MathGeneratedQuestion,
  MathMockAttempt,
  MathPersistedState,
  MathQuestionStats,
  MathWrongRevisionRecord,
} from '../types/math';

const VALID_CHAPTER_SET = new Set<string>(MATH_CHAPTERS.map((c) => c.id));

function normalizeChapter(value: unknown): MathChapter {
  if (typeof value === 'string' && VALID_CHAPTER_SET.has(value)) {
    return value as MathChapter;
  }
  return 'Percentage';
}

export const MATH_STORAGE_KEY = 'mathematics_state_v1';
const MATH_IDB_NAME = 'math_offline_db';
const MATH_IDB_STORE = 'math_state_store';
const MATH_IDB_KEY = 'primary_math_state';

/** Spaced revision intervals in days: 1d -> 3d -> 7d -> 14d */
export const MATH_REVISION_INTERVAL_DAYS: Record<0 | 1 | 2 | 3, number> = {
  0: 1,
  1: 3,
  2: 7,
  3: 14,
};

export function getMathLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToIso(fromDate: Date, days: number): string {
  const copy = new Date(fromDate.getTime());
  copy.setDate(copy.getDate() + days);
  return copy.toISOString();
}

export function createInitialMathState(): MathPersistedState {
  return {
    version: 1,
    questionStats: {},
    bookmarkedIds: [],
    manualImportantIds: [],
    wrongRevisions: {},
    mockHistory: [],
    generatedQuestions: [],
    activityByDate: {},
    settings: {
      immediateExplanation: true,
      showBangla: true,
      defaultMockCount: 25,
      defaultMockDurationMinutes: 25,
      positiveMark: 1,
      negativeMark: 0.25,
    },
    lastPracticedQuestionId: null,
  };
}

export function normalizeMathState(raw: Partial<MathPersistedState> | null | undefined): MathPersistedState {
  const base = createInitialMathState();
  if (!raw || typeof raw !== 'object') return base;

  const normalizedGenerated: MathGeneratedQuestion[] = Array.isArray(raw.generatedQuestions)
    ? raw.generatedQuestions.map((g) => {
        const legacy = g as unknown as Record<string, unknown>;
        const chapter = normalizeChapter(legacy.chapter ?? legacy.generatedChapter ?? legacy.topic);
        return {
          ...g,
          chapter,
          generatedChapter: normalizeChapter(legacy.generatedChapter ?? chapter),
        };
      })
    : [];

  const normalizedMocks: MathMockAttempt[] = Array.isArray(raw.mockHistory)
    ? raw.mockHistory.map((m) => {
        const legacyMock = m as unknown as Record<string, unknown>;
        const rawBreakdown = Array.isArray(legacyMock.chapterBreakdown)
          ? legacyMock.chapterBreakdown
          : Array.isArray(legacyMock.topicBreakdown)
          ? legacyMock.topicBreakdown
          : [];
        const agg = new Map<
          MathChapter,
          { total: number; attempted: number; correct: number; incorrect: number; unanswered: number }
        >();
        for (const item of rawBreakdown) {
          if (!item || typeof item !== 'object') continue;
          const row = item as Record<string, unknown>;
          const ch = normalizeChapter(row.chapter ?? row.topic);
          const cur = agg.get(ch) || { total: 0, attempted: 0, correct: 0, incorrect: 0, unanswered: 0 };
          cur.total += Number(row.total) || 0;
          cur.attempted += Number(row.attempted) || 0;
          cur.correct += Number(row.correct) || 0;
          cur.incorrect += Number(row.incorrect) || 0;
          cur.unanswered += Number(row.unanswered) || 0;
          agg.set(ch, cur);
        }
        const chapterBreakdown = Array.from(agg.entries()).map(([chapter, counts]) => ({
          chapter,
          ...counts,
          accuracyPercent:
            counts.attempted > 0 ? Math.round((counts.correct / counts.attempted) * 1000) / 10 : 0,
        }));
        const reviews = Array.isArray(m.reviews)
          ? m.reviews.map((rev) => {
              const lr = rev as unknown as Record<string, unknown>;
              return {
                ...rev,
                chapter: normalizeChapter(lr.chapter ?? lr.topic),
              };
            })
          : [];
        return {
          ...m,
          chapterBreakdown,
          reviews,
        };
      })
    : [];

  return {
    ...base,
    ...raw,
    version: 1,
    questionStats: raw.questionStats && typeof raw.questionStats === 'object' ? raw.questionStats : {},
    bookmarkedIds: Array.isArray(raw.bookmarkedIds) ? Array.from(new Set(raw.bookmarkedIds)) : [],
    manualImportantIds: Array.isArray(raw.manualImportantIds)
      ? Array.from(new Set(raw.manualImportantIds))
      : [],
    wrongRevisions:
      raw.wrongRevisions && typeof raw.wrongRevisions === 'object' ? raw.wrongRevisions : {},
    mockHistory: normalizedMocks,
    generatedQuestions: normalizedGenerated,
    activityByDate:
      raw.activityByDate && typeof raw.activityByDate === 'object' ? raw.activityByDate : {},
    settings: {
      ...base.settings,
      ...(raw.settings || {}),
    },
    lastPracticedQuestionId:
      typeof raw.lastPracticedQuestionId === 'string' ? raw.lastPracticedQuestionId : null,
  };
}

function openMathOfflineDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(MATH_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(MATH_IDB_STORE)) {
          db.createObjectStore(MATH_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveMathStateToIndexedDB(state: MathPersistedState): Promise<void> {
  const db = await openMathOfflineDB();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(MATH_IDB_STORE, 'readwrite');
      tx.objectStore(MATH_IDB_STORE).put(state, MATH_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IDB errors
  } finally {
    db.close();
  }
}

export async function loadMathStateFromIndexedDB(): Promise<MathPersistedState | null> {
  const db = await openMathOfflineDB();
  if (!db) return null;
  try {
    return await new Promise<MathPersistedState | null>((resolve) => {
      const tx = db.transaction(MATH_IDB_STORE, 'readonly');
      const req = tx.objectStore(MATH_IDB_STORE).get(MATH_IDB_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(normalizeMathState(req.result as Partial<MathPersistedState>));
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

export function loadMathPersistedState(): MathPersistedState {
  const fallback = createInitialMathState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(MATH_STORAGE_KEY);
    if (!raw) return fallback;
    return normalizeMathState(JSON.parse(raw) as Partial<MathPersistedState>);
  } catch {
    return fallback;
  }
}

export function saveMathPersistedState(state: MathPersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MATH_STORAGE_KEY, JSON.stringify(state));
  } catch {
    try {
      const compact: MathPersistedState = {
        ...state,
        mockHistory: state.mockHistory.map((m, idx) =>
          idx < 8 ? m : { ...m, reviews: [] }
        ),
      };
      localStorage.setItem(MATH_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // IndexedDB keeps full state
    }
  }
  void saveMathStateToIndexedDB(state);
}

let pendingMathState: MathPersistedState | null = null;
let mathSaveTimer: number | null = null;

export function flushMathState(): void {
  if (mathSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(mathSaveTimer);
    mathSaveTimer = null;
  }
  if (pendingMathState) {
    const toWrite = pendingMathState;
    pendingMathState = null;
    saveMathPersistedState(toWrite);
  }
}

export function scheduleSaveMathState(state: MathPersistedState, delayMs = 350): void {
  if (typeof window === 'undefined') return;
  pendingMathState = state;
  if (mathSaveTimer !== null) {
    window.clearTimeout(mathSaveTimer);
  }
  mathSaveTimer = window.setTimeout(() => {
    mathSaveTimer = null;
    if (pendingMathState) {
      const toWrite = pendingMathState;
      pendingMathState = null;
      saveMathPersistedState(toWrite);
    }
  }, delayMs);
}

export function getMathQuestionStats(
  statsMap: Record<string, MathQuestionStats>,
  questionId: string
): MathQuestionStats {
  return (
    statsMap[questionId] || {
      questionId,
      attemptedCount: 0,
      correctCount: 0,
      incorrectCount: 0,
      lastSelectedIndex: null,
      lastAttemptedAt: null,
      lastCorrectAt: null,
    }
  );
}

/**
 * Updates spaced-revision record for a question after an attempt.
 * Wrong answer: queues/resets to step 0 (1 day), preserves total wrongCount.
 * Correct answer: advances 1d -> 3d -> 7d -> 14d -> graduated (requires 4 consecutive correct reviews).
 * Never removes a wrong question after just 1 correct answer.
 */
export function applyWrongRevisionOutcome(
  existing: MathWrongRevisionRecord | undefined,
  questionId: string,
  isCorrect: boolean,
  now: Date = new Date()
): MathWrongRevisionRecord | undefined {
  const nowIso = now.toISOString();

  if (!isCorrect) {
    return {
      questionId,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      consecutiveCorrect: 0,
      revisionStep: 0,
      lastWrongAt: nowIso,
      lastReviewedAt: nowIso,
      nextReviewAt: addDaysToIso(now, MATH_REVISION_INTERVAL_DAYS[0]),
      graduated: false,
    };
  }

  if (!existing) {
    return undefined;
  }

  // Already graduated and answered correctly again: stay graduated
  if (existing.graduated) {
    return {
      ...existing,
      lastReviewedAt: nowIso,
    };
  }

  const nextConsecutive = existing.consecutiveCorrect + 1;
  if (existing.revisionStep >= 3) {
    return {
      ...existing,
      consecutiveCorrect: nextConsecutive,
      revisionStep: 4,
      lastReviewedAt: nowIso,
      nextReviewAt: nowIso,
      graduated: true,
    };
  }

  const nextStep = (existing.revisionStep + 1) as 1 | 2 | 3;
  const intervalDays = MATH_REVISION_INTERVAL_DAYS[nextStep];
  return {
    ...existing,
    consecutiveCorrect: nextConsecutive,
    revisionStep: nextStep,
    lastReviewedAt: nowIso,
    nextReviewAt: addDaysToIso(now, intervalDays),
    graduated: false,
  };
}

export function applyMathOutcomeToState(
  prev: MathPersistedState,
  questionId: string,
  selectedIndex: number,
  isCorrect: boolean,
  opts?: { recordActivity?: boolean; now?: Date }
): MathPersistedState {
  const now = opts?.now ?? new Date();
  const nowIso = now.toISOString();
  const dateKey = getMathLocalDateKey(now);

  const curStat = getMathQuestionStats(prev.questionStats, questionId);
  const nextStat: MathQuestionStats = {
    questionId,
    attemptedCount: curStat.attemptedCount + 1,
    correctCount: curStat.correctCount + (isCorrect ? 1 : 0),
    incorrectCount: curStat.incorrectCount + (isCorrect ? 0 : 1),
    lastSelectedIndex: selectedIndex,
    lastAttemptedAt: nowIso,
    lastCorrectAt: isCorrect ? nowIso : curStat.lastCorrectAt,
  };

  const nextRevisions = { ...prev.wrongRevisions };
  const updatedRev = applyWrongRevisionOutcome(nextRevisions[questionId], questionId, isCorrect, now);
  if (updatedRev) {
    nextRevisions[questionId] = updatedRev;
  }

  const nextActivity = { ...prev.activityByDate };
  if (opts?.recordActivity !== false) {
    const dayStat = nextActivity[dateKey] || {
      date: dateKey,
      attempted: 0,
      correct: 0,
      incorrect: 0,
      examsCompleted: 0,
    };
    nextActivity[dateKey] = {
      ...dayStat,
      attempted: dayStat.attempted + 1,
      correct: dayStat.correct + (isCorrect ? 1 : 0),
      incorrect: dayStat.incorrect + (isCorrect ? 0 : 1),
    };
  }

  return {
    ...prev,
    questionStats: {
      ...prev.questionStats,
      [questionId]: nextStat,
    },
    wrongRevisions: nextRevisions,
    activityByDate: nextActivity,
    lastPracticedQuestionId: questionId,
  };
}

export function recordMockExamIntoMathState(
  prev: MathPersistedState,
  attempt: MathMockAttempt,
  now: Date = new Date()
): MathPersistedState {
  let next = prev;
  // Unanswered questions are NEVER counted as incorrect and NEVER added to wrongRevisions!
  for (const rev of attempt.reviews) {
    if (rev.isUnanswered || rev.selectedIndex === null || rev.correctIndex === null) {
      continue;
    }
    next = applyMathOutcomeToState(next, rev.questionId, rev.selectedIndex, rev.isCorrect, {
      recordActivity: true,
      now,
    });
  }

  const dateKey = getMathLocalDateKey(now);
  const dayStat = next.activityByDate[dateKey] || {
    date: dateKey,
    attempted: 0,
    correct: 0,
    incorrect: 0,
    examsCompleted: 0,
  };

  return {
    ...next,
    mockHistory: [attempt, ...next.mockHistory].slice(0, 120),
    activityByDate: {
      ...next.activityByDate,
      [dateKey]: {
        ...dayStat,
        examsCompleted: dayStat.examsCompleted + 1,
      },
    },
  };
}

export function exportMathBackupJson(state: MathPersistedState): string {
  return JSON.stringify(
    {
      module: 'mathematics',
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function parseMathBackupJson(rawText: string): {
  ok: boolean;
  state?: MathPersistedState;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawText) as { module?: string; state?: Partial<MathPersistedState> } & Partial<MathPersistedState>;
    const candidate = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
    if (parsed.module && parsed.module !== 'mathematics') {
      return { ok: false, error: 'This backup belongs to another module, not Mathematics.' };
    }
    if (
      !candidate ||
      typeof candidate !== 'object' ||
      (!('questionStats' in candidate) && !('mockHistory' in candidate) && !('generatedQuestions' in candidate))
    ) {
      return { ok: false, error: 'Unrecognized Mathematics backup format.' };
    }
    return { ok: true, state: normalizeMathState(candidate) };
  } catch {
    return { ok: false, error: 'Invalid JSON file.' };
  }
}

export function mergeGeneratedQuestionsUnique(
  existing: MathGeneratedQuestion[],
  incoming: MathGeneratedQuestion[],
  existingPromptHashes: Set<string>
): MathGeneratedQuestion[] {
  const out = [...existing];
  for (const item of incoming) {
    const key = normalizePromptSignature(item.questionEn || item.questionBn || '');
    if (!key || existingPromptHashes.has(key)) continue;
    existingPromptHashes.add(key);
    out.unshift(item);
  }
  return out;
}

export function normalizePromptSignature(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\s\u00A0]+/g, ' ')
    .replace(/[^a-z0-9\u0980-\u09ff.%+\-*/= ]/g, '')
    .trim();
}
