export type WordStatus = 'new' | 'learning' | 'mastered';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type ThemeMode = 'light' | 'dark' | 'system';

export type TextSizeScale = 'compact' | 'standard' | 'large';

export type SpeechAccent = 'US' | 'UK';

export type AppView =
  | 'home'
  | 'groups'
  | 'word_detail'
  | 'todays_words'
  | 'practice'
  | 'mock_exam'
  | 'qbank'
  | 'weak_words'
  | 'bookmarks'
  | 'progress'
  | 'flashcards'
  | 'games'
  | 'settings';

export type PracticeCategory =
  | 'synonym'
  | 'antonym'
  | 'english_definition'
  | 'find_correct_word'
  | 'find_odd_word'
  | 'one_word_sub'
  | 'fill_blank'
  | 'prepositions'
  | 'group_verbs'
  | 'phrases_idioms'
  | 'correct_spelling'
  | 'analogy';

export interface RawWordItem {
  n: number;
  w: string;
  p: string;
  s: string;
  m: string;
  x: string;
  sy: string[];
  an: string[];
  r: string;
  k: number;
  d: number;
  es?: string;
}

export interface VocabWord {
  id: string;
  n: number;
  w: string;
  p: string;
  s: string;
  m: string;
  x: string;
  sy: string[];
  an: string[];
  r: string;
  k: number;
  d: number;
  phonetic?: string;
  confusableNote?: string;
  examSource?: string;
  isCustom?: boolean;
  originalSnapshot?: Omit<VocabWord, 'originalSnapshot'>;
}

export type CustomSectionId =
  | 'weak'
  | 'due'
  | 'overdue'
  | 'box_1'
  | 'box_2'
  | 'box_3'
  | 'box_4'
  | 'box_5'
  | 'mastered'
  | 'learning'
  | 'incorrect'
  | 'bookmarked';

export interface CustomExamSelection {
  selectedDays: number[];
  selectedSections: CustomSectionId[];
  useAllWords: boolean;
  timed: boolean;
}

export type WordAttentionFilter =
  | 'most_incorrect'
  | 'repeatedly_forgotten'
  | 'lowest_accuracy'
  | 'stuck_box_1'
  | 'recently_relapsed';

export interface WordProgress {
  wordId: string;
  status: WordStatus;
  bookmarked: boolean;
  leitnerBox: 1 | 2 | 3 | 4 | 5;
  consecutiveCorrect?: number;
  practiceCorrect: number;
  practiceIncorrect: number;
  mockCorrect: number;
  mockIncorrect: number;
  lastStudiedAt: string | null;
  lastAttemptedAt: string | null;
  nextReviewAt: string | null;
  firstStudiedAt?: string | null;
  lastReviewedAt?: string | null;
  lastMasteredAt?: string | null;
  returnedToBox1Count?: number;
  reviewCount?: number;
  attemptsToMaster?: number | null;
  firstMasteredAttempts?: number | null;
  timesMastered?: number;
  masteryHistory?: Array<{
    masteredAt: string;
    attempts: number;
    wrongBeforeMastery: number;
  }>;
  lastWrongAt?: string | null;
}

export interface DistractorExplanation {
  option: string;
  englishMeaning: string;
  banglaMeaning: string;
  whyIncorrect: string;
  nuanceNote?: string;
}

export interface StructuredExplanation {
  correctWord: string;
  partOfSpeech: string;
  englishMeaning: string;
  banglaMeaning: string;
  sentenceTranslation?: string;
  whyItFits: string;
  exampleSentence?: string;
  synonyms?: string[];
  antonyms?: string[];
  distinctionNote?: string;
  distractors: DistractorExplanation[];
}

export interface PracticeQuestion {
  id: string;
  category: PracticeCategory;
  difficulty: DifficultyLevel;
  wordId?: string;
  targetWord?: string;
  prompt: string;
  subPrompt?: string;
  contextSentence?: string;
  passageGroupId?: string;
  passageOrder?: number;
  passageTitle?: string;
  passageText?: string;
  questionFormat?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationDetail?: StructuredExplanation;
}

export type ExamType =
  | 'BCS'
  | 'Bangladesh Bank'
  | 'Bank Recruitment'
  | 'IBA / Admission'
  | 'Competitive Exam';

export interface PreviousQuestionItem {
  id: string;
  category: PracticeCategory;
  examType: ExamType;
  year: number;
  topic: string;
  difficulty: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  linkedWord?: string;
}

export interface MockExamConfig {
  title: string;
  questionCount: number;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  categories: PracticeCategory[];
  difficulty: DifficultyLevel | 'mixed';
  sourceScope: 'range' | 'all' | 'weak' | 'bookmarked' | 'group' | 'custom';
  groupNumber?: number;
  fromDay?: number;
  toDay?: number;
  customSelection?: CustomExamSelection;
}

export interface MockReviewItem {
  questionId: string;
  wordId?: string;
  targetWord?: string;
  category: PracticeCategory;
  prompt: string;
  contextSentence?: string;
  passageGroupId?: string;
  passageOrder?: number;
  passageTitle?: string;
  passageText?: string;
  questionFormat?: string;
  options: [string, string, string, string];
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  isMarkedForReview: boolean;
  reportedDefective?: boolean;
  explanation: string;
  explanationDetail?: StructuredExplanation;
}

export interface MockExamAttempt {
  id: string;
  title: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  positiveMark: number;
  negativeMark: number;
  totalMarks: number;
  maxMarks: number;
  accuracyPercent: number;
  durationSeconds: number;
  timeConsumedSeconds: number;
  timeRemainingSeconds: number;
  reviews: MockReviewItem[];
  selectedSections?: string[];
  untimed?: boolean;
  retakeConfig?: MockExamConfig;
}

