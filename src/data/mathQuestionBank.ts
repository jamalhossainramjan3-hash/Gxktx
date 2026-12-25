import {
  MATH_CHAPTERS,
  MathChapter,
  MathImportAuditSummary,
  MathQuestion,
  RawMathQuestionInput,
} from '../types/math';
import { MATH_AGES_PRACTICE_P1_TO_18 } from './mathAgesPracticeP1To18';
import { MATH_AGES_Q1_TO_40 } from './mathAgesQ1To40';
import { MATH_AGES_Q41_TO_71 } from './mathAgesQ41To71';
import { MATH_ALGEBRA_PRACTICE_P1_TO_29 } from './mathAlgebraPracticeP1To29';
import { MATH_ALGEBRA_Q1_TO_56 } from './mathAlgebraQ1To56';
import { MATH_AVERAGE_PRACTICE_P1_TO_31 } from './mathAveragePracticeP1To31';
import { MATH_AVERAGE_Q1_TO_20 } from './mathAverageQ1To20';
import { MATH_AVERAGE_Q21_TO_50 } from './mathAverageQ21To50';
import { MATH_AVERAGE_Q51_TO_79 } from './mathAverageQ51To79';
import { MATH_AVERAGE_Q80_TO_113 } from './mathAverageQ80To113';
import { MATH_EQUATION_Q132_TO_176 } from './mathEquationQ132To176';
import { MATH_EQUATION_Q177_TO_211 } from './mathEquationQ177To211';
import { MATH_EQUATION_Q1_TO_41 } from './mathEquationQ1To41';
import { MATH_EQUATION_Q42_TO_83 } from './mathEquationQ42To83';
import { MATH_EQUATION_Q84_TO_131 } from './mathEquationQ84To131';
import { MATH_EXP_LOG_PRACTICE_P1_TO_35 } from './mathExpLogPracticeP1To35';
import { MATH_EXP_LOG_Q1_TO_16 } from './mathExpLogQ1To16';
import { MATH_FUNCTION_SET_PRACTICE_P1_TO_16 } from './mathFunctionSetPracticeP1To16';
import { MATH_FUNCTION_SET_Q1_TO_38 } from './mathFunctionSetQ1To38';
import { MATH_HCFLCM_PRACTICE_P1_TO_2, MATH_HCFLCM_Q1_TO_32 } from './mathHcfLcm';
import { MATH_INEQUALITY_PRACTICE_P1_TO_25 } from './mathInequalityPracticeP1To25';
import { MATH_INEQUALITY_Q1_TO_34 } from './mathInequalityQ1To34';
import { MATH_INEQUALITY_Q35_TO_61 } from './mathInequalityQ35To61';
import { MATH_MAIN_Q141_TO_194 } from './mathMainQ141To194';
import { MATH_MAIN_Q1_TO_70 } from './mathMainQ1To70';
import { MATH_MAIN_Q71_TO_140 } from './mathMainQ71To140';
import { MATH_NUMBER_SYSTEM_PRACTICE_P1_TO_46 } from './mathNumberSystemPracticeP1To46';
import { MATH_NUMBER_SYSTEM_PRACTICE_P47_TO_92 } from './mathNumberSystemPracticeP47To92';
import { MATH_NUMBER_SYSTEM_Q1_TO_65 } from './mathNumberSystemQ1To65';
import { MATH_NUMBER_SYSTEM_Q66_TO_125 } from './mathNumberSystemQ66To125';
import { MATH_NUMBERS_PRACTICE_P1_TO_30 } from './mathNumbersPracticeP1To30';
import { MATH_NUMBERS_PRACTICE_P31_TO_59 } from './mathNumbersPracticeP31To59';
import { MATH_NUMBERS_Q11_TO_40 } from './mathNumbersQ11To40';
import { MATH_NUMBERS_Q1_TO_10 } from './mathNumbersQ1To10';
import { MATH_NUMBERS_Q41_TO_70 } from './mathNumbersQ41To70';
import { MATH_NUMBERS_Q71_TO_93 } from './mathNumbersQ71To93';
import { MATH_PARTNERSHIP_Q1_TO_13 } from './mathPartnershipQ1To13';
import { MATH_PIPES_CISTERNS_Q1_TO_24 } from './mathPipesCisternsQ1To24';
import { MATH_PRACTICE_P1_TO_26 } from './mathPracticeP1To26';
import { MATH_RATIO_PRACTICE_P1_TO_24 } from './mathRatioPracticeP1To24';
import { MATH_RATIO_Q1_TO_47 } from './mathRatioQ1To47';
import { MATH_RATIO_Q48_TO_92 } from './mathRatioQ48To92';
import { MATH_SEQUENCE_SERIES_Q1_TO_54 } from './mathSequenceSeriesQ1To54';
import { MATH_TIME_SPEED_DIST_PRACTICE_P1_TO_25 } from './mathTimeSpeedDistPracticeP1To25';
import { MATH_TIME_SPEED_DIST_Q1_TO_39 } from './mathTimeSpeedDistQ1To39';
import { MATH_TIME_SPEED_DIST_Q40_TO_75 } from './mathTimeSpeedDistQ40To75';
import { MATH_TIME_WORK_PRACTICE_P1_TO_15 } from './mathTimeWorkPracticeP1To15';
import { MATH_TIME_WORK_Q1_TO_55 } from './mathTimeWorkQ1To55';
import { MATH_TIME_WORK_Q56_TO_92 } from './mathTimeWorkQ56To92';
import { MATH_TIME_WORK_Q93_TO_126 } from './mathTimeWorkQ93To126';
import { MATH_BOATS_STREAMS_Q1_TO_16 } from './mathBoatsStreamsQ1To16';
import { MATH_COMPOUND_INTEREST_PRACTICE_P1_TO_2 } from './mathCompoundInterestPracticeP1To2';
import { MATH_COMPOUND_INTEREST_Q1_TO_6 } from './mathCompoundInterestQ1To6';
import { MATH_MIXTURE_PRACTICE_P1_TO_12 } from './mathMixturePracticeP1To12';
import { MATH_MIXTURE_Q1_TO_44 } from './mathMixtureQ1To44';
import { MATH_PROFIT_LOSS_PRACTICE_P1_TO_25 } from './mathProfitLossPracticeP1To25';
import { MATH_PROFIT_LOSS_Q1_TO_40 } from './mathProfitLossQ1To40';
import { MATH_PROFIT_LOSS_Q41_TO_80 } from './mathProfitLossQ41To80';
import { MATH_PROFIT_LOSS_Q81_TO_112 } from './mathProfitLossQ81To112';
import { MATH_SIMPLE_INTEREST_PRACTICE_P1_TO_5 } from './mathSimpleInterestPracticeP1To5';
import { MATH_SIMPLE_INTEREST_Q1_TO_41 } from './mathSimpleInterestQ1To41';
import { MATH_TRAINS_Q1_TO_34 } from './mathTrainsQ1To34';
import { classifyMathQuestionType } from './mathTypeClassifier';

