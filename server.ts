import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { loadToeflDb, resetToeflDb } from './server/toeflDb.ts';
import { generateAndValidateToeflBatch } from './server/toeflEngine.ts';
import type { ToeflGenerateRequest } from './src/types/toeflEngine.ts';

type Difficulty = 'easy' | 'medium' | 'hard';
type PracticeCategory =
  | 'synonym'
  | 'antonym'
  | 'english_definition'
  | 'find_correct_word'
  | 'find_odd_word'
  | 'one_word_sub'
  | 'fill_blank'
  | 'prepositions'
  | 'group_verbs'
  | 'phrases_idioms'
  | 'correct_spelling'
  | 'analogy';

interface WordInput {
  w: string;
  p?: string;
  s?: string;
  m?: string;
  sy?: string[];
  an?: string[];
  x?: string;
}

interface GeneratedOptionMeta {
  option: string;
  englishMeaning: string;
  banglaMeaning: string;
  whyIncorrect?: string;
}

interface GeneratedQuestionItem {
  category: PracticeCategory;
  difficulty: Difficulty;
  targetWord: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  partOfSpeech: string;
  englishMeaning: string;
  banglaMeaning: string;
  whyItFits: string;
  exampleSentence?: string;
  synonyms?: string[];
  antonyms?: string[];
  optionMeanings: GeneratedOptionMeta[];
}

const ALLOWED_CATEGORIES = new Set<PracticeCategory>([
  'synonym',
  'antonym',
  'english_definition',
  'find_correct_word',
  'find_odd_word',
  'one_word_sub',
  'fill_blank',
  'prepositions',
  'group_verbs',
  'phrases_idioms',
  'correct_spelling',
  'analogy',
]);

const ALLOWED_DIFFICULTIES = new Set<string>(['easy', 'medium', 'hard', 'mixed']);

const META_LEAK_RE =
  /\b(study section|word list|vocab list|studied word|studied vocabulary|this chapter|study module|flashcard deck)\b/i;

const BANGLA_RE = /[\u0980-\u09FF]/;

function getGeminiApiKey(): string | null {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return key;
}

function tokenizeNormalized(text: string): Set<string> {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3);
  return new Set(tokens);
}

function tokenJaccard(a: string, b: string): number {
  const sa = tokenizeNormalized(a);
  const sb = tokenizeNormalized(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const t of sa) {
    if (sb.has(t)) inter++;
  }
  const union = sa.size + sb.size - inter;
  return union > 0 ? inter / union : 0;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sanitizeWordList(raw: unknown): WordInput[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: WordInput[] = [];
  for (const item of raw.slice(0, 50)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const w = typeof obj.w === 'string' ? obj.w.trim().slice(0, 60) : '';
    if (!w) continue;
    cleaned.push({
      w,
      p: typeof obj.p === 'string' ? obj.p.trim().slice(0, 40) : '',
      s: typeof obj.s === 'string' ? obj.s.trim().slice(0, 140) : '',
      m: typeof obj.m === 'string' ? obj.m.trim().slice(0, 220) : '',
      sy: Array.isArray(obj.sy)
        ? obj.sy.filter((x): x is string => typeof x === 'string').map((x) => x.trim().slice(0, 50)).slice(0, 5)
        : [],
      an: Array.isArray(obj.an)
        ? obj.an.filter((x): x is string => typeof x === 'string').map((x) => x.trim().slice(0, 50)).slice(0, 5)
        : [],
      x: typeof obj.x === 'string' ? obj.x.trim().slice(0, 260) : '',
    });
  }
  return cleaned;
}

function sanitizeAvoidList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((x): x is string => typeof x === 'string')
    .map((x) => x.trim().slice(0, 240))
    .filter((x) => x.length >= 8)
    .slice(0, 120);
}

