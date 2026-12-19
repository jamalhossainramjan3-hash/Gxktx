import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.OCR_MODEL || 'gemini-3.5-flash-lite';
const IMG_DIR = '/tmp/ocr_book';
const CKPT_DIR = path.resolve(process.cwd(), 'data/ocr_checkpoints');
const OUT_FILE = path.resolve(process.cwd(), 'src/data/questionBank.json');
const PUBLIC_OUT = path.resolve(process.cwd(), 'public/data/questionBank.json');

const TOTAL_PAGES = Number(process.env.TOTAL_PAGES || 80);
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
  'গুরুত্বপূর্ণ তথ্য',
  'পরীক্ষায় আসা প্রশ্ন',
] as const;

const SCHEMA = {
  type: 'object',
  properties: {
    pdfPage: { type: 'integer' },
    printedPages: { type: 'string', description: 'Printed book page numbers visible on this sheet, e.g. "৮-৯" or "১"' },
    sectionHeading: { type: 'string', description: 'Main heading/topic of this page in Bengali' },
    status: { type: 'string', enum: ['ok', 'toc', 'cover_ad', 'flagged'] },
    reviewNote: { type: 'string' },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          questionType: { type: 'string', enum: ['mcq', 'written'] },
          questionText: { type: 'string', description: 'COMPLETE verbatim Bengali question from the PDF' },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'Exact options e.g. ["ক) ...", "খ) ...", "গ) ...", "ঘ) ..."]. Empty for written.',
          },
          correctAnswer: {
            type: 'string',
            description: 'Exact matched answer from উত্তরপত্র on this sheet (full text e.g. "খ) চর্যাপদ"), or "" if answer key is missing on this page.',
          },
          originalExplanation: {
            type: 'string',
            description: 'Exact explanation/solution printed in the book. For written questions put verbatim printed answer here. If NOT printed, return EXACTLY "Explanation not available".',
          },
          aiExplanation: {
            type: 'string',
            description: '2-3 concise sentences of factually accurate extra exam-useful information in simple Bengali (kept strictly separate from originalExplanation).',
          },
          writerName: {
            type: 'string',
            description: 'Canonical Bengali writer/author name if question belongs to a specific writer (e.g. "রবীন্দ্রনাথ ঠাকুর", "ঈশ্বরচন্দ্র বিদ্যাসাগর", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "মাইকেল মধুসূদন দত্ত", "দীনবন্ধু মিত্র", "মীর মশাররফ হোসেন", "প্যারীচাঁদ মিত্র", "বিহারীলাল চক্রবর্তী", "কায়কোবাদ", "আলাওল", "ভারতচন্দ্র রায়গুণাকর", "চণ্ডীদাস", "বিদ্যাপতি"). Empty string for general literature.',
          },
          chapterName: {
            type: 'string',
            description: 'Writer name if writer-specific; else general Bengali literature chapter name (e.g. "প্রাচীন যুগ ও চর্যাপদ", "বাংলা ভাষার উদ্ভব ও লিপি", "মঙ্গলকাব্য", "বৈষ্ণব পদাবলি", "লোকসাহিত্য ও গীতিকা", "অনুবাদ সাহিত্য", "ফোর্ট উইলিয়াম কলেজ ও বাংলা গদ্য", "সমসাময়িক পত্রপত্রিকা", "সাধারণ বাংলা সাহিত্য").',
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
              'গুরুত্বপূর্ণ তথ্য',
              'পরীক্ষায় আসা প্রশ্ন',
            ],
          },
          literaryWork: { type: 'string' },
          examNameYear: { type: 'string', description: 'Exact exam name & year printed beside the question e.g. "৪৩তম বিসিএস", "বাংলাদেশ ব্যাংক এডি-২১", or ""' },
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

