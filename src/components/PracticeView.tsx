import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Play,
  RotateCcw,
  Send,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import {
  buildQuestionDefectKey,
  generatePracticeQuestions,
  resolveReviewExplanationDetail,
} from '../data/questionEngine';
import { soundService } from '../services/soundService';
import { isWordWeak } from '../services/analyticsService';
import { computeWordPriorityScore } from '../services/storageService';
import {
  DEFAULT_PRACTICE_CATEGORIES,
  DifficultyLevel,
  MockReviewItem,
  PRACTICE_CATEGORIES,
  PracticeCategory,
  PracticeQuestion,
  PracticeSessionReport,
} from '../types';
import { OptionInspectContext, OptionWordModal } from './OptionWordModal';
import { QuestionExplanationCard } from './QuestionExplanationCard';
import { WordStudyModal } from './WordStudyModal';

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const PracticeView: React.FC = () => {
  const {
    words,
    groups,
    todaysRecord,
    currentDailyGroup,
    wordById,
    state,
    practicePreset,
    getProgress,
    recordQuestionOutcome,
    reportDefectiveQuestion,
    activePracticeReport,
    setActivePracticeReport,
    speakWord,
    showNotice,
    setResumePoint,
    goBack,
  } = useVocab();

  const [selectedCategories, setSelectedCategories] = useState<PracticeCategory[]>(
    practicePreset?.categories || DEFAULT_PRACTICE_CATEGORIES
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'mixed'>(
    practicePreset?.difficulty || 'mixed'
  );
  const [sourceScope, setSourceScope] = useState<'all' | 'group' | 'range' | 'weak' | 'bookmarked' | 'today' | 'custom'>(
    practicePreset?.sourceScope || (practicePreset?.wordIds?.length ? 'custom' : 'all')
  );
  const [customWordIds, setCustomWordIds] = useState<string[]>(practicePreset?.wordIds || []);
  const [customTitle, setCustomTitle] = useState<string | undefined>(practicePreset?.title);
  const [groupNumber, setGroupNumber] = useState<number>(practicePreset?.groupNumber || 1);
  const [fromDay, setFromDay] = useState<number>(1);
  const [toDay, setToDay] = useState<number>(currentDailyGroup);
  const [questionCount, setQuestionCount] = useState<number>(
    practicePreset?.count || state.settings.defaultPracticeCount
  );

  const [sessionQuestions, setSessionQuestions] = useState<PracticeQuestion[] | null>(null);
  const [answersMap, setAnswersMap] = useState<Record<number, number>>({});
  const sessionStartRef = useRef<number>(Date.now());
  const autoLaunchedPresetRef = useRef<object | null>(null);
  const directLaunchRef = useRef<boolean>(false);

  const [reportFilter, setReportFilter] = useState<'all' | 'incorrect' | 'correct' | 'unanswered'>('all');
  const [learningOption, setLearningOption] = useState<OptionInspectContext | null>(null);
  const [studyingWordId, setStudyingWordId] = useState<string | null>(null);

  useEffect(() => {
    if (practicePreset) {
      if (practicePreset.sourceScope) setSourceScope(practicePreset.sourceScope);
      if (practicePreset.groupNumber) setGroupNumber(practicePreset.groupNumber);
      if (practicePreset.categories) setSelectedCategories(practicePreset.categories);
      if (practicePreset.difficulty) setDifficulty(practicePreset.difficulty);
      if (practicePreset.count) setQuestionCount(practicePreset.count);
      if (practicePreset.wordIds) {
        setCustomWordIds(practicePreset.wordIds);
        if (!practicePreset.sourceScope) setSourceScope('custom');
      }
      setCustomTitle(practicePreset.title);
    }
  }, [practicePreset]);

  // Scroll straight to Question #1 when Practice report opens, or top when a new session starts
  useEffect(() => {
    if (!activePracticeReport?.id && !sessionQuestions) return;

    const alignScroll = () => {
      if (activePracticeReport?.id && !sessionQuestions) {
        const q1El = document.getElementById('practice-review-q-0');
        if (q1El) {
          q1El.scrollIntoView({ behavior: 'auto', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    const raf = window.requestAnimationFrame(alignScroll);
    const timer = window.setTimeout(alignScroll, 70);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [activePracticeReport?.id, sessionQuestions]);

  const rangeMin = Math.min(fromDay, toDay);
  const rangeMax = Math.max(fromDay, toDay);

  const scopedWords = useMemo(() => {
    const missedWordIds = new Set(
      Object.values(state.missedQuestions || {})
        .map((m) => m.wordId)
        .filter((id): id is string => Boolean(id))
    );
    if (sourceScope === 'custom' && customWordIds.length > 0) {
      const idSet = new Set(customWordIds);
      return words.filter((w) => idSet.has(w.id));
    }
    if (sourceScope === 'group') {
      return words.filter((w) => w.d === groupNumber);
    }
    if (sourceScope === 'range') {
      return words.filter((w) => w.d >= rangeMin && w.d <= rangeMax);
    }
    if (sourceScope === 'weak') {
      return words.filter((w) => isWordWeak(getProgress(w.id), missedWordIds));
    }
    if (sourceScope === 'bookmarked') {
      return words.filter((w) => getProgress(w.id).bookmarked);
    }
    if (sourceScope === 'today') {
      return todaysRecord.wordIds
        .map((id) => wordById.get(id))
        .filter((w): w is NonNullable<typeof w> => Boolean(w));
    }
    return words;
  }, [sourceScope, customWordIds, groupNumber, rangeMin, rangeMax, words, state.missedQuestions, getProgress, todaysRecord, wordById]);

  const toggleCategory = (cat: PracticeCategory) => {
    setSelectedCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.length === 1 ? prev : prev.filter((c) => c !== cat);
      }
      return [...prev, cat];
    });
  };

  const launchPracticeWithWords = async (customPool?: typeof words, customCount?: number) => {
    const categoriesToUse =
      selectedCategories.length > 0 ? selectedCategories : (['synonym'] as PracticeCategory[]);
    const pool = customPool && customPool.length > 0 ? customPool : scopedWords.length > 0 ? scopedWords : words;
    const targetCount = customCount ?? questionCount;

    const nowIso = new Date().toISOString();
    const priorityWords = pool
      .map((w) => ({ w, score: computeWordPriorityScore(getProgress(w.id), nowIso) }))
      .filter((entry) => entry.score >= 350)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.w);

    const revisionDays = customPool
      ? Math.max(1, new Set(pool.map((w) => w.d)).size)
      : sourceScope === 'today' || sourceScope === 'group'
      ? 1
      : sourceScope === 'range'
      ? rangeMax - rangeMin + 1
      : Math.max(1, new Set(pool.map((w) => w.d)).size);

    const generated = generatePracticeQuestions({
      sourceWords: pool,
      allWords: words,
      categories: categoriesToUse,
      difficulty,
      count: targetCount,
      priorityWords,
      progressMap: state.progressMap,
      allowWordRepeat: targetCount > pool.length,
      revisionDays,
      defectiveKeys: state.defectiveQuestionKeys,
      strictScoped:
        Boolean(customPool) ||
        sourceScope === 'custom' ||
        sourceScope === 'weak' ||
        sourceScope === 'today' ||
        sourceScope === 'group',
    });

    if (generated.length === 0) {
      await showNotice(
        'Insufficient Matching Words',
        'No questions could be generated for that combination. Try broadening your category or source scope.'
      );
      return;
    }

    setResumePoint({
      view: 'practice',
      label: customTitle || 'Practice Mode',
      updatedAt: new Date().toISOString(),
    });
    setActivePracticeReport(null);
    setSessionQuestions(generated);
    setAnswersMap({});
    sessionStartRef.current = Date.now();
  };

  useEffect(() => {
    if (!practicePreset) return;
    if (autoLaunchedPresetRef.current === practicePreset) return;
    if (practicePreset.wordIds?.length || practicePreset.title) {
      autoLaunchedPresetRef.current = practicePreset;
      directLaunchRef.current = true;
      const presetPool =
        practicePreset.wordIds && practicePreset.wordIds.length > 0
          ? words.filter((w) => practicePreset.wordIds!.includes(w.id))
          : undefined;
      void launchPracticeWithWords(
        presetPool && presetPool.length > 0 ? presetPool : undefined,
        practicePreset.count
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practicePreset]);

  const startSession = () => {
    directLaunchRef.current = false;
    void launchPracticeWithWords();
  };

  const handleSelectOption = (qIdx: number, optIndex: number) => {
    if (!sessionQuestions) return;
    if (answersMap[qIdx] !== undefined) return;

    const q = sessionQuestions[qIdx];
    setAnswersMap((prev) => ({ ...prev, [qIdx]: optIndex }));

    const isCorrect = optIndex === q.correctIndex;
    if (isCorrect) {
      soundService.playCorrect();
    } else {
      soundService.playIncorrect();
    }

    recordQuestionOutcome({
      wordId: q.wordId,
      category: q.category,
      isCorrect,
      mode: 'practice',
      question: q,
    });
  };

  const finalizePracticeReport = () => {
    if (!sessionQuestions) return;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const reviews: MockReviewItem[] = sessionQuestions.map((q, idx) => {
      const selected = answersMap[idx] ?? null;
      const isCorrect = selected !== null && selected === q.correctIndex;
      if (selected === null) {
        unansweredCount++;
      } else if (isCorrect) {
        correctCount++;
      } else {
        incorrectCount++;
      }
      return {
        questionId: q.id,
        wordId: q.wordId,
        targetWord: q.targetWord,
        category: q.category,
        passageGroupId: q.passageGroupId,
        passageOrder: q.passageOrder,
        passageTitle: q.passageTitle,
        passageText: q.passageText,
        questionFormat: q.questionFormat,
        prompt: q.prompt,
        contextSentence: q.contextSentence,
        options: q.options,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect,
        isMarkedForReview: false,
        explanation: q.explanation,
        explanationDetail: q.explanationDetail,
      };
    });

    const attempted = correctCount + incorrectCount;
    const accuracyPercent =
      attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const timeConsumedSeconds = Math.max(
      1,
      Math.round((Date.now() - sessionStartRef.current) / 1000)
    );

    const report: PracticeSessionReport = {
      id: `practice-${Date.now()}`,
      completedAt: new Date().toISOString(),
      totalQuestions: sessionQuestions.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      accuracyPercent,
      timeConsumedSeconds,
      reviews,
    };

    soundService.playVictory();
    setSessionQuestions(null);
    setReportFilter('all');
    setActivePracticeReport(report);
  };

  // 1. Practice Result Report Screen (like Mock Exam Result Review)
  if (activePracticeReport) {
    const filteredReviews = activePracticeReport.reviews.filter((r) => {
      if (reportFilter === 'incorrect') return r.selectedIndex !== null && !r.isCorrect;
      if (reportFilter === 'correct') return r.isCorrect;
      if (reportFilter === 'unanswered') return r.selectedIndex === null;
      return true;
    });

    const wrongReviews = activePracticeReport.reviews.filter(
      (r) => r.selectedIndex !== null && !r.isCorrect
    );

    const uniqueWrongWords = Array.from(
      new Map(
        wrongReviews
          .filter((r) => r.wordId && wordById.has(r.wordId))
          .map((r) => [r.wordId!, wordById.get(r.wordId!)!])
      ).values()
    );

    const optionLetters = ['A', 'B', 'C', 'D'] as const;

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-10">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setStudyingWordId(null);
                if (directLaunchRef.current) {
                  setActivePracticeReport(null);
                  goBack();
                } else {
                  setActivePracticeReport(null);
                }
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div className="min-w-0 truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
              Practice Report &middot; {activePracticeReport.accuracyPercent}%
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void launchPracticeWithWords()}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Again</span>
            </button>
            <button
              type="button"
              onClick={() => {
                directLaunchRef.current = false;
                setStudyingWordId(null);
                setActivePracticeReport(null);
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
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Practice Report &middot; Wrong Answers &amp; Review
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Practice Session Complete
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {new Date(activePracticeReport.completedAt).toLocaleString()} &middot; Time:{' '}
              {formatSeconds(activePracticeReport.timeConsumedSeconds)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <PracticeMetric
              label="Accuracy"
              value={`${activePracticeReport.accuracyPercent}%`}
              tone="indigo"
            />
            <PracticeMetric
              label="Correct"
              value={String(activePracticeReport.correctCount)}
              tone="emerald"
            />
            <PracticeMetric
              label="Incorrect"
              value={String(activePracticeReport.incorrectCount)}
              tone="rose"
            />
            <PracticeMetric
              label={
                activePracticeReport.unansweredCount > 0 ? 'Attempted / Total' : 'Total Questions'
              }
              value={
                activePracticeReport.unansweredCount > 0
                  ? `${activePracticeReport.totalQuestions - activePracticeReport.unansweredCount} / ${activePracticeReport.totalQuestions}`
                  : String(activePracticeReport.totalQuestions)
              }
            />
          </div>

          {/* Wrong Words Quick Summary Box */}
          {wrongReviews.length > 0 && (
            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>
                    Words / Answers You Got Wrong ({wrongReviews.length})
                  </span>
                </div>
                {uniqueWrongWords.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      void launchPracticeWithWords(
                        uniqueWrongWords,
                        Math.max(5, Math.min(25, uniqueWrongWords.length * 2))
                      )
                    }
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold self-start sm:self-auto transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Practice These Wrong Words</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {wrongReviews.map((wr, i) => {
                  const wordLabel =
                    wr.targetWord || wr.options[wr.correctIndex] || `Question #${i + 1}`;
                  return (
                    <button
                      key={`${wr.questionId}-chip-${i}`}
                      type="button"
                      onClick={() =>
                        setLearningOption({
                          term: wordLabel,
                          contextHint: wr.explanation,
                          questionCategory: wr.category,
                          questionTargetWord: wr.targetWord,
                          correctOption: wr.options[wr.correctIndex],
                          isCorrectOption: true,
                          questionPrompt: wr.prompt,
                          explanationDetail: resolveReviewExplanationDetail(wr, words),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:border-indigo-400 transition"
                    >
                      <span>{wordLabel}</span>
                      <span className="text-[10px] font-medium text-slate-400">
                        ({PRACTICE_CATEGORIES.find((c) => c.id === wr.category)?.shortLabel})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Review Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `All (${activePracticeReport.reviews.length})` },
              { id: 'incorrect', label: `Incorrect (${activePracticeReport.incorrectCount})` },
              { id: 'correct', label: `Correct (${activePracticeReport.correctCount})` },
              ...(activePracticeReport.unansweredCount > 0
                ? [
                    {
                      id: 'unanswered' as const,
                      label: `Skipped (${activePracticeReport.unansweredCount})`,
                    },
                  ]
                : []),
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReportFilter(f.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                reportFilter === f.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Helper Tip for Option Word Learning */}
        <div className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 px-3.5 py-2.5 flex items-center gap-2 text-xs text-indigo-800 dark:text-indigo-200">
          <BookOpen className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <span>
            Tap any option word (<strong>A</strong>, <strong>B</strong>, <strong>C</strong>,{' '}
            <strong>D</strong>) below to learn it and return right back to this Practice Report.
          </span>
        </div>

        {/* Detailed Question & Answer Review Cards */}
        <div className="space-y-3">
          {filteredReviews.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this filter.
            </div>
          ) : (
            filteredReviews.map((rev, idx) => {
              const prevRev = idx > 0 ? filteredReviews[idx - 1] : undefined;
              const showPassageBox =
                Boolean(rev.passageText) &&
                (!rev.passageGroupId || prevRev?.passageGroupId !== rev.passageGroupId);

              return (
                <React.Fragment key={`${rev.questionId}-${idx}`}>
                  {showPassageBox && (
                    <div className="rounded-2xl bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-4 sm:p-5 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        {rev.passageTitle || 'Connected Reading Passage'}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                        {rev.passageText}
                      </p>
                    </div>
                  )}
                  <div
                    id={`practice-review-q-${idx}`}
                    className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                  >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      #{idx + 1} &middot;{' '}
                      {PRACTICE_CATEGORIES.find((c) => c.id === rev.category)?.label}
                      {rev.targetWord && (
                        <>
                          {' '}
                          &middot;{' '}
                          <span className="text-indigo-600 dark:text-indigo-400">
                            {rev.targetWord}
                          </span>
                        </>
                      )}
                    </div>
                    {rev.contextSentence && (
                      <div className="my-1.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 px-3 py-2 text-xs text-indigo-900 dark:text-indigo-200">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mr-1.5">
                          Context:
                        </span>
                        <span className="italic">&ldquo;{rev.contextSentence}&rdquo;</span>
                      </div>
                    )}
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line">
                      {rev.prompt}
                    </p>
                  </div>
                  {rev.selectedIndex === null ? (
                    <span className="text-xs font-bold text-slate-400 shrink-0">Skipped</span>
                  ) : rev.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {rev.options.map((opt, oIdx) => {
                    const isCorrectOpt = oIdx === rev.correctIndex;
                    const isUserOpt = oIdx === rev.selectedIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30';
                    if (isCorrectOpt) {
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold hover:ring-2 hover:ring-emerald-400/50';
                    } else if (isUserOpt && !isCorrectOpt) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-semibold hover:ring-2 hover:ring-rose-400/50';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setLearningOption({
                            term: opt,
                            contextHint: rev.explanation,
                            questionCategory: rev.category,
                            questionTargetWord: rev.targetWord,
                            correctOption: rev.options[rev.correctIndex],
                            isCorrectOption: isCorrectOpt,
                            questionPrompt: rev.prompt,
                            explanationDetail: resolveReviewExplanationDetail(rev, words),
                          })
                        }
                        aria-label={`Learn word ${opt}`}
                        className={`w-full text-left rounded-lg border px-3 py-2.5 flex items-center justify-between gap-2 transition cursor-pointer ${cls}`}
                      >
                        <span>
                          <strong>{optionLetters[oIdx]}.</strong> {opt}
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          {isUserOpt && (
                            <span className="text-[10px] uppercase font-bold">Your pick</span>
                          )}
                          <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
                            Learn
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <QuestionExplanationCard
                  explanation={resolveReviewExplanationDetail(rev, words)}
                  isCorrect={rev.selectedIndex === null ? null : rev.isCorrect}
                  selectedOption={
                    rev.selectedIndex !== null ? rev.options[rev.selectedIndex] : undefined
                  }
                  targetWordId={rev.wordId}
                  onInspectWord={(id) => setStudyingWordId(id)}
                  reported={Boolean(
                    rev.reportedDefective ||
                      state.defectiveQuestionKeys?.includes(buildQuestionDefectKey(rev))
                  )}
                  onReportIssue={() =>
                    reportDefectiveQuestion({
                      question: rev,
                      wasCorrect: rev.selectedIndex === null ? null : rev.isCorrect,
                      mode: 'practice',
                    })
                  }
                />
                  </div>
                </React.Fragment>
              );
            })
          )}
        </div>

        <OptionWordModal
          initialTerm={learningOption?.term ?? null}
          contextHint={learningOption?.contextHint}
          questionCategory={learningOption?.questionCategory}
          questionTargetWord={learningOption?.questionTargetWord}
          correctOption={learningOption?.correctOption}
          isCorrectOption={learningOption?.isCorrectOption}
          questionPrompt={learningOption?.questionPrompt}
          explanationDetail={learningOption?.explanationDetail}
          backLabel="Back to Practice Report"
          onClose={() => setLearningOption(null)}
        />

        <WordStudyModal
          wordId={studyingWordId}
          backLabel="Back to Practice Report"
          onClose={() => setStudyingWordId(null)}
        />
      </div>
    );
  }

  // 2. Scrollable List-Order Practice Session (Explanation directly under each answered question; Submit at top)
  if (sessionQuestions) {
    const answeredCount = Object.keys(answersMap).length;
    const liveCorrect = Object.entries(answersMap).filter(
      ([i, opt]) => sessionQuestions[Number(i)]?.correctIndex === opt
    ).length;
    const liveWrong = answeredCount - liveCorrect;
    const progressPct = Math.round((answeredCount / sessionQuestions.length) * 100);
    const optionLetters = ['A', 'B', 'C', 'D'] as const;

    return (
      <div className="max-w-3xl mx-auto space-y-4 pb-16">
        {/* Single Slim Sticky Top Bar */}
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 shadow-xs space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex items-center gap-2 min-w-0 text-slate-700 dark:text-slate-200 tabular-nums">
              <button
                type="button"
                onClick={() => {
                  setStudyingWordId(null);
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
            </div>

            <button
              type="button"
              onClick={finalizePracticeReport}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit &amp; Report</span>
            </button>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* All Questions in Vertical List Order */}
        <div className="space-y-4">
          {sessionQuestions.map((q, qIdx) => {
            const selectedOption = answersMap[qIdx] ?? null;
            const answered = selectedOption !== null;
            const catMeta = PRACTICE_CATEGORIES.find((c) => c.id === q.category);
            const prevQ = qIdx > 0 ? sessionQuestions[qIdx - 1] : undefined;
            const showPassageBox =
              Boolean(q.passageText) &&
              (!q.passageGroupId || prevQ?.passageGroupId !== q.passageGroupId);

            return (
              <React.Fragment key={q.id}>
                {showPassageBox && (
                  <div className="rounded-2xl bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-4 sm:p-5 space-y-2 shadow-sm">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      {q.passageTitle || 'Connected Reading Passage'}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      {q.passageText}
                    </p>
                  </div>
                )}
                <div
                  id={`practice-q-${qIdx}`}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3"
                >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold tabular-nums">
                        Q{qIdx + 1}
                      </span>
                      <span>{catMeta?.shortLabel}</span>
                      <span>&middot;</span>
                      <span className="capitalize">{q.difficulty}</span>
                    </div>
                    {q.contextSentence && (
                      <div className="my-1.5 rounded-lg bg-indigo-50/75 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900 px-3 py-2 text-xs text-indigo-900 dark:text-indigo-200">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mr-1.5">
                          Context:
                        </span>
                        <span className="italic">&ldquo;{q.contextSentence}&rdquo;</span>
                      </div>
                    )}
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line leading-snug">
                      {q.prompt}
                    </p>
                  </div>
                  {q.targetWord && (
                    <button
                      type="button"
                      onClick={() => speakWord(q.targetWord!)}
                      className="h-8 w-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 shrink-0"
                      aria-label={`Pronounce ${q.targetWord}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isRightOption = idx === q.correctIndex;

                    let btnStyle =
                      'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-indigo-600';

                    if (answered) {
                      if (isRightOption) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                      } else if (isSelected && !isRightOption) {
                        btnStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                      } else {
                        btnStyle =
                          'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-slate-400 dark:text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          answered
                            ? setLearningOption({
                                term: opt,
                                contextHint: q.explanation,
                                questionCategory: q.category,
                                questionTargetWord: q.targetWord,
                                correctOption: q.options[q.correctIndex],
                                isCorrectOption: isRightOption,
                                questionPrompt: q.prompt,
                                explanationDetail: resolveReviewExplanationDetail(q, words),
                              })
                            : handleSelectOption(qIdx, idx)
                        }
                        className={`w-full min-h-[42px] rounded-xl border px-3 py-2 text-left flex items-center justify-between gap-2.5 transition cursor-pointer ${btnStyle} ${
                          answered ? 'hover:border-indigo-400' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="h-6 w-6 shrink-0 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[11px] font-bold">
                            {optionLetters[idx]}
                          </span>
                          <span className="text-xs sm:text-sm font-medium leading-snug">{opt}</span>
                        </div>
                        <span className="flex items-center gap-1.5 shrink-0">
                          {answered && (
                            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
                              Learn
                            </span>
                          )}
                          {answered && isRightOption && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          {answered && isSelected && !isRightOption && (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Inline Structured Bilingual Explanation immediately underneath every answered question */}
                {answered && (
                  <QuestionExplanationCard
                    explanation={resolveReviewExplanationDetail(q, words)}
                    isCorrect={selectedOption === q.correctIndex}
                    selectedOption={q.options[selectedOption]}
                    targetWordId={q.wordId}
                    onInspectWord={(id) => setStudyingWordId(id)}
                    reported={Boolean(
                      state.defectiveQuestionKeys?.includes(buildQuestionDefectKey(q))
                    )}
                    onReportIssue={() =>
                      reportDefectiveQuestion({
                        question: q,
                        wasCorrect: selectedOption === q.correctIndex,
                        mode: 'practice',
                      })
                    }
                  />
                )}
                </div>
              </React.Fragment>
            );
          })}
        </div>

        <OptionWordModal
          initialTerm={learningOption?.term ?? null}
          contextHint={learningOption?.contextHint}
          questionCategory={learningOption?.questionCategory}
          questionTargetWord={learningOption?.questionTargetWord}
          correctOption={learningOption?.correctOption}
          isCorrectOption={learningOption?.isCorrectOption}
          questionPrompt={learningOption?.questionPrompt}
          explanationDetail={learningOption?.explanationDetail}
          backLabel="Back to Practice"
          onClose={() => setLearningOption(null)}
        />

        <WordStudyModal
          wordId={studyingWordId}
          backLabel="Back to Practice"
          onClose={() => setStudyingWordId(null)}
        />
      </div>
    );
  }

  // 3. Configuration View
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
            Vocabulary Practice
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          {scopedWords.length.toLocaleString()} words
        </span>
      </div>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            Configure Practice Session
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Choose from all 12 competitive-exam English categories and 3 difficulty levels.
          </p>
        </div>

        {/* Source Scope */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Vocabulary Source ({scopedWords.length.toLocaleString()} words available)
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ...(customWordIds.length > 0
                  ? [{ id: 'custom' as const, label: customTitle || `Selected Words (${customWordIds.length})` }]
                  : []),
                { id: 'all' as const, label: 'All Words' },
                { id: 'today' as const, label: `Day ${currentDailyGroup} (Group ${currentDailyGroup})` },
                { id: 'range' as const, label: 'Day Range' },
                { id: 'weak' as const, label: 'Weak Words' },
                { id: 'bookmarked' as const, label: 'Bookmarked' },
                { id: 'group' as const, label: 'Specific Group' },
              ]
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSourceScope(sc.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  sourceScope === sc.id
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          {sourceScope === 'group' && (
            <div className="pt-2 flex items-center gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Select Group:
              </span>
              <select
                value={groupNumber}
                onChange={(e) => setGroupNumber(Number(e.target.value))}
                className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {groups.map((g) => (
                  <option key={g} value={g}>
                    Group {g}
                  </option>
                ))}
              </select>
            </div>
          )}

          {sourceScope === 'range' && (
            <div className="pt-2 grid grid-cols-2 sm:flex sm:items-center gap-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">From:</span>
                <select
                  value={fromDay}
                  onChange={(e) => setFromDay(Number(e.target.value))}
                  className="min-h-[38px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                >
                  {groups.map((g) => (
                    <option key={g} value={g}>
                      Day {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Till:</span>
                <select
                  value={toDay}
                  onChange={(e) => setToDay(Number(e.target.value))}
                  className="min-h-[38px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-slate-100"
                >
                  {groups.map((g) => (
                    <option key={g} value={g}>
                      Day {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* 12 Question Categories */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Question Categories ({selectedCategories.length} selected)
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategories(DEFAULT_PRACTICE_CATEGORIES)}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
              >
                Default 7
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategories(PRACTICE_CATEGORIES.map((c) => c.id))}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Select All 12
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {PRACTICE_CATEGORIES.map((cat) => {
              const active = selectedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`text-left rounded-xl border p-3 transition ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-700'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {cat.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {cat.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty & Count */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Difficulty Level
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['easy', 'medium', 'hard', 'mixed'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`min-h-[42px] rounded-xl text-xs font-semibold capitalize border transition ${
                    difficulty === lvl
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Questions per Session
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {[10, 15, 25, 40].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`min-h-[42px] rounded-xl text-xs font-semibold tabular-nums border transition ${
                    questionCount === cnt
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={startSession}
          className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm transition"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Practice ({questionCount} Questions)</span>
        </button>
      </section>
    </div>
  );
};

const PracticeMetric: React.FC<{
  label: string;
  value: string;
  tone?: 'default' | 'indigo' | 'emerald' | 'rose';
}> = ({ label, value, tone = 'default' }) => {
  const color = {
    default: 'text-slate-900 dark:text-slate-100',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    rose: 'text-rose-600 dark:text-rose-400',
  }[tone];

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 text-base font-bold tabular-nums ${color}`}>{value}</div>
    </div>
  );
};
