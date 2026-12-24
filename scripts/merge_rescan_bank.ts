import fs from 'fs';
import path from 'path';

const RESCAN_DIR = path.resolve(process.cwd(), 'data/rescan_halves');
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

function normBn(s: string): string {
  return String(s || '')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/\u200c|\u200d|\ufeff/g, '');
}

function normMatch(s: string): string {
  return normBn(s)
    .toLowerCase()
    .replace(/[‘’'"“”`।.,;:!?()[\]{}\-\u2013\u2014/\\\n\r]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normQuestionKey(s: string): string {
  const stripped = normBn(s)
    .replace(/^\s*[০-৯0-9]+\s*[.)।:-]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
  return normMatch(stripped);
}

function bigrams(s: string): Set<string> {
  const clean = s.replace(/\s+/g, '');
  const set = new Set<string>();
  if (clean.length < 2) {
    if (clean) set.add(clean);
    return set;
  }
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

function diceSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, big] = a.size <= b.size ? [a, b] : [b, a];
  for (const g of small) {
    if (big.has(g)) inter++;
  }
  return (2 * inter) / (a.size + b.size);
}

function slugId(prefix: string, name: string): string {
  const clean = name.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return `${prefix}_${hash.toString(36)}`;
}

const INVALID_WRITERS = new Set([
  '', 'সাধারণ', 'বিবিধ', 'অজ্ঞাত', 'বিভিন্ন', 'general', 'none', 'unknown',
  'ওরাকল বিসিএস', 'বাংলা সাহিত্য', 'ওরাকল বিসিএস বাংলা সাহিত্য', 'সাধারণ বাংলা সাহিত্য',
]);

function normalizeWriter(name: string): string {
  let s = normBn(String(name || '').trim()).replace(/\s+/g, ' ');
  if (!s) return '';
  s = s.replace(/\(.*?\)/g, '').trim();
  if (INVALID_WRITERS.has(s.toLowerCase())) return '';
  s = s
    .replace(/^ড\.\s*|^ডক্টর\s*|^অধ্যাপক\s*|^কবি\s*|^সাহিত্যিক\s*/, (m) =>
      s.includes('শহীদুল্লাহ') || s.includes('এনামুল হক') ? 'ড. ' : '',
    )
    .replace(/বঙ্কিমচন্দ্র চট্টোপাধ্যায়.*/, 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়')
    .replace(/রবীন্দ্রনাথ ঠাকুর.*/, 'রবীন্দ্রনাথ ঠাকুর')
    .replace(/কাজী নজরুল ইসলাম.*/, 'কাজী নজরুল ইসলাম')
    .replace(/মাইকেল মধুসূদন দত্ত.*/, 'মাইকেল মধুসূদন দত্ত')
    .replace(/ঈশ্বরচন্দ্র বিদ্যাসাগর.*/, 'ঈশ্বরচন্দ্র বিদ্যাসাগর')
    .replace(/শরৎচন্দ্র চট্টোপাধ্যায়.*/, 'শরৎচন্দ্র চট্টোপাধ্যায়')
    .replace(/জসীম উদ্দীন|জসীমউদদীন/, 'জসীমউদ্দীন')
    .replace(/বেগম রোকেয়া.*/, 'বেগম রোকেয়া সাখাওয়াত হোসেন')
    .replace(/বেগম সুফিয়া কামাল/, 'সুফিয়া কামাল')
    .replace(/মীর মশাররফ হোসেন.*/, 'মীর মশাররফ হোসেন')
    .replace(/সৈয়দ ওয়ালীউল্লাহ.*/, 'সৈয়দ ওয়ালীউল্লাহ')
    .replace(/শামসুর রহমান/, 'শামসুর রাহমান')
    .replace(/দীনবন্ধু মিত্র.*/, 'দীনবন্ধু মিত্র')
    .replace(/প্যারীচাঁদ মিত্র.*/, 'প্যারীচাঁদ মিত্র')
    .replace(/দ্বিজেন্দ্রলাল রায়.*/, 'দ্বিজেন্দ্রলাল রায়')
    .replace(/প্রমথ চৌধুরী.*/, 'প্রমথ চৌধুরী')
    .replace(/মুনীর চৌধুরী.*/, 'মুনীর চৌধুরী')
    .replace(/দিলাারা হাশেম/, 'দিলারা হাশেম')
    .replace(/শহীদুল্লাহ কায়সার/, 'শহীদুল্লা কায়সার')
    .replace(/আব্দুল গাফফার চৌধুরী/, 'আবদুল গাফফার চৌধুরী')
    .replace(/ড\.\s*সুনীতিকুমার চট্টোপাধ্যায়/, 'সুনীতিকুমার চট্টোপাধ্যায়')
    .trim();
  if (INVALID_WRITERS.has(s.toLowerCase()) || s.length < 3 || /^\d+$/.test(s) || /লিখিত|বিসিএস|পরীক্ষা/.test(s)) return '';
  return s;
}

function analyzeExamCitation(examStr: string): { examCount: number; isPost2020: boolean; latestYear: number } {
  const s = String(examStr || '').trim();
  if (!s || /^AI গুরুত্বপূর্ণ/i.test(s)) return { examCount: 0, isPost2020: false, latestYear: 0 };

  const en = toEnDigits(s);
  const parts = s.split(/[;|]/).map((x) => x.trim()).filter(Boolean);
  const examCount = Math.max(1, parts.length);

  let latestYear = 0;
  for (const m of en.matchAll(/\b(19\d{2}|20\d{2})\b/g)) {
    const yr = Number(m[1]);
    if (yr > latestYear && yr <= 2029) latestYear = yr;
  }
  for (const m of en.matchAll(/[-'’](\d{2})(?:\b|[^\d])/g)) {
    const yy = Number(m[1]);
    const full = yy >= 80 ? 1900 + yy : yy <= 29 ? 2000 + yy : 0;
    if (full > latestYear) latestYear = full;
  }
  for (const m of en.matchAll(/\b(4[1-9]|5[0-5])\s*(?:তম|st|nd|rd|th)?\s*(?:বিসিএস|bcs)/gi)) {
    const ed = Number(m[1]);
    const approxYear = ed === 41 || ed === 42 || ed === 43 ? 2021 : ed === 44 ? 2022 : ed === 45 ? 2023 : ed === 46 ? 2024 : 2025;
    if (approxYear > latestYear) latestYear = approxYear;
  }
  return { examCount, isPost2020: latestYear >= 2021, latestYear };
}

const PRIORITY_LIST: Array<{ name: string; tier: 1 | 2 | 3 }> = [
  { name: 'রবীন্দ্রনাথ ঠাকুর', tier: 1 },
  { name: 'কাজী নজরুল ইসলাম', tier: 1 },
  { name: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', tier: 1 },
  { name: 'মাইকেল মধুসূদন দত্ত', tier: 1 },
  { name: 'ঈশ্বরচন্দ্র বিদ্যাসাগর', tier: 1 },
  { name: 'শরৎচন্দ্র চট্টোপাধ্যায়', tier: 1 },
  { name: 'মীর মশাররফ হোসেন', tier: 1 },
  { name: 'বেগম রোকেয়া সাখাওয়াত হোসেন', tier: 1 },
  { name: 'জসীমউদ্দীন', tier: 1 },
  { name: 'জীবনানন্দ দাশ', tier: 1 },
  { name: 'প্যারীচাঁদ মিত্র', tier: 1 },
  { name: 'দীনবন্ধু মিত্র', tier: 1 },
  { name: 'দ্বিজেন্দ্রলাল রায়', tier: 1 },
  { name: 'প্রমথ চৌধুরী', tier: 1 },
  { name: 'সৈয়দ ওয়ালীউল্লাহ', tier: 1 },
  { name: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', tier: 2 },
  { name: 'মানিক বন্দ্যোপাধ্যায়', tier: 2 },
  { name: 'তারাশঙ্কর বন্দ্যোপাধ্যায়', tier: 2 },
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
for (const e of PRIORITY_LIST) PRIORITY_NORM_MAP.set(normMatch(e.name), e.tier);

function getPriorityTier(writerName: string, chapterName: string): 1 | 2 | 3 | undefined {
  const nw = normMatch(writerName);
  if (nw && PRIORITY_NORM_MAP.has(nw)) return PRIORITY_NORM_MAP.get(nw);
  const nc = normMatch(chapterName);
  if (nc && PRIORITY_NORM_MAP.has(nc)) return PRIORITY_NORM_MAP.get(nc);
  return undefined;
}

function parseAnswerKeyMap(raw: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!raw || !raw.trim()) return map;
  const cleaned = toEnDigits(normBn(raw)).replace(/উত্তরপত্র\s*[:ঃ]?\s*/g, ' ');
  const re = /(\d{1,3})\s*[.)]\s*([কখগঘ])/g;
  const matches = [...cleaned.matchAll(re)];
  for (let i = 0; i < matches.length; i++) {
    const num = matches[i][1];
    const letter = matches[i][2];
    const start = (matches[i].index || 0) + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index || cleaned.length : cleaned.length;
    const text = cleaned.slice(start, end).replace(/[,;।]+$/, '').trim();
    map.set(num, text ? `${letter}) ${text}` : `${letter})`);
  }
  return map;
}

function matchOptionByLetterOrText(options: string[], rawAns: string): string {
  const a = normBn(String(rawAns || '').trim());
  if (!a || options.length === 0) return a;
  const na = normMatch(a);
  const exact = options.find((o) => normMatch(o) === na);
  if (exact) return exact;
  const lm = a.match(/^([কখগঘ])\s*[.)]?/);
  if (lm) {
    const letter = lm[1];
    const byLetter = options.find((o) => o.trim().startsWith(letter));
    if (byLetter) return byLetter;
  }
  const stripped = normMatch(a.replace(/^[কখগঘ]\s*[.)]?\s*/, ''));
  if (stripped.length >= 2) {
    const byText = options.find((o) => normMatch(o).includes(stripped));
    if (byText) return byText;
  }
  return a;
}

function cleanOptions(opts: unknown): string[] {
  if (!Array.isArray(opts)) return [];
  const letters = ['ক', 'খ', 'গ', 'ঘ'];
  return opts
    .map((o, idx) => {
      const s = normBn(String(o || '').trim());
      if (!s) return '';
      if (/^[কখগঘ]\s*[.)]/.test(s)) return s.replace(/^([কখগঘ])\s*[.)]\s*/, '$1) ');
      return idx < 4 ? `${letters[idx]}) ${s}` : s;
    })
    .filter(Boolean);
}

interface BookRecord {
  questionType: 'mcq' | 'written';
  part: 1 | 2;
  questionText: string;
  options: string[];
  correctAnswer: string;
  originalExplanation: string;
  aiExplanation: string;
  writerName: string;
  chapterName: string;
  period: string;
  subtopic: string;
  literaryWork: string;
  examNameYear: string;
  pdfPage: number;
  printedPage: string;
  needsReview: boolean;
  source: 'legacy' | 'rescan';
  _norm: string;
  _bg: Set<string>;
}

function mergeInto(target: BookRecord, incoming: BookRecord) {
  // Always prefer an answered MCQ
  if ((!target.correctAnswer || target.correctAnswer.length <= 2) && incoming.correctAnswer) {
    target.correctAnswer = incoming.correctAnswer;
    if (incoming.options.length >= target.options.length) {
      target.options = incoming.options;
    }
  }
  if (target.options.length < 4 && incoming.options.length === 4 && incoming.correctAnswer) {
    target.options = incoming.options;
    target.correctAnswer = matchOptionByLetterOrText(incoming.options, incoming.correctAnswer);
  }
  // Keep richer originalExplanation
  const tHasOrig = target.originalExplanation && target.originalExplanation !== 'Explanation not available';
  const iHasOrig = incoming.originalExplanation && incoming.originalExplanation !== 'Explanation not available';
  if (!tHasOrig && iHasOrig) {
    target.originalExplanation = incoming.originalExplanation;
  } else if (iHasOrig && incoming.questionType === 'written' && incoming.originalExplanation.length > target.originalExplanation.length) {
    target.originalExplanation = incoming.originalExplanation;
  }
  // Keep aiExplanation
  if (!target.aiExplanation && incoming.aiExplanation) {
    target.aiExplanation = incoming.aiExplanation;
  }
  // Keep richer exam citation
  if ((incoming.examNameYear || '').length > (target.examNameYear || '').length) {
    target.examNameYear = incoming.examNameYear;
  }
  if (!target.writerName && incoming.writerName) {
    target.writerName = incoming.writerName;
    target.chapterName = incoming.writerName;
  }
  if (!target.literaryWork && incoming.literaryWork) {
    target.literaryWork = incoming.literaryWork;
  }
  if (target.questionType === 'mcq' && target.options.length > 0 && target.correctAnswer) {
    target.needsReview = false;
  }
}

function isGoodWrittenItem(qText: string, ansText: string, examStr: string, file: string): { keep: boolean; isQuote: boolean; cleanedQ: string; cleanedA: string } {
  const q = normBn(qText).trim();
  const a = normBn(ansText).trim();
  if (!q || q.length < 6) return { keep: false, isQuote: false, cleanedQ: q, cleanedA: a };

  const isQuotePage = /^p2_08[234]_/.test(file);
  if (isQuotePage && a.length > 0 && a.length < 80 && !/\?/.test(q) && !/লিখুন|আলোচনা|ব্যাখ্যা|বিশ্লেষণ|ধারণা|পরিচয়/.test(q)) {
    let cleanedQ = q.replace(/^\s*[০-৯0-9]+\s*[.)।:-]\s*/, '').trim();
    const dashParts = cleanedQ.split(/\s*[-–—]\s*/);
    if (dashParts.length >= 2 && a && normMatch(dashParts[dashParts.length - 1]).slice(0, 6) === normMatch(a).slice(0, 6)) {
      cleanedQ = dashParts.slice(0, -1).join(' - ').trim();
    }
    if (!/কার|কে লিখেছেন|রচয়িতা/.test(cleanedQ)) {
      cleanedQ = `${cleanedQ}\n— উদ্ধৃতিটি কার রচনা?`;
    }
    return { keep: Boolean(a), isQuote: true, cleanedQ, cleanedA: a };
  }

  if (a.length < 15 && !/\?/.test(q) && !examStr.trim() && !/লিখুন|আলোচনা|ব্যাখ্যা|বিশ্লেষণ|ধারণা|পরিচয়/.test(q)) {
    return { keep: false, isQuote: false, cleanedQ: q, cleanedA: a };
  }
  return { keep: true, isQuote: false, cleanedQ: q, cleanedA: a };
}