const RAW_MAIN_QUESTIONS: RawMathQuestionInput[] = [
  ...MATH_NUMBER_SYSTEM_Q1_TO_65.map((q) => ({ ...q, chapter: 'Number System' as const })),
  ...MATH_NUMBER_SYSTEM_Q66_TO_125.map((q) => ({ ...q, chapter: 'Number System' as const })),
  ...MATH_HCFLCM_Q1_TO_32.map((q) => ({ ...q, chapter: 'H.C.F and L.C.M' as const })),
  ...MATH_ALGEBRA_Q1_TO_56.map((q) => ({ ...q, chapter: 'Algebraic Expression' as const })),
  ...MATH_EQUATION_Q1_TO_41.map((q) => ({ ...q, chapter: 'Equation' as const })),
  ...MATH_EQUATION_Q42_TO_83.map((q) => ({ ...q, chapter: 'Equation' as const })),
  ...MATH_EQUATION_Q84_TO_131.map((q) => ({ ...q, chapter: 'Equation' as const })),
  ...MATH_EQUATION_Q132_TO_176.map((q) => ({ ...q, chapter: 'Equation' as const })),
  ...MATH_EQUATION_Q177_TO_211.map((q) => ({ ...q, chapter: 'Equation' as const })),
  ...MATH_SEQUENCE_SERIES_Q1_TO_54.map((q) => ({
    ...q,
    chapter: 'Sequence and Series' as const,
  })),
  ...MATH_FUNCTION_SET_Q1_TO_38.map((q) => ({ ...q, chapter: 'Function and Set' as const })),
  ...MATH_EXP_LOG_Q1_TO_16.map((q) => ({
    ...q,
    chapter: 'Exponential and Logarithm' as const,
  })),
  ...MATH_INEQUALITY_Q1_TO_34.map((q) => ({ ...q, chapter: 'Inequality' as const })),
  ...MATH_INEQUALITY_Q35_TO_61.map((q) => ({ ...q, chapter: 'Inequality' as const })),
  ...MATH_AVERAGE_Q1_TO_20.map((q) => ({ ...q, chapter: 'Average' as const })),
  ...MATH_AVERAGE_Q21_TO_50.map((q) => ({ ...q, chapter: 'Average' as const })),
  ...MATH_AVERAGE_Q51_TO_79.map((q) => ({ ...q, chapter: 'Average' as const })),
  ...MATH_AVERAGE_Q80_TO_113.map((q) => ({ ...q, chapter: 'Average' as const })),
  ...MATH_NUMBERS_Q1_TO_10.map((q) => ({ ...q, chapter: 'Problems on Numbers' as const })),
  ...MATH_NUMBERS_Q11_TO_40.map((q) => ({ ...q, chapter: 'Problems on Numbers' as const })),
  ...MATH_NUMBERS_Q41_TO_70.map((q) => ({ ...q, chapter: 'Problems on Numbers' as const })),
  ...MATH_NUMBERS_Q71_TO_93.map((q) => ({ ...q, chapter: 'Problems on Numbers' as const })),
  ...MATH_AGES_Q1_TO_40.map((q) => ({ ...q, chapter: 'Problems on Ages' as const })),
  ...MATH_AGES_Q41_TO_71.map((q) => ({ ...q, chapter: 'Problems on Ages' as const })),
  ...MATH_MAIN_Q1_TO_70.map((q) => ({ ...q, chapter: 'Percentage' as const })),
  ...MATH_MAIN_Q71_TO_140.map((q) => ({ ...q, chapter: 'Percentage' as const })),
  ...MATH_MAIN_Q141_TO_194.map((q) => ({ ...q, chapter: 'Percentage' as const })),
  ...MATH_RATIO_Q1_TO_47.map((q) => ({ ...q, chapter: 'Ratio and Proportion' as const })),
  ...MATH_RATIO_Q48_TO_92.map((q) => ({ ...q, chapter: 'Ratio and Proportion' as const })),
  ...MATH_PARTNERSHIP_Q1_TO_13.map((q) => ({ ...q, chapter: 'Partnership' as const })),
  ...MATH_TIME_WORK_Q1_TO_55.map((q) => ({ ...q, chapter: 'Time and Work' as const })),
  ...MATH_TIME_WORK_Q56_TO_92.map((q) => ({ ...q, chapter: 'Time and Work' as const })),
  ...MATH_TIME_WORK_Q93_TO_126.map((q) => ({ ...q, chapter: 'Time and Work' as const })),
  ...MATH_PIPES_CISTERNS_Q1_TO_24.map((q) => ({ ...q, chapter: 'Pipes & Cisterns' as const })),
  ...MATH_TIME_SPEED_DIST_Q1_TO_39.map((q) => ({
    ...q,
    chapter: 'Time, Speed and Distance' as const,
  })),
  ...MATH_TIME_SPEED_DIST_Q40_TO_75.map((q) => ({
    ...q,
    chapter: 'Time, Speed and Distance' as const,
  })),
  ...MATH_BOATS_STREAMS_Q1_TO_16.map((q) => ({ ...q, chapter: 'Boats and Streams' as const })),
  ...MATH_TRAINS_Q1_TO_34.map((q) => ({ ...q, chapter: 'Problem on Trains' as const })),
  ...MATH_MIXTURE_Q1_TO_44.map((q) => ({ ...q, chapter: 'Mixture' as const })),
  ...MATH_SIMPLE_INTEREST_Q1_TO_41.map((q) => ({ ...q, chapter: 'Simple Interest' as const })),
  ...MATH_COMPOUND_INTEREST_Q1_TO_6.map((q) => ({ ...q, chapter: 'Compound Interest' as const })),
  ...MATH_PROFIT_LOSS_Q1_TO_40.map((q) => ({ ...q, chapter: 'Profit-Loss' as const })),
  ...MATH_PROFIT_LOSS_Q41_TO_80.map((q) => ({ ...q, chapter: 'Profit-Loss' as const })),
  ...MATH_PROFIT_LOSS_Q81_TO_112.map((q) => ({ ...q, chapter: 'Profit-Loss' as const })),
];

