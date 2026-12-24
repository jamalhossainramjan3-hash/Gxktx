import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Library,
  List,
  Minus,
  Plus,
  Quote,
  Search,
  Sparkles,
  User,
  UserSearch,
  X,
} from 'lucide-react';
import {
  BOOK_PERIOD_ORDER,
  getBookPageKey,
  getBookTopic,
  loadBookProgress,
  saveBookProgress,
  type BookPageEntry,
  type BookProgressState,
  type BookVolumeData,
} from '../../types/book';
import { normalizeText, toBengaliDigits } from '../../lib/localStore';
import { renderRichInline } from '../../lib/highlightText';
import {
  splitChapterIntoSections,
  TONE_STYLE,
  type BioPartCategory,
  type StudySectionTone,
} from '../../lib/bioParts';
import { BACKUP_UPDATED_EVENT } from '../../../services/totalBackupService';
import { dropNavLayers, popNavLayer, pushNavLayer } from '../../../utils/navHistory';

type StatusFilter = 'all' | 'unread' | 'read' | 'bookmarked';

interface ChapterGroup {
  id: string;
  period: string;
  topic: string;
  pages: BookPageEntry[];
  printedRange: string;
  partLabel: string;
}

interface EraGroup {
  period: string;
  index: number;
  chapters: ChapterGroup[];
  pages: BookPageEntry[];
}

const volCache: Partial<Record<1 | 2, BookVolumeData>> = {};
const volPromises: Partial<Record<1 | 2, Promise<BookVolumeData>>> = {};

async function loadBookVolume(part: 1 | 2): Promise<BookVolumeData> {
  if (volCache[part]) return volCache[part]!;
  if (!volPromises[part]) {
    volPromises[part] = fetch(`/data/bangla-book-part${part}.json?v=3`, {
      credentials: 'same-origin',
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<BookVolumeData>;
      })
      .then((data) => {
        volCache[part] = data;
        return data;
      })
      .catch((err) => {
        delete volPromises[part];
        throw err;
      });
  }
  return volPromises[part]!;
}

function computePrintedRange(pages: BookPageEntry[]): string {
  if (pages.length === 0) return '';
  const first = (pages[0].printedPages || '').trim();
  const last = (pages[pages.length - 1].printedPages || '').trim();
  if (!first) return last;
  if (!last || first === last) return first;
  const startPart = first.split(/[–-]/)[0].trim();
  const endParts = last.split(/[–-]/);
  const endPart = endParts[endParts.length - 1].trim();
  if (!startPart || !endPart || startPart === endPart) return first;
  return `${startPart}–${endPart}`;
}

function computePartLabel(pages: BookPageEntry[]): string {
  const has1 = pages.some((p) => p.part === 1);
  const has2 = pages.some((p) => p.part === 2);
  if (has1 && has2) return '১ম ও ২য় খণ্ড';
  return has1 ? '১ম খণ্ড' : '২য় খণ্ড';
}

function isTableSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  return /^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(trimmed);
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function NotebookMarkdown({
  markdown,
  sizeClass,
  chapterTitle,
  topicTitle,
}: {
  markdown: string;
  sizeClass: string;
  chapterTitle?: string;
  topicTitle?: string;
}) {
  const blocks = useMemo(() => {
    const rawLines = markdown.replace(/\r\n/g, '\n').split('\n');
    let startIdx = 0;
    while (startIdx < rawLines.length && !rawLines[startIdx].trim()) startIdx++;

    // Skip redundant opening heading if it duplicates the chapter/topic header
    if (startIdx < rawLines.length) {
      const m = rawLines[startIdx].trim().match(/^#{1,2}\s+(.+)$/);
      if (m) {
        const headingNorm = normalizeText(m[1].replace(/\*\*/g, ''));
        if (
          (chapterTitle && headingNorm === normalizeText(chapterTitle)) ||
          (topicTitle && headingNorm === normalizeText(topicTitle))
        ) {
          startIdx++;
        }
      }
    }

    const lines = rawLines.slice(startIdx);
    const out: React.ReactNode[] = [];
    let i = 0;
    let bKey = 0;

    while (i < lines.length) {
      const raw = lines[i];
      const trimmed = raw.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      if (/^[-*_]{3,}$/.test(trimmed)) {
        out.push(
          <hr key={`hr-${bKey++}`} className="my-5 border-stone-200/80 dark:border-stone-800" />,
        );
        i++;
        continue;
      }

      const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const content = renderRichInline(headingMatch[2], `h-${bKey}`);
        if (level === 1) {
          out.push(
            <h2
              key={`h-${bKey++}`}
              className="mt-6 mb-2.5 pb-1.5 border-b-2 border-emerald-200 dark:border-emerald-900/70 font-serif font-bold text-lg sm:text-[21px] text-emerald-900 dark:text-emerald-200"
            >
              {content}
            </h2>,
          );
        } else if (level === 2) {
          out.push(
            <h3
              key={`h-${bKey++}`}
              className="mt-5 mb-2 pl-3 border-l-[3px] border-teal-600 dark:border-teal-400 font-serif font-bold text-base sm:text-[18px] text-teal-900 dark:text-teal-200"
            >
              {content}
            </h3>,
          );
        } else {
          out.push(
            <h4
              key={`h-${bKey++}`}
              className="mt-4 mb-1.5 font-semibold text-sm sm:text-[15.5px] text-amber-900 dark:text-amber-300"
            >
              {content}
            </h4>,
          );
        }
        i++;
        continue;
      }

      if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparatorRow(lines[i + 1])) {
        const headers = splitTableRow(raw);
        i += 2;
        const rows: string[][] = [];
        while (i < lines.length && lines[i].trim().includes('|')) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        out.push(
          <div
            key={`tbl-${bKey++}`}
            className="my-4 overflow-x-auto rounded-xl border border-emerald-200/70 dark:border-stone-700 bg-white dark:bg-stone-900"
          >
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200/70 dark:border-stone-700">
                  {headers.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className="px-3.5 py-2.5 font-semibold text-emerald-950 dark:text-emerald-200 whitespace-nowrap"
                    >
                      {renderRichInline(h, `th-${bKey}-${hIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      rIdx % 2 === 1
                        ? 'bg-stone-50/70 dark:bg-stone-800/30'
                        : 'bg-white dark:bg-stone-900'
                    }
                  >
                    {headers.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2 align-top text-stone-800 dark:text-stone-200 leading-relaxed"
                      >
                        {renderRichInline(row[cIdx] ?? '', `td-${bKey}-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        continue;
      }

      if (trimmed.startsWith('>')) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        out.push(
          <blockquote
            key={`bq-${bKey++}`}
            className="my-4 pl-4 pr-4 py-3 border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 rounded-r-xl font-serif italic text-amber-950 dark:text-amber-100 space-y-1"
          >
            {quoteLines.map((ql, qi) => (
              <p key={qi}>{renderRichInline(ql, `bq-${bKey}-${qi}`)}</p>
            ))}
          </blockquote>,
        );
        continue;
      }

      if (/^[-*•]\s+/.test(trimmed)) {
        const items: Array<{ text: string; nested: boolean }> = [];
        while (i < lines.length) {
          const cur = lines[i];
          const curTrim = cur.trim();
          const m = curTrim.match(/^[-*•]\s+(.+)$/);
          if (!m) break;
          const leadingSpaces = cur.search(/\S/);
          items.push({ text: m[1], nested: leadingSpaces >= 2 });
          i++;
        }
        out.push(
          <ul key={`ul-${bKey++}`} className="my-3 space-y-1.5 pl-1">
            {items.map((item, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2.5 text-stone-800 dark:text-stone-200 ${
                  item.nested ? 'pl-5' : ''
                }`}
              >
                <span
                  className={`mt-[0.72em] shrink-0 rounded-full ${
                    item.nested
                      ? 'w-1.5 h-1.5 border border-teal-600 dark:border-teal-400'
                      : 'w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400'
                  }`}
                />
                <span className="flex-1">{renderRichInline(item.text, `li-${bKey}-${idx}`)}</span>
              </li>
            ))}
          </ul>,
        );
        continue;
      }

      if (/^[0-9০-৯]+[.)]\s+/.test(trimmed)) {
        const items: Array<{ marker: string; text: string }> = [];
        while (i < lines.length) {
          const curTrim = lines[i].trim();
          const m = curTrim.match(/^([0-9০-৯]+[.)])\s+(.+)$/);
          if (!m) break;
          items.push({ marker: m[1], text: m[2] });
          i++;
        }
        out.push(
          <ol key={`ol-${bKey++}`} className="my-3 space-y-1.5 pl-1">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-stone-800 dark:text-stone-200"
              >
                <span className="font-semibold text-teal-800 dark:text-teal-300 shrink-0 min-w-[1.5rem] tabular-nums">
                  {item.marker}
                </span>
                <span className="flex-1">{renderRichInline(item.text, `ol-${bKey}-${idx}`)}</span>
              </li>
            ))}
          </ol>,
        );
        continue;
      }

      const paraLines: string[] = [];
      while (i < lines.length) {
        const curTrim = lines[i].trim();
        if (
          !curTrim ||
          /^(#{1,4}\s+|[-*•]\s+|[0-9০-৯]+[.)]\s+|>|[-*_]{3,}$)/.test(curTrim) ||
          (curTrim.includes('|') && i + 1 < lines.length && isTableSeparatorRow(lines[i + 1]))
        ) {
          break;
        }
        paraLines.push(curTrim);
        i++;
      }
      if (paraLines.length > 0) {
        out.push(
          <p key={`p-${bKey++}`} className="my-2.5 text-stone-800 dark:text-stone-200">
            {renderRichInline(paraLines.join(' '), `p-${bKey}`)}
          </p>,
        );
      }
    }

    return out;
  }, [markdown, chapterTitle, topicTitle]);

  return <div className={`leading-[1.9] ${sizeClass} first:*:mt-0`}>{blocks}</div>;
}

function buildEraGroups(pages: BookPageEntry[]): EraGroup[] {
  const eraMap = new Map<string, Map<string, BookPageEntry[]>>();
  for (const p of pages) {
    const period = p.period || 'বিবিধ ও পরীক্ষা প্রস্তুতি';
    const topic = getBookTopic(p);
    let chMap = eraMap.get(period);
    if (!chMap) {
      chMap = new Map<string, BookPageEntry[]>();
      eraMap.set(period, chMap);
    }
    const list = chMap.get(topic) || [];
    list.push(p);
    chMap.set(topic, list);
  }

  const orderedEntries = Array.from(eraMap.entries()).sort((a, b) => {
    const ia = BOOK_PERIOD_ORDER.indexOf(a[0] as (typeof BOOK_PERIOD_ORDER)[number]);
    const ib = BOOK_PERIOD_ORDER.indexOf(b[0] as (typeof BOOK_PERIOD_ORDER)[number]);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  return orderedEntries.map(([period, chMap], idx) => {
    const chapters: ChapterGroup[] = [];
    const eraPages: BookPageEntry[] = [];
    for (const [topic, list] of chMap.entries()) {
      const sorted = [...list].sort(
        (a, b) => (a.order ?? a.part * 1000 + a.pdfPage) - (b.order ?? b.part * 1000 + b.pdfPage),
      );
      eraPages.push(...sorted);
      chapters.push({
        id: `${period}::${topic}`,
        period,
        topic,
        pages: sorted,
        printedRange: computePrintedRange(sorted),
        partLabel: computePartLabel(sorted),
      });
    }
    return { period, index: idx + 1, chapters, pages: eraPages };
  });
}

export interface BookTabProps {
  onVerifyPdf: (pdfPage: number, part?: 1 | 2) => void;
  onBack?: () => void;
}

export function BookTab({ onVerifyPdf, onBack }: BookTabProps) {
  const [volumes, setVolumes] = useState<Partial<Record<1 | 2, BookVolumeData>>>(() => ({
    ...volCache,
  }));
  const [loading, setLoading] = useState(!volCache[1] || !volCache[2]);
  const [error, setError] = useState<string | null>(null);

  const [partFilter, setPartFilter] = useState<'all' | 1 | 2>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');
  const [authorOnly, setAuthorOnly] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [expandedEras, setExpandedEras] = useState<Record<string, boolean>>({
    'প্রাচীন যুগ': true,
    'মধ্যযুগ': true,
  });
  const [progress, setProgress] = useState<BookProgressState>(() => loadBookProgress());

  const libraryScrollRef = useRef<number>(0);
  const readerLayerIdRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(!volCache[1] || !volCache[2]);
    setError(null);
    Promise.all([loadBookVolume(1), loadBookVolume(2)])
      .then(([v1, v2]) => {
        if (!cancelled) {
          setVolumes({ 1: v1, 2: v2 });
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('বইয়ের নোটবুক লোড করা যায়নি।');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync live when a backup is restored
  useEffect(() => {
    const onBackup = (ev: Event) => {
      const detail = (ev as CustomEvent<{ modules?: string[] }>).detail;
      if (!detail?.modules || detail.modules.includes('bangla')) {
        setProgress(loadBookProgress());
      }
    };
    window.addEventListener(BACKUP_UPDATED_EVENT, onBackup);
    return () => window.removeEventListener(BACKUP_UPDATED_EVENT, onBackup);
  }, []);

  // Clean up any open reader history layer if BookTab unmounts
  useEffect(() => {
    return () => {
      if (readerLayerIdRef.current !== null) {
        dropNavLayers([readerLayerIdRef.current]);
        readerLayerIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!tocOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [tocOpen]);

  const restoreScrollY = useCallback((y: number) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'auto' });
      });
    });
  }, []);

  const updateProgress = useCallback((fn: (prev: BookProgressState) => BookProgressState) => {
    setProgress((prev) => {
      const next = fn(prev);
      saveBookProgress(next);
      return next;
    });
  }, []);

  const allStudyPages = useMemo<BookPageEntry[]>(() => {
    const out: BookPageEntry[] = [];
    if (volumes[1]) {
      out.push(...volumes[1].pages.filter((p) => p.hasStudyContent && p.markdown.trim().length > 0));
    }
    if (volumes[2]) {
      out.push(...volumes[2].pages.filter((p) => p.hasStudyContent && p.markdown.trim().length > 0));
    }
    return out.sort(
      (a, b) => (a.order ?? a.part * 1000 + a.pdfPage) - (b.order ?? b.part * 1000 + b.pdfPage),
    );
  }, [volumes]);

  const readSet = useMemo(() => new Set(progress.readKeys), [progress.readKeys]);
  const bookmarkSet = useMemo(() => new Set(progress.bookmarkedKeys), [progress.bookmarkedKeys]);

  const fullEraGroups = useMemo(() => buildEraGroups(allStudyPages), [allStudyPages]);
  const allChapters = useMemo(
    () => fullEraGroups.flatMap((e) => e.chapters),
    [fullEraGroups],
  );

  const chapterIdByPageKey = useMemo(() => {
    const map = new Map<string, string>();
    for (const ch of allChapters) {
      for (const pg of ch.pages) {
        map.set(getBookPageKey(pg), ch.id);
      }
    }
    return map;
  }, [allChapters]);

  const filteredPages = useMemo(() => {
    const q = normalizeText(search);
    return allStudyPages.filter((p) => {
      const key = getBookPageKey(p);
      if (partFilter !== 'all' && p.part !== partFilter) return false;
      if (statusFilter === 'read' && !readSet.has(key)) return false;
      if (statusFilter === 'unread' && readSet.has(key)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkSet.has(key)) return false;
      if (!q) return true;
      if (authorOnly) {
        return (
          normalizeText(getBookTopic(p)).includes(q) ||
          normalizeText(p.chapterTitle).includes(q)
        );
      }
      return (
        normalizeText(p.chapterTitle).includes(q) ||
        normalizeText(getBookTopic(p)).includes(q) ||
        normalizeText(p.period).includes(q) ||
        normalizeText(p.printedPages).includes(q) ||
        normalizeText(p.markdown).includes(q)
      );
    });
  }, [allStudyPages, partFilter, statusFilter, readSet, bookmarkSet, search, authorOnly]);

  const filteredEraGroups = useMemo(() => buildEraGroups(filteredPages), [filteredPages]);

  const activeChapter = useMemo(() => {
    if (!selectedChapterId) return null;
    return allChapters.find((c) => c.id === selectedChapterId) ?? null;
  }, [selectedChapterId, allChapters]);

  const openChapter = useCallback(
    (chapter: ChapterGroup, fromLibrary = false) => {
      if (fromLibrary && selectedChapterId === null) {
        libraryScrollRef.current = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
      }
      if (readerLayerIdRef.current === null) {
        readerLayerIdRef.current = pushNavLayer(() => {
          readerLayerIdRef.current = null;
          setTocOpen(false);
          setSelectedChapterId(null);
          restoreScrollY(libraryScrollRef.current);
        });
      }
      const firstKey = chapter.pages[0] ? getBookPageKey(chapter.pages[0]) : null;
      setSelectedChapterId(chapter.id);
      setActiveSectionId(null);
      setTocOpen(false);
      if (firstKey) {
        updateProgress((prev) => ({ ...prev, lastKey: firstKey }));
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [restoreScrollY, selectedChapterId, updateProgress],
  );

  const closeReader = useCallback(() => {
    setTocOpen(false);
    if (readerLayerIdRef.current !== null) {
      const id = readerLayerIdRef.current;
      readerLayerIdRef.current = null;
      popNavLayer(id);
    }
    setSelectedChapterId(null);
    restoreScrollY(libraryScrollRef.current);
  }, [restoreScrollY]);

  const toggleChapterRead = useCallback(
    (chapter: ChapterGroup) => {
      const keys = chapter.pages.map(getBookPageKey);
      updateProgress((prev) => {
        const prevSet = new Set(prev.readKeys);
        const allDone = keys.every((k) => prevSet.has(k));
        if (allDone) {
          for (const k of keys) prevSet.delete(k);
        } else {
          for (const k of keys) prevSet.add(k);
        }
        return { ...prev, readKeys: Array.from(prevSet) };
      });
    },
    [updateProgress],
  );

  const toggleChapterBookmark = useCallback(
    (chapter: ChapterGroup) => {
      const primaryKey = chapter.pages[0] ? getBookPageKey(chapter.pages[0]) : null;
      if (!primaryKey) return;
      const keys = chapter.pages.map(getBookPageKey);
      updateProgress((prev) => {
        const prevSet = new Set(prev.bookmarkedKeys);
        const hasAny = keys.some((k) => prevSet.has(k));
        if (hasAny) {
          for (const k of keys) prevSet.delete(k);
        } else {
          prevSet.add(primaryKey);
        }
        return { ...prev, bookmarkedKeys: Array.from(prevSet) };
      });
    },
    [updateProgress],
  );

  const cycleFontSize = useCallback(
    (dir: -1 | 1) => {
      const order: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
      updateProgress((prev) => {
        const idx = order.indexOf(prev.fontSize);
        const nextIdx = Math.max(0, Math.min(order.length - 1, idx + dir));
        return { ...prev, fontSize: order[nextIdx] };
      });
    },
    [updateProgress],
  );

  const toggleEra = useCallback((period: string) => {
    setExpandedEras((prev) => ({ ...prev, [period]: !prev[period] }));
  }, []);

  const allExpanded = useMemo(
    () =>
      filteredEraGroups.length > 0 &&
      filteredEraGroups.every((era) => Boolean(expandedEras[era.period])),
    [filteredEraGroups, expandedEras],
  );

  const toggleExpandAll = useCallback(() => {
    if (allExpanded) {
      setExpandedEras({});
    } else {
      const next: Record<string, boolean> = {};
      for (const era of filteredEraGroups) next[era.period] = true;
      setExpandedEras(next);
    }
  }, [allExpanded, filteredEraGroups]);

  const fontClass =
    progress.fontSize === 'sm'
      ? 'text-[14.5px]'
      : progress.fontSize === 'lg'
        ? 'text-[18px]'
        : 'text-[15.5px] sm:text-[16.5px]';

  const lastOpenedChapter = useMemo(() => {
    if (!progress.lastKey) return null;
    const chId = chapterIdByPageKey.get(progress.lastKey);
    if (!chId) return null;
    return allChapters.find((c) => c.id === chId) ?? null;
  }, [progress.lastKey, chapterIdByPageKey, allChapters]);

  const activeChapterSections = useMemo(
    () => (activeChapter ? splitChapterIntoSections(activeChapter.topic, activeChapter.pages) : []),
    [activeChapter],
  );

  const jumpToSection = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 122;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const renderSectionIcon = (category: BioPartCategory) => {
    switch (category) {
      case 'life':
      case 'author':
        return <User className="w-4 h-4" />;
      case 'works':
        return <Library className="w-4 h-4" />;
      case 'awards':
        return <Award className="w-4 h-4" />;
      case 'quotes':
        return <Quote className="w-4 h-4" />;
      case 'notes':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const ERA_TONES: StudySectionTone[] = [
    'emerald',
    'sky',
    'violet',
    'amber',
    'teal',
    'indigo',
    'rose',
  ];

  const activeChapterIdx = activeChapter
    ? allChapters.findIndex((c) => c.id === activeChapter.id)
    : -1;
  const prevChapter = activeChapterIdx > 0 ? allChapters[activeChapterIdx - 1] : null;
  const nextChapter =
    activeChapterIdx >= 0 && activeChapterIdx < allChapters.length - 1
      ? allChapters[activeChapterIdx + 1]
      : null;

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 text-stone-600 dark:text-stone-300">
        <div className="h-8 w-8 rounded-full border-2 border-emerald-700 dark:border-emerald-400 border-t-transparent animate-spin" />
        <span className="text-sm font-medium">নোটবুক লোড হচ্ছে…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-16 text-center space-y-3">
        <p className="text-sm text-stone-600 dark:text-stone-300">{error}</p>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setLoading(true);
            Promise.all([loadBookVolume(1), loadBookVolume(2)])
              .then(([v1, v2]) => {
                setVolumes({ 1: v1, 2: v2 });
                setLoading(false);
              })
              .catch(() => {
                setError('বইয়ের নোটবুক লোড করা যায়নি।');
                setLoading(false);
              });
          }}
          className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
        >
          আবার চেষ্টা করুন
        </button>
      </div>
    );
  }

  // ── Continuous Unified Chapter / Author Biography Reader ──
  if (activeChapter) {
    const chKeys = activeChapter.pages.map(getBookPageKey);
    const isRead = chKeys.length > 0 && chKeys.every((k) => readSet.has(k));
    const isBookmarked = chKeys.some((k) => bookmarkSet.has(k));
    const firstPage = activeChapter.pages[0];

    return (
      <div className="space-y-3.5 iba-enter-forward">
        {/* Compact Sticky Reader Toolbar */}
        <div className="sticky top-14 z-20 -mx-3 sm:mx-0 px-3 sm:px-4 py-2 bg-stone-100/95 dark:bg-stone-950/95 backdrop-blur border-b sm:border sm:rounded-2xl border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={closeReader}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-stone-800 dark:text-stone-100 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ফিরে যান</span>
            </button>
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-950 transition-colors cursor-pointer shrink-0"
              aria-label="সূচিপত্র"
            >
              <List className="w-3.5 h-3.5" />
              <span>সূচি</span>
            </button>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => cycleFontSize(-1)}
              disabled={progress.fontSize === 'sm'}
              aria-label="ছোট অক্ষর"
              className="p-1.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 px-0.5">
              অ
            </span>
            <button
              type="button"
              onClick={() => cycleFontSize(1)}
              disabled={progress.fontSize === 'lg'}
              aria-label="বড় অক্ষর"
              className="p-1.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-35 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => toggleChapterRead(activeChapter)}
              aria-label="পড়া সম্পন্ন"
              title="পড়া সম্পন্ন"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ml-1 ${
                isRead
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                  : 'text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => toggleChapterBookmark(activeChapter)}
              aria-label="সংরক্ষণ"
              title="সংরক্ষণ করুন"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400'
                  : 'text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>

            {firstPage && (
              <button
                type="button"
                onClick={() => onVerifyPdf(firstPage.pdfPage, firstPage.part)}
                aria-label="মূল স্ক্যান দেখুন"
                title="মূল PDF স্ক্যান দেখুন"
                className="p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Slide-over Table of Contents Drawer */}
        {tocOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-stone-950/50 backdrop-blur-[1px]"
              onClick={() => setTocOpen(false)}
            />
            <aside className="relative z-10 w-[84vw] max-w-sm h-full bg-white dark:bg-stone-900 shadow-2xl flex flex-col border-r border-stone-200 dark:border-stone-800">
              <div className="px-4 py-3.5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-50">
                    সূচিপত্র
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label="সূচি বন্ধ করুন"
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
                {fullEraGroups.map((era) => (
                  <div key={era.period} className="space-y-1">
                    <div className="px-2 text-[11px] font-bold text-emerald-800 dark:text-emerald-400">
                      {toBengaliDigits(era.index)}. {era.period}
                    </div>
                    <div className="space-y-0.5">
                      {era.chapters.map((ch) => {
                        const isActive = ch.id === activeChapter.id;
                        const chDone = ch.pages.every((p) => readSet.has(getBookPageKey(p)));
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => openChapter(ch)}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 font-semibold'
                                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                            }`}
                          >
                            <span className="flex-1 truncate">{ch.topic}</span>
                            {chDone && (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* Unified Color-Coded Chapter / Author Biography View */}
        <article className="space-y-4">
          {/* Vibrant Chapter Header Card */}
          <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/90 via-sky-50/45 to-amber-50/45 dark:from-emerald-950/40 dark:via-stone-900 dark:to-amber-950/20 px-4 sm:px-6 pt-5 pb-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-900/60 font-semibold text-emerald-900 dark:text-emerald-200">
                {activeChapter.period}
              </span>
              {activeChapter.printedRange && (
                <span className="text-[11px] font-medium text-stone-600 dark:text-stone-400 tabular-nums">
                  পৃ. {activeChapter.printedRange}
                </span>
              )}
            </div>

            <h1 className="font-serif font-bold text-xl sm:text-[26px] text-stone-900 dark:text-stone-50 leading-snug">
              {activeChapter.topic}
            </h1>

            {/* Quick-jump color legend */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-stone-600 dark:text-stone-400 pt-0.5">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                সাহিত্যকর্ম
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                সাল ও জীবন
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                সম্মাননা
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                উপাধি ও উক্তি
              </span>
            </div>

            {/* Colored Part Quick-Jump Pills */}
            {activeChapterSections.length >= 2 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 pt-1">
                {activeChapterSections.map((sec, sIdx) => {
                  const style = TONE_STYLE[sec.tone];
                  const isActive = (activeSectionId ?? activeChapterSections[0]?.id) === sec.id;
                  const shortLabel =
                    sec.title.length > 22 ? `${sec.title.slice(0, 22).trim()}…` : sec.title;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                        isActive ? style.pillActive : style.pillIdle
                      }`}
                    >
                      <span className="tabular-nums opacity-85">
                        {toBengaliDigits(sIdx + 1)}.
                      </span>
                      <span>{shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Color-Coded Thematic Part Cards */}
          <div className="space-y-4">
            {activeChapterSections.map((sec, sIdx) => {
              const style = TONE_STYLE[sec.tone];
              return (
                <section
                  key={sec.id}
                  id={sec.id}
                  className={`rounded-2xl border border-l-4 ${style.borderLeft} ${style.card} shadow-xs overflow-hidden scroll-mt-28`}
                >
                  <header
                    className={`px-4 sm:px-6 py-3 flex items-center justify-between gap-3 ${style.headerBg}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${style.iconBg}`}
                      >
                        {renderSectionIcon(sec.category)}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide opacity-80">
                          <span className={style.headerText}>
                            পার্ট {toBengaliDigits(sIdx + 1)}
                          </span>
                          <span className="text-stone-400 dark:text-stone-500">·</span>
                          <span className={style.headerText}>{sec.badge}</span>
                        </div>
                        <h2
                          className={`font-serif font-bold text-base sm:text-[18px] leading-snug ${style.headerText}`}
                        >
                          {sec.title}
                        </h2>
                      </div>
                    </div>

                    {sec.sourcePage && (
                      <button
                        type="button"
                        onClick={() => onVerifyPdf(sec.sourcePage!.pdfPage, sec.sourcePage!.part)}
                        title="মূল PDF স্ক্যান দেখুন"
                        aria-label="মূল PDF স্ক্যান দেখুন"
                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-white/70 dark:hover:bg-stone-800/70 cursor-pointer shrink-0 transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    )}
                  </header>

                  <div className="px-4 sm:px-6 py-4 sm:py-5 max-w-[74ch]">
                    <NotebookMarkdown
                      markdown={sec.markdown}
                      sizeClass={fontClass}
                      chapterTitle={sec.title}
                      topicTitle={activeChapter.topic}
                    />
                  </div>
                </section>
              );
            })}
          </div>

          {/* Clean Bottom Actions */}
          <div className="px-4 sm:px-6 py-3.5 rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-stone-900 flex flex-wrap items-center justify-between gap-2 shadow-xs">
            <button
              type="button"
              onClick={() => toggleChapterRead(activeChapter)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                isRead
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-950/80'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isRead ? 'পড়া সম্পন্ন হয়েছে' : 'পড়া সম্পন্ন করুন'}</span>
            </button>

            <button
              type="button"
              onClick={closeReader}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-200 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-700 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>তালিকায় ফিরে যান</span>
            </button>
          </div>
        </article>

        {/* Prev / Next Chapter Navigation */}
        <div className="grid grid-cols-2 gap-3 pb-4">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => openChapter(prevChapter)}
              className="flex items-center gap-2 p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-300 dark:hover:border-emerald-700 text-left transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
              <div className="min-w-0">
                <div className="text-[10.5px] font-semibold text-stone-400">আগের অধ্যায়</div>
                <div className="text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-100 truncate">
                  {prevChapter.topic}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => openChapter(nextChapter)}
              className="flex items-center justify-end gap-2 p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-300 dark:hover:border-emerald-700 text-right transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[10.5px] font-semibold text-stone-400">পরের অধ্যায়</div>
                <div className="text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-100 truncate">
                  {nextChapter.topic}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    );
  }

  // ── Clean Organized Library View ──
  const totalChaptersCount = allChapters.length;
  const readChaptersCount = allChapters.filter((ch) =>
    ch.pages.every((p) => readSet.has(getBookPageKey(p))),
  ).length;
  const readPct = totalChaptersCount > 0 ? Math.round((readChaptersCount / totalChaptersCount) * 100) : 0;
  const isFiltering = Boolean(search.trim()) || statusFilter !== 'all' || partFilter !== 'all';

  return (
    <div className="space-y-4">
      {/* Clean Header & Search Card */}
      <section className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="ফিরে যান"
                className="p-2 -ml-1 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <h1 className="font-serif font-bold text-lg sm:text-xl text-stone-900 dark:text-stone-50 truncate">
              বাংলা সাহিত্য নোটবুক
            </h1>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
              {toBengaliDigits(readChaptersCount)}/{toBengaliDigits(totalChaptersCount)} পঠিত
            </div>
            <div className="w-20 h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 mt-1 overflow-hidden ml-auto">
              <div
                className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${readPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Resume last chapter */}
        {lastOpenedChapter && (
          <button
            type="button"
            onClick={() => openChapter(lastOpenedChapter, true)}
            className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-900/60 text-left hover:bg-emerald-100/70 dark:hover:bg-emerald-950/55 transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[10.5px] font-semibold text-emerald-800 dark:text-emerald-300">
                পড়া চালিয়ে যান
              </div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                {lastOpenedChapter.topic}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          </button>
        )}

        {/* Search + Author-Only Toggle Button */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={authorOnly ? 'শুধু লেখকের নাম লিখুন…' : 'লেখক, অধ্যায় বা তথ্য খুঁজুন…'}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="খোঁজ মুছুন"
                className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAuthorOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              authorOnly
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-emerald-400'
            }`}
          >
            <UserSearch className="w-3.5 h-3.5 shrink-0" />
            <span>শুধু লেখক</span>
          </button>
        </div>

        {/* Compact filters */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', 'সব'],
                ['unread', 'অপঠিত'],
                ['read', 'পঠিত'],
                ['bookmarked', 'সংরক্ষিত'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  statusFilter === val
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200/80 dark:hover:bg-stone-700'
                }`}
              >
                {label}
              </button>
            ))}

            <span className="text-stone-300 dark:text-stone-700 px-0.5">|</span>

            {(
              [
                ['all', 'সব খণ্ড'],
                [1, '১ম'],
                [2, '২য়'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={String(val)}
                type="button"
                onClick={() => setPartFilter(val)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  partFilter === val
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {!isFiltering && filteredEraGroups.length > 0 && (
            <button
              type="button"
              onClick={toggleExpandAll}
              className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              {allExpanded ? 'সব বন্ধ' : 'সব খুলুন'}
            </button>
          )}
        </div>
      </section>

      {/* Era Accordions → Single Continuous Chapter Cards (No split parts!) */}
      {filteredEraGroups.length === 0 ? (
        <div className="py-12 text-center rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-sm text-stone-500 dark:text-stone-400">
          কোনো অধ্যায় বা লেখক পাওয়া যায়নি।
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEraGroups.map((era, eraIdx) => {
            const eraReadCh = era.chapters.filter((ch) =>
              ch.pages.every((p) => readSet.has(getBookPageKey(p))),
            ).length;
            const isOpen = isFiltering || Boolean(expandedEras[era.period]);
            const eraStyle = TONE_STYLE[ERA_TONES[eraIdx % ERA_TONES.length]];

            return (
              <section
                key={era.period}
                className={`rounded-2xl bg-white dark:bg-stone-900 border border-l-4 ${eraStyle.borderLeft} border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs`}
              >
                <button
                  type="button"
                  onClick={() => toggleEra(era.period)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-stone-50/90 dark:hover:bg-stone-800/40 transition-colors cursor-pointer"
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-serif font-bold text-xs flex items-center justify-center shrink-0 ${eraStyle.iconBg}`}
                  >
                    {toBengaliDigits(era.index)}
                  </span>

                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                    <h2 className={`font-serif font-bold text-sm sm:text-base truncate ${eraStyle.headerText}`}>
                      {era.period}
                    </h2>
                    <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 shrink-0 tabular-nums">
                      {toBengaliDigits(eraReadCh)}/{toBengaliDigits(era.chapters.length)}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-stone-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-stone-100 dark:border-stone-800 divide-y divide-stone-100 dark:divide-stone-800/80">
                    {era.chapters.map((chapter) => {
                      const chComplete = chapter.pages.every((p) =>
                        readSet.has(getBookPageKey(p)),
                      );
                      const chBookmarked = chapter.pages.some((p) =>
                        bookmarkSet.has(getBookPageKey(p)),
                      );

                      return (
                        <div
                          key={chapter.id}
                          className="flex items-center gap-2 px-4 py-3 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => openChapter(chapter, true)}
                            className="flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-serif font-semibold text-sm sm:text-[15px] text-stone-900 dark:text-stone-100 truncate">
                                {chapter.topic}
                              </span>
                              {chComplete && (
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                              )}
                            </div>
                            {chapter.printedRange && (
                              <div className="text-[11px] text-stone-400 dark:text-stone-500 mt-0.5 tabular-nums">
                                পৃ. {chapter.printedRange}
                              </div>
                            )}
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleChapterBookmark(chapter)}
                              aria-label="সংরক্ষণ"
                              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                                chBookmarked
                                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                                  : 'text-stone-300 dark:text-stone-600 hover:text-stone-500 dark:hover:text-stone-400'
                              }`}
                            >
                              <Bookmark
                                className="w-3.5 h-3.5"
                                fill={chBookmarked ? 'currentColor' : 'none'}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => openChapter(chapter, true)}
                              className="p-1.5 rounded-lg text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 cursor-pointer"
                              aria-label="পড়ুন"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
