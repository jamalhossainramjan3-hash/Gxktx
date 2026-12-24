import type { ToeflOptionKey, ToeflQuestion } from '../types/toeflEngine';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'of', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'from', 'as', 'that',
  'this', 'these', 'those', 'and', 'or', 'but', 'it', 'its', 'he', 'she',
  'his', 'her', 'they', 'their', 'we', 'our', 'you', 'your', 'i', 'my',
]);

const COMMON_NAMES = new Set([
  'john', 'mary', 'george', 'jane', 'mark', 'paul', 'anna', 'lisa', 'david',
  'sarah', 'michael', 'robert', 'emily', 'daniel', 'maria', 'carlos', 'elena',
  'peter', 'susan', 'kevin', 'laura', 'thomas', 'rachel', 'brian', 'helen',
  'claire', 'steven', 'hannah', 'marcus', 'sofia', 'eric', 'nina', 'lucas',
  'grace', 'benjamin', 'maya', 'olivia', 'noah', 'emma', 'liam', 'chloe',
  'frank', 'alice', 'sam', 'kate', 'ben', 'tom', 'joe', 'bob', 'sue', 'ann',
  'boston', 'chicago', 'miami', 'seattle', 'denver', 'dallas', 'atlanta',
  'toronto', 'london', 'paris', 'tokyo', 'rome', 'madrid', 'berlin', 'sydney',
  'florida', 'texas', 'oregon', 'ohio', 'maine', 'alaska', 'california',
  'france', 'canada', 'japan', 'brazil', 'italy', 'spain', 'germany', 'mexico',
]);

/** Remove Part B [[A:...]] markup so duplicate & length checks inspect real English text */
export function stripPartBMarkup(statement: string): string {
  return statement.replace(/\[\[[ABCD]:([^\]]+)\]\]/g, '$1');
}

