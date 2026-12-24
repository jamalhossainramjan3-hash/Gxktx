import type { BankQuestion } from '../types/bank';

export interface WorkDossierCharacter {
  name: string;
  role: string;
}

export interface WorkDossier {
  key: string;
  title: string;
  writer: string;
  genre: string;
  publicationInfo: string;
  summary: string;
  characters: WorkDossierCharacter[];
  examHighlights: string[];
}

export function normBn(s?: string): string {
  return String(s || '')
    .trim()
    .replace(/[‘’'“”"()]/g, '')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/\s+/g, ' ');
}

function normLoose(s?: string): string {
  return normBn(s).replace(/[-–—\s]+/g, '');
}

export interface DossierIndex {
  byWorkTitle: Map<string, WorkDossier[]>;
  byWorkLoose: Map<string, WorkDossier[]>;
  byWriterWorks: Map<string, Array<{ normTitle: string; dossier: WorkDossier }>>;
}

export function buildDossierIndex(dossiers: Record<string, WorkDossier>): DossierIndex {
  const byWorkTitle = new Map<string, WorkDossier[]>();
  const byWorkLoose = new Map<string, WorkDossier[]>();
  const byWriterWorks = new Map<string, Array<{ normTitle: string; dossier: WorkDossier }>>();

  for (const [key, dossier] of Object.entries(dossiers)) {
    if (!dossier || key.startsWith('ch::')) continue;
    const [workPart = '', writerPart = ''] = key.split('||');
    const normTitle = normBn(workPart || dossier.title);
    const looseTitle = normLoose(workPart || dossier.title);
    const normWriter = normBn(writerPart || dossier.writer);
    if (!normTitle) continue;

    const list = byWorkTitle.get(normTitle);
    if (list) list.push(dossier);
    else byWorkTitle.set(normTitle, [dossier]);

    if (looseTitle) {
      const lList = byWorkLoose.get(looseTitle);
      if (lList) lList.push(dossier);
      else byWorkLoose.set(looseTitle, [dossier]);
    }

    if (normWriter) {
      const wList = byWriterWorks.get(normWriter);
      const entry = { normTitle, dossier };
      if (wList) wList.push(entry);
      else byWriterWorks.set(normWriter, [entry]);
    }
  }

  for (const wList of byWriterWorks.values()) {
    wList.sort((a, b) => b.normTitle.length - a.normTitle.length);
  }

  return { byWorkTitle, byWorkLoose, byWriterWorks };
}

export function resolveWorkDossier(
  q: BankQuestion,
  dossiers: Record<string, WorkDossier>,
  index?: DossierIndex,
): WorkDossier | null {
  if (!dossiers) return null;

  const writerOrChapter = normBn(q.writerName || q.chapterName);
  const workNorm = normBn(q.literaryWork);
  const workLoose = normLoose(q.literaryWork);

  if (workNorm) {
    // 1. Exact work||writer match
    if (writerOrChapter) {
      const exact = dossiers[`${workNorm}||${writerOrChapter}`];
      if (exact) return exact;
    }

    // 2. Match by work title across index (exact then hyphen-normalized)
    if (index) {
      const matches = index.byWorkTitle.get(workNorm) || index.byWorkLoose.get(workLoose);
      if (matches && matches.length > 0) {
        if (writerOrChapter) {
          const sameWriter = matches.find(
            (d) =>
              normBn(d.writer) === writerOrChapter ||
              normBn(d.key.split('||')[1]) === writerOrChapter,
          );
          if (sameWriter) return sameWriter;
        }
        return matches[0];
      }
    } else {
      for (const [k, d] of Object.entries(dossiers)) {
        if (k.startsWith('ch::')) continue;
        const part = k.split('||')[0];
        if (normBn(part) === workNorm || normLoose(part) === workLoose) return d;
      }
    }
  }

  // 3. Fallback: match a known literary work title of the same writer inside questionText
  const qTextNorm = normBn(q.questionText);
  if (qTextNorm && writerOrChapter && index) {
    const writerWorks = index.byWriterWorks.get(writerOrChapter);
    if (writerWorks) {
      for (const { normTitle, dossier } of writerWorks) {
        if (normTitle.length >= 3 && qTextNorm.includes(normTitle)) {
          return dossier;
        }
      }
    }
  }

  // 4. Fallback: chapter / writer dossier
  if (q.chapterId && dossiers[`ch::${q.chapterId}`]) {
    return dossiers[`ch::${q.chapterId}`];
  }

  return null;
}

export function findRelatedWorkQuestions(
  q: BankQuestion,
  allQuestions: BankQuestion[],
  resolvedTitle?: string,
  limit = 12,
): BankQuestion[] {
  const targetWork = normBn(q.literaryWork || resolvedTitle);
  const targetWriter = normBn(q.writerName || q.chapterName);

  const tier1: BankQuestion[] = [];
  const tier2: BankQuestion[] = [];
  const tier3: BankQuestion[] = [];

  for (const item of allQuestions) {
    if (item.id === q.id || !item.correctAnswer) continue;

    const itemWork = normBn(item.literaryWork);
    const sameChapter = item.chapterId === q.chapterId;
    const itemWriter = normBn(item.writerName || item.chapterName);
    const sameWriter = Boolean(targetWriter && itemWriter === targetWriter);

    if (targetWork && targetWork.length >= 2) {
      const workExact = itemWork === targetWork;
      const mentionedInSameScope =
        targetWork.length >= 3 &&
        (sameChapter || sameWriter) &&
        normBn(item.questionText).includes(targetWork);

      if ((workExact && (sameWriter || sameChapter || !targetWriter)) || mentionedInSameScope) {
        tier1.push(item);
        continue;
      }
    }

    if (sameChapter && q.subtopic && item.subtopic === q.subtopic) {
      tier2.push(item);
    } else if (sameChapter) {
      tier3.push(item);
    }
  }

  const sortByImportance = (list: BankQuestion[]) =>
    list.sort((a, b) => {
      const impA = a.isImportant ? 1 : 0;
      const impB = b.isImportant ? 1 : 0;
      if (impA !== impB) return impB - impA;
      return (a.priorityTier || 9) - (b.priorityTier || 9);
    });

  sortByImportance(tier1);
  sortByImportance(tier2);
  sortByImportance(tier3);

  const merged = [...tier1, ...tier2, ...tier3];
  return merged.slice(0, limit);
}
