import { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileUp,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Square,
  XCircle,
} from 'lucide-react';
import type { BookSource, OcrPageRecord, PageStatus } from '../types.ts';

export interface OcrLogEntry {
  id: string;
  pageNumber: number;
  splitHalf: 'full' | 'left' | 'right';
  status: 'ok' | 'flagged' | 'error';
  message: string;
  questionsAdded: number;
  timestamp: string;
}

interface UploadOcrViewProps {
  books: BookSource[];
  activeBook: BookSource | null;
  pages: Record<string, OcrPageRecord>;
  isRunning: boolean;
  isPaused: boolean;
  currentPage: number;
  currentHalf: 'full' | 'left' | 'right';
  currentPreviewUrl: string;
  logs: OcrLogEntry[];
  spreadMode: boolean;
  rotationOffset: 0 | 90 | 180 | 270;
  autoAiExplanation: boolean;
  rangeStart: number;
  rangeEnd: number;
  onChangeSpreadMode: (v: boolean) => void;
  onChangeRotation: (v: 0 | 90 | 180 | 270) => void;
  onChangeAutoAi: (v: boolean) => void;
  onChangeRange: (start: number, end: number) => void;
  onUploadPdfFile: (file: File) => Promise<void>;
  onSelectBook: (bookId: string) => void;
  onStartOcr: (mode: 'remaining' | 'range' | 'failed') => void;
  onPauseOcr: () => void;
  onResumeOcr: () => void;
  onStopOcr: () => void;
  onOpenVerifyPage: (pageNumber: number) => void;
}

