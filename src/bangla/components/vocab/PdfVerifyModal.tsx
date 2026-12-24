import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Loader2, FileWarning } from 'lucide-react';
import { toBengaliDigits } from '../../lib/localStore';

interface PdfVerifyModalProps {
  pageNumber: number | null;
  totalPages: number;
  pdfUrl: string;
  onChangePage: (p: number) => void;
  onClose: () => void;
}

export function PdfVerifyModal({
  pageNumber,
  totalPages,
  pdfUrl,
  onChangePage,
  onClose,
}: PdfVerifyModalProps) {
  const [pdfAvailable, setPdfAvailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pageNumber) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPdfAvailable(false);

    (async () => {
      try {
        const res = await fetch(pdfUrl, { method: 'HEAD' });
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || (ct && !ct.toLowerCase().includes('pdf') && !ct.toLowerCase().includes('octet-stream'))) {
          throw new Error('compact');
        }
        if (!cancelled) setPdfAvailable(true);
      } catch {
        if (!cancelled) {
          setError(
            'কমপ্যাক্ট অফলাইন ভার্সনে ভারী মূল PDF সংযুক্ত নেই। বইয়ের সব প্রশ্ন, উত্তর ও ব্যাখ্যা অফলাইনেই সংরক্ষিত আছে।'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pageNumber, pdfUrl]);

  if (!pageNumber) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex flex-col">
      <div className="bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={pageNumber <= 1}
            onClick={() => onChangePage(pageNumber - 1)}
            className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 disabled:opacity-40 cursor-pointer"
            aria-label="Prev page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium text-stone-900 dark:text-stone-100 tabular-nums">
            মূল PDF পৃষ্ঠা {toBengaliDigits(pageNumber)} / {toBengaliDigits(totalPages)}
          </span>
          <button
            type="button"
            disabled={pageNumber >= totalPages}
            onClick={() => onChangePage(pageNumber + 1)}
            className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 disabled:opacity-40 cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-medium text-stone-700 dark:text-stone-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>বন্ধ</span>
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 flex items-center justify-center">
        {loading && (
          <div className="flex items-center gap-2 text-white text-sm">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>PDF পৃষ্ঠা লোড হচ্ছে...</span>
          </div>
        )}
        {error && !loading && (
          <div className="max-w-sm rounded-2xl bg-white dark:bg-stone-900 p-6 text-center space-y-2">
            <FileWarning className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="text-sm text-stone-700 dark:text-stone-300">{error}</p>
          </div>
        )}
        {pdfAvailable && !loading && (
          <iframe
            key={`${pdfUrl}#${pageNumber}`}
            src={`${pdfUrl}#page=${pageNumber}`}
            title={`PDF page ${pageNumber}`}
            className="w-full h-full max-w-5xl min-h-[75vh] rounded-lg shadow-2xl bg-white border-0"
          />
        )}
      </div>
    </div>
  );
}
