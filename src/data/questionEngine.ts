import {
  DifficultyLevel,
  DistractorExplanation,
  MissedQuestionRecord,
  MockReviewItem,
  PracticeCategory,
  PracticeQuestion,
  StructuredExplanation,
  VocabWord,
  WordProgress,
} from '../types';
import {
  ANALOGY_BANK,
  ANTONYM_BANK,
  CONFUSABLE_NOTES,
  CuratedMCQItem,
  DEFINITION_BANK,
  FIND_CORRECT_WORD_BANK,
  GROUP_VERB_BANK,
  HARD_FILL_BLANK_BANK,
  ODD_WORD_BANK,
  ONE_WORD_SUB_CURATED,
  PHRASE_IDIOM_BANK,
  PREPOSITION_BANK,
  READING_COMP_BANK,
  SPELLING_TRAP_BANK,
  SYNONYM_BANK,
} from './enrichmentData';
import { getBanglaMeaning, hasBanglaEntry } from './banglaLookup';
import {
  BilingualSentence,
  COMPLEMENT_ADJECTIVES,
  CONCRETE_OR_ROLE_NOUNS,
  NATURAL_SENTENCE_BANK,
  buildNaturalFallbackSentence,
} from './naturalSentences';
import {
  OfflineLookupResult,
  getCompactDictEntry,
  lookupOfflineTerm,
} from './offlineReferenceBank';
import { OFFLINE_WORD_DICTIONARY } from './offlineWordDictionary';
import {
  getMasteryEffortTier,
  isMasteredDueForReinforcement,
} from '../services/vocabStateStorage';
import {
  addDefectiveQuestionKey,
  buildQuestionDefectKey,
  findDuplicateClusters,
  loadDefectiveQuestionKeys,
} from '../utils/vocabHelpers';

export {
  addDefectiveQuestionKey,
  buildQuestionDefectKey,
  findDuplicateClusters,
  loadDefectiveQuestionKeys,
};

const RECENT_HISTORY_KEY = 'vocab_recent_question_variants_v2';
const LEGACY_RECENT_HISTORY_KEY = 'vocab_recent_question_variants_v1';
const RECENT_WORD_SEQ_KEY = 'vocab_recent_word_seq_v1';
const MAX_RECENT_HISTORY = 25000;

/**
 * Concrete or non-opposable headwords whose dataset `an` entries are merely domain contrasts
 * rather than genuine semantic antonyms (e.g., amenity <-> drawback, panacea <-> poison).
 */
const LOOSE_ANTONYM_WORDS = new Set([
  'amenity',
  'itinerary',
  'panacea',
  'arbiter',
  'fatalist',
  'fresco',
  'flag',
  'bard',
  'homily',
  'parable',
  'dirge',
  'nostrum',
  'dross',
  'talisman',
  'tryst',
  'litany',
  'yeoman',
  'genocide',
  'usury',
  'miscreant',
  'somatic',
]);

/**
 * Specific invalid, cross-POS, or loosely contrasted antonym pairs to reject everywhere
 * (Antonym MCQs, Dynamic Analogies, and Contrast Fill-in-the-Blanks).
 */
const LOOSE_ANTONYM_PAIRS: Record<string, Set<string>> = {
  amenity: new Set(['drawback', 'inconvenience']),
  itinerary: new Set(['disorganization']),
  panacea: new Set(['poison', 'disease']),
  arbiter: new Set(['disputant', 'party']),
  fatalist: new Set(['optimist', 'pessimist']),
  fresco: new Set(['pale', 'decolorize', 'bleach']),
  flag: new Set(['uncolored']),
  bard: new Set(['essayist']),
  homily: new Set(['leaflet', 'pamphlet', 'book']),
  parable: new Set(['fact', 'history']),
  dirge: new Set(['anthem']),
  nostrum: new Set(['disease']),
  dross: new Set(['asset']),
  talisman: new Set(['hoodoo', 'jinx']),
  tryst: new Set(['separation']),
  litany: new Set(['curse', 'demand', 'damn', 'answer']),
  yeoman: new Set(['boss', 'manager', 'master']),
  pedestrian: new Set(['driver']),
  genocide: new Set(['protection', 'survival']),
  miscreant: new Set(['honest', 'decent']),
  usury: new Set(['honest', 'benevolent']),
  polemic: new Set(['kind', 'aesthetic', 'pleasant', 'gentle']),
  lull: new Set(['aggravate', 'waken', 'irritate', 'exacerbate', 'awaken']),
  pedant: new Set(['idiot', 'foolish']),
  redeem: new Set(['disregard', 'default']),
  vilify: new Set(['honor', 'honour']),
  tome: new Set(['pamphlet', 'leaflet', 'note']),
  elegy: new Set(['comedy', 'cheer']),
  slight: new Set(['huge', 'heavy']),
};

