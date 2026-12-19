import fs from 'fs';
import path from 'path';

const CKPT_DIR_P1 = path.resolve(process.cwd(), 'data/ocr_checkpoints');
const CKPT_DIR_P2 = path.resolve(process.cwd(), 'data/ocr_checkpoints_p2');
const AI_FILES = [
  path.resolve(process.cwd(), 'data/ai_priority_questions/curated_tier1.json'),
  path.resolve(process.cwd(), 'data/ai_priority_questions/curated_tier23.json'),
  path.resolve(process.cwd(), 'data/ai_priority_questions/generated_2000_works.json'),
];
const OUT_FILE = path.resolve(process.cwd(), 'src/data/questionBank.json');
const PUBLIC_OUT = path.resolve(process.cwd(), 'public/data/questionBank.json');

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

const BN_TO_EN: Record<string, string> = {
  '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
  '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
};

function toEnDigits(s: string): string {
  return s.replace(/[০-৯]/g, (c) => BN_TO_EN[c] || c);
}

function slugId(prefix: string, name: string): string {
  const clean = name.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return `${prefix}_${hash.toString(36)}`;
}

function normalizeWriter(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/বঙ্কিমচন্দ্র চট্টোপাধ্যায়.*/, 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়')
    .replace(/রবীন্দ্রনাথ ঠাকুর.*/, 'রবীন্দ্রনাথ ঠাকুর')
    .replace(/কাজী নজরুল ইসলাম.*/, 'কাজী নজরুল ইসলাম')
    .replace(/মাইকেল মধুসূদন দত্ত.*/, 'মাইকেল মধুসূদন দত্ত')
    .replace(/ঈশ্বরচন্দ্র বিদ্যাসাগর.*/, 'ঈশ্বরচন্দ্র বিদ্যাসাগর')
    .replace(/শরৎচন্দ্র চট্টোপাধ্যায়.*/, 'শরৎচন্দ্র চট্টোপাধ্যায়')
    .replace(/জসীম উদ্দীন|জসীমউদদীন/, 'জসীমউদ্দীন')
    .replace(/শামসুর রহমান/, 'শামসুর রাহমান')
    .replace(/রশীদ করীম/, 'রশীদ করিম')
    .trim();
}

function normMatch(s: string): string {
  return String(s || '')
    .toLowerCase()
    .replace(/[\s\u200c\u200d।,?!:;"'’‘“”()\-–—]/g, '')
    .replace(/়/g, '')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/ী/g, 'ি')
    .replace(/ূ/g, 'ু')
    .replace(/^বেগম/, '')
    .replace(/শামসুররাহমান/g, 'শামসুররহমান')
    .replace(/জসিমউদ্দিন/g, 'জসিমউদ্দিন')
    .replace(/রশিদকরিম/g, 'রশিদকরিম');
}

function analyzeExamCitation(raw: string): { examCount: number; isPost2020: boolean; latestYear: number } {
  const s = (raw || '').trim();
  if (!s) return { examCount: 0, isPost2020: false, latestYear: 0 };
  const en = toEnDigits(s);
  const parts = en
    .split(/[;,]/)
    .map((x) => x.trim())
    .filter((x) => x.length >= 2);
  const examCount = Math.max(1, parts.length);

  let latestYear = 0;
  for (const m of en.matchAll(/(?:^|\D)(19\d{2}|20[0-2]\d)(?:\D|$)/g)) {
    const yr = Number(m[1]);
    if (yr >= 1970 && yr <= 2026 && yr > latestYear) latestYear = yr;
  }
  for (const m of en.matchAll(/[-–/](\d{2})(?:\s*[\],;)]|$)/g)) {
    const yy = Number(m[1]);
    const full = yy <= 26 ? 2000 + yy : 1900 + yy;
    if (full >= 1970 && full <= 2026 && full > latestYear) latestYear = full;
  }
  for (const m of en.matchAll(/(\d{2})(?:তম|st|nd|rd|th)?\s*(?:বিসিএস|bcs)/gi)) {
    const bcs = Number(m[1]);
    if (bcs >= 42 && bcs <= 50) {
      const est = 2021 + Math.min(5, bcs - 42);
      if (est > latestYear) latestYear = est;
    }
  }
  return { examCount, isPost2020: latestYear > 2020, latestYear };
}

