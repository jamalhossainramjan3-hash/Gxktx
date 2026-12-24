import { BANGLA_LEXICON_1 } from './banglaLexicon1';
import { BANGLA_LEXICON_2 } from './banglaLexicon2';
import { BANGLA_LEXICON_3 } from './banglaLexicon3';
import { BANGLA_LEXICON_4 } from './banglaLexicon4';
import { BANGLA_LEXICON_5, CURATED_PHRASE_BANGLA } from './banglaLexicon5';
import { GENERATED_BANGLA_EXT } from './generatedLexiconExt';

export const BANGLA_LEXICON: Record<string, string> = {
  ...BANGLA_LEXICON_1,
  ...BANGLA_LEXICON_2,
  ...BANGLA_LEXICON_3,
  ...BANGLA_LEXICON_4,
  ...BANGLA_LEXICON_5,
  ...CURATED_PHRASE_BANGLA,
  ...GENERATED_BANGLA_EXT,
};

function stripInflectionForLookup(term: string): string[] {
  const clean = term.toLowerCase().trim();
  const candidates = [clean];
  if (clean.endsWith('ies') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('ied') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('es') && clean.length > 4) candidates.push(clean.slice(0, -2));
  if (clean.endsWith('s') && clean.length > 3 && !clean.endsWith('ss')) candidates.push(clean.slice(0, -1));
  if (clean.endsWith('ed') && clean.length > 4) {
    candidates.push(clean.slice(0, -2));
    candidates.push(clean.slice(0, -1));
  }
  if (clean.endsWith('ing') && clean.length > 5) {
    candidates.push(clean.slice(0, -3));
    candidates.push(clean.slice(0, -3) + 'e');
  }
  return candidates;
}

export function hasBanglaEntry(term: string): boolean {
  const keys = stripInflectionForLookup(term);
  return keys.some((k) => Boolean(BANGLA_LEXICON[k]));
}

export function getBanglaMeaning(term: string, fallbackPos?: string): string {
  if (!term || !term.trim()) return '';
  const trimmed = term.trim();
  const lower = trimmed.toLowerCase();

  // Direct match or inflection match
  for (const cand of stripInflectionForLookup(lower)) {
    if (BANGLA_LEXICON[cand]) return BANGLA_LEXICON[cand];
  }

  // Analogy pair format: "WORD1 : WORD2"
  if (trimmed.includes(':')) {
    const parts = trimmed.split(':').map((p) => p.trim());
    if (parts.length === 2 && parts[0] && parts[1]) {
      const m1 = getBanglaMeaning(parts[0]) || parts[0];
      const m2 = getBanglaMeaning(parts[1]) || parts[1];
      return `"${parts[0]}" (${m1}) এবং "${parts[1]}" (${m2})-এর সম্পর্ক`;
    }
  }

  // Multi-word phrase / group verb: try first or component words as helpful gloss if needed
  if (trimmed.includes(' ')) {
    const words = trimmed.split(/\s+/).filter(Boolean);
    const headBn = BANGLA_LEXICON[words[0].toLowerCase()];
    if (headBn && words.length === 2) {
      const p2 = BANGLA_LEXICON[words[1].toLowerCase()];
      if (p2) return `"${words[0]}" (${headBn}) + "${words[1]}" (${p2}) যোগে গঠিত অভিব্যক্তি`;
    }
  }

  if (fallbackPos) {
    return `${trimmed} — (${fallbackPos})`;
  }
  return '';
}
