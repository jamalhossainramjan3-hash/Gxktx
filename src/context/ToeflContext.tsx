import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  computeToeflAuditSummary,
  TOEFL_ALL_SUB_LESSONS,
  TOEFL_LESSONS,
  TOEFL_LESSON_BY_ID,
  TOEFL_SUB_LESSON_BY_ID,
} from '../data/toeflQuestionBank';
import { buildAdaptedToeflBank } from '../data/toeflOxAdapter';
import { TOEFL_SEED_QUESTIONS, computeToeflStats } from '../data/toeflSeed';
import { TOEFL_BOOK_REFERENCE, TOEFL_TARGET_TOTAL } from '../data/toeflSpec';
import type {
  ToeflDatabase as ToeflEngineDatabase,
  ToeflGenerateResponse as ToeflEngineGenerateResponse,
} from '../types/toeflEngine';
import {
  computeToeflAnalytics,
  computeToeflWrongItems,
  ToeflWrongQueueItem,
} from '../services/toeflAnalyticsService';
import {
  applyToeflOutcomeToState,
  createInitialToeflState,
  exportToeflBackupJson,
  flushToeflState,
  loadToeflPersistedState,
  loadToeflStateFromIndexedDB,
  parseToeflBackupJson,
  recordToeflMockIntoState,
  saveToeflPersistedState,
  scheduleSaveToeflState,
  TOEFL_STORAGE_KEY,
} from '../services/toeflStorageService';
import { BACKUP_UPDATED_EVENT } from '../services/totalBackupService';
import { useAppPreferences } from './AppPreferencesContext';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../utils/navHistory';
import {
  ToeflAnalyticsSnapshot,
  ToeflAuditSummary,
  ToeflLesson,
  ToeflMiniTest,
  ToeflMockAttempt,
  ToeflMockPreset,
  ToeflPersistedState,
  ToeflPracticePreset,
  ToeflQuestion,
  ToeflSubLesson,
  ToeflView,
} from '../types/toefl';

interface ToeflHistoryEntry {
  view: ToeflView;
  selectedLessonId: string | null;
  selectedSubLessonId: string | null;
  scrollY: number;
  navId: number;
}

export interface ToeflDialogState {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  tone: 'default' | 'danger';
  alertOnly: boolean;
}

interface ToeflContextValue {
  state: ToeflPersistedState;
  lessons: ToeflLesson[];
  allSubLessons: ToeflSubLesson[];
  lessonById: Record<string, ToeflLesson>;
  subLessonById: Record<string, ToeflSubLesson>;
  lessonQuestions: ToeflQuestion[];
  miniTests: ToeflMiniTest[];
  miniTestQuestions: ToeflQuestion[];
  allQuestions: ToeflQuestion[];
  questionById: Record<string, ToeflQuestion>;
  analytics: ToeflAnalyticsSnapshot;
  auditSummary: ToeflAuditSummary;
  wrongQueues: {
    activeItems: ToeflWrongQueueItem[];
    masteredItems: ToeflWrongQueueItem[];
  };
  activeView: ToeflView;
  navDirection: 'forward' | 'back' | 'fade';
  selectedLessonId: string | null;
  selectedSubLessonId: string | null;
  canGoBack: boolean;
  practicePreset: ToeflPracticePreset | null;
  mockPreset: ToeflMockPreset | null;
  activeMockAttemptId: string | null;
  setActiveMockAttemptId: (id: string | null) => void;
  clearPracticePreset: () => void;
  clearMockPreset: () => void;
  navigateTo: (
    view: ToeflView,
    opts?: {
      lessonId?: string | null;
      subLessonId?: string | null;
      practicePreset?: ToeflPracticePreset | null;
      mockPreset?: ToeflMockPreset | null;
    }
  ) => void;
  openSubLesson: (subLessonId: string) => void;
  openLesson: (lessonId: string) => void;
  goBack: () => void;
  recordAttempt: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean,
    opts?: { source?: 'practice' | 'revision' | 'mock'; category?: string }
  ) => void;
  recordPracticeSessionSummary: (total: number, correct: number, label?: string) => void;
  saveMockAttempt: (attempt: ToeflMockAttempt) => void;
  toggleBookmark: (key: string) => void;
  savePersonalNote: (key: string, note: string) => void;
  markQuestionMastered: (questionId: string) => void;
  requeueWrongQuestion: (questionId: string) => void;
  updateSettings: (patch: Partial<ToeflPersistedState['cfg']>) => void;
  exportBackup: () => string;
  importBackup: (rawText: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
  dialog: ToeflDialogState | null;
  resolveDialog: (confirmed: boolean) => void;
  askConfirm: (opts: {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: 'default' | 'danger';
  }) => Promise<boolean>;
  showNotice: (title: string, message: string) => Promise<void>;
  engineDb: ToeflEngineDatabase;
  engineLoading: boolean;
  engineError: string | null;
  engineOfflineAt: string | null;
  refreshEngineDb: () => Promise<void>;
  mergeEngineBatch: (resp: ToeflEngineGenerateResponse) => void;
  replaceEngineDb: (db: ToeflEngineDatabase) => void;
  saveEngineOfflineCache: () => void;
}

