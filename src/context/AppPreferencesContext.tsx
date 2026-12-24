import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SpeechAccent, TextSizeScale, ThemeMode } from '../types';
import { soundService } from '../services/soundService';
import {
  APP_PREFS_STORAGE_KEY,
  AppPreferencesSnapshot,
  BACKUP_UPDATED_EVENT,
  readStoredPreferences,
  seedEmbeddedVocabBackupIfEmpty,
} from '../services/totalBackupService';
import { MATH_STORAGE_KEY } from '../services/mathStorageService';
import { TOEFL_STORAGE_KEY } from '../services/toeflStorageService';
import { STORAGE_KEY as BANGLA_STORAGE_KEY } from '../bangla/lib/localStore';
import { DEFAULT_DAILY_ANCHOR_GROUP, STORAGE_KEY } from '../services/vocabStateStorage';
import { DEFAULT_HUB_COUNTS } from '../utils/vocabHelpers';

export const HUB_SUMMARY_KEY = 'iba_hub_summary_v3';

export interface VocabHubSummary {
  totalWords: number;
  groupsCount: number;
  studied: number;
  mastered: number;
  attempted: number;
  accuracy: number;
  currentDailyGroup: number;
}

export interface MathHubSummary {
  totalQuestions: number;
  chaptersCount: number;
  attempted: number;
  accuracy: number;
  dueWrong: number;
}

export interface ToeflHubSummary {
  totalQuestions: number;
  lessonsCount: number;
  attempted: number;
  accuracy: number;
  dueCount: number;
}

export interface BanglaHubSummary {
  totalQuestions: number;
  writersCount: number;
  attempted: number;
  mastered: number;
  accuracy: number;
}

export interface HubSummary {
  vocab: VocabHubSummary;
  math: MathHubSummary;
  toefl: ToeflHubSummary;
  bangla: BanglaHubSummary;
}

export interface AppPreferences extends AppPreferencesSnapshot {}

interface AppPreferencesContextValue {
  prefs: AppPreferences;
  updatePrefs: (patch: Partial<AppPreferences>) => void;
  toggleTheme: () => void;
  resolvedDark: boolean;
  hubSummary: HubSummary;
  updateHubSummary: (patch: {
    vocab?: Partial<VocabHubSummary>;
    math?: Partial<MathHubSummary>;
    toefl?: Partial<ToeflHubSummary>;
    bangla?: Partial<BanglaHubSummary>;
  }) => void;
  refreshHubSummaryFromStorage: () => void;
}

const DEFAULT_SUMMARY: HubSummary = {
  vocab: {
    totalWords: DEFAULT_HUB_COUNTS.vocabWords,
    groupsCount: DEFAULT_HUB_COUNTS.vocabGroups,
    studied: 0,
    mastered: 0,
    attempted: 0,
    accuracy: 0,
    currentDailyGroup: DEFAULT_DAILY_ANCHOR_GROUP,
  },
  math: {
    totalQuestions: DEFAULT_HUB_COUNTS.mathMain + DEFAULT_HUB_COUNTS.mathPractice,
    chaptersCount: DEFAULT_HUB_COUNTS.mathChapters,
    attempted: 0,
    accuracy: 0,
    dueWrong: 0,
  },
  toefl: {
    totalQuestions: DEFAULT_HUB_COUNTS.toeflQuestions,
    lessonsCount: DEFAULT_HUB_COUNTS.toeflLessons,
    attempted: 0,
    accuracy: 0,
    dueCount: 0,
  },
  bangla: {
    totalQuestions: DEFAULT_HUB_COUNTS.banglaQuestions,
    writersCount: DEFAULT_HUB_COUNTS.banglaWriters,
    attempted: 0,
    mastered: 0,
    accuracy: 0,
  },
};

