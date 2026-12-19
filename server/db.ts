import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  BookSource,
  ChapterRecord,
  DashboardStats,
  DuplicateGroup,
  MockTestAttempt,
  OcrPageRecord,
  QuestionRecord,
  StudyDatabase,
  Subcategory,
} from '../src/types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const DB_TMP = path.join(DATA_DIR, 'db.json.tmp');
const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

const PRELOADED_PDF_REL = 'public/assets/aistudio/Document_72__1__c9f21626.pdf';
const PRELOADED_PDF_URL = '/assets/aistudio/Document_72__1__c9f21626.pdf';

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function getUploadsDir(): string {
  ensureDirs();
  return UPLOADS_DIR;
}

export function genId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

export function normalizeText(input: string): string {
  return (input || '')
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[।,.;:!?'"“”‘’()[\]{}\-–—/\\*•·]/g, ' ')
    .replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))
    .replace(/^\d+\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeSimilarity(a: string, b: string): number {
  const na = normalizeText(a);
  const nb = normalizeText(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;

  // Word Jaccard + Character Bigram Dice blend (works well for Bengali & English)
  const wordsA = new Set(na.split(' ').filter((w) => w.length > 1));
  const wordsB = new Set(nb.split(' ').filter((w) => w.length > 1));
  let wordIntersect = 0;
  for (const w of wordsA) if (wordsB.has(w)) wordIntersect++;
  const wordDice =
    wordsA.size + wordsB.size > 0
      ? (2 * wordIntersect) / (wordsA.size + wordsB.size)
      : 0;

  const bigrams = (s: string): Map<string, number> => {
    const map = new Map<string, number>();
    const compact = s.replace(/\s+/g, '');
    for (let i = 0; i < compact.length - 1; i++) {
      const bg = compact.slice(i, i + 2);
      map.set(bg, (map.get(bg) || 0) + 1);
    }
    return map;
  };
  const bgA = bigrams(na);
  const bgB = bigrams(nb);
  let bgInter = 0;
  let sizeA = 0;
  let sizeB = 0;
  for (const v of bgA.values()) sizeA += v;
  for (const v of bgB.values()) sizeB += v;
  for (const [k, v] of bgA.entries()) {
    const vB = bgB.get(k);
    if (vB) bgInter += Math.min(v, vB);
  }
  const charDice = sizeA + sizeB > 0 ? (2 * bgInter) / (sizeA + sizeB) : 0;

  return Math.max(wordDice, charDice * 0.95 + wordDice * 0.05);
}

const HONORIFIC_PREFIXES = [
  'বিশ্বকবি',
  'কবিগুরু',
  'বিদ্রোহী কবি',
  'পল্লীকবি',
  'সাহিত্যসম্রাট',
  'সাহিত্য সম্রাট',
  'মহাকবি',
  'মহর্ষি',
  'কবিরঞ্জন',
  'কবিকঙ্কণ',
  'ড.',
  'ডঃ',
  'অধ্যাপক',
  'রায়বাহাদুর',
  'রায় বাহাদুর',
  'বেগম',
  'সৈয়দ',
  'মওলানা',
  'মাওলানা',
  'শ্রী',
];

export function normalizeWriterKey(name: string): string {
  let clean = (name || '').trim().replace(/[\u200B-\u200D\uFEFF]/g, '');
  // Normalize Bengali y-phala/ya variants lightly for matching
  clean = clean.replace(/য়/g, 'য়').replace(/ড়/g, 'ড়').replace(/ঢ়/g, 'ঢ়');
  let lower = clean.toLowerCase().replace(/[।,.;:!?()[\]]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const prefix of HONORIFIC_PREFIXES) {
    const np = prefix.toLowerCase().replace(/য়/g, 'য়');
    if (lower.startsWith(np + ' ') && np !== 'বেগম' && np !== 'সৈয়দ') {
      lower = lower.slice(np.length).trim();
    }
  }
  return lower;
}

function createInitialDb(): StudyDatabase {
  const now = new Date().toISOString();
  const books: BookSource[] = [];
  let activeBookId = '';

  const preloadedAbs = path.resolve(process.cwd(), PRELOADED_PDF_REL);
  if (fs.existsSync(preloadedAbs)) {
    const preloadedId = 'book_oracle_bcs_bengali';
    books.push({
      id: preloadedId,
      title: 'ওরাকল বিসিএস — বাংলা সাহিত্য',
      fileName: 'Document_72__1__c9f21626.pdf',
      totalPages: 80,
      url: PRELOADED_PDF_URL,
      hasLocalBlob: false,
      isSpread: true,
      defaultRotation: 0,
      uploadedAt: now,
      lastProcessedPage: 0,
    });
    activeBookId = preloadedId;
  }

  const defaultChapters: ChapterRecord[] = [
    {
      id: 'ch_general_literature',
      bookId: 'global',
      name: 'সাধারণ বাংলা সাহিত্য',
      isWriterChapter: false,
      aliases: ['General literature', 'General Literature', 'সাধারণ সাহিত্য', 'বাংলা সাহিত্যের ইতিহাস'],
      period: 'সকল যুগ',
      description: 'যে প্রশ্নগুলো কোনো নির্দিষ্ট লেখকের নয়—প্রাচীন ও মধ্যযুগ, ভাষাতত্ত্ব, লিপি, যুগবিভাগ ও সাধারণ সাহিত্য সম্পর্কিত।',
      createdAt: now,
      autoCreated: true,
    },
    {
      id: 'ch_miscellaneous',
      bookId: 'global',
      name: 'বিবিধ ও অন্যান্য',
      isWriterChapter: false,
      aliases: ['Miscellaneous', 'Misc', 'বিবিধ', 'অন্যান্য'],
      period: 'সকল যুগ',
      description: 'পত্রপত্রিকা, সাহিত্য সমিতি, প্রথম প্রকাশ, পরিভাষা ও বিবিধ প্রশ্ন।',
      createdAt: now,
      autoCreated: true,
    },
  ];

  return {
    version: 1,
    updatedAt: now,
    activeBookId,
    books,
    pages: {},
    chapters: defaultChapters,
    questions: [],
    duplicates: [],
    mockTests: [],
    settings: {
      theme: 'light',
      autoAiExplanation: false,
      ocrSpreadMode: true,
      ocrScale: 1.8,
      defaultRotation: 0,
      practiceInstantReveal: false,
      mockNegativeMark: 0.5,
    },
  };
}

let cachedDb: StudyDatabase | null = null;
let pagesSinceBackup = 0;

export function loadDb(): StudyDatabase {
  if (cachedDb) return cachedDb;
  ensureDirs();
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as StudyDatabase;
      // Ensure core shape exists
      parsed.books = parsed.books || [];
      parsed.pages = parsed.pages || {};
      parsed.chapters = parsed.chapters || [];
      parsed.questions = parsed.questions || [];
      parsed.duplicates = parsed.duplicates || [];
      parsed.mockTests = parsed.mockTests || [];
      parsed.settings = {
        theme: parsed.settings?.theme || 'light',
        autoAiExplanation: Boolean(parsed.settings?.autoAiExplanation),
        ocrSpreadMode: parsed.settings?.ocrSpreadMode ?? true,
        ocrScale: parsed.settings?.ocrScale || 1.8,
        defaultRotation: parsed.settings?.defaultRotation || 0,
        practiceInstantReveal: Boolean(parsed.settings?.practiceInstantReveal),
        mockNegativeMark:
          typeof parsed.settings?.mockNegativeMark === 'number'
            ? parsed.settings.mockNegativeMark
            : 0.5,
      };
      cachedDb = parsed;
      return cachedDb;
    } catch (err) {
      console.error('Failed to read db.json, recreating initial db:', err);
    }
  }
  cachedDb = createInitialDb();
  saveDb(cachedDb);
  return cachedDb;
}