const TOEFL_ENGINE_CACHE_KEY = 'ox_toefl_validated_db_v1';

function createFallbackEngineDb(): ToeflEngineDatabase {
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(TOEFL_ENGINE_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ToeflEngineDatabase>;
        if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          const rejectedLog = Array.isArray(parsed.rejectedLog) ? parsed.rejectedLog : [];
          const dups = rejectedLog.filter(
            (r) => r.stage === 'duplicate' || r.stage === 'book_similarity'
          ).length;
          return {
            version: parsed.version || 1,
            bookReference: parsed.bookReference || TOEFL_BOOK_REFERENCE,
            scope: parsed.scope || 'Lessons 3 through Mini-Test 2 (20 units)',
            targetTotal: parsed.targetTotal || TOEFL_TARGET_TOTAL,
            updatedAt: parsed.updatedAt || new Date().toISOString(),
            questions: parsed.questions,
            generationLog: Array.isArray(parsed.generationLog) ? parsed.generationLog : [],
            rejectedLog,
            stats: computeToeflStats(parsed.questions, rejectedLog.length, dups),
          };
        }
      }
    } catch {
      // Ignore corrupt cache and fall back to verified seed bank
    }
  }
  const questions = TOEFL_SEED_QUESTIONS.map((q) => ({ ...q }));
  return {
    version: 1,
    bookReference: TOEFL_BOOK_REFERENCE,
    scope: 'Lessons 3 through Mini-Test 2 (20 units)',
    targetTotal: TOEFL_TARGET_TOTAL,
    updatedAt: new Date().toISOString(),
    questions,
    generationLog: [],
    rejectedLog: [],
    stats: computeToeflStats(questions, 0, 0),
  };
}

const ToeflContext = createContext<ToeflContextValue | null>(null);

