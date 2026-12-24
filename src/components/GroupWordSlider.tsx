import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Volume2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { LEITNER_INTERVAL_DAYS } from '../services/storageService';
import { VocabWord, WordStatus } from '../types';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

interface GroupWordSliderProps {
  words: VocabWord[];
  initialIndex?: number;
  contextIds: string[];
  onEditWord?: (word: VocabWord) => void;
  onIndexChange?: (idx: number) => void;
}

export const GroupWordSlider: React.FC<GroupWordSliderProps> = ({
  words,
  initialIndex = 0,
  contextIds,
  onEditWord,
  onIndexChange,
}) => {
  const {
    wordByLower,
    getProgress,
    setWordStatus,
    toggleWordBookmark,
    speakWord,
    markWordStudied,
    openWordDetail,
    state,
  } = useVocab();

  const slideWords = words.slice(0, 100);
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, slideWords.length - 1))
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    isDragging: boolean;
    startX: number;
    scrollLeft: number;
  }>({ isDragging: false, startX: 0, scrollLeft: 0 });
  const scrollTimerRef = useRef<number | null>(null);

  // Sync scroll position if initialIndex or words list changes
  useEffect(() => {
    const safeIdx = Math.min(Math.max(0, initialIndex), Math.max(0, slideWords.length - 1));
    setActiveIndex(safeIdx);
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: safeIdx * el.clientWidth, behavior: 'auto' });
    }
  }, [initialIndex, slideWords.length]);

  const activeWord = slideWords[activeIndex];

  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  // Sync active index upward so leaving and returning to this group lands back on this word
  useEffect(() => {
    onIndexChangeRef.current?.(activeIndex);
  }, [activeIndex]);

  // Mark settled word as studied without marking skipped cards mid-swipe
  useEffect(() => {
    if (!activeWord) return;
    const t = window.setTimeout(() => {
      markWordStudied(activeWord.id);
    }, 650);
    return () => window.clearTimeout(t);
  }, [activeWord?.id, markWordStudied]);

  const goToIndex = (targetIdx: number) => {
    const clamped = Math.min(Math.max(0, targetIdx), slideWords.length - 1);
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    }
  };

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => {
          const next = Math.min(slideWords.length - 1, prev + 1);
          const el = trackRef.current;
          if (el) el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => {
          const next = Math.max(0, prev - 1);
          const el = trackRef.current;
          if (el) el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [slideWords.length]);

  if (slideWords.length === 0) return null;

  const handleTrackScroll = () => {
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const el = trackRef.current;
      if (!el || el.clientWidth === 0) return;
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      const safe = Math.min(Math.max(0, idx), slideWords.length - 1);
      setActiveIndex(safe);
    }, 60);
  };

  const handleLinkedWordClick = (term: string) => {
    const match = wordByLower.get(term.trim().toLowerCase());
    if (match) {
      onIndexChange?.(activeIndex);
      openWordDetail(match.id);
    } else {
      speakWord(term);
    }
  };

  return (
    <div className="space-y-3">
      {/* Top Slider Bar: Counter + Prev / Next + Quick Word Number Pills */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => goToIndex(activeIndex - 1)}
            className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <div className="text-center">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              Word {activeIndex + 1} of {slideWords.length}
            </span>
            <span className="hidden sm:inline text-[11px] text-slate-400 ml-2">
              Swipe or use &larr; / &rarr; to slide
            </span>
          </div>

          <button
            type="button"
            disabled={activeIndex >= slideWords.length - 1}
            onClick={() => goToIndex(activeIndex + 1)}
            className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white disabled:opacity-35 transition"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Number Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {slideWords.map((w, idx) => {
            const p = getProgress(w.id);
            const active = idx === activeIndex;
            const statusDot =
              p.status === 'mastered'
                ? 'border-emerald-400 dark:border-emerald-700'
                : p.status === 'learning'
                ? 'border-indigo-300 dark:border-indigo-700'
                : 'border-slate-200 dark:border-slate-800';
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => goToIndex(idx)}
                className={`shrink-0 h-7 px-2.5 rounded-lg border text-[11px] font-semibold transition tabular-nums ${
                  active
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : `bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:border-indigo-400 ${statusDot}`
                }`}
              >
                {idx + 1}. {w.w}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scroll-Snap Slidable Word Box Track */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onMouseDown={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('button, a, input, select')) return;
          const el = trackRef.current;
          if (!el) return;
          dragStateRef.current = {
            isDragging: true,
            startX: e.pageX - el.offsetLeft,
            scrollLeft: el.scrollLeft,
          };
        }}
        onMouseMove={(e) => {
          if (!dragStateRef.current.isDragging || !trackRef.current) return;
          e.preventDefault();
          const x = e.pageX - trackRef.current.offsetLeft;
          const walk = x - dragStateRef.current.startX;
          trackRef.current.scrollLeft = dragStateRef.current.scrollLeft - walk;
        }}
        onMouseUp={() => {
          dragStateRef.current.isDragging = false;
        }}
        onMouseLeave={() => {
          dragStateRef.current.isDragging = false;
        }}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none' }}
      >
        {slideWords.map((word) => {
          const prog = getProgress(word.id);
          const totalCorrect = prog.practiceCorrect + prog.mockCorrect;
          const totalIncorrect = prog.practiceIncorrect + prog.mockIncorrect;
          const totalAttempts = totalCorrect + totalIncorrect;
          const accuracy =
            totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
          const streak = prog.consecutiveCorrect ?? (prog.status === 'mastered' ? 3 : 0);

          return (
            <article
              key={word.id}
              className="w-full shrink-0 snap-center p-4 sm:p-6 space-y-4 select-text"
            >
              {/* Word Header + Audio + Bookmark + Status */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold">#{word.n}</span>
                    <span>&middot;</span>
                    <span>Group {word.d}</span>
                    <span>&middot;</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {word.p}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                      {word.w}
                    </h3>
                    {word.k === 1 && <KeyWordStar variant="compact" />}
                    <button
                      type="button"
                      onClick={() => speakWord(word.w)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-xs font-semibold transition"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{state.settings.speechAccent}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 p-0.5 border border-slate-200 dark:border-slate-800">
                    {(['new', 'learning', 'mastered'] as WordStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setWordStatus(word.id, st)}
                        className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition ${
                          prog.status === st
                            ? st === 'mastered'
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : st === 'learning'
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-slate-700 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWordBookmark(word.id)}
                    className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border transition ${
                      prog.bookmarked
                        ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                    aria-label={prog.bookmarked ? 'Remove bookmark' : 'Bookmark word'}
                  >
                    <Bookmark className={`w-4 h-4 ${prog.bookmarked ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onEditWord ? onEditWord(word) : openWordDetail(word.id, contextIds)
                    }
                    className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                    title="Open full word detail screen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Full Page</span>
                  </button>
                </div>
              </div>

              {/* Compact Scrollable Body inside the Box */}
              <div className="space-y-3 max-h-[56vh] overflow-y-auto pr-1">
                {/* Meaning & Example Box */}
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2">
                  <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    {word.s}
                  </div>
                  {word.m && word.m !== word.s && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {word.m}
                    </p>
                  )}
                  <div className="pt-1 border-t border-slate-200/70 dark:border-slate-800">
                    <ExampleSentenceBlock word={word.w} example={word.x} />
                  </div>
                </div>

                {/* Structured 2-Column Sub-Boxes: Origin + Synonyms/Antonyms + Root */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Origin & Exam Sources */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3">
                    <WordSourceBadges examSource={word.examSource} compact />
                  </div>

                  {/* Synonyms & Antonyms */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3 space-y-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                        Synonyms
                      </span>
                      {word.sy.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {word.sy.map((syn) => {
                            const hasEntry = wordByLower.has(syn.toLowerCase());
                            return (
                              <button
                                key={syn}
                                type="button"
                                onClick={() => handleLinkedWordClick(syn)}
                                title={hasEntry ? `Open "${syn}"` : `Pronounce "${syn}"`}
                                className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                                  hasEntry
                                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 underline decoration-dotted underline-offset-2 cursor-pointer'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {syn}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400">None listed</span>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 block mb-1">
                        Antonyms
                      </span>
                      {word.an.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {word.an.map((ant) => {
                            const hasEntry = wordByLower.has(ant.trim().toLowerCase());
                            return (
                              <button
                                key={ant}
                                type="button"
                                onClick={() => handleLinkedWordClick(ant)}
                                title={hasEntry ? `Open "${ant}"` : `Pronounce "${ant}"`}
                                className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                                  hasEntry
                                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 underline decoration-dotted underline-offset-2 cursor-pointer'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {ant}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400">None listed</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Root & Confusable Note (inside the same box) */}
                {(word.r || word.confusableNote) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {word.r && (
                      <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 p-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                          Root &amp; Etymology
                        </span>
                        <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {word.r}
                        </p>
                      </div>
                    )}

                    {word.confusableNote && (
                      <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 flex items-start gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                            Do Not Confuse
                          </span>
                          <p className="mt-0.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                            {word.confusableNote}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Preserved Per-Word Performance & Tracking Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Streak: {Math.min(3, streak)}/3 in a row
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400">
                    Box {prog.leitnerBox} ({LEITNER_INTERVAL_DAYS[prog.leitnerBox]}d)
                  </span>
                  <span>
                    Practice: {prog.practiceCorrect}✓ / {prog.practiceIncorrect}✗
                  </span>
                  <span>
                    Mock: {prog.mockCorrect}✓ / {prog.mockIncorrect}✗
                  </span>
                  {accuracy !== null && <span>Acc: {accuracy}%</span>}
                </div>
                <span className="text-slate-400">
                  {prog.lastStudiedAt
                    ? `Studied ${new Date(prog.lastStudiedAt).toLocaleDateString()}`
                    : 'Not studied yet'}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
