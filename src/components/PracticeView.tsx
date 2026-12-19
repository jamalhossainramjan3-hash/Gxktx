import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Loader2,
  RotateCcw,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import type { ChapterRecord, QuestionRecord, Subcategory } from '../types.ts';
import { SUBCATEGORIES, SUBCATEGORY_LABELS_BN } from '../types.ts';

interface PracticeViewProps {
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  initialChapterId?: string;
  onRecordAttempt: (questionId: string, correct: boolean) => Promise<void>;
  onPatchQuestion: (id: string, patch: Partial<QuestionRecord>) => Promise<void>;
  onGenerateAiExplanation: (id: string) => Promise<void>;
}

function isOptionMatchingAnswer(opt: string, answer: string): boolean {
  if (!answer.trim()) return false;
  const o = opt.trim().toLowerCase();
  const a = answer.trim().toLowerCase();
  if (o === a) return true;
  if (o.includes(a) || a.includes(o)) return true;
  // Match leading Bengali/English option markers like "ক)", "খ.", "A)"
  const oKey = o.match(/^([কখগঘabcd])[).:\s]/);
  const aKey = a.match(/^([কখগঘabcd])(?:[).:\s]|$)/);
  if (oKey && aKey && oKey[1] === aKey[1]) return true;
  return false;
}

