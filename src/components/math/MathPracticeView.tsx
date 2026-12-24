import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  Play,
  RotateCcw,
  Send,
  Shuffle,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { formatOptionLetter, splitSolutionSteps } from '../../data/mathQuestionBank';
import { soundService } from '../../services/soundService';
import {
  MATH_BOOK_INDEX,
  MATH_CHAPTERS,
  MathChapter,
  MathDifficulty,
  MathPracticePreset,
  MathQuestion,
} from '../../types/math';

type PracticeModeOption = MathPracticePreset['mode'];
type OrderMode = 'sequential' | 'shuffled' | 'wrong_first';

const COUNT_PRESETS: Array<{ label: string; value: number | 'all' }> = [
  { label: '10', value: 10 },
  { label: '20', value: 20 },
  { label: '25', value: 25 },
  { label: '50', value: 50 },
  { label: 'All', value: 'all' },
];

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed || 1) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface MathPracticeReviewItem {
  question: MathQuestion;
  selectedIndex: number | null;
  isCorrect: boolean | null;
}

interface MathPracticeReport {
  id: string;
  title: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  timeConsumedSeconds: number;
  reviews: MathPracticeReviewItem[];
}

export const MathPracticeView: React.FC = () => {
  const {
    allQuestions,
    practiceQuestions,
    generatedQuestions,
    questionById,
    analytics,
    state,
    practicePreset,
    clearPracticePreset,
    getQuestionStats,
    recordAttempt,
    toggleBookmark,
    toggleManualImportant,
    updateSettings,
    navigateTo,
    showNotice,
    goBack,
  } = useMath();

  // Stage 1: Configuration
  const [mode, setMode] = useState<PracticeModeOption>(practicePreset?.mode ?? 'all');
  const [chapterFilter, setChapterFilter] = useState<MathChapter | 'all'>(
    practicePreset?.chapter ?? 'all'
  );
  const [difficulty, setDifficulty] = useState<MathDifficulty | 'mixed'>(
    practicePreset?.difficulty ?? 'mixed'
  );
  const [questionLimit, setQuestionLimit] = useState<number | 'all'>(
    practicePreset?.startAtQuestionId ? 'all' : (practicePreset?.questionLimit ?? 25)
  );
  const [customCountInput, setCustomCountInput] = useState<string>(
    practicePreset?.questionLimit && practicePreset.questionLimit !== 'all'
      ? String(practicePreset.questionLimit)
      : ''
  );
  const [orderMode, setOrderMode] = useState<OrderMode>('sequential');
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [customIds, setCustomIds] = useState<string[] | null>(practicePreset?.questionIds ?? null);
  const [sessionTitle, setSessionTitle] = useState<string>(
    practicePreset?.title ?? 'Math Practice Session'
  );

  // Stage 2: Scrollable list session + Stage 3: Report
  const [sessionQuestions, setSessionQuestions] = useState<MathQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [report, setReport] = useState<MathPracticeReport | null>(null);
  const [reportFilter, setReportFilter] = useState<'all' | 'incorrect' | 'correct' | 'unanswered'>(
    'all'
  );
  const [studyingQuestion, setStudyingQuestion] = useState<MathQuestion | null>(null);
  const [studyingChapter, setStudyingChapter] = useState<MathChapter | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [renderLimit, setRenderLimit] = useState(40);

  const sessionStartRef = useRef<number>(Date.now());
  const pendingScrollIdRef = useRef<string | null>(null);

  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);
  const manualImportantSet = useMemo(
    () => new Set(state.manualImportantIds),
    [state.manualImportantIds]
  );

  const activeWrongIdSet = useMemo(() => {
    const set = new Set<string>();
    for (const item of analytics.wrongQueue) {
      set.add(item.question.id);
    }
    return set;
  }, [analytics.wrongQueue]);

  // Build matching pool from configuration state
  const buildPool = (
    targetMode: PracticeModeOption,
    targetChapter: MathChapter | 'all',
    targetDiff: MathDifficulty | 'mixed',
    targetCustomIds: string[] | null
  ): MathQuestion[] => {
    let pool: MathQuestion[] = [];
    if (targetMode === 'custom_ids' && targetCustomIds) {
      pool = targetCustomIds
        .map((id) => questionById.get(id))
        .filter((q): q is MathQuestion => Boolean(q));
    } else if (targetMode === 'unattempted') {
      pool = allQuestions.filter((q) => getQuestionStats(q.id).attemptedCount === 0);
    } else if (targetMode === 'wrong') {
      pool = analytics.wrongQueue.map((w) => w.question);
    } else if (targetMode === 'bookmarked') {
      pool = allQuestions.filter((q) => bookmarkSet.has(q.id));
    } else if (targetMode === 'important') {
      pool = analytics.importantItems.map((i) => i.question);
    } else if (targetMode === 'additional_practice') {
      pool = practiceQuestions;
    } else if (targetMode === 'ai_generated') {
      pool = generatedQuestions;
    } else {
      pool = allQuestions;
    }

    if (targetChapter !== 'all') {
      pool = pool.filter((q) => q.chapter === targetChapter);
    }

    if (targetDiff !== 'mixed') {
      pool = pool.filter((q) => q.difficulty === targetDiff);
    }

    return pool;
  };

  const filteredPool = useMemo(
    () => buildPool(mode, chapterFilter, difficulty, customIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      mode,
      chapterFilter,
      difficulty,
      customIds,
      allQuestions,
      practiceQuestions,
      generatedQuestions,
      questionById,
      analytics.wrongQueue,
      analytics.importantItems,
      bookmarkSet,
      state.questionStats,
    ]
  );

  const launchQuestions = (
    pool: MathQuestion[],
    limit: number | 'all',
    order: OrderMode,
    seed: number,
    title: string,
    scrollToId?: string
  ) => {
    let ordered = [...pool];
    if (order === 'shuffled') {
      ordered = deterministicShuffle(ordered, seed);
    } else if (order === 'wrong_first') {
      ordered.sort((a, b) => {
        const aw = activeWrongIdSet.has(a.id) ? 0 : 1;
        const bw = activeWrongIdSet.has(b.id) ? 0 : 1;
        if (aw !== bw) return aw - bw;
        const ast = getQuestionStats(a.id);
        const bst = getQuestionStats(b.id);
        if (ast.attemptedCount !== bst.attemptedCount) {
          return ast.attemptedCount - bst.attemptedCount;
        }
        return a.numericOrder - b.numericOrder;
      });
    }

    const finalList =
      limit === 'all' ? ordered : ordered.slice(0, Math.max(1, Math.min(limit, ordered.length)));

    if (finalList.length === 0) {
      void showNotice(
        'No Matching Questions',
        'No questions match the current chapter, source, or difficulty filters.'
      );
      return;
    }

    let initialVisible = 40;
    if (scrollToId) {
      const idx = finalList.findIndex((q) => q.id === scrollToId);
      if (idx >= 40) initialVisible = idx + 15;
    }

    pendingScrollIdRef.current = scrollToId ?? null;
    setSessionTitle(title);
    setRenderLimit(initialVisible);
    setSessionQuestions(finalList);
    setAnswers({});
    setRevealedIds({});
    setReport(null);
    setStudyingQuestion(null);
    setStudyingChapter(null);
    setElapsedSec(0);
    sessionStartRef.current = Date.now();
  };

  const directLaunchRef = useRef(false);

  // Sync & auto-launch when navigated from Chapters, Q-Bank, Wrong, Important, or Bookmarks
  useEffect(() => {
    if (!practicePreset) return;

    const nextMode = practicePreset.mode;
    const nextChapter = practicePreset.chapter ?? 'all';
    const nextDiff = practicePreset.difficulty ?? 'mixed';
    const nextLimit = practicePreset.startAtQuestionId
      ? 'all'
      : (practicePreset.questionLimit ?? 'all');
    const nextCustomIds = practicePreset.questionIds ?? null;
    const nextTitle =
      practicePreset.title ??
      (nextChapter !== 'all' ? `${nextChapter} Practice` : 'Focused Math Practice');

    setMode(nextMode);
    setChapterFilter(nextChapter);
    setDifficulty(nextDiff);
    setQuestionLimit(nextLimit);
    setCustomCountInput(nextLimit !== 'all' ? String(nextLimit) : '');
    setOrderMode('sequential');
    setCustomIds(nextCustomIds);
    setSessionTitle(nextTitle);

    const shouldAutoStart =
      Boolean(practicePreset.startAtQuestionId) ||
      Boolean(practicePreset.questionIds?.length) ||
      Boolean(practicePreset.chapter && practicePreset.chapter !== 'all') ||
      nextMode !== 'all' ||
      Boolean(practicePreset.title);

    if (shouldAutoStart) {
      const pool = buildPool(nextMode, nextChapter, nextDiff, nextCustomIds);
      if (pool.length > 0) {
        directLaunchRef.current = true;
        launchQuestions(
          pool,
          nextLimit,
          'sequential',
          shuffleSeed,
          nextTitle,
          practicePreset.startAtQuestionId
        );
      }
    }

    clearPracticePreset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practicePreset]);

  // Session live timer while in Stage 2
  useEffect(() => {
    if (!sessionQuestions || report) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - sessionStartRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sessionQuestions, report]);

  // Scroll to target question (startAtQuestionId) or top on stage transitions
  useEffect(() => {
    if (!sessionQuestions && !report) return;
    const align = () => {
      if (sessionQuestions && pendingScrollIdRef.current) {
        const target = document.getElementById(`math-practice-q-${pendingScrollIdRef.current}`);
        pendingScrollIdRef.current = null;
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    const raf = window.requestAnimationFrame(align);
    const timer = window.setTimeout(align, 60);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [sessionQuestions, report]);

  const startConfiguredSession = () => {
    directLaunchRef.current = false;
    const nextSeed = orderMode === 'shuffled' ? shuffleSeed + 1 : shuffleSeed;
    if (orderMode === 'shuffled') setShuffleSeed(nextSeed);
    const autoTitle =
      mode === 'custom_ids'
        ? sessionTitle
        : chapterFilter !== 'all'
        ? `${chapterFilter} Practice`
        : mode === 'wrong'
        ? 'Wrong Questions Revision'
        : mode === 'important'
        ? 'Important Questions Drill'
        : mode === 'bookmarked'
        ? 'Bookmarked Questions Drill'
        : mode === 'additional_practice'
        ? 'Additional Practice Drill'
        : mode === 'ai_generated'
        ? 'AI Generated Math Drill'
        : mode === 'unattempted'
        ? 'Unattempted Questions Drill'
        : 'Math Practice Session';
    launchQuestions(filteredPool, questionLimit, orderMode, nextSeed, autoTitle);
  };

  const handleSelectOption = (question: MathQuestion, idx: number) => {
    const alreadySubmitted = answers[question.id] !== undefined;
    if (alreadySubmitted && state.settings.immediateExplanation) return;

    setAnswers((prev) => ({ ...prev, [question.id]: idx }));

    if (question.correctIndex !== null) {
      const isCorrect = idx === question.correctIndex;
      if (isCorrect) {
        soundService.playCorrect();
      } else {
        soundService.playIncorrect();
      }
      recordAttempt(question.id, idx, isCorrect);
    } else {
      soundService.playClick();
    }

    if (state.settings.immediateExplanation) {
      setRevealedIds((prev) => ({ ...prev, [question.id]: true }));
    }
  };

  const finalizePracticeReport = () => {
    if (!sessionQuestions) return;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const reviews: MathPracticeReviewItem[] = sessionQuestions.map((q) => {
      const sel = answers[q.id];
      if (sel === undefined) {
        unansweredCount++;
        return { question: q, selectedIndex: null, isCorrect: null };
      }
      if (q.correctIndex === null) {
        return { question: q, selectedIndex: sel, isCorrect: null };
      }
      const isCorrect = sel === q.correctIndex;
      if (isCorrect) correctCount++;
      else incorrectCount++;
      return { question: q, selectedIndex: sel, isCorrect };
    });

    const attempted = correctCount + incorrectCount;
    const accuracyPercent = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const timeConsumedSeconds = Math.max(
      1,
      Math.round((Date.now() - sessionStartRef.current) / 1000)
    );

    soundService.playVictory();
    setReportFilter('all');
    setSessionQuestions(null);
    setReport({
      id: `math-practice-${Date.now()}`,
      title: sessionTitle,
      completedAt: new Date().toISOString(),
      totalQuestions: sessionQuestions.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      accuracyPercent,
      timeConsumedSeconds,
      reviews,
    });
  };

  const handleApplyLimit = (nextLimit: number | 'all') => {
    setQuestionLimit(nextLimit);
    setCustomCountInput(nextLimit === 'all' ? '' : String(nextLimit));
  };

  const handleCustomCountChange = (raw: string) => {
    setCustomCountInput(raw);
    const trimmed = raw.trim();
    if (!trimmed) {
      setQuestionLimit('all');
      return;
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      setQuestionLimit(parsed);
    }
  };

  const chapterMeta = useMemo(() => {
    if (!studyingChapter) return null;
    const ch = MATH_CHAPTERS.find((c) => c.id === studyingChapter) || null;
    const idxItem = MATH_BOOK_INDEX.find((b) => b.chapterId === studyingChapter) || null;
    const qs = allQuestions.filter((q) => q.chapter === studyingChapter);
    let attempted = 0;
    let correct = 0;
    for (const q of qs) {
      const st = getQuestionStats(q.id);
      if (st.attemptedCount > 0) {
        attempted++;
        if (st.correctCount > st.incorrectCount) correct++;
      }
    }
    return {
      chapter: ch,
      bookPage: idxItem?.bookPage,
      total: qs.length,
      attempted,
      correct,
    };
  }, [studyingChapter, allQuestions, getQuestionStats]);

  // Shared In-Front Study Modals (Question Deep Review / Chapter Summary)
  const renderModals = () => (
    <>
      {studyingQuestion && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setStudyingQuestion(null)}
        >
          <div
            className="iba-modal-in w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {studyingQuestion.originalNumber} · {studyingQuestion.chapter}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  Step-by-Step Solution Review
                </h3>
                {studyingQuestion.examReference && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {studyingQuestion.examReference}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setStudyingQuestion(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                aria-label="Close solution modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {studyingQuestion.questionEn && (
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                {studyingQuestion.questionEn}
              </p>
            )}
            {studyingQuestion.questionBn && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {studyingQuestion.questionBn}
              </p>
            )}

            <div className="space-y-1.5">
              {studyingQuestion.options.map((opt, oIdx) => {
                const isAns = studyingQuestion.correctIndex === oIdx;
                return (
                  <div
                    key={oIdx}
                    className={`rounded-xl border px-3 py-2 text-xs sm:text-sm flex items-center justify-between gap-2 ${
                      isAns
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>
                      <span className="font-mono font-bold mr-2">
                        ({formatOptionLetter(oIdx)})
                      </span>
                      {opt}
                    </span>
                    {isAns && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                Correct Answer: {studyingQuestion.correctAnswerNote}
              </div>
              <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-decimal list-inside leading-relaxed">
                {splitSolutionSteps(studyingQuestion.explanation).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setStudyingQuestion(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                {report ? 'Back to Practice Report' : 'Back to Practice'}
              </button>
            </div>
          </div>
        </div>
      )}

      {studyingChapter && chapterMeta && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setStudyingChapter(null)}
        >
          <div
            className="iba-modal-in w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {chapterMeta.chapter?.chapterNumber ?? 'Chapter Reference'}
                  {chapterMeta.bookPage ? ` · Book p. ${chapterMeta.bookPage}` : ''}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {studyingChapter}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStudyingChapter(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Close chapter modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {chapterMeta.chapter?.description && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {chapterMeta.chapter.description}
              </p>
            )}

            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 dark:text-slate-400">Total Qs</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                  {chapterMeta.total}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 dark:text-slate-400">Attempted</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                  {chapterMeta.attempted}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-900">
                <div className="text-emerald-700 dark:text-emerald-400">Strong</div>
                <div className="text-base font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                  {chapterMeta.correct}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setStudyingChapter(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                {report ? 'Back to Practice Report' : 'Back to Practice'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  // =========================================================================
  // STAGE 3: Practice Result Report Screen (matching Vocab PracticeView.tsx)
  // =========================================================================
  if (report) {
    const filteredReviews = report.reviews.filter((r) => {
      if (reportFilter === 'incorrect') return r.isCorrect === false;
      if (reportFilter === 'correct') return r.isCorrect === true;
      if (reportFilter === 'unanswered') return r.selectedIndex === null;
      return true;
    });

    const wrongReviews = report.reviews.filter((r) => r.isCorrect === false);
    const wrongQuestionsOnly = wrongReviews.map((r) => r.question);

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-10">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setStudyingQuestion(null);
                setStudyingChapter(null);
                if (directLaunchRef.current) {
                  setReport(null);
                  goBack();
                } else {
                  setReport(null);
                }
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div className="min-w-0 truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
              Practice Report &middot; {report.accuracyPercent}%
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={startConfiguredSession}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Again</span>
            </button>
            <button
              type="button"
              onClick={() => {
                directLaunchRef.current = false;
                setReport(null);
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              Settings
            </button>
          </div>
        </div>

        {/* Scorecard */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Practice Report &middot; Wrong Answers &amp; Review
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {report.title} Complete
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {new Date(report.completedAt).toLocaleString()} &middot; Time:{' '}
              {formatSeconds(report.timeConsumedSeconds)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <ReportMetric label="Accuracy" value={`${report.accuracyPercent}%`} tone="emerald" />
            <ReportMetric label="Correct" value={String(report.correctCount)} tone="emerald" />
            <ReportMetric label="Incorrect" value={String(report.incorrectCount)} tone="rose" />
            <ReportMetric
              label={report.unansweredCount > 0 ? 'Attempted / Total' : 'Total Questions'}
              value={
                report.unansweredCount > 0
                  ? `${report.totalQuestions - report.unansweredCount} / ${report.totalQuestions}`
                  : String(report.totalQuestions)
              }
            />
          </div>

          {/* Wrong Questions Quick Summary Box */}
          {wrongReviews.length > 0 && (
            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>Questions You Got Wrong ({wrongReviews.length})</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    launchQuestions(
                      wrongQuestionsOnly,
                      'all',
                      'sequential',
                      1,
                      'Retry Wrong Math Questions'
                    )
                  }
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold self-start sm:self-auto transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Practice These Wrong Questions</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {wrongReviews.map((wr, i) => (
                  <button
                    key={`${wr.question.id}-wrong-chip-${i}`}
                    type="button"
                    onClick={() => setStudyingQuestion(wr.question)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:border-emerald-400 transition"
                  >
                    <span>{wr.question.originalNumber}</span>
                    <span className="text-[10px] font-medium text-slate-400">
                      ({wr.question.chapter})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Review Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `All (${report.reviews.length})` },
              { id: 'incorrect', label: `Incorrect (${report.incorrectCount})` },
              { id: 'correct', label: `Correct (${report.correctCount})` },
              ...(report.unansweredCount > 0
                ? [{ id: 'unanswered' as const, label: `Skipped (${report.unansweredCount})` }]
                : []),
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReportFilter(f.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                reportFilter === f.id
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Detailed Reviewed Question Cards */}
        <div className="space-y-3">
          {filteredReviews.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this filter.
            </div>
          ) : (
            filteredReviews.map((rev, idx) => {
              const q = rev.question;
              const steps = splitSolutionSteps(q.explanation);
              return (
                <div
                  key={`${q.id}-rev-${idx}`}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                          #{idx + 1} · {q.originalNumber}
                        </span>
                        <span>&middot;</span>
                        <button
                          type="button"
                          onClick={() => setStudyingChapter(q.chapter)}
                          className="text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          {q.chapter}
                        </button>
                        <span>&middot;</span>
                        <span className="capitalize">{q.difficulty}</span>
                        {q.examYear && (
                          <>
                            <span>&middot;</span>
                            <span>{q.examYear}</span>
                          </>
                        )}
                      </div>
                      {q.examReference && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {q.examReference}
                        </p>
                      )}
                      {q.questionEn && (
                        <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                          {q.questionEn}
                        </p>
                      )}
                      {q.questionBn && (state.settings.showBangla || !q.questionEn) && (
                        <p className="text-sm text-slate-600 dark:text-slate-300">{q.questionBn}</p>
                      )}
                    </div>

                    {rev.selectedIndex === null ? (
                      <span className="text-xs font-bold text-slate-400 shrink-0">Skipped</span>
                    ) : rev.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : rev.isCorrect === false ? (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt, oIdx) => {
                      const isCorrectOpt = q.correctIndex === oIdx;
                      const isUserOpt = rev.selectedIndex === oIdx;
                      let cls =
                        'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300';
                      if (isCorrectOpt) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isUserOpt && !isCorrectOpt) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-semibold';
                      }
                      return (
                        <div
                          key={oIdx}
                          className={`rounded-lg border px-3 py-2 flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>
                            <strong className="font-mono">({formatOptionLetter(oIdx)})</strong>{' '}
                            {opt}
                          </span>
                          {isUserOpt && (
                            <span className="text-[10px] uppercase font-bold shrink-0">
                              Your pick
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Correct Answer: {q.correctAnswerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStudyingQuestion(q)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Inspect Solution</span>
                      </button>
                    </div>
                    <ol className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                      {steps.map((s, sIdx) => (
                        <li key={sIdx}>{s}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {renderModals()}
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: Scrollable Vertical List Practice Session (matching Vocab)
  // =========================================================================
  if (sessionQuestions) {
    let answeredCount = 0;
    let liveCorrect = 0;
    let liveWrong = 0;
    for (const q of sessionQuestions) {
      const sel = answers[q.id];
      if (sel === undefined) continue;
      answeredCount++;
      if (q.correctIndex !== null) {
        if (sel === q.correctIndex) liveCorrect++;
        else liveWrong++;
      }
    }
    const progressPct =
      sessionQuestions.length > 0
        ? Math.round((answeredCount / sessionQuestions.length) * 100)
        : 0;

    return (
      <div className="max-w-3xl mx-auto space-y-4 pb-16">
        {/* Single Slim Sticky Top Action Bar */}
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 shadow-xs space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex items-center gap-2 min-w-0 text-slate-700 dark:text-slate-200 tabular-nums">
              <button
                type="button"
                onClick={() => {
                  setStudyingQuestion(null);
                  setStudyingChapter(null);
                  setSessionQuestions(null);
                  if (directLaunchRef.current) {
                    goBack();
                  }
                }}
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                {answeredCount}/{sessionQuestions.length}
              </span>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                {liveCorrect}&#10003;
              </span>
              <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                {liveWrong}&#10007;
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" />
                {formatSeconds(elapsedSec)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => updateSettings({ showBangla: !state.settings.showBangla })}
                className={`min-h-[36px] px-2.5 py-1 rounded-xl border text-[11px] font-semibold transition ${
                  state.settings.showBangla
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {state.settings.showBangla ? 'EN+বাং' : 'EN'}
              </button>

              <button
                type="button"
                onClick={finalizePracticeReport}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit</span>
              </button>
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Vertical Scrollable List of Questions (progressively batched for huge chapters) */}
        <div className="space-y-4">
          {sessionQuestions.slice(0, renderLimit).map((q, qIdx) => {
            const selected = answers[q.id];
            const isAnswered = selected !== undefined;
            const isRevealed = Boolean(revealedIds[q.id]);

            return (
              <div
                key={q.id}
                id={`math-practice-q-${q.id}`}
                className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3.5"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold tabular-nums">
                        Q{qIdx + 1}
                      </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {q.originalNumber}
                      </span>
                      <span>&middot;</span>
                      <button
                        type="button"
                        onClick={() => setStudyingChapter(q.chapter)}
                        className="hover:text-emerald-600 dark:hover:text-emerald-300 hover:underline text-left"
                      >
                        {q.chapter}
                      </button>
                      <span>&middot;</span>
                      <span className="capitalize">{q.difficulty}</span>
                      {q.examYear && (
                        <>
                          <span>&middot;</span>
                          <span className="text-slate-700 dark:text-slate-200">{q.examYear}</span>
                        </>
                      )}
                    </div>
                    {q.examReference && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 break-words leading-snug">
                        {q.examReference}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleManualImportant(q.id)}
                      className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl transition ${
                        manualImportantSet.has(q.id)
                          ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                          : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      title="Mark as Important"
                    >
                      <Star
                        className={`w-4 h-4 ${manualImportantSet.has(q.id) ? 'fill-current' : ''}`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id)}
                      className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl transition ${
                        bookmarkSet.has(q.id)
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      title="Bookmark Question"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${bookmarkSet.has(q.id) ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Question Stem */}
                <div className="space-y-2">
                  {q.questionEn && (
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                      {q.questionEn}
                    </p>
                  )}
                  {q.questionBn && (state.settings.showBangla || !q.questionEn) && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {q.questionBn}
                    </p>
                  )}
                </div>

                {q.hasMissingOptionInSource && (
                  <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 p-3 text-xs text-amber-800 dark:text-amber-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Source Audit Notice:</span> None of the
                      printed options matches the audited answer ({q.correctAnswerNote}).
                    </div>
                  </div>
                )}

                {/* Options */}
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = selected === oIdx;
                    const isRight = q.correctIndex === oIdx;

                    let styleClass =
                      'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-700 text-slate-900 dark:text-slate-100';

                    if (isRevealed && q.correctIndex !== null) {
                      if (isRight) {
                        styleClass =
                          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 font-semibold';
                      } else if (isSelected) {
                        styleClass =
                          'bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100';
                      }
                    } else if (isSelected) {
                      styleClass =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-semibold';
                    }

                    return (
                      <button
                        key={`${q.id}-opt-${oIdx}`}
                        type="button"
                        onClick={() => handleSelectOption(q, oIdx)}
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition ${styleClass}`}
                      >
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
                            ({formatOptionLetter(oIdx)})
                          </span>
                          <span className="break-words">{opt}</span>
                        </div>
                        {isRevealed && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {isRevealed && isSelected && q.correctIndex !== null && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Immediate Explanation or Peek Toggle */}
                {!state.settings.immediateExplanation && (
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isRevealed ? 'Hide Solution' : 'Show Solution'}</span>
                    </button>
                    {isAnswered && (
                      <span className="text-[11px] font-medium text-slate-400">Answered</span>
                    )}
                  </div>
                )}

                {isRevealed && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Correct Answer: {q.correctAnswerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStudyingQuestion(q)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Study Solution</span>
                      </button>
                    </div>
                    {q.sourceAuditNote && (
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        Audit note: {q.sourceAuditNote}
                      </p>
                    )}
                    <ol className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                      {splitSolutionSteps(q.explanation).map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {renderLimit < sessionQuestions.length && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setRenderLimit((n) => n + 40)}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              Load 40 More ({sessionQuestions.length - renderLimit} remaining)
            </button>
            <button
              type="button"
              onClick={() => setRenderLimit(sessionQuestions.length)}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition"
            >
              Show All {sessionQuestions.length}
            </button>
          </div>
        )}

        {/* Convenient bottom Submit & Report CTA too */}
        <div className="pt-2">
          <button
            type="button"
            onClick={finalizePracticeReport}
            className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            <span>
              Submit &amp; View Practice Report ({answeredCount}/{sessionQuestions.length})
            </span>
          </button>
        </div>

        {renderModals()}
      </div>
    );
  }

  // =========================================================================
  // STAGE 1: Practice Session Configuration View (matching Vocab)
  // =========================================================================
  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-8">
      <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={goBack}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
            Math Practice
          </span>
        </div>
        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
          {filteredPool.length.toLocaleString()} Qs
        </span>
      </div>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Configure Math Practice Session
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Answer questions vertically in one smooth list with instant solutions and full report.
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-2 text-right">
            <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              Matching Pool
            </div>
            <div className="text-lg font-extrabold text-emerald-900 dark:text-emerald-100 tabular-nums">
              {filteredPool.length.toLocaleString()} Qs
            </div>
          </div>
        </div>

        {/* Question Source Mode Pills */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Question Source
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ...(customIds && customIds.length > 0
                  ? [
                      {
                        id: 'custom_ids' as const,
                        label: `${sessionTitle} (${customIds.length})`,
                      },
                    ]
                  : []),
                { id: 'all' as const, label: `All (${allQuestions.length})` },
                { id: 'unattempted' as const, label: `Unattempted (${analytics.unattemptedCount})` },
                { id: 'wrong' as const, label: `Wrong Queue (${analytics.activeWrongCount})` },
                { id: 'important' as const, label: `Important (${analytics.totalImportantCount})` },
                { id: 'bookmarked' as const, label: `Bookmarked (${analytics.bookmarkedCount})` },
                {
                  id: 'additional_practice' as const,
                  label: `Extra Practice (${practiceQuestions.length})`,
                },
                {
                  id: 'ai_generated' as const,
                  label: `AI Generated (${generatedQuestions.length})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (opt.id !== 'custom_ids') setCustomIds(null);
                  setMode(opt.id);
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  mode === opt.id
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chapter & Difficulty */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Chapter
            </label>
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value as MathChapter | 'all')}
              className="min-h-[42px] w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Chapters ({MATH_CHAPTERS.length})</option>
              {MATH_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.chapterNumber}: {c.id}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Difficulty &amp; Language
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['mixed', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold capitalize transition ${
                    difficulty === diff
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {diff}
                </button>
              ))}
              <button
                type="button"
                onClick={() => updateSettings({ showBangla: !state.settings.showBangla })}
                className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold transition ml-auto ${
                  state.settings.showBangla
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {state.settings.showBangla ? 'EN + বাংলা' : 'EN Only'}
              </button>
            </div>
          </div>
        </div>

        {/* Order Mode + Immediate Feedback Toggle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Question Order
            </label>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'sequential', label: 'In Order' },
                  { id: 'shuffled', label: 'Shuffled' },
                  { id: 'wrong_first', label: 'Wrong / Unattempted First' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrderMode(o.id)}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                    orderMode === o.id
                      ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {o.id === 'shuffled' && <Shuffle className="w-3.5 h-3.5" />}
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Solution Display
            </label>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  immediateExplanation: !state.settings.immediateExplanation,
                })
              }
              className={`min-h-[38px] w-full sm:w-auto px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
                state.settings.immediateExplanation
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {state.settings.immediateExplanation
                ? 'Immediate Step-by-Step Solution (ON)'
                : 'Reveal Solutions at End-of-Session Report'}
            </button>
          </div>
        </div>

        {/* Questions per Session */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Questions per Session
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {COUNT_PRESETS.map((preset) => {
              const active = questionLimit === preset.value;
              return (
                <button
                  key={String(preset.value)}
                  type="button"
                  onClick={() => handleApplyLimit(preset.value)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold tabular-nums border transition ${
                    active
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <input
              type="number"
              min={1}
              max={Math.max(1, filteredPool.length)}
              value={customCountInput}
              onChange={(e) => handleCustomCountChange(e.target.value)}
              placeholder="Custom"
              aria-label="Custom number of questions"
              className="w-24 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs tabular-nums text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>

        {filteredPool.length === 0 ? (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>No questions match this filter combination.</span>
            <button
              type="button"
              onClick={() => {
                setMode('all');
                setChapterFilter('all');
                setDifficulty('mixed');
                setCustomIds(null);
              }}
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startConfiguredSession}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Play className="w-4 h-4" />
              <span>
                Start Practice Session (
                {questionLimit === 'all'
                  ? filteredPool.length
                  : Math.min(questionLimit, filteredPool.length)}{' '}
                Questions)
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('qbank')}
              className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              Question Bank
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

const ReportMetric: React.FC<{
  label: string;
  value: string;
  tone?: 'emerald' | 'rose';
}> = ({ label, value, tone }) => {
  const valueClass =
    tone === 'emerald'
      ? 'text-emerald-600 dark:text-emerald-400'
      : tone === 'rose'
      ? 'text-rose-600 dark:text-rose-400'
      : 'text-slate-900 dark:text-slate-100';

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 p-3">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 text-lg font-bold tabular-nums ${valueClass}`}>{value}</div>
    </div>
  );
};
