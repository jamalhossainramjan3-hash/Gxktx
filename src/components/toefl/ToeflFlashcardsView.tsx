import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';

export const ToeflFlashcardsView: React.FC = () => {
  const { lessons, allSubLessons, state, openSubLesson, navigateTo } = useToefl();

  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState<boolean>(false);
  const [seed, setSeed] = useState<number>(0);
  const [index, setIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const deck = useMemo(() => {
    const filtered = allSubLessons.filter((s) => {
      if (lessonFilter !== 'all' && s.lessonId !== lessonFilter) return false;
      if (onlyBookmarked && !state.bm[s.id]) return false;
      return true;
    });
    if (seed === 0) return filtered;
    const copy = [...filtered];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(((i + 1) * ((seed * 9301 + 49297) % 233280)) / 233280);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [allSubLessons, lessonFilter, onlyBookmarked, state.bm, seed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const card = deck[safeIndex] || null;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Filter Controls */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <select
            value={lessonFilter}
            onChange={(e) => {
              setLessonFilter(e.target.value);
              setIndex(0);
              setFlipped(false);
            }}
            className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs sm:text-sm font-medium"
          >
            <option value="all">All Lessons ({allSubLessons.length} rules)</option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                L{l.n}: {l.t}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setOnlyBookmarked((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
              onlyBookmarked
                ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-400 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Bookmarked Only
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Shuffle</span>
        </button>
      </div>

      {!card ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
          No grammar flashcards match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              Card {safeIndex + 1} of {deck.length}
            </span>
            <span>Tap card to flip</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[280px] text-left rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-700 p-6 sm:p-8 shadow-sm transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300 tabular-nums">
                Rule {card.code} · Lesson {card.lessonNumber}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                <RotateCw className="w-3.5 h-3.5" />
                {flipped ? 'Back' : 'Front'}
              </span>
            </div>

            {!flipped ? (
              <div className="my-auto space-y-3 py-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h2>
                {card.patternsKeywords.length > 0 && (
                  <p className="text-sm text-violet-700 dark:text-violet-300 font-medium">
                    Pattern: {card.patternsKeywords[0]}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                  {card.summary}
                </p>
                {card.examples[0] && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-3 text-xs sm:text-sm space-y-1">
                    {card.examples[0].correctSentence && (
                      <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                        Correct: {card.examples[0].correctSentence}
                      </p>
                    )}
                    {card.examples[0].incorrectSentence && (
                      <p className="text-rose-600 dark:text-rose-400 line-through">
                        Incorrect: {card.examples[0].incorrectSentence}
                      </p>
                    )}
                  </div>
                )}
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Takeaway: {card.revisionSummary}
                </p>
              </div>
            )}

            <div className="text-xs text-slate-400">
              {flipped ? 'Click to see rule title' : 'Click to reveal summary & example'}
            </div>
          </button>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => {
                  setIndex((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
                className="min-h-[44px] inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm font-bold disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={safeIndex >= deck.length - 1}
                onClick={() => {
                  setIndex((i) => Math.min(deck.length - 1, i + 1));
                  setFlipped(false);
                }}
                className="min-h-[44px] inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm font-bold disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openSubLesson(card.id)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Study Rule
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo('practice', {
                    practicePreset: {
                      lessonId: card.lessonId,
                      subLessonId: card.id,
                      count: 15,
                      title: `${card.code} ${card.title}`,
                    },
                  })
                }
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Practice Rule</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
