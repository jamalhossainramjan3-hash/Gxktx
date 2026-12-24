import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const MODEL = 'gemini-helium';
const SRC_PATH = path.resolve(process.cwd(), 'src/data/questionBank.json');
const PUB_PATH = path.resolve(process.cwd(), 'public/data/questionBank.json');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const OPTION_LABELS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ'];

function bnToEn(s: string): string {
  return s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

function parseLatestYear(examStr: string): number {
  if (!examStr || /AI গুরুত্বপূর্ণ|অগ্রাধিকার/.test(examStr)) return 0;
  const en = bnToEn(examStr);
  let maxYear = 0;

  // Match 4-digit years like 1995, 2023
  const fourDigit = en.match(/\b(19\d{2}|20\d{2})\b/g);
  if (fourDigit) {
    for (const y of fourDigit) {
      const n = Number(y);
      if (n >= 1980 && n <= 2026 && n > maxYear) maxYear = n;
    }
  }

  // Match 2-digit years after dash, apostrophe, or comma like -22, - '18, -২৩
  const twoDigitRe = /[-–—'’]\s*(\d{2})(?!\d)/g;
  let m: RegExpExecArray | null;
  while ((m = twoDigitRe.exec(en)) !== null) {
    const n = Number(m[1]);
    // Ignore obvious exam ordinals if followed by তম
    const after = en.slice(m.index + m[0].length, m.index + m[0].length + 4);
    if (after.startsWith('তম')) continue;
    const full = n >= 70 ? 1900 + n : 2000 + n;
    if (full >= 1980 && full <= 2026 && full > maxYear) maxYear = full;
  }
  return maxYear;
}

function optionBody(opt: string): string {
  return (opt || '').trim().replace(/^[কখগঘঙচছজa-eA-E][).:\s-]+/, '').trim();
}

function optionLabel(opt: string): string {
  const m = (opt || '').trim().match(/^([কখগঘঙচছজa-eA-E])[).:\s-]/);
  return m ? m[1].toLowerCase() : '';
}

function hasValidAnswerMatch(q: any): boolean {
  const ans = (q.correctAnswer || '').trim();
  if (!ans || !Array.isArray(q.options) || q.options.length === 0) return false;
  const aLbl = optionLabel(ans);
  const aBody = optionBody(ans).toLowerCase();
  const byLbl = aLbl ? q.options.find((o: string) => optionLabel(o) === aLbl) : undefined;
  const byBody = aBody ? q.options.find((o: string) => optionBody(o).toLowerCase() === aBody) : undefined;
  if (!byLbl && !byBody) return false;
  if (byLbl && byBody && byLbl !== byBody) return false;
  return true;
}

function hasDuplicateOptions(q: any): boolean {
  if (!Array.isArray(q.options) || q.options.length === 0) return false;
  const bodies = q.options.map((o: string) => optionBody(o).toLowerCase());
  return new Set(bodies).size < bodies.length;
}

function hasBrokenMergedOptions(q: any): boolean {
  if (!Array.isArray(q.options)) return false;
  return q.options.some((o: string) => /[০-৯]{2,}\.\s/.test(o));
}

const REPAIR_SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          questionText: { type: 'string' },
          options: {
            type: 'array',
            items: { type: 'string' },
          },
          correctAnswer: { type: 'string' },
          needsReview: { type: 'boolean' },
        },
        required: ['id', 'questionText', 'options', 'correctAnswer', 'needsReview'],
      },
    },
  },
  required: ['items'],
};