// 46 unique priority writers (Tier 1, 2, 3) from user's list (শওকত ওসমান placed in higher Tier 2)
const PRIORITY_LIST: Array<{ name: string; tier: 1 | 2 | 3 }> = [
  // Tier 1 (15)
  { name: 'রবীন্দ্রনাথ ঠাকুর', tier: 1 },
  { name: 'কাজী নজরুল ইসলাম', tier: 1 },
  { name: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', tier: 1 },
  { name: 'মাইকেল মধুসূদন দত্ত', tier: 1 },
  { name: 'ঈশ্বরচন্দ্র বিদ্যাসাগর', tier: 1 },
  { name: 'শরৎচন্দ্র চট্টোপাধ্যায়', tier: 1 },
  { name: 'মীর মশাররফ হোসেন', tier: 1 },
  { name: 'বেগম রোকেয়া সাখাওয়াত হোসেন', tier: 1 },
  { name: 'বেগম রোকেয়া', tier: 1 },
  { name: 'জসীমউদ্দীন', tier: 1 },
  { name: 'জীবনানন্দ দাশ', tier: 1 },
  { name: 'প্যারীচাঁদ মিত্র', tier: 1 },
  { name: 'দীনবন্ধু মিত্র', tier: 1 },
  { name: 'দ্বিজেন্দ্রলাল রায়', tier: 1 },
  { name: 'প্রমথ চৌধুরী', tier: 1 },
  { name: 'সৈয়দ ওয়ালীউল্লাহ', tier: 1 },
  // Tier 2 (15)
  { name: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', tier: 2 },
  { name: 'মানিক বন্দ্যোপাধ্যায়', tier: 2 },
  { name: 'তারাশঙ্কর বন্দ্যোপাধ্যায়', tier: 2 },
  { name: 'বেগম সুফিয়া কামাল', tier: 2 },
  { name: 'সুফিয়া কামাল', tier: 2 },
  { name: 'ফররুখ আহমদ', tier: 2 },
  { name: 'শামসুর রাহমান', tier: 2 },
  { name: 'সৈয়দ শামসুল হক', tier: 2 },
  { name: 'আল মাহমুদ', tier: 2 },
  { name: 'আবুল ফজল', tier: 2 },
  { name: 'সৈয়দ মুজতবা আলী', tier: 2 },
  { name: 'শওকত ওসমান', tier: 2 },
  { name: 'সেলিনা হোসেন', tier: 2 },
  { name: 'হুমায়ূন আহমেদ', tier: 2 },
  { name: 'আহমদ ছফা', tier: 2 },
  { name: 'আখতারুজ্জামান ইলিয়াস', tier: 2 },
  // Tier 3 (16)
  { name: 'বিহারীলাল চক্রবর্তী', tier: 3 },
  { name: 'কায়কোবাদ', tier: 3 },
  { name: 'সত্যেন্দ্রনাথ দত্ত', tier: 3 },
  { name: 'আবুল মনসুর আহমদ', tier: 3 },
  { name: 'মোতাহের হোসেন চৌধুরী', tier: 3 },
  { name: 'সিকান্দার আবু জাফর', tier: 3 },
  { name: 'মুনীর চৌধুরী', tier: 3 },
  { name: 'জহির রায়হান', tier: 3 },
  { name: 'আবু ইসহাক', tier: 3 },
  { name: 'হাসান আজিজুল হক', tier: 3 },
  { name: 'হেলাল হাফিজ', tier: 3 },
  { name: 'সেলিম আল দীন', tier: 3 },
  { name: 'রশীদ করিম', tier: 3 },
  { name: 'রাজিয়া খান', tier: 3 },
  { name: 'মাহমুদুল হক', tier: 3 },
  { name: 'ইমদাদুল হক মিলন', tier: 3 },
];

const PRIORITY_NORM_MAP = new Map<string, 1 | 2 | 3>();
for (const entry of PRIORITY_LIST) {
  PRIORITY_NORM_MAP.set(normMatch(entry.name), entry.tier);
}

function getPriorityTier(writerName: string, chapterName: string): 1 | 2 | 3 | undefined {
  const nw = normMatch(writerName);
  if (nw && PRIORITY_NORM_MAP.has(nw)) return PRIORITY_NORM_MAP.get(nw);
  const nc = normMatch(chapterName);
  if (nc && PRIORITY_NORM_MAP.has(nc)) return PRIORITY_NORM_MAP.get(nc);
  return undefined;
}

function main() {
  const chaptersMap = new Map<string, any>();
  const questions: any[] = [];
  const pages: any[] = [];
  const seenQ = new Set<string>();
  let qSeq = 1;
  let importantPost2020Count = 0;

  const sources = [
    { part: 1 as const, dir: CKPT_DIR_P1, total: 80 },
    { part: 2 as const, dir: CKPT_DIR_P2, total: 85 },
  ];

  for (const src of sources) {
    for (let p = 1; p <= src.total; p++) {
      const f = path.join(src.dir, `page_${String(p).padStart(3, '0')}.json`);
      if (!fs.existsSync(f)) continue;
      const data = JSON.parse(fs.readFileSync(f, 'utf8'));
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
        const qText = String(q.questionText || '').trim();
        if (!qText) continue;

        const writer = normalizeWriter(String(q.writerName || ''));
        const rawCh = String(q.chapterName || '').trim().replace(/য়/g, 'য়');
        const isWriter = Boolean(
          writer &&
            !['সাধারণ', 'বিবিধ', 'অজ্ঞাত', 'general', 'none', 'unknown'].includes(writer.toLowerCase()),
        );
        const chName = isWriter ? writer : rawCh || 'সাধারণ বাংলা সাহিত্য';
        const chId = slugId(isWriter ? 'w' : 'g', chName);
        const subtopic = (SUBTOPICS as readonly string[]).includes(q.subtopic)
          ? q.subtopic
          : 'পরীক্ষায় আসা প্রশ্ন';

        const options = Array.isArray(q.options)
          ? q.options.map((o: unknown) => String(o).trim()).filter(Boolean)
          : [];
        const questionType = options.length === 0 ? 'written' : (q.questionType === 'written' ? 'written' : 'mcq');

        const examNameYear = String(q.examNameYear || '').trim();
        const { examCount, isPost2020, latestYear } = analyzeExamCitation(examNameYear);
        const isImportant = isPost2020 && examCount >= 1;
        if (isImportant) importantPost2020Count += 1;

        const priorityTier = isWriter ? getPriorityTier(chName, chName) : getPriorityTier('', chName);

        if (!chaptersMap.has(chId)) {
          chaptersMap.set(chId, {
            id: chId,
            name: chName,
            isWriter,
            period: String(q.period || '').trim() || 'আধুনিক যুগ',
            questionCount: 0,
            importantCount: 0,
            priorityTier,
            subtopics: {},
          });
        }
        const ch = chaptersMap.get(chId)!;
        ch.questionCount += 1;
        if (isImportant) ch.importantCount += 1;
        if (!ch.priorityTier && priorityTier) ch.priorityTier = priorityTier;
        ch.subtopics[subtopic] = (ch.subtopics[subtopic] || 0) + 1;
        if ((!ch.period || ch.period === 'সাধারণ') && q.period) ch.period = q.period;

        seenQ.add(normMatch(qText));

        questions.push({
          id: `q_${src.part}_${qSeq++}`,
          part: src.part,
          questionType,
          questionText: qText,
          options,
          correctAnswer: String(q.correctAnswer || '').trim(),
          originalExplanation: String(q.originalExplanation || '').trim() || 'Explanation not available',
          aiExplanation: String(q.aiExplanation || '').trim(),
          writerName: isWriter ? chName : '',
          chapterId: chId,
          chapterName: chName,
          period: String(q.period || ch.period || '').trim(),
          subtopic,
          literaryWork: String(q.literaryWork || '').trim(),
          examNameYear,
          examCount,
          latestYear,
          isImportant,
          ...(priorityTier ? { priorityTier } : {}),
          pdfPage: p,
          printedPage: String(q.printedPage || data.printedPages || '').trim(),
          needsReview:
            Boolean(q.needsReview) && !(questionType === 'mcq' && String(q.correctAnswer || '').trim()),
        });
      }
    }
  }

  // Merge AI-generated high-yield questions for priority writers (NOT in Star ★ section!)
  let aiAdded = 0;
  for (const aiFile of AI_FILES) {
    if (!fs.existsSync(aiFile)) continue;
    const items = JSON.parse(fs.readFileSync(aiFile, 'utf8'));
    for (const item of items) {
      const qText = String(item.questionText || '').trim();
      const n = normMatch(qText);
      if (!n || seenQ.has(n)) continue;
      seenQ.add(n);

      const writer = normalizeWriter(String(item.writerName || ''));
      const chName = normalizeWriter(String(item.chapterName || writer));
      // Use existing matching chapterId from chaptersMap if available so writer isn't split
      let chId = item.chapterId || slugId('w', chName);
      if (!chaptersMap.has(chId)) {
        const matchExisting = [...chaptersMap.values()].find(
          (c) => normMatch(c.name) === normMatch(chName) && c.isWriter,
        );
        if (matchExisting) chId = matchExisting.id;
      }

      const tier: 1 | 2 | 3 = item.tier === 1 ? 1 : item.tier === 2 ? 2 : 3;
      const tierLabel = tier === 1 ? '১ম অগ্রাধিকার' : tier === 2 ? '২য় অগ্রাধিকার' : '৩য় অগ্রাধিকার';
      const subtopic = (SUBTOPICS as readonly string[]).includes(item.subtopic)
        ? item.subtopic
        : 'গুরুত্বপূর্ণ তথ্য';

      if (!chaptersMap.has(chId)) {
        chaptersMap.set(chId, {
          id: chId,
          name: chName,
          isWriter: true,
          period: 'আধুনিক যুগ',
          questionCount: 0,
          importantCount: 0,
          priorityTier: tier,
          subtopics: {},
        });
      }
      const ch = chaptersMap.get(chId)!;
      ch.questionCount += 1;
      ch.priorityTier = ch.priorityTier ? Math.min(ch.priorityTier, tier) : tier;
      ch.subtopics[subtopic] = (ch.subtopics[subtopic] || 0) + 1;

      questions.push({
        id: `ai_p${tier}_${chId}_${++aiAdded}`,
        part: 2,
        questionType: 'mcq',
        questionText: qText,
        options: item.options.map((o: string) => o.trim()),
        correctAnswer: String(item.correctAnswer || '').trim(),
        originalExplanation: 'Explanation not available',
        aiExplanation: String(item.aiExplanation || '').trim(),
        writerName: ch.name,
        chapterId: chId,
        chapterName: ch.name,
        period: ch.period || 'আধুনিক যুগ',
        subtopic,
        literaryWork: String(item.literaryWork || '').trim(),
        examNameYear: `AI গুরুত্বপূর্ণ (${tierLabel})`,
        examCount: 0,
        latestYear: 0,
        isImportant: false, // STRICTLY NOT in the Star ★ section!
        priorityTier: tier,
        isAiGenerated: true,
        pdfPage: 0,
        printedPage: '',
        needsReview: false,
      });
    }
  }

  const chapters = Array.from(chaptersMap.values()).sort((a, b) => {
    if (a.isWriter !== b.isWriter) return a.isWriter ? -1 : 1;
    return b.questionCount - a.questionCount || a.name.localeCompare(b.name, 'bn');
  });

  const payload = {
    bookTitle: 'ওরাকল বিসিএস — বাংলা সাহিত্য',
    sourceFiles: {
      part1: 'Document_72__1__c9f21626.pdf',
      part2: 'Document_72__2__9e2073c5.pdf',
    },
    totalPdfPages: 165,
    processedPdfPages: pages.length,
    part1Pages: pages.filter((p) => p.part === 1).length,
    part2Pages: pages.filter((p) => p.part === 2).length,
    extractedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    totalImportant: importantPost2020Count,
    totalAiQuestions: aiAdded,
    totalPriorityQuestions: questions.filter((q) => Boolean(q.priorityTier)).length,
    totalWriters: chapters.filter((c) => c.isWriter).length,
    totalChapters: chapters.length,
    pages,
    chapters,
    questions,
  };

  const json = JSON.stringify(payload);
  fs.writeFileSync(OUT_FILE, json, 'utf8');
  fs.writeFileSync(PUBLIC_OUT, json, 'utf8');

  const mcqNoAns = questions.filter((q) => q.questionType === 'mcq' && q.options.length > 0 && !q.correctAnswer).length;
  console.log('\n=== UNIFIED SINGLE-BOOK DATABASE COMPILED ===');
  console.log(`Source pages processed: ${pages.length}/165`);
  console.log(`Book OCR questions: ${questions.length - aiAdded}`);
  console.log(`NEW AI priority questions (NOT starred): ${aiAdded}`);
  console.log(`TOTAL questions: ${questions.length}`);
  console.log(`MCQ with options missing answer: ${mcqNoAns}`);
  console.log(`Star ★ post-2020 important: ${importantPost2020Count}`);
  console.log(`Priority writers tagged (Tier 1-3): ${payload.totalPriorityQuestions}`);
  console.log(`Total writers: ${payload.totalWriters} | Total chapters: ${payload.totalChapters}`);
  console.log(`Size: ${(Buffer.byteLength(json) / 1024).toFixed(1)} KB`);
}

main();
