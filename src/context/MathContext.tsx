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
  getCachedMathBank,
  MathBankPayload,
  preloadMathBank,
} from '../data/mathBankLoader';
import { computeMathAnalytics, MathAnalyticsSnapshot } from '../services/mathAnalyticsService';
import {
  applyMathOutcomeToState,
  createInitialMathState,
  exportMathBackupJson,
  flushMathState,
  getMathQuestionStats,
  loadMathPersistedState,
  loadMathStateFromIndexedDB,
  MATH_STORAGE_KEY,
  mergeGeneratedQuestionsUnique,
  normalizePromptSignature,
  parseMathBackupJson,
  recordMockExamIntoMathState,
  saveMathPersistedState,
  scheduleSaveMathState,
} from '../services/mathStorageService';
import { BACKUP_UPDATED_EVENT } from '../services/totalBackupService';
import { useAppPreferences } from './AppPreferencesContext';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../utils/navHistory';
import {
  MathGeneratedQuestion,
  MathImportAuditSummary,
  MathMockAttempt,
  MathMockPreset,
  MathPersistedState,
  MathPracticePreset,
  MathQuestion,
  MathQuestionStats,
  MathView,
} from '../types/math';

interface MathHistoryEntry {
  view: MathView;
  scrollY: number;
  navId: number;
}

export interface MathDialogState {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  tone: 'default' | 'danger';
  alertOnly: boolean;
}

