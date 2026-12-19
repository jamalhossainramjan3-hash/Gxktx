import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  Edit3,
  FileSearch,
  Flag,
  FolderPlus,
  Loader2,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import type { ChapterRecord, QuestionRecord, Subcategory } from '../types.ts';
import { SUBCATEGORIES, SUBCATEGORY_LABELS_BN } from '../types.ts';
import { exportChapterAsPrintablePdf } from '../lib/printExport.ts';

interface ChaptersViewProps {
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  selectedChapterId: string | null; // null = list of chapters, '__all__' = all questions
  searchQuery: string;
  onSelectChapter: (chapterId: string | null) => void;
  onSearchChange: (q: string) => void;
  onEditQuestion: (q: QuestionRecord) => void;
  onAddQuestion: (defaultChapterId?: string) => void;
  onDeleteQuestion: (id: string) => Promise<void>;
  onPatchQuestion: (id: string, patch: Partial<QuestionRecord>) => Promise<void>;
  onGenerateAiExplanation: (id: string) => Promise<void>;
  onCreateChapter: (payload: {
    name: string;
    isWriterChapter: boolean;
    period?: string;
    description?: string;
  }) => Promise<void>;
  onStartPracticeChapter: (chapterId: string) => void;
  onOpenVerifyPage: (pageNumber: number) => void;
}

type FilterMode =
  | 'all'
  | 'unverified'
  | 'missing_answer'
  | 'missing_explanation'
  | 'duplicate'
  | 'important'
  | 'difficult'
  | 'mcq'
  | 'written';

