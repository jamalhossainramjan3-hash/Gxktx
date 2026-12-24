import React, { useMemo } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Search,
  Sparkles,
  Target,
  Volume2,
  X,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { getBanglaMeaning, hasBanglaEntry } from '../data/banglaLookup';
import { computeVocabAnalytics, isWordDueNow, isWordOverdue } from '../services/analyticsService';
import {
  getMasteryEffortTier,
  getMasteryTierLabel,
  getWordAttemptsToMaster,
  LEITNER_INTERVAL_DAYS,
} from '../services/storageService';
import { CustomSectionId, VocabWord } from '../types';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

export const WeakWordsView: React.FC = () => {
  const {
    words,
    groups,
    currentDailyGroup,
    state,
    getProgress,
    openWordDetail,
    speakWord,
    navigateTo,
    setResumePoint,
    weakWordsUiState,
    setWeakWordsUiState,
  } = useVocab();

  const { selectedBox, weakFilter, searchQuery } = weakWordsUiState;

  const setSelectedBox = (next: typeof selectedBox) => {
    setWeakWordsUiState((prev) => ({ ...prev, selectedBox: next }));
  };

  const setWeakFilter = (next: typeof weakFilter) => {
    setWeakWordsUiState((prev) => ({ ...prev, weakFilter: next }));
  };

  const setSearchQuery = (q: string) => {
    setWeakWordsUiState((prev) => ({ ...prev, searchQuery: q }));
  };

  const analytics = useMemo(
    () => computeVocabAnalytics(words, state, groups, currentDailyGroup),
    [words, state, groups, currentDailyGroup]
  );

  const hardWonPool = useMemo(() => {
    const seen = new Set<string>();
    const out: VocabWord[] = [];
    for (const w of analytics.masteryAttempts.dueMasteredReinforcementWords) {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        out.push(w);
      }
    }
    for (const entry of analytics.masteryAttempts.hardestMasteredWords) {
      if ((entry.tier === 'hard_won' || entry.lapses > 0) && !seen.has(entry.word.id)) {
        seen.add(entry.word.id);
        out.push(entry.word);
      }
    }
    return out;
  }, [analytics.masteryAttempts]);

  const activeList = useMemo(() => {
    const now = new Date();
    const nowIso = now.toISOString();
    const todayStartIso = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0
    ).toISOString();

    let base: VocabWord[];
    if (selectedBox === 'weak') {
      base = analytics.weakWords;
    } else if (selectedBox === 'due') {
      base = analytics.dueWords;
    } else if (selectedBox === 'overdue') {
      base = analytics.overdueWords;
    } else {
      base = analytics.boxWords[selectedBox];
    }

    // Apply sub-filter
    let filtered = [...base];
    if (weakFilter === 'most_missed') {
      filtered = filtered
        .filter((w) => {
          const p = getProgress(w.id);
          return p.practiceIncorrect + p.mockIncorrect > 0;
        })
        .sort((a, b) => {
          const pa = getProgress(a.id);
          const pb = getProgress(b.id);
          return (
            pb.practiceIncorrect +
            pb.mockIncorrect -
            (pa.practiceIncorrect + pa.mockIncorrect)
          );
        });
    } else if (weakFilter === 'recent_incorrect') {
      filtered = filtered
        .filter((w) => {
          const p = getProgress(w.id);
          return p.practiceIncorrect + p.mockIncorrect > 0;
        })
        .sort((a, b) =>
          (getProgress(b.id).lastAttemptedAt || '').localeCompare(
            getProgress(a.id).lastAttemptedAt || ''
          )
        );
    } else if (weakFilter === 'due_today') {
      filtered = filtered.filter((w) => isWordDueNow(getProgress(w.id), nowIso));
    } else if (weakFilter === 'overdue') {
      filtered = filtered.filter((w) => isWordOverdue(getProgress(w.id), todayStartIso));
    } else if (weakFilter === 'never_correct') {
      filtered = filtered.filter((w) => {
        const p = getProgress(w.id);
        return p.practiceIncorrect + p.mockIncorrect > 0 && p.practiceCorrect + p.mockCorrect === 0;
      });
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (w) =>
          w.w.toLowerCase().includes(q) ||
          w.s.toLowerCase().includes(q) ||
          w.m.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [analytics, selectedBox, weakFilter, searchQuery, getProgress]);

  const contextIds = useMemo(() => activeList.map((w) => w.id), [activeList]);

  const launchPracticePool = (pool: VocabWord[], label: string) => {
    if (pool.length === 0) return;
    setResumePoint({
      view: 'weak_words',
      label,
      updatedAt: new Date().toISOString(),
    });
    navigateTo('practice', {
      practicePreset: {
        sourceScope: 'custom',
        wordIds: pool.map((w) => w.id),
        count: Math.min(25, Math.max(5, pool.length)),
        title: label,
      },
    });
  };

  const launchCustomRevisionExam = () => {
    const defaultSections: CustomSectionId[] =
      selectedBox === 'due'
        ? ['due']
        : selectedBox === 'overdue'
        ? ['overdue']
        : typeof selectedBox === 'number'
        ? [`box_${selectedBox}` as CustomSectionId]
        : ['weak', 'due'];

    navigateTo('mock_exam', {
      mockPreset: {
        initialTab: 'custom',
        sourceScope: 'custom',
        title: 'Custom Revision Mock Exam',
        customSelection: {
          selectedDays: [],
          selectedSections: defaultSections,
          useAllWords: false,
          timed: true,
        },
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Leitner Box Summary */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-4 h-4" />
              <span>Leitner 5-Box Spaced Repetition</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              Weak Words &amp; Revision Queue
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Incorrect answers return to Box 1; accurate recalls advance across 1d, 3d, 7d, 14d, and 30d intervals.
              {' '}Studied words across Boxes 1&ndash;5:{' '}
              <strong className="text-slate-700 dark:text-slate-200 tabular-nums">
                {analytics.totalInRevisionBoxes.toLocaleString()}
              </strong>{' '}
              &middot; Not studied yet:{' '}
              <strong className="text-slate-700 dark:text-slate-200 tabular-nums">
                {analytics.notStudiedWords.toLocaleString()}
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={analytics.weakWords.length === 0}
              onClick={() => launchPracticePool(analytics.weakWords, 'Quiz Weak Words')}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold disabled:opacity-40 whitespace-nowrap transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Quiz Weak Words ({analytics.weakWords.length})</span>
            </button>

            <button
              type="button"
              disabled={analytics.dueWords.length === 0}
              onClick={() => launchPracticePool(analytics.dueWords, 'Quiz Due Now')}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold disabled:opacity-40 whitespace-nowrap transition"
            >
              <Clock className="w-4 h-4" />
              <span>Quiz Due Now ({analytics.dueWords.length})</span>
            </button>

            {hardWonPool.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  navigateTo('practice', {
                    practicePreset: {
                      sourceScope: 'custom',
                      wordIds: hardWonPool.map((w) => w.id),
                      count: Math.min(20, Math.max(5, hardWonPool.length)),
                      title: 'Hard-Won Mastered Reinforcement',
                    },
                  })
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 hover:opacity-90 text-white dark:text-slate-900 text-xs font-semibold whitespace-nowrap transition tabular-nums"
              >
                <Target className="w-4 h-4" />
                <span>Reinforce Hard-Won ({hardWonPool.length})</span>
              </button>
            )}

            <button
              type="button"
              disabled={activeList.length === 0}
              onClick={() =>
                navigateTo('flashcards', {
                  flashcardPreset: {
                    filterMode: 'custom',
                    customWordIds: contextIds,
                    title: 'Revision Flashcard Drill',
                  },
                })
              }
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap transition"
            >
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span>Flashcard Drill ({activeList.length})</span>
            </button>

            <button
              type="button"
              onClick={launchCustomRevisionExam}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-xs font-semibold whitespace-nowrap transition"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Custom Revision Exam</span>
            </button>
          </div>
        </div>

        {/* Leitner Box Cards (Studied Words Only) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedBox('weak')}
            className={`text-left rounded-xl border p-3 transition ${
              selectedBox === 'weak'
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-700'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              Weak Queue
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.weakWords.length}
            </div>
            <div className="text-[10px] text-slate-500">Missed / relapsed</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedBox('due')}
            className={`text-left rounded-xl border p-3 transition ${
              selectedBox === 'due'
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-700'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> Due Now
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.dueWords.length}
            </div>
            <div className="text-[10px] text-slate-500">Scheduled today</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedBox('overdue')}
            className={`text-left rounded-xl border p-3 transition ${
              selectedBox === 'overdue'
                ? 'bg-orange-50 dark:bg-orange-950/50 border-orange-400 dark:border-orange-700'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">
              Overdue
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {analytics.overdueWords.length}
            </div>
            <div className="text-[10px] text-slate-500">Past due date</div>
          </button>

          {([1, 2, 3, 4, 5] as const).map((box) => (
            <button
              key={box}
              type="button"
              onClick={() => setSelectedBox(box)}
              className={`text-left rounded-xl border p-3 transition ${
                selectedBox === box
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-700'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                Box {box}
              </div>
              <div className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {analytics.leitnerBoxes[box]}
              </div>
              <div className="text-[10px] text-slate-500">
                After {LEITNER_INTERVAL_DAYS[box]}d
              </div>
            </button>
          ))}
        </div>

        {/* Dedicated Per-Box Quick Quiz Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
            Quiz by Box:
          </span>
          {([1, 2, 3, 4, 5] as const).map((box) => {
            const boxList = analytics.boxWords[box];
            return (
              <button
                key={`quiz-box-${box}`}
                type="button"
                disabled={boxList.length === 0}
                onClick={() => launchPracticePool(boxList, `Quiz Box ${box}`)}
                className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 transition tabular-nums"
              >
                Quiz Box {box} ({boxList.length})
              </button>
            );
          })}
        </div>

        {/* Filters + Search + Learn Selected List CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All in Bucket' },
                { id: 'most_missed', label: 'Most Missed' },
                { id: 'recent_incorrect', label: 'Recently Incorrect' },
                { id: 'due_today', label: 'Due Today' },
                { id: 'overdue', label: 'Overdue' },
                { id: 'never_correct', label: 'Never Answered Right' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setWeakFilter(f.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  weakFilter === f.id
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter words..."
                className="w-full min-h-[34px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-8 pr-7 py-1 text-xs text-slate-900 dark:text-slate-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {activeList.length > 0 && (
              <button
                type="button"
                onClick={() => openWordDetail(activeList[0].id, contextIds)}
                className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap transition"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Learn Words ({activeList.length})</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Word Queue List */}
      <section className="space-y-3">
        {activeList.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            {selectedBox === 'weak' && weakFilter === 'all' && !searchQuery
              ? 'No weak words recorded yet. Any word answered incorrectly during Practice or Mock Exams appears here automatically.'
              : 'No words currently match this filter bucket.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {activeList.slice(0, 160).map((word) => {
              const p = getProgress(word.id);
              const totalWrong = p.practiceIncorrect + p.mockIncorrect;
              const totalRight = p.practiceCorrect + p.mockCorrect;
              const attempts = totalWrong + totalRight;
              const acc = attempts > 0 ? Math.round((totalRight / attempts) * 100) : null;
              const bangla = hasBanglaEntry(word.w) ? getBanglaMeaning(word.w, word.p) : '';
              return (
                <div
                  key={word.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => openWordDetail(word.id, contextIds)}
                    className="flex-1 text-left min-w-0"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {word.w}
                      </span>
                      {word.k === 1 && <KeyWordStar variant="compact" />}
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Box {p.leitnerBox} &middot; Group {word.d}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      {word.s}
                    </p>
                    {bangla && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Bangla: {bangla}
                      </p>
                    )}
                    <ExampleSentenceBlock word={word.w} example={word.x} compact />
                    <WordSourceBadges examSource={word.examSource} compact />
                    <div className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 tabular-nums">
                      Streak: {Math.min(3, p.consecutiveCorrect ?? 0)}/3 &middot; {totalWrong} wrong &middot; {totalRight} correct
                      {acc !== null ? ` (${acc}%)` : ''}
                      {(p.returnedToBox1Count ?? 0) > 0
                        ? ` · ${p.returnedToBox1Count} ${p.returnedToBox1Count === 1 ? 'lapse' : 'lapses'}`
                        : ''}
                    </div>
                    {(() => {
                      const atm = getWordAttemptsToMaster(p);
                      if (atm === null) return null;
                      const tier = getMasteryEffortTier(p);
                      return (
                        <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                          Mastered in {atm} {atm === 1 ? 'attempt' : 'attempts'} ({getMasteryTierLabel(tier)})
                        </div>
                      );
                    })()}
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakWord(word.w)}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                      aria-label={`Pronounce ${word.w}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openWordDetail(word.id, contextIds)}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                      aria-label={`Learn ${word.w}`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
