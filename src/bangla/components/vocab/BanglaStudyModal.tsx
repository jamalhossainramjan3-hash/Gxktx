import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { BankQuestion } from '../../types/bank';
import { findCorrectOption, toBengaliDigits } from '../../lib/localStore';
import {
  buildDossierIndex,
  findRelatedWorkQuestions,
  resolveWorkDossier,
  type WorkDossier,
} from '../../lib/workDossierResolver';
import { buildWrongOptionNotes } from '../../lib/wrongOptionNotes';
import { highlightPlainText } from '../../lib/highlightText';

interface BanglaStudyModalProps {
  question: BankQuestion | null;
  dossiers: Record<string, WorkDossier>;
  allQuestions: BankQuestion[];
  onClose: () => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  backLabel?: string;
}

export function BanglaStudyModal({
  question,
  dossiers,
  allQuestions,
  onClose,
  onVerifyPdf,
  backLabel = 'ফিরে যান',
}: BanglaStudyModalProps) {
  const [activeQuestion, setActiveQuestion] = useState<BankQuestion | null>(question);

  useEffect(() => {
    setActiveQuestion(question);
  }, [question]);

  useEffect(() => {
    if (!question) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [question, onClose]);

  const dossierIndex = useMemo(() => buildDossierIndex(dossiers), [dossiers]);

  const resolvedDossier = useMemo(() => {
    if (!activeQuestion) return null;
    return resolveWorkDossier(activeQuestion, dossiers, dossierIndex);
  }, [activeQuestion, dossiers, dossierIndex]);

  const relatedQuestions = useMemo(() => {
    if (!activeQuestion) return [];
    const workTitleForMatch =
      resolvedDossier && !resolvedDossier.key.startsWith('ch::')
        ? resolvedDossier.title
        : activeQuestion.literaryWork;
    return findRelatedWorkQuestions(activeQuestion, allQuestions, workTitleForMatch, 12);
  }, [activeQuestion, allQuestions, resolvedDossier]);

  if (!question || !activeQuestion) return null;

  const isChapterLevel = !resolvedDossier || resolvedDossier.key.startsWith('ch::');
  const displayTitle =
    resolvedDossier?.title ||
    activeQuestion.literaryWork ||
    activeQuestion.writerName ||
    activeQuestion.chapterName;
  const correctDisplay =
    findCorrectOption(activeQuestion.options, activeQuestion.correctAnswer) ||
    activeQuestion.correctAnswer;
  const hasOriginalExp =
    Boolean(activeQuestion.originalExplanation) &&
    activeQuestion.originalExplanation !== 'Explanation not available';
  const wrongOptionNotes = buildWrongOptionNotes(activeQuestion);

  const metaParts = [
    activeQuestion.writerName || activeQuestion.chapterName,
    activeQuestion.subtopic,
    activeQuestion.examNameYear,
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
    >
      <div className="iba-modal-in w-full sm:max-w-2xl max-h-[88vh] bg-white dark:bg-stone-900 rounded-t-3xl sm:rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3 shrink-0 bg-emerald-900 dark:bg-emerald-950 text-white">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-emerald-200/90 truncate">
              {metaParts.join(' · ')}
            </div>
            <h2 className="font-serif text-lg sm:text-xl font-bold truncate mt-0.5">
              {displayTitle}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {activeQuestion.id !== question.id && (
              <button
                type="button"
                onClick={() => setActiveQuestion(question)}
                className="px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white cursor-pointer"
              >
                মূল প্রশ্ন
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          {/* Section 1: Question Answer & Dedicated Explanation */}
          <section className="rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-4 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              এই প্রশ্নের উত্তর ও ব্যাখ্যা
            </div>

            <p className="font-serif text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100 leading-relaxed whitespace-pre-line">
              {activeQuestion.questionText}
            </p>

            {correctDisplay && (
              <div className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>সঠিক উত্তর: {correctDisplay}</span>
              </div>
            )}

            {hasOriginalExp && (
              <div className="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700 p-3 space-y-1">
                <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                  মূল বইয়ের ব্যাখ্যা
                </div>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
                  {highlightPlainText(activeQuestion.originalExplanation, 'm-orig')}
                </p>
              </div>
            )}

            {activeQuestion.aiExplanation && (
              <div className="rounded-lg bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 p-3 space-y-1">
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>বিস্তারিত ব্যাখ্যা</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
                  {highlightPlainText(activeQuestion.aiExplanation, 'm-ai')}
                </p>
              </div>
            )}

            {wrongOptionNotes.length > 0 && (
              <div className="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700 p-3 space-y-1.5">
                <div className="text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                  ভুল অপশনগুলোর সংক্ষিপ্ত পরিচিতি
                </div>
                <ul className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                  {wrongOptionNotes.map((item, i) => (
                    <li key={`${activeQuestion.id}-mwn-${i}`} className="flex items-start gap-1.5">
                      <span className="text-rose-500 dark:text-rose-400 font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-stone-900 dark:text-stone-100">{item.option}:</strong>{' '}
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Section 2: Standardized Literary Work / Chapter Dossier */}
          {resolvedDossier && (
            <section className="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-stone-100 dark:border-stone-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {isChapterLevel
                        ? 'লেখক ও অধ্যায় ডসিয়ার'
                        : 'সাহিত্যকর্ম ডসিয়ার'}
                    </span>
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                    {resolvedDossier.title}
                  </h3>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {[resolvedDossier.writer, resolvedDossier.genre, resolvedDossier.publicationInfo]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
              </div>

              {resolvedDossier.summary && (
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-stone-700 dark:text-stone-300">
                    মূল বিষয়বস্তু ও সাহিত্যিক গুরুত্ব
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line">
                    {highlightPlainText(resolvedDossier.summary, 'm-sum')}
                  </p>
                </div>
              )}

              {resolvedDossier.characters && resolvedDossier.characters.length > 0 && (
                <div className="space-y-2">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-stone-300">
                    <Users className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    <span>
                      {isChapterLevel && !activeQuestion.literaryWork
                        ? 'উল্লেখযোগ্য সৃষ্টি ও চরিত্র'
                        : 'প্রধান চরিত্র ও ভূমিকা'}
                    </span>
                  </h4>
                  <div className="divide-y divide-stone-100 dark:divide-stone-800 rounded-xl border border-stone-200/80 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-950/40">
                    {resolvedDossier.characters.map((ch, idx) => (
                      <div key={`${ch.name}-${idx}`} className="px-3 py-2 text-xs sm:text-sm">
                        <span className="font-semibold text-stone-900 dark:text-stone-100">
                          {ch.name}
                        </span>
                        {ch.role && (
                          <span className="text-stone-600 dark:text-stone-300">
                            {' — '}
                            {ch.role}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {resolvedDossier.examHighlights && resolvedDossier.examHighlights.length > 0 && (
                <div className="space-y-1.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-3">
                  <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    পরীক্ষায় আসার মতো গুরুত্বপূর্ণ তথ্য
                  </h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                    {resolvedDossier.examHighlights.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0">•</span>
                        <span>{highlightPlainText(line, `m-hl-${i}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Section 3: Related Questions from the Same Literary Work / Chapter */}
          {relatedQuestions.length > 0 && (
            <section className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                একই সাহিত্যকর্ম ও অধ্যায়ের আরও প্রশ্ন ({toBengaliDigits(relatedQuestions.length)}টি)
              </h3>
              <div className="space-y-2">
                {relatedQuestions.map((rq, idx) => {
                  const ans =
                    findCorrectOption(rq.options, rq.correctAnswer) || rq.correctAnswer;
                  return (
                    <button
                      key={rq.id}
                      type="button"
                      onClick={() => setActiveQuestion(rq)}
                      className="w-full text-left rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-emerald-400 dark:hover:border-emerald-700 p-3 text-xs space-y-1 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium text-stone-900 dark:text-stone-100 leading-snug">
                          {toBengaliDigits(idx + 1)}. {rq.questionText}
                        </span>
                      </div>
                      <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        উত্তর: {ans}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 flex items-center justify-between gap-2 shrink-0">
          {activeQuestion.pdfPage > 0 ? (
            <button
              type="button"
              onClick={() => {
                const p = activeQuestion.pdfPage;
                const part = activeQuestion.part;
                onClose();
                onVerifyPdf(p, part);
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <FileSearch className="w-3.5 h-3.5" />
              <span>PDF পৃ. {toBengaliDigits(activeQuestion.pdfPage)} দেখুন</span>
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
