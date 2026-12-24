import type { BankQuestion } from '../types/bank';
import { isOptionCorrect, normalizeText } from './localStore';

export interface CanonicalWorkSpec {
  title: string;
  aliases: string[];
  author: string;
  authorAliases?: string[];
  year?: string;
  genre?: string;
  note?: string;
}

export const CANONICAL_CONFUSABLE_WORKS: CanonicalWorkSpec[] = [
  {
    title: 'মরু-দুলাল',
    aliases: ['মরু-দুলাল', 'মরুদুলাল', 'মরু দুলাল'],
    author: 'গোলাম মোস্তফা',
    authorAliases: ['কবি গোলাম মোস্তফা'],
    year: '১৯৪৮',
    genre: 'সীরাত / গদ্য / কিশোর জীবনীগ্রন্থ',
    note: "'মরু-দুলাল' (১৯৪৮) গোলাম মোস্তফা রচিত 'বিশ্বনবী'-র কিশোর সংস্করণ; কাজী নজরুল ইসলাম এর রচয়িতা নন।",
  },
  {
    title: 'মরুভাস্কর',
    aliases: ['মরুভাস্কর', 'মরু-ভাস্কর'],
    author: 'কাজী নজরুল ইসলাম',
    authorAliases: ['নজরুল ইসলাম'],
    year: '১৯৫১',
    genre: 'কাব্যগ্রন্থ',
    note: "'মরুভাস্কর' (১৯৫১) কাজী নজরুল ইসলামের কাব্যগ্রন্থ (গোলাম মোস্তফা বা কাজী কাদের নেওয়াজের নয়)।",
  },
  {
    title: 'মরুচন্দ্রিকা',
    aliases: ['মরুচন্দ্রিকা'],
    author: 'কাজী কাদের নেওয়াজ',
    genre: 'কাব্যগ্রন্থ',
  },
  {
    title: 'বিশ্বনবী',
    aliases: ['বিশ্বনবী'],
    author: 'গোলাম মোস্তফা',
    authorAliases: ['কবি গোলাম মোস্তফা'],
    year: '১৯৪২',
    genre: 'সীরাত / জীবনীগ্রন্থ',
  },
  {
    title: 'সঞ্চিতা',
    aliases: ['সঞ্চিতা'],
    author: 'কাজী নজরুল ইসলাম',
    year: '১৯২৮',
    genre: 'কাব্যসংকলন',
  },
  {
    title: 'সঞ্চয়িতা',
    aliases: ['সঞ্চয়িতা'],
    author: 'রবীন্দ্রনাথ ঠাকুর',
    year: '১৯৩১',
    genre: 'কাব্যসংকলন',
  },
  {
    title: 'পদ্মরাগ',
    aliases: ['পদ্মরাগ'],
    author: 'বেগম রোকেয়া সাখাওয়াত হোসেন',
    authorAliases: ['বেগম রোকেয়া', 'রোকেয়া সাখাওয়াত হোসেন'],
    year: '১৯২৪',
    genre: 'উপন্যাস',
  },
  {
    title: 'পদ্মগোখরা',
    aliases: ['পদ্মগোখরা'],
    author: 'কাজী নজরুল ইসলাম',
    genre: 'ছোটগল্প',
  },
  {
    title: 'কৃষ্ণকুমারী',
    aliases: ['কৃষ্ণকুমারী'],
    author: 'মাইকেল মধুসূদন দত্ত',
    year: '১৮৬১',
    genre: 'নাটক',
  },
  {
    title: 'কৃষ্ণকান্তের উইল',
    aliases: ['কৃষ্ণকান্তের উইল'],
    author: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    year: '১৮৭৮',
    genre: 'উপন্যাস',
  },
  {
    title: 'রক্তকমল',
    aliases: ['রক্তকমল'],
    author: 'শচীন্দ্রনাথ সেনগুপ্ত',
    genre: 'নাটক',
  },
  {
    title: 'রক্তকরবী',
    aliases: ['রক্তকরবী'],
    author: 'রবীন্দ্রনাথ ঠাকুর',
    year: '১৯২৬',
    genre: 'নাটক',
  },
  {
    title: 'ভ্রান্তিবিলাস',
    aliases: ['ভ্রান্তিবিলাস'],
    author: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
    year: '১৮৬৯',
    genre: 'অনুবাদ গদ্য',
  },
  {
    title: 'স্বপ্নদৃষ্টা',
    aliases: ['স্বপ্নদৃষ্টা'],
    author: 'নুরুন্নেছা খাতুন বিদ্যাবিনোদিনী',
    year: '১৯২৩',
    genre: 'উপন্যাস',
  },
  {
    title: 'রাইফেল রোটি আওরাত',
    aliases: ['রাইফেল রোটি আওরাত'],
    author: 'আনোয়ার পাশা',
    year: '১৯৭৩',
    genre: 'উপন্যাস',
  },
  {
    title: 'নিষিদ্ধ লোবান',
    aliases: ['নিষিদ্ধ লোবান'],
    author: 'সৈয়দ শামসুল হক',
    year: '১৯৯০',
    genre: 'উপন্যাস',
  },
  {
    title: 'দুই সৈনিক',
    aliases: ['দুই সৈনিক'],
    author: 'শওকত ওসমান',
    genre: 'উপন্যাস',
  },
  {
    title: 'আনোয়ারা',
    aliases: ['আনোয়ারা'],
    author: 'নজিবর রহমান সাহিত্যরত্ন',
    authorAliases: ['মোহাম্মদ নজিবর রহমান', 'নজিবর রহমান'],
    year: '১৯১৪',
    genre: 'উপন্যাস',
  },
  {
    title: 'সাবিত্রী উপাখ্যান',
    aliases: ['সাবিত্রী উপাখ্যান'],
    author: 'হাসান আজিজুল হক',
    year: '২০১৩',
    genre: 'উপন্যাস',
  },
  {
    title: 'শকুন্ত উপাখ্যান',
    aliases: ['শকুন্ত উপাখ্যান'],
    author: 'সিকান্দার আবু জাফর',
    year: '১৯৫৮',
    genre: 'নাটক',
  },
  {
    title: 'শকুন্তলা',
    aliases: ['শকুন্তলা'],
    author: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
    year: '১৮৫৪',
    genre: 'অনুবাদ গদ্য',
  },
  {
    title: 'যদ্যপি আমার গুরু',
    aliases: ['যদ্যপি আমার গুরু'],
    author: 'আহমদ ছফা',
    year: '১৯৯৮',
    genre: 'স্মৃতিকথা / প্রবন্ধ',
  },
];