export function normalizeSentence(text: string): string {
  return stripPartBMarkup(text)
    .toLowerCase()
    .replace(/_{2,}/g, ' blank ')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Masks proper names, numbers, and years so lightly edited clones
 * (e.g. swapping "John" -> "Marcus" or "1995" -> "2018") share a fingerprint.
 */
export function buildTemplateFingerprint(text: string): string {
  const tokens = normalizeSentence(text).split(' ').filter(Boolean);
  return tokens
    .map((tok) => {
      if (/^\d{4}$/.test(tok)) return '<YR>';
      if (/^\d+$/.test(tok)) return '<NUM>';
      if (COMMON_NAMES.has(tok)) return '<NAME>';
      return tok;
    })
    .join(' ');
}

function getContentTokens(normalized: string): Set<string> {
  const out = new Set<string>();
  for (const t of normalized.split(' ')) {
    if (t.length >= 2 && !STOP_WORDS.has(t)) {
      out.add(t);
    }
  }
  return out;
}

export function tokenJaccardSimilarity(aNorm: string, bNorm: string): number {
  const setA = getContentTokens(aNorm);
  const setB = getContentTokens(bNorm);
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  for (const t of setA) {
    if (setB.has(t)) inter++;
  }
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function getWordTrigrams(normalized: string): Map<string, number> {
  const tokens = normalized.split(' ').filter(Boolean);
  const map = new Map<string, number>();
  if (tokens.length < 3) {
    if (normalized) map.set(normalized, 1);
    return map;
  }
  for (let i = 0; i <= tokens.length - 3; i++) {
    const tri = `${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]}`;
    map.set(tri, (map.get(tri) || 0) + 1);
  }
  return map;
}

export function trigramCosineSimilarity(aNorm: string, bNorm: string): number {
  const mA = getWordTrigrams(aNorm);
  const mB = getWordTrigrams(bNorm);
  if (mA.size === 0 || mB.size === 0) return 0;
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const [k, v] of mA) {
    magA += v * v;
    if (mB.has(k)) dot += v * (mB.get(k) || 0);
  }
  for (const v of mB.values()) magB += v * v;
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

export interface DuplicateCheckResult {
  isDuplicate: boolean;
  isBookTooSimilar: boolean;
  similarity: number;
  matchedId?: string;
  reason?: string;
  normalizedHash: string;
  fingerprint: string;
}

export function checkDuplicateAndOriginality(
  statement: string,
  existing: Pick<ToeflQuestion, 'id' | 'statement' | 'normalizedHash' | 'fingerprint'>[],
  bookSnippets: string[],
  ignoreId?: string,
): DuplicateCheckResult {
  const normalizedHash = normalizeSentence(statement);
  const fingerprint = buildTemplateFingerprint(statement);

  // 1. Check against Cliffs TOEFL book reference snippets
  for (let i = 0; i < bookSnippets.length; i++) {
    const refNorm = normalizeSentence(bookSnippets[i]);
    if (!refNorm) continue;
    if (normalizedHash === refNorm) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: 1,
        matchedId: `book_ref_${i}`,
        reason: 'Matches a reference sentence from Cliffs TOEFL.',
        normalizedHash,
        fingerprint,
      };
    }
    const refFp = buildTemplateFingerprint(refNorm);
    if (fingerprint === refFp && refFp.split(' ').length >= 5) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: 0.96,
        matchedId: `book_ref_${i}`,
        reason: 'Template clone of a Cliffs TOEFL sentence (name/number swap).',
        normalizedHash,
        fingerprint,
      };
    }
    const jac = tokenJaccardSimilarity(normalizedHash, refNorm);
    const tri = trigramCosineSimilarity(normalizedHash, refNorm);
    const score = Math.max(jac, tri);
    if (jac >= 0.78 || tri >= 0.68) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: Number(score.toFixed(2)),
        matchedId: `book_ref_${i}`,
        reason: `Too similar to Cliffs TOEFL reference sentence (${Math.round(score * 100)}% overlap).`,
        normalizedHash,
        fingerprint,
      };
    }
  }

  // 2. Check against existing database questions
  let highestSim = 0;
  for (const ex of existing) {
    if (ignoreId && ex.id === ignoreId) continue;
    const exNorm = ex.normalizedHash || normalizeSentence(ex.statement);
    const exFp = ex.fingerprint || buildTemplateFingerprint(ex.statement);

    if (normalizedHash === exNorm) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: 1,
        matchedId: ex.id,
        reason: `Exact duplicate of ${ex.id}.`,
        normalizedHash,
        fingerprint,
      };
    }
    if (fingerprint === exFp && exFp.split(' ').length >= 6) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: 0.95,
        matchedId: ex.id,
        reason: `Structural template duplicate of ${ex.id}.`,
        normalizedHash,
        fingerprint,
      };
    }
    const jac = tokenJaccardSimilarity(normalizedHash, exNorm);
    const tri = trigramCosineSimilarity(normalizedHash, exNorm);
    const score = Math.max(jac, tri);
    if (score > highestSim) highestSim = score;
    if (jac >= 0.8 || tri >= 0.62) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: Number(score.toFixed(2)),
        matchedId: ex.id,
        reason: `High similarity (${Math.round(score * 100)}%) to ${ex.id}.`,
        normalizedHash,
        fingerprint,
      };
    }
  }

  return {
    isDuplicate: false,
    isBookTooSimilar: false,
    similarity: Number(highestSim.toFixed(2)),
    normalizedHash,
    fingerprint,
  };
}

export interface DeterministicValidationResult {
  valid: boolean;
  errors: string[];
}

const OPTION_KEYS: ToeflOptionKey[] = ['A', 'B', 'C', 'D'];

