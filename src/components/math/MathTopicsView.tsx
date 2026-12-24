import React, { useState } from 'react';
import { BookOpenCheck, ChevronDown, ChevronUp, ClipboardCheck, Database, Play } from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { MATH_BOOK_INDEX } from '../../types/math';

export const MathTopicsView: React.FC = () => {
  const { analytics, navigateTo } = useMath();
  const [showFullIndex, setShowFullIndex] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          Mathematics Chapters
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Organized strictly by your PART-A Mathematics book index with zero subtopic fragmentation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {analytics.chapterRows.map((row) => {
          const coveragePct =
            row.totalQuestions > 0
              ? Math.round((row.attemptedQuestions / row.totalQuestions) * 100)
              : 0;

          return (
            <section
              key={row.chapter}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {row.chapterNumber} · {row.totalQuestions} questions ({row.mainCount} Main + {row.practiceCount} Practice)
                    </span>
                    <span>
                      {row.accuracyPercent !== null
                        ? `${row.accuracyPercent}% accuracy`
                        : 'Not attempted'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {row.chapter}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {row.description}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>Coverage: {coveragePct}%</span>
                    <span>
                      {row.attemptedQuestions}/{row.totalQuestions}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                      style={{ width: `${coveragePct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs tabular-nums">
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Mastered</div>
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">
                      {row.masteredCount}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Unattempted</div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      {row.unattemptedQuestions}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Active Wrong</div>
                    <div className="font-bold text-rose-600 dark:text-rose-400">
                      {row.activeWrongCount}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('practice', {
                      practicePreset: {
                        mode: 'all',
                        chapter: row.chapter,
                        title: `${row.chapter} Practice`,
                      },
                    })
                  }
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition"
                >
                  <Play className="w-4 h-4" />
                  <span>Practise Chapter</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('mock_exam', {
                      mockPreset: {
                        examType: 'chapter_mock',
                        chapters: [row.chapter],
                        questionCount: Math.min(25, row.totalQuestions),
                        durationMinutes: Math.min(25, row.totalQuestions),
                        title: `${row.chapter} Chapter Mock`,
                      },
                    })
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition"
                  title="Start a timed mock exam restricted to this chapter"
                >
                  <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Mock</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('qbank')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition"
                  title="Browse questions in Question Bank"
                >
                  <Database className="w-4 h-4" />
                  <span>Q-Bank</span>
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Complete PART-A Mathematics Book Index Reference */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                PART-A Mathematics Book Index (Chapters 1–{MATH_BOOK_INDEX.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {analytics.chapterRows.length} of {MATH_BOOK_INDEX.length} chapters imported so far
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFullIndex((v) => !v)}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
          >
            <span>{showFullIndex ? 'Hide Full Index' : 'View Full Index'}</span>
            {showFullIndex ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {showFullIndex && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {MATH_BOOK_INDEX.map((entry) => {
              const importedRow = entry.chapterId
                ? analytics.chapterRows.find((r) => r.chapter === entry.chapterId)
                : undefined;
              return (
                <div
                  key={entry.indexNumber}
                  className={`rounded-xl border p-3 text-xs flex items-center justify-between gap-2 ${
                    importedRow
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50/70 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`font-semibold truncate ${
                        importedRow
                          ? 'text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {entry.indexNumber}. {entry.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      p.{entry.bookPage}
                      {importedRow ? ` · ${importedRow.totalQuestions} Qs` : ''}
                    </div>
                  </div>

                  {importedRow && entry.chapterId ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('practice', {
                          practicePreset: {
                            mode: 'all',
                            chapter: entry.chapterId,
                            title: `${entry.title} Practice`,
                          },
                        })
                      }
                      className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition"
                    >
                      Practise
                    </button>
                  ) : (
                    <span className="shrink-0 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      Pending PDF
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
