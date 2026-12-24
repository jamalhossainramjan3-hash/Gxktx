import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';

export const ToeflProgressView: React.FC = () => {
  const { analytics, auditSummary, activeView, navigateTo, openSubLesson } = useToefl();
  const [subView, setSubView] = useState<'analytics' | 'audit'>(
    activeView === 'qbank_audit' ? 'audit' : 'analytics'
  );
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  const maxDaily = Math.max(
    1,
    ...analytics.recentDailyActivity.map((d) => d.n)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Sub-navigation between Analytics & Question Bank Audit */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubView('analytics')}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition ${
              subView === 'analytics'
                ? 'bg-violet-600 border-violet-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Mastery & Analytics</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView('audit')}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition ${
              subView === 'audit'
                ? 'bg-violet-600 border-violet-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Question Bank Audit</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('wrong_revision')}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold tabular-nums"
        >
          {analytics.dueRevisionCount} Due for Revision
        </button>
      </div>

      {subView === 'audit' ? (
        <div className="space-y-5">
          {/* Verification Banner */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    TOEFL Offline Question Bank Audit
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verifies coverage across all 18 lessons (3–20), 91 numbered sub-lessons, and Mini-Tests 1 & 2.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold">
                {auditSummary.subLessonsBelowTarget.length === 0 &&
                auditSummary.duplicatePromptsCount === 0 &&
                auditSummary.missingAnswerCount === 0 &&
                auditSummary.missingExplanationCount === 0
                  ? 'ALL CHECKS PASSED'
                  : 'NEEDS REVIEW'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
                <div className="text-[11px] text-slate-500">Total Qs</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.totalQuestions.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
                <div className="text-[11px] text-slate-500">Lessons / Subtopics</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.lessonCount} / {auditSummary.subLessonCount}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Easy</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.difficultyCounts.Easy.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-3">
                <div className="text-[11px] text-amber-700 dark:text-amber-300">Medium</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.difficultyCounts.Medium.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3">
                <div className="text-[11px] text-rose-700 dark:text-rose-300">Hard</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.difficultyCounts.Hard.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/30 p-3">
                <div className="text-[11px] text-violet-700 dark:text-violet-300">MT1 + MT2</div>
                <div className="text-base font-extrabold tabular-nums">
                  {auditSummary.miniTest1Count + auditSummary.miniTest2Count}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
                <span>Duplicate Prompts</span>
                <strong className="tabular-nums">{auditSummary.duplicatePromptsCount}</strong>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
                <span>Missing Answers</span>
                <strong className="tabular-nums">{auditSummary.missingAnswerCount}</strong>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
                <span>Missing Explanations</span>
                <strong className="tabular-nums">{auditSummary.missingExplanationCount}</strong>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
                <span>Subtopics &lt; 30 Qs</span>
                <strong className="tabular-nums">
                  {auditSummary.subLessonsBelowTarget.length}
                </strong>
              </div>
            </div>
          </section>

          {/* Per-Lesson Distribution Table */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Per-Lesson Difficulty Breakdown (Lessons 3–20)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">Lesson</th>
                    <th className="px-3 py-2.5 font-bold text-right">Sub-Lessons</th>
                    <th className="px-3 py-2.5 font-bold text-right">Easy</th>
                    <th className="px-3 py-2.5 font-bold text-right">Medium</th>
                    <th className="px-3 py-2.5 font-bold text-right">Hard</th>
                    <th className="px-4 py-2.5 font-bold text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                  {auditSummary.perLessonCounts.map((row) => (
                    <tr key={row.lessonNumber} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-semibold">
                        L{row.lessonNumber}: {row.title}
                      </td>
                      <td className="px-3 py-2.5 text-right">{row.subCount}</td>
                      <td className="px-3 py-2.5 text-right">{row.easy}</td>
                      <td className="px-3 py-2.5 text-right">{row.medium}</td>
                      <td className="px-3 py-2.5 text-right">{row.hard}</td>
                      <td className="px-4 py-2.5 text-right font-bold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Top KPI Row */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                label: 'Unique Solved',
                val: `${analytics.attemptedUniqueCount} / ${analytics.totalQuestions}`,
              },
              {
                label: 'Overall Accuracy',
                val: analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—',
              },
              {
                label: 'Practice Acc.',
                val: analytics.practiceAccuracy !== null ? `${analytics.practiceAccuracy}%` : '—',
              },
              {
                label: 'Mock Acc.',
                val: analytics.mockAccuracy !== null ? `${analytics.mockAccuracy}%` : '—',
              },
              {
                label: 'Active Wrong',
                val: String(analytics.activeWrongCount),
              },
              {
                label: 'Study Streak',
                val: `${analytics.streakDays}d`,
                icon: <Flame className="w-3.5 h-3.5 text-amber-500 inline mr-1" />,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {kpi.icon}
                  {kpi.val}
                </div>
              </div>
            ))}
          </section>

          {/* 14-Day Activity Chart */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              14-Day Study Activity
            </h3>
            <div className="grid grid-cols-14 gap-1.5 items-end h-28 pt-2">
              {analytics.recentDailyActivity.map((day) => {
                const heightPct = day.n > 0 ? Math.max(12, Math.round((day.n / maxDaily) * 100)) : 4;
                return (
                  <div
                    key={day.date}
                    className="flex flex-col items-center justify-end h-full gap-1"
                    title={`${day.date}: ${day.n} attempted (${day.acc}% acc)`}
                  >
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        day.n > 0
                          ? 'bg-violet-600 dark:bg-violet-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      {day.date.slice(8)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Lesson & Sub-Lesson Mastery Accordion */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Lesson & Numbered Sub-Lesson Mastery (Lessons 3–20)
            </h3>
            <div className="space-y-2">
              {analytics.lessonRows.map((lRow) => {
                const isOpen = expandedLessonId === lRow.lessonId;
                return (
                  <div
                    key={lRow.lessonId}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedLessonId(isOpen ? null : lRow.lessonId)
                      }
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                          Lesson {lRow.lessonNumber}: {lRow.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          Solved {lRow.attemptedCount}/{lRow.totalQuestions} · Mastery{' '}
                          {lRow.masteryPercent}%
                          {lRow.accuracyPercent !== null ? ` · Acc ${lRow.accuracyPercent}%` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {lRow.wrongActiveCount > 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold tabular-nums">
                            <AlertTriangle className="w-3 h-3" />
                            {lRow.wrongActiveCount}
                          </span>
                        )}
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {lRow.subLessons.map((sub) => (
                          <button
                            key={sub.subLessonId}
                            type="button"
                            onClick={() => openSubLesson(sub.subLessonId)}
                            className="text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 hover:border-violet-400 transition flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-violet-700 dark:text-violet-300 tabular-nums">
                                {sub.code}
                              </div>
                              <div className="text-xs sm:text-sm font-semibold truncate">
                                {sub.title}
                              </div>
                            </div>
                            <div className="text-right text-xs tabular-nums shrink-0">
                              <div className="font-bold">
                                {sub.attemptedCount}/{sub.totalQuestions}
                              </div>
                              <div className="text-slate-500">
                                {sub.accuracyPercent !== null ? `${sub.accuracyPercent}%` : '—'}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Mock Trend */}
          {analytics.recentMocks.length > 0 && (
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Recent Mock Exam Performance
              </h3>
              <div className="space-y-2">
                {analytics.recentMocks.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <div>
                      <span className="font-bold">{ex.t}</span>
                      <span className="text-slate-500 ml-2">
                        {new Date(ex.d).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-bold tabular-nums text-violet-700 dark:text-violet-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>
                        {ex.c}/{ex.n} ({ex.acc}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
