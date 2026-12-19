import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Home,
  BookOpen,
  Dumbbell,
  ClipboardCheck,
  BarChart3,
  Search,
  Moon,
  Sun,
  Settings,
} from 'lucide-react';
import rawBank from './data/questionBank.json';
import type {
  AppTab,
  BankQuestion,
  MockHistoryItem,
  QuestionBankData,
  UserNote,
  UserState,
} from './types/bank';
import {
  createDefaultUserState,
  isOptionCorrect,
  isQuestionStarred,
  loadUserState,
  mergeQuestionsWithState,
  saveUserState,
} from './lib/localStore';
import { OfflineBanner } from './components/vocab/PWAInstallButton';
import { HomeTab } from './components/vocab/HomeTab';
import { GroupTab } from './components/vocab/GroupTab';
import { PracticeTab, type PracticeMode } from './components/vocab/PracticeTab';
import { MockTab } from './components/vocab/MockTab';
import { ProgressTab } from './components/vocab/ProgressTab';
import { SearchOverlay } from './components/vocab/SearchOverlay';
import { SettingsPanel } from './components/vocab/SettingsPanel';
import { QuestionEditModal } from './components/vocab/QuestionEditModal';
import { PdfVerifyModal } from './components/vocab/PdfVerifyModal';

const BANK = rawBank as unknown as QuestionBankData;
const PDF_URL_P1 = `/assets/aistudio/${BANK.sourceFiles.part1}`;
const PDF_URL_P2 = `/assets/aistudio/${BANK.sourceFiles.part2}`;

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'group', label: 'GROUP', icon: BookOpen },
  { id: 'practice', label: 'PRACTICE', icon: Dumbbell },
  { id: 'mock', label: 'MOCK', icon: ClipboardCheck },
  { id: 'progress', label: 'PROGRESS', icon: BarChart3 },
];

