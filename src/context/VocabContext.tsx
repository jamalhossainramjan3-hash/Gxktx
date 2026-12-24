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
  AppSettings,
  AppView,
  CustomExamSelection,
  DailyActivityStat,
  DailyLearningRecord,
  DifficultyLevel,
  DuplicateCluster,
  LastResumePoint,
  MockExamAttempt,
  PersistedAppState,
  PracticeCategory,
  PracticeQuestion,
  PracticeSessionReport,
  VocabWord,
  WordProgress,
  WordStatus,
} from '../types';
import {
  addDefectiveQuestionKey,
  buildQuestionDefectKey,
  findDuplicateClusters,
} from '../utils/vocabHelpers';
import {
  addDaysIso,
  buildHydratedWords,
  cancelScheduledVocabSave,
  computeStudyStreak,
  createInitialState,
  DailyGroupCompletionStats,
  DEFAULT_DAILY_ANCHOR_GROUP,
  ensureDailyLearningRecord,
  flushPersistedState,
  getAdaptiveReviewIntervalDays,
  getDailyGroupCompletionStats,
  getLocalDateKey,
  getWordProgress,
  LEITNER_INTERVAL_DAYS,
  loadPersistedState,
  savePersistedState,
  scheduleSavePersistedState,
} from '../services/storageService';
import { soundService } from '../services/soundService';
import {
  BACKUP_UPDATED_EVENT,
  EMBEDDED_VOCAB_SEED_KEY,
  extractVocabStateFromBackupText,
  needsVocabBackupSync,
  seedEmbeddedVocabBackupIfEmpty,
} from '../services/totalBackupService';
import { useAppPreferences } from './AppPreferencesContext';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../utils/navHistory';

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'default' | 'danger';
  alertOnly?: boolean;
}

export interface WeakWordsUiState {
  selectedBox: 'due' | 'weak' | 'overdue' | 1 | 2 | 3 | 4 | 5;
  weakFilter:
    | 'all'
    | 'most_missed'
    | 'recent_incorrect'
    | 'due_today'
    | 'overdue'
    | 'never_correct';
  searchQuery: string;
}

export interface PracticePreset {
  sourceScope?: 'all' | 'group' | 'weak' | 'bookmarked' | 'today' | 'custom';
  groupNumber?: number;
  categories?: PracticeCategory[];
  wordIds?: string[];
  difficulty?: DifficultyLevel | 'mixed';
  count?: number;
  title?: string;
}

export interface MockPreset {
  initialTab?: 'new' | 'custom' | 'wrong' | 'history';
  sourceScope?: 'range' | 'all' | 'weak' | 'bookmarked' | 'custom';
  customSelection?: CustomExamSelection;
  title?: string;
  questionCount?: number;
  durationMinutes?: number;
  positiveMark?: number;
  negativeMark?: number;
  categories?: PracticeCategory[];
  difficulty?: DifficultyLevel | 'mixed';
  autoStart?: boolean;
}

export interface FlashcardPreset {
  filterMode?: 'all' | 'key_words' | 'unmastered' | 'weak' | 'bookmarked' | 'custom';
  customWordIds?: string[];
  title?: string;
}

interface ViewHistoryEntry {
  view: AppView;
  group: number | null;
  wordId: string | null;
  scrollY: number;
  navId: number;
}

