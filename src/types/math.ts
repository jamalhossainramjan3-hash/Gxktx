export type SubjectModule = 'hub' | 'vocab' | 'math' | 'toefl' | 'bangla';

export type MathView =
  | 'dashboard'
  | 'qbank'
  | 'chapters'
  | 'practice'
  | 'mock_exam'
  | 'wrong_questions'
  | 'important'
  | 'additional_practice'
  | 'ai_generator'
  | 'progress'
  | 'settings';

export type MathCollection = 'main' | 'practice' | 'generated';

export type MathSource = 'pdf_main' | 'pdf_practice' | 'ai_generated';

export type MathDifficulty = 'easy' | 'medium' | 'hard';

export type MathChapter =
  | 'Number System'
  | 'H.C.F and L.C.M'
  | 'Algebraic Expression'
  | 'Equation'
  | 'Sequence and Series'
  | 'Function and Set'
  | 'Exponential and Logarithm'
  | 'Inequality'
  | 'Average'
  | 'Problems on Numbers'
  | 'Problems on Ages'
  | 'Percentage'
  | 'Ratio and Proportion'
  | 'Partnership'
  | 'Time and Work'
  | 'Pipes & Cisterns'
  | 'Time, Speed and Distance'
  | 'Boats and Streams'
  | 'Problem on Trains'
  | 'Mixture'
  | 'Simple Interest'
  | 'Compound Interest'
  | 'Profit-Loss';

