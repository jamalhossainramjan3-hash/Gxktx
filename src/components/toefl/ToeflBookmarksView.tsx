import React, { useMemo, useState } from 'react';
import { Bookmark, BookOpen, GraduationCap, Play, StickyNote, Trash2 } from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';
import { ToeflQuestion, ToeflSubLesson } from '../../types/toefl';
import { ToeflSentenceDisplay } from './ToeflQuestionRenderer';

export const ToeflBookmarksView: React.FC = () => {
  const {
    state,
    questionById,
    lessonById,
    subLessonById,
    toggleBookmark,
    openLesson,
    openSubLesson,
    navigateTo,
  } = useToefl();

  const [tab, setTab] = useState<'questions' | 'rules' | 'notes'>('questions');

  const bookmarkedQuestions = useMemo(() => {
    const out: ToeflQuestion[] = [];
    for (const key of Object.keys(state.bm)) {
      if (questionById[key]) out.push(questionById[key]);
    }
    return out;
  }, [state.bm, questionById]);

  const bookmarkedRules = useMemo(() => {
    const out: Array<{ key: string; title: string; subtitle: string; isSub: boolean }> = [];
    for (const key of Object.keys(state.bm)) {
      const sub: ToeflSubLesson | undefined = subLessonById[key];
      if (sub) {
        out.push({
          key,
          title: `${sub.code} ${sub.title}`,
          subtitle: sub.summary,
          isSub: true,
        });
      } else if (lessonById[key]) {
        const l = lessonById[key];
        out.push({
          key,
          title: `Lesson ${l.n}: ${l.t}`,
          subtitle: l.overviewSummary,
          isSub: false,
        });
      }
    }
    return out;
  }, [state.bm, subLessonById, lessonById]);

  const personalNotes = useMemo(
    () =>
      Object.entries(state.nt)
        .filter(([, txt]) => txt.trim().length > 0)
        .map(([key, txt]) => {
          const sub = subLessonById[key];
          const lesson = lessonById[key];
          return {
            key,
            title: sub
              ? `${sub.code} ${sub.title}`
              : lesson
              ? `Lesson ${lesson.n}: ${lesson.t}`
              : key,
            text: txt,
            isSub: Boolean(sub),
          };
        }),
    [state.nt, subLessonById, lessonById]
  );

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'questions', label: `Questions (${bookmarkedQuestions.length})` },
            { id: 'rules', label: `Lessons & Rules (${bookmarkedRules.length})` },
            { id: 'notes', label: `Personal Notes (${personalNotes.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`min-h-[40px] px-4 py-1.5 rounded-xl border text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'questions' && bookmarkedQuestions.length > 0 && (
          <button
            type="button"
            onClick={() =>
              navigateTo('practice', {
                practicePreset: {
                  questionIds: bookmarkedQuestions.map((q) => q.id),
                  title: 'Bookmarked Questions Drill',
                },
              })
            }
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Practice All ({bookmarkedQuestions.length})</span>
          </button>
        )}
      </div>

      {tab === 'questions' &&
        (bookmarkedQuestions.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
            <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold">No bookmarked questions yet</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap the bookmark icon on any Practice or Mock Exam question to save it here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarkedQuestions.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openSubLesson(q.subLessonId)}
                    className="text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline"
                  >
                    {q.subLessonCode} {q.subtopic} · {q.difficulty}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q.id)}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 transition"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <ToeflSentenceDisplay question={q} showAnswer={true} disabled={true} />
                <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {q.correctSentence}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{q.explanation}</p>
              </div>
            ))}
          </div>
        ))}

      {tab === 'rules' &&
        (bookmarkedRules.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
            <GraduationCap className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold">No bookmarked rules yet</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bookmark any Lesson or Sub-Lesson inside Study Notes for quick access.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookmarkedRules.map((item) => (
              <div
                key={item.key}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() =>
                    item.isSub ? openSubLesson(item.key) : openLesson(item.key)
                  }
                  className="text-left space-y-1"
                >
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                    {item.subtitle}
                  </p>
                </button>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      item.isSub ? openSubLesson(item.key) : openLesson(item.key)
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 dark:text-violet-300"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Notes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(item.key)}
                    className="text-xs font-semibold text-rose-600 dark:text-rose-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}

      {tab === 'notes' &&
        (personalNotes.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
            <StickyNote className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold">No personal notes written yet</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Save personal notes inside any sub-lesson in Study Notes.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {personalNotes.map((n) => (
              <button
                key={n.key}
                type="button"
                onClick={() => (n.isSub ? openSubLesson(n.key) : openLesson(n.key))}
                className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5 hover:border-violet-300 transition"
              >
                <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
                  {n.title}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                  {n.text}
                </p>
              </button>
            ))}
          </div>
        ))}
    </div>
  );
};
