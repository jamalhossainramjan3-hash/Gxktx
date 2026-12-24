export interface BookPageEntry {
  part: 1 | 2;
  pdfPage: number;
  printedPages: string;
  chapterTitle: string;
  period: string;
  /** Grouping key so multi-page chapters (e.g. চর্যাপদ, রবীন্দ্রনাথ ঠাকুর) fold into one chapter card. */
  topic?: string;
  /** Deterministic reading order across both volumes. */
  order?: number;
  hasStudyContent: boolean;
  markdown: string;
}

export interface BookVolumeData {
  part: 1 | 2;
  title: string;
  sourceFile: string;
  totalPdfPages: number;
  studyPageCount: number;
  errorCount: number;
  generatedAt: string;
  pages: BookPageEntry[];
}

export interface BookProgressState {
  readKeys: string[];
  bookmarkedKeys: string[];
  lastKey: string | null;
  fontSize: 'sm' | 'md' | 'lg';
}

export const BOOK_PROGRESS_KEY = 'bornosathi_book_progress_v1';

export const DEFAULT_BOOK_PROGRESS: BookProgressState = {
  readKeys: [],
  bookmarkedKeys: [],
  lastKey: null,
  fontSize: 'md',
};

export const BOOK_PERIOD_ORDER = [
  'সকল',
  'সিলেবাস ও সূচিপত্র',
  'প্রাচীন যুগ',
  'মধ্যযুগ',
  'আধুনিক যুগ',
  'রবীন্দ্র পূর্ববর্তী সাহিত্য',
  'রবীন্দ্রনাথ ঠাকুর',
  'রবীন্দ্রপর্বের সাহিত্য',
  'কাজী নজরুল ইসলাম',
  '৪৭ পরবর্তী সাহিত্য',
  'বিবিধ ও পরীক্ষা প্রস্তুতি',
] as const;

export function getBookPageKey(page: Pick<BookPageEntry, 'part' | 'pdfPage'>): string {
  return `p${page.part}_${page.pdfPage}`;
}

export function getBookTopic(page: BookPageEntry): string {
  return (page.topic && page.topic.trim()) || page.chapterTitle;
}

export function normalizeBookProgress(raw: unknown): BookProgressState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_BOOK_PROGRESS };
  const p = raw as Partial<BookProgressState>;
  return {
    readKeys: Array.isArray(p.readKeys)
      ? Array.from(new Set(p.readKeys.filter((k): k is string => typeof k === 'string')))
      : [],
    bookmarkedKeys: Array.isArray(p.bookmarkedKeys)
      ? Array.from(new Set(p.bookmarkedKeys.filter((k): k is string => typeof k === 'string')))
      : [],
    lastKey: typeof p.lastKey === 'string' ? p.lastKey : null,
    fontSize: p.fontSize === 'sm' || p.fontSize === 'lg' ? p.fontSize : 'md',
  };
}

export function loadBookProgress(): BookProgressState {
  if (typeof window === 'undefined') return { ...DEFAULT_BOOK_PROGRESS };
  try {
    const raw = localStorage.getItem(BOOK_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_BOOK_PROGRESS };
    return normalizeBookProgress(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_BOOK_PROGRESS };
  }
}

export function saveBookProgress(next: BookProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BOOK_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
}

export function mergeBookProgress(
  base: BookProgressState,
  incoming: BookProgressState,
): BookProgressState {
  return {
    readKeys: Array.from(new Set([...base.readKeys, ...incoming.readKeys])),
    bookmarkedKeys: Array.from(new Set([...base.bookmarkedKeys, ...incoming.bookmarkedKeys])),
    lastKey: incoming.lastKey || base.lastKey,
    fontSize: incoming.fontSize || base.fontSize,
  };
}
