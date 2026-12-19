import { GoogleGenAI } from '@google/genai';
import type { QuestionRecord, Subcategory } from '../src/types.ts';

const MODEL_NAME = 'gemini-helium';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

export interface OcrExtractedItem {
  questionType: 'mcq' | 'written';
  questionText: string;
  options: string[];
  correctAnswer: string;
  originalExplanation: string;
  writerName: string;
  literaryWork: string;
  chapterName: string;
  period: string;
  subcategory: Subcategory;
  examNameYear: string;
  printedPageNumber: string;
  needsReview: boolean;
  reviewNote: string;
}

export interface OcrPageExtractionResult {
  detectedRotation: number; // clockwise degrees needed to make text upright (0, 90, 180, 270)
  isBlankOrCover: boolean;
  isTableOfContents: boolean;
  isUnreadable: boolean;
  reviewReason: string;
  printedPageNumber: string;
  headings: string[];
  rawText: string;
  answerKeyText: string;
  questions: OcrExtractedItem[];
}

function parseJsonSafe<T>(text: string | undefined, fallbackMsg: string): T {
  const clean = (text || '').trim();
  if (!clean) {
    throw new Error(fallbackMsg);
  }
  try {
    return JSON.parse(clean) as T;
  } catch {
    // Attempt extracting JSON block if wrapped in fences
    const match = clean.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (match && match[1]) {
      return JSON.parse(match[1].trim()) as T;
    }
    throw new Error(`${fallbackMsg}: Invalid JSON returned by AI.`);
  }
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isNonRetryable =
        msg.includes('API_KEY_INVALID') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('401') ||
        msg.includes('403') ||
        msg.includes('400');
      if (isNonRetryable || attempt === maxAttempts) {
        throw err;
      }
      const delayMs = 800 * Math.pow(2, attempt - 1);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw lastErr;
}

