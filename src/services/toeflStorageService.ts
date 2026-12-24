import {
  ToeflMockAttempt,
  ToeflPersistedState,
  ToeflQuestionStat,
} from '../types/toefl';

export const TOEFL_STORAGE_KEY = 'tg-v3';
const TOEFL_IDB_NAME = 'toefl_offline_db';
const TOEFL_IDB_STORE = 'toefl_state_store';
const TOEFL_IDB_KEY = 'primary_toefl_state';

/** Leitner spaced revision intervals in days for boxes 1..5 */
export const TOEFL_BOX_INTERVAL_DAYS: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 0,
  2: 1,
  3: 3,
  4: 7,
  5: 14,
};

export function getToeflLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialToeflState(): ToeflPersistedState {
  return {
    v: 3,
    a: {},
    h: [],
    ex: [],
    wr: {},
    bm: {},
    nt: {},
    act: {},
    dk: 0,
    rv: { n: 0, c: 0 },
    pr: { n: 0, c: 0 },
    cfg: {
      defaultPracticeCount: 20,
      defaultMockCount: 40,
      defaultMockDurationMinutes: 25,
      positiveMark: 1,
      negativeMark: 0,
      shuffleQuestions: true,
      soundEnabled: false,
    },
  };
}

function normalizeBox(val: unknown): 1 | 2 | 3 | 4 | 5 {
  const n = Number(val);
  if (n >= 5) return 5;
  if (n === 4) return 4;
  if (n === 3) return 3;
  if (n === 2) return 2;
  return 1;
}

