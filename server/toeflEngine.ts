import { GoogleGenAI } from '@google/genai';
import {
  CLIFFS_BOOK_REFERENCE_SNIPPETS,
  TOEFL_LESSON_MAP,
} from '../src/data/toeflSpec.ts';
import {
  checkDuplicateAndOriginality,
  stripPartBMarkup,
  validateQuestionDeterministic,
} from '../src/lib/toeflDuplicate.ts';
import type {
  ToeflDifficulty,
  ToeflFormat,
  ToeflGenerateRequest,
  ToeflGenerateResponse,
  ToeflGenerationLogEntry,
  ToeflOptionKey,
  ToeflQuestion,
  ToeflRejectedLogItem,
} from '../src/types/toeflEngine.ts';
import { loadToeflDb, saveToeflDb } from './toeflDb.ts';

const MODEL_NAME = 'gemini-helium';

let _ai: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!_ai) {
    _ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return _ai;
}

interface RawCandidate {
  subtopic: string;
  format: ToeflFormat;
  difficulty: ToeflDifficulty;
  statement: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: ToeflOptionKey;
  correction?: string;
  explanationCorrect: string;
  explanationWrongA?: string;
  explanationWrongB?: string;
  explanationWrongC?: string;
  explanationWrongD?: string;
  grammarRule: string;
}

interface ValidatorVerdict {
  index: number;
  approved: boolean;
  reason: string;
}

function genId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function parseJsonSafe<T>(text: string | undefined, errLabel: string): T {
  const clean = (text || '').trim();
  if (!clean) throw new Error(`${errLabel}: Empty response from model.`);
  try {
    return JSON.parse(clean) as T;
  } catch {
    const m = clean.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (m && m[1]) return JSON.parse(m[1].trim()) as T;
    throw new Error(`${errLabel}: Invalid JSON output.`);
  }
}

const GENERATOR_SCHEMA = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      subtopic: { type: 'string' },
      format: { type: 'string', enum: ['structure', 'written_expression'] },
      difficulty: { type: 'string', enum: ['easy', 'medium', 'hard'] },
      statement: { type: 'string' },
      optionA: { type: 'string' },
      optionB: { type: 'string' },
      optionC: { type: 'string' },
      optionD: { type: 'string' },
      correctAnswer: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
      correction: { type: 'string' },
      explanationCorrect: { type: 'string' },
      explanationWrongA: { type: 'string' },
      explanationWrongB: { type: 'string' },
      explanationWrongC: { type: 'string' },
      explanationWrongD: { type: 'string' },
      grammarRule: { type: 'string' },
    },
    required: [
      'subtopic',
      'format',
      'difficulty',
      'statement',
      'optionA',
      'optionB',
      'optionC',
      'optionD',
      'correctAnswer',
      'explanationCorrect',
      'explanationWrongA',
      'explanationWrongB',
      'explanationWrongC',
      'explanationWrongD',
      'grammarRule',
    ],
  },
};

const VALIDATOR_SCHEMA = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      index: { type: 'integer' },
      approved: { type: 'boolean' },
      reason: { type: 'string' },
    },
    required: ['index', 'approved', 'reason'],
  },
};

