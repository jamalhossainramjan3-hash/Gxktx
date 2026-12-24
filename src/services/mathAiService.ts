import {
  MATH_CHAPTERS,
  MathChapter,
  MathDifficulty,
  MathGeneratedQuestion,
  MathQuestion,
} from '../types/math';
import { normalizePromptSignature } from './mathStorageService';

export interface GenerateMathRequest {
  chapter: MathChapter | 'Mixed';
  difficulty: MathDifficulty | 'mixed';
  count: number;
  examStyle: 'IBA MBA' | 'Bank Recruitment' | 'Competitive Mixed';
  bilingual: boolean;
  existingQuestions: MathQuestion[];
}

export interface GenerateMathResponse {
  ok: boolean;
  questions: MathGeneratedQuestion[];
  skippedDuplicates: number;
  error?: string;
}

export async function generateMathQuestionsFromServer(
  req: GenerateMathRequest
): Promise<GenerateMathResponse> {
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return {
      ok: false,
      questions: [],
      skippedDuplicates: 0,
      error: 'AI question generation requires a live server connection. Offline PDF banks remain ready.',
    };
  }

  const samplePool =
    req.chapter === 'Mixed'
      ? req.existingQuestions
      : req.existingQuestions.filter((q) => q.chapter === req.chapter);

  const sampleStems = samplePool
    .slice(0, 8)
    .map((q) => `${q.originalNumber}. ${(q.questionEn || q.questionBn || '').slice(0, 160)}`);

  const avoidPrompts = req.existingQuestions
    .map((q) => (q.questionEn || q.questionBn || '').trim())
    .filter((s) => s.length >= 12)
    .slice(0, 140);

  let res: Response;
  try {
    res = await fetch('/api/math/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chapter: req.chapter,
        difficulty: req.difficulty,
        count: req.count,
        examStyle: req.examStyle,
        bilingual: req.bilingual,
        sampleStems,
        avoidPrompts,
      }),
    });
  } catch {
    return {
      ok: false,
      questions: [],
      skippedDuplicates: 0,
      error: 'Unable to reach the server right now. Check your connection or continue practicing offline.',
    };
  }

  let data: { ok?: boolean; questions?: unknown[]; error?: string };
  try {
    data = (await res.json()) as { ok?: boolean; questions?: unknown[]; error?: string };
  } catch {
    return {
      ok: false,
      questions: [],
      skippedDuplicates: 0,
      error: `Server returned an unexpected response (${res.status}).`,
    };
  }

  if (!res.ok || !data.ok || !Array.isArray(data.questions)) {
    return {
      ok: false,
      questions: [],
      skippedDuplicates: 0,
      error: data.error || 'Could not generate math questions right now.',
    };
  }

  const existingSigs = new Set(
    req.existingQuestions
      .map((q) => normalizePromptSignature(q.questionEn || q.questionBn || ''))
      .filter(Boolean)
  );

  const accepted: MathGeneratedQuestion[] = [];
  let skippedDuplicates = 0;

  for (const rawItem of data.questions) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const item = rawItem as Record<string, unknown>;
    const qEn = typeof item.questionEn === 'string' ? item.questionEn.trim() : null;
    const qBn = typeof item.questionBn === 'string' ? item.questionBn.trim() : null;
    const primaryText = qEn || qBn || '';
    const sig = normalizePromptSignature(primaryText);

    if (!sig || existingSigs.has(sig)) {
      skippedDuplicates++;
      continue;
    }

    const options = Array.isArray(item.options)
      ? item.options.filter((o): o is string => typeof o === 'string').map((o) => o.trim()).filter(Boolean)
      : [];
    const correctIndex =
      typeof item.correctIndex === 'number' &&
      Number.isInteger(item.correctIndex) &&
      item.correctIndex >= 0 &&
      item.correctIndex < options.length
        ? item.correctIndex
        : null;

    if ((options.length !== 4 && options.length !== 5) || correctIndex === null) {
      continue;
    }
    if (new Set(options.map((o) => o.toLowerCase())).size !== options.length) {
      continue;
    }

    existingSigs.add(sig);
    const nowIso = new Date().toISOString();
    const id = `math-ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const chapterRaw = typeof item.chapter === 'string' ? item.chapter.trim() : '';
    const validChapters = new Set<string>(MATH_CHAPTERS.map((c) => c.id));
    const chapter: MathChapter = validChapters.has(chapterRaw)
      ? (chapterRaw as MathChapter)
      : validChapters.has(req.chapter)
      ? (req.chapter as MathChapter)
      : 'Number System';
    const difficulty = (
      item.difficulty === 'easy' || item.difficulty === 'medium' || item.difficulty === 'hard'
        ? item.difficulty
        : 'medium'
    ) as MathDifficulty;
    const letter = String.fromCharCode(97 + correctIndex);

    accepted.push({
      id,
      originalNumber: `AI-${accepted.length + 1}`,
      numericOrder: Date.now() + accepted.length,
      collection: 'generated',
      source: 'ai_generated',
      generatedAt: nowIso,
      generatedChapter: chapter,
      questionEn: qEn,
      questionBn: qBn,
      options,
      correctIndex,
      correctAnswerNote: `(${letter}) ${options[correctIndex]}`,
      explanation: typeof item.explanation === 'string' ? item.explanation.trim() : '',
      examReference: `AI Practice · ${req.examStyle}`,
      chapter,
      difficulty,
      isIbaMba: req.examStyle === 'IBA MBA',
      examTags: [`AI Practice · ${req.examStyle}`],
      multiExamCount: 1,
      autoRecommendReasons: [],
      verifiedCalculationNote:
        typeof item.verificationCheck === 'string' ? item.verificationCheck.trim() : undefined,
      createdAt: nowIso,
    });
  }

  return {
    ok: true,
    questions: accepted,
    skippedDuplicates,
  };
}