export function normalizeToeflState(
  raw: Partial<ToeflPersistedState> | null | undefined
): ToeflPersistedState {
  const base = createInitialToeflState();
  if (!raw || typeof raw !== 'object') return base;

  const cleanStats: Record<string, ToeflQuestionStat> = {};
  if (raw.a && typeof raw.a === 'object') {
    for (const [id, entry] of Object.entries(raw.a)) {
      if (!entry || typeof entry !== 'object') continue;
      const e = entry as Partial<ToeflQuestionStat>;
      const box = normalizeBox(e.b);
      cleanStats[id] = {
        n: Math.max(0, Number(e.n) || 0),
        c: Math.max(0, Number(e.c) || 0),
        s: Math.max(0, Number(e.s) || 0),
        b: box,
        d: Number(e.d) || 0,
        w: e.w ? 1 : 0,
        rb: Math.max(0, Number(e.rb) || 0),
        t: typeof e.t === 'string' ? e.t : undefined,
        la: typeof e.la === 'number' ? e.la : null,
        laAt: typeof e.laAt === 'number' ? e.laAt : undefined,
        lw: typeof e.lw === 'number' ? e.lw : undefined,
        wc: typeof e.wc === 'number' ? Math.max(0, e.wc) : e.w ? 1 : 0,
        em: e.em === 1 || box >= 4 ? 1 : 0,
      };
    }
  }

  const cleanBookmarks: Record<string, 1> = {};
  if (raw.bm && typeof raw.bm === 'object') {
    for (const [key, val] of Object.entries(raw.bm)) {
      if (val) cleanBookmarks[key] = 1;
    }
  }

  const cleanWrong: Record<string, number> = {};
  if (raw.wr && typeof raw.wr === 'object') {
    for (const [key, val] of Object.entries(raw.wr)) {
      const ts = Number(val);
      if (ts > 0) cleanWrong[key] = ts;
    }
  }

  const cleanNotes: Record<string, string> = {};
  if (raw.nt && typeof raw.nt === 'object') {
    for (const [key, val] of Object.entries(raw.nt)) {
      if (typeof val === 'string' && val.trim().length > 0) {
        cleanNotes[key] = val;
      }
    }
  }

  const cleanAct: Record<string, { n: number; c: number; ex?: number }> = {};
  if (raw.act && typeof raw.act === 'object') {
    for (const [dateKey, val] of Object.entries(raw.act)) {
      if (!val || typeof val !== 'object') continue;
      cleanAct[dateKey] = {
        n: Math.max(0, Number(val.n) || 0),
        c: Math.max(0, Number(val.c) || 0),
        ex: val.ex ? Math.max(0, Number(val.ex)) : undefined,
      };
    }
  }

  const cleanExams: ToeflMockAttempt[] = Array.isArray(raw.ex)
    ? raw.ex.slice(0, 120).map((item, idx) => {
        const legacy = item as unknown as Record<string, unknown>;
        const n = Math.max(1, Number(legacy.n) || 1);
        const c = Math.max(0, Number(legacy.c) || 0);
        const revRaw = Array.isArray(legacy.rev) ? legacy.rev : [];
        const skippedCount =
          typeof legacy.sk === 'number'
            ? legacy.sk
            : revRaw.filter((r) => {
                const rr = r as Record<string, unknown>;
                return rr?.sel === null || rr?.sel === undefined;
              }).length;
        const wrongCount =
          typeof legacy.w === 'number'
            ? legacy.w
            : Math.max(0, n - c - skippedCount);
        const attempted = Math.max(0, n - skippedCount);
        return {
          id: typeof legacy.id === 'string' ? legacy.id : `tg-mock-${legacy.d || idx}`,
          d: Number(legacy.d) || Date.now(),
          t: typeof legacy.t === 'string' ? legacy.t : 'Mock Exam',
          n,
          c,
          w: wrongCount,
          sk: skippedCount,
          sec: Math.max(0, Number(legacy.sec) || 0),
          durMin: Math.max(1, Number(legacy.durMin) || 25),
          posMark: typeof legacy.posMark === 'number' ? legacy.posMark : 1,
          negMark: typeof legacy.negMark === 'number' ? legacy.negMark : 0,
          netMarks:
            typeof legacy.netMarks === 'number' ? legacy.netMarks : c,
          maxMarks:
            typeof legacy.maxMarks === 'number' ? legacy.maxMarks : n,
          acc:
            typeof legacy.acc === 'number'
              ? legacy.acc
              : attempted > 0
              ? Math.round((c / attempted) * 100)
              : 0,
          lessonIds: Array.isArray(legacy.lessonIds)
            ? (legacy.lessonIds as string[])
            : [],
          rev: revRaw.map((r) => {
            const rr = r as Record<string, unknown>;
            const sel =
              typeof rr.sel === 'number' ? rr.sel : null;
            const ans = typeof rr.ans === 'number' ? rr.ans : 0;
            const skipped = sel === null;
            return {
              id: String(rr.id || ''),
              prompt: String(rr.prompt || ''),
              weMarkup: typeof rr.weMarkup === 'string' ? rr.weMarkup : undefined,
              options: Array.isArray(rr.options) ? (rr.options as string[]) : [],
              sel,
              ans,
              ok: !skipped && (typeof rr.ok === 'boolean' ? rr.ok : sel === ans),
              skipped,
              flagged: Boolean(rr.flagged),
              lessonId: String(rr.lessonId || ''),
              subLessonCode: String(rr.subLessonCode || ''),
              subtopic: String(rr.subtopic || ''),
              difficulty: (rr.difficulty as 'Easy' | 'Medium' | 'Hard') || 'Medium',
              correctSentence: String(rr.correctSentence || ''),
              explanation: String(rr.explanation || ''),
            };
          }),
        };
      })
    : [];

  return {
    v: 3,
    a: cleanStats,
    h: Array.isArray(raw.h) ? raw.h.slice(0, 200) : [],
    ex: cleanExams,
    wr: cleanWrong,
    bm: cleanBookmarks,
    nt: cleanNotes,
    act: cleanAct,
    dk: raw.dk ? 1 : 0,
    rv: {
      n: Math.max(0, Number(raw.rv?.n) || 0),
      c: Math.max(0, Number(raw.rv?.c) || 0),
    },
    pr: {
      n: Math.max(0, Number(raw.pr?.n) || 0),
      c: Math.max(0, Number(raw.pr?.c) || 0),
    },
    cfg: {
      ...base.cfg,
      ...(raw.cfg || {}),
    },
  };
}

function openToeflOfflineDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(TOEFL_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(TOEFL_IDB_STORE)) {
          db.createObjectStore(TOEFL_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveToeflStateToIndexedDB(state: ToeflPersistedState): Promise<void> {
  const db = await openToeflOfflineDB();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(TOEFL_IDB_STORE, 'readwrite');
      tx.objectStore(TOEFL_IDB_STORE).put(state, TOEFL_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IDB errors
  } finally {
    db.close();
  }
}

export async function loadToeflStateFromIndexedDB(): Promise<ToeflPersistedState | null> {
  const db = await openToeflOfflineDB();
  if (!db) return null;
  try {
    return await new Promise<ToeflPersistedState | null>((resolve) => {
      const tx = db.transaction(TOEFL_IDB_STORE, 'readonly');
      const req = tx.objectStore(TOEFL_IDB_STORE).get(TOEFL_IDB_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(normalizeToeflState(req.result as Partial<ToeflPersistedState>));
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

export function loadToeflPersistedState(): ToeflPersistedState {
  const fallback = createInitialToeflState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(TOEFL_STORAGE_KEY);
    if (!raw) return fallback;
    return normalizeToeflState(JSON.parse(raw) as Partial<ToeflPersistedState>);
  } catch {
    return fallback;
  }
}

export function saveToeflPersistedState(state: ToeflPersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(TOEFL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    try {
      const compact: ToeflPersistedState = {
        ...state,
        ex: state.ex.map((attempt, idx) => (idx < 8 ? attempt : { ...attempt, rev: [] })),
      };
      localStorage.setItem(TOEFL_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // IndexedDB keeps full state
    }
  }
  void saveToeflStateToIndexedDB(state);
}

let pendingToeflState: ToeflPersistedState | null = null;
let toeflSaveTimer: number | null = null;

export function flushToeflState(): void {
  if (toeflSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(toeflSaveTimer);
    toeflSaveTimer = null;
  }
  if (pendingToeflState) {
    const toWrite = pendingToeflState;
    pendingToeflState = null;
    saveToeflPersistedState(toWrite);
  }
}

export function scheduleSaveToeflState(state: ToeflPersistedState, delayMs = 350): void {
  if (typeof window === 'undefined') return;
  pendingToeflState = state;
  if (toeflSaveTimer !== null) {
    window.clearTimeout(toeflSaveTimer);
  }
  toeflSaveTimer = window.setTimeout(() => {
    toeflSaveTimer = null;
    if (pendingToeflState) {
      const toWrite = pendingToeflState;
      pendingToeflState = null;
      saveToeflPersistedState(toWrite);
    }
  }, delayMs);
}

/**
 * Updates per-question Leitner box & wrong queue (1/3/7/14d spacing).
 * Wrong answer: resets to Box 1, adds/keeps in `wr`, increments `rb` on repeat misses if previously advanced.
 * Correct answer: promotes Box 1 -> 2 (1d) -> 3 (3d) -> 4 (7d) -> 5 (14d). Once Box >= 5, resolves `w: 0` & removes from `wr` while setting `em: 1`.
 */
export function applyToeflOutcomeToState(
  prev: ToeflPersistedState,
  questionId: string,
  selectedIndex: number,
  isCorrect: boolean,
  opts?: {
    source?: 'practice' | 'revision' | 'mock';
    category?: string;
    now?: Date;
  }
): ToeflPersistedState {
  const now = opts?.now ?? new Date();
  const nowMs = now.getTime();
  const dateKey = getToeflLocalDateKey(now);

  const cur: ToeflQuestionStat = prev.a[questionId] || {
    n: 0,
    c: 0,
    s: 0,
    b: 1,
    d: 0,
    w: 0,
    rb: 0,
    t: opts?.category,
    la: null,
    wc: 0,
    em: 0,
  };

  const nextWr = { ...prev.wr };
  let nextBox: 1 | 2 | 3 | 4 | 5 = cur.b;
  let nextDue = cur.d;
  let nextWeak: 0 | 1 = cur.w;
  let nextRb = cur.rb;
  let nextStreak = cur.s;
  let nextWrongCount = cur.wc ?? 0;
  let nextLastWrong = cur.lw;
  let nextEverMastered: 0 | 1 = cur.em ?? 0;

  if (isCorrect) {
    nextStreak = cur.s + 1;
    if (cur.w === 1) {
      // Reviewing a wrong question advances through Boxes 2 (1d) -> 3 (3d) -> 4 (7d) -> 5 (14d)
      const promoted = Math.min(5, cur.b + 1) as 1 | 2 | 3 | 4 | 5;
      nextBox = promoted;
      const days = TOEFL_BOX_INTERVAL_DAYS[promoted];
      nextDue = nowMs + days * 86400000;
      if (promoted >= 5) {
        nextWeak = 0;
        nextEverMastered = 1;
        delete nextWr[questionId];
      } else {
        nextWeak = 1;
        if (!(questionId in nextWr)) nextWr[questionId] = cur.lw || nowMs;
      }
    } else {
      const promoted = Math.min(5, cur.b + 1) as 1 | 2 | 3 | 4 | 5;
      nextBox = promoted;
      const days = TOEFL_BOX_INTERVAL_DAYS[promoted];
      nextDue = nowMs + days * 86400000;
      nextWeak = 0;
      if (promoted >= 4) nextEverMastered = 1;
    }
  } else {
    if (cur.b > 1 || cur.em === 1 || cur.s > 0) {
      nextRb += 1;
    }
    nextStreak = 0;
    nextBox = 1;
    nextDue = nowMs + 86400000; // 1 day interval for first scheduled wrong revision (also immediately available in wrong queue)
    nextWeak = 1;
    nextWrongCount += 1;
    nextLastWrong = nowMs;
    nextWr[questionId] = nowMs;
  }

  const nextStat: ToeflQuestionStat = {
    ...cur,
    n: cur.n + 1,
    c: cur.c + (isCorrect ? 1 : 0),
    s: nextStreak,
    b: nextBox,
    d: nextDue,
    w: nextWeak,
    rb: nextRb,
    t: cur.t || opts?.category,
    la: selectedIndex,
    laAt: nowMs,
    lw: nextLastWrong,
    wc: nextWrongCount,
    em: nextEverMastered,
  };

  const curDay = prev.act[dateKey] || { n: 0, c: 0 };
  const source = opts?.source ?? 'practice';

  return {
    ...prev,
    a: {
      ...prev.a,
      [questionId]: nextStat,
    },
    wr: nextWr,
    act: {
      ...prev.act,
      [dateKey]: {
        ...curDay,
        n: curDay.n + 1,
        c: curDay.c + (isCorrect ? 1 : 0),
      },
    },
    pr:
      source === 'practice'
        ? { n: prev.pr.n + 1, c: prev.pr.c + (isCorrect ? 1 : 0) }
        : prev.pr,
    rv:
      source === 'revision'
        ? { n: prev.rv.n + 1, c: prev.rv.c + (isCorrect ? 1 : 0) }
        : prev.rv,
  };
}

export function recordToeflMockIntoState(
  prev: ToeflPersistedState,
  attempt: ToeflMockAttempt,
  now: Date = new Date()
): ToeflPersistedState {
  let next = prev;

  // Critical invariant: unanswered / skipped questions are NEVER recorded as wrong and NEVER added to wrong queue!
  for (const item of attempt.rev) {
    if (item.skipped || item.sel === null) {
      continue;
    }
    next = applyToeflOutcomeToState(next, item.id, item.sel, item.ok, {
      source: 'mock',
      now,
    });
  }

  const dateKey = getToeflLocalDateKey(now);
  const curDay = next.act[dateKey] || { n: 0, c: 0, ex: 0 };

  return {
    ...next,
    ex: [attempt, ...next.ex].slice(0, 120),
    act: {
      ...next.act,
      [dateKey]: {
        ...curDay,
        ex: (curDay.ex ?? 0) + 1,
      },
    },
  };
}

export function exportToeflBackupJson(state: ToeflPersistedState): string {
  return JSON.stringify(
    {
      module: 'toefl_grammar',
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function parseToeflBackupJson(rawText: string): {
  ok: boolean;
  state?: ToeflPersistedState;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawText) as {
      module?: string;
      state?: Partial<ToeflPersistedState>;
    } & Partial<ToeflPersistedState>;

    if (parsed.module && parsed.module !== 'toefl_grammar') {
      return {
        ok: false,
        error: 'This backup belongs to another module, not TOEFL Grammar.',
      };
    }

    const candidate =
      parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;

    if (
      !candidate ||
      typeof candidate !== 'object' ||
      (!('a' in candidate) && !('ex' in candidate) && !('wr' in candidate) && !('bm' in candidate))
    ) {
      return {
        ok: false,
        error: 'Unrecognized TOEFL Grammar backup format.',
      };
    }

    return {
      ok: true,
      state: normalizeToeflState(candidate),
    };
  } catch {
    return { ok: false, error: 'Invalid JSON file.' };
  }
}
