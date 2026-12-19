import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Star,
  AlertTriangle,
  Flag,
  RotateCcw,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
  X,
  Clock,
  Pause,
  Play,
  Sparkles,
  Award,
  FileText,
} from 'lucide-react';
import type { BankChapter, BankQuestion, UserState } from '../../types/bank';
import {
  getEffectiveStarredIds,
  getWeakQuestionIds,
  isOptionCorrect,
  toBengaliDigits,
} from '../../lib/localStore';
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

type TierFilter = 'all' | 1 | 2 | 3 | 'ai';

interface PracticeTabProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  initialMode?: PracticeMode;
  initialChapterId?: string | null;
  initialSubtopic?: string | null;
  onRecordAnswer: (questionId: string, selectedOption: string, isCorrect: boolean) => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onEdit: (q: BankQuestion) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onOpenChapter: (chapterId: string) => void;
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

export function PracticeTab({
  questions,
  chapters,
  state,
  initialMode = 'all',
  initialChapterId = null,
  initialSubtopic = null,
  onRecordAnswer,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onEdit,
  onVerifyPdf,
  onOpenChapter,
}: PracticeTabProps) {
  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(
    initialChapterId ? [initialChapterId] : [],
  );
  const [selectedSubtopics, setSelectedSubtopics] = useState<string[]>(
    initialSubtopic ? [initialSubtopic] : [],
  );
  const [pickerOpen, setPickerOpen] = useState(false);

  // Frozen snapshot of question IDs so answering/starring/flagging NEVER changes current question!
  const [sessionIds, setSessionIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [jumpInput, setJumpInput] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionIncorrect, setSessionIncorrect] = useState(0);

  // Practice elapsed timer
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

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

  const chapterNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of chapters) map.set(c.id, c.name);
    return map;
  }, [chapters]);

  // Display badge counts
  const weakCount = useMemo(
    () => getWeakQuestionIds(state.questionStats).length,
    [state.questionStats],
  );
  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );
  const difficultSet = useMemo(() => new Set(state.difficultIds), [state.difficultIds]);
  const importantPriorityCount = useMemo(
    () => mcqQuestions.filter((q) => Boolean(q.priorityTier)).length,
    [mcqQuestions],
  );
  const aiNewCount = useMemo(
    () => mcqQuestions.filter((q) => Boolean(q.isAiGenerated)).length,
    [mcqQuestions],
  );

  const buildSessionIds = useCallback(
    (opts: {
      nextMode: PracticeMode;
      nextTier: TierFilter;
      nextChapters: string[];
      nextSubtopics: string[];
      forceShuffle?: boolean;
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
        // Sort AI high-yield first inside each tier, then Tier 1 -> 2 -> 3
        list = [...list].sort((a, b) => {
          const ta = a.priorityTier || 9;
          const tb = b.priorityTier || 9;
          if (ta !== tb) return ta - tb;
          if (Boolean(a.isAiGenerated) !== Boolean(b.isAiGenerated)) {
            return a.isAiGenerated ? -1 : 1;
          }
          return 0;
        });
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

      const ordered = opts.forceShuffle || opts.nextMode === 'random' ? shuffleArray(list) : list;
      return ordered.map((q) => q.id);
    },
    [mcqQuestions, questions],
  );

  // Build initial session & react when parent navigates with explicit initial props
  useEffect(() => {
    const nextChapters = initialChapterId ? [initialChapterId] : [];
    const nextSubtopics = initialSubtopic ? [initialSubtopic] : [];
    setMode(initialMode);
    setTierFilter('all');
    setSelectedChapterIds(nextChapters);
    setSelectedSubtopics(nextSubtopics);
    setSessionIds(
      buildSessionIds({
        nextMode: initialMode,
        nextTier: 'all',
        nextChapters,
        nextSubtopics,
      }),
    );
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSessionCorrect(0);
    setSessionIncorrect(0);
    setElapsedSec(0);
    setTimerRunning(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialChapterId, initialSubtopic]);

  // Live preview count inside the picker
  const pickerMatchingCount = useMemo(() => {
    let list = mcqQuestions;
    if (selectedChapterIds.length > 0) {
      const chSet = new Set(selectedChapterIds);
      list = list.filter((q) => chSet.has(q.chapterId));
    }
    if (selectedSubtopics.length > 0) {
      const subSet = new Set(selectedSubtopics);
      list = list.filter((q) => subSet.has(q.subtopic));
    }
    if (mode === 'important') {
      list = list.filter((q) => Boolean(q.priorityTier));
      if (tierFilter === 'ai') list = list.filter((q) => Boolean(q.isAiGenerated));
      else if (tierFilter === 1 || tierFilter === 2 || tierFilter === 3) {
        list = list.filter((q) => q.priorityTier === tierFilter);
      }
    } else if (mode === 'ai') list = list.filter((q) => Boolean(q.isAiGenerated));
    else if (mode === 'starred') list = list.filter((q) => starredSet.has(q.id));
    else if (mode === 'weak') {
      const wSet = new Set(getWeakQuestionIds(state.questionStats));
      list = list.filter((q) => wSet.has(q.id));
    } else if (mode === 'difficult') list = list.filter((q) => difficultSet.has(q.id));
    else if (mode === 'exam') list = list.filter((q) => Boolean(q.examNameYear) && !q.isAiGenerated);
    return list.length;
  }, [
    mcqQuestions,
    selectedChapterIds,
    selectedSubtopics,
    mode,
    tierFilter,
    starredSet,
    state.questionStats,
    difficultSet,
  ]);

  const applyFilters = (
    nextMode: PracticeMode,
    nextTier: TierFilter,
    nextChapters: string[],
    nextSubtopics: string[],
    forceShuffle = false,
  ) => {
    setMode(nextMode);
    setTierFilter(nextTier);
    setSelectedChapterIds(nextChapters);
    setSelectedSubtopics(nextSubtopics);
    setSessionIds(
      buildSessionIds({
        nextMode,
        nextTier,
        nextChapters,
        nextSubtopics,
        forceShuffle,
      }),
    );
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSessionCorrect(0);
    setSessionIncorrect(0);
    setElapsedSec(0);
    setTimerRunning(true);
  };

  const sessionQuestions = useMemo(
    () => sessionIds.map((id) => questionById.get(id)).filter(Boolean) as BankQuestion[],
    [sessionIds, questionById],
  );

  const safeIdx = Math.min(currentIndex, Math.max(0, sessionQuestions.length - 1));
  const currentQ = sessionQuestions[safeIdx];

  const handleSelectOption = (q: BankQuestion, opt: string) => {
    if (selectedAnswers[q.id]) return;
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
    if (q.correctAnswer) {
      const isCorrect = isOptionCorrect(opt, q.correctAnswer);
      if (isCorrect) setSessionCorrect((c) => c + 1);
      else setSessionIncorrect((c) => c + 1);
      onRecordAnswer(q.id, opt, isCorrect);
    }
  };

  const resetAndShuffle = () => {
    setSessionIds(
      buildSessionIds({
        nextMode: mode,
        nextTier: tierFilter,
        nextChapters: selectedChapterIds,
        nextSubtopics: selectedSubtopics,
        forceShuffle: true,
      }),
    );
    setSelectedAnswers({});
    setSessionCorrect(0);
    setSessionIncorrect(0);
    setCurrentIndex(0);
    setElapsedSec(0);
    setTimerRunning(true);
  };

  const handleJump = () => {
    const raw = jumpInput.trim().replace(/[০-৯]/g, (c) => String('০১২৩৪৫৬৭৮৯'.indexOf(c)));
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 1) return;
    const clamped = Math.min(sessionQuestions.length, Math.floor(num));
    setCurrentIndex(clamped - 1);
    setJumpInput('');
  };

  const clearAllFilters = () => {
    applyFilters(mode, 'all', [], []);
  };

  const activeFilterCount = selectedChapterIds.length + selectedSubtopics.length;

  return (
    <div className="space-y-4">
      {/* Header & Session Stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
            {mode === 'written' ? 'লিখিত পরীক্ষার প্রশ্ন' : 'অনুশীলন'}
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
            {mode === 'written'
              ? `মূল PDF বইয়ের ${toBengaliDigits(writtenQuestionsCount)}টি লিখিত প্রশ্ন · উত্তর ও ব্যাখ্যাসহ`
              : `অপশন ক্লিক করলে নিচে উত্তর ও ব্যাখ্যা দেখাবে · মোট ${toBengaliDigits(sessionQuestions.length)}টি MCQ`}
          </p>
        </div>

        {mode !== 'written' && (
          <div className="flex items-center gap-2 text-xs font-medium tabular-nums">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {toBengaliDigits(sessionCorrect)}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400">
              <XCircle className="w-3.5 h-3.5" />
              {toBengaliDigits(sessionIncorrect)}
            </span>
            <button
              type="button"
              onClick={resetAndShuffle}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap shrink-0"
              title="নতুন করে শাফল করে শুরু করুন"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>শাফল</span>
            </button>
          </div>
        )}
      </div>

      {/* Clear Selection Trigger Bar (MCQ modes only) */}
      {mode !== 'written' && (
      <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="text-xs font-semibold text-stone-800 dark:text-stone-100">
            {activeFilterCount === 0
              ? 'সকল লেখক · সকল টপিক'
              : `নির্বাচিত:${
                  selectedSubtopics.length > 0 ? ` ${toBengaliDigits(selectedSubtopics.length)} টপিক` : ''
                }${
                  selectedChapterIds.length > 0 ? ` · ${toBengaliDigits(selectedChapterIds.length)} লেখক` : ''
                }`}
          </div>
          {(selectedSubtopics.length > 0 || selectedChapterIds.length > 0) && (
            <div className="flex flex-wrap gap-1.5">
              {selectedSubtopics.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() =>
                    applyFilters(
                      mode,
                      tierFilter,
                      selectedChapterIds,
                      selectedSubtopics.filter((x) => x !== s),
                    )
                  }
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 text-[11px] font-medium cursor-pointer"
                >
                  <span>{s}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              {selectedChapterIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    applyFilters(
                      mode,
                      tierFilter,
                      selectedChapterIds.filter((x) => x !== id),
                      selectedSubtopics,
                    )
                  }
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 text-[11px] font-medium cursor-pointer"
                >
                  <span>{chapterNameById.get(id) || id}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-2.5 py-2 rounded-xl text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer whitespace-nowrap"
            >
              মুছুন
            </button>
          )}
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>লেখক ও টপিক বাছুন</span>
          </button>
        </div>
      </div>
      )}

      {/* Mode Selector (Separate "গুরুত্বপূর্ণ (অগ্রাধিকার)", "AI নতুন", and "লিখিত (PDF)" from "স্টার ★"!) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'সকল প্রশ্ন', icon: null },
          { id: 'written', label: `লিখিত (${toBengaliDigits(writtenQuestionsCount)})`, icon: FileText },
          { id: 'important', label: `গুরুত্বপূর্ণ (${toBengaliDigits(importantPriorityCount)})`, icon: Award },
          { id: 'ai', label: `AI নতুন (${toBengaliDigits(aiNewCount)})`, icon: Sparkles },
          { id: 'starred', label: `স্টার ★ (${toBengaliDigits(starredSet.size)})`, icon: Star },
          { id: 'random', label: 'এলোমেলো', icon: Shuffle },
          { id: 'weak', label: `দুর্বল (${toBengaliDigits(weakCount)})`, icon: AlertTriangle },
          { id: 'difficult', label: `কঠিন (${toBengaliDigits(state.difficultIds.length)})`, icon: Flag },
          { id: 'exam', label: 'বিগত পরীক্ষা', icon: null },
        ].map((item) => {
          const active = mode === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                applyFilters(
                  item.id as PracticeMode,
                  'all',
                  selectedChapterIds,
                  selectedSubtopics,
                )
              }
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? item.id === 'important'
                    ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                    : item.id === 'ai'
                      ? 'bg-sky-700 dark:bg-sky-600 text-white border-sky-700 dark:border-sky-600'
                      : item.id === 'written'
                        ? 'bg-amber-600 dark:bg-amber-500 text-white border-amber-600 dark:border-amber-500'
                        : 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100'
                  : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tier chips when "গুরুত্বপূর্ণ (অগ্রাধিকার)" is active */}
      {mode === 'important' && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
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
              onClick={() =>
                applyFilters('important', t.id, selectedChapterIds, selectedSubtopics)
              }
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tierFilter === t.id
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                  : 'bg-stone-50 dark:bg-stone-800/70 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {/* Dedicated PDF Written Exam Questions Section */}
      {mode === 'written' ? (
        <WrittenTab
          questions={questions}
          state={state}
          onToggleStar={onToggleStar}
          onToggleDifficult={onToggleDifficult}
          onToggleMastered={onToggleMastered}
          onEdit={onEdit}
          onVerifyPdf={onVerifyPdf}
          onOpenChapter={onOpenChapter}
        />
      ) : !currentQ ? (
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 text-center space-y-3">
          <p className="text-sm text-stone-600 dark:text-stone-300">
            এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।
          </p>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              অন্য টপিক বাছুন
            </button>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
              >
                সব ফিল্টার মুছুন
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Question Number + Live Elapsed Timer + Direct Jump */}
          <div className="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-900 dark:text-emerald-200 tabular-nums">
                প্রশ্ন {toBengaliDigits(safeIdx + 1)} / {toBengaliDigits(sessionQuestions.length)}
              </span>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-mono font-semibold text-stone-800 dark:text-stone-200 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>{formatTimer(elapsedSec)}</span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="ml-0.5 text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                  aria-label={timerRunning ? 'সময় বিরতি' : 'সময় চালু'}
                  title={timerRunning ? 'বিরতি' : 'চালু করুন'}
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJump();
              }}
              className="flex items-center gap-1.5"
            >
              <input
                type="text"
                inputMode="numeric"
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="নং..."
                className="w-16 rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-2 py-1 text-xs text-stone-900 dark:text-stone-100 tabular-nums"
                aria-label="প্রশ্ন নম্বর লিখুন"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-lg bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 text-[11px] font-semibold cursor-pointer"
              >
                যান
              </button>
            </form>
          </div>

          <div className="h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
              style={{
                width: `${((safeIdx + 1) / Math.max(1, sessionQuestions.length)) * 100}%`,
              }}
            />
          </div>

          <QuestionCard
            key={currentQ.id}
            question={currentQ}
            indexLabel={`#${toBengaliDigits(safeIdx + 1)}`}
            isStarred={starredSet.has(currentQ.id)}
            isDifficult={difficultSet.has(currentQ.id)}
            isMastered={state.masteredIds.includes(currentQ.id)}
            stat={state.questionStats[currentQ.id]}
            interactive
            selectedOption={selectedAnswers[currentQ.id]}
            onSelectOption={(opt) => handleSelectOption(currentQ, opt)}
            onToggleStar={onToggleStar}
            onToggleDifficult={onToggleDifficult}
            onToggleMastered={onToggleMastered}
            onEdit={onEdit}
            onVerifyPdf={onVerifyPdf}
            onOpenChapter={onOpenChapter}
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-4 py-2.5 text-sm font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>পূর্ববর্তী</span>
            </button>

            <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              প্রশ্ন {toBengaliDigits(safeIdx + 1)} / {toBengaliDigits(sessionQuestions.length)}
            </span>

            <button
              type="button"
              disabled={safeIdx >= sessionQuestions.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-4 py-2.5 text-sm font-medium disabled:opacity-40 cursor-pointer"
            >
              <span>পরবর্তী</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Full-Width Modal / Bottom Sheet for Topic & Writer Selection */}
      {pickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickerOpen(false);
          }}
        >
          <div className="w-full sm:max-w-2xl max-h-[88vh] bg-white dark:bg-stone-900 rounded-t-3xl sm:rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2 shrink-0">
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  লেখক ও টপিক বাছাই করুন
                </h2>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  অগ্রাধিকার তালিকা, যুগ বা টপিক অনুযায়ী সহজে বেছে নিন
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
                matchingCount={pickerMatchingCount}
                countLabel="টি MCQ"
              />
            </div>

            <div className="px-4 sm:px-5 py-3.5 border-t border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
              >
                বন্ধ করুন
              </button>
              <button
                type="button"
                disabled={pickerMatchingCount === 0}
                onClick={() => {
                  applyFilters(mode, tierFilter, selectedChapterIds, selectedSubtopics);
                  setPickerOpen(false);
                }}
                className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
              >
                অনুশীলন শুরু করুন ({toBengaliDigits(pickerMatchingCount)}টি)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
