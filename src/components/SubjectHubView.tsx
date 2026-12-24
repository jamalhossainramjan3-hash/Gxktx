import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Feather,
  GraduationCap,
  Moon,
  Settings,
  Sun,
} from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { SubjectModule } from '../types/math';
import { IbaLogo } from './IbaLogo';
import { PWAInstallButton } from './PWAInstallButton';

interface SubjectHubViewProps {
  onSelectSubject: (subject: Exclude<SubjectModule, 'hub'>) => void;
  onOpenSettings: () => void;
  onPreloadSubject?: (subject: Exclude<SubjectModule, 'hub'>, eagerData?: boolean) => void;
  onPreloadSettings?: () => void;
}

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  onSelectSubject,
  onOpenSettings,
  onPreloadSubject,
  onPreloadSettings,
}) => {
  const { prefs, updatePrefs, resolvedDark, hubSummary } = useAppPreferences();

  const cycleTheme = () => {
    const order = ['light', 'dark', 'system'] as const;
    const next = order[(order.indexOf(prefs.theme) + 1) % order.length];
    updatePrefs({ theme: next });
  };

  const { vocab, math, toefl, bangla } = hubSummary;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto h-14 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <IbaLogo size={36} className="rounded-xl shrink-0 shadow-sm" />
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
              IBA
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <PWAInstallButton variant="compact" />
            <button
              type="button"
              onClick={cycleTheme}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={`Theme: ${prefs.theme}`}
              title={`Theme: ${prefs.theme}`}
            >
              {resolvedDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              onPointerEnter={() => onPreloadSettings?.()}
              onFocus={() => onPreloadSettings?.()}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="General Settings, Backup and Download"
              title="General Settings, Backup & Download"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Three-Subject Hub */}
      <main className="flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <div className="flex items-center gap-3.5">
            <IbaLogo size={48} className="rounded-2xl shrink-0 shadow-sm" />
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-none">
                IBA
              </h1>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Offline Study Workspace
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature (বর্ণসাথী) in one fast offline workspace with adaptive revision, timed mocks, and unified backup.
          </p>
        </div>

        {/* Four Subject Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* VOCABULARY */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-6 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 tabular-nums">
                  Day {vocab.currentDailyGroup} · Words
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  Vocabulary
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {vocab.totalWords.toLocaleString()} words across {vocab.groupsCount} groups with daily study, adaptive practice, mock exams, and spaced repetition.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Studied
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {vocab.studied}/{vocab.totalWords.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Mastered
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                    {vocab.mastered}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Accuracy
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {vocab.attempted > 0 ? `${vocab.accuracy}%` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectSubject('vocab')}
              onPointerEnter={() => onPreloadSubject?.('vocab', false)}
              onPointerDown={() => onPreloadSubject?.('vocab', true)}
              onTouchStart={() => onPreloadSubject?.('vocab', true)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition"
            >
              <span>Open Vocabulary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* MATHEMATICS */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-6 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Calculator className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {math.chaptersCount} Chapters · Quant
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  Mathematics
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {math.totalQuestions.toLocaleString()} questions organized by chapter and type, with timed mocks, bookmarks, and wrong-question revision.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Attempted
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {math.attempted}/{math.totalQuestions.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Revision Due
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {math.dueWrong}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Accuracy
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {math.attempted > 0 ? `${math.accuracy}%` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectSubject('math')}
              onPointerEnter={() => onPreloadSubject?.('math', false)}
              onPointerDown={() => onPreloadSubject?.('math', true)}
              onTouchStart={() => onPreloadSubject?.('math', true)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition"
            >
              <span>Open Mathematics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* TOEFL GRAMMAR */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-6 hover:border-violet-300 dark:hover:border-violet-700 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-xl bg-violet-50 dark:bg-violet-950/70 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-violet-600 dark:text-violet-400 tabular-nums">
                  {toefl.lessonsCount} Lessons · Grammar
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  TOEFL Grammar
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Cliffs TOEFL Lessons 3–20 with study notes, {toefl.totalQuestions.toLocaleString()} offline MCQs, mini-tests, flashcards, and spaced revision.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Solved
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {toefl.attempted}/{toefl.totalQuestions.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Revision Due
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                    {toefl.dueCount}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Accuracy
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {toefl.attempted > 0 ? `${toefl.accuracy}%` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectSubject('toefl')}
              onPointerEnter={() => onPreloadSubject?.('toefl', false)}
              onPointerDown={() => onPreloadSubject?.('toefl', true)}
              onTouchStart={() => onPreloadSubject?.('toefl', true)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition"
            >
              <span>Open TOEFL Grammar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* BANGLA LITERATURE (বর্ণসাথী) */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-6 hover:border-teal-300 dark:hover:border-teal-700 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-xl bg-teal-50 dark:bg-teal-950/70 text-[#0F5C6E] dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Feather className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-[#0F5C6E] dark:text-teal-400 tabular-nums">
                  {bangla.writersCount} Writers · Literature
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  Bangla Literature · বর্ণসাথী
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {bangla.totalQuestions.toLocaleString()} MCQs &amp; written questions with explanations across Oracle BCS Bangla Sahitya and verified literature works.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Attempted
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {bangla.attempted}/{bangla.totalQuestions.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Mastered
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-[#0F5C6E] dark:text-teal-400 tabular-nums">
                    {bangla.mastered}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Accuracy
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {bangla.attempted > 0 ? `${bangla.accuracy}%` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectSubject('bangla')}
              onPointerEnter={() => onPreloadSubject?.('bangla', false)}
              onPointerDown={() => onPreloadSubject?.('bangla', true)}
              onTouchStart={() => onPreloadSubject?.('bangla', true)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F5C6E] hover:bg-[#0B4A59] active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition"
            >
              <span>Open Bangla (বর্ণসাথী)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>
      </main>
    </div>
  );
};