const RAW_PRACTICE_QUESTIONS: RawMathQuestionInput[] = [
  ...MATH_NUMBER_SYSTEM_PRACTICE_P1_TO_46.map((q) => ({
    ...q,
    chapter: 'Number System' as const,
  })),
  ...MATH_NUMBER_SYSTEM_PRACTICE_P47_TO_92.map((q) => ({
    ...q,
    chapter: 'Number System' as const,
  })),
  ...MATH_HCFLCM_PRACTICE_P1_TO_2.map((q) => ({ ...q, chapter: 'H.C.F and L.C.M' as const })),
  ...MATH_ALGEBRA_PRACTICE_P1_TO_29.map((q) => ({
    ...q,
    chapter: 'Algebraic Expression' as const,
  })),
  ...MATH_FUNCTION_SET_PRACTICE_P1_TO_16.map((q) => ({
    ...q,
    chapter: 'Function and Set' as const,
  })),
  ...MATH_EXP_LOG_PRACTICE_P1_TO_35.map((q) => ({
    ...q,
    chapter: 'Exponential and Logarithm' as const,
  })),
  ...MATH_INEQUALITY_PRACTICE_P1_TO_25.map((q) => ({ ...q, chapter: 'Inequality' as const })),
  ...MATH_AVERAGE_PRACTICE_P1_TO_31.map((q) => ({ ...q, chapter: 'Average' as const })),
  ...MATH_NUMBERS_PRACTICE_P1_TO_30.map((q) => ({
    ...q,
    chapter: 'Problems on Numbers' as const,
  })),
  ...MATH_NUMBERS_PRACTICE_P31_TO_59.map((q) => ({
    ...q,
    chapter: 'Problems on Numbers' as const,
  })),
  ...MATH_AGES_PRACTICE_P1_TO_18.map((q) => ({ ...q, chapter: 'Problems on Ages' as const })),
  ...MATH_PRACTICE_P1_TO_26.map((q) => ({ ...q, chapter: 'Percentage' as const })),
  ...MATH_RATIO_PRACTICE_P1_TO_24.map((q) => ({ ...q, chapter: 'Ratio and Proportion' as const })),
  ...MATH_TIME_WORK_PRACTICE_P1_TO_15.map((q) => ({ ...q, chapter: 'Time and Work' as const })),
  ...MATH_TIME_SPEED_DIST_PRACTICE_P1_TO_25.map((q) => ({
    ...q,
    chapter: 'Time, Speed and Distance' as const,
  })),
  ...MATH_MIXTURE_PRACTICE_P1_TO_12.map((q) => ({ ...q, chapter: 'Mixture' as const })),
  ...MATH_SIMPLE_INTEREST_PRACTICE_P1_TO_5.map((q) => ({
    ...q,
    chapter: 'Simple Interest' as const,
  })),
  ...MATH_COMPOUND_INTEREST_PRACTICE_P1_TO_2.map((q) => ({
    ...q,
    chapter: 'Compound Interest' as const,
  })),
  ...MATH_PROFIT_LOSS_PRACTICE_P1_TO_25.map((q) => ({ ...q, chapter: 'Profit-Loss' as const })),
];