export async function generateAndValidateToeflBatch(
  req: ToeflGenerateRequest,
): Promise<ToeflGenerateResponse> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  const lesson = TOEFL_LESSON_MAP.get(req.chapterId);
  if (!lesson) {
    throw new Error(`Unknown Cliffs TOEFL unit: ${req.chapterId}`);
  }

  const requestedCount = Math.max(1, Math.min(12, Number(req.count || 6)));
  const isMiniTest = req.chapterId === 'mini-test-1' || req.chapterId === 'mini-test-2';
  const formatInstruction: ToeflFormat | 'mixed' = isMiniTest
    ? 'written_expression'
    : req.format && req.format !== 'mixed'
      ? req.format
      : 'mixed';
  const difficultyInstruction: ToeflDifficulty | 'mixed' = req.difficulty || 'mixed';
  const chosenSubtopic =
    req.subtopic && req.subtopic !== 'all'
      ? lesson.subtopics.find((s) => s.name === req.subtopic) || lesson.subtopics[0]
      : null;

  const db = loadToeflDb();

  // Provide recent statements from the same chapter as negative anti-repetition examples
  const recentSameChapter = db.questions
    .filter((q) => q.chapterId === req.chapterId)
    .slice(-18)
    .map((q) => `- ${stripPartBMarkup(q.statement)}`);

  // Balance answer positions hint
  const keyCounts = db.stats.byAnswerKey;
  const preferredKeys = (['A', 'B', 'C', 'D'] as ToeflOptionKey[])
    .sort((x, y) => keyCounts[x] - keyCounts[y])
    .join(', ');

  const subtopicGuide = chosenSubtopic
    ? `Focus specifically on subtopic: "${chosenSubtopic.name}". Formula: ${chosenSubtopic.formula}. Common traps: ${chosenSubtopic.errorPatterns.join('; ')}.`
    : `Distribute across these official subtopics:\n${lesson.subtopics
        .map((s) => `- ${s.name}: ${s.formula} (traps: ${s.errorPatterns.join(', ')})`)
        .join('\n')}`;

  const generatorSystem = `You are a senior ETS / Cliffs TOEFL 5th Edition item writer.
Write ORIGINAL, publication-grade Section 2 Grammar questions strictly matching the exact style, difficulty, sentence length (12–28 words), American English academic/everyday vocabulary, and distractor logic of Cliffs TOEFL Preparation Guide (1995).

STRICT RULES:
1. NEVER copy, paraphrase, or swap names/numbers in any Cliffs TOEFL book sentence.
2. NEVER write unnatural, bizarre, or overly convoluted sentences. Use authentic contexts: university labs, museums, architecture, botany, geology, municipal planning, orchestras, travel, library archives, and everyday work.
3. For Part A ("structure"): include EXACTLY ONE blank written as "________". Give four plausible, grammatically parallel options (A–D) of similar length, with ONLY ONE unambiguously correct answer.
4. For Part B ("written_expression"): embed EXACTLY FOUR underlined spans in the statement using [[A:exact text]], [[B:exact text]], [[C:exact text]], [[D:exact text]]. Set optionA..optionD to match the EXACT text inside those four brackets (case-insensitively identical). Include a concise "correction" showing how to fix the error. Three segments must be grammatically spotless in standard written American English.
5. Distribute correctAnswer across A, B, C, and D evenly (currently underrepresented keys in order: ${preferredKeys}).
6. For EVERY question fill explanationCorrect, grammarRule, AND explanationWrongA/B/C/D (for the 3 non-answer options explain clearly why they are wrong in Part A, or why they are grammatically correct as written in Part B; leave the correct option's explanationWrong field as empty string "").`;

  const generatorPrompt = `Generate ${requestedCount} completely ORIGINAL TOEFL Section 2 questions for:
Unit: ${lesson.label}: ${lesson.title} (${lesson.bookRef})
Format: ${formatInstruction === 'mixed' ? 'mix of "structure" (Part A) and "written_expression" (Part B)' : formatInstruction}
Difficulty: ${difficultyInstruction === 'mixed' ? 'balanced mix of easy, medium, and hard' : difficultyInstruction}

Core Grammar Formulas:
${lesson.keyFormulas.map((f) => `- ${f}`).join('\n')}

Distractor Patterns Used in Cliffs TOEFL:
${lesson.distractorPatterns.map((d) => `- ${d}`).join('\n')}

${subtopicGuide}

${recentSameChapter.length > 0 ? `DO NOT repeat the sentences, topics, or templates already in the database below:\n${recentSameChapter.join('\n')}` : ''}`;

  // STAGE 1: Generate batch
  const genInteraction = await getAi().interactions.create({
    model: MODEL_NAME,
    system_instruction: generatorSystem,
    input: generatorPrompt,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: GENERATOR_SCHEMA,
    },
    generation_config: { thinking_level: 'low' },
    store: false,
  });

  const rawCandidates = parseJsonSafe<RawCandidate[]>(
    genInteraction.output_text,
    'Generator stage failed',
  );

  // STAGE 2: Deterministic + Duplicate & Book-Originality checks
  const rejected: ToeflRejectedLogItem[] = [];
  const survivors: Array<{ candidate: ToeflQuestion; idx: number }> = [];
  const tempPool = [...db.questions];
  const now = new Date().toISOString();
  let duplicatesCaught = 0;

  for (let i = 0; i < rawCandidates.length; i++) {
    const r = rawCandidates[i];
    const correctKey: ToeflOptionKey = r.correctAnswer;
    const explanationIncorrect: Partial<Record<ToeflOptionKey, string>> = {};
    if (correctKey !== 'A' && r.explanationWrongA) explanationIncorrect.A = r.explanationWrongA.trim();
    if (correctKey !== 'B' && r.explanationWrongB) explanationIncorrect.B = r.explanationWrongB.trim();
    if (correctKey !== 'C' && r.explanationWrongC) explanationIncorrect.C = r.explanationWrongC.trim();
    if (correctKey !== 'D' && r.explanationWrongD) explanationIncorrect.D = r.explanationWrongD.trim();

    const preview = stripPartBMarkup(r.statement || '').slice(0, 90);
    const candidate: ToeflQuestion = {
      id: genId(`tq_g_${lesson.id.replace(/[^a-z0-9]/g, '')}`),
      chapterId: lesson.id,
      chapterName: `${lesson.label}: ${lesson.title}`,
      subtopic: (r.subtopic || chosenSubtopic?.name || lesson.subtopics[0].name).trim(),
      format: isMiniTest ? 'written_expression' : r.format,
      difficulty: r.difficulty,
      bookRef: lesson.bookRef,
      statement: (r.statement || '').trim(),
      options: {
        A: (r.optionA || '').trim(),
        B: (r.optionB || '').trim(),
        C: (r.optionC || '').trim(),
        D: (r.optionD || '').trim(),
      },
      correctAnswer: correctKey,
      correction: r.format === 'written_expression' ? (r.correction || '').trim() : undefined,
      explanationCorrect: (r.explanationCorrect || '').trim(),
      explanationIncorrect,
      grammarRule: (r.grammarRule || '').trim(),
      fingerprint: '',
      normalizedHash: '',
      duplicateCheckStatus: 'passed',
      validationStatus: 'approved',
      source: 'gemini_validated',
      validatedAt: now,
    };

    const det = validateQuestionDeterministic(candidate);
    if (!det.valid) {
      rejected.push({
        id: genId('rej'),
        timestamp: now,
        chapterId: lesson.id,
        stage: 'deterministic',
        statementPreview: preview,
        reason: det.errors[0] || 'Failed deterministic schema check.',
      });
      continue;
    }

    const dup = checkDuplicateAndOriginality(
      candidate.statement,
      tempPool,
      CLIFFS_BOOK_REFERENCE_SNIPPETS,
    );
    if (dup.isDuplicate) {
      duplicatesCaught++;
      rejected.push({
        id: genId('rej'),
        timestamp: now,
        chapterId: lesson.id,
        stage: dup.isBookTooSimilar ? 'book_similarity' : 'duplicate',
        statementPreview: preview,
        reason: dup.reason || 'Duplicate detected.',
      });
      continue;
    }

    candidate.normalizedHash = dup.normalizedHash;
    candidate.fingerprint = dup.fingerprint;
    survivors.push({ candidate, idx: survivors.length });
    tempPool.push(candidate);
  }

  // STAGE 3: Independent Strict Editor Validator
  const approved: ToeflQuestion[] = [];
  if (survivors.length > 0) {
    const reviewPayload = survivors.map((s) => ({
      index: s.idx,
      chapter: s.candidate.chapterName,
      subtopic: s.candidate.subtopic,
      format: s.candidate.format,
      statement: s.candidate.statement,
      options: s.candidate.options,
      correctAnswer: s.candidate.correctAnswer,
      correction: s.candidate.correction || '',
      grammarRule: s.candidate.grammarRule,
    }));

    const valInteraction = await getAi().interactions.create({
      model: MODEL_NAME,
      system_instruction: `You are an independent, strict ETS / Cliffs TOEFL 5th Edition Senior Editor.
Reject ANY question that has:
- Ambiguous answer or more than one grammatically valid/erroneous option.
- Unnatural, bizarre, or nonsensical English.
- Incorrect grammar rule or wrong answer key.
- In Part B (written_expression): ANY grammatical error in one of the three supposed-to-be-correct underlined segments, or a correction that doesn't actually fix the sentence.
Approve only crisp, unambiguous, authentic Cliffs TOEFL questions.`,
      input: `Audit each candidate question independently and return an array of verdicts with index, approved (true/false), and concise reason:\n${JSON.stringify(reviewPayload)}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: VALIDATOR_SCHEMA,
      },
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const verdicts = parseJsonSafe<ValidatorVerdict[]>(
      valInteraction.output_text,
      'Validator stage failed',
    );
    const verdictMap = new Map(verdicts.map((v) => [v.index, v]));

    for (const s of survivors) {
      const verdict = verdictMap.get(s.idx);
      if (verdict && verdict.approved === false) {
        rejected.push({
          id: genId('rej'),
          timestamp: now,
          chapterId: lesson.id,
          stage: 'validator',
          statementPreview: stripPartBMarkup(s.candidate.statement).slice(0, 90),
          reason: verdict.reason || 'Rejected by independent editor validator.',
        });
      } else if (verdict && verdict.approved === true) {
        approved.push(s.candidate);
      } else {
        rejected.push({
          id: genId('rej'),
          timestamp: now,
          chapterId: lesson.id,
          stage: 'validator',
          statementPreview: stripPartBMarkup(s.candidate.statement).slice(0, 90),
          reason: 'No explicit approval verdict returned by validator.',
        });
      }
    }
  }

  // STAGE 4: Persist approved permanently to data/toefl_db.json
  if (approved.length > 0) {
    db.questions.push(...approved);
  }
  if (rejected.length > 0) {
    db.rejectedLog = [...rejected, ...db.rejectedLog].slice(0, 200);
  }

  const entry: ToeflGenerationLogEntry = {
    id: genId('genlog'),
    timestamp: now,
    chapterId: lesson.id,
    subtopic: chosenSubtopic?.name || 'All subtopics',
    format: formatInstruction === 'mixed' ? lesson.allowedFormats[0] : formatInstruction,
    difficulty: difficultyInstruction === 'mixed' ? 'medium' : difficultyInstruction,
    requested: requestedCount,
    generated: rawCandidates.length,
    approved: approved.length,
    rejected: rejected.length,
    duplicatesCaught,
  };
  db.generationLog = [entry, ...db.generationLog].slice(0, 120);

  saveToeflDb(db);

  return {
    approved,
    rejected,
    entry,
    stats: db.stats,
  };
}
