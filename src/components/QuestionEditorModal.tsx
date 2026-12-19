import { useEffect, useState } from 'react';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import type { ChapterRecord, QuestionRecord, Subcategory } from '../types.ts';
import { SUBCATEGORIES, SUBCATEGORY_LABELS_BN } from '../types.ts';

interface QuestionEditorModalProps {
  open: boolean;
  question: QuestionRecord | null; // null = create new
  chapters: ChapterRecord[];
  defaultChapterId?: string;
  defaultPageNumber?: number;
  activeBookId?: string;
  onClose: () => void;
  onSave: (payload: Partial<QuestionRecord>, isNew: boolean) => Promise<void>;
}

export function QuestionEditorModal({
  open,
  question,
  chapters,
  defaultChapterId,
  defaultPageNumber,
  activeBookId,
  onClose,
  onSave,
}: QuestionEditorModalProps) {
  const [questionType, setQuestionType] = useState<'mcq' | 'written'>('mcq');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState<string[]>(['ক) ', 'খ) ', 'গ) ', 'ঘ) ']);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [originalExplanation, setOriginalExplanation] = useState('Explanation not available');
  const [aiExplanation, setAiExplanation] = useState('');
  const [writerName, setWriterName] = useState('');
  const [literaryWork, setLiteraryWork] = useState('');
  const [chapterId, setChapterId] = useState('');
  const [subcategory, setSubcategory] = useState<Subcategory>('General literature');
  const [examNameYear, setExamNameYear] = useState('');
  const [pageNumber, setPageNumber] = useState(0);
  const [printedPageNumber, setPrintedPageNumber] = useState('');
  const [verified, setVerified] = useState(false);
  const [needsReview, setNeedsReview] = useState(false);
  const [isImportant, setIsImportant] = useState(false);
  const [isDifficult, setIsDifficult] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    if (question) {
      setQuestionType(question.questionType);
      setQuestionText(question.questionText);
      setOptions(question.options.length > 0 ? [...question.options] : ['ক) ', 'খ) ', 'গ) ', 'ঘ) ']);
      setCorrectAnswer(question.correctAnswer);
      setOriginalExplanation(question.originalExplanation || 'Explanation not available');
      setAiExplanation(question.aiExplanation || '');
      setWriterName(question.writerName || '');
      setLiteraryWork(question.literaryWork || '');
      setChapterId(question.chapterId);
      setSubcategory(question.subcategory);
      setExamNameYear(question.examNameYear || '');
      setPageNumber(question.pageNumber || 0);
      setPrintedPageNumber(question.printedPageNumber || '');
      setVerified(question.verified);
      setNeedsReview(question.needsReview);
      setIsImportant(question.isImportant);
      setIsDifficult(question.isDifficult);
    } else {
      setQuestionType('mcq');
      setQuestionText('');
      setOptions(['ক) ', 'খ) ', 'গ) ', 'ঘ) ']);
      setCorrectAnswer('');
      setOriginalExplanation('Explanation not available');
      setAiExplanation('');
      setWriterName('');
      setLiteraryWork('');
      setChapterId(defaultChapterId || chapters[0]?.id || 'ch_general_literature');
      setSubcategory('General literature');
      setExamNameYear('');
      setPageNumber(defaultPageNumber || 0);
      setPrintedPageNumber('');
      setVerified(true);
      setNeedsReview(false);
      setIsImportant(false);
      setIsDifficult(false);
    }
  }, [open, question, chapters, defaultChapterId, defaultPageNumber]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) {
      setError('প্রশ্নের মূল লেখা অবশ্যই লিখতে হবে।');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const cleanOptions =
        questionType === 'mcq'
          ? options.map((o) => o.trim()).filter((o) => o && o !== 'ক)' && o !== 'খ)' && o !== 'গ)' && o !== 'ঘ)')
          : [];
      await onSave(
        {
          id: question?.id,
          bookId: question?.bookId || activeBookId || 'manual',
          questionType,
          questionText: questionText.trim(),
          options: cleanOptions,
          correctAnswer: correctAnswer.trim(),
          originalExplanation: originalExplanation.trim() || 'Explanation not available',
          aiExplanation: aiExplanation.trim(),
          writerName: writerName.trim(),
          literaryWork: literaryWork.trim(),
          chapterId,
          subcategory,
          examNameYear: examNameYear.trim(),
          pageNumber: Number(pageNumber) || 0,
          printedPageNumber: printedPageNumber.trim(),
          verified,
          needsReview,
          isImportant,
          isDifficult,
        },
        !question,
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'সংরক্ষণ করা যায়নি।');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {question ? 'প্রশ্ন সম্পাদনা ও যাচাই' : 'নতুন প্রশ্ন যুক্ত করুন'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">ধরন</span>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as 'mcq' | 'written')}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                <option value="mcq">MCQ (নৈর্ব্যক্তিক)</option>
                <option value="written">লিখিত প্রশ্নোত্তর</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                অধ্যায়
              </span>
              <select
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                সাবক্যাটাগরি
              </span>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value as Subcategory)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              >
                {SUBCATEGORIES.map((sc) => (
                  <option key={sc} value={sc}>
                    {SUBCATEGORY_LABELS_BN[sc]} ({sc})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              মূল প্রশ্ন (হুবহু বাংলা বানান ও বিরামচিহ্নসহ)
            </span>
            <textarea
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              required
            />
          </label>

          {questionType === 'mcq' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  অপশনসমূহ
                </span>
                <button
                  type="button"
                  onClick={() => setOptions([...options, ''])}
                  className="inline-flex items-center gap-1 text-xs text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> অপশন যোগ
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...options];
                        next[idx] = e.target.value;
                        setOptions(next);
                      }}
                      className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setOptions(options.filter((_, i) => i !== idx))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Remove option"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                সঠিক উত্তর
              </span>
              <input
                type="text"
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                placeholder="যেমন: খ) চর্যাপদ"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                লেখক (নতুন নাম লিখলে স্বয়ংক্রিয় অধ্যায় তৈরি হবে)
              </span>
              <input
                type="text"
                value={writerName}
                onChange={(e) => setWriterName(e.target.value)}
                placeholder="যেমন: রবীন্দ্রনাথ ঠাকুর"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <label className="space-y-1 block sm:col-span-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                সাহিত্যকর্ম / গ্রন্থ
              </span>
              <input
                type="text"
                value={literaryWork}
                onChange={(e) => setLiteraryWork(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                PDF পৃষ্ঠা
              </span>
              <input
                type="number"
                value={pageNumber}
                onChange={(e) => setPageNumber(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                বই পৃষ্ঠা
              </span>
              <input
                type="text"
                value={printedPageNumber}
                onChange={(e) => setPrintedPageNumber(e.target.value)}
                placeholder="যেমন: ১২৮"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              পরীক্ষার নাম ও সাল
            </span>
            <input
              type="text"
              value={examNameYear}
              onChange={(e) => setExamNameYear(e.target.value)}
              placeholder="যেমন: ৪৩তম বিসিএস, বাংলাদেশ ব্যাংক এডি-২১"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              A. মূল বইয়ের ব্যাখ্যা (AI ব্যাখ্যা এখানে মেশাবেন না)
            </span>
            <textarea
              rows={3}
              value={originalExplanation}
              onChange={(e) => setOriginalExplanation(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              B. AI অতিরিক্ত ব্যাখ্যা (আলাদা শিক্ষামূলক নোট)
            </span>
            <textarea
              rows={3}
              value={aiExplanation}
              onChange={(e) => setAiExplanation(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
            />
          </label>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-700 dark:text-slate-300">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={verified}
                onChange={(e) => {
                  setVerified(e.target.checked);
                  if (e.target.checked) setNeedsReview(false);
                }}
              />
              <span>যাচাইকৃত</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={needsReview}
                onChange={(e) => setNeedsReview(e.target.checked)}
              />
              <span>রিভিউ প্রয়োজন</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isImportant}
                onChange={(e) => setIsImportant(e.target.checked)}
              />
              <span>গুরুত্বপূর্ণ</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isDifficult}
                onChange={(e) => setIsDifficult(e.target.checked)}
              />
              <span>কঠিন</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-4 py-2 text-xs font-medium text-white cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>সংরক্ষণ করুন</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