const KNOWN_AUTHORS = [
  'রবীন্দ্রনাথ ঠাকুর',
  'কাজী নজরুল ইসলাম',
  'গোলাম মোস্তফা',
  'কাজী কাদের নেওয়াজ',
  'মাইকেল মধুসূদন দত্ত',
  'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
  'শরৎচন্দ্র চট্টোপাধ্যায়',
  'ঈশ্বরচন্দ্র বিদ্যাসাগর',
  'মীর মশাররফ হোসেন',
  'বেগম রোকেয়া সাখাওয়াত হোসেন',
  'নুরুন্নেছা খাতুন বিদ্যাবিনোদিনী',
  'ফররুখ আহমদ',
  'জসীমউদ্দীন',
  'জীবনানন্দ দাশ',
  'আনোয়ার পাশা',
  'সৈয়দ শামসুল হক',
  'শওকত ওসমান',
  'হাসান আজিজুল হক',
  'আহমদ ছফা',
  'সিকান্দার আবু জাফর',
  'শহীদুল্লা কায়সার',
  'সুনীল গঙ্গোপাধ্যায়',
  'প্রমথ চৌধুরী',
];

function stripOptPrefix(s: string): string {
  return normalizeText(s).replace(/^[কখগঘঙa-e][).:\s-]+/, '').trim();
}

function matchesAuthor(candidate: string, spec: CanonicalWorkSpec): boolean {
  const c = normalizeText(candidate);
  const targets = [spec.author, ...(spec.authorAliases || [])].map(normalizeText);
  return targets.some((t) => c === t || c.includes(t) || t.includes(c));
}

export interface FactVerificationResult {
  isVerified: boolean;
  needsReview: boolean;
  warnings: string[];
  errors: string[];
}

