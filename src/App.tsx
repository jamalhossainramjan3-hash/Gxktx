import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AppPreferencesProvider } from './context/AppPreferencesContext';
import { SubjectHubView } from './components/SubjectHubView';
import { AppView } from './types';
import { MathView, SubjectModule } from './types/math';
import { ToeflView } from './types/toefl';
import type { AppTab as BanglaTab } from './bangla/types/bank';
import {
  clearAllNavLayers,
  popNavLayer,
  pushNavLayer,
  replaceCurrentHash,
  setOnExternalHashChange,
} from './utils/navHistory';

const loadVocabWorkspace = () => import('./workspaces/VocabWorkspace');
const loadMathWorkspace = () => import('./workspaces/MathWorkspace');
const loadToeflWorkspace = () => import('./workspaces/ToeflWorkspace');
const loadBanglaWorkspace = () => import('./workspaces/BanglaWorkspace');
const loadHubSettingsView = () =>
  import('./components/HubSettingsView').then((m) => ({ default: m.HubSettingsView }));

const VocabWorkspace = lazy(loadVocabWorkspace);
const MathWorkspace = lazy(loadMathWorkspace);
const ToeflWorkspace = lazy(loadToeflWorkspace);
const BanglaWorkspace = lazy(loadBanglaWorkspace);
const HubSettingsView = lazy(loadHubSettingsView);

function preloadSubjectWorkspace(subject: Exclude<SubjectModule, 'hub'>, eagerData = false) {
  if (subject === 'vocab') {
    void loadVocabWorkspace();
  } else if (subject === 'math') {
    void loadMathWorkspace();
  } else if (subject === 'toefl') {
    void loadToeflWorkspace();
  } else if (subject === 'bangla') {
    void loadBanglaWorkspace().then((mod) => {
      if (eagerData && typeof mod.preloadBanglaBank === 'function') {
        void mod.preloadBanglaBank();
      }
    });
  }
}

function readSubjectFromHash(): SubjectModule {
  if (typeof window === 'undefined') return 'hub';
  const h = window.location.hash.replace('#', '').toLowerCase();
  if (h === 'vocab') return 'vocab';
  if (h === 'math') return 'math';
  if (h === 'toefl') return 'toefl';
  if (h === 'bangla' || h === 'bornosathi') return 'bangla';
  return 'hub';
}

