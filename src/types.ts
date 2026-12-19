export type QuestionType = 'mcq' | 'written';

export type Subcategory =
  | 'Personal biography'
  | 'Literary contributions'
  | 'Novels'
  | 'Poems'
  | 'Plays and dramas'
  | 'Essays'
  | 'Famous quotations'
  | 'Awards and achievements'
  | 'Important dates'
  | 'Literary titles and pseudonyms'
  | 'Previous examination questions'
  | 'General literature'
  | 'Miscellaneous';

export const SUBCATEGORIES: Subcategory[] = [
  'Personal biography',
  'Literary contributions',
  'Novels',
  'Poems',
  'Plays and dramas',
  'Essays',
  'Famous quotations',
  'Awards and achievements',
  'Important dates',
  'Literary titles and pseudonyms',
  'Previous examination questions',
  'General literature',
  'Miscellaneous',
];

export const SUBCATEGORY_LABELS_BN: Record<Subcategory, string> = {
  'Personal biography': 'জীবনবৃত্তান্ত',
  'Literary contributions': 'সাহিত্যকর্ম ও অবদান',
  'Novels': 'উপন্যাস',
  'Poems': 'কবিতা ও কাব্যগ্রন্থ',
  'Plays and dramas': 'নাটক ও প্রহসন',
  'Essays': 'প্রবন্ধ ও গদ্য',
  'Famous quotations': 'বিখ্যাত উক্তি ও পংক্তি',
  'Awards and achievements': 'পুরস্কার ও সম্মাননা',
  'Important dates': 'গুরুত্বপূর্ণ সাল ও তারিখ',
  'Literary titles and pseudonyms': 'উপাধি ও ছদ্মনাম',
  'Previous examination questions': 'বিগত পরীক্ষার প্রশ্ন',
  'General literature': 'সাধারণ সাহিত্য',
  'Miscellaneous': 'বিবিধ',
};

export interface BookSource {
  id: string;
  title: string;
  fileName: string;
  totalPages: number;
  url?: string; // server/public static URL e.g. /assets/aistudio/...
  hasLocalBlob?: boolean; // stored in IndexedDB
  isSpread?: boolean; // 2 printed book pages per PDF sheet
  defaultRotation?: 0 | 90 | 180 | 270;
  uploadedAt: string;
  lastProcessedPage: number;
  lastProcessedAt?: string;
}

export type PageStatus = 'pending' | 'processing' | 'done' | 'flagged' | 'failed';

export interface OcrPageRecord {
  id: string; // `${bookId}_p${pageNumber}` (or `_p${pageNumber}_${half}`)
  bookId: string;
  pageNumber: number;
  splitHalf?: 'full' | 'left' | 'right';
  printedPageNumber?: string;
  detectedRotation?: number;
  appliedRotation?: number;
  status: PageStatus;
  rawText: string;
  headings: string[];
  answerKeyText?: string;
  extractedQuestionIds: string[];
  needsReview: boolean;
  reviewReason?: string;
  errorMessage?: string;
  attempts: number;
  processedAt?: string;
}

export interface ChapterRecord {
  id: string;
  bookId: string; // 'global' or bookId
  name: string; // Canonical Bengali or English name
  isWriterChapter: boolean;
  aliases: string[];
  period?: string; // e.g., প্রাচীন যুগ, মধ্যযুগ, আধুনিক যুগ
  description?: string;
  createdAt: string;
  autoCreated: boolean;
}

export interface QuestionSourceRef {
  bookId: string;
  pageNumber: number;
  printedPageNumber?: string;
  splitHalf?: 'full' | 'left' | 'right';
  examNameYear?: string;
}

export interface QuestionRecord {
  id: string;
  bookId: string;
  questionType: QuestionType;
  questionText: string; // Verbatim original question
  options: string[]; // Verbatim options if MCQ (e.g. ["ক) ...", "খ) ...", ...])
  correctAnswer: string; // Verbatim or empty if missing
  originalExplanation: string; // Verbatim from book or strictly "Explanation not available"
  aiExplanation: string; // Separate simple Bengali AI explanation (never mixed with original)
  aiExplanationUpdatedAt?: string;
  writerName: string; // Associated writer/author or empty if general
  literaryWork: string; // Book, poem, novel, drama, etc.
  chapterId: string;
  chapterName: string;
  subcategory: Subcategory;
  examNameYear: string; // e.g. "৪৩তম বিসিএস" or ""
  pageNumber: number;
  printedPageNumber: string;
  splitHalf?: 'full' | 'left' | 'right';
  additionalSources: QuestionSourceRef[]; // populated when duplicates are merged
  verified: boolean;
  needsReview: boolean;
  reviewNote: string;
  isImportant: boolean;
  isDifficult: boolean;
  practiceStats: {
    attempts: number;
    correct: number;
    incorrect: number;
    lastAttemptAt?: string;
    lastCorrect?: boolean;
  };
  duplicateStatus?: 'none' | 'warning' | 'merged_target' | 'dismissed';
  createdAt: string;
  updatedAt: string;
  manualEntry?: boolean;
}

export interface DuplicateGroup {
  id: string;
  primaryQuestionId: string;
  duplicateQuestionId: string;
  matchType: 'exact' | 'similar_wording' | 'semantic_ai';
  similarity: number; // 0 to 1
  reason: string;
  status: 'pending' | 'merged' | 'kept_both' | 'dismissed';
  detectedAt: string;
}

export interface MockTestAttempt {
  id: string;
  title: string;
  createdAt: string;
  durationSeconds: number;
  negativeMarking: boolean;
  totalQuestions: number;
  answered: number;
  correct: number;
  incorrect: number;
  skipped: number;
  score: number;
  questionIds: string[];
  answers: Record<string, string>;
  chapterFilter?: string;
  writerFilter?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  autoAiExplanation: boolean;
  ocrSpreadMode: boolean;
  ocrScale: number;
  defaultRotation: 0 | 90 | 180 | 270;
  practiceInstantReveal: boolean;
  mockNegativeMark: number;
}

export interface StudyDatabase {
  version: number;
  updatedAt: string;
  activeBookId: string;
  books: BookSource[];
  pages: Record<string, OcrPageRecord>; // keyed by page record id
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  duplicates: DuplicateGroup[];
  mockTests: MockTestAttempt[];
  settings: AppSettings;
}

export interface DashboardStats {
  totalPdfPages: number;
  pagesProcessed: number;
  pagesFlagged: number;
  pagesFailed: number;
  pagesPending: number;
  totalQuestions: number;
  mcqCount: number;
  writtenCount: number;
  totalWriters: number;
  totalChapters: number;
  awaitingVerification: number;
  missingAnswers: number;
  missingExplanations: number;
  pendingDuplicates: number;
  importantCount: number;
  difficultCount: number;
  incorrectPracticeCount: number;
}

export interface ProcessPageRequest {
  bookId: string;
  pageNumber: number;
  splitHalf: 'full' | 'left' | 'right';
  imageBase64: string;
  mimeType: string;
  appliedRotation: number;
  knownWriters?: string[];
  autoAiExplanation?: boolean;
}

export interface ProcessPageResponse {
  page: OcrPageRecord;
  questions: QuestionRecord[];
  newChapters: ChapterRecord[];
  newDuplicates: DuplicateGroup[];
  detectedRotation: number;
  warning?: string;
}

export type AppView =
  | 'dashboard'
  | 'upload'
  | 'chapters'
  | 'verify'
  | 'practice'
  | 'mocktest'
  | 'duplicates'
  | 'settings';