export default function App() {
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [practiceConfig, setPracticeConfig] = useState<{
    mode: PracticeMode;
    chapterId: string | null;
    subtopic: string | null;
  }>({ mode: 'all', chapterId: null, subtopic: null });

  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<BankQuestion | null | undefined>(undefined);
  const [pdfModal, setPdfModal] = useState<{ page: number; part: 1 | 2 } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.theme]);

  useEffect(() => {
    saveUserState(state);
  }, [state]);

  const { questions, chapters } = useMemo(
    () => mergeQuestionsWithState(BANK, state),
    [state],
  );

  const qMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const handleToggleStar = useCallback(
    (id: string) => {
      setState((prev) => {
        const q = qMap.get(id);
        const currentlyStarred = q ? isQuestionStarred(q, prev) : prev.starredIds.includes(id);
        const studiedIds = prev.studiedIds.includes(id)
          ? prev.studiedIds
          : [id, ...prev.studiedIds];

        if (currentlyStarred) {
          return {
            ...prev,
            studiedIds,
            starredIds: prev.starredIds.filter((x) => x !== id),
            unstarredAutoIds:
              q?.isImportant && !prev.unstarredAutoIds.includes(id)
                ? [...prev.unstarredAutoIds, id]
                : prev.unstarredAutoIds,
          };
        }
        return {
          ...prev,
          studiedIds,
          starredIds: prev.starredIds.includes(id) ? prev.starredIds : [id, ...prev.starredIds],
          unstarredAutoIds: prev.unstarredAutoIds.filter((x) => x !== id),
        };
      });
    },
    [qMap],
  );

  const toggleId = useCallback((key: 'difficultIds' | 'masteredIds', id: string) => {
    setState((prev) => {
      const has = prev[key].includes(id);
      const nextList = has ? prev[key].filter((x) => x !== id) : [id, ...prev[key]];
      const studiedIds = prev.studiedIds.includes(id)
        ? prev.studiedIds
        : [id, ...prev.studiedIds];
      return { ...prev, [key]: nextList, studiedIds };
    });
  }, []);

  const handleToggleDifficult = useCallback((id: string) => toggleId('difficultIds', id), [toggleId]);
  const handleToggleMastered = useCallback((id: string) => toggleId('masteredIds', id), [toggleId]);

  const handleMarkStudied = useCallback((id: string) => {
    setState((prev) =>
      prev.studiedIds.includes(id) ? prev : { ...prev, studiedIds: [id, ...prev.studiedIds] },
    );
  }, []);

  const handleAddNote = useCallback((note: UserNote) => {
    setState((prev) => ({
      ...prev,
      userNotes: [note, ...prev.userNotes],
    }));
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      userNotes: prev.userNotes.filter((n) => n.id !== id),
    }));
  }, []);

  const handleRecordAnswer = useCallback(
    (questionId: string, selectedOption: string, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.questionStats[questionId] || {
          attempts: 0,
          correct: 0,
          incorrect: 0,
          lastAt: '',
          lastCorrect: false,
        };
        const now = new Date().toISOString();
        const updatedStat = {
          attempts: existing.attempts + 1,
          correct: existing.correct + (isCorrect ? 1 : 0),
          incorrect: existing.incorrect + (isCorrect ? 0 : 1),
          lastAt: now,
          lastCorrect: isCorrect,
        };
        const studiedIds = prev.studiedIds.includes(questionId)
          ? prev.studiedIds
          : [questionId, ...prev.studiedIds];
        const masteredIds =
          isCorrect && !prev.masteredIds.includes(questionId)
            ? [questionId, ...prev.masteredIds]
            : prev.masteredIds;
        return {
          ...prev,
          studiedIds,
          masteredIds,
          questionStats: { ...prev.questionStats, [questionId]: updatedStat },
          practiceHistory: [
            {
              id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              questionId,
              isCorrect,
              selectedOption,
              timestamp: now,
            },
            ...prev.practiceHistory,
          ].slice(0, 800),
        };
      });
    },
    [],
  );

  const handleSaveMockResult = useCallback(
    (result: MockHistoryItem) => {
      setState((prev) => {
        const stats = { ...prev.questionStats };
        const now = new Date().toISOString();
        for (const qId of result.questionIds) {
          const ans = result.answers[qId];
          if (!ans) continue;
          const q = qMap.get(qId);
          if (!q) continue;
          const isCorrect = isOptionCorrect(ans, q.correctAnswer);
          const cur = stats[qId] || {
            attempts: 0,
            correct: 0,
            incorrect: 0,
            lastAt: now,
            lastCorrect: isCorrect,
          };
          stats[qId] = {
            attempts: cur.attempts + 1,
            correct: cur.correct + (isCorrect ? 1 : 0),
            incorrect: cur.incorrect + (isCorrect ? 0 : 1),
            lastAt: now,
            lastCorrect: isCorrect,
          };
        }
        return {
          ...prev,
          questionStats: stats,
          mockHistory: [result, ...prev.mockHistory].slice(0, 100),
        };
      });
    },
    [qMap],
  );

  const handleSaveQuestion = useCallback((q: BankQuestion, isNew: boolean) => {
    setState((prev) => {
      if (isNew || q.isCustom) {
        const exists = prev.customQuestions.some((item) => item.id === q.id);
        return {
          ...prev,
          customQuestions: exists
            ? prev.customQuestions.map((item) => (item.id === q.id ? q : item))
            : [q, ...prev.customQuestions],
        };
      }
      return {
        ...prev,
        questionEdits: { ...prev.questionEdits, [q.id]: q },
      };
    });
  }, []);

  const handleOpenPdfVerify = useCallback((page: number, part: 1 | 2 = 1) => {
    setPdfModal({ page, part });
  }, []);

  const handleNavigate = useCallback(
    (tab: AppTab, opts?: { chapterId?: string; practiceMode?: string; subtopic?: string }) => {
      setActiveTab(tab);
      if (tab === 'group') {
        setSelectedChapterId(opts?.chapterId || null);
      }
      if (tab === 'practice') {
        setPracticeConfig({
          mode: (opts?.practiceMode as PracticeMode) || 'all',
          chapterId: opts?.chapterId || null,
          subtopic: opts?.subtopic || null,
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const handleResetProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultUserState(),
      theme: prev.theme,
      dailyGoal: prev.dailyGoal,
      negativeMarking: prev.negativeMarking,
      questionEdits: prev.questionEdits,
      customQuestions: prev.customQuestions,
      userNotes: prev.userNotes,
    }));
  }, []);

  return (
    <div className="min-h-screen bg-stone-100/80 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col">
      {/* Compact Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur border-b border-stone-200 dark:border-stone-800">
        <OfflineBanner />
        <div className="max-w-5xl mx-auto h-14 px-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <img src="/icon.svg" alt="বর্ণসাথী" className="w-8 h-8 rounded-lg shrink-0" />
            <div className="text-left leading-none">
              <div className="font-serif font-bold text-base text-emerald-900 dark:text-emerald-400">
                বর্ণসাথী
              </div>
              <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 hidden sm:block">
                বাংলা সাহিত্য প্রশ্নব্যাংক
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              {state.theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Settings"
              className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-4 pb-24 md:pb-8">
        {activeTab === 'home' && (
          <HomeTab
            bookTitle={BANK.bookTitle}
            processedPages={BANK.processedPdfPages}
            totalPdfPages={BANK.totalPdfPages}
            questions={questions}
            chapters={chapters}
            state={state}
            onNavigate={handleNavigate}
            onOpenSearch={() => setSearchOpen(true)}
            onToggleStar={handleToggleStar}
            onToggleDifficult={handleToggleDifficult}
            onToggleMastered={handleToggleMastered}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onEdit={(q) => setEditingQuestion(q)}
            onVerifyPdf={handleOpenPdfVerify}
          />
        )}

        {activeTab === 'group' && (
          <GroupTab
            questions={questions}
            chapters={chapters}
            state={state}
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            onToggleStar={handleToggleStar}
            onToggleDifficult={handleToggleDifficult}
            onToggleMastered={handleToggleMastered}
            onMarkStudied={handleMarkStudied}
            onEdit={(q) => setEditingQuestion(q)}
            onVerifyPdf={handleOpenPdfVerify}
            onStartChapterPractice={(chId, sub) =>
              handleNavigate('practice', {
                practiceMode: 'all',
                chapterId: chId,
                subtopic: sub,
              })
            }
          />
        )}

        {activeTab === 'practice' && (
          <PracticeTab
            questions={questions}
            chapters={chapters}
            state={state}
            initialMode={practiceConfig.mode}
            initialChapterId={practiceConfig.chapterId}
            initialSubtopic={practiceConfig.subtopic}
            onRecordAnswer={handleRecordAnswer}
            onToggleStar={handleToggleStar}
            onToggleDifficult={handleToggleDifficult}
            onToggleMastered={handleToggleMastered}
            onEdit={(q) => setEditingQuestion(q)}
            onVerifyPdf={handleOpenPdfVerify}
            onOpenChapter={(chId) => handleNavigate('group', { chapterId: chId })}
          />
        )}

        {activeTab === 'mock' && (
          <MockTab
            questions={questions}
            chapters={chapters}
            state={state}
            onSaveMockResult={handleSaveMockResult}
            onToggleStar={handleToggleStar}
            onToggleDifficult={handleToggleDifficult}
            onToggleMastered={handleToggleMastered}
            onVerifyPdf={handleOpenPdfVerify}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressTab
            questions={questions}
            chapters={chapters}
            state={state}
            onNavigate={handleNavigate}
            onToggleStar={handleToggleStar}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur border-t border-stone-200 dark:border-stone-800 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-15">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[9.5px] font-semibold tracking-wider leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Overlays & Modals */}
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        questions={questions}
        state={state}
        onToggleStar={handleToggleStar}
        onToggleDifficult={handleToggleDifficult}
        onToggleMastered={handleToggleMastered}
        onEdit={(q) => setEditingQuestion(q)}
        onVerifyPdf={handleOpenPdfVerify}
        onOpenChapter={(chId) => handleNavigate('group', { chapterId: chId })}
      />

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        bookTitle={BANK.bookTitle}
        totalQuestions={questions.length}
        totalWriters={chapters.filter((c) => c.isWriter).length}
        processedPages={BANK.processedPdfPages}
        totalPdfPages={BANK.totalPdfPages}
        state={state}
        onUpdateState={(patch) => setState((prev) => ({ ...prev, ...patch }))}
        onRestoreState={(next) => setState(next)}
        onResetProgress={handleResetProgress}
        onAddQuestion={() => setEditingQuestion(null)}
        onOpenPdfVerify={(p) => handleOpenPdfVerify(p, 1)}
      />

      {editingQuestion !== undefined && (
        <QuestionEditModal
          question={editingQuestion}
          chapters={chapters}
          onClose={() => setEditingQuestion(undefined)}
          onSave={handleSaveQuestion}
        />
      )}

      <PdfVerifyModal
        pageNumber={pdfModal?.page ?? null}
        totalPages={pdfModal?.part === 2 ? 85 : 80}
        pdfUrl={pdfModal?.part === 2 ? PDF_URL_P2 : PDF_URL_P1}
        onChangePage={(p) =>
          setPdfModal((prev) => (prev ? { ...prev, page: p } : { page: p, part: 1 }))
        }
        onClose={() => setPdfModal(null)}
      />
    </div>
  );
}
