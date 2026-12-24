export interface BankPage {
  part: 1 | 2;
  pdfPage: number;
  printedPages: string;
  sectionHeading: string;
  status: string;
  reviewNote: string;
  questionCount: number;
}

export interface BankChapter {
  id: string;
  name: string;
  isWriter: boolean;
  period: string;
  questionCount: number;
  importantCount?: number;
  priorityTier?: 1 | 2 | 3;
  subtopics: Record<string, number>;
}

export interface BankQuestion {
  id: string;
  part: 1 | 2;
  questionType: 'mcq' | 'written';
  questionText: string;
  options: string[];
  correctAnswer: string;
  originalExplanation: string;
  aiExplanation: string;
  writerName: string;
  chapterId: string;
  chapterName: string;
  period: string;
  subtopic: string;
  literaryWork: string;
  examNameYear: string;
  examCount: number;
  latestYear: number;
  isImportant: boolean;
  priorityTier?: 1 | 2 | 3;
  isAiGenerated?: boolean;
  pdfPage: number;
  printedPage: string;
  needsReview: boolean;
  isCustom?: boolean;
}

export interface QuestionBankData {
  bookTitle: string;
  sourceFiles: {
    part1: string;
    part2: string;
  };
  totalPdfPages: number;
  processedPdfPages: number;
  part1Pages: number;
  part2Pages: number;
  extractedAt: string;
  totalQuestions: number;
  totalImportant: number;
  totalAiQuestions?: number;
  totalPriorityQuestions?: number;
  totalWriters: number;
  totalChapters: number;
  pages: BankPage[];
  chapters: BankChapter[];
  questions: BankQuestion[];
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  incorrect: number;
  lastAt: string;
  lastCorrect: boolean;
}

export interface MockHistoryItem {
  id: string;
  title: string;
  createdAt: string;
  totalQuestions: number;
  answered: number;
  correct: number;
  incorrect: number;
  skipped: number;
  negativeMark: number;
  score: number;
  maxScore: number;
  durationSec: number;
  selectedChapters: string[];
  selectedSubtopics?: string[];
  questionIds: string[];
  answers: Record<string, string>;
}

export interface PracticeHistoryItem {
  id: string;
  questionId: string;
  isCorrect: boolean;
  selectedOption: string;
  timestamp: string;
}

export interface UserNote {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface UserState {
  version: number;
  theme: 'light' | 'dark';
  starredIds: string[];
  unstarredAutoIds: string[];
  difficultIds: string[];
  masteredIds: string[];
  studiedIds: string[];
  questionStats: Record<string, QuestionStat>;
  questionEdits: Record<string, Partial<BankQuestion>>;
  customQuestions: BankQuestion[];
  userNotes: UserNote[];
  mockHistory: MockHistoryItem[];
  practiceHistory: PracticeHistoryItem[];
  dailyGoal: number;
  negativeMarking: boolean;
  instantReveal: boolean;
}

export type AppTab = 'home' | 'group' | 'book' | 'practice' | 'mock' | 'progress';

export const SUBTOPIC_ORDER = [
  'সকল',
  'জীবনী',
  'উপন্যাস',
  'নাটক',
  'কাব্য ও কবিতা',
  'প্রবন্ধ',
  'ছোটগল্প',
  'সাহিত্যকর্ম',
  'ছদ্মনাম ও উপাধি',
  'পত্রপত্রিকা ও সংগঠন',
  'মুক্তিযুদ্ধ ও ভাষা আন্দোলন',
  'রচনা ও উক্তি',
  'গুরুত্বপূর্ণ তথ্য',
  'পরীক্ষায় আসা প্রশ্ন',
] as const;

export const PERIOD_ORDER = [
  'প্রাচীন যুগ',
  'মধ্যযুগ',
  'আধুনিক যুগ',
  'সাধারণ',
] as const;