function readInitialPrefs(): AppPreferences {
  const stored = readStoredPreferences();
  if (stored) return stored;
  if (typeof window !== 'undefined') {
    try {
      const rawVocab = localStorage.getItem(STORAGE_KEY);
      if (rawVocab) {
        const parsed = JSON.parse(rawVocab) as { settings?: Partial<AppPreferences> };
        const s = parsed.settings;
        if (s) {
          return {
            theme: s.theme === 'light' || s.theme === 'dark' || s.theme === 'system' ? s.theme : 'system',
            textSize: s.textSize === 'compact' || s.textSize === 'standard' || s.textSize === 'large' ? s.textSize : 'standard',
            soundEnabled: typeof s.soundEnabled === 'boolean' ? s.soundEnabled : !soundService.getMuted(),
            speechAccent: s.speechAccent === 'UK' ? 'UK' : 'US',
          };
        }
      }
    } catch {
      // Fall back to defaults
    }
  }
  return {
    theme: 'system',
    textSize: 'standard',
    soundEnabled: !soundService.getMuted(),
    speechAccent: 'US',
  };
}

function computeSummaryFromRawStorage(prev: HubSummary): HubSummary {
  if (typeof window === 'undefined') return prev;
  const next: HubSummary = {
    vocab: { ...prev.vocab },
    math: { ...prev.math },
    toefl: { ...prev.toefl },
    bangla: { ...prev.bangla },
  };

  try {
    const rawV = localStorage.getItem(STORAGE_KEY);
    if (rawV) {
      const v = JSON.parse(rawV) as {
        customWords?: Array<{ d?: number }>;
        deletedWordIds?: string[];
        progressMap?: Record<
          string,
          {
            status?: string;
            lastStudiedAt?: string | null;
            practiceCorrect?: number;
            practiceIncorrect?: number;
            mockCorrect?: number;
            mockIncorrect?: number;
          }
        >;
        settings?: { dailyAnchorGroup?: number; dailyProgressionV3?: boolean };
      };
      const progressValues = Object.values(v.progressMap || {});
      let studied = 0;
      let mastered = 0;
      let correct = 0;
      let attempted = 0;
      for (const p of progressValues) {
        if (p.status !== 'new' || Boolean(p.lastStudiedAt)) studied++;
        if (p.status === 'mastered') mastered++;
        const c = (p.practiceCorrect || 0) + (p.mockCorrect || 0);
        const w = (p.practiceIncorrect || 0) + (p.mockIncorrect || 0);
        correct += c;
        attempted += c + w;
      }
      const deletedCount = Array.isArray(v.deletedWordIds) ? v.deletedWordIds.length : 0;
      const customCount = Array.isArray(v.customWords) ? v.customWords.length : 0;
      next.vocab = {
        totalWords: Math.max(0, DEFAULT_HUB_COUNTS.vocabWords - deletedCount + customCount),
        groupsCount: DEFAULT_HUB_COUNTS.vocabGroups,
        studied,
        mastered,
        attempted,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
        currentDailyGroup: v.settings?.dailyProgressionV3
          ? v.settings?.dailyAnchorGroup || DEFAULT_DAILY_ANCHOR_GROUP
          : Math.max(
              DEFAULT_DAILY_ANCHOR_GROUP,
              v.settings?.dailyAnchorGroup || DEFAULT_DAILY_ANCHOR_GROUP
            ),
      };
    }
  } catch {
    // Ignore parse error
  }

  try {
    const rawM = localStorage.getItem(MATH_STORAGE_KEY);
    if (rawM) {
      const m = JSON.parse(rawM) as {
        questionStats?: Record<string, { attemptedCount?: number; correctCount?: number }>;
        generatedQuestions?: unknown[];
        wrongRevisions?: Record<string, { graduated?: boolean; nextReviewAt?: string }>;
      };
      const stats = Object.values(m.questionStats || {});
      let attempted = 0;
      let totalAtt = 0;
      let totalCor = 0;
      for (const s of stats) {
        if ((s.attemptedCount || 0) > 0) attempted++;
        totalAtt += s.attemptedCount || 0;
        totalCor += s.correctCount || 0;
      }
      const nowIso = new Date().toISOString();
      const dueWrong = Object.values(m.wrongRevisions || {}).filter(
        (r) => !r.graduated && (!r.nextReviewAt || r.nextReviewAt <= nowIso)
      ).length;
      const genCount = Array.isArray(m.generatedQuestions) ? m.generatedQuestions.length : 0;
      next.math = {
        totalQuestions: DEFAULT_HUB_COUNTS.mathMain + DEFAULT_HUB_COUNTS.mathPractice + genCount,
        chaptersCount: DEFAULT_HUB_COUNTS.mathChapters,
        attempted,
        accuracy: totalAtt > 0 ? Math.round((totalCor / totalAtt) * 100) : 0,
        dueWrong,
      };
    }
  } catch {
    // Ignore parse error
  }

  try {
    const rawT = localStorage.getItem(TOEFL_STORAGE_KEY);
    if (rawT) {
      const t = JSON.parse(rawT) as {
        a?: Record<string, { n?: number; c?: number; d?: number; w?: number }>;
      };
      const stats = Object.values(t.a || {});
      let attempted = 0;
      let totalAtt = 0;
      let totalCor = 0;
      let dueCount = 0;
      const nowMs = Date.now();
      for (const s of stats) {
        if ((s.n || 0) > 0) attempted++;
        totalAtt += s.n || 0;
        totalCor += s.c || 0;
        if (s.w === 1 || ((s.n || 0) > 0 && typeof s.d === 'number' && s.d > 0 && s.d <= nowMs)) {
          dueCount++;
        }
      }
      next.toefl = {
        totalQuestions: DEFAULT_HUB_COUNTS.toeflQuestions,
        lessonsCount: DEFAULT_HUB_COUNTS.toeflLessons,
        attempted,
        accuracy: totalAtt > 0 ? Math.round((totalCor / totalAtt) * 100) : 0,
        dueCount,
      };
    }
  } catch {
    // Ignore parse error
  }

  try {
    const rawB = localStorage.getItem(BANGLA_STORAGE_KEY);
    if (rawB) {
      const b = JSON.parse(rawB) as {
        questionStats?: Record<string, { attempts?: number; correct?: number }>;
        masteredIds?: string[];
        customQuestions?: unknown[];
      };
      const stats = Object.values(b.questionStats || {});
      let attempted = 0;
      let totalAtt = 0;
      let totalCor = 0;
      for (const s of stats) {
        if ((s.attempts || 0) > 0) attempted++;
        totalAtt += s.attempts || 0;
        totalCor += s.correct || 0;
      }
      const customCount = Array.isArray(b.customQuestions) ? b.customQuestions.length : 0;
      next.bangla = {
        totalQuestions: DEFAULT_HUB_COUNTS.banglaQuestions + customCount,
        writersCount: prev.bangla.writersCount || DEFAULT_HUB_COUNTS.banglaWriters,
        attempted,
        mastered: Array.isArray(b.masteredIds) ? b.masteredIds.length : 0,
        accuracy: totalAtt > 0 ? Math.round((totalCor / totalAtt) * 100) : 0,
      };
    }
  } catch {
    // Ignore parse error
  }

  return next;
}

