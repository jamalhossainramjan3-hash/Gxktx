import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Save,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';

export const ToeflStudyView: React.FC = () => {
  const {
    lessons,
    lessonById,
    subLessonById,
    analytics,
    state,
    selectedLessonId,
    selectedSubLessonId,
    openLesson,
    openSubLesson,
    navigateTo,
    toggleBookmark,
    savePersonalNote,
  } = useToefl();

  const [searchQuery, setSearchQuery] = useState('');
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const activeSub = selectedSubLessonId ? subLessonById[selectedSubLessonId] : null;
  const activeLesson =
    (activeSub ? lessonById[activeSub.lessonId] : null) ||
    (selectedLessonId ? lessonById[selectedLessonId] : null);

  const noteKey = activeSub ? activeSub.id : activeLesson ? activeLesson.id : '';

  useEffect(() => {
    if (noteKey) {
      setNoteDraft(state.nt[noteKey] || '');
      setNoteSavedFeedback(false);
    }
  }, [noteKey, state.nt]);

  const masteryByLessonId = useMemo(
    () => Object.fromEntries(analytics.lessonRows.map((r) => [r.lessonId, r])),
    [analytics.lessonRows]
  );

  const masteryBySubId = useMemo(() => {
    const map: Record<string, (typeof analytics.lessonRows)[number]['subLessons'][number]> = {};
    for (const l of analytics.lessonRows) {
      for (const s of l.subLessons) {
        map[s.subLessonId] = s;
      }
    }
    return map;
  }, [analytics.lessonRows]);

  // Sub-Lesson Study Detail View
  if (activeSub && activeLesson) {
    const subStats = masteryBySubId[activeSub.id];
    const isBookmarked = Boolean(state.bm[activeSub.id]);
    const subIdx = activeLesson.subLessons.findIndex((s) => s.id === activeSub.id);
    const prevSub = subIdx > 0 ? activeLesson.subLessons[subIdx - 1] : null;
    const nextSub =
      subIdx >= 0 && subIdx < activeLesson.subLessons.length - 1
        ? activeLesson.subLessons[subIdx + 1]
        : null;

    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => navigateTo('study')}
              className="hover:text-violet-600 dark:hover:text-violet-400 font-semibold"
            >
              Lessons 3–20
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => openLesson(activeLesson.id)}
              className="hover:text-violet-600 dark:hover:text-violet-400 font-semibold"
            >
              Lesson {activeLesson.n}: {activeLesson.t}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {activeSub.code} {activeSub.title}
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(activeSub.id)}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
              isBookmarked
                ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Rule'}</span>
          </button>
        </div>

        {/* Sub-lesson Header */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Sub-Lesson {activeSub.code} · Lesson {activeLesson.n} ({activeLesson.pg})
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                {activeSub.code} {activeSub.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                navigateTo('practice', {
                  practicePreset: {
                    lessonId: activeLesson.id,
                    subLessonId: activeSub.id,
                    count: 30,
                    title: `${activeSub.code} ${activeSub.title}`,
                  },
                })
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              <span>Practice {subStats?.totalQuestions ?? 30} Questions</span>
            </button>
          </div>

          {subStats && (
            <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Solved
                </div>
                <div className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {subStats.attemptedCount} / {subStats.totalQuestions}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Accuracy
                </div>
                <div className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {subStats.accuracyPercent !== null ? `${subStats.accuracyPercent}%` : '—'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Mastery
                </div>
                <div className="text-sm font-bold tabular-nums text-violet-700 dark:text-violet-300">
                  {subStats.masteryPercent}%
                </div>
              </div>
            </div>
          )}

          {/* Concise Rule Explanation */}
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Concise Rule Summary
            </h3>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {activeSub.summary}
            </p>
          </div>

          {activeSub.rules.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Grammar Rules
              </h3>
              <ul className="space-y-2">
                {activeSub.rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Tricks, Techniques, Patterns & Traps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
              <Lightbulb className="w-4 h-4" />
              <span>Tricks & Exam Techniques</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeSub.tricks.map((trick, i) => (
                <li key={`t-${i}`}>• {trick}</li>
              ))}
              {activeSub.examTechniques.map((tech, i) => (
                <li key={`e-${i}`}>• {tech}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Common TOEFL Traps</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeSub.commonTraps.map((trap, i) => (
                <li key={`trap-${i}`}>• {trap}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Patterns & Keywords */}
        {activeSub.patternsKeywords.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-sm">
              <Target className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>High-Yield Patterns & Signal Keywords</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeSub.patternsKeywords.map((pat, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {pat}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Correct / Incorrect Examples */}
        {activeSub.examples.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Illustrated Examples
            </h3>
            <div className="space-y-2.5">
              {activeSub.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3 space-y-1.5"
                >
                  {ex.correctSentence && (
                    <p className="text-sm text-slate-800 dark:text-slate-200">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        Correct:{' '}
                      </span>
                      <span className="font-semibold">{ex.correctSentence}</span>
                    </p>
                  )}
                  {ex.incorrectSentence && (
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      <span className="font-bold text-rose-700 dark:text-rose-400">
                        Incorrect:{' '}
                      </span>
                      <span className="line-through decoration-rose-400/70">
                        {ex.incorrectSentence}
                      </span>
                    </p>
                  )}
                  {!ex.correctSentence && !ex.incorrectSentence && (
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {ex.text}
                    </p>
                  )}
                  {ex.note && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ex.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Short Revision Takeaway */}
        <section className="rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-900 p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>30-Second Revision Summary</span>
          </div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
            {activeSub.revisionSummary}
          </p>
        </section>

        {/* Personal Note Editor */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              My Personal Study Note ({activeSub.code})
            </h3>
            {noteSavedFeedback && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Saved offline
              </span>
            )}
          </div>
          <textarea
            value={noteDraft}
            onChange={(e) => {
              setNoteDraft(e.target.value);
              setNoteSavedFeedback(false);
            }}
            rows={3}
            placeholder="Write your own shortcut, reminder, or tricky example for this rule..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                savePersonalNote(activeSub.id, noteDraft);
                setNoteSavedFeedback(true);
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Note</span>
            </button>
          </div>
        </section>

        {/* Prev / Next Sub-Lesson Navigation */}
        <div className="flex items-center justify-between gap-2 pt-2">
          {prevSub ? (
            <button
              type="button"
              onClick={() => openSubLesson(prevSub.id)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-300 transition text-left"
            >
              Prev: {prevSub.code} {prevSub.title}
            </button>
          ) : (
            <div />
          )}
          {nextSub && (
            <button
              type="button"
              onClick={() => openSubLesson(nextSub.id)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-xs sm:text-sm font-bold text-violet-700 dark:text-violet-300 hover:bg-violet-100 transition text-right"
            >
              Next: {nextSub.code} {nextSub.title}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Lesson Detail View (List of numbered sub-lessons for a Lesson)
  if (activeLesson) {
    const lessonRow = masteryByLessonId[activeLesson.id];
    const isLessonBookmarked = Boolean(state.bm[activeLesson.id]);

    return (
      <div className="space-y-5 max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => navigateTo('study', { lessonId: null, subLessonId: null })}
            className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline"
          >
            All Lessons (3–20)
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(activeLesson.id)}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
              isLessonBookmarked
                ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isLessonBookmarked ? 'fill-current' : ''}`} />
            <span>{isLessonBookmarked ? 'Bookmarked' : 'Bookmark Lesson'}</span>
          </button>
        </div>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Lesson {activeLesson.n} · {activeLesson.pg}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                {activeLesson.t}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {activeLesson.subLessons.length} numbered sub-lessons ·{' '}
                {lessonRow?.totalQuestions ?? 0} verified MCQs
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigateTo('practice', {
                  practicePreset: {
                    lessonId: activeLesson.id,
                    count: 25,
                    title: `Lesson ${activeLesson.n}: ${activeLesson.t}`,
                  },
                })
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition shrink-0"
            >
              Practice Lesson {activeLesson.n}
            </button>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeLesson.overviewSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/60 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong className="text-amber-800 dark:text-amber-300">Memory Trick: </strong>
              {activeLesson.overviewTrick}
            </div>
            <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/20 border border-violet-200/70 dark:border-violet-900/60 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong className="text-violet-800 dark:text-violet-300">Exam Technique: </strong>
              {activeLesson.overviewExamTechnique}
            </div>
          </div>
        </section>

        {/* Sub-Lessons List */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Sub-Lessons ({activeLesson.subLessons.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeLesson.subLessons.map((sub) => {
              const sRow = masteryBySubId[sub.id];
              return (
                <div
                  key={sub.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-300 dark:hover:border-violet-700 transition"
                >
                  <button
                    type="button"
                    onClick={() => openSubLesson(sub.id)}
                    className="text-left space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-violet-700 dark:text-violet-300 tabular-nums">
                        Sub-Lesson {sub.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                        {sRow?.totalQuestions ?? 30} Qs
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {sub.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {sub.summary}
                    </p>
                  </button>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Solved {sRow?.attemptedCount ?? 0}/{sRow?.totalQuestions ?? 30}
                      {sRow?.accuracyPercent !== null && sRow ? ` · ${sRow.accuracyPercent}%` : ''}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openSubLesson(sub.id)}
                        className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        Study Notes
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo('practice', {
                            practicePreset: {
                              lessonId: activeLesson.id,
                              subLessonId: sub.id,
                              count: 15,
                              title: `${sub.code} ${sub.title}`,
                            },
                          })
                        }
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // Curriculum Outline View (All Lessons 3–20)
  const q = searchQuery.trim().toLowerCase();
  const filteredLessons = lessons.filter((l) => {
    if (!q) return true;
    if (`lesson ${l.n} ${l.t} ${l.tp}`.toLowerCase().includes(q)) return true;
    return l.subLessons.some((s) =>
      `${s.code} ${s.title} ${s.summary}`.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Cliffs TOEFL Grammar Curriculum (Lessons 3–20)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Choose any lesson or jump straight to a numbered rule (3.1–20.3) for notes and targeted drills.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rule, 6.1, subjunctive..."
            className="min-h-[44px] w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredLessons.map((lesson) => {
          const row = masteryByLessonId[lesson.id];
          const progressPct =
            row && row.totalQuestions > 0
              ? Math.round((row.attemptedCount / row.totalQuestions) * 100)
              : 0;

          return (
            <div
              key={lesson.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-300 dark:hover:border-violet-700 transition"
            >
              <button
                type="button"
                onClick={() => openLesson(lesson.id)}
                className="text-left space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    Lesson {lesson.n} · {lesson.pg}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {lesson.subLessons.length} rules
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {lesson.t}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {lesson.tp}
                </p>
              </button>

              {/* Quick numbered sub-lesson pills */}
              <div className="flex flex-wrap gap-1.5">
                {lesson.subLessons.slice(0, 6).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => openSubLesson(sub.id)}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-violet-100 dark:hover:bg-violet-950/60 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition tabular-nums"
                    title={`${sub.code} ${sub.title}`}
                  >
                    {sub.code}
                  </button>
                ))}
                {lesson.subLessons.length > 6 && (
                  <button
                    type="button"
                    onClick={() => openLesson(lesson.id)}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400"
                  >
                    +{lesson.subLessons.length - 6} more
                  </button>
                )}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {row?.attemptedCount ?? 0} / {row?.totalQuestions ?? 0} solved
                  </span>
                  <span>
                    {row?.accuracyPercent !== null && row ? `${row.accuracyPercent}% acc` : `${progressPct}%`}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-violet-600 dark:bg-violet-500 rounded-full transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