export interface PracticeSessionReport {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  timeConsumedSeconds: number;
  reviews: MockReviewItem[];
}

export interface MissedQuestionRecord {
  key: string;
  wordId?: string;
  targetWord?: string;
  category: PracticeCategory;
  difficulty: DifficultyLevel;
  prompt: string;
  contextSentence?: string;
  passageGroupId?: string;
  passageOrder?: number;
  passageTitle?: string;
  passageText?: string;
  questionFormat?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationDetail?: StructuredExplanation;
  wrongCount: number;
  consecutiveCorrect: number;
  lastWrongAt: string;
}

export interface DailyLearningRecord {
  date: string; // YYYY-MM-DD local date
  groupNumber?: number;
  targetCount: number;
  wordIds: string[];
  completedWordIds: string[];
}

export interface DailyActivityStat {
  date: string;
  wordsStudied: number;
  questionsAttempted: number;
  questionsCorrect: number;
  wordsReviewed?: number;
  wordsMastered?: number;
  studiedWordIds?: string[];
  reviewedWordIds?: string[];
  masteredWordIds?: string[];
  categoryStats?: Partial<Record<PracticeCategory, CategoryStat>>;
}

export interface CategoryStat {
  attempted: number;
  correct: number;
  incorrect: number;
}

export interface AppSettings {
  theme: ThemeMode;
  textSize: TextSizeScale;
  dailyTarget: number;
  dailyAnchorGroup: number;
  dailyAnchorDate: string; // YYYY-MM-DD anchor when dailyAnchorGroup started
  dailyProgressionV2?: boolean;
  dailyProgressionV3?: boolean;
  defaultPracticeCount: number;
  defaultMockCount: number;
  defaultMockDurationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  soundEnabled: boolean;
  speechAccent: SpeechAccent;
}

export interface LastResumePoint {
  view: AppView;
  groupNumber?: number;
  wordId?: string;
  label: string;
  updatedAt: string;
}

export interface DuplicateCluster {
  id: string;
  reason: 'exact_collision' | 'spelling_variant' | 'confusable_pair';
  label: string;
  words: VocabWord[];
}

export interface PersistedAppState {
  version: number;
  customWords: VocabWord[];
  wordOverrides: Record<string, Partial<VocabWord>>;
  deletedWordIds: string[];
  progressMap: Record<string, WordProgress>;
  bookmarkedQBankIds: string[];
  bookmarkedMentorIds: string[];
  searchHistory: string[];
  dailyHistory: Record<string, DailyLearningRecord>;
  activityByDate: Record<string, DailyActivityStat>;
  categoryStats: Record<PracticeCategory, CategoryStat>;
  examHistory: MockExamAttempt[];
  missedQuestions?: Record<string, MissedQuestionRecord>;
  defectiveQuestionKeys?: string[];
  settings: AppSettings;
  lastResume: LastResumePoint | null;
}

export interface PracticeCategoryMeta {
  id: PracticeCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const DEFAULT_PRACTICE_CATEGORIES: PracticeCategory[] = [
  'synonym',
  'antonym',
  'english_definition',
  'find_correct_word',
  'find_odd_word',
  'one_word_sub',
  'fill_blank',
];

export const PRACTICE_CATEGORIES: PracticeCategoryMeta[] = [
  {
    id: 'synonym',
    label: 'Synonym',
    shortLabel: 'Synonym',
    description: 'Select the closest English synonym for the target word.',
  },
  {
    id: 'antonym',
    label: 'Antonym',
    shortLabel: 'Antonym',
    description: 'Choose the most accurate opposite meaning.',
  },
  {
    id: 'english_definition',
    label: 'English Definition',
    shortLabel: 'Definition',
    description: 'Match a headword to its precise dictionary definition.',
  },
  {
    id: 'find_correct_word',
    label: 'Find the Correct Word',
    shortLabel: 'Correct Word',
    description: 'Identify the single word matching the given meaning.',
  },
  {
    id: 'find_odd_word',
    label: 'Find the Odd Word',
    shortLabel: 'Odd Word',
    description: 'Spot the word whose meaning diverges from the other three.',
  },
  {
    id: 'one_word_sub',
    label: 'One-Word Substitution',
    shortLabel: 'One-Word Sub',
    description: 'Replace a descriptive phrase with one exact English word.',
  },
  {
    id: 'fill_blank',
    label: 'Fill in the Blanks',
    shortLabel: 'Fill Blank',
    description: 'Complete an exam sentence with the contextually precise word.',
  },
  {
    id: 'prepositions',
    label: 'Appropriate Prepositions',
    shortLabel: 'Prepositions',
    description: 'Master fixed prepositional collocations tested in BCS & Bank exams.',
  },
  {
    id: 'group_verbs',
    label: 'Group / Phrasal Verbs',
    shortLabel: 'Group Verbs',
    description: 'Choose the right phrasal verb particle or meaning.',
  },
  {
    id: 'phrases_idioms',
    label: 'Phrases & Idioms',
    shortLabel: 'Idioms',
    description: 'Interpret high-frequency English idioms used in competitive exams.',
  },
  {
    id: 'correct_spelling',
    label: 'Correct Spelling',
    shortLabel: 'Spelling',
    description: 'Identify the accurately spelled English word among tricky variants.',
  },
  {
    id: 'analogy',
    label: 'Analogy',
    shortLabel: 'Analogy',
    description: 'Deduce the parallel semantic relationship between word pairs.',
  },
];