interface MathContextValue {
  state: MathPersistedState;
  mainQuestions: MathQuestion[];
  practiceQuestions: MathQuestion[];
  generatedQuestions: MathGeneratedQuestion[];
  allQuestions: MathQuestion[];
  questionById: Map<string, MathQuestion>;
  auditSummary: MathImportAuditSummary | null;
  isBankLoading: boolean;
  analytics: MathAnalyticsSnapshot;
  activeView: MathView;
  navDirection: 'forward' | 'back' | 'fade';
  canGoBack: boolean;
  canGoBackSub: boolean;
  registerSubBackHandler: (handler: (() => boolean) | null, active?: boolean) => void;
  practicePreset: MathPracticePreset | null;
  mockPreset: MathMockPreset | null;
  activeMockAttemptId: string | null;
  setActiveMockAttemptId: (id: string | null) => void;
  clearPracticePreset: () => void;
  clearMockPreset: () => void;
  navigateTo: (
    view: MathView,
    opts?: {
      practicePreset?: MathPracticePreset | null;
      mockPreset?: MathMockPreset | null;
    }
  ) => void;
  goBack: () => void;
  getQuestionStats: (questionId: string) => MathQuestionStats;
  recordAttempt: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  saveMockAttempt: (attempt: MathMockAttempt) => void;
  toggleBookmark: (questionId: string) => void;
  toggleManualImportant: (questionId: string) => void;
  graduateWrongQuestion: (questionId: string) => void;
  requeueWrongQuestion: (questionId: string) => void;
  addGeneratedQuestions: (items: MathGeneratedQuestion[]) => number;
  deleteGeneratedQuestion: (questionId: string) => void;
  updateSettings: (patch: Partial<MathPersistedState['settings']>) => void;
  exportBackup: () => string;
  importBackup: (rawText: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
  dialog: MathDialogState | null;
  resolveDialog: (confirmed: boolean) => void;
  askConfirm: (opts: {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: 'default' | 'danger';
  }) => Promise<boolean>;
  showNotice: (title: string, message: string) => Promise<void>;
}

const EMPTY_QUESTIONS: MathQuestion[] = [];

const MathContext = createContext<MathContextValue | null>(null);

export const MathProvider: React.FC<{ children: React.ReactNode; initialView?: MathView }> = ({
  children,
  initialView = 'dashboard',
}) => {
  const { updateHubSummary } = useAppPreferences();
  const [state, setState] = useState<MathPersistedState>(() => loadMathPersistedState());
  const [bankData, setBankData] = useState<MathBankPayload | null>(() => getCachedMathBank());
  const [activeView, setActiveView] = useState<MathView>(initialView);
  const [navDirection, setNavDirection] = useState<'forward' | 'back' | 'fade'>('fade');
  const [history, setHistory] = useState<MathHistoryEntry[]>([]);
  const [canGoBackSub, setCanGoBackSub] = useState(false);
  const [practicePreset, setPracticePreset] = useState<MathPracticePreset | null>(null);
  const [mockPreset, setMockPreset] = useState<MathMockPreset | null>(null);
  const [activeMockAttemptId, setActiveMockAttemptId] = useState<string | null>(null);

  const [dialog, setDialog] = useState<MathDialogState | null>(null);
  const [dialogResolver, setDialogResolver] = useState<((v: boolean) => void) | null>(null);
  const didMountRef = useRef(false);
  const historyRef = useRef<MathHistoryEntry[]>([]);
  historyRef.current = history;
  const subBackHandlerRef = useRef<(() => boolean) | null>(null);

  const registerSubBackHandler = useCallback((handler: (() => boolean) | null, active = false) => {
    subBackHandlerRef.current = handler;
    setCanGoBackSub(Boolean(handler && active));
  }, []);

  // Hydrate math question bank JSON + IndexedDB fallback + sync total backup restores
  useEffect(() => {
    let mounted = true;
    if (!bankData) {
      void preloadMathBank()
        .then((payload) => {
          if (mounted) setBankData(payload);
        })
        .catch(() => {
          // Keep safe empty fallback if load fails unexpectedly
        });
    }
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem(MATH_STORAGE_KEY));
    if (!hasLocal) {
      void loadMathStateFromIndexedDB().then((idbState) => {
        if (mounted && idbState) {
          setState(idbState);
          saveMathPersistedState(idbState);
        }
      });
    }
    const onBackupUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ modules?: string[] }>).detail;
      if (!detail?.modules || detail.modules.includes('math')) {
        setState(loadMathPersistedState());
      }
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    return () => {
      mounted = false;
      window.removeEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    };
  }, [bankData]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    scheduleSaveMathState(state);
  }, [state]);

  useEffect(() => {
    const flush = () => flushMathState();
    const onVis = () => {
      if (document.visibilityState === 'hidden') flushMathState();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVis);
      flushMathState();
      dropNavLayers(historyRef.current.map((h) => h.navId));
    };
  }, []);

  const mainQuestions = bankData?.main ?? EMPTY_QUESTIONS;
  const practiceQuestions = bankData?.practice ?? EMPTY_QUESTIONS;
  const isBankLoading = bankData === null;
  const auditSummary = bankData?.audit ?? null;

  const allQuestions = useMemo<MathQuestion[]>(() => {
    if (!bankData) return state.generatedQuestions;
    return [...bankData.main, ...bankData.practice, ...state.generatedQuestions];
  }, [bankData, state.generatedQuestions]);

  const questionById = useMemo(() => {
    const map = new Map<string, MathQuestion>();
    for (const q of allQuestions) {
      map.set(q.id, q);
    }
    return map;
  }, [allQuestions]);

  const analytics = useMemo(
    () =>
      computeMathAnalytics(allQuestions, {
        ...state,
        questionStats: state.questionStats,
        wrongRevisions: state.wrongRevisions,
        manualImportantIds: state.manualImportantIds,
        bookmarkedIds: state.bookmarkedIds,
        mockHistory: state.mockHistory,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      allQuestions,
      state.questionStats,
      state.wrongRevisions,
      state.manualImportantIds,
      state.bookmarkedIds,
      state.mockHistory,
    ]
  );

  useEffect(() => {
    if (isBankLoading) return;
    updateHubSummary({
      math: {
        totalQuestions: analytics.totalQuestions,
        chaptersCount: analytics.chapterRows.length,
        attempted: analytics.attemptedUniqueCount,
        accuracy: analytics.overallAccuracy ?? 0,
        dueWrong: analytics.activeWrongCount,
      },
    });
  }, [
    isBankLoading,
    analytics.totalQuestions,
    analytics.chapterRows.length,
    analytics.attemptedUniqueCount,
    analytics.overallAccuracy,
    analytics.activeWrongCount,
    updateHubSummary,
  ]);

  const applyViewBack = useCallback(() => {
    const prev = historyRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('dashboard');
      return;
    }
    const last = prev[prev.length - 1];
    setHistory((cur) => cur.slice(0, -1));
    setNavDirection('back');
    setActiveView(last.view);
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
      view: MathView,
      opts?: {
        practicePreset?: MathPracticePreset | null;
        mockPreset?: MathMockPreset | null;
      }
    ) => {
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

      if (view !== activeView) {
        const navId = pushNavLayer(() => applyViewBack());
        setHistory((prev) => {
          const trimmed = prev.length >= 25 ? prev.slice(1) : prev;
          if (prev.length >= 25) dropNavLayers([prev[0].navId]);
          return [
            ...trimmed,
            { view: activeView, scrollY: typeof window !== 'undefined' ? window.scrollY : 0, navId },
          ];
        });
        setNavDirection('forward');
        setActiveView(view);
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [activeView, applyViewBack]
  );

  const goBack = useCallback(() => {
    if (subBackHandlerRef.current && subBackHandlerRef.current()) {
      return;
    }
    const prev = historyRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('dashboard');
      return;
    }
    const last = prev[prev.length - 1];
    applyViewBack();
    popNavLayer(last.navId);
  }, [applyViewBack]);

  const getStats = useCallback(
    (questionId: string) => getMathQuestionStats(state.questionStats, questionId),
    [state.questionStats]
  );

  const recordAttempt = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setState((prev) => applyMathOutcomeToState(prev, questionId, selectedIndex, isCorrect));
    },
    []
  );

  const saveMockAttempt = useCallback((attempt: MathMockAttempt) => {
    setState((prev) => recordMockExamIntoMathState(prev, attempt));
    setActiveMockAttemptId(attempt.id);
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedIds],
      };
    });
  }, []);

  const toggleManualImportant = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.manualImportantIds.includes(questionId);
      return {
        ...prev,
        manualImportantIds: exists
          ? prev.manualImportantIds.filter((id) => id !== questionId)
          : [questionId, ...prev.manualImportantIds],
      };
    });
  }, []);

  const graduateWrongQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const rec = prev.wrongRevisions[questionId];
      if (!rec) return prev;
      return {
        ...prev,
        wrongRevisions: {
          ...prev.wrongRevisions,
          [questionId]: {
            ...rec,
            graduated: true,
            revisionStep: 4,
            lastReviewedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const requeueWrongQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const rec = prev.wrongRevisions[questionId];
      if (!rec) return prev;
      return {
        ...prev,
        wrongRevisions: {
          ...prev.wrongRevisions,
          [questionId]: {
            ...rec,
            graduated: false,
            revisionStep: 0,
            consecutiveCorrect: 0,
            nextReviewAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const bankDataRef = useRef<MathBankPayload | null>(bankData);
  bankDataRef.current = bankData;

  const addGeneratedQuestions = useCallback(
    (items: MathGeneratedQuestion[]) => {
      let addedCount = 0;
      setState((prev) => {
        const sigs = new Set<string>();
        const pdfBase = bankDataRef.current
          ? [...bankDataRef.current.main, ...bankDataRef.current.practice]
          : [];
        for (const q of [...pdfBase, ...prev.generatedQuestions]) {
          const s = normalizePromptSignature(q.questionEn || q.questionBn || '');
          if (s) sigs.add(s);
        }
        const merged = mergeGeneratedQuestionsUnique(prev.generatedQuestions, items, sigs);
        addedCount = merged.length - prev.generatedQuestions.length;
        return {
          ...prev,
          generatedQuestions: merged,
        };
      });
      return addedCount;
    },
    []
  );

  const deleteGeneratedQuestion = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      generatedQuestions: prev.generatedQuestions.filter((q) => q.id !== questionId),
      bookmarkedIds: prev.bookmarkedIds.filter((id) => id !== questionId),
      manualImportantIds: prev.manualImportantIds.filter((id) => id !== questionId),
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<MathPersistedState['settings']>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const exportBackup = useCallback(() => exportMathBackupJson(state), [state]);

  const importBackup = useCallback((rawText: string) => {
    const res = parseMathBackupJson(rawText);
    if (!res.ok || !res.state) {
      return { ok: false, error: res.error };
    }
    setState(res.state);
    return { ok: true };
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createInitialMathState();
    setState((prev) => ({
      ...fresh,
      generatedQuestions: prev.generatedQuestions,
    }));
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

  const clearPracticePreset = useCallback(() => setPracticePreset(null), []);
  const clearMockPreset = useCallback(() => setMockPreset(null), []);

  const value = useMemo<MathContextValue>(
    () => ({
      state,
      mainQuestions,
      practiceQuestions,
      generatedQuestions: state.generatedQuestions,
      allQuestions,
      questionById,
      auditSummary,
      isBankLoading,
      analytics,
      activeView,
      navDirection,
      canGoBack: history.length > 0 || canGoBackSub,
      canGoBackSub,
      registerSubBackHandler,
      practicePreset,
      mockPreset,
      activeMockAttemptId,
      setActiveMockAttemptId,
      clearPracticePreset,
      clearMockPreset,
      navigateTo,
      goBack,
      getQuestionStats: getStats,
      recordAttempt,
      saveMockAttempt,
      toggleBookmark,
      toggleManualImportant,
      graduateWrongQuestion,
      requeueWrongQuestion,
      addGeneratedQuestions,
      deleteGeneratedQuestion,
      updateSettings,
      exportBackup,
      importBackup,
      resetProgress,
      dialog,
      resolveDialog,
      askConfirm,
      showNotice,
    }),
    [
      state,
      mainQuestions,
      practiceQuestions,
      allQuestions,
      questionById,
      auditSummary,
      isBankLoading,
      analytics,
      activeView,
      navDirection,
      history.length,
      canGoBackSub,
      registerSubBackHandler,
      practicePreset,
      mockPreset,
      activeMockAttemptId,
      clearPracticePreset,
      clearMockPreset,
      navigateTo,
      goBack,
      getStats,
      recordAttempt,
      saveMockAttempt,
      toggleBookmark,
      toggleManualImportant,
      graduateWrongQuestion,
      requeueWrongQuestion,
      addGeneratedQuestions,
      deleteGeneratedQuestion,
      updateSettings,
      exportBackup,
      importBackup,
      resetProgress,
      dialog,
      resolveDialog,
      askConfirm,
      showNotice,
    ]
  );

  return <MathContext.Provider value={value}>{children}</MathContext.Provider>;
};

export function useMath(): MathContextValue {
  const ctx = useContext(MathContext);
  if (!ctx) throw new Error('useMath must be used within MathProvider');
  return ctx;
}