function validateGeneratedQuestion(
  raw: Record<string, unknown>,
  allowedCategories: Set<PracticeCategory>,
  studySentences: string[],
  avoidPrompts: string[]
): GeneratedQuestionItem | null {
  const category = typeof raw.category === 'string' ? (raw.category.trim() as PracticeCategory) : null;
  if (!category || !allowedCategories.has(category)) return null;

  const diffRaw = typeof raw.difficulty === 'string' ? raw.difficulty.trim().toLowerCase() : 'medium';
  const difficulty: Difficulty =
    diffRaw === 'easy' || diffRaw === 'medium' || diffRaw === 'hard' ? diffRaw : 'medium';

  const targetWord = typeof raw.targetWord === 'string' ? raw.targetWord.trim().slice(0, 80) : '';
  const prompt = typeof raw.prompt === 'string' ? raw.prompt.trim().slice(0, 600) : '';
  const explanation = typeof raw.explanation === 'string' ? raw.explanation.trim().slice(0, 600) : '';
  const partOfSpeech = typeof raw.partOfSpeech === 'string' ? raw.partOfSpeech.trim().slice(0, 40) : 'Vocabulary';
  const englishMeaning = typeof raw.englishMeaning === 'string' ? raw.englishMeaning.trim().slice(0, 240) : '';
  const banglaMeaning = typeof raw.banglaMeaning === 'string' ? raw.banglaMeaning.trim().slice(0, 240) : '';
  const whyItFits = typeof raw.whyItFits === 'string' ? raw.whyItFits.trim().slice(0, 400) : explanation;
  const exampleSentence =
    typeof raw.exampleSentence === 'string' && raw.exampleSentence.trim().length >= 10
      ? raw.exampleSentence.trim().slice(0, 320)
      : undefined;

  if (!targetWord || prompt.length < 10 || !explanation || !englishMeaning || !BANGLA_RE.test(banglaMeaning)) {
    return null;
  }
  if (META_LEAK_RE.test(prompt) || META_LEAK_RE.test(explanation)) {
    return null;
  }

  if (!Array.isArray(raw.options) || raw.options.length !== 4) return null;
  const options = raw.options.map((o) => (typeof o === 'string' ? o.trim().slice(0, 180) : ''));
  if (options.some((o) => !o)) return null;
  const normOpts = new Set(options.map((o) => o.toLowerCase()));
  if (normOpts.size !== 4) return null;

  const idxNum = typeof raw.correctIndex === 'number' ? Math.round(raw.correctIndex) : -1;
  if (idxNum < 0 || idxNum > 3) return null;
  const correctIndex = idxNum as 0 | 1 | 2 | 3;

  // Reject target word leakage into fill_blank / one_word_sub / find_correct_word stems
  if (category === 'fill_blank' || category === 'one_word_sub' || category === 'find_correct_word') {
    const leakRe = new RegExp(`\\b${escapeRegExp(targetWord)}\\b`, 'i');
    if (leakRe.test(prompt)) return null;
  }

  if (category === 'fill_blank') {
    if (!prompt.includes('_____')) return null;
    if (/\b(a|an)\s+_____/i.test(prompt)) return null;
    if (/_____(?:ed|ing|s)\b/i.test(prompt)) return null;
  }

  // Reject Study sentence reuse / close paraphrasing or previously seen prompts
  const promptLower = prompt.toLowerCase();
  for (const s of studySentences) {
    if (s.length < 12) continue;
    if (promptLower.includes(s.toLowerCase()) || tokenJaccard(prompt, s) >= 0.55) {
      return null;
    }
    if (exampleSentence && tokenJaccard(exampleSentence, s) >= 0.65) {
      return null;
    }
  }
  for (const prev of avoidPrompts) {
    if (promptLower === prev.toLowerCase() || tokenJaccard(prompt, prev) >= 0.65) {
      return null;
    }
  }

  // Validate optionMeanings for all 4 options with Bangla meanings
  const rawOptionMeta = Array.isArray(raw.optionMeanings) ? raw.optionMeanings : [];
  const metaMap = new Map<string, GeneratedOptionMeta>();
  for (const m of rawOptionMeta) {
    if (!m || typeof m !== 'object') continue;
    const mo = m as Record<string, unknown>;
    const optStr = typeof mo.option === 'string' ? mo.option.trim() : '';
    const enStr = typeof mo.englishMeaning === 'string' ? mo.englishMeaning.trim().slice(0, 220) : '';
    const bnStr = typeof mo.banglaMeaning === 'string' ? mo.banglaMeaning.trim().slice(0, 220) : '';
    const whyStr = typeof mo.whyIncorrect === 'string' ? mo.whyIncorrect.trim().slice(0, 260) : '';
    if (optStr && enStr && BANGLA_RE.test(bnStr)) {
      metaMap.set(optStr.toLowerCase(), {
        option: optStr,
        englishMeaning: enStr,
        banglaMeaning: bnStr,
        ...(whyStr ? { whyIncorrect: whyStr } : {}),
      });
    }
  }

  const normalizedOptionMeta: GeneratedOptionMeta[] = [];
  for (let i = 0; i < 4; i++) {
    const opt = options[i];
    const matched = metaMap.get(opt.toLowerCase());
    if (!matched) {
      if (i === correctIndex) {
        normalizedOptionMeta.push({
          option: opt,
          englishMeaning,
          banglaMeaning,
        });
      } else {
        return null;
      }
    } else {
      normalizedOptionMeta.push({
        option: opt,
        englishMeaning: matched.englishMeaning,
        banglaMeaning: matched.banglaMeaning,
        whyIncorrect: matched.whyIncorrect,
      });
    }
  }

  const synonyms = Array.isArray(raw.synonyms)
    ? raw.synonyms.filter((s): s is string => typeof s === 'string').map((s) => s.trim()).filter(Boolean).slice(0, 5)
    : undefined;
  const antonyms = Array.isArray(raw.antonyms)
    ? raw.antonyms.filter((s): s is string => typeof s === 'string').map((s) => s.trim()).filter(Boolean).slice(0, 5)
    : undefined;

  return {
    category,
    difficulty,
    targetWord,
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation,
    partOfSpeech,
    englishMeaning,
    banglaMeaning,
    whyItFits,
    ...(exampleSentence ? { exampleSentence } : {}),
    ...(synonyms && synonyms.length > 0 ? { synonyms } : {}),
    ...(antonyms && antonyms.length > 0 ? { antonyms } : {}),
    optionMeanings: normalizedOptionMeta,
  };
}

