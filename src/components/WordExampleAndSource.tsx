import React from 'react';
import { BookOpenCheck, Quote } from 'lucide-react';
import { VocabWord } from '../types';

export type SourceFilterKey =
  | 'all'
  | 'aimers'
  | 'job_vocab'
  | 'word_smart'
  | 'gre_333'
  | 'live_mcq'
  | 'iba_bcs_bank';

export const SOURCE_FILTER_OPTIONS: Array<{ id: SourceFilterKey; label: string }> = [
  { id: 'all', label: 'All Sources' },
  { id: 'aimers', label: 'Aimers' },
  { id: 'job_vocab', label: 'Job Vocab 1 & 2' },
  { id: 'word_smart', label: 'Word Smart' },
  { id: 'gre_333', label: 'GRE 333' },
  { id: 'live_mcq', label: 'Live MCQ 520' },
  { id: 'iba_bcs_bank', label: 'IBA / BCS / Bank' },
];

export function matchesSourceFilter(word: VocabWord, filter: SourceFilterKey): boolean {
  if (filter === 'all') return true;
  const src = (word.examSource || '').toLowerCase();
  if (!src) return false;
  switch (filter) {
    case 'aimers':
      return src.includes('aimer');
    case 'job_vocab':
      return src.includes('job vocab');
    case 'word_smart':
      return src.includes('word smart');
    case 'gre_333':
      return src.includes('gre 333') || src.includes('gre');
    case 'live_mcq':
      return src.includes('live mcq');
    case 'iba_bcs_bank':
      return (
        src.includes('bba') ||
        src.includes('mba') ||
        src.includes('iba') ||
        src.includes('bcs') ||
        src.includes('bank') ||
        src.includes('du ')
      );
    default:
      return true;
  }
}

export interface SourceTag {
  label: string;
  tone: 'indigo' | 'amber' | 'emerald' | 'sky' | 'violet' | 'slate';
}

export function extractSourceTags(examSource?: string): SourceTag[] {
  if (!examSource) return [];
  const lower = examSource.toLowerCase();
  const tags: SourceTag[] = [];

  if (lower.includes('aimer')) {
    tags.push({ label: 'Aimers', tone: 'violet' });
  }
  if (lower.includes('job vocab 1') || lower.includes('job vocabulary part 1') || lower.includes('job vocab 1')) {
    tags.push({ label: 'Job Vocab 1', tone: 'sky' });
  }
  if (lower.includes('job vocab 2') || lower.includes('job vocabulary part 2')) {
    tags.push({ label: 'Job Vocab 2', tone: 'sky' });
  } else if (lower.includes('job vocab') && !tags.some((t) => t.label.startsWith('Job Vocab'))) {
    tags.push({ label: 'Job Vocab', tone: 'sky' });
  }
  if (lower.includes('word smart')) {
    tags.push({ label: 'Word Smart', tone: 'emerald' });
  }
  if (lower.includes('gre 333') || lower.includes('gre ')) {
    tags.push({ label: 'GRE 333', tone: 'amber' });
  }
  if (lower.includes('live mcq')) {
    tags.push({ label: 'Live MCQ', tone: 'indigo' });
  }
  if (lower.includes('bcs') || lower.includes('bank')) {
    tags.push({ label: 'BCS / Bank', tone: 'slate' });
  }
  if (lower.includes('bba') || lower.includes('mba') || lower.includes('iba')) {
    tags.push({ label: 'IBA / BBA / MBA', tone: 'indigo' });
  }

  return tags;
}

const TONE_CLASSES: Record<SourceTag['tone'], string> = {
  indigo: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800',
  amber: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800',
  sky: 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800',
  violet: 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200/80 dark:border-violet-800',
  slate: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
};

function renderHighlightedSentence(sentence: string, targetWord: string): React.ReactNode {
  const cleanWord = targetWord.trim();
  if (!cleanWord || cleanWord.length < 2) return sentence;
  const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Match exact word or common inflections (s, es, ed, ing, ly, d)
  const regex = new RegExp(`(\\b${escaped}(?:s|es|ed|ing|ly|d)?\\b)`, 'gi');
  const parts = sentence.split(regex);
  if (parts.length === 1) return sentence;

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark
        key={i}
        className="rounded px-1 py-0.5 bg-amber-100 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 font-semibold"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export const ExampleSentenceBlock: React.FC<{
  word: string;
  example: string;
  compact?: boolean;
}> = ({ word, example, compact = false }) => {
  const text = (example || '').trim();
  if (!text) return null;

  const sentences = text
    .split(/\s+\/\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (compact) {
    return (
      <div className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300 leading-snug">
        <Quote className="w-3 h-3 text-indigo-500 shrink-0 mt-0.5" />
        <span className="line-clamp-2 italic">
          {renderHighlightedSentence(sentences[0], word)}
          {sentences.length > 1 ? ` · (${sentences.length} examples)` : ''}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {sentences.map((sent, idx) => (
        <div key={idx} className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
          {sentences.length > 1 && (
            <span className="mr-1.5 text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Ex {idx + 1}:
            </span>
          )}
          <span>&ldquo;{renderHighlightedSentence(sent, word)}&rdquo;</span>
        </div>
      ))}
    </div>
  );
};

export const WordSourceBadges: React.FC<{
  examSource?: string;
  compact?: boolean;
}> = ({ examSource, compact = false }) => {
  if (!examSource) return null;
  const tags = extractSourceTags(examSource);

  if (compact) {
    return (
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        {tags.length > 0 ? (
          tags.slice(0, 4).map((tag) => (
            <span
              key={tag.label}
              className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-semibold ${TONE_CLASSES[tag.tone]}`}
            >
              {tag.label}
            </span>
          ))
        ) : (
          <span className="inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 truncate max-w-[220px]">
            {examSource}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <BookOpenCheck className="w-3.5 h-3.5 text-indigo-500" />
        <span>Word Origin &amp; Exam Source</span>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold ${TONE_CLASSES[tag.tone]}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      )}
      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {examSource}
      </p>
    </div>
  );
};