function readInitialSummary(): HubSummary {
  if (typeof window === 'undefined') return DEFAULT_SUMMARY;
  try {
    const cached = localStorage.getItem(HUB_SUMMARY_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as Partial<HubSummary>;
      return {
        vocab: { ...DEFAULT_SUMMARY.vocab, ...(parsed.vocab || {}) },
        math: { ...DEFAULT_SUMMARY.math, ...(parsed.math || {}) },
        toefl: { ...DEFAULT_SUMMARY.toefl, ...(parsed.toefl || {}) },
        bangla: { ...DEFAULT_SUMMARY.bangla, ...(parsed.bangla || {}) },
      };
    }
  } catch {
    // Fall back to default
  }
  return DEFAULT_SUMMARY;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null);

export const AppPreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefs, setPrefs] = useState<AppPreferences>(() => readInitialPrefs());
  const [hubSummary, setHubSummary] = useState<HubSummary>(() => readInitialSummary());
  const [resolvedDark, setResolvedDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = readInitialPrefs();
    return (
      p.theme === 'dark' ||
      (p.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches)
    );
  });

  // Apply theme & font-scale cleanly to documentElement
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = prefs.theme === 'dark' || (prefs.theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
      setResolvedDark(isDark);
    };

    applyTheme();
    root.setAttribute('data-font-scale', prefs.textSize);
    soundService.setMuted(!prefs.soundEnabled);

    try {
      localStorage.setItem(APP_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore quota
    }

    if (prefs.theme === 'system') {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [prefs]);

  const persistSummary = useCallback((summary: HubSummary) => {
    try {
      localStorage.setItem(HUB_SUMMARY_KEY, JSON.stringify(summary));
    } catch {
      // Ignore quota
    }
  }, []);

  const refreshHubSummaryFromStorage = useCallback(() => {
    setHubSummary((prev) => {
      const next = computeSummaryFromRawStorage(prev);
      persistSummary(next);
      return next;
    });
  }, [persistSummary]);

  const updateHubSummary = useCallback(
    (patch: {
      vocab?: Partial<VocabHubSummary>;
      math?: Partial<MathHubSummary>;
      toefl?: Partial<ToeflHubSummary>;
      bangla?: Partial<BanglaHubSummary>;
    }) => {
      setHubSummary((prev) => {
        const nextVocab = patch.vocab ? { ...prev.vocab, ...patch.vocab } : prev.vocab;
        const nextMath = patch.math ? { ...prev.math, ...patch.math } : prev.math;
        const nextToefl = patch.toefl ? { ...prev.toefl, ...patch.toefl } : prev.toefl;
        const nextBangla = patch.bangla ? { ...prev.bangla, ...patch.bangla } : prev.bangla;
        if (
          JSON.stringify(nextVocab) === JSON.stringify(prev.vocab) &&
          JSON.stringify(nextMath) === JSON.stringify(prev.math) &&
          JSON.stringify(nextToefl) === JSON.stringify(prev.toefl) &&
          JSON.stringify(nextBangla) === JSON.stringify(prev.bangla)
        ) {
          return prev;
        }
        const next = { vocab: nextVocab, math: nextMath, toefl: nextToefl, bangla: nextBangla };
        persistSummary(next);
        return next;
      });
    },
    [persistSummary]
  );

  // Synchronize embedded Vocab backup once during idle time so first paint stays instant
  useEffect(() => {
    let cancelled = false;
    try {
      if (!localStorage.getItem(HUB_SUMMARY_KEY)) {
        refreshHubSummaryFromStorage();
      }
    } catch {
      refreshHubSummaryFromStorage();
    }

    const run = async () => {
      if (cancelled) return;
      const seeded = await seedEmbeddedVocabBackupIfEmpty();
      if (cancelled) return;
      if (seeded) {
        const storedPrefs = readStoredPreferences();
        if (storedPrefs) {
          setPrefs(storedPrefs);
        }
        refreshHubSummaryFromStorage();
      }
    };

    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    let cancelScheduled: () => void;
    if (ric) {
      const id = ric(() => {
        void run();
      }, { timeout: 2000 });
      cancelScheduled = () => {
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
      };
    } else {
      const timer = window.setTimeout(() => {
        void run();
      }, 800);
      cancelScheduled = () => window.clearTimeout(timer);
    }

    const onBackupUpdated = () => {
      const storedPrefs = readStoredPreferences();
      if (storedPrefs) setPrefs(storedPrefs);
      refreshHubSummaryFromStorage();
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);

    return () => {
      cancelled = true;
      cancelScheduled();
      window.removeEventListener(BACKUP_UPDATED_EVENT, onBackupUpdated);
    };
  }, [refreshHubSummaryFromStorage]);

  const updatePrefs = useCallback((patch: Partial<AppPreferences>) => {
    setPrefs((prev) => {
      const next: AppPreferences = {
        theme: patch.theme ?? prev.theme,
        textSize: patch.textSize ?? prev.textSize,
        soundEnabled: typeof patch.soundEnabled === 'boolean' ? patch.soundEnabled : prev.soundEnabled,
        speechAccent: patch.speechAccent ?? prev.speechAccent,
      };
      if (
        next.theme === prev.theme &&
        next.textSize === prev.textSize &&
        next.soundEnabled === prev.soundEnabled &&
        next.speechAccent === prev.speechAccent
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => {
      const isCurrentlyDark =
        prev.theme === 'dark' ||
        (prev.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
      return { ...prev, theme: isCurrentlyDark ? 'light' : 'dark' };
    });
  }, []);

  return (
    <AppPreferencesContext.Provider
      value={{
        prefs,
        updatePrefs,
        toggleTheme,
        resolvedDark,
        hubSummary,
        updateHubSummary,
        refreshHubSummaryFromStorage,
      }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
};

export function useAppPreferences(): AppPreferencesContextValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error('useAppPreferences must be used within AppPreferencesProvider');
  }
  return ctx;
}
