import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Database,
  Download,
  Flame,
  Gamepad2,
  Layers,
  Play,
  Sliders,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { computeVocabAnalytics } from '../services/analyticsService';
import { NETLIFY_PWA_ZIP_FILENAME } from '../services/zipExportService';
import { MENTOR_PRACTICE_COUNT } from '../utils/vocabHelpers';
import {
  getOfflineCacheStatus,
  isFileProtocol,
  OfflineCacheStatus,
  subscribeOfflineCache,
} from '../services/offlineCacheService';
import { AppView } from '../types';

export const HomeView: React.FC = () => {
  const {
    words,
    state,
    groups,
    todaysRecord,
    currentDailyGroup,
    dailyGroupProgress,
    streak,
    navigateTo,
  } = useVocab();

  const [offlineStatus, setOfflineStatus] = useState<OfflineCacheStatus>(() => ({
    mode: isFileProtocol() ? 'standalone_file' : 'pwa_installing',
    isOfflineReady: isFileProtocol(),
    cachedAssetCount: isFileProtocol() ? 1 : 0,
    isPersistedStorage: false,
    usageMB: null,
    quotaMB: null,
  }));

  useEffect(() => {
    const sync = () => {
      void getOfflineCacheStatus().then(setOfflineStatus);
    };
    sync();
    return subscribeOfflineCache(sync);
  }, []);

  const analytics = useMemo(
    () => computeVocabAnalytics(words, state, groups, currentDailyGroup),
    [words, state, groups, currentDailyGroup]
  );

  const totalWords = analytics.totalUniqueWords;
  const learnedCount = analytics.studiedWords;
  const masteredCount = analytics.masteredWords;
  const weakCount = analytics.weakWords.length;
  const bookmarkedWordsCount = analytics.bookmarkedWordsCount;
  const remainingWords = Math.max(0, totalWords - masteredCount);
  const totalAttempts = analytics.totalQuestionsAttempted;
  const overallAccuracy = analytics.overallAccuracy;

  const todayDone = dailyGroupProgress.studiedCount;
  const todayTarget = dailyGroupProgress.totalCount || todaysRecord.wordIds.length || state.settings.dailyTarget;
  const todayMastered = dailyGroupProgress.masteredCount;
  const todayRequiredMastered = dailyGroupProgress.requiredMastered;
  const todayPct = todayTarget > 0 ? Math.min(100, Math.round((todayDone / todayTarget) * 100)) : 0;
  const totalBookmarks =
    bookmarkedWordsCount + state.bookmarkedQBankIds.length + state.bookmarkedMentorIds.length;

  const resumePoint = state.lastResume;

  const handleResume = () => {
    if (!resumePoint) {
      navigateTo('todays_words');
      return;
    }
    navigateTo(resumePoint.view, {
      groupNumber: resumePoint.groupNumber,
      wordId: resumePoint.wordId,
    });
  };

  const navCards: Array<{
    view: AppView;
    title: string;
    subtitle: string;
    meta: string;
    icon: React.ReactNode;
    accentClass: string;
  }> = [
    {
      view: 'groups',
      title: 'Learn by Groups',
      subtitle: 'Structured study packs with definitions & roots',
      meta: `${groups.length} groups · ${totalWords} words`,
      icon: <Layers className="w-5 h-5" />,
      accentClass: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
    },
    {
      view: 'todays_words',
      title: "Today's Words",
      subtitle: `Day ${currentDailyGroup} · Study all & master ${todayRequiredMastered}+ to unlock next day`,
      meta: `${todayDone}/${todayTarget} studied · ${todayMastered}/${todayRequiredMastered} mastered`,
      icon: <Calendar className="w-5 h-5" />,
      accentClass: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
    },
    {
      view: 'practice',
      title: 'Practice',
      subtitle: '12 exam formats across Easy, Medium & Hard tiers',
      meta: `${totalAttempts} questions answered`,
      icon: <BookOpen className="w-5 h-5" />,
      accentClass: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400',
    },
    {
      view: 'mock_exam',
      title: 'Mock Exams',
      subtitle: 'Timed test, palette, review flags & +1 / −0.25 marking',
      meta: `${state.examHistory.length} exams saved`,
      icon: <ClipboardCheck className="w-5 h-5" />,
      accentClass: 'bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400',
    },
    {
      view: 'qbank',
      title: 'Previous Question Bank',
      subtitle: 'Verified BCS, Bangladesh Bank, Bank & IBA PYQs',
      meta: 'Authentic past papers',
      icon: <Database className="w-5 h-5" />,
      accentClass: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
    },
    {
      view: 'weak_words',
      title: 'Weak Words',
      subtitle: 'Leitner 5-box spaced repetition for missed words',
      meta: `${weakCount} weak · ${analytics.dueWords.length} due now`,
      icon: <AlertCircle className="w-5 h-5" />,
      accentClass: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
    },
    {
      view: 'bookmarks',
      title: 'Bookmarks',
      subtitle: 'Saved words & questions for quick high-yield drill',
      meta: `${totalBookmarks} saved items`,
      icon: <Bookmark className="w-5 h-5" />,
      accentClass: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400',
    },
    {
      view: 'progress',
      title: 'My Progress',
      subtitle: 'Weekly charts, accuracy breakdown & category strength',
      meta: totalAttempts > 0 ? `${overallAccuracy}% accuracy` : 'Track real attempts',
      icon: <BarChart3 className="w-5 h-5" />,
      accentClass: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Summary & Resume Banner */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              English Competitive Exam Prep
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Vocabulary Mastery Dashboard
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {totalWords.toLocaleString()} English words offline · Leitner SRS · Timed Mock Exams
            </p>
          </div>

          <button
            type="button"
            onClick={handleResume}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold whitespace-nowrap shadow-sm transition shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              {resumePoint ? `Resume: ${resumePoint.label}` : "Start Today's Words"}
            </span>
          </button>
        </div>

        {/* Today's Learning Progress Bar */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Day {currentDailyGroup} &middot; Group {currentDailyGroup} Progress
            </span>
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
              {todayDone}/{todayTarget} studied ({todayPct}%) &middot; {todayMastered}/{todayRequiredMastered} mastered
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
              style={{ width: `${todayPct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Study all {todayTarget} words and master at least {todayRequiredMastered} to advance automatically to Day {currentDailyGroup + 1}.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-600 dark:text-amber-400">
              <Flame className="w-3.5 h-3.5" />
              <span>{streak}-day streak</span>
            </span>
            <button
              type="button"
              onClick={() => navigateTo('groups', { groupNumber: currentDailyGroup })}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Open Day {currentDailyGroup} (Group {currentDailyGroup}) &rarr;
            </button>
          </div>
        </div>

        {/* Key Performance Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          <StatTile label="Total Words" value={totalWords.toLocaleString()} />
          <StatTile label="Learned" value={learnedCount.toLocaleString()} tone="indigo" />
          <StatTile label="Mastered" value={masteredCount.toLocaleString()} tone="emerald" />
          <StatTile label="Remaining" value={remainingWords.toLocaleString()} />
          <StatTile label="Overall Accuracy" value={totalAttempts > 0 ? `${overallAccuracy}%` : '—'} tone="sky" />
          <StatTile label="Weak Words" value={weakCount.toLocaleString()} tone="rose" />
          <StatTile label="Bookmarked" value={totalBookmarks.toLocaleString()} tone="amber" />
        </div>
      </section>

      {/* Primary 8 Mentor Vocab Navigation Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Study &amp; Examination Modules
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {navCards.map((card) => (
            <button
              key={card.view}
              type="button"
              onClick={() => navigateTo(card.view)}
              className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 p-4 shadow-sm hover:shadow transition flex flex-col justify-between gap-4 min-h-[132px]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${card.accentClass}`}>
                  {card.icon}
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition" />
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h4>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {card.subtitle}
                </p>
                <p className="mt-2.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  {card.meta}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Secondary Quick Tools */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => navigateTo('qbank', { qbankSection: 'mentor' })}
          className="min-h-[56px] flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 px-4 py-3 text-left transition"
        >
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">Mentor Question Section</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{MENTOR_PRACTICE_COUNT} extra BCS/Bank MCQs</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('flashcards')}
          className="min-h-[56px] flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 px-4 py-3 text-left transition"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-indigo-500 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">Flashcards Deck</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Active recall card flip</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('games')}
          className="min-h-[56px] flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 px-4 py-3 text-left transition"
        >
          <div className="flex items-center gap-3">
            <Gamepad2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">Word Drills</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Pair match &amp; speed spell</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => navigateTo('settings')}
          className="min-h-[56px] flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 px-4 py-3 text-left transition"
        >
          <div className="flex items-center gap-3">
            <Sliders className="w-5 h-5 text-slate-500 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">Settings &amp; Backup</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Theme, backup, import CSV/JSON</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </section>

      {/* Compact Offline Cache & Standalone App Strip */}
      {!isFileProtocol() && (
        <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {offlineStatus.isOfflineReady ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            ) : (
              <WifiOff className="w-4 h-4 text-amber-500 shrink-0" />
            )}
            <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
              {offlineStatus.isOfflineReady ? (
                <span>
                  <strong className="text-emerald-600 dark:text-emerald-400">Offline Cache Active</strong> ({offlineStatus.cachedAssetCount} files cached locally)
                </span>
              ) : (
                <span>
                  Download the full offline IBA Netlify &amp; PWA bundle anytime:
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={`/${NETLIFY_PWA_ZIP_FILENAME}`}
              download={NETLIFY_PWA_ZIP_FILENAME}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download IBA App (.zip)</span>
            </a>
          </div>
        </section>
      )}
    </div>
  );
};

const StatTile: React.FC<{
  label: string;
  value: string;
  tone?: 'default' | 'indigo' | 'emerald' | 'sky' | 'rose' | 'amber';
}> = ({ label, value, tone = 'default' }) => {
  const valueColors = {
    default: 'text-slate-900 dark:text-slate-100',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    sky: 'text-sky-600 dark:text-sky-400',
    rose: 'text-rose-600 dark:text-rose-400',
    amber: 'text-amber-600 dark:text-amber-400',
  };

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 px-3 py-2.5">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
        {label}
      </div>
      <div className={`mt-0.5 text-lg font-bold tabular-nums ${valueColors[tone]}`}>
        {value}
      </div>
    </div>
  );
};
