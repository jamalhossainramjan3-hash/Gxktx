import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.OCR_MODEL || 'gemini-3.5-flash-lite';
const IMG_DIR_P2 = '/tmp/ocr_book_p2';
const CKPT_DIR_P1 = path.resolve(process.cwd(), 'data/ocr_checkpoints');
const CKPT_DIR_P2 = path.resolve(process.cwd(), 'data/ocr_checkpoints_p2');
const OUT_FILE = path.resolve(process.cwd(), 'src/data/questionBank.json');
const PUBLIC_OUT = path.resolve(process.cwd(), 'public/data/questionBank.json');

const TOTAL_P1 = 80;
const TOTAL_P2 = 85;
const CONCURRENCY = Number(process.env.CONCURRENCY || 3);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SUBTOPICS = [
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

const SCHEMA = {
  type: 'object',
  properties: {
    pdfPage: { type: 'integer' },
    printedPages: { type: 'string', description: 'Printed book page numbers visible e.g. "১৬০-১৬১"' },
    sectionHeading: { type: 'string' },
    status: { type: 'string', enum: ['ok', 'toc', 'cover_ad', 'flagged'] },
    reviewNote: { type: 'string' },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          questionType: { type: 'string', enum: ['mcq', 'written'] },
          questionText: { type: 'string', description: 'COMPLETE verbatim Bengali question text from the PDF' },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'Exact options e.g. ["ক) ...", "খ) ...", "গ) ...", "ঘ) ..."]. Empty for written.',
          },
          correctAnswer: {
            type: 'string',
            description: 'Exact matched answer from উত্তরপত্র on this sheet (full text e.g. "খ) চর্যাপদ"), or "" if missing.',
          },
          originalExplanation: {
            type: 'string',
            description: 'Exact printed explanation/বি.দ্র. from the book if visible, else EXACTLY "Explanation not available". Never invent into this field.',
          },
          aiExplanation: {
            type: 'string',
            description: '2-3 concise sentences of factually accurate extra exam-useful information in simple Bengali (kept strictly separate from originalExplanation).',
          },
          writerName: {
            type: 'string',
            description: 'Canonical Bengali writer name if writer-specific (e.g. "রবীন্দ্রনাথ ঠাকুর", "কাজী নজরুল ইসলাম", "শরৎচন্দ্র চট্টোপাধ্যায়", "বেগম রোকেয়া সাখাওয়াত হোসেন", "তারাশঙ্কর বন্দ্যোপাধ্যায়", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "মানিক বন্দ্যোপাধ্যায়", "সৈয়দ ওয়ালীউল্লাহ", "জহির রায়হান", "সৈয়দ মুজতবা আলী", "আবুল মনসুর আহমদ", "শওকত ওসমান", "আলাউদ্দিন আল আজাদ", "সমরেশ বসু", "সেলিনা হোসেন", "সৈয়দ শামসুল হক", "আখতারুজ্জামান ইলিয়াস", "হুমায়ূন আহমেদ", "হুমায়ুন আজাদ", "জীবনানন্দ দাশ", "জসীমউদ্দীন", "শামসুর রাহমান", "আল মাহমুদ", "বেগম সুফিয়া কামাল", "নির্মলেন্দু গুণ", "সুকান্ত ভট্টাচার্য", "গোলাম মোস্তফা", "মুনীর চৌধুরী", "সেলিম আল দীন", "ড. মুহম্মদ শহীদুল্লাহ", "বঙ্গবন্ধু শেখ মুজিবুর রহমান"). Empty string for general topics.',
          },
          chapterName: {
            type: 'string',
            description: 'Writer name if writer-specific; else topic chapter name (e.g. "উপাধি ও ছদ্মনাম", "পত্রপত্রিকা ও সাহিত্য সমিতি", "ভাষা আন্দোলনভিত্তিক সাহিত্য", "মুক্তিযুদ্ধভিত্তিক সাহিত্য", "রচনা ও উক্তি", "রবীন্দ্রপর্বের সাহিত্যকর্ম", "৪৭ পরবর্তী উপন্যাস ও ছোটগল্প", "৪৭ পরবর্তী কবিতা", "সাহিত্যিক রস", "সাধারণ বাংলা সাহিত্য").',
          },
          period: { type: 'string', description: 'প্রাচীন যুগ / মধ্যযুগ / আধুনিক যুগ' },
          subtopic: {
            type: 'string',
            enum: [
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
            ],
          },
          literaryWork: { type: 'string' },
          examNameYear: {
            type: 'string',
            description: 'ALL exact exam names and years printed beside the question verbatim, separated by "; " if multiple (e.g. "৪৩তম বিসিএস; প্রাথমিক সহকারী শিক্ষক-২৩"). Empty string if none.',
          },
          printedPage: { type: 'string' },
          needsReview: { type: 'boolean' },
        },
        required: [
          'questionType',
          'questionText',
          'options',
          'correctAnswer',
          'originalExplanation',
          'aiExplanation',
          'writerName',
          'chapterName',
          'period',
          'subtopic',
          'literaryWork',
          'examNameYear',
          'printedPage',
          'needsReview',
        ],
      },
    },
  },
  required: ['pdfPage', 'printedPages', 'sectionHeading', 'status', 'reviewNote', 'questions'],
};

