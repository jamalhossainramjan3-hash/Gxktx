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
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pageNumber) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setImgUrl(null);

    (async () => {
      try {
        const res = await fetch(pdfUrl, { method: 'HEAD' });
        if (!res.ok) {
          throw new Error('compact');
        }
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        const task = pdfjs.getDocument({ url: pdfUrl });
        const doc = await task.promise;
        const page = await doc.getPage(Math.min(Math.max(1, pageNumber), doc.numPages));
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('canvas');
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        await task.destroy();
        if (!cancelled) setImgUrl(dataUrl);
      } catch (err) {
        if (!cancelled) {
          const msg = err instanceof Error && err.message === 'compact'
            ? 'কমপ্যাক্ট Netlify ভার্সনে ভারী ৩৬MB PDF সংযুক্ত নেই। সব প্রশ্ন ও ব্যাখ্যা অফলাইনেই আছে।'
            : 'এই পৃষ্ঠাটি প্রদর্শন করা যায়নি।';
          setError(msg);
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
        {imgUrl && !loading && (
          <img
            src={imgUrl}
            alt={`PDF page ${pageNumber}`}
            className="max-w-full rounded-lg shadow-2xl bg-white"
          />
        )}
      </div>
    </div>
  );
}
