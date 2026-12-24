import { DifficultyLevel, PracticeCategory, VocabWord } from '../types';
import { isFileProtocol } from './offlineCacheService';

export interface GeneratedOptionMeta {
  option: string;
  englishMeaning: string;
  banglaMeaning: string;
  whyIncorrect?: string;
}

export interface CachedAiQuestionRecord {
  id: string;
  createdAt: string;
  lastUsedAt?: string;
  category: PracticeCategory;
  difficulty: DifficultyLevel;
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

const AI_CACHE_STORAGE_KEY = 'vocab_ai_question_cache_v1';
const AI_CACHE_IDB_DB = 'vocab_ai_cache_db';
const AI_CACHE_IDB_STORE = 'ai_questions_v1';
const AI_CACHE_IDB_KEY = 'cache_v1';
const MAX_CACHED_AI_QUESTIONS = 500;
const HEALTH_RETRY_COOLDOWN_MS = 60_000;

const BANGLA_RE = /[\u0980-\u09FF]/;
const META_LEAK_RE =
  /\b(study section|word list|vocab list|studied word|studied vocabulary|this chapter|study module|flashcard deck)\b/i;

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

let memoryCache: CachedAiQuestionRecord[] = loadCacheFromLocalStorage();
let idbHydrated = false;
let lastHealthCheckAt = 0;
let cachedAiAvailable: boolean | null = null;
let inFlightPrefetch: Promise<void> | null = null;

function normalizePromptKey(category: string, prompt: string): string {
  return `${category}::${prompt.toLowerCase().replace(/\s+/g, ' ').trim()}`;
}

export function tokenJaccardSimilarity(a: string, b: string): number {
  const tokA = new Set(
    a
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 3)
  );
  const tokB = new Set(
    b
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 3)
  );
  if (tokA.size === 0 || tokB.size === 0) return 0;
  let inter = 0;
  for (const t of tokA) {
    if (tokB.has(t)) inter++;
  }
  const union = tokA.size + tokB.size - inter;
  return union > 0 ? inter / union : 0;
}

function isValidCachedRecord(raw: unknown): raw is CachedAiQuestionRecord {
  if (!raw || typeof raw !== 'object') return false;
  const r = raw as Record<string, unknown>;
  if (typeof r.category !== 'string' || !ALLOWED_CATEGORIES.has(r.category as PracticeCategory)) {
    return false;
  }
  const diff = r.difficulty;
  if (diff !== 'easy' && diff !== 'medium' && diff !== 'hard') return false;
  if (typeof r.prompt !== 'string' || r.prompt.trim().length < 8) return false;
  if (typeof r.targetWord !== 'string' || !r.targetWord.trim()) return false;
  if (META_LEAK_RE.test(r.prompt)) return false;
  if (/\bthe target word\b/i.test(r.prompt)) return false;
  if (!Array.isArray(r.options) || r.options.length !== 4) return false;
  const opts = r.options.map((o) => (typeof o === 'string' ? o.trim() : ''));
  if (opts.some((o) => !o)) return false;
  if (new Set(opts.map((o) => o.toLowerCase())).size !== 4) return false;
  if (typeof r.correctIndex !== 'number' || r.correctIndex < 0 || r.correctIndex > 3) return false;
  if (
    r.category === 'synonym' ||
    r.category === 'antonym' ||
    r.category === 'english_definition'
  ) {
    const quotedTerm = r.prompt.match(/"([^"]{2,40})"\s*(?:\(|$|\?|:|\.)/i)?.[1]?.trim();
    const esc = r.targetWord.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hasTarget = new RegExp(`\\b${esc}\\b`, 'i').test(r.prompt);
    if (!hasTarget && !quotedTerm) return false;
  }
  if (typeof r.banglaMeaning !== 'string' || !BANGLA_RE.test(r.banglaMeaning)) return false;
  if (typeof r.englishMeaning !== 'string' || !r.englishMeaning.trim()) return false;
  if (!Array.isArray(r.optionMeanings) || r.optionMeanings.length < 4) return false;
  if (
    r.optionMeanings.some(
      (m) =>
        !m ||
        typeof m !== 'object' ||
        typeof (m as GeneratedOptionMeta).option !== 'string' ||
        typeof (m as GeneratedOptionMeta).englishMeaning !== 'string' ||
        typeof (m as GeneratedOptionMeta).banglaMeaning !== 'string' ||
        !BANGLA_RE.test((m as GeneratedOptionMeta).banglaMeaning)
    )
  ) {
    return false;
  }
  return true;
}

