import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Play,
  Sparkles,
} from 'lucide-react';
import { useMath } from '../../context/MathContext';
import { generateMathQuestionsFromServer } from '../../services/mathAiService';
import { MATH_CHAPTERS, MathChapter, MathDifficulty } from '../../types/math';
import { MathQuestionCard } from './MathQuestionCard';

export const MathAiGeneratorView: React.FC = () => {
  const {
    allQuestions,
    generatedQuestions,
    analytics,
    state,
    getQuestionStats,
    addGeneratedQuestions,
    deleteGeneratedQuestion,
    toggleBookmark,
    toggleManualImportant,
    navigateTo,
    askConfirm,
  } = useMath();

  const [chapter, setChapter] = useState<MathChapter | 'Mixed'>('Mixed');
  const [difficulty, setDifficulty] = useState<MathDifficulty | 'mixed'>('mixed');
  const [examStyle, setExamStyle] = useState<'IBA MBA' | 'Bank Recruitment' | 'Competitive Mixed'>(
    'IBA MBA'
  );
  const [count, setCount] = useState<number>(5);
  const [bilingual, setBilingual] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const totalPdfCount = analytics.pdfMainCount + analytics.pdfPracticeCount;

  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);
  const manualImportantSet = useMemo(
    () => new Set(state.manualImportantIds),
    [state.manualImportantIds]
  );

  const handleGenerate = async () => {
    if (loading) return;
    setLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    const res = await generateMathQuestionsFromServer({
      chapter,
      difficulty,
      count,
      examStyle,
      bilingual,
      existingQuestions: allQuestions,
    });

    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.error || 'Could not generate questions right now.');
      return;
    }

    if (res.questions.length === 0) {
      setErrorMsg(
        res.skippedDuplicates > 0
          ? `All ${res.skippedDuplicates} generated candidates matched existing PDF or saved questions and were filtered out. Try another chapter or difficulty.`
          : 'No valid questions were returned. Please try again.'
      );
      return;
    }

    addGeneratedQuestions(res.questions);
    const skippedNote =
      res.skippedDuplicates > 0
        ? ` (${res.skippedDuplicates} duplicate candidates skipped)`
        : '';
    setStatusMsg(
      `Saved ${res.questions.length} verified new question${
        res.questions.length === 1 ? '' : 's'
      } to your Mathematics AI Bank${skippedNote}.`
    );
  };

  return (
    <div className="space-y-5">
      {/* Generator Configuration */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            AI Mathematics Question Generator
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Generate original, calculation-verified quantitative questions modeled on IBA MBA &amp; Bangladesh Bank exams. Every question is checked against all {totalPdfCount} PDF questions and prior AI items to avoid duplicates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Chapter</span>
            <select
              value={chapter}
              onChange={(e) => setChapter(e.target.value as MathChapter | 'Mixed')}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm"
            >
              <option value="Mixed">Mixed Across All Chapters</option>
              {MATH_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.chapterNumber}: {c.id}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Exam Standard</span>
            <select
              value={examStyle}
              onChange={(e) =>
                setExamStyle(
                  e.target.value as 'IBA MBA' | 'Bank Recruitment' | 'Competitive Mixed'
                )
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm"
            >
              <option value="IBA MBA">IBA MBA (5-Option Standard)</option>
              <option value="Bank Recruitment">Bangladesh Bank AD / Officer</option>
              <option value="Competitive Mixed">Competitive Mixed</option>
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Difficulty</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as MathDifficulty | 'mixed')}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm"
            >
              <option value="mixed">Mixed Difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Question Count
            </span>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm tabular-nums"
            >
              <option value={3}>3 Questions</option>
              <option value={5}>5 Questions</option>
              <option value={8}>8 Questions</option>
              <option value={10}>10 Questions</option>
            </select>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={bilingual}
              onChange={(e) => setBilingual(e.target.checked)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span>Include Bangla translation alongside English stem</span>
          </label>

          <button
            type="button"
            disabled={loading}
            onClick={() => void handleGenerate()}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating &amp; Verifying...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate {count} Questions</span>
              </>
            )}
          </button>
        </div>

        {statusMsg && (
          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 p-3.5 text-xs sm:text-sm text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">{errorMsg}</p>
              <p className="text-xs opacity-90">
                All {totalPdfCount} PDF bank questions and your saved AI bank remain available offline.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Saved AI Bank */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Saved AI Mathematics Bank ({generatedQuestions.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Stored separately inside Mathematics offline storage—persists across sessions.
            </p>
          </div>

          {generatedQuestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigateTo('practice', {
                    practicePreset: {
                      mode: 'ai_generated',
                      title: 'AI Generated Mathematics Practice',
                    },
                  })
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Practice AI Bank</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo('mock_exam', {
                    mockPreset: {
                      examType: 'ai_generated',
                      questionCount: Math.min(20, generatedQuestions.length),
                      durationMinutes: Math.min(20, generatedQuestions.length),
                      title: 'AI Generated Math Mock',
                    },
                  })
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>AI Mock Exam</span>
              </button>
            </div>
          )}
        </div>

        {generatedQuestions.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No AI-generated questions saved yet. Use the controls above when online to generate custom IBA or Bank Math questions.
          </div>
        ) : (
          <div className="space-y-4">
            {generatedQuestions.map((q) => (
              <MathQuestionCard
                key={q.id}
                question={q}
                stats={getQuestionStats(q.id)}
                isBookmarked={bookmarkSet.has(q.id)}
                isManualImportant={manualImportantSet.has(q.id)}
                showBangla={state.settings.showBangla}
                onToggleBookmark={() => toggleBookmark(q.id)}
                onToggleImportant={() => toggleManualImportant(q.id)}
                onPracticeHere={() =>
                  navigateTo('practice', {
                    practicePreset: {
                      mode: 'custom_ids',
                      questionIds: generatedQuestions.map((x) => x.id),
                      startAtQuestionId: q.id,
                      title: 'AI Generated Math Practice',
                    },
                  })
                }
                onDeleteGenerated={async () => {
                  const ok = await askConfirm({
                    title: 'Delete AI Question',
                    message: `Remove ${q.originalNumber} from your AI Mathematics bank?`,
                    confirmLabel: 'Delete',
                    tone: 'danger',
                  });
                  if (ok) deleteGeneratedQuestion(q.id);
                }}
                extraMeta={
                  q.verifiedCalculationNote ? (
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                      Verification: {q.verifiedCalculationNote}
                    </p>
                  ) : undefined
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
