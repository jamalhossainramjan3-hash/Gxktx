import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { MathQuestionCard } from './MathQuestionCard';

type WrongTab = 'due' | 'active' | 'graduated';

const PAGE_SIZE = 20;

export const MathWrongRevisionView: React.FC = () => {
  const {
    analytics,
    state,
    getQuestionStats,
    toggleBookmark,
    toggleManualImportant,
    graduateWrongQuestion,
    requeueWrongQuestion,
    navigateTo,
  } = useMath();

  const [tab, setTab] = useState<WrongTab>(analytics.dueRevisionCount > 0 ? 'due' : 'active');
  const [page, setPage] = useState(1);
  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);
  const manualImportantSet = useMemo(
    () => new Set(state.manualImportantIds),
    [state.manualImportantIds]
  );

  const dueEntries = useMemo(
    () => analytics.wrongQueue.filter((w) => w.isDueNow),
    [analytics.wrongQueue]
  );

  const activeList =
    tab === 'due'
      ? dueEntries
      : tab === 'active'
      ? analytics.wrongQueue
      : analytics.graduatedQueue;

  const launchWrongPractice = () => {
    const ids = (tab === 'due' && dueEntries.length > 0 ? dueEntries : analytics.wrongQueue).map(
      (e) => e.question.id
    );
    if (ids.length === 0) return;
    navigateTo('practice', {
      practicePreset: {
        mode: 'custom_ids',
        questionIds: ids,
        title: tab === 'due' ? 'Due Wrong Questions Revision' : 'Active Wrong Questions Practice',
      },
    });
  };

  const launchWrongMock = () => {
    if (analytics.wrongQueue.length === 0) return;
    navigateTo('mock_exam', {
      mockPreset: {
        examType: 'wrong_questions',
        questionCount: Math.min(25, analytics.wrongQueue.length),
        durationMinutes: Math.min(25, analytics.wrongQueue.length),
        title: 'Wrong Questions Revision Mock',
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Summary */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Wrong Questions &amp; Spaced Revision
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Mistakes stay in active revision across a 1-day → 3-day → 7-day → 14-day schedule (4 consecutive correct answers to master). Unanswered mock questions never enter this queue.
            </p>
          </div>

          {analytics.wrongQueue.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={launchWrongPractice}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Practice Queue ({tab === 'due' && dueEntries.length > 0 ? dueEntries.length : analytics.wrongQueue.length})</span>
              </button>
              <button
                type="button"
                onClick={launchWrongMock}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Wrong Mock</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs tabular-nums">
          <div>
            <div className="text-slate-500 dark:text-slate-400">Due Now</div>
            <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
              {analytics.dueRevisionCount}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">Active Queue</div>
            <div className="text-lg font-bold text-rose-600 dark:text-rose-400">
              {analytics.activeWrongCount}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">Mastered (Graduated)</div>
            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {analytics.graduatedWrongCount}
            </div>
          </div>
        </div>
      </section>

      {/* Queue Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            { id: 'due', label: `Due Now (${dueEntries.length})` },
            { id: 'active', label: `All Active (${analytics.activeWrongCount})` },
            { id: 'graduated', label: `Mastered (${analytics.graduatedWrongCount})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setPage(1);
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Queue Cards */}
      {activeList.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-600 dark:text-slate-400">
          {tab === 'due'
            ? 'No revision items are due right now. Switch to "All Active" to review upcoming questions early.'
            : tab === 'active'
            ? 'Your wrong-question queue is currently clear.'
            : 'No graduated questions yet. Answer wrong items accurately across 4 spaced intervals to master them.'}
        </div>
      ) : (
        (() => {
          const totalPages = Math.max(1, Math.ceil(activeList.length / PAGE_SIZE));
          const safePage = Math.min(page, totalPages);
          const visibleList = activeList.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
          return (
        <div className="space-y-4">
          {visibleList.map((entry) => {
            const { question, revision, isDueNow, intervalLabel } = entry;
            return (
              <div key={question.id} className="space-y-2">
                <MathQuestionCard
                  question={question}
                  stats={getQuestionStats(question.id)}
                  isBookmarked={bookmarkSet.has(question.id)}
                  isManualImportant={manualImportantSet.has(question.id)}
                  showBangla={state.settings.showBangla}
                  onToggleBookmark={() => toggleBookmark(question.id)}
                  onToggleImportant={() => toggleManualImportant(question.id)}
                  onPracticeHere={() =>
                    navigateTo('practice', {
                      practicePreset: {
                        mode: 'custom_ids',
                        questionIds: activeList.map((x) => x.question.id),
                        startAtQuestionId: question.id,
                        title: 'Wrong Question Spaced Revision',
                      },
                    })
                  }
                  extraMeta={
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs tabular-nums">
                      <div className="flex flex-wrap items-center gap-x-2 text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-rose-600 dark:text-rose-400">
                          Wrong {revision.wrongCount}×
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Streak {revision.consecutiveCorrect}/4</span>
                        <span aria-hidden="true">·</span>
                        <span>Step: {intervalLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            isDueNow
                              ? 'font-semibold text-amber-600 dark:text-amber-400'
                              : ''
                          }
                        >
                          {revision.graduated
                            ? 'Graduated'
                            : isDueNow
                            ? 'Due now'
                            : `Next: ${revision.nextReviewAt.slice(0, 10)}`}
                        </span>
                      </div>

                      {!revision.graduated ? (
                        <button
                          type="button"
                          onClick={() => graduateWrongQuestion(question.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Mastered</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => requeueWrongQuestion(question.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Re-queue for Review</span>
                        </button>
                      )}
                    </div>
                  }
                />
              </div>
            );
          })}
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