function parseAllPOS(posStr: string): Set<string> {
  const parts = posStr
    .toLowerCase()
    .split(/[\/,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const set = new Set<string>();
  for (const part of parts) {
    if (part.includes('noun')) set.add('noun');
    if (part.includes('verb')) set.add('verb');
    if (part.includes('adj')) set.add('adjective');
    if (part.includes('adv')) set.add('adverb');
    if (part.includes('prep')) set.add('preposition');
    if (!part.includes('noun') && !part.includes('verb') && !part.includes('adj') && !part.includes('adv') && !part.includes('prep')) {
      set.add(part);
    }
  }
  return set;
}

function getValidAntonyms(
  target: VocabWord,
  posLookup?: Map<string, Set<string>>
): string[] {
  const targetLower = target.w.trim().toLowerCase();
  if (LOOSE_ANTONYM_WORDS.has(targetLower)) return [];
  const blocked = LOOSE_ANTONYM_PAIRS[targetLower];
  const targetPosSet = parseAllPOS(target.p);
  const primaryPos = resolveContextualPOS(target);

  return target.an.filter((rawAnt) => {
    const cleanAnt = rawAnt.trim();
    const normAnt = normalizeToken(cleanAnt);
    if (!normAnt) return false;
    if (blocked && (blocked.has(normAnt) || blocked.has(cleanAnt.toLowerCase()))) return false;

    const antPosSet = posLookup?.get(normAnt);
    if (antPosSet && antPosSet.size > 0) {
      let sharesPos = false;
      for (const p of antPosSet) {
        if (targetPosSet.has(p)) sharesPos = true;
      }
      if (!sharesPos) return false;
    } else {
      const compactAnt = getCompactDictEntry(cleanAnt) || getCompactDictEntry(normAnt);
      if (compactAnt) {
        const compactPosSet = parseAllPOS(compactAnt.pos);
        if (compactPosSet.size > 0) {
          let sharesPos = false;
          for (const p of compactPosSet) {
            if (targetPosSet.has(p)) sharesPos = true;
          }
          if (!sharesPos) return false;
        }
      }
    }

    if (primaryPos === 'noun' && targetPosSet.size === 1) {
      if (/(?:ous|ive|ful|less|able|ible|ish)$/i.test(normAnt)) return false;
    }
    if (primaryPos === 'adjective' && targetPosSet.size === 1) {
      if (/(?:tion|sion|ment|ness|ity|ism|ly)$/i.test(normAnt)) return false;
    }
    if (primaryPos === 'verb' && targetPosSet.size === 1) {
      if (/(?:tion|sion|ment|ness|ity|ism|ous|ful|less|able|ible|ly)$/i.test(normAnt)) return false;
    }
    if (primaryPos === 'adverb') {
      if (!normAnt.endsWith('ly') && !['well', 'fast', 'hard', 'soon', 'often', 'seldom', 'never'].includes(normAnt)) {
        return false;
      }
    }
    return true;
  });
}

interface WordRecencyState {
  seq: number;
  lastSeen: Record<string, number>;
  hits: Record<string, number>;
}

function loadWordRecencyState(): WordRecencyState {
  try {
    const raw = localStorage.getItem(RECENT_WORD_SEQ_KEY);
    if (!raw) return { seq: 0, lastSeen: {}, hits: {} };
    const parsed = JSON.parse(raw) as Partial<WordRecencyState>;
    return {
      seq: typeof parsed.seq === 'number' && Number.isFinite(parsed.seq) ? parsed.seq : 0,
      lastSeen:
        parsed.lastSeen && typeof parsed.lastSeen === 'object' ? parsed.lastSeen : {},
      hits: parsed.hits && typeof parsed.hits === 'object' ? parsed.hits : {},
    };
  } catch {
    return { seq: 0, lastSeen: {}, hits: {} };
  }
}

function recordWordRecency(wordIds: string[]): void {
  if (wordIds.length === 0) return;
  try {
    const prev = loadWordRecencyState();
    const nextSeq = prev.seq + 1;
    const nextLastSeen = { ...prev.lastSeen };
    const nextHits = { ...prev.hits };
    for (const id of new Set(wordIds)) {
      if (!id) continue;
      nextLastSeen[id] = nextSeq;
      nextHits[id] = (nextHits[id] || 0) + 1;
    }
    localStorage.setItem(
      RECENT_WORD_SEQ_KEY,
      JSON.stringify({ seq: nextSeq, lastSeen: nextLastSeen, hits: nextHits })
    );
  } catch {
    // Ignore storage quota errors in restricted WebViews
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeToken(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

function splitPrimaryPOS(pos: string): string {
  return pos.split('/')[0].trim().toLowerCase();
}

function isSingleWord(text: string): boolean {
  const clean = text.trim();
  return clean.length >= 2 && !/\s/.test(clean) && /^[a-zA-Z-]+$/.test(clean);
}

function hashPromptSignature(category: PracticeCategory, prompt: string): string {
  const input = `${category}:${prompt.toLowerCase().replace(/\s+/g, ' ').trim()}`;
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `ps:${(h >>> 0).toString(36)}`;
}

function loadRecentHistory(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    }
    const legacyRaw = localStorage.getItem(LEGACY_RECENT_HISTORY_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed)) {
        return legacyParsed.filter((x): x is string => typeof x === 'string');
      }
    }
    return [];
  } catch {
    return [];
  }
}

function recordRecentHistory(newTags: string[], removePrefixIfFull?: string): void {
  if (newTags.length === 0) return;
  try {
    let existing = loadRecentHistory();
    if (removePrefixIfFull) {
      existing = existing.filter((t) => !t.startsWith(removePrefixIfFull));
    }
    const existingSet = new Set(existing);
    for (const tag of newTags) {
      if (!existingSet.has(tag)) {
        existing.push(tag);
        existingSet.add(tag);
      }
    }
    if (existing.length > MAX_RECENT_HISTORY) {
      existing = existing.slice(existing.length - MAX_RECENT_HISTORY);
    }
    try {
      localStorage.setItem(RECENT_HISTORY_KEY, JSON.stringify(existing));
    } catch {
      // Fallback on tight quota: preserve most recent 10,000 entries
      localStorage.setItem(RECENT_HISTORY_KEY, JSON.stringify(existing.slice(-10000)));
    }
  } catch {
    // Ignore storage quota errors in restricted WebViews
  }
}

function clearHistoryPrefix(prefix: string): void {
  try {
    const existing = loadRecentHistory().filter((t) => !t.startsWith(prefix));
    localStorage.setItem(RECENT_HISTORY_KEY, JSON.stringify(existing));
  } catch {
    // Ignore
  }
}

// Every vocabulary group (1–106) supports Easy, Medium, and Hard questions calibrated by
// prompt structure and distractor difficulty rather than restricting words by Day/Group number.

function getForbiddenWordSet(word: VocabWord): Set<string> {
  const set = new Set<string>();
  set.add(normalizeToken(word.w));
  word.sy.forEach((s) => set.add(normalizeToken(s)));
  word.an.forEach((a) => set.add(normalizeToken(a)));
  return set;
}

const DOMAIN_STOP_WORDS = new Set([
  'with', 'from', 'that', 'this', 'very', 'more', 'most', 'some', 'someone', 'something',
  'person', 'thing', 'state', 'quality', 'having', 'being', 'making', 'make', 'without',
  'often', 'into', 'usually', 'full', 'lack', 'lacking', 'capable', 'causing', 'showing',
  'related', 'relating', 'used', 'give', 'giving', 'take', 'taking', 'action', 'process',
  'manner', 'time', 'place', 'good', 'characterized', 'marked', 'tending', 'excessive',
]);

function extractTopicTerms(word: VocabWord): Set<string> {
  const raw = `${word.s} ${word.m} ${word.r || ''}`.toLowerCase().match(/[a-z]{4,}/g) || [];
  return new Set(raw.filter((t) => !DOMAIN_STOP_WORDS.has(t)));
}

function hasSemanticOverlap(target: VocabWord, cand: VocabWord): boolean {
  const targetNorm = normalizeToken(target.w);
  const candNorm = normalizeToken(cand.w);
  if (!candNorm || candNorm === targetNorm) return true;

  if (target.sy.some((s) => normalizeToken(s) === candNorm)) return true;
  if (target.an.some((a) => normalizeToken(a) === candNorm)) return true;
  if (cand.sy.some((s) => normalizeToken(s) === targetNorm)) return true;
  if (cand.an.some((a) => normalizeToken(a) === targetNorm)) return true;

  // Shared synonyms indicate near-synonyms
  for (const ts of target.sy) {
    const nt = normalizeToken(ts);
    if (nt && cand.sy.some((cs) => normalizeToken(cs) === nt)) return true;
  }

  // Shared single-word antonyms also indicate same-polarity semantic neighbors (e.g. entertain vs enthrall both opposite bore)
  for (const ta of target.an) {
    if (!isSingleWord(ta)) continue;
    const nt = normalizeToken(ta);
    if (nt && cand.an.some((ca) => isSingleWord(ca) && normalizeToken(ca) === nt)) return true;
  }

  const targetSenseText = `${target.s} ${target.m}`;
  const candSenseText = `${cand.s} ${cand.m}`;
  if (sensesOverlap(targetSenseText, candSenseText)) return true;

  const targetSynText = target.sy.join(' ');
  const candSynText = cand.sy.join(' ');
  if (targetSynText && sensesOverlap(targetSynText, candSenseText)) return true;
  if (candSynText && sensesOverlap(candSynText, targetSenseText)) return true;

  return false;
}

function pickDistinctDistractorWords(
  target: VocabWord,
  pool: VocabWord[],
  count: number,
  difficulty: DifficultyLevel,
  preferSamePos: boolean = true,
  studiedPool?: VocabWord[],
  strictSamePos: boolean = false
): VocabWord[] {
  const forbidden = getForbiddenWordSet(target);
  const targetPos = resolveContextualPOS(target);
  const targetLower = target.w.trim().toLowerCase();
  const targetPrefix = targetLower.slice(0, 3);
  const targetSuffix = targetLower.length >= 5 ? targetLower.slice(-3) : '';
  const targetTopics = extractTopicTerms(target);
  const hasConfusableNote = Boolean(CONFUSABLE_NOTES[targetLower]);

  const hasScopedStudiedPool = Boolean(
    studiedPool && studiedPool.length > 0 && studiedPool.length < pool.length
  );
  const studiedIds = hasScopedStudiedPool ? new Set(studiedPool!.map((w) => w.id)) : null;
  let maxStudiedDay = 0;
  if (hasScopedStudiedPool) {
    for (const w of studiedPool!) {
      if (w.d > maxStudiedDay) maxStudiedDay = w.d;
    }
  }

  const basicCandidates = pool.filter((candidate) => {
    if (candidate.id === target.id) return false;
    const normCand = normalizeToken(candidate.w);
    if (!normCand || forbidden.has(normCand)) return false;
    const sharesSynonym = candidate.sy.some((s) =>
      target.sy.some((ts) => normalizeToken(s) === normalizeToken(ts))
    );
    if (sharesSynonym) return false;
    return true;
  });

  const cleanCandidates = basicCandidates.filter((cand) => !hasSemanticOverlap(target, cand));

  const scoreAndSort = (list: VocabWord[]): VocabWord[] => {
    const scored = list.map((cand) => {
      let score = 0;
      const candLower = cand.w.trim().toLowerCase();
      const candPos = resolveContextualPOS(cand);

      if (strictSamePos) {
        // Grammar must stay valid in blanks; within matching POS, strongly prefer studied words
        if (candPos === targetPos) score += 1500;
        if (studiedIds) {
          if (studiedIds.has(cand.id)) score += 800;
          else if (maxStudiedDay > 0 && cand.d <= maxStudiedDay) score += 260;
        }
      } else {
        // Keep options strictly inside studied words whenever enough studied words exist
        if (studiedIds) {
          if (studiedIds.has(cand.id)) score += 1200;
          else if (maxStudiedDay > 0 && cand.d <= maxStudiedDay) score += 350;
        }
        if (preferSamePos && candPos === targetPos) {
          score += difficulty === 'easy' ? 140 : 250;
        }
      }

      const dist = levenshteinDistance(candLower, targetLower);
      let sharedTopics = 0;
      if (targetTopics.size > 0) {
        const candTopics = extractTopicTerms(cand);
        for (const t of candTopics) {
          if (targetTopics.has(t)) sharedTopics++;
        }
      }

      if (difficulty === 'easy') {
        if (dist <= 3) score -= 50;
        if (targetPrefix.length === 3 && candLower.startsWith(targetPrefix)) score -= 35;
        if (sharedTopics > 0) score -= sharedTopics * 20;
        else score += 20;
        score += Math.random() * 40;
      } else if (difficulty === 'medium') {
        if (dist === 3) score += 20;
        else if (dist <= 2) score += 12;
        if (targetPrefix.length === 3 && candLower.startsWith(targetPrefix)) score += 18;
        if (sharedTopics > 0) score += Math.min(25, sharedTopics * 12);
        if (cand.d >= 30 || cand.k === 1) score += 15;
        if (Math.abs(candLower.length - targetLower.length) <= 3) score += 10;
        score += Math.random() * 32;
      } else {
        if (dist <= 2) score += 80;
        else if (dist === 3) score += 50;

        if (targetPrefix.length === 3 && candLower.startsWith(targetPrefix)) score += 45;
        if (targetSuffix.length === 3 && candLower.endsWith(targetSuffix)) score += 30;
        if (hasConfusableNote && CONFUSABLE_NOTES[candLower]) score += 38;

        if (sharedTopics > 0) score += Math.min(50, sharedTopics * 25);

        if (cand.k === 1 || candLower.length >= 7) score += 22;
        if (Math.abs(candLower.length - targetLower.length) <= 2) score += 18;
        score += Math.random() * 24;
      }
      return { cand, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.cand);
  };

  const cleanFirst = scoreAndSort(cleanCandidates);
  const fallbackSecond =
    cleanFirst.length >= count
      ? []
      : scoreAndSort(
          basicCandidates.filter((c) => {
            if (cleanCandidates.includes(c)) return false;
            // Never allow direct synonym/antonym equivalence even in fallback
            const cNorm = normalizeToken(c.w);
            if (target.an.some((a) => normalizeToken(a) === cNorm)) return false;
            return !c.sy.some((s) => target.sy.some((ts) => normalizeToken(ts) === normalizeToken(s)));
          })
        );
  const ordered = [...cleanFirst, ...fallbackSecond];

  const picked: VocabWord[] = [];
  const usedStrings = new Set<string>([normalizeToken(target.w)]);
  for (const cand of ordered) {
    const key = normalizeToken(cand.w);
    if (!usedStrings.has(key)) {
      usedStrings.add(key);
      picked.push(cand);
    }
    if (picked.length >= count) break;
  }
  return picked;
}

function buildOptions<T extends string>(
  correctOption: T,
  distractors: T[]
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } | null {
  const uniqueDistractors: string[] = [];
  const seen = new Set<string>([normalizeToken(correctOption)]);
  for (const d of distractors) {
    const norm = normalizeToken(d);
    if (norm && !seen.has(norm) && d.trim().length > 0) {
      seen.add(norm);
      uniqueDistractors.push(d.trim());
    }
    if (uniqueDistractors.length === 3) break;
  }
  if (uniqueDistractors.length < 3) return null;

  const tagged = shuffleArray([
    { text: correctOption.trim(), isCorrect: true },
    { text: uniqueDistractors[0], isCorrect: false },
    { text: uniqueDistractors[1], isCorrect: false },
    { text: uniqueDistractors[2], isCorrect: false },
  ]);

  const correctIndex = tagged.findIndex((t) => t.isCorrect) as 0 | 1 | 2 | 3;
  return {
    options: [tagged[0].text, tagged[1].text, tagged[2].text, tagged[3].text],
    correctIndex,
  };
}

function createSpellingMisspellings(word: string): string[] {
  const variants = new Set<string>();
  const lower = word.toLowerCase();

  const doubled = lower.replace(/([bcdfglmnprst])\1/, '$1');
  if (doubled !== lower) variants.add(doubled);

  const singleToDouble = lower.replace(/(?<=.{2})([clmnprst])(?=[aeiou])/, '$1$1');
  if (singleToDouble !== lower) variants.add(singleToDouble);

  if (lower.endsWith('able')) variants.add(lower.slice(0, -4) + 'ible');
  if (lower.endsWith('ible')) variants.add(lower.slice(0, -4) + 'able');
  if (lower.endsWith('ance')) variants.add(lower.slice(0, -4) + 'ence');
  if (lower.endsWith('ence')) variants.add(lower.slice(0, -4) + 'ance');
  if (lower.endsWith('ant')) variants.add(lower.slice(0, -3) + 'ent');
  if (lower.endsWith('ent')) variants.add(lower.slice(0, -3) + 'ant');
  if (lower.endsWith('ary')) variants.add(lower.slice(0, -3) + 'ery');
  if (lower.endsWith('ery')) variants.add(lower.slice(0, -3) + 'ary');
  if (lower.endsWith('cede')) variants.add(lower.slice(0, -4) + 'ceed');
  if (lower.endsWith('sede')) variants.add(lower.slice(0, -4) + 'cede');
  if (lower.endsWith('ous')) variants.add(lower.slice(0, -3) + 'ious');
  if (lower.endsWith('ious')) variants.add(lower.slice(0, -4) + 'eous');
  if (lower.endsWith('eous')) variants.add(lower.slice(0, -4) + 'ious');
  if (lower.endsWith('cy')) variants.add(lower.slice(0, -2) + 'sy');
  if (lower.endsWith('sy')) variants.add(lower.slice(0, -2) + 'cy');
  if (lower.includes('ie')) variants.add(lower.replace('ie', 'ei'));
  if (lower.includes('ei')) variants.add(lower.replace('ei', 'ie'));
  if (lower.includes('ph')) variants.add(lower.replace('ph', 'f'));
  if (lower.includes('qu')) variants.add(lower.replace('qu', 'kw'));
  if (lower.includes('sc')) variants.add(lower.replace('sc', 's'));

  // Swap only internal unstressed vowels (index >= 2) so mistakes look plausibly subtle
  const prefix = lower.slice(0, 2);
  const tail = lower.slice(2);
  const internalVowelSwaps: Array<[RegExp, string]> = [
    [/a(?=[bcdfghjklmnpqrstvwxyz])/, 'e'],
    [/e(?=[bcdfghjklmnpqrstvwxyz])/, 'i'],
    [/i(?=[bcdfghjklmnpqrstvwxyz])/, 'e'],
    [/o(?=[bcdfghjklmnpqrstvwxyz])/, 'u'],
    [/u(?=[bcdfghjklmnpqrstvwxyz])/, 'o'],
  ];
  for (const [pattern, rep] of internalVowelSwaps) {
    const mutatedTail = tail.replace(pattern, rep);
    if (mutatedTail !== tail) variants.add(prefix + mutatedTail);
  }

  return shuffleArray(Array.from(variants).filter((v) => v !== lower && v.length >= 4)).slice(0, 3);
}

interface OptionMetaHint {
  wordObj?: VocabWord;
  isMisspelled?: boolean;
  misspelledOf?: string;
  englishMeaning?: string;
  banglaMeaning?: string;
  whyIncorrect?: string;
}

interface VariantBuildResult {
  question: PracticeQuestion;
  variantKey: string;
  sentenceSig?: string;
  sentenceFull?: string;
  sentenceBn?: string;
  whyItFits?: string;
  curatedPartOfSpeech?: string;
  curatedSynonyms?: string[];
  curatedAntonyms?: string[];
  contextSentenceCandidate?: string;
  optionMeta?: Record<string, OptionMetaHint>;
  skipStrictAntonymDatasetCheck?: boolean;
  questionFormat?: string;
  skipTargetLeakCheck?: boolean;
}

function resolveContextualPOS(word: VocabWord): string {
  const lowerPos = word.p.toLowerCase();
  const sTrim = word.s.trim();
  if (lowerPos.includes('verb') && /^to\s+/i.test(sTrim)) return 'verb';
  if (lowerPos.includes('noun') && /^an?\s+/i.test(sTrim) && !lowerPos.includes('adjective')) {
    return 'noun';
  }
  return splitPrimaryPOS(word.p);
}

function isCountableNounEntry(word: VocabWord): boolean {
  const lowerW = word.w.trim().toLowerCase();
  if (CONCRETE_OR_ROLE_NOUNS.has(lowerW)) return true;
  if (/(?:ness|ity|ism|ance|ence|ancy|ency|hood|ship|dom)$/i.test(lowerW) || /(?:cy)$/i.test(lowerW)) {
    return false;
  }
  return /^(a|an)\s+/i.test(word.s.trim());
}

function isPersonTraitWord(word: VocabWord): boolean {
  const lowerW = word.w.trim().toLowerCase();
  if (lowerW === 'slight' || lowerW === 'ample' || lowerW === 'scant' || lowerW === 'sparse' || lowerW === 'huge') {
    return false;
  }
  const txt = `${word.s} ${word.m}`.toLowerCase();
  return /\b(person|someone|people|manner|behavior|behaviour|attitude|character|personality|polite|rude|shy|talkative|friendly|affable|courteous|genial|reticent|fawning|humble|modest|arrogant|proud|greedy|generous|honest|loyal|brave|timid|cowardly|foolish|wise|stubborn|agree|comply|object|complain|boast|brag|hesitate|walk|smile|run away)\b/.test(
    txt
  );
}

function withIndefArticle(word: string): string {
  const w = word.trim();
  const anVowel = /^[aeiou]/i.test(w) && !/^(eu|uni|use|usu|one|onc)/i.test(w);
  const silentH = /^(honest|honor|honour|hour|heir)/i.test(w);
  return `${anVowel || silentH ? 'an' : 'a'} ${w}`;
}

function inferVerbTransitivity(word: VocabWord): 'transitive' | 'intransitive' {
  const s = word.s.trim().toLowerCase();
  if (
    /^to\s+(walk|run|move|sit|stand|sleep|smile|laugh|wait|live|die|persist|lean|stay|appear|seem|become|subside|fade|vanish|fall|rise|grow|go|come|hesitate|waver|falter|shamble|linger|endure|vacillate|oscillate|plummet|wither|fret|simmer|stroll|acquiesce|demur|abscond|equivocate|prevaricate|succumb|capitulate|languish|dwindle|wane|thrive|burgeon|decay|recur|atone|forbear|simper|plod|trudge|scuttle|grouse|repine|prate|boast|scream|condescend|flounder|diverge|drip)\b/.test(
      s
    )
  ) {
    return 'intransitive';
  }

  const wEsc = word.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stemBase = word.w.replace(/(?:e|ed|ing|y|s)$/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pat = stemBase.length >= 4 ? `(?:${wEsc}|${stemBase}[a-z]*)` : wEsc;
  const objRegex = new RegExp(
    `\\b${pat}(?:\\s+(?:in|out|down|up))?\\s+(the|a|an|his|her|their|its|this|that|these|those|our|your|my|someone|something|people|critics|voters|everyone|him|them|it|fears|tensions|delays|doubts|claims|costs|rumors|losses|criticism|authority)\\b`,
    'i'
  );
  if (objRegex.test(word.x)) return 'transitive';

  const firstClause = s.split(/[,;]/)[0];
  if (/\b(with|toward|into|at|from|down|by|for|on|out|over|around)$/.test(firstClause)) {
    return 'intransitive';
  }

  const intransRegex = new RegExp(
    `\\b${pat}(?:\\.|,|;|\\s+(?:with|toward|into|at|from|down|away|by|for|on|out|over|around|after|before|under|near|until|while|when|during)\\b)`,
    'i'
  );
  if (intransRegex.test(word.x)) return 'intransitive';

  if (
    /^to\s+(make|cause|give|bring|take|hold|keep|stop|prevent|force|push|pull|build|create|destroy|reduce|increase|strip|declare|assert|condemn|praise|captivate|annul|assuage|baffle|belittle|cajole|castigate|censure|coerce|corroborate|daunt|debilitate|decimate|defame|deride|disabuse|dispel|divest|dupe|emulate|embellish|enamor|endear|enervate|engender|enrage|entice|estrange|exacerbate|exasperate|excavate|exonerate|exculpate|expedite|extol|extort|facilitate|flout|foment|forestall|garner|gauge|hone|imbue|impair|impede|implore|incapacitate|inhibit|inscribe|instigate|inundate|juxtapose|magnify|mesmerize|mollify|occlude|pacify|postulate|procure|rebut|rebuke|rectify|refute|rein|reiterate|relegate|relish|repudiate|repress|revive|satiate|scrutinize|sequester|shroud|slake|subsume|supersede|vindicate|vituperate|waive|weave)\b/.test(
      s
    )
  ) {
    return 'transitive';
  }
  return 'intransitive';
}

interface FreshContextSentence {
  idSuffix: string;
  templateId: string;
  cloze: string;
  full: string;
  bn: string;
  whyBn: string;
  sig: string;
  extraForbidden?: string;
}

function hashSentenceKey(sentence: string): string {
  const input = sentence.toLowerCase().replace(/\s+/g, ' ').trim();
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `ss:${(h >>> 0).toString(36)}`;
}

type VerbSemanticClass =
  | 'psych_person'
  | 'reproach_person'
  | 'conceal_item'
  | 'problem_intensity'
  | 'claim_evidence'
  | 'rule_agreement'
  | 'speech_imply'
  | 'prep_intransitive'
  | 'agent_intransitive'
  | 'event_intransitive'
  | 'unclassified';

type AdjSemanticClass =
  | 'complement_only'
  | 'person_trait'
  | 'text_speech_quality'
  | 'condition_degree'
  | 'unclassified';

type NounSemanticClass =
  | 'person_noun'
  | 'abstract_quality_noun'
  | 'countable_doc_or_item'
  | 'unclassified';

const PREP_REQUIRED_VERBS = new Set([
  'delve', 'incline', 'culminate', 'acquiesce', 'abstain', 'adhere', 'allude',
  'comply', 'converge', 'diverge', 'dissent', 'emanate', 'encroach', 'deviate',
  'defer', 'persist', 'prevail', 'recoil', 'succumb', 'atone', 'hinge',
]);

function classifyVerbSemantic(word: { w: string; p: string; s: string; m: string; x: string }): VerbSemanticClass {
  const wLower = word.w.trim().toLowerCase();
  const txt = `${word.s} ${word.m}`.toLowerCase();
  const sTrim = word.s.trim().toLowerCase();

  if (
    PREP_REQUIRED_VERBS.has(wLower) ||
    /^to\s+[a-z]+\s+(?:into|with|toward|towards|at|from|by|for|on|over|upon|against|in)\b/.test(sTrim)
  ) {
    return 'prep_intransitive';
  }

  const pseudo: VocabWord = {
    id: 'tmp',
    n: 0,
    w: word.w,
    p: word.p,
    d: 1,
    k: 0,
    s: word.s,
    m: word.m,
    r: '',
    x: word.x,
    sy: [],
    an: [],
  };
  const trans = inferVerbTransitivity(pseudo);

  if (trans === 'transitive') {
    if (
      /\b(scare|frighten|intimidate|discourage|dishearten|daunt|dismay|encourage|embolden|hearten|inspire|reassure|comfort|console|baffle|perplex|bewilder|confuse|alienate|estrange|endear|enrage|infuriate|placate|appease|mollify|pacify|soothe|calm|flatter|cajole|coax|provoke|antagonize|unnerve|captivate|enthrall|charm)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'psych_person';
    }
    if (
      /\b(suggest|imply|hint|insinuate|allege|boast|brag)\b/.test(`${wLower} ${txt}`)
    ) {
      return 'speech_imply';
    }
    if (
      /\b(criticize|condemn|scold|rebuke|reprimand|castigate|chastise|censure|denounce|vilify|slander|defame|disparage|belittle|deride|mock|ridicule|taunt|jeer|praise|extol|laud|commend|eulogize|venerate|exalt|exonerate|vindicate|exculpate)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'reproach_person';
    }
    if (
      /\b(hide|conceal|secrete|stash|hoard|cache|bury|veil|shroud|mask|disguise|reveal|disclose|divulge|expose|uncover|unearth|excavate)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'conceal_item';
    }
    if (
      /\b(worsen|aggravate|exacerbate|intensify|inflame|escalate|foment|instigate|mitigate|alleviate|assuage|ease|lessen|abate|relieve|curb|check|restrain|rein|remedy|rectify|repair|redress|impede|hinder|obstruct|thwart|expedite|facilitate|trigger|spark)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'problem_intensity';
    }
    if (
      /\b(prove|verify|corroborate|substantiate|confirm|validate|affirm|assert|postulate|refute|rebut|disprove|debunk|contradict|repudiate|recant|deny|bolster|undermine)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'claim_evidence';
    }
    if (
      /\b(approve|sanction|ratify|authorize|endorse|enact|repeal|revoke|rescind|annul|nullify|invalidate|abolish|abrogate|waive|forfeit|amend|enforce|veto|overturn)\b/.test(
        `${wLower} ${txt}`
      )
    ) {
      return 'rule_agreement';
    }
    return 'unclassified';
  }

  if (
    /\b(person|someone|manner|behavior|behaviour|boast|brag|vacillate|waver|hesitate|falter|acquiesce|comply|demur|dissent|abscond|equivocate|prevaricate|succumb|capitulate|atone|forbear|grovel|cower|linger|loiter|meddle|interfere|concur|recoil|condescend|smile|laugh|wait|run away)\b/.test(
      `${wLower} ${txt}`
    )
  ) {
    return 'agent_intransitive';
  }
  if (
    /\b(subside|wane|dwindle|abate|fade|vanish|persist|endure|escalate|surge|plummet|soar|thrive|flourish|burgeon|wither|decay|simmer|recur|culminate|ebb|decline|decrease|diminish|grow|rise|fall)\b/.test(
      `${wLower} ${txt}`
    )
  ) {
    return 'event_intransitive';
  }
  return 'unclassified';
}

function classifyAdjSemantic(word: { w: string; s: string; m: string }): AdjSemanticClass {
  const wLower = word.w.trim().toLowerCase();
  if (COMPLEMENT_ADJECTIVES.has(wLower)) return 'complement_only';
  const txt = `${word.s} ${word.m}`.toLowerCase();
  const pseudo: VocabWord = {
    id: 'tmp', n: 0, w: word.w, p: 'Adjective', d: 1, k: 0,
    s: word.s, m: word.m, r: '', x: '', sy: [], an: [],
  };
  if (isPersonTraitWord(pseudo)) return 'person_trait';
  if (
    /\b(prose|writing|style|speech|remark|argument|brief|report|clear|vague|concise|brief|wordy|verbose|ambiguous|explicit|lucid|obscure|terse|pithy|coherent|logical|plausible|dubious|accurate|erroneous|trite|banal|original|novel|sound|flawed|tedious|boring|persuasive|eloquent|candid|blunt)\b/.test(
      txt
    )
  ) {
    return 'text_speech_quality';
  }
  if (
    /\b(severe|mild|harsh|strict|lenient|ample|abundant|scarce|scant|sparse|brief|temporary|fleeting|ephemeral|permanent|lasting|perpetual|gradual|sudden|abrupt|imminent|remote|trivial|vital|crucial|minor|major|excessive|moderate|extreme|frugal|lavish|ostentatious|austere|bleak|gloomy|radiant|peaceful|chaotic|hostile|cordial|rigid|flexible|inflexible|unyielding|yielding|actual|factual|real|imaginary|fake|genuine|authentic)\b/.test(
      txt
    )
  ) {
    return 'condition_degree';
  }
  return 'unclassified';
}

function classifyNounSemantic(word: { w: string; p: string; s: string; m: string }): NounSemanticClass {
  const wLower = word.w.trim().toLowerCase();
  const txt = `${word.s} ${word.m}`.toLowerCase();
  if (
    /\b(a person|someone|writer|poet|speaker|leader|critic|worker|servant|believer|rebel|ungrateful|flatterer|beginner|novice|judge|mediator|arbiter|follower|skeptic|wanderer|ruler|expert|patron|rival|opponent|miser|mentor|teacher|scholar|traitor|zealot|fanatic|hedonist|ascetic|egoist|altruist|predecessor|successor)\b/i.test(
      txt
    )
  ) {
    return 'person_noun';
  }
  const pseudo: VocabWord = {
    id: 'tmp', n: 0, w: word.w, p: word.p, d: 1, k: 0,
    s: word.s, m: word.m, r: '', x: '', sy: [], an: [],
  };
  const countable = isCountableNounEntry(pseudo);
  if (
    !countable &&
    (/(?:ness|ity|ism|ance|ence|ancy|ency|hood|ship|dom|tude|pathy|phobia)$/i.test(wLower) ||
      /\b(state of|quality of|feeling of|attitude|behavior|behaviour|habit|tendency|belief|principle|emotion|calmness|hostility|generosity|greed|honesty|modesty|pride|courage|fear|loyalty|discord|harmony|chaos|order|fame|renown|obscurity)\b/i.test(
        txt
      ))
  ) {
    return 'abstract_quality_noun';
  }
  if (countable) return 'countable_doc_or_item';
  return 'unclassified';
}

// Fresh natural usage sentences for Synonym / Antonym / Definition / Context Refresh (never uses target.x)
function buildUsageSentencesForWord(target: VocabWord): FreshContextSentence[] {
  const pos = resolveContextualPOS(target);
  const w = target.w.trim();
  const wLower = w.toLowerCase();
  const wBn = getBanglaMeaning(w, target.p) || w;
  const list: FreshContextSentence[] = [];
  const seen = new Set<string>();

  const pushUsage = (idSuffix: string, sentence: string, bn: string, whyBn: string) => {
    const key = sentence.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    list.push({
      idSuffix,
      templateId: idSuffix,
      cloze: sentence,
      full: sentence,
      bn,
      whyBn,
      sig: hashSentenceKey(sentence),
    });
  };

  // 1. Prioritize authored native sentences from NATURAL_SENTENCE_BANK
  const curated = NATURAL_SENTENCE_BANK[wLower];
  if (curated && curated.length > 0) {
    curated.forEach((item, i) => {
      pushUsage(`cur-${i}`, item.en, item.bn, item.whyBn);
    });
    if (curated.length >= 2) {
      return list;
    }
  }

  // 2. Complement-restricted adjectives MUST only use prepositional complement patterns
  if (COMPLEMENT_ADJECTIVES.has(wLower)) {
    for (let v = 0; v < 2; v++) {
      const fb = buildNaturalFallbackSentence(w, pos, target.s, wBn, false, v);
      pushUsage(`cmp-${v}`, fb.en, fb.bn, fb.whyBn);
    }
    return list;
  }

  // Words without curated natural sentences skip generic slot-filling templates so
  // Synonym/Antonym/Definition questions use crisp direct stems, curated banks, or AI items.
  return list;
}

// Pure Fill-in-the-Blank sentences:
// Curated NATURAL_SENTENCE_BANK first, complement adjectives second, then STRICT same-subclass antonym contrast frames.
// Unclassified words return [] cleanly (QUALITY OVER QUANTITY — never emit clue-less or ungrammatical blanks).
function buildFillBlankSentences(
  target: VocabWord,
  wordPosSetLookup?: Map<string, Set<string>>,
  wordByToken?: Map<string, VocabWord>
): FreshContextSentence[] {
  const pos = resolveContextualPOS(target);
  const wLower = target.w.trim().toLowerCase();
  const wBn = getBanglaMeaning(target.w, target.p) || target.w;
  const list: FreshContextSentence[] = [];
  const seenCloze = new Set<string>();

  const pushPair = (
    idSuffix: string,
    templateId: string,
    cloze: string,
    full: string,
    bn: string,
    whyBn: string,
    extraForbidden?: string
  ) => {
    const key = cloze.toLowerCase();
    if (seenCloze.has(key)) return;
    seenCloze.add(key);
    list.push({ idSuffix, templateId, cloze, full, bn, whyBn, sig: hashSentenceKey(cloze), extraForbidden });
  };

  // 1. Curated natural cloze sentences first
  const curated = NATURAL_SENTENCE_BANK[wLower];
  if (curated && curated.length > 0) {
    curated.forEach((item, i) => {
      pushPair(`cur-${i}`, `cur-fb-${i}`, item.clozeEn, item.en, item.bn, item.whyBn);
    });
    if (curated.length >= 2) {
      return list;
    }
  }

  // 2. Complement-restricted adjectives MUST only use complement-verified sentences
  if (COMPLEMENT_ADJECTIVES.has(wLower)) {
    const fb = buildNaturalFallbackSentence(target.w, pos, target.s, wBn, false, 0);
    pushPair('cmp-0', 'cmp-fb', fb.clozeEn, fb.en, fb.bn, fb.whyBn);
    return list;
  }

  // 3. Semantic subclass gate BEFORE checking antonyms
  const verbClass = pos === 'verb' && isSingleWord(target.w) ? classifyVerbSemantic(target) : null;
  const adjClass = pos === 'adjective' ? classifyAdjSemantic(target) : null;
  const nounClass = pos === 'noun' ? classifyNounSemantic(target) : null;

  if (pos === 'verb' && (!verbClass || verbClass === 'unclassified' || verbClass === 'prep_intransitive' || verbClass === 'conceal_item')) {
    return list;
  }
  if (pos === 'adjective' && (!adjClass || adjClass === 'unclassified' || adjClass === 'condition_degree')) {
    return list;
  }
  if (pos !== 'verb' && pos !== 'adjective') {
    return list;
  }

  const resolveAntCandidateObj = (ant: string): { w: string; p: string; s: string; m: string; x: string } | null => {
    const normA = normalizeToken(ant);
    const hw = wordByToken?.get(normA);
    if (hw) return hw;
    const dict = getCompactDictEntry(ant) || getCompactDictEntry(normA);
    if (dict) return { w: ant, p: dict.pos, s: dict.shortMeaning, m: dict.meaning, x: '' };
    return null;
  };

  // 4. Validated true antonyms with strict POS AND semantic subclass match
  const validAnts = getValidAntonyms(target, wordPosSetLookup)
    .filter((a) => {
      if (!isSingleWord(a)) return false;
      const normA = normalizeToken(a);
      const posSet = wordPosSetLookup?.get(normA);
      if (posSet && posSet.size > 0 && !posSet.has(pos)) return false;
      const dictEntry = getCompactDictEntry(a) || getCompactDictEntry(normA);
      if (dictEntry) {
        const dictPosSet = parseAllPOS(dictEntry.pos);
        if (dictPosSet.size > 0 && !dictPosSet.has(pos)) return false;
      }
      if (pos === 'adjective' && /(?:tion|sion|ment|ness|ity|ism|ly)$/i.test(normA)) return false;

      const antObj = resolveAntCandidateObj(a);
      if (!antObj) return false;
      if (pos === 'verb' && verbClass) {
        if (classifyVerbSemantic(antObj) !== verbClass) return false;
      }
      if (pos === 'adjective' && adjClass) {
        const antAdjClass = classifyAdjSemantic(antObj);
        if (antAdjClass !== adjClass) return false;
      }
      return true;
    })
    .slice(0, 4);

  if (validAnts.length === 0) {
    return list;
  }

  validAnts.forEach((ant, aIdx) => {
    const antBn = getBanglaMeaning(ant) || ant;
    if (pos === 'adjective') {
      const patterns: Array<[string, (slot: string) => string, string]> =
        adjClass === 'person_trait'
          ? [
              [
                'fb-padj-1',
                (slot) => `Far from appearing ${ant} under intense scrutiny, the witness remained visibly ${slot}.`,
                `কঠোর নজরদারির মুখে "${ant}" (${antBn}) দেখানোর বদলে সাক্ষী দৃশ্যত "${target.w}" (${wBn}) ছিলেন।`,
              ],
              [
                'fb-padj-2',
                (slot) => `Though colleagues worried the new chair would be ${ant}, she proved remarkably ${slot} in meetings.`,
                `নতুন চেয়ার "${ant}" (${antBn}) হবেন বলে সহকর্মীরা আশঙ্কা করলেও বৈঠকে তিনি অসাধারণভাবে "${target.w}" (${wBn}) ছিলেন।`,
              ],
              [
                'fb-padj-3',
                (slot) => `Expected by critics to act ${ant}, the veteran negotiator sounded unexpectedly ${slot}.`,
                `সমালোচকেরা প্রবীণ মধ্যস্থতাকারীর কাছ থেকে "${ant}" (${antBn}) আচরণ আশা করলেও তিনি অপ্রত্যাশিতভাবে "${target.w}" (${wBn}) ছিলেন।`,
              ],
            ]
          : [
              [
                'fb-tadj-1',
                (slot) => `Critics expected ${ant} prose from the newcomer, yet the published essay read as surprisingly ${slot}.`,
                `সমালোচকেরা নবাগতের লেখায় "${ant}" (${antBn}) গদ্য আশা করলেও প্রকাশিত প্রবন্ধটি বিস্ময়করভাবে "${target.w}" (${wBn}) ছিল।`,
              ],
              [
                'fb-tadj-2',
                (slot) => `Where yesterday's editorial sounded ${ant}, Friday's column struck a far more ${slot} note.`,
                `গতকালের সম্পাদকীয় যেখানে "${ant}" (${antBn}) শুনিয়েছিল, শুক্রবারের কলামে সেখানে অনেক বেশি "${target.w}" (${wBn}) সুর ফুটে উঠেছে।`,
              ],
              [
                'fb-tadj-3',
                (slot) => `Even though observers anticipated ${ant} remarks, the envoy's final statement proved surprisingly ${slot}.`,
                `পর্যবেক্ষকেরা "${ant}" (${antBn}) মন্তব্যের আশঙ্কা করলেও দূতের চূড়ান্ত বিবৃতি অপ্রত্যাশিতভাবে "${target.w}" (${wBn}) প্রমাণিত হয়েছে।`,
              ],
            ];
      patterns.forEach(([tid, fn, bn]) =>
        pushPair(
          `a-${aIdx}-${tid}`,
          tid,
          fn('_____'),
          fn(target.w),
          bn,
          `বাক্যে "${ant}" (${antBn})-এর বিপরীত অর্থ বোঝাতে সঠিক বিশেষণ হিসেবে "${target.w}" (${wBn}) বসবে।`,
          ant
        )
      );
    } else if (pos === 'verb' && verbClass) {
      let patterns: Array<[string, (slot: string) => string, string]> = [];
      if (verbClass === 'psych_person') {
        patterns = [
          [
            'fb-psy-1',
            (slot) => `While initial setbacks threatened to ${ant} the young researchers, clear progress helped ${slot} them.`,
            `প্রাথমিক বাধা তরুণ গবেষকদের "${ant}" (${antBn}) করার ঝুঁকি তৈরি করলেও স্পষ্ট অগ্রগতি তাদের "${target.w}" (${wBn}) করেছে।`,
          ],
          [
            'fb-psy-2',
            (slot) => `Expected to ${ant} the nervous delegates, the opening remarks actually served to ${slot} them.`,
            `উদ্বিগ্ন প্রতিনিধিদের "${ant}" (${antBn}) করবে বলে ধারণা করা হলেও প্রারম্ভিক বক্তব্য আসলে তাদের "${target.w}" (${wBn}) করেছে।`,
          ],
        ];
      } else if (verbClass === 'reproach_person') {
        patterns = [
          [
            'fb-rep-1',
            (slot) => `Rather than choosing to ${ant} the junior engineer, the panel voted to ${slot} her publicly.`,
            `নবীন প্রকৌশলীকে "${ant}" (${antBn}) করার বদলে প্যানেল প্রকাশ্যে তাকে "${target.w}" (${wBn}) করার সিদ্ধান্ত নেয়।`,
          ],
          [
            'fb-rep-2',
            (slot) => `While partisan critics rushed to ${ant} the outgoing mayor, historians began to ${slot} him.`,
            `সমালোচকেরা বিদায়ী মেয়রকে "${ant}" (${antBn}) করতে ব্যস্ত থাকলেও ইতিহাসবিদেরা তাকে "${target.w}" (${wBn}) করেন।`,
          ],
        ];
      } else if (verbClass === 'problem_intensity') {
        patterns = [
          [
            'fb-prb-1',
            (slot) => `Policies designed to ${ant} regional disputes must never inadvertently ${slot} them.`,
            `আঞ্চলিক বিবাদ "${ant}" (${antBn}) করার উদ্দেশ্যে নেওয়া নীতি কখনোই অসাবধানতাবশত সেগুলোকে "${target.w}" (${wBn}) করা উচিত নয়।`,
          ],
          [
            'fb-prb-2',
            (slot) => `While reckless rhetoric threatened to ${ant} tensions, quiet diplomacy helped ${slot} the crisis.`,
            `বেপরোয়া বক্তব্য উত্তেজনা "${ant}" (${antBn}) করার ঝুঁকি তৈরি করলেও নীরব কূটনীতি সংকটটি "${target.w}" (${wBn}) করেছে।`,
          ],
        ];
      } else if (verbClass === 'claim_evidence') {
        patterns = [
          [
            'fb-clm-1',
            (slot) => `Although opponents hoped new data would ${ant} the witness's claim, the logs actually helped ${slot} it.`,
            `নতুন তথ্য সাক্ষীর দাবি "${ant}" (${antBn}) করবে বলে প্রতিপক্ষ আশা করলেও নথিগুলো আসলে তা "${target.w}" (${wBn}) করেছে।`,
          ],
        ];
      } else if (verbClass === 'rule_agreement') {
        patterns = [
          [
            'fb-rul-1',
            (slot) => `Although junior delegates tried to ${ant} the draft bylaw, the board voted to ${slot} it.`,
            `নবীন প্রতিনিধিরা খসড়া উপবিধিটি "${ant}" (${antBn}) করতে চাইলেও পর্ষদ সেটিকে "${target.w}" (${wBn}) করার পক্ষে ভোট দেয়।`,
          ],
        ];
      } else if (verbClass === 'agent_intransitive') {
        patterns = [
          [
            'fb-iva-1',
            (slot) => `Expected by rivals to ${ant} during the debate, the delegate chose instead to ${slot}.`,
            `বিতর্কে প্রতিপক্ষ আশা করেছিল প্রতিনিধি "${ant}" (${antBn}) করবেন, কিন্তু তিনি এর বদলে "${target.w}" (${wBn}) করা বেছে নিলেন।`,
          ],
          [
            'fb-iva-2',
            (slot) => `While younger aides tended to ${ant}, the veteran envoy refused to ${slot}.`,
            `তরুণ সহকারীরা যখন "${ant}" (${antBn}) করার প্রবণতা দেখাতেন, অভিজ্ঞ দূত তখন "${target.w}" (${wBn}) করতে অস্বীকৃতি জানাতেন।`,
          ],
        ];
      } else if (verbClass === 'event_intransitive') {
        patterns = [
          [
            'fb-ivs-1',
            (slot) => `Observers expected tensions to ${ant} after the veto, yet friction began to ${slot}.`,
            `ভেটোর পর উত্তেজনা "${ant}" (${antBn}) হবে বলে পর্যবেক্ষকেরা আশা করলেও টানাপোড়েন "${target.w}" (${wBn}) হতে শুরু করে।`,
          ],
          [
            'fb-ivs-2',
            (slot) => `Despite forecasts that enthusiasm would ${ant}, public interest started to ${slot}.`,
            `আগ্রহ "${ant}" (${antBn}) হবে বলে পূর্বাভাস থাকলেও জনসাধারণের অংশগ্রহণ "${target.w}" (${wBn}) হতে থাকে।`,
          ],
        ];
      }
      patterns.forEach(([tid, fn, bn]) =>
        pushPair(
          `a-${aIdx}-${tid}`,
          tid,
          fn('_____'),
          fn(target.w),
          bn,
          `"${ant}" (${antBn}) ক্রিয়ার বিপরীত ভাব বোঝাতে এখানে "${target.w}" (${wBn}) ব্যাকরণ ও অর্থে সম্পূর্ণ মানানসই।`,
          ant
        )
      );
    }
  });

  return list;
}

function getStudiedFilterSets(studiedPool?: VocabWord[], allWords?: VocabWord[]) {
  const isScoped = Boolean(
    studiedPool && allWords && studiedPool.length > 0 && studiedPool.length < allWords.length
  );
  const studiedIds = isScoped ? new Set(studiedPool!.map((w) => w.id)) : null;
  const studiedLowerWords = isScoped
    ? new Set(studiedPool!.map((w) => normalizeToken(w.w)))
    : null;
  return { isScoped, studiedIds, studiedLowerWords };
}

function generateSynonymQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false,
  wordPosSetLookup?: Map<string, Set<string>>
): VariantBuildResult | null {
  if (target.sy.length === 0) return null;

  const { isScoped, studiedIds, studiedLowerWords } = getStudiedFilterSets(studiedPool, allWords);
  const usageSents = buildUsageSentencesForWord(target);
  const unusedUsage = usageSents.filter((s) => !seenSet.has(s.sig));
  const sentencePool = unusedUsage.length > 0 ? unusedUsage : usageSents;

  const directStemCount = 4;
  const candidates: Array<{
    syn: string;
    sent?: FreshContextSentence;
    stemIdx?: number;
    mode: 'sent_fwd' | 'context' | 'direct' | 'reverse' | 'def_rev';
    tag: string;
  }> = [];

  target.sy.forEach((syn, sIdx) => {
    sentencePool.slice(0, 8).forEach((sent) => {
      candidates.push({
        syn,
        sent,
        mode: 'sent_fwd',
        tag: `var:synonym:${target.id}:sf-${sIdx}-${sent.idSuffix}`,
      });
    });
    if (sentencePool.length > 0) {
      const ctxSent = sentencePool[(sIdx * 3 + 1) % sentencePool.length];
      candidates.push({
        syn,
        sent: ctxSent,
        mode: 'context',
        tag: `var:synonym:${target.id}:cx-${sIdx}-${ctxSent.idSuffix}`,
      });
    }

    candidates.push({
      syn,
      stemIdx: sIdx % directStemCount,
      mode: 'direct',
      tag: `var:synonym:${target.id}:d-${sIdx}`,
    });

    if (isSingleWord(syn)) {
      candidates.push({ syn, mode: 'reverse', tag: `var:synonym:${target.id}:r-${sIdx}` });
      candidates.push({ syn, mode: 'def_rev', tag: `var:synonym:${target.id}:dr-${sIdx}` });
    }
  });

  const unseenAll = shuffleArray(candidates).filter(
    (c) => !seenSet.has(c.tag) && (!c.sent || !seenSet.has(c.sent.sig))
  );
  const unseenSent = unseenAll.filter((c) => c.mode === 'sent_fwd' || c.mode === 'context');
  const unseenDirect = unseenAll.filter((c) => c.mode !== 'sent_fwd' && c.mode !== 'context');
  const picked =
    (idx % 2 === 0
      ? unseenDirect[0] || unseenSent[0] || unseenAll[0]
      : unseenSent[0] || unseenDirect[0] || unseenAll[0]) ||
    (allowReuseFallback ? shuffleArray(candidates)[0] : undefined);
  if (!picked) return null;

  const synListHint = target.sy.length > 1 ? ` Synonyms: ${target.sy.join(', ')}.` : '';
  const optionMeta: Record<string, OptionMetaHint> = {};

  if (picked.mode === 'reverse' || picked.mode === 'def_rev') {
    const distractorWords = pickDistinctDistractorWords(
      target,
      allWords,
      10,
      difficulty,
      true,
      studiedPool,
      false
    );
    distractorWords.forEach((dw) => {
      optionMeta[dw.w] = { wordObj: dw };
    });
    optionMeta[target.w] = { wordObj: target };

    const built = buildOptions(
      target.w,
      distractorWords.map((dw) => dw.w)
    );
    if (!built) return null;

    const revPrompt =
      picked.mode === 'def_rev'
        ? `Identify the ${target.p} most nearly synonymous with "${picked.syn}":`
        : `Which word is closest in meaning to "${picked.syn}" (${target.p})?`;

    return {
      variantKey: picked.tag,
      optionMeta,
      question: {
        id: `gen-syn-rev-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        category: 'synonym',
        difficulty,
        wordId: target.id,
        targetWord: target.w,
        prompt: revPrompt,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `"${target.w}" means "${target.s}" and is a close synonym of "${picked.syn}".${synListHint}`,
      },
    };
  }

  const targetForbidden = new Set<string>([
    normalizeToken(target.w),
    ...target.sy.map((s) => normalizeToken(s)),
  ]);
  const pickedSynNorm = normalizeToken(picked.syn);
  const pickedSynObj = allWords.find((w) => normalizeToken(w.w) === pickedSynNorm);
  if (pickedSynObj) {
    pickedSynObj.sy.forEach((s) => targetForbidden.add(normalizeToken(s)));
  }
  const validAnts = getValidAntonyms(target, wordPosSetLookup);
  const targetAnSet = new Set<string>(validAnts.map((a) => normalizeToken(a)));
  const singleFormTarget = isSingleWord(picked.syn);

  const distractorWords = pickDistinctDistractorWords(
    target,
    allWords,
    18,
    difficulty,
    true,
    studiedPool
  ).filter(
    (dw) =>
      !targetForbidden.has(normalizeToken(dw.w)) &&
      !sensesOverlap(picked.syn, `${dw.s} ${dw.m}`) &&
      !dw.sy.some((s) => targetForbidden.has(normalizeToken(s)) || normalizeToken(s) === pickedSynNorm)
  );
  const distractorTexts: string[] = [];

  if (isScoped && studiedIds && studiedLowerWords) {
    if (difficulty !== 'easy' && validAnts.length > 0) {
      const studiedAnts = validAnts.filter(
        (a) => studiedLowerWords.has(normalizeToken(a)) && (!singleFormTarget || isSingleWord(a))
      );
      if (studiedAnts.length > 0) distractorTexts.push(studiedAnts[0]);
    }
    for (const dw of distractorWords) {
      if (studiedIds.has(dw.id) && (!singleFormTarget || isSingleWord(dw.w))) {
        const norm = normalizeToken(dw.w);
        if (!targetForbidden.has(norm) && !targetAnSet.has(norm)) {
          distractorTexts.push(dw.w);
          optionMeta[dw.w] = { wordObj: dw };
        }
      }
    }
  } else if (difficulty !== 'easy' && validAnts.length > 0) {
    const formMatchedAnts = validAnts.filter((a) => isSingleWord(a) === singleFormTarget);
    const antPool = formMatchedAnts.length > 0 ? formMatchedAnts : validAnts;
    const pickedAnts = shuffleArray(antPool).slice(0, difficulty === 'hard' ? 2 : 1);
    pickedAnts.forEach((a) => distractorTexts.push(a));
  }

  for (const dw of distractorWords) {
    const synChoices = dw.sy.length > 0 ? shuffleArray(dw.sy) : [];
    const formMatch = synChoices.find(
      (s) => isSingleWord(s) === singleFormTarget && !targetForbidden.has(normalizeToken(s))
    );
    const candidate =
      isScoped && isSingleWord(dw.w)
        ? dw.w
        : formMatch || (singleFormTarget ? dw.w : synChoices.find((s) => !targetForbidden.has(normalizeToken(s))) || dw.w);
    const norm = normalizeToken(candidate);
    if (
      candidate &&
      (!singleFormTarget || isSingleWord(candidate)) &&
      !targetForbidden.has(norm) &&
      !targetAnSet.has(norm)
    ) {
      distractorTexts.push(candidate);
      if (!optionMeta[candidate]) optionMeta[candidate] = { wordObj: dw };
    }
  }
  if (distractorTexts.length < 3) {
    for (const dw of distractorWords) {
      if (!targetForbidden.has(normalizeToken(dw.w))) {
        distractorTexts.push(dw.w);
        if (!optionMeta[dw.w]) optionMeta[dw.w] = { wordObj: dw };
      }
    }
  }

  const built = buildOptions(picked.syn, distractorTexts);
  if (!built) return null;

  let prompt: string;
  if (picked.mode === 'sent_fwd' && picked.sent) {
    prompt = `In the sentence: "${picked.sent.full}"\nWhich option is closest in meaning to "${target.w}"?`;
  } else if (picked.mode === 'context' && picked.sent) {
    prompt = `As used in "${picked.sent.full}", which choice best matches "${target.w}"?`;
  } else {
    const directPrompts = [
      `Choose the closest synonym of "${target.w}" (${target.p}):`,
      `Which option shares nearly the same meaning as "${target.w}" (${target.p})?`,
      `Select the best synonym for "${target.w}" (${target.p}):`,
      `Which word is most nearly similar in meaning to "${target.w}" (${target.p})?`,
    ];
    prompt = directPrompts[(picked.stemIdx ?? idx) % directPrompts.length];
  }

  return {
    variantKey: picked.tag,
    sentenceSig: picked.sent?.sig,
    sentenceFull: picked.sent?.full,
    optionMeta,
    question: {
      id: `gen-syn-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'synonym',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" means "${target.s}". Therefore, "${picked.syn}" is the closest synonym.${synListHint}${picked.sent ? ` Usage: "${picked.sent.full}"` : ''}`,
    },
  };
}

function generateAntonymQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false,
  wordPosSetLookup?: Map<string, Set<string>>
): VariantBuildResult | null {
  const validAnts = getValidAntonyms(target, wordPosSetLookup);
  if (validAnts.length === 0) return null;

  const { isScoped, studiedIds, studiedLowerWords } = getStudiedFilterSets(studiedPool, allWords);
  const usageSents = buildUsageSentencesForWord(target);
  const unusedUsage = usageSents.filter((s) => !seenSet.has(s.sig));
  const sentencePool = unusedUsage.length > 0 ? unusedUsage : usageSents;

  const directStemCount = 4;
  const candidates: Array<{
    ant: string;
    sent?: FreshContextSentence;
    stemIdx?: number;
    mode: 'sent_fwd' | 'context' | 'direct' | 'reverse' | 'rev_def';
    tag: string;
  }> = [];

  validAnts.forEach((ant, aIdx) => {
    sentencePool.slice(0, 8).forEach((sent) => {
      candidates.push({
        ant,
        sent,
        mode: 'sent_fwd',
        tag: `var:antonym:${target.id}:sf-${aIdx}-${sent.idSuffix}`,
      });
    });
    if (sentencePool.length > 0) {
      const ctxSent = sentencePool[(aIdx * 3 + 1) % sentencePool.length];
      candidates.push({
        ant,
        sent: ctxSent,
        mode: 'context',
        tag: `var:antonym:${target.id}:cx-${aIdx}-${ctxSent.idSuffix}`,
      });
    }

    candidates.push({
      ant,
      stemIdx: aIdx % directStemCount,
      mode: 'direct',
      tag: `var:antonym:${target.id}:d-${aIdx}`,
    });

    if (isSingleWord(ant)) {
      candidates.push({ ant, mode: 'reverse', tag: `var:antonym:${target.id}:r-${aIdx}` });
      candidates.push({ ant, mode: 'rev_def', tag: `var:antonym:${target.id}:rd-${aIdx}` });
    }
  });

  const unseenAll = shuffleArray(candidates).filter(
    (c) => !seenSet.has(c.tag) && (!c.sent || !seenSet.has(c.sent.sig))
  );
  const unseenSent = unseenAll.filter((c) => c.mode === 'sent_fwd' || c.mode === 'context');
  const unseenDirect = unseenAll.filter((c) => c.mode !== 'sent_fwd' && c.mode !== 'context');
  const picked =
    (idx % 2 === 0
      ? unseenDirect[0] || unseenSent[0] || unseenAll[0]
      : unseenSent[0] || unseenDirect[0] || unseenAll[0]) ||
    (allowReuseFallback ? shuffleArray(candidates)[0] : undefined);
  if (!picked) return null;

  const antListHint = validAnts.length > 1 ? ` Antonyms: ${validAnts.join(', ')}.` : '';
  const optionMeta: Record<string, OptionMetaHint> = {};

  if (picked.mode === 'reverse' || picked.mode === 'rev_def') {
    const distractorWords = pickDistinctDistractorWords(
      target,
      allWords,
      10,
      difficulty,
      true,
      studiedPool,
      false
    );
    distractorWords.forEach((dw) => {
      optionMeta[dw.w] = { wordObj: dw };
    });
    optionMeta[target.w] = { wordObj: target };

    const built = buildOptions(
      target.w,
      distractorWords.map((dw) => dw.w)
    );
    if (!built) return null;

    const revPrompt =
      picked.mode === 'rev_def'
        ? `Identify the ${target.p} that stands in direct opposition to "${picked.ant}":`
        : `Which word is opposite in meaning to "${picked.ant}" (${target.p})?`;

    return {
      variantKey: picked.tag,
      optionMeta,
      question: {
        id: `gen-ant-rev-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        category: 'antonym',
        difficulty,
        wordId: target.id,
        targetWord: target.w,
        prompt: revPrompt,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `"${target.w}" means "${target.s}", which is the opposite of "${picked.ant}".${antListHint}`,
      },
    };
  }

  const targetForbidden = new Set<string>([
    normalizeToken(target.w),
    ...target.an.map((a) => normalizeToken(a)),
  ]);
  const pickedAntNorm = normalizeToken(picked.ant);
  const pickedAntObj = allWords.find((w) => normalizeToken(w.w) === pickedAntNorm);
  if (pickedAntObj) {
    pickedAntObj.sy.forEach((s) => targetForbidden.add(normalizeToken(s)));
  }
  const targetSynSet = new Set<string>(target.sy.map((s) => normalizeToken(s)));
  const singleFormTarget = isSingleWord(picked.ant);

  const distractorWords = pickDistinctDistractorWords(
    target,
    allWords,
    18,
    difficulty,
    true,
    studiedPool
  ).filter(
    (dw) =>
      !targetForbidden.has(normalizeToken(dw.w)) &&
      !dw.an.some((a) => normalizeToken(a) === pickedAntNorm || normalizeToken(a) === normalizeToken(target.w)) &&
      !dw.sy.some((s) => targetForbidden.has(normalizeToken(s))) &&
      !sensesOverlap(picked.ant, `${dw.s} ${dw.m}`)
  );
  const distractorTexts: string[] = [];

  if (isScoped && studiedIds && studiedLowerWords) {
    if (difficulty !== 'easy' && target.sy.length > 0) {
      const studiedSyns = target.sy.filter(
        (s) => studiedLowerWords.has(normalizeToken(s)) && (!singleFormTarget || isSingleWord(s))
      );
      if (studiedSyns.length > 0) distractorTexts.push(studiedSyns[0]);
    }
    for (const dw of distractorWords) {
      if (studiedIds.has(dw.id) && (!singleFormTarget || isSingleWord(dw.w))) {
        const norm = normalizeToken(dw.w);
        if (!targetForbidden.has(norm) && !targetSynSet.has(norm)) {
          distractorTexts.push(dw.w);
          optionMeta[dw.w] = { wordObj: dw };
        }
      }
    }
  } else if (difficulty !== 'easy' && target.sy.length > 0) {
    const formMatchedSyns = target.sy.filter((s) => isSingleWord(s) === singleFormTarget);
    const synPool = formMatchedSyns.length > 0 ? formMatchedSyns : target.sy;
    const pickedSyns = shuffleArray(synPool).slice(0, difficulty === 'hard' ? 2 : 1);
    pickedSyns.forEach((s) => distractorTexts.push(s));
  }

  for (const dw of distractorWords) {
    const synChoices = dw.sy.length > 0 ? shuffleArray(dw.sy) : [];
    const formMatch = synChoices.find(
      (s) => isSingleWord(s) === singleFormTarget && !targetForbidden.has(normalizeToken(s))
    );
    const candidate =
      isScoped && isSingleWord(dw.w)
        ? dw.w
        : formMatch || (singleFormTarget ? dw.w : synChoices.find((s) => !targetForbidden.has(normalizeToken(s))) || dw.w);
    const norm = normalizeToken(candidate);
    if (
      candidate &&
      (!singleFormTarget || isSingleWord(candidate)) &&
      !targetForbidden.has(norm) &&
      !targetSynSet.has(norm)
    ) {
      distractorTexts.push(candidate);
      if (!optionMeta[candidate]) optionMeta[candidate] = { wordObj: dw };
    }
  }
  if (distractorTexts.length < 3) {
    for (const dw of distractorWords) {
      if (!targetForbidden.has(normalizeToken(dw.w))) {
        distractorTexts.push(dw.w);
        if (!optionMeta[dw.w]) optionMeta[dw.w] = { wordObj: dw };
      }
    }
  }

  const built = buildOptions(picked.ant, distractorTexts);
  if (!built) return null;

  let prompt: string;
  if (picked.mode === 'sent_fwd' && picked.sent) {
    prompt = `In the sentence: "${picked.sent.full}"\nWhich option carries the opposite meaning of "${target.w}"?`;
  } else if (picked.mode === 'context' && picked.sent) {
    prompt = `As used in "${picked.sent.full}", which choice contrasts sharpest with "${target.w}"?`;
  } else {
    const directPrompts = [
      `Choose the most accurate antonym of "${target.w}" (${target.p}):`,
      `Which option is opposite in meaning to "${target.w}" (${target.p})?`,
      `Select the word that contrasts most sharply with "${target.w}" (${target.p}):`,
      `Which word means the opposite of "${target.w}" (${target.p})?`,
    ];
    prompt = directPrompts[(picked.stemIdx ?? idx) % directPrompts.length];
  }

  return {
    variantKey: picked.tag,
    sentenceSig: picked.sent?.sig,
    sentenceFull: picked.sent?.full,
    optionMeta,
    question: {
      id: `gen-ant-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'antonym',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" means "${target.s}". Its opposite in meaning is "${picked.ant}".${antListHint}${picked.sent ? ` Usage: "${picked.sent.full}"` : ''}`,
    },
  };
}

function getWordSenses(word: VocabWord): string[] {
  const raw = [word.s, ...word.m.split('/')].map((s) => s.trim()).filter((s) => s.length >= 6);
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const s of raw) {
    const norm = normalizeToken(s);
    if (!seen.has(norm)) {
      seen.add(norm);
      unique.push(s);
    }
  }
  return unique;
}

const STOP_SENSE_WORDS = new Set([
  'that', 'with', 'from', 'very', 'more', 'most', 'some', 'someone', 'something',
  'person', 'thing', 'things', 'state', 'quality', 'having', 'being', 'making',
  'make', 'made', 'without', 'often', 'into', 'usually', 'full', 'lack', 'lacking',
  'capable', 'causing', 'showing', 'related', 'relating', 'used', 'give', 'giving',
  'take', 'taking', 'action', 'process', 'manner', 'way', 'time', 'place', 'good',
]);

function extractSenseKeywords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z]{4,}/g) || [];
  return new Set(words.filter((w) => !STOP_SENSE_WORDS.has(w)));
}

