import {
  ToeflDifficulty as OxDifficulty,
  ToeflLesson,
  ToeflMiniTest,
  ToeflQuestion as OxQuestion,
  ToeflSubLesson,
} from '../types/toefl';
import type {
  ToeflOptionKey,
  ToeflQuestion as EngineQuestion,
  ToeflUnitId,
} from '../types/toeflEngine';
import { TOEFL_LESSONS } from './toeflCurriculum';

const UNIT_TO_LESSON_ID: Partial<Record<ToeflUnitId, string>> = {
  'lesson-3': 'l3',
  'lesson-4': 'l4',
  'lesson-5': 'l5',
  'lesson-6': 'sva',
  'lesson-7': 'l7',
  'lesson-8': 'l8',
  'lesson-9': 'l9',
  'lesson-10': 'l10',
  'lesson-11': 'l11',
  'lesson-12': 'l12',
  'lesson-13': 'l13',
  'lesson-14': 'l14',
  'lesson-15': 'l15',
  'lesson-16': 'l16',
  'lesson-17': 'l17',
  'lesson-18': 'l18',
  'lesson-19': 'l19',
  'lesson-20': 'l20',
};

const LESSON_BY_ID: Record<string, ToeflLesson> = Object.fromEntries(
  TOEFL_LESSONS.map((l) => [l.id, l])
);

const KEY_TO_INDEX: Record<ToeflOptionKey, 0 | 1 | 2 | 3> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const DIFF_MAP: Record<EngineQuestion['difficulty'], OxDifficulty> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const SUBTOPIC_DIRECT_MAP: Record<string, string> = {
  // Lesson 3
  'Subject & Verb Essentials': 'l3-s0',
  'Complement Placement': 'l3-s2',
  'Modifier Order (Place Before Time)': 'l3-s3',
  // Lesson 4
  'Count & Non-Count Nouns': 'l4-s0',
  'Articles: A and An': 'l4-s1',
  'Definite Article: The': 'l4-s2',
  'Forms of Other': 'l4-s3',
  // Lesson 5
  'Irregular Verb Forms': 'l5-s1',
  'Simple Present & Stative Verbs': 'l5-s2',
  'Simple Past vs. Past Progressive': 'l5-s4',
  'Present Perfect, For/Since & Yet/Already': 'l5-s6',
  'Past Perfect & Past Perfect Progressive': 'l5-s10',
  // Lesson 6 (sva)
  'Subject Separated from Verb': 'sva-s0',
  'Indefinite Pronouns & Each/Every': 'sva-s1',
  'Either...or / Neither...nor & None/No': 'sva-s3',
  'Gerunds as Subjects & Collective Nouns': 'sva-s4',
  'A Number Of / The Number Of & Always-Plural Nouns': 'sva-s6',
  'There Is / There Are': 'sva-s8',
  // Lesson 7
  'Subject vs. Complement Pronouns': 'l7-s0',
  'Possessive Adjectives Before Gerunds': 'l7-s2',
  'Possessive Pronouns': 'l7-s3',
  'Reflexive Pronouns & Agreement': 'l7-s4',
  // Lesson 8
  'Verbs Followed by Infinitives': 'l8-s0',
  'Verbs Followed by Gerunds': 'l8-s1',
  'Preposition + Gerund (Incl. "to")': 'l8-s2',
  'Adjectives + Infinitive vs. Meaning Shifts': 'l8-s5',
  // Lesson 9
  'Animate vs. Inanimate Need': 'l9-s0',
  'Be in Need Of + Noun': 'l9-s1',
  // Lesson 10
  'Information & Subject/Complement Questions': 'l10-s1',
  'Embedded Questions': 'l10-s2',
  'Tag Questions': 'l10-s3',
  // Lesson 11
  'Subject + Auxiliary + Too': 'l11-s0',
  'So + Auxiliary + Subject': 'l11-s1',
  // Lesson 12
  'Subject + Negative Aux + Either': 'l12-s0',
  'Neither + Positive Aux + Subject': 'l12-s1',
  // Lesson 13
  'Some, Any & No': 'l13-s0',
  'Negative Adverbs (Hardly/Barely/Seldom/Rarely)': 'l13-s1',
  // Lesson 14
  'Indirect Commands (Positive)': 'l14-s2',
  'Negative Indirect Commands': 'l14-s3',
  // Lesson 15
  'Real & Unreal Conditional Sentences': 'l15-s2',
  'Hope vs. Wish & As If / As Though': 'l15-s4',
  'Used To vs. Be/Get Used To': 'l15-s6',
  'Would Rather & Would Like': 'l15-s7',
  'Modal Mechanics, Should, Had Better & Must': 'l15-s10',
  'Modals + Perfective (Have + V3)': 'l15-s13',
  // Lesson 16
  'Adjective vs. Adverb Function': 'l16-s1',
  'Linking Verbs vs. Action Sense Verbs': 'l16-s2',
  // Lesson 17
  'Equal Comparisons (As...As / Same As / Different From)': 'l17-s0',
  'Unequal, Irregular & Count/Non-Count Comparatives': 'l17-s1',
  'Illogical Comparisons (That of / Those of)': 'l17-s2',
  'Multiple Numbers, Double Comparatives & No Sooner': 'l17-s4',
  'Comparatives vs. Superlatives': 'l17-s7',
  // Lesson 18
  'Number-Noun Hyphenated Modifiers': 'l18-s0',
  'Noun Modifiers (General)': 'l18-s1',
  // Lesson 19
  'Enough + Noun': 'l19-s0',
  'Adjective/Adverb + Enough': 'l19-s1',
  // Lesson 20
  'Because vs. Because Of': 'l20-s0',
  'So That (Purpose & Result)': 'l20-s1',
  'So...That vs. Such...That': 'l20-s2',
};

