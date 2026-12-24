import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import {
  SUBTOPIC_ORDER,
  type BankChapter,
  type BankQuestion,
  type UserState,
} from '../../types/bank';
import {
  getEffectiveStarredIds,
  getWeakQuestionIds,
  isOptionCorrect,
  toBengaliDigits,
} from '../../lib/localStore';
import { soundService } from '../../../services/soundService';
import { QuestionCard } from './QuestionCard';
import { TopicWriterPicker } from './TopicWriterPicker';
import { WrittenTab } from './WrittenTab';

export type PracticeMode =
  | 'all'
  | 'important'
  | 'ai'
  | 'written'
  | 'random'
  | 'starred'
  | 'weak'
  | 'difficult'
  | 'exam';

export interface PracticeLaunchRequest {
  seq: number;
  mode: PracticeMode;
  chapterId: string | null;
  subtopic: string | null;
}

type TierFilter = 'all' | 1 | 2 | 3 | 'ai';
type OrderMode = 'smart' | 'shuffled' | 'sequential';

interface PracticeReviewItem {
  question: BankQuestion;
  selectedOption: string | null;
  isCorrect: boolean | null;
}

interface PracticeReport {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  timeConsumedSeconds: number;
  reviews: PracticeReviewItem[];
}

interface PracticeTabProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  starredSet?: Set<string>;
  masteredSet?: Set<string>;
  difficultSet?: Set<string>;
  weakIds?: string[];
  launchRequest?: PracticeLaunchRequest;
  onRecordAnswer: (questionId: string, selectedOption: string, isCorrect: boolean) => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onEdit: (q: BankQuestion) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onOpenChapter: (chapterId: string) => void;
  onInspectTopic: (q: BankQuestion, backLabel?: string) => void;
  onExitBack: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(sec: number): string {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(r).padStart(2, '0');
  if (h > 0) return `${toBengaliDigits(h)}:${toBengaliDigits(mm)}:${toBengaliDigits(ss)}`;
  return `${toBengaliDigits(mm)}:${toBengaliDigits(ss)}`;
}

const SESSION_COUNTS = [10, 15, 25, 40, 50] as const;

