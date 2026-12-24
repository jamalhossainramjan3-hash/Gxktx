import React from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  Volume2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

export const TodaysWordsView: React.FC = () => {
  const {
    todaysRecord,
    currentDailyGroup,
    dailyGroupProgress,
    groups,
    wordById,
    state,
    streak,
    setCurrentDailyGroup,
    openWordDetail,
    getProgress,
    markWordStudied,
    toggleWordBookmark,
    speakWord,
    navigateTo,
    setResumePoint,
  } = useVocab();

  const dailyWords = todaysRecord.wordIds
    .map((id) => wordById.get(id))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const maxGroup = groups.length > 0 ? groups[groups.length - 1] : 106;
  const nextGroup = currentDailyGroup < maxGroup ? currentDailyGroup + 1 : currentDailyGroup;

  const completedSet = new Set(todaysRecord.completedWordIds);
  const doneCount = dailyGroupProgress.studiedCount;
  const targetCount = dailyWords.length;
  const masteredCount = dailyGroupProgress.masteredCount;
  const requiredMastered = dailyGroupProgress.requiredMastered;
  const pct = targetCount > 0 ? Math.min(100, Math.round((doneCount / targetCount) * 100)) : 0;
  const keyWordCount = dailyWords.filter((w) => w.k === 1).length;

  // Recent 14 days history
  const recentDays = Object.values(state.dailyHistory)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 14);

  return (
    <div className="space-y-5">
      {/* Daily Group Schedule Summary Card */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CalendarCheck className="w-4 h-4" />
              <span>
                Day {currentDailyGroup} &middot; Group {currentDailyGroup} Only &middot; {todaysRecord.date}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              Day {currentDailyGroup}: Group {currentDailyGroup} Words
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Showing exclusively Group {currentDailyGroup} ({dailyWords.length} words, {keyWordCount} ★ key).
              {currentDailyGroup < maxGroup
                ? ` Study all ${targetCount} words and master at least ${requiredMastered} words to unlock Day ${nextGroup} (complete multiple days in 1 day!).`
                : ' You have reached the final group.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Sequential Day / Group Switcher */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1">
              <button
                type="button"
                disabled={currentDailyGroup <= 1}
                onClick={() => setCurrentDailyGroup(currentDailyGroup - 1)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-35"
                aria-label="Previous day group"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <label className="sr-only" htmlFor="daily-group-select">
                Select Today&apos;s Group
              </label>
              <select
                id="daily-group-select"
                value={currentDailyGroup}
                onChange={(e) => setCurrentDailyGroup(Number(e.target.value))}
                className="bg-transparent px-2 py-1 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none tabular-nums"
              >
                {groups.map((g) => (
                  <option key={g} value={g} className="bg-white dark:bg-slate-900">
                    Day {g} (Group {g})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={currentDailyGroup >= maxGroup}
                onClick={() => setCurrentDailyGroup(currentDailyGroup + 1)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-35"
                aria-label="Next day group"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{streak}d streak</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              Group {currentDailyGroup} Mastery Gate
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 tabular-nums">
              {doneCount} / {targetCount} studied ({pct}%) &middot;{' '}
              <span
                className={
                  masteredCount >= requiredMastered
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }
              >
                {masteredCount} / {requiredMastered} mastered
              </span>
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              setResumePoint({
                view: 'todays_words',
                groupNumber: currentDailyGroup,
                label: `Day ${currentDailyGroup} · Group ${currentDailyGroup}`,
                updatedAt: new Date().toISOString(),
              });
              navigateTo('practice', {
                practicePreset: {
                  sourceScope: 'today',
                  groupNumber: currentDailyGroup,
                  count: dailyWords.length,
                },
              });
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition"
          >
            <BookOpen className="w-4 h-4" />
            <span>Quiz Day {currentDailyGroup} Words</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('groups', { groupNumber: currentDailyGroup })}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap transition"
          >
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>Open Group {currentDailyGroup}</span>
          </button>
        </div>
      </section>

      {/* Daily Word Cards (Strictly Current Group Only) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {dailyWords.map((word) => {
          const prog = getProgress(word.id);
          const isDone = completedSet.has(word.id);
          return (
            <div
              key={word.id}
              className={`rounded-2xl border p-4 transition flex items-start justify-between gap-3 ${
                isDone
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => openWordDetail(word.id, dailyWords.map((w) => w.id))}
                className="flex-1 text-left min-w-0"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {word.w}
                  </span>
                  {word.k === 1 && <KeyWordStar variant="compact" />}
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    #{word.n} &middot; {word.p}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {word.s}
                </p>
                <ExampleSentenceBlock word={word.w} example={word.x} compact />
                <WordSourceBadges examSource={word.examSource} compact />
                {word.sy.length > 0 && (
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                    Syn: {word.sy.slice(0, 3).join(', ')}
                  </p>
                )}
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => speakWord(word.w)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  aria-label={`Pronounce ${word.w}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleWordBookmark(word.id)}
                  className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
                    prog.bookmarked
                      ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                      : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  aria-label={`Bookmark ${word.w}`}
                >
                  <Bookmark className={`w-4 h-4 ${prog.bookmarked ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => markWordStudied(word.id)}
                  className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
                    isDone
                      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950'
                      : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  aria-label={`Mark ${word.w} as studied today`}
                  title={isDone ? 'Studied today' : 'Mark as studied today'}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Daily Learning History */}
      {recentDays.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Recent Daily Learning History
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
            {recentDays.map((rec) => {
              const done = rec.completedWordIds.length;
              const tot = rec.wordIds.length || rec.targetCount;
              const met = done >= tot && tot > 0;
              return (
                <div
                  key={rec.date}
                  className={`rounded-xl border p-2.5 text-xs ${
                    met
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {rec.date.slice(5)}
                    {rec.groupNumber ? ` · G${rec.groupNumber}` : ''}
                  </div>
                  <div className="mt-1 font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {done}/{tot}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