const SYSTEM_INSTRUCTION = `You are an expert Bengali BCS Literature textbook OCR and structured extraction engine.
Each image is a scanned sheet from "ওরাকল বিসিএস — বাংলা সাহিত্য" (often 2 printed book pages side-by-side, sometimes rotated 90 degrees).

RULES — STRICT:
1. Read text accurately in ANY orientation (even sideways/rotated 90°). Read BOTH left and right printed pages!
2. Extract EVERY SINGLE MCQ question (নৈর্ব্যক্তিক প্রশ্নোত্তর) visible on BOTH halves of the sheet. Do NOT skip any question! Also extract major Written questions (লিখিত প্রস্তুতি) verbatim if clearly readable.
3. Preserve Bengali spelling, যুক্তবর্ণ, punctuation (।, —, quotes), and exam name/year citations verbatim.
4. Match EVERY MCQ question number against the উত্তরপত্র (Answer Key) box printed on that same sheet! Give the full option text in correctAnswer (e.g. "খ) চর্যাপদ").
5. If a question's answer key is NOT visible on this sheet, set correctAnswer to "" and needsReview to true. NEVER invent answers inside correctAnswer.
6. Set originalExplanation to the EXACT printed explanation/written answer, or strictly "Explanation not available" when no explanation is printed. NEVER mix your own knowledge into originalExplanation.
7. Put 2-3 concise sentences of factually accurate, simple Bengali extra learning info (BCS/Bank/IBA tips, dates, related works, writer facts) in aiExplanation.
8. Assign canonical writerName for writer-specific questions (e.g. "ঈশ্বরচন্দ্র বিদ্যাসাগর", "রবীন্দ্রনাথ ঠাকুর", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "মাইকেল মধুসূদন দত্ত", "দীনবন্ধু মিত্র", "মীর মশাররফ হোসেন", "প্যারীচাঁদ মিত্র", "কালীপ্রসন্ন সিংহ", "রাজা রামমোহন রায়", "স্বর্ণকুমারী দেবী", "সঞ্জীবচন্দ্র চট্টোপাধ্যায়", "নওয়াব ফয়জুন্নেসা চৌধুরানী", "হেমচন্দ্র বন্দ্যোপাধ্যায়", "রঙ্গলাল বন্দ্যোপাধ্যায়", "নবীনচন্দ্র সেন", "কায়কোবাদ", "বিহারীলাল চক্রবর্তী", "গোবিন্দচন্দ্র দাস", "অক্ষয়কুমার বড়াল", "দ্বিজেন্দ্রলাল রায়", "রামনারায়ণ তর্করত্ন", "গিরিশচন্দ্র ঘোষ", "ঈশ্বরচন্দ্র গুপ্ত", "মদনমোহন তর্কালঙ্কার", "লালন সাঁই", "শাহ আবদুল করিম", "আলাওল", "দৌলত কাজী", "শাহ মুহম্মদ সগীর", "সৈয়দ সুলতান", "আবদুল হাকিম", "দৌলত উজির বাহরাম খান", "ভারতচন্দ্র রায়গুণাকর", "মুকুন্দরাম চক্রবর্তী", "কৃত্তিবাস ওঝা", "চন্দ্রাবতী", "কাশীরাম দাস", "মালাধর বসু", "বড়ু চণ্ডীদাস", "বিদ্যাপতি", "চণ্ডীদাস", "শ্রীচৈতন্যদেব", "দীনেশচন্দ্র সেন", "দক্ষিণারঞ্জন মিত্র মজুমদার", "উপেন্দ্রকিশোর রায় চৌধুরী", "সুকুমার রায়"). Leave writerName empty for general era/grammar/folk literature questions.
9. If the sheet is only Table of Contents (সূচিপত্র) or Cover/Ad, set status="toc" or "cover_ad" and questions=[].
10. Keep output valid JSON matching the schema.`;

