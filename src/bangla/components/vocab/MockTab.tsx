import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Play,
  RotateCcw,
  Star,
  CheckCircle2,
  XCircle,
  MinusCircle,
  History,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { BankChapter, BankQuestion, MockHistoryItem, UserState } from '../../types/bank';
import {
  getEffectiveStarredIds,
  isOptionCorrect,
  toBengaliDigits,
} from '../../lib/localStore';
import { QuestionCard } from './QuestionCard';
import { TopicWriterPicker } from './TopicWriterPicker';
import { getCleanExamMeta } from '../../lib/wrongOptionNotes';

interface MockTabProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  onSaveMockResult: (result: MockHistoryItem) => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onInspectTopic: (q: BankQuestion, backLabel?: string) => void;
  onExitBack: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${toBengaliDigits(String(m).padStart(2, '0'))}:${toBengaliDigits(String(r).padStart(2, '0'))}`;
}

type MockPriorityScope = 'all' | 'priority' | 'ai' | 1 | 2 | 3;

export function MockTab({
  questions,
  chapters,
  state,
  onSaveMockResult,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onVerifyPdf,
  onInspectTopic,
  onExitBack,
}: MockTabProps) {
  const [phase, setPhase] = useState<'setup' | 'exam' | 'result'>('setup');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [selectedSubtopics, setSelectedSubtopics] = useState<string[]>([]);
  const [priorityScope, setPriorityScope] = useState<MockPriorityScope>('all');
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMin, setDurationMin] = useState(15);
  const [negativeMark, setNegativeMark] = useState(state.negativeMarking);

  const [examQuestions, setExamQuestions] = useState<BankQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [activeResult, setActiveResult] = useState<MockHistoryItem | null>(null);
  const resultOriginRef = useRef<'setup' | 'history'>('setup');

  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );

  const keyedMcqQuestions = useMemo(
    () => questions.filter((q) => q.questionType === 'mcq' && q.options.length > 0 && q.correctAnswer),
    [questions],
  );

  const scopeFilteredMcq = useMemo(() => {
    let pool = keyedMcqQuestions;
    if (priorityScope === 'priority') pool = pool.filter((q) => Boolean(q.priorityTier));
    else if (priorityScope === 'ai') pool = pool.filter((q) => Boolean(q.isAiGenerated));
    else if (priorityScope === 1 || priorityScope === 2 || priorityScope === 3) {
      pool = pool.filter((q) => q.priorityTier === priorityScope);
    }
    if (onlyStarred) {
      pool = pool.filter((q) => starredSet.has(q.id));
    }
    return pool;
  }, [keyedMcqQuestions, priorityScope, onlyStarred, starredSet]);

  const eligiblePool = useMemo(() => {
    let pool = scopeFilteredMcq;
    if (selectedChapterIds.length > 0) {
      const set = new Set(selectedChapterIds);
      pool = pool.filter((q) => set.has(q.chapterId));
    }
    if (selectedSubtopics.length > 0) {
      const sSet = new Set(selectedSubtopics);
      pool = pool.filter((q) => sSet.has(q.subtopic));
    }
    return pool;
  }, [scopeFilteredMcq, selectedChapterIds, selectedSubtopics]);

  const submitExam = () => {
    let correct = 0;
    let incorrect = 0;
    for (const q of examQuestions) {
      const ans = answers[q.id];
      if (!ans) continue;
      if (isOptionCorrect(ans, q.correctAnswer)) correct += 1;
      else incorrect += 1;
    }
    const answered = correct + incorrect;
    const skipped = examQuestions.length - answered;
    const negTotal = negativeMark ? incorrect * 0.5 : 0;
    const score = Number((correct - negTotal).toFixed(2));
    const durationSec = Math.max(1, Math.round((Date.now() - startTime) / 1000));

    let title = 'পূর্ণাঙ্গ বাংলা সাহিত্য মডেল টেস্ট';
    if (onlyStarred && selectedChapterIds.length === 0 && selectedSubtopics.length === 0) {
      title = 'গুরুত্বপূর্ণ (★) প্রশ্ন মডেল টেস্ট';
    } else if (selectedChapterIds.length === 1 && selectedSubtopics.length === 0) {
      title = `${chapters.find((c) => c.id === selectedChapterIds[0])?.name || 'অধ্যায়'} টেস্ট`;
    } else if (selectedSubtopics.length === 1 && selectedChapterIds.length === 0) {
      title = `${selectedSubtopics[0]} মডেল টেস্ট`;
    } else if (selectedChapterIds.length > 0 || selectedSubtopics.length > 0) {
      title = `কাস্টম টেস্ট (${toBengaliDigits(selectedChapterIds.length)} লেখক, ${toBengaliDigits(selectedSubtopics.length)} টপিক)`;
    }

    const result: MockHistoryItem = {
      id: `mock_${Date.now()}`,
      title,
      createdAt: new Date().toISOString(),
      totalQuestions: examQuestions.length,
      answered,
      correct,
      incorrect,
      skipped,
      negativeMark: negativeMark ? 0.5 : 0,
      score,
      maxScore: examQuestions.length,
      durationSec,
      selectedChapters: selectedChapterIds,
      selectedSubtopics,
      questionIds: examQuestions.map((q) => q.id),
      answers,
    };
    setActiveResult(result);
    setConfirmSubmit(false);
    setConfirmLeave(false);
    resultOriginRef.current = 'setup';
    setPhase('result');
    onSaveMockResult(result);
  };

  useEffect(() => {
    if (phase !== 'exam') return;
    if (remainingSec <= 0) {
      submitExam();
      return;
    }
    const t = window.setInterval(() => setRemainingSec((s) => s - 1), 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, remainingSec]);

  const startExam = (customList?: BankQuestion[]) => {
    const source = customList && customList.length > 0 ? customList : eligiblePool;
    if (source.length === 0) return;
    const shuffled = [...source].sort(() => Math.random() - 0.5);
    const chosen = customList ? shuffled : shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setExamQuestions(chosen);
    setAnswers({});
    setCurrentIdx(0);
    setRemainingSec(durationMin * 60);
    setStartTime(Date.now());
    setConfirmSubmit(false);
    setConfirmLeave(false);
    setPhase('exam');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const clearMockFilters = () => {
    setPriorityScope('all');
    setSelectedChapterIds([]);
    setSelectedSubtopics([]);
    setOnlyStarred(false);
  };

  const openHistoryItem = (item: MockHistoryItem) => {
    const map = new Map(questions.map((q) => [q.id, q]));
    const qs = item.questionIds.map((id) => map.get(id)).filter(Boolean) as BankQuestion[];
    if (qs.length === 0) return;
    setExamQuestions(qs);
    setAnswers(item.answers || {});
    setActiveResult(item);
    resultOriginRef.current = 'history';
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // --- RESULT PHASE ---
  if (phase === 'result' && activeResult) {
    const pct = Math.max(
      0,
      Math.round((activeResult.score / Math.max(1, activeResult.maxScore)) * 100),
    );
    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-8">
        <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ফিরে যান</span>
            </button>
            <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate tabular-nums">
              {resultOriginRef.current === 'history' ? 'পূর্ববর্তী ফলাফল' : 'পরীক্ষার ফলাফল'} · {toBengaliDigits(pct)}%
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => startExam(examQuestions)}
              className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>পুনরায়</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 cursor-pointer"
            >
              নতুন টেস্ট
            </button>
          </div>
        </div>

        <section className="rounded-2xl bg-emerald-900 dark:bg-emerald-950 text-white p-5 border border-emerald-800 dark:border-emerald-900">
          <p className="text-xs text-emerald-200">{activeResult.title}</p>
          <div className="mt-1">
            <h1 className="font-serif text-3xl font-bold tabular-nums">
              {toBengaliDigits(activeResult.score)} / {toBengaliDigits(activeResult.maxScore)}
            </h1>
            <p className="text-xs text-emerald-200/80 mt-1 tabular-nums">
              প্রাপ্ত নম্বর: {toBengaliDigits(pct)}% · সময়: {formatClock(activeResult.durationSec)}
              {activeResult.negativeMark > 0 && ' · নেগেটিভ -০.৫'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-emerald-800">
            <div className="flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span className="tabular-nums">সঠিক: {toBengaliDigits(activeResult.correct)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
              <span className="tabular-nums">ভুল: {toBengaliDigits(activeResult.incorrect)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <MinusCircle className="w-4 h-4 text-stone-300 shrink-0" />
              <span className="tabular-nums">বাদ: {toBengaliDigits(activeResult.skipped)}</span>
            </div>
          </div>
        </section>

        <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
          বিস্তারিত উত্তর ও ব্যাখ্যা
        </h2>

        <div className="space-y-3">
          {examQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={toBengaliDigits(idx + 1)}
              isStarred={starredSet.has(q.id)}
              isDifficult={state.difficultIds.includes(q.id)}
              isMastered={state.masteredIds.includes(q.id)}
              stat={state.questionStats[q.id]}
              defaultShowAnswer
              selectedOption={answers[q.id]}
              onToggleStar={onToggleStar}
              onToggleDifficult={onToggleDifficult}
              onToggleMastered={onToggleMastered}
              onVerifyPdf={onVerifyPdf}
              onInspectTopic={(item) => onInspectTopic(item, 'ফলাফলে ফিরে যান')}
            />
          ))}
        </div>
      </div>
    );
  }

  // --- ACTIVE EXAM PHASE ---
  if (phase === 'exam' && examQuestions[currentIdx]) {
    const q = examQuestions[currentIdx];
    const isStarred = starredSet.has(q.id);
    const answeredCount = Object.keys(answers).length;
    const lowTime = remainingSec < 60;

    return (
      <div className="max-w-3xl mx-auto space-y-4 pb-8">
        <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setConfirmSubmit(false);
                setConfirmLeave(true);
              }}
              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ফিরে যান</span>
            </button>
            <div className="flex items-center gap-1.5 shrink-0">
              <Clock className={`w-4 h-4 ${lowTime ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`} />
              <span
                className={`font-mono font-bold text-sm tabular-nums ${
                  lowTime ? 'text-rose-600' : 'text-stone-900 dark:text-stone-100'
                }`}
              >
                {formatClock(remainingSec)}
              </span>
            </div>
            <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums truncate">
              {toBengaliDigits(answeredCount)}/{toBengaliDigits(examQuestions.length)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmLeave(false);
              setConfirmSubmit(true);
            }}
            className="min-h-[36px] rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-xs font-semibold px-3.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            জমা দিন
          </button>
        </div>

        {confirmLeave && (
          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-rose-950 dark:text-rose-100">
              চলমান মডেল টেস্ট ছেড়ে সেটআপে ফিরে যাবেন? বর্তমান উত্তরগুলো সংরক্ষিত হবে না।
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmLeave(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
              >
                চালিয়ে যান
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmLeave(false);
                  setPhase('setup');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
              >
                হ্যাঁ, ফিরে যান
              </button>
            </div>
          </div>
        )}

        {confirmSubmit && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-amber-950 dark:text-amber-100 tabular-nums">
              আপনি {toBengaliDigits(answeredCount)}টি প্রশ্নের উত্তর দিয়েছেন ({toBengaliDigits(examQuestions.length - answeredCount)}টি বাকি)। পরীক্ষা জমা দেবেন?
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
              >
                ফিরে যান
              </button>
              <button
                type="button"
                onClick={submitExam}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                হ্যাঁ, জমা দিন
              </button>
            </div>
          </div>
        )}

        <article className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              প্রশ্ন {toBengaliDigits(currentIdx + 1)} / {toBengaliDigits(examQuestions.length)}
              {getCleanExamMeta(q) && ` · ${getCleanExamMeta(q)}`}
            </div>
            <button
              type="button"
              onClick={() => onToggleStar(q.id)}
              aria-label="গুরুত্বপূর্ণ স্টার"
              className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                isStarred
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                  : 'border-stone-200 dark:border-stone-700 text-stone-400 hover:text-amber-500'
              }`}
            >
              <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400' : ''}`} />
            </button>
          </div>

          <h2 className="font-serif text-[17px] leading-[1.6] font-medium text-stone-900 dark:text-stone-50 mb-4">
            {q.questionText}
          </h2>

          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === opt;
              return (
                <button
                  key={`${q.id}-ex-${idx}`}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[15px] transition-colors cursor-pointer ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-medium'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 text-stone-800 dark:text-stone-200 hover:border-emerald-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 dark:border-stone-700 px-3.5 py-2 text-sm font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>পূর্ববর্তী</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setAnswers((prev) => {
                  const next = { ...prev };
                  delete next[q.id];
                  return next;
                })
              }
              disabled={!answers[q.id]}
              className="text-xs text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 disabled:opacity-30 cursor-pointer"
            >
              উত্তর মুছুন
            </button>
            <button
              type="button"
              disabled={currentIdx >= examQuestions.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 dark:bg-emerald-600 text-white px-3.5 py-2 text-sm font-medium disabled:opacity-40 cursor-pointer"
            >
              <span>পরবর্তী</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2.5">
            প্রশ্ন প্যালেট
          </p>
          <div className="grid grid-cols-7 sm:grid-cols-10 gap-1.5">
            {examQuestions.map((item, idx) => {
              const answered = Boolean(answers[item.id]);
              const active = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 rounded-lg text-xs font-medium tabular-nums border cursor-pointer transition-colors ${
                    active
                      ? 'border-stone-900 dark:border-white bg-stone-900 dark:bg-white text-white dark:text-stone-900'
                      : answered
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {toBengaliDigits(idx + 1)}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // --- SETUP PHASE ---
  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-8">
      <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onExitBack}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ফিরে যান</span>
          </button>
          <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
            মডেল টেস্ট
          </span>
        </div>
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
          যোগ্য: {toBengaliDigits(eligiblePool.length)}টি
        </span>
      </div>

      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              প্রশ্ন সংখ্যা
            </span>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            >
              {[10, 20, 30, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {toBengaliDigits(n)}টি প্রশ্ন
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              সময় (মিনিট)
            </span>
            <select
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            >
              {[5, 10, 15, 20, 30, 45, 60].map((m) => (
                <option key={m} value={m}>
                  {toBengaliDigits(m)} মিনিট
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col justify-end gap-2">
            <label className="inline-flex items-center gap-2 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={negativeMark}
                onChange={(e) => setNegativeMark(e.target.checked)}
                className="rounded accent-emerald-700"
              />
              <span>নেগেটিভ মার্কিং (-০.৫)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyStarred}
                onChange={(e) => setOnlyStarred(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>শুধু স্টার ★ ({toBengaliDigits(starredSet.size)})</span>
            </label>
          </div>
        </div>

        {/* Simple Scope Selector */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
          {[
            { id: 'all' as const, label: 'সব প্রশ্ন' },
            { id: 'priority' as const, label: 'গুরুত্বপূর্ণ' },
            { id: 1 as const, label: '১ম অগ্রাধিকার (১৫)' },
            { id: 'ai' as const, label: 'AI নতুন প্রশ্ন' },
          ].map((item) => {
            const active = priorityScope === item.id;
            return (
              <button
                key={String(item.id)}
                type="button"
                onClick={() => setPriorityScope(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? item.id === 'ai'
                      ? 'bg-sky-700 dark:bg-sky-600 text-white border-sky-700 dark:border-sky-600'
                      : 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                    : 'bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <TopicWriterPicker
          questions={scopeFilteredMcq}
          chapters={chapters}
          selectedSubtopics={selectedSubtopics}
          selectedChapterIds={selectedChapterIds}
          onChangeSubtopics={setSelectedSubtopics}
          onChangeChapters={setSelectedChapterIds}
          onClearAll={clearMockFilters}
          matchingCount={eligiblePool.length}
          countLabel="টি যোগ্য প্রশ্ন"
        />

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            disabled={eligiblePool.length === 0}
            onClick={() => startExam()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 disabled:opacity-40 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>পরীক্ষা শুরু করুন ({toBengaliDigits(Math.min(questionCount, eligiblePool.length))}টি)</span>
          </button>
          {eligiblePool.length === 0 && (
            <button
              type="button"
              onClick={clearMockFilters}
              className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
            >
              ফিল্টার রিসেট করুন
            </button>
          )}
        </div>
      </section>

      {state.mockHistory.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>পূর্ববর্তী পরীক্ষার ফলাফল</span>
          </h2>
          <div className="space-y-2">
            {state.mockHistory.slice(0, 10).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openHistoryItem(item)}
                className="w-full rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-emerald-400 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="font-medium text-sm text-stone-900 dark:text-stone-100 truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
                    {new Date(item.createdAt).toLocaleDateString('bn-BD')} · সঠিক {toBengaliDigits(item.correct)} · ভুল {toBengaliDigits(item.incorrect)} · বাদ {toBengaliDigits(item.skipped)}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {toBengaliDigits(item.score)}/{toBengaliDigits(item.maxScore)}
                  </div>
                  <div className="text-[10px] text-stone-400">রিভিউ দেখুন</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
