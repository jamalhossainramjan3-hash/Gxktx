export function formatOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function splitSolutionSteps(explanation: string): string[] {
  const cleaned = explanation.trim();
  if (!cleaned) return [];
  return cleaned
    .split(/(?:⇒|।)\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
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