const SYSTEM_INSTRUCTION = `You are an expert Bengali BCS Literature textbook OCR and extraction engine.
Each image is a scanned sheet from Part 2 of "ওরাকল বিসিএস — বাংলা সাহিত্য" (usually 2 printed book pages side-by-side, often rotated 90 degrees).

STRICT RULES:
1. Read text accurately in ANY orientation (even sideways/rotated 90°). Read BOTH left and right printed pages completely!
2. Extract EVERY SINGLE MCQ question (নৈর্ব্যক্তিক প্রশ্নোত্তর) visible on BOTH halves of the sheet. Do NOT skip any question! Also skip long prose essays/written answers unless it's a clearly numbered short প্রশ্নোত্তর item.
3. Preserve Bengali spelling, যুক্তবর্ণ, punctuation, and ALL exam name & year citations verbatim inside examNameYear (if a question appeared in multiple exams, list ALL separated by "; ").
4. Match EVERY MCQ question number against the উত্তরপত্র (Answer Key) box printed on that same sheet! Give the full option text in correctAnswer (e.g. "খ) চর্যাপদ").
5. If a question's answer key is NOT visible/readable on this sheet, set correctAnswer="" and needsReview=true. NEVER invent answers.
6. Set originalExplanation to the EXACT printed explanation/বি.দ্র. from the book, or strictly "Explanation not available" when absent. NEVER mix extra info into originalExplanation.
7. Provide 2-3 concise sentences of factually accurate, simple Bengali extra exam-useful information (dates, related works, writer facts) inside aiExplanation for EVERY question.
8. If the sheet is purely a cover/TOC/summary table with NO MCQ questions, set status="toc" or "ok" and questions=[].
9. Return valid JSON strictly matching the schema.`;

async function processPageP2(pageNum: number): Promise<void> {
  const ckptPath = path.join(CKPT_DIR_P2, `page_${String(pageNum).padStart(3, '0')}.json`);
  if (fs.existsSync(ckptPath)) {
    return;
  }

  const imgPath = path.join(IMG_DIR_P2, `page_${String(pageNum).padStart(3, '0')}.jpg`);
  if (!fs.existsSync(imgPath)) {
    fs.writeFileSync(
      ckptPath,
      JSON.stringify({ pdfPage: pageNum, printedPages: '', sectionHeading: '', status: 'flagged', reviewNote: 'Image missing', questions: [] }, null, 2),
    );
    return;
  }

  const base64 = fs.readFileSync(imgPath).toString('base64');

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        system_instruction: SYSTEM_INSTRUCTION,
        input: [
          { type: 'image', mime_type: 'image/jpeg', data: base64 },
          { type: 'text', text: `Part 2 PDF sheet #${pageNum}. Transcribe ALL MCQ questions, options, উত্তরপত্র answers, original printed explanations (or "Explanation not available"), ALL exam names with years, and provide concise simple Bengali aiExplanation for every question from BOTH left and right printed pages.` },
        ],
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SCHEMA,
        },
        store: false,
      });

      const raw = (interaction.output_text || '').trim();
      const parsed = JSON.parse(raw);
      parsed.pdfPage = pageNum;
      fs.writeFileSync(ckptPath, JSON.stringify(parsed, null, 2), 'utf8');
      console.log(`✓ P2 Page ${pageNum}: ${parsed.status} — ${parsed.questions?.length || 0} Qs (${parsed.printedPages || ''})`);
      return;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`Retry ${attempt}/4 P2 page ${pageNum}: ${msg.slice(0, 140)}`);
      if (attempt === 4) {
        fs.writeFileSync(
          ckptPath,
          JSON.stringify(
            {
              pdfPage: pageNum,
              printedPages: '',
              sectionHeading: '',
              status: 'flagged',
              reviewNote: `OCR failed after 4 retries: ${msg.slice(0, 200)}`,
              questions: [],
            },
            null,
            2,
          ),
        );
        console.error(`✗ P2 Page ${pageNum} flagged after 4 retries`);
      } else {
        const waitMs = /429|503|rate|quota|demand/i.test(msg) ? 4500 * attempt : 2000 * attempt;
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
}

