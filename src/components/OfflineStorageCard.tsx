import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import {
  getOfflineCacheStatus,
  isFileProtocol,
  OfflineCacheStatus,
  subscribeOfflineCache,
} from '../services/offlineCacheService';
import { NETLIFY_PWA_ZIP_FILENAME } from '../services/zipExportService';
import { PWAInstallButton } from './PWAInstallButton';

export const OfflineStorageCard: React.FC = () => {
  const { hubSummary } = useAppPreferences();
  const [cacheStatus, setCacheStatus] = useState<OfflineCacheStatus>({
    mode: isFileProtocol() ? 'standalone_file' : 'pwa_installing',
    isOfflineReady: isFileProtocol(),
    cachedAssetCount: isFileProtocol() ? 1 : 0,
    isPersistedStorage: false,
    usageMB: null,
    quotaMB: null,
  });
  const [refreshing, setRefreshing] = useState(false);

  const refreshStatus = useCallback(async () => {
    setRefreshing(true);
    try {
      const next = await getOfflineCacheStatus();
      setCacheStatus(next);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
    const unsub = subscribeOfflineCache(() => {
      void refreshStatus();
    });
    return unsub;
  }, [refreshStatus]);

  const standaloneFile = isFileProtocol();
  const totalBankQuestions =
    hubSummary.math.totalQuestions +
    hubSummary.toefl.totalQuestions +
    hubSummary.bangla.totalQuestions;

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
            <WifiOff className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              Offline Engine &amp; Local Storage
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {hubSummary.vocab.totalWords.toLocaleString()} words ({hubSummary.vocab.groupsCount} groups), {hubSummary.math.totalQuestions.toLocaleString()} Math, {hubSummary.toefl.totalQuestions.toLocaleString()} TOEFL, and {hubSummary.bangla.totalQuestions.toLocaleString()} Bangla items stay offline on your device with no login required.
            </p>
          </div>
        </div>

        {!standaloneFile && (
          <button
            type="button"
            onClick={() => void refreshStatus()}
            disabled={refreshing}
            className="self-start sm:self-center min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Verify Cache</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Offline Readiness</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {cacheStatus.mode === 'standalone_file'
              ? 'Local File Mode'
              : cacheStatus.isOfflineReady
              ? `Ready (${cacheStatus.cachedAssetCount} cached files)`
              : 'Caching App Files...'}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Database className="w-3.5 h-3.5 text-indigo-500" />
            <span>Bundled Database</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {hubSummary.vocab.totalWords.toLocaleString()} Words · {totalBankQuestions.toLocaleString()} Qs
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <HardDrive className="w-3.5 h-3.5 text-sky-500" />
            <span>On-Device Storage</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {cacheStatus.usageMB !== null
              ? `${cacheStatus.usageMB} MB Local + IDB`
              : 'localStorage + IndexedDB'}
          </p>
        </div>
      </div>

      {cacheStatus.isPersistedStorage && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Persistent device storage granted — browser protects your offline study data.</span>
        </div>
      )}

      {standaloneFile ? (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Running directly from local files — zero internet required.</span>
        </div>
      ) : (
        <div className="space-y-2.5">
          <PWAInstallButton variant="full" />

          <a
            href={`/${NETLIFY_PWA_ZIP_FILENAME}`}
            download={NETLIFY_PWA_ZIP_FILENAME}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Complete App ZIP (Netlify &amp; PWA)</span>
          </a>
        </div>
      )}
    </section>
  );
};
