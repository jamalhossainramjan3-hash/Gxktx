export type ToeflView =
  | 'dashboard'
  | 'study'
  | 'lesson_detail'
  | 'practice'
  | 'mock_exam'
  | 'wrong_revision'
  | 'bookmarks'
  | 'flashcards'
  | 'progress'
  | 'qbank_audit'
  | 'generator'
  | 'settings';

export type ToeflDifficulty = 'Easy' | 'Medium' | 'Hard';

export type ToeflQuestionFormat =
  | 'Structure'
  | 'Written Expression'
  | 'Sentence Completion'
  | 'Error Identification'
  | 'Sentence Correction'
  | 'Sentence Improvement'
  | 'Word Substitution'
  | 'Multiple Blanks'
  | 'Sentence Combination'
  | 'Sentence Transformation';

export type ToeflLegacyCategory =
  | 'Sentence completion'
  | 'Find the error'
  | 'Select the sentence'
  | 'Sentence parts'
  | 'Gap fill';

export type ToeflCategory = ToeflQuestionFormat | ToeflLegacyCategory;

export const TOEFL_QUESTION_FORMATS: readonly ToeflQuestionFormat[] = [
  'Structure',
  'Written Expression',
  'Sentence Completion',
  'Error Identification',
  'Sentence Correction',
  'Sentence Improvement',
  'Word Substitution',
  'Multiple Blanks',
  'Sentence Combination',
  'Sentence Transformation',
] as const;

export interface ToeflSubLesson {
  id: string;
  code: string; // e.g., "3.1", "4.2"
  lessonId: string;
  lessonNumber: number;
  title: string;
  legacySubtopic: string;
  summary: string;
  rules: string[];
  examTechniques: string[];
  tricks: string[];
  patternsKeywords: string[];
  commonTraps: string[];
  examples: Array<{
    text: string;
    correctSentence?: string;
    incorrectSentence?: string;
    note?: string;
  }>;
  revisionSummary: string;
}

export interface ToeflLesson {
  id: string;
  n: string; // "3".."20"
  lessonNumber: number;
  t: string;
  pg: string;
  tp: string;
  overviewSummary: string;
  overviewTrick: string;
  overviewExamTechnique: string;
  subLessons: ToeflSubLesson[];
}

export interface ToeflQuestion {
  id: string;
  lessonId: string;
  lessonNumber: number;
  subLessonId: string;
  subLessonCode: string;
  subtopic: string;
  prompt: string;
  weMarkup?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  difficulty: ToeflDifficulty;
  category: ToeflCategory;
  correctSentence: string;
  explanation: string;
  ruleTested?: string;
  exampleNote?: string;
  examStyle?: 'TOEFL' | 'Competitive Exam';
  fixedOrder?: boolean;
  isMiniTest?: boolean;
  miniTestId?: 'mt1' | 'mt2';
  sourceLessonId?: string;
}

export interface ToeflMiniTest {
  id: 'mt1' | 'mt2';
  title: string;
  subtitle: string;
  lessonRangeLabel: string;
  durationMinutes: number;
  questions: ToeflQuestion[];
}

/** Per-question persisted progress (backward-compatible with tg-v3 `a[id]`) */
export interface ToeflQuestionStat {
  /** Total attempts */
  n: number;
  /** Total correct */
  c: number;
  /** Current consecutive correct streak */
  s: number;
  /** Leitner box 1..5 -> [0, 1, 3, 7, 14] days */
  b: 1 | 2 | 3 | 4 | 5;
  /** Due timestamp in ms (0 = immediate) */
  d: number;
  /** Weak flag (1 = active weak/wrong, 0 = resolved) */
  w: 0 | 1;
  /** Reset-to-box-1 count */
  rb: number;
  /** Category label */
  t?: string;
  /** Extended fields (preserved safely in tg-v3) */
  la?: number | null; // last selected option index
  laAt?: number; // last attempt timestamp ms
  lw?: number; // last wrong timestamp ms
  wc?: number; // cumulative wrong count
  em?: 0 | 1; // ever mastered (reached box >= 4 or graduated from wrong queue)
}

export interface ToeflPracticeHistoryItem {
  d: number; // timestamp ms
  n: number; // total answered
  c: number; // total correct
  t?: string; // label
}

export interface ToeflMockReviewItem {
  id: string;
  prompt: string;
  weMarkup?: string;
  options: string[];
  sel: number | null;
  ans: number;
  ok: boolean;
  skipped: boolean;
  flagged: boolean;
  lessonId: string;
  subLessonCode: string;
  subtopic: string;
  difficulty: ToeflDifficulty;
  correctSentence: string;
  explanation: string;
}

