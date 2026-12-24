import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Database,
  Flame,
  GraduationCap,
  Layers,
  Settings,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';

export const ToeflDashboardView: React.FC = () => {
  const { analytics, lessons, state, navigateTo, openSubLesson } = useToefl();

  const cards = [
    {
      title: 'Study Notes',
      subtitle: `${lessons.length} Lessons · ${analytics.lessonRows.reduce((s, r) => s + r.subLessons.length, 0)} numbered rules`,
      view: 'study' as const,
      icon: <GraduationCap className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
      tint: 'bg-violet-50 dark:bg-violet-950/60',
    },
    {
      title: 'Practice Mode',
      subtitle: `${analytics.totalQuestions.toLocaleString()} offline MCQs`,
      view: 'practice' as const,
      icon: <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      tint: 'bg-indigo-50 dark:bg-indigo-950/60',
    },
    {
      title: 'Mock Exams',
      subtitle: `${state.ex.length} completed · Mini-Tests & Full`,
      view: 'mock_exam' as const,
      icon: <ClipboardCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tint: 'bg-emerald-50 dark:bg-emerald-950/60',
    },
    {
      title: 'Wrong & Revision',
      subtitle: `${analytics.activeWrongCount} active · ${analytics.dueRevisionCount} due`,
      view: 'wrong_revision' as const,
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      tint: 'bg-amber-50 dark:bg-amber-950/60',
    },
    {
      title: 'Bookmarks',
      subtitle: `${analytics.bookmarkedQuestionsCount} Qs · ${analytics.bookmarkedLessonsCount} rules`,
      view: 'bookmarks' as const,
      icon: <Bookmark className="w-5 h-5 text-pink-600 dark:text-pink-400" />,
      tint: 'bg-pink-50 dark:bg-pink-950/60',
    },
    {
      title: 'Flashcards',
      subtitle: 'Quick rule & example review',
      view: 'flashcards' as const,
      icon: <Layers className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      tint: 'bg-sky-50 dark:bg-sky-950/60',
    },
    {
      title: 'Progress & Audit',
      subtitle: 'Mastery stats & bank audit',
      view: 'progress' as const,
      icon: <BarChart3 className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      tint: 'bg-teal-50 dark:bg-teal-950/60',
    },
    {
      title: 'Settings & Backup',
      subtitle: 'Exam defaults, JSON & reset',
      view: 'settings' as const,
      icon: <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />,
      tint: 'bg-slate-100 dark:bg-slate-800',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Header Card */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-700 via-violet-800 to-purple-900 text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-200">
              Cliffs TOEFL Grammar · 100% Offline
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Structure & Written Expression Mastery
            </h2>
            <p className="text-sm text-violet-100/90 max-w-2xl">
              Master Lessons 3–20 with concise rule breakdowns, {analytics.totalQuestions.toLocaleString()} verified questions, timed Mini-Tests, and 1/3/7/14-day spaced mistake revision.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('practice', { practicePreset: { scope: 'unseen', count: state.cfg.defaultPracticeCount } })}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-violet-900 font-bold text-sm hover:bg-violet-50 transition"
            >
              <span>Quick Practice</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {analytics.dueRevisionCount > 0 && (
              <button
                type="button"
                onClick={() => navigateTo('wrong_revision')}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 transition tabular-nums"
              >
                <span>Revise {analytics.dueRevisionCount} Due</span>
              </button>
            )}
          </div>
        </div>

        {/* Key Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-violet-200">
              Solved
            </div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-0.5">
              {analytics.attemptedUniqueCount.toLocaleString()}
              <span className="text-xs font-medium text-violet-200">
                {' '}
                / {analytics.totalQuestions.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-violet-200">
              Accuracy
            </div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-0.5">
              {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—'}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-violet-200">
              Today
            </div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-0.5">
              {analytics.todayAttempted} Qs
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-violet-200 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Streak
            </div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-0.5">
              {analytics.streakDays}d
            </div>
          </div>
        </div>
      </section>

      {/* Primary Workspace Tiles */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={() => navigateTo(card.view)}
            className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-violet-300 dark:hover:border-violet-700 hover:shadow-md transition flex items-start gap-3.5"
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.tint}`}>
              {card.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                {card.subtitle}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* Weakest Sub-Lessons + Audit Quick Entry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Sub-Lessons Needing Attention
            </h3>
            <button
              type="button"
              onClick={() => navigateTo('progress')}
              className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
            >
              View all mastery
            </button>
          </div>

          {analytics.weakestSubLessons.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
              Start any Study lesson, Practice drill, or Mini-Test to see your weakest grammar rules here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {analytics.weakestSubLessons.slice(0, 6).map((sub) => (
                <div
                  key={sub.subLessonId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => openSubLesson(sub.subLessonId)}
                    className="text-left min-w-0 flex-1"
                  >
                    <div className="text-xs font-bold text-violet-700 dark:text-violet-300 tabular-nums">
                      {sub.code}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {sub.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {sub.accuracyPercent !== null ? `${sub.accuracyPercent}% acc` : 'No attempts'} · {sub.wrongActiveCount} active wrong
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('practice', {
                        practicePreset: {
                          subLessonId: sub.subLessonId,
                          lessonId: sub.lessonId,
                          count: 15,
                          title: `${sub.code} ${sub.title}`,
                        },
                      })
                    }
                    className="min-h-[36px] px-2.5 py-1 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-xs font-bold hover:bg-violet-100 dark:hover:bg-violet-900/60 transition shrink-0"
                  >
                    Drill
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300">
              <Database className="w-4 h-4" />
              <h3 className="text-sm font-bold">Offline Question Bank</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Currently loaded with <strong>{analytics.totalQuestions.toLocaleString()}</strong> verified original Cliffs TOEFL questions across Lessons 3–20 and Mini-Tests 1 &amp; 2 (0 duplicates). Scale permanently toward <strong>3,000+</strong> using the two-stage Generator &amp; Validator.
            </p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => navigateTo('generator')}
              className="min-h-[44px] w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition"
            >
              Generate &amp; Validate More (3,000+ Target)
            </button>
            <button
              type="button"
              onClick={() => navigateTo('qbank_audit')}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 transition"
            >
              Inspect Question Bank &amp; Audit
            </button>
            <button
              type="button"
              onClick={() => navigateTo('mock_exam', { mockPreset: { mode: 'mini1' } })}
              className="min-h-[44px] w-full rounded-xl border border-violet-200 dark:border-violet-800 hover:bg-violet-50 dark:hover:bg-violet-950/40 text-violet-700 dark:text-violet-300 text-xs font-bold transition"
            >
              Launch Mini-Test 1 (L3–L14)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