function loadCacheFromLocalStorage(): CachedAiQuestionRecord[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(AI_CACHE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCachedRecord);
  } catch {
    return [];
  }
}

function persistLocalStorage(records: CachedAiQuestionRecord[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(AI_CACHE_STORAGE_KEY, JSON.stringify(records));
  } catch {
    try {
      window.localStorage.setItem(AI_CACHE_STORAGE_KEY, JSON.stringify(records.slice(-180)));
    } catch {
      // Ignore quota errors in constrained offline WebViews
    }
  }
}

function openAiCacheDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (db: IDBDatabase | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(db);
    };
    const timer = window.setTimeout(() => finish(null), 1000);
    try {
      const req = window.indexedDB.open(AI_CACHE_IDB_DB, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AI_CACHE_IDB_STORE)) {
          db.createObjectStore(AI_CACHE_IDB_STORE);
        }
      };
      req.onsuccess = () => finish(req.result);
      req.onerror = () => finish(null);
      req.onblocked = () => finish(null);
    } catch {
      finish(null);
    }
  });
}

async function loadCacheFromIndexedDB(): Promise<CachedAiQuestionRecord[]> {
  try {
    const db = await openAiCacheDb();
    if (!db) return [];
    return await new Promise((resolve) => {
      let settled = false;
      const finish = (rows: CachedAiQuestionRecord[]) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(rows);
      };
      const timer = window.setTimeout(() => finish([]), 1500);
      try {
        const tx = db.transaction(AI_CACHE_IDB_STORE, 'readonly');
        const store = tx.objectStore(AI_CACHE_IDB_STORE);
        const req = store.get(AI_CACHE_IDB_KEY);
        req.onsuccess = () => {
          const val = req.result;
          finish(Array.isArray(val) ? val.filter(isValidCachedRecord) : []);
        };
        req.onerror = () => finish([]);
        tx.onabort = () => finish([]);
      } catch {
        finish([]);
      }
    });
  } catch {
    return [];
  }
}