const OCR_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    detectedRotation: {
      type: 'integer',
      description: 'Clockwise degrees needed (0, 90, 180, or 270) to make the text upright and readable.',
    },
    isBlankOrCover: {
      type: 'boolean',
      description: 'True if the page is blank, advertisement-only, or purely a cover image.',
    },
    isTableOfContents: {
      type: 'boolean',
      description: 'True if this page is a table of contents (সূচিপত্র).',
    },
    isUnreadable: {
      type: 'boolean',
      description: 'True if text is too blurry, dark, cropped, or illegible to OCR reliably.',
    },
    reviewReason: {
      type: 'string',
      description: 'If needs manual review (e.g. rotated, blurry, cut off, missing answer key), explain briefly in Bengali or English; else empty string.',
    },
    printedPageNumber: {
      type: 'string',
      description: 'Printed page number visible on the book page (e.g. "১", "২৫", "128"), or empty string if absent.',
    },
    headings: {
      type: 'array',
      items: { type: 'string' },
      description: 'Major chapter, period, or writer headings appearing on this page.',
    },
    rawText: {
      type: 'string',
      description: 'Complete verbatim OCR text of the page in original Bengali and English spelling and punctuation.',
    },
    answerKeyText: {
      type: 'string',
      description: 'Exact text of any উত্তরপত্র / answer key box printed on this page, or empty string if none.',
    },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          questionType: {
            type: 'string',
            enum: ['mcq', 'written'],
            description: 'mcq for নৈর্ব্যক্তিক / multiple choice questions, written for লিখিত প্রস্তুতি / descriptive Q&A.',
          },
          questionText: {
            type: 'string',
            description: 'COMPLETE verbatim original question text as printed in the book. Preserve Bengali spelling & punctuation. Do NOT shorten or rewrite.',
          },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'All multiple-choice options verbatim (e.g. ["ক) ...", "খ) ...", "গ) ...", "ঘ) ..."]). Empty array for written questions.',
          },
          correctAnswer: {
            type: 'string',
            description: 'Exact correct answer matched from the answer key box (উত্তরপত্র) on this page or the written answer printed below the question. Empty string if NOT printed on this page. NEVER invent an answer.',
          },
          originalExplanation: {
            type: 'string',
            description: 'Exact explanation/solution printed in the book. For written questions, put the full verbatim printed answer here too if appropriate. If NO explanation is printed, return EXACTLY "Explanation not available".',
          },
          writerName: {
            type: 'string',
            description: 'Canonical Bengali (or English) name of the writer/author associated with the question (e.g. "রবীন্দ্রনাথ ঠাকুর", "ঈশ্বরচন্দ্র বিদ্যাসাগর", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "মাইকেল মধুসূদন দত্ত", "কাজী নজরুল ইসলাম"). Empty string if general literature/not tied to a single writer.',
          },
          literaryWork: {
            type: 'string',
            description: 'Relevant book, novel, poem, drama, essay, or literary work mentioned in the question, or empty string.',
          },
          chapterName: {
            type: 'string',
            description: 'Writer name if writer-specific; otherwise the general topic/chapter name (e.g. "প্রাচীন যুগ ও চর্যাপদ", "মঙ্গলকাব্য", "বাংলা ভাষার উদ্ভব", "সাধারণ বাংলা সাহিত্য", "বিবিধ").',
          },
          period: {
            type: 'string',
            description: 'Literary period if evident (e.g. "প্রাচীন যুগ", "মধ্যযুগ", "আধুনিক যুগ"), else empty string.',
          },
          subcategory: {
            type: 'string',
            enum: [
              'Personal biography',
              'Literary contributions',
              'Novels',
              'Poems',
              'Plays and dramas',
              'Essays',
              'Famous quotations',
              'Awards and achievements',
              'Important dates',
              'Literary titles and pseudonyms',
              'Previous examination questions',
              'General literature',
              'Miscellaneous',
            ],
            description: 'Best fitting subcategory for this question.',
          },
          examNameYear: {
            type: 'string',
            description: 'Exam name and year printed beside the question (e.g. "৪৩তম বিসিএস", "বাংলাদেশ ব্যাংক (এডি)-২১"), or empty string if not mentioned.',
          },
          printedPageNumber: {
            type: 'string',
            description: 'Printed book page number where this question appears, or empty string.',
          },
          needsReview: {
            type: 'boolean',
            description: 'True if any word is unclear, blurred, cut off, or answer key could not be verified on this page.',
          },
          reviewNote: {
            type: 'string',
            description: 'Short reason why this question needs review, or empty string.',
          },
        },
        required: [
          'questionType',
          'questionText',
          'options',
          'correctAnswer',
          'originalExplanation',
          'writerName',
          'literaryWork',
          'chapterName',
          'period',
          'subcategory',
          'examNameYear',
          'printedPageNumber',
          'needsReview',
          'reviewNote',
        ],
      },
    },
  },
  required: [
    'detectedRotation',
    'isBlankOrCover',
    'isTableOfContents',
    'isUnreadable',
    'reviewReason',
    'printedPageNumber',
    'headings',
    'rawText',
    'answerKeyText',
    'questions',
  ],
};

