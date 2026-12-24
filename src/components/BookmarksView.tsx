import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronRight,
  Search,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { MENTOR_PRACTICE_QUESTIONS } from '../data/mentorQuestionsData';
import { VERIFIED_QBANK } from '../data/qbankData';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

export const BookmarksView: React.FC = () => {
  const {
    words,
    state,
    getProgress,
    toggleWordBookmark,
    toggleQBankBookmark,
    toggleMentorBookmark,
    openWordDetail,
    speakWord,
    navigateTo,
  } = useVocab();

  const [tab, setTab] = useState<'words' | 'questions' | 'mentor'>('words');
  const [query, setQuery] = useState('');

  const bookmarkedWords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      if (!getProgress(w.id).bookmarked) return false;
      if (!q) return true;
      return (
        w.w.toLowerCase().includes(q) ||
        w.s.toLowerCase().includes(q) ||
        w.m.toLowerCase().includes(q)
      );
    });
  }, [words, getProgress, query]);

  const bookmarkedQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const idSet = new Set(state.bookmarkedQBankIds);
    return VERIFIED_QBANK.filter((item) => {
      if (!idSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.examType.toLowerCase().includes(q)
      );
    });
  }, [state.bookmarkedQBankIds, query]);

  const bookmarkedMentorQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const idSet = new Set(state.bookmarkedMentorIds);
    return MENTOR_PRACTICE_QUESTIONS.filter((item) => {
      if (!idSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.examType.toLowerCase().includes(q)
      );
    });
  }, [state.bookmarkedMentorIds, query]);

  const wordContextIds = bookmarkedWords.map((w) => w.id);

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Bookmark className="w-4 h-4 fill-current" />
              <span>Saved Revision Collection</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              Bookmarked Items
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={bookmarkedWords.length < 1}
              onClick={() =>
                navigateTo('practice', { practicePreset: { sourceScope: 'bookmarked' } })
              }
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold disabled:opacity-40 whitespace-nowrap transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Practice Bookmarked</span>
            </button>
            <button
              type="button"
              disabled={bookmarkedWords.length < 1}
              onClick={() => navigateTo('flashcards')}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 whitespace-nowrap transition"
            >
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span>Revise Flashcards</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('words')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === 'words'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Words ({bookmarkedWords.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('questions')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === 'questions'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              My QBank ({bookmarkedQuestions.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('mentor')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === 'mentor'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Mentor Bank ({bookmarkedMentorQuestions.length})
            </button>
          </div>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search saved bookmarks..."
              className="w-full min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-1.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </section>

      {tab === 'words' ? (
        bookmarkedWords.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            No bookmarked vocabulary words yet. Tap the bookmark icon on any word to save it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {bookmarkedWords.map((word) => (
              <div
                key={word.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => openWordDetail(word.id, wordContextIds)}
                  className="flex-1 text-left min-w-0"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {word.w}
                    </span>
                    {word.k === 1 && <KeyWordStar variant="compact" />}
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {word.p} &middot; Group {word.d}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{word.s}</p>
                  <ExampleSentenceBlock word={word.w} example={word.x} compact />
                  <WordSourceBadges examSource={word.examSource} compact />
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
                    onClick={() => toggleWordBookmark(word.id)}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                    aria-label={`Remove ${word.w} from bookmarks`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openWordDetail(word.id, wordContextIds)}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label={`Open ${word.w}`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : tab === 'questions' ? (
        bookmarkedQuestions.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            No bookmarked Previous Question Bank questions yet.
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarkedQuestions.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {q.examType} &middot; {q.topic} ({q.year})
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {q.question}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleQBankBookmark(q.id)}
                    className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                    aria-label="Remove bookmarked question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  Answer: {q.options[q.correctIndex]} — {q.explanation}
                </p>
              </div>
            ))}
          </div>
        )
      ) : bookmarkedMentorQuestions.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
          No bookmarked Mentor Practice Section questions yet.
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarkedMentorQuestions.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                    {q.examType} &middot; {q.topic} ({q.year})
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {q.question}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMentorBookmark(q.id)}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                  aria-label="Remove bookmarked Mentor question"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                Answer: {q.options[q.correctIndex]} — {q.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
