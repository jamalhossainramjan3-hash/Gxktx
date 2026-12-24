import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  DatabaseBackup,
  Download,
  Feather,
  FileArchive,
  GraduationCap,
  History,
  Monitor,
  Moon,
  Settings,
  Sun,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import {
  BACKUP_UPDATED_EVENT,
  BackupModuleStats,
  exportTotalAppBackup,
  getBackupModuleStatsSync,
  importTotalAppBackup,
  inspectBackupPayload,
  restoreEmbeddedVocabBackup,
} from '../services/totalBackupService';
import {
  downloadBlob,
  generateNetlifyDeployZip,
  NETLIFY_PWA_ZIP_FILENAME,
} from '../services/zipExportService';
import { AppView, SpeechAccent, TextSizeScale, ThemeMode } from '../types';
import { MathView } from '../types/math';
import { ToeflView } from '../types/toefl';
import type { AppTab as BanglaTab } from '../bangla/types/bank';
import { DeployExportModal } from './DeployExportModal';
import { IbaLogo } from './IbaLogo';
import { OfflineStorageCard } from './OfflineStorageCard';

interface HubSettingsViewProps {
  onBack: () => void;
  onOpenVocabView: (view: AppView) => void;
  onOpenMathView: (view: MathView) => void;
  onOpenToeflView: (view: ToeflView) => void;
  onOpenBanglaView: (tab: BanglaTab, openSettings?: boolean) => void;
}

interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
}

interface StatusBanner {
  tone: 'success' | 'error';
  text: string;
}

