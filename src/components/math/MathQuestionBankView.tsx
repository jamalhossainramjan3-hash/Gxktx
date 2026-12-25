import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { classifyMathQuestionType, groupQuestionsByType, MathTypeGroup } from '../../data/mathTypeClassifier';
import { MATH_CHAPTERS, MathChapter, MathQuestion } from '../../types/math';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../../utils/navHistory';
import { MathQuestionCard } from './MathQuestionCard';

type BankSection = 'main' | 'practice' | 'generated' | 'audit';

interface MathQuestionBankViewProps {
  initialTab?: BankSection;
}

const PAGE_SIZE = 20;

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
};

function makeRouteKey(
  section: BankSection,
  chapter: MathChapter | null,
  type: string | null,
  search: string
): string {
  if (chapter && type) return `level3:${section}:${chapter}:${type}`;
  if (chapter) return `level2:${section}:${chapter}`;
  return `level1:${section}:${search.trim()}`;
}

export const MathQuestionBankView: React.FC<MathQuestionBankViewProps> = ({
  initialTab = 'main',
}) => {
  const {
    mainQuestions,
    practiceQuestions,
    generatedQuestions,
    auditSummary,
    state,
    getQuestionStats,
    toggleBookmark,
    toggleManualImportant,
    deleteGeneratedQuestion,
    updateSettings,
    navigateTo,
    askConfirm,
    registerSubBackHandler,
  } = useMath();

  const [section, setSection] = useState<BankSection>(initialTab);
  const [selectedChapter, setSelectedChapter] = useState<MathChapter | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showAllSolutions, setShowAllSolutions] = useState(false);
  const [transitionDir, setTransitionDir] = useState<'none' | 'forward' | 'back'>('none');

  const scrollMapRef = useRef<Record<string, number>>({});
  const pageMapRef = useRef<Record<string, number>>({});
  const navLayerIdsRef = useRef<number[]>([]);
  const isRestoringScrollRef = useRef(false);
  const restoreTimerRef = useRef<number | null>(null);
  const prevInitialTabRef = useRef<BankSection>(initialTab);

  const currentKey = makeRouteKey(section, selectedChapter, selectedType, search);
  const currentKeyRef = useRef(currentKey);
  currentKeyRef.current = currentKey;

  const stateRef = useRef({
    section,
    selectedChapter,
    selectedType,
    search,
    page,
    initialTab,
  });
  stateRef.current = { section, selectedChapter, selectedType, search, page, initialTab };

  const cancelPendingRestore = useCallback(() => {
    if (restoreTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(restoreTimerRef.current);
      restoreTimerRef.current = null;
    }
    isRestoringScrollRef.current = false;
  }, []);

  const saveCurrentPosition = useCallback(() => {
    if (typeof window === 'undefined' || isRestoringScrollRef.current) return;
    const key = currentKeyRef.current;
    scrollMapRef.current[key] = window.scrollY;
    pageMapRef.current[key] = stateRef.current.page;
  }, []);

  const restorePositionForKey = useCallback(
    (targetKey: string) => {
      cancelPendingRestore();
      const saved = scrollMapRef.current[targetKey] ?? 0;
      if (typeof window === 'undefined') return;
      isRestoringScrollRef.current = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: saved, behavior: 'auto' });
          restoreTimerRef.current = window.setTimeout(() => {
            if (Math.abs(window.scrollY - saved) > 4) {
              window.scrollTo({ top: saved, behavior: 'auto' });
            }
            isRestoringScrollRef.current = false;
            restoreTimerRef.current = null;
          }, 60);
        });
      });
    },
    [cancelPendingRestore]
  );

  const clearSubNavLayers = useCallback(() => {
    if (navLayerIdsRef.current.length > 0) {
      dropNavLayers(navLayerIdsRef.current);
      navLayerIdsRef.current = [];
    }
  }, []);

  // Continuously record scrollY for the active bank screen
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      if (isRestoringScrollRef.current) return;
      scrollMapRef.current[currentKeyRef.current] = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reset only when initialTab actually changes (e.g., switching between Q-Bank and Additional Practice)
  useEffect(() => {
    if (prevInitialTabRef.current === initialTab) return;
    prevInitialTabRef.current = initialTab;
    cancelPendingRestore();
    clearSubNavLayers();
    setSection(initialTab);
    setSelectedChapter(null);
    setSelectedType(null);
    setSearch('');
    setPage(1);
    setShowAllSolutions(false);
    setTransitionDir('none');
    scrollToTop();
  }, [initialTab, cancelPendingRestore, clearSubNavLayers]);

  // Drop any remaining sub-level history layers on unmount
  useEffect(() => {
    return () => {
      cancelPendingRestore();
      clearSubNavLayers();
      registerSubBackHandler(null, false);
    };
  }, [cancelPendingRestore, clearSubNavLayers, registerSubBackHandler]);

  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);
  const manualImportantSet = useMemo(
    () => new Set(state.manualImportantIds),
    [state.manualImportantIds]
  );

  const baseList: MathQuestion[] = useMemo(() => {
    if (section === 'main') return mainQuestions;
    if (section === 'practice') return practiceQuestions;
    if (section === 'generated') return generatedQuestions;
    return [];
  }, [section, mainQuestions, practiceQuestions, generatedQuestions]);

  const chapterGroupsMap = useMemo(() => {
    const byChapter = new Map<MathChapter, MathQuestion[]>();
    for (const item of baseList) {
      const list = byChapter.get(item.chapter);
      if (list) list.push(item);
      else byChapter.set(item.chapter, [item]);
    }
    const groupsMap = new Map<MathChapter, MathTypeGroup[]>();
    for (const meta of MATH_CHAPTERS) {
      const list = byChapter.get(meta.id);
      if (list && list.length > 0) {
        groupsMap.set(meta.id, groupQuestionsByType(meta.id, list));
      }
    }
    return groupsMap;
  }, [baseList]);

  const chapterDirectory = useMemo(() => {
    return MATH_CHAPTERS.map((meta) => {
      const groups = chapterGroupsMap.get(meta.id) ?? [];
      let questionCount = 0;
      for (const g of groups) questionCount += g.questions.length;
      return {
        meta,
        questionCount,
        typeCount: groups.length,
      };
    }).filter((row) => row.questionCount > 0);
  }, [chapterGroupsMap]);

  const activeChapterMeta = useMemo(
    () =>
      selectedChapter ? MATH_CHAPTERS.find((c) => c.id === selectedChapter) ?? null : null,
    [selectedChapter]
  );

  const chapterTypeGroups = useMemo(() => {
    if (!selectedChapter) return [];
    return chapterGroupsMap.get(selectedChapter) ?? [];
  }, [selectedChapter, chapterGroupsMap]);

  const activeTypeIndex = useMemo(() => {
    if (!selectedType) return -1;
    return chapterTypeGroups.findIndex((g) => g.type === selectedType);
  }, [selectedType, chapterTypeGroups]);

  const activeTypeGroup = activeTypeIndex >= 0 ? chapterTypeGroups[activeTypeIndex] : null;
  const prevTypeGroup = activeTypeIndex > 0 ? chapterTypeGroups[activeTypeIndex - 1] : null;
  const nextTypeGroup =
    activeTypeIndex >= 0 && activeTypeIndex < chapterTypeGroups.length - 1
      ? chapterTypeGroups[activeTypeIndex + 1]
      : null;

  const searchIndex = useMemo(() => {
    const ordered: Array<{ item: MathQuestion; hay: string }> = [];
    for (const meta of MATH_CHAPTERS) {
      const groups = chapterGroupsMap.get(meta.id);
      if (!groups) continue;
      for (const tg of groups) {
        for (const item of tg.questions) {
          const typeLabel = item.questionType || classifyMathQuestionType(item);
          const hay = `${item.originalNumber} ${item.questionEn || ''} ${item.questionBn || ''} ${item.examReference} ${item.examYear || ''} ${item.chapter} ${typeLabel}`
            .toLowerCase()
            .replace(/[–—−]/g, '-');
          ordered.push({ item, hay });
        }
      }
    }
    return ordered;
  }, [chapterGroupsMap]);

  const trimmedSearch = search.trim();

  const searchResults = useMemo(() => {
    if (!trimmedSearch || selectedChapter !== null) return [];
    const q = trimmedSearch.toLowerCase().replace(/[–—−]/g, '-');
    const results: MathQuestion[] = [];
    for (const entry of searchIndex) {
      if (entry.hay.includes(q)) results.push(entry.item);
    }
    return results;
  }, [trimmedSearch, selectedChapter, searchIndex]);

  const stepBackOneLevel = useCallback(
    (fromPopstate: boolean): boolean => {
      const cur = stateRef.current;

      // Level 3 (Type questions) -> Level 2 (Chapter types)
      if (cur.selectedChapter && cur.selectedType) {
        const targetKey = makeRouteKey(cur.section, cur.selectedChapter, null, cur.search);
        const restoredPage = pageMapRef.current[targetKey] ?? 1;
        saveCurrentPosition();
        if (!fromPopstate) {
          const layerId = navLayerIdsRef.current.pop();
          if (layerId !== undefined) popNavLayer(layerId);
        } else {
          navLayerIdsRef.current.pop();
        }
        currentKeyRef.current = targetKey;
        setTransitionDir('back');
        setSelectedType(null);
        setPage(restoredPage);
        setShowAllSolutions(false);
        restorePositionForKey(targetKey);
        return true;
      }

      // Level 2 (Chapter types) -> Level 1 (Chapters list)
      if (cur.selectedChapter) {
        const targetKey = makeRouteKey(cur.section, null, null, cur.search);
        const restoredPage = pageMapRef.current[targetKey] ?? 1;
        saveCurrentPosition();
        if (!fromPopstate) {
          const layerId = navLayerIdsRef.current.pop();
          if (layerId !== undefined) popNavLayer(layerId);
        } else {
          navLayerIdsRef.current.pop();
        }
        currentKeyRef.current = targetKey;
        setTransitionDir('back');
        setSelectedChapter(null);
        setSelectedType(null);
        setPage(restoredPage);
        setShowAllSolutions(false);
        restorePositionForKey(targetKey);
        return true;
      }

      // Sub-section (Extra Questions / AI Saved / PDF Audit) -> Root section
      if (cur.section !== cur.initialTab) {
        const targetSection: BankSection = cur.initialTab === 'audit' ? 'main' : cur.initialTab;
        const targetKey = makeRouteKey(targetSection, null, null, '');
        const restoredPage = pageMapRef.current[targetKey] ?? 1;
        saveCurrentPosition();
        if (!fromPopstate) {
          const layerId = navLayerIdsRef.current.pop();
          if (layerId !== undefined) popNavLayer(layerId);
        } else {
          navLayerIdsRef.current.pop();
        }
        currentKeyRef.current = targetKey;
        setTransitionDir('back');
        setSection(targetSection);
        setSelectedChapter(null);
        setSelectedType(null);
        setSearch('');
        setPage(restoredPage);
        setShowAllSolutions(false);
        restorePositionForKey(targetKey);
        return true;
      }

      return false;
    },
    [restorePositionForKey, saveCurrentPosition]
  );

  const isDrilledIn = Boolean(selectedChapter || selectedType || section !== initialTab);

  useEffect(() => {
    if (isDrilledIn) {
      registerSubBackHandler(() => stepBackOneLevel(false), true);
    } else {
      registerSubBackHandler(null, false);
    }
  }, [isDrilledIn, registerSubBackHandler, stepBackOneLevel]);

  const pushSubLayer = useCallback(() => {
    const id = pushNavLayer(() => {
      stepBackOneLevel(true);
    });
    navLayerIdsRef.current.push(id);
  }, [stepBackOneLevel]);

  const openSection = (next: BankSection) => {
    const cur = stateRef.current;
    const isReturningToRoot =
      next === cur.initialTab || (cur.initialTab === 'audit' && next === 'main');
    if (isReturningToRoot && cur.section !== next && !cur.selectedChapter) {
      stepBackOneLevel(false);
      return;
    }
    saveCurrentPosition();
    if (cur.section === cur.initialTab && next !== cur.initialTab) {
      pushSubLayer();
    } else if (isReturningToRoot) {
      clearSubNavLayers();
    }
    const targetKey = makeRouteKey(next, null, null, '');
    currentKeyRef.current = targetKey;
    setTransitionDir(isReturningToRoot ? 'back' : 'forward');
    setSection(next);
    setSelectedChapter(null);
    setSelectedType(null);
    setSearch('');
    setPage(1);
    setShowAllSolutions(false);
    scrollToTop();
  };

  const openChapter = (chapter: MathChapter) => {
    saveCurrentPosition();
    if (!stateRef.current.selectedChapter) {
      pushSubLayer();
    }
    const targetKey = makeRouteKey(stateRef.current.section, chapter, null, stateRef.current.search);
    currentKeyRef.current = targetKey;
    setTransitionDir('forward');
    setSelectedChapter(chapter);
    setSelectedType(null);
    setPage(1);
    setShowAllSolutions(false);
    scrollToTop();
  };

  const openType = (chapter: MathChapter, type: string) => {
    const cur = stateRef.current;
    saveCurrentPosition();
    if (!cur.selectedChapter) {
      pushSubLayer();
    }
    // Only push a new history layer when drilling in from Level 2;
    // stepping between Previous/Next Type stays at Level 3 so Back still returns to the chapter's type list.
    if (!cur.selectedType || cur.selectedChapter !== chapter) {
      pushSubLayer();
    }
    const targetKey = makeRouteKey(cur.section, chapter, type, cur.search);
    currentKeyRef.current = targetKey;
    setTransitionDir('forward');
    setSelectedChapter(chapter);
    setSelectedType(type);
    setPage(1);
    setShowAllSolutions(false);
    scrollToTop();
  };

  const goBackToChapters = () => {
    stepBackOneLevel(false);
  };

  const goBackToTypes = () => {
    stepBackOneLevel(false);
  };

  const handleSearchChange = (value: string) => {
    saveCurrentPosition();
    setSearch(value);
    setPage(1);
    const nextKey = makeRouteKey(
      stateRef.current.section,
      stateRef.current.selectedChapter,
      stateRef.current.selectedType,
      value
    );
    pageMapRef.current[nextKey] = 1;
    currentKeyRef.current = nextKey;
  };

  const enterClass =
    transitionDir === 'forward'
      ? 'iba-enter-forward'
      : transitionDir === 'back'
      ? 'iba-enter-back'
      : '';

  const handleDeleteGenerated = async (q: MathQuestion) => {
    const ok = await askConfirm({
      title: 'Delete AI Question',
      message: `Remove ${q.originalNumber} from your AI generated bank?`,
      confirmLabel: 'Delete',
      tone: 'danger',
    });
    if (ok) deleteGeneratedQuestion(q.id);
  };

  const renderCard = (q: MathQuestion) => (
    <MathQuestionCard
      key={`${q.id}-${showAllSolutions ? 'open' : 'closed'}`}
      question={q}
      stats={getQuestionStats(q.id)}
      isBookmarked={bookmarkSet.has(q.id)}
      isManualImportant={manualImportantSet.has(q.id)}
      showBangla={state.settings.showBangla}
      defaultShowSolution={showAllSolutions}
      onToggleBookmark={() => toggleBookmark(q.id)}
      onToggleImportant={() => toggleManualImportant(q.id)}
      onDeleteGenerated={
        q.source === 'ai_generated' ? () => void handleDeleteGenerated(q) : undefined
      }
    />
  );

  const renderPagination = (totalItems: number) => {
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (totalPages <= 1) return null;
    const safePage = Math.min(page, totalPages);
    return (
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => {
            const next = Math.max(1, safePage - 1);
            setPage(next);
            pageMapRef.current[currentKeyRef.current] = next;
            scrollToTop();
          }}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          Previous
        </button>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          Page {safePage} of {totalPages}
        </span>
        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => {
            const next = Math.min(totalPages, safePage + 1);
            setPage(next);
            pageMapRef.current[currentKeyRef.current] = next;
            scrollToTop();
          }}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          Next
        </button>
      </div>
    );
  };

  /* Dedicated Screen: PDF Import Audit */
  if (section === 'audit') {
    if (!auditSummary) {
      return (
        <div className="py-16 flex items-center justify-center">
          <div className="h-7 w-7 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
        </div>
      );
    }
    return (
      <div key="bank-audit" className={`max-w-4xl mx-auto space-y-5 ${enterClass}`}>
        <button
          type="button"
          onClick={() => openSection(initialTab === 'audit' ? 'main' : initialTab)}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Question Bank</span>
        </button>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              PDF Import Audit
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Verified counts, printed typos, corrected keys, and missing options across all{' '}
              {MATH_CHAPTERS.length} imported chapters.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Main Bank</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {auditSummary.actualMainCount}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Extra Questions</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {auditSummary.actualPracticeCount}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Total Imported</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {auditSummary.totalPdfQuestions}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">4-opt / 5-opt</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {auditSummary.fourOptionCount} / {auditSummary.fiveOptionCount}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {auditSummary.chapterCounts.map((ch) => (
              <div
                key={ch.chapter}
                className="rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {ch.chapter}
                </span>
                <span className="tabular-nums text-slate-600 dark:text-slate-400">
                  {ch.mainCount} + {ch.practiceCount} ={' '}
                  <strong className="text-emerald-700 dark:text-emerald-400">{ch.total}</strong>
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Source Notes &amp; Corrections ({auditSummary.sourceDiscrepancyNotes.length})
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl">
              {auditSummary.sourceDiscrepancyNotes.map((entry) => (
                <div key={entry.id} className="p-3 text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {entry.chapter} #{entry.originalNumber}:
                    </span>{' '}
                    <span className="text-slate-600 dark:text-slate-300">{entry.issue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {auditSummary.duplicateClustersInSource.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Duplicate Questions in Source (
                {auditSummary.duplicateClustersInSource.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {auditSummary.duplicateClustersInSource.map((cl, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1"
                  >
                    <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {cl.questionNumbers.join(', ')}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">{cl.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  /* Dedicated Screen: Level 3 — Questions inside a Selected Type */
  if (selectedChapter && activeTypeGroup) {
    const totalPages = Math.max(1, Math.ceil(activeTypeGroup.questions.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const pageItems = activeTypeGroup.questions.slice(
      (safePage - 1) * PAGE_SIZE,
      safePage * PAGE_SIZE
    );
    const hasAnyBangla = activeTypeGroup.questions.some(
      (q) => q.questionBn && q.questionBn.trim().length > 0
    );

    return (
      <div
        key={`bank-type-${selectedChapter}-${activeTypeGroup.type}`}
        className={`max-w-3xl mx-auto space-y-5 ${enterClass}`}
      >
        <div className="space-y-3">
          <button
            type="button"
            onClick={goBackToTypes}
            className="min-h-[38px] inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{activeChapterMeta?.id ?? selectedChapter}</span>
          </button>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {activeChapterMeta?.chapterNumber} · Type {activeTypeIndex + 1} ·{' '}
              {activeTypeGroup.questions.length}{' '}
              {activeTypeGroup.questions.length === 1 ? 'question' : 'questions'}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {activeTypeGroup.type}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => setShowAllSolutions((s) => !s)}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {showAllSolutions ? 'Hide All Answers' : 'Show All Answers'}
            </button>
            {hasAnyBangla && (
              <button
                type="button"
                onClick={() => updateSettings({ showBangla: !state.settings.showBangla })}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
                  state.settings.showBangla
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {state.settings.showBangla ? 'English + বাংলা' : 'English Only'}
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">{pageItems.map(renderCard)}</div>

        {renderPagination(activeTypeGroup.questions.length)}

        {(prevTypeGroup || nextTypeGroup) && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevTypeGroup ? (
              <button
                type="button"
                onClick={() => openType(selectedChapter, prevTypeGroup.type)}
                className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-3.5 transition flex items-center gap-2.5"
              >
                <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Previous Type
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {prevTypeGroup.type}
                  </div>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextTypeGroup && (
              <button
                type="button"
                onClick={() => openType(selectedChapter, nextTypeGroup.type)}
                className="text-right rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-3.5 transition flex items-center justify-end gap-2.5"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Next Type
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {nextTypeGroup.type}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  /* Dedicated Screen: Level 2 — Types inside a Selected Chapter */
  if (selectedChapter) {
    const totalInChapter = chapterTypeGroups.reduce((sum, g) => sum + g.questions.length, 0);
    return (
      <div key={`bank-ch-${selectedChapter}`} className={`max-w-4xl mx-auto space-y-5 ${enterClass}`}>
        <div className="space-y-2">
          <button
            type="button"
            onClick={goBackToChapters}
            className="min-h-[38px] inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {section === 'practice'
                ? 'Extra Questions'
                : section === 'generated'
                ? 'AI Saved Questions'
                : 'All Chapters'}
            </span>
          </button>

          <div className="space-y-1">
            {activeChapterMeta && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {activeChapterMeta.chapterNumber}
              </p>
            )}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {selectedChapter}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
              {totalInChapter} {totalInChapter === 1 ? 'question' : 'questions'} ·{' '}
              {chapterTypeGroups.length} {chapterTypeGroups.length === 1 ? 'type' : 'types'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chapterTypeGroups.map((group, idx) => (
            <button
              key={group.type}
              type="button"
              onClick={() => openType(selectedChapter, group.type)}
              className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 sm:p-5 transition flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  Type {idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition leading-snug">
                  {group.type}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {group.questions.length}{' '}
                  {group.questions.length === 1 ? 'question' : 'questions'}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 transition" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* Dedicated Screen: Level 1 — Chapters Directory (plus Search Results) */
  const isSubSection = section !== initialTab;
  const sectionTitle =
    section === 'practice'
      ? 'Extra Questions'
      : section === 'generated'
      ? 'AI Saved Questions'
      : 'Chapters';

  const totalSearchPages = Math.max(1, Math.ceil(searchResults.length / PAGE_SIZE));
  const safeSearchPage = Math.min(page, totalSearchPages);
  const searchPageItems = searchResults.slice(
    (safeSearchPage - 1) * PAGE_SIZE,
    safeSearchPage * PAGE_SIZE
  );

  return (
    <div key={`bank-root-${section}`} className={`max-w-5xl mx-auto space-y-5 ${enterClass}`}>
      {isSubSection && (
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => openSection(initialTab)}
            className="min-h-[38px] inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Question Bank</span>
          </button>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {sectionTitle}
          </h2>
        </div>
      )}

      {baseList.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search questions, chapters, or types..."
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {section === 'generated' && generatedQuestions.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No AI-generated mathematics questions saved yet.
          </p>
          <button
            type="button"
            onClick={() => navigateTo('ai_generator')}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open AI Question Generator</span>
          </button>
        </div>
      ) : trimmedSearch ? (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} for &ldquo;
              {trimmedSearch}&rdquo;
            </p>
            {searchResults.length > 0 && (
              <button
                type="button"
                onClick={() => setShowAllSolutions((s) => !s)}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {showAllSolutions ? 'Hide All Answers' : 'Show All Answers'}
              </button>
            )}
          </div>

          {searchResults.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No matching questions found.
              </p>
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">{searchPageItems.map(renderCard)}</div>
              {renderPagination(searchResults.length)}
            </>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {chapterDirectory.map(({ meta, questionCount, typeCount }) => (
              <button
                key={meta.id}
                type="button"
                onClick={() => openChapter(meta.id)}
                className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 sm:p-5 transition flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {meta.chapterNumber}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                    {meta.id}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {questionCount} {questionCount === 1 ? 'question' : 'questions'} · {typeCount}{' '}
                    {typeCount === 1 ? 'type' : 'types'}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 transition" />
              </button>
            ))}
          </div>

          {section === 'main' && initialTab === 'main' && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {practiceQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => openSection('practice')}
                  className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 transition flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                      Extra Questions
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                      {practiceQuestions.length} book set questions
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0" />
                </button>
              )}

              {generatedQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => openSection('generated')}
                  className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 transition flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                      AI Saved Questions
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                      {generatedQuestions.length} saved questions
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0" />
                </button>
              )}

              <button
                type="button"
                onClick={() => openSection('audit')}
                className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 p-4 transition flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition">
                    PDF Import Audit
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                    {auditSummary ? `${auditSummary.sourceDiscrepancyNotes.length} notes & corrections` : 'Source audit & counts'}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 shrink-0" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
