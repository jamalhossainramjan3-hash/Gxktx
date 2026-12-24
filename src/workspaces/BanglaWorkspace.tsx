import React, { useEffect, useState } from 'react';
import BornoSathiApp from '../bangla/BornoSathiApp';
import type { WorkDossier } from '../bangla/lib/workDossierResolver';
import type { AppTab, QuestionBankData } from '../bangla/types/bank';

let cachedBank: QuestionBankData | null = null;
let bankPromise: Promise<QuestionBankData> | null = null;

let cachedDossiers: Record<string, WorkDossier> | null = null;
let dossiersPromise: Promise<Record<string, WorkDossier>> | null = null;

async function fetchJsonOrFallback<T>(
  url: string,
  fallbackImport: () => Promise<{ default?: T } | T>,
): Promise<T> {
  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const res = await fetch(url, { credentials: 'same-origin' });
      if (res.ok) {
        return (await res.json()) as T;
      }
    } catch {
      // Fall back to bundled module (offline/file:// mode)
    }
  }
  const mod = await fallbackImport();
  return ((mod as { default?: T }).default ?? mod) as T;
}

export function preloadBanglaBank(): Promise<QuestionBankData> {
  if (cachedBank) return Promise.resolve(cachedBank);
  if (!bankPromise) {
    bankPromise = fetchJsonOrFallback<QuestionBankData>('/data/bangla-questions.json', () =>
      import('../bangla/data/questionBank.json').then((m) => m as unknown as { default: QuestionBankData }),
    ).then((bank) => {
      cachedBank = bank;
      return bank;
    });
  }
  return bankPromise;
}

export function loadBanglaDossiers(): Promise<Record<string, WorkDossier>> {
  if (cachedDossiers) return Promise.resolve(cachedDossiers);
  if (!dossiersPromise) {
    dossiersPromise = fetchJsonOrFallback<Record<string, WorkDossier>>(
      '/data/bangla-dossiers.json',
      () =>
        import('../bangla/data/workDossiers.json')
          .then((m) => m as unknown as { default: Record<string, WorkDossier> })
          .catch(() => ({ default: {} })),
    )
      .then((dossiers) => {
        cachedDossiers = dossiers || {};
        return cachedDossiers;
      })
      .catch(() => ({}));
  }
  return dossiersPromise;
}

export interface BanglaWorkspaceProps {
  initialTab?: AppTab;
  initialOpenSettings?: boolean;
  onReturnToHub: () => void;
}

export const BanglaWorkspace: React.FC<BanglaWorkspaceProps> = ({
  initialTab = 'home',
  initialOpenSettings = false,
  onReturnToHub,
}) => {
  const [bank, setBank] = useState<QuestionBankData | null>(cachedBank);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cachedBank) {
      setBank(cachedBank);
      return;
    }
    let cancelled = false;
    preloadBanglaBank()
      .then((data) => {
        if (!cancelled) setBank(data);
      })
      .catch(() => {
        bankPromise = null;
        if (!cancelled) setError('বাংলা সাহিত্য প্রশ্নব্যাংক লোড করা যায়নি।');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="bornosathi-scope min-h-screen bg-stone-100/80 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col items-center justify-center p-6 gap-4 text-center">
        <p className="text-sm text-stone-600 dark:text-stone-300">{error}</p>
        <button
          type="button"
          onClick={onReturnToHub}
          className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
        >
          IBA হোমে ফিরে যান
        </button>
      </div>
    );
  }

  if (!bank) {
    return (
      <div className="bornosathi-scope min-h-screen bg-stone-100/80 dark:bg-stone-950 flex flex-col items-center justify-center gap-3 text-stone-600 dark:text-stone-300">
        <div className="h-8 w-8 rounded-full border-2 border-emerald-700 dark:border-emerald-400 border-t-transparent animate-spin" />
        <span className="text-sm font-medium">বর্ণসাথী প্রশ্নব্যাংক লোড হচ্ছে…</span>
      </div>
    );
  }

  return (
    <BornoSathiApp
      bank={bank}
      initialDossiers={cachedDossiers ?? undefined}
      loadDossiers={loadBanglaDossiers}
      onReturnToHub={onReturnToHub}
      initialTab={initialTab}
      initialOpenSettings={initialOpenSettings}
    />
  );
};

export default BanglaWorkspace;