function sensesOverlap(a: string, b: string): boolean {
  const ka = extractSenseKeywords(a);
  if (ka.size === 0) return false;
  const kb = extractSenseKeywords(b);
  for (const k of ka) {
    if (kb.has(k)) return true;
  }
  return false;
}

function generateDefinitionQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false
): VariantBuildResult | null {
  const senses = getWordSenses(target);
  if (senses.length === 0) return null;

  const usageSents = buildUsageSentencesForWord(target);
  const unusedUsage = usageSents.filter((s) => !seenSet.has(s.sig));
  const sentencePool = unusedUsage.length > 0 ? unusedUsage : usageSents;

  const variants: Array<{
    sense: string;
    prompt: string;
    exampleUsed?: string;
    sentBn?: string;
    whyBn?: string;
    sentSig?: string;
    isSent?: boolean;
    tag: string;
  }> = [];

  senses.forEach((sense, sIdx) => {
    sentencePool.slice(0, 8).forEach((sent) => {
      variants.push({
        sense,
        prompt: `In the sentence: "${sent.full}"\nWhat is the precise meaning of "${target.w}"?`,
        exampleUsed: sent.full,
        sentBn: sent.bn,
        whyBn: sent.whyBn,
        sentSig: sent.sig,
        isSent: true,
        tag: `var:english_definition:${target.id}:fs-${sIdx}-${sent.idSuffix}`,
      });
    });
    variants.push({
      sense,
      prompt: `Select the accurate English definition of "${target.w}" (${target.p}):`,
      tag: `var:english_definition:${target.id}:d-${sIdx}`,
    });
    variants.push({
      sense,
      prompt: `Which definition accurately describes "${target.w}" (${target.p})?`,
      tag: `var:english_definition:${target.id}:sa-${sIdx}`,
    });
    variants.push({
      sense,
      prompt: `What is the standard dictionary meaning of "${target.w}" (${target.p})?`,
      tag: `var:english_definition:${target.id}:ac-${sIdx}`,
    });
  });

  const unseenAll = shuffleArray(variants).filter(
    (v) => !seenSet.has(v.tag) && (!v.sentSig || !seenSet.has(v.sentSig))
  );
  const unseenSent = unseenAll.filter((v) => v.isSent);
  const unseenDirect = unseenAll.filter((v) => !v.isSent);
  const picked =
    (idx % 2 === 0
      ? unseenDirect[0] || unseenSent[0] || unseenAll[0]
      : unseenSent[0] || unseenDirect[0] || unseenAll[0]) ||
    (allowReuseFallback ? shuffleArray(variants)[0] : undefined);
  if (!picked) return null;

  const distractorCandidates = pickDistinctDistractorWords(
    target,
    allWords,
    24,
    difficulty,
    true,
    studiedPool
  );
  const optionMeta: Record<string, OptionMetaHint> = {
    [picked.sense]: { wordObj: target },
  };
  const pairs = distractorCandidates
    .map((dw) => {
      const text = (difficulty === 'hard' ? dw.m.split('/')[0].trim() : dw.s).trim();
      return { text, dw };
    })
    .filter((p) => p.text.length >= 6);

  pairs.forEach((p) => {
    if (!optionMeta[p.text]) optionMeta[p.text] = { wordObj: p.dw };
  });

  const nonOverlapping = pairs.filter((p) => !sensesOverlap(picked.sense, p.text));
  const lengthMatched = (nonOverlapping.length >= 3 ? nonOverlapping : pairs)
    .sort((a, b) => Math.abs(a.text.length - picked.sense.length) - Math.abs(b.text.length - picked.sense.length))
    .map((p) => p.text);

  const built = buildOptions(picked.sense, lengthMatched);
  if (!built) return null;

  return {
    variantKey: picked.tag,
    sentenceSig: picked.sentSig,
    sentenceFull: picked.exampleUsed,
    optionMeta,
    question: {
      id: `gen-def-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'english_definition',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt: picked.prompt,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" is defined as: ${target.m}.${picked.exampleUsed ? ` Usage: "${picked.exampleUsed}"` : ''}`,
    },
  };
}

function generateFindCorrectWordQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false
): VariantBuildResult | null {
  const escapedTarget = target.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const leakRe = new RegExp(`\\b${escapedTarget}\\b`, 'i');
  const senses = getWordSenses(target).filter((s) => !leakRe.test(s));
  if (senses.length === 0) return null;

  const variants: Array<{
    prompt: string;
    def: string;
    tag: string;
  }> = [];

  senses.forEach((def, sIdx) => {
    variants.push({
      def,
      prompt: `Which English word matches this meaning: "${def}"?`,
      tag: `var:find_correct_word:${target.id}:m-${sIdx}`,
    });
    variants.push({
      def,
      prompt: `Identify the ${target.p} accurately defined as: "${def}"`,
      tag: `var:find_correct_word:${target.id}:p-${sIdx}`,
    });
    variants.push({
      def,
      prompt: `Which single word best describes this situation or concept: "${def}"?`,
      tag: `var:find_correct_word:${target.id}:sit-${sIdx}`,
    });
    variants.push({
      def,
      prompt: `Choose the English ${target.p} defined as: "${def}"`,
      tag: `var:find_correct_word:${target.id}:a-${sIdx}`,
    });
  });

  const unseenAll = shuffleArray(variants).filter((v) => !seenSet.has(v.tag));
  const picked = unseenAll[0] || (allowReuseFallback ? shuffleArray(variants)[0] : undefined);
  if (!picked) return null;

  const distractors = pickDistinctDistractorWords(
    target,
    allWords,
    10,
    difficulty,
    true,
    studiedPool,
    false
  );
  const optionMeta: Record<string, OptionMetaHint> = {
    [target.w]: { wordObj: target },
  };
  distractors.forEach((dw) => {
    optionMeta[dw.w] = { wordObj: dw };
  });

  const built = buildOptions(
    target.w,
    distractors.map((dw) => dw.w)
  );
  if (!built) return null;

  return {
    variantKey: picked.tag,
    optionMeta,
    question: {
      id: `gen-fcw-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'find_correct_word',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt: picked.prompt,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" (${target.p}) means "${picked.def}".`,
    },
  };
}

function generateOddWordQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false,
  wordPosSetLookup?: Map<string, Set<string>>
): VariantBuildResult | null {
  if (target.sy.length < 2) return null;

  const variants: Array<{ cluster: string[]; odd: string; oddWordObj?: VocabWord; stemIdx: number; tag: string }> = [];
  const sortedSyns =
    difficulty === 'easy'
      ? shuffleArray(target.sy)
      : [...target.sy].sort((a, b) => b.length - a.length);
  const clusterA = [target.w, sortedSyns[0], sortedSyns[1]];
  const clusterB =
    target.sy.length >= 3 ? [sortedSyns[0], sortedSyns[1], sortedSyns[2]] : clusterA;

  const validAnts = getValidAntonyms(target, wordPosSetLookup);
  validAnts.forEach((ant, aIdx) => {
    variants.push({
      cluster: aIdx % 2 === 0 ? clusterA : clusterB,
      odd: ant,
      stemIdx: aIdx % 2,
      tag: `var:find_odd_word:${target.id}:ant-${aIdx}`,
    });
    variants.push({
      cluster: aIdx % 2 === 0 ? clusterB : clusterA,
      odd: ant,
      stemIdx: 2 + (aIdx % 2),
      tag: `var:find_odd_word:${target.id}:ant2-${aIdx}`,
    });
  });

  const distantWords = pickDistinctDistractorWords(
    target,
    allWords,
    10,
    difficulty,
    true,
    studiedPool
  );
  distantWords.slice(0, 6).forEach((dw, dIdx) => {
    variants.push({
      cluster: dIdx % 2 === 0 ? clusterA : clusterB,
      odd: dw.w,
      oddWordObj: dw,
      stemIdx: dIdx % 4,
      tag: `var:find_odd_word:${target.id}:far-${dw.id}`,
    });
  });

  if (variants.length === 0) return null;

  const unseen = shuffleArray(variants).filter((v) => !seenSet.has(v.tag));
  const picked = unseen[0] || (allowReuseFallback ? shuffleArray(variants)[0] : undefined);
  if (!picked) return null;

  const built = buildOptions(picked.odd, picked.cluster);
  if (!built) return null;

  const optionMeta: Record<string, OptionMetaHint> = {
    [target.w]: { wordObj: target },
  };
  if (picked.oddWordObj) {
    optionMeta[picked.odd] = { wordObj: picked.oddWordObj };
  }

  const stems = [
    'Identify the odd word whose meaning differs from the other three:',
    'Three of these words are closely related in meaning. Which one does NOT belong?',
    'Select the single word that does NOT share the core sense of the group:',
    'Which option has a contrasting or unrelated meaning compared to the other three?',
  ];

  return {
    variantKey: picked.tag,
    optionMeta,
    question: {
      id: `gen-odd-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'find_odd_word',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt: stems[picked.stemIdx],
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${picked.cluster.join('", "')}" share closely related meanings (around "${target.w}": ${target.s}), whereas "${picked.odd}" does not belong to that group.`,
    },
  };
}

function generateOneWordSubQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false
): VariantBuildResult | null {
  const escapedTarget = target.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const leakRe = new RegExp(`\\b${escapedTarget}\\b`, 'i');
  const senses = getWordSenses(target)
    .map((p) => p.replace(/\.$/, ''))
    .filter((p) => p.length >= 10 && !leakRe.test(p));
  if (senses.length === 0) return null;

  const variants: Array<{
    phrase: string;
    prompt: string;
    tag: string;
  }> = [];

  senses.forEach((phrase, sIdx) => {
    variants.push({
      phrase,
      prompt: `One-word substitution for: "${phrase}"`,
      tag: `var:one_word_sub:${target.id}:s-${sIdx}`,
    });
    variants.push({
      phrase,
      prompt: `Substitute a single English word for the expression: "${phrase}"`,
      tag: `var:one_word_sub:${target.id}:f-${sIdx}`,
    });
    variants.push({
      phrase,
      prompt: `Which single English term expresses: "${phrase}"?`,
      tag: `var:one_word_sub:${target.id}:c-${sIdx}`,
    });
    variants.push({
      phrase,
      prompt: `Give one word that means: "${phrase}"`,
      tag: `var:one_word_sub:${target.id}:g-${sIdx}`,
    });
  });

  const unseenAll = shuffleArray(variants).filter((v) => !seenSet.has(v.tag));
  const picked = unseenAll[0] || (allowReuseFallback ? shuffleArray(variants)[0] : undefined);
  if (!picked) return null;

  const distractors = pickDistinctDistractorWords(
    target,
    allWords,
    10,
    difficulty,
    true,
    studiedPool,
    false
  );
  const optionMeta: Record<string, OptionMetaHint> = {
    [target.w]: { wordObj: target },
  };
  distractors.forEach((dw) => {
    optionMeta[dw.w] = { wordObj: dw };
  });

  const built = buildOptions(
    target.w,
    distractors.map((dw) => dw.w)
  );
  if (!built) return null;

  return {
    variantKey: picked.tag,
    optionMeta,
    question: {
      id: `gen-ows-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'one_word_sub',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt: picked.prompt,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" (${target.p}) means "${picked.phrase}".`,
    },
  };
}

function generateFillBlankQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false,
  wordPosSetLookup?: Map<string, Set<string>>,
  wordByToken?: Map<string, VocabWord>
): VariantBuildResult | null {
  const blankSents = buildFillBlankSentences(target, wordPosSetLookup, wordByToken);
  if (blankSents.length === 0) return null;

  const { isScoped, studiedLowerWords } = getStudiedFilterSets(studiedPool, allWords);

  const sentenceVariants = blankSents.map((fs) => ({
    sentence: fs.cloze,
    full: fs.full,
    bn: fs.bn,
    whyBn: fs.whyBn,
    sig: fs.sig,
    tag: `var:fill_blank:${target.id}:${fs.idSuffix}`,
    extraForbidden: fs.extraForbidden,
  }));

  const unseen = shuffleArray(
    sentenceVariants.filter((v) => !seenSet.has(v.tag) && !seenSet.has(v.sig))
  );
  const picked = unseen[0] || (allowReuseFallback ? shuffleArray(sentenceVariants)[0] : undefined);
  if (!picked) return null;

  const targetPos = resolveContextualPOS(target);
  const targetVerbClass = targetPos === 'verb' && isSingleWord(target.w) ? classifyVerbSemantic(target) : null;
  const distractorPool = pickDistinctDistractorWords(
    target,
    allWords,
    24,
    difficulty,
    true,
    studiedPool,
    true
  ).filter((dw) => {
    if (picked.extraForbidden && normalizeToken(dw.w) === normalizeToken(picked.extraForbidden)) {
      return false;
    }
    if (hasSemanticOverlap(target, dw)) return false;
    const dwPos = resolveContextualPOS(dw);
    if (dwPos !== targetPos && !parseAllPOS(dw.p).has(targetPos)) return false;
    if (targetPos === 'verb' && targetVerbClass && targetVerbClass !== 'unclassified') {
      if (targetVerbClass === 'prep_intransitive') return false;
      const isTransTarget = ['psych_person', 'reproach_person', 'conceal_item', 'problem_intensity', 'claim_evidence', 'rule_agreement', 'speech_imply'].includes(targetVerbClass);
      const dwTrans = inferVerbTransitivity(dw);
      if (isTransTarget && dwTrans !== 'transitive') return false;
      if (!isTransTarget && dwTrans !== 'intransitive') return false;
    }
    return true;
  });

  // Backfill from allWords (same POS + non-overlapping) if studied pool didn't yield 3 grammatically fit options
  let finalDistractorObjs = distractorPool;
  if (finalDistractorObjs.length < 3 && studiedPool && studiedPool.length < allWords.length) {
    const extraSamePos = pickDistinctDistractorWords(
      target,
      allWords,
      16,
      difficulty,
      true,
      allWords,
      true
    ).filter((dw) => {
      if (finalDistractorObjs.some((e) => e.id === dw.id)) return false;
      if (picked.extraForbidden && normalizeToken(dw.w) === normalizeToken(picked.extraForbidden)) return false;
      if (hasSemanticOverlap(target, dw)) return false;
      const dwPos = resolveContextualPOS(dw);
      if (dwPos !== targetPos && !parseAllPOS(dw.p).has(targetPos)) return false;
      if (targetPos === 'verb' && targetVerbClass && targetVerbClass !== 'unclassified') {
        const isTransTarget = ['psych_person', 'reproach_person', 'conceal_item', 'problem_intensity', 'claim_evidence', 'rule_agreement', 'speech_imply'].includes(targetVerbClass);
        const dwTrans = inferVerbTransitivity(dw);
        if (isTransTarget && dwTrans !== 'transitive') return false;
        if (!isTransTarget && dwTrans !== 'intransitive') return false;
      }
      return true;
    });
    finalDistractorObjs = [...finalDistractorObjs, ...extraSamePos];
  }

  const optionMeta: Record<string, OptionMetaHint> = {
    [target.w]: { wordObj: target },
  };
  finalDistractorObjs.forEach((dw) => {
    optionMeta[dw.w] = { wordObj: dw };
  });

  const validSingleAnts = getValidAntonyms(target, wordPosSetLookup).filter(
    (a) =>
      isSingleWord(a) &&
      (!picked.extraForbidden || normalizeToken(a) !== normalizeToken(picked.extraForbidden))
  );
  const combinedDistractors: string[] = [];
  if (difficulty !== 'easy' && validSingleAnts.length > 0 && finalDistractorObjs.length >= 2) {
    const usableAnt =
      isScoped && studiedLowerWords
        ? validSingleAnts.find((a) => studiedLowerWords.has(normalizeToken(a)))
        : validSingleAnts[0];
    if (usableAnt) combinedDistractors.push(usableAnt);
  }
  finalDistractorObjs.forEach((dw) => combinedDistractors.push(dw.w));

  const built = buildOptions(target.w, combinedDistractors);
  if (!built) return null;

  const stems = [
    `Complete the sentence with the most fitting word:\n"${picked.sentence}"`,
    `Choose the word that best fills the blank:\n"${picked.sentence}"`,
    `Fill in the blank with the most appropriate word:\n"${picked.sentence}"`,
  ];

  return {
    variantKey: picked.tag,
    sentenceSig: picked.sig,
    sentenceFull: picked.full,
    optionMeta,
    question: {
      id: `gen-fill-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'fill_blank',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt: stems[idx % stems.length],
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `"${target.w}" (${target.s}) completes the sentence accurately: "${picked.full}"`,
    },
  };
}

function generateSpellingQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allRealWordSet?: Set<string>,
  allowReuseFallback: boolean = false
): VariantBuildResult | null {
  if (target.w.includes(' ') || target.w.length < 6) return null;
  const wrongSpellings = createSpellingMisspellings(target.w).filter(
    (v) => !allRealWordSet || !allRealWordSet.has(normalizeToken(v))
  );
  if (wrongSpellings.length < 1) return null;

  const { isScoped, studiedIds } = getStudiedFilterSets(studiedPool, allWords);

  const candidates: Array<{ mode: 'correct' | 'misspelled'; subIdx: number; tag: string }> = [
    { mode: 'correct', subIdx: 0, tag: `var:correct_spelling:${target.id}:correct-0` },
  ];
  if (wrongSpellings.length >= 2) {
    candidates.push({ mode: 'correct', subIdx: 1, tag: `var:correct_spelling:${target.id}:correct-1` });
  }
  wrongSpellings.forEach((_, mIdx) => {
    candidates.push({ mode: 'misspelled', subIdx: mIdx, tag: `var:correct_spelling:${target.id}:mis-${mIdx}` });
  });

  const unseen = shuffleArray(candidates).filter((c) => !seenSet.has(c.tag));
  const picked = unseen[0] || (allowReuseFallback ? shuffleArray(candidates)[0] : undefined);
  if (!picked) return null;

  if (picked.mode === 'misspelled') {
    const misspelled = wrongSpellings[picked.subIdx] || wrongSpellings[0];
    const studiedOthers =
      isScoped && studiedIds
        ? shuffleArray(
            allWords.filter(
              (w) =>
                studiedIds.has(w.id) &&
                w.id !== target.id &&
                !w.w.includes(' ') &&
                w.w.length >= 5 &&
                normalizeToken(w.w) !== normalizeToken(misspelled)
            )
          )
        : [];
    const trickyPool = shuffleArray(
      allWords.filter(
        (w) =>
          w.id !== target.id &&
          !w.w.includes(' ') &&
          w.w.length >= 8 &&
          normalizeToken(w.w) !== normalizeToken(misspelled) &&
          (/(.)\1|ie|ei|ence|ance|ible|able|ous|ph|sc|qu/i.test(w.w) || w.d >= 50)
      )
    );
    const fallbackPool = shuffleArray(
      allWords.filter(
        (w) =>
          w.id !== target.id &&
          !w.w.includes(' ') &&
          w.w.length >= 6 &&
          normalizeToken(w.w) !== normalizeToken(misspelled)
      )
    );
    const validWordObjs =
      studiedOthers.length >= 3
        ? studiedOthers.slice(0, 8)
        : [...studiedOthers, ...trickyPool, ...fallbackPool].slice(0, 12);

    const optionMeta: Record<string, OptionMetaHint> = {
      [misspelled]: { wordObj: target, isMisspelled: true, misspelledOf: target.w },
    };
    validWordObjs.forEach((wo) => {
      optionMeta[wo.w] = { wordObj: wo };
    });

    const built = buildOptions(
      misspelled,
      validWordObjs.map((w) => w.w)
    );
    if (built) {
      return {
        variantKey: picked.tag,
        optionMeta,
        question: {
          id: `gen-spell-mis-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          category: 'correct_spelling',
          difficulty,
          wordId: target.id,
          targetWord: target.w,
          prompt:
            picked.subIdx % 2 === 0
              ? 'Which of the following English words is SPELLED INCORRECTLY?'
              : 'Spot the misspelled word among these four options:',
          options: built.options,
          correctIndex: built.correctIndex,
          explanation: `"${misspelled}" is misspelled; the correct spelling is "${target.w}" (${target.p}: ${target.s}).`,
        },
      };
    }
  }

  if (wrongSpellings.length < 3) return null;
  const rotatedWrong =
    picked.subIdx === 1 && wrongSpellings.length >= 2
      ? [wrongSpellings[1], wrongSpellings[0], ...wrongSpellings.slice(2)]
      : wrongSpellings;
  const optionMeta: Record<string, OptionMetaHint> = {
    [target.w]: { wordObj: target },
  };
  rotatedWrong.forEach((ws) => {
    optionMeta[ws] = { wordObj: target, isMisspelled: true, misspelledOf: target.w };
  });

  const built = buildOptions(target.w, rotatedWrong);
  if (!built) return null;

  return {
    variantKey: picked.tag,
    optionMeta,
    question: {
      id: `gen-spell-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      category: 'correct_spelling',
      difficulty,
      wordId: target.id,
      targetWord: target.w,
      prompt:
        picked.subIdx === 0
          ? 'Select the correctly spelled English word:'
          : 'Which option shows the standard accurate English spelling?',
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `The standard English spelling is "${target.w}" (${target.p}: ${target.s}).`,
    },
  };
}

function generateDynamicAnalogyQuestion(
  target: VocabWord,
  allWords: VocabWord[],
  difficulty: DifficultyLevel,
  idx: number,
  seenSet: Set<string>,
  studiedPool?: VocabWord[],
  allowReuseFallback: boolean = false,
  wordPosSetLookup?: Map<string, Set<string>>
): VariantBuildResult | null {
  if (!isSingleWord(target.w)) return null;

  const { isScoped, studiedIds } = getStudiedFilterSets(studiedPool, allWords);

  const ant = getValidAntonyms(target, wordPosSetLookup).find(isSingleWord);
  const syn = target.sy.find(isSingleWord);

  const candidates: Array<{
    type: 'ant-fwd' | 'ant-rev' | 'syn-fwd' | 'syn-rev';
    term: string;
    tag: string;
  }> = [];

  if (ant) {
    candidates.push({ type: 'ant-fwd', term: ant, tag: `var:analogy:${target.id}:ant` });
    candidates.push({ type: 'ant-rev', term: ant, tag: `var:analogy:${target.id}:ant-rev` });
  }
  if (syn) {
    candidates.push({ type: 'syn-fwd', term: syn, tag: `var:analogy:${target.id}:syn` });
    candidates.push({ type: 'syn-rev', term: syn, tag: `var:analogy:${target.id}:syn-rev` });
  }

  if (candidates.length === 0) return null;

  const unseen = shuffleArray(candidates).filter((c) => !seenSet.has(c.tag));
  const picked = unseen[0] || (allowReuseFallback ? shuffleArray(candidates)[0] : undefined);
  if (!picked) return null;

  const eligiblePairWords = allWords.filter(
    (w) =>
      w.id !== target.id &&
      isSingleWord(w.w) &&
      getValidAntonyms(w, wordPosSetLookup).some(isSingleWord) &&
      w.sy.some(isSingleWord)
  );
  const studiedPairWords =
    isScoped && studiedIds
      ? shuffleArray(eligiblePairWords.filter((w) => studiedIds.has(w.id)))
      : [];
  const otherPairWords = shuffleArray(
    eligiblePairWords.filter(
      (w) => (!studiedIds || !studiedIds.has(w.id)) && (difficulty === 'easy' || w.d >= 45 || w.k === 1)
    )
  );
  const pairPool = [...studiedPairWords, ...otherPairWords, ...shuffleArray(eligiblePairWords)];
  const matchWord = pairPool[0];
  const trapWord = pairPool.find(
    (w) => w.id !== matchWord?.id && !hasSemanticOverlap(matchWord, w)
  );
  if (!matchWord || !trapWord || pairPool.length < 8) return null;

  const isUnrelatedPair = (a: VocabWord, b: VocabWord): boolean => {
    if (a.id === b.id) return false;
    if (hasSemanticOverlap(a, b)) return false;
    const na = normalizeToken(a.w);
    const nb = normalizeToken(b.w);
    if (a.an.some((x) => normalizeToken(x) === nb)) return false;
    if (b.an.some((x) => normalizeToken(x) === na)) return false;
    if (sensesOverlap(`${a.s} ${a.m}`, `${b.s} ${b.m}`)) return false;
    return true;
  };

  const unrelatedCandidates = shuffleArray(pairPool.slice(2));
  let u1A: VocabWord | undefined;
  let u1B: VocabWord | undefined;
  let u2A: VocabWord | undefined;
  let u2B: VocabWord | undefined;
  for (let i = 0; i < unrelatedCandidates.length - 1; i++) {
    const a = unrelatedCandidates[i];
    const b = unrelatedCandidates.find((x, j) => j > i && isUnrelatedPair(a, x));
    if (b) {
      if (!u1A) {
        u1A = a;
        u1B = b;
      } else if (a.id !== u1A.id && a.id !== u1B!.id && b.id !== u1A.id && b.id !== u1B!.id) {
        u2A = a;
        u2B = b;
        break;
      }
    }
  }
  if (!u1A || !u1B || !u2A || !u2B) return null;

  const unrelatedPair1 = `${u1A.w} : ${u1B.w}`;
  const unrelatedPair2 = `${u2A.w} : ${u2B.w}`;

  if (picked.type === 'ant-fwd' || picked.type === 'ant-rev') {
    const mAnt = getValidAntonyms(matchWord, wordPosSetLookup).find(isSingleWord);
    const trapSyn = trapWord.sy.find(isSingleWord);
    if (!mAnt || !trapSyn) return null;
    const isRev = picked.type === 'ant-rev';
    const correctPair = isRev ? `${mAnt} : ${matchWord.w}` : `${matchWord.w} : ${mAnt}`;
    const oppositeTrap = isRev ? `${trapSyn} : ${trapWord.w}` : `${trapWord.w} : ${trapSyn}`;
    const built = buildOptions(correctPair, [oppositeTrap, unrelatedPair1, unrelatedPair2]);
    if (built) {
      return {
        variantKey: picked.tag,
        question: {
          id: `gen-ana-ant-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          category: 'analogy',
          difficulty,
          wordId: target.id,
          targetWord: target.w,
          prompt: isRev
            ? `${picked.term.toUpperCase()} : ${target.w.toUpperCase()} ::`
            : `${target.w.toUpperCase()} : ${picked.term.toUpperCase()} ::`,
          options: built.options,
          correctIndex: built.correctIndex,
          explanation: `${isRev ? `${picked.term} and ${target.w}` : `${target.w} and ${picked.term}`} are antonyms (opposites), directly matching "${correctPair}".`,
        },
      };
    }
  } else {
    const mSyn = matchWord.sy.find(isSingleWord);
    const trapAnt = getValidAntonyms(trapWord, wordPosSetLookup).find(isSingleWord);
    if (!mSyn || !trapAnt) return null;
    const isRev = picked.type === 'syn-rev';
    const correctPair = isRev ? `${mSyn} : ${matchWord.w}` : `${matchWord.w} : ${mSyn}`;
    const oppositeTrap = isRev ? `${trapAnt} : ${trapWord.w}` : `${trapWord.w} : ${trapAnt}`;
    const built = buildOptions(correctPair, [oppositeTrap, unrelatedPair1, unrelatedPair2]);
    if (built) {
      return {
        variantKey: picked.tag,
        question: {
          id: `gen-ana-syn-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          category: 'analogy',
          difficulty,
          wordId: target.id,
          targetWord: target.w,
          prompt: isRev
            ? `${picked.term.toUpperCase()} : ${target.w.toUpperCase()} ::`
            : `${target.w.toUpperCase()} : ${picked.term.toUpperCase()} ::`,
          options: built.options,
          correctIndex: built.correctIndex,
          explanation: `${isRev ? `${picked.term} and ${target.w}` : `${target.w} and ${picked.term}`} are close synonyms, matching "${correctPair}".`,
        },
      };
    }
  }

  return null;
}

const SKIP_TARGET_LEAK_FORMATS = new Set([
  'error_identification',
  'sentence_correction',
  'choose_correct_sentence',
  'word_formation',
  'confusable_words',
  'polysemous_context',
  'reading_comprehension',
  'contextual_incorrect_usage',
]);

const PREFER_CURATED_HINT_FORMATS = new Set([
  'error_identification',
  'sentence_correction',
  'choose_correct_sentence',
  'word_formation',
  'confusable_words',
  'polysemous_context',
  'reading_comprehension',
  'contextual_incorrect_usage',
]);

function pickFromCuratedBank(
  bank: CuratedMCQItem[],
  category: PracticeCategory,
  difficulty: DifficultyLevel,
  seenSet: Set<string>,
  sessionUsedIds: Set<string>,
  priorityTargetWords?: Set<string>,
  masteredTargetWords?: Set<string>,
  allowedTargetWords?: Set<string>,
  wordByToken?: Map<string, VocabWord>,
  allowReuseFallback: boolean = false,
  usedTargetWordsInBatch?: Set<string>,
  maxWordCap: number = 1,
  wordCountInBatch?: Map<string, number>
): VariantBuildResult | null {
  const tagFor = (item: CuratedMCQItem) => `curated:${category}:${item.id}`;
  const standaloneBank = bank.filter((item) => !item.passageGroupId);
  const scopedBank = allowedTargetWords
    ? standaloneBank.filter((item) => item.targetWord && allowedTargetWords.has(normalizeToken(item.targetWord)))
    : standaloneBank;
  if (scopedBank.length === 0) return null;

  const isTargetEligibleForBatch = (item: CuratedMCQItem): boolean => {
    const normTw = item.targetWord ? normalizeToken(item.targetWord) : '';
    if (!normTw) return true;
    const matched = wordByToken?.get(normTw);
    if (matched && wordCountInBatch && (wordCountInBatch.get(matched.id) || 0) >= maxWordCap) {
      return false;
    }
    if (maxWordCap <= 1 && usedTargetWordsInBatch?.has(normTw)) {
      return false;
    }
    return true;
  };

  const eligibleBank = scopedBank.filter(isTargetEligibleForBatch);
  if (eligibleBank.length === 0) return null;

  const diffFiltered = eligibleBank.filter((item) => item.difficulty === difficulty);
  const prioritized = diffFiltered.length >= 2 ? diffFiltered : eligibleBank;

  const orderByMastery = (items: CuratedMCQItem[]): CuratedMCQItem[] => {
    const uncoveredFirst: CuratedMCQItem[] = [];
    const priorityItems: CuratedMCQItem[] = [];
    const regularItems: CuratedMCQItem[] = [];
    const masteredItems: CuratedMCQItem[] = [];
    for (const item of items) {
      const normTw = item.targetWord ? normalizeToken(item.targetWord) : '';
      const twLower = item.targetWord?.trim().toLowerCase();
      if (normTw && usedTargetWordsInBatch && !usedTargetWordsInBatch.has(normTw)) {
        uncoveredFirst.push(item);
      } else if (twLower && masteredTargetWords?.has(twLower)) {
        masteredItems.push(item);
      } else if (twLower && priorityTargetWords?.has(twLower)) {
        priorityItems.push(item);
      } else {
        regularItems.push(item);
      }
    }
    return [...uncoveredFirst, ...priorityItems, ...regularItems, ...masteredItems];
  };

  let pool = orderByMastery(
    shuffleArray(prioritized).filter(
      (item) => !sessionUsedIds.has(item.id) && !seenSet.has(tagFor(item))
    )
  );

  if (pool.length === 0) {
    pool = orderByMastery(
      shuffleArray(eligibleBank).filter(
        (item) => !sessionUsedIds.has(item.id) && !seenSet.has(tagFor(item))
      )
    );
  }

  if (
    pool.length === 0 &&
    (allowReuseFallback ||
      (!allowedTargetWords &&
        (category === 'prepositions' || category === 'group_verbs' || category === 'phrases_idioms')))
  ) {
    if (!allowedTargetWords) {
      clearHistoryPrefix(`tier:${difficulty}:curated:${category}:`);
      clearHistoryPrefix(`curated:${category}:`);
      for (const k of Array.from(seenSet)) {
        if (k.startsWith(`curated:${category}:`)) seenSet.delete(k);
      }
    }
    pool = orderByMastery(
      shuffleArray(eligibleBank).filter((item) => !sessionUsedIds.has(item.id))
    );
  }

  const chosen = pool[0];
  if (!chosen) return null;
  sessionUsedIds.add(chosen.id);

  const matchedWord = chosen.targetWord
    ? wordByToken?.get(normalizeToken(chosen.targetWord))
    : undefined;

  const optionMeta: Record<string, OptionMetaHint> = {};
  if (chosen.optionMeta) {
    for (const [optKey, meta] of Object.entries(chosen.optionMeta)) {
      const linked = wordByToken?.get(normalizeToken(optKey));
      optionMeta[optKey] = {
        wordObj: linked,
        englishMeaning: meta.en,
        banglaMeaning: meta.bn,
        whyIncorrect: meta.why,
      };
    }
  }

  if (category === 'phrases_idioms' && Math.random() < 0.35 && !chosen.optionMeta) {
    const revTag = `curated:${category}:${chosen.id}:rev`;
    const quoteMatch = chosen.prompt.match(/"([^"]+)"/);
    if (quoteMatch && quoteMatch[1] && !seenSet.has(revTag)) {
      const correctIdiom = quoteMatch[1];
      const meaning = chosen.options[chosen.correctIndex];
      const otherIdioms = shuffleArray(
        bank
          .filter((b) => b.id !== chosen.id)
          .map((b) => b.prompt.match(/"([^"]+)"/)?.[1])
          .filter((x): x is string => Boolean(x))
      );
      const builtRev = buildOptions(correctIdiom, otherIdioms);
      if (builtRev) {
        return {
          variantKey: revTag,
          skipStrictAntonymDatasetCheck: true,
          whyItFits: chosen.whyItFits,
          curatedPartOfSpeech: chosen.partOfSpeech,
          curatedSynonyms: chosen.synonyms,
          curatedAntonyms: chosen.antonyms,
          sentenceFull: chosen.exampleSentence,
          question: {
            id: `${chosen.id}-rev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            category,
            difficulty: chosen.difficulty,
            wordId: matchedWord?.id,
            targetWord: chosen.targetWord,
            prompt: `Which English idiom means: "${meaning}"?`,
            options: builtRev.options,
            correctIndex: builtRev.correctIndex,
            explanation: chosen.explanation,
          },
        };
      }
    }
  }

  const correctText = chosen.options[chosen.correctIndex];
  const distractors = chosen.options.filter((_, i) => i !== chosen.correctIndex);
  const built = buildOptions(correctText, distractors);

  return {
    variantKey: tagFor(chosen),
    skipStrictAntonymDatasetCheck: true,
    questionFormat: chosen.questionFormat,
    skipTargetLeakCheck: Boolean(chosen.questionFormat && SKIP_TARGET_LEAK_FORMATS.has(chosen.questionFormat)),
    whyItFits: chosen.whyItFits,
    curatedPartOfSpeech: chosen.partOfSpeech,
    curatedSynonyms: chosen.synonyms,
    curatedAntonyms: chosen.antonyms,
    sentenceFull: chosen.exampleSentence,
    optionMeta: Object.keys(optionMeta).length > 0 ? optionMeta : undefined,
    question: {
      id: `${chosen.id}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      category,
      difficulty: chosen.difficulty,
      wordId: matchedWord?.id,
      targetWord: chosen.targetWord,
      questionFormat: chosen.questionFormat,
      prompt: chosen.prompt,
      options: built ? built.options : chosen.options,
      correctIndex: built ? built.correctIndex : chosen.correctIndex,
      explanation: chosen.explanation,
    },
  };
}

function pickPassageClozeGroup(
  bank: CuratedMCQItem[],
  difficulty: DifficultyLevel,
  remainingSlots: number,
  seenSet: Set<string>,
  sessionUsedIds: Set<string>,
  allowedTargetWords?: Set<string>,
  wordByToken?: Map<string, VocabWord>,
  allowReuseFallback: boolean = false
): VariantBuildResult[] | null {
  if (remainingSlots < 3) return null;

  const groupsMap = new Map<string, CuratedMCQItem[]>();
  for (const item of bank) {
    if (!item.passageGroupId) continue;
    const list = groupsMap.get(item.passageGroupId) || [];
    list.push(item);
    groupsMap.set(item.passageGroupId, list);
  }
  if (groupsMap.size === 0) return null;

  const eligibleGroups: CuratedMCQItem[][] = [];
  for (const rawGroup of groupsMap.values()) {
    const group = [...rawGroup].sort((a, b) => (a.passageOrder ?? 0) - (b.passageOrder ?? 0));
    if (group.length < 3 || group.length > remainingSlots) continue;
    if (group.some((item) => sessionUsedIds.has(item.id))) continue;
    if (!allowReuseFallback && group.some((item) => seenSet.has(`curated:fill_blank:${item.id}`))) {
      continue;
    }
    if (allowedTargetWords) {
      const allInScope = group.every(
        (item) => !item.targetWord || allowedTargetWords.has(normalizeToken(item.targetWord))
      );
      if (!allInScope) continue;
    }
    eligibleGroups.push(group);
  }

  if (eligibleGroups.length === 0) return null;

  const diffMatched = eligibleGroups.filter((g) => g.some((item) => item.difficulty === difficulty));
  const pool = shuffleArray(diffMatched.length > 0 ? diffMatched : eligibleGroups);
  const chosenGroup = pool[0];
  if (!chosenGroup) return null;

  return chosenGroup.map((chosen) => {
    const matchedWord = chosen.targetWord
      ? wordByToken?.get(normalizeToken(chosen.targetWord))
      : undefined;

    const optionMeta: Record<string, OptionMetaHint> = {};
    if (chosen.optionMeta) {
      for (const [optKey, meta] of Object.entries(chosen.optionMeta)) {
        const linked = wordByToken?.get(normalizeToken(optKey));
        optionMeta[optKey] = {
          wordObj: linked,
          englishMeaning: meta.en,
          banglaMeaning: meta.bn,
          whyIncorrect: meta.why,
        };
      }
    }

    const correctText = chosen.options[chosen.correctIndex];
    const distractors = chosen.options.filter((_, i) => i !== chosen.correctIndex);
    const built = buildOptions(correctText, distractors);

    return {
      variantKey: `curated:fill_blank:${chosen.id}`,
      skipStrictAntonymDatasetCheck: true,
      questionFormat: chosen.questionFormat || 'passage_cloze',
      whyItFits: chosen.whyItFits,
      curatedPartOfSpeech: chosen.partOfSpeech,
      curatedSynonyms: chosen.synonyms,
      curatedAntonyms: chosen.antonyms,
      sentenceFull: chosen.exampleSentence,
      optionMeta: Object.keys(optionMeta).length > 0 ? optionMeta : undefined,
      question: {
        id: `${chosen.id}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        category: 'fill_blank',
        difficulty: chosen.difficulty,
        wordId: matchedWord?.id,
        targetWord: chosen.targetWord,
        passageGroupId: chosen.passageGroupId,
        passageOrder: chosen.passageOrder,
        passageTitle: chosen.passageTitle,
        passageText: chosen.passageText,
        questionFormat: chosen.questionFormat || 'passage_cloze',
        prompt: chosen.prompt,
        options: built ? built.options : chosen.options,
        correctIndex: built ? built.correctIndex : chosen.correctIndex,
        explanation: chosen.explanation,
      },
    };
  });
}

