import React, { Suspense, useEffect } from 'react';
import { ToeflProvider, useToefl } from '../context/ToeflContext';
import { ToeflView } from '../types/toefl';
import { ToeflShell } from '../components/toefl/ToeflShell';
import { lazyRetry, safePrefetch } from '../utils/lazyRetry';

const loadToeflDashboardView = () => import('../components/toefl/ToeflDashboardView').then((m) => ({ default: m.ToeflDashboardView }));
const loadToeflStudyView = () => import('../components/toefl/ToeflStudyView').then((m) => ({ default: m.ToeflStudyView }));
const loadToeflPracticeView = () => import('../components/toefl/ToeflPracticeView').then((m) => ({ default: m.ToeflPracticeView }));
const loadToeflMockExamView = () => import('../components/toefl/ToeflMockExamView').then((m) => ({ default: m.ToeflMockExamView }));
const loadToeflWrongRevisionView = () => import('../components/toefl/ToeflWrongRevisionView').then((m) => ({ default: m.ToeflWrongRevisionView }));
const loadToeflBookmarksView = () => import('../components/toefl/ToeflBookmarksView').then((m) => ({ default: m.ToeflBookmarksView }));
const loadToeflFlashcardsView = () => import('../components/toefl/ToeflFlashcardsView').then((m) => ({ default: m.ToeflFlashcardsView }));
const loadToeflProgressView = () => import('../components/toefl/ToeflProgressView').then((m) => ({ default: m.ToeflProgressView }));
const loadToeflSettingsView = () => import('../components/toefl/ToeflSettingsView').then((m) => ({ default: m.ToeflSettingsView }));
const loadToeflGeneratorView = () => import('../components/toefl/ToeflGeneratorView').then((m) => ({ default: m.ToeflGeneratorView }));

const ToeflDashboardView = lazyRetry(loadToeflDashboardView);
const ToeflStudyView = lazyRetry(loadToeflStudyView);
const ToeflPracticeView = lazyRetry(loadToeflPracticeView);
const ToeflMockExamView = lazyRetry(loadToeflMockExamView);
const ToeflWrongRevisionView = lazyRetry(loadToeflWrongRevisionView);
const ToeflBookmarksView = lazyRetry(loadToeflBookmarksView);
const ToeflFlashcardsView = lazyRetry(loadToeflFlashcardsView);
const ToeflProgressView = lazyRetry(loadToeflProgressView);
const ToeflSettingsView = lazyRetry(loadToeflSettingsView);
const ToeflGeneratorView = lazyRetry(loadToeflGeneratorView);

const ViewFallback: React.FC = () => (
  <div className="py-16 flex items-center justify-center">
    <div className="h-7 w-7 rounded-full border-2 border-violet-600 border-t-transparent animate-spin" aria-label="Loading" />
  </div>
);

const ToeflRouter: React.FC<{ onReturnToHub: () => void }> = ({ onReturnToHub }) => {
  const { activeView, navDirection } = useToefl();

  useEffect(() => {
    const warm = () => {
      safePrefetch(loadToeflStudyView);
      safePrefetch(loadToeflSettingsView);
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
    <ToeflShell onReturnToHub={onReturnToHub}>
      <Suspense fallback={<ViewFallback />}>
        <div key={activeView} className={animClass}>
          {activeView === 'dashboard' && <ToeflDashboardView />}
          {(activeView === 'study' || activeView === 'lesson_detail') && <ToeflStudyView />}
          {activeView === 'practice' && <ToeflPracticeView />}
          {activeView === 'mock_exam' && <ToeflMockExamView />}
          {activeView === 'wrong_revision' && <ToeflWrongRevisionView />}
          {activeView === 'bookmarks' && <ToeflBookmarksView />}
          {activeView === 'flashcards' && <ToeflFlashcardsView />}
          {(activeView === 'progress' || activeView === 'qbank_audit') && <ToeflProgressView />}
          {activeView === 'generator' && <ToeflGeneratorView />}
          {activeView === 'settings' && <ToeflSettingsView />}
        </div>
      </Suspense>
    </ToeflShell>
  );
};

export interface ToeflWorkspaceProps {
  initialView?: ToeflView;
  onReturnToHub: () => void;
}

export const ToeflWorkspace: React.FC<ToeflWorkspaceProps> = ({ initialView = 'dashboard', onReturnToHub }) => (
  <ToeflProvider initialView={initialView}>
    <ToeflRouter onReturnToHub={onReturnToHub} />
  </ToeflProvider>
);

export default ToeflWorkspace;
