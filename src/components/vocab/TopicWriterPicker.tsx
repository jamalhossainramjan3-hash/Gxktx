import { useMemo, useState } from 'react';
import {
  Check,
  Search,
  X,
  BookOpen,
  Users,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  PERIOD_ORDER,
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
type PeriodFilter = 'all' | (typeof PERIOD_ORDER)[number];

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
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [writerSearch, setWriterSearch] = useState('');
  const [sortBy, setSortBy] = useState<'priority' | 'count' | 'name'>('priority');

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

  // Period counts across chapters (with at least 1 question in current scope)
  const periodCounts = useMemo(() => {
    const map: Record<string, number> = { all: 0 };
    for (const ch of chapters) {
      const c = chapterCounts.get(ch.id) || 0;
      if (c === 0) continue;
      map.all += 1;
      const p = ch.period || 'সাধারণ';
      map[p] = (map[p] || 0) + 1;
    }
    return map;
  }, [chapters, chapterCounts]);

  // Filtered and sorted writers/chapters list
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
        if (periodFilter !== 'all' && ch.period !== periodFilter) return false;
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
      if (sortBy === 'priority') {
        const ta = a.priorityTier || 9;
        const tb = b.priorityTier || 9;
        if (ta !== tb) return ta - tb;
        return b.liveCount - a.liveCount;
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'bn');
      if (b.liveCount !== a.liveCount) return b.liveCount - a.liveCount;
      return a.name.localeCompare(b.name, 'bn');
    });

    return list;
  }, [chapters, chapterCounts, selectedChapterIds, periodFilter, writerSearch, sortBy]);

  const chapterNameById = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of chapters) m.set(c.id, c.name);
    return m;
  }, [chapters]);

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

  const selectByTier = (tier: 1 | 2 | 3) => {
    const ids = chapters
      .filter((c) => c.priorityTier === tier && (chapterCounts.get(c.id) || 0) > 0)
      .map((c) => c.id);
    onChangeChapters(ids);
    setPeriodFilter('all');
  };

  const selectByPeriod = (period: string) => {
    const ids = chapters
      .filter((c) => c.period === period && (chapterCounts.get(c.id) || 0) > 0)
      .map((c) => c.id);
    onChangeChapters(ids);
    setPeriodFilter(period as PeriodFilter);
  };

  const hasAnySelection = selectedSubtopics.length > 0 || selectedChapterIds.length > 0;

  return (
    <div className="space-y-4">
      {/* Tabbed Switcher between Topics & Writers */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">
            টপিক বা লেখক বাছাই করুন
          </span>
          {hasAnySelection && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>সব রিসেট</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-stone-800/90 border border-stone-200/80 dark:border-stone-700/80">
          <button
            type="button"
            onClick={() => setActiveTab('topics')}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'topics'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>টপিক</span>
            {selectedSubtopics.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-stone-950 text-[10px] font-bold tabular-nums leading-none">
                {toBengaliDigits(selectedSubtopics.length)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('writers')}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'writers'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>লেখক ও অধ্যায়</span>
            {selectedChapterIds.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold tabular-nums leading-none">
                {toBengaliDigits(selectedChapterIds.length)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* TOPICS TAB: Spacious Checkbox Grid */}
      {activeTab === 'topics' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <p className="text-stone-500 dark:text-stone-400">
              {selectedSubtopics.length === 0
                ? 'কোনোটি না বাছলে সব টপিক অন্তর্ভুক্ত থাকবে।'
                : `${toBengaliDigits(selectedSubtopics.length)}টি টপিক নির্বাচিত।`}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onChangeSubtopics(orderedTopics.filter((t) => (topicCounts.get(t) || 0) > 0))
                }
                className="text-emerald-700 dark:text-emerald-400 font-medium hover:underline cursor-pointer"
              >
                সব বাছুন
              </button>
              {selectedSubtopics.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeSubtopics([])}
                  className="text-rose-600 dark:text-rose-400 font-medium hover:underline cursor-pointer"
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
                  className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    active
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-600 text-stone-900 dark:text-amber-50'
                      : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-emerald-400 dark:hover:border-emerald-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-amber-500 border-amber-500 text-stone-950'
                          : 'border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="text-sm font-medium truncate">{sub}</span>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      active
                        ? 'text-amber-800 dark:text-amber-300'
                        : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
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
        <div className="space-y-3">
          {/* Quick Priority & Period Presets */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="inline-flex items-center gap-1 text-[11px] text-stone-500 dark:text-stone-400 shrink-0 mr-0.5">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              দ্রুত:
            </span>
            <button
              type="button"
              onClick={() => selectByTier(1)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              ১ম অগ্রাধিকার (১৫)
            </button>
            <button
              type="button"
              onClick={() => selectByTier(2)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              ২য় অগ্রাধিকার
            </button>
            <button
              type="button"
              onClick={() => selectByTier(3)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              ৩য় অগ্রাধিকার
            </button>
            <button
              type="button"
              onClick={() => selectByPeriod('প্রাচীন যুগ')}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              প্রাচীন যুগ
            </button>
            <button
              type="button"
              onClick={() => selectByPeriod('মধ্যযুগ')}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              মধ্যযুগ
            </button>
          </div>

          {/* Search + Sort */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={writerSearch}
                onChange={(e) => setWriterSearch(e.target.value)}
                placeholder="লেখক বা অধ্যায়ের নাম লিখুন..."
                className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 pl-9 pr-8 py-2 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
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
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'priority' | 'count' | 'name')}
              className="rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-2.5 py-2 text-xs text-stone-700 dark:text-stone-300 shrink-0"
              aria-label="সাজানোর ক্রম"
            >
              <option value="priority">অগ্রাধিকার</option>
              <option value="count">প্রশ্ন বেশি</option>
              <option value="name">নাম (অ-হ)</option>
            </select>
          </div>

          {/* Period Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(['all', 'প্রাচীন যুগ', 'মধ্যযুগ', 'আধুনিক যুগ'] as const).map((period) => {
              const active = periodFilter === period;
              const cnt = periodCounts[period] || 0;
              const label = period === 'all' ? 'সব যুগ' : period;
              return (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPeriodFilter(period)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                      : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
                  }`}
                >
                  {label} <span className="opacity-75 tabular-nums">({toBengaliDigits(cnt)})</span>
                </button>
              );
            })}
          </div>

          {/* Bulk Select Row */}
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span className="tabular-nums">
              {toBengaliDigits(visibleChapters.length)}টি অধ্যায়
            </span>
            <div className="flex items-center gap-3">
              {visibleChapters.length > 0 && (
                <button
                  type="button"
                  onClick={selectAllVisibleChapters}
                  className="text-emerald-700 dark:text-emerald-400 font-medium hover:underline cursor-pointer"
                >
                  দৃশ্যমান সব বাছুন
                </button>
              )}
              {selectedChapterIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeChapters([])}
                  className="text-rose-600 dark:text-rose-400 font-medium hover:underline cursor-pointer"
                >
                  মুছুন
                </button>
              )}
            </div>
          </div>

          {/* Scrollable Writer Checklist */}
          <div className="max-h-64 overflow-y-auto rounded-xl border border-stone-200 dark:border-stone-800 divide-y divide-stone-100 dark:divide-stone-800 bg-white dark:bg-stone-900">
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
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer ${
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
                      <div className="text-[11px] text-stone-400 dark:text-stone-500 flex items-center gap-1.5">
                        <span>{ch.period}</span>
                        {ch.priorityTier && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            · {ch.priorityTier === 1 ? '১ম' : ch.priorityTier === 2 ? '২য়' : '৩য়'} অগ্রাধিকার
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 px-2 py-0.5 rounded-md ${
                      ch.selected
                        ? 'bg-emerald-700/10 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                        : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {toBengaliDigits(ch.liveCount)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Selected Summary Footer */}
      <div className="rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/80 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-stone-700 dark:text-stone-200">
            {selectedChapterIds.length === 0 && selectedSubtopics.length === 0
              ? 'সকল লেখক ও সকল টপিক নির্বাচিত'
              : 'বর্তমান নির্বাচন:'}
          </span>
          <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
            {toBengaliDigits(matchingCount)}
            {countLabel}
          </span>
        </div>

        {(selectedSubtopics.length > 0 || selectedChapterIds.length > 0) && (
          <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
            {selectedSubtopics.map((s) => (
              <button
                key={`sub-${s}`}
                type="button"
                onClick={() => toggleSubtopic(s)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-950 dark:text-amber-200 text-xs font-medium cursor-pointer hover:opacity-80"
              >
                <span>{s}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {selectedChapterIds.map((id) => (
              <button
                key={`ch-${id}`}
                type="button"
                onClick={() => toggleChapter(id)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200 text-xs font-medium cursor-pointer hover:opacity-80"
              >
                <span>{chapterNameById.get(id) || id}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
