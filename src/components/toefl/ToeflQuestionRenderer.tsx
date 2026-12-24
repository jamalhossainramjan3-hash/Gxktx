import React from 'react';
import { Bookmark, CheckCircle2, XCircle } from 'lucide-react';
import { ToeflQuestion } from '../../types/toefl';

interface ToeflSentenceDisplayProps {
  question: ToeflQuestion;
  selectedIndex?: number | null;
  showAnswer?: boolean;
  onSelectSegment?: (idx: number) => void;
  disabled?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

/**
 * Renders TOEFL Written Expression inline [A|phrase]...[D|phrase] with authentic underline + (A)/(B)/(C)/(D) tags,
 * or standard clean stem for Sentence Completion / Select the sentence / Gap fill.
 */
export const ToeflSentenceDisplay: React.FC<ToeflSentenceDisplayProps> = ({
  question,
  selectedIndex = null,
  showAnswer = false,
  onSelectSegment,
  disabled = false,
}) => {
  if (!question.weMarkup) {
    return (
      <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
        {question.prompt}
      </p>
    );
  }

  const parts: React.ReactNode[] = [];
  const regex = /\[([A-D])\|([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = regex.exec(question.weMarkup)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`txt-${keyCounter++}`}>
          {question.weMarkup.slice(lastIndex, match.index)}
        </span>
      );
    }

    const letter = match[1] as 'A' | 'B' | 'C' | 'D';
    const text = match[2];
    const segIdx = OPTION_LETTERS.indexOf(letter);
    const isCorrectSeg = segIdx === question.correctIndex;
    const isSelectedSeg = segIdx === selectedIndex;

    let segClass =
      'underline decoration-2 underline-offset-4 px-1 py-0.5 rounded transition inline-flex items-baseline gap-1 ';
    if (showAnswer) {
      if (isCorrectSeg) {
        segClass +=
          'bg-emerald-100/90 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 decoration-emerald-600 font-semibold';
      } else if (isSelectedSeg && !isCorrectSeg) {
        segClass +=
          'bg-rose-100/90 dark:bg-rose-950/80 text-rose-900 dark:text-rose-200 decoration-rose-600 font-semibold';
      } else {
        segClass += 'decoration-slate-500 dark:decoration-slate-400';
      }
    } else if (isSelectedSeg) {
      segClass +=
        'bg-violet-100 dark:bg-violet-950/80 text-violet-900 dark:text-violet-100 decoration-violet-600 font-semibold';
    } else if (!disabled && onSelectSegment) {
      segClass +=
        'decoration-violet-500/70 hover:bg-violet-50 dark:hover:bg-violet-950/40 cursor-pointer';
    } else {
      segClass += 'decoration-slate-500 dark:decoration-slate-400';
    }

    parts.push(
      <button
        key={`seg-${keyCounter++}`}
        type="button"
        disabled={disabled || !onSelectSegment}
        onClick={() => onSelectSegment?.(segIdx)}
        className={segClass}
      >
        <span>{text}</span>
        <span className="no-underline text-[11px] font-bold px-1 py-0.2 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          {letter}
        </span>
      </button>
    );

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < question.weMarkup.length) {
    parts.push(
      <span key={`txt-${keyCounter++}`}>
        {question.weMarkup.slice(lastIndex)}
      </span>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {question.prompt}
      </p>
      <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-loose">
        {parts}
      </p>
    </div>
  );
};

interface ToeflQuestionCardProps {
  question: ToeflQuestion;
  questionIndexLabel: string;
  selectedIndex: number | null;
  showAnswer: boolean;
  isBookmarked: boolean;
  onSelectOption: (idx: number) => void;
  onToggleBookmark: () => void;
  disabled?: boolean;
  /** Strictly false during active Practice & Mock Exam so NO topic/lesson hint leaks before answering */
  hideTopicHints?: boolean;
  isFlagged?: boolean;
  onToggleFlag?: () => void;
}

export const ToeflQuestionCard: React.FC<ToeflQuestionCardProps> = ({
  question,
  questionIndexLabel,
  selectedIndex,
  showAnswer,
  isBookmarked,
  onSelectOption,
  onToggleBookmark,
  disabled = false,
  hideTopicHints = true,
  isFlagged = false,
  onToggleFlag,
}) => {
  const isCorrect = selectedIndex !== null && selectedIndex === question.correctIndex;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Minimal header — strictly zero topic/lesson/rule hint while answering */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/40">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 tabular-nums">
            {questionIndexLabel}
          </span>
          {!hideTopicHints && (
            <span className="text-xs font-medium text-violet-700 dark:text-violet-300 truncate">
              {question.subLessonCode} {question.subtopic}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`min-h-[36px] px-2.5 py-1 rounded-xl text-xs font-semibold border transition ${
                isFlagged
                  ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isFlagged ? 'Flagged' : 'Flag'}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border transition ${
              isBookmarked
                ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Stem */}
      <div className="p-4 sm:p-5 space-y-4">
        <ToeflSentenceDisplay
          question={question}
          selectedIndex={selectedIndex}
          showAnswer={showAnswer}
          onSelectSegment={disabled || showAnswer ? undefined : onSelectOption}
          disabled={disabled || showAnswer}
        />

        {/* Options A-D */}
        <div className="grid grid-cols-1 gap-2.5">
          {question.options.map((opt, idx) => {
            const letter = OPTION_LETTERS[idx];
            const isSelected = selectedIndex === idx;
            const isRightOption = idx === question.correctIndex;

            let btnStyle =
              'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-violet-300 dark:hover:border-violet-700 hover:bg-violet-50/40 dark:hover:bg-violet-950/20 text-slate-800 dark:text-slate-100';

            if (showAnswer) {
              if (isRightOption) {
                btnStyle =
                  'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100';
              } else if (isSelected && !isRightOption) {
                btnStyle =
                  'border-rose-500 bg-rose-50/90 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
              } else {
                btnStyle =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400';
              }
            } else if (isSelected) {
              btnStyle =
                'border-violet-600 bg-violet-50 dark:bg-violet-950/60 text-violet-950 dark:text-violet-100 ring-1 ring-violet-500/40';
            }

            return (
              <button
                key={`${question.id}-opt-${idx}`}
                type="button"
                disabled={disabled || showAnswer}
                onClick={() => onSelectOption(idx)}
                className={`min-h-[48px] w-full text-left px-3.5 py-3 rounded-xl border transition flex items-start gap-3 ${btnStyle}`}
              >
                <span
                  className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border ${
                    showAnswer && isRightOption
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : showAnswer && isSelected && !isRightOption
                      ? 'bg-rose-600 text-white border-rose-600'
                      : isSelected
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {letter}
                </span>
                <span className="flex-1 text-sm sm:text-base leading-snug pt-0.5">
                  {opt}
                </span>
                {showAnswer && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {showAnswer && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Post-answer feedback: Complete Corrected Sentence + concise explanation */}
        {showAnswer && (
          <div
            className={`rounded-xl border p-4 space-y-2.5 ${
              isCorrect
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className={`text-xs font-bold uppercase tracking-wide ${
                  isCorrect
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {selectedIndex === null
                  ? `Unanswered — Correct option: (${OPTION_LETTERS[question.correctIndex]})`
                  : isCorrect
                  ? 'Correct'
                  : `Incorrect — Correct option: (${OPTION_LETTERS[question.correctIndex]})`}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {question.subLessonCode} {question.subtopic} · {question.difficulty}
              </span>
            </div>

            <div className="rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Complete Corrected Sentence
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                {question.correctSentence}
              </p>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {question.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