export async function processPdfPageWithGemini(params: {
  imageBase64: string;
  mimeType: string;
  pageNumber: number;
  splitHalf: 'full' | 'left' | 'right';
  knownWriters: string[];
}): Promise<OcrPageExtractionResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.',
    );
  }

  const writersHint =
    params.knownWriters.length > 0
      ? `Already discovered writer chapters (reuse exact spelling when matching the same writer):\n${params.knownWriters.slice(0, 120).join(', ')}`
      : '';

  const halfLabel =
    params.splitHalf === 'left'
      ? 'LEFT printed page of a 2-page spread'
      : params.splitHalf === 'right'
        ? 'RIGHT printed page of a 2-page spread'
        : 'full PDF page';

  const systemInstruction = `You are a high-precision Bengali and English book OCR and exam question extraction engine.
Your job is to transcribe scanned competitive exam preparation books (such as BCS, Bangladesh Bank, PSC, IBA Bengali Literature guides) with 100% fidelity.

CRITICAL RULES — NEVER VIOLATE:
1. Read text in ANY orientation (even if rotated 90°/180°/270°). Report detectedRotation (0, 90, 180, or 270 clockwise degrees needed to make the page upright).
2. Preserve EVERY SINGLE Bengali character, conjunct (যুক্তবর্ণ), spelling, vowel mark (কার), chandrabindu, visarga, danda (।), and punctuation verbatim.
3. Extract EVERY SINGLE question on the page — both MCQ questions (নৈর্ব্যক্তিক প্রশ্নোত্তর) and Written Q&A (লিখিত প্রস্তুতি). Do NOT omit any question.
4. Preserve the original question, all MCQ options (ক, খ, গ, ঘ or A, B, C, D), and original explanations EXACTLY as printed. NEVER shorten, summarize, rewrite, or paraphrase.
5. Match every MCQ question number against the উত্তরপত্র (Answer Key) box printed on this page (if visible). Include the FULL option text in correctAnswer (e.g. "খ) চর্যাপদ"), or the option letter if option text is unclear.
6. If a question's correct answer is NOT visible on this page (for instance, answer key is on the next page), leave correctAnswer as "" and set needsReview: true with reviewNote: "উত্তরপত্র এই পৃষ্ঠায় নেই". NEVER invent or guess an answer!
7. If a question has NO explanation printed in the book, set originalExplanation to EXACTLY "Explanation not available". NEVER invent an explanation inside originalExplanation!
8. Automatically identify the Bengali/English writer or author for each question when applicable (e.g., ঈশ্বরচন্দ্র বিদ্যাসাগর, বঙ্কিমচন্দ্র চট্টোপাধ্যায়, মাইকেল মধুসূদন দত্ত, রবীন্দ্রনাথ ঠাকুর, কাজী নজরুল ইসলাম, শরৎচন্দ্র চট্টোপাধ্যায়, মীর মশাররফ হোসেন, দীনবন্ধু মিত্র, জীবনানন্দ দাশ, জসীমউদ্দীন, বেগম রোকেয়া, দ্বিজেন্দ্রলাল রায়, বিহারীলাল চক্রবর্তী, কায়কোবাদ, আলাওল, ভারতচন্দ্র রায়গুণাকর, চণ্ডীদাস, etc.). Do NOT force general history/period/grammar questions into a writer chapter—leave writerName empty for those.
9. Extract exam names & years accurately (e.g. "৪৩তম বিসিএস", "৩৮তম বিসিএস", "বাংলাদেশ ব্যাংক এডি-২১", "পিএসসি-২০").
10. If a page is faded, blurry, partially cropped, or has handwriting obscuring text, set isUnreadable or needsReview: true and explain clearly in reviewReason/reviewNote. Never silently skip any visible question.`;

  const promptText = `Process PDF page ${params.pageNumber} (${halfLabel}).
1. Check orientation (detectedRotation).
2. Transcribe all visible headings, body text, উত্তরপত্র (answer key), and notes verbatim into rawText.
3. Extract EVERY MCQ and Written question verbatim into the questions array with complete options, matched answers, writer attribution, literary work, chapter, subcategory, exam name/year, and printed page number.
4. For written Q&A items under "লিখিত প্রস্তুতি", extract the question as questionText, keep options as [], and put the exact printed answer/discussion into originalExplanation (and a concise answer summary only if directly printed as the first sentence, otherwise put exact printed answer into originalExplanation and set correctAnswer to "লিখিত উত্তর নিচে দেওয়া আছে").
${writersHint}`;

  return withRetry(async () => {
    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: [
        {
          type: 'image',
          mime_type: params.mimeType || 'image/jpeg',
          data: params.imageBase64,
        },
        {
          type: 'text',
          text: promptText,
        },
      ],
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: OCR_RESPONSE_SCHEMA,
      },
      store: false,
    });

    return parseJsonSafe<OcrPageExtractionResult>(
      interaction.output_text,
      `OCR extraction failed for page ${params.pageNumber}`,
    );
  });
}