async function repairBatch(batch: any[]): Promise<Map<string, any>> {
  const out = new Map<string, any>();
  if (batch.length === 0) return out;

  const compact = batch.map((q) => ({
    id: q.id,
    questionText: q.questionText,
    options: q.options,
    correctAnswer: q.correctAnswer,
    writerHint: q.writerName || q.chapterName || '',
    workHint: q.literaryWork || '',
    origExp: q.originalExplanation !== 'Explanation not available' ? q.originalExplanation : '',
  }));

  const prompt = `You are a Bengali Literature (BCS/Bangladesh Bank/PSC) exam proofreader and error-fixer.
For each MCQ item below, fix OCR errors, typos, garbled text, duplicate options, missing 4th option, merged questions inside options, or missing/wrong correctAnswer.

STRICT RULES:
1. Keep the question factually 100% accurate according to standard Bengali literature scholarship.
2. Provide EXACTLY 4 clean, distinct, plausible Bengali options labeled "ক) ...", "খ) ...", "গ) ...", "ঘ) ..." (unless the original has 5 legitimate distinct options like ঙ) — if so, keep the 5 clean ones).
3. NO duplicate options. If an option was duplicated due to OCR, replace the duplicate with a realistic distinct Bengali literature distractor while keeping the factually correct option.
4. If the question text had two questions merged or garbled OCR (like "বাংলাদেশে প্রথম বাংলা কয়টি? (চর্যাপদের রচয়িতা কতজন?)" or "বিদ্রোহী কবিতা" with options containing another question), rewrite it cleanly as ONE accurate MCQ corresponding to its main question.
5. Set correctAnswer to the EXACT full string of the matching option (e.g., "ক) চর্যাপদ"). Verify that the factual answer matches standard BCS Bengali literature textbooks!
6. Fix spelling/OCR typos (e.g. "বঙ্তনী" -> "বস্তানী", "পথক" -> "পথিক", etc.).
7. Keep needsReview: false if you are confident, true only if completely ambiguous/unrecoverable.

Items to repair:
${JSON.stringify(compact, null, 2)}`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: REPAIR_SCHEMA,
        },
        store: false,
      });
      const parsed = JSON.parse((interaction.output_text || '').trim());
      for (const item of parsed.items || []) {
        if (item.id && Array.isArray(item.options) && item.options.length >= 4 && item.correctAnswer) {
          out.set(item.id, item);
        }
      }
      return out;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`Repair batch retry ${attempt}/4: ${msg.slice(0, 140)}`);
      await new Promise((r) => setTimeout(r, /429|503/.test(msg) ? 4000 * attempt : 1500 * attempt));
    }
  }
  return out;
}