export const HubSettingsView: React.FC<HubSettingsViewProps> = ({
  onBack,
  onOpenVocabView,
  onOpenMathView,
  onOpenToeflView,
  onOpenBanglaView,
}) => {
  const { prefs, updatePrefs, resolvedDark, hubSummary, refreshHubSummaryFromStorage } =
    useAppPreferences();

  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [isZipBusy, setIsZipBusy] = useState(false);
  const [zipBanner, setZipBanner] = useState<StatusBanner | null>(null);

  const [backupStats, setBackupStats] = useState<BackupModuleStats>(() =>
    getBackupModuleStatsSync()
  );
  const [isBackupBusy, setIsBackupBusy] = useState(false);
  const [backupBanner, setBackupBanner] = useState<StatusBanner | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const reloadStats = useCallback(() => {
    setBackupStats(getBackupModuleStatsSync());
    refreshHubSummaryFromStorage();
  }, [refreshHubSummaryFromStorage]);

  useEffect(() => {
    setBackupStats(getBackupModuleStatsSync());
    const handler = () => setBackupStats(getBackupModuleStatsSync());
    window.addEventListener(BACKUP_UPDATED_EVENT, handler);
    return () => window.removeEventListener(BACKUP_UPDATED_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!confirmDialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isConfirming) {
        setConfirmDialog(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmDialog, isConfirming]);

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(prefs.theme) + 1) % order.length];
    updatePrefs({ theme: next });
  };

  const handleDownloadWholeAppZip = async () => {
    setIsZipBusy(true);
    setZipBanner(null);
    try {
      const { blob, isProductionBundle } = await generateNetlifyDeployZip();
      downloadBlob(blob, NETLIFY_PWA_ZIP_FILENAME);
      setZipBanner({
        tone: 'success',
        text: isProductionBundle
          ? `Downloaded ${NETLIFY_PWA_ZIP_FILENAME} containing the complete IBA app (Vocabulary, Mathematics, TOEFL Grammar, Bangla Literature, icons, and PWA service worker).`
          : `Downloaded template ${NETLIFY_PWA_ZIP_FILENAME}. Run a production build first to bundle compiled assets.`,
      });
    } catch {
      setZipBanner({
        tone: 'error',
        text: 'Could not prepare the ZIP download. Try the Direct ZIP link or retry.',
      });
    } finally {
      setIsZipBusy(false);
    }
  };

  const handleExportTotalBackup = async () => {
    setIsBackupBusy(true);
    setBackupBanner(null);
    try {
      const { filename, json, sizeKB } = await exportTotalAppBackup();
      const blob = new Blob([json], { type: 'application/json' });
      downloadBlob(blob, filename);
      setBackupBanner({
        tone: 'success',
        text: `Saved ${filename} (${sizeKB.toLocaleString()} KB) with Vocabulary, Mathematics, TOEFL Grammar, Bangla Literature, and app preferences.`,
      });
    } catch {
      setBackupBanner({
        tone: 'error',
        text: 'Failed to export total app backup.',
      });
    } finally {
      setIsBackupBusy(false);
    }
  };

  const handleBackupFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBackupBanner(null);
    try {
      const text = await file.text();
      const inspected = inspectBackupPayload(text);
      if (!inspected.ok) {
        setBackupBanner({
          tone: 'error',
          text: inspected.error || 'Unrecognized backup file.',
        });
        return;
      }

      setConfirmDialog({
        title: `Restore ${inspected.label || 'Backup'}?`,
        message: `Detected: ${inspected.summary}. Existing progress in the included module(s) will be replaced with this file.`,
        confirmLabel: 'Restore Backup',
        onConfirm: async () => {
          const result = await importTotalAppBackup(text);
          reloadStats();
          setBackupBanner({
            tone: result.ok ? 'success' : 'error',
            text: result.message,
          });
        },
      });
    } catch {
      setBackupBanner({
        tone: 'error',
        text: 'Unable to read the selected JSON file.',
      });
    }
  };

  const handlePromptRestoreEmbedded = () => {
    setBackupBanner(null);
    setConfirmDialog({
      title: 'Restore Saved Vocabulary Backup?',
      message:
        'Restores your saved Vocabulary snapshot (495 tracked words — 267 mastered, 228 learning — 14 mock exams, and Day 38 active). Mathematics and TOEFL Grammar stay untouched.',
      confirmLabel: 'Restore Vocab Backup',
      onConfirm: async () => {
        await restoreEmbeddedVocabBackup();
        reloadStats();
        setBackupBanner({
          tone: 'success',
          text: 'Restored saved Vocabulary backup (495 tracked words, Day 38 active). Mathematics and TOEFL Grammar remain untouched.',
        });
      },
    });
  };

  const runConfirmAction = async () => {
    if (!confirmDialog || isConfirming) return;
    setIsConfirming(true);
    try {
      await confirmDialog.onConfirm();
    } catch {
      setBackupBanner({
        tone: 'error',
        text: 'Restore failed. Please try again.',
      });
    } finally {
      setIsConfirming(false);
      setConfirmDialog(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto h-14 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Back to IBA Home"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <IbaLogo size={28} className="rounded-lg shrink-0" />
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
              Settings
            </h1>
          </div>

          <button
            type="button"
            onClick={cycleTheme}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={`Theme: ${prefs.theme}`}
            title={`Theme: ${prefs.theme}`}
          >
            {resolvedDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* 1. Download Whole App (Netlify & PWA) */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center shrink-0">
              <FileArchive className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Download Whole App (Netlify &amp; PWA)
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Compact deploy-ready archive (<span className="font-mono">{NETLIFY_PWA_ZIP_FILENAME}</span>) containing the entire IBA app — Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature (বর্ণসাথী) — with app icons, offline service worker, manifest, and Netlify config.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleDownloadWholeAppZip()}
              disabled={isZipBusy}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{isZipBusy ? 'Preparing ZIP...' : 'Download Whole App (.zip)'}</span>
            </button>

            <a
              href={`/${NETLIFY_PWA_ZIP_FILENAME}`}
              download={NETLIFY_PWA_ZIP_FILENAME}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
            >
              <FileArchive className="w-4 h-4 text-slate-500" />
              <span>Direct ZIP</span>
            </a>

            <button
              type="button"
              onClick={() => setDeployModalOpen(true)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Install / APK Guide</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {zipBanner && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                zipBanner.tone === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}
            >
              {zipBanner.tone === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{zipBanner.text}</span>
            </div>
          )}
        </section>

        {/* 2. Total App Backup (Vocab + Math + TOEFL) */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
              <DatabaseBackup className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Total App Backup
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Export one JSON file containing Vocabulary, Mathematics, TOEFL Grammar, Bangla Literature, and app settings. Restore accepts Total App backups as well as legacy Vocabulary, Math, TOEFL, or standalone BornoSathi backups without wiping other subjects.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Vocabulary
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {backupStats.vocabTracked} tracked · {backupStats.vocabMastered} mastered · Day{' '}
                {backupStats.vocabDay} · {backupStats.vocabExams} exams
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Mathematics
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {backupStats.mathAttempted} tracked · {backupStats.mathMocks} mocks
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                TOEFL Grammar
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {backupStats.toeflAttempted} tracked · {backupStats.toeflMocks} mocks
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0F5C6E] dark:text-teal-400">
                Bangla (বর্ণসাথী)
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {backupStats.banglaTracked} tracked · {backupStats.banglaMastered} mastered · {backupStats.banglaBookRead} book read
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleExportTotalBackup()}
              disabled={isBackupBusy}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{isBackupBusy ? 'Exporting...' : 'Export Total Backup (.json)'}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isBackupBusy}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60"
            >
              <Upload className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Restore Backup (.json)</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleBackupFileSelected(e)}
              className="hidden"
            />

            <button
              type="button"
              onClick={handlePromptRestoreEmbedded}
              disabled={isBackupBusy}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60"
            >
              <History className="w-4 h-4" />
              <span>Restore Saved Vocab Backup (495 words · Day 38)</span>
            </button>
          </div>

          {backupBanner && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                backupBanner.tone === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}
            >
              {backupBanner.tone === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{backupBanner.text}</span>
            </div>
          )}
        </section>

        {/* 3. Global Appearance & Audio */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-sm">
            <Settings className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Global Appearance &amp; Audio</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                Color Theme
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'light', label: 'Light', icon: <Sun className="w-3.5 h-3.5" /> },
                    { id: 'dark', label: 'Dark', icon: <Moon className="w-3.5 h-3.5" /> },
                    { id: 'system', label: 'System', icon: <Monitor className="w-3.5 h-3.5" /> },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => updatePrefs({ theme: t.id })}
                    className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      prefs.theme === t.id
                        ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                Reading Text Size
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['compact', 'standard', 'large'] as TextSizeScale[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => updatePrefs({ textSize: sz })}
                    className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold capitalize transition-colors ${
                      prefs.textSize === sz
                        ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2">
              <span className="text-xs sm:text-sm font-semibold">Pronunciation Accent</span>
              <div className="flex gap-1.5">
                {(['US', 'UK'] as SpeechAccent[]).map((acc) => (
                  <button
                    key={acc}
                    type="button"
                    onClick={() => updatePrefs({ speechAccent: acc })}
                    className={`min-h-[40px] min-w-[44px] px-3 rounded-lg text-xs font-bold border transition-colors ${
                      prefs.speechAccent === acc
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {acc}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => updatePrefs({ soundEnabled: !prefs.soundEnabled })}
              className="min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 px-3.5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                {prefs.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                <span>Sound Effects</span>
              </span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {prefs.soundEnabled ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </section>

        {/* 4. Per-Subject Settings & Quick Links */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Subject Settings &amp; Quick Links
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vocabulary Links */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-indigo-700 dark:text-indigo-300">
                  <BookOpen className="w-4 h-4" />
                  <span>Vocabulary</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVocabView('settings')}
                  className="min-h-[36px] text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-0.5"
                >
                  <span>Settings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(
                  [
                    ['home', 'Home'],
                    ['groups', 'Groups'],
                    ['practice', 'Practice'],
                    ['mock_exam', 'Mock Exam'],
                    ['weak_words', 'Weak Words'],
                    ['progress', 'Progress'],
                  ] as Array<[AppView, string]>
                ).map(([view, label]) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => onOpenVocabView(view)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-left font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mathematics Links */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-700 dark:text-emerald-300 tabular-nums">
                  <Calculator className="w-4 h-4" />
                  <span>Mathematics ({hubSummary.math.totalQuestions.toLocaleString()})</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenMathView('settings')}
                  className="min-h-[36px] text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5"
                >
                  <span>Settings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(
                  [
                    ['dashboard', 'Dashboard'],
                    ['qbank', 'Question Bank'],
                    ['practice', 'Practice'],
                    ['mock_exam', 'Mock Exam'],
                    ['wrong_questions', 'Wrong Queue'],
                    ['progress', 'Analytics'],
                  ] as Array<[MathView, string]>
                ).map(([view, label]) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => onOpenMathView(view)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-left font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* TOEFL Grammar Links */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-violet-700 dark:text-violet-300 tabular-nums">
                  <GraduationCap className="w-4 h-4" />
                  <span>TOEFL ({hubSummary.toefl.totalQuestions.toLocaleString()})</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenToeflView('settings')}
                  className="min-h-[36px] text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-0.5"
                >
                  <span>Settings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(
                  [
                    ['dashboard', 'Home'],
                    ['study', 'Study Notes'],
                    ['practice', 'Practice'],
                    ['mock_exam', 'Mock Exam'],
                    ['wrong_revision', 'Wrong Queue'],
                    ['qbank_audit', 'Bank Audit'],
                  ] as Array<[ToeflView, string]>
                ).map(([view, label]) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => onOpenToeflView(view)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 hover:bg-violet-50 dark:hover:bg-violet-950/50 text-left font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bangla Literature (বর্ণসাথী) Links */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#0F5C6E] dark:text-teal-300 tabular-nums">
                  <Feather className="w-4 h-4" />
                  <span>Bangla ({hubSummary.bangla.totalQuestions.toLocaleString()})</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBanglaView('home', true)}
                  className="min-h-[36px] text-xs font-bold text-[#0F5C6E] dark:text-teal-400 hover:underline inline-flex items-center gap-0.5"
                >
                  <span>Settings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(
                  [
                    ['home', 'Home'],
                    ['group', 'Chapters'],
                    ['practice', 'Practice'],
                    ['mock', 'Mock Exam'],
                    ['progress', 'Progress'],
                  ] as Array<[BanglaTab, string]>
                ).map(([tab, label]) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onOpenBanglaView(tab)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-left font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onOpenBanglaView('home', true)}
                  className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-left font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Settings
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Offline Storage */}
        <OfflineStorageCard />
      </main>

      <DeployExportModal isOpen={deployModalOpen} onClose={() => setDeployModalOpen(false)} />

      {confirmDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label={confirmDialog.title}
          onClick={(e) => {
            if (e.target === e.currentTarget && !isConfirming) {
              setConfirmDialog(null);
            }
          }}
        >
          <div className="iba-modal-in w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xl space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {confirmDialog.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {confirmDialog.message}
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={isConfirming}
                onClick={() => setConfirmDialog(null)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isConfirming}
                onClick={() => void runConfirmAction()}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white transition-colors disabled:opacity-50"
              >
                {isConfirming ? 'Restoring...' : confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
