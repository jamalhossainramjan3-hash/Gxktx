import { useMemo, useState } from 'react';
import {
  Search,
  Star,
  BookOpen,
  AlertTriangle,
  Play,
  ChevronRight,
  GraduationCap,
  CheckCircle2,
  ClipboardCheck,
  NotebookPen,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  FileText,
  UserSearch,
} from 'lucide-react';
import type { AppTab, BankChapter, BankQuestion, UserNote, UserState } from '../../types/bank';
import { HOME_STUDY_NOTES } from '../../data/studyNotes';
import {
  getDailyQuestions,
  getEffectiveStarredIds,
  getTodayAnsweredCount,
  getWeakQuestionIds,
  toBengaliDigits,
} from '../../lib/localStore';
import type { ChapterQuickStat } from './GroupTab';
import { QuestionCard } from './QuestionCard';

interface HomeTabProps {
  bookTitle: string;
  processedPages: number;
  totalPdfPages: number;
  questions: BankQuestion[];
  chapters: BankChapter[];
  state: UserState;
  chapterStatMap?: Map<string, ChapterQuickStat>;
  starredSet?: Set<string>;
  masteredSet?: Set<string>;
  difficultSet?: Set<string>;
  onNavigate: (tab: AppTab, opts?: { chapterId?: string; practiceMode?: string }) => void;
  onOpenSearch: (mode?: 'all' | 'writer') => void;
  onToggleStar: (id: string) => void;
  onToggleDifficult: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onAddNote: (note: UserNote) => void;
  onDeleteNote: (id: string) => void;
  onEdit: (q: BankQuestion) => void;
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onInspectTopic?: (q: BankQuestion) => void;
}