export async function generateAiBengaliExplanation(q: QuestionRecord): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.',
    );
  }

  const systemInstruction = `তুমি একজন অভিজ্ঞ বাংলা সাহিত্য ও প্রতিযোগিতামূলক পরীক্ষা (BCS, Bangladesh Bank, IBA, PSC) বিশেষজ্ঞ শিক্ষক।
তোমার কাজ হলো প্রতিটি প্রশ্নের জন্য সহজ, প্রাঞ্জল, নির্ভুল বাংলায় অতিরিক্ত শিক্ষামূলক ব্যাখ্যা লেখা।

নিয়মাবলি:
১. অবশ্যই সঠিক ও তথ্যনির্ভর তথ্য লিখবে (কোনো কাল্পনিক তথ্য নয়)।
২. সহজ বাংলায় ব্যাখ্যা করবে কেন সঠিক উত্তরটি সঠিক।
৩. লেখক বা সাহিত্যকর্মটি সম্পর্কে গুরুত্বপূর্ণ অতিরিক্ত তথ্য (রচনাকাল, ধরন, উল্লেখযোগ্য চরিত্র, পুরস্কার, ছদ্মনাম ইত্যাদি) সংক্ষেপে দেবে।
৪. BCS, বাংলাদেশ ব্যাংক, IBA ও অন্যান্য প্রতিযোগিতামূলক পরীক্ষায় কীভাবে প্রশ্ন আসে সে বিষয়ে ছোট একটি টিপস যুক্ত করবে।
৫. পরিষ্কার অনুচ্ছেদ ও বুলেট পয়েন্ট ব্যবহার করবে (markdown ** ব্যবহার না করে পরিষ্কার সাধারণ টেক্সট/বুলেট)।`;

  const optionsText = q.options.length > 0 ? `\nঅপশনসমূহ:\n${q.options.join('\n')}` : '';
  const origExp =
    q.originalExplanation && q.originalExplanation !== 'Explanation not available'
      ? `\nবইয়ের মূল ব্যাখ্যা (কেবল রেফারেন্সের জন্য, হুবহু কপি কোরো না):\n${q.originalExplanation}`
      : '';

  const prompt = `প্রশ্ন: ${q.questionText}${optionsText}
সঠিক উত্তর: ${q.correctAnswer || '(বইয়ে উত্তর উল্লেখ নেই — সঠিক উত্তর যাচাই করে সহজভাবে ব্যাখ্যা করো এবং স্পষ্টভাবে জানাও)'}
লেখক/সাহিত্যিক: ${q.writerName || 'উল্লেখ নেই'}
সাহিত্যকর্ম: ${q.literaryWork || 'উল্লেখ নেই'}
অধ্যায়/টপিক: ${q.chapterName}
পরীক্ষা: ${q.examNameYear || 'উল্লেখ নেই'}${origExp}

এই প্রশ্নটির জন্য একটি স্পষ্ট, নির্ভুল ও পরীক্ষামুখী অতিরিক্ত ব্যাখ্যা সহজ বাংলায় লিখে দাও।`;

  return withRetry(async () => {
    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: prompt,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });
    const text = (interaction.output_text || '').trim();
    if (!text) {
      throw new Error('Empty AI explanation returned.');
    }
    return text;
  });
}

export interface SemanticDuplicateCandidate {
  primaryId: string;
  duplicateId: string;
  similarity: number;
  reason: string;
}

export async function findSemanticDuplicatesWithGemini(
  questions: Array<{ id: string; text: string; answer: string; pageNumber: number }>,
): Promise<SemanticDuplicateCandidate[]> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.',
    );
  }
  if (questions.length < 2) return [];

  const compact = questions.slice(0, 80).map((q) => ({
    id: q.id,
    p: q.pageNumber,
    q: q.text.slice(0, 220),
    a: q.answer.slice(0, 80),
  }));

  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction:
      'You detect duplicate or same-meaning exam questions written with slightly different Bengali/English wording. Only flag genuinely identical-meaning questions asking the exact same fact.',
    input: `Compare the following questions and return pairs that ask the exact same question/fact with slightly different wording.\n${JSON.stringify(compact)}`,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            primaryId: { type: 'string' },
            duplicateId: { type: 'string' },
            similarity: { type: 'number', description: 'Confidence 0.7 to 1.0' },
            reason: { type: 'string', description: 'Short explanation in Bengali' },
          },
          required: ['primaryId', 'duplicateId', 'similarity', 'reason'],
        },
      },
    },
    generation_config: { thinking_level: 'low' },
    store: false,
  });

  return parseJsonSafe<SemanticDuplicateCandidate[]>(interaction.output_text, 'Semantic duplicate check failed');
}