function toAsciiDigits(text: string): string {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return (text || '').replace(/[০-৯]/g, (ch) => String(bn.indexOf(ch)));
}

function normalizeWriter(name: string): string {
  return (name || '')
    .trim()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/^বিশ্বকবি\s+/, '')
    .replace(/^কবিগুরু\s+/, '')
    .replace(/^সাহিত্যসম্রাট\s+/, '')
    .replace(/^মহাকবি\s+/, '')
    .replace(/^মহর্ষি\s+/, '')
    .replace(/^কবিরঞ্জন\s+/, '')
    .replace(/^বিদ্রোহী কবি\s+/, '')
    .replace(/^পল্লীকবি\s+/, '')
    .replace(/^বেগম\s+রোকেয়া$/i, 'বেগম রোকেয়া সাখাওয়াত হোসেন')
    .replace(/^রোকেয়া\s+সাখাওয়াত\s+হোসেন$/, 'বেগম রোকেয়া সাখাওয়াত হোসেন')
    .replace(/^সুফিয়া\s+কামাল$/, 'বেগম সুফিয়া কামাল')
    .replace(/^হুমায়ুন\s+আহমেদ$/, 'হুমায়ূন আহমেদ')
    .replace(/^ড\.\s*/, '')
    .replace(/^ডঃ\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugId(prefix: string, text: string): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return `${prefix}_${hash.toString(36)}`;
}

/**
 * Parse examNameYear string to detect:
 * 1. examCount: how many exam citations are listed (1+ if non-empty)
 * 2. isPost2020: whether ANY exam year is strictly after 2020 (2021-2026) or BCS >= 42
 */