function inferLessonIdForMiniTest(q: EngineQuestion): string {
  const hay = `${q.grammarRule} ${q.explanationCorrect} ${q.subtopic}`.toLowerCase();
  if (q.chapterId === 'mini-test-1') {
    if (/indirect command|command|tell someone/.test(hay)) return 'l14';
    if (/hardly|barely|seldom|rarely|double negative|negation|some\/any/.test(hay)) return 'l13';
    if (/either|neither.*aux|negative agreement/.test(hay)) return 'l12';
    if (/too\b|so\s*\+\s*aux|affirmative agreement/.test(hay)) return 'l11';
    if (/embedded question|tag question|yes\/no/.test(hay)) return 'l10';
    if (/\bin need of\b|\bneed\b/.test(hay)) return 'l9';
    if (/gerund|infinitive|look forward to|accustomed to/.test(hay)) return 'l8';
    if (/pronoun|reflexive|possessive/.test(hay)) return 'l7';
    if (/agreement|singular verb|plural verb|there is|there are|number of/.test(hay)) return 'sva';
    if (/past perfect|present perfect|tense|irregular|since|for\b|already|yet/.test(hay)) return 'l5';
    if (/count|non-count|noncount|article|\ban\b|\bthe\b|other|another/.test(hay)) return 'l4';
    return 'l3';
  }
  if (/because|so that|such.*that|so.*that|cause/.test(hay)) return 'l20';
  if (/enough/.test(hay)) return 'l19';
  if (/hyphen|noun modifier|noun functioning as adjective|singular noun/.test(hay)) return 'l18';
  if (/comparative|superlative|than\b|as\s+\.\.\.\s+as|no sooner|those of|that of|twice/.test(hay)) return 'l17';
  if (/adverb|adjective|linking verb|well\b|good\b/.test(hay)) return 'l16';
  return 'l15';
}

