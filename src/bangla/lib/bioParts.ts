import { normalizeText } from './localStore';
import type { BookPageEntry } from '../types/book';

export type StudySectionTone = 'sky' | 'emerald' | 'violet' | 'amber' | 'rose' | 'teal' | 'indigo';

export type BioPartCategory = 'life' | 'works' | 'awards' | 'quotes' | 'notes' | 'author' | 'topic';

export interface StudySection {
  id: string;
  title: string;
  category: BioPartCategory;
  tone: StudySectionTone;
  badge: string;
  markdown: string;
  sourcePage?: { pdfPage: number; part: 1 | 2 };
}

export const TONE_STYLE: Record<
  StudySectionTone,
  {
    card: string;
    headerBg: string;
    headerText: string;
    borderLeft: string;
    pillActive: string;
    pillIdle: string;
    iconBg: string;
    dot: string;
  }
> = {
  sky: {
    card: 'border-sky-200/80 dark:border-sky-900/60 bg-gradient-to-b from-sky-50/45 to-white dark:from-sky-950/20 dark:to-stone-900',
    headerBg: 'bg-sky-50/90 dark:bg-sky-950/45 border-b border-sky-200/70 dark:border-sky-900/60',
    headerText: 'text-sky-900 dark:text-sky-200',
    borderLeft: 'border-l-sky-500 dark:border-l-sky-400',
    pillActive: 'bg-sky-600 text-white border-sky-600 shadow-xs',
    pillIdle:
      'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200/80 dark:border-sky-800/70 hover:bg-sky-100/80 dark:hover:bg-sky-950/70',
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300',
    dot: 'bg-sky-500 dark:bg-sky-400',
  },
  emerald: {
    card: 'border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/45 to-white dark:from-emerald-950/20 dark:to-stone-900',
    headerBg:
      'bg-emerald-50/90 dark:bg-emerald-950/45 border-b border-emerald-200/70 dark:border-emerald-900/60',
    headerText: 'text-emerald-900 dark:text-emerald-200',
    borderLeft: 'border-l-emerald-500 dark:border-l-emerald-400',
    pillActive: 'bg-emerald-700 text-white border-emerald-700 shadow-xs',
    pillIdle:
      'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/70 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/70',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  violet: {
    card: 'border-violet-200/80 dark:border-violet-900/60 bg-gradient-to-b from-violet-50/45 to-white dark:from-violet-950/20 dark:to-stone-900',
    headerBg:
      'bg-violet-50/90 dark:bg-violet-950/45 border-b border-violet-200/70 dark:border-violet-900/60',
    headerText: 'text-violet-900 dark:text-violet-200',
    borderLeft: 'border-l-violet-500 dark:border-l-violet-400',
    pillActive: 'bg-violet-600 text-white border-violet-600 shadow-xs',
    pillIdle:
      'bg-violet-50 dark:bg-violet-950/40 text-violet-800 dark:text-violet-300 border-violet-200/80 dark:border-violet-800/70 hover:bg-violet-100/80 dark:hover:bg-violet-950/70',
    iconBg: 'bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-300',
    dot: 'bg-violet-500 dark:bg-violet-400',
  },
  amber: {
    card: 'border-amber-200/85 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/50 to-white dark:from-amber-950/20 dark:to-stone-900',
    headerBg:
      'bg-amber-50/90 dark:bg-amber-950/45 border-b border-amber-200/75 dark:border-amber-900/60',
    headerText: 'text-amber-900 dark:text-amber-200',
    borderLeft: 'border-l-amber-500 dark:border-l-amber-400',
    pillActive: 'bg-amber-600 text-white border-amber-600 shadow-xs',
    pillIdle:
      'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/70 hover:bg-amber-100/80 dark:hover:bg-amber-950/70',
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  rose: {
    card: 'border-rose-200/80 dark:border-rose-900/60 bg-gradient-to-b from-rose-50/45 to-white dark:from-rose-950/20 dark:to-stone-900',
    headerBg:
      'bg-rose-50/90 dark:bg-rose-950/45 border-b border-rose-200/70 dark:border-rose-900/60',
    headerText: 'text-rose-900 dark:text-rose-200',
    borderLeft: 'border-l-rose-500 dark:border-l-rose-400',
    pillActive: 'bg-rose-600 text-white border-rose-600 shadow-xs',
    pillIdle:
      'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200/80 dark:border-rose-800/70 hover:bg-rose-100/80 dark:hover:bg-rose-950/70',
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
  teal: {
    card: 'border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-b from-teal-50/45 to-white dark:from-teal-950/20 dark:to-stone-900',
    headerBg:
      'bg-teal-50/90 dark:bg-teal-950/45 border-b border-teal-200/70 dark:border-teal-900/60',
    headerText: 'text-teal-900 dark:text-teal-200',
    borderLeft: 'border-l-teal-500 dark:border-l-teal-400',
    pillActive: 'bg-teal-700 text-white border-teal-700 shadow-xs',
    pillIdle:
      'bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border-teal-200/80 dark:border-teal-800/70 hover:bg-teal-100/80 dark:hover:bg-teal-950/70',
    iconBg: 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300',
    dot: 'bg-teal-500 dark:bg-teal-400',
  },
  indigo: {
    card: 'border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-b from-indigo-50/45 to-white dark:from-indigo-950/20 dark:to-stone-900',
    headerBg:
      'bg-indigo-50/90 dark:bg-indigo-950/45 border-b border-indigo-200/70 dark:border-indigo-900/60',
    headerText: 'text-indigo-900 dark:text-indigo-200',
    borderLeft: 'border-l-indigo-500 dark:border-l-indigo-400',
    pillActive: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
    pillIdle:
      'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/70 hover:bg-indigo-100/80 dark:hover:bg-indigo-950/70',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
  },
};

const AUTHOR_CYCLE_TONES: StudySectionTone[] = [
  'emerald',
  'sky',
  'violet',
  'amber',
  'teal',
  'indigo',
  'rose',
];

const AWARDS_RE = /(পুরস্কার|সম্মাননা|অভিধা|উপাধি|খেতাব|পদক|নোবেল|স্বীকৃতি)/;
const QUOTES_RE = /(পঙ্ক্তি|পংক্তি|উক্তি|চরণ|উদ্ধৃতি|বিখ্যাত লাইন)/;
const NOTES_RE = /(লিখিত প্রস্তুতি|বিশেষ তথ্য|গুরুত্বপূর্ণ|মনে রাখুন|মূল্যায়ন|বৈশিষ্ট্য|আলোচনা|প্রশ্ন|তুলনা)/;
const WORKS_RE =
  /(সাহিত্যকর্ম|গ্রন্থ|কাব্য|উপন্যাস|নাটক|প্রহসন|ছোটগল্প|গল্পগ্রন্থ|গল্প|প্রবন্ধ|সংগীত|গান|অনুবাদ|আত্মজীবনী|ভ্রমণকাহিনি|শিশুতোষ|পত্রিকা|সম্পাদিত|রচনাবলি|রচনা|কবিতা)/;
const LIFE_RE =
  /(জন্ম|মৃত্যু|পরিচিতি|জীবন|পিতা|মাতা|শিক্ষা|কর্মজীবন|পেশা|ছদ্মনাম|ডাকনাম|প্রথম প্রকাশ|আত্মপ্রকাশ|খ্যাতি|বাল্যকাল|পারিবারিক|আসল নাম|প্রকৃত নাম)/;

function classifyHeading(heading: string): {
  category: BioPartCategory;
  tone: StudySectionTone;
  badge: string;
} {
  const clean = heading.replace(/[*_`]/g, '').trim();
  if (AWARDS_RE.test(clean)) return { category: 'awards', tone: 'violet', badge: 'সম্মাননা' };
  if (QUOTES_RE.test(clean)) return { category: 'quotes', tone: 'amber', badge: 'পঙ্ক্তি ও উক্তি' };
  if (NOTES_RE.test(clean)) return { category: 'notes', tone: 'rose', badge: 'বিশেষ তথ্য' };
  if (WORKS_RE.test(clean)) return { category: 'works', tone: 'emerald', badge: 'সাহিত্যকর্ম' };
  if (LIFE_RE.test(clean)) return { category: 'life', tone: 'sky', badge: 'পরিচিতি' };
  return { category: 'topic', tone: 'teal', badge: 'অধ্যায় অংশ' };
}

function isAuthorBioHeading(heading: string): boolean {
  return /\([০-৯0-9]{3,4}\s*[–-]\s*[০-৯0-9]{0,4}\s*\)/.test(heading);
}

function classifySingleLine(line: string): BioPartCategory | null {
  const trimmed = line.trim();
  if (trimmed.startsWith('>')) return 'quotes';
  const boldLabel = trimmed.match(/^[-*•]?\s*\*\*([^*]{1,40})\*\*/);
  if (!boldLabel) return null;
  const label = boldLabel[1].trim();
  if (AWARDS_RE.test(label)) return 'awards';
  if (QUOTES_RE.test(label)) return 'quotes';
  if (NOTES_RE.test(label)) return 'notes';
  if (WORKS_RE.test(label)) return 'works';
  if (LIFE_RE.test(label)) return 'life';
  return null;
}

function splitChunkByBioCategories(lines: string[], baseTitle: string): StudySection[] {
  const buckets: Record<'life' | 'works' | 'awards' | 'quotes' | 'notes', string[]> = {
    life: [],
    works: [],
    awards: [],
    quotes: [],
    notes: [],
  };

  let currentCat: 'life' | 'works' | 'awards' | 'quotes' | 'notes' = 'life';
  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      buckets[currentCat].push('');
      continue;
    }
    const detected = classifySingleLine(t);
    if (detected && detected !== 'author' && detected !== 'topic') {
      currentCat = detected;
    }
    buckets[currentCat].push(line);
  }

  const meta: Array<{
    key: 'life' | 'works' | 'awards' | 'quotes' | 'notes';
    title: string;
    tone: StudySectionTone;
    badge: string;
  }> = [
    { key: 'life', title: `${baseTitle ? 'পরিচিতি ও জীবনকথা' : 'পরিচিতি ও জীবনকথা'}`, tone: 'sky', badge: 'জীবনকথা' },
    { key: 'works', title: 'সাহিত্যকর্ম ও রচনা', tone: 'emerald', badge: 'সাহিত্যকর্ম' },
    { key: 'awards', title: 'পুরস্কার, উপাধি ও সম্মাননা', tone: 'violet', badge: 'সম্মাননা' },
    { key: 'quotes', title: 'বিখ্যাত পঙ্ক্তি ও উদ্ধৃতি', tone: 'amber', badge: 'উদ্ধৃতি' },
    { key: 'notes', title: 'বিশেষ তথ্য ও নোট', tone: 'rose', badge: 'নোট' },
  ];

  const out: StudySection[] = [];
  for (const item of meta) {
    const content = buckets[item.key].join('\n').trim();
    if (!content) continue;
    out.push({
      id: `sec-auto-${item.key}`,
      title: item.title,
      category: item.key,
      tone: item.tone,
      badge: item.badge,
      markdown: content,
    });
  }
  return out;
}

/**
 * Splits a chapter's merged pages into colorful, easy-to-memorize thematic parts
 * without losing any line of content.
 */
export function splitChapterIntoSections(
  topicTitle: string,
  pages: BookPageEntry[],
): StudySection[] {
  const topicNorm = normalizeText(topicTitle);

  interface RawChunk {
    level: number;
    heading: string;
    lines: string[];
    sourcePage: { pdfPage: number; part: 1 | 2 };
  }

  const chunks: RawChunk[] = [];
  let current: RawChunk | null = null;

  for (const page of pages) {
    const src = { pdfPage: page.pdfPage, part: page.part };
    const lines = page.markdown.replace(/\r\n/g, '\n').split('\n');
    let firstLineConsumed = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (!firstLineConsumed && !trimmed) continue;

      const hMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const headingText = hMatch[2].replace(/\*\*/g, '').trim();
        const headingNorm = normalizeText(headingText);

        // Skip redundant top heading that only repeats the chapter title
        if (!firstLineConsumed && level <= 2 && headingNorm === topicNorm) {
          firstLineConsumed = true;
          continue;
        }
        firstLineConsumed = true;

        // Treat ## author headings or ### thematic headings as split boundaries
        if (level <= 3) {
          if (current && current.lines.join('\n').trim()) {
            chunks.push(current);
          } else if (current && current.heading) {
            // Preserve empty heading only if needed (discard redundant empty header)
          }
          current = { level, heading: headingText, lines: [], sourcePage: src };
          continue;
        }
      }

      firstLineConsumed = true;
      if (!current) {
        current = { level: 0, heading: '', lines: [], sourcePage: src };
      }
      current.lines.push(line);
    }
  }

  if (current && current.lines.join('\n').trim()) {
    chunks.push(current);
  }

  // Detect whether this chapter contains multiple authors (e.g. "আহসান হাবীব ও শামসুর রাহমান")
  const authorHeadingCount = chunks.filter((c) => c.level <= 2 && isAuthorBioHeading(c.heading)).length;
  const isMultiAuthorChapter = authorHeadingCount >= 2;

  if (isMultiAuthorChapter) {
    // Group each author's sub-sections under their own color-coded author card!
    const grouped: StudySection[] = [];
    let currentAuthor: { heading: string; lines: string[]; sourcePage: { pdfPage: number; part: 1 | 2 } } | null = null;
    let colorIdx = 0;

    const flushAuthor = () => {
      if (!currentAuthor) return;
      const body = currentAuthor.lines.join('\n').trim();
      if (!body) return;
      const tone = AUTHOR_CYCLE_TONES[colorIdx % AUTHOR_CYCLE_TONES.length];
      colorIdx++;
      grouped.push({
        id: `sec-author-${grouped.length}`,
        title: currentAuthor.heading,
        category: 'author',
        tone,
        badge: 'লেখক পরিচিতি',
        markdown: body,
        sourcePage: currentAuthor.sourcePage,
      });
      currentAuthor = null;
    };

    for (const chunk of chunks) {
      if (chunk.level <= 2 && isAuthorBioHeading(chunk.heading)) {
        flushAuthor();
        currentAuthor = {
          heading: chunk.heading,
          lines: [...chunk.lines],
          sourcePage: chunk.sourcePage,
        };
      } else if (currentAuthor) {
        if (chunk.heading) {
          currentAuthor.lines.push('', `### ${chunk.heading}`, ...chunk.lines);
        } else {
          currentAuthor.lines.push('', ...chunk.lines);
        }
      } else {
        // Intro or thematic block before/outside any author heading
        const cls = classifyHeading(chunk.heading || topicTitle);
        grouped.push({
          id: `sec-pre-${grouped.length}`,
          title: chunk.heading || 'ভূমিকা ও সংক্ষিপ্ত তথ্য',
          category: cls.category,
          tone: cls.tone,
          badge: cls.badge,
          markdown: chunk.lines.join('\n').trim(),
          sourcePage: chunk.sourcePage,
        });
      }
    }
    flushAuthor();
    return grouped.filter((s) => s.markdown.trim().length > 0);
  }

  // Single-author or thematic chapter: map each heading chunk into a colored part
  const sections: StudySection[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const ch = chunks[i];
    const body = ch.lines.join('\n').trim();
    if (!body) continue;

    // If intro/bio chunk has no heading or repeats the author's name, split into life/works/awards/quotes/notes
    const isIntroOrAuthorHeader =
      !ch.heading ||
      (i === 0 && (isAuthorBioHeading(ch.heading) || normalizeText(ch.heading).includes(topicNorm)));

    if (isIntroOrAuthorHeader && body.split('\n').filter((l) => l.trim()).length >= 3) {
      const subParts = splitChunkByBioCategories(ch.lines, ch.heading || topicTitle);
      if (subParts.length >= 2) {
        for (const sp of subParts) {
          sections.push({
            ...sp,
            id: `sec-${sections.length}-${sp.category}`,
            sourcePage: ch.sourcePage,
          });
        }
        continue;
      }
    }

    const headingTitle = ch.heading || (i === 0 ? 'পরিচিতি ও মূল তথ্য' : 'আরও তথ্য');
    const cls = classifyHeading(headingTitle);
    const tone =
      cls.category === 'topic'
        ? AUTHOR_CYCLE_TONES[sections.length % AUTHOR_CYCLE_TONES.length]
        : cls.tone;

    // Avoid duplicate consecutive section titles with same category merging cleanly
    const prev = sections[sections.length - 1];
    if (prev && normalizeText(prev.title) === normalizeText(headingTitle) && headingTitle !== 'বিশেষ তথ্য') {
      prev.markdown = `${prev.markdown}\n\n${body}`;
      continue;
    }

    sections.push({
      id: `sec-${sections.length}`,
      title: headingTitle,
      category: cls.category,
      tone,
      badge: isAuthorBioHeading(headingTitle) ? 'জীবনকথা' : cls.badge,
      markdown: body,
      sourcePage: ch.sourcePage,
    });
  }

  return sections;
}
