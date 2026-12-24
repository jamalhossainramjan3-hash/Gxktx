import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Eye,
  EyeOff,
  FileText,
  Star,
  CheckCircle2,
  X,
} from 'lucide-react';
import type { BankQuestion, UserState } from '../../types/bank';
import { getEffectiveStarredIds, toBengaliDigits } from '../../lib/localStore';
import { QuestionCard } from './QuestionCard';

interface WrittenTabProps {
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

type WrittenFilter = 'all' | 'starred' | 'unmastered' | 'mastered' | 'difficult';
const WRITTEN_BATCH = 30;

export function WrittenTab({
  questions,
  state,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onEdit,
  onVerifyPdf,
  onOpenChapter,
  onInspectTopic,
}: WrittenTabProps) {
  const [search, setSearch] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<WrittenFilter>('all');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [visibleCount, setVisibleCount] = useState(WRITTEN_BATCH);

  useEffect(() => {
    setVisibleCount(WRITTEN_BATCH);
  }, [search, selectedChapter, selectedSubtopic, statusFilter]);

  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );
  const masteredSet = useMemo(() => new Set(state.masteredIds), [state.masteredIds]);
  const difficultSet = useMemo(() => new Set(state.difficultIds), [state.difficultIds]);

  const writtenQuestions = useMemo(
    () =>
      questions
        .filter((q) => !q.isAiGenerated && (q.questionType === 'written' || q.options.length === 0))
        .sort((a, b) => {
          if (a.chapterName !== b.chapterName) return a.chapterName.localeCompare(b.chapterName, 'bn');
          return (a.pdfPage || 0) - (b.pdfPage || 0);
        }),
    [questions],
  );

