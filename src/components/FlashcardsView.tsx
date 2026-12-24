import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { isWordWeak } from '../services/analyticsService';
import { soundService } from '../services/soundService';
import { VocabWord } from '../types';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

export const FlashcardsView: React.FC = () => {
  const {
    words,
    groups,
    state,
    getProgress,
    toggleWordBookmark,
    markWordStudied,
    speakWord,
    openWordDetail,
    flashcardPreset,
    clearFlashcardPreset,
  } = useVocab();

  const [filterMode, setFilterMode] = useState<'all' | 'key_words' | 'unmastered' | 'weak' | 'bookmarked' | 'custom'>(
    flashcardPreset?.filterMode || 'all'
  );
  const [customWordIds, setCustomWordIds] = useState<string[]>(flashcardPreset?.customWordIds || []);
  const [selectedGroup, setSelectedGroup] = useState<number | 'all'>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (!flashcardPreset) return;
    if (flashcardPreset.filterMode) setFilterMode(flashcardPreset.filterMode);
    if (flashcardPreset.customWordIds) setCustomWordIds(flashcardPreset.customWordIds);
    setSelectedGroup('all');
    clearFlashcardPreset();
  }, [flashcardPreset, clearFlashcardPreset]);

  const deck = useMemo(() => {
    const missedWordIds = new Set(
      Object.values(state.missedQuestions || {})
        .map((m) => m.wordId)
        .filter((id): id is string => Boolean(id))
    );
    let list = [...words];
    if (selectedGroup !== 'all') {
      list = list.filter((w) => w.d === selectedGroup);
    }
    if (filterMode === 'custom' && customWordIds.length > 0) {
      const idSet = new Set(customWordIds);
      list = list.filter((w) => idSet.has(w.id));
    } else if (filterMode === 'key_words') {
      list = list.filter((w) => w.k === 1);
    } else if (filterMode === 'unmastered') {
      list = list.filter((w) => getProgress(w.id).status !== 'mastered');
    } else if (filterMode === 'weak') {
      list = list.filter((w) => isWordWeak(getProgress(w.id), missedWordIds));
    } else if (filterMode === 'bookmarked') {
      list = list.filter((w) => getProgress(w.id).bookmarked);
    }

    if (shuffleSeed > 0) {
      list = [...list].sort(() => Math.random() - 0.5);
    }
    return list;
  }, [words, state.missedQuestions, selectedGroup, filterMode, customWordIds, shuffleSeed, getProgress]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [filterMode, customWordIds, selectedGroup, shuffleSeed]);

  const currentWord: VocabWord | undefined = deck[currentIndex];
  const prog = currentWord ? getProgress(currentWord.id) : null;

  const handleFlip = useCallback(() => {
    soundService.playFlip();
    setIsFlipped((prev) => !prev);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < deck.length - 1) {
      soundService.playClick();
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, deck.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      soundService.playClick();
      setIsFlipped(false);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleConfidence = (level: 'again' | 'good') => {
    if (!currentWord) return;
    // Mark as studied (New -> Learning), never falsely increments correct quiz counts
    markWordStudied(currentWord.id);
    if (level === 'again') soundService.playClick();
    else soundService.playCorrect();

    if (currentIndex < deck.length - 1) {
      handleNext();
    } else {
      setIsFlipped(false);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleFlip, handleNext, handlePrev]);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Filter Header */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Active Recall Flashcards ({deck.length.toLocaleString()})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Viewing cards aids revision without artificially inflating quiz accuracy.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              setShuffleSeed((s) => s + 1);
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
            <span>Shuffle</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ...(customWordIds.length > 0
                  ? [{ id: 'custom' as const, label: `Revision (${customWordIds.length})` }]
                  : []),
                { id: 'all' as const, label: 'All' },
                { id: 'key_words' as const, label: '★ Key Words' },
                { id: 'unmastered' as const, label: 'Unmastered' },
                { id: 'weak' as const, label: 'Weak' },
                { id: 'bookmarked' as const, label: 'Bookmarked' },
              ]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id)}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-semibold transition ${
                  filterMode === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <select
            value={selectedGroup}
            onChange={(e) =>
              setSelectedGroup(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="min-h-[36px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="all">All {groups.length} Groups</option>
            {groups.map((g) => (
              <option key={g} value={g}>
                Group {g}
              </option>
            ))}
          </select>
        </div>
      </section>

      {!currentWord || !prog ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
          No flashcards match this filter. Try switching back to All.
        </div>
      ) : (
        <div className="space-y-4">
          {/* Card Progress Bar & Step Controls */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span className="font-semibold tabular-nums">
              Card {currentIndex + 1} of {deck.length} &middot; Group {currentWord.d}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-35"
                aria-label="Previous flashcard"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= deck.length - 1}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-35"
                aria-label="Next flashcard"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Card */}
          <div
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleFlip();
            }}
            className="cursor-pointer select-none rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 p-6 sm:p-8 shadow-sm min-h-[300px] flex flex-col justify-between transition"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  #{currentWord.n} &middot; {currentWord.p} &middot; Box {prog.leitnerBox}
                </span>
                {currentWord.k === 1 && <KeyWordStar variant="compact" />}
              </div>

              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => speakWord(currentWord.w)}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label={`Pronounce ${currentWord.w}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleWordBookmark(currentWord.id)}
                  className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg ${
                    prog.bookmarked
                      ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                      : 'text-slate-400 hover:text-amber-500'
                  }`}
                  aria-label="Bookmark word"
                >
                  <Bookmark className={`w-4 h-4 ${prog.bookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {!isFlipped ? (
              <div className="py-12 text-center space-y-3">
                <div className="flex items-center justify-center gap-2.5 flex-wrap">
                  <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                    {currentWord.w}
                  </h3>
                  {currentWord.k === 1 && <KeyWordStar variant="full" />}
                </div>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                  Tap card or press Space to reveal English definition
                </p>
              </div>
            ) : (
              <div className="py-5 space-y-3.5">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    English Definition
                  </div>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {currentWord.m || currentWord.s}
                  </p>
                </div>

                {currentWord.sy.length > 0 && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <strong className="text-emerald-600 dark:text-emerald-400">Synonyms: </strong>
                    {currentWord.sy.join(', ')}
                  </p>
                )}

                {currentWord.an.length > 0 && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <strong className="text-rose-600 dark:text-rose-400">Antonyms: </strong>
                    {currentWord.an.join(', ')}
                  </p>
                )}

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                  <ExampleSentenceBlock word={currentWord.w} example={currentWord.x} />
                  <WordSourceBadges examSource={currentWord.examSource} compact />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isFlipped ? 'Definition side' : 'Word side'}</span>
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openWordDetail(currentWord.id, deck.map((d) => d.id));
                }}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Full Details &rarr;
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleConfidence('again')}
              className="min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 transition"
            >
              Review Again
            </button>
            <button
              type="button"
              onClick={() => handleConfidence('good')}
              className="min-h-[48px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white transition"
            >
              Mark Studied &amp; Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
