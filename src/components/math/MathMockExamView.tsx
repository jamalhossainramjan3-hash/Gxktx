import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eraser,
  Flag,
  History,
  Layers,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { formatOptionLetter, splitSolutionSteps } from '../../data/mathQuestionBank';
import {
  MATH_CHAPTERS,
  MathChapter,
  MathDifficulty,
  MathExamPresetType,
  MathMockAttempt,
  MathMockReviewItem,
  MathQuestion,
} from '../../types/math';

type MockPhase = 'setup' | 'running' | 'result' | 'history';
type ReviewTab = 'wrong' | 'unanswered' | 'correct' | 'all';

const PRESET_LABELS: Array<{ id: MathExamPresetType; label: string; desc: string }> = [
  { id: 'full_mock', label: 'Full Mock', desc: 'Balanced mix across all chapters' },
  {
    id: 'chapter_mock',
    label: 'Chapter-wise Mock',
    desc: 'Restrict questions strictly to selected chapters',
  },
  { id: 'random_practice', label: 'Random Practice', desc: 'Shuffled mixed bank set' },
  { id: 'previous_questions', label: 'Previous Exam Bank', desc: 'Main PDF Banks (All Chapters)' },
  { id: 'additional_practice', label: 'Additional Practice', desc: 'PDF Extra Practice Sets' },
  { id: 'important_questions', label: 'Important Questions', desc: 'IBA, multi-exam & starred bank' },
  { id: 'wrong_questions', label: 'Wrong Questions', desc: 'Active spaced-revision queue' },
  { id: 'ai_generated', label: 'AI Generated', desc: 'Your saved AI practice bank' },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const MathMockExamView: React.FC = () => {
  const {
    allQuestions,
    mainQuestions,
    practiceQuestions,
    generatedQuestions,
    questionById,
    analytics,
    state,
    mockPreset,
    clearMockPreset,
    activeMockAttemptId,
    setActiveMockAttemptId,
    saveMockAttempt,
    getQuestionStats,
    recordAttempt,
    askConfirm,
    showNotice,
    updateSettings,
    goBack,
  } = useMath();

  // Setup state
  const [phase, setPhase] = useState<MockPhase>(activeMockAttemptId ? 'result' : 'setup');
  const [examType, setExamType] = useState<MathExamPresetType>(mockPreset?.examType ?? 'full_mock');
  const [examTitle, setExamTitle] = useState<string>(mockPreset?.title ?? 'Competitive Math Mock');
  const [questionCount, setQuestionCount] = useState<number>(
    mockPreset?.questionCount ?? state.settings.defaultMockCount
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(
    mockPreset?.durationMinutes ?? state.settings.defaultMockDurationMinutes
  );
  const [selectedChapters, setSelectedChapters] = useState<MathChapter[]>(
    mockPreset?.chapters && mockPreset.chapters.length > 0
      ? mockPreset.chapters
      : MATH_CHAPTERS.map((c) => c.id)
  );
  const [showChapterSelector, setShowChapterSelector] = useState<boolean>(
    Boolean(mockPreset?.chapters && mockPreset.chapters.length > 0) ||
      mockPreset?.examType === 'chapter_mock'
  );
  const [difficulty, setDifficulty] = useState<MathDifficulty | 'mixed'>('mixed');
  const [sourceFilter, setSourceFilter] = useState<
    'all' | 'pdf_main' | 'pdf_practice' | 'ai_generated'
  >(mockPreset?.sourceFilter ?? 'all');
  const [prioritizeWrongUnattempted, setPrioritizeWrongUnattempted] = useState<boolean>(true);
  const [positiveMark, setPositiveMark] = useState<number>(state.settings.positiveMark);
  const [negativeMark, setNegativeMark] = useState<number>(state.settings.negativeMark);

  // Active Exam state
  const [examQuestions, setExamQuestions] = useState<MathQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(0);
  const [activeExamTitle, setActiveExamTitle] = useState('Competitive Math Mock');

  // Result Review state
  const [currentResult, setCurrentResult] = useState<MathMockAttempt | null>(() =>
    activeMockAttemptId
      ? state.mockHistory.find((h) => h.id === activeMockAttemptId) || null
      : null
  );
  const [reviewTab, setReviewTab] = useState<ReviewTab>('wrong');
  const [retrySelection, setRetrySelection] = useState<Record<string, number>>({});
  const resultOriginRef = useRef<'setup' | 'history' | 'external'>(
    activeMockAttemptId ? 'external' : 'setup'
  );

  // Sync preset when navigated from Chapters, QBank, Wrong, Important, or AI Generator
  useEffect(() => {
    if (!mockPreset) return;
    setPhase('setup');
    setExamType(mockPreset.examType);
    if (mockPreset.title) setExamTitle(mockPreset.title);
    if (mockPreset.questionCount) setQuestionCount(mockPreset.questionCount);
    if (mockPreset.durationMinutes) setDurationMinutes(mockPreset.durationMinutes);
    if (mockPreset.chapters && mockPreset.chapters.length > 0) {
      setSelectedChapters(mockPreset.chapters);
      setShowChapterSelector(true);
    } else {
      setSelectedChapters(MATH_CHAPTERS.map((c) => c.id));
      setShowChapterSelector(mockPreset.examType === 'chapter_mock');
    }
    if (mockPreset.sourceFilter) setSourceFilter(mockPreset.sourceFilter);
  }, [mockPreset]);

  // Pre-chapter base pool (filtered by mode, source, difficulty, and scorable status)
  const preChapterPool = useMemo(() => {
    let base: MathQuestion[] = [];
    if (examType === 'previous_questions') {
      base = mainQuestions;
    } else if (examType === 'additional_practice') {
      base = practiceQuestions;
    } else if (examType === 'important_questions') {
      base = analytics.importantItems.map((i) => i.question);
    } else if (examType === 'wrong_questions') {
      base = analytics.wrongQueue.map((w) => w.question);
    } else if (examType === 'ai_generated') {
      base = generatedQuestions;
    } else {
      base = allQuestions;
    }

    if (
      examType === 'full_mock' ||
      examType === 'chapter_mock' ||
      examType === 'random_practice'
    ) {
      if (sourceFilter !== 'all') {
        base = base.filter((q) => q.source === sourceFilter);
      }
    }

    if (difficulty !== 'mixed') {
      base = base.filter((q) => q.difficulty === difficulty);
    }

    return base.filter((q) => q.correctIndex !== null);
  }, [
    examType,
    mainQuestions,
    practiceQuestions,
    analytics.importantItems,
    analytics.wrongQueue,
    generatedQuestions,
    allQuestions,
    sourceFilter,
    difficulty,
  ]);

  const chapterPoolCounts = useMemo(() => {
    const counts = new Map<MathChapter, number>();
    for (const c of MATH_CHAPTERS) counts.set(c.id, 0);
    for (const q of preChapterPool) {
      counts.set(q.chapter, (counts.get(q.chapter) ?? 0) + 1);
    }
    return counts;
  }, [preChapterPool]);

  // Final eligible scorable pool respecting chapter selection across all exam modes
  const candidatePool = useMemo(() => {
    const cSet = new Set(selectedChapters);
    if (examType === 'chapter_mock' || selectedChapters.length < MATH_CHAPTERS.length) {
      return preChapterPool.filter((q) => cSet.has(q.chapter));
    }
    return preChapterPool;
  }, [preChapterPool, selectedChapters, examType]);

  const finishExamRef = useRef<() => void>(() => {});

  const submitExamAndScore = (forceZeroTime: boolean = false) => {
    const consumed = forceZeroTime
      ? totalDurationSeconds
      : Math.max(1, totalDurationSeconds - secondsLeft);

    let attemptedCount = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const chapterAgg = new Map<
      MathChapter,
      { total: number; attempted: number; correct: number; incorrect: number; unanswered: number }
    >();

    const reviews: MathMockReviewItem[] = examQuestions.map((q) => {
      const sel = examAnswers[q.id];
      const isUnanswered = sel === undefined;
      const isCorrect = !isUnanswered && q.correctIndex !== null && sel === q.correctIndex;

      if (isUnanswered) {
        unansweredCount++;
      } else {
        attemptedCount++;
        if (isCorrect) correctCount++;
        else incorrectCount++;
      }

      const row = chapterAgg.get(q.chapter) || {
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
      };
      row.total++;
      if (isUnanswered) {
        row.unanswered++;
      } else {
        row.attempted++;
        if (isCorrect) row.correct++;
        else row.incorrect++;
      }
      chapterAgg.set(q.chapter, row);

      return {
        questionId: q.id,
        originalNumber: q.originalNumber,
        chapter: q.chapter,
        difficulty: q.difficulty,
        selectedIndex: isUnanswered ? null : sel,
        correctIndex: q.correctIndex,
        isCorrect,
        isUnanswered,
        markedForReview: Boolean(flaggedIds[q.id]),
      };
    });

    const totalMarks =
      Math.round((correctCount * positiveMark - incorrectCount * negativeMark) * 100) / 100;
    const maxMarks = Math.round(examQuestions.length * positiveMark * 100) / 100;
    const accuracyPercent =
      attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 1000) / 10 : 0;
    const avgSecondsPerQuestion =
      examQuestions.length > 0 ? Math.round(consumed / examQuestions.length) : 0;

    const chapterBreakdown = Array.from(chapterAgg.entries()).map(([chapter, data]) => ({
      chapter,
      ...data,
      accuracyPercent:
        data.attempted > 0 ? Math.round((data.correct / data.attempted) * 1000) / 10 : 0,
    }));

    const attempt: MathMockAttempt = {
      id: `math-mock-${Date.now()}`,
      title: activeExamTitle,
      examType,
      completedAt: new Date().toISOString(),
      durationMinutes: Math.max(1, Math.round(totalDurationSeconds / 60)),
      timeConsumedSeconds: consumed,
      totalQuestions: examQuestions.length,
      attemptedCount,
      correctCount,
      incorrectCount,
      unansweredCount,
      positiveMark,
      negativeMark,
      totalMarks,
      maxMarks,
      accuracyPercent,
      avgSecondsPerQuestion,
      chapterBreakdown,
      reviews,
    };

    saveMockAttempt(attempt);
    resultOriginRef.current = 'setup';
    setCurrentResult(attempt);
    setRetrySelection({});
    setReviewTab(incorrectCount > 0 ? 'wrong' : unansweredCount > 0 ? 'unanswered' : 'all');
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  finishExamRef.current = () => submitExamAndScore(false);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          submitExamAndScore(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, totalDurationSeconds, examQuestions.length]);

  const handleStartExam = () => {
    if (candidatePool.length === 0) {
      void showNotice(
        'No Questions Match',
        'No scorable questions match your selected exam filters. Adjust chapter, difficulty, or source.'
      );
      return;
    }

    const desiredCount = Math.max(1, Math.min(questionCount, candidatePool.length));
    let selected: MathQuestion[];

    if (prioritizeWrongUnattempted && examType !== 'wrong_questions') {
      const wrongBucket: MathQuestion[] = [];
      const unattemptedBucket: MathQuestion[] = [];
      const restBucket: MathQuestion[] = [];

      for (const q of shuffleArray(candidatePool)) {
        const rev = state.wrongRevisions[q.id];
        const st = getQuestionStats(q.id);
        if (rev && !rev.graduated) wrongBucket.push(q);
        else if (st.attemptedCount === 0) unattemptedBucket.push(q);
        else restBucket.push(q);
      }
      selected = [...wrongBucket, ...unattemptedBucket, ...restBucket].slice(0, desiredCount);
    } else {
      selected = shuffleArray(candidatePool).slice(0, desiredCount);
    }

    const secs = Math.max(60, Math.round(durationMinutes * 60));
    clearMockPreset();
    setExamQuestions(selected);
    setExamAnswers({});
    setFlaggedIds({});
    setCurrentIdx(0);
    setTotalDurationSeconds(secs);
    setSecondsLeft(secs);
    setActiveExamTitle(
      examTitle.trim() || PRESET_LABELS.find((p) => p.id === examType)?.label || 'Mathematics Mock'
    );
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleManualSubmit = async () => {
    const answered = Object.keys(examAnswers).length;
    const unanswered = examQuestions.length - answered;
    if (unanswered > 0) {
      const ok = await askConfirm({
        title: 'Submit Mock Examination?',
        message: `You have answered ${answered} of ${examQuestions.length} questions (${unanswered} unanswered). Unanswered questions earn 0 marks and are NOT counted as wrong.`,
        confirmLabel: 'Submit Exam',
      });
      if (!ok) return;
    }
    submitExamAndScore(false);
  };

  const toggleChapter = (c: MathChapter) => {
    setSelectedChapters((prev) =>
      prev.includes(c) ? (prev.length > 1 ? prev.filter((x) => x !== c) : prev) : [...prev, c]
    );
  };

  // Phase 1: Setup Screen
  if (phase === 'setup') {
    return (
      <div className="space-y-4 pb-8">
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
              Math Mock Exam
            </span>
          </div>
          {state.mockHistory.length > 0 && (
            <button
              type="button"
              onClick={() => setPhase('history')}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition shrink-0"
            >
              <History className="w-3.5 h-3.5" />
              <span>History ({state.mockHistory.length})</span>
            </button>
          )}
        </div>

        {/* Preset Type Selector */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Select Exam Mode
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PRESET_LABELS.map((preset) => {
              const active = examType === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setExamType(preset.id);
                    setExamTitle(preset.label);
                    if (preset.id === 'chapter_mock') {
                      setShowChapterSelector(true);
                    }
                  }}
                  className={`text-left p-3.5 rounded-xl border transition ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100'
                      : 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold">{preset.label}</div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {preset.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Chapter Selection Button & Panel (Available across Mock Modes) */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Chapter Selection
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {selectedChapters.length === MATH_CHAPTERS.length
                  ? `All ${MATH_CHAPTERS.length} imported chapters included (${candidatePool.length} scorable questions)`
                  : `${selectedChapters.length} of ${MATH_CHAPTERS.length} chapters selected (${candidatePool.length} scorable questions)`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedChapters.length < MATH_CHAPTERS.length && (
                <button
                  type="button"
                  onClick={() => setSelectedChapters(MATH_CHAPTERS.map((c) => c.id))}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-emerald-700 dark:text-emerald-400 transition"
                >
                  All Chapters
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowChapterSelector((prev) => !prev)}
                className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                  selectedChapters.length < MATH_CHAPTERS.length || showChapterSelector
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100'
                }`}
              >
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Select Chapters (
                  {selectedChapters.length === MATH_CHAPTERS.length
                    ? 'All'
                    : `${selectedChapters.length}/${MATH_CHAPTERS.length}`}
                  )
                </span>
                {showChapterSelector ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {(showChapterSelector || examType === 'chapter_mock') && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {MATH_CHAPTERS.map((c) => {
                  const checked = selectedChapters.includes(c.id);
                  const count = chapterPoolCounts.get(c.id) ?? 0;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleChapter(c.id)}
                      className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition ${
                        checked
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <span className="truncate">
                        {c.chapterNumber}: {c.id}
                      </span>
                      <span
                        className={`shrink-0 text-xs tabular-nums ${
                          checked
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Tap chapters to include or exclude them from this mock test (at least 1 chapter remains selected).
              </p>
            </div>
          )}
        </section>

        {/* Numeric & Scoring Configuration */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2. Exam Rules &amp; Parameters
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Question Count (max {candidatePool.length})
              </span>
              <input
                type="number"
                min={1}
                max={Math.max(1, candidatePool.length)}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm tabular-nums"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Duration (minutes)
              </span>
              <input
                type="number"
                min={1}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm tabular-nums"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Difficulty
              </span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as MathDifficulty | 'mixed')}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
              >
                <option value="mixed">Mixed</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Negative Marking
              </span>
              <select
                value={String(negativeMark)}
                onChange={(e) => setNegativeMark(Number(e.target.value))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm tabular-nums"
              >
                <option value="0.25">+1 / -0.25 (IBA / Bank Standard)</option>
                <option value="0.5">+1 / -0.50 (Strict)</option>
                <option value="0">+1 / 0 (No Negative Marking)</option>
              </select>
            </label>
          </div>

          {(examType === 'full_mock' ||
            examType === 'chapter_mock' ||
            examType === 'random_practice') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Source Filter
                </span>
                <select
                  value={sourceFilter}
                  onChange={(e) =>
                    setSourceFilter(
                      e.target.value as 'all' | 'pdf_main' | 'pdf_practice' | 'ai_generated'
                    )
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                >
                  <option value="all">All Sources ({allQuestions.length})</option>
                  <option value="pdf_main">Main PDF Bank ({mainQuestions.length})</option>
                  <option value="pdf_practice">
                    Additional Practice ({practiceQuestions.length})
                  </option>
                  <option value="ai_generated">AI Generated ({generatedQuestions.length})</option>
                </select>
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Marks per Correct Answer
                </span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.5}
                  value={positiveMark}
                  onChange={(e) => setPositiveMark(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm tabular-nums"
                />
              </label>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={prioritizeWrongUnattempted}
                onChange={(e) => setPrioritizeWrongUnattempted(e.target.checked)}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span>Prioritize active wrong &amp; unattempted questions</span>
            </label>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Eligible pool: {candidatePool.length} questions
              </span>
              <button
                type="button"
                disabled={candidatePool.length === 0}
                onClick={handleStartExam}
                className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm font-semibold shadow-sm transition"
              >
                <Play className="w-4 h-4" />
                <span>Start Mock Exam</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Phase 2: Live Exam Runner
  if (phase === 'running') {
    const q = examQuestions[currentIdx];
    const answeredCount = Object.keys(examAnswers).length;
    const unansweredCount = examQuestions.length - answeredCount;
    const lowTime = secondsLeft <= 120;

    return (
      <div className="space-y-4 pb-10">
        {/* Single Slim Sticky Top Exam Bar */}
        <section className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={async () => {
                const ok = await askConfirm({
                  title: 'Leave Mock Exam?',
                  message: 'Your current exam answers have not been submitted yet. Leave this exam?',
                  confirmLabel: 'Leave',
                  tone: 'danger',
                });
                if (!ok) return;
                setPhase('setup');
              }}
              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                {activeExamTitle}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {answeredCount}/{examQuestions.length} &middot; +{positiveMark}/-{negativeMark}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-mono text-sm font-bold tabular-nums border ${
                lowTime
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => void handleManualSubmit()}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition"
            >
              Submit Exam
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          {/* Active Question Panel */}
          {q && (
            <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums space-y-0.5">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Question {currentIdx + 1} of {examQuestions.length} · {q.originalNumber}
                  </div>
                  <div>
                    {q.chapter} · <span className="capitalize">{q.difficulty}</span>
                    {q.examYear && (
                      <>
                        {' '}
                        ·{' '}
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {q.examYear}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFlaggedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                    flaggedIds[q.id]
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{flaggedIds[q.id] ? 'Marked for Review' : 'Mark Review'}</span>
                </button>
              </div>

              <div className="space-y-2">
                {q.questionEn && (
                  <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                    {q.questionEn}
                  </p>
                )}
                {q.questionBn && (state.settings.showBangla || !q.questionEn) && (
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {q.questionBn}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const isSelected = examAnswers[q.id] === idx;
                  return (
                    <button
                      key={`${q.id}-exopt-${idx}`}
                      type="button"
                      onClick={() =>
                        setExamAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-baseline gap-3 transition ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-emerald-400 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      <span className="font-mono text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 shrink-0">
                        ({formatOptionLetter(idx)})
                      </span>
                      <span className="break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={examAnswers[q.id] === undefined}
                  onClick={() =>
                    setExamAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Clear Choice (Leave Unanswered)</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx <= 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="min-h-[42px] inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={currentIdx >= examQuestions.length - 1}
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                    }
                    className="min-h-[42px] inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Question Palette */}
          <aside className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Question Palette</span>
              <button
                type="button"
                onClick={() => updateSettings({ showBangla: !state.settings.showBangla })}
                className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold"
              >
                {state.settings.showBangla ? 'EN+বাংলা' : 'EN Only'}
              </button>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-1.5">
              {examQuestions.map((item, idx) => {
                const answered = examAnswers[item.id] !== undefined;
                const flagged = Boolean(flaggedIds[item.id]);
                const active = idx === currentIdx;
                let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                if (flagged && answered) {
                  cls = 'bg-amber-500 text-white';
                } else if (flagged) {
                  cls = 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300';
                } else if (answered) {
                  cls = 'bg-emerald-600 text-white';
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-lg text-xs font-bold tabular-nums transition ${cls} ${
                      active ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
              <div>Green: Answered · Amber: Marked · Gray: Unanswered</div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Phase 3: History List
  if (phase === 'history') {
    return (
      <div className="space-y-4 pb-8">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              Exam History ({state.mockHistory.length})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
          >
            New Mock
          </button>
        </div>

        {state.mockHistory.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            No mock exams taken yet.
          </div>
        ) : (
          <div className="space-y-3">
            {state.mockHistory.map((ex) => (
              <div
                key={ex.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ex.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {ex.completedAt.slice(0, 16).replace('T', ' ')} · {ex.totalQuestions} Qs ·{' '}
                    {ex.correctCount} correct · {ex.incorrectCount} wrong · {ex.unansweredCount} unanswered
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right tabular-nums">
                    <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {ex.totalMarks}/{ex.maxMarks} marks
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {ex.accuracyPercent}% accuracy
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resultOriginRef.current = 'history';
                      setCurrentResult(ex);
                      setActiveMockAttemptId(ex.id);
                      setRetrySelection({});
                      setReviewTab(
                        ex.incorrectCount > 0 ? 'wrong' : ex.unansweredCount > 0 ? 'unanswered' : 'all'
                      );
                      setPhase('result');
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Phase 4: Result & Post-Exam Review
  const result = currentResult || state.mockHistory[0] || null;
  if (!result) {
    return (
      <div className="text-center py-10 space-y-3">
        <p className="text-sm text-slate-600 dark:text-slate-400">No exam result selected.</p>
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
        >
          Configure New Mock
        </button>
      </div>
    );
  }

  const filteredReviews = result.reviews.filter((r) => {
    if (reviewTab === 'wrong') return !r.isUnanswered && !r.isCorrect;
    if (reviewTab === 'unanswered') return r.isUnanswered;
    if (reviewTab === 'correct') return r.isCorrect;
    return true;
  });

  return (
    <div className="space-y-4 pb-10">
      <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              setActiveMockAttemptId(null);
              if (resultOriginRef.current === 'external') {
                goBack();
              } else if (resultOriginRef.current === 'history') {
                setPhase('history');
              } else {
                setPhase('setup');
              }
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
            {result.title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPhase('history')}
            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            History
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New</span>
          </button>
        </div>
      </div>

      {/* Header & Summary Card */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Examination Summary
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {result.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Completed {result.completedAt.slice(0, 16).replace('T', ' ')} · Marking +{result.positiveMark} / -{result.negativeMark}
          </p>
        </div>

        {/* 7 Explicit Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Qs</div>
            <div className="text-base font-bold tabular-nums">{result.totalQuestions}</div>
          </div>
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3">
            <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Correct</div>
            <div className="text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {result.correctCount}
            </div>
          </div>
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-3">
            <div className="text-[11px] text-rose-700 dark:text-rose-400">Wrong</div>
            <div className="text-base font-bold text-rose-700 dark:text-rose-400 tabular-nums">
              {result.incorrectCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Unanswered</div>
            <div className="text-base font-bold tabular-nums">{result.unansweredCount}</div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Marks</div>
            <div className="text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {result.totalMarks}/{result.maxMarks}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Accuracy</div>
            <div className="text-base font-bold tabular-nums">{result.accuracyPercent}%</div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Time / Avg</div>
            <div className="text-base font-bold tabular-nums">
              {formatTimer(result.timeConsumedSeconds)} · {result.avgSecondsPerQuestion}s
            </div>
          </div>
        </div>

        {/* Chapter Breakdown */}
        {result.chapterBreakdown.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Chapter-wise Performance Breakdown
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {result.chapterBreakdown.map((cb) => (
                <div
                  key={cb.chapter}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1"
                >
                  <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {cb.chapter}
                  </div>
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      {cb.correct}✓ · {cb.incorrect}✗ · {cb.unanswered} skipped
                    </span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {cb.attempted > 0 ? `${cb.accuracyPercent}%` : '—'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Dedicated Review Filter Tabs (Correct / Wrong with Retry / Unanswered / All) */}
      <section className="space-y-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(
            [
              { id: 'wrong', label: `Wrong (${result.incorrectCount})` },
              { id: 'unanswered', label: `Unanswered (${result.unansweredCount})` },
              { id: 'correct', label: `Correct (${result.correctCount})` },
              { id: 'all', label: `All (${result.totalQuestions})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setReviewTab(t.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                reviewTab === t.id
                  ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {filteredReviews.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            No questions in this review category.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((rev) => {
              const q = questionById.get(rev.questionId);
              if (!q) return null;
              const retryChoice = retrySelection[q.id];
              const retryDone = retryChoice !== undefined;
              const steps = splitSolutionSteps(q.explanation);
              const isWrongItem = !rev.isUnanswered && !rev.isCorrect;

              return (
                <article
                  key={rev.questionId}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                        {q.originalNumber} · {q.chapter} ·{' '}
                        <span className="capitalize font-normal text-slate-500">{q.difficulty}</span>
                        {q.examYear && (
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {' '}
                            · {q.examYear}
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-semibold ${
                          rev.isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : rev.isUnanswered
                            ? 'text-slate-500'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {rev.isCorrect
                          ? 'Correct'
                          : rev.isUnanswered
                          ? 'Unanswered (0 marks · not marked wrong)'
                          : `Wrong (Selected ${formatOptionLetter(rev.selectedIndex!)})`}
                      </span>
                    </div>
                    {q.examReference && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 break-words leading-snug">
                        {q.examReference}
                      </p>
                    )}
                  </div>

                  {q.questionEn && (
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                      {q.questionEn}
                    </p>
                  )}
                  {q.questionBn && state.settings.showBangla && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">{q.questionBn}</p>
                  )}

                  {/* Interactive Retry for Wrong Questions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = q.correctIndex === idx;
                      const wasOriginalWrong = !rev.isCorrect && rev.selectedIndex === idx;
                      const pickedRetry = retryChoice === idx;

                      let cls =
                        'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200';
                      if (isWrongItem && !retryDone) {
                        cls += ' hover:border-emerald-400 cursor-pointer';
                      }
                      if (retryDone) {
                        if (isCorrectOpt) {
                          cls =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-900 dark:text-emerald-100 font-semibold';
                        } else if (pickedRetry) {
                          cls =
                            'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-100';
                        }
                      } else if (!isWrongItem) {
                        if (isCorrectOpt) {
                          cls =
                            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 text-emerald-900 dark:text-emerald-100 font-semibold';
                        } else if (wasOriginalWrong) {
                          cls =
                            'bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-800 dark:text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={`${q.id}-revopt-${idx}`}
                          type="button"
                          disabled={!isWrongItem || retryDone}
                          onClick={() => {
                            setRetrySelection((prev) => ({ ...prev, [q.id]: idx }));
                            if (q.correctIndex !== null) {
                              recordAttempt(q.id, idx, idx === q.correctIndex);
                            }
                          }}
                          className={`px-3 py-2.5 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition ${cls}`}
                        >
                          <span className="break-words">
                            <span className="font-mono font-bold mr-1.5">
                              ({formatOptionLetter(idx)})
                            </span>
                            {opt}
                          </span>
                          {(retryDone || !isWrongItem) && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {retryDone && pickedRetry && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isWrongItem && !retryDone ? (
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Retry this question above before viewing the solution—or reveal solution right away.
                    </p>
                  ) : null}

                  {(retryDone || !isWrongItem) && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Correct Answer: {q.correctAnswerNote}
                      </div>
                      <ol className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1 list-decimal list-inside">
                        {steps.map((s, sIdx) => (
                          <li key={sIdx}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