export function PracticeTab({
  questions,
  chapters,
  state,
  starredSet: propStarredSet,
  masteredSet: propMasteredSet,
  difficultSet: propDifficultSet,
  weakIds: propWeakIds,
  launchRequest,
  onRecordAnswer,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onEdit,
  onVerifyPdf,
  onOpenChapter,
  onInspectTopic,
  onExitBack,
}: PracticeTabProps) {
  const [mode, setMode] = useState<PracticeMode>(launchRequest?.mode || 'all');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(
    launchRequest?.chapterId ? [launchRequest.chapterId] : [],
  );
  const [selectedSubtopics, setSelectedSubtopics] = useState<string[]>(
    launchRequest?.subtopic ? [launchRequest.subtopic] : [],
  );
  const [orderMode, setOrderMode] = useState<OrderMode>('smart');
  const [questionCount, setQuestionCount] = useState<number>(25);
  const [pickerOpen, setPickerOpen] = useState(false);

  // Active session & report (Vocab-style 3-stage flow: Configure -> Scrollable List -> Report)
  const [sessionIds, setSessionIds] = useState<string[] | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [report, setReport] = useState<PracticeReport | null>(null);
  const [reportFilter, setReportFilter] = useState<'all' | 'incorrect' | 'correct' | 'unanswered'>('all');

  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const stateRef = useRef(state);
  stateRef.current = state;
  const lastSeqRef = useRef<number>(0);
  const directLaunchRef = useRef<boolean>(false);

  useEffect(() => {
    if (!sessionIds || report || !timerRunning) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [sessionIds, report, timerRunning]);

  const mcqQuestions = useMemo(
    () => questions.filter((q) => q.questionType === 'mcq' && q.options.length > 0),
    [questions],
  );

  const writtenQuestionsCount = useMemo(
    () =>
      questions.filter(
        (q) => !q.isAiGenerated && (q.questionType === 'written' || q.options.length === 0),
      ).length,
    [questions],
  );

  const questionById = useMemo(() => {
    const map = new Map<string, BankQuestion>();
    for (const q of questions) map.set(q.id, q);
    return map;
  }, [questions]);

  const chapterById = useMemo(() => {
    const map = new Map<string, BankChapter>();
    for (const c of chapters) map.set(c.id, c);
    return map;
  }, [chapters]);

  const fallbackStarred = useMemo(
    () => (propStarredSet ? null : getEffectiveStarredIds(questions, state)),
    [propStarredSet, questions, state],
  );
  const starredSet = propStarredSet ?? fallbackStarred!;

  const fallbackMastered = useMemo(
    () => (propMasteredSet ? null : new Set(state.masteredIds)),
    [propMasteredSet, state.masteredIds],
  );
  const masteredSet = propMasteredSet ?? fallbackMastered!;

  const fallbackDifficult = useMemo(
    () => (propDifficultSet ? null : new Set(state.difficultIds)),
    [propDifficultSet, state.difficultIds],
  );
  const difficultSet = propDifficultSet ?? fallbackDifficult!;

  const fallbackWeakIds = useMemo(
    () => (propWeakIds ? null : getWeakQuestionIds(state.questionStats)),
    [propWeakIds, state.questionStats],
  );
  const weakIds = propWeakIds ?? fallbackWeakIds!;
  const weakSet = useMemo(() => new Set(weakIds), [weakIds]);

  const subtopicMeta = useMemo(() => {
    const chSet = selectedChapterIds.length > 0 ? new Set(selectedChapterIds) : null;
    const map = new Map<string, number>();
    for (const q of mcqQuestions) {
      if (chSet && !chSet.has(q.chapterId)) continue;
      if (!q.subtopic) continue;
      map.set(q.subtopic, (map.get(q.subtopic) || 0) + 1);
    }
    return SUBTOPIC_ORDER.filter((s) => s !== 'সকল').map((sub) => ({
      name: sub,
      count: map.get(sub) || 0,
    }));
  }, [mcqQuestions, selectedChapterIds]);

  const scopeCounts = useMemo(() => {
    let important = 0;
    let ai = 0;
    let exam = 0;
    for (const q of mcqQuestions) {
      if (q.priorityTier) important += 1;
      if (q.isAiGenerated) ai += 1;
      if (q.examNameYear && !q.isAiGenerated) exam += 1;
    }
    return { important, ai, exam };
  }, [mcqQuestions]);

  const buildFilteredPool = useCallback(
    (opts: {
      nextMode: PracticeMode;
      nextTier: TierFilter;
      nextChapters: string[];
      nextSubtopics: string[];
    }) => {
      const latest = stateRef.current;
      let list = mcqQuestions;

      if (opts.nextChapters.length > 0) {
        const chSet = new Set(opts.nextChapters);
        list = list.filter((q) => chSet.has(q.chapterId));
      }
      if (opts.nextSubtopics.length > 0) {
        const subSet = new Set(opts.nextSubtopics);
        list = list.filter((q) => subSet.has(q.subtopic));
      }

      if (opts.nextMode === 'important') {
        list = list.filter((q) => Boolean(q.priorityTier));
        if (opts.nextTier === 'ai') list = list.filter((q) => Boolean(q.isAiGenerated));
        else if (opts.nextTier === 1 || opts.nextTier === 2 || opts.nextTier === 3) {
          list = list.filter((q) => q.priorityTier === opts.nextTier);
        }
      } else if (opts.nextMode === 'ai') {
        list = list.filter((q) => Boolean(q.isAiGenerated));
      } else if (opts.nextMode === 'starred') {
        const sSet = getEffectiveStarredIds(questions, latest);
        list = list.filter((q) => sSet.has(q.id));
      } else if (opts.nextMode === 'weak') {
        const wSet = new Set(getWeakQuestionIds(latest.questionStats));
        list = list.filter((q) => wSet.has(q.id));
      } else if (opts.nextMode === 'difficult') {
        const dSet = new Set(latest.difficultIds);
        list = list.filter((q) => dSet.has(q.id));
      } else if (opts.nextMode === 'exam') {
        list = list.filter((q) => Boolean(q.examNameYear) && !q.isAiGenerated);
      }

      return list;
    },
    [mcqQuestions, questions],
  );

  const matchingPool = useMemo(
    () =>
      buildFilteredPool({
        nextMode: mode,
        nextTier: tierFilter,
        nextChapters: selectedChapterIds,
        nextSubtopics: selectedSubtopics,
      }),
    [buildFilteredPool, mode, tierFilter, selectedChapterIds, selectedSubtopics],
  );

  const startSessionWithQuestions = useCallback(
    (pool: BankQuestion[], targetCount?: number, preferredOrder?: OrderMode) => {
      if (pool.length === 0) return;
      const latest = stateRef.current;
      const ord = preferredOrder ?? orderMode;

      let ordered: BankQuestion[];
      if (ord === 'shuffled' || mode === 'random') {
        ordered = shuffleArray(pool);
      } else if (ord === 'smart') {
        const mSet = new Set(latest.masteredIds);
        const sSet = getEffectiveStarredIds(questions, latest);
        ordered = shuffleArray(pool).sort((a, b) => {
          const sa = latest.questionStats[a.id];
          const sb = latest.questionStats[b.id];
          const scoreA =
            (sa && sa.incorrect > sa.correct ? 40 : 0) +
            (!sa || sa.attempts === 0 ? 25 : 0) +
            (!mSet.has(a.id) ? 15 : 0) +
            (sSet.has(a.id) ? 10 : 0) +
            (a.priorityTier ? 12 - a.priorityTier * 3 : 0);
          const scoreB =
            (sb && sb.incorrect > sb.correct ? 40 : 0) +
            (!sb || sb.attempts === 0 ? 25 : 0) +
            (!mSet.has(b.id) ? 15 : 0) +
            (sSet.has(b.id) ? 10 : 0) +
            (b.priorityTier ? 12 - b.priorityTier * 3 : 0);
          return scoreB - scoreA;
        });
      } else {
        ordered = pool;
      }

      const limit = targetCount ?? questionCount;
      const sliced = ordered.slice(0, Math.min(limit, ordered.length));
      setSessionIds(sliced.map((q) => q.id));
      setSelectedAnswers({});
      setReport(null);
      setElapsedSec(0);
      setTimerRunning(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [mode, orderMode, questionCount, questions],
  );

  // React to explicit launches from Home, Group, or Progress
  useEffect(() => {
    if (!launchRequest || launchRequest.seq === 0 || launchRequest.seq === lastSeqRef.current) {
      return;
    }
    lastSeqRef.current = launchRequest.seq;
    directLaunchRef.current = true;

    const nextChapters = launchRequest.chapterId ? [launchRequest.chapterId] : [];
    const nextSubtopics = launchRequest.subtopic ? [launchRequest.subtopic] : [];
    setMode(launchRequest.mode);
    setTierFilter('all');
    setSelectedChapterIds(nextChapters);
    setSelectedSubtopics(nextSubtopics);

    if (launchRequest.mode === 'written') {
      setSessionIds(null);
      setReport(null);
      setTimerRunning(false);
      return;
    }

    const pool = buildFilteredPool({
      nextMode: launchRequest.mode,
      nextTier: 'all',
      nextChapters,
      nextSubtopics,
    });
    if (pool.length > 0) {
      startSessionWithQuestions(pool, questionCount, launchRequest.mode === 'random' ? 'shuffled' : orderMode);
    } else {
      setSessionIds(null);
      setReport(null);
    }
  }, [launchRequest, buildFilteredPool, startSessionWithQuestions, questionCount, orderMode]);

  const sessionQuestions = useMemo(() => {
    if (!sessionIds) return null;
    return sessionIds.map((id) => questionById.get(id)).filter(Boolean) as BankQuestion[];
  }, [sessionIds, questionById]);

  const handleSelectOption = useCallback(
    (q: BankQuestion, opt: string) => {
      if (selectedAnswers[q.id]) return;
      setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
      if (q.correctAnswer) {
        const isCorrect = isOptionCorrect(opt, q.correctAnswer);
        if (isCorrect) {
          soundService.playCorrect();
        } else {
          soundService.playIncorrect();
        }
        onRecordAnswer(q.id, opt, isCorrect);
      } else {
        soundService.playClick();
      }
    },
    [selectedAnswers, onRecordAnswer],
  );

  const finalizeReport = useCallback(() => {
    if (!sessionQuestions) return;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const reviews: PracticeReviewItem[] = sessionQuestions.map((q) => {
      const sel = selectedAnswers[q.id] ?? null;
      if (!sel) {
        unansweredCount += 1;
        return { question: q, selectedOption: null, isCorrect: null };
      }
      const isCorrect = q.correctAnswer ? isOptionCorrect(sel, q.correctAnswer) : null;
      if (isCorrect === true) correctCount += 1;
      else if (isCorrect === false) incorrectCount += 1;
      return { question: q, selectedOption: sel, isCorrect };
    });

    const attempted = correctCount + incorrectCount;
    const accuracyPercent = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

    soundService.playVictory();
    setTimerRunning(false);
    setReportFilter('all');
    setReport({
      id: `bn-practice-${Date.now()}`,
      completedAt: new Date().toISOString(),
      totalQuestions: sessionQuestions.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      accuracyPercent,
      timeConsumedSeconds: elapsedSec,
      reviews,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [sessionQuestions, selectedAnswers, elapsedSec]);

  const toggleSubtopic = (sub: string) => {
    setSelectedSubtopics((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub],
    );
  };

  // Dedicated PDF Written Q-Bank view when user selects 'written' mode
  if (mode === 'written') {
    const handleWrittenBack = () => {
      if (directLaunchRef.current) {
        directLaunchRef.current = false;
        setMode('all');
        onExitBack();
      } else {
        setMode('all');
      }
    };

    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleWrittenBack}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ফিরে যান</span>
            </button>
            <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
              PDF লিখিত প্রশ্নব্যাংক
            </span>
          </div>
          <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
            {toBengaliDigits(writtenQuestionsCount)}টি
          </span>
        </div>
        <WrittenTab
          questions={questions}
          state={state}
          onToggleStar={onToggleStar}
          onToggleDifficult={onToggleDifficult}
          onToggleMastered={onToggleMastered}
          onEdit={onEdit}
          onVerifyPdf={onVerifyPdf}
          onOpenChapter={onOpenChapter}
          onInspectTopic={(q) => onInspectTopic(q, 'লিখিত প্রশ্নে ফিরে যান')}
        />
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: Practice Result Report Screen
  // =========================================================================
  if (report) {
    const filteredReviews = report.reviews.filter((r) => {
      if (reportFilter === 'incorrect') return r.isCorrect === false;
      if (reportFilter === 'correct') return r.isCorrect === true;
      if (reportFilter === 'unanswered') return r.selectedOption === null;
      return true;
    });
    const wrongItems = report.reviews.filter((r) => r.isCorrect === false);

    const handleReportBack = () => {
      setReport(null);
      setSessionIds(null);
      if (directLaunchRef.current) {
        directLaunchRef.current = false;
        onExitBack();
      }
    };

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-8">
        <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleReportBack}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ফিরে যান</span>
            </button>
            <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate tabular-nums">
              রিপোর্ট · {toBengaliDigits(report.accuracyPercent)}%
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => startSessionWithQuestions(matchingPool)}
              disabled={matchingPool.length === 0}
              className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>আবার</span>
            </button>
            <button
              type="button"
              onClick={() => {
                directLaunchRef.current = false;
                setReport(null);
                setSessionIds(null);
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
            >
              সেটিংস
            </button>
          </div>
        </div>

        {/* Scorecard Card */}
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-sm space-y-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
              অনুশীলন সম্পন্ন হয়েছে
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
              {new Date(report.completedAt).toLocaleString('bn-BD')} · সময়: {formatTimer(report.timeConsumedSeconds)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <ReportMetric label="সঠিকতার হার" value={`${toBengaliDigits(report.accuracyPercent)}%`} tone="emerald" />
            <ReportMetric label="সঠিক" value={toBengaliDigits(report.correctCount)} tone="emerald" />
            <ReportMetric label="ভুল" value={toBengaliDigits(report.incorrectCount)} tone="rose" />
            <ReportMetric
              label={report.unansweredCount > 0 ? 'উত্তরিত / মোট' : 'মোট প্রশ্ন'}
              value={
                report.unansweredCount > 0
                  ? `${toBengaliDigits(report.totalQuestions - report.unansweredCount)} / ${toBengaliDigits(report.totalQuestions)}`
                  : toBengaliDigits(report.totalQuestions)
              }
            />
          </div>

          {/* Wrong Questions Quick Review + Instant Retry Box */}
          {wrongItems.length > 0 && (
            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>ভুল করা প্রশ্নসমূহ ({toBengaliDigits(wrongItems.length)}টি)</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    startSessionWithQuestions(
                      wrongItems.map((w) => w.question),
                      wrongItems.length,
                      'sequential',
                    )
                  }
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold self-start sm:self-auto transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>এই ভুল প্রশ্নগুলো অনুশীলন করুন</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {wrongItems.map((wr, idx) => (
                  <button
                    key={`${wr.question.id}-wrong-chip-${idx}`}
                    type="button"
                    onClick={() => onInspectTopic(wr.question, 'রিপোর্টে ফিরে যান')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:border-emerald-500 transition cursor-pointer max-w-[260px]"
                  >
                    <span className="truncate">{wr.question.writerName || wr.question.chapterName}</span>
                    <span className="text-[10px] font-medium text-stone-400 shrink-0">
                      ({wr.question.subtopic})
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
              { id: 'all', label: `সব (${toBengaliDigits(report.reviews.length)})` },
              { id: 'incorrect', label: `ভুল (${toBengaliDigits(report.incorrectCount)})` },
              { id: 'correct', label: `সঠিক (${toBengaliDigits(report.correctCount)})` },
              ...(report.unansweredCount > 0
                ? [{ id: 'unanswered' as const, label: `বাদ পড়া (${toBengaliDigits(report.unansweredCount)})` }]
                : []),
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReportFilter(f.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                reportFilter === f.id
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Detailed Question & Answer Review Cards */}
        <div className="space-y-3">
          {filteredReviews.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 text-center text-sm text-stone-500 dark:text-stone-400">
              এই ফিল্টারে কোনো প্রশ্ন নেই।
            </div>
          ) : (
            filteredReviews.map((rev, idx) => (
              <QuestionCard
                key={`${rev.question.id}-rev-${idx}`}
                question={rev.question}
                indexLabel={`#${toBengaliDigits(idx + 1)}`}
                isStarred={starredSet.has(rev.question.id)}
                isDifficult={difficultSet.has(rev.question.id)}
                isMastered={masteredSet.has(rev.question.id)}
                stat={state.questionStats[rev.question.id]}
                defaultShowAnswer
                interactive={Boolean(rev.selectedOption)}
                selectedOption={rev.selectedOption ?? undefined}
                onToggleStar={onToggleStar}
                onToggleDifficult={onToggleDifficult}
                onToggleMastered={onToggleMastered}
                onEdit={onEdit}
                onVerifyPdf={onVerifyPdf}
                onInspectTopic={(q) => onInspectTopic(q, 'রিপোর্টে ফিরে যান')}
              />
            ))
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: Scrollable Vertical List Session
  // =========================================================================
  if (sessionQuestions) {
    const answeredCount = sessionQuestions.filter((q) => Boolean(selectedAnswers[q.id])).length;
    let liveCorrect = 0;
    let liveWrong = 0;
    for (const q of sessionQuestions) {
      const sel = selectedAnswers[q.id];
      if (!sel || !q.correctAnswer) continue;
      if (isOptionCorrect(sel, q.correctAnswer)) liveCorrect += 1;
      else liveWrong += 1;
    }
    const progressPct = sessionQuestions.length
      ? Math.round((answeredCount / sessionQuestions.length) * 100)
      : 0;

    const handleSessionBack = () => {
      setTimerRunning(false);
      setSessionIds(null);
      if (directLaunchRef.current) {
        directLaunchRef.current = false;
        onExitBack();
      }
    };

    return (
      <div className="max-w-3xl mx-auto space-y-4 pb-12">
        {/* Single Slim Sticky Bar */}
        <div className="sticky top-0 z-30 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 px-3 py-2 shadow-sm space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex items-center gap-2 min-w-0 text-stone-700 dark:text-stone-200 tabular-nums">
              <button
                type="button"
                onClick={handleSessionBack}
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-emerald-400 shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>ফিরে যান</span>
              </button>
              <span className="font-bold text-stone-900 dark:text-stone-100 shrink-0">
                {toBengaliDigits(answeredCount)}/{toBengaliDigits(sessionQuestions.length)}
              </span>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                {toBengaliDigits(liveCorrect)}✓
              </span>
              <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
                {toBengaliDigits(liveWrong)}✗
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-mono text-stone-700 dark:text-stone-300 shrink-0 cursor-pointer"
                title={timerRunning ? 'সময় বিরতি' : 'সময় চালু'}
              >
                <Clock className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                <span>{formatTimer(elapsedSec)}</span>
                {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>
            </div>

            <button
              type="button"
              onClick={finalizeReport}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0 transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>জমা ও রিপোর্ট</span>
            </button>
          </div>

          <div className="h-1 w-full rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* All Questions in Vertical List Order */}
        <div className="space-y-4">
          {sessionQuestions.map((q, qIdx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={`প্রশ্ন ${toBengaliDigits(qIdx + 1)}`}
              isStarred={starredSet.has(q.id)}
              isDifficult={difficultSet.has(q.id)}
              isMastered={masteredSet.has(q.id)}
              stat={state.questionStats[q.id]}
              interactive
              selectedOption={selectedAnswers[q.id]}
              onSelectOption={(opt) => handleSelectOption(q, opt)}
              onToggleStar={onToggleStar}
              onToggleDifficult={onToggleDifficult}
              onToggleMastered={onToggleMastered}
              onEdit={onEdit}
              onVerifyPdf={onVerifyPdf}
              onOpenChapter={onOpenChapter}
              onInspectTopic={(item) => onInspectTopic(item, 'অনুশীলনে ফিরে যান')}
            />
          ))}
        </div>

        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={finalizeReport}
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-sm transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>জমা দিন ও রিপোর্ট দেখুন</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 1: Configure Practice Session
  // =========================================================================
  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-8">
      {/* Slim Sticky Setup Bar */}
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
            বাংলা অনুশীলন
          </span>
        </div>
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
          {toBengaliDigits(matchingPool.length)}টি MCQ
        </span>
      </div>

      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-5 shadow-sm space-y-5">

        {/* Source Scope */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              প্রশ্নের উৎস
            </label>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {selectedChapterIds.length > 0
                  ? `${toBengaliDigits(selectedChapterIds.length)} জন লেখক/অধ্যায় নির্বাচিত`
                  : 'লেখক ও অধ্যায় বাছুন'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: 'সকল প্রশ্ন', icon: null },
              { id: 'important' as const, label: `অগ্রাধিকার (${toBengaliDigits(scopeCounts.important)})`, icon: Award },
              { id: 'ai' as const, label: `AI নতুন (${toBengaliDigits(scopeCounts.ai)})`, icon: Sparkles },
              { id: 'starred' as const, label: `স্টার ★ (${toBengaliDigits(starredSet.size)})`, icon: Star },
              { id: 'weak' as const, label: `দুর্বল (${toBengaliDigits(weakIds.length)})`, icon: AlertCircle },
              { id: 'difficult' as const, label: `কঠিন (${toBengaliDigits(difficultSet.size)})`, icon: Flag },
              { id: 'exam' as const, label: `বিগত পরীক্ষা (${toBengaliDigits(scopeCounts.exam)})`, icon: BookOpen },
              { id: 'written' as const, label: `PDF লিখিত (${toBengaliDigits(writtenQuestionsCount)})`, icon: FileText },
            ].map((sc) => {
              const Icon = sc.icon;
              const active = mode === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setMode(sc.id);
                    if (sc.id !== 'important') setTierFilter('all');
                  }}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-emerald-400'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                  <span>{sc.label}</span>
                </button>
              );
            })}
          </div>

          {mode === 'important' && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { id: 'all' as const, label: 'সব অগ্রাধিকার' },
                { id: 1 as const, label: '১ম অগ্রাধিকার (১৫)' },
                { id: 2 as const, label: '২য় অগ্রাধিকার' },
                { id: 3 as const, label: '৩য় অগ্রাধিকার' },
                { id: 'ai' as const, label: 'শুধু AI নতুন' },
              ].map((t) => (
                <button
                  key={String(t.id)}
                  type="button"
                  onClick={() => setTierFilter(t.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                    tierFilter === t.id
                      ? 'bg-emerald-100 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                      : 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {selectedChapterIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {selectedChapterIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedChapterIds((prev) => prev.filter((x) => x !== id))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 text-xs font-medium cursor-pointer"
                >
                  <span>{chapterById.get(id)?.name || id}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedChapterIds([])}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline px-1 cursor-pointer"
              >
                লেখক মুছুন
              </button>
            </div>
          )}
        </div>

        {/* Subtopic Categories Grid (matching Vocab's 12-Category Card Grid) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              টপিক / বিষয়শ্রেণি ({selectedSubtopics.length === 0 ? 'সবগুলো' : `${toBengaliDigits(selectedSubtopics.length)}টি নির্বাচিত`})
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedSubtopics([])}
                className="text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-emerald-700 hover:underline cursor-pointer"
              >
                সকল টপিক
              </button>
              <button
                type="button"
                onClick={() => setSelectedSubtopics(subtopicMeta.filter((s) => s.count > 0).map((s) => s.name))}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                সব বাছুন
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {subtopicMeta.map((sub) => {
              const active = selectedSubtopics.includes(sub.name);
              return (
                <button
                  key={sub.name}
                  type="button"
                  disabled={!active && sub.count === 0}
                  onClick={() => toggleSubtopic(sub.name)}
                  className={`text-left rounded-xl border p-3 transition cursor-pointer disabled:opacity-40 ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-700'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
                      {sub.name}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                      {toBengaliDigits(sub.count)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Order Mode & Questions per Session */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              প্রশ্নের ক্রম
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'smart', label: 'দুর্বল আগে' },
                  { id: 'shuffled', label: 'এলোমেলো' },
                  { id: 'sequential', label: 'ধারাবাহিক' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrderMode(o.id)}
                  className={`min-h-[42px] rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    orderMode === o.id
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              সেশন প্রতি প্রশ্ন সংখ্যা
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {SESSION_COUNTS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`min-h-[42px] rounded-xl text-xs font-semibold tabular-nums border transition cursor-pointer ${
                    questionCount === cnt
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {toBengaliDigits(cnt)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => startSessionWithQuestions(matchingPool)}
          disabled={matchingPool.length === 0}
          className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-sm font-bold shadow-sm transition cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>
            অনুশীলন শুরু করুন ({toBengaliDigits(Math.min(questionCount, matchingPool.length))}টি প্রশ্ন)
          </span>
        </button>
      </section>

      {/* Topic & Writer Selection Modal */}
      {pickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickerOpen(false);
          }}
        >
          <div className="iba-modal-in w-full sm:max-w-2xl max-h-[88vh] bg-white dark:bg-stone-900 rounded-t-3xl sm:rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2 shrink-0">
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  লেখক ও টপিক বাছাই করুন
                </h2>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  অগ্রাধিকার তালিকা, যুগ বা টপিক অনুযায়ী বেছে নিন
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <TopicWriterPicker
                questions={mcqQuestions}
                chapters={chapters}
                selectedSubtopics={selectedSubtopics}
                selectedChapterIds={selectedChapterIds}
                onChangeSubtopics={(next) => setSelectedSubtopics(next)}
                onChangeChapters={(next) => setSelectedChapterIds(next)}
                onClearAll={() => {
                  setSelectedSubtopics([]);
                  setSelectedChapterIds([]);
                }}
                matchingCount={matchingPool.length}
                countLabel="টি MCQ"
              />
            </div>

            <div className="px-4 sm:px-5 py-3.5 border-t border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900 flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                সম্পন্ন ({toBengaliDigits(matchingPool.length)}টি MCQ)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReportMetric({
  label,
  value,
  tone = 'default',
}: {
  label: string;
  value: string;
  tone?: 'default' | 'emerald' | 'rose';
}) {
  const color = {
    default: 'text-stone-900 dark:text-stone-100',
    emerald: 'text-emerald-700 dark:text-emerald-400',
    rose: 'text-rose-600 dark:text-rose-400',
  }[tone];

  return (
    <div className="rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-3">
      <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">{label}</div>
      <div className={`mt-1 text-base font-bold tabular-nums ${color}`}>{value}</div>
    </div>
  );
}
