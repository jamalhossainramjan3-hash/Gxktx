export type ToeflFormat = 'structure' | 'written_expression';

export type ToeflDifficulty = 'easy' | 'medium' | 'hard';

export type ToeflOptionKey = 'A' | 'B' | 'C' | 'D';

export type ToeflTab = 'home' | 'study' | 'practice' | 'mock' | 'progress' | 'engine';

export type ToeflUnitId =
  | 'lesson-3'
  | 'lesson-4'
  | 'lesson-5'
  | 'lesson-6'
  | 'lesson-7'
  | 'lesson-8'
  | 'lesson-9'
  | 'lesson-10'
  | 'lesson-11'
  | 'lesson-12'
  | 'lesson-13'
  | 'lesson-14'
  | 'mini-test-1'
  | 'lesson-15'
  | 'lesson-16'
  | 'lesson-17'
  | 'lesson-18'
  | 'lesson-19'
  | 'lesson-20'
  | 'mini-test-2';

export interface ToeflQuestion {
  /** Permanent unique ID (e.g. "tq_l06_001" or "tq_gen_...") */
  id: string;
  /** Unit ID matching Cliffs TOEFL Lessons 3–20 or Mini-Test 1–2 */
  chapterId: ToeflUnitId;
  /** Human-readable chapter title */
  chapterName: string;
  /** Specific subtopic from Cliffs TOEFL */
  subtopic: string;
  /** Part A ("structure") or Part B ("written_expression") */
  format: ToeflFormat;
  /** Difficulty level */
  difficulty: ToeflDifficulty;
  /** Cliffs TOEFL book page reference (e.g. "pp. 68–77") */
  bookRef: string;
  /**
   * Question statement.
   * - For "structure": uses "________" for the blank.
   * - For "written_expression": uses [[A:...]], [[B:...]], [[C:...]], [[D:...]]
   *   around the four underlined phrases.
   */
  statement: string;
  /** Four options A, B, C, D */
  options: Record<ToeflOptionKey, string>;
  /** Single unambiguous correct answer key */
  correctAnswer: ToeflOptionKey;
  /** For written_expression: what the incorrect underlined part should be changed to */
  correction?: string;
  /** Clear explanation of why the correct answer is right */
  explanationCorrect: string;
  /** Explanation of why each of the other 3 options is wrong (Part A) or correct as written (Part B) */
  explanationIncorrect: Partial<Record<ToeflOptionKey, string>>;
  /** Relevant Cliffs TOEFL grammar rule or formula */
  grammarRule: string;
  /** Normalized structural template fingerprint for clone detection */
  fingerprint: string;
  /** Normalized exact sentence hash */
  normalizedHash: string;
  /** Duplicate & book-originality check outcome */
  duplicateCheckStatus: 'passed' | 'flagged';
  /** Validation status — only "approved" questions belong in the permanent DB */
  validationStatus: 'approved';
  /** Source origin */
  source: 'curated_original' | 'gemini_validated';
  /** ISO timestamp when validation passed */
  validatedAt: string;
}

export interface ToeflSubtopicSpec {
  name: string;
  formula: string;
  errorPatterns: string[];
  targetCount: number;
}

export interface ToeflLessonSpec {
  id: ToeflUnitId;
  order: number;
  label: string;
  title: string;
  group: 'Items 3–14' | 'Mini-Test 1' | 'Items 15–20' | 'Mini-Test 2';
  bookRef: string;
  targetCount: number;
  allowedFormats: ToeflFormat[];
  summary: string;
  keyFormulas: string[];
  distractorPatterns: string[];
  subtopics: ToeflSubtopicSpec[];
}

export interface ToeflRejectedLogItem {
  id: string;
  timestamp: string;
  chapterId: ToeflUnitId;
  stage: 'deterministic' | 'duplicate' | 'book_similarity' | 'validator';
  statementPreview: string;
  reason: string;
}

export interface ToeflGenerationLogEntry {
  id: string;
  timestamp: string;
  chapterId: ToeflUnitId;
  subtopic: string;
  format: ToeflFormat;
  difficulty: ToeflDifficulty;
  requested: number;
  generated: number;
  approved: number;
  rejected: number;
  duplicatesCaught: number;
  note?: string;
}

export interface ToeflDbStats {
  totalApproved: number;
  targetTotal: number;
  byChapter: Record<string, number>;
  byFormat: Record<ToeflFormat, number>;
  byDifficulty: Record<ToeflDifficulty, number>;
  byAnswerKey: Record<ToeflOptionKey, number>;
  bySource: Record<'curated_original' | 'gemini_validated', number>;
  totalRejectedLogged: number;
  totalDuplicatesBlocked: number;
}

export interface ToeflDatabase {
  version: number;
  bookReference: string;
  scope: string;
  targetTotal: number;
  updatedAt: string;
  questions: ToeflQuestion[];
  generationLog: ToeflGenerationLogEntry[];
  rejectedLog: ToeflRejectedLogItem[];
  stats: ToeflDbStats;
}

export interface ToeflQuestionStat {
  attempts: number;
  correct: number;
  incorrect: number;
  lastAt: string;
  lastCorrect: boolean;
}

export interface ToeflMockAttempt {
  id: string;
  presetName: string;
  date: string;
  durationSec: number;
  timeLimitSec: number;
  questionIds: string[];
  answers: Record<string, ToeflOptionKey>;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  accuracy: number;
  chapterFilter?: ToeflUnitId | 'all';
}

export interface ToeflUserState {
  starredIds: string[];
  difficultIds: string[];
  masteredIds: string[];
  studiedIds: string[];
  questionStats: Record<string, ToeflQuestionStat>;
  mockHistory: ToeflMockAttempt[];
  dailyGoal: number;
  todayCount: number;
  todayDate: string;
  offlineDownloadedAt: string | null;
  offlineCachedCount: number;
}

export interface ToeflGenerateRequest {
  chapterId: ToeflUnitId;
  subtopic?: string;
  format?: ToeflFormat | 'mixed';
  difficulty?: ToeflDifficulty | 'mixed';
  count?: number;
}

export interface ToeflGenerateResponse {
  approved: ToeflQuestion[];
  rejected: ToeflRejectedLogItem[];
  entry: ToeflGenerationLogEntry;
  stats: ToeflDbStats;
}
