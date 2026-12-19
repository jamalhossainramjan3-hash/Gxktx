import { useState } from 'react';
import {
  Star,
  BookOpen,
  Sparkles,
  Flag,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  FileSearch,
  Check,
  X,
} from 'lucide-react';
import type { BankQuestion, QuestionStat } from '../../types/bank';
import { findCorrectOption, isOptionCorrect, toBengaliDigits } from '../../lib/localStore';

interface QuestionCardProps {
  question: BankQuestion;
  indexLabel?: string;
  isStarred: boolean;
  isDifficult: boolean;
  isMastered: boolean;
  stat?: QuestionStat;
  defaultShowAnswer?: boolean;
  interactive?: boolean;
  selectedOption?: string;
  onSelectOption?: (option: string) => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onEdit?: (q: BankQuestion) => void;
  onVerifyPdf?: (pdfPage: number, part?: 1 | 2) => void;
  onOpenChapter?: (chapterId: string) => void;
}

export function QuestionCard({
  question,
  indexLabel,
  isStarred,
  isDifficult,
  isMastered,
  stat,
  defaultShowAnswer = false,
  interactive = false,
  selectedOption,
  onSelectOption,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onEdit,
  onVerifyPdf,
  onOpenChapter,
}: QuestionCardProps) {
  const [revealed, setRevealed] = useState(defaultShowAnswer);
  const showAnswer = defaultShowAnswer || revealed || (interactive && Boolean(selectedOption));
  const matchedCorrect = findCorrectOption(question.options, question.correctAnswer);
  const hasOriginalExp =
    question.originalExplanation &&
    question.originalExplanation !== 'Explanation not available';

  return (
    <article className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-5 transition-colors">
      {/* Top quiet metadata row + Star ★ action */}
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="min-w-0 flex-1">
          <div className="text-xs text-stone-500 dark:text-stone-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-relaxed">
            {indexLabel && (
              <span className="font-mono font-semibold text-stone-700 dark:text-stone-200 tabular-nums">
                {indexLabel}
              </span>
            )}
            {indexLabel && <span>·</span>}
            {onOpenChapter ? (
              <button
                type="button"
                onClick={() => onOpenChapter(question.chapterId)}
                className="font-medium text-emerald-800 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                {question.writerName || question.chapterName}
              </button>
            ) : (
              <span className="font-medium text-emerald-800 dark:text-emerald-400">
                {question.writerName || question.chapterName}
              </span>
            )}
            {question.subtopic && (
              <>
                <span>·</span>
                <span>{question.subtopic}</span>
              </>
            )}
            {question.examNameYear && (
              <>
                <span>·</span>
                <span className="text-stone-800 dark:text-stone-200 font-medium">
                  {question.examNameYear}
                </span>
              </>
            )}
          </div>
          <div className="text-[11px] text-stone-400 dark:text-stone-500 mt-0.5 tabular-nums flex flex-wrap items-center gap-x-1.5">
            {question.isAiGenerated && (
              <>
                <span className="text-sky-700 dark:text-sky-400 font-medium">AI গুরুত্বপূর্ণ</span>
                <span>·</span>
              </>
            )}
            {question.priorityTier && (
              <>
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  {question.priorityTier === 1
                    ? '১ম অগ্রাধিকার'
                    : question.priorityTier === 2
                      ? '২য় অগ্রাধিকার'
                      : '৩য় অগ্রাধিকার'}
                </span>
                <span>·</span>
              </>
            )}
            {question.pdfPage > 0 && (
              <span>PDF পৃ. {toBengaliDigits(question.pdfPage)}</span>
            )}
            {question.printedPage && (
              <>
                {question.pdfPage > 0 && <span>·</span>}
                <span>বই পৃ. {question.printedPage}</span>
              </>
            )}
            {question.literaryWork && (
              <>
                {(question.pdfPage > 0 || question.printedPage) && <span>·</span>}
                <span>{question.literaryWork}</span>
              </>
            )}
            {question.questionType === 'written' && (
              <>
                <span>·</span>
                <span>লিখিত</span>
              </>
            )}
            {isStarred && (
              <>
                <span>·</span>
                <span className="text-amber-600 dark:text-amber-400 font-medium">
                  {question.isImportant ? 'পরীক্ষায় এসেছে (২০২০+) ★' : 'স্টার ★'}
                </span>
              </>
            )}
            {question.needsReview && (
              <>
                <span>·</span>
                <span className="text-rose-600 dark:text-rose-400">যাচাই প্রয়োজন</span>
              </>
            )}
          </div>
        </div>

        {/* Prominent Golden Star ★ toggle */}
        <button
          type="button"
          onClick={() => onToggleStar(question.id)}
          aria-label={isStarred ? 'গুরুত্বপূর্ণ থেকে সরান' : 'গুরুত্বপূর্ণ হিসেবে স্টার দিন'}
          title={isStarred ? 'গুরুত্বপূর্ণ (সরান)' : 'গুরুত্বপূর্ণ (স্টার দিন)'}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors shrink-0 cursor-pointer ${
            isStarred
              ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500 dark:text-amber-400'
              : 'bg-stone-50 dark:bg-stone-800/70 border-stone-200 dark:border-stone-700 text-stone-400 hover:text-amber-500 hover:border-amber-300 dark:hover:border-amber-700'
          }`}
        >
          <Star className={`w-4.5 h-4.5 ${isStarred ? 'fill-amber-400 text-amber-500 dark:text-amber-400' : ''}`} />
        </button>
      </div>

      {/* Question text */}
      <h3 className="font-serif text-[16.5px] sm:text-[17.5px] leading-[1.6] text-stone-900 dark:text-stone-50 font-medium mb-3.5 whitespace-pre-line">
        {question.questionText}
      </h3>

      {/* Options */}
      {question.options.length > 0 && (
        <div className="space-y-2 mb-3.5">
          {question.options.map((opt, idx) => {
            const isCorrectOpt = isOptionCorrect(opt, question.correctAnswer);
            const isSelected = selectedOption === opt;

            let cls =
              'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 text-stone-800 dark:text-stone-200';
            if (showAnswer) {
              if (isCorrectOpt) {
                cls =
                  'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-medium';
              } else if (isSelected && !isCorrectOpt) {
                cls =
                  'border-rose-400 dark:border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
              }
            } else if (interactive) {
              cls += ' hover:border-emerald-400 dark:hover:border-emerald-600 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20';
            }

            if (interactive && onSelectOption) {
              return (
                <button
                  key={`${question.id}-opt-${idx}`}
                  type="button"
                  disabled={Boolean(selectedOption)}
                  onClick={() => onSelectOption(opt)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[15px] leading-snug flex items-start justify-between gap-2.5 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="flex-1">{opt}</span>
                  {showAnswer && isCorrectOpt && (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {showAnswer && isSelected && !isCorrectOpt && (
                    <X className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            }

            return (
              <div
                key={`${question.id}-opt-${idx}`}
                className={`px-3.5 py-2 rounded-xl border text-[15px] leading-snug flex items-start justify-between gap-2.5 ${cls}`}
              >
                <span className="flex-1">{opt}</span>
                {showAnswer && isCorrectOpt && (
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Reveal answer & explanations */}
      {showAnswer ? (
        <div className="space-y-2.5 pt-2.5 border-t border-stone-100 dark:border-stone-800">
          {interactive && selectedOption ? (
            question.correctAnswer ? (
              isOptionCorrect(selectedOption, question.correctAnswer) ? (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 px-3 py-2.5 flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                  <span>সঠিক উত্তর! {matchedCorrect || question.correctAnswer}</span>
                </div>
              ) : (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 px-3 py-2.5 flex items-start gap-2 text-sm text-rose-900 dark:text-rose-200">
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                  <div>
                    <span className="font-semibold">ভুল উত্তর।</span>{' '}
                    <span>সঠিক উত্তর: <strong className="text-emerald-800 dark:text-emerald-300">{matchedCorrect || question.correctAnswer}</strong></span>
                  </div>
                </div>
              )
            ) : (
              <div className="rounded-xl bg-stone-100 dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 px-3 py-2.5 text-xs text-stone-700 dark:text-stone-300">
                মূল বইয়ের উত্তরপত্রে এই প্রশ্নের উত্তর উল্লেখ নেই — নিচে ব্যাখ্যা দেখুন।
              </div>
            )
          ) : (
            question.correctAnswer && (
              <div className="flex items-start gap-2 text-sm text-emerald-800 dark:text-emerald-300 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>সঠিক উত্তর: {matchedCorrect || question.correctAnswer}</span>
              </div>
            )
          )}

          {/* A. Original Book Explanation */}
          <div className="rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/70 p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              <BookOpen className="w-3.5 h-3.5 text-stone-500 dark:text-stone-400 shrink-0" />
              <span>মূল বইয়ের ব্যাখ্যা</span>
            </div>
            <p
              className={`text-sm leading-relaxed whitespace-pre-line ${
                hasOriginalExp
                  ? 'text-stone-800 dark:text-stone-200'
                  : 'text-stone-400 dark:text-stone-500 italic'
              }`}
            >
              {hasOriginalExp ? question.originalExplanation : 'Explanation not available'}
            </p>
          </div>

          {/* B. Extra / AI Explanation */}
          {question.aiExplanation && (
            <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>অতিরিক্ত তথ্য (ব্যাখ্যা)</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">
                {question.aiExplanation}
              </p>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 cursor-pointer"
        >
          <Eye className="w-4 h-4 shrink-0" />
          <span>উত্তর ও ব্যাখ্যা দেখুন</span>
        </button>
      )}

      {/* Footer study controls */}
      <div className="mt-3.5 pt-2.5 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onToggleMastered(question.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isMastered
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{isMastered ? 'আয়ত্ত' : 'আয়ত্ত করুন'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleDifficult(question.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isDifficult
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300'
                : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            <Flag className="w-3.5 h-3.5 shrink-0" />
            <span>কঠিন</span>
          </button>

          {!defaultShowAnswer && revealed && !(interactive && selectedOption) && (
            <button
              type="button"
              onClick={() => setRevealed(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
              <span>লুকান</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-stone-400 dark:text-stone-500 tabular-nums">
          {stat && stat.attempts > 0 && (
            <span className="mr-1">
              সঠিক {toBengaliDigits(stat.correct)}/{toBengaliDigits(stat.attempts)}
            </span>
          )}
          {onVerifyPdf && question.pdfPage > 0 && (
            <button
              type="button"
              onClick={() => onVerifyPdf(question.pdfPage, question.part)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400 cursor-pointer whitespace-nowrap shrink-0"
              title="মূল PDF পৃষ্ঠা দেখুন"
            >
              <FileSearch className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">PDF</span>
            </button>
          )}
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(question)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400 cursor-pointer whitespace-nowrap shrink-0"
              title="সম্পাদনা"
            >
              <Pencil className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
