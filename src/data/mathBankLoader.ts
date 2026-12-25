import type { MathImportAuditSummary, MathQuestion } from '../types/math';

export interface MathBankPayload {
  main: MathQuestion[];
  practice: MathQuestion[];
  audit: MathImportAuditSummary;
}

const MATH_BANK_URL = '/data/math-bank.json';

let cachedBank: MathBankPayload | null = null;
let bankPromise: Promise<MathBankPayload> | null = null;

export function getCachedMathBank(): MathBankPayload | null {
  return cachedBank;
}

async function fetchMathBankOrFallback(): Promise<MathBankPayload> {
  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const res = await fetch(MATH_BANK_URL, { credentials: 'same-origin' });
      if (res.ok) {
        const payload = (await res.json()) as MathBankPayload;
        if (
          payload &&
          Array.isArray(payload.main) &&
          Array.isArray(payload.practice) &&
          payload.main.length > 0
        ) {
          return payload;
        }
      }
    } catch {
      // Fall back to bundled TS bank when offline/file:// or fetch unavailable
    }
  }

  const mod = await import('./mathQuestionBank');
  return {
    main: mod.MATH_MAIN_QUESTIONS,
    practice: mod.MATH_PRACTICE_QUESTIONS,
    audit: mod.MATH_PDF_IMPORT_AUDIT,
  };
}

export function preloadMathBank(): Promise<MathBankPayload> {
  if (cachedBank) return Promise.resolve(cachedBank);
  if (!bankPromise) {
    bankPromise = fetchMathBankOrFallback()
      .then((payload) => {
        cachedBank = payload;
        return payload;
      })
      .catch((err) => {
        bankPromise = null;
        throw err;
      });
  }
  return bankPromise;
}
