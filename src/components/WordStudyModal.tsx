import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, ArrowLeft, X } from 'lucide-react';
import { WordDetailView } from './WordDetailView';
import { dropNavLayer, popNavLayer, pushNavLayer } from '../utils/navHistory';

interface WordStudyModalProps {
  wordId: string | null;
  backLabel?: string;
  onClose: () => void;
}

interface ErrorBoundaryProps {
  backLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WordStudyErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Failed to render WordStudyModal content:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 text-center space-y-4">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Unable to load this word right now
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Your practice session is still saved and you can return right where you left off.
            </p>
          </div>
          <button
            type="button"
            onClick={this.props.onClose}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{this.props.backLabel}</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export const WordStudyModal: React.FC<WordStudyModalProps> = ({
  wordId,
  backLabel = 'Back to Practice',
  onClose,
}) => {
  const [drilledStack, setDrilledStack] = useState<{ rootId: string; ids: string[] } | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const navLayerIdRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Derive active stack synchronously from wordId so the modal opens with content on the very first frame
  const stack = wordId
    ? drilledStack && drilledStack.rootId === wordId
      ? drilledStack.ids
      : [wordId]
    : [];
  const currentWordId = stack.length > 0 ? stack[stack.length - 1] : null;
  const isOpen = Boolean(wordId && currentWordId);

  // Clear stale drill-down state once closed and reset scroll when root word changes
  useEffect(() => {
    if (!wordId) {
      setDrilledStack(null);
      return;
    }
    setDrilledStack((prev) => (prev && prev.rootId === wordId ? prev : null));
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [wordId]);

  const handleClose = useCallback(() => {
    const id = navLayerIdRef.current;
    navLayerIdRef.current = null;
    if (id !== null) {
      popNavLayer(id);
    }
    setDrilledStack(null);
    onCloseRef.current();
  }, []);

  const handleStepBack = useCallback(() => {
    if (wordId && drilledStack && drilledStack.rootId === wordId && drilledStack.ids.length > 1) {
      setDrilledStack({ rootId: wordId, ids: drilledStack.ids.slice(0, -1) });
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      handleClose();
    }
  }, [wordId, drilledStack, handleClose]);

  const handleSelectModalWord = useCallback(
    (nextWordId: string) => {
      if (!wordId || !nextWordId) return;
      setDrilledStack((prev) => {
        const base = prev && prev.rootId === wordId ? prev.ids : [wordId];
        if (base[base.length - 1] === nextWordId) return prev;
        return { rootId: wordId, ids: [...base, nextWordId] };
      });
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    },
    [wordId]
  );

  // Lock body scroll & wire Escape key while modal is open
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose]);

  // Register single coordinated browser/Android back layer while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const layerId = pushNavLayer(() => {
      navLayerIdRef.current = null;
      setDrilledStack(null);
      onCloseRef.current();
    });
    navLayerIdRef.current = layerId;

    return () => {
      if (navLayerIdRef.current === layerId) {
        navLayerIdRef.current = null;
        dropNavLayer(layerId);
      }
    };
  }, [isOpen]);

  if (!isOpen || !currentWordId || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label="Study Word"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="iba-modal-in relative flex flex-col w-full max-w-2xl h-[92%] sm:h-[88%] sm:max-h-[860px] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal header */}
        <div className="relative z-20 flex items-center justify-between gap-2 px-3 sm:px-4 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={handleStepBack}
            className="inline-flex items-center gap-2 px-2.5 py-2 min-h-[44px] rounded-xl text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{stack.length > 1 ? 'Previous Word' : backLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close word study"
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable WordDetailView inside modal */}
        <div
          ref={scrollContainerRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 sm:px-5 py-4"
        >
          <WordStudyErrorBoundary
            key={currentWordId}
            backLabel={backLabel}
            onClose={handleClose}
          >
            <WordDetailView
              modalWordId={currentWordId}
              onCloseModal={handleClose}
              onSelectModalWord={handleSelectModalWord}
            />
          </WordStudyErrorBoundary>
        </div>
      </div>
    </div>,
    document.body
  );
};