function parseExamTags(examReference: string): string[] {
  return examReference
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean);
}

const BANGLA_DIGIT_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function normalizeDigitsAndPunctuation(text: string): string {
  return text
    .replace(/[০-৯]/g, (d) => BANGLA_DIGIT_MAP[d] ?? d)
    .replace(/[–—−]/g, '-')
    .replace(/[’‘`]/g, "'");
}

function expandTwoDigitYear(yy: string): number {
  const n = Number.parseInt(yy, 10);
  return n >= 50 ? 1900 + n : 2000 + n;
}

function formatYearRange(startYear: number, endRaw?: string): string {
  if (!endRaw) return String(startYear);
  const endNum = endRaw.length === 4 ? Number.parseInt(endRaw, 10) : expandTwoDigitYear(endRaw);
  if (endNum <= startYear || endNum - startYear > 5) return String(startYear);
  const suffix = String(endNum).slice(-2);
  return `${startYear}–${suffix}`;
}

export function extractExamYearLabel(examReference: string): string {
  if (!examReference) return '';
  const normalized = normalizeDigitsAndPunctuation(examReference);
  const found: string[] = [];
  const seen = new Set<string>();

  const pushYear = (label: string) => {
    if (!label || seen.has(label)) return;
    seen.add(label);
    found.push(label);
  };

  const tokenRegex =
    /\b((?:19|20)\d{2})(?:\s*[-/]\s*(\d{2}|\d{4}))?\b|\b(?:BBA|MBA|EMBA)\b[\s.\-()']*(\d{2})(?:\s*-\s*(\d{2}))?\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|June|Jul|July|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*[\s.\-']+(\d{2})\b(?![,\s]+\d{4})|'(\d{2})(?:\s*-\s*(\d{2}))?\b/gi;

  for (const segment of normalized.split(';')) {
    for (const match of segment.matchAll(tokenRegex)) {
      if (match[1]) {
        const y = Number.parseInt(match[1], 10);
        if (y >= 1980 && y <= 2030) {
          pushYear(formatYearRange(y, match[2]));
        }
      } else if (match[3]) {
        const y = expandTwoDigitYear(match[3]);
        if (y >= 1980 && y <= 2030) {
          pushYear(formatYearRange(y, match[4]));
        }
      } else if (match[5]) {
        const y = expandTwoDigitYear(match[5]);
        if (y >= 1980 && y <= 2030) {
          pushYear(String(y));
        }
      } else if (match[6]) {
        const y = expandTwoDigitYear(match[6]);
        if (y >= 1980 && y <= 2030) {
          pushYear(formatYearRange(y, match[7]));
        }
      }
    }
  }

  return found.join(', ');
}

function isIbaMbaReference(examReference: string): boolean {
  return /\bIBA\s*\(MBA\)|\bIBA\b|\bMBA\s*\d{2}(?:-\d{2})?\b|\bBBA\s*\d{2}(?:-\d{2})?\b/i.test(
    examReference
  );
}

function hydrateRawQuestion(raw: RawMathQuestionInput): MathQuestion {
  const chapter: MathChapter = raw.chapter ?? 'Percentage';
  const examTags = parseExamTags(raw.examReference);
  const examYear = extractExamYearLabel(raw.examReference);
  const multiExamCount = examTags.length;
  const isIbaMba = isIbaMbaReference(raw.examReference);

  const autoRecommendReasons: string[] = [];
  if (raw.hasStarMark) {
    autoRecommendReasons.push('Starred in source PDF');
  }
  if (/\bIBA\s*\(MBA\)/i.test(raw.examReference)) {
    autoRecommendReasons.push(`Tagged IBA (MBA) exam: ${raw.examReference}`);
  } else if (/\bMBA\s*\d{2}(?:-\d{2})?\b/i.test(raw.examReference)) {
    autoRecommendReasons.push(`IBA MBA past paper (${raw.examReference})`);
  } else if (/\bBBA\s*\d{2}(?:-\d{2})?\b/i.test(raw.examReference)) {
    autoRecommendReasons.push(`IBA BBA past paper (${raw.examReference})`);
  }

  if (multiExamCount > 1) {
    autoRecommendReasons.push(`Cited across ${multiExamCount} exams in source`);
  }

  return {
    ...raw,
    chapter,
    questionType: classifyMathQuestionType({ ...raw, chapter }),
    source: raw.collection === 'practice' ? 'pdf_practice' : 'pdf_main',
    isIbaMba,
    examTags,
    examYear: examYear || undefined,
    multiExamCount,
    autoRecommendReasons,
  };
}

export const MATH_MAIN_QUESTIONS: MathQuestion[] = RAW_MAIN_QUESTIONS.map(hydrateRawQuestion);
export const MATH_PRACTICE_QUESTIONS: MathQuestion[] = RAW_PRACTICE_QUESTIONS.map(hydrateRawQuestion);
export const ALL_PDF_MATH_QUESTIONS: MathQuestion[] = [
  ...MATH_MAIN_QUESTIONS,
  ...MATH_PRACTICE_QUESTIONS,
];

const DUPLICATE_CLUSTER_LABELS: Record<string, string> = {
  'sales-tax-25-30p': 'Tk. 25 purchase with 30 paisa sales tax at 6% (Kamal / Kibria)',
  'salt-25pct-500-10kg': '25% salt price increase, 10 kg less for Tk. 500',
  'income-exp-ratio-20-15': 'Income : Expenditure = 20 : 15 savings % (Masud / Rana / Jony)',
  'oil-price-25-consumption': '25% oil price rise -> % consumption reduction',
  'engineering-120-100-pass': '120 male / 100 female class, engineering % passing (22%)',
  'market-survey-A-B-720': 'Market survey: Product A 20%, Product B 60%, difference 720',
  'mango-20pct-12tk-50': 'Mango price reduced 20%, 2 more for Tk. 12 -> price of 50 mangoes',
  'plus10-minus10-net-1pct': '+10% and -10% net 1% decrease',
};

export function buildPdfImportAudit(): MathImportAuditSummary {
  let fourOptionCount = 0;
  let fiveOptionCount = 0;
  const missingOptionQuestions: MathImportAuditSummary['missingOptionQuestions'] = [];
  const missingExplicitAnswerLineIds: string[] = [];
  const sourceDiscrepancyNotes: MathImportAuditSummary['sourceDiscrepancyNotes'] = [];
  const dupBuckets = new Map<string, string[]>();

  const chapterMap = new Map<
    MathChapter,
    { chapter: MathChapter; mainCount: number; practiceCount: number; total: number }
  >();
  for (const ch of MATH_CHAPTERS) {
    chapterMap.set(ch.id, { chapter: ch.id, mainCount: 0, practiceCount: 0, total: 0 });
  }

  for (const q of ALL_PDF_MATH_QUESTIONS) {
    const chRow = chapterMap.get(q.chapter)!;
    chRow.total++;
    if (q.collection === 'main') chRow.mainCount++;
    else chRow.practiceCount++;

    if (q.options.length === 4) fourOptionCount++;
    else if (q.options.length === 5) fiveOptionCount++;

    if (q.hasMissingOptionInSource || q.correctIndex === null) {
      missingOptionQuestions.push({
        id: q.id,
        chapter: q.chapter,
        originalNumber: q.originalNumber,
        note: q.sourceAuditNote || q.correctAnswerNote,
      });
    }
    if (q.missingExplicitAnswerLineInSource) {
      missingExplicitAnswerLineIds.push(`${q.chapter} ${q.originalNumber}`);
    }
    if (q.sourceAuditNote) {
      sourceDiscrepancyNotes.push({
        id: q.id,
        chapter: q.chapter,
        originalNumber: q.originalNumber,
        issue: q.sourceAuditNote,
      });
    }
    if (q.duplicateGroup) {
      const list = dupBuckets.get(q.duplicateGroup) || [];
      list.push(`${q.chapter} #${q.originalNumber}`);
      dupBuckets.set(q.duplicateGroup, list);
    }
  }

  const chapterCounts = Array.from(chapterMap.values());
  const declaredHeaderRange =
    MATH_CHAPTERS.map((meta) => {
      const row = chapterMap.get(meta.id)!;
      const shortNum = meta.chapterNumber.replace(/^Chapter\s+/i, 'Ch. ');
      return `${shortNum} ${meta.id}: ${row.mainCount} Main + ${row.practiceCount} Practice (${row.total})`;
    }).join(' · ') +
    `. Total: ${MATH_MAIN_QUESTIONS.length} Main + ${MATH_PRACTICE_QUESTIONS.length} Practice (${ALL_PDF_MATH_QUESTIONS.length}).`;

  return {
    declaredHeaderRange,
    actualMainCount: MATH_MAIN_QUESTIONS.length,
    actualPracticeCount: MATH_PRACTICE_QUESTIONS.length,
    totalPdfQuestions: ALL_PDF_MATH_QUESTIONS.length,
    chapterCounts,
    fourOptionCount,
    fiveOptionCount,
    missingOptionQuestions,
    missingExplicitAnswerLineIds,
    sourceDiscrepancyNotes,
    duplicateClustersInSource: Array.from(dupBuckets.entries()).map(([key, nums]) => ({
      label: DUPLICATE_CLUSTER_LABELS[key] || key,
      questionNumbers: nums,
    })),
  };
}

export const MATH_PDF_IMPORT_AUDIT: MathImportAuditSummary = buildPdfImportAudit();

export function splitSolutionSteps(explanation: string): string[] {
  const cleaned = explanation.trim();
  if (!cleaned) return [];
  return cleaned
    .split(/(?:⇒|।)\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function getChapterCounts(questions: MathQuestion[]): Record<MathChapter, number> {
  const counts = {} as Record<MathChapter, number>;
  for (const c of MATH_CHAPTERS) {
    counts[c.id] = 0;
  }
  for (const q of questions) {
    counts[q.chapter] = (counts[q.chapter] || 0) + 1;
  }
  return counts;
}

export function formatOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
