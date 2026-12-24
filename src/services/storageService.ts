import rawBaseWords from '../data/allWords106.json';
import { CONFUSABLE_NOTES, SUPPLEMENTARY_SYNONYMS } from '../data/wordEnrichmentMaps';
import { PersistedAppState, RawWordItem, VocabWord } from '../types';

export * from './vocabStateStorage';

export function buildHydratedWords(state: PersistedAppState): VocabWord[] {
  const deletedSet = new Set(state.deletedWordIds);
  const rawList = rawBaseWords as RawWordItem[];

  const baseHydrated: VocabWord[] = [];
  for (const item of rawList) {
    const id = `w-${item.n}`;
    if (deletedSet.has(id)) continue;

    const lower = item.w.trim().toLowerCase();
    const supplementedSy =
      item.sy.length > 0 ? item.sy : SUPPLEMENTARY_SYNONYMS[lower] || [];

    const baseWord: VocabWord = {
      id,
      n: item.n,
      w: item.w,
      p: item.p,
      s: item.s,
      m: item.m,
      x: item.x,
      sy: supplementedSy,
      an: item.an,
      r: item.r,
      k: item.k,
      d: item.d,
      confusableNote: CONFUSABLE_NOTES[lower],
      examSource: item.es?.trim() || `Group ${item.d} · Core 1583`,
      isCustom: false,
    };

    const override = state.wordOverrides[id];
    if (override) {
      baseHydrated.push({
        ...baseWord,
        ...override,
        id,
        n: baseWord.n,
        originalSnapshot: baseWord,
      });
    } else {
      baseHydrated.push(baseWord);
    }
  }

  const seenIds = new Set<string>(baseHydrated.map((w) => w.id));
  const customHydrated: VocabWord[] = [];
  for (const cw of state.customWords) {
    if (deletedSet.has(cw.id) || seenIds.has(cw.id)) continue;
    seenIds.add(cw.id);
    customHydrated.push(cw);
  }
  return [...baseHydrated, ...customHydrated];
}
