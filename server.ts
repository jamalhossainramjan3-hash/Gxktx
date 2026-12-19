import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import * as XLSX from 'xlsx';
import {
  addOrUpdateBook,
  computeDashboardStats,
  createBackupSnapshot,
  detectDuplicatesForQuestion,
  findOrCreateChapter,
  genId,
  getUploadsDir,
  isValidSubcategory,
  listBackups,
  loadDb,
  maybeAutoBackupAfterPage,
  recordMockTest,
  restoreBackup,
  saveDb,
  scanAllDuplicates,
} from './server/db.ts';
import {
  findSemanticDuplicatesWithGemini,
  generateAiBengaliExplanation,
  processPdfPageWithGemini,
} from './server/gemini.ts';
import type {
  BookSource,
  ChapterRecord,
  DuplicateGroup,
  MockTestAttempt,
  OcrPageRecord,
  ProcessPageRequest,
  QuestionRecord,
  StudyDatabase,
} from './src/types.ts';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

// Large JSON limit for crisp rendered Bengali PDF page images
app.use(express.json({ limit: '25mb' }));

// Helper to sanitize filenames
function safeFileName(name: string): string {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Get complete database + computed dashboard stats
app.get('/api/db', (_req, res) => {
  try {
    const db = loadDb();
    const stats = computeDashboardStats(db);
    res.json({ db, stats, backups: listBackups() });
  } catch (err) {
    console.error('GET /api/db error:', err);
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load database.' });
  }
});

// Update settings
app.patch('/api/settings', (req, res) => {
  try {
    const db = loadDb();
    db.settings = { ...db.settings, ...req.body };
    saveDb(db);
    res.json({ settings: db.settings });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update settings.' });
  }
});

// Register / update a book source
app.post('/api/books', (req, res) => {
  try {
    const db = loadDb();
    const body = req.body as Partial<BookSource>;
    if (!body.title || !body.fileName || !body.totalPages) {
      res.status(400).json({ error: 'title, fileName, and totalPages are required.' });
      return;
    }
    const id = body.id || genId('book');
    const book: BookSource = {
      id,
      title: String(body.title).trim(),
      fileName: String(body.fileName).trim(),
      totalPages: Number(body.totalPages),
      url: body.url,
      hasLocalBlob: Boolean(body.hasLocalBlob),
      isSpread: Boolean(body.isSpread),
      defaultRotation: (body.defaultRotation as 0 | 90 | 180 | 270) || 0,
      uploadedAt: body.uploadedAt || new Date().toISOString(),
      lastProcessedPage: Number(body.lastProcessedPage || 0),
    };
    addOrUpdateBook(db, book);
    db.activeBookId = book.id;
    saveDb(db);
    res.json({ book, activeBookId: db.activeBookId, stats: computeDashboardStats(db, book.id) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save book.' });
  }
});

// Set active book
app.post('/api/books/:id/activate', (req, res) => {
  try {
    const db = loadDb();
    const found = db.books.find((b) => b.id === req.params.id);
    if (!found) {
      res.status(404).json({ error: 'Book not found.' });
      return;
    }
    db.activeBookId = found.id;
    saveDb(db);
    res.json({ activeBookId: found.id, stats: computeDashboardStats(db, found.id) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to activate book.' });
  }
});

// Optional: save uploaded PDF binary chunk/file on disk (raw octet-stream)
app.post('/api/books/:id/upload-pdf', express.raw({ type: 'application/pdf', limit: '150mb' }), (req, res) => {
  try {
    const db = loadDb();
    const book = db.books.find((b) => b.id === req.params.id);
    if (!book) {
      res.status(404).json({ error: 'Book not found.' });
      return;
    }
    const uploadsDir = getUploadsDir();
    const targetName = safeFileName(`${book.id}_${book.fileName}`);
    const targetPath = path.join(uploadsDir, targetName);
    fs.writeFileSync(targetPath, req.body);
    book.url = `/api/uploads/${encodeURIComponent(targetName)}`;
    saveDb(db);
    res.json({ url: book.url });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to upload PDF file.' });
  }
});

// Serve uploaded PDFs with range support (for fast pdfjs-dist streaming!)
app.get('/api/uploads/:fileName', (req, res) => {
  const safeName = safeFileName(req.params.fileName);
  const fullPath = path.join(getUploadsDir(), safeName);
  if (!fs.existsSync(fullPath)) {
    res.status(404).json({ error: 'PDF file not found on server.' });
    return;
  }
  res.sendFile(fullPath);
});

// Process a single PDF page (or left/right spread half) with Gemini OCR & verbatim extraction
app.post('/api/ocr/process-page', async (req, res) => {
  const body = req.body as ProcessPageRequest;
  const db = loadDb();
  try {
    if (!body.bookId || !body.pageNumber || !body.imageBase64) {
      res.status(400).json({ error: 'bookId, pageNumber, and imageBase64 are required.' });
      return;
    }
    const splitHalf = body.splitHalf || 'full';
    const pageRecordId =
      splitHalf === 'full'
        ? `${body.bookId}_p${body.pageNumber}`
        : `${body.bookId}_p${body.pageNumber}_${splitHalf}`;

    const knownWriters = db.chapters
      .filter((c) => c.isWriterChapter)
      .map((c) => c.name);

    const existingPage = db.pages[pageRecordId];
    const attempts = (existingPage?.attempts || 0) + 1;

    // Strip data URL prefix if present
    const rawBase64 = body.imageBase64.replace(/^data:[^;]+;base64,/, '');

    const result = await processPdfPageWithGemini({
      imageBase64: rawBase64,
      mimeType: body.mimeType || 'image/jpeg',
      pageNumber: body.pageNumber,
      splitHalf,
      knownWriters,
    });

    // If reprocessing this page half, remove previous non-manually-edited auto questions from the exact same page+half
    const previousAutoIds = new Set(existingPage?.extractedQuestionIds || []);
    if (previousAutoIds.size > 0) {
      db.questions = db.questions.filter(
        (q) => !(previousAutoIds.has(q.id) && !q.manualEntry && !q.verified),
      );
      db.duplicates = db.duplicates.filter(
        (d) =>
          db.questions.some((q) => q.id === d.primaryQuestionId) &&
          db.questions.some((q) => q.id === d.duplicateQuestionId),
      );
    }

    const newChapters: ChapterRecord[] = [];
    const extractedQuestions: QuestionRecord[] = [];
    const newDuplicates: DuplicateGroup[] = [];
    const now = new Date().toISOString();

    for (const item of result.questions || []) {
      const qText = (item.questionText || '').trim();
      if (!qText) continue;

      const { chapter, created } = findOrCreateChapter(
        db,
        item.writerName,
        item.chapterName,
        body.bookId,
        item.period,
      );
      if (created) newChapters.push(chapter);

      const originalExplanation =
        item.originalExplanation && item.originalExplanation.trim()
          ? item.originalExplanation.trim()
          : 'Explanation not available';

      const q: QuestionRecord = {
        id: genId('q'),
        bookId: body.bookId,
        questionType: item.questionType === 'written' ? 'written' : 'mcq',
        questionText: qText,
        options: Array.isArray(item.options) ? item.options.map((o) => String(o).trim()).filter(Boolean) : [],
        correctAnswer: (item.correctAnswer || '').trim(),
        originalExplanation,
        aiExplanation: '',
        writerName: chapter.isWriterChapter ? chapter.name : (item.writerName || '').trim(),
        literaryWork: (item.literaryWork || '').trim(),
        chapterId: chapter.id,
        chapterName: chapter.name,
        subcategory: isValidSubcategory(item.subcategory) ? item.subcategory : 'General literature',
        examNameYear: (item.examNameYear || '').trim(),
        pageNumber: body.pageNumber,
        printedPageNumber: (item.printedPageNumber || result.printedPageNumber || '').trim(),
        splitHalf,
        additionalSources: [],
        verified: false,
        needsReview:
          Boolean(item.needsReview) ||
          Boolean(result.isUnreadable) ||
          (item.questionType === 'mcq' && !(item.correctAnswer || '').trim()),
        reviewNote:
          (item.reviewNote || '').trim() ||
          (item.questionType === 'mcq' && !(item.correctAnswer || '').trim()
            ? 'উত্তরপত্র যাচাই করা প্রয়োজন'
            : ''),
        isImportant: false,
        isDifficult: false,
        practiceStats: {
          attempts: 0,
          correct: 0,
          incorrect: 0,
        },
        duplicateStatus: 'none',
        createdAt: now,
        updatedAt: now,
      };

      // Optional auto AI explanation
      if (body.autoAiExplanation && q.questionType === 'mcq') {
        try {
          q.aiExplanation = await generateAiBengaliExplanation(q);
          q.aiExplanationUpdatedAt = new Date().toISOString();
        } catch (aiErr) {
          console.warn('Auto AI explanation failed for question:', aiErr);
        }
      }

      db.questions.push(q);
      extractedQuestions.push(q);
      const dups = detectDuplicatesForQuestion(db, q);
      newDuplicates.push(...dups);
    }

    const pageNeedsReview =
      Boolean(result.isUnreadable) ||
      Boolean(result.reviewReason && result.reviewReason.trim()) ||
      extractedQuestions.some((q) => q.needsReview);

    const pageRecord: OcrPageRecord = {
      id: pageRecordId,
      bookId: body.bookId,
      pageNumber: body.pageNumber,
      splitHalf,
      printedPageNumber: (result.printedPageNumber || '').trim(),
      detectedRotation: Number(result.detectedRotation || 0),
      appliedRotation: Number(body.appliedRotation || 0),
      status: result.isUnreadable ? 'flagged' : 'done',
      rawText: result.rawText || '',
      headings: Array.isArray(result.headings) ? result.headings : [],
      answerKeyText: result.answerKeyText || '',
      extractedQuestionIds: extractedQuestions.map((q) => q.id),
      needsReview: pageNeedsReview,
      reviewReason: (result.reviewReason || '').trim(),
      attempts,
      processedAt: now,
    };

    db.pages[pageRecordId] = pageRecord;

    const book = db.books.find((b) => b.id === body.bookId);
    if (book) {
      book.lastProcessedPage = Math.max(book.lastProcessedPage || 0, body.pageNumber);
      book.lastProcessedAt = now;
    }

    saveDb(db);
    maybeAutoBackupAfterPage();

    res.json({
      page: pageRecord,
      questions: extractedQuestions,
      newChapters,
      newDuplicates,
      detectedRotation: Number(result.detectedRotation || 0),
      stats: computeDashboardStats(db, body.bookId),
    });
  } catch (err) {
    console.error(`OCR error on page ${body.pageNumber}:`, err);
    const msg = err instanceof Error ? err.message : 'OCR processing failed.';
    if (body.bookId && body.pageNumber) {
      const splitHalf = body.splitHalf || 'full';
      const pageRecordId =
        splitHalf === 'full'
          ? `${body.bookId}_p${body.pageNumber}`
          : `${body.bookId}_p${body.pageNumber}_${splitHalf}`;
      const existing = db.pages[pageRecordId];
      db.pages[pageRecordId] = {
        id: pageRecordId,
        bookId: body.bookId,
        pageNumber: body.pageNumber,
        splitHalf,
        status: 'failed',
        rawText: existing?.rawText || '',
        headings: existing?.headings || [],
        extractedQuestionIds: existing?.extractedQuestionIds || [],
        needsReview: true,
        reviewReason: `প্রসেসিং ব্যর্থ: ${msg}`,
        errorMessage: msg,
        attempts: (existing?.attempts || 0) + 1,
        processedAt: new Date().toISOString(),
      };
      saveDb(db);
    }
    res.status(500).json({ error: msg });
  }
});

// Mark page manually reviewed
app.patch('/api/pages/:pageRecordId', (req, res) => {
  try {
    const db = loadDb();
    const rec = db.pages[req.params.pageRecordId];
    if (!rec) {
      res.status(404).json({ error: 'Page record not found.' });
      return;
    }
    if (typeof req.body.rawText === 'string') rec.rawText = req.body.rawText;
    if (typeof req.body.needsReview === 'boolean') rec.needsReview = req.body.needsReview;
    if (typeof req.body.status === 'string') rec.status = req.body.status;
    if (typeof req.body.reviewReason === 'string') rec.reviewReason = req.body.reviewReason;
    if (typeof req.body.printedPageNumber === 'string') rec.printedPageNumber = req.body.printedPageNumber;
    saveDb(db);
    res.json({ page: rec, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update page.' });
  }
});

// Create chapter / writer manually
app.post('/api/chapters', (req, res) => {
  try {
    const db = loadDb();
    const { name, isWriterChapter, period, description, aliases } = req.body;
    if (!name || !String(name).trim()) {
      res.status(400).json({ error: 'Chapter name is required.' });
      return;
    }
    const ch: ChapterRecord = {
      id: genId(isWriterChapter ? 'ch_w' : 'ch_g'),
      bookId: db.activeBookId || 'global',
      name: String(name).trim(),
      isWriterChapter: Boolean(isWriterChapter),
      aliases: Array.isArray(aliases) ? aliases.map(String) : [],
      period: period ? String(period).trim() : '',
      description: description ? String(description).trim() : '',
      createdAt: new Date().toISOString(),
      autoCreated: false,
    };
    db.chapters.push(ch);
    saveDb(db);
    res.json({ chapter: ch, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create chapter.' });
  }
});

// Update chapter
app.patch('/api/chapters/:id', (req, res) => {
  try {
    const db = loadDb();
    const ch = db.chapters.find((c) => c.id === req.params.id);
    if (!ch) {
      res.status(404).json({ error: 'Chapter not found.' });
      return;
    }
    if (typeof req.body.name === 'string' && req.body.name.trim()) {
      const newName = req.body.name.trim();
      if (newName !== ch.name) {
        if (!ch.aliases.includes(ch.name)) ch.aliases.push(ch.name);
        ch.name = newName;
        for (const q of db.questions) {
          if (q.chapterId === ch.id) {
            q.chapterName = newName;
            if (ch.isWriterChapter) q.writerName = newName;
          }
        }
      }
    }
    if (typeof req.body.period === 'string') ch.period = req.body.period;
    if (typeof req.body.description === 'string') ch.description = req.body.description;
    if (typeof req.body.isWriterChapter === 'boolean') ch.isWriterChapter = req.body.isWriterChapter;
    saveDb(db);
    res.json({ chapter: ch, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update chapter.' });
  }
});

// Delete chapter (moves questions to General literature)
app.delete('/api/chapters/:id', (req, res) => {
  try {
    const db = loadDb();
    if (req.params.id === 'ch_general_literature' || req.params.id === 'ch_miscellaneous') {
      res.status(400).json({ error: 'Cannot delete default system chapters.' });
      return;
    }
    const idx = db.chapters.findIndex((c) => c.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Chapter not found.' });
      return;
    }
    db.chapters.splice(idx, 1);
    const fallback = db.chapters.find((c) => c.id === 'ch_general_literature');
    for (const q of db.questions) {
      if (q.chapterId === req.params.id) {
        q.chapterId = fallback?.id || 'ch_general_literature';
        q.chapterName = fallback?.name || 'সাধারণ বাংলা সাহিত্য';
      }
    }
    saveDb(db);
    res.json({ ok: true, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to delete chapter.' });
  }
});

// Add question manually
app.post('/api/questions', (req, res) => {
  try {
    const db = loadDb();
    const b = req.body as Partial<QuestionRecord>;
    if (!b.questionText || !b.questionText.trim()) {
      res.status(400).json({ error: 'Question text is required.' });
      return;
    }
    const bookId = b.bookId || db.activeBookId || 'manual';
    let chapter = db.chapters.find((c) => c.id === b.chapterId);
    const newChapters: ChapterRecord[] = [];
    if (!chapter) {
      const resCh = findOrCreateChapter(
        db,
        b.writerName || '',
        b.chapterName || '',
        bookId,
      );
      chapter = resCh.chapter;
      if (resCh.created) newChapters.push(chapter);
    }
    const now = new Date().toISOString();
    const q: QuestionRecord = {
      id: genId('q'),
      bookId,
      questionType: b.questionType === 'written' ? 'written' : 'mcq',
      questionText: b.questionText.trim(),
      options: Array.isArray(b.options) ? b.options.map((o) => String(o).trim()).filter(Boolean) : [],
      correctAnswer: (b.correctAnswer || '').trim(),
      originalExplanation:
        b.originalExplanation && b.originalExplanation.trim()
          ? b.originalExplanation.trim()
          : 'Explanation not available',
      aiExplanation: (b.aiExplanation || '').trim(),
      writerName: chapter.isWriterChapter ? chapter.name : (b.writerName || '').trim(),
      literaryWork: (b.literaryWork || '').trim(),
      chapterId: chapter.id,
      chapterName: chapter.name,
      subcategory: b.subcategory && isValidSubcategory(b.subcategory) ? b.subcategory : 'General literature',
      examNameYear: (b.examNameYear || '').trim(),
      pageNumber: Number(b.pageNumber || 0),
      printedPageNumber: (b.printedPageNumber || '').trim(),
      splitHalf: b.splitHalf || 'full',
      additionalSources: [],
      verified: Boolean(b.verified),
      needsReview: Boolean(b.needsReview),
      reviewNote: (b.reviewNote || '').trim(),
      isImportant: Boolean(b.isImportant),
      isDifficult: Boolean(b.isDifficult),
      practiceStats: {
        attempts: 0,
        correct: 0,
        incorrect: 0,
      },
      duplicateStatus: 'none',
      createdAt: now,
      updatedAt: now,
      manualEntry: true,
    };
    db.questions.unshift(q);
    const newDuplicates = detectDuplicatesForQuestion(db, q);
    saveDb(db);
    res.json({ question: q, newChapters, newDuplicates, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to add question.' });
  }
});

// Edit / verify / bookmark / move question
app.patch('/api/questions/:id', (req, res) => {
  try {
    const db = loadDb();
    const q = db.questions.find((item) => item.id === req.params.id);
    if (!q) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    const b = req.body as Partial<QuestionRecord>;
    const newChapters: ChapterRecord[] = [];

    if (typeof b.questionText === 'string') q.questionText = b.questionText;
    if (b.questionType === 'mcq' || b.questionType === 'written') q.questionType = b.questionType;
    if (Array.isArray(b.options)) q.options = b.options.map((o) => String(o));
    if (typeof b.correctAnswer === 'string') q.correctAnswer = b.correctAnswer;
    if (typeof b.originalExplanation === 'string') {
      q.originalExplanation = b.originalExplanation.trim() || 'Explanation not available';
    }
    if (typeof b.aiExplanation === 'string') q.aiExplanation = b.aiExplanation;
    if (typeof b.literaryWork === 'string') q.literaryWork = b.literaryWork;
    if (typeof b.examNameYear === 'string') q.examNameYear = b.examNameYear;
    if (typeof b.pageNumber === 'number') q.pageNumber = b.pageNumber;
    if (typeof b.printedPageNumber === 'string') q.printedPageNumber = b.printedPageNumber;
    if (b.subcategory && isValidSubcategory(b.subcategory)) q.subcategory = b.subcategory;
    if (typeof b.verified === 'boolean') q.verified = b.verified;
    if (typeof b.needsReview === 'boolean') q.needsReview = b.needsReview;
    if (typeof b.reviewNote === 'string') q.reviewNote = b.reviewNote;
    if (typeof b.isImportant === 'boolean') q.isImportant = b.isImportant;
    if (typeof b.isDifficult === 'boolean') q.isDifficult = b.isDifficult;

    if (typeof b.chapterId === 'string' && b.chapterId !== q.chapterId) {
      const ch = db.chapters.find((c) => c.id === b.chapterId);
      if (ch) {
        q.chapterId = ch.id;
        q.chapterName = ch.name;
        if (ch.isWriterChapter) q.writerName = ch.name;
      }
    } else if (typeof b.writerName === 'string' && b.writerName !== q.writerName) {
      q.writerName = b.writerName.trim();
      if (b.writerName.trim()) {
        const resCh = findOrCreateChapter(db, b.writerName.trim(), '', q.bookId);
        q.chapterId = resCh.chapter.id;
        q.chapterName = resCh.chapter.name;
        if (resCh.created) newChapters.push(resCh.chapter);
      }
    }

    q.updatedAt = new Date().toISOString();
    saveDb(db);
    res.json({ question: q, newChapters, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update question.' });
  }
});

// Delete question
app.delete('/api/questions/:id', (req, res) => {
  try {
    const db = loadDb();
    const idx = db.questions.findIndex((q) => q.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    db.questions.splice(idx, 1);
    db.duplicates = db.duplicates.filter(
      (d) => d.primaryQuestionId !== req.params.id && d.duplicateQuestionId !== req.params.id,
    );
    saveDb(db);
    res.json({ ok: true, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to delete question.' });
  }
});

// Record practice answer attempt
app.post('/api/questions/:id/attempt', (req, res) => {
  try {
    const db = loadDb();
    const q = db.questions.find((item) => item.id === req.params.id);
    if (!q) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    const isCorrect = Boolean(req.body.correct);
    q.practiceStats = q.practiceStats || { attempts: 0, correct: 0, incorrect: 0 };
    q.practiceStats.attempts += 1;
    if (isCorrect) q.practiceStats.correct += 1;
    else q.practiceStats.incorrect += 1;
    q.practiceStats.lastAttemptAt = new Date().toISOString();
    q.practiceStats.lastCorrect = isCorrect;
    saveDb(db);
    res.json({ question: q, stats: computeDashboardStats(db) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to record attempt.' });
  }
});

// Generate separate simple Bengali AI explanation
app.post('/api/questions/:id/ai-explain', async (req, res) => {
  try {
    const db = loadDb();
    const q = db.questions.find((item) => item.id === req.params.id);
    if (!q) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    const explanation = await generateAiBengaliExplanation(q);
    q.aiExplanation = explanation;
    q.aiExplanationUpdatedAt = new Date().toISOString();
    q.updatedAt = q.aiExplanationUpdatedAt;
    saveDb(db);
    res.json({ question: q });
  } catch (err) {
    console.error('AI explanation error:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to generate AI explanation.',
    });
  }
});

// Duplicate scanning (fast heuristic + optional Gemini semantic check)
app.post('/api/duplicates/scan', async (req, res) => {
  try {
    const db = loadDb();
    const useAi = Boolean(req.body.useAi);
    const newlyFound = scanAllDuplicates(db);

    if (useAi && db.questions.length >= 2) {
      const subset = db.questions
        .filter((q) => q.questionType === 'mcq')
        .slice(0, 80)
        .map((q) => ({
          id: q.id,
          text: q.questionText,
          answer: q.correctAnswer,
          pageNumber: q.pageNumber,
        }));
      const aiPairs = await findSemanticDuplicatesWithGemini(subset);
      for (const pair of aiPairs) {
        if (pair.primaryId === pair.duplicateId) continue;
        const p = db.questions.find((q) => q.id === pair.primaryId);
        const d = db.questions.find((q) => q.id === pair.duplicateId);
        if (!p || !d) continue;
        const exists = db.duplicates.some(
          (x) =>
            (x.primaryQuestionId === p.id && x.duplicateQuestionId === d.id) ||
            (x.primaryQuestionId === d.id && x.duplicateQuestionId === p.id),
        );
        if (exists) continue;
        const grp: DuplicateGroup = {
          id: genId('dup'),
          primaryQuestionId: p.id,
          duplicateQuestionId: d.id,
          matchType: 'semantic_ai',
          similarity: Number(Math.min(1, Math.max(0.7, pair.similarity)).toFixed(2)),
          reason: pair.reason || 'একই অর্থের প্রশ্ন (AI যাচাইকৃত)',
          status: 'pending',
          detectedAt: new Date().toISOString(),
        };
        db.duplicates.push(grp);
        p.duplicateStatus = 'warning';
        d.duplicateStatus = 'warning';
        newlyFound.push(grp);
      }
    }

    saveDb(db);
    res.json({
      newDuplicates: newlyFound,
      duplicates: db.duplicates,
      stats: computeDashboardStats(db),
    });
  } catch (err) {
    console.error('Duplicate scan error:', err);
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to scan duplicates.' });
  }
});

// Resolve duplicate pair (merge | keep_both | dismiss)
app.post('/api/duplicates/:id/resolve', (req, res) => {
  try {
    const db = loadDb();
    const grp = db.duplicates.find((d) => d.id === req.params.id);
    if (!grp) {
      res.status(404).json({ error: 'Duplicate group not found.' });
      return;
    }
    const action = req.body.action as 'merge' | 'keep_both' | 'dismiss';
    const keepId = (req.body.keepId as string) || grp.primaryQuestionId;
    const dropId =
      keepId === grp.primaryQuestionId ? grp.duplicateQuestionId : grp.primaryQuestionId;

    if (action === 'merge') {
      const keepQ = db.questions.find((q) => q.id === keepId);
      const dropQ = db.questions.find((q) => q.id === dropId);
      if (keepQ && dropQ) {
        // Preserve original source & page reference from dropped question
        keepQ.additionalSources = keepQ.additionalSources || [];
        keepQ.additionalSources.push({
          bookId: dropQ.bookId,
          pageNumber: dropQ.pageNumber,
          printedPageNumber: dropQ.printedPageNumber,
          splitHalf: dropQ.splitHalf,
          examNameYear: dropQ.examNameYear,
        });
        if (dropQ.additionalSources?.length) {
          keepQ.additionalSources.push(...dropQ.additionalSources);
        }
        // Preserve richer original data if missing in keepQ
        if (!keepQ.correctAnswer && dropQ.correctAnswer) {
          keepQ.correctAnswer = dropQ.correctAnswer;
        }
        if (
          (!keepQ.originalExplanation || keepQ.originalExplanation === 'Explanation not available') &&
          dropQ.originalExplanation &&
          dropQ.originalExplanation !== 'Explanation not available'
        ) {
          keepQ.originalExplanation = dropQ.originalExplanation;
        }
        if (!keepQ.aiExplanation && dropQ.aiExplanation) {
          keepQ.aiExplanation = dropQ.aiExplanation;
        }
        if (!keepQ.literaryWork && dropQ.literaryWork) {
          keepQ.literaryWork = dropQ.literaryWork;
        }
        if (dropQ.examNameYear && !keepQ.examNameYear.includes(dropQ.examNameYear)) {
          keepQ.examNameYear = keepQ.examNameYear
            ? `${keepQ.examNameYear}; ${dropQ.examNameYear}`
            : dropQ.examNameYear;
        }
        keepQ.isImportant = keepQ.isImportant || dropQ.isImportant;
        keepQ.isDifficult = keepQ.isDifficult || dropQ.isDifficult;
        keepQ.duplicateStatus = 'merged_target';
        keepQ.updatedAt = new Date().toISOString();

        // Remove merged duplicate question and update other pending refs
        db.questions = db.questions.filter((q) => q.id !== dropQ.id);
        for (const other of db.duplicates) {
          if (other.id === grp.id) continue;
          if (other.primaryQuestionId === dropQ.id) other.primaryQuestionId = keepQ.id;
          if (other.duplicateQuestionId === dropQ.id) other.duplicateQuestionId = keepQ.id;
        }
      }
      grp.status = 'merged';
    } else if (action === 'keep_both') {
      grp.status = 'kept_both';
    } else {
      grp.status = 'dismissed';
    }

    saveDb(db);
    res.json({
      ok: true,
      db,
      stats: computeDashboardStats(db),
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to resolve duplicate.' });
  }
});

// Save mock test attempt
app.post('/api/mock-tests', (req, res) => {
  try {
    const db = loadDb();
    const attempt = req.body as MockTestAttempt;
    attempt.id = attempt.id || genId('mock');
    attempt.createdAt = attempt.createdAt || new Date().toISOString();
    recordMockTest(db, attempt);
    saveDb(db);
    res.json({ mockTest: attempt, mockTests: db.mockTests });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save mock test.' });
  }
});

// Export JSON
app.get('/api/export/json', (_req, res) => {
  const db = loadDb();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="bornosathi_backup_${new Date().toISOString().slice(0, 10)}.json"`,
  );
  res.send(JSON.stringify(db, null, 2));
});

// Export CSV or Excel (.xlsx)
app.get('/api/export/spreadsheet', (req, res) => {
  try {
    const db = loadDb();
    const format = req.query.format === 'csv' ? 'csv' : 'xlsx';
    const chapterId = typeof req.query.chapterId === 'string' ? req.query.chapterId : '';
    const filtered = chapterId
      ? db.questions.filter((q) => q.chapterId === chapterId)
      : db.questions;

    const rows = filtered.map((q, idx) => ({
      '#': idx + 1,
      Type: q.questionType.toUpperCase(),
      Chapter: q.chapterName,
      Writer: q.writerName,
      Subcategory: q.subcategory,
      'Literary Work': q.literaryWork,
      Question: q.questionText,
      Options: q.options.join(' | '),
      'Correct Answer': q.correctAnswer,
      'Original Book Explanation': q.originalExplanation,
      'AI Additional Explanation': q.aiExplanation,
      'Exam Name & Year': q.examNameYear,
      'PDF Page': q.pageNumber,
      'Printed Page': q.printedPageNumber,
      Verified: q.verified ? 'Yes' : 'No',
      Important: q.isImportant ? 'Yes' : 'No',
      Difficult: q.isDifficult ? 'Yes' : 'No',
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Questions');

    if (format === 'csv') {
      const csv = '\uFEFF' + XLSX.utils.sheet_to_csv(ws);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="bornosathi_questions_${new Date().toISOString().slice(0, 10)}.csv"`,
      );
      res.send(csv);
    } else {
      const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="bornosathi_questions_${new Date().toISOString().slice(0, 10)}.xlsx"`,
      );
      res.send(buf);
    }
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Export failed.' });
  }
});

// Import JSON database (merge or replace)
app.post('/api/import/json', (req, res) => {
  try {
    const mode = req.body.mode === 'replace' ? 'replace' : 'merge';
    const incoming = req.body.data as Partial<StudyDatabase>;
    if (!incoming || !Array.isArray(incoming.questions) || !Array.isArray(incoming.chapters)) {
      res.status(400).json({ error: 'Invalid database JSON format.' });
      return;
    }

    createBackupSnapshot('pre_import');
    const db = loadDb();

    if (mode === 'replace') {
      const next: StudyDatabase = {
        version: incoming.version || 1,
        updatedAt: new Date().toISOString(),
        activeBookId: incoming.activeBookId || incoming.books?.[0]?.id || '',
        books: Array.isArray(incoming.books) ? incoming.books : db.books,
        pages: incoming.pages && typeof incoming.pages === 'object' ? incoming.pages : {},
        chapters: incoming.chapters,
        questions: incoming.questions,
        duplicates: Array.isArray(incoming.duplicates) ? incoming.duplicates : [],
        mockTests: Array.isArray(incoming.mockTests) ? incoming.mockTests : [],
        settings: incoming.settings ? { ...db.settings, ...incoming.settings } : db.settings,
      };
      saveDb(next);
      res.json({ db: next, stats: computeDashboardStats(next), backups: listBackups() });
      return;
    }

    // Merge mode
    if (Array.isArray(incoming.books)) {
      for (const b of incoming.books) {
        if (!db.books.some((x) => x.id === b.id)) db.books.push(b);
      }
    }
    for (const ch of incoming.chapters) {
      if (!db.chapters.some((x) => x.id === ch.id)) db.chapters.push(ch);
    }
    if (incoming.pages && typeof incoming.pages === 'object') {
      for (const [k, v] of Object.entries(incoming.pages)) {
        if (!db.pages[k]) db.pages[k] = v;
      }
    }
    let addedQ = 0;
    for (const q of incoming.questions) {
      if (!db.questions.some((x) => x.id === q.id)) {
        db.questions.push(q);
        addedQ++;
      }
    }
    if (Array.isArray(incoming.duplicates)) {
      for (const d of incoming.duplicates) {
        if (!db.duplicates.some((x) => x.id === d.id)) db.duplicates.push(d);
      }
    }
    if (Array.isArray(incoming.mockTests)) {
      for (const m of incoming.mockTests) {
        if (!db.mockTests.some((x) => x.id === m.id)) db.mockTests.push(m);
      }
    }
    saveDb(db);
    res.json({ addedQuestions: addedQ, db, stats: computeDashboardStats(db), backups: listBackups() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Import failed.' });
  }
});

// Manual backup snapshot
app.post('/api/backups', (req, res) => {
  try {
    const label = typeof req.body?.label === 'string' ? req.body.label : 'manual';
    const created = createBackupSnapshot(label);
    res.json({ backup: created, backups: listBackups() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Backup creation failed.' });
  }
});

// Restore server backup snapshot
app.post('/api/backups/restore', (req, res) => {
  try {
    const fileName = String(req.body?.fileName || '');
    const db = restoreBackup(fileName);
    res.json({ db, stats: computeDashboardStats(db), backups: listBackups() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Restore failed.' });
  }
});

// Reset OCR pages/questions for a specific book or all extracted data
app.post('/api/books/:id/reset', (req, res) => {
  try {
    const db = loadDb();
    createBackupSnapshot('pre_reset');
    const bookId = req.params.id;
    for (const [k, v] of Object.entries(db.pages)) {
      if (v.bookId === bookId) delete db.pages[k];
    }
    db.questions = db.questions.filter((q) => q.bookId !== bookId);
    db.duplicates = db.duplicates.filter(
      (d) =>
        db.questions.some((q) => q.id === d.primaryQuestionId) &&
        db.questions.some((q) => q.id === d.duplicateQuestionId),
    );
    const book = db.books.find((b) => b.id === bookId);
    if (book) book.lastProcessedPage = 0;
    saveDb(db);
    res.json({ db, stats: computeDashboardStats(db), backups: listBackups() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Reset failed.' });
  }
});

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BornoSathi server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
