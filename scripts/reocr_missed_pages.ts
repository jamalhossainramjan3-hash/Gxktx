import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { GoogleGenAI } from '@google/genai';

const MODEL = 'gemini-3.5-flash-lite';
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SCHEMA = {
  type: 'object',
  properties: {
    pageKind: { type: 'string', enum: ['mcq', 'notes_only', 'table_only', 'toc'] },
    sectionHeading: { type: 'string' },
    notes: { type: 'string' },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          questionText: { type: 'string' },
          options: { type: 'array', items: { type: 'string' } },
          correctAnswer: { type: 'string' },
          originalExplanation: { type: 'string' },
          aiExplanation: { type: 'string' },
          writerName: { type: 'string' },
          literaryWork: { type: 'string' },
          subtopic: { type: 'string' },
          examNameYear: { type: 'string' },
          printedPage: { type: 'string' },
        },
        required: ['questionText', 'options', 'correctAnswer'],
      },
    },
  },
  required: ['pageKind', 'sectionHeading', 'questions'],
};

const REOCR_PROMPT = `Thorough Bengali OCR audit on a scanned page from a Bengali literature exam question bank book.
Some pages are 2-page spreads (left + right columns). Extract EVERY SINGLE MCQ question & answer visible on the page!

Rules:
- Keep original Bengali spelling verbatim.
- Each question: full questionText, all 4 options prefixed with "ক) ", "খ) ", "গ) ", "ঘ) ", exact correctAnswer matching the option text (read উত্তরপত্র / bold / tick / inline answer!), originalExplanation verbatim if printed else "Explanation not available", concise 1-2 sentence Bengali aiExplanation, writerName, literaryWork, subtopic, examNameYear (ALL exams & years listed), printedPage.
- If the page truly contains ONLY reference tables, author biographies, quotes, or table of contents with zero MCQs, return pageKind accordingly and questions: [].`;

async function ocrImage(imgPath: string): Promise<any> {
  const b64 = fs.readFileSync(imgPath).toString('base64');
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        input: [
          { type: 'image', mime_type: 'image/jpeg', data: b64 },
          { type: 'text', text: REOCR_PROMPT },
        ],
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SCHEMA,
        },
        store: false,
      });
      return JSON.parse((interaction.output_text || '{}').trim());
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/per day/i.test(msg)) {
        console.error('DAILY QUOTA HIT:', msg.slice(0, 120));
        return null;
      }
      console.warn(`  retry ${attempt}/3 ${path.basename(imgPath)}: ${msg.slice(0, 100)}`);
      await new Promise((r) => setTimeout(r, 2500 * attempt));
    }
  }
  return null;
}

function rotateImg(src: string, deg: number, dst: string): boolean {
  try {
    execSync(`convert "${src}" -rotate ${deg} -quality 85 "${dst}"`);
    return fs.existsSync(dst);
  } catch {
    return false;
  }
}

async function auditPages(
  label: string,
  ckptDir: string,
  imgDir: string,
  pages: number[],
) {
  console.log(`\n=== Auditing ${label} (${pages.length} low-Q pages) ===`);
  let totalRecovered = 0;

  for (const p of pages) {
    const fname = `page_${String(p).padStart(3, '0')}`;
    const imgPath = path.join(imgDir, `${fname}.jpg`);
    const ckptPath = path.join(ckptDir, `${fname}.json`);
    if (!fs.existsSync(imgPath) || !fs.existsSync(ckptPath)) continue;

    const existing = JSON.parse(fs.readFileSync(ckptPath, 'utf8'));
    const prevCount = Array.isArray(existing.questions) ? existing.questions.length : 0;

    let bestRes = await ocrImage(imgPath);
    let bestAngle = 0;

    // If upright found <= 2 Qs and isn't clearly TOC, try 90° and 270° rotated with ImageMagick
    if (bestRes && (bestRes.questions?.length || 0) <= 2 && bestRes.pageKind !== 'toc') {
      for (const deg of [90, 270]) {
        const rotPath = `/tmp/audit_pages/rot_${label}_${p}_${deg}.jpg`;
        if (rotateImg(imgPath, deg, rotPath)) {
          const rotRes = await ocrImage(rotPath);
          try { fs.unlinkSync(rotPath); } catch {}
          if (rotRes && (rotRes.questions?.length || 0) > (bestRes.questions?.length || 0)) {
            bestRes = rotRes;
            bestAngle = deg;
            if ((rotRes.questions?.length || 0) >= 8) break;
          }
        }
      }
    }

    if (!bestRes) {
      console.log(`  [${label} p.${p}] SKIP/FAIL`);
      continue;
    }

    const newQs = Array.isArray(bestRes.questions) ? bestRes.questions : [];
    console.log(
      `  [${label} p.${p}] deg=${bestAngle} kind=${bestRes.pageKind} prev=${prevCount} -> found=${newQs.length} | ${String(bestRes.sectionHeading || '').slice(0, 30)}`,
    );

    if (newQs.length > prevCount) {
      existing.questions = newQs.map((q: any) => ({
        questionType: q.options && q.options.length > 0 ? 'mcq' : 'written',
        questionText: String(q.questionText || '').trim(),
        options: Array.isArray(q.options) ? q.options.map((o: string) => String(o).trim()) : [],
        correctAnswer: String(q.correctAnswer || '').trim(),
        originalExplanation: String(q.originalExplanation || 'Explanation not available').trim() || 'Explanation not available',
        aiExplanation: String(q.aiExplanation || '').trim(),
        writerName: String(q.writerName || bestRes.sectionHeading || '').trim(),
        literaryWork: String(q.literaryWork || '').trim(),
        subtopic: String(q.subtopic || 'পরীক্ষায় আসা প্রশ্ন').trim(),
        examNameYear: String(q.examNameYear || '').trim(),
        printedPage: String(q.printedPage || '').trim(),
        needsReview: false,
      }));
      if (bestRes.sectionHeading) existing.sectionHeading = bestRes.sectionHeading;
      fs.writeFileSync(ckptPath, JSON.stringify(existing, null, 2), 'utf8');
      totalRecovered += newQs.length - prevCount;
      console.log(`    UPGRADED ${label} p.${p}: +${newQs.length - prevCount} Qs!`);
    }
  }
  console.log(`=== ${label} recovered: +${totalRecovered} questions ===`);
}

