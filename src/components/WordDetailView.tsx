import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Layers,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { getBanglaMeaning, hasBanglaEntry } from '../data/banglaLookup';
import {
  getAdaptiveReviewIntervalDays,
  getMasteryEffortTier,
  getMasteryTierLabel,
  getWordAttemptsToMaster,
} from '../services/storageService';
import { WordStatus } from '../types';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';
import { WordFormModal } from './WordFormModal';

export interface WordDetailViewProps {
  modalWordId?: string;
  onCloseModal?: () => void;
  onSelectModalWord?: (wordId: string) => void;
}

export const WordDetailView: React.FC<WordDetailViewProps> = ({
  modalWordId,
  onCloseModal,
  onSelectModalWord,
}) => {
  const {
    words,
    wordById,
    wordByLower,
    selectedWordId,
    selectedGroup,
    previousView,
    canGoBack,
    navigateTo,
    wordListContext,
    openWordDetail,
    getProgress,
    markWordStudied,
    setWordStatus,
    toggleWordBookmark,
    deleteWord,
    speakWord,
    setResumePoint,
    askConfirm,
    goBack,
    state,
  } = useVocab();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);

  const isModal = Boolean(modalWordId);
  const effectiveWordId = modalWordId ?? selectedWordId;
  const word =
    (effectiveWordId && wordById.get(effectiveWordId)) || (isModal ? undefined : words[0]);

  const activeListIds = isModal
    ? []
    : wordListContext.length > 0
    ? wordListContext
    : words.filter((item) => item.d === word?.d).map((item) => item.id);

  const currentIndex = word ? activeListIds.indexOf(word.id) : -1;
  const prevId = currentIndex > 0 ? activeListIds[currentIndex - 1] : null;
  const nextId =
    currentIndex >= 0 && currentIndex < activeListIds.length - 1
      ? activeListIds[currentIndex + 1]
      : null;

  // Viewing a word updates lastStudiedAt (sets New -> Learning) without EVER inflating correct counts
  useEffect(() => {
    if (!word) return;
    markWordStudied(word.id);
    if (!isModal) {
      setResumePoint({
        view: 'word_detail',
        groupNumber: word.d,
        wordId: word.id,
        label: `${word.w} (Group ${word.d})`,
        updatedAt: new Date().toISOString(),
      });
    }
  }, [word?.id, isModal, markWordStudied, setResumePoint]);

  if (!word) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {isModal ? 'This word could not be found in your vocabulary list.' : 'No word selected.'}
        </p>
        {isModal && onCloseModal && (
          <button
            type="button"
            onClick={onCloseModal}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        )}
      </div>
    );
  }

  const prog = getProgress(word.id);
  const practiceCorrect = prog.practiceCorrect || 0;
  const mockCorrect = prog.mockCorrect || 0;
  const practiceIncorrect = prog.practiceIncorrect || 0;
  const mockIncorrect = prog.mockIncorrect || 0;
  const totalCorrect = practiceCorrect + mockCorrect;
  const totalIncorrect = practiceIncorrect + mockIncorrect;
  const totalAttempts = totalCorrect + totalIncorrect;
  const consecutiveStreak = prog.consecutiveCorrect ?? (prog.status === 'mastered' ? 3 : 0);
  const accuracy =
    totalAttempts > 0 ? ((totalCorrect / totalAttempts) * 100).toFixed(2) : null;
  const attemptsToMaster = getWordAttemptsToMaster(prog);
  const masteryTier = getMasteryEffortTier(prog);
  const leitnerBox = prog.leitnerBox || 1;
  const adaptiveDays = getAdaptiveReviewIntervalDays(leitnerBox, prog);
  const timesMastered = prog.timesMastered ?? (prog.status === 'mastered' ? 1 : 0);
  const lapses = prog.returnedToBox1Count ?? 0;
  const isReviewDue = Boolean(prog.nextReviewAt && prog.nextReviewAt <= new Date().toISOString());

  const headword = word.w || '';
  const definitions = (word.m || '')
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean);
  const synonyms = Array.isArray(word.sy) ? word.sy.filter(Boolean) : [];
  const antonyms = Array.isArray(word.an) ? word.an.filter(Boolean) : [];

  const handleDelete = async () => {
    const ok = await askConfirm({
      title: `Remove "${word.w}"?`,
      message:
        'This hides the word from your active vocabulary list. You can restore defaults anytime by importing or resetting.',
      confirmLabel: 'Remove Word',
      tone: 'danger',
    });
    if (ok) {
      deleteWord(word.id);
      if (isModal) {
        onCloseModal?.();
      } else if (nextId) {
        openWordDetail(nextId, activeListIds);
      } else if (prevId) {
        openWordDetail(prevId, activeListIds);
      } else {
        goBack();
      }
    }
  };

  const handleLinkedWordClick = (term: string) => {
    const match = wordByLower.get(term.trim().toLowerCase());
    if (match) {
      if (isModal && onSelectModalWord) {
        onSelectModalWord(match.id);
      } else {
        openWordDetail(match.id);
      }
    } else {
      speakWord(term);
    }
  };

  const backButtonLabel =
    previousView === 'weak_words'
      ? 'Back to Weak Words'
      : previousView === 'progress'
      ? 'Back to Progress'
      : previousView === 'mock_exam'
      ? 'Back to Mock Exam'
      : previousView === 'practice'
      ? 'Back to Practice'
      : previousView === 'flashcards'
      ? 'Back to Flashcards'
      : previousView === 'bookmarks'
      ? 'Back to Bookmarks'
      : previousView === 'todays_words'
      ? "Back to Today's Words"
      : 'Back';

  const banglaWordMeaning =
    headword && hasBanglaEntry(headword) ? getBanglaMeaning(headword, word.p) : '';

  return (
    <div
      className="max-w-3xl mx-auto space-y-4"
      onTouchStart={
        isModal
          ? undefined
          : (e) => {
              const t = e.touches[0];
              if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
            }
      }
      onTouchEnd={
        isModal
          ? undefined
          : (e) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              const t = e.changedTouches[0];
              if (!start || !t) return;
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                if (dx < 0 && nextId) openWordDetail(nextId, activeListIds);
                else if (dx > 0 && prevId) openWordDetail(prevId, activeListIds);
              }
            }
      }
    >
      {/* Top Return Navigation Bar */}
      {!isModal && (canGoBack || selectedGroup !== null || activeListIds.length > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {canGoBack && (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{backButtonLabel}</span>
              </button>
            )}
            {currentIndex >= 0 && activeListIds.length > 1 && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                Word {currentIndex + 1} of {activeListIds.length}
              </span>
            )}
          </div>

          {selectedGroup !== null && (
            <button
              type="button"
              onClick={() => navigateTo('groups', { groupNumber: selectedGroup })}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition"
            >
              <Layers className="w-4 h-4" />
              <span>Back to Group {selectedGroup}</span>
            </button>
          )}
        </div>
      )}

      {/* Main Vocabulary Card */}
      <article className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6">
        {/* Top Row: Headword + Audio + Actions */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>#{word.n}</span>
              <span>&middot;</span>
              <span>Group {word.d}</span>
              <span>&middot;</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{word.p}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                {word.w}
              </h2>
              {word.k === 1 && <KeyWordStar variant="full" />}
              <button
                type="button"
                onClick={() => speakWord(word.w)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-xs font-semibold transition"
                aria-label={`Pronounce ${word.w}`}
              >
                <Volume2 className="w-4 h-4" />
                <span>Listen ({state.settings.speechAccent})</span>
              </button>
            </div>

            {word.k === 1 && (
              <p className="text-xs text-amber-700 dark:text-amber-300">
                High-value exam word: appeared in 3+ exams or 2+ core lists. Prioritize mastering this word first.
              </p>
            )}

            {word.phonetic && (
              <p className="text-sm font-mono text-slate-500 dark:text-slate-400">
                {word.phonetic}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleWordBookmark(word.id)}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border transition ${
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
              onClick={() => setEditModalOpen(true)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              aria-label="Edit word"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              aria-label="Delete word"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Learning Status
          </span>
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800">
            {(['new', 'learning', 'mastered'] as WordStatus[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setWordStatus(word.id, st)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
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
        </div>

        {/* English Definitions & Bangla Meaning */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            English Definition
          </h3>
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
            {word.s}
          </p>
          {banglaWordMeaning && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-500 dark:text-slate-400 mr-1.5">
                Bangla Meaning:
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {banglaWordMeaning}
              </span>
            </div>
          )}
          <ul className="space-y-1.5 text-base leading-relaxed text-slate-800 dark:text-slate-200">
            {definitions.map((def, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                <span>{def}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Example Sentence */}
        <section className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Example Sentence
            </h3>
            <button
              type="button"
              onClick={() => speakWord(word.x)}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Read aloud</span>
            </button>
          </div>
          <ExampleSentenceBlock word={headword} example={word.x || ''} />
        </section>

        {/* Word Origin & Exam Sources (Aimers, Job Vocab 1 & 2, GRE 333, Word Smart, Exams) */}
        <WordSourceBadges examSource={word.examSource} />

        {/* Synonyms & Antonyms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Synonyms
            </h3>
            {synonyms.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {synonyms.map((syn) => {
                  const hasEntry = wordByLower.has(syn.trim().toLowerCase());
                  return (
                    <button
                      key={syn}
                      type="button"
                      onClick={() => handleLinkedWordClick(syn)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                        hasEntry
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 underline decoration-dotted underline-offset-2 cursor-pointer'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                      title={hasEntry ? `Open "${syn}" details` : 'Tap to pronounce'}
                    >
                      {syn}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No direct single-word synonyms listed.</p>
            )}
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Antonyms
            </h3>
            {antonyms.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {antonyms.map((ant) => {
                  const hasEntry = wordByLower.has(ant.trim().toLowerCase());
                  return (
                    <button
                      key={ant}
                      type="button"
                      onClick={() => handleLinkedWordClick(ant)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                        hasEntry
                          ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 underline decoration-dotted underline-offset-2 cursor-pointer'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                      title={hasEntry ? `Open "${ant}" details` : 'Tap to pronounce'}
                    >
                      {ant}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No direct opposite listed.</p>
            )}
          </section>
        </div>

        {/* Root / Etymology & Words You Can Confuse */}
        {(word.r || word.confusableNote) && (
          <div className="space-y-3 pt-1">
            {word.r && (
              <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 p-3.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Root &amp; Etymology
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {word.r}
                </p>
              </div>
            )}

            {word.confusableNote && (
              <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Do Not Confuse
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                    {word.confusableNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </article>

      {/* Individual Word Performance Tracking */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Word Performance &amp; Leitner Memory
          </h3>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
              Mastery Streak: {Math.min(3, consecutiveStreak)}/3 in a row
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 tabular-nums">
              Box {leitnerBox} ({adaptiveDays}d adaptive)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Total Attempts</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {totalAttempts}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Accuracy</div>
            <div className="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {accuracy !== null ? `${accuracy}%` : '—'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Practice (✓ / ✗)</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {practiceCorrect} / {practiceIncorrect}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Mock Exam (✓ / ✗)</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {mockCorrect} / {mockIncorrect}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Attempts to Master</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {attemptsToMaster !== null ? attemptsToMaster : '—'}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
              {prog.status === 'mastered' || prog.lastMasteredAt
                ? getMasteryTierLabel(masteryTier)
                : 'In progress'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Times Mastered</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {timesMastered}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {prog.firstMasteredAttempts ? `First: ${prog.firstMasteredAttempts} att` : 'Tracked'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Lapses</div>
            <div
              className={`mt-1 text-base font-bold tabular-nums ${
                lapses > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {lapses}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {lapses === 1 ? 'Return to Box 1' : 'Returns to Box 1'}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-slate-500 dark:text-slate-400">Next Review</div>
            <div
              className={`mt-1 text-sm font-bold tabular-nums ${
                isReviewDue
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {prog.nextReviewAt
                ? isReviewDue
                  ? 'Due now'
                  : new Date(prog.nextReviewAt).toLocaleDateString()
                : 'Not scheduled'}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {adaptiveDays}d interval
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            Last studied:{' '}
            {prog.lastStudiedAt
              ? new Date(prog.lastStudiedAt).toLocaleDateString()
              : 'Just opened'}
          </span>
          <span>
            Last attempted:{' '}
            {prog.lastAttemptedAt
              ? new Date(prog.lastAttemptedAt).toLocaleDateString()
              : 'Not quizzed yet'}
          </span>
        </div>
      </section>

      {/* Previous & Next Word Navigation */}
      {!isModal && (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={!prevId}
            onClick={() => prevId && openWordDetail(prevId, activeListIds)}
            className="min-h-[46px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-200 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Word</span>
          </button>

          <button
            type="button"
            disabled={!nextId}
            onClick={() => nextId && openWordDetail(nextId, activeListIds)}
            className="min-h-[46px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white disabled:opacity-40 transition"
          >
            <span>Next Word</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <WordFormModal
        isOpen={editModalOpen}
        editingWord={word}
        onClose={() => setEditModalOpen(false)}
      />
    </div>
  );
};