export const MATH_CHAPTERS: ReadonlyArray<{
  id: MathChapter;
  chapterNumber: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'Number System',
    chapterNumber: 'Chapter 1',
    shortLabel: 'Number System',
    description:
      'Complete Number System chapter (Book Chapter 1, pp. 464–487): 125 main exam questions and 92 practice questions.',
  },
  {
    id: 'H.C.F and L.C.M',
    chapterNumber: 'Chapter 2',
    shortLabel: 'H.C.F and L.C.M',
    description:
      'Complete H.C.F and L.C.M chapter (Book Chapter 2, pp. 488–493): 32 main exam questions and 2 practice questions.',
  },
  {
    id: 'Algebraic Expression',
    chapterNumber: 'Chapter 3',
    shortLabel: 'Algebraic Expression',
    description:
      'Complete Algebraic Expression chapter (Book Chapter 3, pp. 494–501): 56 main exam questions and 29 practice questions.',
  },
  {
    id: 'Equation',
    chapterNumber: 'Chapter 4',
    shortLabel: 'Equation',
    description:
      'Complete Equation chapter (Book Chapter 4, pp. 505–541): 211 main exam questions.',
  },
  {
    id: 'Sequence and Series',
    chapterNumber: 'Chapter 5',
    shortLabel: 'Sequence & Series',
    description:
      'Complete Sequence and Series chapter (Book Chapter 5, pp. 542–549): 54 main exam questions.',
  },
  {
    id: 'Function and Set',
    chapterNumber: 'Chapter 6',
    shortLabel: 'Function & Set',
    description:
      'Complete Function and Set chapter (Book Chapter 6, pp. 550–558): 38 main exam questions and 16 practice questions.',
  },
  {
    id: 'Exponential and Logarithm',
    chapterNumber: 'Chapter 7',
    shortLabel: 'Exp. & Logarithm',
    description:
      'Complete Exponential and Logarithm chapter (Book Chapter 7, pp. 559–561): 16 main exam questions and 35 practice questions.',
  },
  {
    id: 'Inequality',
    chapterNumber: 'Chapter 8',
    shortLabel: 'Inequality',
    description:
      'Complete Inequality chapter (Book Chapter 8, pp. 562–572): 61 main exam questions and 25 practice questions.',
  },
  {
    id: 'Average',
    chapterNumber: 'Chapter 9',
    shortLabel: 'Average',
    description:
      'Complete Average chapter (Book Chapter 9, pp. 573–591): 113 main exam questions and 31 practice questions.',
  },
  {
    id: 'Problems on Numbers',
    chapterNumber: 'Chapter 10',
    shortLabel: 'Problems on Numbers',
    description:
      'Complete Problems on Numbers chapter (Book Chapter 10, pp. 592–610): 93 main exam questions and 59 practice questions.',
  },
  {
    id: 'Problems on Ages',
    chapterNumber: 'Chapter 11',
    shortLabel: 'Problems on Ages',
    description:
      'Complete Problems on Ages chapter (Book Chapter 11, pp. 611–623): 71 main exam questions and 18 IBA MBA/BBA practice questions.',
  },
  {
    id: 'Percentage',
    chapterNumber: 'Chapter 12',
    shortLabel: 'Percentage',
    description:
      'Complete Percentage chapter (Book Chapter 12, pp. 624–659): 194 main exam questions and 26 additional practice questions.',
  },
  {
    id: 'Ratio and Proportion',
    chapterNumber: 'Chapter 13',
    shortLabel: 'Ratio & Proportion',
    description:
      'Complete Ratio and Proportion chapter (Book Chapter 13, pp. 660–676): 92 main exam questions and 24 practice questions.',
  },
  {
    id: 'Partnership',
    chapterNumber: 'Chapter 14',
    shortLabel: 'Partnership',
    description:
      'Complete Partnership chapter (Book Chapter 14, pp. 677–679): 13 main exam questions.',
  },
  {
    id: 'Time and Work',
    chapterNumber: 'Chapter 15',
    shortLabel: 'Time & Work',
    description:
      'Complete Time and Work chapter (Book Chapter 15, pp. 680–708): 126 main exam questions and 15 practice questions.',
  },
  {
    id: 'Pipes & Cisterns',
    chapterNumber: 'Chapter 16',
    shortLabel: 'Pipes & Cisterns',
    description:
      'Complete Pipes & Cisterns chapter (Book Chapter 16, pp. 709–716): 24 main exam questions.',
  },
  {
    id: 'Time, Speed and Distance',
    chapterNumber: 'Chapter 17',
    shortLabel: 'Time, Speed & Dist.',
    description:
      'Complete Time, Speed and Distance chapter (Book Chapter 17, pp. 716–735): 75 main exam questions and 25 practice questions.',
  },
  {
    id: 'Boats and Streams',
    chapterNumber: 'Chapter 18',
    shortLabel: 'Boats & Streams',
    description:
      'Complete Boats and Streams chapter (Book Chapter 18, pp. 736–740): 16 main exam questions (2 starred).',
  },
  {
    id: 'Problem on Trains',
    chapterNumber: 'Chapter 19',
    shortLabel: 'Problem on Trains',
    description:
      'Complete Problem on Trains chapter (Book Chapter 19, pp. 741–748): 34 main exam questions (5 starred).',
  },
  {
    id: 'Mixture',
    chapterNumber: 'Chapter 20',
    shortLabel: 'Mixture',
    description:
      'Complete Mixture chapter (Book Chapter 20, pp. 749–759): 44 main exam questions and 12 practice questions (13 starred).',
  },
  {
    id: 'Simple Interest',
    chapterNumber: 'Chapter 21',
    shortLabel: 'Simple Interest',
    description:
      'Complete Simple Interest chapter (Book Chapter 21, pp. 760–767): 41 main exam questions and 5 practice questions (1 starred).',
  },
  {
    id: 'Compound Interest',
    chapterNumber: 'Chapter 22',
    shortLabel: 'Compound Interest',
    description:
      'Complete Compound Interest chapter (Book Chapter 22, pp. 768–769): 6 main exam questions and 2 practice questions.',
  },
  {
    id: 'Profit-Loss',
    chapterNumber: 'Chapter 23',
    shortLabel: 'Profit-Loss',
    description:
      'Complete Profit-Loss chapter (Book Chapter 23, pp. 770–794): 112 main exam questions and 25 practice questions.',
  },
];

