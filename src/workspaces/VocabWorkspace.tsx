import React, { Suspense, lazy, useEffect } from 'react';
import { VocabProvider, useVocab } from '../context/VocabContext';
import { AppView } from '../types';
import { TopBar } from '../components/AppShell';
import { ConfirmModal } from '../components/ConfirmModal';

const loadHomeView = () => import('../components/HomeView').then((m) => ({ default: m.HomeView }));
const loadGroupsView = () => import('../components/GroupsView').then((m) => ({ default: m.GroupsView }));
const loadWordDetailView = () => import('../components/WordDetailView').then((m) => ({ default: m.WordDetailView }));
const loadTodaysWordsView = () => import('../components/TodaysWordsView').then((m) => ({ default: m.TodaysWordsView }));
const loadPracticeView = () => import('../components/PracticeView').then((m) => ({ default: m.PracticeView }));
const loadMockExamView = () => import('../components/MockExamView').then((m) => ({ default: m.MockExamView }));
const loadQuestionBankView = () => import('../components/QuestionBankView').then((m) => ({ default: m.QuestionBankView }));
const loadWeakWordsView = () => import('../components/WeakWordsView').then((m) => ({ default: m.WeakWordsView }));
const loadBookmarksView = () => import('../components/BookmarksView').then((m) => ({ default: m.BookmarksView }));
const loadProgressView = () => import('../components/ProgressView').then((m) => ({ default: m.ProgressView }));
const loadFlashcardsView = () => import('../components/FlashcardsView').then((m) => ({ default: m.FlashcardsView }));
const loadWordGamesView = () => import('../components/WordGamesView').then((m) => ({ default: m.WordGamesView }));
const loadSettingsView = () => import('../components/SettingsView').then((m) => ({ default: m.SettingsView }));

const HomeView = lazy(loadHomeView);
const GroupsView = lazy(loadGroupsView);
const WordDetailView = lazy(loadWordDetailView);
const TodaysWordsView = lazy(loadTodaysWordsView);
const PracticeView = lazy(loadPracticeView);
const MockExamView = lazy(loadMockExamView);
const QuestionBankView = lazy(loadQuestionBankView);
const WeakWordsView = lazy(loadWeakWordsView);
const BookmarksView = lazy(loadBookmarksView);
const ProgressView = lazy(loadProgressView);
const FlashcardsView = lazy(loadFlashcardsView);
const WordGamesView = lazy(loadWordGamesView);
const SettingsView = lazy(loadSettingsView);

const ViewFallback: React.FC = () => (
  <div className="py-16 flex items-center justify-center">
    <div className="h-7 w-7 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" aria-label="Loading" />
  </div>
);

const VocabRouter: React.FC<{ onReturnToHub: () => void }> = ({ onReturnToHub }) => {
  const { activeView, navDirection } = useVocab();

  useEffect(() => {
    const warm = () => {
      void loadGroupsView();
      void loadTodaysWordsView();
      void loadBookmarksView();
      void loadProgressView();
      void loadSettingsView();
    };
    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    if (ric) {
      const id = ric(warm, { timeout: 1800 });
      return () => {
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(warm, 900);
    return () => window.clearTimeout(timer);
  }, []);

  const animClass =
    navDirection === 'forward'
      ? 'iba-enter-forward'
      : navDirection === 'back'
      ? 'iba-enter-back'
      : 'iba-enter-fade';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <TopBar onReturnToHub={onReturnToHub} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-2.5 sm:px-6 pt-2 sm:pt-3 pb-3 sm:pb-8">
        <Suspense fallback={<ViewFallback />}>
          <div key={activeView} className={animClass}>
            {activeView === 'home' && <HomeView />}
            {activeView === 'groups' && <GroupsView />}
            {activeView === 'word_detail' && <WordDetailView />}
            {activeView === 'todays_words' && <TodaysWordsView />}
            {activeView === 'practice' && <PracticeView />}
            {activeView === 'mock_exam' && <MockExamView />}
            {activeView === 'qbank' && <QuestionBankView />}
            {activeView === 'weak_words' && <WeakWordsView />}
            {activeView === 'bookmarks' && <BookmarksView />}
            {activeView === 'progress' && <ProgressView />}
            {activeView === 'flashcards' && <FlashcardsView />}
            {activeView === 'games' && <WordGamesView />}
            {activeView === 'settings' && <SettingsView />}
          </div>
        </Suspense>
      </main>

      <ConfirmModal />
    </div>
  );
};

export interface VocabWorkspaceProps {
  initialView?: AppView;
  onReturnToHub: () => void;
}

export const VocabWorkspace: React.FC<VocabWorkspaceProps> = ({ initialView = 'home', onReturnToHub }) => (
  <VocabProvider initialView={initialView}>
    <VocabRouter onReturnToHub={onReturnToHub} />
  </VocabProvider>
);

export default VocabWorkspace;