async function processPage(pageNum: number): Promise<void> {
  const ckptPath = path.join(CKPT_DIR, `page_${String(pageNum).padStart(3, '0')}.json`);
  if (fs.existsSync(ckptPath)) {
    return;
  }

  const imgPath = path.join(IMG_DIR, `page_${String(pageNum).padStart(3, '0')}.jpg`);
  if (!fs.existsSync(imgPath)) {
    fs.writeFileSync(
      ckptPath,
      JSON.stringify({ pdfPage: pageNum, printedPages: '', sectionHeading: '', status: 'flagged', reviewNote: 'Image file missing', questions: [] }, null, 2),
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
          { type: 'text', text: `PDF sheet #${pageNum}. Transcribe and extract ALL MCQ and Written questions from BOTH left and right printed pages verbatim into JSON.` },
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
      console.log(`✓ Page ${pageNum}: ${parsed.status} — ${parsed.questions?.length || 0} Qs (${parsed.printedPages || ''})`);
      return;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`Retry ${attempt}/4 page ${pageNum}: ${msg.slice(0, 140)}`);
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
        console.error(`✗ Page ${pageNum} flagged after 4 retries`);
      } else {
        const waitMs = /429|503|rate|quota|demand/i.test(msg) ? 4500 * attempt : 2000 * attempt;
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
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

async function compileBank() {
  const pages: Array<{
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
      subtopics: Record<string, number>;
    }
  >();

  const questions: Array<Record<string, unknown>> = [];
  let qSeq = 1;

  for (let p = 1; p <= TOTAL_PAGES; p++) {
    const ckptPath = path.join(CKPT_DIR, `page_${String(p).padStart(3, '0')}.json`);
    if (!fs.existsSync(ckptPath)) continue;
    const data = JSON.parse(fs.readFileSync(ckptPath, 'utf8'));
    const qs = Array.isArray(data.questions) ? data.questions : [];
    pages.push({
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

      if (!chaptersMap.has(chId)) {
        chaptersMap.set(chId, {
          id: chId,
          name: chName,
          isWriter,
          period: (q.period || '').trim() || 'সাধারণ',
          questionCount: 0,
          subtopics: {},
        });
      }
      const ch = chaptersMap.get(chId)!;
      ch.questionCount += 1;
      ch.subtopics[subtopic] = (ch.subtopics[subtopic] || 0) + 1;
      if ((!ch.period || ch.period === 'সাধারণ') && q.period) ch.period = q.period;

      const origExp = (q.originalExplanation || '').trim() || 'Explanation not available';
      const options = Array.isArray(q.options)
        ? q.options.map((o: unknown) => String(o).trim()).filter(Boolean)
        : [];

      questions.push({
        id: `q_${qSeq++}`,
        questionType: q.questionType === 'written' ? 'written' : 'mcq',
        questionText: qText,
        options,
        correctAnswer: (q.correctAnswer || '').trim(),
        originalExplanation: origExp,
        aiExplanation: (q.aiExplanation || '').trim(),
        writerName: isWriter ? chName : '',
        chapterId: chId,
        chapterName: chName,
        period: (q.period || ch.period || '').trim(),
        subtopic,
        literaryWork: (q.literaryWork || '').trim(),
        examNameYear: (q.examNameYear || '').trim(),
        pdfPage: p,
        printedPage: (q.printedPage || data.printedPages || '').trim(),
        needsReview: Boolean(q.needsReview) || (q.questionType === 'mcq' && !(q.correctAnswer || '').trim()),
      });
    }
  }

  const chapters = Array.from(chaptersMap.values()).sort((a, b) => {
    if (a.isWriter !== b.isWriter) return a.isWriter ? -1 : 1;
    return b.questionCount - a.questionCount || a.name.localeCompare(b.name, 'bn');
  });

  const payload = {
    bookTitle: 'ওরাকল বিসিএস — বাংলা সাহিত্য',
    sourceFile: 'Document_72__1__c9f21626.pdf',
    totalPdfPages: TOTAL_PAGES,
    processedPdfPages: pages.length,
    extractedAt: new Date().toISOString(),
    totalQuestions: questions.length,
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

  console.log(`\n=== COMPILED QUESTION BANK ===`);
  console.log(`Pages processed: ${pages.length}/${TOTAL_PAGES}`);
  console.log(`Total questions: ${questions.length}`);
  console.log(`Total writers: ${payload.totalWriters}`);
  console.log(`Total chapters: ${payload.totalChapters}`);
  console.log(`Saved to: ${OUT_FILE} (${(fs.statSync(OUT_FILE).size / 1024).toFixed(1)} KB)`);
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY missing!');
    process.exit(1);
  }
  fs.mkdirSync(CKPT_DIR, { recursive: true });

  if (process.argv.includes('--compile-only')) {
    await compileBank();
    return;
  }

  const pagesArg = process.argv.find((a) => a.startsWith('--pages='));
  let queue: number[] = [];
  if (pagesArg) {
    queue = pagesArg
      .replace('--pages=', '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= TOTAL_PAGES);
  } else {
    const startPage = Number(process.argv[2] || 1);
    const endPage = Number(process.argv[3] || TOTAL_PAGES);
    for (let p = startPage; p <= endPage; p++) queue.push(p);
  }

  let idx = 0;
  async function worker() {
    while (idx < queue.length) {
      const p = queue[idx++];
      await processPage(p);
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, () => worker());
  await Promise.all(workers);
  await compileBank();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
