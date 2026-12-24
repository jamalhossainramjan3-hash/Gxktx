import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const META_FILE = path.resolve(process.cwd(), 'data/rescan_meta.json');
const OUT_DIR = path.resolve(process.cwd(), 'data/rescan_halves');
const TMP_DIR = '/tmp/rescan_upright_halves';

// Models with fresh daily quota (ordered by quality/speed)
const MODEL_POOL = [
  'gemini-3.1-flash-lite',
  'gemini-3.1-flash-lite-preview',
];

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isUpsideDown: {
      type: Type.BOOLEAN,
      description: 'True ONLY if the Bengali text on this image is upside-down (180 degrees inverted) or sideways (90/270 degrees rotated).',
    },
    neededRotateCW: {
      type: Type.INTEGER,
      description: 'Clockwise degrees needed if not upright: 0 if upright, 90, 180, or 270.',
    },
    printedPage: { type: Type.STRING, description: 'Printed book page number visible at the top/corner e.g. "১৬৮" or "১৭৯".' },
    heading: { type: Type.STRING, description: 'Chapter or writer heading in Bengali on this page.' },
    answerKeyRaw: {
      type: Type.STRING,
      description: 'Exact verbatim text of ANY "উত্তরপত্র" answer-key box visible on this page (do NOT include these as questions!). Empty string if none.',
    },
    mcqs: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          num: { type: Type.STRING },
          questionText: { type: Type.STRING, description: 'COMPLETE verbatim Bengali MCQ question text.' },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'All options prefixed e.g. ["ক) ...", "খ) ...", "গ) ...", "ঘ) ..."].',
          },
          correctAnswer: {
            type: Type.STRING,
            description: 'Exact matched option text from উত্তরপত্র on this page (e.g. "গ) বেগম রোকেয়া"), or "" if উত্তরপত্র is on a different page.',
          },
          originalExplanation: {
            type: Type.STRING,
            description: 'Exact printed explanation/বি.দ্র. below the question or in উত্তরপত্র, else "Explanation not available".',
          },
          writerName: { type: Type.STRING, description: 'Canonical Bengali writer name if writer-specific, else "".' },
          chapterName: { type: Type.STRING, description: 'Writer name if writer-specific, else general Bengali literature chapter name.' },
          period: { type: Type.STRING, description: 'প্রাচীন যুগ / মধ্যযুগ / আধুনিক যুগ' },
          subtopic: { type: Type.STRING, description: 'One of: জীবনী, উপন্যাস, নাটক, কাব্য ও কবিতা, প্রবন্ধ, ছোটগল্প, সাহিত্যকর্ম, ছদ্মনাম ও উপাধি, পত্রপত্রিকা ও সংগঠন, মুক্তিযুদ্ধ ও ভাষা আন্দোলন, রচনা ও উক্তি, গুরুত্বপূর্ণ তথ্য, পরীক্ষায় আসা প্রশ্ন' },
          literaryWork: { type: Type.STRING },
          examNameYear: { type: Type.STRING, description: 'ALL exact exam names & years printed beside the question, separated by "; ". Empty if none.' },
        },
        required: ['num', 'questionText', 'options', 'correctAnswer', 'originalExplanation', 'writerName', 'chapterName', 'period', 'subtopic', 'literaryWork', 'examNameYear'],
      },
    },
    written: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          num: { type: Type.STRING },
          questionText: { type: Type.STRING, description: 'COMPLETE verbatim Bengali written exam question (e.g. under লিখিত প্রস্তুতি, [XXতম লিখিত], or numbered explanatory question without ক/খ/গ/ঘ options).' },
          printedAnswer: {
            type: Type.STRING,
            description: 'COMPLETE verbatim printed answer/explanation beneath the written question. Empty string only if no answer is printed.',
          },
          writerName: { type: Type.STRING },
          chapterName: { type: Type.STRING },
          period: { type: Type.STRING },
          subtopic: { type: Type.STRING },
          literaryWork: { type: Type.STRING },
          examNameYear: { type: Type.STRING, description: 'Exact exam name & year e.g. "৩৪তম লিখিত", "৪৬তম লিখিত", etc.' },
        },
        required: ['num', 'questionText', 'printedAnswer', 'writerName', 'chapterName', 'period', 'subtopic', 'literaryWork', 'examNameYear'],
      },
    },
  },
  required: ['isUpsideDown', 'neededRotateCW', 'printedPage', 'heading', 'answerKeyRaw', 'mcqs', 'written'],
};