function main() {
  const exactIndex = new Map<string, BookRecord>();
  const pageBuckets = new Map<string, BookRecord[]>();
  const allBook: BookRecord[] = [];

  function findDuplicate(rec: BookRecord): BookRecord | null {
    const exactKey = `${rec.questionType}:${rec._norm}`;
    const exact = exactIndex.get(exactKey);
    if (exact) return exact;

    // Fuzzy bigram Dice check against same page AND adjacent pages (±1) of same part!
    const threshold = rec.questionType === 'mcq' ? 0.72 : 0.70;
    for (const dp of [0, -1, 1]) {
      const bucket = pageBuckets.get(`${rec.part}:${rec.pdfPage + dp}:${rec.questionType}`);
      if (!bucket) continue;
      let best: BookRecord | null = null;
      let bestScore = threshold;
      for (const cand of bucket) {
        // Also avoid falsely merging two distinct MCQs whose options are completely different AND shorter question is short
        const score = diceSimilarity(rec._bg, cand._bg);
        if (score >= bestScore) {
          if (rec.questionType === 'mcq' && score < 0.85) {
            // Check option overlap if both have 4 options
            const optA = bigrams(rec.options.map((o) => o.replace(/^[কখগঘ]\)\s*/, '')).join(' '));
            const optB = bigrams(cand.options.map((o) => o.replace(/^[কখগঘ]\)\s*/, '')).join(' '));
            const optSim = diceSimilarity(optA, optB);
            if (optSim < 0.35 && rec.options.length === 4 && cand.options.length === 4) continue;
          }
          bestScore = score;
          best = cand;
        }
      }
      if (best) return best;
    }
    return null;
  }

  function addRecord(rec: BookRecord): boolean {
    if (!rec._norm || rec._norm.length < 4) return false;
    const dup = findDuplicate(rec);
    if (dup) {
      mergeInto(dup, rec);
      return false;
    }
    exactIndex.set(`${rec.questionType}:${rec._norm}`, rec);
    const bk = `${rec.part}:${rec.pdfPage}:${rec.questionType}`;
    if (!pageBuckets.has(bk)) pageBuckets.set(bk, []);
    pageBuckets.get(bk)!.push(rec);
    allBook.push(rec);
    return true;
  }

  // PASS 1: Load LEGACY verified OCR checkpoints FIRST (cleaner Gemini 3.5 Bengali + aiExplanations + verified answer keys!)
  const pagesInfo: any[] = [];
  let legacyCount = 0;
  for (const src of [
    { part: 1 as const, dir: CKPT_DIR_P1, total: 80 },
    { part: 2 as const, dir: CKPT_DIR_P2, total: 85 },
  ]) {
    for (let p = 1; p <= src.total; p++) {
      const f = path.join(src.dir, `page_${String(p).padStart(3, '0')}.json`);
      if (!fs.existsSync(f)) continue;
      const data = JSON.parse(fs.readFileSync(f, 'utf8'));
      const qs = Array.isArray(data.questions) ? data.questions : [];
      pagesInfo.push({
        part: src.part,
        pdfPage: p,
        printedPages: data.printedPages || '',
        sectionHeading: data.sectionHeading || '',
        status: data.status || 'ok',
        reviewNote: data.reviewNote || '',
        questionCount: qs.length,
      });

      for (const q of qs) {
        const qText = normBn(String(q.questionText || '').trim());
        if (!qText) continue;
        const options = cleanOptions(q.options);
        const questionType: 'mcq' | 'written' = options.length === 0 ? 'written' : (q.questionType === 'written' ? 'written' : 'mcq');
        const ans = matchOptionByLetterOrText(options, String(q.correctAnswer || '').trim());
        const writer = normalizeWriter(String(q.writerName || ''));
        const rawCh = normBn(String(q.chapterName || '').trim());
        const isWriter = Boolean(writer);
        const chName = isWriter ? writer : (!INVALID_WRITERS.has(rawCh.toLowerCase()) && rawCh ? rawCh : 'সাধারণ বাংলা সাহিত্য');
        const subtopic = (SUBTOPICS as readonly string[]).includes(q.subtopic) ? q.subtopic : 'পরীক্ষায় আসা প্রশ্ন';
        const norm = normQuestionKey(qText);

        if (
          addRecord({
            questionType,
            part: src.part,
            questionText: qText,
            options,
            correctAnswer: ans,
            originalExplanation: normBn(String(q.originalExplanation || '').trim()) || 'Explanation not available',
            aiExplanation: normBn(String(q.aiExplanation || '').trim()),
            writerName: isWriter ? chName : '',
            chapterName: chName,
            period: String(q.period || '').trim() || 'আধুনিক যুগ',
            subtopic,
            literaryWork: normBn(String(q.literaryWork || '').trim()),
            examNameYear: normBn(String(q.examNameYear || '').trim()),
            pdfPage: p,
            printedPage: normBn(String(q.printedPage || data.printedPages || '').trim()),
            needsReview: Boolean(q.needsReview) && !(questionType === 'mcq' && ans),
            source: 'legacy',
            _norm: norm,
            _bg: bigrams(norm),
          })
        ) {
          legacyCount++;
        }
      }
    }
  }
  console.log(`Pass 1 (Legacy verified OCR): ${legacyCount} unique base questions`);

  // PASS 2: Merge ALL 300 upright-split rescan halves (adds ALL missed MCQs, ALL 342 essay written Qs, and 72 quotes!)
  const rescanFiles = fs.readdirSync(RESCAN_DIR).filter((f) => f.endsWith('.json')).sort();
  const halves = rescanFiles.map((f) => ({
    file: f,
    data: JSON.parse(fs.readFileSync(path.join(RESCAN_DIR, f), 'utf8')),
  }));
  const akMaps = halves.map((h) => parseAnswerKeyMap(h.data.answerKeyRaw || ''));

  let addedMcq = 0, addedWritten = 0, addedQuotes = 0, mergedMcq = 0, mergedWr = 0, akBackfilled = 0;

  for (let i = 0; i < halves.length; i++) {
    const { file, data } = halves[i];
    const part: 1 | 2 = data.part === 2 ? 2 : 1;
    const pdfPage = Number(data.pdfPage || 0);
    const printedPage = normBn(String(data.printedPage || '').trim());
    const ownAk = akMaps[i];
    const nextAk = i + 1 < halves.length && halves[i + 1].data.part === part ? akMaps[i + 1] : new Map<string, string>();
    const next2Ak = i + 2 < halves.length && halves[i + 2].data.part === part ? akMaps[i + 2] : new Map<string, string>();

    for (const m of data.mcqs || []) {
      const qText = normBn(String(m.questionText || '').trim());
      if (!qText || qText.length < 4) continue;
      const options = cleanOptions(m.options);
      if (options.length < 2) continue;

      let ans = normBn(String(m.correctAnswer || '').trim());
      if (!ans) {
        const numKey = toEnDigits(String(m.num || '')).replace(/\D/g, '');
        if (numKey) {
          const fromKey = ownAk.get(numKey) || nextAk.get(numKey) || next2Ak.get(numKey) || '';
          if (fromKey) {
            ans = matchOptionByLetterOrText(options, fromKey);
            akBackfilled++;
          }
        }
      } else {
        ans = matchOptionByLetterOrText(options, ans);
      }

      const writer = normalizeWriter(String(m.writerName || ''));
      const rawCh = normBn(String(m.chapterName || data.heading || '').trim());
      const isWriter = Boolean(writer);
      const chName = isWriter ? writer : (!INVALID_WRITERS.has(rawCh.toLowerCase()) && rawCh ? rawCh : 'সাধারণ বাংলা সাহিত্য');
      const subtopic = (SUBTOPICS as readonly string[]).includes(m.subtopic) ? m.subtopic : 'পরীক্ষায় আসা প্রশ্ন';
      const norm = normQuestionKey(qText);

      const added = addRecord({
        questionType: 'mcq',
        part,
        questionText: qText,
        options,
        correctAnswer: ans,
        originalExplanation: normBn(String(m.originalExplanation || '').trim()) || 'Explanation not available',
        aiExplanation: '',
        writerName: isWriter ? chName : '',
        chapterName: chName,
        period: String(m.period || '').trim() || 'আধুনিক যুগ',
        subtopic,
        literaryWork: normBn(String(m.literaryWork || '').trim()),
        examNameYear: normBn(String(m.examNameYear || '').trim()),
        pdfPage,
        printedPage,
        needsReview: !ans,
        source: 'rescan',
        _norm: norm,
        _bg: bigrams(norm),
      });
      if (added) addedMcq++;
      else mergedMcq++;
    }

    for (const w of data.written || []) {
      const check = isGoodWrittenItem(
        String(w.questionText || ''),
        String(w.printedAnswer || ''),
        String(w.examNameYear || ''),
        file,
      );
      if (!check.keep) continue;

      const writer = normalizeWriter(String(w.writerName || ''));
      const rawCh = normBn(String(w.chapterName || data.heading || '').trim());
      const isWriter = Boolean(writer);
      const chName = check.isQuote
        ? 'রচনা ও উদ্ধৃতি'
        : isWriter
          ? writer
          : (!INVALID_WRITERS.has(rawCh.toLowerCase()) && rawCh ? rawCh : 'সাধারণ বাংলা সাহিত্য');
      const subtopic = check.isQuote
        ? 'রচনা ও উক্তি'
        : (SUBTOPICS as readonly string[]).includes(w.subtopic)
          ? w.subtopic
          : 'পরীক্ষায় আসা প্রশ্ন';
      const norm = normQuestionKey(check.cleanedQ);

      const added = addRecord({
        questionType: 'written',
        part,
        questionText: check.cleanedQ,
        options: [],
        correctAnswer: check.isQuote ? check.cleanedA : '',
        originalExplanation: check.cleanedA || 'Explanation not available',
        aiExplanation: '',
        writerName: isWriter ? writer : '',
        chapterName: chName,
        period: String(w.period || '').trim() || 'আধুনিক যুগ',
        subtopic,
        literaryWork: normBn(String(w.literaryWork || '').trim()),
        examNameYear: normBn(String(w.examNameYear || '').trim()),
        pdfPage,
        printedPage,
        needsReview: false,
        source: 'rescan',
        _norm: norm,
        _bg: bigrams(norm),
      });
      if (added) {
        if (check.isQuote) addedQuotes++;
        else addedWritten++;
      } else {
        mergedWr++;
      }
    }
  }
  console.log(`Pass 2 (Rescan 300 halves): +${addedMcq} NEW MCQs (merged ${mergedMcq}), +${addedWritten} NEW Written (merged ${mergedWr}), +${addedQuotes} NEW Quotes | akBackfilled=${akBackfilled}`);

  // Build final chapters map & question records
  const chaptersMap = new Map<string, any>();
  const finalQuestions: any[] = [];
  const seenGlobal = new Set<string>();
  let importantPost2020Count = 0;
  let qSeq = 1;

  for (const q of allBook) {
    const isWriter = Boolean(q.writerName && q.chapterName === q.writerName);
    const chId = slugId(isWriter ? 'w' : 'g', q.chapterName);
    const { examCount, isPost2020, latestYear } = analyzeExamCitation(q.examNameYear);
    const isImportant = isPost2020 && examCount >= 1;
    if (isImportant) importantPost2020Count++;

    const priorityTier = isWriter ? getPriorityTier(q.chapterName, q.chapterName) : getPriorityTier('', q.chapterName);

    if (!chaptersMap.has(chId)) {
      chaptersMap.set(chId, {
        id: chId,
        name: q.chapterName,
        isWriter,
        period: q.period || 'আধুনিক যুগ',
        questionCount: 0,
        importantCount: 0,
        priorityTier,
        subtopics: {},
      });
    }
    const ch = chaptersMap.get(chId)!;
    ch.questionCount++;
    if (isImportant) ch.importantCount++;
    if (!ch.priorityTier && priorityTier) ch.priorityTier = priorityTier;
    ch.subtopics[q.subtopic] = (ch.subtopics[q.subtopic] || 0) + 1;

    seenGlobal.add(normMatch(q.questionText));
    finalQuestions.push({
      id: `q_${q.part}_${qSeq++}`,
      part: q.part,
      questionType: q.questionType,
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      originalExplanation: q.originalExplanation || 'Explanation not available',
      aiExplanation: q.aiExplanation || '',
      writerName: q.writerName || '',
      chapterId: chId,
      chapterName: q.chapterName,
      period: q.period || 'আধুনিক যুগ',
      subtopic: q.subtopic,
      literaryWork: q.literaryWork || '',
      examNameYear: q.examNameYear || '',
      examCount,
      latestYear,
      isImportant,
      ...(priorityTier ? { priorityTier } : {}),
      pdfPage: q.pdfPage,
      printedPage: q.printedPage || '',
      needsReview: Boolean(q.needsReview),
    });
  }

  // PASS 3: Merge AI Priority-Writer MCQs (STRICTLY isImportant: false, NOT in Star ★!)
  let aiAdded = 0;
  for (const aiFile of AI_FILES) {
    if (!fs.existsSync(aiFile)) continue;
    const items = JSON.parse(fs.readFileSync(aiFile, 'utf8'));
    for (const item of items) {
      const qText = String(item.questionText || '').trim();
      const n = normMatch(qText);
      if (!n || seenGlobal.has(n)) continue;
      seenGlobal.add(n);

      const writer = normalizeWriter(String(item.writerName || ''));
      const chName = normalizeWriter(String(item.chapterName || writer));
      let chId = item.chapterId || slugId('w', chName);
      if (!chaptersMap.has(chId)) {
        const matchExisting = [...chaptersMap.values()].find(
          (c) => normMatch(c.name) === normMatch(chName) && c.isWriter,
        );
        if (matchExisting) chId = matchExisting.id;
      }

      const tier: 1 | 2 | 3 = item.tier === 1 ? 1 : item.tier === 2 ? 2 : 3;
      const tierLabel = tier === 1 ? '১ম অগ্রাধিকার' : tier === 2 ? '২য় অগ্রাধিকার' : '৩য় অগ্রাধিকার';
      const subtopic = (SUBTOPICS as readonly string[]).includes(item.subtopic) ? item.subtopic : 'গুরুত্বপূর্ণ তথ্য';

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
      ch.questionCount++;
      ch.priorityTier = ch.priorityTier ? Math.min(ch.priorityTier, tier) : tier;
      ch.subtopics[subtopic] = (ch.subtopics[subtopic] || 0) + 1;

      finalQuestions.push({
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
        isImportant: false,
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
    processedPdfPages: 165,
    part1Pages: 80,
    part2Pages: 85,
    extractedAt: new Date().toISOString(),
    totalQuestions: finalQuestions.length,
    totalImportant: importantPost2020Count,
    totalAiQuestions: aiAdded,
    totalPriorityQuestions: finalQuestions.filter((q) => Boolean(q.priorityTier)).length,
    totalWriters: chapters.filter((c) => c.isWriter).length,
    totalChapters: chapters.length,
    pages: pagesInfo,
    chapters,
    questions: finalQuestions,
  };

  const json = JSON.stringify(payload);
  fs.writeFileSync(OUT_FILE, json, 'utf8');
  fs.writeFileSync(PUBLIC_OUT, json, 'utf8');

  const bookOnly = finalQuestions.filter((q) => !q.isAiGenerated);
  const bookMcq = bookOnly.filter((q) => q.questionType === 'mcq');
  const bookWr = bookOnly.filter((q) => q.questionType === 'written');
  const quoteWr = bookWr.filter((q) => q.chapterName === 'রচনা ও উদ্ধৃতি');
  const essayWr = bookWr.filter((q) => q.chapterName !== 'রচনা ও উদ্ধৃতি');
  const mcqNoAns = bookMcq.filter((q) => !q.correctAnswer).length;

  console.log('\n=== CLEAN DEDUPED FULL RE-SCAN DATABASE ===');
  console.log(`Book OCR TOTAL: ${bookOnly.length} (MCQ: ${bookMcq.length}, Written TOTAL: ${bookWr.length} [Exam/Essay: ${essayWr.length}, Quotes: ${quoteWr.length}])`);
  console.log(`  Book MCQ missing answer: ${mcqNoAns}`);
  console.log(`  File 1 written: ${bookWr.filter((q) => q.part === 1).length} | File 2 written: ${bookWr.filter((q) => q.part === 2).length}`);
  console.log(`AI Priority MCQs (NOT starred): ${aiAdded}`);
  console.log(`GRAND TOTAL questions: ${finalQuestions.length}`);
  console.log(`Star ★ post-2020 important: ${importantPost2020Count}`);
  console.log(`Total writers: ${payload.totalWriters} | Total chapters: ${payload.totalChapters}`);
  console.log(`Size: ${(Buffer.byteLength(json) / 1024).toFixed(1)} KB`);
}

main();
