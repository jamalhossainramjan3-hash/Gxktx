import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Database,
  Grid,
  Home,
  LayoutGrid,
  Moon,
  Settings,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { useAppPreferences } from '../../context/AppPreferencesContext';
import { useMath } from '../../context/MathContext';
import { MathView } from '../../types/math';
import { PWAInstallButton } from '../PWAInstallButton';

const MATH_VIEW_TITLES: Record<MathView, string> = {
  dashboard: 'Mathematics Dashboard',
  qbank: 'Question Bank',
  chapters: 'Chapters',
  practice: 'Practice Mode',
  mock_exam: 'Mock Examination',
  wrong_questions: 'Wrong Questions & Revision',
  important: 'Important Questions',
  additional_practice: 'Additional Practice Sets',
  ai_generator: 'AI Math Generator',
  progress: 'Mathematics Analytics',
  settings: 'Mathematics Settings',
};

interface MathShellProps {
  onReturnToHub: () => void;
  children: React.ReactNode;
}

export const MathShell: React.FC<MathShellProps> = ({ onReturnToHub, children }) => {
  const { activeView, canGoBack, canGoBackSub, goBack, navigateTo, dialog, resolveDialog } = useMath();
  const { prefs, updatePrefs, resolvedDark } = useAppPreferences();

  const cycleTheme = () => {
    const order = ['light', 'dark', 'system'] as const;
    const next = order[(order.indexOf(prefs.theme) + 1) % order.length];
    updatePrefs({ theme: next });
  };

  const desktopTabs: Array<{ view: MathView; label: string; icon: React.ReactNode }> = [
    { view: 'dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" /> },
    { view: 'qbank', label: 'Q-Bank', icon: <Database className="w-4 h-4" /> },
    { view: 'chapters', label: 'Chapters', icon: <Grid className="w-4 h-4" /> },
    { view: 'practice', label: 'Practice', icon: <BookOpen className="w-4 h-4" /> },
    { view: 'mock_exam', label: 'Mock', icon: <ClipboardCheck className="w-4 h-4" /> },
    { view: 'wrong_questions', label: 'Wrong', icon: <AlertTriangle className="w-4 h-4" /> },
    { view: 'important', label: 'Important', icon: <Star className="w-4 h-4" /> },
    { view: 'ai_generator', label: 'AI Gen', icon: <Sparkles className="w-4 h-4" /> },
    { view: 'progress', label: 'Progress', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const mobileTabs: Array<{ view: MathView; label: string; icon: React.ReactNode }> = [
    { view: 'dashboard', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { view: 'qbank', label: 'Bank', icon: <Database className="w-4 h-4" /> },
    { view: 'practice', label: 'Practice', icon: <BookOpen className="w-4 h-4" /> },
    { view: 'mock_exam', label: 'Mock', icon: <ClipboardCheck className="w-4 h-4" /> },
    { view: 'progress', label: 'Stats', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const hideShellBar = activeView === 'practice' || activeView === 'mock_exam';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {!hideShellBar && (
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {(activeView !== 'dashboard' || canGoBackSub) && canGoBack ? (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onReturnToHub}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition shrink-0"
                title="Back to IBA Home"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Subjects</span>
              </button>
            )}

            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                {MATH_VIEW_TITLES[activeView]}
              </h1>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Mathematics navigation">
            {desktopTabs.map((tab) => {
              const active =
                activeView === tab.view ||
                (tab.view === 'qbank' && activeView === 'additional_practice');
              return (
                <button
                  key={tab.view}
                  type="button"
                  onClick={() => navigateTo(tab.view)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right tools */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onReturnToHub}
              className="hidden sm:inline-flex xl:inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
              title="Switch Subject"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Subjects</span>
            </button>
            <PWAInstallButton variant="compact" />
            <button
              type="button"
              onClick={cycleTheme}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label={`Theme: ${prefs.theme}`}
              title={`Theme: ${prefs.theme}`}
            >
              {resolvedDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition ${
                activeView === 'settings'
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Mathematics Settings"
              title="Mathematics Settings & Backup"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet compact navigation strip */}
        <nav
          className="xl:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-950/70"
          aria-label="Mathematics mobile navigation"
        >
          <div className="max-w-2xl mx-auto grid grid-cols-5">
            {mobileTabs.map((item) => {
              const isActive =
                activeView === item.view ||
                (item.view === 'qbank' && activeView === 'additional_practice');
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigateTo(item.view)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold transition ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400 bg-white/80 dark:bg-slate-900/90'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>
      )}

      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-6 sm:pb-10">
        {children}
      </main>

      {dialog?.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {dialog.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {dialog.message}
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              {!dialog.alertOnly && (
                <button
                  type="button"
                  onClick={() => resolveDialog(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  {dialog.cancelLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => resolveDialog(true)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-white transition ${
                  dialog.tone === 'danger'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {dialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
