import { PersistedAppState, PracticeCategory, SpeechAccent, TextSizeScale, ThemeMode, WordProgress } from '../types';
import { MathPersistedState } from '../types/math';
import { ToeflPersistedState } from '../types/toefl';
import type { UserState as BanglaUserState } from '../bangla/types/bank';
import {
  STORAGE_KEY as BANGLA_STORAGE_KEY,
  createDefaultUserState as createDefaultBanglaState,
  loadUserState as loadBanglaUserState,
  parseBackupPayload as parseBanglaBackupPayload,
  saveUserState as saveBanglaUserState,
} from '../bangla/lib/localStore';
import {
  BOOK_PROGRESS_KEY as BANGLA_BOOK_STORAGE_KEY,
  loadBookProgress as loadBanglaBookProgress,
  normalizeBookProgress as normalizeBanglaBookProgress,
  saveBookProgress as saveBanglaBookProgress,
  type BookProgressState as BanglaBookProgressState,
} from '../bangla/types/book';
import {
  MATH_STORAGE_KEY,
  createInitialMathState,
  flushMathState,
  loadMathPersistedState,
  loadMathStateFromIndexedDB,
  normalizeMathState,
  saveMathPersistedState,
  saveMathStateToIndexedDB,
} from './mathStorageService';
import {
  TOEFL_STORAGE_KEY,
  createInitialToeflState,
  flushToeflState,
  loadToeflPersistedState,
  loadToeflStateFromIndexedDB,
  normalizeToeflState,
  saveToeflPersistedState,
  saveToeflStateToIndexedDB,
} from './toeflStorageService';
import {
  DEFAULT_DAILY_ANCHOR_GROUP,
  STORAGE_KEY,
  createInitialState,
  flushPersistedState,
  getLocalDateKey,
  hasLocalStorageState,
  loadPersistedState,
  loadStateFromIndexedDB,
  normalizeLoadedState,
  savePersistedState,
  saveStateToIndexedDB,
} from './vocabStateStorage';

export const EMBEDDED_VOCAB_SEED_KEY = 'iba_embedded_vocab_seeded_v2';
export const APP_PREFS_STORAGE_KEY = 'iba_app_prefs_v1';
export const BACKUP_UPDATED_EVENT = 'iba-backup-state-updated';

const hadStoredPrefsAtBoot: boolean = (() => {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(localStorage.getItem(APP_PREFS_STORAGE_KEY));
  } catch {
    return false;
  }
})();

let inFlightVocabSeed: Promise<PersistedAppState | null> | null = null;

export interface AppPreferencesSnapshot {
  theme: ThemeMode;
  textSize: TextSizeScale;
  soundEnabled: boolean;
  speechAccent: SpeechAccent;
}

export interface TotalBackupPayloadV3 {
  format: 'iba-total-backup';
  version: 3;
  app: 'IBA';
  exportedAt: string;
  preferences?: AppPreferencesSnapshot;
  vocab?: PersistedAppState;
  math?: MathPersistedState;
  toefl?: ToeflPersistedState;
  bangla?: BanglaUserState;
  banglaBook?: BanglaBookProgressState;
}

export type BackupModuleKey = 'vocab' | 'math' | 'toefl' | 'bangla';

export interface BackupModuleStats {
  vocabTracked: number;
  vocabMastered: number;
  vocabExams: number;
  vocabDay: number;
  mathAttempted: number;
  mathMocks: number;
  toeflAttempted: number;
  toeflMocks: number;
  banglaTracked: number;
  banglaMastered: number;
  banglaMocks: number;
  banglaBookRead: number;
  banglaBookBookmarks: number;
}

export interface InspectedBackup {
  ok: boolean;
  kind?: 'total_v3' | 'vocab_v2' | 'math_only' | 'toefl_only' | 'bangla_only';
  label?: string;
  modules: BackupModuleKey[];
  summary: string;
  error?: string;
  raw?: unknown;
}