const PROMPT = `You are a high-precision Bengali BCS Literature textbook OCR extractor.
This image is ONE single printed book page from "ওরাকল বিসিএস — বাংলা সাহিত্য".

Extract EVERY SINGLE QUESTION visible on this page with ZERO omissions:
1. If the text is upside-down or rotated, set isUpsideDown=true and neededRotateCW to the exact clockwise degrees (90, 180, or 270) needed to make it upright, and return empty arrays.
2. Otherwise (text is upright & readable):
   - "mcqs": Extract EVERY multiple-choice question that has options (ক, খ, গ, ঘ). Keep exact Bengali text, ALL options prefixed "ক) ", "খ) ", "গ) ", "ঘ) ", ALL exam name/year citations verbatim separated by "; ". Match correctAnswer from the "উত্তরপত্র" box if visible on this page (full option string e.g. "গ) বেগম রোকেয়া"), else "".
   - NEVER turn entries from a "উত্তরপত্র" answer-key box into MCQ questions! Instead copy the raw "উত্তরপত্র" text into "answerKeyRaw".
   - "written": Extract EVERY written exam question on this page — including sections labeled "লিখিত প্রস্তুতি", "লিখিত প্রশ্ন", "বিসিএস লিখিত", or numbered Q&A items with [XXতম লিখিত] or essay/short-answer prompts ("আলোচনা করুন", "ব্যাখ্যা দিন", "লিখুন", "কী বোঝায়?", etc.) that do NOT have ক/খ/গ/ঘ options. Copy the COMPLETE verbatim printed answer into "printedAnswer".
   - Do NOT turn pure textbook biography bullets, chronological lists, or reference tables (with no question prompt) into written questions!
   - Keep Bengali spelling and যুক্তাক্ষর faithful to the printed page.`;

function getDims(p: string): { w: number; h: number } {
  const [w, h] = execSync(`identify -format "%w %h" "${p}"`).toString().trim().split(' ').map(Number);
  return { w, h };
}

function cropSpreadHalves(uprightPath: string, outPrefix: string): [string, string] {
  const { w, h } = getDims(uprightPath);
  const halfW = Math.round(w * 0.515);
  const rightX = Math.round(w * 0.485);
  const leftPath = `${outPrefix}_L.jpg`;
  const rightPath = `${outPrefix}_R.jpg`;
  execSync(`convert "${uprightPath}" -crop "${halfW}x${h}+0+0" +repage -quality 88 "${leftPath}"`);
  execSync(`convert "${uprightPath}" -crop "${halfW}x${h}+${rightX}+0" +repage -quality 88 "${rightPath}"`);
  return [leftPath, rightPath];
}

function prepareSheetHalves(part: 1 | 2, pdfPage: number, meta: any): Array<{ id: string; side: 'L' | 'R' | 'S'; imgPath: string }> {
  const srcImg = part === 1
    ? `/tmp/ocr_book/page_${String(pdfPage).padStart(3, '0')}.jpg`
    : `/tmp/ocr_book_p2/page_${String(pdfPage).padStart(3, '0')}.jpg`;
  if (!fs.existsSync(srcImg)) return [];

  const { w, h } = getDims(srcImg);
  const base = path.join(TMP_DIR, `p${part}_${String(pdfPage).padStart(3, '0')}`);
  const isSingle = meta?.layout === 'single';

  // If already upright single page (e.g. f2_p061)
  if (isSingle && h >= w) {
    const out = `${base}_S.jpg`;
    if (!fs.existsSync(out)) execSync(`convert "${srcImg}" -quality 88 "${out}"`);
    return [{ id: `p${part}_${String(pdfPage).padStart(3, '0')}_S`, side: 'S', imgPath: out }];
  }

  // Landscape spread (already horizontal!)
  if (w > h) {
    const rot = meta?.rotateCW === 180 ? 180 : 0;
    const upright = `${base}_U.jpg`;
    if (!fs.existsSync(`${base}_L.jpg`) || !fs.existsSync(`${base}_R.jpg`)) {
      execSync(`convert "${srcImg}" ${rot ? `-rotate ${rot}` : ''} -quality 88 "${upright}"`);
      cropSpreadHalves(upright, base);
      try { fs.unlinkSync(upright); } catch {}
    }
    return [
      { id: `p${part}_${String(pdfPage).padStart(3, '0')}_L`, side: 'L', imgPath: `${base}_L.jpg` },
      { id: `p${part}_${String(pdfPage).padStart(3, '0')}_R`, side: 'R', imgPath: `${base}_R.jpg` },
    ];
  }

  // Portrait spread (rotated 90 or 270!)
  const rot = meta?.rotateCW === 90 ? 90 : meta?.rotateCW === 270 ? 270 : 270;
  const upright = `${base}_U.jpg`;
  if (!fs.existsSync(`${base}_L.jpg`) || !fs.existsSync(`${base}_R.jpg`)) {
    execSync(`convert "${srcImg}" -rotate ${rot} -quality 88 "${upright}"`);
    cropSpreadHalves(upright, base);
    try { fs.unlinkSync(upright); } catch {}
  }
  return [
    { id: `p${part}_${String(pdfPage).padStart(3, '0')}_L`, side: 'L', imgPath: `${base}_L.jpg` },
    { id: `p${part}_${String(pdfPage).padStart(3, '0')}_R`, side: 'R', imgPath: `${base}_R.jpg` },
  ];
}

