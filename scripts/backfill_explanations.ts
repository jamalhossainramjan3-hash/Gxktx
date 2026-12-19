import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.OCR_MODEL || 'gemini-3.5-flash-lite';
const CKPT_DIRS = [
  path.resolve(process.cwd(), 'data/ocr_checkpoints'),
  path.resolve(process.cwd(), 'data/ocr_checkpoints_p2'),
];

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          idx: { type: 'integer' },
          aiExplanation: { type: 'string' },
        },
        required: ['idx', 'aiExplanation'],
      },
    },
  },
  required: ['items'],
};

async function explainBatch(
  questions: Array<{ idx: number; q: string; ans: string; writer: string; work: string }>,
): Promise<Map<number, string>> {
  const out = new Map<number, string>();
  if (questions.length === 0) return out;

  const prompt = `Provide a concise (1–2 short sentences), factually accurate simple Bengali explanation / extra exam-useful info for each Bengali literature question below. Never repeat the question verbatim; give helpful related facts (author, publication year, genre, or context).

Questions:
${questions.map((x) => `${x.idx}. প্রশ্ন: ${x.q} | উত্তর: ${x.ans || '(অনির্ধারিত)'} | লেখক/অধ্যায়: ${x.writer} | গ্রন্থ: ${x.work}`).join('\n')}`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SCHEMA,
        },
        store: false,
      });
      const parsed = JSON.parse((interaction.output_text || '').trim());
      for (const item of parsed.items || []) {
        if (typeof item.idx === 'number' && typeof item.aiExplanation === 'string' && item.aiExplanation.trim()) {
          out.set(item.idx, item.aiExplanation.trim());
        }
      }
      return out;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`Retry ${attempt}/4 batch: ${msg.slice(0, 120)}`);
      await new Promise((r) => setTimeout(r, /429|503/.test(msg) ? 4500 * attempt : 2000 * attempt));
    }
  }
  return out;
}

async function processFile(filePath: string) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const qs = Array.isArray(data.questions) ? data.questions : [];
  const missing: Array<{ idx: number; q: string; ans: string; writer: string; work: string }> = [];

  for (let i = 0; i < qs.length; i++) {
    const item = qs[i];
    if (!item.originalExplanation) {
      item.originalExplanation = 'Explanation not available';
    }
    if (!item.aiExplanation || !String(item.aiExplanation).trim()) {
      missing.push({
        idx: i,
        q: String(item.questionText || '').trim(),
        ans: String(item.correctAnswer || '').trim(),
        writer: String(item.writerName || item.chapterName || '').trim(),
        work: String(item.literaryWork || '').trim(),
      });
    }
  }

  if (missing.length === 0) return 0;

  let filled = 0;
  const CHUNK = 20;
  for (let start = 0; start < missing.length; start += CHUNK) {
    const chunk = missing.slice(start, start + CHUNK);
    const map = await explainBatch(chunk);
    for (const [idx, exp] of map.entries()) {
      if (qs[idx]) {
        qs[idx].aiExplanation = exp;
        filled += 1;
      }
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`✓ Backfilled ${path.basename(path.dirname(filePath))}/${path.basename(filePath)}: +${filled}/${missing.length}`);
  return filled;
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY missing');
    process.exit(1);
  }
  const files: string[] = [];
  for (const dir of CKPT_DIRS) {
    if (!fs.existsSync(dir)) continue;
    for (const fn of fs.readdirSync(dir).sort()) {
      if (fn.endsWith('.json')) files.push(path.join(dir, fn));
    }
  }

  let total = 0;
  for (const f of files) {
    total += await processFile(f);
  }
  console.log(`Done! Backfilled ${total} explanations.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
