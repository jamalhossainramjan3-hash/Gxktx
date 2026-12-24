import React, { useRef, useState } from 'react';
import {
  Download,
  FileArchive,
  History,
  Monitor,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { parseImportedVocabPayload } from '../services/storageService';
import { restoreEmbeddedVocabBackup } from '../services/totalBackupService';
import { NETLIFY_PWA_ZIP_FILENAME } from '../services/zipExportService';
import { TextSizeScale, ThemeMode } from '../types';
import { DeployExportModal } from './DeployExportModal';
import { OfflineStorageCard } from './OfflineStorageCard';

export const SettingsView: React.FC = () => {
  const {
    state,
    words,
    groups,
    currentDailyGroup,
    setCurrentDailyGroup,
    updateSettings,
    exportFullBackup,
    importFullBackup,
    importWords,
    resetAllProgress,
    askConfirm,
    showNotice,
    speakWord,
  } = useVocab();

  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [practiceDraft, setPracticeDraft] = useState(String(state.settings.defaultPracticeCount));
  const [mockCountDraft, setMockCountDraft] = useState(String(state.settings.defaultMockCount));
  const [mockDurationDraft, setMockDurationDraft] = useState(
    String(state.settings.defaultMockDurationMinutes)
  );

  const backupInputRef = useRef<HTMLInputElement>(null);
  const vocabInputRef = useRef<HTMLInputElement>(null);

  const handleExportBackup = () => {
    const payload = exportFullBackup();
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vocab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = importFullBackup(text);
      if (result.ok) {
        await showNotice('Backup Restored', 'All learning history, exam attempts, and settings have been restored.');
      } else {
        await showNotice('Restore Failed', result.error || 'Could not validate backup file.');
      }
    } catch {
      await showNotice('Restore Failed', 'Unable to read the selected file.');
    }
  };

  const handleImportVocab = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const maxN = words.reduce((acc, w) => Math.max(acc, w.n), 1583);
      const nextGroup = Math.max(...groups, 106) + 1;
      const parsed = parseImportedVocabPayload(text, maxN + 1, nextGroup);
      if (parsed.length === 0) {
        await showNotice(
          'No Valid Words Found',
          'Supported formats: JSON array of word objects or CSV (word,pos,definition,example,synonyms,antonyms,group).'
        );
        return;
      }
      importWords(parsed);
      await showNotice(
        'Vocabulary Imported',
        `Added ${parsed.length} English words into Group ${nextGroup}+ while preserving all existing entries.`
      );
    } catch {
      await showNotice('Import Error', 'Failed to parse vocabulary file.');
    }
  };

  const handleRestoreSavedBackup = async () => {
    const ok = await askConfirm({
      title: 'Restore Saved Vocab Backup?',
      message:
        'Restores your saved Vocabulary snapshot (495 tracked words — 267 mastered, 228 learning — 14 exams, Day 38 active). Mathematics and TOEFL Grammar stay untouched.',
      confirmLabel: 'Restore Saved Backup',
    });
    if (!ok) return;
    try {
      await restoreEmbeddedVocabBackup();
      await showNotice(
        'Saved Backup Restored',
        'Restored 495 tracked vocabulary words with Day 38 active.'
      );
    } catch {
      await showNotice('Restore Failed', 'Could not restore the saved backup right now.');
    }
  };

  const handleReset = async () => {
    const ok = await askConfirm({
      title: 'Reset All Study Progress?',
      message:
        'This clears word mastery statuses, Leitner boxes, bookmarks, daily history, and mock exam records. Your vocabulary database and custom words remain intact.',
      confirmLabel: 'Reset Progress',
      tone: 'danger',
    });
    if (ok) {
      resetAllProgress();
      await showNotice('Progress Reset', 'Your study records have been cleared cleanly.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Appearance & Typography */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Appearance &amp; Typography
        </h2>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Color Theme
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                { id: 'light', label: 'Light Mode', icon: <Sun className="w-4 h-4" /> },
                { id: 'dark', label: 'Dark Mode', icon: <Moon className="w-4 h-4" /> },
                { id: 'system', label: 'System', icon: <Monitor className="w-4 h-4" /> },
              ] as Array<{ id: ThemeMode; label: string; icon: React.ReactNode }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateSettings({ theme: opt.id })}
                className={`min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                  state.settings.theme === opt.id
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Reading Text Size
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                { id: 'compact', label: 'Compact (14px)' },
                { id: 'standard', label: 'Standard (16px)' },
                { id: 'large', label: 'Large (18px)' },
              ] as Array<{ id: TextSizeScale; label: string }>
            ).map((sz) => (
              <button
                key={sz.id}
                type="button"
                onClick={() => updateSettings({ textSize: sz.id })}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold transition ${
                  state.settings.textSize === sz.id
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Learning, Exam & Audio Preferences */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Study Targets, Mock Marking &amp; Audio
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Today&apos;s Sequential Day / Group
            </label>
            <select
              value={currentDailyGroup}
              onChange={(e) => setCurrentDailyGroup(Number(e.target.value))}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            >
              {groups.map((g) => (
                <option key={g} value={g}>
                  Day {g} · Group {g}
                </option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Advances automatically to the next day once all words in the current day are studied and 12+ words are mastered.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Default Practice Question Count
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={practiceDraft}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, '');
                setPracticeDraft(digits);
                const n = Number(digits);
                if (digits && n >= 5 && n <= 50) {
                  updateSettings({ defaultPracticeCount: n });
                }
              }}
              onBlur={() => {
                const n = Number(practiceDraft);
                const clamped =
                  practiceDraft === '' || !Number.isFinite(n)
                    ? 15
                    : Math.min(50, Math.max(5, Math.round(n)));
                setPracticeDraft(String(clamped));
                updateSettings({ defaultPracticeCount: clamped });
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Default Mock Exam Questions
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={mockCountDraft}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, '');
                setMockCountDraft(digits);
                const n = Number(digits);
                if (digits && n >= 5 && n <= 100) {
                  updateSettings({ defaultMockCount: n });
                }
              }}
              onBlur={() => {
                const n = Number(mockCountDraft);
                const clamped =
                  mockCountDraft === '' || !Number.isFinite(n)
                    ? 25
                    : Math.min(100, Math.max(5, Math.round(n)));
                setMockCountDraft(String(clamped));
                updateSettings({ defaultMockCount: clamped });
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Default Mock Exam Duration (Minutes)
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={mockDurationDraft}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, '');
                setMockDurationDraft(digits);
                const n = Number(digits);
                if (digits && n >= 1 && n <= 180) {
                  updateSettings({ defaultMockDurationMinutes: n });
                }
              }}
              onBlur={() => {
                const n = Number(mockDurationDraft);
                const clamped =
                  mockDurationDraft === '' || !Number.isFinite(n)
                    ? 20
                    : Math.min(180, Math.max(1, Math.round(n)));
                setMockDurationDraft(String(clamped));
                updateSettings({ defaultMockDurationMinutes: clamped });
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Positive Mark (+)
            </label>
            <input
              type="number"
              step="0.25"
              min={0.5}
              max={5}
              value={state.settings.positiveMark}
              onChange={(e) =>
                updateSettings({ positiveMark: Math.max(0.5, Number(e.target.value) || 1) })
              }
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Negative Marking Penalty (&minus;)
            </label>
            <input
              type="number"
              step="0.05"
              min={0}
              max={2}
              value={state.settings.negativeMark}
              onChange={(e) =>
                updateSettings({ negativeMark: Math.max(0, Number(e.target.value) || 0) })
              }
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => updateSettings({ soundEnabled: !state.settings.soundEnabled })}
              className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                state.settings.soundEnabled
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
              }`}
            >
              {state.settings.soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span>Sound Effects: {state.settings.soundEnabled ? 'On' : 'Off'}</span>
            </button>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800">
              {(['US', 'UK'] as const).map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => {
                    updateSettings({ speechAccent: acc });
                    speakWord('perspicacious');
                  }}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    state.settings.speechAccent === acc
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {acc} Voice
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 100% Offline Engine, Cache & Local Storage */}
      <OfflineStorageCard />

      {/* Offline Backup, Vocabulary Import & Bundle Export */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Local JSON Backup, Vocabulary Import &amp; Bundles
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Export or restore Vocabulary progress (also accepts IBA Total backups). For one backup covering all three subjects, open Settings on the IBA home screen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleExportBackup}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition"
          >
            <Download className="w-4 h-4 text-indigo-500" />
            <span>Export JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={() => backupInputRef.current?.click()}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition"
          >
            <Upload className="w-4 h-4 text-emerald-500" />
            <span>Restore JSON Backup</span>
          </button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".json"
            onChange={handleRestoreBackup}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => vocabInputRef.current?.click()}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition"
          >
            <Upload className="w-4 h-4 text-amber-500" />
            <span>Import Vocabulary (CSV / JSON)</span>
          </button>
          <input
            ref={vocabInputRef}
            type="file"
            accept=".json,.csv,.txt"
            onChange={handleImportVocab}
            className="hidden"
          />

          <a
            href={`/${NETLIFY_PWA_ZIP_FILENAME}`}
            download={NETLIFY_PWA_ZIP_FILENAME}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download IBA App ZIP (Netlify &amp; PWA)</span>
          </a>

          <button
            type="button"
            onClick={() => void handleRestoreSavedBackup()}
            className="sm:col-span-2 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/60 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 transition"
          >
            <History className="w-4 h-4" />
            <span>Restore Saved Backup (495 words · Day 38)</span>
          </button>

          <button
            type="button"
            onClick={() => setDeployModalOpen(true)}
            className="sm:col-span-2 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition"
          >
            <FileArchive className="w-4 h-4 text-violet-500" />
            <span>Netlify &amp; PWABuilder APK Guide + ZIP Export</span>
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950 text-xs sm:text-sm font-semibold transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Study Progress</span>
          </button>
        </div>
      </section>

      <DeployExportModal isOpen={deployModalOpen} onClose={() => setDeployModalOpen(false)} />
    </div>
  );
};
