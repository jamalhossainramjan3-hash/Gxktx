import { TOEFL_LESSON_MAP } from '../toeflSpec';
import { buildTemplateFingerprint, normalizeSentence } from '../../lib/toeflDuplicate';
import type {
  ToeflDifficulty,
  ToeflFormat,
  ToeflOptionKey,
  ToeflQuestion,
  ToeflUnitId,
} from '../../types/toeflEngine';

export interface SeedInput {
  id: string;
  chapterId: ToeflUnitId;
  subtopic: string;
  format: ToeflFormat;
  difficulty: ToeflDifficulty;
  statement: string;
  options: Record<ToeflOptionKey, string>;
  correctAnswer: ToeflOptionKey;
  correction?: string;
  explanationCorrect: string;
  explanationIncorrect: Partial<Record<ToeflOptionKey, string>>;
  grammarRule: string;
}

const SEED_TIMESTAMP = '2026-12-23T00:00:00.000Z';

export function buildSeedQuestion(input: SeedInput): ToeflQuestion {
  const spec = TOEFL_LESSON_MAP.get(input.chapterId);
  return {
    ...input,
    chapterName: spec ? `${spec.label}: ${spec.title}` : input.chapterId,
    bookRef: spec ? spec.bookRef : 'pp. 39–166',
    fingerprint: buildTemplateFingerprint(input.statement),
    normalizedHash: normalizeSentence(input.statement),
    duplicateCheckStatus: 'passed',
    validationStatus: 'approved',
    source: 'curated_original',
    validatedAt: SEED_TIMESTAMP,
  };
}
