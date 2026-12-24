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
  ArrowLeft,
} from 'lucide-react';
import type { UserState } from '../../types/bank';
import {
  buildBackupPayload,
  mergeUserStates,
  parseBackupPayload,
  toBengaliDigits,
} from '../../lib/localStore';
import {
  loadBookProgress,
  mergeBookProgress,
  normalizeBookProgress,
  saveBookProgress,
} from '../../types/book';
import {
  downloadBlob,
  generateNetlifyDeployZip,
  NETLIFY_PWA_ZIP_FILENAME,
} from '../../../services/zipExportService';
import { BACKUP_UPDATED_EVENT } from '../../../services/totalBackupService';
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
  totalQuestions,
  totalWriters,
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
  const [isZipBusy, setIsZipBusy] = useState(false);

  if (!open) return null;

  const bookProgress = loadBookProgress();

  const handleExport = () => {
    const payload = {
      ...buildBackupPayload(state),
      bookProgress: loadBookProgress(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `bornosathi-backup-${new Date().toISOString().slice(0, 10)}.json`);
    setNotice({ kind: 'ok', text: 'প্রশ্ন ও বইয়ের নোটবুক ব্যাকআপ ডাউনলোড হয়েছে।' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const raw = JSON.parse(text) as Record<string, unknown>;
      const parsed = parseBackupPayload(text);
      if (!parsed) {
        setNotice({ kind: 'err', text: 'অবৈধ ব্যাকআপ JSON ফাইল।' });
        return;
      }
      onRestoreState(mergeUserStates(state, parsed));
      if (raw?.bookProgress) {
        const incomingBook = normalizeBookProgress(raw.bookProgress);
        saveBookProgress(mergeBookProgress(loadBookProgress(), incomingBook));
        window.dispatchEvent(new CustomEvent(BACKUP_UPDATED_EVENT, { detail: { modules: ['bangla'] } }));
      }
      setNotice({ kind: 'ok', text: 'ব্যাকআপ সফলভাবে রিস্টোর হয়েছে (মার্জ করা হয়েছে)।' });
    } catch {
      setNotice({ kind: 'err', text: 'ফাইল পড়তে সমস্যা হয়েছে।' });
    } finally {
      e.target.value = '';
    }
  };

  const handleDownloadNetlifyZip = async () => {
    setIsZipBusy(true);
    setNotice(null);
    try {
      const { blob, isProductionBundle } = await generateNetlifyDeployZip();
      downloadBlob(blob, NETLIFY_PWA_ZIP_FILENAME);
      setNotice({
        kind: isProductionBundle ? 'ok' : 'err',
        text: isProductionBundle
          ? 'সম্পূর্ণ IBA Netlify ZIP ডাউনলোড হয়েছে। app.netlify.com/drop-এ আপলোড করুন।'
          : 'প্রোডাকশন বিল্ড ZIP পাওয়া যায়নি; টেমপ্লেট ZIP ডাউনলোড হয়েছে।',
      });
    } catch {
      setNotice({ kind: 'err', text: 'Netlify ZIP তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।' });
    } finally {
      setIsZipBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end iba-enter-fade">
      <div className="w-full max-w-md bg-stone-50 dark:bg-stone-950 h-full overflow-y-auto border-l border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col">
        <div className="sticky top-0 z-10 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 px-4 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="ফিরে যান"
              className="p-2 -ml-1 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              সেটিংস
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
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

          {/* Backup & Restore (Questions + BOOK reading progress) */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              ব্যাকআপ ও রিস্টোর
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {toBengaliDigits(totalQuestions)}টি প্রশ্ন · {toBengaliDigits(totalWriters)} লেখক · বই পঠিত{' '}
              {toBengaliDigits(bookProgress.readKeys.length)} · সংরক্ষিত{' '}
              {toBengaliDigits(bookProgress.bookmarkedKeys.length)}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-xs font-semibold py-2.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>ব্যাকআপ নিন</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 text-xs font-semibold py-2.5 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>রিস্টোর করুন</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </section>

          {/* Netlify Deploy Package */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <Package className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Netlify ও PWA ZIP</span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              সম্পূর্ণ অ্যাপ (Vocab, Math, TOEFL ও বাংলা) — <span className="font-medium text-stone-700 dark:text-stone-200">app.netlify.com/drop</span>-এ ড্র্যাগ করে আপলোড করুন।
            </p>
            <button
              type="button"
              onClick={() => void handleDownloadNetlifyZip()}
              disabled={isZipBusy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-semibold text-sm px-4 py-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isZipBusy ? 'ZIP তৈরি হচ্ছে…' : 'Netlify ZIP ডাউনলোড'}</span>
            </button>
          </section>

          {/* PWA Install */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <Smartphone className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>অফলাইন অ্যাপ ইনস্টল</span>
            </div>
            <PWAInstallButton />
          </section>

          {/* Preferences */}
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
              <span className="text-sm text-stone-700 dark:text-stone-300">দৈনিক লক্ষ্য</span>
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

          {/* Tools */}
          <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-2">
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
              <span>মূল PDF স্ক্যান যাচাই</span>
            </button>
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
                <span>অগ্রগতি রিসেট করুন</span>
              </button>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-rose-700 dark:text-rose-300">
                  সব স্টার, উত্তর ও মডেল টেস্টের ইতিহাস মুছে যাবে। আপনি কি নিশ্চিত?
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
                    হ্যাঁ, রিসেট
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