export function UploadOcrView({
  books,
  activeBook,
  pages,
  isRunning,
  isPaused,
  currentPage,
  currentHalf,
  currentPreviewUrl,
  logs,
  spreadMode,
  rotationOffset,
  autoAiExplanation,
  rangeStart,
  rangeEnd,
  onChangeSpreadMode,
  onChangeRotation,
  onChangeAutoAi,
  onChangeRange,
  onUploadPdfFile,
  onSelectBook,
  onStartOcr,
  onPauseOcr,
  onResumeOcr,
  onStopOcr,
  onOpenVerifyPage,
}: UploadOcrViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const totalPages = activeBook?.totalPages || 0;

  // Aggregate status per PDF page number
  const pageStatusByNumber = new Map<
    number,
    { status: PageStatus; qCount: number; needsReview: boolean; reason?: string }
  >();
  if (activeBook) {
    for (const rec of Object.values(pages)) {
      if (rec.bookId !== activeBook.id) continue;
      const prev = pageStatusByNumber.get(rec.pageNumber);
      const qCount = (prev?.qCount || 0) + (rec.extractedQuestionIds?.length || 0);
      let status: PageStatus = rec.status;
      if (prev) {
        if (prev.status === 'failed' || rec.status === 'failed') status = 'failed';
        else if (prev.status === 'flagged' || rec.status === 'flagged') status = 'flagged';
        else if (prev.status === 'processing' || rec.status === 'processing') status = 'processing';
        else status = 'done';
      }
      pageStatusByNumber.set(rec.pageNumber, {
        status,
        qCount,
        needsReview: Boolean(prev?.needsReview || rec.needsReview),
        reason: rec.reviewReason || prev?.reason,
      });
    }
  }

  let doneCount = 0;
  let flaggedCount = 0;
  let failedCount = 0;
  for (const info of pageStatusByNumber.values()) {
    if (info.status === 'done') doneCount++;
    else if (info.status === 'flagged') flaggedCount++;
    else if (info.status === 'failed') failedCount++;
  }
  const pendingCount = Math.max(0, totalPages - doneCount - flaggedCount - failedCount);
  const pct =
    totalPages > 0 ? Math.min(100, Math.round(((doneCount + flaggedCount) / totalPages) * 100)) : 0;

  const handleFile = async (file: File | null | undefined) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('অনুগ্রহ করে শুধুমাত্র PDF ফাইল আপলোড করুন।');
      return;
    }
    setUploadError('');
    setUploading(true);
    try {
      await onUploadPdfFile(file);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'PDF আপলোড করতে সমস্যা হয়েছে।');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            PDF আপলোড ও AI OCR পাইপলাইন
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            বড় ও স্ক্যানকৃত বাংলা/ইংরেজি বইয়ের প্রতিটি পৃষ্ঠা ব্যাচ আকারে OCR ও প্রশ্ন সংগ্রহ করুন।
            প্রতিটি পৃষ্ঠা শেষে স্বয়ংক্রিয়ভাবে চেকপয়েন্ট সংরক্ষিত হয়।
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
          <span>নতুন PDF আপলোড</span>
        </button>
      </div>

      {uploadError && (
        <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <XCircle className="w-4 h-4 shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Drag & drop area when no book or adding new */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`rounded-xl border border-dashed p-5 transition-colors ${
          isDragging
            ? 'border-[#0F5C6E] bg-teal-50/50 dark:border-teal-400 dark:bg-teal-950/30'
            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-[#0F5C6E] dark:text-teal-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {activeBook ? activeBook.title : 'PDF বই টেনে এখানে ছেড়ে দিন'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {activeBook
                  ? `${activeBook.fileName} · মোট ${activeBook.totalPages} PDF পৃষ্ঠা${activeBook.isSpread ? ' (২ পৃষ্ঠার স্প্রেড)' : ''}`
                  : 'যেকোনো বাংলা বা ইংরেজি স্ক্যানকৃত PDF সমর্থিত (৫০০+ পৃষ্ঠা পর্যন্ত)।'}
              </div>
            </div>
          </div>

          {books.length > 1 && (
            <select
              value={activeBook?.id || ''}
              onChange={(e) => onSelectBook(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.totalPages} পৃষ্ঠা)
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {activeBook && (
        <>
          {/* OCR Settings & Controls */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  স্ক্যান মোড
                </span>
                <select
                  value={spreadMode ? 'spread' : 'single'}
                  disabled={isRunning}
                  onChange={(e) => onChangeSpreadMode(e.target.value === 'spread')}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
                >
                  <option value="spread">২ পৃষ্ঠার স্প্রেড (বাম + ডান আলাদা করে)</option>
                  <option value="single">একক পৃষ্ঠা (পূর্ণ PDF পৃষ্ঠা)</option>
                </select>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  ডিফল্ট রোটেশন
                </span>
                <select
                  value={rotationOffset}
                  disabled={isRunning}
                  onChange={(e) =>
                    onChangeRotation(Number(e.target.value) as 0 | 90 | 180 | 270)
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
                >
                  <option value={0}>স্বয়ংক্রিয় / ০°</option>
                  <option value={90}>৯০° ডানে ঘোরানো</option>
                  <option value={180}>১৮০° উল্টানো</option>
                  <option value={270}>২৭০° / ৯০° বামে</option>
                </select>
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 block">
                  নির্দিষ্ট পৃষ্ঠা রেঞ্জ
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    disabled={isRunning}
                    value={rangeStart}
                    onChange={(e) =>
                      onChangeRange(
                        Math.max(1, Math.min(totalPages, Number(e.target.value) || 1)),
                        rangeEnd,
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs font-mono-num text-slate-800 dark:text-slate-200"
                  />
                  <span className="text-xs text-slate-400">—</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    disabled={isRunning}
                    value={rangeEnd}
                    onChange={(e) =>
                      onChangeRange(
                        rangeStart,
                        Math.max(rangeStart, Math.min(totalPages, Number(e.target.value) || totalPages)),
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs font-mono-num text-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoAiExplanation}
                  disabled={isRunning}
                  onChange={(e) => onChangeAutoAi(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#0F5C6E]"
                />
                <span className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                  প্রতিটি MCQ-এর জন্য আলাদা AI বাংলা ব্যাখ্যা সাথে সাথে তৈরি করুন (ধীরগতির)
                </span>
              </label>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              টিপস: ওপেন করা বইটির (ওরাকল বিসিএস) প্রতিটি PDF পৃষ্ঠায় দুটি মুদ্রিত পৃষ্ঠা পাশাপাশি
              রয়েছে। তাই &ldquo;২ পৃষ্ঠার স্প্রেড&rdquo; মোড চালু রাখলে প্রতিটি বাংলা যুক্তবর্ণ দ্বিগুণ
              পরিষ্কারভাবে পড়া যাবে এবং কোনো প্রশ্ন বাদ পড়বে না।
            </p>

            {/* Primary Control Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {!isRunning ? (
                <>
                  <button
                    type="button"
                    onClick={() => onStartOcr('remaining')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 px-4 py-2 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4" />
                    <span>
                      {doneCount > 0 ? `বাকি পৃষ্ঠা চালিয়ে যান (${pendingCount})` : 'সব পৃষ্ঠা OCR শুরু করুন'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartOcr('range')}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>
                      রেঞ্জ প্রসেস করুন ({rangeStart}–{rangeEnd})
                    </span>
                  </button>
                  {(failedCount > 0 || flaggedCount > 0) && (
                    <button
                      type="button"
                      onClick={() => onStartOcr('failed')}
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/60 px-3.5 py-2 text-xs font-medium text-amber-800 dark:text-amber-300 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>ব্যর্থ/ফ্ল্যাগকৃত পুনরায় চেষ্টা ({failedCount + flaggedCount})</span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  {!isPaused ? (
                    <button
                      type="button"
                      onClick={onPauseOcr}
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-600 hover:bg-amber-700 px-4 py-2 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Pause className="w-4 h-4" />
                      <span>বিরতি (Pause)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onResumeOcr}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-4 py-2 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4" />
                      <span>আবার চালু করুন (Resume)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onStopOcr}
                    className="inline-flex items-center gap-2 rounded-lg border border-rose-300 dark:border-rose-800 px-3.5 py-2 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>বন্ধ করুন</span>
                  </button>
                </>
              )}
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                  {isRunning
                    ? isPaused
                      ? `বিরতিতে — Page ${currentPage} of ${totalPages}`
                      : `প্রসেস চলছে: Page ${currentPage} of ${totalPages}${currentHalf !== 'full' ? ` (${currentHalf === 'left' ? 'বাম পৃষ্ঠা' : 'ডান পৃষ্ঠা'})` : ''}`
                    : `সম্পন্ন: Page ${doneCount + flaggedCount} of ${totalPages}`}
                </span>
                <span className="font-mono-num text-slate-500 dark:text-slate-400">
                  সফল {doneCount} · ফ্ল্যাগ {flaggedCount} · ব্যর্থ {failedCount} · বাকি {pendingCount} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-[#0F5C6E] dark:bg-teal-500 transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </section>

          {/* Live Preview & Log Split */}
          {(isRunning || logs.length > 0) && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col">
                <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  বর্তমান পৃষ্ঠার প্রিভিউ {currentPage > 0 ? `(Page ${currentPage})` : ''}
                </h3>
                <div className="flex-1 min-h-[260px] rounded-lg bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
                  {currentPreviewUrl ? (
                    <img
                      src={currentPreviewUrl}
                      alt={`PDF page ${currentPage} preview`}
                      className="max-h-[340px] w-auto object-contain"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">পৃষ্ঠা রেন্ডার হলে এখানে দেখাবে</span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col">
                <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  সাম্প্রতিক OCR ও প্রশ্ন সংগ্রহের লগ
                </h3>
                <div className="flex-1 max-h-[340px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {logs.length === 0 ? (
                    <p className="text-xs text-slate-400 py-6 text-center">প্রসেসিং শুরু হওয়ার অপেক্ষায়...</p>
                  ) : (
                    logs.map((entry) => (
                      <div key={entry.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                        <div className="flex items-start gap-2 min-w-0">
                          {entry.status === 'ok' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : entry.status === 'flagged' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <span className="font-mono-num font-medium text-slate-800 dark:text-slate-200">
                              Page {entry.pageNumber}
                              {entry.splitHalf !== 'full'
                                ? ` (${entry.splitHalf === 'left' ? 'L' : 'R'})`
                                : ''}
                            </span>
                            <span className="text-slate-400 mx-1.5">·</span>
                            <span className="text-slate-600 dark:text-slate-300 break-words">
                              {entry.message}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenVerifyPage(entry.pageNumber)}
                          className="text-[#0F5C6E] dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          দেখুন
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Page-by-Page Status Grid */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  পৃষ্ঠাভিত্তিক অবস্থা ({totalPages} পৃষ্ঠা)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  যেকোনো পৃষ্ঠায় ক্লিক করে মূল PDF ও সংগৃহীত টেক্সট পাশাপাশি যাচাই বা পুনরায় OCR করুন।
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> সফল
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-500 inline-block" /> রিভিউ/ফ্ল্যাগ
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-rose-600 inline-block" /> ব্যর্থ
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700 inline-block" /> বাকি
                </span>
              </div>
            </div>

            <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-16 gap-1.5 max-h-[300px] overflow-y-auto pr-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => {
                const info = pageStatusByNumber.get(pNum);
                const isActive = isRunning && currentPage === pNum;
                let cls =
                  'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700';
                if (isActive) {
                  cls = 'bg-[#0F5C6E] text-white ring-2 ring-[#0F5C6E]/40';
                } else if (info?.status === 'failed') {
                  cls = 'bg-rose-600 text-white hover:bg-rose-700';
                } else if (info?.status === 'flagged' || info?.needsReview) {
                  cls = 'bg-amber-500 text-slate-950 hover:bg-amber-600';
                } else if (info?.status === 'done') {
                  cls = 'bg-emerald-600 text-white hover:bg-emerald-700';
                }

                return (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => onOpenVerifyPage(pNum)}
                    title={
                      info
                        ? `Page ${pNum}: ${info.status} (${info.qCount} questions)${info.reason ? ` - ${info.reason}` : ''}`
                        : `Page ${pNum}: Pending`
                    }
                    className={`h-8 rounded-md font-mono-num text-xs font-medium transition-colors cursor-pointer ${cls}`}
                  >
                    {pNum}
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