export function hasMeaningfulVocabData(state: PersistedAppState | null): boolean {
  if (!state) return false;
  if (Object.keys(state.progressMap || {}).length > 0) return true;
  if ((state.customWords || []).length > 0) return true;
  if ((state.examHistory || []).length > 0) return true;
  if (Object.keys(state.missedQuestions || {}).length > 0) return true;
  return Object.values(state.dailyHistory || {}).some(
    (rec) => Array.isArray(rec?.completedWordIds) && rec.completedWordIds.length > 0
  );
}

function progressTotalAttempts(p: WordProgress): number {
  return (
    (p.practiceCorrect || 0) +
    (p.practiceIncorrect || 0) +
    (p.mockCorrect || 0) +
    (p.mockIncorrect || 0)
  );
}

function progressLatestTimestamp(p: WordProgress): number {
  const candidates = [p.lastAttemptedAt, p.lastReviewedAt, p.lastMasteredAt, p.lastStudiedAt];
  let best = 0;
  for (const iso of candidates) {
    if (!iso) continue;
    const ms = Date.parse(iso);
    if (Number.isFinite(ms) && ms > best) best = ms;
  }
  return best;
}

/**
 * Losslessly merges the embedded 495-word backup with any existing local/IndexedDB
 * Vocabulary state so newer words, exams, or bookmarks are never dropped while ensuring
 * all 495 saved backup words are present and the active day is at least Day 38.
 */