export function verifyBanglaQuestionFacts(
  question: BankQuestion,
  existingQuestions: BankQuestion[] = [],
): FactVerificationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const qNorm = normalizeText(question.questionText);
  const ansBody = stripOptPrefix(question.correctAnswer);
  const isNegative = /(?:^|[\s,।?!'"])(নয়|নহে)(?:$|[\s,।?!'"])/.test(qNorm);
  const lwNorm = normalizeText(question.literaryWork || '');

  // 1. Strict মরু-দুলাল vs মরুভাস্কর distinction guard
  const mentionsMoruDulal = /মরু[-\s]?দুলাল/.test(qNorm + ' ' + lwNorm);
  const mentionsMoruBhaskar = /মরু[-\s]?ভাস্কর/.test(qNorm + ' ' + lwNorm);
  if (mentionsMoruDulal && !isNegative) {
    if (ansBody.includes('নজরুল')) {
      errors.push(
        "'মরু-দুলাল' (১৯৪৮) কবি গোলাম মোস্তফা রচিত সীরাত/কিশোর জীবনীগ্রন্থ; কাজী নজরুল ইসলাম এর রচয়িতা নন।",
      );
    }
    if (question.writerName && normalizeText(question.writerName).includes('নজরুল')) {
      errors.push("'মরু-দুলাল'-বিষয়ক প্রশ্ন কাজী নজরুল ইসলাম অধ্যায়ে রাখা যাবে না—সঠিক লেখক গোলাম মোস্তফা।");
    }
  }
  if (mentionsMoruBhaskar && !isNegative) {
    if (ansBody.includes('গোলাম মোস্তফা') || ansBody.includes('কাদের নেওয়াজ')) {
      errors.push(
        "'মরুভাস্কর' (১৯৫১) কাজী নজরুল ইসলাম রচিত কাব্যগ্রন্থ; গোলাম মোস্তফা ('মরু-দুলাল') বা কাজী কাদের নেওয়াজ ('মরুচন্দ্রিকা') এর রচয়িতা নন।",
      );
    }
  }

  // 2. Canonical work -> author / year / genre guard (skip on negative questions)
  if (!isNegative) {
    for (const spec of CANONICAL_CONFUSABLE_WORKS) {
      const hasWorkInQOrLw = spec.aliases.some(
        (alias) =>
          qNorm.includes(normalizeText(alias)) || (lwNorm && lwNorm === normalizeText(alias)),
      );
      if (!hasWorkInQOrLw) continue;

      if (question.writerName && !matchesAuthor(question.writerName, spec)) {
        warnings.push(
          `'${spec.title}' গ্রন্থের প্রকৃত রচয়িতা '${spec.author}'—লেখক হিসেবে '${question.writerName}' যাচাই করুন।`,
        );
      }

      const mentionsAnotherKnownAuthorInAns = KNOWN_AUTHORS.some(
        (a) =>
          ansBody.includes(normalizeText(a)) &&
          !matchesAuthor(a, spec),
      );
      if (mentionsAnotherKnownAuthorInAns) {
        errors.push(
          `'${spec.title}'-এর সঠিক রচয়িতা '${spec.author}', কিন্তু উত্তরে ভিন্ন লেখক ('${question.correctAnswer}') উল্লেখ করা হয়েছে।`,
        );
      }
    }
  }

  // 3. Negative question tag guard
  if (isNegative && lwNorm && ansBody && lwNorm === ansBody) {
    warnings.push("নেতিবাচক ('নয়/নহে') প্রশ্নে ভুল বিকল্পটিকে সাহিত্যকর্ম (literaryWork) হিসেবে ট্যাগ করা উচিত নয়।");
  }

  // 4. MCQ option consistency check
  if (
    question.questionType === 'mcq' &&
    question.options.length > 0 &&
    question.correctAnswer &&
    !question.options.some((opt) => isOptionCorrect(opt, question.correctAnswer))
  ) {
    warnings.push('সঠিক উত্তর প্রদত্ত বিকল্পগুলোর কোনোটির সাথে সরাসরি মিলছে না (যাচাই চিহ্নিত হবে)।');
  }

  // 5. Explanation vs Answer contradiction check
  const aiNorm = normalizeText(question.aiExplanation || '');
  if (aiNorm && ansBody.length >= 4 && question.options.length >= 2 && !isNegative) {
    const firstSent = normalizeText(aiNorm.split(/[।?!\n]/)[0] || '');
    const ansMatchesFirst =
      firstSent.includes(ansBody) ||
      ansBody.split(' ').filter((w) => w.length >= 4).some((w) => firstSent.includes(w));
    if (!ansMatchesFirst) {
      const wrongInFirst = question.options
        .map(stripOptPrefix)
        .filter((b) => b.length >= 4 && b !== ansBody && !ansBody.includes(b) && firstSent.includes(b));
      if (wrongInFirst.length > 0) {
        warnings.push(
          `ব্যাখ্যার প্রথম বাক্যে ভিন্ন বিকল্পের ('${wrongInFirst[0]}') নাম রয়েছে—সঠিক উত্তরের সাথে অসঙ্গতি যাচাই করুন।`,
        );
      }
    }
  }

  // 6. Cross-check against existing questions with identical questionText
  if (existingQuestions.length > 0 && qNorm.length >= 12 && ansBody) {
    for (const other of existingQuestions) {
      if (other.id === question.id || !other.correctAnswer) continue;
      if (normalizeText(other.questionText) === qNorm) {
        const otherAns = stripOptPrefix(other.correctAnswer);
        if (otherAns && otherAns !== ansBody) {
          warnings.push(
            `ডাটাবেসে অনুরূপ প্রশ্নের (${other.id}) উত্তর '${other.correctAnswer}' পাওয়া গেছে—অসঙ্গতি যাচাই করুন।`,
          );
          break;
        }
      }
    }
  }

  return {
    isVerified: errors.length === 0,
    needsReview: errors.length > 0 || warnings.length > 0,
    warnings,
    errors,
  };
}
