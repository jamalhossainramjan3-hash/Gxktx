import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Save,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { BookSource, OcrPageRecord, QuestionRecord } from '../types.ts';
import { openPdfDocument, renderPdfPageToImage } from '../lib/pdfRenderer.ts';

interface VerificationViewProps {
  activeBook: BookSource | null;
  pageNumber: number;
  pages: Record<string, OcrPageRecord>;
  questions: QuestionRecord[];
  defaultSpreadMode: boolean;
  onChangePage: (pageNum: number) => void;
  onReprocessPage: (
    pageNumber: number,
    splitHalf: 'full' | 'left' | 'right',
    rotationOffset: number,
  ) => Promise<void>;
  onUpdatePageRawText: (pageRecordId: string, rawText: string, markReviewed: boolean) => Promise<void>;
  onEditQuestion: (q: QuestionRecord) => void;
  onAddQuestionOnPage: (pageNumber: number) => void;
  onPatchQuestion: (id: string, patch: Partial<QuestionRecord>) => Promise<void>;
}

export function VerificationView({
  activeBook,
  pageNumber,
  pages,
  questions,
  defaultSpreadMode,
  onChangePage,
  onReprocessPage,
  onUpdatePageRawText,
  onEditQuestion,
  onAddQuestionOnPage,
  onPatchQuestion,
}: VerificationViewProps) {
  const [splitView, setSplitView] = useState<'full' | 'left' | 'right'>('full');
  const [rotationOffset, setRotationOffset] = useState(0);
  const [zoom, setZoom] = useState(1.2);
  const [imageUrl, setImageUrl] = useState('');
  const [rendering, setRendering] = useState(false);
  const [renderError, setRenderError] = useState('');
  const [rightTab, setRightTab] = useState<'questions' | 'raw'>('questions');
  const [selectedHalfFilter, setSelectedHalfFilter] = useState<'all' | 'full' | 'left' | 'right'>('all');
  const [rawDraft, setRawDraft] = useState('');
  const [savingRaw, setSavingRaw] = useState(false);
  const [reprocessing, setReprocessing] = useState(false);
  const [jumpInput, setJumpInput] = useState(String(pageNumber));

  const totalPages = activeBook?.totalPages || 0;

  useEffect(() => {
    setJumpInput(String(pageNumber));
  }, [pageNumber]);

  const pageRecords = useMemo(() => {
    if (!activeBook) return [];
    return Object.values(pages).filter(
      (p) => p.bookId === activeBook.id && p.pageNumber === pageNumber,
    );
  }, [activeBook, pages, pageNumber]);

  const activeRawRecord = useMemo(() => {
    if (selectedHalfFilter !== 'all') {
      return pageRecords.find((r) => (r.splitHalf || 'full') === selectedHalfFilter) || pageRecords[0];
    }
    return pageRecords[0];
  }, [pageRecords, selectedHalfFilter]);

  useEffect(() => {
    setRawDraft(activeRawRecord?.rawText || '');
  }, [activeRawRecord?.id, activeRawRecord?.rawText]);

  const pageQuestions = useMemo(() => {
    return questions.filter(
      (q) =>
        q.pageNumber === pageNumber &&
        (!activeBook || q.bookId === activeBook.id) &&
        (selectedHalfFilter === 'all' || (q.splitHalf || 'full') === selectedHalfFilter),
    );
  }, [questions, pageNumber, activeBook, selectedHalfFilter]);

  useEffect(() => {
    let cancelled = false;
    async function render() {
      if (!activeBook) {
        setImageUrl('');
        return;
      }
      setRendering(true);
      setRenderError('');
      try {
        const pdf = await openPdfDocument(activeBook);
        const res = await renderPdfPageToImage(pdf, pageNumber, {
          scale: zoom,
          rotationOffset,
          splitHalf: splitView,
          maxDimension: 2000,
          jpegQuality: 0.88,
        });
        if (!cancelled) setImageUrl(res.dataUrl);
      } catch (err) {
        if (!cancelled) {
          setRenderError(err instanceof Error ? err.message : 'PDF পৃষ্ঠা লোড করা যায়নি।');
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    }
    render();
    return () => {
      cancelled = true;
    };
  }, [activeBook, pageNumber, zoom, rotationOffset, splitView]);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.max(1, Math.min(totalPages || 1, Number(jumpInput) || 1));
    onChangePage(num);
  };

  const handleReOcr = async (half: 'full' | 'left' | 'right') => {
    setReprocessing(true);
    try {
      await onReprocessPage(pageNumber, half, rotationOffset);
    } finally {
      setReprocessing(false);
    }
  };

  const handleSaveRaw = async (markReviewed: boolean) => {
    if (!activeRawRecord) return;
    setSavingRaw(true);
    try {
      await onUpdatePageRawText(activeRawRecord.id, rawDraft, markReviewed);
    } finally {
      setSavingRaw(false);
    }
  };

  if (!activeBook) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500">
        যাচাই করার জন্য প্রথমে একটি PDF বই আপলোড করুন।
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            পাশাপাশি PDF ও OCR যাচাই
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            মূল বইয়ের পৃষ্ঠার সাথে সংগৃহীত প্রশ্ন ও লেখা মিলিয়ে সম্পাদনা করুন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <button
              type="button"
              disabled={pageNumber <= 1}
              onClick={() => onChangePage(pageNumber - 1)}
              className="p-2 text-slate-600 dark:text-slate-300 disabled:opacity-30 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <form onSubmit={handleJump} className="flex items-center gap-1 px-1">
              <input
                type="number"
                min={1}
                max={totalPages}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-12 text-center text-xs font-mono-num bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none"
              />
              <span className="text-xs text-slate-400 font-mono-num">/ {totalPages}</span>
            </form>
            <button
              type="button"
              disabled={pageNumber >= totalPages}
              onClick={() => onChangePage(pageNumber + 1)}
              className="p-2 text-slate-600 dark:text-slate-300 disabled:opacity-30 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={reprocessing}
            onClick={() =>
              handleReOcr(splitView !== 'full' ? splitView : defaultSpreadMode ? 'left' : 'full')
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-3 py-2 text-xs font-medium text-white cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {reprocessing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
            <span>
              {splitView !== 'full'
                ? `এই অংশ (${splitView === 'left' ? 'বাম' : 'ডান'}) OCR করুন`
                : 'পৃষ্ঠাটি পুনরায় OCR করুন'}
            </span>
          </button>
        </div>
      </div>

      {/* Side-by-side layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Original PDF page viewer */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-1">
              {(['full', 'left', 'right'] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setSplitView(h)}
                  className={`px-2.5 py-1 rounded-md cursor-pointer ${
                    splitView === h
                      ? 'bg-[#0F5C6E] text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {h === 'full' ? 'পূর্ণ' : h === 'left' ? 'বাম' : 'ডান'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setRotationOffset((r) => (r + 270) % 360)}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="Rotate left 90°"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setRotationOffset((r) => (r + 90) % 360)}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="Rotate right 90°"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.2).toFixed(1))))}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono-num text-xs text-slate-500 px-1">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.2).toFixed(1))))}
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-slate-100 dark:bg-slate-950 overflow-auto max-h-[72vh] min-h-[420px] flex items-center justify-center p-3">
            {rendering ? (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin" /> পৃষ্ঠা লোড হচ্ছে...
              </div>
            ) : renderError ? (
              <div className="text-xs text-rose-600 dark:text-rose-400 text-center max-w-sm">
                {renderError}
              </div>
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={`Original PDF page ${pageNumber}`}
                className="max-w-none w-auto shadow-md bg-white"
              />
            ) : null}
          </div>
        </section>

        {/* Right: Extracted questions & raw OCR text */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col max-h-[78vh]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setRightTab('questions')}
                className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                  rightTab === 'questions'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                সংগৃহীত প্রশ্ন ({pageQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setRightTab('raw')}
                className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                  rightTab === 'raw'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                মূল OCR টেক্সট
              </button>
            </div>

            <div className="flex items-center gap-2">
              {pageRecords.length > 1 && (
                <select
                  value={selectedHalfFilter}
                  onChange={(e) =>
                    setSelectedHalfFilter(e.target.value as 'all' | 'full' | 'left' | 'right')
                  }
                  className="rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs"
                >
                  <option value="all">উভয় অংশ</option>
                  <option value="left">বাম পৃষ্ঠা</option>
                  <option value="right">ডান পৃষ্ঠা</option>
                </select>
              )}
              <button
                type="button"
                onClick={() => onAddQuestionOnPage(pageNumber)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" /> প্রশ্ন যোগ
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {rightTab === 'questions' ? (
              pageQuestions.length === 0 ? (
                <div className="py-12 text-center space-y-2 text-xs text-slate-500">
                  <p>এই পৃষ্ঠা থেকে এখনো কোনো প্রশ্ন সংগ্রহ করা হয়নি।</p>
                  <p>উপরের &ldquo;পৃষ্ঠাটি পুনরায় OCR করুন&rdquo; বাটনে ক্লিক করে স্ক্যান করুন।</p>
                </div>
              ) : (
                pageQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        #{idx + 1} · {q.questionType === 'mcq' ? 'MCQ' : 'লিখিত'} ·{' '}
                        {q.chapterName}
                        {q.splitHalf && q.splitHalf !== 'full' ? ` (${q.splitHalf})` : ''}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onPatchQuestion(q.id, { verified: !q.verified, needsReview: false })
                          }
                          className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                            q.verified
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{q.verified ? 'যাচাইকৃত' : 'যাচাই'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditQuestion(q)}
                          className="inline-flex items-center gap-1 text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> সম্পাদনা
                        </button>
                      </div>
                    </div>

                    <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                      {q.questionText}
                    </div>

                    {q.options.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-600 dark:text-slate-300">
                        {q.options.map((o, i) => (
                          <div key={i}>{o}</div>
                        ))}
                      </div>
                    )}

                    <div className="text-xs">
                      <span className="text-slate-500">উত্তর: </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {q.correctAnswer || 'উল্লেখ নেই'}
                      </span>
                    </div>

                    {q.originalExplanation &&
                      q.originalExplanation !== 'Explanation not available' && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap border-t border-slate-100 dark:border-slate-800 pt-2">
                          {q.originalExplanation}
                        </p>
                      )}
                  </div>
                ))
              )
            ) : !activeRawRecord ? (
              <div className="py-12 text-center text-xs text-slate-500">
                এই পৃষ্ঠাটি এখনো OCR করা হয়নি।
              </div>
            ) : (
              <div className="space-y-3">
                {activeRawRecord.reviewReason && (
                  <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                    রিভিউ নোট: {activeRawRecord.reviewReason}
                  </div>
                )}

                {activeRawRecord.answerKeyText && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs space-y-1">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">
                      উত্তরপত্র (শনাক্তকৃত)
                    </div>
                    <p className="whitespace-pre-wrap text-slate-600 dark:text-slate-300">
                      {activeRawRecord.answerKeyText}
                    </p>
                  </div>
                )}

                <textarea
                  rows={18}
                  value={rawDraft}
                  onChange={(e) => setRawDraft(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-xs leading-relaxed text-slate-900 dark:text-slate-100"
                />

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={savingRaw}
                    onClick={() => handleSaveRaw(false)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> সংরক্ষণ
                  </button>
                  <button
                    type="button"
                    disabled={savingRaw}
                    onClick={() => handleSaveRaw(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> যাচাইকৃত হিসেবে চিহ্নিত
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
