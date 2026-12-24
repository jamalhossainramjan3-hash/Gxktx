import React, { useEffect, useState } from 'react';
import { ChevronRight, Gamepad2, Sparkles, Timer } from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import { generatePracticeQuestions } from '../data/questionEngine';
import { soundService } from '../services/soundService';
import { PracticeQuestion, VocabWord } from '../types';

export const WordGamesView: React.FC = () => {
  const { words, recordQuestionOutcome } = useVocab();
  const [activeGame, setActiveGame] = useState<'blitz' | 'anagram' | 'synonym_rush'>('blitz');

  // 1. Odd Word 30s Blitz
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzTimeLeft, setBlitzTimeLeft] = useState(30);
  const [isBlitzActive, setIsBlitzActive] = useState(false);
  const [isBlitzOver, setIsBlitzOver] = useState(false);
  const [currentBlitzQ, setCurrentBlitzQ] = useState<PracticeQuestion | null>(null);
  const [blitzHighScore, setBlitzHighScore] = useState(0);

  // 2. Jumbled Letters Anagram
  const [anagramWord, setAnagramWord] = useState<VocabWord | null>(null);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [userGuess, setUserGuess] = useState<string[]>([]);
  const [anagramSolved, setAnagramSolved] = useState(0);

  // 3. Synonym Rush
  const [synScore, setSynScore] = useState(0);
  const [synQ, setSynQ] = useState<PracticeQuestion | null>(null);
  const [synFeedback, setSynFeedback] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('mentor_vocab_blitz_highscore');
    if (saved) setBlitzHighScore(Number(saved) || 0);
  }, []);

  const loadNextBlitzQuestion = () => {
    const generated = generatePracticeQuestions({
      sourceWords: words,
      allWords: words,
      categories: ['find_odd_word'],
      difficulty: 'medium',
      count: 1,
    });
    setCurrentBlitzQ(generated[0] || null);
  };

  const startBlitz = () => {
    soundService.playClick();
    setBlitzScore(0);
    setBlitzStreak(0);
    setBlitzTimeLeft(30);
    setIsBlitzActive(true);
    setIsBlitzOver(false);
    loadNextBlitzQuestion();
  };

  useEffect(() => {
    if (!isBlitzActive || isBlitzOver) return;
    const id = window.setInterval(() => {
      setBlitzTimeLeft((prev) => {
        if (prev <= 1) {
          setIsBlitzActive(false);
          setIsBlitzOver(true);
          soundService.playVictory();
          return 0;
        }
        if (prev <= 5) soundService.playTick();
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isBlitzActive, isBlitzOver]);

  const handleBlitzPick = (idx: number) => {
    if (!currentBlitzQ) return;
    const isCorrect = idx === currentBlitzQ.correctIndex;
    recordQuestionOutcome({
      wordId: currentBlitzQ.wordId,
      category: 'find_odd_word',
      isCorrect,
      mode: 'practice',
    });

    if (isCorrect) {
      soundService.playCorrect();
      const nextScore = blitzScore + 100 + blitzStreak * 25;
      setBlitzScore(nextScore);
      setBlitzStreak((s) => s + 1);
      if (nextScore > blitzHighScore) {
        setBlitzHighScore(nextScore);
        localStorage.setItem('mentor_vocab_blitz_highscore', String(nextScore));
      }
    } else {
      soundService.playIncorrect();
      setBlitzStreak(0);
    }
    loadNextBlitzQuestion();
  };

  const startNewAnagram = () => {
    const candidates = words.filter((w) => !w.w.includes(' ') && w.w.length >= 5 && w.w.length <= 12);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || words[0];
    setAnagramWord(chosen);
    const chars = chosen.w.toUpperCase().split('');
    let mixed = [...chars].sort(() => Math.random() - 0.5);
    if (mixed.join('') === chosen.w.toUpperCase() && chars.length > 2) {
      mixed = [...chars].reverse();
    }
    setScrambledLetters(mixed);
    setUserGuess([]);
  };

  useEffect(() => {
    if (activeGame === 'anagram' && !anagramWord && words.length > 0) {
      startNewAnagram();
    }
  }, [activeGame, anagramWord, words.length]);

  const handlePickTile = (idx: number) => {
    soundService.playClick();
    const ch = scrambledLetters[idx];
    const nextScrambled = [...scrambledLetters];
    nextScrambled.splice(idx, 1);
    const nextGuess = [...userGuess, ch];
    setScrambledLetters(nextScrambled);
    setUserGuess(nextGuess);

    if (nextScrambled.length === 0 && anagramWord) {
      if (nextGuess.join('') === anagramWord.w.toUpperCase()) {
        soundService.playCorrect();
        setAnagramSolved((c) => c + 1);
        window.setTimeout(startNewAnagram, 750);
      } else {
        soundService.playIncorrect();
      }
    }
  };

  const handleUndoTile = (idx: number) => {
    soundService.playClick();
    const ch = userGuess[idx];
    const nextGuess = [...userGuess];
    nextGuess.splice(idx, 1);
    setUserGuess(nextGuess);
    setScrambledLetters((prev) => [...prev, ch]);
  };

  const loadNextSynQuestion = () => {
    const generated = generatePracticeQuestions({
      sourceWords: words,
      allWords: words,
      categories: ['synonym'],
      difficulty: 'medium',
      count: 1,
    });
    setSynQ(generated[0] || null);
    setSynFeedback(null);
  };

  useEffect(() => {
    if (activeGame === 'synonym_rush' && !synQ && words.length > 0) {
      loadNextSynQuestion();
    }
  }, [activeGame, synQ, words.length]);

  const handleSynPick = (idx: number) => {
    if (!synQ || synFeedback) return;
    const isCorrect = idx === synQ.correctIndex;
    recordQuestionOutcome({
      wordId: synQ.wordId,
      category: 'synonym',
      isCorrect,
      mode: 'practice',
    });

    if (isCorrect) {
      soundService.playCorrect();
      setSynScore((s) => s + 100);
      setSynFeedback(`Correct! ${synQ.explanation}`);
    } else {
      soundService.playIncorrect();
      setSynFeedback(`Incorrect. ${synQ.explanation}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Gamepad2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Vocabulary Speed Drills
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive exercises built strictly from your English collection
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'blitz', label: 'Odd Word Blitz' },
              { id: 'anagram', label: 'Jumbled Letters' },
              { id: 'synonym_rush', label: 'Synonym Rush' },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGame(g.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeGame === g.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </section>

      {activeGame === 'blitz' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              30-Second Odd Word Challenge
            </span>
            <div className="flex items-center gap-3 font-mono">
              <span className="text-slate-500">Best: {blitzHighScore}</span>
              {isBlitzActive && (
                <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400">
                  <Timer className="w-3.5 h-3.5" /> {blitzTimeLeft}s
                </span>
              )}
            </div>
          </div>

          {!isBlitzActive && !isBlitzOver && (
            <div className="py-8 text-center space-y-3 max-w-sm mx-auto">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Spot the single word whose meaning differs from the other three before time expires.
              </p>
              <button
                type="button"
                onClick={startBlitz}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                Start 30s Blitz
              </button>
            </div>
          )}

          {isBlitzActive && currentBlitzQ && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>
                  Score: <strong className="text-indigo-600 dark:text-indigo-400">{blitzScore}</strong>
                </span>
                {blitzStreak > 1 && <span className="text-amber-600 font-bold">{blitzStreak}x Streak</span>}
              </div>

              <p className="text-sm font-semibold text-center text-slate-800 dark:text-slate-200">
                {currentBlitzQ.prompt}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentBlitzQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleBlitzPick(idx)}
                    className="min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 px-4 py-2.5 text-left text-sm font-bold text-slate-900 dark:text-slate-100 transition"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isBlitzOver && (
            <div className="py-6 text-center space-y-3 max-w-xs mx-auto">
              <div className="text-sm font-semibold text-slate-500">Final Score</div>
              <div className="text-3xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
                {blitzScore}
              </div>
              <button
                type="button"
                onClick={startBlitz}
                className="w-full min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                Play Again
              </button>
            </div>
          )}
        </section>
      )}

      {activeGame === 'anagram' && anagramWord && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Unscramble the Vocabulary Word
            </span>
            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
              Solved: {anagramSolved}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-center space-y-1">
            <div className="text-xs text-slate-500">
              Group {anagramWord.d} &middot; {anagramWord.p}
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
              &ldquo;{anagramWord.m || anagramWord.s}&rdquo;
            </p>
          </div>

          <div className="min-h-[52px] p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-1.5 flex-wrap">
            {userGuess.length === 0 ? (
              <span className="text-xs text-slate-400">Tap letter tiles below to assemble...</span>
            ) : (
              userGuess.map((ch, idx) => (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  onClick={() => handleUndoTile(idx)}
                  className="w-9 h-10 rounded-lg border border-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-200 font-mono font-bold text-sm"
                >
                  {ch}
                </button>
              ))
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap py-2">
            {scrambledLetters.map((ch, idx) => (
              <button
                key={`${ch}-${idx}`}
                type="button"
                onClick={() => handlePickTile(idx)}
                className="w-9 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-indigo-400 text-slate-900 dark:text-slate-100 font-mono font-bold text-sm"
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => {
                setUserGuess([]);
                setScrambledLetters(anagramWord.w.toUpperCase().split(''));
              }}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              Reset Tiles
            </button>
            <button
              type="button"
              onClick={startNewAnagram}
              className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400"
            >
              <span>Skip Word</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      )}

      {activeGame === 'synonym_rush' && synQ && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-200">Synonym Rush</span>
            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
              Score: {synScore}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-center space-y-1">
            <div className="text-xs text-slate-500">{synQ.prompt}</div>
            {synQ.targetWord && (
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {synQ.targetWord}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {synQ.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={Boolean(synFeedback)}
                onClick={() => handleSynPick(idx)}
                className="min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 px-4 py-2.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between disabled:opacity-60"
              >
                <span>{opt}</span>
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 opacity-70" />
              </button>
            ))}
          </div>

          {synFeedback && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-indigo-200 dark:border-indigo-800 p-3 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between gap-3">
              <span>{synFeedback}</span>
              <button
                type="button"
                onClick={loadNextSynQuestion}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold whitespace-nowrap shrink-0"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