function mergeVocabStates(
  embedded: PersistedAppState,
  existing: PersistedAppState
): PersistedAppState {
  const today = getLocalDateKey();

  const mergedProgress: Record<string, WordProgress> = { ...embedded.progressMap };
  for (const [id, cur] of Object.entries(existing.progressMap || {})) {
    const base = mergedProgress[id];
    if (!base) {
      mergedProgress[id] = cur;
      continue;
    }
    const curAtt = progressTotalAttempts(cur);
    const baseAtt = progressTotalAttempts(base);
    const curTs = progressLatestTimestamp(cur);
    const baseTs = progressLatestTimestamp(base);
    const pickCur =
      curAtt > baseAtt ||
      (curAtt === baseAtt && curTs > baseTs) ||
      (curAtt === baseAtt && curTs === baseTs && base.status === 'new' && cur.status !== 'new');
    const winner = pickCur ? cur : base;
    const loser = pickCur ? base : cur;
    mergedProgress[id] = {
      ...loser,
      ...winner,
      bookmarked: Boolean(base.bookmarked || cur.bookmarked),
    };
  }

  const customWords = [...(embedded.customWords || [])];
  const seenCustomIds = new Set(customWords.map((w) => w.id));
  const seenCustomLower = new Set(customWords.map((w) => w.w.trim().toLowerCase()));
  for (const cw of existing.customWords || []) {
    const lower = cw.w.trim().toLowerCase();
    if (seenCustomIds.has(cw.id) || seenCustomLower.has(lower)) continue;
    seenCustomIds.add(cw.id);
    seenCustomLower.add(lower);
    customWords.push(cw);
  }

  const examById = new Map((embedded.examHistory || []).map((ex) => [ex.id, ex]));
  for (const ex of existing.examHistory || []) {
    if (ex?.id && !examById.has(ex.id)) {
      examById.set(ex.id, ex);
    }
  }
  const examHistory = Array.from(examById.values()).sort((a, b) =>
    String(b.completedAt || '').localeCompare(String(a.completedAt || ''))
  );

  const missedQuestions = {
    ...(embedded.missedQuestions || {}),
    ...(existing.missedQuestions || {}),
  };
  for (const [k, rec] of Object.entries(missedQuestions)) {
    if (rec?.wordId && mergedProgress[rec.wordId]?.status === 'mastered') {
      delete missedQuestions[k];
    }
  }

  const nextAnchor = Math.max(
    DEFAULT_DAILY_ANCHOR_GROUP,
    existing.settings?.dailyAnchorGroup || DEFAULT_DAILY_ANCHOR_GROUP
  );

  const dailyHistory = { ...(embedded.dailyHistory || {}) };
  for (const [date, rec] of Object.entries(existing.dailyHistory || {})) {
    if (!rec) continue;
    const prev = dailyHistory[date];
    const recDone = Array.isArray(rec.completedWordIds) ? rec.completedWordIds.length : 0;
    const prevDone = Array.isArray(prev?.completedWordIds) ? prev.completedWordIds.length : 0;
    if (!prev) {
      if (recDone > 0 || (date === today && rec.groupNumber === nextAnchor)) {
        dailyHistory[date] = rec;
      }
    } else if (recDone > prevDone) {
      dailyHistory[date] = rec;
    }
  }
  if (dailyHistory[today] && dailyHistory[today].groupNumber !== nextAnchor) {
    delete dailyHistory[today];
  }
  if (dailyHistory['2026-12-18'] && dailyHistory['2026-12-18'].groupNumber !== nextAnchor) {
    delete dailyHistory['2026-12-18'];
  }

  const activityByDate = { ...(embedded.activityByDate || {}) };
  for (const [date, act] of Object.entries(existing.activityByDate || {})) {
    const prev = activityByDate[date];
    if (!prev) {
      activityByDate[date] = act;
    } else {
      const curScore = (act.questionsAttempted || 0) + (act.wordsStudied || 0);
      const prevScore = (prev.questionsAttempted || 0) + (prev.wordsStudied || 0);
      if (curScore > prevScore) {
        activityByDate[date] = act;
      }
    }
  }

  const categoryStats = { ...embedded.categoryStats };
  for (const cat of Object.keys(existing.categoryStats || {}) as PracticeCategory[]) {
    const cur = existing.categoryStats[cat];
    const prev = categoryStats[cat];
    if (!prev || (cur && (cur.attempted || 0) > (prev.attempted || 0))) {
      categoryStats[cat] = cur;
    }
  }

  const dedupeStrings = (a: string[] = [], b: string[] = []) => Array.from(new Set([...a, ...b]));
  const lastResume = (() => {
    const a = embedded.lastResume;
    const b = existing.lastResume;
    if (!a) return b;
    if (!b) return a;
    return Date.parse(b.updatedAt || '') > Date.parse(a.updatedAt || '') ? b : a;
  })();

  return normalizeLoadedState({
    ...embedded,
    customWords,
    wordOverrides: { ...(embedded.wordOverrides || {}), ...(existing.wordOverrides || {}) },
    deletedWordIds: dedupeStrings(embedded.deletedWordIds, existing.deletedWordIds).filter(
      (id) => !mergedProgress[id]
    ),
    progressMap: mergedProgress,
    bookmarkedQBankIds: dedupeStrings(embedded.bookmarkedQBankIds, existing.bookmarkedQBankIds),
    bookmarkedMentorIds: dedupeStrings(embedded.bookmarkedMentorIds, existing.bookmarkedMentorIds),
    searchHistory: dedupeStrings(existing.searchHistory, embedded.searchHistory).slice(0, 16),
    dailyHistory,
    activityByDate,
    categoryStats,
    examHistory,
    missedQuestions,
    defectiveQuestionKeys: dedupeStrings(
      embedded.defectiveQuestionKeys,
      existing.defectiveQuestionKeys
    ),
    settings: {
      ...embedded.settings,
      ...existing.settings,
      dailyAnchorGroup: nextAnchor,
      dailyAnchorDate: today,
      dailyProgressionV2: true,
      dailyProgressionV3: true,
    },
    lastResume,
  });
}

function dispatchBackupUpdated(modules: Array<BackupModuleKey | 'prefs'>) {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(BACKUP_UPDATED_EVENT, { detail: { modules } }));
  } catch {
    // Ignore event dispatch errors
  }
}

export function readStoredPreferences(): AppPreferencesSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(APP_PREFS_STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<AppPreferencesSnapshot>;
    return {
      theme: p.theme === 'light' || p.theme === 'dark' || p.theme === 'system' ? p.theme : 'system',
      textSize: p.textSize === 'compact' || p.textSize === 'standard' || p.textSize === 'large' ? p.textSize : 'standard',
      soundEnabled: typeof p.soundEnabled === 'boolean' ? p.soundEnabled : true,
      speechAccent: p.speechAccent === 'UK' ? 'UK' : 'US',
    };
  } catch {
    return null;
  }
}