function analyzeExamCitation(raw: string): { examCount: number; isPost2020: boolean; latestYear: number } {
  const cleaned = (raw || '').trim();
  if (!cleaned) return { examCount: 0, isPost2020: false, latestYear: 0 };

  const ascii = toAsciiDigits(cleaned);
  // Count distinct exam citations separated by ; or / or newline or comma followed by exam keyword
  const parts = ascii
    .split(/[;\n|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const examCount = Math.max(1, parts.length);

  let latestYear = 0;
  let isPost2020 = false;

  // Match 4-digit years like 2021, 2022, 2023, 2024, 2025, 2026
  const fullYears = ascii.match(/20[12][0-9]/g) || [];
  for (const yStr of fullYears) {
    const y = Number(yStr);
    if (y > latestYear) latestYear = y;
    if (y >= 2021 && y <= 2030) isPost2020 = true;
  }

  // Match 2-digit suffixes like -21, '22, -23, -24, -25, -26, (24), 20-21 (take trailing)
  const shortYears = ascii.match(/(?:[-'’\s(])(2[1-6])(?=\D|$)/g) || [];
  for (const m of shortYears) {
    const num = Number(m.replace(/\D/g, ''));
    if (num >= 21 && num <= 26) {
      const y = 2000 + num;
      if (y > latestYear) latestYear = y;
      isPost2020 = true;
    }
  }

  // Match BCS numbers: 42nd BCS was held in 2021, 43rd=2021, 44th=2022, 45th=2023, 46th=2024, 47th=2025
  const bcsMatches = ascii.matchAll(/(\d{2})\s*(?:তম|st|nd|rd|th)?\s*(?:বিসিএস|bcs)/gi);
  for (const m of bcsMatches) {
    const bcsNum = Number(m[1]);
    if (bcsNum >= 42 && bcsNum <= 60) {
      isPost2020 = true;
      const approx = bcsNum === 42 ? 2021 : bcsNum === 43 ? 2021 : bcsNum === 44 ? 2022 : bcsNum === 45 ? 2023 : bcsNum === 46 ? 2024 : 2025;
      if (approx > latestYear) latestYear = approx;
    }
  }

  return { examCount, isPost2020, latestYear };
}

function compileUnifiedBank() {
  const pages: Array<{
    part: 1 | 2;
    pdfPage: number;
    printedPages: string;
    sectionHeading: string;
    status: string;
    reviewNote: string;
    questionCount: number;
  }> = [];

  const chaptersMap = new Map<
    string,
    {
      id: string;
      name: string;
      isWriter: boolean;
      period: string;
      questionCount: number;
      importantCount: number;
      subtopics: Record<string, number>;
    }
  >();

  const questions: Array<Record<string, unknown>> = [];
  let qSeq = 1;
  let importantPost2020Count = 0;

  const sources: Array<{ part: 1 | 2; dir: string; maxPages: number }> = [
    { part: 1, dir: CKPT_DIR_P1, maxPages: TOTAL_P1 },
    { part: 2, dir: CKPT_DIR_P2, maxPages: TOTAL_P2 },
  ];

  for (const src of sources) {
    if (!fs.existsSync(src.dir)) continue;
    for (let p = 1; p <= src.maxPages; p++) {
      const ckptPath = path.join(src.dir, `page_${String(p).padStart(3, '0')}.json`);
      if (!fs.existsSync(ckptPath)) continue;
      const data = JSON.parse(fs.readFileSync(ckptPath, 'utf8'));
      const qs = Array.isArray(data.questions) ? data.questions : [];
      pages.push({
        part: src.part,
        pdfPage: p,
        printedPages: data.printedPages || '',
        sectionHeading: data.sectionHeading || '',
        status: data.status || 'ok',
        reviewNote: data.reviewNote || '',
        questionCount: qs.length,
      });

      for (const q of qs) {
        const qText = (q.questionText || '').trim();
        if (!qText) continue;

        const writer = normalizeWriter(q.writerName || '');
        const rawCh = (q.chapterName || '').trim().replace(/য়/g, 'য়');
        const isWriter = Boolean(
          writer &&
            !['সাধারণ', 'বিবিধ', 'অজ্ঞাত', 'general', 'none', 'unknown'].includes(writer.toLowerCase()),
        );
        const chName = isWriter ? writer : rawCh || 'সাধারণ বাংলা সাহিত্য';
        const chId = slugId(isWriter ? 'w' : 'g', chName);
        const subtopic = (SUBTOPICS as readonly string[]).includes(q.subtopic)
          ? q.subtopic
          : 'পরীক্ষায় আসা প্রশ্ন';

        const examNameYear = (q.examNameYear || '').trim();
        const { examCount, isPost2020, latestYear } = analyzeExamCitation(examNameYear);
        const isImportant = isPost2020 && examCount >= 1;
        if (isImportant) importantPost2020Count += 1;

        if (!chaptersMap.has(chId)) {
          chaptersMap.set(chId, {
            id: chId,
            name: chName,
            isWriter,
            period: (q.period || '').trim() || 'আধুনিক যুগ',
            questionCount: 0,
            importantCount: 0,
            subtopics: {},
          });
        }
        const ch = chaptersMap.get(chId)!;
        ch.questionCount += 1;
        if (isImportant) ch.importantCount += 1;
        ch.subtopics[subtopic] = (ch.subtopics[subtopic] || 0) + 1;
        if ((!ch.period || ch.period === 'সাধারণ') && q.period) ch.period = q.period;

        const options = Array.isArray(q.options)
          ? q.options.map((o: unknown) => String(o).trim()).filter(Boolean)
          : [];

        const origExp = (q.originalExplanation || '').trim() || 'Explanation not available';
        const aiExp = (q.aiExplanation || '').trim();

        questions.push({
          id: `q_${src.part}_${qSeq++}`,
          part: src.part,
          questionType: q.questionType === 'written' ? 'written' : 'mcq',
          questionText: qText,
          options,
          correctAnswer: (q.correctAnswer || '').trim(),
          originalExplanation: origExp,
          aiExplanation: aiExp,
          writerName: isWriter ? chName : '',
          chapterId: chId,
          chapterName: chName,
          period: (q.period || ch.period || '').trim(),
          subtopic,
          literaryWork: (q.literaryWork || '').trim(),
          examNameYear,
          examCount,
          latestYear,
          isImportant,
          pdfPage: p,
          printedPage: (q.printedPage || data.printedPages || '').trim(),
          needsReview:
            Boolean(q.needsReview) ||
            (q.questionType === 'mcq' && !(q.correctAnswer || '').trim()),
        });
      }
    }
  }

  const chapters = Array.from(chaptersMap.values()).sort((a, b) => {
    if (a.isWriter !== b.isWriter) return a.isWriter ? -1 : 1;
    return b.questionCount - a.questionCount || a.name.localeCompare(b.name, 'bn');
  });

  const payload = {
    bookTitle: 'ওরাকল বিসিএস — বাংলা সাহিত্য (১ম ও ২য় খণ্ড)',
    sourceFiles: {
      part1: 'Document_72__1__c9f21626.pdf',
      part2: 'Document_72__2__9e2073c5.pdf',
    },
    totalPdfPages: TOTAL_P1 + TOTAL_P2,
    processedPdfPages: pages.length,
    part1Pages: pages.filter((p) => p.part === 1).length,
    part2Pages: pages.filter((p) => p.part === 2).length,
    extractedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    totalImportant: importantPost2020Count,
    totalWriters: chapters.filter((c) => c.isWriter).length,
    totalChapters: chapters.length,
    pages,
    chapters,
    questions,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.mkdirSync(path.dirname(PUBLIC_OUT), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload), 'utf8');
  fs.writeFileSync(PUBLIC_OUT, JSON.stringify(payload), 'utf8');

  console.log(`\n=== UNIFIED QUESTION BANK COMPILED ===`);
  console.log(`Pages processed: ${pages.length}/${TOTAL_P1 + TOTAL_P2} (P1: ${payload.part1Pages}/${TOTAL_P1}, P2: ${payload.part2Pages}/${TOTAL_P2})`);
  console.log(`Flagged pages: ${pages.filter((p) => p.status === 'flagged').length}`);
  console.log(`Total questions: ${questions.length} (Important post-2020 ★: ${importantPost2020Count})`);
  console.log(`Total writers: ${payload.totalWriters}`);
  console.log(`Total chapters: ${payload.totalChapters}`);
  console.log(`Saved to: ${OUT_FILE} (${(fs.statSync(OUT_FILE).size / 1024).toFixed(1)} KB)`);
}

async function main() {
  if (!process.env.GEMINI_API_KEY && !process.argv.includes('--compile-only')) {
    console.error('GEMINI_API_KEY missing!');
    process.exit(1);
  }
  fs.mkdirSync(CKPT_DIR_P2, { recursive: true });

  if (process.argv.includes('--compile-only')) {
    compileUnifiedBank();
    return;
  }

  const pagesArg = process.argv.find((a) => a.startsWith('--pages='));
  let queue: number[] = [];
  if (pagesArg) {
    queue = pagesArg
      .replace('--pages=', '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= TOTAL_P2);
  } else {
    const startPage = Number(process.argv[2] || 1);
    const endPage = Number(process.argv[3] || TOTAL_P2);
    for (let p = startPage; p <= endPage; p++) queue.push(p);
  }

  let idx = 0;
  async function worker() {
    while (idx < queue.length) {
      const p = queue[idx++];
      await processPageP2(p);
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, () => worker());
  await Promise.all(workers);
  compileUnifiedBank();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
