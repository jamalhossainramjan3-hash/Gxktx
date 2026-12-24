import { DuplicateCluster, PracticeQuestion, VocabWord } from '../types';

export const DEFECTIVE_QUESTIONS_KEY = 'vocab_defective_questions_v1';
export const MENTOR_PRACTICE_COUNT = 152;

export const DEFAULT_HUB_COUNTS = {
  vocabWords: 1583,
  vocabGroups: 106,
  mathMain: 1394,
  mathPractice: 397,
  mathChapters: 17,
  toeflLessons: 18,
  toeflQuestions: 2830,
  banglaQuestions: 5557,
  banglaWriters: 294,
  banglaChapters: 336,
} as const;

export function buildQuestionDefectKey(
  q: Pick<PracticeQuestion, 'category' | 'wordId' | 'targetWord' | 'prompt'>
): string {
  const cleanPrompt = q.prompt.toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 140);
  const wKey = (q.wordId || q.targetWord || '').toLowerCase().trim();
  return `defect:${q.category}:${wKey}:${cleanPrompt}`;
}

export function loadDefectiveQuestionKeys(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(DEFECTIVE_QUESTIONS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((x): x is string => typeof x === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

export function addDefectiveQuestionKey(key: string): void {
  if (!key || typeof window === 'undefined') return;
  try {
    const existing = loadDefectiveQuestionKeys();
    existing.add(key);
    localStorage.setItem(DEFECTIVE_QUESTIONS_KEY, JSON.stringify(Array.from(existing)));
  } catch {
    // Ignore storage quota errors in restricted WebViews
  }
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/**
 * Identifies exact duplicates, UK/US spelling variants, and near-duplicate/confusable word pairs
 * without ever deleting any word from the user's vocabulary collection.
 */
export function findDuplicateClusters(words: VocabWord[]): DuplicateCluster[] {
  const clusters: DuplicateCluster[] = [];
  const pairedKeys = new Set<string>();

  const byExact = new Map<string, VocabWord[]>();
  for (const w of words) {
    const key = w.w.trim().toLowerCase();
    const list = byExact.get(key) || [];
    list.push(w);
    byExact.set(key, list);
  }
  for (const [key, list] of byExact.entries()) {
    if (list.length > 1) {
      clusters.push({
        id: `exact-${key}`,
        reason: 'exact_collision',
        label: `Exact Match: "${list[0].w}" (${list.length} entries)`,
        words: list,
      });
      pairedKeys.add(list.map((w) => w.id).sort().join('|'));
    }
  }

  const buckets = new Map<string, VocabWord[]>();
  for (const w of words) {
    const clean = w.w.trim().toLowerCase();
    if (clean.length < 4) continue;
    const prefix = clean.slice(0, 2);
    const list = buckets.get(prefix) || [];
    list.push(w);
    buckets.set(prefix, list);
  }

  for (const list of buckets.values()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        const la = a.w.trim().toLowerCase();
        const lb = b.w.trim().toLowerCase();
        if (la === lb) continue;

        const pairKey = [a.id, b.id].sort().join('|');
        if (pairedKeys.has(pairKey)) continue;

        const dist = levenshteinDistance(la, lb);
        const sameEndingVariant =
          (la + 'l' === lb || lb + 'l' === la || la + 's' === lb || lb + 's' === la) &&
          la.length >= 5;

        if (dist === 1 || sameEndingVariant || (Boolean(a.confusableNote && b.confusableNote) && dist <= 2)) {
          pairedKeys.add(pairKey);
          const isSpellingVariant =
            sameEndingVariant ||
            la.replace(/our$/, 'or') === lb ||
            lb.replace(/our$/, 'or') === la;
          clusters.push({
            id: `near-${pairKey}`,
            reason: isSpellingVariant ? 'spelling_variant' : 'confusable_pair',
            label: `${a.w} ↔ ${b.w}`,
            words: [a, b],
          });
        }
      }
    }
  }

  return clusters.sort((a, b) => {
    const order = { exact_collision: 0, spelling_variant: 1, confusable_pair: 2 };
    return order[a.reason] - order[b.reason] || a.label.localeCompare(b.label);
  });
}
