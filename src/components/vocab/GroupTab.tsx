import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  Layers,
  Search,
  Star,
  BookOpen,
  User,
} from 'lucide-react';
import {
  PERIOD_ORDER,
  SUBTOPIC_ORDER,
  type BankChapter,
  type BankQuestion,
  type UserState,
} from '../../types/bank';
import { getEffectiveStarredIds, normalizeText, toBengaliDigits } from '../../lib/localStore';
import { QuestionCard } from './QuestionCard';

interface GroupTabProps {
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  selectedChapterId: string | null;
  onSelectChapter: (chapterId: string | null) => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onMarkStudied: (id: string) => void;
  onEdit: (q: BankQuestion) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onStartChapterPractice: (chapterId: string, subtopic?: string) => void;
}

export function GroupTab({
  questions,
  chapters,
  state,
  selectedChapterId,
  onSelectChapter,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onMarkStudied,
  onEdit,
  onVerifyPdf,
  onStartChapterPractice,
}: GroupTabProps) {
  const [filterKind, setFilterKind] = useState<'all' | 'writer' | 'general'>('all');
  const [filterPeriod, setFilterPeriod] = useState<string>('সকল');
  const [search, setSearch] = useState('');
  const [activeSubtopic, setActiveSubtopic] = useState<string>('সকল');
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [studyMode, setStudyMode] = useState<'list' | 'card'>('list');
  const [cardIndex, setCardIndex] = useState(0);

  const starredSet = useMemo(
    () => getEffectiveStarredIds(questions, state),
    [questions, state],
  );

  const selectedChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId) || null,
    [chapters, selectedChapterId],
  );

  const filteredChapters = useMemo(() => {
    const q = normalizeText(search);
    return chapters.filter((c) => {
      if (filterKind === 'writer' && !c.isWriter) return false;
      if (filterKind === 'general' && c.isWriter) return false;
      if (filterPeriod !== 'সকল' && c.period !== filterPeriod) return false;
      if (q && !normalizeText(c.name).includes(q) && !normalizeText(c.period).includes(q)) {
        return false;
      }
      return true;
    });
  }, [chapters, filterKind, filterPeriod, search]);

  const chapterQuestions = useMemo(() => {
    if (!selectedChapter) return [];
    return questions.filter((q) => {
      if (q.chapterId !== selectedChapter.id) return false;
      if (activeSubtopic !== 'সকল' && q.subtopic !== activeSubtopic) return false;
      if (onlyStarred && !starredSet.has(q.id)) return false;
      return true;
    });
  }, [questions, selectedChapter, activeSubtopic, onlyStarred, starredSet]);

  const availableSubtopics = useMemo(() => {
    if (!selectedChapter) return [];
    const present = new Set(Object.keys(selectedChapter.subtopics));
    return SUBTOPIC_ORDER.filter((s) => s === 'সকল' || present.has(s));
  }, [selectedChapter]);

  if (selectedChapter) {
    const safeIdx = Math.min(cardIndex, Math.max(0, chapterQuestions.length - 1));
    const currentCard = chapterQuestions[safeIdx];
    const allInCh = questions.filter((q) => q.chapterId === selectedChapter.id);
    const masteredInCh = allInCh.filter((q) => state.masteredIds.includes(q.id)).length;
    const starredInCh = allInCh.filter((q) => starredSet.has(q.id)).length;
    const pct = allInCh.length ? Math.round((masteredInCh / allInCh.length) * 100) : 0;

    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(null);
                  setActiveSubtopic('সকল');
                  setOnlyStarred(false);
                  setCardIndex(0);
                }}
                className="p-2 -ml-1 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300 shrink-0 cursor-pointer"
                aria-label="Back to chapters"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
                  {selectedChapter.name}
                </h1>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
                  {selectedChapter.period} · {toBengaliDigits(allInCh.length)}টি প্রশ্ন · আয়ত্ত{' '}
                  {toBengaliDigits(masteredInCh)} ({toBengaliDigits(pct)}%)
                  {starredInCh > 0 && ` · ★ ${toBengaliDigits(starredInCh)}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartChapterPractice(
                  selectedChapter.id,
                  activeSubtopic === 'সকল' ? undefined : activeSubtopic,
                )
              }
              className="rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-medium px-3 py-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              অনুশীলন করুন
            </button>
          </div>

          <div className="mt-3 h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {availableSubtopics.map((sub) => {
              const count =
                sub === 'সকল' ? allInCh.length : selectedChapter.subtopics[sub] || 0;
              const active = activeSubtopic === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setActiveSubtopic(sub);
                    setCardIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                      : 'bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {sub} ({toBengaliDigits(count)})
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 pt-2.5 border-t border-stone-100 dark:border-stone-800">
            <button
              type="button"
              onClick={() => {
                setOnlyStarred((v) => !v);
                setCardIndex(0);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                onlyStarred
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                  : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyStarred ? 'fill-amber-400 text-amber-500' : ''}`} />
              <span>গুরুত্বপূর্ণ ★ ({toBengaliDigits(starredInCh)})</span>
            </button>

            <div className="inline-flex rounded-lg border border-stone-200 dark:border-stone-700 overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => setStudyMode('list')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  studyMode === 'list'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>তালিকা</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStudyMode('card');
                  if (currentCard) onMarkStudied(currentCard.id);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  studyMode === 'card'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>কার্ড</span>
              </button>
            </div>
          </div>
        </div>

        {chapterQuestions.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 text-center">
            <p className="text-sm text-stone-500 dark:text-stone-400">
              এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।
            </p>
          </div>
        ) : studyMode === 'card' && currentCard ? (
          <div className="space-y-3">
            <QuestionCard
              key={currentCard.id}
              question={currentCard}
              indexLabel={`${toBengaliDigits(safeIdx + 1)}/${toBengaliDigits(chapterQuestions.length)}`}
              isStarred={starredSet.has(currentCard.id)}
              isDifficult={state.difficultIds.includes(currentCard.id)}
              isMastered={state.masteredIds.includes(currentCard.id)}
              stat={state.questionStats[currentCard.id]}
              onToggleStar={onToggleStar}
              onToggleDifficult={onToggleDifficult}
              onToggleMastered={onToggleMastered}
              onEdit={onEdit}
              onVerifyPdf={onVerifyPdf}
            />
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => {
                  const next = Math.max(0, safeIdx - 1);
                  setCardIndex(next);
                  if (chapterQuestions[next]) onMarkStudied(chapterQuestions[next].id);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-4 py-2.5 text-sm font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>পূর্ববর্তী</span>
              </button>
              <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                {toBengaliDigits(safeIdx + 1)} / {toBengaliDigits(chapterQuestions.length)}
              </span>
              <button
                type="button"
                disabled={safeIdx >= chapterQuestions.length - 1}
                onClick={() => {
                  const next = Math.min(chapterQuestions.length - 1, safeIdx + 1);
                  setCardIndex(next);
                  if (chapterQuestions[next]) onMarkStudied(chapterQuestions[next].id);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 dark:bg-emerald-600 text-white px-4 py-2.5 text-sm font-medium disabled:opacity-40 cursor-pointer"
              >
                <span>পরবর্তী</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {chapterQuestions.map((q, idx) => (
              <QuestionCard
                key={q.id}
                question={q}
                indexLabel={toBengaliDigits(idx + 1)}
                isStarred={starredSet.has(q.id)}
                isDifficult={state.difficultIds.includes(q.id)}
                isMastered={state.masteredIds.includes(q.id)}
                stat={state.questionStats[q.id]}
                onToggleStar={onToggleStar}
                onToggleDifficult={onToggleDifficult}
                onToggleMastered={onToggleMastered}
                onEdit={onEdit}
                onVerifyPdf={onVerifyPdf}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
            লেখক ও অধ্যায়
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
            মোট {toBengaliDigits(chapters.filter((c) => c.isWriter).length)} জন লেখক ·{' '}
            {toBengaliDigits(chapters.filter((c) => !c.isWriter).length)}টি সাধারণ অধ্যায়
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="লেখক বা অধ্যায়ের নাম খুঁজুন..."
            className="w-full rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'সকল' },
            { id: 'writer', label: 'লেখকভিত্তিক' },
            { id: 'general', label: 'সাধারণ অধ্যায়' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterKind(tab.id as 'all' | 'writer' | 'general')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                filterKind === tab.id
                  ? 'bg-emerald-800 dark:bg-emerald-600 text-white border-emerald-800 dark:border-emerald-600'
                  : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="text-stone-300 dark:text-stone-700 px-1">|</span>
          {['সকল', ...PERIOD_ORDER].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFilterPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                filterPeriod === p
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-800'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredChapters.map((ch) => {
          const chQs = questions.filter((q) => q.chapterId === ch.id);
          const mastered = chQs.filter((q) => state.masteredIds.includes(q.id)).length;
          const starred = chQs.filter((q) => starredSet.has(q.id)).length;
          const pct = chQs.length ? Math.round((mastered / chQs.length) * 100) : 0;

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                onSelectChapter(ch.id);
                setActiveSubtopic('সকল');
                setOnlyStarred(false);
                setCardIndex(0);
              }}
              className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 text-left hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 flex items-center justify-center shrink-0">
                      {ch.isWriter ? <User className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                    </span>
                    <h3 className="font-serif font-semibold text-stone-900 dark:text-stone-100 leading-snug truncate">
                      {ch.name}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
                    {toBengaliDigits(ch.questionCount)} টি
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-stone-500 dark:text-stone-400 flex flex-wrap items-center gap-x-1.5">
                  <span>{ch.period}</span>
                  <span>·</span>
                  <span>{toBengaliDigits(Object.keys(ch.subtopics).length)}টি উপ-বিষয়</span>
                  {starred > 0 && (
                    <>
                      <span>·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-medium tabular-nums">
                        ★ {toBengaliDigits(starred)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 mb-1 tabular-nums">
                  <span>আয়ত্ত {toBengaliDigits(mastered)}/{toBengaliDigits(chQs.length)}</span>
                  <span>{toBengaliDigits(pct)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {filteredChapters.length === 0 && (
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 text-center text-sm text-stone-500 dark:text-stone-400">
          কোনো লেখক বা অধ্যায় পাওয়া যায়নি।
        </div>
      )}
    </div>
  );
}