function pickSubLesson(lesson: ToeflLesson, q: EngineQuestion): ToeflSubLesson {
  const mappedId = SUBTOPIC_DIRECT_MAP[q.subtopic];
  if (mappedId) {
    const exact = lesson.subLessons.find((s) => s.id === mappedId);
    if (exact) return exact;
  }

  const targetText = `${q.subtopic} ${q.grammarRule}`.toLowerCase();
  let best = lesson.subLessons[0];
  let bestScore = -1;

  for (const sub of lesson.subLessons) {
    const tokens = `${sub.title} ${sub.legacySubtopic}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 3);
    let score = 0;
    for (const t of tokens) {
      if (targetText.includes(t)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = sub;
    }
  }
  return best;
}

/**
 * Converts our engine's Written Expression syntax `[[A:exact text]]`
 * into Ox's native ToeflQuestionRenderer syntax `[A|exact text]`.
 */
export function convertToOxWeMarkup(statement: string): string {
  return statement.replace(/\[\[([A-D]):([^\]]+)\]\]/g, '[$1|$2]');
}

function stripEngineMarkup(statement: string): string {
  return statement.replace(/\[\[([A-D]):([^\]]+)\]\]/g, '$2');
}

function buildCorrectSentence(q: EngineQuestion): string {
  if (q.format === 'structure') {
    const answerText = q.options[q.correctAnswer] || '';
    if (q.statement.includes('________')) {
      return q.statement.replace(/_{3,}/, answerText);
    }
    return `${q.statement} (${answerText})`;
  }

  const wrongKey = q.correctAnswer;
  const correction = (q.correction || '').trim();
  const isSimpleReplacement =
    correction.length > 0 &&
    correction.length < 48 &&
    !/^(change|replace|remove|delete|omit|add|use|move)\b/i.test(correction);

  if (isSimpleReplacement) {
    const replaced = q.statement.replace(
      new RegExp(`\\[\\[${wrongKey}:[^\\]]+\\]\\]`),
      correction
    );
    return stripEngineMarkup(replaced);
  }

  const plain = stripEngineMarkup(q.statement);
  return correction ? `${plain} [Correction: ${correction}]` : plain;
}

function buildCombinedExplanation(q: EngineQuestion): string {
  const parts: string[] = [q.explanationCorrect.trim()];
  if (q.format === 'written_expression' && q.correction) {
    parts.push(`Correction (${q.correctAnswer}): "${q.options[q.correctAnswer]}" -> "${q.correction}".`);
  }
  if (q.grammarRule) {
    parts.push(`Rule: ${q.grammarRule.trim()}`);
  }
  const otherKeys: ToeflOptionKey[] = ['A', 'B', 'C', 'D'].filter(
    (k): k is ToeflOptionKey => k !== q.correctAnswer
  );
  const optionNotes = otherKeys
    .map((k) => {
      const txt = q.explanationIncorrect?.[k]?.trim();
      return txt ? `(${k}) ${txt}` : '';
    })
    .filter(Boolean);
  if (optionNotes.length > 0) {
    parts.push(`Other options: ${optionNotes.join(' ')}`);
  }
  return parts.join(' ');
}

export function adaptEngineQuestionToOx(q: EngineQuestion): OxQuestion {
  const isMiniTest = q.chapterId === 'mini-test-1' || q.chapterId === 'mini-test-2';
  const lessonId = isMiniTest
    ? inferLessonIdForMiniTest(q)
    : UNIT_TO_LESSON_ID[q.chapterId] || 'l3';
  const lesson = LESSON_BY_ID[lessonId] || TOEFL_LESSONS[0];
  const sub = pickSubLesson(lesson, q);
  const isWe = q.format === 'written_expression';

  return {
    id: q.id,
    lessonId: lesson.id,
    lessonNumber: lesson.lessonNumber,
    subLessonId: sub.id,
    subLessonCode: sub.code,
    subtopic: q.subtopic || sub.title,
    prompt: isWe
      ? 'Identify the one underlined word or phrase that must be changed in order for the sentence to be correct.'
      : q.statement,
    weMarkup: isWe ? convertToOxWeMarkup(q.statement) : undefined,
    options: [q.options.A, q.options.B, q.options.C, q.options.D],
    correctIndex: KEY_TO_INDEX[q.correctAnswer],
    difficulty: DIFF_MAP[q.difficulty] || 'Medium',
    category: isWe ? 'Written Expression' : 'Structure',
    correctSentence: buildCorrectSentence(q),
    explanation: buildCombinedExplanation(q),
    ruleTested: q.grammarRule,
    exampleNote: q.correction ? `Fix: ${q.correction}` : undefined,
    examStyle: 'TOEFL',
    fixedOrder: isWe,
    isMiniTest: isMiniTest || undefined,
    miniTestId:
      q.chapterId === 'mini-test-1'
        ? 'mt1'
        : q.chapterId === 'mini-test-2'
        ? 'mt2'
        : undefined,
    sourceLessonId: isMiniTest ? lesson.id : undefined,
  };
}

export function buildOxMiniTests(
  mt1Questions: OxQuestion[],
  mt2Questions: OxQuestion[]
): ToeflMiniTest[] {
  return [
    {
      id: 'mt1',
      title: 'Cliffs Mini-Test 1 (Part B)',
      subtitle: 'Original Cliffs-style Written Expression cumulative review',
      lessonRangeLabel: 'Lessons 3–14',
      durationMinutes: 20,
      questions: mt1Questions,
    },
    {
      id: 'mt2',
      title: 'Cliffs Mini-Test 2 (Part B)',
      subtitle: 'Original Cliffs-style Written Expression cumulative review',
      lessonRangeLabel: 'Lessons 15–20',
      durationMinutes: 20,
      questions: mt2Questions,
    },
  ];
}

export function buildAdaptedToeflBank(engineQuestions: EngineQuestion[]) {
  const seen = new Set<string>();
  const deduped: EngineQuestion[] = [];
  for (const q of engineQuestions) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    deduped.push(q);
  }

  const lessonQuestions: OxQuestion[] = [];
  const mt1Questions: OxQuestion[] = [];
  const mt2Questions: OxQuestion[] = [];

  for (const raw of deduped) {
    const adapted = adaptEngineQuestionToOx(raw);
    if (raw.chapterId === 'mini-test-1') {
      mt1Questions.push(adapted);
    } else if (raw.chapterId === 'mini-test-2') {
      mt2Questions.push(adapted);
    } else {
      lessonQuestions.push(adapted);
    }
  }

  const miniTests = buildOxMiniTests(mt1Questions, mt2Questions);
  const miniTestQuestions = [...mt1Questions, ...mt2Questions];
  const allQuestions = [...lessonQuestions, ...miniTestQuestions];
  const questionById: Record<string, OxQuestion> = Object.fromEntries(
    allQuestions.map((q) => [q.id, q])
  );
  const miniTestById: Record<string, ToeflMiniTest> = Object.fromEntries(
    miniTests.map((t) => [t.id, t])
  );

  return {
    lessonQuestions,
    miniTests,
    miniTestQuestions,
    allQuestions,
    questionById,
    miniTestById,
  };
}
