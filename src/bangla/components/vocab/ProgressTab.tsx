import { useMemo, useState } from 'react';
import {
  Star,
  AlertTriangle,
  Flag,
  CheckCircle2,
  BookOpen,
  Play,
  History,
  Flame,
  Search,
  BarChart3,
  Layers,
  ArrowLeft,
} from 'lucide-react';
import {
  PERIOD_ORDER,
  type AppTab,
  type BankChapter,
  type BankQuestion,
  type UserState,
} from '../../types/bank';
import {
  getEffectiveStarredIds,
  getLast7DaysActivity,
  getStudyStreakDays,
  getWeakQuestionIds,
  normalizeText,
  toBengaliDigits,
} from '../../lib/localStore';

import type { ChapterQuickStat } from './GroupTab';

interface ProgressTabProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  chapterStatMap?: Map<string, ChapterQuickStat>;
  starredSet?: Set<string>;
  masteredSet?: Set<string>;
  difficultSet?: Set<string>;
  studiedSet?: Set<string>;
  onNavigate: (tab: AppTab, opts?: { chapterId?: string; practiceMode?: string; subtopic?: string }) => void;
  onToggleStar: (id: string) => void;
  onBack?: () => void;
}

type QuestionFilterTab = 'weak' | 'starred' | 'difficult' | 'mastered' | 'unseen';