export function saveDb(db: StudyDatabase): void {
  ensureDirs();
  db.updatedAt = new Date().toISOString();
  const payload = JSON.stringify(db, null, 2);
  fs.writeFileSync(DB_TMP, payload, 'utf8');
  fs.renameSync(DB_TMP, DB_FILE);
  cachedDb = db;
}

export function createBackupSnapshot(label = 'auto'): { fileName: string; createdAt: string; sizeBytes: number } {
  ensureDirs();
  const db = loadDb();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const safeLabel = label.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'backup';
  const fileName = `bornosathi_${safeLabel}_${timestamp}.json`;
  const target = path.join(BACKUPS_DIR, fileName);
  const content = JSON.stringify(db, null, 2);
  fs.writeFileSync(target, content, 'utf8');

  // Keep latest 15 backups
  const files = fs
    .readdirSync(BACKUPS_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ name: f, mtime: fs.statSync(path.join(BACKUPS_DIR, f)).mtimeMs }))
    .sort((a, b) => b.mtime - a.mtime);
  for (const old of files.slice(15)) {
    try {
      fs.unlinkSync(path.join(BACKUPS_DIR, old.name));
    } catch {
      // ignore cleanup error
    }
  }
  return {
    fileName,
    createdAt: new Date().toISOString(),
    sizeBytes: Buffer.byteLength(content, 'utf8'),
  };
}