export function ChaptersView({
  chapters,
  questions,
  selectedChapterId,
  searchQuery,
  onSelectChapter,
  onSearchChange,
  onEditQuestion,
  onAddQuestion,
  onDeleteQuestion,
  onPatchQuestion,
  onGenerateAiExplanation,
  onCreateChapter,
  onStartPracticeChapter,
  onOpenVerifyPage,
}: ChaptersViewProps) {
  const [chapterKindFilter, setChapterKindFilter] = useState<'all' | 'writers' | 'general'>('all');
  const [subcategoryFilter, setSubcategoryFilter] = useState<'all' | Subcategory>('all');
  const [statusFilter, setStatusFilter] = useState<FilterMode>('all');
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showNewChapter, setShowNewChapter] = useState(false);
  const [newChName, setNewChName] = useState('');
  const [newChIsWriter, setNewChIsWriter] = useState(true);
  const [newChPeriod, setNewChPeriod] = useState('');

  const activeChapter =
    selectedChapterId && selectedChapterId !== '__all__'
      ? chapters.find((c) => c.id === selectedChapterId) || null
      : null;

  const chapterCounts = useMemo(() => {
    const map = new Map<string, { total: number; verified: number; review: number }>();
    for (const q of questions) {
      const c = map.get(q.chapterId) || { total: 0, verified: 0, review: 0 };
      c.total++;
      if (q.verified) c.verified++;
      if (!q.verified || q.needsReview) c.review++;
      map.set(q.chapterId, c);
    }
    return map;
  }, [questions]);

  const filteredChapters = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return chapters
      .filter((ch) => {
        if (chapterKindFilter === 'writers' && !ch.isWriterChapter) return false;
        if (chapterKindFilter === 'general' && ch.isWriterChapter) return false;
        if (qLower) {
          return (
            ch.name.toLowerCase().includes(qLower) ||
            ch.aliases.some((a) => a.toLowerCase().includes(qLower)) ||
            (ch.period || '').toLowerCase().includes(qLower)
          );
        }
        return true;
      })
      .sort(
        (a, b) =>
          (chapterCounts.get(b.id)?.total || 0) - (chapterCounts.get(a.id)?.total || 0) ||
          a.name.localeCompare(b.name, 'bn'),
      );
  }, [chapters, chapterKindFilter, searchQuery, chapterCounts]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedChapterId && selectedChapterId !== '__all__' && q.chapterId !== selectedChapterId) {
        return false;
      }
      if (subcategoryFilter !== 'all' && q.subcategory !== subcategoryFilter) {
        return false;
      }
      if (statusFilter === 'unverified' && q.verified && !q.needsReview) return false;
      if (statusFilter === 'missing_answer' && q.correctAnswer.trim()) return false;
      if (
        statusFilter === 'missing_explanation' &&
        q.originalExplanation &&
        q.originalExplanation !== 'Explanation not available'
      ) {
        return false;
      }
      if (statusFilter === 'duplicate' && q.duplicateStatus !== 'warning') return false;
      if (statusFilter === 'important' && !q.isImportant) return false;
      if (statusFilter === 'difficult' && !q.isDifficult) return false;
      if (statusFilter === 'mcq' && q.questionType !== 'mcq') return false;
      if (statusFilter === 'written' && q.questionType !== 'written') return false;

      if (qLower) {
        const haystack = [
          q.questionText,
          q.options.join(' '),
          q.correctAnswer,
          q.originalExplanation,
          q.aiExplanation,
          q.writerName,
          q.literaryWork,
          q.chapterName,
          q.examNameYear,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(qLower);
      }
      return true;
    });
  }, [questions, selectedChapterId, subcategoryFilter, statusFilter, searchQuery]);

  const handleGenerateAi = async (id: string) => {
    setAiLoadingId(id);
    try {
      await onGenerateAiExplanation(id);
    } finally {
      setAiLoadingId(null);
    }
  };

  const handleCreateChapterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChName.trim()) return;
    await onCreateChapter({
      name: newChName.trim(),
      isWriterChapter: newChIsWriter,
      period: newChPeriod.trim(),
    });
    setNewChName('');
    setNewChPeriod('');
    setShowNewChapter(false);
  };

  // Chapter overview grid mode
  if (!selectedChapterId) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              লেখক ও অধ্যায়সমূহ
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              স্বয়ংক্রিয়ভাবে শনাক্তকৃত সকল লেখক, সাধারণ সাহিত্য ও বিবিধ অধ্যায়।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectChapter('__all__')}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              সকল প্রশ্ন ({questions.length})
            </button>
            <button
              type="button"
              onClick={() => setShowNewChapter((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span>নতুন অধ্যায়/লেখক</span>
            </button>
            <button
              type="button"
              onClick={() => onAddQuestion()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-3.5 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>প্রশ্ন যোগ</span>
            </button>
          </div>
        </div>

        {showNewChapter && (
          <form
            onSubmit={handleCreateChapterSubmit}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-end gap-3"
          >
            <label className="flex-1 space-y-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                লেখক বা অধ্যায়ের নাম
              </span>
              <input
                type="text"
                value={newChName}
                onChange={(e) => setNewChName(e.target.value)}
                placeholder="যেমন: কাজী নজরুল ইসলাম"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                required
              />
            </label>
            <label className="w-full sm:w-44 space-y-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                যুগ (ঐচ্ছিক)
              </span>
              <input
                type="text"
                value={newChPeriod}
                onChange={(e) => setNewChPeriod(e.target.value)}
                placeholder="যেমন: আধুনিক যুগ"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 pb-2.5 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={newChIsWriter}
                onChange={(e) => setNewChIsWriter(e.target.checked)}
              />
              <span>লেখক অধ্যায়</span>
            </label>
            <button
              type="submit"
              className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-4 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              তৈরি করুন
            </button>
          </form>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="লেখক বা অধ্যায় খুঁজুন..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start">
            {(
              [
                { id: 'all', label: 'সকল' },
                { id: 'writers', label: 'লেখক' },
                { id: 'general', label: 'সাধারণ ও বিবিধ' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setChapterKindFilter(t.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                  chapterKindFilter === t.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredChapters.map((ch) => {
            const c = chapterCounts.get(ch.id) || { total: 0, verified: 0, review: 0 };
            return (
              <article
                key={ch.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {ch.isWriterChapter ? 'লেখক অধ্যায়' : 'সাধারণ অধ্যায়'}
                    {ch.period ? ` · ${ch.period}` : ''}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(ch.id)}
                    className="text-left font-display text-lg font-bold text-slate-900 dark:text-slate-100 hover:text-[#0F5C6E] dark:hover:text-teal-400 cursor-pointer"
                  >
                    {ch.name}
                  </button>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    মোট {c.total} প্রশ্ন · যাচাইকৃত {c.verified} · রিভিউ বাকি {c.review}
                  </div>
                  {ch.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 pt-1">
                      {ch.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onSelectChapter(ch.id)}
                    className="text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#0F5C6E] dark:hover:text-teal-400 cursor-pointer whitespace-nowrap"
                  >
                    বিস্তারিত দেখুন
                  </button>
                  <div className="flex items-center gap-3">
                    {c.total > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            exportChapterAsPrintablePdf(
                              ch.name,
                              ch,
                              questions.filter((q) => q.chapterId === ch.id),
                            )
                          }
                          className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer inline-flex items-center gap-1"
                          title="Export chapter as PDF"
                        >
                          <Download className="w-3.5 h-3.5" /> PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartPracticeChapter(ch.id)}
                          className="text-xs font-medium text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          <Play className="w-3 h-3" /> অনুশীলন
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // Question list view inside a chapter or __all__
  const viewTitle = activeChapter ? activeChapter.name : 'সকল প্রশ্নব্যাংক';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              onSelectChapter(null);
              setSubcategoryFilter('all');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#0F5C6E] dark:hover:text-teal-400 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>সব অধ্যায়ে ফিরে যান</span>
          </button>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {viewTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            প্রদর্শিত হচ্ছে {filteredQuestions.length}টি প্রশ্ন
            {activeChapter?.period ? ` · ${activeChapter.period}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {filteredQuestions.length > 0 && (
            <button
              type="button"
              onClick={() =>
                exportChapterAsPrintablePdf(viewTitle, activeChapter, filteredQuestions)
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF এক্সপোর্ট</span>
            </button>
          )}
          {activeChapter && filteredQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onStartPracticeChapter(activeChapter.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F5C6E] text-[#0F5C6E] dark:border-teal-400 dark:text-teal-400 px-3 py-2 text-xs font-medium hover:bg-teal-50 dark:hover:bg-teal-950/30 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              <span>এই অধ্যায় অনুশীলন</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onAddQuestion(activeChapter?.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-3 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>প্রশ্ন যোগ</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="প্রশ্ন, অপশন, উত্তর, ব্যাখ্যা, লেখক বা সাহিত্যকর্ম খুঁজুন..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
        <select
          value={subcategoryFilter}
          onChange={(e) => setSubcategoryFilter(e.target.value as 'all' | Subcategory)}
          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
        >
          <option value="all">সকল সাবক্যাটাগরি</option>
          {SUBCATEGORIES.map((sc) => (
            <option key={sc} value={sc}>
              {SUBCATEGORY_LABELS_BN[sc]}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as FilterMode)}
          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
        >
          <option value="all">সকল অবস্থা</option>
          <option value="unverified">যাচাইয়ের অপেক্ষায়</option>
          <option value="missing_answer">উত্তর নেই</option>
          <option value="missing_explanation">মূল ব্যাখ্যা নেই</option>
          <option value="duplicate">ডুপ্লিকেট সতর্কতা</option>
          <option value="important">গুরুত্বপূর্ণ</option>
          <option value="difficult">কঠিন</option>
          <option value="mcq">শুধু MCQ</option>
          <option value="written">শুধু লিখিত</option>
        </select>
      </div>

      {/* Question Cards */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            কোনো প্রশ্ন পাওয়া যায়নি
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ফিল্টার পরিবর্তন করুন অথবা নতুন পৃষ্ঠা OCR করে প্রশ্ন সংগ্রহ করুন।
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const hasOriginalExp =
              q.originalExplanation && q.originalExplanation !== 'Explanation not available';
            return (
              <article
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
              >
                {/* Quiet unboxed metadata line */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
                    <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                      #{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.questionType === 'mcq' ? 'MCQ' : 'লিখিত'}</span>
                    {q.chapterName && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{q.chapterName}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{SUBCATEGORY_LABELS_BN[q.subcategory]}</span>
                    {q.literaryWork && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{q.literaryWork}</span>
                      </>
                    )}
                    {q.examNameYear && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-700 dark:text-slate-300">{q.examNameYear}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenVerifyPage(Math.max(1, q.pageNumber))}
                      className="inline-flex items-center gap-1 text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      <FileSearch className="w-3 h-3" />
                      <span>
                        PDF পৃষ্ঠা {q.pageNumber}
                        {q.printedPageNumber ? ` (বই: ${q.printedPageNumber})` : ''}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {q.duplicateStatus === 'warning' && (
                      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5" /> ডুপ্লিকেট সতর্কতা
                      </span>
                    )}
                    {q.verified ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> যাচাইকৃত
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-400">যাচাই বাকি</span>
                    )}
                  </div>
                </div>

                {/* Verbatim question */}
                <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap">
                  {q.questionText}
                </h3>

                {/* Options */}
                {q.options.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect =
                        q.correctAnswer &&
                        (opt.trim() === q.correctAnswer.trim() ||
                          opt.toLowerCase().includes(q.correctAnswer.trim().toLowerCase()));
                      return (
                        <li
                          key={oIdx}
                          className={`rounded-lg border px-3 py-2 ${
                            isCorrect
                              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-medium'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                          }`}
                        >
                          {opt}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {/* Answer line */}
                <div className="text-sm">
                  <span className="font-medium text-slate-500 dark:text-slate-400">সঠিক উত্তর: </span>
                  {q.correctAnswer ? (
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {q.correctAnswer}
                    </span>
                  ) : (
                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                      উত্তরপত্র এই পৃষ্ঠায় পাওয়া যায়নি (ম্যানুয়ালি যুক্ত করুন)
                    </span>
                  )}
                </div>

                {/* Additional merged source references */}
                {q.additionalSources && q.additionalSources.length > 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    মার্জকৃত অতিরিক্ত সূত্র:{' '}
                    {q.additionalSources
                      .map(
                        (s) =>
                          `PDF পৃষ্ঠা ${s.pageNumber}${s.examNameYear ? ` (${s.examNameYear})` : ''}`,
                      )
                      .join(', ')}
                  </p>
                )}

                {/* Two strictly separated explanation sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      A. মূল বইয়ের ব্যাখ্যা
                    </div>
                    <p
                      className={`text-xs leading-relaxed whitespace-pre-wrap ${
                        hasOriginalExp
                          ? 'text-slate-700 dark:text-slate-300'
                          : 'text-slate-500 dark:text-slate-500 italic'
                      }`}
                    >
                      {q.originalExplanation || 'Explanation not available'}
                    </p>
                  </div>

                  <div className="rounded-lg border border-teal-200/80 dark:border-teal-900/70 bg-teal-50/40 dark:bg-teal-950/20 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F5C6E] dark:text-teal-300">
                        B. AI অতিরিক্ত ব্যাখ্যা (আলাদা শিক্ষামূলক নোট)
                      </span>
                      <button
                        type="button"
                        disabled={aiLoadingId === q.id}
                        onClick={() => handleGenerateAi(q.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
                      >
                        {aiLoadingId === q.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Sparkles className="w-3 h-3" />
                        )}
                        <span>{q.aiExplanation ? 'পুনরায় তৈরি' : 'AI ব্যাখ্যা তৈরি'}</span>
                      </button>
                    </div>
                    {q.aiExplanation ? (
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                        {q.aiExplanation}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        সহজ বাংলায় পরীক্ষার টিপসসহ অতিরিক্ত ব্যাখ্যা পেতে &ldquo;AI ব্যাখ্যা
                        তৈরি&rdquo; বাটনে ক্লিক করুন।
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onPatchQuestion(q.id, {
                          verified: !q.verified,
                          needsReview: q.verified ? q.needsReview : false,
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-medium cursor-pointer transition-colors ${
                        q.verified
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{q.verified ? 'যাচাইকৃত' : 'যাচাই করুন'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onPatchQuestion(q.id, { isImportant: !q.isImportant })}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-medium cursor-pointer transition-colors ${
                        q.isImportant
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>গুরুত্বপূর্ণ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onPatchQuestion(q.id, { isDifficult: !q.isDifficult })}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-medium cursor-pointer transition-colors ${
                        q.isDifficult
                          ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>কঠিন</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditQuestion(q)}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>সম্পাদনা</span>
                    </button>
                    {confirmDeleteId === q.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteQuestion(q.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-md bg-rose-600 text-white px-2.5 py-1 text-xs font-medium cursor-pointer"
                        >
                          মুছে ফেলুন
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md bg-slate-200 dark:bg-slate-700 px-2 py-1 text-xs cursor-pointer"
                        >
                          না
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(q.id)}
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>মুছুন</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
