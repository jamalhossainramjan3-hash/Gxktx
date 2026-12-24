import React from 'react';
import { CheckCircle2, Flag, Info, XCircle } from 'lucide-react';
import { StructuredExplanation } from '../types';

interface QuestionExplanationCardProps {
  explanation: StructuredExplanation;
  isCorrect: boolean | null;
  selectedOption?: string;
  targetWordId?: string;
  onInspectWord?: (wordId: string) => void;
  reported?: boolean;
  onReportIssue?: () => void;
}

export const QuestionExplanationCard: React.FC<QuestionExplanationCardProps> = ({
  explanation,
  isCorrect,
  selectedOption,
  targetWordId,
  onInspectWord,
  reported = false,
  onReportIssue,
}) => {
  const containerTone =
    isCorrect === true
      ? 'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-900'
      : isCorrect === false
      ? 'bg-rose-50/85 dark:bg-rose-950/35 border-rose-200 dark:border-rose-900'
      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800';

  const headerTone =
    isCorrect === true
      ? 'text-emerald-800 dark:text-emerald-200'
      : isCorrect === false
      ? 'text-rose-800 dark:text-rose-200'
      : 'text-slate-800 dark:text-slate-200';

  return (
    <div className={`rounded-xl border p-3.5 sm:p-4 text-xs leading-relaxed space-y-2.5 ${containerTone}`}>
      {/* Feedback Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/10">
        <div className={`flex items-center gap-1.5 font-bold ${headerTone}`}>
          {isCorrect === true ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Correct! Well done.</span>
            </>
          ) : isCorrect === false ? (
            <>
              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>
                Not quite &mdash; you picked &ldquo;{selectedOption || 'an incorrect option'}&rdquo;.
              </span>
            </>
          ) : (
            <>
              <Info className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              <span>Question Unanswered &middot; Answer Summary</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {targetWordId && onInspectWord && (
            <button
              type="button"
              onClick={() => onInspectWord(targetWordId)}
              className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/90 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 transition-colors shrink-0"
            >
              <span>Study Word &rarr;</span>
            </button>
          )}
          {onReportIssue && (
            <button
              type="button"
              onClick={onReportIssue}
              disabled={reported}
              title="Mark defective or forced question so it is permanently excluded from future tests"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold border transition ${
                reported
                  ? 'border-amber-300 dark:border-amber-800 bg-amber-100/80 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 cursor-default'
                  : 'border-slate-300/80 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-700 dark:hover:text-rose-300'
              }`}
            >
              <Flag className="w-3 h-3 shrink-0" />
              <span>{reported ? 'Reported & Excluded' : 'Report Issue'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Concise Answer Summary */}
      <div className="space-y-1 text-slate-800 dark:text-slate-200">
        {selectedOption && (
          <div>
            <span className="font-bold text-slate-900 dark:text-slate-100">Selected Answer: </span>
            <span
              className={`font-semibold ${
                isCorrect === true
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-rose-700 dark:text-rose-300'
              }`}
            >
              {selectedOption}
            </span>
          </div>
        )}

        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100">Correct Answer: </span>
          <span className="font-semibold text-emerald-800 dark:text-emerald-300">
            {explanation.correctWord}
          </span>
          {explanation.partOfSpeech && (
            <span className="text-slate-500 dark:text-slate-400"> ({explanation.partOfSpeech})</span>
          )}
        </div>

        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100">English Meaning: </span>
          <span>{explanation.englishMeaning}</span>
        </div>

        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100">Bangla Meaning: </span>
          <span className="font-medium">{explanation.banglaMeaning}</span>
        </div>

        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100">Why it fits: </span>
          <span>{explanation.whyItFits}</span>
        </div>
      </div>

      <div className="pt-1.5 border-t border-black/10 dark:border-white/10 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
        Tap any option (A, B, C, D) above to see why it is or isn&rsquo;t the answer, along with its definition, Bangla meaning, synonyms, antonyms, and example.
      </div>
    </div>
  );
};