let modelIdx = 0;
let lastCallAt = 0;
const MIN_GAP_MS = Number(process.env.MIN_GAP_MS || 2400); // ~25 RPM across 2 models or safe spacing
let dailyExhausted = new Set<string>();

async function callModel(imgPath: string): Promise<any | 'DAILY_QUOTA' | null> {
  const b64 = fs.readFileSync(imgPath).toString('base64');

  for (let attempt = 0; attempt < 5; attempt++) {
    const avail = MODEL_POOL.filter((m) => !dailyExhausted.has(m));
    if (avail.length === 0) return 'DAILY_QUOTA';
    const model = avail[modelIdx++ % avail.length];

    const now = Date.now();
    const waitGap = Math.max(0, MIN_GAP_MS - (now - lastCallAt));
    if (waitGap > 0) await new Promise((r) => setTimeout(r, waitGap));
    lastCallAt = Date.now();

    try {
      const r = await Promise.race([
        ai.models.generateContent({
          model,
          contents: [
            { inlineData: { mimeType: 'image/jpeg', data: b64 } },
            PROMPT,
          ],
          config: {
            responseMimeType: 'application/json',
            responseSchema: SCHEMA,
            thinkingConfig: { thinkingBudget: 0 } as any,
          },
        }),
        new Promise<never>((_, rej) => setTimeout(() => rej(new Error('TIMEOUT_45S')), 45000)),
      ]);
      const parsed = JSON.parse((r.text || '{}').trim());
      return { ...parsed, _model: model };
    } catch (e: any) {
      const msg = String(e?.message || e);
      if (/PerDay/i.test(msg)) {
        dailyExhausted.add(model);
        console.warn(`  [DAILY QUOTA] ${model} exhausted!`);
        continue;
      }
      if (/429/.test(msg)) {
        const delay = 6000 + attempt * 4000;
        console.warn(`  [429 RPM] ${model} wait ${(delay / 1000).toFixed(0)}s (${path.basename(imgPath)})`);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      console.warn(`  [ERR ${attempt + 1}] ${model} ${path.basename(imgPath)}: ${msg.slice(0, 100)}`);
      await new Promise((r) => setTimeout(r, 2500 * (attempt + 1)));
    }
  }
  return null;
}

async function processHalf(task: { part: 1 | 2; pdfPage: number; id: string; side: 'L' | 'R' | 'S'; imgPath: string }): Promise<'OK' | 'QUOTA' | 'FAIL'> {
  let curPath = task.imgPath;
  let res = await callModel(curPath);
  if (res === 'DAILY_QUOTA') return 'QUOTA';
  if (!res) return 'FAIL';

  // If upside-down/rotated, rotate and re-OCR once!
  if (res.isUpsideDown && [90, 180, 270].includes(res.neededRotateCW)) {
    const fixedPath = curPath.replace(/\.jpg$/, `_fix${res.neededRotateCW}.jpg`);
    execSync(`convert "${curPath}" -rotate ${res.neededRotateCW} -quality 88 "${fixedPath}"`);
    const retry = await callModel(fixedPath);
    if (retry === 'DAILY_QUOTA') return 'QUOTA';
    if (retry) {
      res = retry;
      res._rotatedFix = true;
    }
  }

  const outFile = path.join(OUT_DIR, `${task.id}.json`);
  fs.writeFileSync(
    outFile,
    JSON.stringify(
      {
        part: task.part,
        pdfPage: task.pdfPage,
        side: task.side,
        ...res,
      },
      null,
      2,
    ),
    'utf8',
  );
  return 'OK';
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_DIR, { recursive: true });

  const metaMap: Record<string, any> = fs.existsSync(META_FILE)
    ? JSON.parse(fs.readFileSync(META_FILE, 'utf8'))
    : {};

  // Build priority-ordered list of sheets across BOTH PDFs
  const filterPart = process.env.PART ? Number(process.env.PART) : 0;
  const maxHalves = Number(process.env.MAX_HALVES || 60);
  const onlyPriority = process.env.ONLY_PRIORITY === '1';

  const sheetList: Array<{ part: 1 | 2; pdfPage: number; prio: number }> = [];

  for (const part of [2, 1] as const) {
    if (filterPart && filterPart !== part) continue;
    const total = part === 1 ? 80 : 85;
    const oldDir = part === 1 ? 'data/ocr_checkpoints' : 'data/ocr_checkpoints_p2';

    for (let p = 1; p <= total; p++) {
      const m = metaMap[`p${part}_${p}`];
      // Skip clearly confirmed pure notes/tables/TOC/cover pages
      if (m?.isTableOrNotesOnly && !m.hasMcq && !m.hasWritten && !m.hasAnswerKey) continue;

      let oldCount = 0;
      let oldWritten = 0;
      const oldFile = path.join(oldDir, `page_${String(p).padStart(3, '0')}.json`);
      if (fs.existsSync(oldFile)) {
        const oj = JSON.parse(fs.readFileSync(oldFile, 'utf8'));
        const qs = oj.questions || [];
        oldCount = qs.length;
        oldWritten = qs.filter((q: any) => q.questionType === 'written' || !q.options || q.options.length === 0).length;
      }

      // Priority scoring: highest urgency first!
      // 1 = F2 written sheets (0 written extracted before!)
      // 2 = F1 written sheets missing written Qs
      // 3 = low-Q sheets (<15 Qs)
      // 4 = all other question-bearing sheets
      let prio = 4;
      if (part === 2 && (m?.hasWritten || !m)) prio = 1;
      else if (part === 1 && m?.hasWritten && oldWritten === 0) prio = 2;
      else if (oldCount < 15) prio = 3;

      if (onlyPriority && prio > 2) continue;
      sheetList.push({ part, pdfPage: p, prio });
    }
  }

  sheetList.sort((a, b) => a.prio - b.prio || a.part - b.part || a.pdfPage - b.pdfPage);

  const pending: Array<{ part: 1 | 2; pdfPage: number; id: string; side: 'L' | 'R' | 'S'; imgPath: string; prio: number }> = [];
  for (const s of sheetList) {
    const m = metaMap[`p${s.part}_${s.pdfPage}`];
    const halves = prepareSheetHalves(s.part, s.pdfPage, m);
    for (const h of halves) {
      const doneFile = path.join(OUT_DIR, `${h.id}.json`);
      if (!fs.existsSync(doneFile)) {
        pending.push({ ...h, part: s.part, pdfPage: s.pdfPage, prio: s.prio });
      }
    }
  }

  const batch = pending.slice(0, maxHalves);
  console.log(`Pending halves total: ${pending.length} | Running batch: ${batch.length} (CONC=2)`);

  let ok = 0, fail = 0, newMcq = 0, newWr = 0, nextIdx = 0, quotaHit = false;
  async function worker(workerId: number) {
    while (nextIdx < batch.length && !quotaHit) {
      const i = nextIdx++;
      const t = batch[i];
      const status = await processHalf(t);
      if (status === 'QUOTA') {
        quotaHit = true;
        console.log(`[w${workerId}] Stopping cleanly: all models hit daily quota.`);
        break;
      }
      if (status === 'OK') {
        ok++;
        const saved = JSON.parse(fs.readFileSync(path.join(OUT_DIR, `${t.id}.json`), 'utf8'));
        const mCnt = saved.mcqs?.length || 0;
        const wCnt = saved.written?.length || 0;
        newMcq += mCnt;
        newWr += wCnt;
        console.log(`  [${ok}/${batch.length}] ${t.id} (p=${t.prio}) -> pp=${saved.printedPage || '?'} MCQ=${mCnt} WR=${wCnt}${saved._rotatedFix ? ' [ROT_FIX]' : ''}`);
      } else {
        fail++;
        console.log(`  [${i + 1}/${batch.length}] ${t.id} -> FAIL`);
      }
    }
  }
  await Promise.all([worker(1), worker(2)]);

  console.log(`\nBatch done: OK=${ok} FAIL=${fail} | Extracted in batch: MCQ=${newMcq}, WRITTEN=${newWr}`);
  console.log(`Remaining halves: ${Math.max(0, pending.length - ok)}`);
}

main();
