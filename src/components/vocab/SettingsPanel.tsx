import { useRef, useState, type ChangeEvent } from 'react';
import {
  X,
  Moon,
  Sun,
  Download,
  Upload,
  PlusCircle,
  Trash2,
  Package,
  Smartphone,
  FileSearch,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { UserState } from '../../types/bank';
import {
  buildBackupPayload,
  mergeUserStates,
  parseBackupPayload,
  toBengaliDigits,
} from '../../lib/localStore';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  bookTitle: string;
  totalQuestions: number;
  totalWriters: number;
  processedPages: number;
  totalPdfPages: number;
  state: UserState;
  onUpdateState: (patch: Partial<UserState>) => void;
  onRestoreState: (next: UserState) => void;
  onResetProgress: () => void;
  onAddQuestion: () => void;
  onOpenPdfVerify: (page: number) => void;
}

export function SettingsPanel({
  open,
  onClose,
  bookTitle,
  totalQuestions,
  totalWriters,
  processedPages,
  totalPdfPages,
  state,
  onUpdateState,
  onRestoreState,
  onResetProgress,
  onAddQuestion,
  onOpenPdfVerify,
}: SettingsPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleExport = () => {
    const payload = buildBackupPayload(state);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bornosathi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({ kind: 'ok', text: 'ব্যাকআপ ফাইল ডাউনলোড হয়েছে।' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseBackupPayload(text);
      if (!parsed) {
        setNotice({ kind: 'err', text: 'অবৈধ ব্যাকআপ JSON ফাইল।' });
        return;
      }
      onRestoreState(mergeUserStates(state, parsed));
      setNotice({ kind: 'ok', text: 'ব্যাকআপ সফলভাবে রিস্টোর হয়েছে (মার্জ করা হয়েছে)।' });
    } catch {
      setNotice({ kind: 'err', text: 'ফাইল পড়তে সমস্যা হয়েছে।' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div className="w-full max-w-md bg-stone-50 dark:bg-stone-950 h-full overflow-y-auto border-l border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col">
        <div className="sticky top-0 z-10 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 px-5 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              সেটিংস ও ডাউনলোড
            </h2>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              PWA, Netlify প্যাক, ব্যাকআপ ও পছন্দসমূহ
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {notice && (
            <div
              className={`rounded-xl p-3 text-xs flex items-start gap-2 border ${
                notice.kind === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}
            >
              {notice.kind === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{notice.text}</span>
            </div>
          )}

          {/* PWA Install Section */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <Smartphone className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>PWA অফলাইন অ্যাপ ইনস্টল</span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              মোবাইল বা কম্পিউটারে ইনস্টল করলে সব {toBengaliDigits(totalQuestions)}টি প্রশ্ন ও আপনার স্টার (★), প্রগতি ইন্টারনেট ছাড়াই চলবে।
            </p>
            <PWAInstallButton />
          </section>

          {/* Compact Netlify Deploy Package Download */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <Package className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Netlify ও PWA কমপ্যাক্ট প্যাক</span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              ভারী ৩৬MB PDF বাদ দিয়ে তৈরি প্রস্তুত Netlify স্ট্যাটিক ZIP। সরাসরি{' '}
              <span className="font-medium text-stone-700 dark:text-stone-200">app.netlify.com/drop</span>-এ
              ড্র্যাগ করে আপলোড করলেই লাইভ PWA সাইট চালু হবে।
            </p>
            <a
              href="/downloads/bornosathi-netlify-compact.zip"
              download="bornosathi-netlify-compact.zip"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-medium text-sm px-4 py-2.5 transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Netlify Compact ZIP ডাউনলোড</span>
            </a>
          </section>

          {/* Appearance & Preferences */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">পছন্দসমূহ</h3>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-stone-700 dark:text-stone-300">থিম</span>
              <button
                type="button"
                onClick={() =>
                  onUpdateState({ theme: state.theme === 'dark' ? 'light' : 'dark' })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 px-3 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 cursor-pointer"
              >
                {state.theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{state.theme === 'dark' ? 'হালকা মোড' : 'ডার্ক মোড'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-stone-700 dark:text-stone-300">দৈনিক অনুশীলন লক্ষ্য</span>
              <select
                value={state.dailyGoal}
                onChange={(e) => onUpdateState({ dailyGoal: Number(e.target.value) })}
                className="rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100"
              >
                {[10, 20, 30, 50, 100].map((n) => (
                  <option key={n} value={n}>
                    {toBengaliDigits(n)}টি প্রশ্ন
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-sm text-stone-700 dark:text-stone-300">
                মডেল টেস্টে নেগেটিভ মার্ক (-০.৫)
              </span>
              <input
                type="checkbox"
                checked={state.negativeMarking}
                onChange={(e) => onUpdateState({ negativeMarking: e.target.checked })}
                className="accent-emerald-700 w-4 h-4"
              />
            </label>
          </section>

          {/* Study Database & Backup */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-2.5">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              ব্যাকআপ ও প্রশ্ন ব্যবস্থাপনা
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {bookTitle} · {toBengaliDigits(processedPages)}/{toBengaliDigits(totalPdfPages)} পৃষ্ঠা ·{' '}
              {toBengaliDigits(totalWriters)} জন লেখক · {toBengaliDigits(totalQuestions)}টি প্রশ্ন
            </p>

            <button
              type="button"
              onClick={() => {
                onClose();
                onAddQuestion();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 px-3 py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>নতুন প্রশ্ন যোগ করুন</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPdfVerify(3);
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 px-3 py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 cursor-pointer"
            >
              <FileSearch className="w-4 h-4" />
              <span>মূল PDF পৃষ্ঠা যাচাই করুন</span>
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-xs font-medium py-2.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON ব্যাকআপ</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 text-xs font-medium py-2.5 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>রিস্টোর করুন</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </section>

          {/* Reset Progress */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-medium py-2.5 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>অগ্রগতি রিসেট করুন (প্রশ্ন নিরাপদ থাকবে)</span>
              </button>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-rose-700 dark:text-rose-300">
                  সব স্টার (★), ভুল/সঠিক হিসাব, কঠিন ও মডেল টেস্টের ইতিহাস মুছে যাবে। আপনি কি নিশ্চিত?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 rounded-xl border border-stone-200 dark:border-stone-700 py-2 text-xs font-medium cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      setNotice({ kind: 'ok', text: 'অগ্রগতি রিসেট হয়েছে।' });
                    }}
                    className="flex-1 rounded-xl bg-rose-600 text-white py-2 text-xs font-semibold cursor-pointer"
                  >
                    হ্যাঁ, রিসেট করুন
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
