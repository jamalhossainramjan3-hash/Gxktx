import React from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Flame,
  Home,
  Layers,
  LayoutGrid,
  Moon,
  Search,
  Settings,
  Sun,
  Target,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { AppView } from '../types';
import { IbaLogo } from './IbaLogo';
import { PWAInstallButton } from './PWAInstallButton';

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Vocabulary',
  groups: 'Learn by Groups',
  word_detail: 'Word Details',
  todays_words: "Today's Words",
  practice: 'Practice Mode',
  mock_exam: 'Mock Examination',
  qbank: 'Previous Question Bank',
  weak_words: 'Weak Words & Revision',
  bookmarks: 'Bookmarks',
  progress: 'My Progress',
  flashcards: 'Flashcard Deck',
  games: 'Word Drills',
  settings: 'Settings & Data',
};

interface TopBarProps {
  onReturnToHub?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onReturnToHub }) => {
  const {
    activeView,
    canGoBack,
    goBack,
    navigateTo,
    streak,
    state,
    updateSettings,
  } = useVocab();

  const cycleTheme = () => {
    const order = ['light', 'dark', 'system'] as const;
    const next = order[(order.indexOf(state.settings.theme) + 1) % order.length];
    updateSettings({ theme: next });
  };

  const isDarkEffective =
    state.settings.theme === 'dark' ||
    (state.settings.theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  if (activeView === 'practice' || activeView === 'mock_exam') {
    return null;
  }

  const desktopTabs: Array<{ view: AppView; label: string; icon: React.ReactNode }> = [
    { view: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { view: 'groups', label: 'Groups', icon: <Layers className="w-4 h-4" /> },
    { view: 'todays_words', label: 'Today', icon: <Target className="w-4 h-4" /> },
    { view: 'practice', label: 'Practice', icon: <BookOpen className="w-4 h-4" /> },
    { view: 'mock_exam', label: 'Mock Exam', icon: <ClipboardCheck className="w-4 h-4" /> },
    { view: 'progress', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const mobileUpperTabs: Array<{ view: AppView; label: string; icon: React.ReactNode }> = [
    { view: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { view: 'groups', label: 'Groups', icon: <Layers className="w-4 h-4" /> },
    { view: 'practice', label: 'Practice', icon: <BookOpen className="w-4 h-4" /> },
    { view: 'mock_exam', label: 'Mock', icon: <ClipboardCheck className="w-4 h-4" /> },
    { view: 'progress', label: 'Progress', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-2">
        {/* Left: Back button + Brand/Title */}
        <div className="flex items-center gap-2 min-w-0">
          {activeView !== 'home' && canGoBack ? (
            <button
              type="button"
              onClick={goBack}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl overflow-hidden shadow-sm"
              aria-label="Vocabulary Home"
            >
              <IbaLogo size={36} className="rounded-xl" />
            </button>
          )}
          {onReturnToHub && (
            <button
              type="button"
              onClick={onReturnToHub}
              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition shrink-0"
              title="Back to IBA Home"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Subjects</span>
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
              {VIEW_TITLES[activeView]}
            </h1>
          </div>
        </div>

        {/* Center: Desktop Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {desktopTabs.map((tab) => {
            const active =
              activeView === tab.view ||
              (tab.view === 'groups' && activeView === 'word_detail');
            return (
              <button
                key={tab.view}
                type="button"
                onClick={() => navigateTo(tab.view)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Search, Streak, PWA Install, Theme, Settings */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-semibold tabular-nums"
            title="Current consecutive study streak"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>{streak}d</span>
          </div>

          <PWAInstallButton variant="compact" />

          <button
            type="button"
            onClick={() => navigateTo('groups')}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Search vocabulary"
            title="Search Vocabulary"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label={`Theme: ${state.settings.theme}`}
            title={`Theme: ${state.settings.theme} (click to switch)`}
          >
            {isDarkEffective ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('settings')}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
              activeView === 'settings'
                ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            aria-label="Settings"
            title="Settings & Backup"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Upper Navigation Tabs (positioned at top so bottom banners never cover tabs) */}
      <nav
        className="lg:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-950/70"
        aria-label="Mobile navigation"
      >
        <div className="max-w-2xl mx-auto grid grid-cols-5">
          {mobileUpperTabs.map((item) => {
            const isActive =
              activeView === item.view ||
              (item.view === 'groups' && activeView === 'word_detail');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigateTo(item.view)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold transition ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400 bg-white/80 dark:bg-slate-900/90'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 inset-x-3 h-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
