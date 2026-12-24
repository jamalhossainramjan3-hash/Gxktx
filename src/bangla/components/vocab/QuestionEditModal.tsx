import { useMemo, useState, type FormEvent } from 'react';
import { X, Save, AlertTriangle } from 'lucide-react';
import { SUBTOPIC_ORDER, type BankChapter, type BankQuestion } from '../../types/bank';
import { verifyBanglaQuestionFacts } from '../../lib/factVerifier';

interface QuestionEditModalProps {
  question: BankQuestion | null;
  chapters: BankChapter[];
  existingQuestions?: BankQuestion[];
  onClose: () => void;
  onSave: (q: BankQuestion, isNew: boolean) => void;
}

export function QuestionEditModal({
  question,
  chapters,
  existingQuestions = [],
  onClose,
  onSave,
}: QuestionEditModalProps) {
  const isNew = !question;
  const [questionText, setQuestionText] = useState(question?.questionText || '');
  const [questionType, setQuestionType] = useState<'mcq' | 'written'>(question?.questionType || 'mcq');
  const [optionsText, setOptionsText] = useState((question?.options || []).join('\n'));
  const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer || '');
  const [originalExplanation, setOriginalExplanation] = useState(
    question?.originalExplanation || 'Explanation not available',
  );
  const [aiExplanation, setAiExplanation] = useState(question?.aiExplanation || '');
  const [writerName, setWriterName] = useState(question?.writerName || '');
  const [chapterId, setChapterId] = useState(question?.chapterId || chapters[0]?.id || 'g_general');
  const [subtopic, setSubtopic] = useState(question?.subtopic || 'পরীক্ষায় আসা প্রশ্ন');
  const [literaryWork, setLiteraryWork] = useState(question?.literaryWork || '');
  const [examNameYear, setExamNameYear] = useState(question?.examNameYear || '');

  const draftQuestion: BankQuestion = useMemo(() => {
    const ch = chapters.find((c) => c.id === chapterId);
    const options =
      questionType === 'mcq'
        ? optionsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
    return {
      id: question?.id || 'draft',
      part: question?.part || 2,
      questionType,
      questionText: questionText.trim(),
      options,
      correctAnswer: correctAnswer.trim(),
      originalExplanation: originalExplanation.trim() || 'Explanation not available',
      aiExplanation: aiExplanation.trim(),
      writerName: writerName.trim(),
      chapterId,
      chapterName: ch?.name || writerName.trim() || 'সাধারণ বাংলা সাহিত্য',
      period: question?.period || ch?.period || 'আধুনিক যুগ',
      subtopic,
      literaryWork: literaryWork.trim(),
      examNameYear: examNameYear.trim(),
      examCount: question?.examCount || (examNameYear.trim() ? 1 : 0),
      latestYear: question?.latestYear || 0,
      isImportant: question?.isImportant || false,
      pdfPage: question?.pdfPage || 0,
      printedPage: question?.printedPage || '',
      needsReview: false,
      isCustom: isNew ? true : question?.isCustom,
    };
  }, [
    aiExplanation,
    chapterId,
    chapters,
    correctAnswer,
    examNameYear,
    isNew,
    literaryWork,
    optionsText,
    originalExplanation,
    question,
    questionText,
    questionType,
    subtopic,
    writerName,
  ]);

  const factCheck = useMemo(
    () => verifyBanglaQuestionFacts(draftQuestion, existingQuestions),
    [draftQuestion, existingQuestions],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    const updated: BankQuestion = {
      ...draftQuestion,
      id: question?.id || `custom_${Date.now()}`,
      needsReview: factCheck.needsReview,
    };
    onSave(updated, isNew);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-xl my-auto max-h-[90vh] overflow-y-auto space-y-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
            {isNew ? 'নতুন প্রশ্ন যোগ করুন' : 'প্রশ্ন সম্পাদনা করুন'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <label className="block">
          <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
            প্রশ্ন *
          </span>
          <textarea
            required
            rows={3}
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              ধরন
            </span>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as 'mcq' | 'written')}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            >
              <option value="mcq">MCQ</option>
              <option value="written">লিখিত</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              অধ্যায় / লেখক
            </span>
            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {questionType === 'mcq' && (
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              অপশন (প্রতি লাইনে একটি)
            </span>
            <textarea
              rows={4}
              value={optionsText}
              onChange={(e) => setOptionsText(e.target.value)}
              placeholder={'ক) ...\nখ) ...\nগ) ...\nঘ) ...'}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            />
          </label>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              সঠিক উত্তর
            </span>
            <input
              type="text"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              উপ-বিষয়
            </span>
            <select
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            >
              {SUBTOPIC_ORDER.filter((s) => s !== 'সকল').map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              লেখক (ঐচ্ছিক)
            </span>
            <input
              type="text"
              value={writerName}
              onChange={(e) => setWriterName(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              সাহিত্যকর্ম
            </span>
            <input
              type="text"
              value={literaryWork}
              onChange={(e) => setLiteraryWork(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
              পরীক্ষা ও সাল
            </span>
            <input
              type="text"
              value={examNameYear}
              onChange={(e) => setExamNameYear(e.target.value)}
              className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
            মূল বইয়ের ব্যাখ্যা
          </span>
          <textarea
            rows={2}
            value={originalExplanation}
            onChange={(e) => setOriginalExplanation(e.target.value)}
            className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-stone-600 dark:text-stone-400 block mb-1">
            অতিরিক্ত তথ্য (AI ব্যাখ্যা)
          </span>
          <textarea
            rows={2}
            value={aiExplanation}
            onChange={(e) => setAiExplanation(e.target.value)}
            className="w-full rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
          />
        </label>

        {(factCheck.errors.length > 0 || factCheck.warnings.length > 0) && (
          <div
            className={`rounded-xl border p-3 text-xs space-y-1 ${
              factCheck.errors.length > 0
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>তথ্য যাচাই সতর্কতা</span>
            </div>
            {factCheck.errors.map((err, i) => (
              <div key={`err-${i}`}>• {err}</div>
            ))}
            {factCheck.warnings.map((warn, i) => (
              <div key={`warn-${i}`}>• {warn}</div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-sm text-stone-700 dark:text-stone-300 cursor-pointer"
          >
            বাতিল
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-sm font-medium cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>সংরক্ষণ করুন</span>
          </button>
        </div>
      </form>
    </div>
  );
}