function pickReadingCompGroup(
  bank: CuratedMCQItem[],
  difficulty: DifficultyLevel,
  remainingSlots: number,
  seenSet: Set<string>,
  sessionUsedIds: Set<string>,
  allowedTargetWords?: Set<string>,
  wordByToken?: Map<string, VocabWord>,
  allowReuseFallback: boolean = false
): VariantBuildResult[] | null {
  if (remainingSlots < 3) return null;

  const groupsMap = new Map<string, CuratedMCQItem[]>();
  for (const item of bank) {
    if (!item.passageGroupId) continue;
    const list = groupsMap.get(item.passageGroupId) || [];
    list.push(item);
    groupsMap.set(item.passageGroupId, list);
  }
  if (groupsMap.size === 0) return null;

  const eligibleGroups: CuratedMCQItem[][] = [];
  for (const rawGroup of groupsMap.values()) {
    const group = [...rawGroup].sort((a, b) => (a.passageOrder ?? 0) - (b.passageOrder ?? 0));
    if (group.length < 3 || group.length > remainingSlots) continue;
    if (group.some((item) => sessionUsedIds.has(item.id))) continue;
    if (!allowReuseFallback && group.some((item) => seenSet.has(`curated:english_definition:${item.id}`))) {
      continue;
    }
    if (allowedTargetWords) {
      const targetItems = group.filter((item) => Boolean(item.targetWord));
      if (
        targetItems.length > 0 &&
        !targetItems.some((item) => allowedTargetWords.has(normalizeToken(item.targetWord!)))
      ) {
        continue;
      }
    }
    eligibleGroups.push(group);
  }

  if (eligibleGroups.length === 0) return null;

  const diffMatched = eligibleGroups.filter((g) => g.some((item) => item.difficulty === difficulty));
  const pool = shuffleArray(diffMatched.length > 0 ? diffMatched : eligibleGroups);
  const chosenGroup = pool[0];
  if (!chosenGroup) return null;

  return chosenGroup.map((chosen) => {
    const matchedWord = chosen.targetWord
      ? wordByToken?.get(normalizeToken(chosen.targetWord))
      : undefined;

    const optionMeta: Record<string, OptionMetaHint> = {};
    if (chosen.optionMeta) {
      for (const [optKey, meta] of Object.entries(chosen.optionMeta)) {
        const linked = wordByToken?.get(normalizeToken(optKey));
        optionMeta[optKey] = {
          wordObj: linked,
          englishMeaning: meta.en,
          banglaMeaning: meta.bn,
          whyIncorrect: meta.why,
        };
      }
    }

    const correctText = chosen.options[chosen.correctIndex];
    const distractors = chosen.options.filter((_, i) => i !== chosen.correctIndex);
    const built = buildOptions(correctText, distractors);

    return {
      variantKey: `curated:english_definition:${chosen.id}`,
      skipStrictAntonymDatasetCheck: true,
      skipTargetLeakCheck: true,
      questionFormat: chosen.questionFormat || 'reading_comprehension',
      whyItFits: chosen.whyItFits,
      curatedPartOfSpeech: chosen.partOfSpeech,
      curatedSynonyms: chosen.synonyms,
      curatedAntonyms: chosen.antonyms,
      sentenceFull: chosen.exampleSentence,
      optionMeta: Object.keys(optionMeta).length > 0 ? optionMeta : undefined,
      question: {
        id: `${chosen.id}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        category: 'english_definition',
        difficulty: chosen.difficulty,
        wordId: matchedWord?.id,
        targetWord: chosen.targetWord,
        passageGroupId: chosen.passageGroupId,
        passageOrder: chosen.passageOrder,
        passageTitle: chosen.passageTitle,
        passageText: chosen.passageText,
        questionFormat: chosen.questionFormat || 'reading_comprehension',
        prompt: chosen.prompt,
        options: built ? built.options : chosen.options,
        correctIndex: built ? built.correctIndex : chosen.correctIndex,
        explanation: chosen.explanation,
      },
    };
  });
}

export interface WordLookupIndex {
  allWords: VocabWord[];
  byWord: Map<string, VocabWord>;
  byToken: Map<string, VocabWord>;
  posSetByToken: Map<string, Set<string>>;
  bySenseNorm: Map<string, VocabWord>;
}

let cachedIndexSource: VocabWord[] | null = null;
let cachedIndexLength = -1;
let cachedLookupIndex: WordLookupIndex | null = null;

export function buildWordLookupIndex(allWords: VocabWord[]): WordLookupIndex {
  if (
    cachedLookupIndex &&
    cachedIndexSource === allWords &&
    cachedIndexLength === allWords.length
  ) {
    return cachedLookupIndex;
  }

  const byWord = new Map<string, VocabWord>();
  const byToken = new Map<string, VocabWord>();
  const posSetByToken = new Map<string, Set<string>>();
  const bySenseNorm = new Map<string, VocabWord>();

  for (const w of allWords) {
    const lower = w.w.trim().toLowerCase();
    const tok = normalizeToken(w.w);
    if (!byWord.has(lower)) byWord.set(lower, w);
    if (tok && !byToken.has(tok)) byToken.set(tok, w);
    if (tok) {
      const existingPos = posSetByToken.get(tok) || new Set<string>();
      for (const p of parseAllPOS(w.p)) existingPos.add(p);
      posSetByToken.set(tok, existingPos);
    }
    const senses = [w.s, ...w.m.split('/')].map((s) => s.trim()).filter(Boolean);
    for (const s of senses) {
      const sn = normalizeToken(s);
      if (sn && !bySenseNorm.has(sn)) bySenseNorm.set(sn, w);
    }
  }

  cachedIndexSource = allWords;
  cachedIndexLength = allWords.length;
  cachedLookupIndex = { allWords, byWord, byToken, posSetByToken, bySenseNorm };
  return cachedLookupIndex;
}

const PREPOSITION_EN_GLOSS: Record<string, { en: string; bn: string }> = {
  to: { en: 'indicating direction, recipient, or attachment', bn: 'দিকে / প্রতি / সাথে' },
  of: { en: 'indicating possession, origin, or association', bn: 'এর / সম্পর্কিত' },
  in: { en: 'indicating location inside, state, or field', bn: 'মধ্যে / ভিতরে' },
  on: { en: 'indicating surface contact, reliance, or topic', bn: 'উপরে / নির্ভর করে' },
  at: { en: 'indicating specific point, target, or skill level', bn: 'প্রতি / অবস্থানে' },
  for: { en: 'indicating purpose, benefit, or duration', bn: 'জন্য / পক্ষে' },
  with: { en: 'indicating accompaniment, instrument, or agreement', bn: 'সাথে / দিয়ে' },
  from: { en: 'indicating origin, separation, or prevention', bn: 'থেকে / হতে' },
  by: { en: 'indicating agent, means, or proximity', bn: 'দ্বারা / পাশে' },
  about: { en: 'concerning a topic or approximate location', bn: 'সম্পর্কে / প্রায়' },
  over: { en: 'indicating superiority, recovery, or movement across', bn: 'উপর দিয়ে / কাটিয়ে' },
  under: { en: 'beneath or subject to authority/conditions', bn: 'নিচে / অধীনে' },
  into: { en: 'expressing movement to inside or investigation', bn: 'ভিতরে / প্রবেশে' },
  against: { en: 'in opposition to or pressing upon', bn: 'বিরুদ্ধে / বিপরীতে' },
  after: { en: 'following in time, pursuit, or resemblance', bn: 'পরে / পেছনে / অনুরূপে' },
  upon: { en: 'elevated contact or reliance', bn: 'উপরে / নির্ভর করে' },
  off: { en: 'away from, cancellation, or separation', bn: 'দূরে / বিচ্ছিন্ন / স্থগিত' },
  up: { en: 'to a higher point, completion, or emergence', bn: 'উপরে / সম্পূর্ণরূপে' },
  out: { en: 'from inside to outside, exhaustion, or discovery', bn: 'বাইরে / প্রকাশে / শেষে' },
  down: { en: 'toward a lower level, reduction, or refusal', bn: 'নিচে / কমানো / প্রত্যাখ্যান' },
  away: { en: 'at a distance or continuous removal', bn: 'দূরে / সরে যাওয়া' },
  through: { en: 'from one side to the other or completion', bn: 'মধ্য দিয়ে / শেষ পর্যন্ত' },
  among: { en: 'in the midst of a group of three or more', bn: 'অনেকের মধ্যে' },
  between: { en: 'in the space separating two items or parties', bn: 'দুইয়ের মাঝে' },
  outside: { en: 'not within the boundaries of; beyond', bn: 'বাইরে / সীমার বাইরে' },
  amid: { en: 'surrounded by or in the middle of', bn: 'মাঝে / বেষ্টিত অবস্থায়' },
  amongst: { en: 'in the middle of a group (literary variant of among)', bn: 'অনেকের মধ্যে' },
};

const RELATION_TERM_WORDS = new Set([
  'to', 'of', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'as', 'into', 'over', 'upon', 'off',
  'up', 'down', 'out', 'away', 'through', 'about', 'after', 'against', 'between', 'among',
]);

function extractQuotedSentenceFromPrompt(prompt: string): string | null {
  const inSentence = prompt.match(/^(?:In the sentence|As used in):\s*"([^"]+)"/i);
  if (inSentence && inSentence[1]) return inSentence[1].trim();
  const lines = prompt.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length >= 2) {
    const second = lines[1].replace(/^["“]|["”]$/g, '').trim();
    if (second.length >= 12) return second;
  }
  const quoted = prompt.match(/"([^"]{12,})"/);
  return quoted && quoted[1] ? quoted[1].trim() : null;
}

function parseOfflineDictEntry(raw: string | undefined): { p: string; s: string; m: string } | null {
  if (!raw) return null;
  const parts = raw.split('|');
  const p = (parts[0] || 'Vocabulary').trim();
  const s = (parts[1] || parts[2] || '').trim();
  const m = (parts[2] || parts[1] || '').trim();
  return { p, s, m };
}

function hasBanglaScript(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

function resolveGraphBanglaMeaning(
  term: string,
  posHint: string | undefined,
  offlineRes: OfflineLookupResult | null | undefined,
  index: WordLookupIndex
): string {
  const clean = term.trim();
  const lower = clean.toLowerCase();

  if (hasBanglaEntry(clean)) {
    const bn = getBanglaMeaning(clean, posHint);
    if (hasBanglaScript(bn)) return bn;
  }

  if (clean.includes(':')) {
    const pairBn = getBanglaMeaning(clean);
    if (hasBanglaScript(pairBn)) return pairBn;
  }

  if (offlineRes) {
    if (offlineRes.kind === 'preposition') {
      if (PREPOSITION_EN_GLOSS[lower]) return PREPOSITION_EN_GLOSS[lower].bn;
      const bn = getBanglaMeaning(lower, 'Preposition');
      if (hasBanglaScript(bn)) return bn;
    }

    if (offlineRes.kind === 'idiom') {
      for (const key of [offlineRes.term, offlineRes.meaning]) {
        if (hasBanglaEntry(key)) {
          const bn = getBanglaMeaning(key);
          if (hasBanglaScript(bn)) return bn;
        }
      }
    }

    if (offlineRes.kind === 'group_verb') {
      if (hasBanglaEntry(offlineRes.term)) {
        const bn = getBanglaMeaning(offlineRes.term);
        if (hasBanglaScript(bn)) return bn;
      }
      if (!offlineRes.isValidPhrasal) {
        const firstTok = lower.split(/\s+/)[0];
        const firstBn = hasBanglaEntry(firstTok) ? getBanglaMeaning(firstTok) : '';
        return firstBn
          ? `${firstBn} — বিভ্রান্তিকর ফ্রেজাল বিকল্প`
          : `বিভ্রান্তিকর প্রিপোজিশন/ফ্রেজাল বিকল্প ("${clean}")`;
      }
    }

    if (offlineRes.kind === 'spelling_trap') {
      const corrBn = resolveGraphBanglaMeaning(offlineRes.correctSpelling, undefined, null, index);
      return `ভুল বানান — সঠিক "${offlineRes.correctSpelling}" (${corrBn})`;
    }

    if (offlineRes.kind === 'extra_word') {
      if (offlineRes.baseTerm && hasBanglaEntry(offlineRes.baseTerm)) {
        const bn = getBanglaMeaning(offlineRes.baseTerm);
        if (hasBanglaScript(bn)) return bn;
      }
      for (const syn of offlineRes.synonyms || []) {
        if (hasBanglaEntry(syn)) {
          const bn = getBanglaMeaning(syn);
          if (hasBanglaScript(bn)) return `${bn} ("${syn}"-এর সমার্থক)`;
        }
      }
      for (const ant of offlineRes.antonyms || []) {
        if (hasBanglaEntry(ant)) {
          const bn = getBanglaMeaning(ant);
          if (hasBanglaScript(bn)) return `"${ant}" (${bn})-এর বিপরীত`;
        }
      }
    }

    if (offlineRes.kind === 'phrase_breakdown') {
      const senseMatch = index.bySenseNorm.get(normalizeToken(clean));
      if (senseMatch) {
        const bn = getBanglaMeaning(senseMatch.w, senseMatch.p);
        if (hasBanglaScript(bn)) return bn;
      }
      const tokenBnParts = offlineRes.tokens
        .map((t) => {
          const b = hasBanglaEntry(t.token) ? getBanglaMeaning(t.token) : '';
          return hasBanglaScript(b) ? `${t.token} (${b})` : '';
        })
        .filter(Boolean)
        .slice(0, 3);
      if (tokenBnParts.length > 0) {
        return `অর্থ সংশ্লিষ্ট: ${tokenBnParts.join(', ')}`;
      }
    }
  }

  // Fallback scan through connected vocabulary graph
  const tok = normalizeToken(clean);
  for (const w of index.allWords) {
    if (w.sy.some((s) => normalizeToken(s) === tok || s.trim().toLowerCase() === lower)) {
      const wBn = getBanglaMeaning(w.w, w.p);
      if (hasBanglaScript(wBn)) return `${wBn} ("${w.w}"-এর সমার্থক)`;
    }
  }
  for (const w of index.allWords) {
    if (w.an.some((a) => normalizeToken(a) === tok || a.trim().toLowerCase() === lower)) {
      const wBn = getBanglaMeaning(w.w, w.p);
      if (hasBanglaScript(wBn)) return `"${w.w}" (${wBn})-এর বিপরীত`;
    }
  }

  const basicBn = getBanglaMeaning(clean);
  return hasBanglaScript(basicBn) ? basicBn : '';
}

function resolveSingleTermInfo(
  rawTerm: string,
  index: WordLookupIndex,
  hint?: OptionMetaHint,
  preferredWordObj?: VocabWord,
  lookupCtx?: {
    questionCategory?: PracticeCategory;
    questionTargetWord?: string;
    isCorrectOption?: boolean;
    questionFormat?: string;
  }
): {
  englishMeaning: string;
  banglaMeaning: string;
  pos: string;
  wordObj?: VocabWord;
  synonyms?: string[];
  antonyms?: string[];
  exampleSentence?: string;
  distinctionNote?: string;
} {
  const term = rawTerm.trim();
  const lower = term.toLowerCase();
  const tok = normalizeToken(term);

  // 1. If explicit misspelled variant tag
  if (hint?.isMisspelled && hint.misspelledOf) {
    const baseWord = hint.wordObj || index.byToken.get(normalizeToken(hint.misspelledOf));
    const dictEntry = getCompactDictEntry(hint.misspelledOf);
    const baseEn = baseWord?.s || dictEntry?.shortMeaning || '';
    const baseBn = resolveGraphBanglaMeaning(hint.misspelledOf, baseWord?.p, null, index);
    return {
      englishMeaning: `Incorrect spelling of "${hint.misspelledOf}"${baseEn ? ` (${baseEn})` : ''}`,
      banglaMeaning: baseBn
        ? `ভুল বানান — সঠিক "${hint.misspelledOf}" (${baseBn})`
        : `ভুল বানান — সঠিক "${hint.misspelledOf}"`,
      pos: baseWord?.p || 'Spelling Variant',
      wordObj: baseWord,
    };
  }

  const resolvedWordCandidate =
    hint?.wordObj ||
    index.byWord.get(lower) ||
    index.byToken.get(tok) ||
    (preferredWordObj && normalizeToken(preferredWordObj.w) === tok ? preferredWordObj : undefined);

  // 1b. For IBA grammar / error identification / sentence correction / contextual polysemy / word formation,
  // prefer the question-specific curated bilingual gloss when supplied in optionMeta.
  if (
    lookupCtx?.questionFormat &&
    PREFER_CURATED_HINT_FORMATS.has(lookupCtx.questionFormat) &&
    hint?.englishMeaning &&
    hint?.banglaMeaning &&
    hasBanglaScript(hint.banglaMeaning)
  ) {
    return {
      englishMeaning: hint.englishMeaning,
      banglaMeaning: hint.banglaMeaning,
      pos: resolvedWordCandidate?.p || 'Grammar / Usage',
      wordObj: resolvedWordCandidate,
      synonyms: resolvedWordCandidate?.sy,
      antonyms: resolvedWordCandidate?.an,
      exampleSentence: resolvedWordCandidate?.x,
      distinctionNote: CONFUSABLE_NOTES[lower],
    };
  }

  // 2. If hint or exact lookup resolves to a VocabWord
  const wordObj = resolvedWordCandidate;
  if (wordObj) {
    const pos = wordObj.p || 'Vocabulary';
    const bn = resolveGraphBanglaMeaning(wordObj.w, pos, null, index);
    return {
      englishMeaning: wordObj.s || wordObj.m,
      banglaMeaning: hasBanglaScript(bn) ? bn : hint?.banglaMeaning || bn,
      pos,
      wordObj,
      synonyms: wordObj.sy,
      antonyms: wordObj.an,
      exampleSentence: wordObj.x,
      distinctionNote: CONFUSABLE_NOTES[wordObj.w.toLowerCase()],
    };
  }

  // 2b. Explicit AI/curated bilingual metadata fallback if term is not in local dictionary
  if (hint?.englishMeaning && hint?.banglaMeaning && hasBanglaScript(hint.banglaMeaning)) {
    return {
      englishMeaning: hint.englishMeaning,
      banglaMeaning: hint.banglaMeaning,
      pos: 'Vocabulary',
    };
  }

  // 3. Sense match (useful for English Definition questions)
  const senseMatch = index.bySenseNorm.get(tok);
  if (senseMatch && term.includes(' ')) {
    const bn = resolveGraphBanglaMeaning(senseMatch.w, senseMatch.p, null, index);
    return {
      englishMeaning: term,
      banglaMeaning: bn,
      pos: senseMatch.p,
      wordObj: senseMatch,
      synonyms: senseMatch.sy,
      antonyms: senseMatch.an,
      exampleSentence: senseMatch.x,
    };
  }

  // 4. Unified Offline Reference Lookup (handles pairs, idioms, prepositions, group verbs, spelling traps, 1500+ extra words, graph synthesis, phrase breakdown)
  const offlineRes = lookupOfflineTerm(term, index.byWord, index.allWords, lookupCtx);

  if (offlineRes?.kind === 'pair') {
    const i1 = resolveSingleTermInfo(offlineRes.left, index, undefined, undefined, lookupCtx);
    const i2 = resolveSingleTermInfo(offlineRes.right, index, undefined, undefined, lookupCtx);
    return {
      englishMeaning:
        offlineRes.separator === ':'
          ? `${offlineRes.left} (${i1.englishMeaning}) : ${offlineRes.right} (${i2.englishMeaning})`
          : `1st blank: "${offlineRes.left}" (${i1.englishMeaning}); 2nd blank: "${offlineRes.right}" (${i2.englishMeaning})`,
      banglaMeaning: `${offlineRes.left} (${i1.banglaMeaning}) এবং ${offlineRes.right} (${i2.banglaMeaning})`,
      pos: offlineRes.separator === ':' ? 'Analogy Pair' : 'Paired Words',
    };
  }

  if (offlineRes?.kind === 'idiom') {
    const isMeaningChoice = lower === offlineRes.meaning.toLowerCase();
    const bn = resolveGraphBanglaMeaning(offlineRes.term, 'Idiom', offlineRes, index);
    return {
      englishMeaning: isMeaningChoice
        ? `${offlineRes.explanation || offlineRes.meaning} (Idiom: "${offlineRes.term}")`
        : `${offlineRes.meaning} — ${offlineRes.explanation}`,
      banglaMeaning: bn || `"${offlineRes.term}" বাগধারার অর্থ`,
      pos: 'Idiom / Phrase',
    };
  }

  if (offlineRes?.kind === 'preposition') {
    const bn = resolveGraphBanglaMeaning(offlineRes.term, 'Preposition', offlineRes, index);
    return {
      englishMeaning: offlineRes.meaning,
      banglaMeaning: bn,
      pos: 'Preposition',
      synonyms: offlineRes.synonyms,
      antonyms: offlineRes.antonyms,
      exampleSentence: offlineRes.example,
    };
  }

  if (offlineRes?.kind === 'group_verb') {
    const bn = resolveGraphBanglaMeaning(offlineRes.term, 'Phrasal Verb', offlineRes, index);
    return {
      englishMeaning: offlineRes.meaning,
      banglaMeaning: bn,
      pos: 'Phrasal Verb',
      exampleSentence: offlineRes.example,
    };
  }

  if (offlineRes?.kind === 'spelling_trap') {
    const bn = resolveGraphBanglaMeaning(term, 'Spelling Variant', offlineRes, index);
    return {
      englishMeaning: offlineRes.explanation,
      banglaMeaning: bn,
      pos: 'Spelling Variant',
      wordObj: offlineRes.matchedWord,
    };
  }

  if (offlineRes?.kind === 'extra_word') {
    const isGenericMorph = /^English\s+\w+\s+meaning related to the concept/i.test(
      offlineRes.shortMeaning || ''
    );
    const bn = resolveGraphBanglaMeaning(term, offlineRes.pos, offlineRes, index);
    if (!isGenericMorph) {
      return {
        englishMeaning: offlineRes.shortMeaning || offlineRes.meaning,
        banglaMeaning: bn,
        pos: offlineRes.pos,
        synonyms: offlineRes.synonyms,
        antonyms: offlineRes.antonyms,
        exampleSentence: offlineRes.example,
        distinctionNote: CONFUSABLE_NOTES[lower],
      };
    }
  }

  if (offlineRes?.kind === 'phrase_breakdown') {
    const bn = resolveGraphBanglaMeaning(term, 'Phrase / Meaning', offlineRes, index);
    return {
      englishMeaning: term,
      banglaMeaning: bn || `অন্য অর্থ বা পরিস্থিতি ("${term.slice(0, 42)}")`,
      pos: 'Phrase / Meaning',
    };
  }

  // Last-resort check for direct dictionary / preposition gloss / Bangla lexicon
  const dict = getCompactDictEntry(lower) || getCompactDictEntry(tok);
  if (dict && dict.shortMeaning) {
    const bn = resolveGraphBanglaMeaning(term, dict.pos, null, index);
    return {
      englishMeaning: dict.shortMeaning,
      banglaMeaning: bn,
      pos: dict.pos,
      distinctionNote: CONFUSABLE_NOTES[lower],
    };
  }

  if (PREPOSITION_EN_GLOSS[lower]) {
    const g = PREPOSITION_EN_GLOSS[lower];
    return {
      englishMeaning: `Preposition — ${g.en}`,
      banglaMeaning: g.bn,
      pos: 'Preposition',
    };
  }

  const finalBn = resolveGraphBanglaMeaning(term, undefined, offlineRes, index);
  const looksLikeDefinition = term.includes(' ') && term.length >= 16;
  return {
    englishMeaning: looksLikeDefinition ? term : `${term}`,
    banglaMeaning: finalBn,
    pos: looksLikeDefinition ? 'Phrase / Meaning' : 'Vocabulary',
  };
}

function buildWhyOptionIncorrectEn(
  q: PracticeQuestion,
  opt: string,
  optInfo: { englishMeaning: string; banglaMeaning: string; wordObj?: VocabWord },
  correctOpt: string,
  correctWord: VocabWord | undefined,
  hint: OptionMetaHint | undefined,
  index: WordLookupIndex
): { whyIncorrect: string; nuanceNote?: string } {
  const cat = q.category;
  const optLower = opt.toLowerCase();
  const revStemWord = q.prompt.match(
    /(?:closest in meaning to|synonymous with|opposite in meaning to|direct opposition to)\s+"([^"]+)"/i
  )?.[1];
  const targetLabel =
    (cat === 'synonym' || cat === 'antonym') && revStemWord
      ? revStemWord
      : q.targetWord || correctOpt;

  // Attach confusable nuance only when the distractor itself is a known confusable word
  let nuanceNote: string | undefined;
  const confNote = CONFUSABLE_NOTES[optLower];
  if (confNote && (optInfo.wordObj || index.byToken.has(normalizeToken(opt)))) {
    nuanceNote = confNote;
  }

  if (hint?.whyIncorrect && hint.whyIncorrect.trim().length >= 10 && !/[\u0980-\u09FF]/.test(hint.whyIncorrect)) {
    return {
      whyIncorrect: hint.whyIncorrect.trim(),
      nuanceNote,
    };
  }

  if (cat === 'synonym') {
    const isValidAnt =
      correctWord &&
      getValidAntonyms(correctWord, index.posSetByToken).some(
        (a) => normalizeToken(a) === normalizeToken(opt)
      );
    if (isValidAnt) {
      return {
        whyIncorrect: `"${opt}" means "${optInfo.englishMeaning}", which is an antonym (opposite) of "${targetLabel}", not a synonym.`,
        nuanceNote: `Antonym trap: "${targetLabel}" and "${opt}" express opposite meanings.`,
      };
    }
    return {
      whyIncorrect: `"${opt}" means "${optInfo.englishMeaning}", which does not match the meaning of "${targetLabel}".`,
      nuanceNote,
    };
  }

  if (cat === 'antonym') {
    const isSynOfTarget =
      correctWord &&
      correctWord.sy.some((s) => normalizeToken(s) === normalizeToken(opt));
    if (isSynOfTarget) {
      return {
        whyIncorrect: `"${opt}" is actually a synonym of "${targetLabel}" ("${optInfo.englishMeaning}"), not its opposite.`,
        nuanceNote: `Synonym trap: the question asks for an opposite meaning, not a similar one.`,
      };
    }
    return {
      whyIncorrect: `"${opt}" means "${optInfo.englishMeaning}", which is not a direct opposite of "${targetLabel}".`,
      nuanceNote,
    };
  }

  if (cat === 'fill_blank') {
    const isAntOfTarget =
      correctWord &&
      getValidAntonyms(correctWord, index.posSetByToken).some(
        (a) => normalizeToken(a) === normalizeToken(opt)
      );
    if (isAntOfTarget) {
      return {
        whyIncorrect: `Inserting "${opt}" ("${optInfo.englishMeaning}") reverses the intended meaning of the sentence, as it is the opposite of "${correctOpt}".`,
        nuanceNote: `Contrast trap: the context calls for "${correctOpt}", whereas "${opt}" conveys the opposite idea.`,
      };
    }
    return {
      whyIncorrect: `Placing "${opt}" ("${optInfo.englishMeaning}") in the blank breaks the logical and contextual sense of the sentence.`,
      nuanceNote,
    };
  }

  if (q.questionFormat === 'reading_comprehension') {
    return {
      whyIncorrect: `"${opt}" is either unsupported by the passage or contradicts the author's stated argument.`,
      nuanceNote,
    };
  }

  if (q.questionFormat === 'contextual_incorrect_usage') {
    return {
      whyIncorrect: `In this sentence, "${targetLabel}" is used grammatically and idiomatically in its standard formal sense.`,
      nuanceNote,
    };
  }

  if (
    q.questionFormat === 'error_identification' ||
    q.questionFormat === 'sentence_correction' ||
    q.questionFormat === 'choose_correct_sentence'
  ) {
    return {
      whyIncorrect: `"${opt}" either introduces a grammatical error or alters the intended logical meaning of the sentence.`,
      nuanceNote,
    };
  }

  if (q.questionFormat === 'word_formation' || q.questionFormat === 'confusable_words') {
    return {
      whyIncorrect: `"${opt}" (${optInfo.englishMeaning}) does not supply the accurate word form or precise nuance needed here.`,
      nuanceNote,
    };
  }

  if (cat === 'english_definition') {
    const ownerWord = optInfo.wordObj;
    const ownerLabel = ownerWord ? ` (the definition of "${ownerWord.w}")` : '';
    return {
      whyIncorrect: `This definition${ownerLabel} does not match the actual meaning of "${targetLabel}".`,
      nuanceNote,
    };
  }

  if (cat === 'find_correct_word' || cat === 'one_word_sub') {
    return {
      whyIncorrect: `"${opt}" means "${optInfo.englishMeaning}", which describes a different concept from the given definition.`,
      nuanceNote,
    };
  }

  if (cat === 'find_odd_word') {
    if (normalizeToken(correctOpt) === normalizeToken(opt)) {
      return { whyIncorrect: '' };
    }
    return {
      whyIncorrect: `"${opt}" ("${optInfo.englishMeaning}") shares the same core meaning as the other words in the synonym cluster, so it is not the odd word.`,
      nuanceNote: `Three options belong to the same meaning group; only "${correctOpt}" stands apart.`,
    };
  }

  if (cat === 'correct_spelling') {
    const isSpotMisspelled = /SPELLED INCORRECTLY|misspelled/i.test(q.prompt);
    if (isSpotMisspelled) {
      return {
        whyIncorrect: `"${opt}" is spelled correctly in standard English; the question asks you to identify the misspelled word.`,
        nuanceNote,
      };
    }
    const base = hint?.misspelledOf || correctOpt;
    return {
      whyIncorrect: `"${opt}" is an incorrect spelling. The standard English spelling is "${base}".`,
      nuanceNote: `Compare the letter pattern of "${opt}" carefully against "${base}".`,
    };
  }

  if (cat === 'analogy') {
    return {
      whyIncorrect: `The relationship in "${opt}" does not parallel the semantic relationship of the stem pair.`,
      nuanceNote,
    };
  }

  if (cat === 'prepositions' || cat === 'group_verbs' || cat === 'phrases_idioms') {
    return {
      whyIncorrect: `"${opt}" does not satisfy the fixed grammatical collocation or idiomatic meaning required by this sentence.`,
      nuanceNote,
    };
  }

  return {
    whyIncorrect: `"${opt}" ("${optInfo.englishMeaning}") does not fit the specific requirement of the question.`,
    nuanceNote,
  };
}

export function buildStructuredExplanation(
  builtOrQuestion: VariantBuildResult | PracticeQuestion,
  targetWordObj: VocabWord | undefined,
  index: WordLookupIndex
): StructuredExplanation {
  const isBuilt = 'question' in builtOrQuestion;
  const q: PracticeQuestion = isBuilt ? builtOrQuestion.question : builtOrQuestion;
  const optionMeta = isBuilt ? builtOrQuestion.optionMeta : undefined;
  const correctOpt = q.options[q.correctIndex] || q.targetWord || '';

  const resolvedTargetWord =
    targetWordObj ||
    (q.targetWord
      ? index.byWord.get(q.targetWord.toLowerCase()) || index.byToken.get(normalizeToken(q.targetWord))
      : undefined);

  const isSpotMisspelled =
    q.category === 'correct_spelling' && /SPELLED INCORRECTLY|misspelled/i.test(q.prompt);

  const correctHint = optionMeta?.[correctOpt];
  const correctInfo = resolveSingleTermInfo(
    correctOpt,
    index,
    correctHint,
    q.category === 'find_correct_word' ||
      q.category === 'one_word_sub' ||
      q.category === 'fill_blank' ||
      q.category === 'correct_spelling'
      ? resolvedTargetWord
      : undefined,
    {
      questionCategory: q.category,
      questionTargetWord: q.targetWord,
      isCorrectOption: q.category === 'correct_spelling' ? !isSpotMisspelled : true,
      questionFormat: q.questionFormat,
    }
  );

  // Determine clear English & Bangla word meanings for the Correct Answer header
  let headerWord = correctOpt;
  let headerPos = (isBuilt && builtOrQuestion.curatedPartOfSpeech) || correctInfo.pos;
  let headerEn = correctInfo.englishMeaning;
  let headerBn = correctInfo.banglaMeaning;

  if (isSpotMisspelled && resolvedTargetWord) {
    const tgtBn = resolveGraphBanglaMeaning(resolvedTargetWord.w, resolvedTargetWord.p, null, index);
    headerWord = `${correctOpt} (Correct spelling: ${resolvedTargetWord.w})`;
    headerPos = resolvedTargetWord.p;
    headerEn = `"${correctOpt}" is misspelled; "${resolvedTargetWord.w}" means "${resolvedTargetWord.s}".`;
    headerBn = tgtBn ? `ভুল বানান — সঠিক "${resolvedTargetWord.w}" (${tgtBn})` : `ভুল বানান — সঠিক "${resolvedTargetWord.w}"`;
  } else if (q.category === 'english_definition' && q.questionFormat === 'reading_comprehension') {
    headerWord = resolvedTargetWord ? `${resolvedTargetWord.w} → ${correctOpt}` : correctOpt;
    headerPos = 'Reading Comprehension';
    headerEn = correctInfo.englishMeaning || correctOpt;
    headerBn = correctInfo.banglaMeaning || resolvedTargetWord?.m || 'পঠন অনুধাবন ও বিশ্লেষণ';
  } else if (q.category === 'english_definition' && resolvedTargetWord) {
    const tgtBn = resolveGraphBanglaMeaning(resolvedTargetWord.w, resolvedTargetWord.p, null, index);
    headerWord = `${resolvedTargetWord.w} → ${correctOpt}`;
    headerPos = resolvedTargetWord.p;
    headerEn = correctOpt;
    headerBn = tgtBn || resolvedTargetWord.m;
  } else if (q.category === 'prepositions' || q.category === 'group_verbs' || q.category === 'phrases_idioms') {
    const curatedPhrase = q.targetWord || correctOpt;
    const phraseBn =
      (hasBanglaEntry(curatedPhrase) ? getBanglaMeaning(curatedPhrase) : '') ||
      (hasBanglaEntry(correctOpt) ? getBanglaMeaning(correctOpt) : '');
    if (phraseBn && hasBanglaScript(phraseBn) && !RELATION_TERM_WORDS.has(curatedPhrase.toLowerCase())) {
      headerWord = curatedPhrase === correctOpt ? correctOpt : `${curatedPhrase} (${correctOpt})`;
      headerEn = q.category === 'phrases_idioms' ? `${curatedPhrase}: ${correctOpt}` : correctInfo.englishMeaning;
      headerBn = phraseBn;
    }
  }

  const revStemWord = q.prompt.match(
    /(?:closest in meaning to|synonymous with|opposite in meaning to|direct opposition to)\s+"([^"]+)"/i
  )?.[1];
  const isReverseRel = (q.category === 'synonym' || q.category === 'antonym') && Boolean(revStemWord);

  // Why It Fits (Concise English explanation — no Bangla sentence translation)
  let whyItFits = '';
  const tgt = isReverseRel && revStemWord ? revStemWord : q.targetWord || correctOpt;
  const quoted = extractQuotedSentenceFromPrompt(q.prompt);
  if (isBuilt && builtOrQuestion.whyItFits && !/[\u0980-\u09FF]/.test(builtOrQuestion.whyItFits)) {
    whyItFits = builtOrQuestion.whyItFits;
  } else if (
    q.questionFormat === 'reading_comprehension' ||
    q.questionFormat === 'contextual_incorrect_usage' ||
    q.questionFormat === 'error_identification' ||
    q.questionFormat === 'sentence_correction' ||
    q.questionFormat === 'choose_correct_sentence' ||
    q.questionFormat === 'word_formation' ||
    q.questionFormat === 'confusable_words'
  ) {
    whyItFits = q.explanation || `"${correctOpt}" is supported by the passage and standard English usage.`;
  } else if (q.category === 'synonym') {
    whyItFits = quoted
      ? `In this sentence, "${tgt}" means "${headerEn}", making "${correctOpt}" the closest in meaning.`
      : `"${tgt}" and "${correctOpt}" share nearly the same core meaning ("${headerEn}").`;
  } else if (q.category === 'antonym') {
    whyItFits = quoted
      ? `In this context, "${tgt}" expresses an idea directly opposed by "${correctOpt}" ("${headerEn}").`
      : `"${correctOpt}" (${headerEn}) stands in direct opposition to "${tgt}".`;
  } else if (q.category === 'english_definition') {
    whyItFits = `"${tgt}" (${headerPos}) is accurately defined as "${correctOpt}".`;
  } else if (q.category === 'find_correct_word' || q.category === 'one_word_sub') {
    whyItFits = `"${correctOpt}" (${headerPos}) is the single exact word that matches "${headerEn}".`;
  } else if (q.category === 'fill_blank') {
    whyItFits = `"${correctOpt}" (${headerPos}) fits the blank both grammatically and contextually to mean "${headerEn}".`;
  } else if (q.category === 'correct_spelling') {
    whyItFits = isSpotMisspelled
      ? `The other three options are spelled accurately; only "${correctOpt}" is misspelled (correct form: "${tgt}").`
      : `"${correctOpt}" is the only standard English spelling; the other three options contain spelling errors.`;
  } else if (q.category === 'find_odd_word') {
    whyItFits = `The other three options belong to a shared synonym cluster, whereas "${correctOpt}" ("${headerEn}") diverges in meaning.`;
  } else if (q.category === 'analogy') {
    whyItFits = `"${correctOpt}" mirrors the exact semantic relationship established in the question pair.`;
  } else {
    whyItFits = q.explanation || `"${correctOpt}" is the accurate English usage for this context.`;
  }

  const distractors: DistractorExplanation[] = q.options
    .map((opt, oIdx) => ({ opt, oIdx }))
    .filter(({ oIdx }) => oIdx !== q.correctIndex)
    .map(({ opt }) => {
      const hint = optionMeta?.[opt];
      const dInfo = resolveSingleTermInfo(opt, index, hint, undefined, {
        questionCategory: q.category,
        questionTargetWord: q.targetWord,
        isCorrectOption: q.category === 'correct_spelling' ? isSpotMisspelled : false,
        questionFormat: q.questionFormat,
      });
      const { whyIncorrect, nuanceNote } = buildWhyOptionIncorrectEn(
        q,
        opt,
        dInfo,
        correctOpt,
        resolvedTargetWord,
        hint,
        index
      );
      return {
        option: opt,
        englishMeaning: dInfo.englishMeaning || opt,
        banglaMeaning: dInfo.banglaMeaning || '',
        whyIncorrect: whyIncorrect || `"${opt}" is not the correct answer for this question.`,
        ...(nuanceNote ? { nuanceNote } : {}),
      };
    });

  // Part 10 lexicographic depth: example sentence, synonyms, antonyms, distinction note
  const filledFromCloze =
    q.category === 'fill_blank' && quoted && quoted.includes('_____')
      ? quoted.replace(/_____/g, correctOpt)
      : undefined;
  const exampleSentence =
    filledFromCloze ||
    (isBuilt && builtOrQuestion.sentenceFull) ||
    (quoted && !quoted.includes('_____') ? quoted : undefined) ||
    q.contextSentence ||
    correctInfo.exampleSentence ||
    resolvedTargetWord?.x ||
    undefined;

  const synSource =
    correctInfo.wordObj?.sy?.length
      ? correctInfo.wordObj.sy
      : resolvedTargetWord?.sy?.length
      ? resolvedTargetWord.sy
      : (isBuilt && builtOrQuestion.curatedSynonyms?.length)
      ? builtOrQuestion.curatedSynonyms
      : correctInfo.synonyms || [];
  const antSource =
    correctInfo.wordObj?.an?.length
      ? getValidAntonyms(correctInfo.wordObj, index.posSetByToken)
      : resolvedTargetWord?.an?.length
      ? getValidAntonyms(resolvedTargetWord, index.posSetByToken)
      : (isBuilt && builtOrQuestion.curatedAntonyms?.length)
      ? builtOrQuestion.curatedAntonyms
      : correctInfo.antonyms || [];

  const primaryLookupKey = (correctInfo.wordObj?.w || resolvedTargetWord?.w || correctOpt || '')
    .trim()
    .toLowerCase();
  const revKey = revStemWord?.trim().toLowerCase() || '';
  const distinctionNote =
    CONFUSABLE_NOTES[primaryLookupKey] ||
    (revKey ? CONFUSABLE_NOTES[revKey] : undefined) ||
    correctInfo.distinctionNote ||
    (resolvedTargetWord?.r && resolvedTargetWord.r.trim().length >= 8
      ? resolvedTargetWord.r.trim()
      : undefined);

  return {
    correctWord: headerWord,
    partOfSpeech: headerPos,
    englishMeaning: headerEn,
    banglaMeaning: headerBn,
    whyItFits,
    ...(exampleSentence ? { exampleSentence } : {}),
    ...(synSource.length > 0 ? { synonyms: synSource.slice(0, 5) } : {}),
    ...(antSource.length > 0 ? { antonyms: antSource.slice(0, 5) } : {}),
    ...(distinctionNote ? { distinctionNote } : {}),
    distractors,
  };
}

