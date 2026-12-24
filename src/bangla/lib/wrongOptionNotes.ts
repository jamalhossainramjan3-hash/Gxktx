import type { BankQuestion } from '../types/bank';
import { isOptionCorrect, toBengaliDigits } from './localStore';
import type { WorkDossier } from './workDossierResolver';

export interface WrongOptionNote {
  option: string;
  note: string;
}

interface WriterDigest {
  name: string;
  period: string;
  works: string[];
  questionCount: number;
}

interface WorkDigest {
  title: string;
  writer: string;
  genre: string;
  yearHint: string;
  shortSummary: string;
}

let cachedWorkIndex = new Map<string, WorkDigest>();
let cachedWriterIndex = new Map<string, WriterDigest>();
let cachedWriterList: WriterDigest[] = [];
let cachedRevision = 0;

function normalizeKey(raw: string): string {
  return String(raw || '')
    .normalize('NFC')
    .replace(/['"`“”‘’()[\]{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function stripOptionLabel(option: string): string {
  return String(option || '')
    .replace(/^[কখগঘABCDabcd][)।.\-:\s]+/, '')
    .trim();
}

function firstSentence(text: string, maxLen = 95): string {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const cut = clean.split('।')[0]?.trim() || clean;
  if (cut.length <= maxLen) return cut;
  return `${cut.slice(0, maxLen).replace(/\s+\S*$/, '')}…`;
}

function extractYearHint(pubInfo: string): string {
  const m = String(pubInfo || '').match(/([০-৯]{4}|[12][0-9]{3})/);
  return m ? m[1] : '';
}

/**
 * Returns only clean exam name + year text for the question header.
 * Strips internal AI/priority labels that leak spoilers or clutter.
 */
export function getCleanExamMeta(q: Pick<BankQuestion, 'examNameYear' | 'latestYear'>): string {
  const raw = String(q.examNameYear || '').trim();
  if (raw && !/AI\s*গুরুত্বপূর্ণ|অগ্রাধিকার/i.test(raw)) {
    return raw;
  }
  if (q.latestYear && q.latestYear > 1900) {
    return `সাল: ${toBengaliDigits(q.latestYear)}`;
  }
  return '';
}

/**
 * Registers the loaded Bangla question bank and literary dossiers once
 * so every QuestionCard and BanglaStudyModal can display concise notes
 * for all 3 wrong options instantaneously and 100% offline.
 */
export function registerWrongOptionSources(
  questions: BankQuestion[],
  dossiers: Record<string, WorkDossier>
): number {
  const workMap = new Map<string, WorkDigest>();
  const writerMap = new Map<string, { name: string; period: string; works: Set<string>; count: number }>();

  // 1. Index verified literary work dossiers (highest quality)
  for (const d of Object.values(dossiers || {})) {
    if (!d || d.key?.startsWith('ch::') || !d.title) continue;
    const titleNorm = normalizeKey(d.title);
    if (!titleNorm) continue;
    const digest: WorkDigest = {
      title: d.title,
      writer: d.writer || '',
      genre: d.genre || '',
      yearHint: extractYearHint(d.publicationInfo || ''),
      shortSummary: firstSentence(d.summary || '', 88),
    };
    if (!workMap.has(titleNorm)) {
      workMap.set(titleNorm, digest);
    }
    if (d.writer) {
      const wn = normalizeKey(d.writer);
      let entry = writerMap.get(wn);
      if (!entry) {
        entry = { name: d.writer, period: '', works: new Set(), count: 0 };
        writerMap.set(wn, entry);
      }
      if (d.title.length <= 36) entry.works.add(d.title);
    }
  }

  // 2. Enrich writer & work index from verified bank questions
  for (const q of questions || []) {
    const writer = (q.writerName || '').trim();
    const work = (q.literaryWork || '').trim();

    if (writer && writer.length >= 3 && !/বিভিন্ন|সাধারণ|অন্যান্য|বিবিধ/.test(writer)) {
      const wn = normalizeKey(writer);
      let entry = writerMap.get(wn);
      if (!entry) {
        entry = { name: writer, period: q.period || '', works: new Set(), count: 0 };
        writerMap.set(wn, entry);
      }
      if (!entry.period && q.period && q.period !== 'সাধারণ') {
        entry.period = q.period;
      }
      entry.count += 1;
      if (work && work.length >= 2 && work.length <= 36 && !/সকল|সাধারণ|বিবিধ/.test(work)) {
        entry.works.add(work);
      }
    }

    if (work && work.length >= 2 && work.length <= 42) {
      const workNorm = normalizeKey(work);
      if (!workMap.has(workNorm) && writer) {
        workMap.set(workNorm, {
          title: work,
          writer,
          genre: q.subtopic && !/গুরুত্বপূর্ণ|পরীক্ষায়|সকল/.test(q.subtopic) ? q.subtopic : '',
          yearHint: '',
          shortSummary: '',
        });
      }
    }
  }

  const writerFinalMap = new Map<string, WriterDigest>();
  const writerList: WriterDigest[] = [];
  for (const [k, v] of writerMap.entries()) {
    const digest: WriterDigest = {
      name: v.name,
      period: v.period,
      works: Array.from(v.works).slice(0, 3),
      questionCount: v.count,
    };
    writerFinalMap.set(k, digest);
    writerList.push(digest);
  }
  writerList.sort((a, b) => b.questionCount - a.questionCount);

  cachedWorkIndex = workMap;
  cachedWriterIndex = writerFinalMap;
  cachedWriterList = writerList;
  cachedRevision += 1;
  return cachedRevision;
}

export function getWrongOptionIndexRevision(): number {
  return cachedRevision;
}

function lookupWork(cleanOpt: string): WorkDigest | null {
  const norm = normalizeKey(cleanOpt);
  if (!norm || norm.length < 2) return null;
  const direct = cachedWorkIndex.get(norm);
  if (direct) return direct;

  // Strip trailing genre words like "উপন্যাস", "কাব্য", "নাটক"
  const trimmed = norm.replace(/\s+(উপন্যাস|কাব্য|কাব্যগ্রন্থ|নাটক|গল্প|কবিতা|প্রবন্ধ)$/, '').trim();
  if (trimmed && trimmed !== norm && cachedWorkIndex.has(trimmed)) {
    return cachedWorkIndex.get(trimmed) || null;
  }
  return null;
}

function lookupWriter(cleanOpt: string): WriterDigest | null {
  const norm = normalizeKey(cleanOpt);
  if (!norm || norm.length < 3) return null;
  const direct = cachedWriterIndex.get(norm);
  if (direct) return direct;

  // Match shortened names in options like "রবীন্দ্রনাথ" -> "রবীন্দ্রনাথ ঠাকুর", "বঙ্কিমচন্দ্র" -> "বঙ্কিমচন্দ্র চট্টোপাধ্যায়"
  if (norm.length >= 4 && !/\s/.test(norm)) {
    const partial = cachedWriterList.find((w) => {
      const wn = normalizeKey(w.name);
      return wn.startsWith(`${norm} `) || wn.endsWith(` ${norm}`);
    });
    if (partial) return partial;
  }
  return null;
}

function formatWorkNote(w: WorkDigest): string {
  const isBio = w.genre === 'জীবনী' || normalizeKey(w.title) === normalizeKey(w.writer);
  const head = isBio
    ? `${w.writer || w.title}${w.yearHint ? ` (${w.yearHint})` : ''}`
    : `${[w.writer ? `${w.writer}-এর` : '', w.genre || 'সাহিত্যকর্ম'].filter(Boolean).join(' ')}${w.yearHint ? ` (${w.yearHint})` : ''}`;
  if (w.shortSummary) {
    const endPunct = w.shortSummary.endsWith('…') ? '' : '।';
    return `${head} — ${w.shortSummary}${endPunct}`;
  }
  return `${head}।`;
}

function formatWriterNote(w: WriterDigest): string {
  const periodLabel = w.period && w.period !== 'সাধারণ' ? `${w.period}ের সাহিত্যিক` : 'বাংলা সাহিত্যের লেখক';
  if (w.works.length > 0) {
    return `${periodLabel}; উল্লেখযোগ্য রচনা: ${w.works.join(', ')}।`;
  }
  return `${periodLabel}; এই প্রশ্নের সঠিক উত্তর নন।`;
}

function buildFallbackNote(q: BankQuestion, cleanOpt: string, correctClean: string): string {
  if (/^[০-৯0-9]+/.test(cleanOpt) && /সাল|কত|খ্রিস্টাব্দ|বঙ্গাব্দ|সংখ্যা|মোট/.test(q.questionText)) {
    return correctClean
      ? `ভুল তথ্য/সংখ্যা; সঠিক উত্তর হলো '${correctClean}'।`
      : 'এটি সঠিক সংখ্যা বা সাল নয়।';
  }
  if (/শুদ্ধ|বানান/.test(q.questionText)) {
    return correctClean
      ? `অশুদ্ধ বানান বা রূপ; প্রমিত বানান হলো '${correctClean}'।`
      : 'এটি প্রমিত বা শুদ্ধ বানান নয়।';
  }
  return correctClean
    ? `এই প্রশ্নের প্রেক্ষাপটে '${cleanOpt}' সঠিক নয়; সঠিক উত্তর '${correctClean}'।`
    : `এই প্রশ্নের সঠিক উত্তর নয়।`;
}

/**
 * Generates concise, accurate Bengali descriptions for the 3 wrong options
 * of a multiple-choice question.
 */
export function buildWrongOptionNotes(q: BankQuestion): WrongOptionNote[] {
  if (!q || q.questionType === 'written' || !Array.isArray(q.options) || q.options.length < 2) {
    return [];
  }

  const wrongOpts = q.options.filter((opt) => !isOptionCorrect(opt, q.correctAnswer));
  if (wrongOpts.length === 0) return [];

  const correctClean = stripOptionLabel(q.correctAnswer);

  return wrongOpts.map((opt) => {
    const clean = stripOptionLabel(opt);

    // Handle "লেখক-রচনা" pair options like "রামরাম বসু-প্রবোধচন্দ্রিকা"
    const dashParts = clean.split(/[-–—]/).map((s) => s.trim()).filter(Boolean);
    if (dashParts.length === 2) {
      const workMatch = lookupWork(dashParts[1]);
      if (workMatch) {
        return { option: opt, note: formatWorkNote(workMatch) };
      }
      const writerMatch = lookupWriter(dashParts[0]);
      if (writerMatch) {
        return { option: opt, note: formatWriterNote(writerMatch) };
      }
    }

    // Prioritize matching literary work for work/character/genre questions
    const preferWork = /উপন্যাস|কাব্য|কবিতা|নাটক|গল্প|গ্রন্থ|রচনা|চরিত্র|পত্রিকা|প্রবন্ধ/.test(q.questionText);
    const work = lookupWork(clean);
    const writer = lookupWriter(clean);

    if (preferWork && work) {
      return { option: opt, note: formatWorkNote(work) };
    }
    if (writer) {
      return { option: opt, note: formatWriterNote(writer) };
    }
    if (work) {
      return { option: opt, note: formatWorkNote(work) };
    }

    return { option: opt, note: buildFallbackNote(q, clean, correctClean) };
  });
}
