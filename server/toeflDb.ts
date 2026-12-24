import fs from 'fs';
import path from 'path';
import type { ToeflDatabase, ToeflQuestion } from '../src/types/toeflEngine.ts';
import { TOEFL_BOOK_REFERENCE, TOEFL_TARGET_TOTAL } from '../src/data/toeflSpec.ts';
import { TOEFL_SEED_QUESTIONS, computeToeflStats } from '../src/data/toeflSeed/index.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const TOEFL_DB_PATH = path.join(DATA_DIR, 'toefl_db.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function createSeededToeflDb(): ToeflDatabase {
  const questions: ToeflQuestion[] = TOEFL_SEED_QUESTIONS.map((q) => ({ ...q }));
  return {
    version: 1,
    bookReference: TOEFL_BOOK_REFERENCE,
    scope: 'Lessons 3 through Mini-Test 2 (20 units)',
    targetTotal: TOEFL_TARGET_TOTAL,
    updatedAt: new Date().toISOString(),
    questions,
    generationLog: [],
    rejectedLog: [],
    stats: computeToeflStats(questions, 0, 0),
  };
}

export function loadToeflDb(): ToeflDatabase {
  ensureDataDir();
  if (!fs.existsSync(TOEFL_DB_PATH)) {
    const initial = createSeededToeflDb();
    saveToeflDb(initial);
    return initial;
  }
  const raw = fs.readFileSync(TOEFL_DB_PATH, 'utf-8');
  const parsed = JSON.parse(raw) as Partial<ToeflDatabase>;
  const questions = Array.isArray(parsed.questions) ? parsed.questions : [];
  const generationLog = Array.isArray(parsed.generationLog) ? parsed.generationLog : [];
  const rejectedLog = Array.isArray(parsed.rejectedLog) ? parsed.rejectedLog : [];
  const totalDuplicatesBlocked = rejectedLog.filter(
    (r) => r.stage === 'duplicate' || r.stage === 'book_similarity',
  ).length;
  return {
    version: parsed.version || 1,
    bookReference: parsed.bookReference || TOEFL_BOOK_REFERENCE,
    scope: parsed.scope || 'Lessons 3 through Mini-Test 2 (20 units)',
    targetTotal: parsed.targetTotal || TOEFL_TARGET_TOTAL,
    updatedAt: parsed.updatedAt || new Date().toISOString(),
    questions,
    generationLog,
    rejectedLog,
    stats: computeToeflStats(questions, rejectedLog.length, totalDuplicatesBlocked),
  };
}

export function saveToeflDb(db: ToeflDatabase): void {
  ensureDataDir();
  const totalDuplicatesBlocked = db.rejectedLog.filter(
    (r) => r.stage === 'duplicate' || r.stage === 'book_similarity',
  ).length;
  db.updatedAt = new Date().toISOString();
  db.stats = computeToeflStats(db.questions, db.rejectedLog.length, totalDuplicatesBlocked);
  const tmpPath = `${TOEFL_DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf-8');
  fs.renameSync(tmpPath, TOEFL_DB_PATH);
}

export function resetToeflDb(mode: 'reseed' | 'empty' = 'reseed'): ToeflDatabase {
  const next: ToeflDatabase =
    mode === 'empty'
      ? {
          version: 1,
          bookReference: TOEFL_BOOK_REFERENCE,
          scope: 'Lessons 3 through Mini-Test 2 (20 units)',
          targetTotal: TOEFL_TARGET_TOTAL,
          updatedAt: new Date().toISOString(),
          questions: [],
          generationLog: [],
          rejectedLog: [],
          stats: computeToeflStats([], 0, 0),
        }
      : createSeededToeflDb();
  saveToeflDb(next);
  return next;
}
