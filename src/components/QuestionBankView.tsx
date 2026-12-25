import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Database,
  Layers,
  Search,
  XCircle,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { MENTOR_PRACTICE_QUESTIONS } from '../data/mentorQuestionsData';
import { VERIFIED_QBANK } from '../data/qbankData';
import { soundService } from '../services/soundService';
import {
  DifficultyLevel,
  ExamType,
  PRACTICE_CATEGORIES,
  PracticeCategory,
} from '../types';
import { OptionInspectContext, OptionWordModal } from './OptionWordModal';

export const QuestionBankView: React.FC = () => {
  const {
    state,
    wordByLower,
    qbankSection,
    setQbankSection,
    toggleQBankBookmark,
    toggleMentorBookmark,
    recordQuestionOutcome,
    openWordDetail,
  } = useVocab();

  const [examFilter, setExamFilter] = useState<'all' | ExamType>('all');
  const [catFilter, setCatFilter] = useState<'all' | PracticeCategory>('all');
  const [yearFilter, setYearFilter] = useState<'all' | number>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | DifficultyLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, number>>({});
  const [visibleCount, setVisibleCount] = useState<number>(25);
  const [learningOption, setLearningOption] = useState<OptionInspectContext | null>(null);

  const activeSource = useMemo(
    () => (qbankSection === 'mentor' ? MENTOR_PRACTICE_QUESTIONS : VERIFIED_QBANK),
    [qbankSection]
  );

  const years = useMemo(
    () => Array.from(new Set(activeSource.map((q) => q.year))).sort((a, b) => b - a),
    [activeSource]
  );

  const examTypes: ExamType[] = [
    'BCS',
    'Bangladesh Bank',
    'Bank Recruitment',
    'IBA / Admission',
    'Competitive Exam',
  ];

  const filtered = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return activeSource.filter((item) => {
      if (examFilter !== 'all' && item.examType !== examFilter) return false;
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (yearFilter !== 'all' && item.year !== yearFilter) return false;
      if (diffFilter !== 'all' && item.difficulty !== diffFilter) return false;
      if (qLower) {
        const matchesText =
          item.question.toLowerCase().includes(qLower) ||
          item.topic.toLowerCase().includes(qLower) ||
          item.options.some((o) => o.toLowerCase().includes(qLower));
        if (!matchesText) return false;
      }
      return true;
    });
  }, [activeSource, examFilter, catFilter, yearFilter, diffFilter, searchQuery]);

  const handleSectionSwitch = (sec: 'verified' | 'mentor') => {
    soundService.playClick();
    setQbankSection(sec);
    setYearFilter('all');
    setVisibleCount(25);
  };

  const handleAnswer = (
    qId: string,
    category: PracticeCategory,
    linkedWord: string | undefined,
    selected: number,
    correctIndex: number
  ) => {
    if (pickedAnswers[qId] !== undefined) return;
    setPickedAnswers((prev) => ({ ...prev, [qId]: selected }));
    const isCorrect = selected === correctIndex;
    if (isCorrect) soundService.playCorrect();
    else soundService.playIncorrect();

    const matchedWord = linkedWord ? wordByLower.get(linkedWord.toLowerCase()) : undefined;
    recordQuestionOutcome({
      wordId: matchedWord?.id,
      category,
      isCorrect,
      mode: 'practice',
    });
  };

  const optionLetters = ['A', 'B', 'C', 'D'] as const;

  return (
    <div className="space-y-5">
      {/* Strictly Separated Section Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSectionSwitch('verified')}
          className={`text-left rounded-2xl border p-4 transition ${
            qbankSection === 'verified'
              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <Database className="w-4 h-4" />
              <span>My Verified Question Bank</span>
            </span>
            <span
              className={`text-xs font-mono font-bold tabular-nums ${
                qbankSection === 'verified' ? 'text-indigo-100' : 'text-indigo-600 dark:text-indigo-400'
              }`}
            >
              {VERIFIED_QBANK.length} PYQs
            </span>
          </div>
          <p
            className={`mt-1 text-xs ${
              qbankSection === 'verified' ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Your dedicated past-year archive (kept completely separate &amp; unmixed).
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleSectionSwitch('mentor')}
          className={`text-left rounded-2xl border p-4 transition ${
            qbankSection === 'mentor'
              ? 'bg-amber-600 border-amber-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Mentor Practice Section</span>
            </span>
            <span
              className={`text-xs font-mono font-bold tabular-nums ${
                qbankSection === 'mentor' ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {MENTOR_PRACTICE_QUESTIONS.length} MCQs
            </span>
          </div>
          <p
            className={`mt-1 text-xs ${
              qbankSection === 'mentor' ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Additional Mentor-style BCS, Bank &amp; IBA questions in their own section.
          </p>
        </button>
      </div>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div
              className={`flex items-center gap-2 text-xs font-semibold ${
                qbankSection === 'mentor'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-indigo-600 dark:text-indigo-400'
              }`}
            >
              {qbankSection === 'mentor' ? (
                <Layers className="w-4 h-4" />
              ) : (
                <Database className="w-4 h-4" />
              )}
              <span>
                {qbankSection === 'mentor'
                  ? 'Separate Mentor Exam Question Bank'
                  : 'Verified Past Examination Archive'}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              {qbankSection === 'mentor' ? 'Mentor Practice Section' : 'Previous Question Bank'} (
              {filtered.length} / {activeSource.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {qbankSection === 'mentor'
                ? 'Curated Mentor-style English competitive exam drills kept separate from your personal collection.'
                : 'Authentic past exam questions only. Extra Mentor questions live in the separate Mentor Practice Section tab.'}
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic, question, or option..."
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-1.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as 'all' | ExamType)}
            className="min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Exam Types</option>
            {examTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as 'all' | PracticeCategory)}
            className="min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Categories</option>
            {PRACTICE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as 'all' | DifficultyLevel)}
              className="min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="all">Difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
      </section>

      {/* Questions List */}
      <div className="space-y-3.5">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            No questions matched the selected filters.
          </div>
        ) : (
          filtered.slice(0, visibleCount).map((q) => {
            const chosen = pickedAnswers[q.id];
            const answered = chosen !== undefined;
            const isBookmarked =
              qbankSection === 'mentor'
                ? state.bookmarkedMentorIds.includes(q.id)
                : state.bookmarkedQBankIds.includes(q.id);
            const catLabel = PRACTICE_CATEGORIES.find((c) => c.id === q.category)?.label;
            const linked = q.linkedWord ? wordByLower.get(q.linkedWord.toLowerCase()) : undefined;

            return (
              <article
                key={q.id}
                className="iba-cv-card rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span
                        className={
                          qbankSection === 'mentor'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-indigo-600 dark:text-indigo-400'
                        }
                      >
                        {q.examType}
                      </span>{' '}
                      &middot; {q.topic} ({q.year}) &middot; {catLabel} &middot;{' '}
                      <span className="capitalize">{q.difficulty}</span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                      {q.question}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      qbankSection === 'mentor'
                        ? toggleMentorBookmark(q.id)
                        : toggleQBankBookmark(q.id)
                    }
                    className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition shrink-0 ${
                      isBookmarked
                        ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                        : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    aria-label="Bookmark question"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isCorrect = idx === q.correctIndex;
                    const isPicked = idx === chosen;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-indigo-400';
                    if (answered) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isPicked && !isCorrect) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-semibold';
                      } else {
                        cls =
                          'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          answered
                            ? setLearningOption({
                                term: opt,
                                contextHint: q.explanation,
                                questionCategory: q.category,
                                questionTargetWord: q.linkedWord,
                                correctOption: q.options[q.correctIndex],
                                isCorrectOption: isCorrect,
                                questionPrompt: q.question,
                              })
                            : handleAnswer(q.id, q.category, q.linkedWord, idx, q.correctIndex)
                        }
                        className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition cursor-pointer ${cls} ${
                          answered ? 'hover:border-indigo-400' : ''
                        }`}
                      >
                        <span>
                          <strong className="mr-1.5">{optionLetters[idx]}.</strong>
                          {opt}
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          {answered && (
                            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
                              Learn
                            </span>
                          )}
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Explanation:</strong> {q.explanation}
                    {linked && (
                      <button
                        type="button"
                        onClick={() => openWordDetail(linked.id)}
                        className="ml-2 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        Study &ldquo;{linked.w}&rdquo; &rarr;
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
        {filtered.length > visibleCount && (
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 25)}
            className="w-full min-h-[44px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            Show {Math.min(25, filtered.length - visibleCount)} more ({visibleCount} of {filtered.length})
          </button>
        )}
      </div>

      <OptionWordModal
        initialTerm={learningOption?.term ?? null}
        contextHint={learningOption?.contextHint}
        questionCategory={learningOption?.questionCategory}
        questionTargetWord={learningOption?.questionTargetWord}
        correctOption={learningOption?.correctOption}
        isCorrectOption={learningOption?.isCorrectOption}
        questionPrompt={learningOption?.questionPrompt}
        backLabel="Back to Question Bank"
        onClose={() => setLearningOption(null)}
      />
    </div>
  );
};