export function validateQuestionDeterministic(
  q: Partial<ToeflQuestion>,
  options?: { allowMiniTestStructure?: boolean },
): DeterministicValidationResult {
  const errors: string[] = [];

  if (!q.chapterId) errors.push('Missing chapterId.');
  if (!q.subtopic || q.subtopic.trim().length < 2) errors.push('Missing subtopic.');
  if (q.format !== 'structure' && q.format !== 'written_expression') {
    errors.push('Invalid format (must be structure or written_expression).');
  }
  if (
    !options?.allowMiniTestStructure &&
    (q.chapterId === 'mini-test-1' || q.chapterId === 'mini-test-2') &&
    q.format !== 'written_expression'
  ) {
    errors.push('Mini-Test 1 and Mini-Test 2 must be written_expression (Part B).');
  }
  if (!q.difficulty || !['easy', 'medium', 'hard'].includes(q.difficulty)) {
    errors.push('Invalid difficulty.');
  }
  if (!q.statement || q.statement.trim().length < 18) {
    errors.push('Statement is too short or missing.');
  } else {
    const plain = stripPartBMarkup(q.statement);
    const words = plain.replace(/_{2,}/g, 'BLANK').trim().split(/\s+/).filter(Boolean);
    if (words.length < 7 || words.length > 36) {
      errors.push(`Sentence length (${words.length} words) is outside authentic Cliffs TOEFL range (7–36).`);
    }
  }

  if (!q.options || typeof q.options !== 'object') {
    errors.push('Missing options object.');
  } else {
    const seen = new Set<string>();
    const lengths: number[] = [];
    for (const k of OPTION_KEYS) {
      const val = (q.options[k] || '').trim();
      if (!val) {
        errors.push(`Option ${k} is empty.`);
      } else {
        const lower = val.toLowerCase();
        if (seen.has(lower)) errors.push(`Duplicate option text for ${k}.`);
        seen.add(lower);
        lengths.push(val.length);
      }
    }
    if (q.format === 'structure' && lengths.length === 4) {
      const maxLen = Math.max(...lengths);
      const minLen = Math.min(...lengths);
      if (maxLen > 45 && maxLen > minLen * 4.5) {
        errors.push('Option lengths are severely unbalanced.');
      }
    }
  }

  if (!q.correctAnswer || !OPTION_KEYS.includes(q.correctAnswer)) {
    errors.push('Invalid correctAnswer (must be A, B, C, or D).');
  }

  if (q.format === 'structure' && q.statement) {
    if (!/_{3,}/.test(q.statement)) {
      errors.push('Part A structure statement must contain a blank (________).');
    }
  }

  if (q.format === 'written_expression' && q.statement) {
    for (const k of OPTION_KEYS) {
      const re = new RegExp(`\\[\\[${k}:([^\\]]+)\\]\\]`);
      const match = q.statement.match(re);
      if (!match) {
        errors.push(`Part B statement missing underlined span [[${k}:...]].`);
      } else if (q.options && q.options[k]) {
        const span = match[1].trim().toLowerCase();
        const opt = q.options[k].trim().toLowerCase();
        if (span !== opt) {
          errors.push(`Part B span ${k} ("${match[1]}") does not match option ${k} ("${q.options[k]}").`);
        }
      }
    }
    if (!q.correction || !q.correction.trim()) {
      errors.push('Part B question must include a correction.');
    }
  }

  if (!q.explanationCorrect || q.explanationCorrect.trim().length < 15) {
    errors.push('Missing or too-brief explanationCorrect.');
  }
  if (!q.grammarRule || q.grammarRule.trim().length < 8) {
    errors.push('Missing grammarRule.');
  }
  if (!q.explanationIncorrect || typeof q.explanationIncorrect !== 'object') {
    errors.push('Missing explanationIncorrect breakdown.');
  } else if (q.correctAnswer && OPTION_KEYS.includes(q.correctAnswer)) {
    for (const k of OPTION_KEYS) {
      if (k === q.correctAnswer) continue;
      const txt = (q.explanationIncorrect[k] || '').trim();
      if (txt.length < 8) {
        errors.push(`Missing explanationIncorrect for option ${k}.`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

/** Parse Part B [[A:...]]..[[D:...]] statement into typed segments for clean React rendering */
export interface PartBSegment {
  text: string;
  key?: ToeflOptionKey;
}

export function parsePartBStatement(statement: string): PartBSegment[] {
  const parts: PartBSegment[] = [];
  const regex = /\[\[([ABCD]):([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(statement)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: statement.slice(lastIndex, match.index) });
    }
    parts.push({
      key: match[1] as ToeflOptionKey,
      text: match[2],
    });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < statement.length) {
    parts.push({ text: statement.slice(lastIndex) });
  }
  return parts;
}