interface VocabContextValue {
  state: PersistedAppState;
  words: VocabWord[];
  wordById: Map<string, VocabWord>;
  wordByLower: Map<string, VocabWord>;
  duplicateClusters: DuplicateCluster[];
  groups: number[];
  todaysRecord: DailyLearningRecord;
  currentDailyGroup: number;
  dailyGroupProgress: DailyGroupCompletionStats;
  streak: number;
  activeView: AppView;
  navDirection: 'forward' | 'back' | 'fade';
  previousView: AppView | null;
  canGoBack: boolean;
  selectedGroup: number | null;
  selectedWordId: string | null;
  qbankSection: 'verified' | 'mentor';
  setQbankSection: (sec: 'verified' | 'mentor') => void;
  practicePreset: PracticePreset | null;
  mockPreset: MockPreset | null;
  clearMockPreset: () => void;
  flashcardPreset: FlashcardPreset | null;
  clearFlashcardPreset: () => void;
  weakWordsUiState: WeakWordsUiState;
  setWeakWordsUiState: React.Dispatch<React.SetStateAction<WeakWordsUiState>>;
  // Navigation
  navigateTo: (
    view: AppView,
    opts?: {
      groupNumber?: number;
      wordId?: string;
      qbankSection?: 'verified' | 'mentor';
      practicePreset?: PracticePreset | null;
      mockPreset?: MockPreset | null;
      flashcardPreset?: FlashcardPreset | null;
    }
  ) => void;
  goBack: () => void;
  openWordDetail: (wordId: string, listContext?: string[]) => void;
  wordListContext: string[];
  groupSliderIndices: Record<number, number>;
  setGroupSliderIndex: (groupNum: number, index: number) => void;
  // Vocabulary CRUD
  addWord: (input: Omit<VocabWord, 'id' | 'n' | 'isCustom'>) => VocabWord;
  importWords: (newWords: VocabWord[]) => void;
  updateWord: (wordId: string, patch: Partial<VocabWord>) => void;
  restoreWordOriginal: (wordId: string) => void;
  deleteWord: (wordId: string) => void;
  // Progress & Leitner tracking
  getProgress: (wordId: string) => WordProgress;
  markWordStudied: (wordId: string) => void;
  setWordStatus: (wordId: string, status: WordStatus) => void;
  toggleWordBookmark: (wordId: string) => void;
  toggleQBankBookmark: (qId: string) => void;
  toggleMentorBookmark: (qId: string) => void;
  setCurrentDailyGroup: (groupNum: number) => void;
  addSearchHistory: (term: string) => void;
  removeSearchHistoryItem: (term: string) => void;
  clearSearchHistory: () => void;
  recordQuestionOutcome: (params: {
    wordId?: string;
    category: PracticeCategory;
    isCorrect: boolean;
    mode: 'practice' | 'mock';
    question?: PracticeQuestion;
  }) => void;
  saveMockExamAttempt: (attempt: MockExamAttempt) => void;
  reportDefectiveQuestion: (params: {
    question: {
      category: PracticeCategory;
      wordId?: string;
      targetWord?: string;
      prompt: string;
    };
    wasCorrect: boolean | null;
    mode: 'practice' | 'mock';
    examAttemptId?: string;
  }) => void;
  activeMockAttemptId: string | null;
  setActiveMockAttemptId: (id: string | null) => void;
  activePracticeReport: PracticeSessionReport | null;
  setActivePracticeReport: (report: PracticeSessionReport | null) => void;
  // Settings & Data Management
  updateSettings: (patch: Partial<AppSettings>) => void;
  setResumePoint: (resume: LastResumePoint) => void;
  exportFullBackup: () => string;
  importFullBackup: (jsonString: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
  // Speech helper
  speakWord: (word: string) => void;
  // Modal Confirm / Alert
  confirmDialog: ConfirmDialogOptions & { isOpen: boolean; resolve?: (val: boolean) => void };
  askConfirm: (options: ConfirmDialogOptions) => Promise<boolean>;
  showNotice: (title: string, message: string) => Promise<void>;
  closeConfirm: (result: boolean) => void;
}

const VocabContext = createContext<VocabContextValue | null>(null);

export const VocabProvider: React.FC<{ children: React.ReactNode; initialView?: AppView }> = ({
  children,
  initialView = 'home',
}) => {
  const { prefs, updatePrefs, updateHubSummary } = useAppPreferences();
  const [state, setState] = useState<PersistedAppState>(() => {
    const loaded = loadPersistedState();
    return {
      ...loaded,
      settings: {
        ...loaded.settings,
        theme: prefs.theme,
        textSize: prefs.textSize,
        soundEnabled: prefs.soundEnabled,
        speechAccent: prefs.speechAccent,
      },
    };
  });
  const [activeView, setActiveView] = useState<AppView>(initialView);
  const [navDirection, setNavDirection] = useState<'forward' | 'back' | 'fade'>('fade');
  const [viewHistory, setViewHistory] = useState<ViewHistoryEntry[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [qbankSection, setQbankSection] = useState<'verified' | 'mentor'>('verified');
  const [wordListContext, setWordListContext] = useState<string[]>([]);
  const [practicePreset, setPracticePreset] = useState<PracticePreset | null>(null);
  const [mockPreset, setMockPreset] = useState<MockPreset | null>(null);
  const [flashcardPreset, setFlashcardPreset] = useState<FlashcardPreset | null>(null);
  const [weakWordsUiState, setWeakWordsUiState] = useState<WeakWordsUiState>({
    selectedBox: 'weak',
    weakFilter: 'all',
    searchQuery: '',
  });
  const [activeMockAttemptId, setActiveMockAttemptId] = useState<string | null>(null);
  const [activePracticeReport, setActivePracticeReport] = useState<PracticeSessionReport | null>(null);
  const [groupSliderIndices, setGroupSliderIndices] = useState<Record<number, number>>({});
  const manualHoldGroupRef = useRef<number | null>(null);
  const viewHistoryRef = useRef<ViewHistoryEntry[]>([]);
  viewHistoryRef.current = viewHistory;
  const activeViewRef = useRef<AppView>(activeView);
  activeViewRef.current = activeView;
  const selectedGroupRef = useRef<number | null>(selectedGroup);
  selectedGroupRef.current = selectedGroup;
  const selectedWordIdRef = useRef<string | null>(selectedWordId);
  selectedWordIdRef.current = selectedWordId;
  const didMountRef = useRef(false);
  const [isStorageReady, setIsStorageReady] = useState<boolean>(() => !needsVocabBackupSync());
  const isStorageReadyRef = useRef<boolean>(isStorageReady);
  isStorageReadyRef.current = isStorageReady;

  const clearMockPreset = useCallback(() => setMockPreset(null), []);
  const clearFlashcardPreset = useCallback(() => setFlashcardPreset(null), []);

  const setGroupSliderIndex = useCallback((groupNum: number, index: number) => {
    setGroupSliderIndices((prev) =>
      prev[groupNum] === index ? prev : { ...prev, [groupNum]: Math.max(0, index) }
    );
  }, []);

  const [confirmDialog, setConfirmDialog] = useState<
    ConfirmDialogOptions & { isOpen: boolean; resolve?: (val: boolean) => void }
  >({
    isOpen: false,
    title: '',
    message: '',
  });

  // Wait for shared embedded-backup / IndexedDB hydration before persisting empty state
  useEffect(() => {
    let active = true;
    try {
      localStorage.removeItem('vocab_ai_question_cache_v1');
    } catch {
      // Ignore storage access errors
    }

    if (needsVocabBackupSync()) {
      cancelScheduledVocabSave();
      void seedEmbeddedVocabBackupIfEmpty().then((seeded) => {
        if (!active) return;
        if (seeded) {
          cancelScheduledVocabSave();
          setState(seeded);
        } else {
          setState(loadPersistedState());
        }
        isStorageReadyRef.current = true;
        setIsStorageReady(true);
      });
    } else {
      if (!isStorageReadyRef.current) {
        cancelScheduledVocabSave();
        setState(loadPersistedState());
      }
      isStorageReadyRef.current = true;
      setIsStorageReady(true);
    }

    const onBackupUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ modules?: string[] }>).detail;
      if (!detail?.modules || detail.modules.includes('vocab')) {
        cancelScheduledVocabSave();
        setState(loadPersistedState());
        isStorageReadyRef.current = true;
        setIsStorageReady(true);
      }
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);

    return () => {
      active = false;
      window.removeEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    };
  }, []);

  // Debounced persistence (skip initial mount write and never write before hydration completes)
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (!isStorageReadyRef.current) return;
    scheduleSavePersistedState(state);
  }, [state]);

  useEffect(() => {
    const flush = () => flushPersistedState();
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushPersistedState();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVisibility);
      flushPersistedState();
      dropNavLayers(viewHistoryRef.current.map((h) => h.navId));
    };
  }, []);

  // Keep global AppPreferences mirrored into Vocab settings (without re-writing DOM theme/font)
  useEffect(() => {
    setState((prev) => {
      if (
        prev.settings.theme === prefs.theme &&
        prev.settings.textSize === prefs.textSize &&
        prev.settings.soundEnabled === prefs.soundEnabled &&
        prev.settings.speechAccent === prefs.speechAccent
      ) {
        return prev;
      }
      return {
        ...prev,
        settings: {
          ...prev.settings,
          theme: prefs.theme,
          textSize: prefs.textSize,
          soundEnabled: prefs.soundEnabled,
          speechAccent: prefs.speechAccent,
        },
      };
    });
  }, [prefs.theme, prefs.textSize, prefs.soundEnabled, prefs.speechAccent]);

  const words = useMemo(
    () =>
      buildHydratedWords({
        ...createInitialState(),
        customWords: state.customWords,
        wordOverrides: state.wordOverrides,
        deletedWordIds: state.deletedWordIds,
      }),
    [state.customWords, state.wordOverrides, state.deletedWordIds]
  );

  const wordById = useMemo(() => {
    const map = new Map<string, VocabWord>();
    for (const w of words) map.set(w.id, w);
    return map;
  }, [words]);

  const wordByLower = useMemo(() => {
    const map = new Map<string, VocabWord>();
    for (const w of words) {
      const key = w.w.trim().toLowerCase();
      if (!map.has(key)) map.set(key, w);
    }
    return map;
  }, [words]);

  const duplicateClusters = useMemo(() => findDuplicateClusters(words), [words]);

  const groups = useMemo(() => {
    const set = new Set<number>();
    for (const w of words) set.add(w.d);
    return Array.from(set).sort((a, b) => a - b);
  }, [words]);

  const todayKey = getLocalDateKey();

  const todaysRecord = useMemo(
    () =>
      ensureDailyLearningRecord(
        words,
        state.progressMap,
        state.dailyHistory,
        state.settings.dailyTarget,
        todayKey,
        state.settings.dailyAnchorGroup,
        state.settings.dailyAnchorDate
      ),
    [
      words,
      state.progressMap,
      state.dailyHistory,
      state.settings.dailyTarget,
      state.settings.dailyAnchorGroup,
      state.settings.dailyAnchorDate,
      todayKey,
    ]
  );

  const currentDailyGroup =
    todaysRecord.groupNumber ?? state.settings.dailyAnchorGroup ?? DEFAULT_DAILY_ANCHOR_GROUP;

  // Keep lightweight Hub summary updated whenever Vocab progress changes
  useEffect(() => {
    if (!isStorageReady) return;
    let studied = 0;
    let mastered = 0;
    let correct = 0;
    let attempted = 0;
    for (const p of Object.values(state.progressMap)) {
      if (p.status !== 'new' || Boolean(p.lastStudiedAt)) studied++;
      if (p.status === 'mastered') mastered++;
      const c = (p.practiceCorrect || 0) + (p.mockCorrect || 0);
      const w = (p.practiceIncorrect || 0) + (p.mockIncorrect || 0);
      correct += c;
      attempted += c + w;
    }
    updateHubSummary({
      vocab: {
        totalWords: words.length,
        groupsCount: groups.length,
        studied,
        mastered,
        attempted,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
        currentDailyGroup,
      },
    });
  }, [isStorageReady, state.progressMap, words.length, groups.length, currentDailyGroup, updateHubSummary]);

  const dailyGroupProgress = useMemo(
    () => getDailyGroupCompletionStats(words, state.progressMap, currentDailyGroup, 12),
    [words, state.progressMap, currentDailyGroup]
  );

  // Advance automatically to the next day ONLY when ALL words in the current day are studied AND >= 12 are mastered
  useEffect(() => {
    const maxGroup = groups.length > 0 ? groups[groups.length - 1] : 106;
    if (manualHoldGroupRef.current === currentDailyGroup) return;
    if (!dailyGroupProgress.isComplete || currentDailyGroup >= maxGroup) return;

    let nextIncomplete = currentDailyGroup + 1;
    while (
      nextIncomplete < maxGroup &&
      getDailyGroupCompletionStats(words, state.progressMap, nextIncomplete, 12).isComplete
    ) {
      nextIncomplete++;
    }

    if (nextIncomplete === currentDailyGroup || state.settings.dailyAnchorGroup === nextIncomplete) {
      return;
    }

    manualHoldGroupRef.current = null;
    const today = getLocalDateKey();
    setState((prev) => {
      if (prev.settings.dailyAnchorGroup === nextIncomplete) return prev;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          dailyAnchorGroup: nextIncomplete,
          dailyAnchorDate: today,
          dailyProgressionV2: true,
          dailyProgressionV3: true,
        },
      };
    });
  }, [words, state.progressMap, state.settings.dailyAnchorGroup, currentDailyGroup, dailyGroupProgress.isComplete, groups]);

  // Persist generated today's record so today's single-group set & studied progress stay synced in dailyHistory
  useEffect(() => {
    if (!isStorageReady) return;
    const stored = state.dailyHistory[todayKey];
    if (
      !stored ||
      stored.groupNumber !== todaysRecord.groupNumber ||
      stored.wordIds.length !== todaysRecord.wordIds.length ||
      stored.wordIds.some((id, idx) => id !== todaysRecord.wordIds[idx]) ||
      stored.completedWordIds.length !== todaysRecord.completedWordIds.length ||
      stored.completedWordIds.some((id, idx) => id !== todaysRecord.completedWordIds[idx])
    ) {
      setState((prev) => {
        const cur = prev.dailyHistory[todayKey];
        if (
          cur &&
          cur.groupNumber === todaysRecord.groupNumber &&
          cur.wordIds.length === todaysRecord.wordIds.length &&
          cur.wordIds.every((id, idx) => id === todaysRecord.wordIds[idx]) &&
          cur.completedWordIds.length === todaysRecord.completedWordIds.length &&
          cur.completedWordIds.every((id, idx) => id === todaysRecord.completedWordIds[idx])
        ) {
          return prev;
        }
        return {
          ...prev,
          dailyHistory: {
            ...prev.dailyHistory,
            [todayKey]: todaysRecord,
          },
        };
      });
    }
  }, [isStorageReady, state.dailyHistory, todayKey, todaysRecord]);

  const streak = useMemo(
    () => computeStudyStreak(state.activityByDate, state.dailyHistory),
    [state.activityByDate, state.dailyHistory]
  );

  const applyHistoryBack = useCallback(() => {
    const prev = viewHistoryRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('home');
      return;
    }
    const last = prev[prev.length - 1];
    setViewHistory((cur) => cur.slice(0, -1));
    setNavDirection('back');
    setActiveView(last.view);
    setSelectedGroup(last.group);
    setSelectedWordId(last.wordId);
    const restoreScroll = last.scrollY;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: restoreScroll, behavior: 'auto' });
      });
    });
  }, []);

  const navigateTo = useCallback(
    (
      view: AppView,
      opts?: {
        groupNumber?: number;
        wordId?: string;
        qbankSection?: 'verified' | 'mentor';
        practicePreset?: PracticePreset | null;
        mockPreset?: MockPreset | null;
        flashcardPreset?: FlashcardPreset | null;
      }
    ) => {
      soundService.playClick();
      const currentScrollY = typeof window !== 'undefined' ? window.scrollY || 0 : 0;

      // When stepping Next/Previous inside word_detail, keep original previous view on stack instead of pushing word_detail onto itself
      if (activeViewRef.current === 'word_detail' && view === 'word_detail') {
        if (opts && 'wordId' in opts) {
          setSelectedWordId(opts.wordId ?? null);
        }
        setActiveView('word_detail');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const navId = pushNavLayer(() => {
        soundService.playClick();
        applyHistoryBack();
      });

      const prevView = activeViewRef.current;
      const prevGroup = selectedGroupRef.current;
      const prevWordId = selectedWordIdRef.current;

      setViewHistory((prev) => {
        const trimmed = prev.length >= 21 ? prev.slice(1) : prev;
        if (prev.length >= 21) {
          dropNavLayers([prev[0].navId]);
        }
        return [
          ...trimmed,
          {
            view: prevView,
            group: prevGroup,
            wordId: prevWordId,
            scrollY: currentScrollY,
            navId,
          },
        ];
      });

      if (opts && 'groupNumber' in opts) {
        setSelectedGroup(opts.groupNumber ?? null);
      } else if (view !== 'groups' && view !== 'word_detail') {
        setSelectedGroup(null);
      }
      if (opts && 'wordId' in opts) {
        setSelectedWordId(opts.wordId ?? null);
      }
      if (opts && opts.qbankSection) {
        setQbankSection(opts.qbankSection);
      }
      if (opts && 'practicePreset' in opts) {
        setPracticePreset(opts.practicePreset ?? null);
        setActivePracticeReport(null);
      } else if (view !== 'practice') {
        setPracticePreset(null);
      }
      if (opts && 'mockPreset' in opts) {
        setMockPreset(opts.mockPreset ?? null);
        setActiveMockAttemptId(null);
      } else if (view !== 'mock_exam') {
        setMockPreset(null);
      }
      if (opts && 'flashcardPreset' in opts) {
        setFlashcardPreset(opts.flashcardPreset ?? null);
      } else if (view !== 'flashcards') {
        setFlashcardPreset(null);
      }
      setNavDirection('forward');
      setActiveView(view);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [applyHistoryBack]
  );

  const goBack = useCallback(() => {
    soundService.playClick();
    const prev = viewHistoryRef.current;
    if (prev.length === 0) {
      setNavDirection('back');
      setActiveView('home');
      return;
    }
    const last = prev[prev.length - 1];
    applyHistoryBack();
    popNavLayer(last.navId);
  }, [applyHistoryBack]);

  const openWordDetail = useCallback(
    (wordId: string, listContext?: string[]) => {
      if (listContext && listContext.length > 0) {
        setWordListContext(listContext);
      } else {
        const w = wordById.get(wordId);
        if (w) {
          const sameGroup = words.filter((item) => item.d === w.d).map((item) => item.id);
          setWordListContext(sameGroup);
        }
      }
      navigateTo('word_detail', { wordId });
    },
    [navigateTo, wordById, words]
  );

  const setResumePoint = useCallback((resume: LastResumePoint) => {
    setState((prev) => ({
      ...prev,
      lastResume: resume,
    }));
  }, []);

  const getProgress = useCallback(
    (wordId: string) => getWordProgress(state.progressMap, wordId),
    [state.progressMap]
  );

  /**
   * Marks a brand-new ('new') word as 'learning' when studied.
   * For already-studied words, NEVER resets Leitner box/status and NEVER double-counts Words Studied!
   */
  const markWordStudied = useCallback((wordId: string) => {
    const now = new Date();
    const nowIso = now.toISOString();
    const dateKey = getLocalDateKey(now);

    setState((prev) => {
      const existing = getWordProgress(prev.progressMap, wordId);
      const isFirstTimeStudied = existing.status === 'new';

      if (!isFirstTimeStudied) {
        // Already studied: preserve Leitner box, status, streak, and counts untouched; only backfill lastStudiedAt if missing
        const todayRec = prev.dailyHistory[dateKey];
        const needsDailySync =
          todayRec && todayRec.wordIds.includes(wordId) && !todayRec.completedWordIds.includes(wordId);

        if (existing.lastStudiedAt && !needsDailySync) {
          return prev;
        }

        const nextDailyHistory = needsDailySync
          ? {
              ...prev.dailyHistory,
              [dateKey]: {
                ...todayRec,
                completedWordIds: [...todayRec.completedWordIds, wordId],
              },
            }
          : prev.dailyHistory;

        return {
          ...prev,
          dailyHistory: nextDailyHistory,
          progressMap: existing.lastStudiedAt
            ? prev.progressMap
            : {
                ...prev.progressMap,
                [wordId]: {
                  ...existing,
                  lastStudiedAt: nowIso,
                  firstStudiedAt: existing.firstStudiedAt || nowIso,
                },
              },
        };
      }

      const updatedProgress: WordProgress = {
        ...existing,
        status: 'learning',
        leitnerBox: existing.leitnerBox || 1,
        firstStudiedAt: existing.firstStudiedAt || nowIso,
        lastStudiedAt: nowIso,
        nextReviewAt: existing.nextReviewAt || addDaysIso(now, LEITNER_INTERVAL_DAYS[1]),
      };

      const prevAct: DailyActivityStat = prev.activityByDate[dateKey] || {
        date: dateKey,
        wordsStudied: 0,
        questionsAttempted: 0,
        questionsCorrect: 0,
      };
      const prevStudiedIds = prevAct.studiedWordIds || [];
      const alreadyCountedToday = prevStudiedIds.includes(wordId);
      const nextStudiedIds = alreadyCountedToday ? prevStudiedIds : [...prevStudiedIds, wordId];

      const todayRec = prev.dailyHistory[dateKey];
      const nextDailyHistory = { ...prev.dailyHistory };
      if (todayRec && todayRec.wordIds.includes(wordId) && !todayRec.completedWordIds.includes(wordId)) {
        nextDailyHistory[dateKey] = {
          ...todayRec,
          completedWordIds: [...todayRec.completedWordIds, wordId],
        };
      }

      return {
        ...prev,
        progressMap: {
          ...prev.progressMap,
          [wordId]: updatedProgress,
        },
        dailyHistory: nextDailyHistory,
        activityByDate: {
          ...prev.activityByDate,
          [dateKey]: {
            ...prevAct,
            wordsStudied: alreadyCountedToday ? prevAct.wordsStudied : prevAct.wordsStudied + 1,
            studiedWordIds: nextStudiedIds,
          },
        },
      };
    });
  }, []);

  const setWordStatus = useCallback((wordId: string, status: WordStatus) => {
    const now = new Date();
    const nowIso = now.toISOString();
    const dateKey = getLocalDateKey(now);

    setState((prev) => {
      const existing = getWordProgress(prev.progressMap, wordId);
      const wasNew = existing.status === 'new';
      const becameMastered = status === 'mastered' && existing.status !== 'mastered';

      const totalAttempts =
        existing.practiceCorrect + existing.practiceIncorrect + existing.mockCorrect + existing.mockIncorrect;
      const totalWrong = existing.practiceIncorrect + existing.mockIncorrect;
      const nextAttemptsToMaster =
        becameMastered && totalAttempts > 0 ? totalAttempts : existing.attemptsToMaster;
      const nextFirstMasteredAttempts =
        becameMastered && totalAttempts > 0
          ? existing.firstMasteredAttempts ?? totalAttempts
          : existing.firstMasteredAttempts;
      const nextTimesMastered = becameMastered
        ? (existing.timesMastered ?? (existing.lastMasteredAt ? 1 : 0)) + 1
        : existing.timesMastered;
      const nextMasteryHistory =
        becameMastered && totalAttempts > 0
          ? [
              ...(existing.masteryHistory || []),
              { masteredAt: nowIso, attempts: totalAttempts, wrongBeforeMastery: totalWrong },
            ].slice(-5)
          : existing.masteryHistory;

      const nextBox: 1 | 2 | 3 | 4 | 5 =
        status === 'mastered' ? 5 : status === 'new' ? 1 : (Math.max(1, existing.leitnerBox) as 1 | 2 | 3 | 4 | 5);
      const nextProgDraft: WordProgress = {
        ...existing,
        status,
        leitnerBox: nextBox,
        attemptsToMaster: nextAttemptsToMaster,
        firstMasteredAttempts: nextFirstMasteredAttempts,
        timesMastered: nextTimesMastered,
      };
      const nextReviewAt =
        status === 'mastered'
          ? addDaysIso(now, getAdaptiveReviewIntervalDays(5, nextProgDraft))
          : status === 'learning'
          ? addDaysIso(now, LEITNER_INTERVAL_DAYS[nextBox])
          : null;

      const todayRec = prev.dailyHistory[dateKey];
      const nextDailyHistory = { ...prev.dailyHistory };
      if (status !== 'new' && todayRec && todayRec.wordIds.includes(wordId) && !todayRec.completedWordIds.includes(wordId)) {
        nextDailyHistory[dateKey] = {
          ...todayRec,
          completedWordIds: [...todayRec.completedWordIds, wordId],
        };
      }

      const prevAct: DailyActivityStat = prev.activityByDate[dateKey] || {
        date: dateKey,
        wordsStudied: 0,
        questionsAttempted: 0,
        questionsCorrect: 0,
      };
      let nextWordsStudied = prevAct.wordsStudied;
      let nextStudiedIds = prevAct.studiedWordIds || [];
      if (wasNew && status !== 'new' && !nextStudiedIds.includes(wordId)) {
        nextStudiedIds = [...nextStudiedIds, wordId];
        nextWordsStudied += 1;
      }

      let nextWordsMastered = prevAct.wordsMastered || 0;
      let nextMasteredIds = prevAct.masteredWordIds || [];
      if (becameMastered && !nextMasteredIds.includes(wordId)) {
        nextMasteredIds = [...nextMasteredIds, wordId];
        nextWordsMastered += 1;
      }

      return {
        ...prev,
        dailyHistory: nextDailyHistory,
        activityByDate: {
          ...prev.activityByDate,
          [dateKey]: {
            ...prevAct,
            wordsStudied: nextWordsStudied,
            studiedWordIds: nextStudiedIds,
            wordsMastered: nextWordsMastered,
            masteredWordIds: nextMasteredIds,
          },
        },
        progressMap: {
          ...prev.progressMap,
          [wordId]: {
            ...existing,
            status,
            leitnerBox: nextBox,
            consecutiveCorrect:
              status === 'mastered'
                ? 3
                : status === 'new'
                ? 0
                : Math.min(2, existing.consecutiveCorrect ?? 0),
            firstStudiedAt:
              status === 'new' ? null : existing.firstStudiedAt || existing.lastStudiedAt || nowIso,
            lastStudiedAt: status === 'new' ? null : nowIso,
            lastMasteredAt: becameMastered ? nowIso : existing.lastMasteredAt,
            attemptsToMaster: nextAttemptsToMaster,
            firstMasteredAttempts: nextFirstMasteredAttempts,
            timesMastered: nextTimesMastered,
            masteryHistory: nextMasteryHistory,
            nextReviewAt,
          },
        },
      };
    });
  }, []);

  const toggleWordBookmark = useCallback((wordId: string) => {
    soundService.playClick();
    setState((prev) => {
      const existing = getWordProgress(prev.progressMap, wordId);
      return {
        ...prev,
        progressMap: {
          ...prev.progressMap,
          [wordId]: {
            ...existing,
            bookmarked: !existing.bookmarked,
          },
        },
      };
    });
  }, []);

  const toggleQBankBookmark = useCallback((qId: string) => {
    soundService.playClick();
    setState((prev) => {
      const exists = prev.bookmarkedQBankIds.includes(qId);
      return {
        ...prev,
        bookmarkedQBankIds: exists
          ? prev.bookmarkedQBankIds.filter((id) => id !== qId)
          : [...prev.bookmarkedQBankIds, qId],
      };
    });
  }, []);

  const toggleMentorBookmark = useCallback((qId: string) => {
    soundService.playClick();
    setState((prev) => {
      const exists = prev.bookmarkedMentorIds.includes(qId);
      return {
        ...prev,
        bookmarkedMentorIds: exists
          ? prev.bookmarkedMentorIds.filter((id) => id !== qId)
          : [...prev.bookmarkedMentorIds, qId],
      };
    });
  }, []);

  const setCurrentDailyGroup = useCallback(
    (groupNum: number) => {
      const maxG = Math.max(106, ...groups);
      const clamped = Math.min(maxG, Math.max(1, Math.round(groupNum)));
      const targetStats = getDailyGroupCompletionStats(words, state.progressMap, clamped, 12);
      manualHoldGroupRef.current = targetStats.isComplete ? clamped : null;
      const anchor = getLocalDateKey();
      setState((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          dailyAnchorGroup: clamped,
          dailyAnchorDate: anchor,
          dailyProgressionV2: true,
          dailyProgressionV3: true,
        },
      }));
    },
    [groups, words, state.progressMap]
  );

  const addSearchHistory = useCallback((term: string) => {
    const clean = term.trim();
    if (clean.length < 2) return;
    const lower = clean.toLowerCase();
    setState((prev) => {
      const filtered = prev.searchHistory.filter((item) => item.toLowerCase() !== lower);
      return {
        ...prev,
        searchHistory: [clean, ...filtered].slice(0, 16),
      };
    });
  }, []);

  const removeSearchHistoryItem = useCallback((term: string) => {
    setState((prev) => ({
      ...prev,
      searchHistory: prev.searchHistory.filter((item) => item !== term),
    }));
  }, []);

  const clearSearchHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      searchHistory: [],
    }));
  }, []);

  const recordQuestionOutcome = useCallback(
    ({
      wordId,
      category,
      isCorrect,
      mode,
      question,
    }: {
      wordId?: string;
      category: PracticeCategory;
      isCorrect: boolean;
      mode: 'practice' | 'mock';
      question?: PracticeQuestion;
    }) => {
      const now = new Date();
      const nowIso = now.toISOString();
      const dateKey = getLocalDateKey(now);

      setState((prev) => {
        const nextCategoryStats = { ...prev.categoryStats };
        const curCat = nextCategoryStats[category] || { attempted: 0, correct: 0, incorrect: 0 };
        nextCategoryStats[category] = {
          attempted: curCat.attempted + 1,
          correct: curCat.correct + (isCorrect ? 1 : 0),
          incorrect: curCat.incorrect + (isCorrect ? 0 : 1),
        };

        const curAct: DailyActivityStat = prev.activityByDate[dateKey] || {
          date: dateKey,
          wordsStudied: 0,
          questionsAttempted: 0,
          questionsCorrect: 0,
        };
        const curDayCatStats = { ...(curAct.categoryStats || {}) };
        const curDayCat = curDayCatStats[category] || { attempted: 0, correct: 0, incorrect: 0 };
        curDayCatStats[category] = {
          attempted: curDayCat.attempted + 1,
          correct: curDayCat.correct + (isCorrect ? 1 : 0),
          incorrect: curDayCat.incorrect + (isCorrect ? 0 : 1),
        };

        let nextWordsStudied = curAct.wordsStudied;
        let nextStudiedIds = curAct.studiedWordIds || [];
        let nextWordsReviewed = curAct.wordsReviewed || 0;
        let nextReviewedIds = curAct.reviewedWordIds || [];
        let nextWordsMastered = curAct.wordsMastered || 0;
        let nextMasteredIds = curAct.masteredWordIds || [];

        const nextProgressMap = { ...prev.progressMap };
        if (wordId) {
          const existing = getWordProgress(prev.progressMap, wordId);
          const wasNew = existing.status === 'new';
          const practiceCorrect = existing.practiceCorrect + (mode === 'practice' && isCorrect ? 1 : 0);
          const practiceIncorrect = existing.practiceIncorrect + (mode === 'practice' && !isCorrect ? 1 : 0);
          const mockCorrect = existing.mockCorrect + (mode === 'mock' && isCorrect ? 1 : 0);
          const mockIncorrect = existing.mockIncorrect + (mode === 'mock' && !isCorrect ? 1 : 0);

          const prevStreak =
            typeof existing.consecutiveCorrect === 'number'
              ? existing.consecutiveCorrect
              : existing.status === 'mastered'
              ? 3
              : 0;
          const nextStreak = isCorrect ? prevStreak + 1 : 0;

          let nextBox: 1 | 2 | 3 | 4 | 5 = existing.leitnerBox;
          let nextStatus: WordStatus = existing.status;
          let nextReturnedToBox1 = existing.returnedToBox1Count ?? 0;

          if (isCorrect) {
            // 3 consecutive correct answers promote the word to Mastered; otherwise Learning & advance Leitner box
            if (nextStreak >= 3) {
              nextStatus = 'mastered';
              nextBox = Math.max(4, Math.min(5, existing.leitnerBox + 1)) as 1 | 2 | 3 | 4 | 5;
            } else {
              nextStatus = 'learning';
              nextBox = Math.min(5, existing.leitnerBox + 1) as 1 | 2 | 3 | 4 | 5;
            }
          } else {
            // Incorrect answer returns word to Box 1 per Leitner rules
            if (existing.leitnerBox > 1 || existing.status === 'mastered') {
              nextReturnedToBox1 += 1;
            }
            nextBox = 1;
            nextStatus = 'learning';
          }

          const becameMastered = nextStatus === 'mastered' && existing.status !== 'mastered';
          const totalAttempts = practiceCorrect + practiceIncorrect + mockCorrect + mockIncorrect;
          const totalWrong = practiceIncorrect + mockIncorrect;
          const nextAttemptsToMaster = becameMastered ? totalAttempts : existing.attemptsToMaster;
          const nextFirstMasteredAttempts = becameMastered
            ? existing.firstMasteredAttempts ?? totalAttempts
            : existing.firstMasteredAttempts;
          const nextTimesMastered = becameMastered
            ? (existing.timesMastered ?? (existing.lastMasteredAt ? 1 : 0)) + 1
            : existing.timesMastered;
          const nextMasteryHistory = becameMastered
            ? [
                ...(existing.masteryHistory || []),
                { masteredAt: nowIso, attempts: totalAttempts, wrongBeforeMastery: totalWrong },
              ].slice(-5)
            : existing.masteryHistory;

          const candidateProgress: WordProgress = {
            ...existing,
            status: nextStatus,
            leitnerBox: nextBox,
            consecutiveCorrect: nextStreak,
            practiceCorrect,
            practiceIncorrect,
            mockCorrect,
            mockIncorrect,
            returnedToBox1Count: nextReturnedToBox1,
            attemptsToMaster: nextAttemptsToMaster,
            firstMasteredAttempts: nextFirstMasteredAttempts,
            timesMastered: nextTimesMastered,
            masteryHistory: nextMasteryHistory,
            lastWrongAt: !isCorrect ? nowIso : existing.lastWrongAt,
          };
          const days = getAdaptiveReviewIntervalDays(nextBox, candidateProgress);
          const nextReviewAt = isCorrect ? addDaysIso(now, days) : nowIso;

          // Track unique newly studied words separately from review attempts
          if (wasNew) {
            if (!nextStudiedIds.includes(wordId)) {
              nextStudiedIds = [...nextStudiedIds, wordId];
              nextWordsStudied += 1;
            }
          } else if (!nextReviewedIds.includes(wordId)) {
            nextReviewedIds = [...nextReviewedIds, wordId];
            nextWordsReviewed += 1;
          }

          if (becameMastered && !nextMasteredIds.includes(wordId)) {
            nextMasteredIds = [...nextMasteredIds, wordId];
            nextWordsMastered += 1;
          }

          const priorReviewCount =
            existing.reviewCount ??
            existing.practiceCorrect + existing.practiceIncorrect + existing.mockCorrect + existing.mockIncorrect;

          nextProgressMap[wordId] = {
            ...candidateProgress,
            firstStudiedAt: existing.firstStudiedAt || existing.lastStudiedAt || nowIso,
            lastStudiedAt: existing.lastStudiedAt || nowIso,
            lastAttemptedAt: nowIso,
            lastReviewedAt: nowIso,
            lastMasteredAt: becameMastered ? nowIso : existing.lastMasteredAt,
            reviewCount: priorReviewCount + 1,
            nextReviewAt,
          };
        }

        const nextActivityByDate = {
          ...prev.activityByDate,
          [dateKey]: {
            ...curAct,
            wordsStudied: nextWordsStudied,
            wordsReviewed: nextWordsReviewed,
            wordsMastered: nextWordsMastered,
            studiedWordIds: nextStudiedIds,
            reviewedWordIds: nextReviewedIds,
            masteredWordIds: nextMasteredIds,
            questionsAttempted: curAct.questionsAttempted + 1,
            questionsCorrect: curAct.questionsCorrect + (isCorrect ? 1 : 0),
            categoryStats: curDayCatStats,
          },
        };

        // Persist missed question record for Wrong Answers Exam & prioritization
        const nextMissed = { ...(prev.missedQuestions || {}) };
        if (question) {
          const missedKey = question.wordId
            ? `${question.category}:${question.wordId}`
            : `${question.category}:${question.passageGroupId ? `${question.passageGroupId}:` : ''}${question.prompt.slice(0, 120)}`;
          const existingMissed = nextMissed[missedKey];
          if (!isCorrect) {
            nextMissed[missedKey] = {
              key: missedKey,
              wordId: question.wordId,
              targetWord: question.targetWord,
              category: question.category,
              difficulty: question.difficulty,
              passageGroupId: question.passageGroupId,
              passageOrder: question.passageOrder,
              passageTitle: question.passageTitle,
              passageText: question.passageText,
              questionFormat: question.questionFormat,
              prompt: question.prompt,
              contextSentence: question.contextSentence,
              options: question.options,
              correctIndex: question.correctIndex,
              explanation: question.explanation,
              explanationDetail: question.explanationDetail,
              wrongCount: (existingMissed?.wrongCount || 0) + 1,
              consecutiveCorrect: 0,
              lastWrongAt: nowIso,
            };
          } else if (existingMissed) {
            const nextMissedStreak = (existingMissed.consecutiveCorrect || 0) + 1;
            if (nextMissedStreak >= 3) {
              delete nextMissed[missedKey];
            } else {
              nextMissed[missedKey] = {
                ...existingMissed,
                consecutiveCorrect: nextMissedStreak,
              };
            }
          }
        }
        // Also prune any missedQuestion for this wordId once mastered 3-in-a-row
        if (wordId && nextProgressMap[wordId]?.status === 'mastered') {
          for (const [k, rec] of Object.entries(nextMissed)) {
            if (rec.wordId === wordId) {
              delete nextMissed[k];
            }
          }
        }

        const todayRec = prev.dailyHistory[dateKey];
        const nextDailyHistory = { ...prev.dailyHistory };
        if (wordId && todayRec && todayRec.wordIds.includes(wordId) && !todayRec.completedWordIds.includes(wordId)) {
          nextDailyHistory[dateKey] = {
            ...todayRec,
            completedWordIds: [...todayRec.completedWordIds, wordId],
          };
        }

        return {
          ...prev,
          categoryStats: nextCategoryStats,
          activityByDate: nextActivityByDate,
          dailyHistory: nextDailyHistory,
          progressMap: nextProgressMap,
          missedQuestions: nextMissed,
        };
      });
    },
    []
  );

  const saveMockExamAttempt = useCallback((attempt: MockExamAttempt) => {
    setState((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory],
    }));
  }, []);

  const reportDefectiveQuestion = useCallback(
    ({
      question,
      wasCorrect,
      mode,
      examAttemptId,
    }: {
      question: {
        category: PracticeCategory;
        wordId?: string;
        targetWord?: string;
        prompt: string;
      };
      wasCorrect: boolean | null;
      mode: 'practice' | 'mock';
      examAttemptId?: string;
    }) => {
      const defectKey = buildQuestionDefectKey(question);
      addDefectiveQuestionKey(defectKey);

      setState((prev) => {
        const existingKeys = prev.defectiveQuestionKeys || [];
        const alreadyExcluded = existingKeys.includes(defectKey);
        const nextDefectiveKeys = alreadyExcluded ? existingKeys : [...existingKeys, defectKey];

        const nextCategoryStats = { ...prev.categoryStats };
        const nextActivityByDate = { ...prev.activityByDate };
        const nextProgressMap = { ...prev.progressMap };
        const nextMissed = { ...(prev.missedQuestions || {}) };

        if (!alreadyExcluded) {
          // Prune matching missed-question entries so a defective item never traps the user
          for (const [k, rec] of Object.entries(nextMissed)) {
            if (
              buildQuestionDefectKey(rec) === defectKey ||
              (question.wordId && rec.wordId === question.wordId && rec.category === question.category)
            ) {
              delete nextMissed[k];
            }
          }

          if (wasCorrect !== null) {
            const curCat = nextCategoryStats[question.category];
            if (curCat) {
              nextCategoryStats[question.category] = {
                attempted: Math.max(0, curCat.attempted - 1),
                correct: Math.max(0, curCat.correct - (wasCorrect ? 1 : 0)),
                incorrect: Math.max(0, curCat.incorrect - (!wasCorrect ? 1 : 0)),
              };
            }

            const attemptObj = examAttemptId
              ? prev.examHistory.find((a) => a.id === examAttemptId)
              : undefined;
            const dateKey = attemptObj
              ? getLocalDateKey(new Date(attemptObj.completedAt))
              : getLocalDateKey();
            const curAct = nextActivityByDate[dateKey];
            if (curAct) {
              nextActivityByDate[dateKey] = {
                ...curAct,
                questionsAttempted: Math.max(0, curAct.questionsAttempted - 1),
                questionsCorrect: Math.max(0, curAct.questionsCorrect - (wasCorrect ? 1 : 0)),
              };
            }

            if (question.wordId) {
              const existing = getWordProgress(prev.progressMap, question.wordId);
              nextProgressMap[question.wordId] = {
                ...existing,
                practiceCorrect: Math.max(
                  0,
                  existing.practiceCorrect - (mode === 'practice' && wasCorrect ? 1 : 0)
                ),
                practiceIncorrect: Math.max(
                  0,
                  existing.practiceIncorrect - (mode === 'practice' && !wasCorrect ? 1 : 0)
                ),
                mockCorrect: Math.max(
                  0,
                  existing.mockCorrect - (mode === 'mock' && wasCorrect ? 1 : 0)
                ),
                mockIncorrect: Math.max(
                  0,
                  existing.mockIncorrect - (mode === 'mock' && !wasCorrect ? 1 : 0)
                ),
              };
            }
          }
        }

        const nextExamHistory = examAttemptId
          ? prev.examHistory.map((attempt) => {
              if (attempt.id !== examAttemptId) return attempt;
              let touched = false;
              const nextReviews = attempt.reviews.map((rev) => {
                if (buildQuestionDefectKey(rev) === defectKey && !rev.reportedDefective) {
                  touched = true;
                  return { ...rev, reportedDefective: true };
                }
                return rev;
              });
              return touched ? { ...attempt, reviews: nextReviews } : attempt;
            })
          : prev.examHistory;

        return {
          ...prev,
          defectiveQuestionKeys: nextDefectiveKeys,
          categoryStats: nextCategoryStats,
          activityByDate: nextActivityByDate,
          progressMap: nextProgressMap,
          missedQuestions: nextMissed,
          examHistory: nextExamHistory,
        };
      });

      setActivePracticeReport((prevReport) => {
        if (!prevReport) return prevReport;
        let touched = false;
        const nextReviews = prevReport.reviews.map((rev) => {
          if (buildQuestionDefectKey(rev) === defectKey && !rev.reportedDefective) {
            touched = true;
            return { ...rev, reportedDefective: true };
          }
          return rev;
        });
        return touched ? { ...prevReport, reviews: nextReviews } : prevReport;
      });
    },
    []
  );

  const addWord = useCallback(
    (input: Omit<VocabWord, 'id' | 'n' | 'isCustom'>): VocabWord => {
      const maxN = words.reduce((acc, w) => Math.max(acc, w.n), 1583);
      const created: VocabWord = {
        ...input,
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        n: maxN + 1,
        isCustom: true,
      };
      setState((prev) => ({
        ...prev,
        customWords: [...prev.customWords, created],
      }));
      return created;
    },
    [words]
  );

  const importWords = useCallback((newWords: VocabWord[]) => {
    if (newWords.length === 0) return;
    setState((prev) => ({
      ...prev,
      customWords: [...prev.customWords, ...newWords],
    }));
  }, []);

  const updateWord = useCallback((wordId: string, patch: Partial<VocabWord>) => {
    setState((prev) => {
      const customIdx = prev.customWords.findIndex((cw) => cw.id === wordId);
      if (customIdx !== -1) {
        const nextCustom = [...prev.customWords];
        nextCustom[customIdx] = { ...nextCustom[customIdx], ...patch };
        return { ...prev, customWords: nextCustom };
      }

      return {
        ...prev,
        wordOverrides: {
          ...prev.wordOverrides,
          [wordId]: {
            ...(prev.wordOverrides[wordId] || {}),
            ...patch,
          },
        },
      };
    });
  }, []);

  const restoreWordOriginal = useCallback((wordId: string) => {
    setState((prev) => {
      const nextOverrides = { ...prev.wordOverrides };
      delete nextOverrides[wordId];
      return {
        ...prev,
        wordOverrides: nextOverrides,
      };
    });
  }, []);

  const deleteWord = useCallback((wordId: string) => {
    setState((prev) => ({
      ...prev,
      customWords: prev.customWords.filter((cw) => cw.id !== wordId),
      deletedWordIds: prev.deletedWordIds.includes(wordId)
        ? prev.deletedWordIds
        : [...prev.deletedWordIds, wordId],
    }));
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      if (
        patch.theme !== undefined ||
        patch.textSize !== undefined ||
        patch.soundEnabled !== undefined ||
        patch.speechAccent !== undefined
      ) {
        updatePrefs({
          ...(patch.theme !== undefined ? { theme: patch.theme } : {}),
          ...(patch.textSize !== undefined ? { textSize: patch.textSize } : {}),
          ...(patch.soundEnabled !== undefined ? { soundEnabled: patch.soundEnabled } : {}),
          ...(patch.speechAccent !== undefined ? { speechAccent: patch.speechAccent } : {}),
        });
      }
      setState((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...patch,
        },
      }));
    },
    [updatePrefs]
  );

  const exportFullBackup = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importFullBackup = useCallback((jsonString: string): { ok: boolean; error?: string } => {
    try {
      const extracted = extractVocabStateFromBackupText(jsonString);
      if (!extracted) {
        return {
          ok: false,
          error: 'Invalid backup structure. Expected an IBA Total or Vocabulary JSON backup.',
        };
      }
      savePersistedState(extracted);
      setState(extracted);
      try {
        localStorage.setItem(EMBEDDED_VOCAB_SEED_KEY, '1');
      } catch {
        // Ignore
      }
      try {
        window.dispatchEvent(new CustomEvent(BACKUP_UPDATED_EVENT, { detail: { modules: ['vocab'] } }));
      } catch {
        // Ignore
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Unable to parse backup JSON.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...createInitialState(),
      customWords: prev.customWords,
      wordOverrides: prev.wordOverrides,
      deletedWordIds: prev.deletedWordIds,
      settings: prev.settings,
    }));
  }, []);

  const speakWord = useCallback(
    (word: string) => {
      soundService.speakWord(word, state.settings.speechAccent);
    },
    [state.settings.speechAccent]
  );

  const askConfirm = useCallback((options: ConfirmDialogOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setConfirmDialog({
        ...options,
        isOpen: true,
        resolve,
      });
    });
  }, []);

  const showNotice = useCallback(
    (title: string, message: string): Promise<void> => {
      return askConfirm({
        title,
        message,
        confirmLabel: 'OK',
        alertOnly: true,
      }).then(() => undefined);
    },
    [askConfirm]
  );

  const closeConfirm = useCallback((result: boolean) => {
    setConfirmDialog((prev) => {
      if (prev.resolve) prev.resolve(result);
      return { isOpen: false, title: '', message: '' };
    });
  }, []);

  const previousView = viewHistory.length > 0 ? viewHistory[viewHistory.length - 1].view : null;

  const value: VocabContextValue = {
    state,
    words,
    wordById,
    wordByLower,
    duplicateClusters,
    groups,
    todaysRecord,
    currentDailyGroup,
    dailyGroupProgress,
    streak,
    activeView,
    navDirection,
    previousView,
    canGoBack: viewHistory.length > 0,
    selectedGroup,
    selectedWordId,
    qbankSection,
    setQbankSection,
    practicePreset,
    mockPreset,
    clearMockPreset,
    flashcardPreset,
    clearFlashcardPreset,
    weakWordsUiState,
    setWeakWordsUiState,
    navigateTo,
    goBack,
    openWordDetail,
    wordListContext,
    groupSliderIndices,
    setGroupSliderIndex,
    addWord,
    importWords,
    updateWord,
    restoreWordOriginal,
    deleteWord,
    getProgress,
    markWordStudied,
    setWordStatus,
    toggleWordBookmark,
    toggleQBankBookmark,
    toggleMentorBookmark,
    setCurrentDailyGroup,
    addSearchHistory,
    removeSearchHistoryItem,
    clearSearchHistory,
    recordQuestionOutcome,
    saveMockExamAttempt,
    reportDefectiveQuestion,
    activeMockAttemptId,
    setActiveMockAttemptId,
    activePracticeReport,
    setActivePracticeReport,
    updateSettings,
    setResumePoint,
    exportFullBackup,
    importFullBackup,
    resetAllProgress,
    speakWord,
    confirmDialog,
    askConfirm,
    showNotice,
    closeConfirm,
  };

  return <VocabContext.Provider value={value}>{children}</VocabContext.Provider>;
};

export function useVocab(): VocabContextValue {
  const ctx = useContext(VocabContext);
  if (!ctx) throw new Error('useVocab must be used within VocabProvider');
  return ctx;
}