export function HomeTab({
  questions,
  chapters,
  state,
  chapterStatMap: propChapterStatMap,
  starredSet: propStarredSet,
  masteredSet: propMasteredSet,
  difficultSet: propDifficultSet,
  onNavigate,
  onOpenSearch,
  onToggleStar,
  onToggleDifficult,
  onToggleMastered,
  onAddNote,
  onDeleteNote,
  onEdit,
  onVerifyPdf,
  onInspectTopic,
}: HomeTabProps) {
  const [openNoteId, setOpenNoteId] = useState<string>(HOME_STUDY_NOTES[0]?.id || '');
  const [showAddNote, setShowAddNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const dailyQuestions = useMemo(() => getDailyQuestions(questions, 5), [questions]);
  const todayCount = useMemo(() => getTodayAnsweredCount(state), [state]);
  const goalPct = Math.min(100, Math.round((todayCount / state.dailyGoal) * 100));
  const weakIds = useMemo(() => getWeakQuestionIds(state.questionStats), [state.questionStats]);

  const fallbackStarred = useMemo(
    () => (propStarredSet ? null : getEffectiveStarredIds(questions, state)),
    [propStarredSet, questions, state],
  );
  const starredSet = propStarredSet ?? fallbackStarred!;

  const fallbackMastered = useMemo(
    () => (propMasteredSet ? null : new Set(state.masteredIds)),
    [propMasteredSet, state.masteredIds],
  );
  const masteredSet = propMasteredSet ?? fallbackMastered!;

  const fallbackDifficult = useMemo(
    () => (propDifficultSet ? null : new Set(state.difficultIds)),
    [propDifficultSet, state.difficultIds],
  );
  const difficultSet = propDifficultSet ?? fallbackDifficult!;

  const writersCount = useMemo(() => chapters.filter((c) => c.isWriter).length, [chapters]);
  const writtenCount = useMemo(
    () =>
      questions.filter(
        (q) => !q.isAiGenerated && (q.questionType === 'written' || q.options.length === 0),
      ).length,
    [questions],
  );
  const topWriters = useMemo(() => chapters.filter((c) => c.isWriter).slice(0, 6), [chapters]);

  const fallbackStatMap = useMemo(() => {
    if (propChapterStatMap) return null;
    const map = new Map<string, ChapterQuickStat>();
    const topIds = new Set(topWriters.map((c) => c.id));
    for (const q of questions) {
      if (!topIds.has(q.chapterId)) continue;
      let cur = map.get(q.chapterId);
      if (!cur) {
        cur = { total: 0, mastered: 0, starred: 0 };
        map.set(q.chapterId, cur);
      }
      cur.total += 1;
      if (masteredSet.has(q.id)) cur.mastered += 1;
      if (starredSet.has(q.id)) cur.starred += 1;
    }
    return map;
  }, [propChapterStatMap, questions, topWriters, masteredSet, starredSet]);
  const chapterStatMap = propChapterStatMap ?? fallbackStatMap!;

  const saveMyNote = () => {
    if (!noteTitle.trim() && !noteContent.trim()) return;
    onAddNote({
      id: `note_${Date.now()}`,
      title: noteTitle.trim() || 'আমার নোট',
      content: noteContent.trim(),
      updatedAt: new Date().toISOString(),
    });
    setNoteTitle('');
    setNoteContent('');
    setShowAddNote(false);
  };

  return (
    <div className="space-y-5">
      {/* Compact Hero Greeting + Daily Goal */}
      <section className="rounded-2xl bg-emerald-900 dark:bg-emerald-950 text-white p-5 border border-emerald-800 dark:border-emerald-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
              আজকের পড়াশোনা শুরু করুন
            </h1>
            <p className="text-xs text-emerald-100/80 mt-1 tabular-nums">
              {toBengaliDigits(questions.length)}টি প্রশ্ন · {toBengaliDigits(writersCount)} জন লেখক
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-2xl font-bold tabular-nums leading-none">
              {toBengaliDigits(todayCount)}/{toBengaliDigits(state.dailyGoal)}
            </div>
            <div className="text-[11px] text-emerald-200/80 mt-1">আজকের লক্ষ্য</div>
          </div>
        </div>

        <div className="mt-4 h-2 rounded-full bg-emerald-950/60 dark:bg-black/40 overflow-hidden">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${goalPct}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('practice', { practiceMode: 'random' })}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold text-sm px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-stone-950 shrink-0" />
            <span>অনুশীলন শুরু</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium text-sm px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span>মডেল টেস্ট</span>
          </button>
        </div>
      </section>

      {/* Quick Search + Author-Only Search Button */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenSearch('all')}
          className="flex-1 min-w-0 flex items-center gap-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3.5 py-3 text-left text-sm text-stone-500 dark:text-stone-400 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4 text-stone-400 shrink-0" />
          <span className="truncate">প্রশ্ন, সাহিত্যকর্ম বা সাল খুঁজুন…</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenSearch('writer')}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-3.5 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <UserSearch className="w-4 h-4 shrink-0" />
          <span>লেখক খুঁজুন</span>
        </button>
      </div>

      {/* 4 Compact Vocab-style Quick Action Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('practice', { practiceMode: 'starred' })}
          className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-amber-400 dark:hover:border-amber-600 transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center mb-2">
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <div className="text-xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {toBengaliDigits(starredSet.size)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">গুরুত্বপূর্ণ (২০২০+) ★</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('practice', { practiceMode: 'weak' })}
          className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-rose-400 dark:hover:border-rose-600 transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-2">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {toBengaliDigits(weakIds.length)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">দুর্বল প্রশ্ন</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('group')}
          className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-2">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {toBengaliDigits(chapters.length)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">লেখক ও অধ্যায়</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('progress')}
          className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center mb-2">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {toBengaliDigits(state.masteredIds.length)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">আয়ত্ত হয়েছে</div>
        </button>
      </section>

      {/* Dedicated PDF Written Exam Questions Card */}
      <button
        type="button"
        onClick={() => onNavigate('practice', { practiceMode: 'written' })}
        className="w-full rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-400 dark:hover:border-amber-600 p-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-serif font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100 leading-snug">
              PDF লিখিত পরীক্ষার প্রশ্নব্যাংক
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 truncate tabular-nums">
              মূল বইয়ের {toBengaliDigits(writtenCount)}টি লিখিত প্রশ্ন · উত্তর, ব্যাখ্যা ও PDF পৃষ্ঠা যাচাই
            </div>
          </div>
        </div>
        <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 shrink-0 whitespace-nowrap">
          <span>খুলুন</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </button>

      {/* Study Notes & Personal Notes on Home */}
      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <NotebookPen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>গুরুত্বপূর্ণ নোট ও স্মরণিকা</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowAddNote((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>নোট লিখুন</span>
          </button>
        </div>

        {/* Add personal note form */}
        {showAddNote && (
          <div className="rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-3 space-y-2">
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="নোটের শিরোনাম (যেমন: রবীন্দ্রনাথের কাব্যগ্রন্থ)"
              className="w-full rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-sm text-stone-900 dark:text-stone-100"
            />
            <textarea
              rows={3}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="আপনার সংক্ষিপ্ত নোট লিখুন..."
              className="w-full rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-sm text-stone-900 dark:text-stone-100"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddNote(false)}
                className="px-3 py-1 rounded-lg text-xs text-stone-600 dark:text-stone-400 cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={saveMyNote}
                className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-medium cursor-pointer"
              >
                সংরক্ষণ করুন
              </button>
            </div>
          </div>
        )}

        {/* Personal Saved Notes */}
        {state.userNotes.length > 0 && (
          <div className="space-y-2">
            {state.userNotes.map((n) => (
              <div
                key={n.id}
                className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 p-3 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {n.title}
                  </div>
                  <p className="text-xs text-stone-700 dark:text-stone-300 mt-1 whitespace-pre-line leading-relaxed">
                    {n.content}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(n.id)}
                  className="p-1 rounded-lg text-stone-400 hover:text-rose-600 shrink-0 cursor-pointer"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Book Quick-Revision Cheat Sheets */}
        <div className="divide-y divide-stone-100 dark:divide-stone-800 border-t border-stone-100 dark:border-stone-800">
          {HOME_STUDY_NOTES.map((note) => {
            const expanded = openNoteId === note.id;
            return (
              <div key={note.id} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenNoteId(expanded ? '' : note.id)}
                  className="w-full flex items-center justify-between gap-2 py-1 text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                      {note.title}
                    </span>
                    <span className="text-[11px] text-stone-400 dark:text-stone-500 ml-2">
                      {toBengaliDigits(note.items.length)}টি তথ্য
                    </span>
                  </div>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                  )}
                </button>
                {expanded && (
                  <ul className="mt-2 space-y-1.5 pl-1 pb-1">
                    {note.items.map((line, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-[13px] text-stone-700 dark:text-stone-300 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Top Writers & Chapters Preview */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>প্রধান লেখক ও অধ্যায়</span>
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('group')}
            className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
          >
            <span>সব দেখুন</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {topWriters.map((ch) => {
            const st = chapterStatMap.get(ch.id) || { total: ch.questionCount, mastered: 0, starred: 0 };
            const pct = ch.questionCount ? Math.round((st.mastered / ch.questionCount) * 100) : 0;
            const starredInCh = st.starred;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate('group', { chapterId: ch.id })}
                className="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 text-left hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-serif font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                    {ch.name}
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
                    {toBengaliDigits(ch.questionCount)} টি
                  </span>
                </div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 flex items-center gap-1.5">
                  <span>{ch.period}</span>
                  {starredInCh > 0 && (
                    <>
                      <span>·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-medium tabular-nums">
                        ★ {toBengaliDigits(starredInCh)}
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-2.5 h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's Important Questions */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
            আজকের নির্বাচিত গুরুত্বপূর্ণ প্রশ্ন
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('practice', { practiceMode: 'all' })}
            className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
          >
            <span>আরও অনুশীলন</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {dailyQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={toBengaliDigits(idx + 1)}
              isStarred={starredSet.has(q.id)}
              isDifficult={difficultSet.has(q.id)}
              isMastered={masteredSet.has(q.id)}
              stat={state.questionStats[q.id]}
              onToggleStar={onToggleStar}
              onToggleDifficult={onToggleDifficult}
              onToggleMastered={onToggleMastered}
              onEdit={onEdit}
              onVerifyPdf={onVerifyPdf}
              onOpenChapter={(chId) => onNavigate('group', { chapterId: chId })}
              onInspectTopic={onInspectTopic}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
