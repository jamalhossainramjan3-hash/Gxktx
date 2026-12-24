import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Flame,
  GraduationCap,
  Grid3X3,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { getBanglaMeaning, hasBanglaEntry } from '../data/banglaLookup';
import {
  ActivityTimeSpan,
  buildActivitySeries,
  computeVocabAnalytics,
  filterAttentionWords,
  PerformanceRecommendation,
} from '../services/analyticsService';
import { getMasteryTierLabel, LEITNER_INTERVAL_DAYS, parseLocalDateKey } from '../services/storageService';
import { MockExamAttempt, WordAttentionFilter } from '../types';
import { KeyWordStar } from './KeyWordStar';

type SectionKey =
  | 'overview'
  | 'activity'
  | 'mastery'
  | 'categories'
  | 'revision'
  | 'exams'
  | 'attention';

type TimelineMetric = 'activity' | 'accuracy_bars' | 'accuracy_line';
type CategoryFilter = 'all' | 'attempted' | 'needs_work';
type RollupMode = 'weekly' | 'monthly';

const WEEKDAY_HEADERS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

function formatShortDate(dateKey: string): string {
  const monthIdx = Number(dateKey.slice(5, 7)) - 1;
  const dayNum = Number(dateKey.slice(8, 10));
  return `${MONTH_SHORT[monthIdx] || ''} ${dayNum}`.trim();
}

function formatFullDayHeading(dateKey: string): string {
  const d = parseLocalDateKey(dateKey);
  return `${WEEKDAY_NAMES[d.getDay()]}, ${MONTH_SHORT[d.getMonth()]} ${d.getDate()}`;
}

