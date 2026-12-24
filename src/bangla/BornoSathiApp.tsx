import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Home,
  BookOpen,
  BookMarked,
  Dumbbell,
  ClipboardCheck,
  BarChart3,
  Search,
  Moon,
  Sun,
  Settings,
} from 'lucide-react';
import type {
  AppTab,
  BankQuestion,
  MockHistoryItem,
  QuestionBankData,
  UserNote,
  UserState,
} from './types/bank';
import {
  buildChaptersFromQuestions,
  createDefaultUserState,
  flushUserState,
  getEffectiveStarredIds,
  getWeakQuestionIds,
  isOptionCorrect,
  isQuestionStarred,
  loadUserState,
  mergeEditedQuestions,
  saveUserState,
  scheduleSaveUserState,
} from './lib/localStore';
import { registerWrongOptionSources } from './lib/wrongOptionNotes';
import { OfflineBanner } from './components/vocab/PWAInstallButton';
import { HomeTab } from './components/vocab/HomeTab';
import { GroupTab, type ChapterQuickStat } from './components/vocab/GroupTab';
import { BookTab } from './components/vocab/BookTab';
import {
  PracticeTab,
  type PracticeLaunchRequest,
  type PracticeMode,
} from './components/vocab/PracticeTab';
import { MockTab } from './components/vocab/MockTab';
import { ProgressTab } from './components/vocab/ProgressTab';
import { SearchOverlay } from './components/vocab/SearchOverlay';
import { SettingsPanel } from './components/vocab/SettingsPanel';
import { QuestionEditModal } from './components/vocab/QuestionEditModal';
import { PdfVerifyModal } from './components/vocab/PdfVerifyModal';
import { BanglaStudyModal } from './components/vocab/BanglaStudyModal';
import type { WorkDossier } from './lib/workDossierResolver';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { BACKUP_UPDATED_EVENT } from '../services/totalBackupService';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../utils/navHistory';

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'group', label: 'GROUP', icon: BookOpen },
  { id: 'book', label: 'BOOK', icon: BookMarked },
  { id: 'practice', label: 'PRACTICE', icon: Dumbbell },
  { id: 'mock', label: 'MOCK', icon: ClipboardCheck },
  { id: 'progress', label: 'PROGRESS', icon: BarChart3 },
];

export interface BornoSathiAppProps {
  bank: QuestionBankData;
  dossiers?: Record<string, WorkDossier>;
  initialDossiers?: Record<string, WorkDossier>;
  loadDossiers?: () => Promise<Record<string, WorkDossier>>;
  onReturnToHub: () => void;
  initialTab?: AppTab;
  initialOpenSettings?: boolean;
}

