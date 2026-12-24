import React, { useRef } from 'react';
import { Download, RotateCcw, Settings, Upload } from 'lucide-react';
import { useAppPreferences } from '../../context/AppPreferencesContext';
import { useMath } from '../../context/MathContext';
import { TextSizeScale, ThemeMode } from '../../types';

export const MathSettingsView: React.FC = () => {
  const {
    state,
    updateSettings,
    exportBackup,
    importBackup,
    resetProgress,
    askConfirm,
    showNotice,
  } = useMath();
  const { prefs, updatePrefs } = useAppPreferences();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mathematics-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackup(text);
      if (!res.ok) {
        await showNotice('Import Failed', res.error || 'Could not parse Mathematics JSON backup.');
      } else {
        await showNotice(
          'Mathematics Backup Restored',
          'Your Mathematics question history, wrong revision queue, bookmarks, and mock exams were restored.'
        );
      }
    } finally {
      e.target.value = '';
    }
  };

  const handleResetMathOnly = async () => {
    const ok = await askConfirm({
      title: 'Reset Mathematics Progress?',
      message:
        'This resets ONLY your Mathematics practice stats, wrong revision queue, bookmarks, and mock exam history. Vocabulary and TOEFL Grammar remain untouched.',
      confirmLabel: 'Reset Math Only',
      tone: 'danger',
    });
    if (ok) {
      resetProgress();
      await showNotice('Mathematics Reset', 'Mathematics study progress has been cleared.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
          <Settings className="w-4 h-4" />
          <span>Appearance & Reading Comfort</span>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            Color Theme
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => updatePrefs({ theme: mode })}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold capitalize transition ${
                  prefs.theme === mode
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            Text Size
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(['compact', 'standard', 'large'] as TextSizeScale[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => updatePrefs({ textSize: sz })}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold capitalize transition ${
                  prefs.textSize === sz
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Mathematics Practice & Exam Defaults
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Default Mock Question Count
            </span>
            <input
              type="number"
              min={5}
              max={100}
              value={state.settings.defaultMockCount}
              onChange={(e) =>
                updateSettings({
                  defaultMockCount: Math.max(5, Math.min(100, Number(e.target.value) || 25)),
                })
              }
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Default Mock Duration (min)
            </span>
            <input
              type="number"
              min={5}
              max={120}
              value={state.settings.defaultMockDurationMinutes}
              onChange={(e) =>
                updateSettings({
                  defaultMockDurationMinutes: Math.max(
                    5,
                    Math.min(120, Number(e.target.value) || 25)
                  ),
                })
              }
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Positive Mark
            </span>
            <input
              type="number"
              step="0.25"
              min={0.5}
              max={5}
              value={state.settings.positiveMark}
              onChange={(e) =>
                updateSettings({ positiveMark: Math.max(0.5, Number(e.target.value) || 1) })
              }
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Negative Mark
            </span>
            <input
              type="number"
              step="0.25"
              min={0}
              max={2}
              value={state.settings.negativeMark}
              onChange={(e) =>
                updateSettings({ negativeMark: Math.max(0, Number(e.target.value) || 0) })
              }
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm tabular-nums"
            />
          </label>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => updateSettings({ immediateExplanation: !state.settings.immediateExplanation })}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 flex items-center justify-between text-xs sm:text-sm font-bold"
          >
            <span>Show Immediate Step-by-Step Solution in Practice</span>
            <span className="text-emerald-700 dark:text-emerald-300">
              {state.settings.immediateExplanation ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => updateSettings({ showBangla: !state.settings.showBangla })}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-slate-700 px-4 flex items-center justify-between text-xs sm:text-sm font-bold"
          >
            <span>Show Bangla Explanations When Available</span>
            <span className="text-emerald-700 dark:text-emerald-300">
              {state.settings.showBangla ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Mathematics Backup & Isolated Reset
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Backup or reset affects only Mathematics data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-bold transition"
          >
            <Download className="w-4 h-4" />
            <span>Export Math Backup (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-bold transition"
          >
            <Upload className="w-4 h-4" />
            <span>Import Math Backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleImportFile(e)}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={() => void handleResetMathOnly()}
          className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-xs sm:text-sm font-bold transition"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Mathematics Progress Only</span>
        </button>
      </section>
    </div>
  );
};