export function PracticeView({
  chapters,
  questions,
  initialChapterId,
  onRecordAttempt,
  onPatchQuestion,
  onGenerateAiExplanation,
}: PracticeViewProps) {
  const [scope, setScope] = useState<string>(initialChapterId || 'all');
  const [subcategory, setSubcategory] = useState<'all' | Subcategory>('all');
  const [specialMode, setSpecialMode] = useState<
    'all' | 'important' | 'difficult' | 'incorrect' | 'prev_exam'
  >('all');
  const [started, setStarted] = useState(Boolean(initialChapterId));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [instantReveal, setInstantReveal] = useState(true);
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0 });
  const [aiLoading, setAiLoading] = useState(false);

  const mcqPool = useMemo(() => {
    return questions.filter((q) => {
      if (q.questionType !== 'mcq' || q.options.length === 0) return false;
      if (scope !== 'all' && q.chapterId !== scope) return false;
      if (subcategory !== 'all' && q.subcategory !== subcategory) return false;
      if (specialMode === 'important' && !q.isImportant) return false;
      if (specialMode === 'difficult' && !q.isDifficult) return false;
      if (specialMode === 'incorrect' && !(q.practiceStats?.incorrect > 0)) return false;
      if (specialMode === 'prev_exam' && !q.examNameYear.trim()) return false;
      return true;
    });
  }, [questions, scope, subcategory, specialMode]);

  const currentQ = mcqPool[currentIdx] || null;

  const handleSelectOption = async (opt: string) => {
    if (!currentQ || revealed[currentQ.id]) return;
    setSelectedOptions((prev) => ({ ...prev, [currentQ.id]: opt }));
    if (instantReveal) {
      await handleSubmitQuestion(currentQ, opt);
    }
  };

  const handleSubmitQuestion = async (q: QuestionRecord, optOverride?: string) => {
    const chosen = optOverride ?? selectedOptions[q.id];
    if (!chosen || revealed[q.id]) return;
    setRevealed((prev) => ({ ...prev, [q.id]: true }));
    if (q.correctAnswer.trim()) {
      const ok = isOptionMatchingAnswer(chosen, q.correctAnswer);
      setSessionStats((s) => ({
        correct: s.correct + (ok ? 1 : 0),
        incorrect: s.incorrect + (ok ? 0 : 1),
      }));
      await onRecordAttempt(q.id, ok);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptions({});
    setRevealed({});
    setSessionStats({ correct: 0, incorrect: 0 });
  };

  const handleGenerateAi = async () => {
    if (!currentQ) return;
    setAiLoading(true);
    try {
      await onGenerateAiExplanation(currentQ.id);
    } finally {
      setAiLoading(false);
    }
  };

  if (!started) {
    return (
      <div className="space-y-6 max-w-3xl">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            প্রশ্ন অনুশীলন (Practice Mode)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            লেখক, অধ্যায়, টপিক, বিগত পরীক্ষা বা পূর্বে ভুল করা প্রশ্নগুলো আলাদাভাবে অনুশীলন করুন।
          </p>
        </div>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                লেখক / অধ্যায় নির্বাচন
              </span>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="all">সকল অধ্যায় একসাথে</option>
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.name} {ch.isWriterChapter ? '(লেখক)' : ''}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                সাবক্যাটাগরি / টপিক
              </span>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value as 'all' | Subcategory)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="all">সকল টপিক</option>
                {SUBCATEGORIES.map((sc) => (
                  <option key={sc} value={sc}>
                    {SUBCATEGORY_LABELS_BN[sc]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 block">
              বিশেষ ফিল্টার
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'সকল MCQ' },
                  { id: 'prev_exam', label: 'বিগত পরীক্ষার প্রশ্ন' },
                  { id: 'important', label: 'গুরুত্বপূর্ণ' },
                  { id: 'difficult', label: 'কঠিন' },
                  { id: 'incorrect', label: 'পূর্বে ভুল উত্তর' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSpecialMode(m.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                    specialMode === m.id
                      ? 'border-[#0F5C6E] bg-[#0F5C6E] text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={instantReveal}
              onChange={(e) => setInstantReveal(e.target.checked)}
            />
            <span>অপশনে ক্লিক করার সাথে সাথেই উত্তর ও ব্যাখ্যা দেখান</span>
          </label>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              নির্বাচিত সেটে <strong className="text-slate-900 dark:text-slate-100">{mcqPool.length}</strong>টি MCQ আছে
            </span>
            <button
              type="button"
              disabled={mcqPool.length === 0}
              onClick={() => {
                handleRestart();
                setStarted(true);
              }}
              className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-5 py-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-40"
            >
              অনুশীলন শুরু করুন
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (!currentQ) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          এই ফিল্টারে কোনো MCQ প্রশ্ন পাওয়া যায়নি।
        </p>
        <button
          type="button"
          onClick={() => setStarted(false)}
          className="rounded-lg bg-[#0F5C6E] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          ফিল্টার পরিবর্তন করুন
        </button>
      </div>
    );
  }

  const chosen = selectedOptions[currentQ.id] || '';
  const isRev = Boolean(revealed[currentQ.id]);
  const isCorrect = isRev && chosen && isOptionMatchingAnswer(chosen, currentQ.correctAnswer);

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="text-xs font-medium text-slate-500 hover:text-[#0F5C6E] dark:hover:text-teal-400 cursor-pointer"
          >
            ← ফিল্টার
          </button>
          <span className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
            প্রশ্ন {currentIdx + 1} / {mcqPool.length}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs tabular-nums">
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" /> সঠিক {sessionStats.correct}
          </span>
          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium">
            <XCircle className="w-3.5 h-3.5" /> ভুল {sessionStats.incorrect}
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> রিসেট
          </button>
        </div>
      </div>

      <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {currentQ.chapterName} · {SUBCATEGORY_LABELS_BN[currentQ.subcategory]}
            {currentQ.examNameYear ? ` · ${currentQ.examNameYear}` : ''}
            {` · পৃষ্ঠা ${currentQ.pageNumber}`}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPatchQuestion(currentQ.id, { isImportant: !currentQ.isImportant })}
              className={`inline-flex items-center gap-1 cursor-pointer ${
                currentQ.isImportant ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-slate-500'
              }`}
            >
              <Star className="w-3.5 h-3.5" /> গুরুত্বপূর্ণ
            </button>
            <button
              type="button"
              onClick={() => onPatchQuestion(currentQ.id, { isDifficult: !currentQ.isDifficult })}
              className={`inline-flex items-center gap-1 cursor-pointer ${
                currentQ.isDifficult ? 'text-rose-600 dark:text-rose-400 font-medium' : 'text-slate-500'
              }`}
            >
              <Flag className="w-3.5 h-3.5" /> কঠিন
            </button>
          </div>
        </div>

        <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap">
          {currentQ.questionText}
        </h2>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const selected = chosen === opt;
            const correctOpt = isOptionMatchingAnswer(opt, currentQ.correctAnswer);
            let cls =
              'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-950/50 text-slate-800 dark:text-slate-200';
            if (isRev) {
              if (correctOpt) {
                cls =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium';
              } else if (selected && !correctOpt) {
                cls =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
              }
            } else if (selected) {
              cls =
                'border-[#0F5C6E] dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/30 text-slate-900 dark:text-slate-100';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(opt)}
                className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${cls}`}
              >
                <span>{opt}</span>
                {isRev && correctOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {isRev && selected && !correctOpt && (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {!isRev && !instantReveal && (
          <button
            type="button"
            disabled={!chosen}
            onClick={() => handleSubmitQuestion(currentQ)}
            className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-5 py-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-40"
          >
            উত্তর জমা দিন
          </button>
        )}

        {isRev && (
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-sm font-semibold">
              {currentQ.correctAnswer ? (
                isCorrect ? (
                  <span className="text-emerald-700 dark:text-emerald-400">
                    সঠিক হয়েছে! উত্তর: {currentQ.correctAnswer}
                  </span>
                ) : (
                  <span className="text-rose-700 dark:text-rose-400">
                    ভুল হয়েছে। সঠিক উত্তর: {currentQ.correctAnswer}
                  </span>
                )
              ) : (
                <span className="text-amber-700 dark:text-amber-400">
                  এই প্রশ্নের উত্তর মূল বইয়ের এই পৃষ্ঠায় দেওয়া নেই।
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-1">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  A. মূল বইয়ের ব্যাখ্যা
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {currentQ.originalExplanation || 'Explanation not available'}
                </p>
              </div>

              <div className="rounded-lg border border-teal-200/80 dark:border-teal-900/70 bg-teal-50/40 dark:bg-teal-950/20 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0F5C6E] dark:text-teal-300">
                    B. AI অতিরিক্ত ব্যাখ্যা
                  </span>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={handleGenerateAi}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {aiLoading ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    <span>{currentQ.aiExplanation ? 'পুনরায় তৈরি' : 'AI ব্যাখ্যা তৈরি'}</span>
                  </button>
                </div>
                {currentQ.aiExplanation ? (
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                    {currentQ.aiExplanation}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    সহজ বাংলায় পরীক্ষার উপযোগী ব্যাখ্যা দেখতে বাটনে ক্লিক করুন।
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </article>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={currentIdx <= 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> পূর্ববর্তী
        </button>
        <button
          type="button"
          disabled={currentIdx >= mcqPool.length - 1}
          onClick={() => setCurrentIdx((i) => Math.min(mcqPool.length - 1, i + 1))}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-4 py-2 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
        >
          পরবর্তী <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
