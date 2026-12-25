import React, { useMemo, useState } from 'react';
import { ClipboardCheck, Play } from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { MATH_CHAPTERS, MathChapter } from '../../types/math';
import { MathQuestionCard } from './MathQuestionCard';

type ImportantFilter = 'all' | 'manual' | 'recommended';

const PAGE_SIZE = 20;

export const MathImportantView: React.FC = () => {
  const {
    analytics,
    state,
    getQuestionStats,
    toggleBookmark,
    toggleManualImportant,
    navigateTo,
  } = useMath();

  const [tab, setTab] = useState<ImportantFilter>('all');
  const [chapterFilter, setChapterFilter] = useState<MathChapter | 'all'>('all');
  const [page, setPage] = useState(1);

  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);

  const items = useMemo(() => {
    return analytics.importantItems.filter((item) => {
      if (tab === 'manual' && !item.isManual) return false;
      if (tab === 'recommended' && !item.isRecommended) return false;
      if (chapterFilter !== 'all' && item.question.chapter !== chapterFilter) return false;
      return true;
    });
  }, [analytics.importantItems, tab, chapterFilter]);

  const startPractice = () => {
    if (items.length === 0) return;
    navigateTo('practice', {
      practicePreset: {
        mode: 'custom_ids',
        chapter: chapterFilter !== 'all' ? chapterFilter : undefined,
        questionIds: items.map((i) => i.question.id),
        title:
          chapterFilter !== 'all'
            ? `Important ${chapterFilter} Questions`
            : 'Important Mathematics Questions',
      },
    });
  };

  const startMock = () => {
    const scorable = items.filter((i) => i.question.correctIndex !== null);
    if (scorable.length === 0) return;
    navigateTo('mock_exam', {
      mockPreset: {
        examType: 'important_questions',
        chapters: chapterFilter !== 'all' ? [chapterFilter] : undefined,
        questionCount: Math.min(25, scorable.length),
        durationMinutes: Math.min(25, scorable.length),
        title: 'Important Questions Mock',
      },
    });
  };

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Important Mathematics Questions
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Combines questions you star manually with verifiable high-yield questions (IBA MBA/BBA past papers, multi-exam citations, and repeated mistake items).
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={startPractice}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Practice Important ({items.length})</span>
              </button>
              <button
                type="button"
                onClick={startMock}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Important Mock</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {(
              [
                { id: 'all', label: `All (${analytics.totalImportantCount})` },
                { id: 'manual', label: `Manual Starred (${analytics.manualImportantCount})` },
                {
                  id: 'recommended',
                  label: `Auto-Recommended (${analytics.recommendedImportantCount})`,
                },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setPage(1);
                }}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  tab === t.id
                    ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value as MathChapter | 'all');
              setPage(1);
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
            aria-label="Filter important questions by chapter"
          >
            <option value="all">All Chapters ({MATH_CHAPTERS.length})</option>
            {MATH_CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id}
              </option>
            ))}
          </select>
        </div>
      </section>

      {items.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-600 dark:text-slate-400">
          No important questions match this filter yet. Star any question with the star icon in Question Bank or Practice.
        </div>
      ) : (
        (() => {
          const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
          const safePage = Math.min(page, totalPages);
          const pageItems = items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
          return (
            <div className="space-y-4">
              {pageItems.map((item) => (
                <MathQuestionCard
                  key={item.question.id}
                  question={item.question}
                  stats={getQuestionStats(item.question.id)}
                  isBookmarked={bookmarkSet.has(item.question.id)}
                  isManualImportant={item.isManual}
                  showBangla={state.settings.showBangla}
                  reasons={item.reasons}
                  onToggleBookmark={() => toggleBookmark(item.question.id)}
                  onToggleImportant={() => toggleManualImportant(item.question.id)}
                  onPracticeHere={() =>
                    navigateTo('practice', {
                      practicePreset: {
                        mode: 'custom_ids',
                        chapter: chapterFilter !== 'all' ? chapterFilter : undefined,
                        questionIds: items.map((x) => x.question.id),
                        startAtQuestionId: item.question.id,
                        title: 'Important Mathematics Practice',
                      },
                    })
                  }
                />
              ))}
              {totalPages > 1 && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Previous
                  </button>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    Page {safePage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          );
        })()
      )}
    </div>
  );
};