const modelDailyCooldownUntil = new Map<string, number>();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiAvailable: Boolean(getGeminiApiKey()),
    });
  });

  app.post('/api/questions/generate', async (req, res) => {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'GEMINI_API_KEY is not configured on the server; offline question banks remain active.',
      });
      return;
    }

    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const rawCats = Array.isArray(body.categories) ? body.categories : [];
      const categories = rawCats
        .filter((c): c is PracticeCategory => typeof c === 'string' && ALLOWED_CATEGORIES.has(c as PracticeCategory))
        .slice(0, 12);
      const effectiveCategories: PracticeCategory[] =
        categories.length > 0
          ? categories
          : ['synonym', 'antonym', 'english_definition', 'find_correct_word', 'find_odd_word', 'one_word_sub', 'fill_blank'];

      const rawDiff = typeof body.difficulty === 'string' ? body.difficulty.trim().toLowerCase() : 'mixed';
      const difficulty = ALLOWED_DIFFICULTIES.has(rawDiff) ? rawDiff : 'mixed';

      const requestedCountRaw = typeof body.count === 'number' ? body.count : Number(body.count);
      const count = Number.isFinite(requestedCountRaw)
        ? Math.min(18, Math.max(1, Math.round(requestedCountRaw)))
        : 10;

      const words = sanitizeWordList(body.words).slice(0, 22);
      const avoidPrompts = sanitizeAvoidList(body.avoidPrompts);
      const studySentences = words.map((w) => w.x || '').filter((x) => x.length >= 10);

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const systemInstruction = `You are a competitive English vocabulary examiner (IBA MBA, Bangladesh Bank AD, BCS, GRE/GMAT).
Output valid JSON matching the schema cleanly and concisely:
1. Natural, idiomatic edited English only. Zero hints or target-word leaks in fill_blank/one_word_sub/find_correct_word. Never reuse FORBIDDEN_STUDY_SENTENCE.
2. Exactly 1 indisputably correct option and 3 plausible same-POS distractors (no synonym collisions, no "a _____", "an _____", or "_____ed/s/ing").
3. Keep explanation, whyItFits, and optionMeanings brief (1 short phrase/sentence each) and provide accurate Bangla meanings in Bangla script (বাংলা) for banglaMeaning and every optionMeanings entry (no Bangla sentence translations).`;

      const difficultyDirective =
        difficulty === 'mixed'
          ? `Difficulty mix: ~20% easy, ~50% medium, ~30% hard.`
          : `All questions difficulty: "${difficulty}".`;

      const wordContextText =
        words.length > 0
          ? words
              .map(
                (w, idx) =>
                  `${idx + 1}. ${w.w} (${w.p || 'Vocab'}): ${w.s || w.m || ''}${
                    w.x ? ` [avoid: "${w.x}"]` : ''
                  }`
              )
              .join('\n')
          : 'Select high-utility GRE/IBA/BCS competitive vocabulary.';

      const catQuotaLines = effectiveCategories.map((cat, idx) => {
        const base = Math.floor(count / effectiveCategories.length);
        const rem = idx < count % effectiveCategories.length ? 1 : 0;
        return `${cat}: ${base + rem}`;
      });

      const avoidText =
        avoidPrompts.length > 0
          ? `\nDo NOT repeat:\n${avoidPrompts.slice(-30).map((p) => `- ${p.slice(0, 90)}`).join('\n')}`
          : '';

      const userPrompt = `Generate exactly ${count} fresh competitive MCQs strictly matching: ${catQuotaLines.join(', ')}.
${difficultyDirective}
Vocabulary Pool:
${wordContextText}${avoidText}
Vary correctIndex fairly across 0-3. Match optionMeanings[].option exactly to options[].`;

      const MODEL_CHAIN = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
      const nowMs = Date.now();
      const activeModels = MODEL_CHAIN.filter(
        (m) => (modelDailyCooldownUntil.get(m) ?? 0) <= nowMs
      );
      const modelsToTry = activeModels.length > 0 ? activeModels : [...MODEL_CHAIN];

      let response;
      let lastAiErr: unknown;

      outerModelLoop: for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: userPrompt,
              config: {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          category: { type: Type.STRING },
                          difficulty: { type: Type.STRING },
                          targetWord: { type: Type.STRING },
                          prompt: { type: Type.STRING },
                          options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                          },
                          correctIndex: { type: Type.INTEGER },
                          explanation: { type: Type.STRING },
                          partOfSpeech: { type: Type.STRING },
                          englishMeaning: { type: Type.STRING },
                          banglaMeaning: { type: Type.STRING },
                          whyItFits: { type: Type.STRING },
                          optionMeanings: {
                            type: Type.ARRAY,
                            items: {
                              type: Type.OBJECT,
                              properties: {
                                option: { type: Type.STRING },
                                englishMeaning: { type: Type.STRING },
                                banglaMeaning: { type: Type.STRING },
                                whyIncorrect: { type: Type.STRING },
                              },
                              required: ['option', 'englishMeaning', 'banglaMeaning'],
                            },
                          },
                        },
                        required: [
                          'category',
                          'difficulty',
                          'targetWord',
                          'prompt',
                          'options',
                          'correctIndex',
                          'explanation',
                          'partOfSpeech',
                          'englishMeaning',
                          'banglaMeaning',
                          'whyItFits',
                          'optionMeanings',
                        ],
                      },
                    },
                  },
                  required: ['questions'],
                },
              },
            });
            break outerModelLoop;
          } catch (aiErr) {
            lastAiErr = aiErr;
            const errStr = aiErr instanceof Error ? aiErr.message : String(aiErr);
            const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(errStr);
            if (isDailyQuota) {
              modelDailyCooldownUntil.set(modelName, Date.now() + 30 * 60 * 1000);
              continue outerModelLoop;
            }
            const isRpmRateLimit = /429|RESOURCE_EXHAUSTED|quota/i.test(errStr);
            const isTransient =
              isRpmRateLimit || /503|UNAVAILABLE|high demand|ECONNRESET|ETIMEDOUT|fetch failed/i.test(errStr);
            if (!isTransient || attempt >= 1) {
              if (isRpmRateLimit || /503|UNAVAILABLE/i.test(errStr)) {
                continue outerModelLoop;
              }
              throw aiErr;
            }
            const delayMs = isRpmRateLimit ? 2000 : 800;
            await new Promise((r) => setTimeout(r, delayMs));
          }
        }
      }
      if (!response) {
        throw lastAiErr instanceof Error ? lastAiErr : new Error('Empty AI response');
      }

      const rawText = response.text || '';
      if (!rawText) {
        res.status(502).json({ ok: false, error: 'Empty response from AI question generator.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { questions?: unknown[] };
      const rawItems = Array.isArray(parsed.questions) ? parsed.questions : [];
      const allowedCatSet = new Set(effectiveCategories);
      const validated: GeneratedQuestionItem[] = [];
      const batchPromptSeen = new Set<string>();

      for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;
        const clean = validateGeneratedQuestion(
          item as Record<string, unknown>,
          allowedCatSet,
          studySentences,
          avoidPrompts
        );
        if (!clean) continue;
        const pKey = `${clean.category}:${clean.prompt.toLowerCase()}`;
        if (batchPromptSeen.has(pKey)) continue;
        batchPromptSeen.add(pKey);
        validated.push(clean);
      }

      res.json({
        ok: true,
        questions: validated,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unexpected server error';
      const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(msg);
      const isRateLimit = isDailyQuota || /429|RESOURCE_EXHAUSTED|quota/i.test(msg);
      const isAuthErr = /403|401|API_KEY_INVALID|PERMISSION_DENIED/i.test(msg);
      const isHighDemand = /503|UNAVAILABLE|high demand/i.test(msg);
      if (isRateLimit || isHighDemand) {
        console.warn(`[api/questions/generate] skipped (${isDailyQuota ? 'daily quota' : isRateLimit ? 'rate limit' : '503 high demand'})`);
      } else {
        console.error('[api/questions/generate] failed:', msg);
      }
      const clientError = isDailyQuota
        ? 'Gemini AI free-tier daily quota has been reached for today. To expand quota, select a billing-enabled key in Settings > Secrets, or continue using your offline & cached question banks.'
        : isRateLimit
        ? 'Gemini API rate limit reached temporarily. Please wait a moment and try again, or use offline mode.'
        : isAuthErr
        ? 'Gemini API key permission or validation error. Please verify GEMINI_API_KEY in Settings > Secrets.'
        : isHighDemand
        ? 'Gemini AI is temporarily experiencing high demand. Please try again in a few seconds, or use the offline Start button.'
        : 'Unable to reach AI question generator right now; offline question banks remain active.';
      res.status(isRateLimit ? 429 : isAuthErr ? 403 : isHighDemand ? 503 : 502).json({
        ok: false,
        error: clientError,
      });
    }
  });

  const ALLOWED_MATH_CHAPTERS = new Set<string>([
    'Number System',
    'H.C.F and L.C.M',
    'Algebraic Expression',
    'Problems on Ages',
    'Percentage',
  ]);

  function normalizeMathStem(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\u0980-\u09ff.%+\-*/= ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function validateGeneratedMathQuestion(
    raw: Record<string, unknown>,
    requestedChapter: string,
    avoidPrompts: string[]
  ) {
    const questionEn = typeof raw.questionEn === 'string' ? raw.questionEn.trim().slice(0, 700) : '';
    const questionBn =
      typeof raw.questionBn === 'string' && raw.questionBn.trim().length >= 8
        ? raw.questionBn.trim().slice(0, 700)
        : null;
    const explanation = typeof raw.explanation === 'string' ? raw.explanation.trim().slice(0, 1200) : '';
    const verificationCheck =
      typeof raw.verificationCheck === 'string' ? raw.verificationCheck.trim().slice(0, 400) : '';

    if (questionEn.length < 18 || explanation.length < 20) return null;

    const rawChapter = typeof raw.chapter === 'string' ? raw.chapter.trim() : requestedChapter;
    const chapter = ALLOWED_MATH_CHAPTERS.has(rawChapter)
      ? rawChapter
      : ALLOWED_MATH_CHAPTERS.has(requestedChapter)
      ? requestedChapter
      : 'Percentage';

    const rawDiff = typeof raw.difficulty === 'string' ? raw.difficulty.trim().toLowerCase() : 'medium';
    const difficulty: Difficulty =
      rawDiff === 'easy' || rawDiff === 'medium' || rawDiff === 'hard' ? rawDiff : 'medium';

    if (!Array.isArray(raw.options) || (raw.options.length !== 4 && raw.options.length !== 5)) {
      return null;
    }
    const options = raw.options.map((o) => (typeof o === 'string' ? o.trim().slice(0, 120) : ''));
    if (options.some((o) => !o)) return null;
    if (new Set(options.map((o) => o.toLowerCase())).size !== options.length) return null;

    const idx = typeof raw.correctIndex === 'number' ? Math.round(raw.correctIndex) : -1;
    if (idx < 0 || idx >= options.length) return null;

    if (!verificationCheck || verificationCheck.length < 6) return null;

    const normStem = normalizeMathStem(questionEn);
    for (const prev of avoidPrompts) {
      const normPrev = normalizeMathStem(prev);
      if (!normPrev) continue;
      if (normStem === normPrev || tokenJaccard(questionEn, prev) >= 0.68) {
        return null;
      }
    }

    return {
      chapter,
      difficulty,
      questionEn,
      questionBn,
      options,
      correctIndex: idx,
      explanation,
      verificationCheck,
    };
  }

  app.post('/api/math/generate', async (req, res) => {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'GEMINI_API_KEY is not configured on the server; offline Mathematics banks remain active.',
      });
      return;
    }

    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const chapterRaw = typeof body.chapter === 'string' ? body.chapter.trim() : 'Mixed';
      const chapter = ALLOWED_MATH_CHAPTERS.has(chapterRaw) ? chapterRaw : 'Mixed';
      const diffRaw = typeof body.difficulty === 'string' ? body.difficulty.trim().toLowerCase() : 'mixed';
      const difficulty = ALLOWED_DIFFICULTIES.has(diffRaw) ? diffRaw : 'mixed';
      const examStyle =
        body.examStyle === 'IBA MBA' || body.examStyle === 'Bank Recruitment'
          ? body.examStyle
          : 'Competitive Mixed';
      const bilingual = Boolean(body.bilingual);
      const countRaw = typeof body.count === 'number' ? body.count : Number(body.count);
      const count = Number.isFinite(countRaw) ? Math.min(10, Math.max(1, Math.round(countRaw))) : 5;

      const sampleStems = Array.isArray(body.sampleStems)
        ? body.sampleStems.filter((s): s is string => typeof s === 'string').slice(0, 8)
        : [];
      const avoidPrompts = sanitizeAvoidList(body.avoidPrompts);

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const systemInstruction = `You are a senior quantitative aptitude examiner for Bangladesh IBA (MBA/BBA), Bangladesh Bank AD, and competitive Bank Officer exams.
Create completely ORIGINAL quantitative MCQs (NOT copies or reworded clones of reference questions):
1. Every question MUST be mathematically exact and unambiguously solvable. Solve the equations step by step and plug your answer back into the problem statement in "verificationCheck".
2. Provide 5 crisp MCQ options (matching IBA/Bank style, optionally ending with "None of these" only if genuinely applicable — never use "None of these" just to mask sloppy arithmetic!). Exactly 1 option at correctIndex (0-4) must match your verified result.
3. Provide clear Bangla-step explanation in "explanation" (using clean math symbols like ×, ⇒, ∴, % and concise Bangla steps matching competitive exam guide style)${bilingual ? ', plus an accurate Bangla translation of the question stem in "questionBn"' : ''}.
4. Do NOT duplicate or closely mirror any item in FORBIDDEN_QUESTIONS.`;

      const chapterDirective =
        chapter === 'Mixed'
          ? `Distribute evenly across the available chapters (${Array.from(ALLOWED_MATH_CHAPTERS).join(', ')}).`
          : `All questions MUST belong strictly to chapter "${chapter}".`;

      const difficultyDirective =
        difficulty === 'mixed'
          ? 'Mix difficulty levels across easy, medium, and hard.'
          : `All questions MUST be "${difficulty}" difficulty.`;

      const userPrompt = `Generate exactly ${count} original ${examStyle} style mathematics MCQs.
${chapterDirective}
${difficultyDirective}
Reference style examples (do NOT copy numbers or phrasing):
${sampleStems.map((s) => `- ${s}`).join('\n') || '- Standard IBA/Bank quantitative problems across Number System, H.C.F and L.C.M, Algebraic Expression, Problems on Ages, and Percentage'}

FORBIDDEN_QUESTIONS (never repeat or copy):
${avoidPrompts.slice(0, 40).map((s) => `- ${s.slice(0, 110)}`).join('\n') || '- None'}

Vary correctIndex fairly across 0-4.`;

      const MODEL_CHAIN = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
      const nowMs = Date.now();
      const activeModels = MODEL_CHAIN.filter((m) => (modelDailyCooldownUntil.get(m) ?? 0) <= nowMs);
      const modelsToTry = activeModels.length > 0 ? activeModels : [...MODEL_CHAIN];

      let response;
      let lastAiErr: unknown;

      outerMathLoop: for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: userPrompt,
              config: {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          chapter: { type: Type.STRING },
                          difficulty: { type: Type.STRING },
                          questionEn: { type: Type.STRING },
                          questionBn: { type: Type.STRING },
                          options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                          },
                          correctIndex: { type: Type.INTEGER },
                          explanation: { type: Type.STRING },
                          verificationCheck: { type: Type.STRING },
                        },
                        required: [
                          'chapter',
                          'difficulty',
                          'questionEn',
                          'options',
                          'correctIndex',
                          'explanation',
                          'verificationCheck',
                        ],
                      },
                    },
                  },
                  required: ['questions'],
                },
              },
            });
            break outerMathLoop;
          } catch (aiErr) {
            lastAiErr = aiErr;
            const errStr = aiErr instanceof Error ? aiErr.message : String(aiErr);
            const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(errStr);
            if (isDailyQuota) {
              modelDailyCooldownUntil.set(modelName, Date.now() + 30 * 60 * 1000);
              continue outerMathLoop;
            }
            const isRpmRateLimit = /429|RESOURCE_EXHAUSTED|quota/i.test(errStr);
            const isTransient =
              isRpmRateLimit || /503|UNAVAILABLE|high demand|ECONNRESET|ETIMEDOUT|fetch failed/i.test(errStr);
            if (!isTransient || attempt >= 1) {
              if (isRpmRateLimit || /503|UNAVAILABLE/i.test(errStr)) {
                continue outerMathLoop;
              }
              throw aiErr;
            }
            await new Promise((r) => setTimeout(r, isRpmRateLimit ? 2000 : 800));
          }
        }
      }
      if (!response) {
        throw lastAiErr instanceof Error ? lastAiErr : new Error('Empty AI response');
      }

      const rawText = response.text || '';
      if (!rawText) {
        res.status(502).json({ ok: false, error: 'Empty response from AI mathematics generator.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { questions?: unknown[] };
      const rawItems = Array.isArray(parsed.questions) ? parsed.questions : [];
      const validated = [];
      const seenBatch = new Set<string>();

      for (const rawItem of rawItems) {
        if (!rawItem || typeof rawItem !== 'object') continue;
        const clean = validateGeneratedMathQuestion(
          rawItem as Record<string, unknown>,
          chapter,
          avoidPrompts
        );
        if (!clean) continue;
        const key = normalizeMathStem(clean.questionEn);
        if (seenBatch.has(key)) continue;
        seenBatch.add(key);
        validated.push(clean);
      }

      res.json({
        ok: true,
        questions: validated,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unexpected server error';
      const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(msg);
      const isRateLimit = isDailyQuota || /429|RESOURCE_EXHAUSTED|quota/i.test(msg);
      const isAuthErr = /403|401|API_KEY_INVALID|PERMISSION_DENIED/i.test(msg);
      const isHighDemand = /503|UNAVAILABLE|high demand/i.test(msg);
      const clientError = isDailyQuota
        ? 'Gemini AI free-tier daily quota has been reached for today. Offline Mathematics question banks remain fully active.'
        : isRateLimit
        ? 'Gemini API rate limit reached temporarily. Please wait a moment and try again.'
        : isAuthErr
        ? 'Gemini API key permission or validation error. Verify GEMINI_API_KEY in Settings > Secrets.'
        : isHighDemand
        ? 'Gemini AI is temporarily busy. Please try again shortly.'
        : 'Unable to reach the AI mathematics generator right now; offline question banks remain active.';
      res.status(isRateLimit ? 429 : isAuthErr ? 403 : isHighDemand ? 503 : 502).json({
        ok: false,
        error: clientError,
      });
    }
  });

  // ── Cached zero-dependency gzip static & JSON helpers ──
  interface GzipCacheEntry {
    mtimeMs: number;
    size: number;
    etag: string;
    gz: Buffer;
    raw?: Buffer;
  }
  const gzipCache = new Map<string, GzipCacheEntry>();
  const COMPRESSIBLE_MIME: Record<string, string> = {
    '.json': 'application/json; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
  };

  function acceptsGzip(req: express.Request): boolean {
    const enc = req.headers['accept-encoding'];
    return typeof enc === 'string' && /\bgzip\b/i.test(enc);
  }

  function serveStaticGzipped(
    filePath: string,
    contentType: string,
    cacheControl: string,
    req: express.Request,
    res: express.Response,
  ): boolean {
    let stat: fs.Stats;
    try {
      stat = fs.statSync(filePath);
      if (!stat.isFile()) return false;
    } catch {
      return false;
    }

    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('ETag', etag);
    res.setHeader('Vary', 'Accept-Encoding');

    if (req.headers['if-none-match'] === etag) {
      res.status(304).end();
      return true;
    }

    if (stat.size >= 1024 && acceptsGzip(req)) {
      let entry = gzipCache.get(filePath);
      if (!entry || entry.mtimeMs !== stat.mtimeMs || entry.size !== stat.size) {
        const rawBuf = fs.readFileSync(filePath);
        const gz = zlib.gzipSync(rawBuf, { level: 6 });
        entry = { mtimeMs: stat.mtimeMs, size: stat.size, etag, gz };
        gzipCache.set(filePath, entry);
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Content-Length', String(entry.gz.length));
      if (req.method === 'HEAD') {
        res.status(200).end();
      } else {
        res.status(200).end(entry.gz);
      }
      return true;
    }

    res.setHeader('Content-Length', String(stat.size));
    if (req.method === 'HEAD') {
      res.status(200).end();
    } else {
      fs.createReadStream(filePath).pipe(res);
    }
    return true;
  }

  function sendJsonGzipped(
    req: express.Request,
    res: express.Response,
    payload: string,
    extraHeaders?: Record<string, string>,
  ): void {
    const rawBuf = Buffer.from(payload, 'utf8');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Vary', 'Accept-Encoding');
    if (extraHeaders) {
      for (const [k, v] of Object.entries(extraHeaders)) {
        res.setHeader(k, v);
      }
    }
    if (rawBuf.length >= 2048 && acceptsGzip(req)) {
      const hash = crypto.createHash('sha1').update(rawBuf).digest('hex').slice(0, 12);
      const etag = `W/"${hash}-${rawBuf.length.toString(16)}"`;
      if (!extraHeaders?.['Content-Disposition']) {
        res.setHeader('ETag', etag);
        if (req.headers['if-none-match'] === etag) {
          res.status(304).end();
          return;
        }
      }
      zlib.gzip(rawBuf, { level: 5 }, (err, gz) => {
        if (err) {
          res.setHeader('Content-Length', String(rawBuf.length));
          res.end(rawBuf);
          return;
        }
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Content-Length', String(gz.length));
        res.end(gz);
      });
      return;
    }
    res.setHeader('Content-Length', String(rawBuf.length));
    res.end(rawBuf);
  }

  // ── Cliffs TOEFL 5th Edition Validated Database & Two-Stage Generation Engine ──
  app.get('/api/toefl/db', (req, res) => {
    try {
      const json = JSON.stringify(loadToeflDb());
      sendJsonGzipped(req, res, json, { 'Cache-Control': 'no-cache' });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load TOEFL DB' });
    }
  });

  app.post('/api/toefl/generate', async (req, res) => {
    try {
      const body = (req.body || {}) as ToeflGenerateRequest;
      if (!body.chapterId) {
        res.status(400).json({ error: 'chapterId is required.' });
        return;
      }
      const result = await generateAndValidateToeflBatch(body);
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'TOEFL generation error.';
      const status = /GEMINI_API_KEY|not configured/i.test(msg)
        ? 500
        : /429|RESOURCE_EXHAUSTED|quota/i.test(msg)
          ? 429
          : 502;
      res.status(status).json({ error: msg });
    }
  });

  app.post('/api/toefl/reset', (req, res) => {
    try {
      const mode = req.body?.mode === 'empty' ? 'empty' : 'reseed';
      const db = resetToeflDb(mode);
      res.json(db);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to reset TOEFL DB' });
    }
  });

  app.get('/api/toefl/export', (req, res) => {
    try {
      const json = JSON.stringify(loadToeflDb(), null, 2);
      sendJsonGzipped(req, res, json, {
        'Content-Disposition': 'attachment; filename="cliffs-toefl-question-bank.json"',
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to export TOEFL DB' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');
  const publicDataDir = path.resolve(process.cwd(), 'public', 'data');
  const distDataDir = path.join(distDir, 'data');

  // Serve /data/*.json with cached gzip + ETag + long SWR in BOTH dev and prod
  app.get('/data/:file', (req, res, next) => {
    const file = req.params.file;
    if (!/^[a-zA-Z0-9._-]+\.json$/.test(file)) {
      next();
      return;
    }
    const baseDir = isProd && fs.existsSync(distDataDir) ? distDataDir : publicDataDir;
    const resolved = path.resolve(baseDir, file);
    if (!resolved.startsWith(baseDir + path.sep)) {
      next();
      return;
    }
    const ok = serveStaticGzipped(
      resolved,
      'application/json; charset=utf-8',
      'public, max-age=86400, stale-while-revalidate=604800',
      req,
      res,
    );
    if (!ok) next();
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const indexHtmlPath = path.join(distDir, 'index.html');

    // Serve hashed JS/CSS/SVG/HTML/JSON assets in dist with cached gzip and proper Cache-Control
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const ext = path.extname(req.path).toLowerCase();
      const contentType = COMPRESSIBLE_MIME[ext];
      if (!contentType) {
        next();
        return;
      }
      const rel = req.path.replace(/^\/+/, '');
      const resolved = path.resolve(distDir, rel);
      if (!resolved.startsWith(distDir + path.sep)) {
        next();
        return;
      }
      const isHashedAsset = req.path.startsWith('/assets/') && !req.path.startsWith('/assets/aistudio/');
      const isNoCacheFile = req.path === '/sw.js' || req.path === '/index.html' || ext === '.html';
      const cacheControl = isNoCacheFile
        ? 'no-cache'
        : isHashedAsset
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=86400';
      if (serveStaticGzipped(resolved, contentType, cacheControl, req, res)) {
        return;
      }
      next();
    });

    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`) && !filePath.includes(`${path.sep}aistudio${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith(`${path.sep}sw.js`) || filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );

    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (!serveStaticGzipped(indexHtmlPath, 'text/html; charset=utf-8', 'no-cache', req, res)) {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