async function persistIndexedDB(records: CachedAiQuestionRecord[]): Promise<void> {
  try {
    const db = await openAiCacheDb();
    if (!db) return;
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(AI_CACHE_IDB_STORE, 'readwrite');
        const store = tx.objectStore(AI_CACHE_IDB_STORE);
        store.put(records, AI_CACHE_IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  } catch {
    // Ignore IDB failure silently
  }
}

function trimCache(records: CachedAiQuestionRecord[]): CachedAiQuestionRecord[] {
  if (records.length <= MAX_CACHED_AI_QUESTIONS) return records;
  // Prefer keeping unused records and newest used records
  const sorted = [...records].sort((a, b) => {
    const aUsed = a.lastUsedAt ? 1 : 0;
    const bUsed = b.lastUsedAt ? 1 : 0;
    if (aUsed !== bUsed) return aUsed - bUsed;
    return (b.createdAt || '').localeCompare(a.createdAt || '');
  });
  return sorted.slice(0, MAX_CACHED_AI_QUESTIONS);
}

function mergeAndSave(incoming: CachedAiQuestionRecord[]): void {
  const byKey = new Map<string, CachedAiQuestionRecord>();
  for (const r of memoryCache) {
    byKey.set(normalizePromptKey(r.category, r.prompt), r);
  }
  for (const r of incoming) {
    const k = normalizePromptKey(r.category, r.prompt);
    const existing = byKey.get(k);
    if (!existing) {
      byKey.set(k, r);
    } else if (!existing.lastUsedAt && r.lastUsedAt) {
      byKey.set(k, r);
    }
  }
  memoryCache = trimCache(Array.from(byKey.values()));
  persistLocalStorage(memoryCache);
  void persistIndexedDB(memoryCache);
}

export async function hydrateAiQuestionCache(): Promise<void> {
  if (idbHydrated) return;
  idbHydrated = true;
  const local = loadCacheFromLocalStorage();
  if (local.length > 0 && memoryCache.length === 0) {
    memoryCache = local;
  }
  const idb = await loadCacheFromIndexedDB();
  if (idb.length > 0) {
    mergeAndSave(idb);
  }
}

export function getCachedAiQuestionsSync(): CachedAiQuestionRecord[] {
  if (memoryCache.length === 0) {
    const local = loadCacheFromLocalStorage();
    if (local.length > 0) memoryCache = local;
  }
  return memoryCache;
}

export function saveAiQuestionsAndReturnRecords(
  items: Array<Omit<CachedAiQuestionRecord, 'id' | 'createdAt'> & { id?: string; createdAt?: string }>,
  studySentences: string[] = []
): CachedAiQuestionRecord[] {
  const studyLowers = studySentences.map((s) => s.trim().toLowerCase()).filter((s) => s.length >= 12);
  const existingKeys = new Set(memoryCache.map((r) => normalizePromptKey(r.category, r.prompt)));
  const added: CachedAiQuestionRecord[] = [];
  const now = new Date().toISOString();

  for (const raw of items) {
    const candidate: CachedAiQuestionRecord = {
      ...raw,
      id: raw.id || `ai-${raw.category}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: raw.createdAt || now,
    };
    if (!isValidCachedRecord(candidate)) continue;
    const pKey = normalizePromptKey(candidate.category, candidate.prompt);
    if (existingKeys.has(pKey)) continue;

    const pLower = candidate.prompt.toLowerCase();
    const overlapsStudy = studyLowers.some(
      (s) => pLower.includes(s) || tokenJaccardSimilarity(candidate.prompt, s) >= 0.55
    );
    if (overlapsStudy) continue;

    existingKeys.add(pKey);
    added.push(candidate);
  }

  if (added.length > 0) {
    mergeAndSave(added);
  }
  return added;
}

export function saveAiQuestionsToCache(
  items: Array<Omit<CachedAiQuestionRecord, 'id' | 'createdAt'> & { id?: string; createdAt?: string }>,
  studySentences: string[] = []
): number {
  return saveAiQuestionsAndReturnRecords(items, studySentences).length;
}

export function markAiQuestionsUsed(ids: string[]): void {
  if (!ids || ids.length === 0) return;
  const idSet = new Set(ids);
  const now = new Date().toISOString();
  let changed = false;
  memoryCache = memoryCache.map((r) => {
    if (idSet.has(r.id)) {
      changed = true;
      return { ...r, lastUsedAt: now };
    }
    return r;
  });
  if (changed) {
    persistLocalStorage(memoryCache);
    void persistIndexedDB(memoryCache);
  }
}

export function clearAiQuestionCache(): void {
  memoryCache = [];
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(AI_CACHE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  void persistIndexedDB([]);
}

async function checkServerAiAvailable(): Promise<boolean> {
  if (typeof window === 'undefined' || isFileProtocol() || !navigator.onLine) {
    return false;
  }
  const now = Date.now();
  if (cachedAiAvailable === false && now - lastHealthCheckAt < HEALTH_RETRY_COOLDOWN_MS) {
    return false;
  }
  if (cachedAiAvailable === true && now - lastHealthCheckAt < HEALTH_RETRY_COOLDOWN_MS) {
    return true;
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch('/api/health', {
      method: 'GET',
      cache: 'no-store',
      credentials: 'same-origin',
      signal: controller.signal,
    });
    if (!res.ok) {
      cachedAiAvailable = false;
      lastHealthCheckAt = Date.now();
      return false;
    }
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) {
      cachedAiAvailable = false;
      lastHealthCheckAt = Date.now();
      return false;
    }
    const data = (await res.json()) as { ok?: boolean; aiAvailable?: boolean };
    cachedAiAvailable = Boolean(data && data.ok && data.aiAvailable);
    lastHealthCheckAt = Date.now();
    return cachedAiAvailable;
  } catch {
    cachedAiAvailable = false;
    lastHealthCheckAt = Date.now();
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

async function waitForBackendHealthIfWakingUp(maxWaitMs: number = 15_000): Promise<'ready' | 'static' | 'unreachable'> {
  const deadline = Date.now() + maxWaitMs;
  while (Date.now() < deadline) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3000);
    try {
      const res = await fetch('/api/health', {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        signal: controller.signal,
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        return 'ready';
      }
      if (res.status === 200 || res.status === 404) {
        return 'static';
      }
    } catch {
      // Server still booting
    } finally {
      window.clearTimeout(timer);
    }
    await new Promise((r) => setTimeout(r, 2500));
  }
  return 'unreachable';
}

function sampleWordsForGeneration(words: VocabWord[], limit: number): VocabWord[] {
  if (words.length <= limit) return words;
  const copy = [...words];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
}

let rateLimitedUntil = 0;

async function fetchAndStoreAiBatch(params: {
  categories: PracticeCategory[];
  difficulty: DifficultyLevel | 'mixed';
  words: VocabWord[];
  batchCount: number;
  timeoutMs: number;
  avoidPrompts?: string[];
}): Promise<void> {
  if (Date.now() < rateLimitedUntil) return;
  const sampled = sampleWordsForGeneration(params.words, 22);
  const studySentences = params.words.map((w) => w.x).filter((x) => x && x.length >= 10);
  const cachedAvoid = memoryCache.slice(-24).map((r) => r.prompt);
  const combinedAvoid = Array.from(
    new Set([...(params.avoidPrompts || []), ...cachedAvoid])
  ).slice(0, 30);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), Math.max(30_000, params.timeoutMs));

  try {
    const res = await fetch('/api/questions/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      signal: controller.signal,
      body: JSON.stringify({
        categories: params.categories,
        difficulty: params.difficulty,
        count: Math.min(10, Math.max(4, params.batchCount)),
        words: sampled.map((w) => ({
          w: w.w,
          p: w.p,
          s: w.s,
          m: w.m,
          x: w.x,
        })),
        avoidPrompts: combinedAvoid,
      }),
    });
    if (!res.ok) {
      if (res.status === 503) {
        cachedAiAvailable = false;
        lastHealthCheckAt = Date.now();
      } else if (res.status === 429) {
        rateLimitedUntil = Date.now() + 5 * 60 * 1000;
      }
      return;
    }
    const data = (await res.json()) as {
      ok?: boolean;
      questions?: Array<Omit<CachedAiQuestionRecord, 'id' | 'createdAt'>>;
    };
    if (data?.ok && Array.isArray(data.questions) && data.questions.length > 0) {
      saveAiQuestionsToCache(data.questions, studySentences);
    }
  } catch {
    // Offline, timeout, or network error: fail silently, offline banks run cleanly
  } finally {
    window.clearTimeout(timer);
  }
}

export async function prefetchAiQuestionsIfOnline(params: {
  categories: PracticeCategory[];
  difficulty: DifficultyLevel | 'mixed';
  words: VocabWord[];
  targetCount: number;
  waitUpToMs?: number;
  avoidPrompts?: string[];
}): Promise<void> {
  if (typeof window === 'undefined' || isFileProtocol() || !navigator.onLine) {
    return;
  }

  await hydrateAiQuestionCache();

  const available = await checkServerAiAvailable();
  if (!available) return;

  const catSet = new Set(params.categories);
  const wordTokenSet =
    params.words.length > 0 && params.words.length < 400
      ? new Set(params.words.map((w) => w.w.trim().toLowerCase()))
      : null;

  const matchingUnseen = getCachedAiQuestionsSync().filter((r) => {
    if (r.lastUsedAt) return false;
    if (!catSet.has(r.category)) return false;
    if (params.difficulty !== 'mixed' && r.difficulty !== params.difficulty) return false;
    if (wordTokenSet && !wordTokenSet.has(r.targetWord.trim().toLowerCase())) return false;
    return true;
  });

  const healthyBuffer = Math.min(Math.max(4, params.targetCount), 8);
  const waitMs = params.waitUpToMs ?? 0;

  if (matchingUnseen.length >= healthyBuffer || waitMs <= 0) {
    // Cache is already healthy or caller asked for background-only warm-up
    if (matchingUnseen.length < 6 && !inFlightPrefetch) {
      inFlightPrefetch = fetchAndStoreAiBatch({
        categories: params.categories,
        difficulty: params.difficulty,
        words: params.words,
        batchCount: 6,
        timeoutMs: 45_000,
        avoidPrompts: params.avoidPrompts,
      }).finally(() => {
        inFlightPrefetch = null;
      });
    }
    return;
  }

  if (inFlightPrefetch) {
    await Promise.race([
      inFlightPrefetch,
      new Promise<void>((resolve) => window.setTimeout(resolve, waitMs)),
    ]);
    return;
  }

  const run = fetchAndStoreAiBatch({
    categories: params.categories,
    difficulty: params.difficulty,
    words: params.words,
    batchCount: Math.min(14, Math.max(6, params.targetCount)),
    timeoutMs: Math.max(1500, waitMs),
    avoidPrompts: params.avoidPrompts,
  }).finally(() => {
    inFlightPrefetch = null;
  });
  inFlightPrefetch = run;
  await run;
}

export interface OnlineGeminiBatchResult {
  ok: boolean;
  questions: CachedAiQuestionRecord[];
  error?: string;
}

export async function generateDedicatedGeminiQuestions(params: {
  categories: PracticeCategory[];
  difficulty: DifficultyLevel | 'mixed';
  words: VocabWord[];
  targetCount: number;
  onProgress?: (generatedCount: number, targetCount: number) => void;
}): Promise<OnlineGeminiBatchResult> {
  if (typeof window === 'undefined' || isFileProtocol() || !navigator.onLine) {
    return {
      ok: false,
      questions: [],
      error:
        'Online Gemini AI generation requires an active internet connection and running web server. Use the standard Start button for offline questions.',
    };
  }

  await hydrateAiQuestionCache();

  const targetCount = Math.max(1, Math.min(100, Math.round(params.targetCount)));
  const effectiveCats = params.categories.length > 0 ? params.categories : Array.from(ALLOWED_CATEGORIES);
  const catSet = new Set<PracticeCategory>(effectiveCats);
  const studySentences = params.words.map((w) => w.x).filter((x) => x && x.length >= 10);

  const collected: CachedAiQuestionRecord[] = [];
  const collectedPromptKeys = new Set<string>();
  const MICRO_BATCH = 8;
  const shuffledPool = sampleWordsForGeneration(params.words, params.words.length);
  let sliceCursor = 0;
  let lastError: string | undefined;
  let lastStatus = 0;
  let nonRetryableEnvError = false;

  params.onProgress?.(0, targetCount);

  const runMicroBatch = async (
    batchCats: PracticeCategory[],
    batchCount: number,
    wordOffset: number
  ): Promise<number> => {
    const sliceSize = Math.min(20, Math.max(1, shuffledPool.length));
    const sampled: VocabWord[] = [];
    for (let i = 0; i < sliceSize; i++) {
      sampled.push(shuffledPool[(wordOffset + i) % shuffledPool.length]);
    }

    const cachedAvoid = memoryCache.slice(-16).map((r) => r.prompt);
    const batchAvoid = collected.slice(-24).map((r) => r.prompt);
    const combinedAvoid = Array.from(new Set([...batchAvoid, ...cachedAvoid])).slice(0, 30);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 95_000);

    try {
      const res = await fetch('/api/questions/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        signal: controller.signal,
        body: JSON.stringify({
          categories: batchCats,
          difficulty: params.difficulty,
          count: batchCount,
          words: sampled.map((w) => ({
            w: w.w,
            p: w.p,
            s: w.s,
            m: w.m,
            x: w.x,
          })),
          avoidPrompts: combinedAvoid,
        }),
      });

      lastStatus = res.status;
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        if (res.status === 502 || res.status === 503 || res.status === 504) {
          const wakeStatus = await waitForBackendHealthIfWakingUp(15_000);
          if (wakeStatus === 'ready') {
            lastError = 'Server just finished starting up — retrying...';
            return -2;
          }
          if (wakeStatus === 'static') {
            nonRetryableEnvError = true;
            lastError =
              'Live Gemini AI requires the active app server and is not available in static/offline-file exports. Use the standard Start button for offline & cached questions.';
            return -1;
          }
          lastError =
            'The app server is still starting up or temporarily unavailable. Please wait a few seconds and try again, or use the standard Start button offline.';
          return -1;
        }
        nonRetryableEnvError = true;
        lastError =
          res.redirected || res.type === 'opaqueredirect'
            ? 'Your preview session needs a quick page refresh before calling Gemini AI. Please reload the page and try again.'
            : 'Live Gemini AI requires the active app server (not available in static/offline-file exports). Use the standard Start button for offline & cached questions.';
        return -1;
      }

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        questions?: Array<Omit<CachedAiQuestionRecord, 'id' | 'createdAt'>>;
      };

      if (!res.ok || !data?.ok) {
        if (res.status === 503 && data?.error?.includes('not configured')) {
          cachedAiAvailable = false;
          lastHealthCheckAt = Date.now();
        }
        lastError =
          data?.error ||
          'Unable to generate Gemini AI questions right now. You can still use the offline Start button.';
        return -1;
      }

      const rawItems = Array.isArray(data.questions) ? data.questions : [];
      const filteredRaw = rawItems.filter((item) => {
        if (!item || !catSet.has(item.category)) return false;
        const pKey = normalizePromptKey(item.category, item.prompt);
        if (collectedPromptKeys.has(pKey)) return false;
        if (collected.some((c) => tokenJaccardSimilarity(c.prompt, item.prompt) >= 0.65)) {
          return false;
        }
        return true;
      });

      const savedRecords = saveAiQuestionsAndReturnRecords(filteredRaw, studySentences);
      let addedHere = 0;
      for (const rec of savedRecords) {
        if (collected.length >= targetCount) break;
        const pKey = normalizePromptKey(rec.category, rec.prompt);
        if (collectedPromptKeys.has(pKey)) continue;
        collectedPromptKeys.add(pKey);
        collected.push(rec);
        addedHere++;
      }

      params.onProgress?.(Math.min(collected.length, targetCount), targetCount);
      return addedHere;
    } catch (err) {
      lastStatus = 0;
      const isAbort = err instanceof Error && err.name === 'AbortError';
      lastError = isAbort
        ? 'Gemini AI request timed out. Please try again or lower the question count.'
        : 'Network error reaching the Gemini AI generator. Use the offline Start button if offline.';
      return -1;
    } finally {
      window.clearTimeout(timer);
    }
  };

  // Run paced sequential 8-question batches so larger exams (e.g. 25 Qs = 3 calls)
  // conserve API quota, stay well below timeout, and stream live progress.
  const maxAttempts = Math.min(20, Math.ceil(targetCount / MICRO_BATCH) + 4);
  let catCursor = 0;
  let consecutiveFailures = 0;

  for (let attempt = 0; attempt < maxAttempts && collected.length < targetCount; attempt++) {
    const remaining = targetCount - collected.length;
    const ask = Math.min(MICRO_BATCH, remaining <= 2 ? remaining + 1 : remaining);

    const batchCats: PracticeCategory[] = [];
    for (let c = 0; c < Math.min(effectiveCats.length, Math.max(1, Math.min(MICRO_BATCH, remaining))); c++) {
      batchCats.push(effectiveCats[(catCursor + c) % effectiveCats.length]);
    }
    catCursor = (catCursor + Math.max(1, batchCats.length)) % effectiveCats.length;

    const offset = sliceCursor;
    sliceCursor += 18;

    const added = await runMicroBatch(batchCats.length > 0 ? batchCats : effectiveCats, ask, offset);

    if (added === -2) {
      continue;
    }
    if (added < 0) {
      consecutiveFailures++;
      const isDailyQuota = Boolean(lastError && /daily free-tier|daily quota/i.test(lastError));
      if (
        nonRetryableEnvError ||
        isDailyQuota ||
        lastStatus === 403 ||
        (lastStatus === 503 && lastError?.includes('not configured'))
      ) {
        break;
      }
      if (consecutiveFailures >= 3) {
        break;
      }
      await new Promise((r) => setTimeout(r, lastStatus === 429 ? 3500 : 1500));
    } else {
      consecutiveFailures = 0;
      if (collected.length < targetCount) {
        await new Promise((r) => setTimeout(r, 700));
      }
    }
  }

  if (collected.length === 0) {
    return {
      ok: false,
      questions: [],
      error: lastError || 'Gemini AI did not return matching questions for this selection. Please try again.',
    };
  }

  const finalQuestions = collected.slice(0, targetCount);
  markAiQuestionsUsed(finalQuestions.map((r) => r.id));

  return {
    ok: true,
    questions: finalQuestions,
  };
}