const WorkspaceFallback: React.FC<{ label?: string }> = ({ label = 'Opening…' }) => (
  <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
    <div className="h-8 w-8 rounded-full border-2 border-slate-900 dark:border-slate-100 border-t-transparent animate-spin" />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const CompetitiveExamRoot: React.FC = () => {
  const [activeSubject, setActiveSubject] = useState<SubjectModule>(() => readSubjectFromHash());
  const [showHubSettings, setShowHubSettings] = useState<boolean>(false);
  const [hubAnim, setHubAnim] = useState<'fade' | 'back'>('fade');
  const [initialVocabView, setInitialVocabView] = useState<AppView>('home');
  const [initialMathView, setInitialMathView] = useState<MathView>('dashboard');
  const [initialToeflView, setInitialToeflView] = useState<ToeflView>('dashboard');
  const [initialBanglaTab, setInitialBanglaTab] = useState<BanglaTab>('home');
  const [initialBanglaSettings, setInitialBanglaSettings] = useState<boolean>(false);

  const hubScrollRef = useRef<number>(0);
  const subjectLayerIdRef = useRef<number | null>(null);
  const settingsLayerIdRef = useRef<number | null>(null);

  const restoreHubScroll = useCallback(() => {
    const y = hubScrollRef.current;
    if (y <= 0) return;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'auto' });
      });
    });
  }, []);

  useEffect(() => {
    setOnExternalHashChange(() => {
      const next = readSubjectFromHash();
      setShowHubSettings(false);
      setActiveSubject(next);
      if (next === 'hub') {
        setHubAnim('back');
        restoreHubScroll();
      }
    });
    return () => setOnExternalHashChange(null);
  }, [restoreHubScroll]);

  const openSubject = useCallback(
    (
      next: Exclude<SubjectModule, 'hub'>,
      opts?: {
        vocabView?: AppView;
        mathView?: MathView;
        toeflView?: ToeflView;
        banglaTab?: BanglaTab;
        banglaOpenSettings?: boolean;
        fromSettings?: boolean;
      }
    ) => {
      if (!opts?.fromSettings) {
        hubScrollRef.current = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
      }
      setInitialVocabView(opts?.vocabView ?? 'home');
      setInitialMathView(opts?.mathView ?? 'dashboard');
      setInitialToeflView(opts?.toeflView ?? 'dashboard');
      setInitialBanglaTab(opts?.banglaTab ?? 'home');
      setInitialBanglaSettings(Boolean(opts?.banglaOpenSettings));
      setShowHubSettings(false);
      settingsLayerIdRef.current = null;
      clearAllNavLayers('');

      const layerId = pushNavLayer(() => {
        subjectLayerIdRef.current = null;
        setActiveSubject('hub');
        setHubAnim('back');
        replaceCurrentHash('');
        restoreHubScroll();
      }, `#${next}`);
      subjectLayerIdRef.current = layerId;

      setActiveSubject(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [restoreHubScroll]
  );

  const returnToHub = useCallback(() => {
    clearAllNavLayers('');
    subjectLayerIdRef.current = null;
    settingsLayerIdRef.current = null;
    setShowHubSettings(false);
    setActiveSubject('hub');
    setHubAnim('back');
    restoreHubScroll();
  }, [restoreHubScroll]);

  const openHubSettings = useCallback(() => {
    hubScrollRef.current = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    const layerId = pushNavLayer(() => {
      settingsLayerIdRef.current = null;
      setShowHubSettings(false);
      setHubAnim('back');
      replaceCurrentHash('');
      restoreHubScroll();
    }, '#settings');
    settingsLayerIdRef.current = layerId;
    setShowHubSettings(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [restoreHubScroll]);

  const closeHubSettings = useCallback(() => {
    const id = settingsLayerIdRef.current;
    settingsLayerIdRef.current = null;
    if (id !== null) {
      popNavLayer(id);
    } else {
      replaceCurrentHash('');
    }
    setShowHubSettings(false);
    setHubAnim('back');
    restoreHubScroll();
  }, [restoreHubScroll]);

  if (activeSubject === 'vocab') {
    return (
      <Suspense fallback={<WorkspaceFallback label="Loading Vocabulary…" />}>
        <VocabWorkspace initialView={initialVocabView} onReturnToHub={returnToHub} />
      </Suspense>
    );
  }

  if (activeSubject === 'math') {
    return (
      <Suspense fallback={<WorkspaceFallback label="Loading Mathematics…" />}>
        <MathWorkspace initialView={initialMathView} onReturnToHub={returnToHub} />
      </Suspense>
    );
  }

  if (activeSubject === 'toefl') {
    return (
      <Suspense fallback={<WorkspaceFallback label="Loading TOEFL Grammar…" />}>
        <ToeflWorkspace initialView={initialToeflView} onReturnToHub={returnToHub} />
      </Suspense>
    );
  }

  if (activeSubject === 'bangla') {
    return (
      <Suspense fallback={<WorkspaceFallback label="Loading বর্ণসাথী…" />}>
        <BanglaWorkspace
          initialTab={initialBanglaTab}
          initialOpenSettings={initialBanglaSettings}
          onReturnToHub={returnToHub}
        />
      </Suspense>
    );
  }

  if (showHubSettings) {
    return (
      <Suspense fallback={<WorkspaceFallback label="Loading Settings…" />}>
        <div className="iba-enter-forward">
          <HubSettingsView
            onBack={closeHubSettings}
            onOpenVocabView={(view) => openSubject('vocab', { vocabView: view, fromSettings: true })}
            onOpenMathView={(view) => openSubject('math', { mathView: view, fromSettings: true })}
            onOpenToeflView={(view) => openSubject('toefl', { toeflView: view, fromSettings: true })}
            onOpenBanglaView={(tab, openSettings) =>
              openSubject('bangla', {
                banglaTab: tab,
                banglaOpenSettings: openSettings,
                fromSettings: true,
              })
            }
          />
        </div>
      </Suspense>
    );
  }

  return (
    <div className={hubAnim === 'back' ? 'iba-enter-back' : 'iba-enter-fade'}>
      <SubjectHubView
        onSelectSubject={(s) => openSubject(s)}
        onOpenSettings={openHubSettings}
        onPreloadSubject={preloadSubjectWorkspace}
        onPreloadSettings={() => {
          void loadHubSettingsView();
        }}
      />
    </div>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  handleReturnHome = () => {
    try {
      clearAllNavLayers('');
    } catch {
      // Ignore
    }
    this.setState({ hasError: false, message: '' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  handleRecover = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map((n) => caches.delete(n)));
      }
    } catch {
      // Ignore cache clear failures
    }
    try {
      clearAllNavLayers('');
    } catch {
      // Ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h1 className="text-lg font-bold">Unable to display view</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 break-words">
              {this.state.message}
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={this.handleReturnHome}
                className="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold transition hover:opacity-90"
              >
                Return to Home
              </button>
              <button
                type="button"
                onClick={() => void this.handleRecover()}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition"
              >
                Clear Cache &amp; Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  return (
    <AppErrorBoundary>
      <AppPreferencesProvider>
        <CompetitiveExamRoot />
      </AppPreferencesProvider>
    </AppErrorBoundary>
  );
}

export default App;
