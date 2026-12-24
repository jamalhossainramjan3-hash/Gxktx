import React, { useRef, useState } from 'react';
import {
  Download,
  Play,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';

export const MathProgressView: React.FC = () => {
  const {
    analytics,
    state,
    exportBackup,
    importBackup,
    resetProgress,
    navigateTo,
    setActiveMockAttemptId,
    askConfirm,
    showNotice,
  } = useMath();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  const handleExport = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mathematics-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('Mathematics backup downloaded.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const res = importBackup(text);
    if (res.ok) {
      setBackupNotice('Mathematics backup restored successfully.');
    } else {
      await showNotice('Import Failed', res.error || 'Could not restore Mathematics backup.');
    }
  };

  const handleReset = async () => {
    const ok = await askConfirm({
      title: 'Reset Mathematics Progress?',
      message:
        'This clears all Mathematics attempts, mock exam scores, wrong-revision queues, and bookmarks. Your Vocabulary progress and saved AI questions will NOT be affected.',
      confirmLabel: 'Reset Mathematics Progress',
      tone: 'danger',
    });
    if (ok) {
      resetProgress();
      setBackupNotice('Mathematics progress reset to clean state.');
    }
  };

  // SVG chart coordinates for Exam Trend
  const trend = analytics.examTrend;
  const chartWidth = 560;
  const chartHeight = 160;
  const padX = 28;
  const padY = 18;
  const plotW = chartWidth - padX * 2;
  const plotH = chartHeight - padY * 2;

  const accuracyPoints = trend
    .map((pt, idx) => {
      const x =
        trend.length === 1 ? padX + plotW / 2 : padX + (idx / (trend.length - 1)) * plotW;
      const y = padY + plotH - (Math.min(100, Math.max(0, pt.accuracyPercent)) / 100) * plotH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      {/* KPI Summary Grid */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            Mathematics Performance &amp; Analytics
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Tracked independently of Vocabulary across {analytics.totalQuestions} total questions.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Attempted</div>
            <div className="mt-0.5 text-lg font-bold">
              {analytics.attemptedUniqueCount}/{analytics.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Total Tries</div>
            <div className="mt-0.5 text-lg font-bold">{analytics.totalAttempts}</div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</div>
            <div className="mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
              {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Mock Avg Score</div>
            <div className="mt-0.5 text-lg font-bold">
              {analytics.avgExamScorePercent !== null ? `${analytics.avgExamScorePercent}%` : '—'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Wrong Active / Mastered</div>
            <div className="mt-0.5 text-lg font-bold">
              {analytics.activeWrongCount} / {analytics.graduatedWrongCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Important Done</div>
            <div className="mt-0.5 text-lg font-bold">
              {analytics.importantCompletedCount}/{analytics.totalImportantCount}
            </div>
          </div>
        </div>
      </section>

      {/* Mock Accuracy Trend Chart */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Mock Examination Accuracy Trend (Recent 10)
          </h3>
          {analytics.avgExamAccuracy !== null && (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              Avg Accuracy: {analytics.avgExamAccuracy}%
            </span>
          )}
        </div>

        {trend.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Complete a Mathematics Mock Exam to populate your accuracy trend curve.
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full max-w-2xl h-44 text-slate-400 dark:text-slate-600"
              role="img"
              aria-label="Mock examination accuracy trend chart"
            >
              {[0, 50, 100].map((pct) => {
                const y = padY + plotH - (pct / 100) * plotH;
                return (
                  <g key={pct}>
                    <line
                      x1={padX}
                      x2={padX + plotW}
                      y1={y}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.25"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={4}
                      y={y + 4}
                      fontSize="10"
                      fill="currentColor"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {trend.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={accuracyPoints}
                />
              )}

              {trend.map((pt, idx) => {
                const x =
                  trend.length === 1
                    ? padX + plotW / 2
                    : padX + (idx / (trend.length - 1)) * plotW;
                const y =
                  padY +
                  plotH -
                  (Math.min(100, Math.max(0, pt.accuracyPercent)) / 100) * plotH;
                return (
                  <g key={pt.id}>
                    <circle cx={x} cy={y} r="4" fill="#059669" />
                    <text
                      x={x}
                      y={chartHeight - 2}
                      textAnchor="middle"
                      fontSize="10"
                      fill="currentColor"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </section>

      {/* Chapter Accuracy & Most Missed Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Chapter Accuracy &amp; Mastery
          </h3>
          <div className="space-y-3">
            {analytics.chapterRows.map((row) => {
              const barPct = row.accuracyPercent ?? 0;
              return (
                <div key={row.chapter} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {row.chapterNumber}: {row.chapter}
                    </span>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">
                        {row.attemptedQuestions}/{row.totalQuestions}
                      </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {row.accuracyPercent !== null ? `${row.accuracyPercent}%` : '—'}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          {/* Chapter Performance & Quick Practice */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Chapter Performance &amp; Quick Practice
            </h3>
            {analytics.mostDifficultChapters.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Attempt questions across chapters to identify weak areas.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {analytics.mostDifficultChapters.map((c) => (
                  <div
                    key={c.chapter}
                    className="py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {c.chapterNumber}: {c.chapter}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {c.accuracyPercent}% accuracy · {c.incorrectAttempts} mistakes
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('practice', {
                          practicePreset: {
                            mode: 'all',
                            chapter: c.chapter,
                            title: `${c.chapter} Practice`,
                          },
                        })
                      }
                      className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0"
                    >
                      <Play className="w-3 h-3" />
                      <span>Practice</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Most Missed Questions */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Most Missed Questions
            </h3>
            {analytics.mostMissedQuestions.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No repeated wrong questions recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {analytics.mostMissedQuestions.slice(0, 5).map((item) => (
                  <div
                    key={item.question.id}
                    className="py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.question.originalNumber} · {item.question.chapter}
                        {item.question.examYear ? ` · ${item.question.examYear}` : ''}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 truncate">
                        {item.question.questionEn || item.question.questionBn}
                      </div>
                    </div>
                    <span className="font-bold text-rose-600 dark:text-rose-400 tabular-nums shrink-0">
                      {item.wrongCount}× wrong
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Exam History Table */}
      {state.mockHistory.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Completed Mock Examinations ({state.mockHistory.length})
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {state.mockHistory.slice(0, 10).map((ex) => (
              <div
                key={ex.id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {ex.title}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {ex.completedAt.slice(0, 16).replace('T', ' ')} · {ex.correctCount}✓{' '}
                    {ex.incorrectCount}✗ {ex.unansweredCount} skipped
                  </div>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {ex.totalMarks}/{ex.maxMarks} ({ex.accuracyPercent}%)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMockAttemptId(ex.id);
                      navigateTo('mock_exam');
                    }}
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Independent Mathematics Backup & Reset */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Mathematics Offline Backup &amp; Data
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Mathematics progress, mock exams, bookmarks, wrong-revision queues, and AI questions are stored separately from Vocabulary.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
          >
            <Download className="w-4 h-4" />
            <span>Export Math Backup</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition"
          >
            <Upload className="w-4 h-4" />
            <span>Restore Math Backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleImportFile(e)}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => void handleReset()}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Math Progress</span>
          </button>
        </div>

        {backupNotice && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {backupNotice}
          </p>
        )}
      </section>
    </div>
  );
};
