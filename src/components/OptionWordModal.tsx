import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  PlusCircle,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import {
  findInflectedWordMatch,
  lookupOfflineTerm,
  OfflineLookupResult,
} from '../data/offlineReferenceBank';
import { LEITNER_INTERVAL_DAYS } from '../services/storageService';
import { getBanglaMeaning } from '../data/banglaLookup';
import { PracticeCategory, StructuredExplanation, VocabWord, WordStatus } from '../types';
import { KeyWordStar } from './KeyWordStar';
import { ExampleSentenceBlock, WordSourceBadges } from './WordExampleAndSource';

export interface OptionInspectContext {
  term: string;
  contextHint?: string;
  questionCategory?: PracticeCategory;
  questionTargetWord?: string;
  correctOption?: string;
  isCorrectOption?: boolean;
  questionPrompt?: string;
  explanationDetail?: StructuredExplanation;
}

interface OptionWordModalProps {
  initialTerm: string | null;
  contextHint?: string;
  questionCategory?: PracticeCategory;
  questionTargetWord?: string;
  correctOption?: string;
  isCorrectOption?: boolean;
  questionPrompt?: string;
  explanationDetail?: StructuredExplanation;
  backLabel?: string;
  onClose: () => void;
}

const hasBanglaScript = (text?: string): boolean => Boolean(text && /[\u0980-\u09FF]/.test(text));

