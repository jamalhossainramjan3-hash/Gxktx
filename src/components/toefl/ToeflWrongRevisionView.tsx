import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';
import { ToeflSentenceDisplay } from './ToeflQuestionRenderer';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ToeflWrongRevisionView: React.FC = () => {
  const {
    wrongQueues,
    navigateTo,
    openSubLesson,
    markQuestionMastered,
    requeueWrongQuestion,
  } = useToefl();

  const [filter, setFilter] = useState<'all' | 'recent' | 'due' | 'mastered'>('all');

  const dueItems = useMemo(
    () => wrongQueues.activeItems.filter((item) => item.isDueNow),
    [wrongQueues.activeItems]
  );

  const visibleItems = useMemo(() => {
    if (filter === 'due') return dueItems;
    if (filter === 'mastered') return wrongQueues.masteredItems;
    if (filter === 'recent') {
      return [...wrongQueues.activeItems].sort((a, b) => b.wrongAt - a.wrongAt);
    }
    return wrongQueues.activeItems;
  }, [filter, dueItems, wrongQueues.activeItems, wrongQueues.masteredItems]);

  const launchRevisionSession = (mode: 'due' | 'all') => {
    const list = mode === 'due' && dueItems.length > 0 ? dueItems : wrongQueues.activeItems;
    if (list.length === 0) return;
    navigateTo('practice', {
      practicePreset: {
        questionIds: list.map((i) => i.question.id),
        shuffle: false,
        title: mode === 'due' ? 'Due Spaced Revision' : 'Wrong Answers Revision',
      },
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Header Summary */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>1 · 3 · 7 · 14-Day Spaced Mistake Queue</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            TOEFL Wrong Answers & Revision
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Repeat misses reset to Box 1 and jump to the top. Correct reviews step through 1d, 3d, 7d, and 14d intervals.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {dueItems.length > 0 && (
            <button
              type="button"
              onClick={() => launchRevisionSession('due')}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs sm:text-sm font-bold transition tabular-nums"
            >
              <Clock className="w-4 h-4" />
              <span>Revise {dueItems.length} Due</span>
            </button>
          )}
          {wrongQueues.activeItems.length > 0 && (
            <button
              type="button"
              onClick={() => launchRevisionSession('all')}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold transition"
            >
              <Play className="w-4 h-4" />
              <span>Practice All Active ({wrongQueues.activeItems.length})</span>
            </button>
          )}
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All wrong (${wrongQueues.activeItems.length})` },
          { id: 'recent', label: `Recently wrong (${wrongQueues.activeItems.length})` },
          { id: 'due', label: `Due for revision (${dueItems.length})` },
          { id: 'mastered', label: `Previously mastered (${wrongQueues.masteredItems.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as typeof filter)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-bold transition tabular-nums ${
              filter === tab.id
                ? 'bg-violet-600 border-violet-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Wrong Item Cards */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
            No questions in this filter
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Missed practice and mock exam questions appear here automatically with spaced revision tracking.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((entry) => {
            const { question: q, stat } = entry;
            const userLetter =
              typeof stat.la === 'number' && stat.la >= 0 && stat.la <= 3
                ? `${LETTERS[stat.la]} (${q.options[stat.la]})`
                : 'Recorded miss';
            const rightLetter = `${LETTERS[q.correctIndex]} (${q.options[q.correctIndex]})`;

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => openSubLesson(q.subLessonId)}
                      className="text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline"
                    >
                      {q.subLessonCode} {q.subtopic}
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      · Missed {entry.wrongCount}x · Box {stat.b}/5 ({entry.intervalLabel})
                    </span>
                    {stat.rb > 0 && (
                      <span className="text-xs font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                        · Reset {stat.rb}x
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    {entry.wrongAt > 0 && (
                      <span>{new Date(entry.wrongAt).toLocaleDateString()}</span>
                    )}
                    {entry.isDueNow && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold">
                        Due now
                      </span>
                    )}
                  </div>
                </div>

                <ToeflSentenceDisplay question={q} showAnswer={true} disabled={true} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900 p-2.5">
                    <span className="font-bold text-rose-700 dark:text-rose-300">
                      Your Answer:{' '}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200">{userLetter}</span>
                  </div>
                  <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900 p-2.5">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">
                      Correct Answer:{' '}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200">{rightLetter}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-3 space-y-1">
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {q.correctSentence}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('practice', {
                        practicePreset: {
                          questionIds: [q.id],
                          title: `${q.subLessonCode} Single Review`,
                        },
                      })
                    }
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Re-Practice
                  </button>
                  {entry.isActive ? (
                    <button
                      type="button"
                      onClick={() => markQuestionMastered(q.id)}
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Mark Mastered
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => requeueWrongQuestion(q.id)}
                      className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 text-xs font-bold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Requeue</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