export default function BornoSathiApp({
  bank,
  dossiers: dossiersProp,
  initialDossiers,
  loadDossiers,
  onReturnToHub,
  initialTab = 'home',
  initialOpenSettings = false,
}: BornoSathiAppProps) {
  const { resolvedDark, updatePrefs, updateHubSummary } = useAppPreferences();
  const [dossiers, setDossiers] = useState<Record<string, WorkDossier>>(
    () => dossiersProp || initialDossiers || {},
  );
  const [state, setState] = useState<UserState>(() => ({
    ...loadUserState(),
    theme: resolvedDark ? 'dark' : 'light',
  }));
  const [activeTab, setActiveTab] = useState<AppTab>(initialTab);
  const [practiceMounted, setPracticeMounted] = useState<boolean>(initialTab === 'practice');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [practiceLaunch, setPracticeLaunch] = useState<PracticeLaunchRequest>(() => ({
    seq: initialTab === 'practice' ? 0 : 0,
    mode: 'all',
    chapterId: null,
    subtopic: null,
  }));
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<'all' | 'writer'>('all');
  const [settingsOpen, setSettingsOpen] = useState(initialOpenSettings);
  const [editingQuestion, setEditingQuestion] = useState<BankQuestion | null | undefined>(undefined);
  const [pdfModal, setPdfModal] = useState<{ page: number; part: 1 | 2 } | null>(null);
  const [inspectingStudy, setInspectingStudy] = useState<{
    question: BankQuestion;
    backLabel?: string;
  } | null>(null);

  const scrollByTabRef = useRef<Partial<Record<AppTab, number>>>({});
  const tabHistoryRef = useRef<Array<{ tab: AppTab; scrollY: number }>>([]);
  const groupListScrollRef = useRef<number>(0);
  const activeTabRef = useRef<AppTab>(activeTab);
  activeTabRef.current = activeTab;

  const activityOriginRef = useRef<{
    tab: AppTab;
    chapterId: string | null;
    scrollY: number;
  } | null>(null);
  const activityLayerIdRef = useRef<number | null>(null);
  const chapterLayerIdRef = useRef<number | null>(null);
  const searchLayerIdRef = useRef<number | null>(null);
  const settingsLayerIdRef = useRef<number | null>(null);
  const editLayerIdRef = useRef<number | null>(null);
  const pdfLayerIdRef = useRef<number | null>(null);
  const studyLayerIdRef = useRef<number | null>(null);

  const pdfUrlP1 = `/assets/aistudio/${bank.sourceFiles.part1}`;
  const pdfUrlP2 = `/assets/aistudio/${bank.sourceFiles.part2}`;

  // Clean up any pushed history layers if workspace unmounts
  useEffect(() => {
    return () => {
      flushUserState();
      const ids = [
        activityLayerIdRef.current,
        chapterLayerIdRef.current,
        searchLayerIdRef.current,
        settingsLayerIdRef.current,
        editLayerIdRef.current,
        pdfLayerIdRef.current,
        studyLayerIdRef.current,
      ].filter((id): id is number => id !== null);
      if (ids.length > 0) {
        dropNavLayers(ids);
      }
    };
  }, []);

  // Warm work dossiers during idle time so StudyModal opens instantly without slowing initial launch
  useEffect(() => {
    if (dossiersProp || Object.keys(dossiers).length > 0 || !loadDossiers) return;
    let cancelled = false;
    const run = () => {
      void loadDossiers().then((loaded) => {
        if (!cancelled && loaded) setDossiers(loaded);
      });
    };
    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    if (ric) {
      const id = ric(run, { timeout: 1500 });
      return () => {
        cancelled = true;
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(run, 650);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [dossiers, dossiersProp, loadDossiers]);

  // Keep offline wrong-option notes index synced during idle time so Bangla paints immediately
  useEffect(() => {
    const run = () => {
      registerWrongOptionSources(bank.questions, dossiers);
    };
    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    if (ric) {
      const id = ric(run, { timeout: 1000 });
      return () => {
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(run, 80);
    return () => {
      window.clearTimeout(timer);
    };
  }, [bank.questions, dossiers]);

  // Keep BornoSathi's local theme field synced with IBA's resolved dark mode
  useEffect(() => {
    const nextTheme = resolvedDark ? 'dark' : 'light';
    setState((prev) => (prev.theme === nextTheme ? prev : { ...prev, theme: nextTheme }));
  }, [resolvedDark]);

  // Debounced persistence so tapping options/stars never stalls the main thread
  useEffect(() => {
    scheduleSaveUserState(state, 280);
  }, [state]);

  useEffect(() => {
    const handleFlush = () => flushUserState();
    const handleVis = () => {
      if (document.visibilityState === 'hidden') flushUserState();
    };
    window.addEventListener('pagehide', handleFlush);
    window.addEventListener('beforeunload', handleFlush);
    document.addEventListener('visibilitychange', handleVis);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      window.removeEventListener('beforeunload', handleFlush);
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, []);

  // Reload if restored via IBA Total App Backup
  useEffect(() => {
    const onBackup = (ev: Event) => {
      const detail = (ev as CustomEvent<{ modules?: string[] }>).detail;
      if (!detail?.modules || detail.modules.includes('bangla')) {
        setState({ ...loadUserState(), theme: resolvedDark ? 'dark' : 'light' });
      }
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackup);
    return () => window.removeEventListener(BACKUP_UPDATED_EVENT, onBackup);
  }, [resolvedDark]);

  // Merge edited/custom questions ONLY when edits or custom questions change (never on every answer/star!)
  const questions = useMemo(
    () => mergeEditedQuestions(bank, state.questionEdits, state.customQuestions),
    [bank, state.questionEdits, state.customQuestions],
  );

  const chapters = useMemo(
    () => buildChaptersFromQuestions(bank, questions),
    [bank, questions],
  );

  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );
  const masteredSet = useMemo(() => new Set(state.masteredIds), [state.masteredIds]);
  const difficultSet = useMemo(() => new Set(state.difficultIds), [state.difficultIds]);
  const studiedSet = useMemo(() => new Set(state.studiedIds), [state.studiedIds]);
  const weakIds = useMemo(() => getWeakQuestionIds(state.questionStats), [state.questionStats]);

  // Single O(N) pass for all chapter stats across Home, Group, and Progress
  const chapterStatMap = useMemo(() => {
    const map = new Map<string, ChapterQuickStat>();
    for (const q of questions) {
      const chId = q.chapterId || `g_${q.chapterName}`;
      let cur = map.get(chId);
      if (!cur) {
        cur = { total: 0, mastered: 0, starred: 0 };
        map.set(chId, cur);
      }
      cur.total += 1;
      if (masteredSet.has(q.id)) cur.mastered += 1;
      if (starredSet.has(q.id)) cur.starred += 1;
    }
    return map;
  }, [questions, masteredSet, starredSet]);

  // Sync live summary counters back to the IBA hub card
  useEffect(() => {
    const stats = Object.values(state.questionStats || {});
    let attempted = 0;
    let totalAtt = 0;
    let totalCor = 0;
    for (const s of stats) {
      if ((s.attempts || 0) > 0) attempted += 1;
      totalAtt += s.attempts || 0;
      totalCor += s.correct || 0;
    }
    const accuracy = totalAtt > 0 ? Math.round((totalCor / totalAtt) * 100) : 0;
    const writersCount = chapters.filter((c) => c.isWriter).length;
    updateHubSummary({
      bangla: {
        totalQuestions: questions.length,
        writersCount,
        attempted,
        mastered: state.masteredIds.length,
        accuracy,
      },
    });
  }, [questions.length, chapters, state.questionStats, state.masteredIds.length, updateHubSummary]);

  const qMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const handleToggleStar = useCallback(
    (id: string) => {
      setState((prev) => {
        const q = qMap.get(id);
        const currentlyStarred = q ? isQuestionStarred(q, prev) : prev.starredIds.includes(id);
        const studiedIds = prev.studiedIds.includes(id)
          ? prev.studiedIds
          : [id, ...prev.studiedIds];
        if (currentlyStarred) {
          return {
            ...prev,
            studiedIds,
            starredIds: prev.starredIds.filter((x) => x !== id),
            unstarredAutoIds:
              q?.isImportant && !prev.unstarredAutoIds.includes(id)
                ? [id, ...prev.unstarredAutoIds]
                : prev.unstarredAutoIds,
          };
        }
        return {
          ...prev,
          studiedIds,
          starredIds: prev.starredIds.includes(id) ? prev.starredIds : [id, ...prev.starredIds],
          unstarredAutoIds: prev.unstarredAutoIds.filter((x) => x !== id),
        };
      });
    },
    [qMap],
  );

  const toggleId = useCallback((key: 'difficultIds' | 'masteredIds', id: string) => {
    setState((prev) => {
      const exists = prev[key].includes(id);
      const nextList = exists ? prev[key].filter((x) => x !== id) : [id, ...prev[key]];
      const studiedIds = prev.studiedIds.includes(id)
        ? prev.studiedIds
        : [id, ...prev.studiedIds];
      return { ...prev, [key]: nextList, studiedIds };
    });
  }, []);

  const handleToggleDifficult = useCallback((id: string) => toggleId('difficultIds', id), [toggleId]);
  const handleToggleMastered = useCallback((id: string) => toggleId('masteredIds', id), [toggleId]);

  const handleMarkStudied = useCallback((id: string) => {
    setState((prev) =>
      prev.studiedIds.includes(id) ? prev : { ...prev, studiedIds: [id, ...prev.studiedIds] },
    );
  }, []);

  const handleAddNote = useCallback((note: UserNote) => {
    setState((prev) => ({
      ...prev,
      userNotes: [note, ...prev.userNotes],
    }));
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      userNotes: prev.userNotes.filter((n) => n.id !== id),
    }));
  }, []);

  const handleRecordAnswer = useCallback(
    (questionId: string, selectedOption: string, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.questionStats[questionId] || {
          attempts: 0,
          correct: 0,
          incorrect: 0,
          lastAt: '',
          lastCorrect: false,
        };
        const now = new Date().toISOString();
        const updatedStat = {
          attempts: existing.attempts + 1,
          correct: existing.correct + (isCorrect ? 1 : 0),
          incorrect: existing.incorrect + (isCorrect ? 0 : 1),
          lastAt: now,
          lastCorrect: isCorrect,
        };
        const studiedIds = prev.studiedIds.includes(questionId)
          ? prev.studiedIds
          : [questionId, ...prev.studiedIds];
        const masteredIds =
          isCorrect && !prev.masteredIds.includes(questionId)
            ? [questionId, ...prev.masteredIds]
            : prev.masteredIds;
        return {
          ...prev,
          studiedIds,
          masteredIds,
          questionStats: { ...prev.questionStats, [questionId]: updatedStat },
          practiceHistory: [
            {
              id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              questionId,
              isCorrect,
              selectedOption,
              timestamp: now,
            },
            ...prev.practiceHistory,
          ].slice(0, 800),
        };
      });
    },
    [],
  );

  const handleSaveMockResult = useCallback(
    (result: MockHistoryItem) => {
      setState((prev) => {
        const stats = { ...prev.questionStats };
        const now = new Date().toISOString();
        for (const qId of result.questionIds) {
          const ans = result.answers[qId];
          if (!ans) continue;
          const q = qMap.get(qId);
          if (!q) continue;
          const isCorrect = isOptionCorrect(ans, q.correctAnswer);
          const cur = stats[qId] || {
            attempts: 0,
            correct: 0,
            incorrect: 0,
            lastAt: now,
            lastCorrect: isCorrect,
          };
          stats[qId] = {
            attempts: cur.attempts + 1,
            correct: cur.correct + (isCorrect ? 1 : 0),
            incorrect: cur.incorrect + (isCorrect ? 0 : 1),
            lastAt: now,
            lastCorrect: isCorrect,
          };
        }
        return {
          ...prev,
          questionStats: stats,
          mockHistory: [result, ...prev.mockHistory].slice(0, 100),
        };
      });
    },
    [qMap],
  );

  const handleSaveQuestion = useCallback((q: BankQuestion, isNew: boolean) => {
    setState((prev) => {
      if (isNew || q.isCustom) {
        const exists = prev.customQuestions.some((item) => item.id === q.id);
        return {
          ...prev,
          customQuestions: exists
            ? prev.customQuestions.map((item) => (item.id === q.id ? q : item))
            : [q, ...prev.customQuestions],
        };
      }
      return {
        ...prev,
        questionEdits: { ...prev.questionEdits, [q.id]: q },
      };
    });
  }, []);

  // History-aware overlays & chapter selection
  const restoreScrollY = useCallback((y: number) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'auto' });
      });
    });
  }, []);

  const handleSelectChapter = useCallback(
    (nextId: string | null) => {
      if (nextId) {
        groupListScrollRef.current = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
        if (chapterLayerIdRef.current !== null) {
          dropNavLayers([chapterLayerIdRef.current]);
          chapterLayerIdRef.current = null;
        }
        chapterLayerIdRef.current = pushNavLayer(() => {
          chapterLayerIdRef.current = null;
          setSelectedChapterId(null);
          restoreScrollY(groupListScrollRef.current);
        });
        setSelectedChapterId(nextId);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        if (chapterLayerIdRef.current !== null) {
          const id = chapterLayerIdRef.current;
          chapterLayerIdRef.current = null;
          popNavLayer(id);
        }
        setSelectedChapterId(null);
        restoreScrollY(groupListScrollRef.current);
      }
    },
    [restoreScrollY],
  );

  const openSearch = useCallback((mode: 'all' | 'writer' = 'all') => {
    setSearchMode(mode);
    if (searchLayerIdRef.current === null) {
      searchLayerIdRef.current = pushNavLayer(() => {
        searchLayerIdRef.current = null;
        setSearchOpen(false);
      });
    }
    setSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    if (searchLayerIdRef.current !== null) {
      const id = searchLayerIdRef.current;
      searchLayerIdRef.current = null;
      popNavLayer(id);
    }
    setSearchOpen(false);
  }, []);

  const openSettings = useCallback(() => {
    if (settingsLayerIdRef.current === null) {
      settingsLayerIdRef.current = pushNavLayer(() => {
        settingsLayerIdRef.current = null;
        setSettingsOpen(false);
      });
    }
    setSettingsOpen(true);
  }, []);

  const closeSettings = useCallback(() => {
    if (settingsLayerIdRef.current !== null) {
      const id = settingsLayerIdRef.current;
      settingsLayerIdRef.current = null;
      popNavLayer(id);
    }
    setSettingsOpen(false);
  }, []);

  const openEditing = useCallback((q: BankQuestion | null) => {
    if (editLayerIdRef.current === null) {
      editLayerIdRef.current = pushNavLayer(() => {
        editLayerIdRef.current = null;
        setEditingQuestion(undefined);
      });
    }
    setEditingQuestion(q);
  }, []);

  const closeEditing = useCallback(() => {
    if (editLayerIdRef.current !== null) {
      const id = editLayerIdRef.current;
      editLayerIdRef.current = null;
      popNavLayer(id);
    }
    setEditingQuestion(undefined);
  }, []);

  const handleOpenPdfVerify = useCallback((page: number, part: 1 | 2 = 1) => {
    if (pdfLayerIdRef.current === null) {
      pdfLayerIdRef.current = pushNavLayer(() => {
        pdfLayerIdRef.current = null;
        setPdfModal(null);
      });
    }
    setPdfModal({ page, part });
  }, []);

  const closePdfModal = useCallback(() => {
    if (pdfLayerIdRef.current !== null) {
      const id = pdfLayerIdRef.current;
      pdfLayerIdRef.current = null;
      popNavLayer(id);
    }
    setPdfModal(null);
  }, []);

  const openStudyModal = useCallback(
    (q: BankQuestion, backLabel?: string) => {
      if (Object.keys(dossiers).length === 0 && loadDossiers) {
        void loadDossiers().then((loaded) => {
          if (loaded) setDossiers(loaded);
        });
      }
      if (studyLayerIdRef.current === null) {
        studyLayerIdRef.current = pushNavLayer(() => {
          studyLayerIdRef.current = null;
          setInspectingStudy(null);
        });
      }
      setInspectingStudy({ question: q, backLabel });
    },
    [dossiers, loadDossiers],
  );

  const closeStudyModal = useCallback(() => {
    if (studyLayerIdRef.current !== null) {
      const id = studyLayerIdRef.current;
      studyLayerIdRef.current = null;
      popNavLayer(id);
    }
    setInspectingStudy(null);
  }, []);

  const applyRestoredOrigin = useCallback(
    (origin: { tab: AppTab; chapterId: string | null; scrollY: number }) => {
      setActiveTab(origin.tab);
      setSelectedChapterId(origin.tab === 'group' ? origin.chapterId : null);
      restoreScrollY(origin.scrollY);
    },
    [restoreScrollY],
  );

  const handleNavigate = useCallback(
    (tab: AppTab, opts?: { chapterId?: string; practiceMode?: string; subtopic?: string }) => {
      const curTab = activeTabRef.current;
      const curScroll = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
      scrollByTabRef.current[curTab] = curScroll;

      if (tab !== curTab && curTab !== 'practice' && curTab !== 'mock') {
        const last = tabHistoryRef.current[tabHistoryRef.current.length - 1];
        if (!last || last.tab !== curTab) {
          tabHistoryRef.current.push({ tab: curTab, scrollY: curScroll });
          if (tabHistoryRef.current.length > 20) tabHistoryRef.current.shift();
        } else {
          last.scrollY = curScroll;
        }
      }

      const isActivity = tab === 'practice' || tab === 'mock';
      const wasActivity = curTab === 'practice' || curTab === 'mock';

      if (isActivity && !wasActivity) {
        const origin = {
          tab: curTab,
          chapterId: curTab === 'group' ? selectedChapterId : null,
          scrollY: curScroll,
        };
        activityOriginRef.current = origin;
        if (activityLayerIdRef.current !== null) {
          dropNavLayers([activityLayerIdRef.current]);
          activityLayerIdRef.current = null;
        }
        activityLayerIdRef.current = pushNavLayer(() => {
          activityLayerIdRef.current = null;
          activityOriginRef.current = null;
          applyRestoredOrigin(origin);
        });
      } else if (!isActivity && wasActivity) {
        activityOriginRef.current = null;
        if (activityLayerIdRef.current !== null) {
          dropNavLayers([activityLayerIdRef.current]);
          activityLayerIdRef.current = null;
        }
      }

      if (tab === 'practice') {
        setPracticeMounted(true);
        if (opts && (opts.practiceMode || opts.chapterId || opts.subtopic)) {
          setPracticeLaunch((prev) => ({
            seq: prev.seq + 1,
            mode: (opts.practiceMode as PracticeMode) || 'all',
            chapterId: opts.chapterId || null,
            subtopic: opts.subtopic || null,
          }));
        }
      }

      if (tab === 'group') {
        if (opts?.chapterId) {
          if (chapterLayerIdRef.current !== null) {
            dropNavLayers([chapterLayerIdRef.current]);
            chapterLayerIdRef.current = null;
          }
          chapterLayerIdRef.current = pushNavLayer(() => {
            chapterLayerIdRef.current = null;
            setSelectedChapterId(null);
            restoreScrollY(groupListScrollRef.current);
          });
          setSelectedChapterId(opts.chapterId);
        } else if (curTab === 'group' && selectedChapterId !== null) {
          handleSelectChapter(null);
        }
      }

      setActiveTab(tab);

      if (tab === 'group' && opts?.chapterId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (isActivity) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const savedScroll = scrollByTabRef.current[tab] ?? 0;
        restoreScrollY(savedScroll);
      }
    },
    [applyRestoredOrigin, handleSelectChapter, restoreScrollY, selectedChapterId],
  );

  const handleUpdateState = useCallback(
    (patch: Partial<UserState>) => {
      if (patch.theme === 'dark' || patch.theme === 'light') {
        updatePrefs({ theme: patch.theme });
      }
      setState((prev) => ({ ...prev, ...patch }));
    },
    [updatePrefs],
  );

  const handleRestoreState = useCallback(
    (next: UserState) => {
      const merged: UserState = { ...next, theme: resolvedDark ? 'dark' : 'light' };
      saveUserState(merged);
      setState(merged);
    },
    [resolvedDark],
  );

  const handleResetProgress = useCallback(() => {
    setState((prev) => {
      const resetState: UserState = {
        ...createDefaultUserState(),
        theme: prev.theme,
        dailyGoal: prev.dailyGoal,
        negativeMarking: prev.negativeMarking,
        questionEdits: prev.questionEdits,
        customQuestions: prev.customQuestions,
        userNotes: prev.userNotes,
      };
      saveUserState(resetState);
      return resetState;
    });
  }, []);

  const handleExitToHub = useCallback(() => {
    flushUserState();
    onReturnToHub();
  }, [onReturnToHub]);

  const handleBackFromTab = useCallback(() => {
    const curTab = activeTabRef.current;
    const curScroll = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    scrollByTabRef.current[curTab] = curScroll;
    const prev = tabHistoryRef.current.pop();
    if (prev && prev.tab !== curTab) {
      setActiveTab(prev.tab);
      restoreScrollY(prev.scrollY);
    } else if (curTab !== 'home') {
      setActiveTab('home');
      restoreScrollY(scrollByTabRef.current['home'] ?? 0);
    } else {
      handleExitToHub();
    }
  }, [handleExitToHub, restoreScrollY]);

  const handleReturnFromActivity = useCallback(() => {
    if (activityLayerIdRef.current !== null) {
      const id = activityLayerIdRef.current;
      activityLayerIdRef.current = null;
      popNavLayer(id);
    }
    const origin = activityOriginRef.current;
    activityOriginRef.current = null;
    if (origin) {
      applyRestoredOrigin(origin);
    } else if (initialTab === 'practice' || initialTab === 'mock') {
      handleExitToHub();
    } else {
      setActiveTab('home');
      restoreScrollY(scrollByTabRef.current['home'] ?? 0);
    }
  }, [applyRestoredOrigin, handleExitToHub, initialTab, restoreScrollY]);

  const hideShellChrome = activeTab === 'practice' || activeTab === 'mock';

  return (
    <div className="bornosathi-scope min-h-screen bg-stone-100/80 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col">
      <OfflineBanner />

      {/* Compact Sticky Top Header (hidden during focused Practice & Mock screens) */}
      {!hideShellChrome && (
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur border-b border-stone-200 dark:border-stone-800 no-print">
          <div className="max-w-5xl mx-auto h-14 px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExitToHub}
                aria-label="Back to IBA Hub"
                title="Back to IBA"
                className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="flex items-center gap-2.5 shrink-0 cursor-pointer"
              >
                <img src="/bornosathi-icon.svg" alt="বর্ণসাথী" className="w-8 h-8 rounded-lg shrink-0" />
                <div className="font-serif font-bold text-base text-emerald-900 dark:text-emerald-400">
                  বর্ণসাথী
                </div>
              </button>
            </div>

            <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => openSearch('all')}
                aria-label="Search"
                className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleUpdateState({ theme: resolvedDark ? 'light' : 'dark' })}
                aria-label="Toggle theme"
                className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                {resolvedDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={openSettings}
                aria-label="Settings"
                className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main
        className={`flex-1 max-w-5xl w-full mx-auto px-3 sm:px-4 ${
          hideShellChrome ? 'pt-3 pb-8' : 'pt-4 pb-24 md:pb-8'
        }`}
      >
        {activeTab === 'home' && (
          <div className="iba-enter-fade">
            <HomeTab
              bookTitle={bank.bookTitle}
              processedPages={bank.processedPdfPages}
              totalPdfPages={bank.totalPdfPages}
              questions={questions}
              chapters={chapters}
              state={state}
              chapterStatMap={chapterStatMap}
              starredSet={starredSet}
              masteredSet={masteredSet}
              difficultSet={difficultSet}
              onNavigate={handleNavigate}
              onOpenSearch={openSearch}
              onToggleStar={handleToggleStar}
              onToggleDifficult={handleToggleDifficult}
              onToggleMastered={handleToggleMastered}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
              onEdit={(q) => openEditing(q)}
              onVerifyPdf={handleOpenPdfVerify}
              onInspectTopic={(q) => openStudyModal(q, 'হোমে ফিরে যান')}
            />
          </div>
        )}
        {activeTab === 'group' && (
          <div className="iba-enter-fade">
            <GroupTab
              questions={questions}
              chapters={chapters}
              state={state}
              chapterStatMap={chapterStatMap}
              starredSet={starredSet}
              masteredSet={masteredSet}
              difficultSet={difficultSet}
              selectedChapterId={selectedChapterId}
              onSelectChapter={handleSelectChapter}
              onToggleStar={handleToggleStar}
              onToggleDifficult={handleToggleDifficult}
              onToggleMastered={handleToggleMastered}
              onMarkStudied={handleMarkStudied}
              onEdit={(q) => openEditing(q)}
              onVerifyPdf={handleOpenPdfVerify}
              onStartChapterPractice={(chId, sub) =>
                handleNavigate('practice', {
                  practiceMode: 'all',
                  chapterId: chId,
                  subtopic: sub,
                })
              }
              onInspectTopic={(q) => openStudyModal(q, 'অধ্যায়ে ফিরে যান')}
              onBack={handleBackFromTab}
            />
          </div>
        )}
        {activeTab === 'book' && (
          <div className="iba-enter-fade">
            <BookTab onVerifyPdf={handleOpenPdfVerify} onBack={handleBackFromTab} />
          </div>
        )}
        {practiceMounted && (
          <div className={activeTab === 'practice' ? 'iba-enter-fade' : 'hidden'}>
            <PracticeTab
              questions={questions}
              chapters={chapters}
              state={state}
              starredSet={starredSet}
              masteredSet={masteredSet}
              difficultSet={difficultSet}
              weakIds={weakIds}
              launchRequest={practiceLaunch}
              onRecordAnswer={handleRecordAnswer}
              onToggleStar={handleToggleStar}
              onToggleDifficult={handleToggleDifficult}
              onToggleMastered={handleToggleMastered}
              onEdit={(q) => openEditing(q)}
              onVerifyPdf={handleOpenPdfVerify}
              onOpenChapter={(chId) => handleNavigate('group', { chapterId: chId })}
              onInspectTopic={openStudyModal}
              onExitBack={handleReturnFromActivity}
            />
          </div>
        )}
        {activeTab === 'mock' && (
          <div className="iba-enter-fade">
            <MockTab
              questions={questions}
              chapters={chapters}
              state={state}
              onSaveMockResult={handleSaveMockResult}
              onToggleStar={handleToggleStar}
              onToggleDifficult={handleToggleDifficult}
              onToggleMastered={handleToggleMastered}
              onVerifyPdf={handleOpenPdfVerify}
              onInspectTopic={openStudyModal}
              onExitBack={handleReturnFromActivity}
            />
          </div>
        )}
        {activeTab === 'progress' && (
          <div className="iba-enter-fade">
            <ProgressTab
              questions={questions}
              chapters={chapters}
              state={state}
              chapterStatMap={chapterStatMap}
              starredSet={starredSet}
              masteredSet={masteredSet}
              difficultSet={difficultSet}
              studiedSet={studiedSet}
              onNavigate={handleNavigate}
              onToggleStar={handleToggleStar}
              onBack={handleBackFromTab}
            />
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (hidden during focused Practice & Mock screens) */}
      {!hideShellChrome && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur border-t border-stone-200 dark:border-stone-800 pb-[env(safe-area-inset-bottom)] no-print"
        >
          <div className="grid grid-cols-6 h-15">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    active
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                  <span className="text-[9.5px] font-semibold tracking-wider leading-none">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Overlays & Modals */}
      <SearchOverlay
        open={searchOpen}
        initialMode={searchMode}
        onClose={closeSearch}
        questions={questions}
        state={state}
        onToggleStar={handleToggleStar}
        onToggleDifficult={handleToggleDifficult}
        onToggleMastered={handleToggleMastered}
        onEdit={(q) => openEditing(q)}
        onVerifyPdf={handleOpenPdfVerify}
        onOpenChapter={(chId) => handleNavigate('group', { chapterId: chId })}
        onInspectTopic={(q) => openStudyModal(q, 'খোঁজে ফিরে যান')}
      />
      <SettingsPanel
        open={settingsOpen}
        onClose={closeSettings}
        bookTitle={bank.bookTitle}
        totalQuestions={questions.length}
        totalWriters={chapters.filter((c) => c.isWriter).length}
        processedPages={bank.processedPdfPages}
        totalPdfPages={bank.totalPdfPages}
        state={state}
        onUpdateState={handleUpdateState}
        onRestoreState={handleRestoreState}
        onResetProgress={handleResetProgress}
        onAddQuestion={() => openEditing(null)}
        onOpenPdfVerify={(p) => handleOpenPdfVerify(p, 1)}
      />
      {editingQuestion !== undefined && (
        <QuestionEditModal
          question={editingQuestion}
          chapters={chapters}
          existingQuestions={questions}
          onClose={closeEditing}
          onSave={handleSaveQuestion}
        />
      )}
      <PdfVerifyModal
        pageNumber={pdfModal?.page ?? null}
        totalPages={pdfModal?.part === 2 ? 85 : 80}
        pdfUrl={pdfModal?.part === 2 ? pdfUrlP2 : pdfUrlP1}
        onChangePage={(p) =>
          setPdfModal((prev) => (prev ? { ...prev, page: p } : { page: p, part: 1 }))
        }
        onClose={closePdfModal}
      />
      <BanglaStudyModal
        question={inspectingStudy?.question ?? null}
        dossiers={dossiers}
        allQuestions={questions}
        onClose={closeStudyModal}
        onVerifyPdf={handleOpenPdfVerify}
        backLabel={inspectingStudy?.backLabel}
      />
    </div>
  );
}