export const MATH_BOOK_INDEX: ReadonlyArray<{
  indexNumber: number;
  title: string;
  bookPage: number;
  chapterId?: MathChapter;
}> = [
  { indexNumber: 1, title: 'Number System', bookPage: 464, chapterId: 'Number System' },
  { indexNumber: 2, title: 'H.C.F and L.C.M', bookPage: 488, chapterId: 'H.C.F and L.C.M' },
  { indexNumber: 3, title: 'Algebraic Expression', bookPage: 494, chapterId: 'Algebraic Expression' },
  { indexNumber: 4, title: 'Equation', bookPage: 505, chapterId: 'Equation' },
  { indexNumber: 5, title: 'Sequence and Series', bookPage: 542, chapterId: 'Sequence and Series' },
  { indexNumber: 6, title: 'Function and Set', bookPage: 550, chapterId: 'Function and Set' },
  { indexNumber: 7, title: 'Exponential and Logarithm', bookPage: 559, chapterId: 'Exponential and Logarithm' },
  { indexNumber: 8, title: 'Inequality', bookPage: 562, chapterId: 'Inequality' },
  { indexNumber: 9, title: 'Average', bookPage: 573, chapterId: 'Average' },
  { indexNumber: 10, title: 'Problems on Numbers', bookPage: 592, chapterId: 'Problems on Numbers' },
  { indexNumber: 11, title: 'Problems on Ages', bookPage: 611, chapterId: 'Problems on Ages' },
  { indexNumber: 12, title: 'Percentage', bookPage: 624, chapterId: 'Percentage' },
  { indexNumber: 13, title: 'Ratio and Proportion', bookPage: 660, chapterId: 'Ratio and Proportion' },
  { indexNumber: 14, title: 'Partnership', bookPage: 677, chapterId: 'Partnership' },
  { indexNumber: 15, title: 'Time and Work', bookPage: 680, chapterId: 'Time and Work' },
  { indexNumber: 16, title: 'Pipes & Cisterns', bookPage: 709, chapterId: 'Pipes & Cisterns' },
  { indexNumber: 17, title: 'Time, Speed and Distance', bookPage: 716, chapterId: 'Time, Speed and Distance' },
  { indexNumber: 18, title: 'Boats and Streams', bookPage: 736, chapterId: 'Boats and Streams' },
  { indexNumber: 19, title: 'Problem on Trains', bookPage: 740, chapterId: 'Problem on Trains' },
  { indexNumber: 20, title: 'Mixture', bookPage: 749, chapterId: 'Mixture' },
  { indexNumber: 21, title: 'Simple Interest', bookPage: 760, chapterId: 'Simple Interest' },
  { indexNumber: 22, title: 'Compound Interest', bookPage: 768, chapterId: 'Compound Interest' },
  { indexNumber: 23, title: 'Profit-Loss', bookPage: 770, chapterId: 'Profit-Loss' },
  { indexNumber: 24, title: 'Permutation and Combination', bookPage: 795 },
  { indexNumber: 25, title: 'Probability and Statistics', bookPage: 798 },
  { indexNumber: 26, title: 'Trigonometry', bookPage: 804 },
  { indexNumber: 27, title: 'Physics', bookPage: 804 },
  { indexNumber: 28, title: 'Geometry', bookPage: 805 },
  { indexNumber: 29, title: 'Mensuration', bookPage: 818 },
  { indexNumber: 30, title: 'Clock', bookPage: 839 },
  { indexNumber: 31, title: 'Calender', bookPage: 841 },
  { indexNumber: 32, title: 'Analytical Ability', bookPage: 842 },
];

export interface RawMathQuestionInput {
  id: string;
  originalNumber: string;
  numericOrder: number;
  collection: 'main' | 'practice';
  chapter?: MathChapter;
  questionType?: string;
  questionEn: string | null;
  questionBn: string | null;
  options: string[];
  correctIndex: number | null;
  correctAnswerNote: string;
  explanation: string;
  examReference: string;
  difficulty: MathDifficulty;
  hasStarMark?: boolean;
  hasMissingOptionInSource?: boolean;
  missingExplicitAnswerLineInSource?: boolean;
  duplicateGroup?: string;
  sourceAuditNote?: string;
}

export interface MathQuestion extends Omit<RawMathQuestionInput, 'collection' | 'chapter'> {
  collection: MathCollection;
  chapter: MathChapter;
  source: MathSource;
  isIbaMba: boolean;
  examTags: string[];
  examYear?: string;
  multiExamCount: number;
  autoRecommendReasons: string[];
  createdAt?: string;
}

export interface MathGeneratedQuestion extends MathQuestion {
  collection: 'generated';
  source: 'ai_generated';
  generatedAt: string;
  generatedChapter: MathChapter;
  verifiedCalculationNote?: string;
}

export interface MathQuestionStats {
  questionId: string;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  lastSelectedIndex: number | null;
  lastAttemptedAt: string | null;
  lastCorrectAt: string | null;
}

