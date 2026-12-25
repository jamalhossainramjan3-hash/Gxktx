import React, { Suspense, useEffect } from 'react';
import { MathProvider, useMath } from '../context/MathContext';
import { MathView } from '../types/math';
import { MathShell } from '../components/math/MathShell';
import { lazyRetry, safePrefetch } from '../utils/lazyRetry';

const loadMathDashboardView = () => import('../components/math/MathDashboardView').then((m) => ({ default: m.MathDashboardView }));
const loadMathQuestionBankView = () => import('../components/math/MathQuestionBankView').then((m) => ({ default: m.MathQuestionBankView }));
const loadMathTopicsView = () => import('../components/math/MathTopicsView').then((m) => ({ default: m.MathTopicsView }));
const loadMathPracticeView = () => import('../components/math/MathPracticeView').then((m) => ({ default: m.MathPracticeView }));
const loadMathMockExamView = () => import('../components/math/MathMockExamView').then((m) => ({ default: m.MathMockExamView }));
const loadMathWrongRevisionView = () => import('../components/math/MathWrongRevisionView').then((m) => ({ default: m.MathWrongRevisionView }));
const loadMathImportantView = () => import('../components/math/MathImportantView').then((m) => ({ default: m.MathImportantView }));
const loadMathAiGeneratorView = () => import('../components/math/MathAiGeneratorView').then((m) => ({ default: m.MathAiGeneratorView }));
const loadMathProgressView = () => import('../components/math/MathProgressView').then((m) => ({ default: m.MathProgressView }));
const loadMathSettingsView = () => import('../components/math/MathSettingsView').then((m) => ({ default: m.MathSettingsView }));

const MathDashboardView = lazyRetry(loadMathDashboardView);
const MathQuestionBankView = lazyRetry(loadMathQuestionBankView);
const MathTopicsView = lazyRetry(loadMathTopicsView);
const MathPracticeView = lazyRetry(loadMathPracticeView);
const MathMockExamView = lazyRetry(loadMathMockExamView);
const MathWrongRevisionView = lazyRetry(loadMathWrongRevisionView);
const MathImportantView = lazyRetry(loadMathImportantView);
const MathAiGeneratorView = lazyRetry(loadMathAiGeneratorView);
const MathProgressView = lazyRetry(loadMathProgressView);
const MathSettingsView = lazyRetry(loadMathSettingsView);

const ViewFallback: React.FC = () => (
  <div className="py-16 flex items-center justify-center">
    <div className="h-7 w-7 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" aria-label="Loading" />
  </div>
);

const MathRouter: React.FC<{ onReturnToHub: () => void }> = ({ onReturnToHub }) => {
  const { activeView, navDirection, isBankLoading } = useMath();

  useEffect(() => {
    const warm = () => {
      safePrefetch(loadMathTopicsView);
      safePrefetch(loadMathQuestionBankView);
      safePrefetch(loadMathSettingsView);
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

  // Keep MathQuestionBankView mounted under a shared key when flipping between qbank & additional_practice so internal scroll map persists cleanly
  const isBank = activeView === 'qbank' || activeView === 'additional_practice';
  const viewKey = isBank ? 'math-bank' : activeView;

  return (
    <MathShell onReturnToHub={onReturnToHub}>
      {isBankLoading ? (
        <ViewFallback />
      ) : (
        <Suspense fallback={<ViewFallback />}>
          <div key={viewKey} className={animClass}>
            {activeView === 'dashboard' && <MathDashboardView />}
            {isBank && (
              <MathQuestionBankView
                initialTab={activeView === 'additional_practice' ? 'practice' : 'main'}
              />
            )}
            {activeView === 'chapters' && <MathTopicsView />}
            {activeView === 'practice' && <MathPracticeView />}
            {activeView === 'mock_exam' && <MathMockExamView />}
            {activeView === 'wrong_questions' && <MathWrongRevisionView />}
            {activeView === 'important' && <MathImportantView />}
            {activeView === 'ai_generator' && <MathAiGeneratorView />}
            {activeView === 'progress' && <MathProgressView />}
            {activeView === 'settings' && <MathSettingsView />}
          </div>
        </Suspense>
      )}
    </MathShell>
  );
};

export interface MathWorkspaceProps {
  initialView?: MathView;
  onReturnToHub: () => void;
}

export const MathWorkspace: React.FC<MathWorkspaceProps> = ({ initialView = 'dashboard', onReturnToHub }) => (
  <MathProvider initialView={initialView}>
    <MathRouter onReturnToHub={onReturnToHub} />
  </MathProvider>
);

export default MathWorkspace;
