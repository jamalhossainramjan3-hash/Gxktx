import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search, UserSearch, X } from 'lucide-react';
import type { BankQuestion, UserState } from '../../types/bank';
import { getEffectiveStarredIds, normalizeText, toBengaliDigits } from '../../lib/localStore';
import { QuestionCard } from './QuestionCard';

interface SearchOverlayProps {
  open: boolean;
  initialMode?: 'all' | 'writer';
  onClose: () => void;
  questions: BankQuestion[];
  state: UserState;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onEdit: (q: BankQuestion) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onOpenChapter: (chapterId: string) => void;
  onInspectTopic?: (q: BankQuestion) => void;
}

export function SearchOverlay({
  open,
  initialMode = 'all',
  onClose,
  questions,
  state,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onEdit,
  onVerifyPdf,
  onOpenChapter,
  onInspectTopic,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [authorOnly, setAuthorOnly] = useState(initialMode === 'writer');
  const [onlyStarred, setOnlyStarred] = useState(false);

  useEffect(() => {
    if (open) {
      setAuthorOnly(initialMode === 'writer');
    }
  }, [open, initialMode]);

  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );

  // Distinct writer list for instant author-only suggestions
  const topWriters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of questions) {
      const name = (item.writerName || '').trim();
      if (!name) continue;
      counts.set(name, (counts.get(name) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name]) => name);
  }, [questions]);

  const results = useMemo(() => {
    const q = normalizeText(query);
    if (!q && !onlyStarred) return [];
    const tokens = q ? q.split(' ').filter(Boolean) : [];
    return questions
      .filter((item) => {
        if (onlyStarred && !starredSet.has(item.id)) return false;
        if (tokens.length === 0) return true;
        if (authorOnly) {
          const writerHay = normalizeText(item.writerName || '');
          if (!writerHay) return false;
          return tokens.every((tok) => writerHay.includes(tok));
        }
        const hay = normalizeText(
          [
            item.questionText,
            item.correctAnswer,
            item.originalExplanation,
            item.aiExplanation,
            item.writerName,
            item.chapterName,
            item.subtopic,
            item.literaryWork,
            item.examNameYear,
            item.period,
            item.options.join(' '),
          ].join(' '),
        );
        return tokens.every((tok) => hay.includes(tok));
      })
      .slice(0, 60);
  }, [query, authorOnly, onlyStarred, questions, starredSet]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-50 dark:bg-stone-950 flex flex-col iba-enter-fade">
      <div className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3 sm:px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="ফিরে যান"
            className="p-2 -ml-1 rounded-xl text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                authorOnly ? 'শুধু লেখকের নাম লিখুন…' : 'লেখক, প্রশ্ন, সাহিত্যকর্ম বা সাল…'
              }
              className="w-full rounded-xl bg-stone-100 dark:bg-stone-800 border border-transparent focus:border-emerald-500 pl-9 pr-8 py-2 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                aria-label="Clear"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAuthorOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              authorOnly
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-emerald-400'
            }`}
          >
            <UserSearch className="w-3.5 h-3.5 shrink-0" />
            <span>শুধু লেখক</span>
          </button>
        </div>

        <div className="max-w-3xl mx-auto mt-2 flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 pl-1">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyStarred}
              onChange={(e) => setOnlyStarred(e.target.checked)}
              className="rounded accent-amber-500"
            />
            <span>শুধু গুরুত্বপূর্ণ ★</span>
          </label>
          {(query || onlyStarred) && (
            <span className="tabular-nums">
              {toBengaliDigits(results.length)}টি{results.length === 60 ? '+' : ''}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-3">
          {!query && !onlyStarred ? (
            <div className="text-center py-8 text-sm text-stone-500 dark:text-stone-400 space-y-4">
              <p>
                {authorOnly
                  ? 'লেখকের নাম নির্বাচন করুন বা লিখুন।'
                  : 'যেকোনো প্রশ্ন, লেখক, গ্রন্থ বা সাল খুঁজুন।'}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {(authorOnly
                  ? topWriters
                  : [
                      'রবীন্দ্রনাথ ঠাকুর',
                      'কাজী নজরুল ইসলাম',
                      'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
                      'শরৎচন্দ্র চট্টোপাধ্যায়',
                      'মুক্তিযুদ্ধ',
                      '৪৪তম বিসিএস',
                    ]
                ).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-emerald-400 transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12 text-sm text-stone-500 dark:text-stone-400">
              কোনো ফলাফল পাওয়া যায়নি।
            </div>
          ) : (
            results.map((q, idx) => (
              <QuestionCard
                key={q.id}
                question={q}
                indexLabel={toBengaliDigits(idx + 1)}
                isStarred={starredSet.has(q.id)}
                isDifficult={state.difficultIds.includes(q.id)}
                isMastered={state.masteredIds.includes(q.id)}
                stat={state.questionStats[q.id]}
                onToggleStar={onToggleStar}
                onToggleDifficult={onToggleDifficult}
                onToggleMastered={onToggleMastered}
                onEdit={(item) => {
                  onClose();
                  onEdit(item);
                }}
                onVerifyPdf={(p, part) => {
                  onClose();
                  onVerifyPdf(p, part);
                }}
                onOpenChapter={(chId) => {
                  onClose();
                  onOpenChapter(chId);
                }}
                onInspectTopic={onInspectTopic}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
