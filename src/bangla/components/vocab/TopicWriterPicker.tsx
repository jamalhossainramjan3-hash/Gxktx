import { useMemo, useState } from 'react';
import { Check, Search, X, BookOpen, Users, RotateCcw } from 'lucide-react';
import {
  SUBTOPIC_ORDER,
  type BankChapter,
  type BankQuestion,
} from '../../types/bank';
import { normalizeText, toBengaliDigits } from '../../lib/localStore';

interface TopicWriterPickerProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  selectedSubtopics: string[];
  selectedChapterIds: string[];
  onChangeSubtopics: (subtopics: string[]) => void;
  onChangeChapters: (chapterIds: string[]) => void;
  onClearAll: () => void;
  matchingCount: number;
  countLabel?: string;
}

type PickerTab = 'topics' | 'writers';
type QuickFilter = 'all' | 'top15' | 'প্রাচীন যুগ' | 'মধ্যযুগ' | 'আধুনিক যুগ';

export function TopicWriterPicker({
  questions,
  chapters,
  selectedSubtopics,
  selectedChapterIds,
  onChangeSubtopics,
  onChangeChapters,
  onClearAll,
  matchingCount,
  countLabel = 'টি প্রশ্ন',
}: TopicWriterPickerProps) {
  const [activeTab, setActiveTab] = useState<PickerTab>('topics');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [writerSearch, setWriterSearch] = useState('');

  // Live topic counts considering selected writers
  const topicCounts = useMemo(() => {
    const chSet = selectedChapterIds.length > 0 ? new Set(selectedChapterIds) : null;
    const map = new Map<string, number>();
    for (const q of questions) {
      if (chSet && !chSet.has(q.chapterId)) continue;
      if (!q.subtopic) continue;
      map.set(q.subtopic, (map.get(q.subtopic) || 0) + 1);
    }
    return map;
  }, [questions, selectedChapterIds]);

  // Live writer/chapter counts considering selected topics
  const chapterCounts = useMemo(() => {
    const subSet = selectedSubtopics.length > 0 ? new Set(selectedSubtopics) : null;
    const map = new Map<string, number>();
    for (const q of questions) {
      if (subSet && !subSet.has(q.subtopic)) continue;
      map.set(q.chapterId, (map.get(q.chapterId) || 0) + 1);
    }
    return map;
  }, [questions, selectedSubtopics]);

  const orderedTopics = useMemo(
    () => SUBTOPIC_ORDER.filter((s) => s !== 'সকল'),
    [],
  );

  // Filtered and cleanly sorted chapters (selected first -> priority tier -> question count)
  const visibleChapters = useMemo(() => {
    const q = normalizeText(writerSearch);
    const list = chapters
      .map((ch) => ({
        ...ch,
        liveCount: chapterCounts.get(ch.id) || 0,
        selected: selectedChapterIds.includes(ch.id),
      }))
      .filter((ch) => {
        if (!ch.selected && ch.liveCount === 0) return false;
        if (quickFilter === 'top15') {
          if (ch.priorityTier !== 1) return false;
        } else if (quickFilter !== 'all' && ch.period !== quickFilter) {
          return false;
        }
        if (q) {
          return (
            normalizeText(ch.name).includes(q) ||
            normalizeText(ch.period).includes(q)
          );
        }
        return true;
      });

    list.sort((a, b) => {
      if (a.selected !== b.selected) return a.selected ? -1 : 1;
      const ta = a.priorityTier || 9;
      const tb = b.priorityTier || 9;
      if (ta !== tb) return ta - tb;
      return b.liveCount - a.liveCount;
    });

    return list;
  }, [chapters, chapterCounts, selectedChapterIds, quickFilter, writerSearch]);

  const toggleSubtopic = (sub: string) => {
    onChangeSubtopics(
      selectedSubtopics.includes(sub)
        ? selectedSubtopics.filter((x) => x !== sub)
        : [...selectedSubtopics, sub],
    );
  };

  const toggleChapter = (id: string) => {
    onChangeChapters(
      selectedChapterIds.includes(id)
        ? selectedChapterIds.filter((x) => x !== id)
        : [...selectedChapterIds, id],
    );
  };

  const selectAllVisibleChapters = () => {
    const merged = new Set(selectedChapterIds);
    for (const ch of visibleChapters) {
      if (ch.liveCount > 0) merged.add(ch.id);
    }
    onChangeChapters([...merged]);
  };

  const hasAnySelection = selectedSubtopics.length > 0 || selectedChapterIds.length > 0;

  return (
    <div className="space-y-3.5">
      {/* Compact 2-Tab Switcher + Reset */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-100 dark:bg-stone-800/90 border border-stone-200/80 dark:border-stone-700/80">
          <button
            type="button"
            onClick={() => setActiveTab('topics')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'topics'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>টপিক</span>
            {selectedSubtopics.length > 0 && (
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                ({toBengaliDigits(selectedSubtopics.length)})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('writers')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'writers'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>লেখক ও অধ্যায়</span>
            {selectedChapterIds.length > 0 && (
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                ({toBengaliDigits(selectedChapterIds.length)})
              </span>
            )}
          </button>
        </div>

        {hasAnySelection && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[40px] inline-flex items-center gap-1 px-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>রিসেট</span>
          </button>
        )}
      </div>

      {/* TOPICS TAB */}
      {activeTab === 'topics' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>
              {selectedSubtopics.length === 0
                ? 'সব টপিক অন্তর্ভুক্ত (আলাদা বাছতে চাইলে ট্যাপ করুন)'
                : `${toBengaliDigits(selectedSubtopics.length)}টি টপিক নির্বাচিত`}
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onChangeSubtopics(orderedTopics.filter((t) => (topicCounts.get(t) || 0) > 0))
                }
                className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
              >
                সব বাছুন
              </button>
              {selectedSubtopics.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeSubtopics([])}
                  className="text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer"
                >
                  মুছুন
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {orderedTopics.map((sub) => {
              const active = selectedSubtopics.includes(sub);
              const count = topicCounts.get(sub) || 0;
              return (
                <button
                  key={sub}
                  type="button"
                  disabled={!active && count === 0}
                  onClick={() => toggleSubtopic(sub)}
                  className={`min-h-[44px] flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-600 text-stone-900 dark:text-emerald-50'
                      : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-emerald-400 dark:hover:border-emerald-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="text-sm font-medium truncate">{sub}</span>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-stone-500 dark:text-stone-400 shrink-0">
                    {toBengaliDigits(count)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* WRITERS / CHAPTERS TAB */}
      {activeTab === 'writers' && (
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={writerSearch}
              onChange={(e) => setWriterSearch(e.target.value)}
              placeholder="লেখক বা অধ্যায়ের নাম খুঁজুন..."
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 pl-9 pr-8 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            {writerSearch && (
              <button
                type="button"
                onClick={() => setWriterSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                aria-label="অনুসন্ধান মুছুন"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'all', label: 'সব যুগ' },
                { id: 'top15', label: '১ম অগ্রাধিকার (১৫)' },
                { id: 'প্রাচীন যুগ', label: 'প্রাচীন' },
                { id: 'মধ্যযুগ', label: 'মধ্যযুগ' },
                { id: 'আধুনিক যুগ', label: 'আধুনিক' },
              ] as const
            ).map((f) => {
              const active = quickFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setQuickFilter(f.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                      : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span className="tabular-nums">
              {toBengaliDigits(visibleChapters.length)}টি অধ্যায়
            </span>
            <div className="flex items-center gap-3">
              {visibleChapters.length > 0 && (
                <button
                  type="button"
                  onClick={selectAllVisibleChapters}
                  className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
                >
                  সব বাছুন
                </button>
              )}
              {selectedChapterIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeChapters([])}
                  className="text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer"
                >
                  মুছুন
                </button>
              )}
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto rounded-xl border border-stone-200 dark:border-stone-800 divide-y divide-stone-100 dark:divide-stone-800 bg-white dark:bg-stone-900">
            {visibleChapters.length === 0 ? (
              <div className="p-6 text-center text-xs text-stone-500 dark:text-stone-400">
                কোনো লেখক বা অধ্যায় পাওয়া যায়নি।
              </div>
            ) : (
              visibleChapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => toggleChapter(ch.id)}
                  className={`w-full min-h-[46px] flex items-center justify-between gap-3 px-3 py-2 text-left transition-colors cursor-pointer ${
                    ch.selected
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/40'
                      : 'hover:bg-stone-50 dark:hover:bg-stone-800/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        ch.selected
                          ? 'bg-emerald-700 dark:bg-emerald-600 border-emerald-700 dark:border-emerald-600 text-white'
                          : 'border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800'
                      }`}
                    >
                      {ch.selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm truncate ${
                          ch.selected
                            ? 'font-semibold text-emerald-950 dark:text-emerald-100'
                            : 'font-medium text-stone-800 dark:text-stone-200'
                        }`}
                      >
                        {ch.name}
                      </div>
                      <div className="text-[11px] text-stone-400 dark:text-stone-500 truncate">
                        {ch.period}
                        {ch.priorityTier
                          ? ` · ${ch.priorityTier === 1 ? '১ম' : ch.priorityTier === 2 ? '২য়' : '৩য়'} অগ্রাধিকার`
                          : ''}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-stone-500 dark:text-stone-400 shrink-0">
                    {toBengaliDigits(ch.liveCount)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Clean Single-Line Summary Bar */}
      <div className="flex items-center justify-between gap-2 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/80 px-3.5 py-2.5 text-xs">
        <span className="text-stone-600 dark:text-stone-300 truncate">
          {!hasAnySelection
            ? 'সকল লেখক ও সকল টপিক'
            : [
                selectedSubtopics.length > 0
                  ? `${toBengaliDigits(selectedSubtopics.length)}টি টপিক`
                  : null,
                selectedChapterIds.length > 0
                  ? `${toBengaliDigits(selectedChapterIds.length)}টি অধ্যায়`
                  : null,
              ]
                .filter(Boolean)
                .join(' · ')}
        </span>
        <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
          {toBengaliDigits(matchingCount)}
          {countLabel}
        </span>
      </div>
    </div>
  );
}
