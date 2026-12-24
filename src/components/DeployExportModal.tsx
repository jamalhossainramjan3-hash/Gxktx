import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle,
  Download,
  FileArchive,
  Globe,
  Smartphone,
  X,
} from 'lucide-react';
import {
  downloadBlob,
  generateNetlifyDeployZip,
  NETLIFY_PWA_ZIP_FILENAME,
} from '../services/zipExportService';
import { soundService } from '../services/soundService';
import { IbaLogo } from './IbaLogo';

interface DeployExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeployExportModal: React.FC<DeployExportModalProps> = ({ isOpen, onClose }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadResult, setDownloadResult] = useState<'none' | 'full' | 'fallback'>('none');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    soundService.playClick();
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const { blob, isProductionBundle } = await generateNetlifyDeployZip();
      downloadBlob(blob, NETLIFY_PWA_ZIP_FILENAME);
      soundService.playVictory();
      setDownloadResult(isProductionBundle ? 'full' : 'fallback');
    } catch {
      setErrorMessage('Unable to download the ZIP bundle right now. Try the Direct Link or retry.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="IBA Netlify and PWA Export"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="iba-modal-in relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl text-slate-900 dark:text-slate-100 my-8 space-y-4">
        <button
          type="button"
          onClick={() => {
            soundService.playClick();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close export modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3 pr-10">
          <IbaLogo size={44} className="rounded-xl shrink-0 shadow-sm" />
          <div>
            <h2 className="text-base font-bold">IBA &mdash; Netlify &amp; PWA ZIP</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete production static build covering Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature — ready for Netlify Drop and PWABuilder Android APK packaging.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs space-y-1">
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 font-mono">
              {NETLIFY_PWA_ZIP_FILENAME}
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Includes compiled app bundle (<code className="font-mono">index.html</code> +{' '}
              <code className="font-mono">assets/</code>),{' '}
              <code className="font-mono">manifest.webmanifest</code>,{' '}
              <code className="font-mono">sw.js</code>, IBA app icons,{' '}
              <code className="font-mono">netlify.toml</code>, and{' '}
              <code className="font-mono">_redirects</code>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => void handleDownloadZip()}
              disabled={isGenerating}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? 'Preparing ZIP...' : 'Download Production ZIP'}</span>
            </button>
            <a
              href={`/${NETLIFY_PWA_ZIP_FILENAME}`}
              download={NETLIFY_PWA_ZIP_FILENAME}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap transition-colors"
            >
              <FileArchive className="w-3.5 h-3.5 text-indigo-500" />
              <span>Direct Link</span>
            </a>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {downloadResult !== 'none' && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>
              {downloadResult === 'full'
                ? 'Full production IBA Netlify + PWA ZIP downloaded cleanly.'
                : 'Template ZIP downloaded. Run npm run build for full compiled assets.'}
            </span>
          </div>
        )}

        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
              <Globe className="w-3.5 h-3.5 text-indigo-500" />
              <span>1. Publish Instantly on Netlify Drop</span>
            </div>
            <p className="leading-relaxed">
              Visit <strong>app.netlify.com/drop</strong> and drag <strong>{NETLIFY_PWA_ZIP_FILENAME}</strong> (or its extracted folder) directly onto Netlify Drop. Your PWA installs on phone or desktop and caches all four subjects locally so IBA works offline.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
              <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
              <span>2. Package Signed Android .APK via PWABuilder</span>
            </div>
            <p className="leading-relaxed">
              Paste your live Netlify URL into <strong>pwabuilder.com</strong>, click <strong>Start</strong>, then choose <strong>Package for Stores &rarr; Android &rarr; Generate</strong> to download your Android APK / AAB installer.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              onClose();
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
