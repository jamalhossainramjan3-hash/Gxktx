import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Database,
  FileSpreadsheet,
  Grid,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { MathView } from '../../types/math';

export const MathDashboardView: React.FC = () => {
  const { analytics, navigateTo, state } = useMath();

  const modules: Array<{
    view: MathView;
    title: string;
    subtitle: string;
    stat: string;
    icon: React.ReactNode;
    onClick?: () => void;
  }> = [
    {
      view: 'qbank',
      title: 'Question Bank',
      subtitle: 'Main PDF banks across all chapters, search & audit',
      stat: `${analytics.pdfMainCount} questions`,
      icon: <Database className="w-5 h-5" />,
    },
    {
      view: 'additional_practice',
      title: 'Additional Practice Sets',
      subtitle: 'Extra chapter practice sets from PDFs',
      stat: `${analytics.pdfPracticeCount} questions`,
      icon: <FileSpreadsheet className="w-5 h-5" />,
    },
    {
      view: 'chapters',
      title: 'Chapters',
      subtitle: analytics.chapterRows.map((c) => c.shortLabel).join(' · '),
      stat: `${analytics.chapterRows.length} chapters`,
      icon: <Grid className="w-5 h-5" />,
    },
    {
      view: 'practice',
      title: 'Practice Mode',
      subtitle: 'Immediate or post-session solution checking',
      stat: `${analytics.unattemptedCount} unattempted`,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      view: 'mock_exam',
      title: 'Mock Examination',
      subtitle: 'Timed exam with negative marking & full review',
      stat: `${state.mockHistory.length} taken`,
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
    {
      view: 'wrong_questions',
      title: 'Wrong Questions & Revision',
      subtitle: 'Spaced review cycle (1d → 3d → 7d → 14d)',
      stat:
        analytics.dueRevisionCount > 0
          ? `${analytics.dueRevisionCount} due now`
          : `${analytics.activeWrongCount} active`,
      icon: <AlertTriangle className="w-5 h-5" />,
    },
    {
      view: 'important',
      title: 'Important Questions',
      subtitle: 'IBA MBA, multi-exam citations & manual stars',
      stat: `${analytics.totalImportantCount} starred/key`,
      icon: <Star className="w-5 h-5" />,
    },
    {
      view: 'ai_generator',
      title: 'AI Question Generator',
      subtitle: 'Generate fresh deduplicated IBA/Bank questions',
      stat: `${analytics.aiGeneratedCount} generated`,
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      view: 'progress',
      title: 'Progress & Analytics',
      subtitle: 'Chapter mastery, mock trend & backup restore',
      stat:
        analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}% accuracy` : 'No stats yet',
      icon: <BarChart3 className="w-5 h-5" />,
    },
  ];

  const resumePractice = () => {
    if (analytics.dueRevisionCount > 0) {
      navigateTo('practice', {
        practicePreset: { mode: 'wrong', title: 'Due Wrong Questions Revision' },
      });
      return;
    }
    if (analytics.unattemptedCount > 0) {
      navigateTo('practice', {
        practicePreset: { mode: 'unattempted', title: 'Unattempted Mathematics Questions' },
      });
      return;
    }
    navigateTo('practice', {
      practicePreset: { mode: 'all', title: 'All Mathematics Questions' },
    });
  };

  return (
    <div className="space-y-6">
      {/* Primary Hero Summary */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Quantitative Preparation · {analytics.chapterRows.length} Book Index Chapters
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Mathematics Workspace
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {analytics.pdfMainCount} numbered PDF bank questions, {analytics.pdfPracticeCount} additional practice questions across {analytics.chapterRows.length} chapters, and {analytics.aiGeneratedCount} AI-generated practice questions stored independently from Vocabulary.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={resumePractice}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition"
            >
              <Play className="w-4 h-4" />
              <span>
                {analytics.dueRevisionCount > 0
                  ? `Review ${analytics.dueRevisionCount} Due Wrong`
                  : analytics.unattemptedCount > 0
                  ? 'Practice Unattempted'
                  : 'Start Practice'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                navigateTo('mock_exam', {
                  mockPreset: {
                    examType: 'full_mock',
                    questionCount: 25,
                    durationMinutes: 25,
                    title: '25-Question Timed Mock',
                  },
                })
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 transition"
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Quick Mock Exam</span>
            </button>
          </div>
        </div>

        {/* 6 Core Numeric Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Total Bank</div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Attempted</div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.attemptedUniqueCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Correct / Wrong</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">
              <span className="text-emerald-600 dark:text-emerald-400">{analytics.totalCorrect}</span>
              <span className="text-slate-400 mx-1">/</span>
              <span className="text-rose-600 dark:text-rose-400">{analytics.totalIncorrect}</span>
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Accuracy</div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Wrong Queue</div>
            <div className="mt-0.5 text-lg font-bold text-amber-600 dark:text-amber-400 tabular-nums">
              {analytics.activeWrongCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Important Done</div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.importantCompletedCount}/{analytics.totalImportantCount}
            </div>
          </div>
        </div>
      </section>

      {/* Module Directory (Accessible on both Mobile and Desktop) */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Study Modules
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {modules.map((mod) => (
            <button
              key={mod.view}
              type="button"
              onClick={() => (mod.onClick ? mod.onClick() : navigateTo(mod.view))}
              className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 transition flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  {mod.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                    {mod.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {mod.subtitle}
                  </p>
                  <div className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {mod.stat}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 mt-1 transition" />
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Split: Topic Coverage Snapshot & Recent Mock Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Chapter Coverage
            </h3>
            <button
              type="button"
              onClick={() => navigateTo('chapters')}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              All Chapters
            </button>
          </div>
          <div className="space-y-3">
            {analytics.chapterRows.map((row) => {
              const pct =
                row.totalQuestions > 0
                  ? Math.round((row.attemptedQuestions / row.totalQuestions) * 100)
                  : 0;
              return (
                <div key={row.chapter} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {row.chapterNumber}: {row.chapter}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                      {row.attemptedQuestions}/{row.totalQuestions}
                      {row.accuracyPercent !== null ? ` · ${row.accuracyPercent}%` : ''}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Recent Mock Examinations
            </h3>
            <button
              type="button"
              onClick={() => navigateTo('mock_exam')}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Exam Center
            </button>
          </div>
          {analytics.recentExams.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No Mathematics mock exams completed yet.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('mock_exam')}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Configure First Mock Exam</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {analytics.recentExams.slice(0, 5).map((ex) => (
                <div
                  key={ex.id}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {ex.title}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {ex.completedAt.slice(0, 10)} · {ex.correctCount}✓ {ex.incorrectCount}✗{' '}
                      {ex.unansweredCount} skipped
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">
                      {ex.totalMarks}/{ex.maxMarks}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {ex.accuracyPercent}% acc
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