  const chapterOptions = useMemo(() => {
    const counts = new Map<string, { id: string; name: string; count: number }>();
    for (const q of writtenQuestions) {
      const existing = counts.get(q.chapterId);
      if (existing) existing.count += 1;
      else counts.set(q.chapterId, { id: q.chapterId, name: q.chapterName, count: 1 });
    }
    return Array.from(counts.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'bn'));
  }, [writtenQuestions]);

  const subtopicOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of writtenQuestions) {
      if (!q.subtopic) continue;
      counts.set(q.subtopic, (counts.get(q.subtopic) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'bn'));
  }, [writtenQuestions]);

  const starredCount = useMemo(
    () => writtenQuestions.filter((q) => starredSet.has(q.id)).length,
    [writtenQuestions, starredSet],
  );
  const masteredCount = useMemo(
    () => writtenQuestions.filter((q) => masteredSet.has(q.id)).length,
    [writtenQuestions, masteredSet],
  );
  const difficultCount = useMemo(
    () => writtenQuestions.filter((q) => difficultSet.has(q.id)).length,
    [writtenQuestions, difficultSet],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return writtenQuestions.filter((q) => {
      if (selectedChapter !== 'all' && q.chapterId !== selectedChapter) return false;
      if (selectedSubtopic !== 'all' && q.subtopic !== selectedSubtopic) return false;
      if (statusFilter === 'starred' && !starredSet.has(q.id)) return false;
      if (statusFilter === 'mastered' && !masteredSet.has(q.id)) return false;
      if (statusFilter === 'unmastered' && masteredSet.has(q.id)) return false;
      if (statusFilter === 'difficult' && !difficultSet.has(q.id)) return false;
      if (term) {
        const hay = [
          q.questionText,
          q.writerName,
          q.chapterName,
          q.subtopic,
          q.examNameYear,
          q.correctAnswer,
          q.originalExplanation,
          q.aiExplanation,
          q.literaryWork,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [
    writtenQuestions,
    search,
    selectedChapter,
    selectedSubtopic,
    statusFilter,
    starredSet,
    masteredSet,
    difficultSet,
  ]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    selectedChapter !== 'all' ||
    selectedSubtopic !== 'all' ||
    statusFilter !== 'all';

  return (
    <div className="space-y-4">
      {/* Compact Written Section Banner */}
      <section className="rounded-2xl bg-stone-900 dark:bg-stone-800/80 text-white p-4 border border-stone-800 dark:border-stone-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold leading-snug">
              PDF লিখিত পরীক্ষার প্রশ্নব্যাংক
            </h2>
            <p className="text-xs text-stone-300 mt-0.5 tabular-nums">
              মূল বইয়ের মোট {toBengaliDigits(writtenQuestions.length)}টি লিখিত প্রশ্ন · উত্তর, ব্যাখ্যা ও PDF পৃষ্ঠা যাচাইসহ
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAllAnswers((v) => !v)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold text-xs px-3.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showAllAnswers ? <EyeOff className="w-4 h-4 shrink-0" /> : <Eye className="w-4 h-4 shrink-0" />}
          <span>{showAllAnswers ? 'সব উত্তর লুকান' : 'সব উত্তর দেখুন'}</span>
        </button>
      </section>

      {/* Search & Dropdown Filters */}
      <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="লিখিত প্রশ্ন, উত্তর, লেখক বা পরীক্ষার সাল খুঁজুন..."
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 pl-9 pr-8 py-2 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                aria-label="খোঁজ মুছুন"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            aria-label="অধ্যায় বা লেখক বাছাই"
            className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
          >
            <option value="all">সকল অধ্যায় ({toBengaliDigits(writtenQuestions.length)})</option>
            {chapterOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({toBengaliDigits(c.count)})
              </option>
            ))}
          </select>
        </div>

        {/* Status pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {[
            { id: 'all' as const, label: `সব (${toBengaliDigits(writtenQuestions.length)})`, icon: null },
            { id: 'starred' as const, label: `স্টার ★ (${toBengaliDigits(starredCount)})`, icon: Star },
            {
              id: 'unmastered' as const,
              label: `আয়ত্ত বাকি (${toBengaliDigits(writtenQuestions.length - masteredCount)})`,
              icon: null,
            },
            { id: 'mastered' as const, label: `আয়ত্ত (${toBengaliDigits(masteredCount)})`, icon: CheckCircle2 },
            { id: 'difficult' as const, label: `কঠিন (${toBengaliDigits(difficultCount)})`, icon: null },
          ].map((item) => {
            const active = statusFilter === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                    : 'bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Topic quick chips */}
        {subtopicOptions.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedSubtopic('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSubtopic === 'all'
                  ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400'
              }`}
            >
              সব টপিক
            </button>
            {subtopicOptions.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setSelectedSubtopic(selectedSubtopic === s.name ? 'all' : s.name)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSubtopic === s.name
                    ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400'
                }`}
              >
                {s.name} ({toBengaliDigits(s.count)})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 px-1">
        <span className="tabular-nums">
          দেখানো হচ্ছে {toBengaliDigits(filtered.length)}টি লিখিত প্রশ্ন
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedChapter('all');
              setSelectedSubtopic('all');
              setStatusFilter('all');
            }}
            className="text-rose-600 dark:text-rose-400 hover:underline font-medium cursor-pointer"
          >
            সব ফিল্টার মুছুন
          </button>
        )}
      </div>

      {/* Written Questions List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 text-center text-sm text-stone-500 dark:text-stone-400">
          এই ফিল্টারে কোনো লিখিত প্রশ্ন পাওয়া যায়নি।
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.slice(0, visibleCount).map((q, idx) => (
            <QuestionCard
              key={`${q.id}-${showAllAnswers ? 'open' : 'shut'}`}
              question={q}
              indexLabel={`লিখিত ${toBengaliDigits(idx + 1)}`}
              isStarred={starredSet.has(q.id)}
              isDifficult={difficultSet.has(q.id)}
              isMastered={masteredSet.has(q.id)}
              stat={state.questionStats[q.id]}
              defaultShowAnswer={showAllAnswers}
              onToggleStar={onToggleStar}
              onToggleDifficult={onToggleDifficult}
              onToggleMastered={onToggleMastered}
              onEdit={onEdit}
              onVerifyPdf={onVerifyPdf}
              onOpenChapter={onOpenChapter}
              onInspectTopic={onInspectTopic}
            />
          ))}
          {visibleCount < filtered.length && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + WRITTEN_BATCH)}
                className="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-400 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 cursor-pointer"
              >
                আরও {toBengaliDigits(Math.min(WRITTEN_BATCH, filtered.length - visibleCount))}টি দেখুন ({toBengaliDigits(visibleCount)}/{toBengaliDigits(filtered.length)})
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="rounded-xl bg-stone-100 dark:bg-stone-800 px-4 py-2.5 text-xs font-medium text-stone-600 dark:text-stone-300 cursor-pointer"
              >
                সব দেখুন
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
