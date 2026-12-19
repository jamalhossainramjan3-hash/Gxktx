import { useState } from 'react';
import { Download, CheckCircle2, Share, PlusSquare, X, WifiOff } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>অ্যাপ হিসেবে ইনস্টল করা আছে</span>
      </div>
    );
  }

  return (
    <>
      {isInstallable ? (
        <button
          type="button"
          onClick={install}
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm w-full sm:w-auto'
          }`}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>অ্যাপ ইনস্টল করুন (PWA)</span>
        </button>
      ) : isIOS ? (
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm w-full sm:w-auto'
          }`}
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>iPhone/iPad-এ ইনস্টল করুন</span>
        </button>
      ) : (
        <p className="text-xs text-stone-500 dark:text-stone-400">
          ব্রাউজারের মেনু (⋮) থেকে <strong className="text-stone-700 dark:text-stone-200">Install app / Add to Home screen</strong> নির্বাচন করে অফলাইনে ব্যবহার করুন।
        </p>
      )}

      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                iOS Safari-তে ইনস্টল করার নিয়ম
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="p-1 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-3 text-sm text-stone-700 dark:text-stone-300">
              <li className="flex items-start gap-2.5">
                <Share className="w-4 h-4 mt-0.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>১. Safari-এর নিচের <strong>Share</strong> বাটনে ট্যাপ করুন।</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PlusSquare className="w-4 h-4 mt-0.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>২. স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>৩. উপরে ডানে <strong>Add</strong> চাপুন। এরপর ইন্টারনেট ছাড়াই পড়তে পারবেন।</span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 py-2 text-sm font-medium"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;
  return (
    <div className="bg-amber-100 dark:bg-amber-950/60 border-b border-amber-200 dark:border-amber-800/70 px-4 py-1.5 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>অফলাইন মোড চালু আছে — সব প্রশ্ন ও অগ্রগতি আপনার ডিভাইসে সংরক্ষিত আছে</span>
    </div>
  );
}