export interface ToeflMockAttempt {
  id: string;
  d: number; // completed timestamp ms
  t: string; // exam title
  n: number; // total questions
  c: number; // correct
  w: number; // wrong (never includes unanswered!)
  sk: number; // skipped / unanswered
  sec: number; // elapsed seconds
  durMin: number; // configured duration minutes
  posMark: number;
  negMark: number;
  netMarks: number;
  maxMarks: number;
  acc: number; // accuracy % on attempted
  lessonIds: string[];
  rev: ToeflMockReviewItem[];
}

export interface ToeflDailyActivity {
  n: number; // attempted
  c: number; // correct
  ex?: number; // mock exams completed
}

export interface ToeflSettings {
  defaultPracticeCount: number;
  defaultMockCount: number;
  defaultMockDurationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  shuffleQuestions: boolean;
  soundEnabled: boolean;
}

export interface ToeflPersistedState {
  v: number;
  a: Record<string, ToeflQuestionStat>;
  h: ToeflPracticeHistoryItem[];
  ex: ToeflMockAttempt[];
  wr: Record<string, number>; // wrong queue timestamp by questionId
  bm: Record<string, 1>; // bookmarked questionIds and subLessonIds
  nt: Record<string, string>; // personal notes keyed by subLessonId or lessonId
  act: Record<string, ToeflDailyActivity>; // YYYY-MM-DD -> stats
  dk: 0 | 1; // legacy dark toggle compatibility
  rv: { n: number; c: number };
  pr: { n: number; c: number };
  cfg: ToeflSettings;
}

export interface ToeflPracticePreset {
  lessonId?: string | 'all';
  subLessonId?: string | 'all';
  subLessonIds?: string[];
  categories?: ToeflQuestionFormat[];
  difficulty?: ToeflDifficulty | 'All';
  scope?: 'all' | 'unseen' | 'wrong' | 'bookmarked' | 'due';
  count?: number | 'all';
  shuffle?: boolean;
  questionIds?: string[];
  title?: string;
}

export interface ToeflMockPreset {
  mode?: 'mini1' | 'mini2' | 'full' | 'custom';
  lessonIds?: string[];
  subLessonIds?: string[];
  categories?: ToeflQuestionFormat[];
  questionCount?: number;
  durationMinutes?: number;
  difficulty?: ToeflDifficulty | 'Mixed';
  title?: string;
  autoStart?: boolean;
}

export interface ToeflSubLessonMasteryRow {
  subLessonId: string;
  code: string;
  title: string;
  lessonId: string;
  lessonNumber: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  wrongActiveCount: number;
  masteredCount: number;
  accuracyPercent: number | null;
  masteryPercent: number;
}

export interface ToeflLessonMasteryRow {
  lessonId: string;
  lessonNumber: number;
  title: string;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  wrongActiveCount: number;
  masteredCount: number;
  accuracyPercent: number | null;
  masteryPercent: number;
  subLessons: ToeflSubLessonMasteryRow[];
}

export interface ToeflAnalyticsSnapshot {
  totalQuestions: number;
  lessonQuestionCount: number;
  miniTestQuestionCount: number;
  attemptedUniqueCount: number;
  unseenCount: number;
  totalAttempts: number;
  totalCorrect: number;
  totalWrong: number;
  overallAccuracy: number | null;
  practiceAttempts: number;
  practiceCorrect: number;
  practiceAccuracy: number | null;
  mockAttempts: number;
  mockCorrect: number;
  mockAccuracy: number | null;
  activeWrongCount: number;
  dueRevisionCount: number;
  previouslyMasteredCount: number;
  bookmarkedQuestionsCount: number;
  bookmarkedLessonsCount: number;
  streakDays: number;
  todayAttempted: number;
  todayCorrect: number;
  lessonRows: ToeflLessonMasteryRow[];
  weakestSubLessons: ToeflSubLessonMasteryRow[];
  recentDailyActivity: Array<{ date: string; n: number; c: number; acc: number }>;
  recentMocks: ToeflMockAttempt[];
}

export interface ToeflAuditSummary {
  totalQuestions: number;
  lessonQuestionsCount: number;
  miniTest1Count: number;
  miniTest2Count: number;
  lessonCount: number;
  subLessonCount: number;
  difficultyCounts: Record<ToeflDifficulty, number>;
  duplicatePromptsCount: number;
  missingExplanationCount: number;
  missingAnswerCount: number;
  missingCorrectSentenceCount: number;
  subLessonsBelowTarget: Array<{
    code: string;
    title: string;
    total: number;
    easy: number;
    medium: number;
    hard: number;
  }>;
  perLessonCounts: Array<{
    lessonNumber: number;
    title: string;
    total: number;
    easy: number;
    medium: number;
    hard: number;
    subCount: number;
  }>;
}