function writeStoredPreferences(prefs: AppPreferencesSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(APP_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    localStorage.setItem('iba_vocab_muted', JSON.stringify(!prefs.soundEnabled));
  } catch {
    // Ignore quota errors
  }
}

async function loadEmbeddedVocabState(): Promise<PersistedAppState> {
  const mod = await import('../data/embeddedVocabBackup.json');
  const raw = (mod.default ?? mod) as unknown as Partial<PersistedAppState>;
  const today = getLocalDateKey();
  const dailyHistory = { ...(raw.dailyHistory || {}) };
  if (dailyHistory[today] && dailyHistory[today].groupNumber !== DEFAULT_DAILY_ANCHOR_GROUP) {
    delete dailyHistory[today];
  }
  if (dailyHistory['2026-12-18'] && dailyHistory['2026-12-18'].groupNumber !== DEFAULT_DAILY_ANCHOR_GROUP) {
    delete dailyHistory['2026-12-18'];
  }
  return normalizeLoadedState({
    ...raw,
    dailyHistory,
    settings: {
      ...createInitialState().settings,
      ...(raw.settings || {}),
      dailyAnchorGroup: DEFAULT_DAILY_ANCHOR_GROUP,
      dailyAnchorDate: today,
      dailyProgressionV2: true,
      dailyProgressionV3: true,
    },
  });
}

function pickRicherVocabState(
  a: PersistedAppState | null,
  b: PersistedAppState | null
): PersistedAppState | null {
  if (!a) return b;
  if (!b) return a;
  const score = (s: PersistedAppState) =>
    Object.keys(s.progressMap || {}).length + (s.examHistory || []).length * 10;
  return score(a) >= score(b) ? a : b;
}

export function needsVocabBackupSync(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(EMBEDDED_VOCAB_SEED_KEY) !== '1' || !hasLocalStorageState();
  } catch {
    return false;
  }
}

/**
 * Ensures the user's embedded 495-word Vocabulary backup (Day 38) is applied once on
 * fresh installs and losslessly merged once for browsers upgrading from earlier v1/Day-17
 * storage. Returning users on v2 fast-path immediately without touching IndexedDB or
 * loading the backup JSON chunk. Math and TOEFL storage are never modified.
 */
export function seedEmbeddedVocabBackupIfEmpty(): Promise<PersistedAppState | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (inFlightVocabSeed) return inFlightVocabSeed;

  try {
    if (localStorage.getItem(EMBEDDED_VOCAB_SEED_KEY) === '1' && hasLocalStorageState()) {
      return Promise.resolve(null);
    }
  } catch {
    return Promise.resolve(null);
  }

  inFlightVocabSeed = (async () => {
    try {
      const lsState = hasLocalStorageState() ? loadPersistedState() : null;
      const idbState = await loadStateFromIndexedDB();
      const existing = pickRicherVocabState(lsState, idbState);
      const alreadyMarkedV2 = (() => {
        try {
          return localStorage.getItem(EMBEDDED_VOCAB_SEED_KEY) === '1';
        } catch {
          return false;
        }
      })();

      if (alreadyMarkedV2 && hasMeaningfulVocabData(existing)) {
        savePersistedState(existing!);
        dispatchBackupUpdated(['vocab']);
        return existing!;
      }

      const embedded = await loadEmbeddedVocabState();
      const hadExistingMeaningful = hasMeaningfulVocabData(existing);
      const finalState = hadExistingMeaningful
        ? mergeVocabStates(embedded, existing!)
        : embedded;

      savePersistedState(finalState);
      await saveStateToIndexedDB(finalState);
      try {
        localStorage.setItem(EMBEDDED_VOCAB_SEED_KEY, '1');
      } catch {
        // Ignore quota errors
      }

      const updatedModules: Array<'vocab' | 'prefs'> = ['vocab'];
      if (!hadStoredPrefsAtBoot && !hadExistingMeaningful) {
        writeStoredPreferences({
          theme: finalState.settings.theme,
          textSize: finalState.settings.textSize,
          soundEnabled: finalState.settings.soundEnabled,
          speechAccent: finalState.settings.speechAccent,
        });
        updatedModules.push('prefs');
      }

      dispatchBackupUpdated(updatedModules);
      return finalState;
    } catch {
      return null;
    } finally {
      inFlightVocabSeed = null;
    }
  })();

  return inFlightVocabSeed;
}