export function ProgressTab({
  questions,
  chapters,
  state,
  chapterStatMap: propChapterStatMap,
  starredSet: propStarredSet,
  masteredSet: propMasteredSet,
  difficultSet: propDifficultSet,
  studiedSet: propStudiedSet,
  onNavigate,
  onToggleStar,
  onBack,
}: ProgressTabProps) {
  const [listTab, setListTab] = useState<QuestionFilterTab>('weak');
  const [chapterSort, setChapterSort] = useState<'pct' | 'total' | 'important' | 'name'>('total');
  const [chapterSearch, setChapterSearch] = useState('');

  const fallbackStarred = useMemo(
    () => (propStarredSet ? null : getEffectiveStarredIds(questions, state)),
    [propStarredSet, questions, state],
  );
  const starredSet = propStarredSet ?? fallbackStarred!;

  const weakIds = useMemo(
    () => getWeakQuestionIds(state.questionStats),
    [state.questionStats],
  );
  const weakSet = useMemo(() => new Set(weakIds), [weakIds]);
  const fallbackDifficult = useMemo(
    () => (propDifficultSet ? null : new Set(state.difficultIds)),
    [propDifficultSet, state.difficultIds],
  );
  const difficultSet = propDifficultSet ?? fallbackDifficult!;
  const fallbackMastered = useMemo(
    () => (propMasteredSet ? null : new Set(state.masteredIds)),
    [propMasteredSet, state.masteredIds],
  );
  const masteredSet = propMasteredSet ?? fallbackMastered!;
  const fallbackStudied = useMemo(
    () => (propStudiedSet ? null : new Set(state.studiedIds)),
    [propStudiedSet, state.studiedIds],
  );
  const studiedSet = propStudiedSet ?? fallbackStudied!;

  const scopedQuestions = questions;

  const totalAttempts = useMemo(
    () => Object.values(state.questionStats).reduce((acc, s) => acc + s.attempts, 0),
    [state.questionStats],
  );
  const totalCorrect = useMemo(
    () => Object.values(state.questionStats).reduce((acc, s) => acc + s.correct, 0),
    [state.questionStats],
  );
  const totalIncorrect = useMemo(
    () => Object.values(state.questionStats).reduce((acc, s) => acc + s.incorrect, 0),
    [state.questionStats],
  );
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const streakDays = useMemo(() => getStudyStreakDays(state), [state]);
  const weekActivity = useMemo(() => getLast7DaysActivity(state), [state]);
  const maxDayTotal = Math.max(1, ...weekActivity.map((d) => d.total));

  const counts = useMemo(() => {
    let mastered = 0;
    let starred = 0;
    let weak = 0;
    let difficult = 0;
    let unseen = 0;
    for (const q of scopedQuestions) {
      if (masteredSet.has(q.id)) mastered += 1;
      if (starredSet.has(q.id)) starred += 1;
      if (weakSet.has(q.id)) weak += 1;
      if (difficultSet.has(q.id)) difficult += 1;
      if (!studiedSet.has(q.id)) unseen += 1;
    }
    return { mastered, starred, weak, difficult, unseen };
  }, [scopedQuestions, masteredSet, starredSet, weakSet, difficultSet, studiedSet]);

  const masteryPct = scopedQuestions.length
    ? Math.round((counts.mastered / scopedQuestions.length) * 100)
    : 0;

  // Period breakdown
  const periodStats = useMemo(() => {
    return PERIOD_ORDER.map((period) => {
      const qs = scopedQuestions.filter((q) => q.period === period);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const imp = qs.filter((q) => starredSet.has(q.id)).length;
      return {
        period,
        total: qs.length,
        done,
        imp,
        pct: qs.length ? Math.round((done / qs.length) * 100) : 0,
      };
    }).filter((p) => p.total > 0);
  }, [scopedQuestions, masteredSet, starredSet]);

  // Topic/Subtopic accuracy & mastery
  const topicStats = useMemo(() => {
    const map = new Map<string, { name: string; total: number; done: number; attempts: number; correct: number }>();
    for (const q of scopedQuestions) {
      const name = q.subtopic || 'পরীক্ষায় আসা প্রশ্ন';
      const cur = map.get(name) || { name, total: 0, done: 0, attempts: 0, correct: 0 };
      cur.total += 1;
      if (masteredSet.has(q.id)) cur.done += 1;
      const st = state.questionStats[q.id];
      if (st) {
        cur.attempts += st.attempts;
        cur.correct += st.correct;
      }
      map.set(name, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [scopedQuestions, masteredSet, state.questionStats]);

  // Filtered Question Explorer
  const filteredExplorer = useMemo(() => {
    if (listTab === 'weak') return scopedQuestions.filter((q) => weakSet.has(q.id));
    if (listTab === 'starred') return scopedQuestions.filter((q) => starredSet.has(q.id));
    if (listTab === 'difficult') return scopedQuestions.filter((q) => difficultSet.has(q.id));
    if (listTab === 'mastered') return scopedQuestions.filter((q) => masteredSet.has(q.id));
    return scopedQuestions.filter((q) => !studiedSet.has(q.id));
  }, [listTab, scopedQuestions, weakSet, starredSet, difficultSet, masteredSet, studiedSet]);

  // Sortable & searchable chapters (O(N))
  const fallbackStatMap = useMemo(() => {
    if (propChapterStatMap) return null;
    const map = new Map<string, ChapterQuickStat>();
    for (const q of scopedQuestions) {
      let cur = map.get(q.chapterId);
      if (!cur) {
        cur = { total: 0, mastered: 0, starred: 0 };
        map.set(q.chapterId, cur);
      }
      cur.total += 1;
      if (masteredSet.has(q.id)) cur.mastered += 1;
      if (starredSet.has(q.id)) cur.starred += 1;
    }
    return map;
  }, [propChapterStatMap, scopedQuestions, masteredSet, starredSet]);
  const chapterStatMap = propChapterStatMap ?? fallbackStatMap!;

  const chapterRows = useMemo(() => {
    const q = normalizeText(chapterSearch);
    const rows = chapters
      .map((ch) => {
        const st = chapterStatMap.get(ch.id) || { total: 0, mastered: 0, starred: 0 };
        const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
        return { ch, total: st.total, done: st.mastered, imp: st.starred, pct };
      })
      .filter((r) => r.total > 0 && (!q || normalizeText(r.ch.name).includes(q)));

    rows.sort((a, b) => {
      if (chapterSort === 'pct') return b.pct - a.pct || b.total - a.total;
      if (chapterSort === 'important') return b.imp - a.imp || b.total - a.total;
      if (chapterSort === 'name') return a.ch.name.localeCompare(b.ch.name, 'bn');
      return b.total - a.total;
    });
    return rows;
  }, [chapters, chapterStatMap, chapterSearch, chapterSort]);

  const practiceModeForTab = (t: QuestionFilterTab) => {
    if (t === 'weak') return 'weak';
    if (t === 'starred') return 'starred';
    if (t === 'difficult') return 'difficult';
    return 'all';
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="ফিরে যান"
            className="p-2 -ml-1 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          আমার অগ্রগতি
        </h1>
      </div>

      {/* Overview Stats Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {[
          { label: 'মোট প্রশ্ন', value: scopedQuestions.length, icon: BookOpen, color: 'text-stone-700 dark:text-stone-200' },
          { label: 'আয়ত্ত হয়েছে', value: counts.mastered, icon: CheckCircle2, color: 'text-emerald-700 dark:text-emerald-400' },
          { label: 'গুরুত্বপূর্ণ ★', value: counts.starred, icon: Star, color: 'text-amber-500 dark:text-amber-400' },
          { label: 'দুর্বল প্রশ্ন', value: counts.weak, icon: AlertTriangle, color: 'text-rose-600 dark:text-rose-400' },
          { label: 'কঠিন চিহ্নিত', value: counts.difficult, icon: Flag, color: 'text-rose-600 dark:text-rose-400' },
          { label: 'ধারাবাহিক দিন', value: streakDays, icon: Flame, color: 'text-orange-500 dark:text-orange-400' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5"
            >
              <Icon className={`w-4 h-4 mb-1.5 ${stat.color}`} />
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                {toBengaliDigits(stat.value)}
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                {stat.label}
              </div>
            </div>
          );
        })}
      </section>

      {/* Mastery + Accuracy + 7-day Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
            <BarChart3 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>সঠিকতা ও সম্পন্নতার হার</span>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-stone-600 dark:text-stone-400">সঠিকতার হার (Accuracy)</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {toBengaliDigits(accuracy)}% ({toBengaliDigits(totalCorrect)}/{toBengaliDigits(totalAttempts)})
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                style={{ width: `${accuracy}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-stone-600 dark:text-stone-400">সম্পন্নতা (Mastered)</span>
              <span className="font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                {toBengaliDigits(masteryPct)}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>

          <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums pt-1 border-t border-stone-100 dark:border-stone-800">
            ভুল উত্তর: {toBengaliDigits(totalIncorrect)} · পঠিত প্রশ্ন: {toBengaliDigits(studiedSet.size)} · মডেল টেস্ট: {toBengaliDigits(state.mockHistory.length)}
          </p>
        </div>

        {/* Last 7 Days Activity Bar Chart */}
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              গত ৭ দিনের অনুশীলন
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              মোট: {toBengaliDigits(weekActivity.reduce((a, d) => a + d.total, 0))}টি
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
            {weekActivity.map((day, idx) => {
              const hPct = day.total ? Math.max(12, Math.round((day.total / maxDayTotal) * 100)) : 4;
              return (
                <div key={`${day.label}-${idx}`} className="flex flex-col items-center gap-1 h-full justify-end">
                  <span className="text-[10px] text-stone-500 dark:text-stone-400 tabular-nums">
                    {day.total > 0 ? toBengaliDigits(day.total) : ''}
                  </span>
                  <div
                    className={`w-full max-w-[30px] rounded-t-md transition-all ${
                      day.total > 0
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-stone-200 dark:bg-stone-800'
                    }`}
                    style={{ height: `${hPct}%` }}
                  />
                  <span className="text-[10px] text-stone-500 dark:text-stone-400">{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Period & Topic Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>যুগভিত্তিক অগ্রগতি</span>
          </h2>
          <div className="space-y-3">
            {periodStats.map((p) => (
              <div key={p.period}>
                <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
                  <span className="font-medium text-stone-800 dark:text-stone-200">
                    {p.period} · ★ {toBengaliDigits(p.imp)}
                  </span>
                  <span className="text-stone-500 dark:text-stone-400">
                    {toBengaliDigits(p.done)}/{toBengaliDigits(p.total)} ({toBengaliDigits(p.pct)}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-2.5">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            টপিক / উপ-বিষয়ভিত্তিক প্রস্তুতি
          </h2>
          <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1">
            {topicStats.map((t) => {
              const pct = t.total ? Math.round((t.done / t.total) * 100) : 0;
              const acc = t.attempts ? Math.round((t.correct / t.attempts) * 100) : null;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => onNavigate('practice', { practiceMode: 'all', subtopic: t.name })}
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
                    <span className="font-medium text-stone-800 dark:text-stone-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate pr-2">
                      {t.name}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400 shrink-0">
                      {toBengaliDigits(t.done)}/{toBengaliDigits(t.total)}
                      {acc !== null ? ` · সঠিক ${toBengaliDigits(acc)}%` : ''}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Versatile Question Explorer */}
      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'weak', label: `দুর্বল (${toBengaliDigits(counts.weak)})` },
              { id: 'starred', label: `গুরুত্বপূর্ণ ★ (${toBengaliDigits(counts.starred)})` },
              { id: 'difficult', label: `কঠিন (${toBengaliDigits(counts.difficult)})` },
              { id: 'mastered', label: `আয়ত্ত (${toBengaliDigits(counts.mastered)})` },
              { id: 'unseen', label: `নতুন (${toBengaliDigits(counts.unseen)})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setListTab(tab.id as QuestionFilterTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                  listTab === tab.id
                    ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                    : 'bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredExplorer.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('practice', { practiceMode: practiceModeForTab(listTab) })}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold px-3 py-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3 h-3 fill-stone-950" />
              <span>অনুশীলন করুন</span>
            </button>
          )}
        </div>

        {filteredExplorer.length === 0 ? (
          <p className="text-xs text-stone-500 dark:text-stone-400 py-4 text-center">
            এই তালিকায় এখনো কোনো প্রশ্ন নেই।
          </p>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {filteredExplorer.slice(0, 25).map((q) => (
              <div
                key={q.id}
                className="flex items-start justify-between gap-2 rounded-xl bg-stone-50 dark:bg-stone-800/50 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm text-stone-900 dark:text-stone-100 line-clamp-2">
                    {q.questionText}
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
                    {q.writerName || q.chapterName} · {q.subtopic}
                    {q.examNameYear && ` · ${q.examNameYear}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleStar(q.id)}
                  className="p-1.5 rounded-lg shrink-0 cursor-pointer"
                  aria-label="Star"
                >
                  <Star
                    className={`w-4 h-4 ${
                      starredSet.has(q.id) ? 'fill-amber-400 text-amber-500' : 'text-stone-400'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Searchable & Sortable Writer/Chapter Progress */}
      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
            লেখক ও অধ্যায়ভিত্তিক অগ্রগতি ({toBengaliDigits(chapterRows.length)})
          </h2>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                placeholder="খুঁজুন..."
                className="w-full rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 pl-8 pr-2.5 py-1 text-xs text-stone-900 dark:text-stone-100"
              />
            </div>
            <select
              value={chapterSort}
              onChange={(e) => setChapterSort(e.target.value as 'pct' | 'total' | 'important' | 'name')}
              className="rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-2 py-1 text-xs text-stone-900 dark:text-stone-100"
            >
              <option value="total">প্রশ্ন সংখ্যা</option>
              <option value="pct">সম্পন্নতা %</option>
              <option value="important">গুরুত্বপূর্ণ ★</option>
              <option value="name">নাম (অ-হ)</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {chapterRows.map(({ ch, total, done, imp, pct }) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate('group', { chapterId: ch.id })}
              className="w-full text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="font-medium text-stone-800 dark:text-stone-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate pr-2">
                  {ch.name}{' '}
                  {imp > 0 && (
                    <span className="text-[11px] text-amber-600 dark:text-amber-400 font-normal">
                      ★ {toBengaliDigits(imp)}
                    </span>
                  )}
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
                  {toBengaliDigits(done)}/{toBengaliDigits(total)} ({toBengaliDigits(pct)}%)
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Mock Test History */}
      {state.mockHistory.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>সাম্প্রতিক মডেল টেস্ট</span>
          </h2>
          <div className="space-y-2">
            {state.mockHistory.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 text-sm py-2 border-b last:border-b-0 border-stone-100 dark:border-stone-800"
              >
                <div className="min-w-0">
                  <p className="font-medium text-stone-800 dark:text-stone-200 truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                    {new Date(item.createdAt).toLocaleDateString('bn-BD')} · সঠিক {toBengaliDigits(item.correct)} · ভুল {toBengaliDigits(item.incorrect)}
                  </p>
                </div>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                  {toBengaliDigits(item.score)}/{toBengaliDigits(item.maxScore)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