function getCalendarActivityLevel(active: boolean, totalUnits: number): {
  label: string;
  cellClass: string;
} {
  if (totalUnits >= 20) {
    return {
      label: 'High activity',
      cellClass:
        'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-700 dark:border-emerald-400',
    };
  }
  if (totalUnits >= 5) {
    return {
      label: 'Steady activity',
      cellClass:
        'bg-emerald-300 dark:bg-emerald-800 text-emerald-950 dark:text-emerald-50 border-emerald-400 dark:border-emerald-700',
    };
  }
  if (active) {
    return {
      label: 'Light activity',
      cellClass:
        'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    };
  }
  return {
    label: 'Rest day',
    cellClass:
      'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800',
  };
}

export const ProgressView: React.FC = () => {
  const {
    words,
    groups,
    currentDailyGroup,
    state,
    openWordDetail,
    navigateTo,
    setActiveMockAttemptId,
  } = useVocab();

  const [collapsed, setCollapsed] = useState<Record<SectionKey, boolean>>({
    overview: false,
    activity: false,
    mastery: false,
    categories: false,
    revision: false,
    exams: false,
    attention: false,
  });

  const [activitySpan, setActivitySpan] = useState<ActivityTimeSpan>(7);
  const [timelineMetric, setTimelineMetric] = useState<TimelineMetric>('activity');
  const [rollupMode, setRollupMode] = useState<RollupMode>('weekly');
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [attentionFilter, setAttentionFilter] = useState<WordAttentionFilter>('most_incorrect');

  const toggleSection = (key: SectionKey) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const analytics = useMemo(
    () => computeVocabAnalytics(words, state, groups, currentDailyGroup),
    [words, state, groups, currentDailyGroup]
  );

  const activitySeries = useMemo(
    () => buildActivitySeries(state, activitySpan),
    [state, activitySpan]
  );

  const selectedCalendarDay = useMemo(() => {
    const days = analytics.calendarLast35Days;
    if (days.length === 0) return null;
    if (selectedCalendarDate) {
      const found = days.find((d) => d.date === selectedCalendarDate);
      if (found) return found;
    }
    return days[days.length - 1];
  }, [analytics.calendarLast35Days, selectedCalendarDate]);

  const attentionWords = useMemo(
    () => filterAttentionWords(analytics.attentionAll, attentionFilter),
    [analytics.attentionAll, attentionFilter]
  );

  const filteredCategories = useMemo(() => {
    if (categoryFilter === 'attempted') {
      return analytics.categoryRows.filter((r) => r.attempted > 0);
    }
    if (categoryFilter === 'needs_work') {
      return analytics.categoryRows.filter((r) => r.attempted === 0 || (r.accuracy ?? 0) < 70);
    }
    return analytics.categoryRows;
  }, [analytics.categoryRows, categoryFilter]);

  const maxBar = Math.max(
    5,
    ...activitySeries.points.map((b) => Math.max(b.attempted, b.wordsStudied + b.wordsReviewed))
  );
  const maxLeitner = Math.max(1, ...Object.values(analytics.leitnerBoxes));

  const weakSubsetCount = analytics.weakWords.filter((w) => {
    const p = state.progressMap[w.id];
    return !p || p.status !== 'mastered';
  }).length;
  const nonWeakLearningCount = Math.max(0, analytics.learningWords - weakSubsetCount);

  const masteredPct =
    analytics.totalUniqueWords > 0
      ? Math.round((analytics.masteredWords / analytics.totalUniqueWords) * 1000) / 10
      : 0;
  const weakPct =
    analytics.totalUniqueWords > 0
      ? Math.round((weakSubsetCount / analytics.totalUniqueWords) * 1000) / 10
      : 0;
  const stableLearningPct =
    analytics.totalUniqueWords > 0
      ? Math.round((nonWeakLearningCount / analytics.totalUniqueWords) * 1000) / 10
      : 0;
  const newPct = Math.max(
    0,
    Math.round((100 - masteredPct - weakPct - stableLearningPct) * 10) / 10
  );

  const launchRecommendation = (rec: PerformanceRecommendation) => {
    if (rec.actionType === 'mock_custom' && rec.customSelection) {
      navigateTo('mock_exam', {
        mockPreset: {
          initialTab: 'custom',
          sourceScope: 'custom',
          customSelection: rec.customSelection,
          title: rec.title,
        },
      });
      return;
    }
    if (rec.actionType === 'flashcards') {
      navigateTo('flashcards', {
        flashcardPreset: {
          filterMode: rec.flashcardMode || 'weak',
          customWordIds: rec.wordIds,
          title: rec.title,
        },
      });
      return;
    }
    navigateTo('practice', {
      practicePreset: {
        sourceScope: rec.wordIds && rec.wordIds.length > 0 ? 'custom' : 'all',
        wordIds: rec.wordIds,
        categories: rec.categories,
        difficulty: rec.difficulty || 'mixed',
        count: rec.wordIds && rec.wordIds.length > 0 ? Math.min(25, rec.wordIds.length) : 15,
        title: rec.title,
      },
    });
  };

  const handleViewExamReview = (exam: MockExamAttempt) => {
    navigateTo('mock_exam');
    setActiveMockAttemptId(exam.id);
  };

  const handleRetakeExam = (exam: MockExamAttempt) => {
    const wordIds = exam.reviews
      .map((r) => r.wordId)
      .filter((id): id is string => Boolean(id));

    if (exam.retakeConfig) {
      const mappedScope =
        exam.retakeConfig.sourceScope === 'group' ? 'custom' : exam.retakeConfig.sourceScope;
      const mappedCustomSelection =
        exam.retakeConfig.sourceScope === 'group' && exam.retakeConfig.groupNumber
          ? {
              selectedDays: [exam.retakeConfig.groupNumber],
              selectedSections: [],
              useAllWords: false,
              timed: !exam.untimed,
            }
          : exam.retakeConfig.customSelection;
      navigateTo('mock_exam', {
        mockPreset: {
          initialTab: mappedScope === 'custom' ? 'custom' : 'new',
          sourceScope: mappedScope,
          customSelection: mappedCustomSelection,
          title: `Retake · ${exam.title}`,
          questionCount: exam.retakeConfig.questionCount,
          durationMinutes: exam.retakeConfig.durationMinutes,
          positiveMark: exam.retakeConfig.positiveMark,
          negativeMark: exam.retakeConfig.negativeMark,
          categories: exam.retakeConfig.categories,
          difficulty: exam.retakeConfig.difficulty,
          autoStart: true,
        },
      });
      return;
    }

    navigateTo('mock_exam', {
      mockPreset: {
        initialTab: 'custom',
        sourceScope: 'custom',
        customSelection: {
          selectedDays: [],
          selectedSections: wordIds.length === 0 ? ['weak'] : [],
          useAllWords: false,
          timed: !exam.untimed,
        },
        title: `Retake · ${exam.title}`,
        questionCount: exam.totalQuestions,
        durationMinutes: Math.max(5, Math.ceil(exam.timeConsumedSeconds / 60) || 15),
        positiveMark: exam.positiveMark,
        negativeMark: exam.negativeMark,
        difficulty: 'mixed',
        autoStart: true,
      },
    });
  };

  const attentionIds = attentionWords.map((a) => a.word.id);

  return (
    <div className="space-y-5">
      {/* Top Hero Header */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <BarChart3 className="w-4 h-4" />
              <span>Multi-Part Learning &amp; Exam Analytics</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              Performance &amp; Mastery Progress
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Unified live stats across {analytics.totalUniqueWords.toLocaleString()} unique words, Leitner SRS boxes, and mock exams.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{analytics.currentStreak} Day Streak</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold tabular-nums">
              <span>Best: {analytics.longestStreak}d</span>
              <span className="text-slate-400">&middot;</span>
              <span>{analytics.totalActiveDays} active days</span>
            </div>
          </div>
        </div>

        {/* Practice Based on Performance Panel */}
        {analytics.recommendations.length > 0 && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Target className="w-4 h-4" />
                <span>Practice Based on Performance</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Smart recommendations from your accuracy &amp; revision queue
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analytics.recommendations.map((rec) => {
                const badgeCls = {
                  rose: 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
                  amber: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
                  indigo: 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300',
                  emerald: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
                }[rec.tone];
                const btnCls = {
                  rose: 'bg-rose-600 hover:bg-rose-700 text-white',
                  amber: 'bg-amber-600 hover:bg-amber-700 text-white',
                  indigo: 'bg-indigo-600 hover:bg-indigo-700 text-white',
                  emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white',
                }[rec.tone];

                return (
                  <div
                    key={rec.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {rec.title}
                        </h4>
                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 tabular-nums ${badgeCls}`}>
                          {rec.metricBadge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {rec.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => launchRecommendation(rec)}
                      className={`min-h-[38px] w-full sm:w-auto self-start inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${btnCls}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{rec.actionLabel}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 1: OVERVIEW */}
      <CollapsibleSection
        title="Overview"
        subtitle={`${analytics.studiedWords.toLocaleString()} studied · ${analytics.masteredWords.toLocaleString()} mastered · ${
          analytics.totalQuestionsAttempted > 0 ? `${analytics.overallAccuracy}% accuracy` : 'No quiz attempts yet'
        }`}
        icon={<BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
        isCollapsed={collapsed.overview}
        onToggle={() => toggleSection('overview')}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            <MetricCard
              label="Total Unique Words"
              value={analytics.totalUniqueWords.toLocaleString()}
            />
            <MetricCard
              label="Words Studied"
              value={analytics.studiedWords.toLocaleString()}
              hint="Learning + Mastered"
              tone="indigo"
            />
            <MetricCard
              label="Not Studied"
              value={analytics.notStudiedWords.toLocaleString()}
            />
            <MetricCard
              label="Learning (1–2✓)"
              value={analytics.learningWords.toLocaleString()}
              tone="sky"
            />
            <MetricCard
              label="Mastered (3+✓)"
              value={analytics.masteredWords.toLocaleString()}
              tone="emerald"
            />
            <MetricCard
              label="Weak Words"
              value={analytics.weakWords.length.toLocaleString()}
              tone="rose"
            />
            <MetricCard
              label="Due Today"
              value={analytics.dueWords.length.toLocaleString()}
              tone="amber"
            />
            <MetricCard
              label="Overdue"
              value={analytics.overdueWords.length.toLocaleString()}
              tone="rose"
            />
            <MetricCard
              label="Questions Attempted"
              value={analytics.totalQuestionsAttempted.toLocaleString()}
            />
            <MetricCard
              label="Word Review Attempts"
              value={analytics.wordReviewAttempts.toLocaleString()}
              hint="Cumulative drills"
            />
            <MetricCard
              label="Correct / Wrong"
              value={`${analytics.totalQuestionsCorrect} / ${analytics.totalQuestionsIncorrect}`}
              tone="emerald"
            />
            <MetricCard
              label="Overall Accuracy"
              value={analytics.totalQuestionsAttempted > 0 ? `${analytics.overallAccuracy}%` : '—'}
              tone="sky"
            />
          </div>

          {/* Practice vs Mock Comparison (wrapping flex layout prevents mobile text overlap) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Practice Drills Accuracy</span>
                </span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">
                  {analytics.practiceAcc !== null
                    ? `${analytics.practiceAcc}% (${analytics.practiceRight}✓ / ${analytics.practiceWrong}✗)`
                    : 'No practice attempts'}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all"
                  style={{ width: `${analytics.practiceAcc ?? 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Mock Exams Accuracy ({state.examHistory.length} taken)</span>
                </span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {analytics.mockAcc !== null
                    ? `${analytics.mockAcc}% (${analytics.mockRight}✓ / ${analytics.mockWrong}✗)`
                    : 'No mock exams yet'}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                  style={{ width: `${analytics.mockAcc ?? 0}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3.5 flex items-center gap-3">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  Strongest Category
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {analytics.strongestCategory
                    ? `${analytics.strongestCategory.label} (${analytics.strongestCategory.accuracy}%)`
                    : 'Complete a quiz to reveal'}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3.5 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                  Weakest Category
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {analytics.weakestCategory
                    ? `${analytics.weakestCategory.label} (${analytics.weakestCategory.accuracy}%)`
                    : 'Complete a quiz to reveal'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* SECTION 2: DAILY & WEEKLY ACTIVITY */}
      <CollapsibleSection
        title="Daily & Weekly Activity"
        subtitle={`${analytics.activeInLast7} of last 7 days active · ${activitySeries.totals.attempted} questions in period`}
        icon={<TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
        isCollapsed={collapsed.activity}
        onToggle={() => toggleSection('activity')}
      >
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 self-start">
              {(
                [
                  { id: 'activity', label: 'Volume' },
                  { id: 'accuracy_bars', label: '✓ vs ✗' },
                  { id: 'accuracy_line', label: 'Accuracy %' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTimelineMetric(mode.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                    timelineMetric === mode.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 self-start">
              {(
                [
                  { id: 'today', label: 'Today' },
                  { id: 7, label: '7d' },
                  { id: 30, label: '30d' },
                  { id: 90, label: '90d' },
                  { id: 'all', label: 'All' },
                ] as const
              ).map((sp) => (
                <button
                  key={String(sp.id)}
                  type="button"
                  onClick={() => setActivitySpan(sp.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums transition ${
                    activitySpan === sp.id
                      ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Period Totals Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <MetricCard
              label="New Words Studied"
              value={activitySeries.totals.wordsStudied.toLocaleString()}
              tone="indigo"
            />
            <MetricCard
              label="Words Reviewed"
              value={activitySeries.totals.wordsReviewed.toLocaleString()}
              tone="sky"
            />
            <MetricCard
              label="Words Mastered"
              value={activitySeries.totals.wordsMastered.toLocaleString()}
              tone="emerald"
            />
            <MetricCard
              label="Questions Attempted"
              value={activitySeries.totals.attempted.toLocaleString()}
            />
            <MetricCard
              label="Period Accuracy"
              value={
                activitySeries.totals.accuracy !== null
                  ? `${activitySeries.totals.accuracy}%`
                  : '—'
              }
              tone="emerald"
            />
          </div>

          {/* Timeline Chart */}
          {timelineMetric === 'accuracy_line' ? (
            <AccuracyTrendSvg points={activitySeries.points} />
          ) : (
            <div className="h-44 flex items-end gap-1 pt-4">
              {activitySeries.points.map((b, idx) => {
                const firstVal = timelineMetric === 'activity' ? b.attempted : b.correct;
                const secondVal =
                  timelineMetric === 'activity'
                    ? b.wordsStudied + b.wordsReviewed
                    : b.incorrect;
                const firstPct = Math.round((firstVal / maxBar) * 100);
                const secondPct = Math.round((secondVal / maxBar) * 100);
                const totalPts = activitySeries.points.length;
                const step = totalPts <= 7 ? 1 : totalPts <= 14 ? 2 : totalPts <= 31 ? 5 : Math.ceil(totalPts / 7);
                const showLabel = totalPts === 1 || idx % step === 0 || idx === totalPts - 1;

                return (
                  <div
                    key={b.date}
                    className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-1"
                    title={`${b.date}: ${b.attempted} questions (${b.correct}✓ / ${b.incorrect}✗), ${b.wordsStudied} studied, ${b.wordsReviewed} reviewed`}
                  >
                    <div className="w-full flex-1 flex items-end justify-center gap-0.5">
                      <div
                        className={`w-2/5 max-w-[14px] rounded-t transition-all ${
                          timelineMetric === 'activity'
                            ? 'bg-indigo-500 dark:bg-indigo-400'
                            : 'bg-emerald-500 dark:bg-emerald-400'
                        }`}
                        style={{ height: `${Math.max(firstVal > 0 ? 7 : 2, firstPct)}%` }}
                      />
                      <div
                        className={`w-2/5 max-w-[14px] rounded-t transition-all ${
                          timelineMetric === 'activity'
                            ? 'bg-emerald-500 dark:bg-emerald-400'
                            : 'bg-rose-500 dark:bg-rose-400'
                        }`}
                        style={{ height: `${Math.max(secondVal > 0 ? 7 : 2, secondPct)}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 truncate max-w-full">
                      {showLabel ? b.label : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            {timelineMetric === 'activity' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" /> Questions Attempted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Words Studied + Reviewed
                </span>
              </>
            ) : timelineMetric === 'accuracy_bars' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Correct Answers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> Incorrect Answers
                </span>
              </>
            ) : (
              <span>Daily Accuracy % (Days with attempts plotted along curve)</span>
            )}
          </div>

          {/* Study Calendar & Weekly/Monthly Summary */}
          {(() => {
            const calDays = analytics.calendarLast35Days;
            const firstDay = calDays[0];
            const lastDay = calDays[calDays.length - 1];
            const leadingSpacers = firstDay
              ? (parseLocalDateKey(firstDay.date).getDay() + 6) % 7
              : 0;
            const rangeLabel =
              firstDay && lastDay
                ? `${formatShortDate(firstDay.date)} – ${formatShortDate(lastDay.date)}`
                : '';

            const summaryRows = (
              rollupMode === 'weekly'
                ? activitySeries.weeklyRollup
                : activitySeries.monthlyRollup
            ).slice(0, 6);
            const hasLegacySummaryRow = summaryRows.some((r) => !r.hasReviewTracking);

            const selectedUnits = selectedCalendarDay
              ? selectedCalendarDay.studied +
                selectedCalendarDay.reviewed +
                selectedCalendarDay.attempted
              : 0;
            const selectedLevel = selectedCalendarDay
              ? getCalendarActivityLevel(selectedCalendarDay.active, selectedUnits)
              : null;

            return (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 items-stretch">
                {/* Panel A: Weekday-Aligned Interactive Study Calendar */}
                <div className="rounded-xl bg-slate-50/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col gap-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Study Calendar</span>
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Last 35 days{rangeLabel ? ` · ${rangeLabel}` : ''}
                      </p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {analytics.activeInLast7} of last 7 days
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {analytics.weeklyConsistencyPct}% recent pace
                      </div>
                    </div>
                  </div>

                  {/* Calendar Grid aligned Mon–Sun to match Weekly Summary */}
                  <div className="space-y-1.5">
                    <div
                      className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400"
                      aria-hidden="true"
                    >
                      {WEEKDAY_HEADERS.map((wd) => (
                        <div key={wd}>{wd}</div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1 sm:gap-1.5" role="group" aria-label="Last 35 days study calendar">
                      {Array.from({ length: leadingSpacers }).map((_, i) => (
                        <div key={`pad-${i}`} aria-hidden="true" className="h-11 sm:h-10" />
                      ))}
                      {calDays.map((day, idx) => {
                        const dayNum = Number(day.date.slice(8, 10));
                        const monthShort = MONTH_SHORT[Number(day.date.slice(5, 7)) - 1];
                        const showMonth = idx === 0 || dayNum === 1;
                        const totalUnits = day.studied + day.reviewed + day.attempted;
                        const { label: levelLabel, cellClass } = getCalendarActivityLevel(
                          day.active,
                          totalUnits
                        );
                        const isSelected = selectedCalendarDay?.date === day.date;
                        const ringClass = isSelected
                          ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-1 ring-offset-slate-50 dark:ring-offset-slate-950'
                          : day.isToday
                          ? 'ring-2 ring-indigo-600 dark:ring-indigo-400 ring-offset-1 ring-offset-slate-50 dark:ring-offset-slate-950'
                          : '';

                        return (
                          <button
                            key={day.date}
                            type="button"
                            onClick={() => setSelectedCalendarDate(day.date)}
                            aria-pressed={isSelected}
                            aria-label={`${formatFullDayHeading(day.date)}${day.isToday ? ' (Today)' : ''}: ${levelLabel}, ${day.studied} studied, ${day.reviewed} reviewed, ${day.attempted} questions`}
                            className={`h-11 sm:h-10 rounded-lg border flex flex-col items-center justify-center leading-none tabular-nums transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 cursor-pointer ${cellClass} ${ringClass}`}
                          >
                            {showMonth && (
                              <span className="text-[9px] font-semibold opacity-85 mb-0.5">
                                {monthShort}
                              </span>
                            )}
                            <span className="text-xs font-semibold">{dayNum}</span>
                            {day.isToday && !showMonth && (
                              <span className="text-[8px] font-bold mt-0.5 opacity-90">Today</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color Legend */}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-3 w-3 rounded-[3px] border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700" />
                        Rest
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-3 w-3 rounded-[3px] border bg-emerald-100 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800" />
                        1–4
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-3 w-3 rounded-[3px] border bg-emerald-300 dark:bg-emerald-800 border-emerald-400 dark:border-emerald-700" />
                        5–19
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-3 w-3 rounded-[3px] border bg-emerald-700 dark:bg-emerald-500 border-emerald-700 dark:border-emerald-400" />
                        20+ items
                      </span>
                    </div>
                    <span>Tap any day</span>
                  </div>

                  {/* Selected Day Readout */}
                  {selectedCalendarDay && selectedLevel && (
                    <div className="border-t border-slate-200/80 dark:border-slate-800 pt-3 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                          {formatFullDayHeading(selectedCalendarDay.date)}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {selectedCalendarDay.isToday ? 'Today · ' : ''}
                          {selectedLevel.label}
                          {selectedCalendarDay.mastered > 0
                            ? ` · ${selectedCalendarDay.mastered} mastered`
                            : ''}
                        </span>
                      </div>

                      {!selectedCalendarDay.active ? (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          No study activity logged on this day.
                        </p>
                      ) : selectedUnits === 0 && selectedCalendarDay.completedDailyWords > 0 ? (
                        <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {selectedCalendarDay.completedDailyWords} daily{' '}
                          {selectedCalendarDay.completedDailyWords === 1 ? 'word' : 'words'} marked studied.
                        </p>
                      ) : (
                        <div className="grid grid-cols-4 gap-2 tabular-nums">
                          <div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">Studied</div>
                            <div className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                              {selectedCalendarDay.studied.toLocaleString()}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">Reviewed</div>
                            <div
                              className={`text-sm font-bold ${
                                selectedCalendarDay.hasReviewTracking
                                  ? 'text-sky-700 dark:text-sky-300'
                                  : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {selectedCalendarDay.hasReviewTracking
                                ? selectedCalendarDay.reviewed.toLocaleString()
                                : '—'}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">Questions</div>
                            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                              {selectedCalendarDay.attempted.toLocaleString()}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">Accuracy</div>
                            <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                              {selectedCalendarDay.accuracy !== null
                                ? `${selectedCalendarDay.accuracy}%`
                                : '—'}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Streak Summary Strip (hairline dividers, no nested cards) */}
                  <div className="mt-auto grid grid-cols-3 divide-x divide-slate-200/80 dark:divide-slate-800 border-t border-slate-200/80 dark:border-slate-800 pt-3 text-center tabular-nums">
                    <div className="px-1.5">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Current streak</div>
                      <div className="mt-0.5 text-sm font-bold text-amber-600 dark:text-amber-400">
                        {analytics.currentStreak}{' '}
                        {analytics.currentStreak === 1 ? 'day' : 'days'}
                      </div>
                    </div>
                    <div className="px-1.5">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Best streak</div>
                      <div className="mt-0.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        {analytics.longestStreak}{' '}
                        {analytics.longestStreak === 1 ? 'day' : 'days'}
                      </div>
                    </div>
                    <div className="px-1.5">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Active (35d)</div>
                      <div className="mt-0.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                        {analytics.activeInLast35} / 35
                      </div>
                      {analytics.totalActiveDays > analytics.activeInLast35 && (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {analytics.totalActiveDays} all-time
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Panel B: Zero-Overflow Weekly / Monthly Summary */}
                <div className="rounded-xl bg-slate-50/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {rollupMode === 'weekly' ? 'Weekly Summary' : 'Monthly Summary'}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {rollupMode === 'weekly' ? 'Monday–Sunday totals' : 'Month-by-month totals'}
                      </p>
                    </div>
                    <div
                      className="inline-flex rounded-lg bg-white dark:bg-slate-900 p-0.5 border border-slate-200 dark:border-slate-800 shrink-0"
                      role="tablist"
                      aria-label="Summary period"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={rollupMode === 'weekly'}
                        onClick={() => setRollupMode('weekly')}
                        className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          rollupMode === 'weekly'
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Weekly
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={rollupMode === 'monthly'}
                        onClick={() => setRollupMode('monthly')}
                        className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          rollupMode === 'monthly'
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {summaryRows.length === 0 ? (
                    <div className="py-10 text-center space-y-3 my-auto">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Study words or answer a few practice questions to see your {rollupMode}{' '}
                        summary here.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateTo('practice')}
                        className="min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                      >
                        Start Practice
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {summaryRows.map((row) => {
                        const accRounded =
                          row.accuracy !== null ? Math.round(row.accuracy) : null;
                        const accTone =
                          accRounded === null
                            ? 'text-slate-400 dark:text-slate-500 font-medium'
                            : accRounded >= 80
                            ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                            : accRounded >= 60
                            ? 'text-indigo-700 dark:text-indigo-400 font-bold'
                            : 'text-rose-700 dark:text-rose-400 font-bold';

                        return (
                          <div key={row.key} className="py-2.5 first:pt-0.5 last:pb-0.5 space-y-1.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                                  {row.label}
                                </span>
                                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                  {row.isCurrent
                                    ? `${rollupMode === 'weekly' ? 'This week' : 'This month'} · ${
                                        row.activeDays
                                      } active ${row.activeDays === 1 ? 'day' : 'days'}`
                                    : `${row.activeDays} of ${row.totalDays} days`}
                                </span>
                              </div>
                              <span className={`text-xs tabular-nums shrink-0 ${accTone}`}>
                                {accRounded !== null ? `${accRounded}% right` : 'No quizzes'}
                              </span>
                            </div>

                            <div className="grid grid-cols-4 gap-2 tabular-nums">
                              <div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  Studied
                                </div>
                                <div className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                                  {row.wordsStudied.toLocaleString()}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  Reviewed
                                </div>
                                <div
                                  className={`text-xs sm:text-sm font-semibold ${
                                    row.hasReviewTracking
                                      ? 'text-sky-700 dark:text-sky-300'
                                      : 'text-slate-400 dark:text-slate-500'
                                  }`}
                                >
                                  {row.hasReviewTracking
                                    ? row.wordsReviewed.toLocaleString()
                                    : '—'}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  Mastered
                                </div>
                                <div
                                  className={`text-xs sm:text-sm font-semibold ${
                                    row.hasReviewTracking
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : 'text-slate-400 dark:text-slate-500'
                                  }`}
                                >
                                  {row.hasReviewTracking
                                    ? row.wordsMastered.toLocaleString()
                                    : '—'}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  Questions
                                </div>
                                <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {row.attempted.toLocaleString()}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="mt-auto border-t border-slate-200/80 dark:border-slate-800 pt-2.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Studied: new words opened. Reviewed: earlier words quizzed again.
                    {hasLegacySummaryRow
                      ? ' A dash (—) means that stat was not tracked yet in that earlier period.'
                      : ''}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>
      </CollapsibleSection>

      {/* SECTION 3: MASTERY ANALYTICS */}
      <CollapsibleSection
        title="Mastery Analytics"
        subtitle={`${masteredPct}% mastered · ${analytics.consistentlyMasteredWords} consistently recalled (3+✓)`}
        icon={<Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
        isCollapsed={collapsed.mastery}
        onToggle={() => toggleSection('mastery')}
      >
        <div className="space-y-5">
          {/* Distribution Bar */}
          <div className="space-y-2">
            <div className="h-4 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${masteredPct}%` }}
                title={`Mastered: ${analytics.masteredWords}`}
              />
              <div
                className="h-full bg-indigo-500 transition-all"
                style={{ width: `${stableLearningPct}%` }}
                title={`Learning (Stable): ${nonWeakLearningCount}`}
              />
              <div
                className="h-full bg-rose-500 transition-all"
                style={{ width: `${weakPct}%` }}
                title={`Weak (Needs Revision): ${weakSubsetCount}`}
              />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Mastered: <strong>{analytics.masteredWords}</strong> ({masteredPct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                Learning (Active): <strong>{nonWeakLearningCount}</strong> ({stableLearningPct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                Weak: <strong>{weakSubsetCount}</strong> ({weakPct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                Not Studied: <strong>{analytics.notStudiedWords}</strong> ({newPct}%)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard
              label="Consistently Mastered (3+✓)"
              value={analytics.consistentlyMasteredWords.toLocaleString()}
              tone="emerald"
            />
            <MetricCard
              label="Manually / Recently Mastered"
              value={analytics.manuallyOrRecentMasteredWords.toLocaleString()}
              tone="indigo"
            />
            <MetricCard
              label="Key Words Mastered"
              value={`${analytics.keyMastered} / ${analytics.keyTotal}`}
              hint={`${analytics.keyStudied} studied`}
              tone="amber"
            />
            <MetricCard
              label="Standard Words Mastered"
              value={`${analytics.regMastered} / ${analytics.regTotal}`}
              tone="sky"
            />
          </div>

          {/* Mastery Attempts Analysis */}
          {(() => {
            const ma = analytics.masteryAttempts;
            const totalTiered = ma.quickCount + ma.steadyCount + ma.hardWonCount + ma.manualCount;
            const quickPct = totalTiered > 0 ? Math.round((ma.quickCount / totalTiered) * 100) : 0;
            const steadyPct = totalTiered > 0 ? Math.round((ma.steadyCount / totalTiered) * 100) : 0;
            const hardWonPct = totalTiered > 0 ? Math.round((ma.hardWonCount / totalTiered) * 100) : 0;
            const manualPct = Math.max(0, 100 - quickPct - steadyPct - hardWonPct);
            const reinforceIds = Array.from(
              new Set([
                ...ma.dueMasteredReinforcementWords.map((w) => w.id),
                ...ma.hardestMasteredWords
                  .filter((item) => item.tier === 'hard_won' || item.lapses > 0)
                  .map((item) => item.word.id),
              ])
            );

            return (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      Mastery Attempts Analysis
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {ma.measuredCount > 0
                        ? `Average ${ma.averageAttempts} attempts to master (${ma.measuredCount} measured) · ${ma.dueMasteredReinforcementWords.length} mastered due for retention check`
                        : 'Master words through Practice or Mock Exams to track how many attempts each word takes.'}
                    </p>
                  </div>
                  {reinforceIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('practice', {
                          practicePreset: {
                            sourceScope: 'custom',
                            wordIds: reinforceIds,
                            count: Math.min(20, Math.max(5, reinforceIds.length)),
                            title: 'Hard-Won Mastered Reinforcement',
                          },
                        })
                      }
                      className="self-start sm:self-center min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition-colors tabular-nums"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Practice Hard-Won ({reinforceIds.length})</span>
                    </button>
                  )}
                </div>

                {totalTiered > 0 && (
                  <div className="space-y-2.5">
                    <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                      <div className="h-full bg-emerald-500" style={{ width: `${quickPct}%` }} title={`Quick: ${ma.quickCount}`} />
                      <div className="h-full bg-sky-500" style={{ width: `${steadyPct}%` }} title={`Steady: ${ma.steadyCount}`} />
                      <div className="h-full bg-amber-500" style={{ width: `${hardWonPct}%` }} title={`Hard-Won: ${ma.hardWonCount}`} />
                      <div className="h-full bg-slate-400 dark:bg-slate-600" style={{ width: `${manualPct}%` }} title={`Manual: ${ma.manualCount}`} />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2">
                        <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Quick (≤4 att)</div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">{ma.quickCount}</div>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2">
                        <div className="text-[11px] font-medium text-sky-600 dark:text-sky-400">Steady (5–7 att)</div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">{ma.steadyCount}</div>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2">
                        <div className="text-[11px] font-medium text-amber-600 dark:text-amber-400">Hard-Won (8+ / lapsed)</div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">{ma.hardWonCount}</div>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2">
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Manual</div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">{ma.manualCount}</div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Hard-won mastered words are revisited on tighter intervals (4d / 9d instead of 14d / 30d) so they stay fresh.
                    </p>
                  </div>
                )}

                {ma.hardestMasteredWords.length > 0 && (
                  <div className="space-y-2 pt-1 border-t border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Hardest Mastered Words (Tap to Study)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ma.hardestMasteredWords.slice(0, 8).map((item) => (
                        <button
                          key={item.word.id}
                          type="button"
                          onClick={() => openWordDetail(item.word.id)}
                          className="min-h-[48px] text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 px-3 py-2 flex items-center justify-between gap-2 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                              {item.word.w}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {item.attempts} att · {item.wrong} wrong
                              {item.lapses > 0 ? ` · ${item.lapses} lapse${item.lapses === 1 ? '' : 's'}` : ''}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div
                              className={`text-[11px] font-bold ${
                                item.tier === 'hard_won'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : item.tier === 'steady'
                                  ? 'text-sky-600 dark:text-sky-400'
                                  : 'text-emerald-600 dark:text-emerald-400'
                              }`}
                            >
                              {getMasteryTierLabel(item.tier)}
                            </div>
                            {item.isDue && (
                              <div className="text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                                Due now
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Key vs Standard + Book Sources */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Key vs Standard Vocabulary
              </h4>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>Key Words Mastered</span>
                  </span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                    {analytics.keyMastered} / {analytics.keyTotal} (
                    {analytics.keyTotal > 0
                      ? Math.round((analytics.keyMastered / analytics.keyTotal) * 100)
                      : 0}
                    %)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{
                      width: `${
                        analytics.keyTotal > 0 ? (analytics.keyMastered / analytics.keyTotal) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    Standard Words Mastered
                  </span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                    {analytics.regMastered} / {analytics.regTotal} (
                    {analytics.regTotal > 0
                      ? Math.round((analytics.regMastered / analytics.regTotal) * 100)
                      : 0}
                    %)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{
                      width: `${
                        analytics.regTotal > 0 ? (analytics.regMastered / analytics.regTotal) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Progress by Book &amp; Exam Source
              </h4>
              <div className="space-y-2.5">
                {analytics.sourceStats.map((src) => {
                  const studiedPct = src.total > 0 ? Math.round((src.studied / src.total) * 100) : 0;
                  const mastPct = src.total > 0 ? Math.round((src.mastered / src.total) * 100) : 0;
                  return (
                    <div key={src.id} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {src.label}
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          {src.mastered} mastered &middot; {src.studied}/{src.total} ({studiedPct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                        <div className="h-full bg-emerald-500" style={{ width: `${mastPct}%` }} />
                        <div
                          className="h-full bg-indigo-500/75"
                          style={{ width: `${Math.max(0, studiedPct - mastPct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 106-Day Group Heatmap */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <Grid3X3 className="w-4 h-4 text-indigo-500" />
                <span>{analytics.groupHeatmap.length}-Day Group Mastery Map</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" /> Unstarted
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-indigo-200 dark:bg-indigo-900" /> Studying
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-300 dark:bg-emerald-800" /> 50%+ Mastered
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" /> Complete
                </span>
              </div>
            </div>

            <div className="grid grid-cols-10 sm:grid-cols-15 md:grid-cols-20 gap-1.5">
              {analytics.groupHeatmap.map((g) => {
                const mastRatio = g.total > 0 ? g.mastered / g.total : 0;
                const isToday = g.group === currentDailyGroup;
                let cls =
                  'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700';
                if (mastRatio >= 0.99 && g.total > 0) {
                  cls = 'bg-emerald-600 text-white border-emerald-600';
                } else if (mastRatio >= 0.5) {
                  cls =
                    'bg-emerald-200 dark:bg-emerald-900/80 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700';
                } else if (g.studied > 0) {
                  cls =
                    'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border-indigo-300 dark:border-indigo-700';
                }

                return (
                  <button
                    key={g.group}
                    type="button"
                    onClick={() => navigateTo('groups', { groupNumber: g.group })}
                    title={`Day/Group ${g.group}: ${g.mastered}/${g.total} mastered, ${g.studied} studied`}
                    className={`h-7 rounded-md border text-[10px] font-mono font-bold tabular-nums transition hover:scale-105 ${cls} ${
                      isToday ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                    }`}
                  >
                    {g.group}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* SECTION 4: CATEGORY PERFORMANCE */}
      <CollapsibleSection
        title="Category Performance"
        subtitle={`${analytics.categoryRows.filter((r) => r.attempted > 0).length} / 12 question types attempted`}
        icon={<BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
        isCollapsed={collapsed.categories}
        onToggle={() => toggleSection('categories')}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Tap Practice on any category to sharpen weak question formats (7d delta shows recent trend).
            </span>
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-950 p-0.5 border border-slate-200 dark:border-slate-800 text-[11px] font-semibold">
              {(
                [
                  { id: 'all', label: 'All 12' },
                  { id: 'attempted', label: 'Attempted' },
                  { id: 'needs_work', label: 'Needs Work' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategoryFilter(f.id)}
                  className={`px-2.5 py-1 rounded-md transition ${
                    categoryFilter === f.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No categories match this filter yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredCategories.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {row.label}
                    </span>
                    <div className="flex items-center gap-2">
                      {row.improvementDelta !== null && row.improvementDelta !== 0 && (
                        <span
                          className={`inline-flex items-center gap-0.5 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                            row.improvementDelta > 0
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                          }`}
                          title="Last 7 days accuracy vs prior 7 days"
                        >
                          {row.improvementDelta > 0 ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {row.improvementDelta > 0 ? '+' : ''}
                          {row.improvementDelta}%
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo('practice', {
                            practicePreset: {
                              sourceScope: 'all',
                              categories: [row.id],
                              difficulty: 'mixed',
                              count: 15,
                              title: `${row.label} Practice`,
                            },
                          })
                        }
                        className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold transition"
                      >
                        Practice &rarr;
                      </button>
                    </div>
                  </div>

                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        (row.accuracy ?? 0) >= 75
                          ? 'bg-emerald-500'
                          : (row.accuracy ?? 0) >= 50
                          ? 'bg-indigo-600 dark:bg-indigo-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${row.accuracy ?? 0}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      {row.attempted > 0
                        ? `${row.accuracy}% (${row.correct}✓ / ${row.incorrect}✗ of ${row.attempted})`
                        : 'No attempts yet'}
                    </span>
                    {row.recent7Accuracy !== null && (
                      <span>7d: {row.recent7Accuracy}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* SECTION 5: REVISION ANALYTICS */}
      <CollapsibleSection
        title="Revision Analytics"
        subtitle={`${analytics.totalInRevisionBoxes} studied words in Boxes 1–5 · ${analytics.dueWords.length} due now`}
        icon={<Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
        isCollapsed={collapsed.revision}
        onToggle={() => toggleSection('revision')}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active studied words in Leitner Boxes 1–5: <strong>{analytics.totalInRevisionBoxes}</strong> ({analytics.notStudiedWords.toLocaleString()} unstudied words excluded).
            </p>
            <button
              type="button"
              onClick={() => navigateTo('weak_words')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Open Weak Words &amp; Revision Queue &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            <MetricCard
              label="Active Revision Words"
              value={analytics.totalInRevisionBoxes.toLocaleString()}
              tone="indigo"
            />
            <MetricCard
              label="Due Today"
              value={analytics.dueWords.length.toLocaleString()}
              tone="amber"
            />
            <MetricCard
              label="Overdue"
              value={analytics.overdueWords.length.toLocaleString()}
              tone="rose"
            />
            <MetricCard
              label="Mastered via Repetition"
              value={analytics.masteredThroughRepetitionCount.toLocaleString()}
              tone="emerald"
            />
            <MetricCard
              label="Returned to Box 1"
              value={analytics.returnedToBox1Total.toLocaleString()}
              tone="rose"
            />
            <MetricCard
              label="Revision Success Rate"
              value={analytics.revisionSuccessRate !== null ? `${analytics.revisionSuccessRate}%` : '—'}
              tone="sky"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Leitner 5-Box Bar Chart */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                <span>Leitner 5-Box Distribution (Studied Words)</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  Total: {analytics.totalInRevisionBoxes}
                </span>
              </div>
              <div className="h-36 flex items-end gap-3 pt-2">
                {([1, 2, 3, 4, 5] as const).map((box) => {
                  const count = analytics.leitnerBoxes[box];
                  const heightPct = Math.round((count / maxLeitner) * 100);
                  const intervalLabel =
                    LEITNER_INTERVAL_DAYS[box] === 0 ? 'Now' : `${LEITNER_INTERVAL_DAYS[box]}d`;
                  const barColors: Record<number, string> = {
                    1: 'bg-rose-500 dark:bg-rose-400',
                    2: 'bg-amber-500 dark:bg-amber-400',
                    3: 'bg-sky-500 dark:bg-sky-400',
                    4: 'bg-indigo-500 dark:bg-indigo-400',
                    5: 'bg-emerald-500 dark:bg-emerald-400',
                  };
                  return (
                    <div key={box} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
                      <span className="text-[11px] font-mono font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                        {count}
                      </span>
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          className={`w-full max-w-[44px] rounded-t-lg transition-all ${barColors[box]}`}
                          style={{ height: `${Math.max(count > 0 ? 8 : 3, heightPct)}%` }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                          Box {box}
                        </div>
                        <div className="text-[10px] text-slate-400">{intervalLabel}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Most Reviewed Words */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                <span>Most Reviewed Words</span>
                <span className="text-[11px] font-normal text-slate-500">Top {analytics.mostReviewedWords.length}</span>
              </div>
              {analytics.mostReviewedWords.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  Word review attempts appear here as you practice and take mock tests.
                </div>
              ) : (
                <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {analytics.mostReviewedWords.slice(0, 6).map((item) => (
                    <button
                      key={item.word.id}
                      type="button"
                      onClick={() =>
                        openWordDetail(
                          item.word.id,
                          analytics.mostReviewedWords.map((m) => m.word.id)
                        )
                      }
                      className="w-full py-2 text-left flex items-center justify-between gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      <div className="min-w-0 truncate">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {item.word.w}
                        </span>
                        <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">
                          {item.word.s}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 tabular-nums shrink-0">
                        {item.attempts}× ({item.right}✓ / {item.wrong}✗)
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* SECTION 6: EXAM ANALYTICS */}
      <CollapsibleSection
        title="Exam Analytics"
        subtitle={
          analytics.totalExams > 0
            ? `${analytics.totalExams} exams · Avg score ${analytics.avgExamScorePct}% · Avg acc ${analytics.avgExamAccuracyPct}%`
            : 'No mock exams completed yet'
        }
        icon={<ClipboardCheck className="w-4 h-4 text-violet-600 dark:text-violet-400" />}
        isCollapsed={collapsed.exams}
        onToggle={() => toggleSection('exams')}
      >
        {analytics.totalExams === 0 ? (
          <div className="py-8 text-center space-y-3">
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Complete a Mock Examination or Custom Section Exam to unlock score trends, category insights, and one-tap retakes.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('mock_exam')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Start Mock Exam</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <MetricCard label="Total Exams" value={String(analytics.totalExams)} tone="indigo" />
              <MetricCard
                label="Average Score"
                value={analytics.avgExamScorePct !== null ? `${analytics.avgExamScorePct}%` : '—'}
                tone="sky"
              />
              <MetricCard
                label="Highest Score"
                value={analytics.highestExamScorePct !== null ? `${analytics.highestExamScorePct}%` : '—'}
                tone="emerald"
              />
              <MetricCard
                label="Lowest Score"
                value={analytics.lowestExamScorePct !== null ? `${analytics.lowestExamScorePct}%` : '—'}
                tone="rose"
              />
              <MetricCard
                label="Average Accuracy"
                value={analytics.avgExamAccuracyPct !== null ? `${analytics.avgExamAccuracyPct}%` : '—'}
                tone="emerald"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3">
                <div className="text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                  Best Exam Category
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {analytics.bestExamCategory
                    ? `${analytics.bestExamCategory.label} (${analytics.bestExamCategory.accuracy}%)`
                    : '—'}
                </div>
              </div>
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3">
                <div className="text-[11px] font-semibold uppercase text-rose-700 dark:text-rose-300">
                  Weakest Exam Category
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {analytics.weakestExamCategory
                    ? `${analytics.weakestExamCategory.label} (${analytics.weakestExamCategory.accuracy}%)`
                    : '—'}
                </div>
              </div>
            </div>

            {/* Last 7 Exams Score & Accuracy Trend */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                <span>Last {analytics.recent7Exams.length} Exams Score &amp; Accuracy Trend</span>
                <div className="flex items-center gap-3 text-[11px] font-normal text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" /> Score %
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Accuracy %
                  </span>
                </div>
              </div>
              <div className="h-36 flex items-end gap-2 pt-2">
                {analytics.recent7Exams.map((exam) => {
                  const scorePct =
                    exam.maxMarks > 0
                      ? Math.max(4, Math.min(100, Math.round((exam.totalMarks / exam.maxMarks) * 100)))
                      : 4;
                  const accPct = Math.max(4, Math.min(100, Math.round(exam.accuracyPercent)));
                  return (
                    <div
                      key={exam.id}
                      className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-1"
                      title={`${exam.title}: ${exam.totalMarks}/${exam.maxMarks} (${scorePct}% score, ${exam.accuracyPercent}% accuracy)`}
                    >
                      <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                        {exam.accuracyPercent}%
                      </span>
                      <div className="w-full flex-1 flex items-end justify-center gap-1">
                        <div
                          className="w-2/5 max-w-[16px] rounded-t bg-indigo-500"
                          style={{ height: `${scorePct}%` }}
                        />
                        <div
                          className="w-2/5 max-w-[16px] rounded-t bg-emerald-500"
                          style={{ height: `${accPct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 truncate max-w-full">
                        {exam.completedAt.slice(5, 10)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Exams List with Review & Retake */}
            <div className="space-y-2">
              {state.examHistory.slice(0, 6).map((exam) => (
                <div
                  key={exam.id}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {exam.title}
                      </span>
                      {exam.untimed && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                          Untimed
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      Score: <strong className="text-slate-800 dark:text-slate-200">{exam.totalMarks}/{exam.maxMarks}</strong> &middot; Accuracy:{' '}
                      <strong className="text-emerald-600 dark:text-emerald-400">{exam.accuracyPercent}%</strong> &middot;{' '}
                      {exam.completedAt.slice(0, 10)}
                    </div>
                    {exam.selectedSections && exam.selectedSections.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {exam.selectedSections.slice(0, 4).map((sec) => (
                          <span
                            key={sec}
                            className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-medium"
                          >
                            {sec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleViewExamReview(exam)}
                      className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                    >
                      Review
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRetakeExam(exam)}
                      className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retake</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CollapsibleSection>

      {/* SECTION 7: WORDS THAT NEED ATTENTION */}
      <CollapsibleSection
        title="Words That Need Attention"
        subtitle={`${analytics.attentionAll.length} flagged words · Showing top ${attentionWords.length}`}
        icon={<AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />}
        isCollapsed={collapsed.attention}
        onToggle={() => toggleSection('attention')}
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'most_incorrect', label: 'Most Incorrect' },
                  { id: 'repeatedly_forgotten', label: 'Repeatedly Forgotten' },
                  { id: 'lowest_accuracy', label: 'Lowest Accuracy' },
                  { id: 'stuck_box_1', label: 'Stuck in Box 1' },
                  { id: 'recently_relapsed', label: 'Recently Relapsed' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setAttentionFilter(f.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    attentionFilter === f.id
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {attentionWords.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  navigateTo('practice', {
                    practicePreset: {
                      sourceScope: 'custom',
                      wordIds: attentionIds,
                      difficulty: 'mixed',
                      count: Math.min(20, attentionIds.length),
                      title: 'Attention Words Quiz',
                    },
                  })
                }
                className="min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Take Quiz ({attentionWords.length})</span>
              </button>
            )}
          </div>

          {attentionWords.length === 0 ? (
            <div className="py-10 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex flex-col items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <span>No words match this filter right now. Missed or relapsed words will appear here.</span>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {attentionWords.map((entry) => {
                const showBn = hasBanglaEntry(entry.word.w);
                const bn = showBn ? getBanglaMeaning(entry.word.w, entry.word.p) : '';
                const targetedIds = [
                  entry.word.id,
                  ...attentionIds.filter((id) => id !== entry.word.id),
                ];

                return (
                  <div
                    key={entry.word.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {entry.word.w}
                        </span>
                        {entry.word.k === 1 && <KeyWordStar />}
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">
                          Box {entry.leitnerBox}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[10px] font-semibold">
                          {entry.reasonLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {entry.word.s}
                      </p>
                      {bn && (
                        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          {bn}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 shrink-0">
                      <div className="text-xs font-mono tabular-nums text-right">
                        <span className="font-bold text-rose-600 dark:text-rose-400">
                          {entry.wrong}✗
                        </span>
                        <span className="mx-1 text-slate-400">/</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {entry.right}✓
                        </span>
                        <span className="ml-2 text-slate-500 dark:text-slate-400">
                          ({entry.accuracy !== null ? `${entry.accuracy}%` : '—'})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openWordDetail(entry.word.id, attentionIds)}
                          className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                        >
                          <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Learn Now</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigateTo('practice', {
                              practicePreset: {
                                sourceScope: 'custom',
                                wordIds: targetedIds,
                                difficulty: 'mixed',
                                count: Math.min(10, targetedIds.length),
                                title: `Focus Quiz: ${entry.word.w}`,
                              },
                            })
                          }
                          className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Take Quiz</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </CollapsibleSection>
    </div>
  );
};

const CollapsibleSection: React.FC<{
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  isCollapsed: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ title, subtitle, icon, isCollapsed, onToggle, children }) => {
  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {icon}
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h3>
          </div>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
              {subtitle}
            </p>
          )}
        </div>
        <span className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-300 shrink-0">
          {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </span>
      </button>

      {!isCollapsed && (
        <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800">
          {children}
        </div>
      )}
    </section>
  );
};

const AccuracyTrendSvg: React.FC<{
  points: Array<{ date: string; label: string; attempted: number; accuracy: number | null }>;
}> = ({ points }) => {
  const w = 600;
  const h = 160;
  const padX = 24;
  const padY = 18;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  const activePoints = points
    .map((pt, idx) => {
      if (pt.accuracy === null) return null;
      const x =
        points.length > 1 ? padX + (idx / (points.length - 1)) * innerW : padX + innerW / 2;
      const y = padY + innerH - (pt.accuracy / 100) * innerH;
      return { ...pt, x, y, idx };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  if (activePoints.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
        Attempt practice or mock questions to render your daily accuracy trend curve.
      </div>
    );
  }

  const polyline = activePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${activePoints[0].x.toFixed(1)},${padY + innerH} ${polyline} ${activePoints[
    activePoints.length - 1
  ].x.toFixed(1)},${padY + innerH}`;

  return (
    <div className="h-44 w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0, 50, 100].map((pct) => {
          const y = padY + innerH - (pct / 100) * innerH;
          return (
            <g key={pct}>
              <line
                x1={padX}
                y1={y}
                x2={w - padX}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="4 4"
              />
              <text x={0} y={y + 3} className="fill-slate-400 text-[10px] font-mono">
                {pct}%
              </text>
            </g>
          );
        })}
        {activePoints.length > 1 && <polygon points={area} fill="url(#accGrad)" />}
        {activePoints.length > 1 && (
          <polyline
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyline}
          />
        )}
        {activePoints.map((p, i) => (
          <g key={p.date}>
            <circle cx={p.x} cy={p.y} r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
            {(activePoints.length <= 14 || i % Math.ceil(activePoints.length / 8) === 0 || i === activePoints.length - 1) && (
              <>
                <text
                  x={p.x}
                  y={Math.max(12, p.y - 8)}
                  textAnchor="middle"
                  className="fill-slate-700 dark:fill-slate-200 text-[10px] font-mono font-bold"
                >
                  {p.accuracy}%
                </text>
                <text
                  x={p.x}
                  y={h - 1}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10px] font-mono"
                >
                  {p.label}
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

const MetricCard: React.FC<{
  label: string;
  value: string;
  hint?: string;
  tone?: 'default' | 'indigo' | 'emerald' | 'rose' | 'sky' | 'amber';
}> = ({ label, value, hint, tone = 'default' }) => {
  const cls = {
    default: 'text-slate-900 dark:text-slate-100',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    rose: 'text-rose-600 dark:text-rose-400',
    sky: 'text-sky-600 dark:text-sky-400',
    amber: 'text-amber-600 dark:text-amber-400',
  }[tone];

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
        {label}
      </div>
      <div className={`mt-1 text-lg font-bold tabular-nums ${cls}`}>{value}</div>
      {hint && <div className="text-[10px] text-slate-400 truncate">{hint}</div>}
    </div>
  );
};
