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
const PRIMARY_MODEL = 'gemini-3-flash-preview';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

interface PageMeta {
  part: 1 | 2;
  pdfPage: number;
  width: number;
  height: number;
  layout: 'single' | 'spread';
  rotateCW: 0 | 90 | 180 | 270;
  hasMcq: boolean;
  hasWritten: boolean;
  hasAnswerKey: boolean;
  isTableOrNotesOnly: boolean;
  heading: string;
  printedPages: string;
  splitFiles: string[];
}

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    layout: { type: Type.STRING, enum: ['single', 'spread'] },
    rotateCW: { type: Type.INTEGER, description: 'Clockwise rotation in degrees (0, 90, 180, or 270) needed to make the Bengali text completely upright and readable left-to-right.' },
    hasMcq: { type: Type.BOOLEAN, description: 'True if ANY multiple-choice question (with ক/খ/গ/ঘ options) appears on this sheet.' },
    hasWritten: { type: Type.BOOLEAN, description: 'True if ANY written exam question (লিখিত প্রস্তুতি, বিসিএস লিখিত, numbered Q&A without MCQ options) appears on this sheet.' },
    hasAnswerKey: { type: Type.BOOLEAN, description: 'True if ANY উত্তরপত্র / answer key strip appears on this sheet.' },
    isTableOrNotesOnly: { type: Type.BOOLEAN, description: 'True ONLY if this sheet contains zero MCQ questions, zero written Q&A, and zero answer keys (e.g., cover, TOC, ad, pure biography/table notes).' },
    heading: { type: Type.STRING },
    printedPages: { type: Type.STRING },
  },
  required: ['layout', 'rotateCW', 'hasMcq', 'hasWritten', 'hasAnswerKey', 'isTableOrNotesOnly', 'heading', 'printedPages'],
};

const PROMPT = `Inspect this scanned Bengali BCS literature book sheet carefully.
Determine:
1. layout: "spread" if it shows 2 book pages side-by-side (or top-bottom when rotated), "single" if it shows 1 book page.
2. rotateCW: exact clockwise degrees (0, 90, 180, or 270) needed so Bengali text is upright left-to-right.
   - If the top of the Bengali text points UP -> 0.
   - If the top of the Bengali text points LEFT (lines run bottom-to-top) -> 90.
   - If the top of the Bengali text points RIGHT (lines run top-to-bottom) -> 270.
   - If upside down -> 180.
3. hasMcq: true if there is ANY MCQ question with ক/খ/গ/ঘ options (even 1 question in a corner!).
4. hasWritten: true if there is ANY written exam Q&A (under লিখিত প্রস্তুতি, লিখিত প্রশ্ন, [XXতম লিখিত], or numbered explanatory questions like "১. ... আলোচনা করুন। / ব্যাখ্যা দিন। / লিখুন। / কী বোঝায়?").
5. hasAnswerKey: true if there is ANY "উত্তরপত্র" answer strip.
6. isTableOrNotesOnly: true ONLY if zero MCQs, zero written Q&As, and zero answer keys appear anywhere on the sheet.
7. heading: short Bengali chapter/writer title.
8. printedPages: visible printed page numbers e.g. "১৬৮-১৬৯" or "৩০৬-৩০৭".`;

function getImgDims(imgPath: string): { w: number; h: number } {
  const out = execSync(`identify -format "%w %h" "${imgPath}"`).toString().trim();
  const [w, h] = out.split(' ').map(Number);
  return { w, h };
}

function normalizeRot(deg: number): 0 | 90 | 180 | 270 {
  const n = ((Math.round(deg / 90) * 90) % 360 + 360) % 360;
  return (n === 90 ? 90 : n === 180 ? 180 : n === 270 ? 270 : 0);
}

async function inspectOne(part: 1 | 2, pdfPage: number, srcImg: string): Promise<PageMeta | null> {
  const { w, h } = getImgDims(srcImg);
  // Make a fast small thumbnail (max 900px) just for orientation/layout classification!
  const thumb = `/tmp/rescan_thumb_p${part}_${pdfPage}.jpg`;
  execSync(`convert "${srcImg}" -resize 900x900\\> -quality 70 "${thumb}"`);
  const b64 = fs.readFileSync(thumb).toString('base64');
  try { fs.unlinkSync(thumb); } catch {}

  const models = [PRIMARY_MODEL, PRIMARY_MODEL, FALLBACK_MODEL];
  for (let attempt = 0; attempt < models.length; attempt++) {
    const model = models[attempt];
    try {
      const r = await ai.models.generateContent({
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
      });
      const parsed = JSON.parse((r.text || '{}').trim());
      const rot = normalizeRot(Number(parsed.rotateCW || 0));
      const layout: 'single' | 'spread' = parsed.layout === 'single' ? 'single' : 'spread';

      return {
        part,
        pdfPage,
        width: w,
        height: h,
        layout,
        rotateCW: rot,
        hasMcq: Boolean(parsed.hasMcq),
        hasWritten: Boolean(parsed.hasWritten),
        hasAnswerKey: Boolean(parsed.hasAnswerKey),
        isTableOrNotesOnly: Boolean(parsed.isTableOrNotesOnly),
        heading: String(parsed.heading || '').trim(),
        printedPages: String(parsed.printedPages || '').trim(),
        splitFiles: [],
      };
    } catch (e: any) {
      const msg = String(e?.message || e);
      const wait = /429/.test(msg) ? 4500 * (attempt + 1) : 2000 * (attempt + 1);
      if (attempt === models.length - 1) {
        console.error(`  FAIL p${part}#${pdfPage}: ${msg.slice(0, 120)}`);
        return null;
      }
      await new Promise((res) => setTimeout(res, wait));
    }
  }
  return null;
}

