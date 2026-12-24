import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';
import { ToeflDifficulty, ToeflMockAttempt, ToeflMockReviewItem, ToeflQuestion } from '../../types/toefl';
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
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ToeflMockExamView: React.FC = () => {
  const {
    lessons,
    lessonQuestions,
    miniTests,
    state,
    mockPreset,
    clearMockPreset,
    activeMockAttemptId,
    setActiveMockAttemptId,
    saveMockAttempt,
    toggleBookmark,
    askConfirm,
    showNotice,
    navigateTo,
    goBack,
  } = useToefl();

  const [mode, setMode] = useState<'mini1' | 'mini2' | 'full' | 'custom'>('full');
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>(() =>
    lessons.map((l) => l.id)
  );
  const [customCount, setCustomCount] = useState<number>(state.cfg.defaultMockCount || 40);
  const [customMinutes, setCustomMinutes] = useState<number>(
    state.cfg.defaultMockDurationMinutes || 25
  );
  const [customDifficulty, setCustomDifficulty] = useState<ToeflDifficulty | 'Mixed'>('Mixed');
  const [randomizeCustom, setRandomizeCustom] = useState<boolean>(true);

  const [activeExam, setActiveExam] = useState<{
    title: string;
    questions: ToeflQuestion[];
    durationSec: number;
    lessonIds: string[];
  } | null>(null);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'flagged'>('all');

  const submittedRef = useRef<boolean>(false);
  const directLaunchRef = useRef<boolean>(false);
  const resultOriginRef = useRef<'setup' | 'external'>(
    activeMockAttemptId ? 'external' : 'setup'
  );

  const launchExam = useCallback(
    (selectedMode: 'mini1' | 'mini2' | 'full' | 'custom', overrideLessons?: string[]) => {
      let title = 'TOEFL Structure & Written Expression Mock';
      let questions: ToeflQuestion[] = [];
      let minutes = 25;
      let usedLessons: string[] = [];

      if (selectedMode === 'mini1') {
        const mt1 = miniTests.find((m) => m.id === 'mt1');
        if (!mt1) return;
        title = mt1.title;
        questions = [...mt1.questions];
        minutes = mt1.durationMinutes;
        usedLessons = Array.from(new Set(questions.map((q) => q.lessonId)));
      } else if (selectedMode === 'mini2') {
        const mt2 = miniTests.find((m) => m.id === 'mt2');
        if (!mt2) return;
        title = mt2.title;
        questions = [...mt2.questions];
        minutes = mt2.durationMinutes;
        usedLessons = Array.from(new Set(questions.map((q) => q.lessonId)));
      } else if (selectedMode === 'full') {
        title = 'Full TOEFL Grammar Mock (40 Qs · 25m)';
        questions = shuffleArray(lessonQuestions).slice(0, 40);
        minutes = 25;
        usedLessons = lessons.map((l) => l.id);
      } else {
        const lessonSet = new Set(overrideLessons ?? selectedLessonIds);
        const pool = lessonQuestions.filter((q) => {
          if (lessonSet.size > 0 && !lessonSet.has(q.lessonId)) return false;
          if (customDifficulty !== 'Mixed' && q.difficulty !== customDifficulty) return false;
          return true;
        });
        if (pool.length === 0) {
          void showNotice(
            'No Matching Questions',
            'Select at least one lesson with questions matching the chosen difficulty.'
          );
          return;
        }
        const ordered = randomizeCustom ? shuffleArray(pool) : pool;
        const count = Math.min(customCount, ordered.length);
        questions = ordered.slice(0, count);
        minutes = customMinutes;
        usedLessons = Array.from(lessonSet);
        title = `Custom Grammar Mock (${count} Qs · ${minutes}m)`;
      }

      submittedRef.current = false;
      setActiveMockAttemptId(null);
      setActiveExam({
        title,
        questions,
        durationSec: minutes * 60,
        lessonIds: usedLessons,
      });
      setCurrentIdx(0);
      setAnswers({});
      setFlags({});
      setSecondsLeft(minutes * 60);
    },
    [
      miniTests,
      lessonQuestions,
      lessons,
      selectedLessonIds,
      customDifficulty,
      randomizeCustom,
      customCount,
      customMinutes,
      showNotice,
      setActiveMockAttemptId,
    ]
  );

  // Sync preset
  useEffect(() => {
    if (!mockPreset) return;
    const nextMode = mockPreset.mode || 'full';
    setMode(nextMode);
    if (mockPreset.lessonIds) setSelectedLessonIds(mockPreset.lessonIds);
    if (mockPreset.questionCount) setCustomCount(mockPreset.questionCount);
    if (mockPreset.durationMinutes) setCustomMinutes(mockPreset.durationMinutes);
    if (mockPreset.difficulty) setCustomDifficulty(mockPreset.difficulty);
    if (mockPreset.autoStart) {
      directLaunchRef.current = true;
      launchExam(nextMode, mockPreset.lessonIds);
    }
    clearMockPreset();
  }, [mockPreset, clearMockPreset, launchExam]);

  const submitExam = useCallback(() => {
    if (!activeExam || submittedRef.current) return;
    submittedRef.current = true;

    const elapsedSec = Math.max(1, activeExam.durationSec - secondsLeft);
    const pos = state.cfg.positiveMark;
    const neg = state.cfg.negativeMark;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const rev: ToeflMockReviewItem[] = activeExam.questions.map((q) => {
      const sel = answers[q.id] ?? null;
      const isSkipped = sel === null;
      const ok = !isSkipped && sel === q.correctIndex;
      if (isSkipped) skipped += 1;
      else if (ok) correct += 1;
      else wrong += 1;

      return {
        id: q.id,
        prompt: q.prompt,
        weMarkup: q.weMarkup,
        options: [...q.options],
        sel,
        ans: q.correctIndex,
        ok,
        skipped: isSkipped,
        flagged: Boolean(flags[q.id]),
        lessonId: q.lessonId,
        subLessonCode: q.subLessonCode,
        subtopic: q.subtopic,
        difficulty: q.difficulty,
        correctSentence: q.correctSentence,
        explanation: q.explanation,
      };
    });

    const attempted = correct + wrong;
    const netMarks = Math.round((correct * pos - wrong * neg) * 100) / 100;
    const maxMarks = Math.round(activeExam.questions.length * pos * 100) / 100;

    const attempt: ToeflMockAttempt = {
      id: `tg-mock-${Date.now()}`,
      d: Date.now(),
      t: activeExam.title,
      n: activeExam.questions.length,
      c: correct,
      w: wrong,
      sk: skipped,
      sec: elapsedSec,
      durMin: Math.round(activeExam.durationSec / 60),
      posMark: pos,
      negMark: neg,
      netMarks,
      maxMarks,
      acc: attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : 0,
      lessonIds: activeExam.lessonIds,
      rev,
    };

    resultOriginRef.current = directLaunchRef.current ? 'external' : 'setup';
    saveMockAttempt(attempt);
    setActiveExam(null);
    setReviewFilter('all');
  }, [activeExam, secondsLeft, state.cfg.positiveMark, state.cfg.negativeMark, answers, flags, saveMockAttempt]);

  // Exam countdown timer
  useEffect(() => {
    if (!activeExam) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam]);

  useEffect(() => {
    if (activeExam && secondsLeft === 0 && !submittedRef.current) {
      submitExam();
    }
  }, [activeExam, secondsLeft, submitExam]);

  const completedAttempt = useMemo(
    () =>
      activeMockAttemptId
        ? state.ex.find((e) => e.id === activeMockAttemptId) || null
        : null,
    [activeMockAttemptId, state.ex]
  );

  // Active Timed Mock Exam Screen (zero topic hints, zero answer feedback until submit)
  if (activeExam) {
    const q = activeExam.questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const flaggedCount = Object.values(flags).filter(Boolean).length;

    const handleConfirmSubmit = async () => {
      const unanswered = activeExam.questions.length - answeredCount;
      const msg =
        unanswered > 0
          ? `You still have ${unanswered} unanswered question(s). Unanswered questions are skipped (never marked wrong). Submit exam now?`
          : 'All questions answered. Submit your exam now?';
      const ok = await askConfirm({
        title: 'Submit Mock Exam?',
        message: msg,
        confirmLabel: 'Submit Exam',
      });
      if (ok) submitExam();
    };

    return (
      <div className="max-w-5xl mx-auto space-y-4 pb-10">
        {/* Single Slim Sticky Timer & Status Bar */}
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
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
                setActiveExam(null);
                if (directLaunchRef.current) {
                  goBack();
                }
              }}
              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                {activeExam.title}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {answeredCount}/{activeExam.questions.length} · Flagged {flaggedCount}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold tabular-nums ${
                secondsLeft <= 120
                  ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatSeconds(secondsLeft)}</span>
            </div>
            <button
              type="button"
              onClick={() => void handleConfirmSubmit()}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold transition"
            >
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <div className="lg:col-span-2 space-y-4">
            <ToeflQuestionCard
              question={q}
              questionIndexLabel={`Question ${currentIdx + 1} of ${activeExam.questions.length}`}
              selectedIndex={answers[q.id] ?? null}
              showAnswer={false}
              isBookmarked={Boolean(state.bm[q.id])}
              onSelectOption={(idx) =>
                setAnswers((prev) => ({ ...prev, [q.id]: idx }))
              }
              onToggleBookmark={() => toggleBookmark(q.id)}
              hideTopicHints={true}
              isFlagged={Boolean(flags[q.id])}
              onToggleFlag={() =>
                setFlags((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
            />

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              {answers[q.id] !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Clear Choice
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (currentIdx < activeExam.questions.length - 1) {
                    setCurrentIdx((i) => i + 1);
                  } else {
                    void handleConfirmSubmit();
                  }
                }}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold"
              >
                {currentIdx < activeExam.questions.length - 1 ? 'Next' : 'Finish & Submit'}
              </button>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Question Palette
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-1.5">
              {activeExam.questions.map((item, i) => {
                const isAnswered = answers[item.id] !== undefined;
                const isFlagged = Boolean(flags[item.id]);
                const isCurrent = i === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(i)}
                    className={`min-h-[38px] rounded-lg text-xs font-bold tabular-nums relative transition border ${
                      isCurrent
                        ? 'ring-2 ring-violet-500 border-violet-600 bg-violet-600 text-white'
                        : isAnswered
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {i + 1}
                    {isFlagged && (
                      <Flag className="w-2.5 h-2.5 text-amber-500 fill-amber-500 absolute top-0.5 right-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Completed Mock Exam Scorecard & Post-Submission Review
  if (completedAttempt) {
    const filteredRev = completedAttempt.rev.filter((item) => {
      if (reviewFilter === 'wrong') return !item.skipped && !item.ok;
      if (reviewFilter === 'skipped') return item.skipped;
      if (reviewFilter === 'flagged') return item.flagged;
      return true;
    });

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-10">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setActiveMockAttemptId(null);
                if (resultOriginRef.current === 'external') {
                  goBack();
                }
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {completedAttempt.t}
            </span>
          </div>

          {completedAttempt.w > 0 && (
            <button
              type="button"
              onClick={() => navigateTo('wrong_revision')}
              className="min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold shrink-0"
            >
              Revise {completedAttempt.w} Wrong
            </button>
          )}
        </div>

        {/* Scorecard */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 flex items-center justify-center">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {completedAttempt.t}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {new Date(completedAttempt.d).toLocaleString()} · Time{' '}
                  {formatSeconds(completedAttempt.sec)}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-2xl font-extrabold text-violet-700 dark:text-violet-300 tabular-nums">
                {completedAttempt.netMarks} / {completedAttempt.maxMarks}
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                Accuracy on attempted: {completedAttempt.acc}%
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
              <div className="text-xs text-emerald-700 dark:text-emerald-300">Correct</div>
              <div className="text-lg font-bold tabular-nums text-emerald-800 dark:text-emerald-200">
                {completedAttempt.c}
              </div>
            </div>
            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3">
              <div className="text-xs text-rose-700 dark:text-rose-300">Wrong</div>
              <div className="text-lg font-bold tabular-nums text-rose-800 dark:text-rose-200">
                {completedAttempt.w}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3">
              <div className="text-xs text-slate-600 dark:text-slate-400">Skipped</div>
              <div className="text-lg font-bold tabular-nums">{completedAttempt.sk}</div>
            </div>
            <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/30 p-3">
              <div className="text-xs text-violet-700 dark:text-violet-300">Total Qs</div>
              <div className="text-lg font-bold tabular-nums">{completedAttempt.n}</div>
            </div>
          </div>
        </section>

        {/* Review Filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `All (${completedAttempt.rev.length})` },
            { id: 'wrong', label: `Wrong (${completedAttempt.w})` },
            { id: 'skipped', label: `Skipped (${completedAttempt.sk})` },
            {
              id: 'flagged',
              label: `Flagged (${completedAttempt.rev.filter((r) => r.flagged).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setReviewFilter(tab.id as typeof reviewFilter)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-bold transition ${
                reviewFilter === tab.id
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Review List */}
        <div className="space-y-4">
          {filteredRev.map((item, idx) => (
            <ToeflQuestionCard
              key={`${item.id}-${idx}`}
              question={{
                id: item.id,
                lessonId: item.lessonId,
                lessonNumber: Number(item.lessonId.replace('l', '')) || 3,
                subLessonId: item.lessonId,
                subLessonCode: item.subLessonCode,
                subtopic: item.subtopic,
                prompt: item.prompt,
                weMarkup: item.weMarkup,
                options: item.options as [string, string, string, string],
                correctIndex: item.ans as 0 | 1 | 2 | 3,
                difficulty: item.difficulty,
                category: 'Written Expression',
                correctSentence: item.correctSentence,
                explanation: item.explanation,
              }}
              questionIndexLabel={`Review #${idx + 1}`}
              selectedIndex={item.sel}
              showAnswer={true}
              isBookmarked={Boolean(state.bm[item.id])}
              onSelectOption={() => {}}
              onToggleBookmark={() => toggleBookmark(item.id)}
              disabled={true}
              hideTopicHints={false}
            />
          ))}
        </div>
      </div>
    );
  }

  // Mock Exam Setup & History View
  return (
    <div className="max-w-5xl mx-auto space-y-4 pb-8">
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
            TOEFL Mock Exam
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          {state.ex.length} history
        </span>
      </div>

      {/* Presets */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            id: 'mini1' as const,
            title: 'Mini-Test 1',
            meta: 'Lessons 3–14 · 50 Qs · 25m',
            desc: 'Official Cliffs TOEFL Written Expression cumulative exam.',
          },
          {
            id: 'mini2' as const,
            title: 'Mini-Test 2',
            meta: 'Lessons 15–20 · 50 Qs · 25m',
            desc: 'Cumulative Written Expression test covering Lessons 15–20.',
          },
          {
            id: 'full' as const,
            title: 'Full Structure & WE',
            meta: 'All Lessons · 40 Qs · 25m',
            desc: 'Balanced mixed exam simulating full TOEFL Structure section.',
          },
          {
            id: 'custom' as const,
            title: 'Custom Exam',
            meta: 'Choose lessons, count & time',
            desc: 'Tailor question count, difficulty mix, and specific lessons.',
          },
        ].map((card) => (
          <div
            key={card.id}
            className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
              mode === card.id
                ? 'bg-violet-50/70 dark:bg-violet-950/30 border-violet-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => setMode(card.id)}
              className="text-left space-y-1"
            >
              <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
                {card.meta}
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {card.desc}
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode(card.id);
                if (card.id !== 'custom') {
                  directLaunchRef.current = false;
                  launchExam(card.id);
                }
              }}
              className="min-h-[40px] w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{card.id === 'custom' ? 'Configure Below' : 'Start Exam'}</span>
            </button>
          </div>
        ))}
      </section>

      {/* Custom Exam Builder */}
      {mode === 'custom' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300 font-bold text-sm">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Custom Mock Exam Settings</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Questions (5–100)
              </span>
              <input
                type="number"
                min={5}
                max={100}
                value={customCount}
                onChange={(e) =>
                  setCustomCount(Math.max(5, Math.min(100, Number(e.target.value) || 20)))
                }
                className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Duration (Minutes)
              </span>
              <input
                type="number"
                min={3}
                max={120}
                value={customMinutes}
                onChange={(e) =>
                  setCustomMinutes(Math.max(3, Math.min(120, Number(e.target.value) || 25)))
                }
                className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Difficulty
              </span>
              <select
                value={customDifficulty}
                onChange={(e) =>
                  setCustomDifficulty(e.target.value as ToeflDifficulty | 'Mixed')
                }
                className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm"
              >
                <option value="Mixed">Mixed (All difficulties)</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Include Lessons ({selectedLessonIds.length} of {lessons.length})
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLessonIds(lessons.map((l) => l.id))}
                  className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLessonIds([])}
                  className="text-xs font-bold text-slate-500 hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {lessons.map((l) => {
                const active = selectedLessonIds.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() =>
                      setSelectedLessonIds((prev) =>
                        prev.includes(l.id)
                          ? prev.filter((id) => id !== l.id)
                          : [...prev, l.id]
                      )
                    }
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold truncate text-left transition ${
                      active
                        ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-400 text-violet-800 dark:text-violet-200'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                    title={`Lesson ${l.n}: ${l.t}`}
                  >
                    L{l.n}: {l.t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
            <button
              type="button"
              onClick={() => setRandomizeCustom((v) => !v)}
              className="text-xs font-bold text-slate-700 dark:text-slate-300 underline"
            >
              Randomize order: {randomizeCustom ? 'Yes' : 'No'}
            </button>
            <button
              type="button"
              onClick={() => {
                directLaunchRef.current = false;
                launchExam('custom');
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition"
            >
              Launch Custom Mock Exam
            </button>
          </div>
        </section>
      )}

      {/* Past Mock Exam History */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Mock Exam History ({state.ex.length})
        </h3>
        {state.ex.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No TOEFL mock exams completed yet. Launch Mini-Test 1, Mini-Test 2, or a Full Mock above.
          </p>
        ) : (
          <div className="space-y-2">
            {state.ex.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  resultOriginRef.current = 'setup';
                  setActiveMockAttemptId(ex.id);
                }}
                className="w-full text-left rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-violet-300 dark:hover:border-violet-700 transition flex items-center justify-between gap-3 flex-wrap"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ex.t}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {new Date(ex.d).toLocaleDateString()} · {ex.c} correct · {ex.w} wrong · {ex.sk} skipped
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-violet-700 dark:text-violet-300 tabular-nums">
                    {ex.acc}%
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