export async function restoreEmbeddedVocabBackup(): Promise<PersistedAppState> {
  const embedded = await loadEmbeddedVocabState();
  savePersistedState(embedded);
  await saveStateToIndexedDB(embedded);
  try {
    localStorage.setItem(EMBEDDED_VOCAB_SEED_KEY, '1');
  } catch {
    // Ignore
  }
  dispatchBackupUpdated(['vocab']);
  return embedded;
}

async function resolveFullVocabState(): Promise<PersistedAppState> {
  flushPersistedState();
  const idb = await loadStateFromIndexedDB();
  const ls = hasLocalStorageState() ? loadPersistedState() : null;
  if (idb && ls) {
    const idbCount = Object.keys(idb.progressMap || {}).length + (idb.examHistory || []).length;
    const lsCount = Object.keys(ls.progressMap || {}).length + (ls.examHistory || []).length;
    return idbCount >= lsCount ? idb : ls;
  }
  return idb || ls || createInitialState();
}

async function resolveFullMathState(): Promise<MathPersistedState> {
  flushMathState();
  const hasLs = typeof window !== 'undefined' && Boolean(localStorage.getItem(MATH_STORAGE_KEY));
  const ls = hasLs ? loadMathPersistedState() : null;
  const idb = await loadMathStateFromIndexedDB();
  if (idb && ls) {
    const idbCount = Object.keys(idb.questionStats || {}).length + (idb.mockHistory || []).length;
    const lsCount = Object.keys(ls.questionStats || {}).length + (ls.mockHistory || []).length;
    return idbCount >= lsCount ? idb : ls;
  }
  return idb || ls || createInitialMathState();
}

async function resolveFullToeflState(): Promise<ToeflPersistedState> {
  flushToeflState();
  const hasLs = typeof window !== 'undefined' && Boolean(localStorage.getItem(TOEFL_STORAGE_KEY));
  const ls = hasLs ? loadToeflPersistedState() : null;
  const idb = await loadToeflStateFromIndexedDB();
  if (idb && ls) {
    const idbCount = Object.keys(idb.a || {}).length + (idb.ex || []).length;
    const lsCount = Object.keys(ls.a || {}).length + (ls.ex || []).length;
    return idbCount >= lsCount ? idb : ls;
  }
  return idb || ls || createInitialToeflState();
}

export function getBackupModuleStatsSync(): BackupModuleStats {
  const vocab = hasLocalStorageState() ? loadPersistedState() : createInitialState();
  const math =
    typeof window !== 'undefined' && localStorage.getItem(MATH_STORAGE_KEY)
      ? loadMathPersistedState()
      : createInitialMathState();
  const toefl =
    typeof window !== 'undefined' && localStorage.getItem(TOEFL_STORAGE_KEY)
      ? loadToeflPersistedState()
      : createInitialToeflState();
  const bangla =
    typeof window !== 'undefined' && localStorage.getItem(BANGLA_STORAGE_KEY)
      ? loadBanglaUserState()
      : createDefaultBanglaState();
  const banglaBook =
    typeof window !== 'undefined' && localStorage.getItem(BANGLA_BOOK_STORAGE_KEY)
      ? loadBanglaBookProgress()
      : { readKeys: [], bookmarkedKeys: [], lastKey: null, fontSize: 'md' as const };

  const vocabValues = Object.values(vocab.progressMap || {});
  const vocabTracked = vocabValues.filter((p) => p.status !== 'new' || Boolean(p.lastStudiedAt)).length;
  const vocabMastered = vocabValues.filter((p) => p.status === 'mastered').length;

  return {
    vocabTracked,
    vocabMastered,
    vocabExams: (vocab.examHistory || []).length,
    vocabDay: vocab.settings.dailyAnchorGroup || DEFAULT_DAILY_ANCHOR_GROUP,
    mathAttempted: Object.keys(math.questionStats || {}).length,
    mathMocks: (math.mockHistory || []).length,
    toeflAttempted: Object.keys(toefl.a || {}).length,
    toeflMocks: (toefl.ex || []).length,
    banglaTracked: Object.keys(bangla.questionStats || {}).length,
    banglaMastered: (bangla.masteredIds || []).length,
    banglaMocks: (bangla.mockHistory || []).length,
    banglaBookRead: banglaBook.readKeys.length,
    banglaBookBookmarks: banglaBook.bookmarkedKeys.length,
  };
}