export interface MathWrongRevisionRecord {
  questionId: string;
  wrongCount: number;
  consecutiveCorrect: number;
  /** 0 = 1d, 1 = 3d, 2 = 7d, 3 = 14d, 4 = graduated/mastered */
  revisionStep: 0 | 1 | 2 | 3 | 4;
  lastWrongAt: string;
  lastReviewedAt: string | null;
  nextReviewAt: string;
  graduated: boolean;
}

export type MathExamPresetType =
  | 'full_mock'
  | 'chapter_mock'
  | 'random_practice'
  | 'previous_questions'
  | 'important_questions'
  | 'wrong_questions'
  | 'additional_practice'
  | 'ai_generated';

export interface MathMockConfig {
  title: string;
  examType: MathExamPresetType;
  questionCount: number;
  durationMinutes: number;
  chapters: MathChapter[];
  difficulty: MathDifficulty | 'mixed';
  sourceFilter: 'all' | 'pdf_main' | 'pdf_practice' | 'ai_generated';
  includeWrongPriority: boolean;
  positiveMark: number;
  negativeMark: number;
}

export interface MathMockReviewItem {
  questionId: string;
  originalNumber: string;
  chapter: MathChapter;
  difficulty: MathDifficulty;
  selectedIndex: number | null;
  correctIndex: number | null;
  isCorrect: boolean;
  isUnanswered: boolean;
  markedForReview: boolean;
  timeSpentSeconds?: number;
}

export interface MathMockAttempt {
  id: string;
  title: string;
  examType: MathExamPresetType;
  completedAt: string;
  durationMinutes: number;
  timeConsumedSeconds: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  positiveMark: number;
  negativeMark: number;
  totalMarks: number;
  maxMarks: number;
  accuracyPercent: number;
  avgSecondsPerQuestion: number;
  chapterBreakdown: Array<{
    chapter: MathChapter;
    total: number;
    attempted: number;
    correct: number;
    incorrect: number;
    unanswered: number;
    accuracyPercent: number;
  }>;
  reviews: MathMockReviewItem[];
}

export interface MathPracticePreset {
  mode:
    | 'all'
    | 'unattempted'
    | 'wrong'
    | 'bookmarked'
    | 'important'
    | 'additional_practice'
    | 'ai_generated'
    | 'custom_ids';
  chapter?: MathChapter | 'all';
  questionIds?: string[];
  difficulty?: MathDifficulty | 'mixed';
  questionLimit?: number | 'all';
  title?: string;
  startAtQuestionId?: string;
}

export interface MathMockPreset {
  examType: MathExamPresetType;
  chapters?: MathChapter[];
  title?: string;
  questionCount?: number;
  durationMinutes?: number;
  sourceFilter?: 'all' | 'pdf_main' | 'pdf_practice' | 'ai_generated';
  autoStart?: boolean;
}

export interface MathDailyActivityStat {
  date: string;
  attempted: number;
  correct: number;
  incorrect: number;
  examsCompleted: number;
}

export interface MathPersistedState {
  version: 1;
  questionStats: Record<string, MathQuestionStats>;
  bookmarkedIds: string[];
  manualImportantIds: string[];
  wrongRevisions: Record<string, MathWrongRevisionRecord>;
  mockHistory: MathMockAttempt[];
  generatedQuestions: MathGeneratedQuestion[];
  activityByDate: Record<string, MathDailyActivityStat>;
  settings: {
    immediateExplanation: boolean;
    showBangla: boolean;
    defaultMockCount: number;
    defaultMockDurationMinutes: number;
    positiveMark: number;
    negativeMark: number;
  };
  lastPracticedQuestionId: string | null;
}

export interface MathImportAuditSummary {
  declaredHeaderRange: string;
  actualMainCount: number;
  actualPracticeCount: number;
  totalPdfQuestions: number;
  chapterCounts: Array<{
    chapter: MathChapter;
    mainCount: number;
    practiceCount: number;
    total: number;
  }>;
  fourOptionCount: number;
  fiveOptionCount: number;
  missingOptionQuestions: Array<{
    id: string;
    chapter: MathChapter;
    originalNumber: string;
    note: string;
  }>;
  missingExplicitAnswerLineIds: string[];
  sourceDiscrepancyNotes: Array<{
    id: string;
    chapter: MathChapter;
    originalNumber: string;
    issue: string;
  }>;
  duplicateClustersInSource: Array<{ label: string; questionNumbers: string[] }>;
}