function buildSplitImages(meta: PageMeta, srcImg: string, outDir: string): string[] {
  const base = `page_${String(meta.pdfPage).padStart(3, '0')}`;
  const uprightPath = path.join(outDir, `${base}_upright.jpg`);
  const rotFlag = meta.rotateCW ? `-rotate ${meta.rotateCW}` : '';
  execSync(`convert "${srcImg}" ${rotFlag} -quality 90 "${uprightPath}"`);

  const { w, h } = getImgDims(uprightPath);
  const files: string[] = [];

  // Only split if marked spread AND wider than tall (or clearly 2-page ratio)
  if (meta.layout === 'spread' && w > h) {
    const leftPath = path.join(outDir, `${base}_L.jpg`);
    const rightPath = path.join(outDir, `${base}_R.jpg`);
    execSync(`convert "${uprightPath}" -crop 52%x100%+0+0 +repage -quality 90 "${leftPath}"`);
    execSync(`convert "${uprightPath}" -crop 52%x100%+48%+0 +repage -quality 90 "${rightPath}"`);
    files.push(leftPath, rightPath);
    try { fs.unlinkSync(uprightPath); } catch {}
  } else {
    files.push(uprightPath);
  }
  return files;
}

async function main() {
  const outDirP1 = '/tmp/rescan_splits_p1';
  const outDirP2 = '/tmp/rescan_splits_p2';
  fs.mkdirSync(outDirP1, { recursive: true });
  fs.mkdirSync(outDirP2, { recursive: true });

  let existing: Record<string, PageMeta> = {};
  if (fs.existsSync(META_FILE)) {
    existing = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
  }

  const tasks: Array<{ part: 1 | 2; pdfPage: number; srcImg: string; outDir: string; key: string }> = [];
  for (let p = 1; p <= 80; p++) {
    tasks.push({
      part: 1,
      pdfPage: p,
      srcImg: `/tmp/ocr_book/page_${String(p).padStart(3, '0')}.jpg`,
      outDir: outDirP1,
      key: `p1_${p}`,
    });
  }
  for (let p = 1; p <= 85; p++) {
    tasks.push({
      part: 2,
      pdfPage: p,
      srcImg: `/tmp/ocr_book_p2/page_${String(p).padStart(3, '0')}.jpg`,
      outDir: outDirP2,
      key: `p2_${p}`,
    });
  }

  const maxItems = Number(process.env.MAX_ITEMS || 0);
  const allPending = tasks.filter((t) => !existing[t.key]);
  const pending = maxItems > 0 ? allPending.slice(0, maxItems) : allPending;
  console.log(`Total sheets: ${tasks.length} | Already mapped: ${tasks.length - allPending.length} | Remaining: ${allPending.length} | Batch: ${pending.length}`);

  const CONC = 3;
  let idx = 0;
  let done = 0;
  async function worker() {
    while (idx < pending.length) {
      const t = pending[idx++];
      if (!fs.existsSync(t.srcImg)) continue;
      const meta = await inspectOne(t.part, t.pdfPage, t.srcImg);
      if (meta) {
        meta.splitFiles = buildSplitImages(meta, t.srcImg, t.outDir);
        existing[t.key] = meta;
        done++;
        if (done % 5 === 0 || done === pending.length) {
          fs.writeFileSync(META_FILE, JSON.stringify(existing, null, 2), 'utf8');
          console.log(`  Progress: ${done}/${pending.length} (last p${t.part}#${t.pdfPage}: ${meta.layout} rot=${meta.rotateCW} mcq=${meta.hasMcq} wr=${meta.hasWritten} ak=${meta.hasAnswerKey})`);
        }
      }
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  await Promise.all(Array.from({ length: CONC }, () => worker()));
  fs.writeFileSync(META_FILE, JSON.stringify(existing, null, 2), 'utf8');

  const all = Object.values(existing);
  const p1 = all.filter((x) => x.part === 1);
  const p2 = all.filter((x) => x.part === 2);
  const summarize = (arr: PageMeta[], label: string) => {
    const spreads = arr.filter((x) => x.layout === 'spread').length;
    const rotated = arr.filter((x) => x.rotateCW !== 0).length;
    const mcqPages = arr.filter((x) => x.hasMcq).length;
    const wrPages = arr.filter((x) => x.hasWritten).length;
    const akPages = arr.filter((x) => x.hasAnswerKey).length;
    const notesOnly = arr.filter((x) => x.isTableOrNotesOnly).length;
    const totalHalves = arr.reduce((s, x) => s + (x.isTableOrNotesOnly ? 0 : x.splitFiles.length), 0);
    console.log(`\n${label}: ${arr.length} sheets | spreads=${spreads} | rotated=${rotated} | hasMcq=${mcqPages} | hasWritten=${wrPages} | hasAnswerKey=${akPages} | notesOnly=${notesOnly} | questionHalvesToOCR=${totalHalves}`);
  };
  summarize(p1, 'FILE 1');
  summarize(p2, 'FILE 2');
}

main();