export async function exportTotalAppBackup(): Promise<{ filename: string; json: string; sizeKB: number }> {
  const [vocab, math, toefl] = await Promise.all([
    resolveFullVocabState(),
    resolveFullMathState(),
    resolveFullToeflState(),
  ]);
  const bangla = loadBanglaUserState();
  const banglaBook = loadBanglaBookProgress();
  const prefs = readStoredPreferences() || {
    theme: vocab.settings.theme,
    textSize: vocab.settings.textSize,
    soundEnabled: vocab.settings.soundEnabled,
    speechAccent: vocab.settings.speechAccent,
  };

  const payload: TotalBackupPayloadV3 = {
    format: 'iba-total-backup',
    version: 3,
    app: 'IBA',
    exportedAt: new Date().toISOString(),
    preferences: prefs,
    vocab,
    math,
    toefl,
    bangla,
    banglaBook,
  };

  const json = JSON.stringify(payload);
  const filename = `iba-total-backup-${getLocalDateKey()}.json`;
  const sizeKB = Math.max(1, Math.round(json.length / 1024));
  return { filename, json, sizeKB };
}

export function inspectBackupPayload(rawText: string): InspectedBackup {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, modules: [], summary: '', error: 'Backup file must contain a JSON object.' };
    }

    if (
      parsed.format === 'iba-total-backup' &&
      (parsed.vocab || parsed.math || parsed.toefl || parsed.bangla)
    ) {
      const modules: BackupModuleKey[] = [];
      const parts: string[] = [];
      if (parsed.vocab && typeof parsed.vocab === 'object') {
        const v = parsed.vocab as Partial<PersistedAppState>;
        modules.push('vocab');
        const tracked = Object.keys(v.progressMap || {}).length;
        parts.push(`Vocabulary (${tracked} tracked words)`);
      }
      if (parsed.math && typeof parsed.math === 'object') {
        const m = parsed.math as Partial<MathPersistedState>;
        modules.push('math');
        const attempted = Object.keys(m.questionStats || {}).length;
        parts.push(`Mathematics (${attempted} questions tracked)`);
      }
      if (parsed.toefl && typeof parsed.toefl === 'object') {
        const t = parsed.toefl as Partial<ToeflPersistedState>;
        modules.push('toefl');
        const attempted = Object.keys(t.a || {}).length;
        parts.push(`TOEFL Grammar (${attempted} questions tracked)`);
      }
      if ((parsed.bangla && typeof parsed.bangla === 'object') || parsed.banglaBook) {
        const b = (parsed.bangla && typeof parsed.bangla === 'object'
          ? parsed.bangla
          : {}) as Partial<BanglaUserState>;
        const bk = parsed.banglaBook ? normalizeBanglaBookProgress(parsed.banglaBook) : null;
        modules.push('bangla');
        const attempted = Object.keys(b.questionStats || {}).length;
        const bookNote = bk && bk.readKeys.length > 0 ? `, ${bk.readKeys.length} book pages read` : '';
        parts.push(`Bangla Literature (${attempted} questions tracked${bookNote})`);
      }
      return {
        ok: true,
        kind: 'total_v3',
        label: 'Total App Backup',
        modules,
        summary: parts.join(' · '),
        raw: parsed,
      };
    }

    // Standalone BornoSathi backup JSON
    if (
      parsed.app === 'BornoSathi' ||
      ('questionStats' in parsed && 'starredIds' in parsed && 'unstarredAutoIds' in parsed)
    ) {
      const b = parseBanglaBackupPayload(rawText);
      if (b) {
        const bk = parsed.bookProgress ? normalizeBanglaBookProgress(parsed.bookProgress) : null;
        const bookNote = bk && bk.readKeys.length > 0 ? `, ${bk.readKeys.length} book pages read` : '';
        return {
          ok: true,
          kind: 'bangla_only',
          label: 'BornoSathi (Bangla) Backup',
          modules: ['bangla'],
          summary: `Bangla Literature (${Object.keys(b.questionStats || {}).length} questions tracked, ${b.masteredIds.length} mastered${bookNote}). Other subjects remain untouched.`,
          raw: { userState: b, bookProgress: bk || undefined },
        };
      }
    }

    if (parsed.module === 'mathematics' && parsed.state && typeof parsed.state === 'object') {
      const m = parsed.state as Partial<MathPersistedState>;
      return {
        ok: true,
        kind: 'math_only',
        label: 'Mathematics Backup',
        modules: ['math'],
        summary: `Mathematics (${Object.keys(m.questionStats || {}).length} questions tracked). Vocabulary & TOEFL remain untouched.`,
        raw: parsed,
      };
    }

    if (parsed.module === 'toefl_grammar' && parsed.state && typeof parsed.state === 'object') {
      const t = parsed.state as Partial<ToeflPersistedState>;
      return {
        ok: true,
        kind: 'toefl_only',
        label: 'TOEFL Grammar Backup',
        modules: ['toefl'],
        summary: `TOEFL Grammar (${Object.keys(t.a || {}).length} questions tracked). Vocabulary & Mathematics remain untouched.`,
        raw: parsed,
      };
    }

    // Legacy Vocabulary v2 backup (direct PersistedAppState)
    if (
      ('progressMap' in parsed || 'examHistory' in parsed || 'customWords' in parsed) &&
      typeof parsed.settings === 'object'
    ) {
      const v = parsed as Partial<PersistedAppState>;
      return {
        ok: true,
        kind: 'vocab_v2',
        label: 'Vocabulary Backup',
        modules: ['vocab'],
        summary: `Vocabulary (${Object.keys(v.progressMap || {}).length} tracked words). Mathematics & TOEFL remain untouched.`,
        raw: parsed,
      };
    }

    // Direct math or TOEFL state without wrapper
    if ('questionStats' in parsed && 'wrongRevisions' in parsed) {
      const m = parsed as Partial<MathPersistedState>;
      return {
        ok: true,
        kind: 'math_only',
        label: 'Mathematics Backup',
        modules: ['math'],
        summary: `Mathematics (${Object.keys(m.questionStats || {}).length} questions tracked).`,
        raw: { module: 'mathematics', state: parsed },
      };
    }

    if ('a' in parsed && 'wr' in parsed && 'ex' in parsed) {
      const t = parsed as Partial<ToeflPersistedState>;
      return {
        ok: true,
        kind: 'toefl_only',
        label: 'TOEFL Grammar Backup',
        modules: ['toefl'],
        summary: `TOEFL Grammar (${Object.keys(t.a || {}).length} questions tracked).`,
        raw: { module: 'toefl_grammar', state: parsed },
      };
    }

    return {
      ok: false,
      modules: [],
      summary: '',
      error: 'Unrecognized backup file format. Choose an IBA Total, Vocabulary, Math, TOEFL, or BornoSathi backup JSON.',
    };
  } catch {
    return { ok: false, modules: [], summary: '', error: 'Could not parse JSON file.' };
  }
}