const CONTEXT_ELIGIBLE_CATEGORIES = new Set<PracticeCategory>([
  'synonym',
  'antonym',
  'english_definition',
]);

function sentenceLeaksAnyOption(
  sentence: string,
  options: string[],
  allowedWord?: string
): boolean {
  const sentLower = sentence.toLowerCase();
  const allowedNorm = allowedWord ? normalizeToken(allowedWord) : '';
  for (const rawOpt of options) {
    const clean = rawOpt.trim();
    if (!clean || clean.length < 3) continue;
    const norm = normalizeToken(clean);
    if (allowedNorm && norm === allowedNorm) continue;
    const lower = clean.toLowerCase();
    const escaped = lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (clean.includes(' ')) {
      if (sentLower.includes(lower)) return true;
    } else {
      // Check whole word and tight morphological family (e.g. dichotomy/dichotomies, fastidious/fastidiously)
      if (new RegExp(`\\b${escaped}\\b`, 'i').test(sentence)) return true;
      if (lower.length >= 6) {
        const stem = lower.slice(0, Math.max(5, lower.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${stem}[a-z]{0,5}\\b`, 'i').test(sentence)) return true;
      }
    }
  }
  return false;
}

function attachContextSentenceIfEligible(
  built: VariantBuildResult,
  word: VocabWord | undefined,
  revisionDays: number,
  seenSet: Set<string>,
  allWords: VocabWord[]
): string | undefined {
  const q = built.question;
  if (revisionDays < 5) {
    q.contextSentence = undefined;
    return undefined;
  }

  if (!CONTEXT_ELIGIBLE_CATEGORIES.has(q.category)) {
    q.contextSentence = undefined;
    return undefined;
  }

  // Never add a separate Context banner if the prompt already includes a sentence
  if (
    extractQuotedSentenceFromPrompt(q.prompt) ||
    /^(?:In the sentence|As used in):/i.test(q.prompt.trim())
  ) {
    q.contextSentence = undefined;
    return undefined;
  }

  const lookupIndex = buildWordLookupIndex(allWords);
  const queriedMatch = q.prompt.match(/"([^"]+)"/);
  const queriedTerm = queriedMatch ? queriedMatch[1].trim() : word?.w || q.targetWord || '';
  if (!queriedTerm) {
    q.contextSentence = undefined;
    return undefined;
  }

  // Never attach context if the queried word itself is somehow in the options
  if (q.options.some((o) => normalizeToken(o) === normalizeToken(queriedTerm))) {
    q.contextSentence = undefined;
    return undefined;
  }

  const queriedNorm = normalizeToken(queriedTerm);
  const targetObj =
    word && normalizeToken(word.w) === queriedNorm
      ? word
      : lookupIndex.byToken.get(queriedNorm);

  if (!targetObj) {
    q.contextSentence = undefined;
    return undefined;
  }

  const usageSents = buildUsageSentencesForWord(targetObj);
  const promptLower = q.prompt.toLowerCase();
  const origExampleLower = targetObj.x.trim().toLowerCase();
  const escapedW = targetObj.w.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wordRegex = new RegExp(`\\b${escapedW}`, 'i');
  const blockedWords = [...q.options];
  if (word && word.id !== targetObj.id) {
    blockedWords.push(word.w);
  }

  const isCleanContext = (full: string): boolean => {
    if (full.toLowerCase() === origExampleLower) return false;
    if (promptLower.includes(full.toLowerCase())) return false;
    if (!wordRegex.test(full)) return false;
    if (sentenceLeaksAnyOption(full, blockedWords, targetObj.w)) return false;
    if (/\b(synonym|antonym|opposite|defined as)\b/i.test(full)) return false;
    return true;
  };

  // Prefer a fresh sentence not used in seenSet and containing zero options or target-answer leaks
  const candidate =
    usageSents.find((s) => !seenSet.has(s.sig) && isCleanContext(s.full)) ||
    usageSents.find((s) => isCleanContext(s.full));

  if (candidate) {
    q.contextSentence = candidate.full;
    return candidate.sig;
  }

  q.contextSentence = undefined;
  return undefined;
}

const META_LEAK_REGEX =
  /\b(study section|word list|vocab list|studied word|studied vocabulary|this chapter|study module|flashcard deck)\b/i;

function passesQualityGate(
  built: VariantBuildResult,
  revisionDays: number,
  targetObj: VocabWord | undefined,
  index: WordLookupIndex
): boolean {
  const q = built.question;

  // Rule 1: 4 unique non-empty options, valid correctIndex, non-empty prompt
  if (!q.prompt || q.prompt.trim().length < 8) return false;
  if (q.options.length !== 4) return false;
  if (q.correctIndex < 0 || q.correctIndex > 3) return false;
  const uniqueOpts = new Set(q.options.map((o) => normalizeToken(o)));
  if (uniqueOpts.size !== 4) return false;
  if (q.options.some((o) => !o || !o.trim())) return false;

  // Rule 2: Zero meta-source leaks or missing-target placeholders ("the target word")
  if (META_LEAK_REGEX.test(q.prompt)) return false;
  if (/\bthe target word\b/i.test(q.prompt)) return false;
  if (q.contextSentence && (META_LEAK_REGEX.test(q.contextSentence) || /\bthe target word\b/i.test(q.contextSentence))) {
    return false;
  }

  // Rule 2b: Synonym / Antonym / Definition prompts MUST explicitly name or quote the queried term
  // (Reading Comprehension prompts must instead carry a complete non-empty passageText)
  if (q.category === 'synonym' || q.category === 'antonym' || q.category === 'english_definition') {
    if (q.questionFormat === 'reading_comprehension') {
      if (!q.passageText || q.passageText.trim().length < 60) return false;
    } else {
      const rawTarget = (q.targetWord || targetObj?.w || '').trim();
      const quotedShort = q.prompt.match(/"([^"]{2,40})"/g)?.some((tok) => tok.length <= 42 && !tok.includes(' '));
      const escT = rawTarget ? rawTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
      const hasExplicitWord = Boolean(escT && new RegExp(`\\b${escT}\\b`, 'i').test(q.prompt));
      if (!hasExplicitWord && !quotedShort) return false;
    }
  }

  // Rule 3: Never reveal the target word or any option inside prompt/context
  // (Skipped for grammar, confusable, word_formation, contextual_incorrect_usage, and reading_comprehension
  // where the prompt intentionally contains sentences/options under evaluation)
  const target = (q.targetWord || targetObj?.w || '').trim();
  if (
    target &&
    !built.skipTargetLeakCheck &&
    (q.category === 'fill_blank' || q.category === 'find_correct_word' || q.category === 'one_word_sub')
  ) {
    const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`, 'i').test(q.prompt)) return false;
  }
  const embeddedSent = extractQuotedSentenceFromPrompt(q.prompt);
  if (
    embeddedSent &&
    q.questionFormat !== 'reading_comprehension' &&
    q.questionFormat !== 'contextual_incorrect_usage' &&
    (q.category === 'synonym' || q.category === 'antonym' || q.category === 'english_definition')
  ) {
    if (sentenceLeaksAnyOption(embeddedSent, q.options, target)) return false;
  }

  // Rule 4: Cloze & complement grammar integrity
  if (q.category === 'fill_blank') {
    if (/\b(a|an)\s+_____/i.test(q.prompt)) return false;
    if (/_____(?:ed|ing|s)\b/i.test(q.prompt)) return false;
    if (/delays\s+\w+\s+the agreement/i.test(q.prompt)) return false;
    const correctLower = (q.options[q.correctIndex] || '').trim().toLowerCase();
    if (correctLower === 'tantamount' && !/_____\s+to\b/i.test(q.prompt)) return false;
    if ((correctLower === 'devoid' || correctLower === 'bereft') && !/_____\s+of\b/i.test(q.prompt)) {
      return false;
    }
    if (
      (correctLower === 'impervious' ||
        correctLower === 'conducive' ||
        correctLower === 'averse' ||
        correctLower === 'amenable' ||
        correctLower === 'oblivious') &&
      !/_____\s+to\b/i.test(q.prompt)
    ) {
      return false;
    }
  }

  // Rule 5: Independent Answer Verification (Antonym purity & Multi-answer distractor collision guard)
  const correctOpt = q.options[q.correctIndex] || '';
  if (q.category === 'antonym' && targetObj) {
    const validAnts = new Set(
      getValidAntonyms(targetObj, index.posSetByToken).map((a) => normalizeToken(a))
    );
    const ansTok = normalizeToken(correctOpt);
    const targetTok = normalizeToken(targetObj.w);
    if (!built.skipStrictAntonymDatasetCheck && ansTok !== targetTok && !validAnts.has(ansTok)) {
      return false;
    }
    // Reject if a distractor is ALSO a valid antonym of targetObj
    for (let i = 0; i < 4; i++) {
      if (i === q.correctIndex) continue;
      const dTok = normalizeToken(q.options[i]);
      if (ansTok !== targetTok && validAnts.has(dTok)) return false;
      if (ansTok === targetTok) {
        const dObj = index.byToken.get(dTok);
        if (dObj && dObj.sy.some((s) => normalizeToken(s) === targetTok)) return false;
      }
    }
  }

  if (
    (q.category === 'synonym' || (q.category === 'fill_blank' && q.questionFormat !== 'confusable_words')) &&
    targetObj
  ) {
    const forbiddenSyns = new Set([
      normalizeToken(targetObj.w),
      ...targetObj.sy.map((s) => normalizeToken(s)),
    ]);
    for (let i = 0; i < 4; i++) {
      if (i === q.correctIndex) continue;
      const dTok = normalizeToken(q.options[i]);
      if (forbiddenSyns.has(dTok)) return false;
      const dObj = index.byToken.get(dTok);
      if (dObj && dObj.sy.some((s) => forbiddenSyns.has(normalizeToken(s)))) return false;
    }
  }

  if (q.category === 'english_definition' && q.questionFormat !== 'reading_comprehension') {
    const corrLen = correctOpt.trim().length;
    if (corrLen >= 10) {
      for (let i = 0; i < 4; i++) {
        if (i === q.correctIndex) continue;
        const dLen = q.options[i].trim().length;
        if (Math.abs(dLen - corrLen) >= 24 && (dLen > corrLen * 4 || corrLen > dLen * 4)) {
          return false;
        }
      }
    }
  }

  // Rule 6: Strict revisionDays < 5 vs >= 5 context rule & zero option/answer leaks in context
  if (revisionDays < 5 && q.contextSentence) return false;
  if (q.contextSentence) {
    if (!CONTEXT_ELIGIBLE_CATEGORIES.has(q.category)) return false;
    if (
      extractQuotedSentenceFromPrompt(q.prompt) ||
      /^(?:In the sentence|As used in):/i.test(q.prompt.trim())
    ) {
      return false;
    }
    const qWord = q.prompt.match(/"([^"]+)"/)?.[1]?.trim();
    if (qWord && !new RegExp(`\\b${qWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(q.contextSentence)) {
      return false;
    }
    if (sentenceLeaksAnyOption(q.contextSentence, q.options, qWord)) {
      return false;
    }
    if (targetObj && q.contextSentence.trim().toLowerCase() === targetObj.x.trim().toLowerCase()) {
      return false;
    }
  }

  // Rule 7: Complete structured explanation with zero placeholder strings and real Bangla word meanings on every option
  const exp = q.explanationDetail;
  if (!exp) return false;
  if (
    !exp.correctWord ||
    !exp.englishMeaning ||
    !exp.banglaMeaning ||
    !exp.whyItFits
  ) {
    return false;
  }
  const PLACEHOLDER_RE = /distinct sense outside|Standalone English/i;
  if (PLACEHOLDER_RE.test(exp.englishMeaning) || !hasBanglaScript(exp.banglaMeaning)) {
    return false;
  }
  if (!Array.isArray(exp.distractors) || exp.distractors.length !== 3) return false;
  if (
    exp.distractors.some(
      (d) =>
        !d.option ||
        !d.englishMeaning ||
        !d.banglaMeaning ||
        !d.whyIncorrect ||
        PLACEHOLDER_RE.test(d.englishMeaning) ||
        !hasBanglaScript(d.banglaMeaning)
    )
  ) {
    return false;
  }

  return true;
}

export function resolveReviewExplanationDetail(
  item: Pick<
    PracticeQuestion | MockReviewItem | MissedQuestionRecord,
    | 'category'
    | 'prompt'
    | 'options'
    | 'correctIndex'
    | 'explanation'
    | 'wordId'
    | 'targetWord'
    | 'explanationDetail'
    | 'questionFormat'
    | 'passageGroupId'
    | 'passageOrder'
    | 'passageTitle'
    | 'passageText'
  >,
  allWords: VocabWord[]
): StructuredExplanation {
  if (
    item.explanationDetail &&
    item.explanationDetail.distractors.length === 3 &&
    !item.explanationDetail.sentenceTranslation &&
    !/[\u0980-\u09FF]/.test(item.explanationDetail.whyItFits) &&
    !/distinct sense outside|Standalone English/i.test(item.explanationDetail.englishMeaning) &&
    hasBanglaScript(item.explanationDetail.banglaMeaning) &&
    item.explanationDetail.distractors.every(
      (d) =>
        !/[\u0980-\u09FF]/.test(d.whyIncorrect) &&
        !/distinct sense outside|Standalone English/i.test(d.englishMeaning) &&
        hasBanglaScript(d.banglaMeaning)
    )
  ) {
    return item.explanationDetail;
  }
  const index = buildWordLookupIndex(allWords);
  const wordObj =
    (item.wordId ? allWords.find((w) => w.id === item.wordId) : undefined) ||
    (item.targetWord ? index.byToken.get(normalizeToken(item.targetWord)) : undefined);
  const asQ: PracticeQuestion = {
    id: 'review-resolve',
    category: item.category,
    difficulty: 'medium',
    wordId: item.wordId,
    targetWord: item.targetWord,
    questionFormat: item.questionFormat,
    passageGroupId: item.passageGroupId,
    passageOrder: item.passageOrder,
    passageTitle: item.passageTitle,
    passageText: item.passageText,
    prompt: item.prompt,
    options: item.options,
    correctIndex: item.correctIndex,
    explanation: item.explanation,
  };
  return buildStructuredExplanation(asQ, wordObj, index);
}

export function applyRevisionContextRule(
  questions: PracticeQuestion[],
  allWords: VocabWord[],
  revisionDays: number = 1
): PracticeQuestion[] {
  const index = buildWordLookupIndex(allWords);
  const seen = new Set<string>();
  return questions.map((q) => {
    const copy: PracticeQuestion = { ...q };
    const wordObj =
      (q.wordId ? allWords.find((w) => w.id === q.wordId) : undefined) ||
      (q.targetWord ? index.byToken.get(normalizeToken(q.targetWord)) : undefined);
    if (!copy.explanationDetail) {
      copy.explanationDetail = buildStructuredExplanation(copy, wordObj, index);
    }
    const built: VariantBuildResult = { question: copy, variantKey: copy.id };
    const ctxSig = attachContextSentenceIfEligible(built, wordObj, revisionDays, seen, allWords);
    if (ctxSig) seen.add(ctxSig);
    return built.question;
  });
}

const MIXED_DIFFICULTY_SCHEDULE: DifficultyLevel[] = [
  'medium',
  'easy',
  'hard',
  'medium',
  'medium',
  'hard',
  'medium',
  'easy',
  'hard',
  'medium',
];

export function generatePracticeQuestions(options: {
  sourceWords: VocabWord[];
  allWords: VocabWord[];
  categories: PracticeCategory[];
  difficulty: DifficultyLevel | 'mixed';
  count: number;
  priorityWords?: VocabWord[];
  progressMap?: Record<string, WordProgress>;
  trackHistory?: boolean;
  allowWordRepeat?: boolean;
  revisionDays?: number;
  defectiveKeys?: string[];
  strictScoped?: boolean;
}): PracticeQuestion[] {
  const {
    sourceWords,
    allWords,
    categories,
    difficulty,
    count,
    priorityWords = [],
    progressMap,
    trackHistory = true,
    allowWordRepeat = false,
    revisionDays,
    defectiveKeys = [],
    strictScoped = false,
  } = options;

  const activePool = sourceWords.length > 0 ? sourceWords : allWords;
  const effectiveRevisionDays =
    typeof revisionDays === 'number' && Number.isFinite(revisionDays)
      ? Math.max(1, Math.round(revisionDays))
      : Math.max(1, new Set(activePool.map((w) => w.d)).size);

  const activePoolIds = new Set(activePool.map((w) => w.id));
  const isScoped = activePool.length < allWords.length;
  const activePoolWordTokens = isScoped
    ? new Set(activePool.map((w) => normalizeToken(w.w)))
    : undefined;
  const allRealWordSet = new Set(allWords.map((w) => normalizeToken(w.w)));
  const lookupIndex = buildWordLookupIndex(allWords);
  const wordPosSetLookup = lookupIndex.posSetByToken;

  const activeCategories: PracticeCategory[] = shuffleArray(
    categories.length > 0 ? categories : ['synonym']
  );

  const seenList = trackHistory ? loadRecentHistory() : [];
  const seenSet = new Set<string>(seenList);
  const wordRecency = trackHistory
    ? loadWordRecencyState()
    : { seq: 0, lastSeen: {} as Record<string, number>, hits: {} as Record<string, number> };

  // Maintain per-difficulty seen variant views while keeping ps: and ss: globally unique across difficulties
  const tierSeenMap: Record<DifficultyLevel, Set<string>> = {
    easy: new Set<string>(),
    medium: new Set<string>(),
    hard: new Set<string>(),
  };
  for (const tag of seenList) {
    if (tag.startsWith('tier:easy:')) tierSeenMap.easy.add(tag.slice('tier:easy:'.length));
    else if (tag.startsWith('tier:medium:')) tierSeenMap.medium.add(tag.slice('tier:medium:'.length));
    else if (tag.startsWith('tier:hard:')) tierSeenMap.hard.add(tag.slice('tier:hard:'.length));
    else if (!tag.startsWith('ps:')) {
      tierSeenMap.easy.add(tag);
      tierSeenMap.medium.add(tag);
      tierSeenMap.hard.add(tag);
    }
  }

  const nowIso = new Date().toISOString();

  // Rank words by user mastery, mistakes, and reinforcement urgency:
  // 1 = incorrect/lapsed unmastered, 2 = active learning, 3 = mastered but hard-won/lapsed/due,
  // 4 = new/untouched, 5 = solid mastered not due (least frequent)
  const getWordTierRank = (w: VocabWord): 1 | 2 | 3 | 4 | 5 => {
    const prog = progressMap?.[w.id];
    if (!prog) return 4;
    if (prog.status === 'mastered') {
      const tier = getMasteryEffortTier(prog);
      const lapses = prog.returnedToBox1Count || 0;
      if (tier === 'hard_won' || lapses >= 1 || isMasteredDueForReinforcement(prog, nowIso)) {
        return 3;
      }
      return 5;
    }
    const totalIncorrect = (prog.practiceIncorrect || 0) + (prog.mockIncorrect || 0);
    if (totalIncorrect > 0 || (prog.returnedToBox1Count || 0) > 0) return 1;
    if (prog.status === 'learning' || Boolean(prog.lastStudiedAt)) return 2;
    return 4;
  };

  const getMistakeWeight = (w: VocabWord): number => {
    const prog = progressMap?.[w.id];
    if (!prog) return 0;
    const wrong = (prog.practiceIncorrect || 0) + (prog.mockIncorrect || 0);
    const lapses = prog.returnedToBox1Count || 0;
    return wrong * 4 + lapses * 5 - (prog.consecutiveCorrect || 0);
  };

  const defectiveSet = new Set<string>([
    ...Array.from(loadDefectiveQuestionKeys()),
    ...defectiveKeys,
  ]);
  const correctIndexCounts: [number, number, number, number] = [0, 0, 0, 0];

  const getRotationScore = (w: VocabWord): number => {
    const rank = getWordTierRank(w);
    const prog = progressMap?.[w.id];
    const isDue = Boolean(prog?.nextReviewAt && prog.nextReviewAt <= nowIso);
    const isPolysemous = w.m.includes('/') || w.p.includes('/');
    const hits = wordRecency.hits[w.id] || 0;
    const last = wordRecency.lastSeen[w.id] || 0;
    const recencyFrac = wordRecency.seq > 0 ? (last / (wordRecency.seq + 1)) * 0.12 : 0;
    if (rank === 5) {
      return (isDue ? 75 : 100) + hits * 2 + recencyFrac;
    }
    const wrong = (prog?.practiceIncorrect || 0) + (prog?.mockIncorrect || 0);
    const lapses = prog?.returnedToBox1Count || 0;
    const tierOffset =
      rank === 1
        ? -(0.85 + Math.min(8, wrong) * 0.14 + Math.min(5, lapses) * 0.18)
        : rank === 2
        ? -0.35
        : rank === 3
        ? -0.18
        : 0;
    const dueOffset = isDue || rank === 3 ? -0.28 : 0;
    const polyOffset = isPolysemous ? -0.06 : 0;
    return hits + tierOffset + dueOffset + polyOffset + recencyFrac;
  };

  const sortWithRotation = (list: VocabWord[]): VocabWord[] => {
    const jitter = new Map<string, number>();
    for (const w of list) jitter.set(w.id, Math.random());
    return [...list].sort((a, b) => {
      const sa = getRotationScore(a);
      const sb = getRotationScore(b);
      if (Math.abs(sa - sb) > 0.001) return sa - sb;
      const wa = getMistakeWeight(a);
      const wb = getMistakeWeight(b);
      if (wa !== wb) return wb - wa;
      return (jitter.get(a.id) || 0) - (jitter.get(b.id) || 0);
    });
  };

  const priorityTargetWords = new Set<string>();
  const masteredTargetWords = new Set<string>();
  if (progressMap) {
    for (const w of allWords) {
      const rank = getWordTierRank(w);
      const lower = w.w.trim().toLowerCase();
      if (rank === 5) masteredTargetWords.add(lower);
      else if (rank <= 3) priorityTargetWords.add(lower);
    }
  }

  const seenPriorityIds = new Set<string>();
  const combinedPriorityRaw: VocabWord[] = [];
  for (const w of priorityWords) {
    if (activePoolIds.has(w.id) && !seenPriorityIds.has(w.id) && getWordTierRank(w) !== 5) {
      seenPriorityIds.add(w.id);
      combinedPriorityRaw.push(w);
    }
  }
  if (progressMap) {
    for (const w of activePool) {
      const rank = getWordTierRank(w);
      if (rank <= 3 && !seenPriorityIds.has(w.id)) {
        seenPriorityIds.add(w.id);
        combinedPriorityRaw.push(w);
      }
    }
  }
  const priorityShuffled = sortWithRotation(combinedPriorityRaw);

  const results: PracticeQuestion[] = [];
  const newTagsToPersist: string[] = [];
  const usedPromptSigs = new Set<string>();
  const usedWordCatInBatch = new Set<string>();
  const usedWordIdsInBatch = new Set<string>();
  const usedTargetWordsInBatch = new Set<string>();
  const wordCountInBatch = new Map<string, number>();
  const acceptedWordIds = new Set<string>();
  const sessionCuratedIds = new Set<string>();
  const failedWordCatCounts = new Map<string, number>();
  let passageGroupsUsedInBatch = 0;
  let clozeGroupsUsedInBatch = 0;
  let rcGroupsUsedInBatch = 0;

  const CURATED_BANK_BY_CAT: Partial<Record<PracticeCategory, CuratedMCQItem[]>> = {
    prepositions: PREPOSITION_BANK,
    group_verbs: GROUP_VERB_BANK,
    phrases_idioms: PHRASE_IDIOM_BANK,
    analogy: ANALOGY_BANK,
    one_word_sub: ONE_WORD_SUB_CURATED,
    correct_spelling: SPELLING_TRAP_BANK,
    fill_blank: HARD_FILL_BLANK_BANK,
    synonym: SYNONYM_BANK,
    antonym: ANTONYM_BANK,
    english_definition: DEFINITION_BANK,
    find_correct_word: FIND_CORRECT_WORD_BANK,
    find_odd_word: ODD_WORD_BANK,
  };

  const getBatchSig = (q: PracticeQuestion): string =>
    q.category === 'find_odd_word' ||
    q.category === 'correct_spelling' ||
    q.questionFormat === 'choose_correct_sentence' ||
    q.questionFormat === 'word_formation'
      ? `${q.category}:${q.prompt}:${[...q.options].sort().join('|')}`
      : `${q.category}:${q.prompt}`;

  const poolByDiffCache = new Map<string, { unseen: VocabWord[]; seen: VocabWord[] }>();
  const getPoolBucketsFor = (
    cat: PracticeCategory,
    diff: DifficultyLevel
  ): { unseen: VocabWord[]; seen: VocabWord[] } => {
    const cacheKey = `${cat}:${diff}`;
    let entry = poolByDiffCache.get(cacheKey);
    if (!entry) {
      const tierSet = tierSeenMap[diff];
      const unseenNonMastered: VocabWord[] = [];
      const unseenMastered: VocabWord[] = [];
      const seenNonMastered: VocabWord[] = [];
      const seenMastered: VocabWord[] = [];

      for (const w of activePool) {
        const rank = getWordTierRank(w);
        const alreadySeenCat = tierSet.has(`word:${cat}:${w.id}`);
        if (alreadySeenCat) {
          if (rank === 5) seenMastered.push(w);
          else seenNonMastered.push(w);
        } else {
          if (rank === 5) unseenMastered.push(w);
          else unseenNonMastered.push(w);
        }
      }

      entry = {
        unseen: [...sortWithRotation(unseenNonMastered), ...sortWithRotation(unseenMastered)],
        seen: [...sortWithRotation(seenNonMastered), ...sortWithRotation(seenMastered)],
      };
      poolByDiffCache.set(cacheKey, entry);
    }
    return entry;
  };
  const poolCursor = new Map<string, number>();

  const buildDynamicForCategory = (
    category: PracticeCategory,
    word: VocabWord,
    diff: DifficultyLevel,
    seedIdx: number,
    tierSet: Set<string>,
    allowReuseFallback: boolean = false
  ): VariantBuildResult | null => {
    if (category === 'synonym') {
      return generateSynonymQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback, wordPosSetLookup);
    }
    if (category === 'antonym') {
      return generateAntonymQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback, wordPosSetLookup);
    }
    if (category === 'english_definition') {
      return generateDefinitionQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback);
    }
    if (category === 'find_correct_word') {
      return generateFindCorrectWordQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback);
    }
    if (category === 'find_odd_word') {
      return generateOddWordQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback, wordPosSetLookup);
    }
    if (category === 'one_word_sub') {
      return generateOneWordSubQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback);
    }
    if (category === 'fill_blank') {
      return generateFillBlankQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback, wordPosSetLookup, lookupIndex.byToken);
    }
    if (category === 'correct_spelling') {
      return generateSpellingQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allRealWordSet, allowReuseFallback);
    }
    if (category === 'analogy') {
      return generateDynamicAnalogyQuestion(word, allWords, diff, seedIdx, tierSet, activePool, allowReuseFallback, wordPosSetLookup);
    }
    return null;
  };

  const tryAcceptQuestion = (
    built: VariantBuildResult | null,
    diff: DifficultyLevel,
    maxWordCap: number,
    allowCategoryRevisit: boolean,
    allowPromptRepeat: boolean,
    word?: VocabWord,
    category?: PracticeCategory
  ): boolean => {
    if (!built) return false;
    if (defectiveSet.has(buildQuestionDefectKey(built.question))) return false;

    const normTarget = normalizeToken(built.question.targetWord || '');
    if (word) {
      if ((wordCountInBatch.get(word.id) || 0) >= maxWordCap) return false;
      if (maxWordCap <= 1 && normTarget && usedTargetWordsInBatch.has(normTarget)) return false;
      if (!allowCategoryRevisit && category && tierSeenMap[diff].has(`word:${category}:${word.id}`)) {
        return false;
      }
    } else if (maxWordCap <= 1 && normTarget && usedTargetWordsInBatch.has(normTarget)) {
      return false;
    }

    const batchSig = getBatchSig(built.question);
    if (usedPromptSigs.has(batchSig)) return false;

    const pSigSource =
      built.question.category === 'find_odd_word' ||
      built.question.category === 'correct_spelling' ||
      built.question.questionFormat === 'choose_correct_sentence' ||
      built.question.questionFormat === 'word_formation'
        ? `${built.question.prompt}::${[...built.question.options].sort().join('|')}`
        : built.question.prompt;
    const pSig = hashPromptSignature(built.question.category, pSigSource);

    if (!allowPromptRepeat && (seenSet.has(pSig) || tierSeenMap[diff].has(built.variantKey))) {
      return false;
    }
    if (!allowPromptRepeat && built.sentenceSig && (seenSet.has(built.sentenceSig) || tierSeenMap[diff].has(built.sentenceSig))) {
      return false;
    }

    // Balance A/B/C/D answer placement (~25% each across session without predictable cycling)
    const minCount = Math.min(...correctIndexCounts);
    const leastUsedSlots = ([0, 1, 2, 3] as const).filter(
      (i) => correctIndexCounts[i] === minCount
    );
    const targetSlot = leastUsedSlots[Math.floor(Math.random() * leastUsedSlots.length)];
    if (built.question.correctIndex !== targetSlot) {
      const optsCopy: [string, string, string, string] = [...built.question.options] as [
        string,
        string,
        string,
        string,
      ];
      const origCorrectText = optsCopy[built.question.correctIndex];
      optsCopy[built.question.correctIndex] = optsCopy[targetSlot];
      optsCopy[targetSlot] = origCorrectText;
      built.question.options = optsCopy;
      built.question.correctIndex = targetSlot;
    }

    const resolvedWord =
      word ||
      (built.question.wordId ? allWords.find((w) => w.id === built.question.wordId) : undefined) ||
      (normTarget ? lookupIndex.byToken.get(normTarget) : undefined);

    // Attach 5+ days revision refresher context (without revealing or copying prompt sentence)
    const contextSig = attachContextSentenceIfEligible(
      built,
      resolvedWord,
      effectiveRevisionDays,
      seenSet,
      allWords
    );

    // Build complete offline bilingual structured explanation for immediate display
    built.question.explanationDetail = buildStructuredExplanation(
      built,
      resolvedWord,
      lookupIndex
    );

    // Strict internal quality gate — discard rather than emit a flawed item
    if (!passesQualityGate(built, effectiveRevisionDays, resolvedWord, lookupIndex)) {
      return false;
    }

    const tierVarTag = `tier:${diff}:${built.variantKey}`;
    usedPromptSigs.add(batchSig);
    seenSet.add(pSig);
    seenSet.add(tierVarTag);
    tierSeenMap[diff].add(built.variantKey);
    newTagsToPersist.push(tierVarTag, pSig);

    if (built.sentenceSig) {
      seenSet.add(built.sentenceSig);
      tierSeenMap[diff].add(built.sentenceSig);
      newTagsToPersist.push(built.sentenceSig);
    }
    if (contextSig) {
      seenSet.add(contextSig);
      tierSeenMap[diff].add(contextSig);
      newTagsToPersist.push(contextSig);
    }

    if (normTarget) {
      usedTargetWordsInBatch.add(normTarget);
    }

    const trackedWord = word || resolvedWord;
    if (trackedWord && (category || built.question.category)) {
      const catTagName = category || built.question.category;
      const wordCatTag = `word:${catTagName}:${trackedWord.id}`;
      const tierWordTag = `tier:${diff}:${wordCatTag}`;
      usedWordCatInBatch.add(`${catTagName}:${trackedWord.id}`);
      usedWordIdsInBatch.add(trackedWord.id);
      acceptedWordIds.add(trackedWord.id);
      wordCountInBatch.set(trackedWord.id, (wordCountInBatch.get(trackedWord.id) || 0) + 1);
      seenSet.add(tierWordTag);
      tierSeenMap[diff].add(wordCatTag);
      newTagsToPersist.push(tierWordTag);
    }

    correctIndexCounts[built.question.correctIndex]++;
    results.push(built.question);
    return true;
  };

  const runGenerationPass = (
    maxWordCap: number,
    allowCategoryRevisit: boolean,
    allowPromptRepeat: boolean
  ) => {
    let passAttempts = 0;
    const maxPassAttempts =
      activePool.length <= 60
        ? Math.max(count * 8, activePool.length * activeCategories.length * 4, 80)
        : Math.max(count * 12, activeCategories.length * Math.min(40, activePool.length + 8));
    let consecutiveMisses = 0;
    const maxConsecutiveMisses =
      activePool.length <= 60
        ? Math.max(activeCategories.length * 4, Math.min(activePool.length, count) * 2, 16)
        : Math.max(activeCategories.length * 3, 14);
    let catCursor = 0;
    let catRetryOffset = 0;

    const tryCurated = (
      category: PracticeCategory,
      diff: DifficultyLevel,
      tierSet: Set<string>
    ): boolean => {
      const bank = CURATED_BANK_BY_CAT[category];
      if (!bank || bank.length === 0) return false;
      const allowedTokensForCollocation = strictScoped ? activePoolWordTokens : undefined;
      const allowedTokens =
        category === 'prepositions' || category === 'group_verbs' || category === 'phrases_idioms'
          ? allowedTokensForCollocation
          : activePoolWordTokens;

      const picked = pickFromCuratedBank(
        bank,
        category,
        diff,
        tierSet,
        sessionCuratedIds,
        priorityTargetWords,
        masteredTargetWords,
        allowedTokens,
        lookupIndex.byToken,
        allowPromptRepeat,
        usedTargetWordsInBatch,
        maxWordCap,
        wordCountInBatch
      );
      return tryAcceptQuestion(
        picked,
        diff,
        maxWordCap,
        allowCategoryRevisit,
        allowPromptRepeat,
        undefined,
        category
      );
    };

    const tryAcceptPassageGroup = (
      group: VariantBuildResult[] | null,
      allowPromptRepeat: boolean
    ): boolean => {
      if (!group || group.length === 0) return false;
      if (results.length + group.length > count) return false;

      const prepared: Array<{
        built: VariantBuildResult;
        diff: DifficultyLevel;
        pSig: string;
        batchSig: string;
        resolvedWord: VocabWord | undefined;
      }> = [];
      const localSigs = new Set<string>();

      for (const itemBuilt of group) {
        if (defectiveSet.has(buildQuestionDefectKey(itemBuilt.question))) return false;
        const batchSig = getBatchSig(itemBuilt.question);
        if (usedPromptSigs.has(batchSig) || localSigs.has(batchSig)) return false;
        localSigs.add(batchSig);

        const itemDiff = itemBuilt.question.difficulty;
        const pSig = hashPromptSignature(itemBuilt.question.category, itemBuilt.question.prompt);
        if (!allowPromptRepeat && (seenSet.has(pSig) || tierSeenMap[itemDiff].has(itemBuilt.variantKey))) {
          return false;
        }

        const normTarget = normalizeToken(itemBuilt.question.targetWord || '');
        const resolvedWord =
          (itemBuilt.question.wordId ? allWords.find((w) => w.id === itemBuilt.question.wordId) : undefined) ||
          (normTarget ? lookupIndex.byToken.get(normTarget) : undefined);

        // Balance A/B/C/D answer placement sequentially across passage items
        const minCount = Math.min(...correctIndexCounts);
        const leastUsedSlots = ([0, 1, 2, 3] as const).filter((i) => correctIndexCounts[i] === minCount);
        const targetSlot = leastUsedSlots[Math.floor(Math.random() * leastUsedSlots.length)];
        if (itemBuilt.question.correctIndex !== targetSlot) {
          const optsCopy: [string, string, string, string] = [...itemBuilt.question.options] as [
            string,
            string,
            string,
            string,
          ];
          const origCorrectText = optsCopy[itemBuilt.question.correctIndex];
          optsCopy[itemBuilt.question.correctIndex] = optsCopy[targetSlot];
          optsCopy[targetSlot] = origCorrectText;
          itemBuilt.question.options = optsCopy;
          itemBuilt.question.correctIndex = targetSlot;
        }

        itemBuilt.question.explanationDetail = buildStructuredExplanation(
          itemBuilt,
          resolvedWord,
          lookupIndex
        );
        if (!passesQualityGate(itemBuilt, effectiveRevisionDays, resolvedWord, lookupIndex)) {
          return false;
        }

        correctIndexCounts[itemBuilt.question.correctIndex]++;
        prepared.push({ built: itemBuilt, diff: itemDiff, pSig, batchSig, resolvedWord });
      }

      for (const entry of prepared) {
        const rawCuratedId = entry.built.variantKey.split(':').pop();
        if (rawCuratedId) sessionCuratedIds.add(rawCuratedId);

        const tierVarTag = `tier:${entry.diff}:${entry.built.variantKey}`;
        usedPromptSigs.add(entry.batchSig);
        seenSet.add(entry.pSig);
        seenSet.add(tierVarTag);
        tierSeenMap[entry.diff].add(entry.built.variantKey);
        newTagsToPersist.push(tierVarTag, entry.pSig);

        const normTarget = normalizeToken(entry.built.question.targetWord || '');
        if (normTarget) usedTargetWordsInBatch.add(normTarget);
        if (entry.resolvedWord) {
          const pCat = entry.built.question.category;
          const wordCatTag = `word:${pCat}:${entry.resolvedWord.id}`;
          const tierWordTag = `tier:${entry.diff}:${wordCatTag}`;
          usedWordCatInBatch.add(`${pCat}:${entry.resolvedWord.id}`);
          usedWordIdsInBatch.add(entry.resolvedWord.id);
          acceptedWordIds.add(entry.resolvedWord.id);
          wordCountInBatch.set(entry.resolvedWord.id, (wordCountInBatch.get(entry.resolvedWord.id) || 0) + 1);
          seenSet.add(tierWordTag);
          tierSeenMap[entry.diff].add(wordCatTag);
          newTagsToPersist.push(tierWordTag);
        }

        results.push(entry.built.question);
      }

      passageGroupsUsedInBatch++;
      if (prepared.some((e) => e.built.question.questionFormat === 'reading_comprehension')) {
        rcGroupsUsedInBatch++;
      } else {
        clozeGroupsUsedInBatch++;
      }
      return true;
    };

    while (results.length < count && passAttempts < maxPassAttempts && consecutiveMisses < maxConsecutiveMisses) {
      passAttempts++;
      const category = activeCategories[(catCursor + catRetryOffset) % activeCategories.length];
      const diff: DifficultyLevel =
        difficulty === 'mixed'
          ? MIXED_DIFFICULTY_SCHEDULE[results.length % MIXED_DIFFICULTY_SCHEDULE.length]
          : difficulty;
      const tierSet = tierSeenMap[diff];

      // 1. Collocation & idiom banks (prepositions / group_verbs / phrases_idioms) — Pure Curated Banks
      if (category === 'prepositions' || category === 'group_verbs' || category === 'phrases_idioms') {
        if (tryCurated(category, diff, tierSet)) {
          catCursor++;
          catRetryOffset = 0;
          consecutiveMisses = 0;
        } else {
          catRetryOffset++;
          consecutiveMisses++;
        }
        continue;
      }

      // 1b. Connected Passage-Based Cloze tests (atomic 3-5 blank passages kept strictly in sequence)
      // Skipped on small scoped single-day pools (e.g., Day 34 with 15 words) so every day's words get 100% unique coverage.
      const remainingSlots = count - results.length;
      const maxPassageGroupsForSession = count >= 40 ? 3 : count >= 20 ? 2 : 1;
      const maxClozeGroups = count >= 40 ? 2 : 1;
      const maxRcGroups = count >= 40 ? 2 : 1;
      const canTryPassageCloze =
        category === 'fill_blank' &&
        remainingSlots >= 3 &&
        passageGroupsUsedInBatch < maxPassageGroupsForSession &&
        clozeGroupsUsedInBatch < maxClozeGroups &&
        (!isScoped || effectiveRevisionDays >= 5 || activePool.length > 40);
      if (canTryPassageCloze) {
        const passageProb = clozeGroupsUsedInBatch === 0 && count >= 10 ? 0.65 : 0.22;
        if (Math.random() < passageProb) {
          const pGroup = pickPassageClozeGroup(
            HARD_FILL_BLANK_BANK,
            diff,
            remainingSlots,
            tierSet,
            sessionCuratedIds,
            activePoolWordTokens,
            lookupIndex.byToken,
            allowPromptRepeat
          );
          if (tryAcceptPassageGroup(pGroup, allowPromptRepeat)) {
            catCursor++;
            catRetryOffset = 0;
            consecutiveMisses = 0;
            continue;
          }
        }
      }

      // 1c. Connected Reading Comprehension passages (atomic 4-question sets kept strictly in sequence)
      // Eligible on All-Words sessions or broad multi-week reviews (15+ days) with at least 3 open slots.
      const canTryReadingComp =
        category === 'english_definition' &&
        remainingSlots >= 3 &&
        passageGroupsUsedInBatch < maxPassageGroupsForSession &&
        rcGroupsUsedInBatch < maxRcGroups &&
        !strictScoped &&
        (!isScoped || effectiveRevisionDays >= 15);
      if (canTryReadingComp) {
        const rcProb = rcGroupsUsedInBatch === 0 && count >= 10 ? 0.65 : 0.22;
        if (Math.random() < rcProb) {
          const rcGroup = pickReadingCompGroup(
            READING_COMP_BANK,
            diff,
            remainingSlots,
            tierSet,
            sessionCuratedIds,
            undefined,
            lookupIndex.byToken,
            allowPromptRepeat
          );
          if (tryAcceptPassageGroup(rcGroup, allowPromptRepeat)) {
            catCursor++;
            catRetryOffset = 0;
            consecutiveMisses = 0;
            continue;
          }
        }
      }

      // 2. Integrated permanent Gemini-authored curated banks across all remaining 9 categories
      // Prioritized for curated categories & scoped daily pools so every word receives rich exam questions.
      const curatedChance = isScoped || category === 'fill_blank' ? 0.85 : 0.65;
      if (Math.random() < curatedChance && tryCurated(category, diff, tierSet)) {
        catCursor++;
        catRetryOffset = 0;
        consecutiveMisses = 0;
        continue;
      }

      // 3. Priority wrong & learning words via dynamic word-level generator
      let acceptedDynamic = false;
      const canPullPriority = priorityShuffled.length > 0 && results.length % 3 === 0;

      if (canPullPriority) {
        for (const pWord of priorityShuffled) {
          if ((wordCountInBatch.get(pWord.id) || 0) >= maxWordCap) continue;
          if (maxWordCap === 1 && usedWordIdsInBatch.has(pWord.id)) continue;
          if (!allowCategoryRevisit && tierSet.has(`word:${category}:${pWord.id}`)) continue;
          if (usedWordCatInBatch.has(`${category}:${pWord.id}`) && activePool.length > 5) continue;
          const failKey = `${category}:${diff}:${pWord.id}:${allowCategoryRevisit ? 1 : 0}:${allowPromptRepeat ? 1 : 0}`;
          if ((failedWordCatCounts.get(failKey) || 0) >= 2) continue;

          const pBuilt = buildDynamicForCategory(
            category,
            pWord,
            diff,
            passAttempts,
            tierSet,
            allowPromptRepeat
          );
          if (
            tryAcceptQuestion(
              pBuilt,
              diff,
              maxWordCap,
              allowCategoryRevisit,
              allowPromptRepeat,
              pWord,
              category
            )
          ) {
            acceptedDynamic = true;
            break;
          } else {
            failedWordCatCounts.set(failKey, !pBuilt ? 99 : (failedWordCatCounts.get(failKey) || 0) + 1);
          }
        }
      }

      // 4. Scan rotation-sorted pool
      if (!acceptedDynamic) {
        const buckets = getPoolBucketsFor(category, diff);
        const list = allowCategoryRevisit ? [...buckets.unseen, ...buckets.seen] : buckets.unseen;
        const key = `${category}:${diff}:${allowCategoryRevisit ? 1 : 0}`;
        const startCur = poolCursor.get(key) || 0;

        for (let step = 0; step < list.length; step++) {
          const candidate = list[(startCur + step) % list.length];
          const candCount = wordCountInBatch.get(candidate.id) || 0;
          if (candCount >= maxWordCap) continue;
          if (maxWordCap === 1 && usedWordIdsInBatch.has(candidate.id)) continue;
          if (usedWordCatInBatch.has(`${category}:${candidate.id}`) && activePool.length > 5) continue;
          const failKey = `${category}:${diff}:${candidate.id}:${allowCategoryRevisit ? 1 : 0}:${allowPromptRepeat ? 1 : 0}`;
          if ((failedWordCatCounts.get(failKey) || 0) >= 2) continue;

          const built = buildDynamicForCategory(
            category,
            candidate,
            diff,
            passAttempts + step,
            tierSet,
            allowPromptRepeat
          );
          if (
            tryAcceptQuestion(
              built,
              diff,
              maxWordCap,
              allowCategoryRevisit,
              allowPromptRepeat,
              candidate,
              category
            )
          ) {
            poolCursor.set(key, startCur + step + 1);
            acceptedDynamic = true;
            break;
          } else {
            failedWordCatCounts.set(failKey, !built ? 99 : (failedWordCatCounts.get(failKey) || 0) + 1);
          }
        }

        // In Practice repeat rounds (maxWordCap > 1): allow unused variants even across seen pairs
        if (!acceptedDynamic && maxWordCap > 1) {
          const fullList = [...buckets.unseen, ...buckets.seen];
          for (let step = 0; step < fullList.length; step++) {
            const candidate = fullList[(startCur + step) % fullList.length];
            const candCount = wordCountInBatch.get(candidate.id) || 0;
            if (candCount >= maxWordCap) continue;
            const failKey = `${category}:${diff}:${candidate.id}:1:${allowPromptRepeat ? 1 : 0}`;
            if ((failedWordCatCounts.get(failKey) || 0) >= 2) continue;

            const built = buildDynamicForCategory(
              category,
              candidate,
              diff,
              passAttempts + step + 97,
              tierSet,
              allowPromptRepeat
            );
            if (
              tryAcceptQuestion(
                built,
                diff,
                maxWordCap,
                true,
                allowPromptRepeat,
                candidate,
                category
              )
            ) {
              poolCursor.set(key, startCur + step + 1);
              acceptedDynamic = true;
              break;
            } else {
              failedWordCatCounts.set(failKey, !built ? 99 : (failedWordCatCounts.get(failKey) || 0) + 1);
            }
          }
        }
      }

      // 5. Fallback to Curated bank if dynamic generation didn't yield an item
      if (!acceptedDynamic && tryCurated(category, diff, tierSet)) {
        acceptedDynamic = true;
      }

      if (acceptedDynamic) {
        catCursor++;
        catRetryOffset = 0;
        consecutiveMisses = 0;
      } else {
        catRetryOffset++;
        consecutiveMisses++;
      }
    }
  };

  // Phase 1: Strictly unseen (word, category) pairs + unseen prompts/sentences across sessions, ZERO repeated words
  runGenerationPass(1, false, false);

  // Phase 2: All (word, category) pairs visited -> revisit pairs ONLY WITH brand new unseen sentences & variants! Zero repeats!
  if (results.length < count) {
    runGenerationPass(1, true, false);
  }

  // Phase 3: Only after ALL unique variants & sentences across every word & category are genuinely exhausted
  if (results.length < count) {
    runGenerationPass(1, true, true);
  }

  // Phase 3b: Guaranteed Full Coverage sweep for small scoped pools (e.g., single-day 15-word practice or 8-word Day 106)
  // Ensures every uncovered word in activePool receives a question when count >= activePool.length before repeating any words.
  const wordCapableCategories: PracticeCategory[] = activeCategories.filter(
    (c) => c !== 'prepositions' && c !== 'group_verbs' && c !== 'phrases_idioms'
  );
  const coverageCategories: PracticeCategory[] =
    wordCapableCategories.length > 0
      ? wordCapableCategories
      : ['english_definition', 'fill_blank', 'synonym', 'find_correct_word'];

  if (isScoped && activePool.length <= 25 && results.length < count && usedWordIdsInBatch.size < activePool.length) {
    const uncoveredWords = sortWithRotation(activePool.filter((w) => !usedWordIdsInBatch.has(w.id)));
    for (const uWord of uncoveredWords) {
      if (results.length >= count) break;
      const diff: DifficultyLevel =
        difficulty === 'mixed'
          ? MIXED_DIFFICULTY_SCHEDULE[results.length % MIXED_DIFFICULTY_SCHEDULE.length]
          : difficulty;
      const tierSet = tierSeenMap[diff];
      let covered = false;
      for (let cIdx = 0; cIdx < coverageCategories.length && !covered; cIdx++) {
        const cat = coverageCategories[(results.length + cIdx) % coverageCategories.length];
        for (let attempt = 0; attempt < 3 && !covered; attempt++) {
          const built = buildDynamicForCategory(
            cat,
            uWord,
            diff,
            results.length + cIdx * 7 + attempt * 13,
            tierSet,
            true
          );
          covered = tryAcceptQuestion(built, diff, 1, true, true, uWord, cat);
        }
      }
    }
  }

  // Phase 4+: ONLY when allowWordRepeat === true (e.g. Practice mode when selected words < question count)
  if (allowWordRepeat && results.length < count) {
    const maxRounds = Math.min(8, Math.ceil(count / Math.max(1, activePool.length)) + 2);
    for (let cap = 2; cap <= maxRounds && results.length < count; cap++) {
      runGenerationPass(cap, true, false);
      if (results.length < count) {
        runGenerationPass(cap, true, true);
      }
    }
  }

  if (trackHistory) {
    if (newTagsToPersist.length > 0) {
      recordRecentHistory(newTagsToPersist);
    }
    if (acceptedWordIds.size > 0) {
      recordWordRecency(Array.from(acceptedWordIds));
    }
  }

  return results;
}

export interface DailyCoverageReport {
  totalDays: number;
  fullyCoveredDays: number;
  totalWords: number;
  totalCoverableWords: number;
  days: Array<{
    day: number;
    wordCount: number;
    coverableCount: number;
    missingWords: string[];
  }>;
}

/**
 * Validates that every vocabulary word across all 106 daily study groups can generate
 * valid, quality-gated practice questions without relying on external APIs.
 */
export function validateDailyVocabCoverage(allWords: VocabWord[]): DailyCoverageReport {
  const byDay = new Map<number, VocabWord[]>();
  for (const w of allWords) {
    const list = byDay.get(w.d) || [];
    list.push(w);
    byDay.set(w.d, list);
  }

  const orderedDays = Array.from(byDay.keys()).sort((a, b) => a - b);
  const coreCats: PracticeCategory[] = [
    'english_definition',
    'fill_blank',
    'synonym',
    'antonym',
    'find_correct_word',
    'one_word_sub',
    'correct_spelling',
    'find_odd_word',
    'analogy',
  ];

  const days: DailyCoverageReport['days'] = [];
  let totalCoverableWords = 0;
  let fullyCoveredDays = 0;

  for (const day of orderedDays) {
    const dayWords = byDay.get(day) || [];
    const qs = generatePracticeQuestions({
      sourceWords: dayWords,
      allWords,
      categories: coreCats,
      difficulty: 'mixed',
      count: dayWords.length,
      trackHistory: false,
      allowWordRepeat: false,
      revisionDays: 1,
      strictScoped: true,
    });
    const coveredIds = new Set(qs.map((q) => q.wordId).filter((id): id is string => Boolean(id)));
    const missingWords = dayWords.filter((w) => !coveredIds.has(w.id)).map((w) => w.w);
    const coverableCount = dayWords.length - missingWords.length;
    totalCoverableWords += coverableCount;
    if (missingWords.length === 0) fullyCoveredDays++;
    days.push({
      day,
      wordCount: dayWords.length,
      coverableCount,
      missingWords,
    });
  }

  return {
    totalDays: orderedDays.length,
    fullyCoveredDays,
    totalWords: allWords.length,
    totalCoverableWords,
    days,
  };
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


