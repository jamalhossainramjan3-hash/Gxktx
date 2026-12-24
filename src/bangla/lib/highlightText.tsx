import React from 'react';

type LabelTone = 'sky' | 'rose' | 'amber' | 'violet' | 'emerald' | 'indigo' | 'teal';

const LABEL_TONE_CLASSES: Record<LabelTone, string> = {
  sky: 'font-bold text-sky-800 dark:text-sky-300 bg-sky-50/90 dark:bg-sky-950/50 px-1.5 py-[1px] rounded',
  rose: 'font-bold text-rose-800 dark:text-rose-300 bg-rose-50/90 dark:bg-rose-950/50 px-1.5 py-[1px] rounded',
  amber:
    'font-bold text-amber-800 dark:text-amber-300 bg-amber-50/90 dark:bg-amber-950/50 px-1.5 py-[1px] rounded',
  violet:
    'font-bold text-violet-800 dark:text-violet-300 bg-violet-50/90 dark:bg-violet-950/50 px-1.5 py-[1px] rounded',
  emerald:
    'font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50/90 dark:bg-emerald-950/50 px-1.5 py-[1px] rounded',
  indigo:
    'font-bold text-indigo-800 dark:text-indigo-300 bg-indigo-50/90 dark:bg-indigo-950/50 px-1.5 py-[1px] rounded',
  teal: 'font-bold text-teal-800 dark:text-teal-300 bg-teal-50/90 dark:bg-teal-950/50 px-1.5 py-[1px] rounded',
};

const LABEL_GROUPS: Array<{ tone: LabelTone; re: RegExp }> = [
  {
    tone: 'rose',
    re: /^(মৃত্যু|মৃত্যুবরণ|মৃত্যুস্থান|সমাধি|হত্যাকাণ্ড|শহীদ)\s*[:ঃ]/,
  },
  {
    tone: 'sky',
    re: /^(জন্ম|জন্ম\s*[–-]\s*মৃত্যু|জন্মস্থান|পিতা|মাতা|স্ত্রী|স্বামী|ডাকনাম|পারিবারিক|শিক্ষা|শিক্ষাজীবন|কর্মজীবন|পেশা|আবির্ভাব|প্রথম প্রকাশ|আত্মপ্রকাশ|যুগ|সময়কাল|কালসীমা)\s*[:ঃ]/,
  },
  {
    tone: 'amber',
    re: /^(আসল নাম|প্রকৃত নাম|ছদ্মনাম|উপাধি|খেতাব|অভিধা|খ্যাতি|পরিচিতি|অন্য নাম|উক্তি|পঙ্ক্তি|পংক্তি|বিখ্যাত|মনে রাখুন|বিশেষ তথ্য|গুরুত্বপূর্ণ|নোট|বি\.দ্র\.)\s*[:ঃ]/,
  },
  {
    tone: 'violet',
    re: /^(পুরস্কার|সম্মাননা|নোবেল|একুশে পদক|স্বাধীনতা পুরস্কার|বাংলা একাডেমি|স্বীকৃতি|পদক|সাহিত্য পুরস্কার)\s*[:ঃ]/,
  },
  {
    tone: 'emerald',
    re: /^(সাহিত্যকর্ম|গ্রন্থ|গ্রন্থতালিকা|গ্রন্থসমূহ|গ্রন্থাবলি|রচনা|রচনাবলি|কাব্য|কাব্যগ্রন্থ|মহাকাব্য|কবিতা|উপন্যাস|নাটক|প্রহসন|গল্প|ছোটগল্প|গল্পগ্রন্থ|প্রবন্ধ|প্রবন্ধগ্রন্থ|গীতি|গান|সংগীত|অনুবাদ|আত্মজীবনী|স্মৃতিকথা|ভ্রমণকাহিনি|শিশুতোষ|কিশোর|কাহিনি|পত্রিকা|সম্পাদক|সম্পাদিত|প্রথম|সর্বপ্রথম|শ্রেষ্ঠ|উৎসর্গ|চরিত্র|প্রধান চরিত্র|মূল চরিত্র)\s*[:ঃ]/,
  },
  {
    tone: 'indigo',
    re: /^(পৃষ্ঠপোষক|পৃষ্ঠপোষকতা|প্রতিষ্ঠাতা|রচয়িতা|লেখক|কবি|ধরন|বৈশিষ্ট্য|বিষয়বস্তু|মূল বিষয়বস্তু|গঠনশৈলী|উৎস|ভাষা|ছন্দ|রচনাকাল|প্রকাশকাল|উদ্দেশ্য|আবিষ্কার|আবিষ্কারক|সংখ্যা|মোট|মুক্তিযুদ্ধ|লিখিত প্রস্তুতি)\s*[:ঃ]/,
  },
];

