import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CopyCheck,
  Loader2,
  Merge,
  Sparkles,
} from 'lucide-react';
import type { DuplicateGroup, QuestionRecord } from '../types.ts';

interface DuplicatesViewProps {
  duplicates: DuplicateGroup[];
  questions: QuestionRecord[];
  onScan: (useAi: boolean) => Promise<void>;
  onResolve: (
    id: string,
    action: 'merge' | 'keep_both' | 'dismiss',
    keepId?: string,
  ) => Promise<void>;
}

export function DuplicatesView({
  duplicates,
  questions,
  onScan,
  onResolve,
}: DuplicatesViewProps) {
  const [scanning, setScanning] = useState<'fast' | 'ai' | null>(null);
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  const pending = duplicates.filter((d) => d.status === 'pending');
  const resolved = duplicates.filter((d) => d.status !== 'pending');

  const qById = new Map(questions.map((q) => [q.id, q]));

  const runScan = async (useAi: boolean) => {
    setScanning(useAi ? 'ai' : 'fast');
    try {
      await onScan(useAi);
    } finally {
      setScanning(null);
    }
  };

  const handleResolve = async (
    id: string,
    action: 'merge' | 'keep_both' | 'dismiss',
    keepId?: string,
  ) => {
    setResolvingId(id);
    try {
      await onResolve(id, action, keepId);
    } finally {
      setResolvingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            ডুপ্লিকেট প্রশ্ন শনাক্তকরণ ও মার্জ
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            কোনো প্রশ্ন স্বয়ংক্রিয়ভাবে মুছে ফেলা হয় না। উভয় পৃষ্ঠার সূত্র সংরক্ষণ করে মার্জ বা
            আলাদা রাখার সিদ্ধান্ত নিন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={scanning !== null}
            onClick={() => runScan(false)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {scanning === 'fast' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CopyCheck className="w-3.5 h-3.5" />
            )}
            <span>দ্রুত স্ক্যান</span>
          </button>
          <button
            type="button"
            disabled={scanning !== null}
            onClick={() => runScan(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-3.5 py-2 text-xs font-medium text-white cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {scanning === 'ai' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>AI অর্থগত স্ক্যান</span>
          </button>
        </div>
      </div>

      {pending.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            কোনো অমীমাংসিত ডুপ্লিকেট প্রশ্ন নেই
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            নতুন প্রশ্ন যোগ হলে উপরের স্ক্যান বাটন চালিয়ে পুনরায় যাচাই করতে পারেন।
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((dup) => {
            const qA = qById.get(dup.primaryQuestionId);
            const qB = qById.get(dup.duplicateQuestionId);
            if (!qA || !qB) return null;

            const typeLabel =
              dup.matchType === 'exact'
                ? 'হুবহু মিল'
                : dup.matchType === 'semantic_ai'
                  ? 'অর্থগত মিল (AI)'
                  : 'ভাষাগত মিল';

            return (
              <article
                key={dup.id}
                className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-white dark:bg-slate-900 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4" />
                    <span>
                      {typeLabel} ({Math.round(dup.similarity * 100)}%) · {dup.reason}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {[qA, qB].map((item, idx) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2 text-xs"
                    >
                      <div className="text-slate-500 dark:text-slate-400 font-medium">
                        {idx === 0 ? 'প্রশ্ন A' : 'প্রশ্ন B'} · {item.chapterName} · PDF পৃষ্ঠা{' '}
                        {item.pageNumber}
                        {item.examNameYear ? ` · ${item.examNameYear}` : ''}
                      </div>
                      <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                        {item.questionText}
                      </div>
                      {item.options.length > 0 && (
                        <div className="text-slate-600 dark:text-slate-300">
                          {item.options.join(' · ')}
                        </div>
                      )}
                      <div>
                        <span className="text-slate-500">উত্তর: </span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {item.correctAnswer || 'উল্লেখ নেই'}
                        </span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 line-clamp-3">
                        ব্যাখ্যা: {item.originalExplanation || 'Explanation not available'}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <button
                    type="button"
                    disabled={resolvingId === dup.id}
                    onClick={() => handleResolve(dup.id, 'merge', qA.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-3 py-1.5 font-medium text-white cursor-pointer disabled:opacity-50"
                  >
                    <Merge className="w-3.5 h-3.5" /> প্রশ্ন A রেখে মার্জ
                  </button>
                  <button
                    type="button"
                    disabled={resolvingId === dup.id}
                    onClick={() => handleResolve(dup.id, 'merge', qB.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-3 py-1.5 font-medium text-white cursor-pointer disabled:opacity-50"
                  >
                    <Merge className="w-3.5 h-3.5" /> প্রশ্ন B রেখে মার্জ
                  </button>
                  <button
                    type="button"
                    disabled={resolvingId === dup.id}
                    onClick={() => handleResolve(dup.id, 'keep_both')}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-medium text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50"
                  >
                    দুটিই আলাদা রাখুন
                  </button>
                  <button
                    type="button"
                    disabled={resolvingId === dup.id}
                    onClick={() => handleResolve(dup.id, 'dismiss')}
                    className="rounded-lg px-3 py-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
                  >
                    বাতিল করুন
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {resolved.length > 0 && (
        <section className="text-xs text-slate-500 dark:text-slate-400">
          ইতিমধ্যে নিষ্পত্তি করা হয়েছে: {resolved.length}টি ডুপ্লিকেট জোড়া
        </section>
      )}
    </div>
  );
}
