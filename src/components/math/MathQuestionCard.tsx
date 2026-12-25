import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Play,
  Star,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  extractExamYearLabel,
  formatOptionLetter,
  splitSolutionSteps,
} from '../../utils/mathFormat';
import { MathQuestion, MathQuestionStats } from '../../types/math';

interface MathQuestionCardProps {
  question: MathQuestion;
  stats?: MathQuestionStats;
  isBookmarked: boolean;
  isManualImportant: boolean;
  showBangla: boolean;
  defaultShowSolution?: boolean;
  reasons?: string[];
  onToggleBookmark: () => void;
  onToggleImportant: () => void;
  onPracticeHere?: () => void;
  onDeleteGenerated?: () => void;
  extraMeta?: React.ReactNode;
}

const MathQuestionCardBase: React.FC<MathQuestionCardProps> = ({
  question,
  stats,
  isBookmarked,
  isManualImportant,
  showBangla,
  defaultShowSolution = false,
  reasons = [],
  onToggleBookmark,
  onToggleImportant,
  onPracticeHere,
  onDeleteGenerated,
  extraMeta,
}) => {
  const [showSolution, setShowSolution] = useState(defaultShowSolution);
  const steps = useMemo(
    () => (showSolution ? splitSolutionSteps(question.explanation) : []),
    [showSolution, question.explanation]
  );
  const hasEnglish = Boolean(question.questionEn && question.questionEn.trim().length > 0);
  const hasBangla = Boolean(question.questionBn && question.questionBn.trim().length > 0);
  const examYear = question.examYear || extractExamYearLabel(question.examReference);
  const collectionLabel =
    question.source === 'pdf_main'
      ? 'Main Bank'
      : question.source === 'pdf_practice'
      ? 'Additional Practice'
      : 'AI Generated';

  return (
    <article className="iba-cv-card rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
      {/* Header Row: Unboxed clean metadata + Action icons */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums inline-flex items-center gap-1">
              {question.originalNumber}
              {question.hasStarMark && (
                <Star
                  className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-current shrink-0"
                  aria-label="Starred in source PDF"
                />
              )}
            </span>
            {examYear && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                  {examYear}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{collectionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-emerald-700 dark:text-emerald-400">
              {question.chapter}
            </span>
            {question.questionType && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-600 dark:text-slate-300">{question.questionType}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="capitalize">{question.difficulty}</span>
            {stats && stats.attemptedCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-slate-700 dark:text-slate-300">
                  {stats.correctCount}/{stats.attemptedCount} correct
                </span>
              </>
            )}
          </div>
          {question.examReference && (
            <p className="text-xs text-slate-500 dark:text-slate-400 break-words leading-snug">
              {question.examReference}
            </p>
          )}
          {extraMeta}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onPracticeHere && (
            <button
              type="button"
              onClick={onPracticeHere}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition"
              title="Practice starting from this question"
              aria-label="Practice this question"
            >
              <Play className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleImportant}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
              isManualImportant
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={isManualImportant ? 'Remove from Important' : 'Mark as Important'}
            aria-label={isManualImportant ? 'Remove from Important' : 'Mark as Important'}
          >
            <Star className={`w-4 h-4 ${isManualImportant ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
              isBookmarked
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
            aria-label={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
          {onDeleteGenerated && (
            <button
              type="button"
              onClick={onDeleteGenerated}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              title="Delete AI question"
              aria-label="Delete AI question"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Verifiable Important Reasons */}
      {reasons.length > 0 && (
        <div className="text-xs text-amber-700 dark:text-amber-400 font-medium">
          Important criteria: {reasons.join(' · ')}
        </div>
      )}

      {/* Bilingual Question Stems */}
      <div className="space-y-2">
        {hasEnglish && (
          <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
            {question.questionEn}
          </p>
        )}
        {hasBangla && (showBangla || !hasEnglish) && (
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {question.questionBn}
          </p>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.options.map((opt, idx) => {
          const isCorrect = question.correctIndex === idx;
          const wasLastSelectedWrong =
            stats &&
            stats.lastSelectedIndex === idx &&
            question.correctIndex !== null &&
            stats.lastSelectedIndex !== question.correctIndex;
          return (
            <div
              key={`${question.id}-opt-${idx}`}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-sm ${
                showSolution && isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 font-semibold'
                  : wasLastSelectedWrong && showSolution
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                  : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="flex items-baseline gap-2 min-w-0">
                <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
                  ({formatOptionLetter(idx)})
                </span>
                <span className="break-words">{opt}</span>
              </div>
              {showSolution && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              {showSolution && wasLastSelectedWrong && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {/* Source Audit Warning if Applicable */}
      {(question.hasMissingOptionInSource || question.sourceAuditNote) && (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 px-3 py-2.5 text-xs text-amber-800 dark:text-amber-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            {question.hasMissingOptionInSource && (
              <p className="font-semibold">
                Source Audit: Printed PDF options omit the true numerical answer ({question.correctAnswerNote}).
              </p>
            )}
            {question.sourceAuditNote && <p>{question.sourceAuditNote}</p>}
          </div>
        </div>
      )}

      {/* Footer: Solution Toggle */}
      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition"
        >
          {showSolution ? (
            <>
              <ChevronUp className="w-4 h-4" />
              <span>Hide Answer &amp; Solution</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              <span>View Answer &amp; Solution</span>
            </>
          )}
        </button>

        {question.missingExplicitAnswerLineInSource && (
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {question.correctIndex === null
              ? 'Source option or stem requires audit'
              : 'Answer verified from PDF solution text'}
          </span>
        )}
      </div>

      {showSolution && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span>Answer: {question.correctAnswerNote}</span>
            {question.duplicateGroup && (
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                Source duplicate cluster: {question.duplicateGroup}
              </span>
            )}
          </div>
          {steps.length > 0 ? (
            <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
              {steps.map((step, i) => (
                <li key={i} className="break-words">
                  {step}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {question.explanation}
            </p>
          )}
        </div>
      )}
    </article>
  );
};

export const MathQuestionCard = React.memo(MathQuestionCardBase);