export async function importTotalAppBackup(
  rawText: string
): Promise<{ ok: boolean; restored: BackupModuleKey[]; message: string }> {
  const inspected = inspectBackupPayload(rawText);
  if (!inspected.ok || !inspected.kind || !inspected.raw) {
    return { ok: false, restored: [], message: inspected.error || 'Invalid backup file.' };
  }

  const raw = inspected.raw as Record<string, unknown>;
  const restored: BackupModuleKey[] = [];
  const updatedEvents: Array<BackupModuleKey | 'prefs'> = [];

  try {
    if (inspected.kind === 'total_v3') {
      const payload = raw as unknown as TotalBackupPayloadV3;
      if (payload.vocab) {
        const normalized = normalizeLoadedState(payload.vocab);
        savePersistedState(normalized);
        await saveStateToIndexedDB(normalized);
        localStorage.setItem(EMBEDDED_VOCAB_SEED_KEY, '1');
        restored.push('vocab');
        updatedEvents.push('vocab');
      }
      if (payload.math) {
        const normalized = normalizeMathState(payload.math);
        saveMathPersistedState(normalized);
        await saveMathStateToIndexedDB(normalized);
        restored.push('math');
        updatedEvents.push('math');
      }
      if (payload.toefl) {
        const normalized = normalizeToeflState(payload.toefl);
        saveToeflPersistedState(normalized);
        await saveToeflStateToIndexedDB(normalized);
        restored.push('toefl');
        updatedEvents.push('toefl');
      }
      if (payload.bangla) {
        const normalized = parseBanglaBackupPayload(JSON.stringify({ userState: payload.bangla }));
        if (normalized) {
          saveBanglaUserState(normalized);
          if (!restored.includes('bangla')) restored.push('bangla');
          if (!updatedEvents.includes('bangla')) updatedEvents.push('bangla');
        }
      }
      if (payload.banglaBook) {
        saveBanglaBookProgress(normalizeBanglaBookProgress(payload.banglaBook));
        if (!restored.includes('bangla')) restored.push('bangla');
        if (!updatedEvents.includes('bangla')) updatedEvents.push('bangla');
      }
      if (payload.preferences) {
        writeStoredPreferences({
          theme: payload.preferences.theme || 'system',
          textSize: payload.preferences.textSize || 'standard',
          soundEnabled:
            typeof payload.preferences.soundEnabled === 'boolean'
              ? payload.preferences.soundEnabled
              : true,
          speechAccent: payload.preferences.speechAccent === 'UK' ? 'UK' : 'US',
        });
        updatedEvents.push('prefs');
      }
    } else if (inspected.kind === 'vocab_v2') {
      const normalized = normalizeLoadedState(raw as Partial<PersistedAppState>);
      savePersistedState(normalized);
      await saveStateToIndexedDB(normalized);
      localStorage.setItem(EMBEDDED_VOCAB_SEED_KEY, '1');
      restored.push('vocab');
      updatedEvents.push('vocab');
    } else if (inspected.kind === 'math_only') {
      const normalized = normalizeMathState(raw.state as Partial<MathPersistedState>);
      saveMathPersistedState(normalized);
      await saveMathStateToIndexedDB(normalized);
      restored.push('math');
      updatedEvents.push('math');
    } else if (inspected.kind === 'toefl_only') {
      const normalized = normalizeToeflState(raw.state as Partial<ToeflPersistedState>);
      saveToeflPersistedState(normalized);
      await saveToeflStateToIndexedDB(normalized);
      restored.push('toefl');
      updatedEvents.push('toefl');
    } else if (inspected.kind === 'bangla_only') {
      const normalized = parseBanglaBackupPayload(JSON.stringify(raw));
      if (normalized) {
        saveBanglaUserState(normalized);
        restored.push('bangla');
        updatedEvents.push('bangla');
      }
      if (raw.bookProgress) {
        saveBanglaBookProgress(normalizeBanglaBookProgress(raw.bookProgress));
        if (!restored.includes('bangla')) restored.push('bangla');
        if (!updatedEvents.includes('bangla')) updatedEvents.push('bangla');
      }
    }

    dispatchBackupUpdated(updatedEvents);
    return {
      ok: true,
      restored,
      message: `Restored ${inspected.summary}`,
    };
  } catch {
    return { ok: false, restored: [], message: 'Failed to save restored backup to device storage.' };
  }
}

export function extractVocabStateFromBackupText(rawText: string): PersistedAppState | null {
  const inspected = inspectBackupPayload(rawText);
  if (!inspected.ok || !inspected.raw) return null;
  if (inspected.kind === 'vocab_v2') {
    return normalizeLoadedState(inspected.raw as Partial<PersistedAppState>);
  }
  if (inspected.kind === 'total_v3') {
    const payload = inspected.raw as TotalBackupPayloadV3;
    return payload.vocab ? normalizeLoadedState(payload.vocab) : null;
  }
  return null;
}

export function hasAnyVocabBackupKey(): boolean {
  return Boolean(typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY));
}
