import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Filter,
  Play,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';
import { soundService } from '../../services/soundService';
import { ToeflDifficulty, ToeflQuestion } from '../../types/toefl';
import { ToeflQuestionCard } from './ToeflQuestionRenderer';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface ToeflPracticeReviewItem {
  question: ToeflQuestion;
  selectedIndex: number | null;
  isCorrect: boolean;
}

interface ToeflPracticeReport {
  id: string;
  title: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  timeConsumedSeconds: number;
  reviews: ToeflPracticeReviewItem[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ToeflPracticeView: React.FC = () => {
  const {
    lessons,
    lessonById,
    subLessonById,
    lessonQuestions,
    allQuestions,
    questionById,
    state,
    practicePreset,
    clearPracticePreset,
    recordAttempt,
    recordPracticeSessionSummary,
    toggleBookmark,
    navigateTo,
    showNotice,
    goBack,
  } = useToefl();

  // Stage 1: Configuration
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [subLessonFilter, setSubLessonFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<ToeflDifficulty | 'All'>('All');
  const [scopeFilter, setScopeFilter] = useState<
    'all' | 'unseen' | 'wrong' | 'bookmarked' | 'due'
  >('all');
  const [countOption, setCountOption] = useState<number | 'all'>(
    state.cfg.defaultPracticeCount || 20
  );
  const [shuffleEnabled, setShuffleEnabled] = useState<boolean>(state.cfg.shuffleQuestions);
  const [sessionTitle, setSessionTitle] = useState<string>('TOEFL Grammar Practice');

  // Stage 2: Scrollable list session + Stage 3: Report + In-front Study Modal
  const [sessionQuestions, setSessionQuestions] = useState<ToeflQuestion[] | null>(null);
  const [answersByQId, setAnswersByQId] = useState<Record<string, number>>({});
  const [report, setReport] = useState<ToeflPracticeReport | null>(null);
  const [reportFilter, setReportFilter] = useState<'all' | 'incorrect' | 'correct' | 'unanswered'>(
    'all'
  );
  const [studyingQuestion, setStudyingQuestion] = useState<ToeflQuestion | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [renderLimit, setRenderLimit] = useState(40);
  const sessionStartRef = useRef<number>(Date.now());
  const directLaunchRef = useRef<boolean>(false);

  const selectedLessonObj = useMemo(
    () => lessons.find((l) => l.id === lessonFilter) || null,
    [lessons, lessonFilter]
  );

  // Sync preset when navigated from Study, Wrong Revision, Bookmarks, or Dashboard
  useEffect(() => {
    if (!practicePreset) return;

    if (practicePreset.questionIds && practicePreset.questionIds.length > 0) {
      const customPool = practicePreset.questionIds
        .map((id) => questionById[id])
        .filter((q): q is ToeflQuestion => Boolean(q));
      if (customPool.length > 0) {
        directLaunchRef.current = true;
        const finalList =
          practicePreset.shuffle ?? shuffleEnabled ? shuffleArray(customPool) : customPool;
        setRenderLimit(40);
        setSessionQuestions(finalList);
        setAnswersByQId({});
        setReport(null);
        setStudyingQuestion(null);
        setElapsedSec(0);
        sessionStartRef.current = Date.now();
        setSessionTitle(practicePreset.title || 'Targeted Grammar Drill');
      }
      clearPracticePreset();
      return;
    }

    const nextLesson = practicePreset.lessonId || 'all';
    const nextSub = practicePreset.subLessonId || 'all';
    const nextDiff = practicePreset.difficulty || 'All';
    const nextScope = practicePreset.scope || 'all';
    const nextCount = practicePreset.count ?? state.cfg.defaultPracticeCount;
    const nextShuffle = practicePreset.shuffle ?? state.cfg.shuffleQuestions;

    setLessonFilter(nextLesson);
    setSubLessonFilter(nextSub);
    setDifficultyFilter(nextDiff);
    setScopeFilter(nextScope);
    setCountOption(nextCount);
    setShuffleEnabled(nextShuffle);

    if (
      practicePreset.subLessonId ||
      practicePreset.lessonId ||
      practicePreset.scope
    ) {
      const nowMs = Date.now();
      const basePool =
        nextScope === 'wrong' || nextScope === 'bookmarked' || nextScope === 'due'
          ? allQuestions
          : lessonQuestions;

      const filtered = basePool.filter((q) => {
        if (nextLesson !== 'all' && q.lessonId !== nextLesson) return false;
        if (nextSub !== 'all' && q.subLessonId !== nextSub) return false;
        if (nextDiff !== 'All' && q.difficulty !== nextDiff) return false;
        const st = state.a[q.id];
        if (nextScope === 'unseen' && st && st.n > 0) return false;
        if (nextScope === 'wrong' && !(q.id in state.wr) && st?.w !== 1) return false;
        if (nextScope === 'bookmarked' && !state.bm[q.id]) return false;
        if (nextScope === 'due') {
          const isWrong = q.id in state.wr || st?.w === 1;
          const isDue = isWrong && (!st || st.d <= nowMs || st.b === 1);
          if (!isDue) return false;
        }
        return true;
      });

      if (filtered.length > 0) {
        directLaunchRef.current = true;
        const ordered = nextShuffle ? shuffleArray(filtered) : filtered;
        const sliced =
          nextCount === 'all' ? ordered : ordered.slice(0, Math.min(nextCount, ordered.length));
        setRenderLimit(40);
        setSessionQuestions(sliced);
        setAnswersByQId({});
        setReport(null);
        setStudyingQuestion(null);
        setElapsedSec(0);
        sessionStartRef.current = Date.now();
        setSessionTitle(practicePreset.title || 'Focused Practice');
      }
    }

    clearPracticePreset();
  }, [
    practicePreset,
    clearPracticePreset,
    questionById,
    shuffleEnabled,
    state.cfg.defaultPracticeCount,
    state.cfg.shuffleQuestions,
    allQuestions,
    lessonQuestions,
    state.a,
    state.wr,
    state.bm,
  ]);

  // Live session timer during Stage 2
  useEffect(() => {
    if (!sessionQuestions || report) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - sessionStartRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sessionQuestions, report]);

  // Scroll cleanly to top on stage switch
  useEffect(() => {
    if (!sessionQuestions && !report) return;
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [sessionQuestions, report]);

  const matchingPool = useMemo(() => {
    const nowMs = Date.now();
    const base =
      scopeFilter === 'wrong' || scopeFilter === 'bookmarked' || scopeFilter === 'due'
        ? allQuestions
        : lessonQuestions;

    return base.filter((q) => {
      if (lessonFilter !== 'all' && q.lessonId !== lessonFilter) return false;
      if (subLessonFilter !== 'all' && q.subLessonId !== subLessonFilter) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;

      const st = state.a[q.id];
      if (scopeFilter === 'unseen' && st && st.n > 0) return false;
      if (scopeFilter === 'wrong' && !(q.id in state.wr) && st?.w !== 1) return false;
      if (scopeFilter === 'bookmarked' && !state.bm[q.id]) return false;
      if (scopeFilter === 'due') {
        const isWrong = q.id in state.wr || st?.w === 1;
        const isDue = isWrong && (!st || st.d <= nowMs || st.b === 1);
        if (!isDue) return false;
      }
      return true;
    });
  }, [
    allQuestions,
    lessonQuestions,
    lessonFilter,
    subLessonFilter,
    difficultyFilter,
    scopeFilter,
    state.a,
    state.wr,
    state.bm,
  ]);

  const launchQuestions = (pool: ToeflQuestion[], title: string) => {
    if (pool.length === 0) {
      void showNotice(
        'No Matching Questions',
        'Try broadening your lesson, sub-lesson, difficulty, or status filter.'
      );
      return;
    }
    setRenderLimit(40);
    setSessionQuestions(pool);
    setAnswersByQId({});
    setReport(null);
    setStudyingQuestion(null);
    setElapsedSec(0);
    sessionStartRef.current = Date.now();
    setSessionTitle(title);
  };

  const startPractice = () => {
    directLaunchRef.current = false;
    if (matchingPool.length === 0) {
      void showNotice(
        'No Matching Questions',
        'Try broadening your lesson, sub-lesson, difficulty, or status filter.'
      );
      return;
    }
    const ordered = shuffleEnabled ? shuffleArray(matchingPool) : matchingPool;
    const sliced =
      countOption === 'all' ? ordered : ordered.slice(0, Math.min(countOption, ordered.length));
    const label =
      subLessonFilter !== 'all'
        ? selectedLessonObj?.subLessons.find((s) => s.id === subLessonFilter)?.title ||
          'Sub-Lesson Practice'
        : selectedLessonObj
        ? `Lesson ${selectedLessonObj.n}: ${selectedLessonObj.t}`
        : 'Mixed Grammar Practice';
    launchQuestions(sliced, label);
  };

  const handleSelectOption = (q: ToeflQuestion, idx: number) => {
    if (answersByQId[q.id] !== undefined) return;
    const isCorrect = idx === q.correctIndex;
    setAnswersByQId((prev) => ({ ...prev, [q.id]: idx }));
    if (isCorrect) {
      soundService.playCorrect();
    } else {
      soundService.playIncorrect();
    }
    recordAttempt(q.id, idx, isCorrect, {
      source: scopeFilter === 'wrong' || scopeFilter === 'due' ? 'revision' : 'practice',
      category: q.category,
    });
  };

  const finalizeReport = () => {
    if (!sessionQuestions) return;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const reviews: ToeflPracticeReviewItem[] = sessionQuestions.map((q) => {
      const sel = answersByQId[q.id] ?? null;
      const isCorrect = sel !== null && sel === q.correctIndex;
      if (sel === null) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
      } else {
        incorrectCount += 1;
      }
      return { question: q, selectedIndex: sel, isCorrect };
    });

    const attempted = correctCount + incorrectCount;
    if (attempted > 0) {
      recordPracticeSessionSummary(attempted, correctCount, sessionTitle);
    }

    const accuracyPercent = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const timeConsumedSeconds = Math.max(
      1,
      Math.round((Date.now() - sessionStartRef.current) / 1000)
    );

    soundService.playVictory();
    setReportFilter('all');
    setSessionQuestions(null);
    setReport({
      id: `toefl-practice-${Date.now()}`,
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

  // In-Front Grammar Rule & Explanation Study Modal (returns directly to Practice / Report)
  const renderStudyModal = () => {
    if (!studyingQuestion) return null;
    const lesson = lessonById[studyingQuestion.lessonId];
    const subLesson = subLessonById[studyingQuestion.subLessonId];

    return (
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
              <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
                {lesson ? `Lesson ${lesson.n}: ${lesson.t}` : 'Grammar Rule'}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {studyingQuestion.subLessonCode} {studyingQuestion.subtopic}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setStudyingQuestion(null)}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              aria-label="Close grammar rule modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Complete Corrected Sentence + Answer */}
          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Correct Sentence &middot; Option ({OPTION_LETTERS[studyingQuestion.correctIndex]})
            </div>
            <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
              {studyingQuestion.correctSentence}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {studyingQuestion.explanation}
            </p>
          </div>

          {/* Matching Sub-Lesson Cheat Sheet Rules */}
          {subLesson && (
            <div className="space-y-3">
              {subLesson.summary && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Rule Summary
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {subLesson.summary}
                  </p>
                </div>
              )}

              {subLesson.rules.length > 0 && (
                <div className="rounded-xl bg-violet-50/60 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-900 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Key Grammar Rules</span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                    {subLesson.rules.slice(0, 6).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              {subLesson.commonTraps.length > 0 && (
                <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Common Exam Traps
                  </div>
                  <ul className="space-y-1 text-xs text-amber-900 dark:text-amber-200 list-disc list-inside leading-relaxed">
                    {subLesson.commonTraps.slice(0, 4).map((trap, i) => (
                      <li key={i}>{trap}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => setStudyingQuestion(null)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition"
            >
              {report ? 'Back to Practice Report' : 'Back to Practice'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // STAGE 3: Practice Report Screen (matching Vocab PracticeView.tsx)
  // =========================================================================
  if (report) {
    const filteredReviews = report.reviews.filter((r) => {
      if (reportFilter === 'incorrect') return r.selectedIndex !== null && !r.isCorrect;
      if (reportFilter === 'correct') return r.isCorrect;
      if (reportFilter === 'unanswered') return r.selectedIndex === null;
      return true;
    });

    const wrongReviews = report.reviews.filter((r) => r.selectedIndex !== null && !r.isCorrect);
    const wrongQuestionsOnly = wrongReviews.map((r) => r.question);

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-10">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setStudyingQuestion(null);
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
              onClick={startPractice}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition"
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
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

            <button
              type="button"
              onClick={() => navigateTo('wrong_revision')}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50/70 dark:bg-violet-950/40 text-xs font-semibold text-violet-700 dark:text-violet-300 self-start sm:self-auto transition"
            >
              Wrong Queue
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <ToeflReportMetric label="Accuracy" value={`${report.accuracyPercent}%`} tone="violet" />
            <ToeflReportMetric label="Correct" value={String(report.correctCount)} tone="emerald" />
            <ToeflReportMetric label="Incorrect" value={String(report.incorrectCount)} tone="rose" />
            <ToeflReportMetric
              label={report.unansweredCount > 0 ? 'Attempted / Total' : 'Total Questions'}
              value={
                report.unansweredCount > 0
                  ? `${report.totalQuestions - report.unansweredCount} / ${report.totalQuestions}`
                  : String(report.totalQuestions)
              }
            />
          </div>

          {/* Wrong Questions Summary Box */}
          {wrongReviews.length > 0 && (
            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>Questions You Got Wrong ({wrongReviews.length})</span>
                </div>
                <button
                  type="button"
                  onClick={() => launchQuestions(wrongQuestionsOnly, 'Retry Wrong Grammar Questions')}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold self-start sm:self-auto transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Practice These Wrong Questions</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {wrongReviews.map((wr, i) => (
                  <button
                    key={`${wr.question.id}-chip-${i}`}
                    type="button"
                    onClick={() => setStudyingQuestion(wr.question)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:border-violet-400 transition"
                  >
                    <span>{wr.question.subLessonCode}</span>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                      {wr.question.subtopic}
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
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Reviewed Cards */}
        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this filter.
            </div>
          ) : (
            filteredReviews.map((rev, idx) => (
              <div key={`${rev.question.id}-rev-${idx}`} className="space-y-2">
                <ToeflQuestionCard
                  question={rev.question}
                  questionIndexLabel={`#${idx + 1} · ${rev.question.category}`}
                  selectedIndex={rev.selectedIndex}
                  showAnswer={true}
                  isBookmarked={Boolean(state.bm[rev.question.id])}
                  onSelectOption={() => {}}
                  onToggleBookmark={() => toggleBookmark(rev.question.id)}
                  hideTopicHints={false}
                  disabled={true}
                />
                <div className="flex justify-end px-1">
                  <button
                    type="button"
                    onClick={() => setStudyingQuestion(rev.question)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Study Rule ({rev.question.subLessonCode})</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {renderStudyModal()}
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: Scrollable Vertical List Practice Session (matching Vocab)
  // =========================================================================
  if (sessionQuestions) {
    const answeredCount = Object.keys(answersByQId).length;
    const liveCorrect = sessionQuestions.filter(
      (q) => answersByQId[q.id] !== undefined && answersByQId[q.id] === q.correctIndex
    ).length;
    const liveWrong = answeredCount - liveCorrect;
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

            <button
              type="button"
              onClick={finalizeReport}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit &amp; Report</span>
            </button>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* All Questions in Vertical List Order (progressively batched for huge pools) */}
        <div className="space-y-4">
          {sessionQuestions.slice(0, renderLimit).map((q, qIdx) => {
            const selectedIdx = answersByQId[q.id] ?? null;
            const answered = selectedIdx !== null;

            return (
              <div key={q.id} className="space-y-1.5">
                {/* hideTopicHints={true} enforces zero topic/lesson hints BEFORE answering;
                    once answered, Study Rule popup button opens in front without leaving Practice */}
                <ToeflQuestionCard
                  question={q}
                  questionIndexLabel={`Q${qIdx + 1} of ${sessionQuestions.length}`}
                  selectedIndex={selectedIdx}
                  showAnswer={answered}
                  isBookmarked={Boolean(state.bm[q.id])}
                  onSelectOption={(idx) => handleSelectOption(q, idx)}
                  onToggleBookmark={() => toggleBookmark(q.id)}
                  hideTopicHints={true}
                />

                {answered && (
                  <div className="flex justify-end px-1">
                    <button
                      type="button"
                      onClick={() => setStudyingQuestion(q)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Study Grammar Rule ({q.subLessonCode})</span>
                    </button>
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
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30 transition"
            >
              Show All {sessionQuestions.length}
            </button>
          </div>
        )}

        {/* Bottom Submit & Report CTA */}
        <div className="pt-2">
          <button
            type="button"
            onClick={finalizeReport}
            className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            <span>
              Submit &amp; View Practice Report ({answeredCount}/{sessionQuestions.length})
            </span>
          </button>
        </div>

        {renderStudyModal()}
      </div>
    );
  }

  // =========================================================================
  // STAGE 1: Configuration / Filter Builder View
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
            TOEFL Grammar Practice
          </span>
        </div>
        <span className="text-xs font-semibold text-violet-700 dark:text-violet-300 tabular-nums shrink-0">
          {matchingPool.length.toLocaleString()} Qs
        </span>
      </div>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
              <Filter className="w-4 h-4" />
              <span>Offline Practice Builder</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
              Build a Custom TOEFL Grammar Drill
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Answer vertically in a single list; topic hints stay hidden until you pick an option.
            </p>
          </div>
          <div className="rounded-xl bg-violet-50 dark:bg-violet-950/60 px-3.5 py-2 text-right">
            <div className="text-[11px] font-semibold text-violet-700 dark:text-violet-300">
              Matching Pool
            </div>
            <div className="text-lg font-extrabold text-violet-900 dark:text-violet-100 tabular-nums">
              {matchingPool.length.toLocaleString()} Qs
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Lesson
            </label>
            <select
              value={lessonFilter}
              onChange={(e) => {
                setLessonFilter(e.target.value);
                setSubLessonFilter('all');
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Lessons (Lessons 3–20)</option>
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  Lesson {l.n}: {l.t}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Numbered Sub-Lesson
            </label>
            <select
              value={subLessonFilter}
              onChange={(e) => setSubLessonFilter(e.target.value)}
              disabled={!selectedLessonObj}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-50"
            >
              <option value="all">
                {selectedLessonObj
                  ? `All ${selectedLessonObj.subLessons.length} sub-lessons`
                  : 'Select a lesson first'}
              </option>
              {selectedLessonObj?.subLessons.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Difficulty */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Difficulty
          </span>
          <div className="grid grid-cols-4 gap-2">
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold transition ${
                  difficultyFilter === diff
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Scope */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Question Scope
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'unseen', label: 'Unseen only' },
              { id: 'wrong', label: 'Prev. wrong' },
              { id: 'bookmarked', label: 'Bookmarked' },
              { id: 'due', label: 'Due revision' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScopeFilter(item.id as typeof scopeFilter)}
                className={`min-h-[44px] rounded-xl border px-2 text-xs font-bold transition ${
                  scopeFilter === item.id
                    ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-500 text-violet-700 dark:text-violet-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Count + Shuffle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div className="space-y-2">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Question Count
            </span>
            <div className="grid grid-cols-5 gap-2">
              {([10, 20, 30, 50, 'all'] as const).map((cnt) => (
                <button
                  key={String(cnt)}
                  type="button"
                  onClick={() => setCountOption(cnt)}
                  className={`min-h-[44px] rounded-xl border text-xs font-bold tabular-nums transition ${
                    countOption === cnt
                      ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cnt === 'all' ? 'All' : cnt}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShuffleEnabled((v) => !v)}
            className={`min-h-[44px] rounded-xl border px-4 flex items-center justify-between text-xs sm:text-sm font-bold transition ${
              shuffleEnabled
                ? 'bg-violet-50/70 dark:bg-violet-950/40 border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-200'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <span className="flex items-center gap-2">
              <Shuffle className="w-4 h-4" />
              <span>Shuffle Questions</span>
            </span>
            <span>{shuffleEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={startPractice}
          disabled={matchingPool.length === 0}
          className="min-h-[48px] w-full rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <Play className="w-4 h-4" />
          <span>
            Start Practice (
            {countOption === 'all'
              ? matchingPool.length
              : Math.min(countOption, matchingPool.length)}{' '}
            Questions)
          </span>
        </button>
      </section>
    </div>
  );
};

const ToeflReportMetric: React.FC<{
  label: string;
  value: string;
  tone?: 'violet' | 'emerald' | 'rose';
}> = ({ label, value, tone }) => {
  const valueClass =
    tone === 'emerald'
      ? 'text-emerald-600 dark:text-emerald-400'
      : tone === 'rose'
      ? 'text-rose-600 dark:text-rose-400'
      : tone === 'violet'
      ? 'text-violet-600 dark:text-violet-400'
      : 'text-slate-900 dark:text-slate-100';

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 p-3">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 text-lg font-bold tabular-nums ${valueClass}`}>{value}</div>
    </div>
  );
};