function getLabelTone(labelText: string): LabelTone | null {
  const trimmed = labelText.trim();
  for (const group of LABEL_GROUPS) {
    if (group.re.test(trimmed)) return group.tone;
  }
  if (/[:ঃ]$/.test(trimmed) && trimmed.length <= 32) return 'teal';
  return null;
}

/**
 * Safely highlights important exam facts in plain Bengali text using React nodes (zero raw HTML):
 * - Quoted literary works (‘গীতাঞ্জলি’, “চোখের বালি”, 'মেঘনাদবধ') → emerald chip
 * - Years / year ranges (১৮৬১, ১৯৪৭–১৯৭১, 1952) → sky chip
 * - Key Bengali factual labels (জন্ম:, মৃত্যু:, উপাধি:, পুরস্কার:, etc.) → semantic tinted badges
 */
export function highlightPlainText(text: string, keyPrefix: string): React.ReactNode[] {
  if (!text) return [];
  const tokenRe =
    /(“[^”\n]{1,65}”|‘[^’\n]{1,65}’|'[^'\n]{1,60}'|(?<![\u09E6-\u09EF0-9])(?:[০-৯]{3,4}(?:\s*[–-]\s*[০-৯]{2,4})?|(?:1[0-9]{3}|20[0-9]{2})(?:\s*[–-]\s*(?:1[0-9]{3}|20[0-9]{2}|[0-9]{2}))?)(?![\u09E6-\u09EF0-9]))/g;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    const isQuote =
      (token.startsWith('“') && token.endsWith('”')) ||
      (token.startsWith('‘') && token.endsWith('’')) ||
      (token.startsWith("'") && token.endsWith("'"));

    if (isQuote) {
      nodes.push(
        <span
          key={`${keyPrefix}-q-${idx++}`}
          className="px-1 py-[1px] rounded bg-emerald-50/95 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-medium"
        >
          {token}
        </span>,
      );
    } else {
      nodes.push(
        <span
          key={`${keyPrefix}-y-${idx++}`}
          className="px-1 py-[1px] rounded bg-sky-50/95 dark:bg-sky-950/55 text-sky-800 dark:text-sky-300 font-semibold tabular-nums"
        >
          {token}
        </span>,
      );
    }
    lastIdx = tokenRe.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }
  return nodes;
}

/**
 * Safe inline Markdown renderer with rich semantic color highlighting for study notebooks.
 */
export function renderRichInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        ...highlightPlainText(text.slice(lastIndex, match.index), `${keyPrefix}-t-${partIdx++}`),
      );
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      const tone = getLabelTone(inner);
      if (tone) {
        nodes.push(
          <strong key={`${keyPrefix}-b-${partIdx++}`} className={LABEL_TONE_CLASSES[tone]}>
            {inner}
          </strong>,
        );
      } else {
        nodes.push(
          <strong
            key={`${keyPrefix}-b-${partIdx++}`}
            className="font-semibold text-indigo-900 dark:text-indigo-200"
          >
            {highlightPlainText(inner, `${keyPrefix}-bi-${partIdx}`)}
          </strong>,
        );
      }
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx++}`}
          className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[0.9em] font-medium"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic text-teal-800 dark:text-teal-300">
          {highlightPlainText(token.slice(1, -1), `${keyPrefix}-it-${partIdx}`)}
        </em>,
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(...highlightPlainText(text.slice(lastIndex), `${keyPrefix}-e-${partIdx}`));
  }
  return nodes;
}
