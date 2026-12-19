import { useRef, useState } from 'react';
import {
  Archive,
  Database,
  Download,
  Loader2,
  Moon,
  RotateCcw,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  AppSettings,
  BookSource,
  ChapterRecord,
  QuestionRecord,
} from '../types.ts';
import type { BackupMeta } from '../lib/api.ts';
import { triggerFileDownload } from '../lib/api.ts';
import { exportChapterAsPrintablePdf } from '../lib/printExport.ts';

interface SettingsViewProps {
  settings: AppSettings;
  books: BookSource[];
  activeBook: BookSource | null;
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  backups: BackupMeta[];
  onUpdateSettings: (patch: Partial<AppSettings>) => Promise<void>;
  onCreateBackup: () => Promise<void>;
  onRestoreBackup: (fileName: string) => Promise<void>;
  onImportJson: (data: unknown, mode: 'merge' | 'replace') => Promise<void>;
  onResetBook: (bookId: string) => Promise<void>;
}

export function SettingsView({
  settings,
  books,
  activeBook,
  chapters,
  questions,
  backups,
  onUpdateSettings,
  onCreateBackup,
  onRestoreBackup,
  onImportJson,
  onResetBook,
}: SettingsViewProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [exportChapterId, setExportChapterId] = useState(chapters[0]?.id || '');
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [busyMsg, setBusyMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleImportFile = async (file: File | null | undefined) => {
    if (!file) return;
    setBusyMsg('ইমপোর্ট করা হচ্ছে...');
    setStatusMsg('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await onImportJson(parsed, importMode);
      setStatusMsg('ডেটাবেস সফলভাবে ইমপোর্ট ও সংরক্ষিত হয়েছে।');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'ইমপোর্ট ব্যর্থ হয়েছে।');
    } finally {
      setBusyMsg('');
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleExportChapterPdf = () => {
    const ch = chapters.find((c) => c.id === exportChapterId) || null;
    const list = ch ? questions.filter((q) => q.chapterId === ch.id) : questions;
    exportChapterAsPrintablePdf(ch ? ch.name : 'সম্পূর্ণ বাংলা সাহিত্য প্রশ্নব্যাংক', ch, list, true);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          সেটিংস, ডেটাবেস ও ব্যাকআপ
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          আপনার সকল OCR পৃষ্ঠা, প্রশ্ন, লেখক অধ্যায় ও ব্যাখ্যা স্থায়ী সার্ভার ডেটাবেসে সংরক্ষিত
          থাকছে।
        </p>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/30 px-4 py-3 text-xs font-medium text-[#0F5C6E] dark:text-teal-300">
          {statusMsg}
        </div>
      )}

      {/* Appearance & Study Preferences */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          অ্যাপ সেটিংস ও থিম
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              থিম মোড (Light / Dark)
            </div>
            <div className="text-xs text-slate-500">
              দীর্ঘক্ষণ পড়ার জন্য আরামদায়ক ডার্ক বা লাইট মোড নির্বাচন করুন।
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'light' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                settings.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Sun className="w-3.5 h-3.5" /> লাইট
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: 'dark' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                settings.theme === 'dark'
                  ? 'bg-slate-950 text-slate-100 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Moon className="w-3.5 h-3.5" /> ডার্ক
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
            মক টেস্টে নেগেটিভ মার্কের মান
          </div>
          <select
            value={settings.mockNegativeMark}
            onChange={(e) => onUpdateSettings({ mockNegativeMark: Number(e.target.value) })}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-mono-num"
          >
            <option value={0.25}>−0.25</option>
            <option value={0.5}>−0.50 (বিসিএস স্ট্যান্ডার্ড)</option>
            <option value={1}>−1.00</option>
          </select>
        </div>
      </section>

      {/* Export Section */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-[#0F5C6E] dark:text-teal-400" />
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            এক্সপোর্ট (JSON, CSV, Excel, PDF)
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => triggerFileDownload('/api/export/json')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" /> সম্পূর্ণ ডেটাবেস (JSON)
          </button>
          <button
            type="button"
            onClick={() => triggerFileDownload('/api/export/spreadsheet?format=xlsx')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => triggerFileDownload('/api/export/spreadsheet?format=csv')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> CSV (UTF-8)
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center gap-2.5">
          <select
            value={exportChapterId}
            onChange={(e) => setExportChapterId(e.target.value)}
            className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs"
          >
            <option value="">সকল অধ্যায় একসাথে</option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleExportChapterPdf}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-4 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" /> অধ্যায় PDF এক্সপোর্ট / প্রিন্ট
          </button>
        </div>
      </section>

      {/* Import Section */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Upload className="w-4 h-4 text-[#0F5C6E] dark:text-teal-400" />
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            পূর্বে এক্সপোর্ট করা ডেটাবেস ইমপোর্ট (JSON)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              checked={importMode === 'merge'}
              onChange={() => setImportMode('merge')}
            />
            <span>বর্তমান ডেটার সাথে যুক্ত করুন (Merge)</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              checked={importMode === 'replace'}
              onChange={() => setImportMode('replace')}
            />
            <span>সম্পূর্ণ প্রতিস্থাপন করুন (Replace)</span>
          </label>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => handleImportFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={Boolean(busyMsg)}
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          {busyMsg ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          <span>{busyMsg || 'JSON ব্যাকআপ ফাইল নির্বাচন করুন'}</span>
        </button>
      </section>

      {/* Server Snapshot Backups */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0F5C6E] dark:text-teal-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              সার্ভার ব্যাকআপ স্ন্যাপশট ({backups.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={async () => {
              await onCreateBackup();
              setStatusMsg('নতুন সার্ভার ব্যাকআপ তৈরি হয়েছে।');
            }}
            className="rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-3.5 py-1.5 text-xs font-medium cursor-pointer"
          >
            এখনই ব্যাকআপ নিন
          </button>
        </div>

        {backups.length === 0 ? (
          <p className="text-xs text-slate-500">
            প্রতি ২০টি পৃষ্ঠা প্রসেস শেষে স্বয়ংক্রিয়ভাবে ব্যাকআপ সংরক্ষিত হবে।
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
            {backups.map((b) => (
              <div
                key={b.fileName}
                className="py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-slate-800 dark:text-slate-200 truncate">
                    {b.fileName}
                  </div>
                  <div className="text-slate-500">
                    {new Date(b.createdAt).toLocaleString('bn-BD')} ·{' '}
                    {(b.sizeBytes / 1024).toFixed(1)} KB
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await onRestoreBackup(b.fileName);
                    setStatusMsg(`ব্যাকআপ রিস্টোর হয়েছে: ${b.fileName}`);
                  }}
                  className="inline-flex items-center gap-1 text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> রিস্টোর
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Book Reset */}
      {activeBook && (
        <section className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-rose-800 dark:text-rose-300">
              সক্রিয় বইয়ের OCR ডেটা রিসেট
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              &ldquo;{activeBook.title}&rdquo; বইয়ের সংগৃহীত প্রশ্ন ও OCR লগ মুছে নতুন করে শুরু
              করবে (আগে একটি স্বয়ংক্রিয় ব্যাকআপ তৈরি হবে)। মোট সংযুক্ত বই: {books.length}।
            </p>
          </div>
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await onResetBook(activeBook.id);
                  setConfirmReset(false);
                  setStatusMsg('বইয়ের OCR ডেটা রিসেট করা হয়েছে।');
                }}
                className="rounded-lg bg-rose-600 text-white px-3.5 py-1.5 text-xs font-medium cursor-pointer"
              >
                হ্যাঁ, রিসেট করুন
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs cursor-pointer"
              >
                বাতিল
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 dark:border-rose-800 px-3.5 py-2 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> OCR ডেটা রিসেট
            </button>
          )}
        </section>
      )}
    </div>
  );
}