export function listBackups(): Array<{ fileName: string; createdAt: string; sizeBytes: number }> {
  ensureDirs();
  return fs
    .readdirSync(BACKUPS_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const stat = fs.statSync(path.join(BACKUPS_DIR, f));
      return {
        fileName: f,
        createdAt: stat.mtime.toISOString(),
        sizeBytes: stat.size,
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function restoreBackup(fileName: string): StudyDatabase {
  const safeName = path.basename(fileName);
  const target = path.join(BACKUPS_DIR, safeName);
  if (!fs.existsSync(target)) {
    throw new Error('Backup file not found.');
  }
  const raw = fs.readFileSync(target, 'utf8');
  const parsed = JSON.parse(raw) as StudyDatabase;
  if (!Array.isArray(parsed.questions) || !Array.isArray(parsed.chapters)) {
    throw new Error('Invalid backup format.');
  }
  createBackupSnapshot('pre_restore');
  saveDb(parsed);
  return parsed;
}

export function maybeAutoBackupAfterPage(): void {
  pagesSinceBackup++;
  if (pagesSinceBackup >= 20) {
    pagesSinceBackup = 0;
    try {
      createBackupSnapshot('checkpoint');
    } catch (e) {
      console.error('Auto backup failed:', e);
    }
  }
}

export function findOrCreateChapter(
  db: StudyDatabase,
  writerName: string,
  suggestedChapterName: string,
  bookId: string,
  period?: string,
): { chapter: ChapterRecord; created: boolean } {
  const cleanWriter = (writerName || '').trim().replace(/য়/g, 'য়').replace(/ড়/g, 'ড়').replace(/ঢ়/g, 'ঢ়');
  const cleanSuggested = (suggestedChapterName || '').trim().replace(/য়/g, 'য়');

  const isGeneralWriter =
    !cleanWriter ||
    ['সাধারণ', 'general', 'none', 'unknown', 'বিবিধ', 'miscellaneous', 'n/a', 'অজ্ঞাত'].includes(
      cleanWriter.toLowerCase(),
    );

  // If writer is specified, ALWAYS prefer creating/matching a dedicated writer chapter
  if (!isGeneralWriter) {
    const targetKey = normalizeWriterKey(cleanWriter);
    const existing = db.chapters.find((ch) => {
      if (!ch.isWriterChapter) return false;
      if (normalizeWriterKey(ch.name) === targetKey) return true;
      return ch.aliases.some((a) => normalizeWriterKey(a) === targetKey);
    });
    if (existing) {
      if (cleanWriter !== existing.name && !existing.aliases.includes(cleanWriter)) {
        existing.aliases.push(cleanWriter);
      }
      if (!existing.period && period) existing.period = period;
      return { chapter: existing, created: false };
    }
    const newChapter: ChapterRecord = {
      id: genId('ch_w'),
      bookId,
      name: cleanWriter,
      isWriterChapter: true,
      aliases: [],
      period: period || '',
      description: '',
      createdAt: new Date().toISOString(),
      autoCreated: true,
    };
    db.chapters.push(newChapter);
    return { chapter: newChapter, created: true };
  }

  // General literature / miscellaneous routing
  const sugLower = cleanSuggested.toLowerCase();
  if (sugLower.includes('বিবিধ') || sugLower.includes('misc') || sugLower.includes('অন্যান্য')) {
    const misc = db.chapters.find((c) => c.id === 'ch_miscellaneous');
    if (misc) return { chapter: misc, created: false };
  }

  if (cleanSuggested && !['general', 'general literature', 'সাধারণ সাহিত্য', 'সাধারণ বাংলা সাহিত্য'].includes(sugLower)) {
    const existingGen = db.chapters.find(
      (c) =>
        !c.isWriterChapter &&
        (normalizeText(c.name) === normalizeText(cleanSuggested) ||
          c.aliases.some((a) => normalizeText(a) === normalizeText(cleanSuggested))),
    );
    if (existingGen) return { chapter: existingGen, created: false };

    const newGen: ChapterRecord = {
      id: genId('ch_g'),
      bookId,
      name: cleanSuggested,
      isWriterChapter: false,
      aliases: [],
      period: period || '',
      description: '',
      createdAt: new Date().toISOString(),
      autoCreated: true,
    };
    db.chapters.push(newGen);
    return { chapter: newGen, created: true };
  }

  let fallback = db.chapters.find((c) => c.id === 'ch_general_literature');
  if (!fallback) {
    fallback = {
      id: 'ch_general_literature',
      bookId: 'global',
      name: 'সাধারণ বাংলা সাহিত্য',
      isWriterChapter: false,
      aliases: ['General literature'],
      createdAt: new Date().toISOString(),
      autoCreated: true,
    };
    db.chapters.push(fallback);
  }
  return { chapter: fallback, created: false };
}

export function detectDuplicatesForQuestion(
  db: StudyDatabase,
  candidate: QuestionRecord,
): DuplicateGroup[] {
  const created: DuplicateGroup[] = [];
  const normCandidate = normalizeText(candidate.questionText);
  if (normCandidate.length < 8) return created;

  for (const existing of db.questions) {
    if (existing.id === candidate.id) continue;
    // Skip if already paired
    const alreadyPaired = db.duplicates.some(
      (d) =>
        (d.primaryQuestionId === existing.id && d.duplicateQuestionId === candidate.id) ||
        (d.primaryQuestionId === candidate.id && d.duplicateQuestionId === existing.id),
    );
    if (alreadyPaired) continue;

    const normExisting = normalizeText(existing.questionText);
    if (!normExisting || normExisting.length < 8) continue;

    if (normCandidate === normExisting) {
      const grp: DuplicateGroup = {
        id: genId('dup'),
        primaryQuestionId: existing.id,
        duplicateQuestionId: candidate.id,
        matchType: 'exact',
        similarity: 1,
        reason: `একই প্রশ্ন পৃষ্ঠা ${existing.pageNumber} এবং পৃষ্ঠা ${candidate.pageNumber}-এ পাওয়া গেছে।`,
        status: 'pending',
        detectedAt: new Date().toISOString(),
      };
      db.duplicates.push(grp);
      candidate.duplicateStatus = 'warning';
      if (!existing.duplicateStatus || existing.duplicateStatus === 'none') {
        existing.duplicateStatus = 'warning';
      }
      created.push(grp);
    } else {
      const sim = computeSimilarity(candidate.questionText, existing.questionText);
      if (sim >= 0.78) {
        const grp: DuplicateGroup = {
          id: genId('dup'),
          primaryQuestionId: existing.id,
          duplicateQuestionId: candidate.id,
          matchType: 'similar_wording',
          similarity: Number(sim.toFixed(2)),
          reason: `ভাষাগত মিল ${Math.round(sim * 100)}% (পৃষ্ঠা ${existing.pageNumber} ও পৃষ্ঠা ${candidate.pageNumber})।`,
          status: 'pending',
          detectedAt: new Date().toISOString(),
        };
        db.duplicates.push(grp);
        candidate.duplicateStatus = 'warning';
        if (!existing.duplicateStatus || existing.duplicateStatus === 'none') {
          existing.duplicateStatus = 'warning';
        }
        created.push(grp);
      }
    }
  }
  return created;
}

export function scanAllDuplicates(db: StudyDatabase): DuplicateGroup[] {
  const newlyFound: DuplicateGroup[] = [];
  for (let i = 0; i < db.questions.length; i++) {
    for (let j = i + 1; j < db.questions.length; j++) {
      const a = db.questions[i];
      const b = db.questions[j];
      const exists = db.duplicates.some(
        (d) =>
          (d.primaryQuestionId === a.id && d.duplicateQuestionId === b.id) ||
          (d.primaryQuestionId === b.id && d.duplicateQuestionId === a.id),
      );
      if (exists) continue;
      const sim = computeSimilarity(a.questionText, b.questionText);
      if (sim === 1) {
        const grp: DuplicateGroup = {
          id: genId('dup'),
          primaryQuestionId: a.id,
          duplicateQuestionId: b.id,
          matchType: 'exact',
          similarity: 1,
          reason: `একই প্রশ্ন পৃষ্ঠা ${a.pageNumber} এবং পৃষ্ঠা ${b.pageNumber}-এ পাওয়া গেছে।`,
          status: 'pending',
          detectedAt: new Date().toISOString(),
        };
        db.duplicates.push(grp);
        a.duplicateStatus = 'warning';
        b.duplicateStatus = 'warning';
        newlyFound.push(grp);
      } else if (sim >= 0.78) {
        const grp: DuplicateGroup = {
          id: genId('dup'),
          primaryQuestionId: a.id,
          duplicateQuestionId: b.id,
          matchType: 'similar_wording',
          similarity: Number(sim.toFixed(2)),
          reason: `ভাষাগত মিল ${Math.round(sim * 100)}% (পৃষ্ঠা ${a.pageNumber} ও পৃষ্ঠা ${b.pageNumber})।`,
          status: 'pending',
          detectedAt: new Date().toISOString(),
        };
        db.duplicates.push(grp);
        a.duplicateStatus = 'warning';
        b.duplicateStatus = 'warning';
        newlyFound.push(grp);
      }
    }
  }
  return newlyFound;
}

export function computeDashboardStats(db: StudyDatabase, bookId?: string): DashboardStats {
  const targetBook = bookId
    ? db.books.find((b) => b.id === bookId)
    : db.books.find((b) => b.id === db.activeBookId) || db.books[0];

  const totalPdfPages = targetBook ? targetBook.totalPages : 0;
  const bookPages = Object.values(db.pages).filter((p) =>
    targetBook ? p.bookId === targetBook.id : true,
  );

  // Unique PDF page numbers status aggregation
  const pageStatusMap = new Map<number, OcrPageRecord['status']>();
  for (const rec of bookPages) {
    const prev = pageStatusMap.get(rec.pageNumber);
    if (!prev) {
      pageStatusMap.set(rec.pageNumber, rec.status);
    } else if (rec.status === 'failed' || prev === 'failed') {
      pageStatusMap.set(rec.pageNumber, 'failed');
    } else if (rec.status === 'flagged' || prev === 'flagged') {
      pageStatusMap.set(rec.pageNumber, 'flagged');
    } else if (rec.status === 'processing' || prev === 'processing') {
      pageStatusMap.set(rec.pageNumber, 'processing');
    } else if (rec.status === 'done' && prev === 'done') {
      pageStatusMap.set(rec.pageNumber, 'done');
    }
  }

  let pagesProcessed = 0;
  let pagesFlagged = 0;
  let pagesFailed = 0;
  for (const st of pageStatusMap.values()) {
    if (st === 'done') pagesProcessed++;
    else if (st === 'flagged') pagesFlagged++;
    else if (st === 'failed') pagesFailed++;
  }
  const pagesPending = Math.max(0, totalPdfPages - pagesProcessed - pagesFlagged - pagesFailed);

  const questions = db.questions;
  const mcqCount = questions.filter((q) => q.questionType === 'mcq').length;
  const writtenCount = questions.filter((q) => q.questionType === 'written').length;

  const writerChapters = db.chapters.filter((c) => c.isWriterChapter);
  const awaitingVerification = questions.filter((q) => !q.verified || q.needsReview).length;
  const missingAnswers = questions.filter((q) => !q.correctAnswer || !q.correctAnswer.trim()).length;
  const missingExplanations = questions.filter(
    (q) =>
      !q.originalExplanation ||
      q.originalExplanation.trim() === '' ||
      q.originalExplanation.trim().toLowerCase() === 'explanation not available',
  ).length;
  const pendingDuplicates = db.duplicates.filter((d) => d.status === 'pending').length;
  const importantCount = questions.filter((q) => q.isImportant).length;
  const difficultCount = questions.filter((q) => q.isDifficult).length;
  const incorrectPracticeCount = questions.filter(
    (q) => q.practiceStats && q.practiceStats.incorrect > 0,
  ).length;

  return {
    totalPdfPages,
    pagesProcessed,
    pagesFlagged,
    pagesFailed,
    pagesPending,
    totalQuestions: questions.length,
    mcqCount,
    writtenCount,
    totalWriters: writerChapters.length,
    totalChapters: db.chapters.length,
    awaitingVerification,
    missingAnswers,
    missingExplanations,
    pendingDuplicates,
    importantCount,
    difficultCount,
    incorrectPracticeCount,
  };
}

export function isValidSubcategory(val: string): val is Subcategory {
  const valid: Subcategory[] = [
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
  return valid.includes(val as Subcategory);
}

export function addOrUpdateBook(db: StudyDatabase, book: BookSource): BookSource {
  const idx = db.books.findIndex((b) => b.id === book.id);
  if (idx >= 0) {
    db.books[idx] = { ...db.books[idx], ...book };
    return db.books[idx];
  }
  db.books.push(book);
  return book;
}

export function recordMockTest(db: StudyDatabase, attempt: MockTestAttempt): MockTestAttempt {
  db.mockTests.unshift(attempt);
  if (db.mockTests.length > 50) {
    db.mockTests = db.mockTests.slice(0, 50);
  }
  return attempt;
}