async function fillMissingFile1Answers() {
  console.log('\n=== Filling missing MCQ answers in FILE 1 ===');
  const ckptDir = path.resolve(process.cwd(), 'data/ocr_checkpoints');
  const files = fs.readdirSync(ckptDir).filter((f) => f.endsWith('.json')).sort();
  let fixed = 0;

  for (const fn of files) {
    const fp = path.join(ckptDir, fn);
    const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const qs = Array.isArray(data.questions) ? data.questions : [];
    const missingIdx: number[] = [];
    qs.forEach((q: any, idx: number) => {
      if (q.questionType === 'mcq' && q.options?.length > 0 && !(q.correctAnswer || '').trim()) {
        missingIdx.push(idx);
      }
    });
    if (missingIdx.length === 0) continue;

    const prompt = `Identify the exact factually correct Bengali option for each Bengali literature MCQ below (where the OCR missed the answer letter).
Return JSON with items: [{ idx, correctAnswer, aiExplanation }].
"correctAnswer" MUST match the EXACT text of one of the provided options (including its prefix like "ক) ...").

Questions:
${missingIdx
  .map((i) => {
    const q = qs[i];
    return `${i}. প্রশ্ন: ${q.questionText}\n   অপশন: ${(q.options || []).join(' | ')}\n   লেখক/অধ্যায়: ${q.writerName || q.chapterName || data.sectionHeading || ''}`;
  })
  .join('\n')}`;

    const schema = {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              idx: { type: 'integer' },
              correctAnswer: { type: 'string' },
              aiExplanation: { type: 'string' },
            },
            required: ['idx', 'correctAnswer'],
          },
        },
      },
      required: ['items'],
    };

    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });
      const parsed = JSON.parse((interaction.output_text || '{}').trim());
      let pageFixed = 0;
      for (const item of parsed.items || []) {
        const q = qs[item.idx];
        if (!q || !item.correctAnswer) continue;
        const ans = String(item.correctAnswer).trim();
        const matched =
          q.options.find((o: string) => o === ans) ||
          q.options.find((o: string) => o.includes(ans) || ans.includes(o));
        if (matched) {
          q.correctAnswer = matched;
          if (!q.aiExplanation && item.aiExplanation) {
            q.aiExplanation = String(item.aiExplanation).trim();
          }
          pageFixed += 1;
          fixed += 1;
        }
      }
      if (pageFixed > 0) {
        fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf8');
        console.log(`  ✓ ${fn}: filled ${pageFixed}/${missingIdx.length} answers`);
      }
    } catch (err) {
      console.warn(`  ✗ ${fn}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  console.log(`=== Total missing MCQ answers filled in FILE 1: ${fixed} ===`);
}

async function main() {
  const mode = process.argv[2] || 'all';
  if (mode === 'f1' || mode === 'all') {
    await auditPages('F1', path.resolve('data/ocr_checkpoints'), '/tmp/audit_pages/f1', [7, 10, 21, 39, 67, 80]);
  }
  if (mode === 'f2' || mode === 'all') {
    await auditPages('F2', path.resolve('data/ocr_checkpoints_p2'), '/tmp/audit_pages/f2', [5, 9, 19, 48, 51, 55, 61, 72, 73, 76, 79, 82, 83, 84]);
  }
  if (mode === 'ans' || mode === 'all') {
    await fillMissingFile1Answers();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