export const ToeflProvider: React.FC<{ children: React.ReactNode; initialView?: ToeflView }> = ({
  children,
  initialView = 'dashboard',
}) => {
  const { updateHubSummary } = useAppPreferences();
  const [state, setState] = useState<ToeflPersistedState>(() => loadToeflPersistedState());
  const [activeView, setActiveView] = useState<ToeflView>(initialView);
  const [navDirection, setNavDirection] = useState<'forward' | 'back' | 'fade'>('fade');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedSubLessonId, setSelectedSubLessonId] = useState<string | null>(null);
  const [history, setHistory] = useState<ToeflHistoryEntry[]>([]);
  const [practicePreset, setPracticePreset] = useState<ToeflPracticePreset | null>(null);
  const [mockPreset, setMockPreset] = useState<ToeflMockPreset | null>(null);
  const [activeMockAttemptId, setActiveMockAttemptId] = useState<string | null>(null);

  const [dialog, setDialog] = useState<ToeflDialogState | null>(null);
  const [dialogResolver, setDialogResolver] = useState<((v: boolean) => void) | null>(null);
  const [engineDb, setEngineDb] = useState<ToeflEngineDatabase>(() => createFallbackEngineDb());
  const [engineLoading, setEngineLoading] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [engineOfflineAt, setEngineOfflineAt] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(`${TOEFL_ENGINE_CACHE_KEY}_ts`);
    } catch {
      return null;
    }
  });
  const didMountRef = useRef(false);
  const historyRef = useRef<ToeflHistoryEntry[]>([]);
  historyRef.current = history;

  const persistEngineCache = useCallback((db: ToeflEngineDatabase) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(TOEFL_ENGINE_CACHE_KEY, JSON.stringify(db));
      const ts = new Date().toISOString();
      localStorage.setItem(`${TOEFL_ENGINE_CACHE_KEY}_ts`, ts);
      setEngineOfflineAt(ts);
    } catch {
      // Storage quota full — ignore silently
    }
  }, []);

  const refreshEngineDb = useCallback(async () => {
    setEngineLoading(true);
    setEngineError(null);
    try {
      const res = await fetch('/api/toefl/db');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ToeflEngineDatabase;
      if (Array.isArray(data.questions)) {
        setEngineDb(data);
        persistEngineCache(data);
      }
    } catch {
      setEngineError('Offline mode: using saved local Cliffs TOEFL question bank.');
    } finally {
      setEngineLoading(false);
    }
  }, [persistEngineCache]);

  const mergeEngineBatch = useCallback(
    (resp: ToeflEngineGenerateResponse) => {
      setEngineDb((prev) => {
        const seen = new Set(prev.questions.map((q) => q.id));
        const nextQuestions = [...prev.questions];
        for (const q of resp.approved) {
          if (!seen.has(q.id)) {
            seen.add(q.id);
            nextQuestions.push(q);
          }
        }
        const nextRejected = [...resp.rejected, ...prev.rejectedLog].slice(0, 200);
        const nextLog = [resp.entry, ...prev.generationLog].slice(0, 120);
        const next: ToeflEngineDatabase = {
          ...prev,
          updatedAt: new Date().toISOString(),
          questions: nextQuestions,
          rejectedLog: nextRejected,
          generationLog: nextLog,
          stats: resp.stats,
        };
        persistEngineCache(next);
        return next;
      });
    },
    [persistEngineCache]
  );

  const replaceEngineDb = useCallback(
    (next: ToeflEngineDatabase) => {
      setEngineDb(next);
      persistEngineCache(next);
    },
    [persistEngineCache]
  );

  const saveEngineOfflineCache = useCallback(() => {
    persistEngineCache(engineDb);
  }, [engineDb, persistEngineCache]);

  // Hydrate from IndexedDB if localStorage was wiped + sync total backup restores
  useEffect(() => {
    let mounted = true;
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem(TOEFL_STORAGE_KEY));
    if (!hasLocal) {
      void loadToeflStateFromIndexedDB().then((idbState) => {
        if (mounted && idbState) {
          setState(idbState);
          saveToeflPersistedState(idbState);
        }
      });
    }
    const onBackupUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ modules?: string[] }>).detail;
      if (!detail?.modules || detail.modules.includes('toefl')) {
        setState(loadToeflPersistedState());
      }
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    void refreshEngineDb();
    return () => {
      mounted = false;
      window.removeEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    };
  }, [refreshEngineDb]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    scheduleSaveToeflState(state);
  }, [state]);

  useEffect(() => {
    const flush = () => flushToeflState();
    const onVis = () => {
      if (document.visibilityState === 'hidden') flushToeflState();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVis);
      flushToeflState();
      dropNavLayers(historyRef.current.map((h) => h.navId));
    };
  }, []);

  const dynamicBank = useMemo(
    () => buildAdaptedToeflBank(engineDb.questions),
    [engineDb.questions]
  );

  const auditSummary = useMemo(
    () => computeToeflAuditSummary(dynamicBank.lessonQuestions, dynamicBank.miniTests),
    [dynamicBank.lessonQuestions, dynamicBank.miniTests]
  );

  const analytics = useMemo(
    () =>
      computeToeflAnalytics(
        TOEFL_LESSONS,
        dynamicBank.lessonQuestions,
        dynamicBank.allQuestions,
        state
      ),
    [dynamicBank.lessonQuestions, dynamicBank.allQuestions, state]
  );

  const wrongQueues = useMemo(
    () => computeToeflWrongItems(dynamicBank.allQuestions, state),
    [dynamicBank.allQuestions, state]
  );

  useEffect(() => {
    updateHubSummary({
      toefl: {
        totalQuestions: analytics.totalQuestions,
        lessonsCount: TOEFL_LESSONS.length,
        attempted: analytics.attemptedUniqueCount,
        accuracy: analytics.overallAccuracy ?? 0,
        dueCount: analytics.dueRevisionCount,
      },
    });
  }, [
    analytics.totalQuestions,
    analytics.attemptedUniqueCount,
    analytics.overallAccuracy,
    analytics.dueRevisionCount,
    updateHubSummary,
  ]);

  const applyViewBack = useCallback(() => {
    const prev = historyRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('dashboard');
      setSelectedLessonId(null);
      setSelectedSubLessonId(null);
      return;
    }
    const last = prev[prev.length - 1];
    setHistory((cur) => cur.slice(0, -1));
    setNavDirection('back');
    setActiveView(last.view);
    setSelectedLessonId(last.selectedLessonId);
    setSelectedSubLessonId(last.selectedSubLessonId);
    const scrollY = last.scrollY;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: scrollY, behavior: 'auto' });
        }
      });
    });
  }, []);

  const navigateTo = useCallback(
    (
      view: ToeflView,
      opts?: {
        lessonId?: string | null;
        subLessonId?: string | null;
        practicePreset?: ToeflPracticePreset | null;
        mockPreset?: ToeflMockPreset | null;
      }
    ) => {
      const nextLessonId = opts?.lessonId !== undefined ? opts.lessonId : selectedLessonId;
      const nextSubLessonId =
        opts?.subLessonId !== undefined ? opts.subLessonId : selectedSubLessonId;
      const hasNewPreset =
        opts?.practicePreset !== undefined || opts?.mockPreset !== undefined;

      if (
        view === activeView &&
        nextLessonId === selectedLessonId &&
        nextSubLessonId === selectedSubLessonId &&
        !hasNewPreset
      ) {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (
        view !== activeView ||
        nextLessonId !== selectedLessonId ||
        nextSubLessonId !== selectedSubLessonId
      ) {
        const navId = pushNavLayer(() => applyViewBack());
        setHistory((prev) => {
          const trimmed = prev.length >= 25 ? prev.slice(1) : prev;
          if (prev.length >= 25) dropNavLayers([prev[0].navId]);
          return [
            ...trimmed,
            {
              view: activeView,
              selectedLessonId,
              selectedSubLessonId,
              scrollY: typeof window !== 'undefined' ? window.scrollY : 0,
              navId,
            },
          ];
        });
        setNavDirection('forward');
        setActiveView(view);
      }

      if (opts?.lessonId !== undefined) setSelectedLessonId(opts.lessonId);
      if (opts?.subLessonId !== undefined) setSelectedSubLessonId(opts.subLessonId);

      if (opts?.practicePreset !== undefined) {
        setPracticePreset(opts.practicePreset);
      } else if (view !== 'practice') {
        setPracticePreset(null);
      }

      if (opts?.mockPreset !== undefined) {
        setMockPreset(opts.mockPreset);
      } else if (view !== 'mock_exam') {
        setMockPreset(null);
      }

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [activeView, selectedLessonId, selectedSubLessonId, applyViewBack]
  );

  const openLesson = useCallback(
    (lessonId: string) => {
      navigateTo('lesson_detail', { lessonId, subLessonId: null });
    },
    [navigateTo]
  );

  const openSubLesson = useCallback(
    (subLessonId: string) => {
      const sub = TOEFL_SUB_LESSON_BY_ID[subLessonId];
      navigateTo('lesson_detail', {
        lessonId: sub?.lessonId ?? selectedLessonId,
        subLessonId,
      });
    },
    [navigateTo, selectedLessonId]
  );

  const goBack = useCallback(() => {
    const prev = historyRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('dashboard');
      setSelectedLessonId(null);
      setSelectedSubLessonId(null);
      return;
    }
    const last = prev[prev.length - 1];
    applyViewBack();
    popNavLayer(last.navId);
  }, [applyViewBack]);

  const recordAttempt = useCallback(
    (
      questionId: string,
      selectedIndex: number,
      isCorrect: boolean,
      opts?: { source?: 'practice' | 'revision' | 'mock'; category?: string }
    ) => {
      setState((prev) =>
        applyToeflOutcomeToState(prev, questionId, selectedIndex, isCorrect, opts)
      );
    },
    []
  );

  const recordPracticeSessionSummary = useCallback(
    (total: number, correct: number, label?: string) => {
      setState((prev) => ({
        ...prev,
        h: [
          {
            d: Date.now(),
            n: total,
            c: correct,
            t: label,
          },
          ...prev.h,
        ].slice(0, 200),
      }));
    },
    []
  );

  const saveMockAttempt = useCallback((attempt: ToeflMockAttempt) => {
    setState((prev) => recordToeflMockIntoState(prev, attempt));
    setActiveMockAttemptId(attempt.id);
  }, []);

  const toggleBookmark = useCallback((key: string) => {
    setState((prev) => {
      const nextBm = { ...prev.bm };
      if (nextBm[key]) {
        delete nextBm[key];
      } else {
        nextBm[key] = 1;
      }
      return { ...prev, bm: nextBm };
    });
  }, []);

  const savePersonalNote = useCallback((key: string, note: string) => {
    setState((prev) => {
      const nextNt = { ...prev.nt };
      const trimmed = note.trim();
      if (!trimmed) {
        delete nextNt[key];
      } else {
        nextNt[key] = note;
      }
      return { ...prev, nt: nextNt };
    });
  }, []);

  const markQuestionMastered = useCallback((questionId: string) => {
    setState((prev) => {
      const nextWr = { ...prev.wr };
      delete nextWr[questionId];
      const existing = prev.a[questionId] || {
        n: 1,
        c: 1,
        s: 1,
        b: 5 as const,
        d: Date.now() + 14 * 86400000,
        w: 0 as const,
        rb: 0,
      };
      return {
        ...prev,
        wr: nextWr,
        a: {
          ...prev.a,
          [questionId]: {
            ...existing,
            b: 5,
            w: 0,
            em: 1,
            d: Date.now() + 14 * 86400000,
          },
        },
      };
    });
  }, []);

  const requeueWrongQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const now = Date.now();
      const existing = prev.a[questionId] || {
        n: 1,
        c: 0,
        s: 0,
        b: 1 as const,
        d: 0,
        w: 1 as const,
        rb: 0,
      };
      return {
        ...prev,
        wr: { ...prev.wr, [questionId]: now },
        a: {
          ...prev.a,
          [questionId]: {
            ...existing,
            b: 1,
            w: 1,
            s: 0,
            d: 0,
          },
        },
      };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<ToeflPersistedState['cfg']>) => {
    setState((prev) => ({
      ...prev,
      cfg: {
        ...prev.cfg,
        ...patch,
      },
    }));
  }, []);

  const exportBackup = useCallback(() => exportToeflBackupJson(state), [state]);

  const importBackup = useCallback((rawText: string) => {
    const res = parseToeflBackupJson(rawText);
    if (!res.ok || !res.state) {
      return { ok: false, error: res.error };
    }
    setState(res.state);
    return { ok: true };
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...createInitialToeflState(),
      cfg: prev.cfg,
    }));
    setActiveMockAttemptId(null);
  }, []);

  const askConfirm = useCallback(
    (opts: {
      title: string;
      message: string;
      confirmLabel?: string;
      cancelLabel?: string;
      tone?: 'default' | 'danger';
    }) => {
      return new Promise<boolean>((resolve) => {
        setDialog({
          open: true,
          title: opts.title,
          message: opts.message,
          confirmLabel: opts.confirmLabel || 'Confirm',
          cancelLabel: opts.cancelLabel || 'Cancel',
          tone: opts.tone || 'default',
          alertOnly: false,
        });
        setDialogResolver(() => resolve);
      });
    },
    []
  );

  const showNotice = useCallback((title: string, message: string) => {
    return new Promise<void>((resolve) => {
      setDialog({
        open: true,
        title,
        message,
        confirmLabel: 'OK',
        cancelLabel: '',
        tone: 'default',
        alertOnly: true,
      });
      setDialogResolver(() => () => resolve());
    });
  }, []);

  const resolveDialog = useCallback(
    (confirmed: boolean) => {
      if (dialogResolver) dialogResolver(confirmed);
      setDialog(null);
      setDialogResolver(null);
    },
    [dialogResolver]
  );

  const value: ToeflContextValue = {
    state,
    lessons: TOEFL_LESSONS,
    allSubLessons: TOEFL_ALL_SUB_LESSONS,
    lessonById: TOEFL_LESSON_BY_ID,
    subLessonById: TOEFL_SUB_LESSON_BY_ID,
    lessonQuestions: dynamicBank.lessonQuestions,
    miniTests: dynamicBank.miniTests,
    miniTestQuestions: dynamicBank.miniTestQuestions,
    allQuestions: dynamicBank.allQuestions,
    questionById: dynamicBank.questionById,
    analytics,
    auditSummary,
    wrongQueues,
    activeView,
    navDirection,
    selectedLessonId,
    selectedSubLessonId,
    canGoBack: history.length > 0,
    practicePreset,
    mockPreset,
    activeMockAttemptId,
    setActiveMockAttemptId,
    clearPracticePreset: () => setPracticePreset(null),
    clearMockPreset: () => setMockPreset(null),
    navigateTo,
    openLesson,
    openSubLesson,
    goBack,
    recordAttempt,
    recordPracticeSessionSummary,
    saveMockAttempt,
    toggleBookmark,
    savePersonalNote,
    markQuestionMastered,
    requeueWrongQuestion,
    updateSettings,
    exportBackup,
    importBackup,
    resetProgress,
    dialog,
    resolveDialog,
    askConfirm,
    showNotice,
    engineDb,
    engineLoading,
    engineError,
    engineOfflineAt,
    refreshEngineDb,
    mergeEngineBatch,
    replaceEngineDb,
    saveEngineOfflineCache,
  };

  return <ToeflContext.Provider value={value}>{children}</ToeflContext.Provider>;
};

export function useToefl(): ToeflContextValue {
  const ctx = useContext(ToeflContext);
  if (!ctx) throw new Error('useToefl must be used within ToeflProvider');
  return ctx;
}