async function main() {
  const bank = JSON.parse(fs.readFileSync(SRC_PATH, 'utf8'));
  const qs: any[] = bank.questions;

  let strippedNums = 0;
  let extractedBrackets = 0;
  let filledYears = 0;

  // 1. Deterministic cleanup on ALL questions
  for (const q of qs) {
    if (typeof q.questionText === 'string') {
      // Strip stray leading OCR numbering like "১. ", "২৫. " (only when followed by space + Bengali/quote)
      const origQ = q.questionText;
      const cleanedLead = origQ.replace(/^\s*[০-৯0-9]{1,3}\s*[.)।]\s+(?=[\u0980-\u09FF'‘"“a-zA-Z])/, '').trim();
      if (cleanedLead && cleanedLead !== origQ) {
        q.questionText = cleanedLead;
        strippedNums++;
      }

      // Extract trailing [exam tag] from questionText
      const bracketMatch = q.questionText.match(/\s*\[([^\]]{3,})\]\s*$/);
      if (bracketMatch) {
        const inside = bracketMatch[1].trim();
        // Only strip if it looks like an exam citation (contains digits, বিসিএস, ব্যাংক, পিএসসি, পরীক্ষা, লিখিত, শিক্ষক, কর্মকর্তা, etc.)
        if (/[০-৯0-9]|বিসিএস|ব্যাংক|পিএসসি|BPSC|শিক্ষক|কর্মকর্তা|প্রকৌশলী|লিখিত|সহকারী|অফিসার|মন্ত্রণালয়|পরীক্ষা/.test(inside)) {
          q.questionText = q.questionText.slice(0, bracketMatch.index).trim();
          extractedBrackets++;
          if (!q.isAiGenerated) {
            if (!q.examNameYear || !q.examNameYear.trim()) {
              q.examNameYear = inside;
            }
          }
        }
      }
    }

    // Populate latestYear where missing for real exam questions
    if (!q.isAiGenerated && q.examNameYear && (!q.latestYear || q.latestYear === 0)) {
      const yr = parseLatestYear(q.examNameYear);
      if (yr > 0) {
        q.latestYear = yr;
        filledYears++;
      }
    }

    // Clean known obvious OCR typo directly before AI pass
    if (q.id === 'q_1_754') {
      q.options = (q.options || []).map((o: string) => o.replace(/বঙ্তনী/g, 'বস্তানী'));
      if (typeof q.correctAnswer === 'string') {
        q.correctAnswer = q.correctAnswer.replace(/বঙ্তনী/g, 'বস্তানী');
      }
    }
    if (q.id === 'q_1_2872') {
      q.questionText = q.questionText.replace(/পথক/g, 'পথিক');
    }
  }

  console.log('Deterministic cleanup:', { strippedNums, extractedBrackets, filledYears });

  // 2. Collect all MCQs that need repair
  const explicitAuditIds = new Set([
    'q_1_120', 'q_1_123', 'q_1_383', 'q_1_713', 'q_1_754', 'q_1_759',
    'q_1_1205', 'q_2_1282', 'q_2_1557', 'q_2_1627', 'q_2_1628', 'q_2_1629', 'q_2_1630',
    'q_1_2697', 'q_1_2872', 'q_1_2950', 'q_1_2954', 'q_2_3144', 'q_2_3151',
  ]);

  const toRepair = qs.filter((q) => {
    if (q.questionType !== 'mcq') return false;
    if (explicitAuditIds.has(q.id)) return true;
    if (!q.correctAnswer || !q.correctAnswer.trim()) return true;
    if (!Array.isArray(q.options) || q.options.length < 4) return true;
    if (hasBrokenMergedOptions(q)) return true;
    if (hasDuplicateOptions(q)) return true;
    if (!hasValidAnswerMatch(q)) return true;
    return false;
  });

  console.log(`Found ${toRepair.length} MCQ questions needing repair.`);

  const BATCH_SIZE = 15;
  const CONCURRENCY = 4;
  const batches: any[][] = [];
  for (let i = 0; i < toRepair.length; i += BATCH_SIZE) {
    batches.push(toRepair.slice(i, i + BATCH_SIZE));
  }

  let repairedCount = 0;
  const byId = new Map(qs.map((q) => [q.id, q]));

  for (let i = 0; i < batches.length; i += CONCURRENCY) {
    const slice = batches.slice(i, i + CONCURRENCY);
    const results = await Promise.all(slice.map((b) => repairBatch(b)));
    for (const resMap of results) {
      for (const [id, fix] of resMap.entries()) {
        const target = byId.get(id);
        if (!target) continue;
        // Validate fix options are distinct and answer matches an option
        const bodies = fix.options.map((o: string) => optionBody(o).toLowerCase());
        if (new Set(bodies).size < fix.options.length) continue;

        // Normalize option labels ক), খ), গ), ঘ)
        const normalizedOpts = fix.options.map((o: string, idx: number) => {
          const body = optionBody(o);
          const lbl = OPTION_LABELS[idx] || String(idx + 1);
          return `${lbl}) ${body}`;
        });
        const ansBody = optionBody(fix.correctAnswer).toLowerCase();
        const ansLbl = optionLabel(fix.correctAnswer);
        const matched =
          normalizedOpts.find((o: string) => optionBody(o).toLowerCase() === ansBody) ||
          normalizedOpts.find((o: string) => optionLabel(o) === ansLbl);
        if (!matched) continue;

        target.questionText = fix.questionText.trim();
        target.options = normalizedOpts;
        target.correctAnswer = matched;
        target.needsReview = Boolean(fix.needsReview);
        repairedCount++;
      }
    }
    console.log(`Processed batch group ${Math.min(i + CONCURRENCY, batches.length)}/${batches.length} (repaired so far: ${repairedCount})`);
  }

  // Re-verify remaining issues
  const mcqs = qs.filter((q) => q.questionType === 'mcq');
  const remEmpty = mcqs.filter((q) => !q.correctAnswer || !q.correctAnswer.trim()).length;
  const remLt4 = mcqs.filter((q) => !Array.isArray(q.options) || q.options.length < 4).length;
  const remDup = mcqs.filter((q) => hasDuplicateOptions(q)).length;
  const remNoMatch = mcqs.filter((q) => !hasValidAnswerMatch(q)).length;
  const remMerged = mcqs.filter((q) => hasBrokenMergedOptions(q)).length;

  console.log('POST-REPAIR CHECK:', {
    repairedCount,
    remEmpty,
    remLt4,
    remDup,
    remNoMatch,
    remMerged,
  });

  // Ensure canonical bank also fixes total counters without altering counts
  const serialized = JSON.stringify(bank);
  fs.writeFileSync(SRC_PATH, serialized, 'utf8');
  fs.writeFileSync(PUB_PATH, serialized, 'utf8');
  console.log('Saved src/data/questionBank.json and public/data/questionBank.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