export const OptionWordModal: React.FC<OptionWordModalProps> = ({
  initialTerm,
  contextHint,
  questionCategory,
  questionTargetWord,
  correctOption,
  isCorrectOption,
  questionPrompt,
  explanationDetail,
  backLabel = 'Back to Exam Results',
  onClose,
}) => {
  const {
    words,
    wordByLower,
    getProgress,
    setWordStatus,
    toggleWordBookmark,
    markWordStudied,
    speakWord,
    addWord,
    groups,
    state,
    showNotice,
  } = useVocab();

  const [activeTerm, setActiveTerm] = useState<string | null>(initialTerm);

  useEffect(() => {
    setActiveTerm(initialTerm);
  }, [initialTerm]);

  const cleanTerm = useMemo(() => (activeTerm ? activeTerm.trim() : ''), [activeTerm]);
  const isDrilledIn = Boolean(initialTerm && cleanTerm.toLowerCase() !== initialTerm.trim().toLowerCase());
  const lookupKey = cleanTerm.toLowerCase();

  // Check if activeTerm directly matches a headword or inflected headword in the 1,583+ database
  const matchedWord: VocabWord | undefined = useMemo(() => {
    if (!lookupKey) return undefined;
    const direct = wordByLower.get(lookupKey);
    if (direct) return direct;

    // When it's a single word, also check inflections (-ed/-ing/-s) EXCEPT when in spelling trap mode and wrong
    if (!lookupKey.includes(' ')) {
      const inflected = findInflectedWordMatch(lookupKey, wordByLower, words);
      if (inflected.matchedWord) return inflected.matchedWord;
    }

    // Definition option exact match
    return words.find(
      (w) =>
        w.s.trim().toLowerCase() === lookupKey ||
        w.m.split('/')[0].trim().toLowerCase() === lookupKey
    );
  }, [lookupKey, wordByLower, words]);

  // Offline reference lookup (prepositions, group verbs, idioms, spelling traps, extra words, pairs)
  const offlineEntry: OfflineLookupResult | null = useMemo(() => {
    if (!lookupKey) return null;
    // Spelling traps should override matchedWord if the user specifically clicked a misspelled option
    if (
      !isDrilledIn &&
      questionCategory === 'correct_spelling' &&
      isCorrectOption === false
    ) {
      return lookupOfflineTerm(cleanTerm, wordByLower, words, {
        questionCategory,
        questionTargetWord,
        isCorrectOption,
      });
    }
    if (matchedWord) return null;
    return lookupOfflineTerm(cleanTerm, wordByLower, words, {
      questionCategory: isDrilledIn ? undefined : questionCategory,
      questionTargetWord: isDrilledIn ? undefined : questionTargetWord,
      isCorrectOption: isDrilledIn ? undefined : isCorrectOption,
    });
  }, [
    lookupKey,
    cleanTerm,
    matchedWord,
    wordByLower,
    words,
    isDrilledIn,
    questionCategory,
    questionTargetWord,
    isCorrectOption,
  ]);

  // Mark matched word studied when opened in teaching window (depend on primitive ID to avoid loop)
  const matchedWordId = matchedWord?.id;
  const isSpellingTrap = offlineEntry?.kind === 'spelling_trap';
  useEffect(() => {
    if (matchedWordId && !isSpellingTrap) {
      markWordStudied(matchedWordId);
    }
  }, [matchedWordId, isSpellingTrap, markWordStudied]);

  // Find cross-references in the 1,583-word DB when tapped option appears inside sy/an lists
  const relatedCrossRefs = useMemo(() => {
    if (!lookupKey || (matchedWord && offlineEntry?.kind !== 'spelling_trap')) {
      return { asSyn: [] as VocabWord[], asAnt: [] as VocabWord[] };
    }
    const asSyn: VocabWord[] = [];
    const asAnt: VocabWord[] = [];
    for (const w of words) {
      if (w.sy.some((s) => s.trim().toLowerCase() === lookupKey)) asSyn.push(w);
      if (w.an.some((a) => a.trim().toLowerCase() === lookupKey)) asAnt.push(w);
    }
    return { asSyn: asSyn.slice(0, 8), asAnt: asAnt.slice(0, 8) };
  }, [lookupKey, matchedWord, offlineEntry?.kind, words]);

  if (!activeTerm || typeof document === 'undefined') return null;

  const matchedDistractor = !isDrilledIn
    ? explanationDetail?.distractors.find(
        (d) => d.option.trim().toLowerCase() === lookupKey
      )
    : undefined;

  const resolvedBanglaMeaning = (() => {
    if (!isDrilledIn && isCorrectOption === true && hasBanglaScript(explanationDetail?.banglaMeaning)) {
      return explanationDetail!.banglaMeaning;
    }
    if (!isDrilledIn && isCorrectOption === false && hasBanglaScript(matchedDistractor?.banglaMeaning)) {
      return matchedDistractor!.banglaMeaning;
    }
    if (offlineEntry?.kind === 'spelling_trap') {
      const correctBn = getBanglaMeaning(
        offlineEntry.correctSpelling,
        offlineEntry.matchedWord?.p
      );
      return hasBanglaScript(correctBn)
        ? `ভুল বানান — সঠিক "${offlineEntry.correctSpelling}" (${correctBn})`
        : `ভুল বানান — সঠিক "${offlineEntry.correctSpelling}"`;
    }
    const posHint =
      matchedWord?.p ||
      (offlineEntry?.kind === 'extra_word' ? offlineEntry.pos : undefined);
    const directBn = getBanglaMeaning(matchedWord?.w || cleanTerm, posHint);
    if (hasBanglaScript(directBn)) return directBn;
    if (!isDrilledIn && matchedDistractor?.banglaMeaning) {
      return matchedDistractor.banglaMeaning;
    }
    if (!isDrilledIn && isCorrectOption === true && explanationDetail?.banglaMeaning) {
      return explanationDetail.banglaMeaning;
    }
    if (relatedCrossRefs.asSyn[0]) {
      const synBn = getBanglaMeaning(relatedCrossRefs.asSyn[0].w, relatedCrossRefs.asSyn[0].p);
      if (hasBanglaScript(synBn)) return synBn;
    }
    return directBn;
  })();

  const resolvedWhySelectedOrNot = (() => {
    if (isDrilledIn || typeof isCorrectOption !== 'boolean') return '';
    if (isCorrectOption) {
      return (
        explanationDetail?.whyItFits ||
        contextHint ||
        `"${cleanTerm}" correctly satisfies the meaning and grammatical requirements of this question.`
      );
    }
    if (matchedDistractor?.whyIncorrect) {
      return matchedDistractor.whyIncorrect;
    }
    if (offlineEntry?.kind === 'spelling_trap') {
      return offlineEntry.explanation;
    }
    if (matchedWord) {
      return `"${cleanTerm}" (${matchedWord.p}) means "${matchedWord.s}", which does not fit what this question asks for.`;
    }
    if (offlineEntry?.kind === 'extra_word') {
      return `"${cleanTerm}" (${offlineEntry.pos}) means "${offlineEntry.shortMeaning || offlineEntry.meaning}", which does not fit this question.`;
    }
    if (offlineEntry?.kind === 'preposition' || offlineEntry?.kind === 'group_verb' || offlineEntry?.kind === 'idiom') {
      return `"${cleanTerm}" means "${offlineEntry.meaning}", which does not fit this question.`;
    }
    return `This option does not satisfy the meaning or usage required by this question.`;
  })();

  const showQuestionReasoningBanner = Boolean(
    !isDrilledIn &&
      (typeof isCorrectOption === 'boolean' || contextHint)
  );

  const handleSaveAsCustomWord = async () => {
    let pos = 'Verb / Noun';
    let shortDef = '';
    let fullDef = '';
    let ex = `Use "${cleanTerm}" clearly in a sentence.`;
    let extraSy: string[] = [];
    let extraAn: string[] = [];

    if (offlineEntry?.kind === 'extra_word') {
      pos = offlineEntry.pos;
      shortDef = offlineEntry.shortMeaning || offlineEntry.meaning;
      fullDef =
        offlineEntry.meanings && offlineEntry.meanings.length > 0
          ? offlineEntry.meanings.join(' / ')
          : offlineEntry.meaning;
      ex = offlineEntry.example || ex;
      extraSy = offlineEntry.synonyms || [];
      extraAn = offlineEntry.antonyms || [];
    } else if (offlineEntry?.kind === 'idiom') {
      pos = 'Idiom / Phrase';
      shortDef = offlineEntry.meaning;
      fullDef = offlineEntry.explanation;
    } else if (offlineEntry?.kind === 'group_verb' && offlineEntry.isValidPhrasal) {
      pos = 'Phrasal Verb';
      shortDef = offlineEntry.meaning.slice(0, 110);
      fullDef = offlineEntry.meaning;
      ex = offlineEntry.example || ex;
    } else if (offlineEntry?.kind === 'preposition') {
      pos = 'Preposition';
      shortDef = offlineEntry.meaning;
      fullDef = offlineEntry.meaning;
      ex = offlineEntry.example;
      extraSy = offlineEntry.synonyms || [];
      extraAn = offlineEntry.antonyms || [];
    } else if (offlineEntry?.kind === 'phrase_breakdown') {
      pos = 'Phrase';
      shortDef = offlineEntry.term;
      fullDef = offlineEntry.summary;
    } else if (relatedCrossRefs.asSyn[0]) {
      pos = relatedCrossRefs.asSyn[0].p;
      shortDef = `Synonym of "${relatedCrossRefs.asSyn[0].w}" (${relatedCrossRefs.asSyn[0].s})`;
      fullDef = shortDef;
    } else {
      shortDef = `English vocabulary term "${cleanTerm}"`;
      fullDef = contextHint || shortDef;
    }

    const sy = Array.from(
      new Set([...extraSy, ...relatedCrossRefs.asSyn.map((w) => w.w)])
    ).slice(0, 6);
    const an = Array.from(
      new Set([...extraAn, ...relatedCrossRefs.asAnt.map((w) => w.w)])
    ).slice(0, 6);

    addWord({
      w: cleanTerm,
      p: pos,
      s: shortDef.split(/[.;]/)[0].slice(0, 90),
      m: fullDef,
      x: ex,
      sy,
      an,
      r: '',
      k: 0,
      d: Math.max(106, ...groups),
      examSource: 'Offline Option Study',
    });
    await showNotice('Saved to Vocabulary', `"${cleanTerm}" has been added to your vocabulary collection.`);
  };

  const renderPairSubLookup = (term: string) => {
    const subLower = term.trim().toLowerCase();
    const w = wordByLower.get(subLower) || findInflectedWordMatch(subLower, wordByLower, words).matchedWord;
    if (w) {
      return (
        <button
          type="button"
          onClick={() => setActiveTerm(w.w)}
          className="w-full text-left rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 p-3.5 space-y-1 transition"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
              {w.w} <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">({w.p})</span>
            </span>
            <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
              Open Full Word &rarr;
            </span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300">{w.m}</p>
        </button>
      );
    }
    const extra = lookupOfflineTerm(term, wordByLower, words);
    if (extra && extra.kind === 'extra_word') {
      return (
        <button
          type="button"
          onClick={() => setActiveTerm(term)}
          className="w-full text-left rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 p-3.5 space-y-1 transition"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
              {term} <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">({extra.pos})</span>
            </span>
            <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
              Inspect &rarr;
            </span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300">
            {extra.shortMeaning || extra.meaning}
          </p>
        </button>
      );
    }
    return (
      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-600 dark:text-slate-300">
        <strong>{term}</strong>
      </div>
    );
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[55] bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={`Learn word ${cleanTerm}`}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-4">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </button>
            {isDrilledIn && initialTerm && (
              <button
                type="button"
                onClick={() => setActiveTerm(initialTerm)}
                className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                &larr; {initialTerm}
              </button>
            )}
          </div>

          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 hidden sm:inline">
            Offline Word &amp; Usage Window
          </span>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
            aria-label="Close word window"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Unified Per-Option Answer Reasoning Card */}
          {showQuestionReasoningBanner && (
            <div
              className={`rounded-xl border p-4 space-y-2 text-xs sm:text-sm ${
                isCorrectOption === true
                  ? 'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-900 text-emerald-950 dark:text-emerald-100'
                  : isCorrectOption === false
                  ? 'bg-rose-50/85 dark:bg-rose-950/35 border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-100'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="font-bold flex flex-wrap items-center justify-between gap-2">
                <span>
                  {isCorrectOption === true
                    ? `Why "${cleanTerm}" IS the Answer:`
                    : isCorrectOption === false
                    ? `Why "${cleanTerm}" is NOT the Answer:`
                    : 'Question Context:'}
                </span>
                {isCorrectOption === false && correctOption && correctOption.toLowerCase() !== lookupKey && (
                  <button
                    type="button"
                    onClick={() => setActiveTerm(correctOption)}
                    className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline"
                  >
                    Check Answer: &ldquo;{correctOption}&rdquo; &rarr;
                  </button>
                )}
              </div>

              {questionPrompt && (
                <p className="text-xs opacity-80 italic whitespace-pre-line">{questionPrompt}</p>
              )}

              {resolvedWhySelectedOrNot && (
                <p className="leading-relaxed font-medium">{resolvedWhySelectedOrNot}</p>
              )}

              {isCorrectOption === false && matchedDistractor?.nuanceNote && (
                <p className="text-xs text-amber-800 dark:text-amber-300">
                  <strong>Nuance:</strong> {matchedDistractor.nuanceNote}
                </p>
              )}

              {isCorrectOption === true && explanationDetail?.distinctionNote && (
                <p className="text-xs opacity-90">
                  <strong>Key Distinction:</strong> {explanationDetail.distinctionNote}
                </p>
              )}

              {isCorrectOption === false && (explanationDetail?.whyItFits || contextHint) && correctOption && (
                <div className="pt-2 border-t border-black/10 dark:border-white/10 text-xs space-y-0.5">
                  <div>
                    <strong>Correct Answer &ldquo;{correctOption}&rdquo;:</strong>{' '}
                    {explanationDetail?.whyItFits || contextHint}
                  </div>
                </div>
              )}

              {typeof isCorrectOption !== 'boolean' && contextHint && (
                <p className="leading-relaxed">{contextHint}</p>
              )}

              {questionTargetWord &&
                questionTargetWord.toLowerCase() !== lookupKey &&
                wordByLower.has(questionTargetWord.toLowerCase()) && (
                  <button
                    type="button"
                    onClick={() => setActiveTerm(questionTargetWord)}
                    className="inline-block text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline pt-0.5"
                  >
                    Inspect question word &ldquo;{questionTargetWord}&rdquo; &rarr;
                  </button>
                )}
            </div>
          )}

          {matchedWord && offlineEntry?.kind !== 'spelling_trap' ? (
            (() => {
              const prog = getProgress(matchedWord.id);
              const totalCorrect = prog.practiceCorrect + prog.mockCorrect;
              const totalIncorrect = prog.practiceIncorrect + prog.mockIncorrect;
              const streak = prog.consecutiveCorrect ?? (prog.status === 'mastered' ? 3 : 0);
              const definitions = matchedWord.m
                .split('/')
                .map((p) => p.trim())
                .filter(Boolean);

              return (
                <>
                  {/* Headword Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>#{matchedWord.n}</span>
                        <span>&middot;</span>
                        <span>Group {matchedWord.d}</span>
                        <span>&middot;</span>
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                          {matchedWord.p}
                        </span>
                        {matchedWord.w.toLowerCase() !== lookupKey && (
                          <span className="text-[11px] text-slate-400">
                            (form of &ldquo;{cleanTerm}&rdquo;)
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                          {matchedWord.w}
                        </h3>
                        {matchedWord.k === 1 && <KeyWordStar variant="full" />}
                        <button
                          type="button"
                          onClick={() => speakWord(matchedWord.w)}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Listen ({state.settings.speechAccent})</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 p-0.5 border border-slate-200 dark:border-slate-800">
                        {(['new', 'learning', 'mastered'] as WordStatus[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setWordStatus(matchedWord.id, st)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition ${
                              prog.status === st
                                ? st === 'mastered'
                                  ? 'bg-emerald-600 text-white'
                                  : st === 'learning'
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-slate-700 text-white'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWordBookmark(matchedWord.id)}
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border ${
                          prog.bookmarked
                            ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-500'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400'
                        }`}
                        aria-label="Bookmark word"
                      >
                        <Bookmark className={`w-4 h-4 ${prog.bookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Definitions, Bangla Meaning & Example */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                    <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                      {matchedWord.s}
                    </div>
                    {resolvedBanglaMeaning && (
                      <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                        <span className="font-bold text-indigo-700 dark:text-indigo-300">Bangla Meaning: </span>
                        <span>{resolvedBanglaMeaning}</span>
                      </div>
                    )}
                    <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {definitions.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <ExampleSentenceBlock word={matchedWord.w} example={matchedWord.x} />
                    </div>
                  </div>

                  <WordSourceBadges examSource={matchedWord.examSource} />

                  {/* Synonyms & Antonyms */}
                  {(() => {
                    const displaySyns = Array.from(
                      new Set([
                        ...matchedWord.sy,
                        ...(!isDrilledIn && isCorrectOption === true && explanationDetail?.synonyms
                          ? explanationDetail.synonyms
                          : []),
                      ])
                    );
                    const displayAnts = Array.from(
                      new Set([
                        ...matchedWord.an,
                        ...(!isDrilledIn && isCorrectOption === true && explanationDetail?.antonyms
                          ? explanationDetail.antonyms
                          : []),
                      ])
                    );
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                            Synonyms
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {displaySyns.length > 0 ? (
                              displaySyns.map((syn) => (
                                <button
                                  key={syn}
                                  type="button"
                                  onClick={() => setActiveTerm(syn)}
                                  className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                                >
                                  {syn}
                                </button>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">None listed</span>
                            )}
                          </div>
                        </div>

                        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1.5">
                            Antonyms
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {displayAnts.length > 0 ? (
                              displayAnts.map((ant) => (
                                <button
                                  key={ant}
                                  type="button"
                                  onClick={() => setActiveTerm(ant)}
                                  className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100"
                                >
                                  {ant}
                                </button>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">None listed</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {(matchedWord.r || matchedWord.confusableNote) && (
                    <div className="space-y-2.5">
                      {matchedWord.r && (
                        <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 p-3 text-xs text-slate-700 dark:text-slate-300">
                          <strong className="text-indigo-700 dark:text-indigo-300">Root:</strong> {matchedWord.r}
                        </div>
                      )}
                      {matchedWord.confusableNote && (
                        <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{matchedWord.confusableNote}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Per-Word Record Strip */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Streak: {Math.min(3, streak)}/3 in a row
                    </span>
                    <span>
                      Box {prog.leitnerBox} ({LEITNER_INTERVAL_DAYS[prog.leitnerBox]}d)
                    </span>
                    <span>
                      {totalCorrect}&#10003; / {totalIncorrect}&#10007;
                    </span>
                  </div>
                </>
              );
            })()
          ) : (
            /* Rich Offline Lookup for Prepositions, Group Verbs, Idioms, Spelling Traps, Pairs, and Extra Words */
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {offlineEntry?.kind === 'preposition'
                      ? 'Preposition Guide'
                      : offlineEntry?.kind === 'group_verb'
                      ? offlineEntry.isValidPhrasal
                        ? 'Group / Phrasal Verb'
                        : 'Phrasal Verb Distractor Trap'
                      : offlineEntry?.kind === 'idiom'
                      ? 'English Idiom & Phrase'
                      : offlineEntry?.kind === 'spelling_trap'
                      ? 'Spelling Check (Misspelled Option)'
                      : offlineEntry?.kind === 'extra_word'
                      ? `Offline Vocabulary (${offlineEntry.pos})`
                      : offlineEntry?.kind === 'pair'
                      ? 'Pair / Analogy Breakdown'
                      : 'Exam Option Breakdown'}
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                      {cleanTerm}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakWord(cleanTerm)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen ({state.settings.speechAccent})</span>
                    </button>
                  </div>
                </div>

                {offlineEntry?.kind !== 'spelling_trap' && offlineEntry?.kind !== 'pair' && (
                  <button
                    type="button"
                    onClick={handleSaveAsCustomWord}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 transition"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Save to My Vocabulary</span>
                  </button>
                )}
              </div>

              {resolvedBanglaMeaning && (
                <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <span className="font-bold text-indigo-700 dark:text-indigo-300">Bangla Meaning: </span>
                  <span className="font-medium">{resolvedBanglaMeaning}</span>
                </div>
              )}

              {/* 1. Preposition Specific Card (with Synonyms, Antonyms & Fixed Exam Phrases) */}
              {offlineEntry?.kind === 'preposition' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                    <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                      Preposition &middot; How &ldquo;{offlineEntry.term}&rdquo; is used
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {offlineEntry.meaning}
                    </p>
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <ExampleSentenceBlock
                        word={offlineEntry.term}
                        example={offlineEntry.example}
                      />
                    </div>
                  </div>

                  {(offlineEntry.synonyms.length > 0 || offlineEntry.antonyms.length > 0) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                          Similar / Synonyms
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {offlineEntry.synonyms.length > 0 ? (
                            offlineEntry.synonyms.map((syn) => (
                              <button
                                key={syn}
                                type="button"
                                onClick={() => setActiveTerm(syn)}
                                className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                              >
                                {syn}
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">None listed</span>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1.5">
                          Contrasting / Antonyms
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {offlineEntry.antonyms.length > 0 ? (
                            offlineEntry.antonyms.map((ant) => (
                              <button
                                key={ant}
                                type="button"
                                onClick={() => setActiveTerm(ant)}
                                className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100"
                              >
                                {ant}
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">None listed</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {offlineEntry.collocations.length > 0 && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Fixed Exam Phrases Using &ldquo;{offlineEntry.term}&rdquo;:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {offlineEntry.collocations.map((col) => {
                          const headword = col.split(' ')[0];
                          const hasWord = wordByLower.has(headword.toLowerCase());
                          return hasWord ? (
                            <button
                              key={col}
                              type="button"
                              onClick={() => setActiveTerm(headword)}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-xs font-medium text-indigo-700 dark:text-indigo-300 transition"
                            >
                              {col}
                            </button>
                          ) : (
                            <span
                              key={col}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                            >
                              {col}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. Group / Phrasal Verb Specific Card */}
              {offlineEntry?.kind === 'group_verb' && (
                <div className="space-y-3">
                  <div
                    className={`rounded-xl border p-4 space-y-2 ${
                      offlineEntry.isValidPhrasal
                        ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                        : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      {offlineEntry.isValidPhrasal ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                      )}
                      <span>
                        {offlineEntry.isValidPhrasal
                          ? `Meaning of "${offlineEntry.term}":`
                          : `"${offlineEntry.term}" is NOT a standard phrasal verb`}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {offlineEntry.meaning}
                    </p>
                    {(offlineEntry.example || (!isDrilledIn && isCorrectOption === true && explanationDetail?.exampleSentence)) && (
                      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                        <ExampleSentenceBlock
                          word={offlineEntry.term}
                          example={offlineEntry.example || explanationDetail!.exampleSentence!}
                        />
                      </div>
                    )}
                  </div>

                  {offlineEntry.relatedPhrasals.length > 0 && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Valid Phrasal Verbs With the Same Root Verb:
                      </div>
                      <div className="space-y-1.5">
                        {offlineEntry.relatedPhrasals.map((rp) => (
                          <button
                            key={rp.phrase}
                            type="button"
                            onClick={() => setActiveTerm(rp.phrase)}
                            className="w-full text-left rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 px-3 py-2 text-xs transition"
                          >
                            <strong className="text-indigo-700 dark:text-indigo-300">{rp.phrase}</strong>
                            <span className="text-slate-600 dark:text-slate-300 ml-1.5">
                              &mdash; {rp.meaning}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. Idiom / Phrase Specific Card */}
              {offlineEntry?.kind === 'idiom' && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    Meaning: {offlineEntry.meaning}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {offlineEntry.explanation}
                  </p>
                  {!isDrilledIn && isCorrectOption === true && explanationDetail?.exampleSentence && (
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <ExampleSentenceBlock
                        word={offlineEntry.term}
                        example={explanationDetail.exampleSentence}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* 4. Spelling Trap Card */}
              {offlineEntry?.kind === 'spelling_trap' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-4 space-y-2">
                    <div className="text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                      Correct Spelling: <span className="underline">{offlineEntry.correctSpelling}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {offlineEntry.explanation}
                    </p>
                    {offlineEntry.matchedWord?.x && (
                      <div className="pt-2 border-t border-rose-200/70 dark:border-rose-900/70">
                        <ExampleSentenceBlock
                          word={offlineEntry.matchedWord.w}
                          example={offlineEntry.matchedWord.x}
                        />
                      </div>
                    )}
                  </div>
                  {offlineEntry.matchedWord && (
                    <button
                      type="button"
                      onClick={() => setActiveTerm(offlineEntry.matchedWord!.w)}
                      className="w-full text-left rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 p-3.5 text-xs transition flex items-center justify-between"
                    >
                      <span>
                        Study full entry for <strong>{offlineEntry.matchedWord.w}</strong> ({offlineEntry.matchedWord.s})
                      </span>
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">Open &rarr;</span>
                    </button>
                  )}
                </div>
              )}

              {/* 5. Offline Dictionary Extra Word Card (Same full layout as 1,583+ headwords!) */}
              {offlineEntry?.kind === 'extra_word' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                        {offlineEntry.shortMeaning || offlineEntry.meaning}
                      </div>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 capitalize">
                        {offlineEntry.pos}
                        {offlineEntry.baseTerm && (
                          <>
                            {' '}&middot;{' '}
                            <button
                              type="button"
                              onClick={() => setActiveTerm(offlineEntry.baseTerm!)}
                              className="text-indigo-600 dark:text-indigo-400 underline"
                            >
                              Base: {offlineEntry.baseTerm}
                            </button>
                          </>
                        )}
                      </span>
                    </div>

                    <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {(offlineEntry.meanings && offlineEntry.meanings.length > 0
                        ? offlineEntry.meanings
                        : [offlineEntry.meaning]
                      ).map((mLine, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                          <span>{mLine}</span>
                        </li>
                      ))}
                    </ul>

                    {offlineEntry.example && (
                      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                        <ExampleSentenceBlock
                          word={cleanTerm}
                          example={offlineEntry.example}
                        />
                      </div>
                    )}
                  </div>

                  {/* Clickable Synonyms & Antonyms Grid (matching 1,583-word cards) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                        Synonyms
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {offlineEntry.synonyms.length > 0 ? (
                          offlineEntry.synonyms.map((syn) => (
                            <button
                              key={syn}
                              type="button"
                              onClick={() => setActiveTerm(syn)}
                              className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                            >
                              {syn}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">None listed</span>
                        )}
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1.5">
                        Antonyms
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {offlineEntry.antonyms.length > 0 ? (
                          offlineEntry.antonyms.map((ant) => (
                            <button
                              key={ant}
                              type="button"
                              onClick={() => setActiveTerm(ant)}
                              className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100"
                            >
                              {ant}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">None listed</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. Analogy / Double-Blank Pair Card */}
              {offlineEntry?.kind === 'pair' && (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Tap either word below to inspect its full offline definition:
                  </div>
                  {renderPairSubLookup(offlineEntry.left)}
                  {renderPairSubLookup(offlineEntry.right)}
                </div>
              )}

              {/* 6b. Multi-word Distractor Phrase Breakdown (with clickable word chips) */}
              {offlineEntry?.kind === 'phrase_breakdown' && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    Phrase Meaning Breakdown
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {offlineEntry.summary}
                  </p>
                  {offlineEntry.tokens.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Key Words in This Option (Tap Any to Study):
                      </div>
                      <div className="space-y-1.5">
                        {offlineEntry.tokens.map((tok) => (
                          <button
                            key={tok.token}
                            type="button"
                            onClick={() => setActiveTerm(tok.token)}
                            className="w-full text-left rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 px-3 py-2 text-xs transition"
                          >
                            <strong className="text-slate-900 dark:text-slate-100">{tok.token}</strong>
                            <span className="text-slate-500 dark:text-slate-400 ml-1.5">
                              ({tok.pos}) &mdash; {tok.shortMeaning}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 7. Connected Cross-References in 1,583-Word DB */}
              {(relatedCrossRefs.asSyn.length > 0 || relatedCrossRefs.asAnt.length > 0) && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Meaning via Connected Words in Your 1,583-Word Collection</span>
                  </div>

                  {relatedCrossRefs.asSyn.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 block">
                        Appears as a Synonym of:
                      </span>
                      <div className="space-y-1.5">
                        {relatedCrossRefs.asSyn.map((rw) => (
                          <button
                            key={rw.id}
                            type="button"
                            onClick={() => setActiveTerm(rw.w)}
                            className="w-full text-left rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 px-3 py-2 text-xs transition"
                          >
                            <strong className="text-slate-900 dark:text-slate-100">{rw.w}</strong>
                            <span className="text-slate-500 dark:text-slate-400 ml-1.5">
                              ({rw.p}) &mdash; {rw.s}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedCrossRefs.asAnt.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 block">
                        Appears as an Antonym of:
                      </span>
                      <div className="space-y-1.5">
                        {relatedCrossRefs.asAnt.map((rw) => (
                          <button
                            key={rw.id}
                            type="button"
                            onClick={() => setActiveTerm(rw.w)}
                            className="w-full text-left rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 px-3 py-2 text-xs transition"
                          >
                            <strong className="text-slate-900 dark:text-slate-100">{rw.w}</strong>
                            <span className="text-slate-500 dark:text-slate-400 ml-1.5">
                              ({rw.p}) &mdash; {rw.s}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Fallback definition when user tapped a distractor meaning sentence or unmatched phrase */}
              {!offlineEntry && relatedCrossRefs.asSyn.length === 0 && relatedCrossRefs.asAnt.length === 0 && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-300">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>Word / Option Definition</span>
                  </div>
                  <p>
                    {!isDrilledIn && matchedDistractor?.englishMeaning
                      ? matchedDistractor.englishMeaning
                      : !isDrilledIn && isCorrectOption === true && explanationDetail?.englishMeaning
                      ? explanationDetail.englishMeaning
                      : isCorrectOption === false
                      ? `"${cleanTerm}" is an incorrect distractor choice in this question rather than the tested target answer.`
                      : `"${cleanTerm}" matches the tested expression in this question.`}
                  </p>
                  {!isDrilledIn && isCorrectOption === true && explanationDetail?.exampleSentence && (
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <ExampleSentenceBlock
                        word={cleanTerm}
                        example={explanationDetail.exampleSentence}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Unified Synonyms & Antonyms Grid for Offline/Connected Options (when not already shown by extra_word or preposition) */}
              {offlineEntry?.kind !== 'extra_word' &&
                offlineEntry?.kind !== 'preposition' &&
                offlineEntry?.kind !== 'pair' && (() => {
                  const fallbackSyns = Array.from(
                    new Set([
                      ...relatedCrossRefs.asSyn.map((rw) => rw.w),
                      ...(offlineEntry?.kind === 'spelling_trap' && offlineEntry.matchedWord
                        ? offlineEntry.matchedWord.sy
                        : []),
                      ...(!isDrilledIn && isCorrectOption === true && explanationDetail?.synonyms
                        ? explanationDetail.synonyms
                        : []),
                    ])
                  );
                  const fallbackAnts = Array.from(
                    new Set([
                      ...relatedCrossRefs.asAnt.map((rw) => rw.w),
                      ...(offlineEntry?.kind === 'spelling_trap' && offlineEntry.matchedWord
                        ? offlineEntry.matchedWord.an
                        : []),
                      ...(!isDrilledIn && isCorrectOption === true && explanationDetail?.antonyms
                        ? explanationDetail.antonyms
                        : []),
                    ])
                  );
                  return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                          Synonyms
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {fallbackSyns.length > 0 ? (
                            fallbackSyns.map((syn) => (
                              <button
                                key={syn}
                                type="button"
                                onClick={() => setActiveTerm(syn)}
                                className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                              >
                                {syn}
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">None listed</span>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1.5">
                          Antonyms
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {fallbackAnts.length > 0 ? (
                            fallbackAnts.map((ant) => (
                              <button
                                key={ant}
                                type="button"
                                onClick={() => setActiveTerm(ant)}
                                className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100"
                              >
                                {ant}
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">None listed</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}
            </div>
          )}

          {/* Bottom Back Button */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
