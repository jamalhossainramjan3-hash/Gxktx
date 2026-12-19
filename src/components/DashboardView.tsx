import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CopyCheck,
  FileSearch,
  Play,
  Plus,
  Search,
  Upload,
} from 'lucide-react';
import type {
  AppView,
  BookSource,
  ChapterRecord,
  DashboardStats,
  QuestionRecord,
} from '../types.ts';

interface DashboardViewProps {
  activeBook: BookSource | null;
  stats: DashboardStats;
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  isOcrRunning: boolean;
  ocrStatusText: string;
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: string) => void;
  onStartPracticeChapter: (chapterId: string) => void;
  onGlobalSearch: (query: string) => void;
  onOpenAddQuestion: () => void;
  onOpenVerifyPage: (pageNumber: number) => void;
}

export function DashboardView({
  activeBook,
  stats,
  chapters,
  questions,
  isOcrRunning,
  ocrStatusText,
  onNavigate,
  onOpenChapter,
  onStartPracticeChapter,
  onGlobalSearch,
  onOpenAddQuestion,
  onOpenVerifyPage,
}: DashboardViewProps) {
  const [searchInput, setSearchInput] = useState('');
  const [chapterTab, setChapterTab] = useState<'all' | 'writers' | 'general'>('all');

  const progressPercent =
    stats.totalPdfPages > 0
      ? Math.min(
          100,
          Math.round(
            ((stats.pagesProcessed + stats.pagesFlagged) / stats.totalPdfPages) * 100,
          ),
        )
      : 0;

  const chapterSummaries = useMemo(() => {
    const counts = new Map<
      string,
      { total: number; mcq: number; written: number; verified: number; missingAns: number }
    >();
    for (const q of questions) {
      const curr = counts.get(q.chapterId) || {
        total: 0,
        mcq: 0,
        written: 0,
        verified: 0,
        missingAns: 0,
      };
      curr.total += 1;
      if (q.questionType === 'mcq') curr.mcq += 1;
      else curr.written += 1;
      if (q.verified) curr.verified += 1;
      if (!q.correctAnswer?.trim()) curr.missingAns += 1;
      counts.set(q.chapterId, curr);
    }

    return chapters
      .filter((ch) => {
        if (chapterTab === 'writers') return ch.isWriterChapter;
        if (chapterTab === 'general') return !ch.isWriterChapter;
        return true;
      })
      .map((ch) => ({
        chapter: ch,
        ...(counts.get(ch.id) || { total: 0, mcq: 0, written: 0, verified: 0, missingAns: 0 }),
      }))
      .sort((a, b) => b.total - a.total || a.chapter.name.localeCompare(b.chapter.name, 'bn'));
  }, [chapters, questions, chapterTab]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGlobalSearch(searchInput.trim());
  };

  return (
    <div className="space-y-8">
      {/* Hero / Active Book Progress Banner */}
      <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            সক্রিয় বই · {activeBook ? activeBook.fileName : 'কোনো PDF যুক্ত করা হয়নি'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            {activeBook ? activeBook.title : 'বাংলা বই OCR ও প্রশ্নব্যাংক স্টাডি আর্কাইভ'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            মূল বইয়ের বাংলা বানান ও ব্যাখ্যা হুবহু সংরক্ষণ করে স্বয়ংক্রিয় লেখকভিত্তিক অধ্যায়,
            ডুপ্লিকেট যাচাই এবং প্রতিযোগিতামূলক পরীক্ষার প্রস্তুতি।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 px-4 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>{stats.pagesProcessed > 0 ? 'OCR চালিয়ে যান' : 'PDF OCR শুরু করুন'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddQuestion}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন প্রশ্ন</span>
          </button>
        </div>
      </section>

      {/* Search bar */}
      <form onSubmit={handleSearchSubmit} className="relative max-w-2xl">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="লেখক, প্রশ্ন, উত্তর, সাহিত্যকর্ম বা কীওয়ার্ড খুঁজুন (বাংলা ও ইংরেজি)..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-10 pr-24 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5C6E]/30 focus:border-[#0F5C6E] dark:focus:border-teal-400"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          খুঁজুন
        </button>
      </form>

      {/* Core KPI Grid (Single-level elevation, tabular numerals) */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <StatTile
          label="মোট PDF পৃষ্ঠা"
          value={stats.totalPdfPages}
          sub={
            stats.pagesPending > 0
              ? `বাকি ${stats.pagesPending} পৃষ্ঠা`
              : stats.totalPdfPages > 0
                ? 'সকল পৃষ্ঠা সম্পন্ন'
                : 'PDF যুক্ত করুন'
          }
        />
        <StatTile
          label="সফলভাবে প্রসেসকৃত"
          value={stats.pagesProcessed}
          sub={`${progressPercent}% সম্পন্ন`}
          accent="teal"
        />
        <StatTile
          label="সংগৃহীত মোট প্রশ্ন"
          value={stats.totalQuestions}
          sub={`MCQ ${stats.mcqCount} · লিখিত ${stats.writtenCount}`}
        />
        <StatTile
          label="শনাক্তকৃত লেখক"
          value={stats.totalWriters}
          sub={`মোট অধ্যায় ${stats.totalChapters}`}
        />
        <StatTile
          label="যাচাইয়ের অপেক্ষায়"
          value={stats.awaitingVerification}
          sub="ম্যানুয়াল রিভিউ প্রয়োজন"
          accent={stats.awaitingVerification > 0 ? 'amber' : 'none'}
          onClick={() => onNavigate('chapters')}
        />
        <StatTile
          label="উত্তর বা ব্যাখ্যা নেই"
          value={stats.missingAnswers + stats.missingExplanations}
          sub={`উত্তরহীন ${stats.missingAnswers} · ব্যাখ্যাহীন ${stats.missingExplanations}`}
          accent={stats.missingAnswers > 0 ? 'crimson' : 'none'}
          onClick={() => onNavigate('chapters')}
        />
        <StatTile
          label="সম্ভাব্য ডুপ্লিকেট"
          value={stats.pendingDuplicates}
          sub="রিভিউ ও মার্জের জন্য"
          accent={stats.pendingDuplicates > 0 ? 'amber' : 'none'}
          onClick={() => onNavigate('duplicates')}
        />
        <StatTile
          label="ফ্ল্যাগকৃত / ব্যর্থ পৃষ্ঠা"
          value={stats.pagesFlagged + stats.pagesFailed}
          sub={`ফ্ল্যাগ ${stats.pagesFlagged} · ব্যর্থ ${stats.pagesFailed}`}
          accent={stats.pagesFlagged + stats.pagesFailed > 0 ? 'crimson' : 'none'}
          onClick={() => onNavigate('upload')}
        />
      </section>

      {/* Live / Persistent OCR Progress Strip */}
      {activeBook && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                বইয়ের OCR অগ্রগতি
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isOcrRunning && ocrStatusText
                  ? ocrStatusText
                  : `পৃষ্ঠা ${stats.pagesProcessed} / ${stats.totalPdfPages} প্রসেস হয়েছে · সর্বশেষ সংরক্ষিত পৃষ্ঠা: ${activeBook.lastProcessedPage || 0}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-num text-sm font-semibold text-[#0F5C6E] dark:text-teal-400">
                {progressPercent}%
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenVerifyPage(Math.max(1, activeBook.lastProcessedPage || 1))
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#0F5C6E] dark:hover:text-teal-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileSearch className="w-3.5 h-3.5" />
                <span>পৃষ্ঠা যাচাই</span>
              </button>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-[#0F5C6E] dark:bg-teal-500 transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {stats.pendingDuplicates > 0 && (
            <div className="pt-1 flex items-center justify-between gap-3 text-xs text-amber-800 dark:text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {stats.pendingDuplicates}টি সম্ভাব্য ডুপ্লিকেট প্রশ্ন পাওয়া গেছে। কোনো প্রশ্ন
                  স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়নি।
                </span>
              </span>
              <button
                type="button"
                onClick={() => onNavigate('duplicates')}
                className="inline-flex items-center gap-1 font-medium underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CopyCheck className="w-3.5 h-3.5" />
                <span>পর্যালোচনা করুন</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* Writer & Chapter List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              লেখক ও অধ্যায়সমূহ
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              OCR থেকে স্বয়ংক্রিয়ভাবে শনাক্তকৃত সকল লেখক এবং সাধারণ সাহিত্যের অধ্যায়
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start sm:self-auto">
            {(
              [
                { id: 'all', label: `সকল (${chapters.length})` },
                { id: 'writers', label: `লেখক (${stats.totalWriters})` },
                {
                  id: 'general',
                  label: `সাধারণ (${Math.max(0, chapters.length - stats.totalWriters)})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setChapterTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chapterTab === tab.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {chapterSummaries.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              এখনো কোনো লেখক অধ্যায় তৈরি হয়নি
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              &ldquo;PDF আপলোড ও OCR&rdquo; পেজ থেকে বই স্ক্যান শুরু করুন — AI স্বয়ংক্রিয়ভাবে
              প্রতিটি লেখককে শনাক্ত করে আলাদা অধ্যায় তৈরি করবে।
            </p>
            <button
              type="button"
              onClick={() => onNavigate('upload')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-4 py-2 text-xs font-medium text-white cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>OCR শুরু করুন</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {chapterSummaries.map(({ chapter, total, mcq, written, verified, missingAns }) => (
              <article
                key={chapter.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <span>{chapter.isWriterChapter ? 'লেখক অধ্যায়' : 'সাধারণ অধ্যায়'}</span>
                    {chapter.period && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.period}</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="text-left font-display text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-[#0F5C6E] dark:hover:text-teal-400 transition-colors cursor-pointer"
                  >
                    {chapter.name}
                  </button>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>মোট {total}টি প্রশ্ন</span>
                    <span aria-hidden="true">·</span>
                    <span>MCQ {mcq}</span>
                    {written > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>লিখিত {written}</span>
                      </>
                    )}
                    {verified > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" />
                          যাচাইকৃত {verified}
                        </span>
                      </>
                    )}
                    {missingAns > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-700 dark:text-amber-400">
                          উত্তরহীন {missingAns}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#0F5C6E] dark:hover:text-teal-400 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>প্রশ্ন দেখুন</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {total > 0 && (
                    <button
                      type="button"
                      onClick={() => onStartPracticeChapter(chapter.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3 h-3" />
                      <span>অনুশীলন</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Quick Study Actions */}
      {stats.totalQuestions > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              দ্রুত প্রস্তুতি ও মডেল টেস্ট
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              গুরুত্বপূর্ণ {stats.importantCount} · কঠিন {stats.difficultCount} · পূর্বে ভুল উত্তর{' '}
              {stats.incorrectPracticeCount}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              প্র্যাকটিস মোড
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mocktest')}
              className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-3.5 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              নতুন মক টেস্ট
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function StatTile({
  label,
  value,
  sub,
  accent = 'none',
  onClick,
}: {
  label: string;
  value: number;
  sub: string;
  accent?: 'none' | 'teal' | 'amber' | 'crimson';
  onClick?: () => void;
}) {
  const valueClass =
    accent === 'teal'
      ? 'text-[#0F5C6E] dark:text-teal-400'
      : accent === 'amber'
        ? 'text-amber-700 dark:text-amber-400'
        : accent === 'crimson'
          ? 'text-rose-700 dark:text-rose-400'
          : 'text-slate-900 dark:text-slate-100';

  const inner = (
    <>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`font-mono-num text-2xl font-semibold mt-1 ${valueClass}`}>{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">{sub}</div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
      >
        {inner}
      </button>
    );
  }
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      {inner}
    </div>
  );
}
