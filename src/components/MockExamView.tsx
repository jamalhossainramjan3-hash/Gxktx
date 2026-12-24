import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  History,
  Layers,
  LayoutGrid,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import {
  applyRevisionContextRule,
  buildQuestionDefectKey,
  generatePracticeQuestions,
  resolveReviewExplanationDetail,
} from '../data/questionEngine';
import {
  computeVocabAnalytics,
  CUSTOM_SECTION_LABELS,
  resolveCustomSectionsPool,
} from '../services/analyticsService';
import { soundService } from '../services/soundService';
import {
  CustomExamSelection,
  CustomSectionId,
  DEFAULT_PRACTICE_CATEGORIES,
  DifficultyLevel,
  MissedQuestionRecord,
  MockExamAttempt,
  MockExamConfig,
  MockReviewItem,
  PRACTICE_CATEGORIES,
  PracticeCategory,
  PracticeQuestion,
  VocabWord,
} from '../types';
import { OptionInspectContext, OptionWordModal } from './OptionWordModal';
import { QuestionExplanationCard } from './QuestionExplanationCard';
import { WordStudyModal } from './WordStudyModal';

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const CUSTOM_REVISION_SECTIONS: CustomSectionId[] = [
  'weak',
  'due',
  'overdue',
  'box_1',
  'box_2',
  'box_3',
  'box_4',
  'box_5',
  'mastered',
  'learning',
  'incorrect',
  'bookmarked',
];

export const MockExamView: React.FC = () => {
  const {
    words,
    wordById,
    groups,
    currentDailyGroup,
    state,
    mockPreset,
    clearMockPreset,
    getProgress,
    recordQuestionOutcome,
    saveMockExamAttempt,
    reportDefectiveQuestion,
    activeMockAttemptId,
    setActiveMockAttemptId,
    openWordDetail,
    askConfirm,
    showNotice,
    setResumePoint,
    goBack,
  } = useVocab();

  const [tab, setTab] = useState<'new' | 'custom' | 'wrong' | 'history'>(
    mockPreset?.initialTab || 'new'
  );
  const directLaunchRef = useRef<boolean>(false);
  const resultOriginRef = useRef<'setup' | 'history' | 'external'>(
    activeMockAttemptId ? 'external' : 'setup'
  );
  const [learningOption, setLearningOption] = useState<OptionInspectContext | null>(null);
  const [studyingWordId, setStudyingWordId] = useState<string | null>(null);

  const maxGroup = groups.length > 0 ? groups[groups.length - 1] : 106;

  // Exam builder settings
  const [title, setTitle] = useState('Full Competitive Mock Test');
  const [questionCount, setQuestionCount] = useState<number>(state.settings.defaultMockCount);
  const [questionCountInput, setQuestionCountInput] = useState<string>(
    String(state.settings.defaultMockCount)
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(
    state.settings.defaultMockDurationMinutes
  );
  const [durationInput, setDurationInput] = useState<string>(
    String(state.settings.defaultMockDurationMinutes)
  );
  const [positiveMark, setPositiveMark] = useState<number>(state.settings.positiveMark);
  const [negativeMark, setNegativeMark] = useState<number>(state.settings.negativeMark);
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'mixed'>('mixed');
  const [sourceScope, setSourceScope] = useState<'range' | 'all' | 'weak' | 'bookmarked' | 'custom'>('range');
  const [fromDay, setFromDay] = useState<number>(1);
  const [toDay, setToDay] = useState<number>(currentDailyGroup);
  const [selectedCategories, setSelectedCategories] = useState<PracticeCategory[]>(
    DEFAULT_PRACTICE_CATEGORIES
  );

  // Custom Section Exam builder state
  const [customTitle, setCustomTitle] = useState('Custom Section Exam');
  const [customSelection, setCustomSelection] = useState<CustomExamSelection>({
    selectedDays: [],
    selectedSections: ['weak', 'due'],
    useAllWords: false,
    timed: true,
  });
  const [customCountInput, setCustomCountInput] = useState<string>('25');
  const [customDurationInput, setCustomDurationInput] = useState<string>('20');

  // Live exam runtime state
  const [liveQuestions, setLiveQuestions] = useState<PracticeQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [markedSet, setMarkedSet] = useState<Set<number>>(new Set());
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Background-safe timestamp tracking
  const [isUntimedLive, setIsUntimedLive] = useState<boolean>(false);
  const [startTimestamp, setStartTimestamp] = useState<number>(0);
  const [endTimestamp, setEndTimestamp] = useState<number>(0);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [activeSelectedSections, setActiveSelectedSections] = useState<string[]>([]);
  const [activeRetakeConfig, setActiveRetakeConfig] = useState<MockExamConfig | undefined>(undefined);
  const autoSubmittedRef = useRef(false);

  // Completed / Viewing past attempt (persisted via VocabContext so Study Word -> Back returns here)
  const viewingAttempt = useMemo(
    () => state.examHistory.find((a) => a.id === activeMockAttemptId) || null,
    [state.examHistory, activeMockAttemptId]
  );
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered' | 'marked'>('all');
  const [activeExamTitleOverride, setActiveExamTitleOverride] = useState<string | null>(null);
  const [wrongExamCountInput, setWrongExamCountInput] = useState<string>('25');
  const [wrongExamDurationInput, setWrongExamDurationInput] = useState<string>('15');

  const analytics = useMemo(
    () => computeVocabAnalytics(words, state, groups, currentDailyGroup),
    [words, state, groups, currentDailyGroup]
  );

  const customResolved = useMemo(
    () => resolveCustomSectionsPool(words, state, customSelection),
    [words, state, customSelection]
  );

  const sectionCounts: Record<CustomSectionId, number> = useMemo(
    () => ({
      weak: analytics.weakWords.length,
      due: analytics.dueWords.length,
      overdue: analytics.overdueWords.length,
      box_1: analytics.leitnerBoxes[1],
      box_2: analytics.leitnerBoxes[2],
      box_3: analytics.leitnerBoxes[3],
      box_4: analytics.leitnerBoxes[4],
      box_5: analytics.leitnerBoxes[5],
      mastered: analytics.masteredWords,
      learning: analytics.learningWords,
      incorrect: analytics.incorrectWords.length,
      bookmarked: analytics.bookmarkedWordsCount,
    }),
    [analytics]
  );

  const rangeMin = Math.min(fromDay, toDay);
  const rangeMax = Math.max(fromDay, toDay);

  // Persistent Wrong Answers pool (wrong words + missed questions not yet mastered 3x in a row)
  const wrongWordsList = useMemo(() => analytics.weakWords, [analytics.weakWords]);

  const defectiveSet = useMemo(
    () => new Set(state.defectiveQuestionKeys || []),
    [state.defectiveQuestionKeys]
  );

  const missedQuestionList = useMemo<MissedQuestionRecord[]>(() => {
    return Object.values(state.missedQuestions || {})
      .filter((m) => !defectiveSet.has(buildQuestionDefectKey(m)))
      .sort((a, b) => {
        if ((a.consecutiveCorrect || 0) !== (b.consecutiveCorrect || 0)) {
          return (a.consecutiveCorrect || 0) - (b.consecutiveCorrect || 0);
        }
        if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
        return b.lastWrongAt.localeCompare(a.lastWrongAt);
      });
  }, [state.missedQuestions, defectiveSet]);

  const wrongQueueCount = useMemo(() => {
    const coveredWordIds = new Set(
      missedQuestionList.map((m) => m.wordId).filter((id): id is string => Boolean(id))
    );
    const extraWords = wrongWordsList.filter((w) => !coveredWordIds.has(w.id)).length;
    return missedQuestionList.length + extraWords;
  }, [missedQuestionList, wrongWordsList]);

  const scopedWords = useMemo(() => {
    if (sourceScope === 'range') {
      return words.filter((w) => w.d >= rangeMin && w.d <= rangeMax);
    }
    if (sourceScope === 'weak') {
      return wrongWordsList;
    }
    if (sourceScope === 'bookmarked') {
      return analytics.bookmarkedWordsList;
    }
    if (sourceScope === 'custom') {
      return customResolved.pool;
    }
    return words;
  }, [sourceScope, rangeMin, rangeMax, words, analytics.bookmarkedWordsList, wrongWordsList, customResolved.pool]);

  const finalizeAndSubmit = useCallback(
    (isAutoTimeout: boolean) => {
      if (!liveQuestions) return;

      const now = Date.now();
      const leftSec = isUntimedLive
        ? 0
        : isAutoTimeout
        ? 0
        : Math.max(0, Math.ceil((endTimestamp - now) / 1000));
      const consumedSec = isUntimedLive
        ? Math.max(1, Math.round((now - startTimestamp) / 1000))
        : Math.max(1, totalDurationSeconds - leftSec);

      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;

      const reviews: MockReviewItem[] = liveQuestions.map((q, idx) => {
        const selected = answers[idx] ?? null;
        const isCorrect = selected !== null && selected === q.correctIndex;
        if (selected === null) {
          unansweredCount++;
        } else if (isCorrect) {
          correctCount++;
          recordQuestionOutcome({
            wordId: q.wordId,
            category: q.category,
            isCorrect: true,
            mode: 'mock',
            question: q,
          });
        } else {
          incorrectCount++;
          recordQuestionOutcome({
            wordId: q.wordId,
            category: q.category,
            isCorrect: false,
            mode: 'mock',
            question: q,
          });
        }

        return {
          questionId: q.id,
          wordId: q.wordId,
          targetWord: q.targetWord,
          category: q.category,
          passageGroupId: q.passageGroupId,
          passageOrder: q.passageOrder,
          passageTitle: q.passageTitle,
          passageText: q.passageText,
          questionFormat: q.questionFormat,
          prompt: q.prompt,
          contextSentence: q.contextSentence,
          options: q.options,
          selectedIndex: selected,
          correctIndex: q.correctIndex,
          isCorrect,
          isMarkedForReview: markedSet.has(idx),
          explanation: q.explanation,
          explanationDetail: q.explanationDetail,
        };
      });

      const rawMarks = correctCount * positiveMark - incorrectCount * negativeMark;
      const totalMarks = Math.round(rawMarks * 100) / 100;
      const maxMarks = liveQuestions.length * positiveMark;
      const attempted = correctCount + incorrectCount;
      const accuracyPercent =
        attempted > 0 ? Math.round((correctCount / attempted) * 10000) / 100 : 0;

      const defaultTitle =
        activeSelectedSections.length > 0
          ? `Custom Exam · ${activeSelectedSections.slice(0, 3).join(', ')}${
              activeSelectedSections.length > 3 ? ` +${activeSelectedSections.length - 3}` : ''
            }`
          : sourceScope === 'range'
          ? `Mock Test · Days ${rangeMin}–${rangeMax}`
          : 'Mock Examination';

      const attempt: MockExamAttempt = {
        id: `mock-${Date.now()}`,
        title:
          activeExamTitleOverride ||
          (title.trim() === 'Full Competitive Mock Test' && sourceScope === 'range'
            ? defaultTitle
            : title.trim() || defaultTitle),
        completedAt: new Date().toISOString(),
        totalQuestions: liveQuestions.length,
        correctCount,
        incorrectCount,
        unansweredCount,
        positiveMark,
        negativeMark,
        totalMarks,
        maxMarks,
        accuracyPercent,
        durationSeconds: isUntimedLive ? consumedSec : totalDurationSeconds,
        timeConsumedSeconds: consumedSec,
        timeRemainingSeconds: leftSec,
        reviews,
        selectedSections:
          activeSelectedSections.length > 0 ? activeSelectedSections : undefined,
        untimed: isUntimedLive,
        retakeConfig: activeRetakeConfig,
      };

      saveMockExamAttempt(attempt);
      soundService.playVictory();
      resultOriginRef.current = directLaunchRef.current ? 'external' : 'setup';
      setLiveQuestions(null);
      setActiveExamTitleOverride(null);
      setActiveSelectedSections([]);
      setActiveRetakeConfig(undefined);
      setActiveMockAttemptId(attempt.id);
      setReviewFilter('all');
    },
    [
      liveQuestions,
      isUntimedLive,
      startTimestamp,
      endTimestamp,
      totalDurationSeconds,
      answers,
      markedSet,
      positiveMark,
      negativeMark,
      title,
      activeExamTitleOverride,
      activeSelectedSections,
      activeRetakeConfig,
      sourceScope,
      rangeMin,
      rangeMax,
      recordQuestionOutcome,
      saveMockExamAttempt,
      setActiveMockAttemptId,
    ]
  );

  // Scroll straight to Question #1 when exam results open, or top of page when a new live exam starts
  useEffect(() => {
    if (!viewingAttempt?.id && !liveQuestions) return;

    const alignScroll = () => {
      if (viewingAttempt?.id && !liveQuestions) {
        const q1El = document.getElementById('mock-review-q-0');
        if (q1El) {
          q1El.scrollIntoView({ behavior: 'auto', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    const raf = window.requestAnimationFrame(alignScroll);
    const timer = window.setTimeout(alignScroll, 70);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [viewingAttempt?.id, liveQuestions]);

  const finalizeAndSubmitRef = useRef(finalizeAndSubmit);
  finalizeAndSubmitRef.current = finalizeAndSubmit;

  // Real-time background-safe countdown/stopwatch effect using absolute timestamps
  useEffect(() => {
    if (!liveQuestions) return;

    const tick = () => {
      const now = Date.now();
      if (isUntimedLive) {
        setElapsedSeconds(Math.max(0, Math.floor((now - startTimestamp) / 1000)));
        return;
      }
      if (endTimestamp <= 0) return;
      const secs = Math.max(0, Math.ceil((endTimestamp - now) / 1000));
      setRemainingSeconds(secs);
      if (secs <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        finalizeAndSubmitRef.current(true);
      }
    };

    tick();
    const id = window.setInterval(tick, 500);
    const onVisChange = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [liveQuestions, endTimestamp, isUntimedLive, startTimestamp]);

  const launchExamFromConfig = useCallback(
    async (cfg: MockExamConfig) => {
      let pool: VocabWord[] = words;
      let sectionLabels: string[] = [];

      if (cfg.sourceScope === 'custom' && cfg.customSelection) {
        const resolved = resolveCustomSectionsPool(words, state, cfg.customSelection);
        pool = resolved.pool;
        sectionLabels = resolved.sectionLabels;
      } else if (cfg.sourceScope === 'range' && cfg.fromDay !== undefined && cfg.toDay !== undefined) {
        const rMin = Math.min(cfg.fromDay, cfg.toDay);
        const rMax = Math.max(cfg.fromDay, cfg.toDay);
        pool = words.filter((w) => w.d >= rMin && w.d <= rMax);
        sectionLabels = [`Days ${rMin}–${rMax}`];
      } else if (cfg.sourceScope === 'weak') {
        pool = analytics.weakWords;
        sectionLabels = ['Weak Words'];
      } else if (cfg.sourceScope === 'bookmarked') {
        pool = analytics.bookmarkedWordsList;
        sectionLabels = ['Bookmarked'];
      } else {
        sectionLabels = ['All Words'];
      }

      if (pool.length === 0) {
        await showNotice(
          'No Words in Selection',
          'Your selected sections currently have 0 matching words. Select at least one Day or Revision Section with words.'
        );
        return;
      }

      const targetCount = cfg.customSelection?.useAllWords
        ? Math.min(300, pool.length)
        : Math.min(300, Math.max(1, cfg.questionCount));

      const priorityInScope = pool.filter((w) => {
        const p = getProgress(w.id);
        return p.status !== 'mastered' && p.practiceIncorrect + p.mockIncorrect > 0;
      });

      const revisionDays =
        cfg.sourceScope === 'range' && cfg.fromDay !== undefined && cfg.toDay !== undefined
          ? Math.abs(cfg.toDay - cfg.fromDay) + 1
          : Math.max(1, new Set(pool.map((w) => w.d)).size);

      const effectiveCategories =
        cfg.categories.length > 0 ? cfg.categories : DEFAULT_PRACTICE_CATEGORIES;

      const generated = generatePracticeQuestions({
        sourceWords: pool,
        allWords: words,
        categories: effectiveCategories,
        difficulty: cfg.difficulty,
        count: targetCount,
        priorityWords: priorityInScope,
        progressMap: state.progressMap,
        allowWordRepeat: false,
        revisionDays,
        defectiveKeys: state.defectiveQuestionKeys,
        strictScoped: cfg.sourceScope === 'custom' || cfg.sourceScope === 'weak' || cfg.sourceScope === 'bookmarked',
      });

      if (generated.length === 0) {
        await showNotice(
          'Cannot Start Exam',
          'No questions could be generated from your selected scope and categories. Try enabling more word categories.'
        );
        return;
      }

      const untimed = cfg.customSelection ? !cfg.customSelection.timed : false;
      const totalSec = untimed ? 0 : Math.max(60, cfg.durationMinutes * 60);
      const nowMs = Date.now();

      autoSubmittedRef.current = false;
      setPositiveMark(cfg.positiveMark);
      setNegativeMark(cfg.negativeMark);
      setIsUntimedLive(untimed);
      setStartTimestamp(nowMs);
      setTotalDurationSeconds(totalSec);
      setEndTimestamp(untimed ? 0 : nowMs + totalSec * 1000);
      setRemainingSeconds(totalSec);
      setElapsedSeconds(0);
      setActiveExamTitleOverride(cfg.title);
      setActiveSelectedSections(sectionLabels);
      setActiveRetakeConfig(cfg);
      setAnswers({});
      setMarkedSet(new Set());
      setPaletteOpen(false);
      setActiveMockAttemptId(null);
      setLiveQuestions(generated);
      setResumePoint({
        view: 'mock_exam',
        label: cfg.title || 'Mock Exam',
        updatedAt: new Date().toISOString(),
      });
    },
    [
      words,
      state,
      analytics.weakWords,
      analytics.bookmarkedWordsList,
      getProgress,
      showNotice,
      setActiveMockAttemptId,
      setResumePoint,
    ]
  );

  // Handle incoming mockPreset from Weak Words, Progress, or Retake
  useEffect(() => {
    if (!mockPreset) return;
    if (mockPreset.initialTab) setTab(mockPreset.initialTab);
    if (mockPreset.title) {
      setCustomTitle(mockPreset.title);
      setTitle(mockPreset.title);
    }
    if (mockPreset.customSelection) {
      setCustomSelection(mockPreset.customSelection);
      setSourceScope('custom');
      setTab('custom');
    } else if (mockPreset.sourceScope) {
      setSourceScope(mockPreset.sourceScope === 'custom' ? 'custom' : mockPreset.sourceScope);
    }
    if (mockPreset.categories) setSelectedCategories(mockPreset.categories);
    if (mockPreset.difficulty) setDifficulty(mockPreset.difficulty);
    if (mockPreset.questionCount) {
      setQuestionCount(mockPreset.questionCount);
      setQuestionCountInput(String(mockPreset.questionCount));
      setCustomCountInput(String(mockPreset.questionCount));
    }
    if (mockPreset.durationMinutes) {
      setDurationMinutes(mockPreset.durationMinutes);
      setDurationInput(String(mockPreset.durationMinutes));
      setCustomDurationInput(String(mockPreset.durationMinutes));
    }
    if (mockPreset.autoStart) {
      directLaunchRef.current = true;
      const cfg: MockExamConfig = {
        title: mockPreset.title || 'Retake Examination',
        questionCount: mockPreset.questionCount || 25,
        durationMinutes: mockPreset.durationMinutes || 20,
        positiveMark: mockPreset.positiveMark ?? state.settings.positiveMark,
        negativeMark: mockPreset.negativeMark ?? state.settings.negativeMark,
        categories: mockPreset.categories || DEFAULT_PRACTICE_CATEGORIES,
        difficulty: mockPreset.difficulty || 'mixed',
        sourceScope: mockPreset.sourceScope || 'custom',
        customSelection: mockPreset.customSelection,
      };
      void launchExamFromConfig(cfg);
    }
    clearMockPreset();
  }, [mockPreset, clearMockPreset, launchExamFromConfig, state.settings.positiveMark, state.settings.negativeMark]);

  const startMockExam = async () => {
    directLaunchRef.current = false;
    const parsedCount = Number(questionCountInput);
    const effectiveCount = Number.isFinite(parsedCount)
      ? Math.min(100, Math.max(5, Math.round(parsedCount)))
      : questionCount;
    const parsedDuration = Number(durationInput);
    const effectiveDuration = Number.isFinite(parsedDuration)
      ? Math.min(180, Math.max(1, Math.round(parsedDuration)))
      : durationMinutes;

    setQuestionCount(effectiveCount);
    setQuestionCountInput(String(effectiveCount));
    setDurationMinutes(effectiveDuration);
    setDurationInput(String(effectiveDuration));

    const resolvedTitle =
      title.trim() === 'Full Competitive Mock Test' && sourceScope === 'range'
        ? `Mock Test · Days ${rangeMin}–${rangeMax}`
        : title.trim() || 'Mock Examination';

    await launchExamFromConfig({
      title: resolvedTitle,
      questionCount: effectiveCount,
      durationMinutes: effectiveDuration,
      positiveMark,
      negativeMark,
      categories: selectedCategories.length > 0 ? selectedCategories : DEFAULT_PRACTICE_CATEGORIES,
      difficulty,
      sourceScope,
      fromDay: sourceScope === 'range' ? rangeMin : undefined,
      toDay: sourceScope === 'range' ? rangeMax : undefined,
    });
  };

  const startCustomSectionExam = async () => {
    directLaunchRef.current = false;
    if (customSelection.selectedDays.length === 0 && customSelection.selectedSections.length === 0) {
      await showNotice(
        'Select at Least One Section',
        'Pick one or more Days or Revision Sections (such as Weak Words, Due Now, or Box 1–5) to build your custom exam.'
      );
      return;
    }

    const parsedCount = Number(customCountInput);
    const effectiveCount = customSelection.useAllWords
      ? Math.max(1, customResolved.pool.length)
      : Number.isFinite(parsedCount)
      ? Math.min(300, Math.max(1, Math.round(parsedCount)))
      : Math.min(25, Math.max(1, customResolved.pool.length));

    const parsedDuration = Number(customDurationInput);
    const effectiveDuration = Number.isFinite(parsedDuration)
      ? Math.min(240, Math.max(1, Math.round(parsedDuration)))
      : 20;

    const baseTitle =
      customTitle.trim() ||
      `Custom Exam (${customResolved.sectionLabels.slice(0, 2).join(' + ')})`;

    await launchExamFromConfig({
      title: baseTitle,
      questionCount: effectiveCount,
      durationMinutes: effectiveDuration,
      positiveMark,
      negativeMark,
      categories: selectedCategories.length > 0 ? selectedCategories : DEFAULT_PRACTICE_CATEGORIES,
      difficulty,
      sourceScope: 'custom',
      customSelection,
    });
  };

  const startWrongAnswersExam = async () => {
    directLaunchRef.current = false;
    if (wrongQueueCount === 0) {
      await showNotice(
        'No Wrong Answers Yet',
        'You do not have any tracked wrong answers right now. Wrong answers from Practice or Mock Exams will appear here until you answer them right 3 times in a row.'
      );
      return;
    }

    const parsedCount =
      wrongExamCountInput.trim().toLowerCase() === 'all'
        ? Math.max(wrongQueueCount, 1)
        : Number(wrongExamCountInput);
    const targetCount = Number.isFinite(parsedCount)
      ? Math.min(100, Math.max(1, Math.round(parsedCount)))
      : Math.min(25, Math.max(1, wrongQueueCount));

    const parsedDur = Number(wrongExamDurationInput);
    const effectiveDuration = Number.isFinite(parsedDur)
      ? Math.min(180, Math.max(1, Math.round(parsedDur)))
      : 15;

    const examQuestions: PracticeQuestion[] = [];
    const seenPrompts = new Set<string>();

    const wrongDaysSet = new Set<number>();
    wrongWordsList.forEach((w) => wrongDaysSet.add(w.d));
    missedQuestionList.forEach((m) => {
      const w = m.wordId ? wordById.get(m.wordId) : undefined;
      if (w) wrongDaysSet.add(w.d);
    });
    const wrongRevisionDays = Math.max(1, wrongDaysSet.size);

    const wrongCats =
      selectedCategories.length > 0 ? selectedCategories : DEFAULT_PRACTICE_CATEGORIES;

    // 1. Prioritize exact previously missed records (grammar, RC, confusables, idioms, vocab) up to ~60% of targetCount,
    // shuffling options while preserving passage context so graduation streaks advance directly.
    const missedTargetQuota =
      wrongWordsList.length > 0 ? Math.min(missedQuestionList.length, Math.ceil(targetCount * 0.6)) : targetCount;
    const coveredWrongWordIds = new Set<string>();

    for (const rec of missedQuestionList) {
      if (examQuestions.length >= missedTargetQuota) break;
      if (seenPrompts.has(rec.prompt)) continue;

      const indexedOpts = rec.options.map((text, idx) => ({
        text,
        isCorrect: idx === rec.correctIndex,
      }));
      for (let i = indexedOpts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexedOpts[i], indexedOpts[j]] = [indexedOpts[j], indexedOpts[i]];
      }
      const nextCorrect = indexedOpts.findIndex((o) => o.isCorrect);
      const shuffledTexts = indexedOpts.map((o) => o.text);
      const optionsTuple: [string, string, string, string] = [
        shuffledTexts[0] || '',
        shuffledTexts[1] || '',
        shuffledTexts[2] || '',
        shuffledTexts[3] || '',
      ];
      const safeCorrect = (nextCorrect >= 0 && nextCorrect <= 3 ? nextCorrect : 0) as 0 | 1 | 2 | 3;
      const q: PracticeQuestion = {
        id: `wrong-${rec.key}-${Date.now()}-${examQuestions.length}`,
        category: rec.category,
        difficulty: rec.difficulty,
        wordId: rec.wordId,
        targetWord: rec.targetWord,
        passageGroupId: rec.passageGroupId,
        passageOrder: rec.passageOrder,
        passageTitle: rec.passageTitle,
        passageText: rec.passageText,
        questionFormat: rec.questionFormat,
        prompt: rec.prompt,
        contextSentence: rec.contextSentence,
        options: optionsTuple,
        correctIndex: safeCorrect,
        explanation: rec.explanation,
        explanationDetail: rec.explanationDetail,
      };
      seenPrompts.add(q.prompt);
      if (rec.wordId) coveredWrongWordIds.add(rec.wordId);
      examQuestions.push(q);
    }

    // 2. Generate fresh non-repeating question variants for remaining wrong words & unfilled exam slots
    const remainingSlots = targetCount - examQuestions.length;
    if (remainingSlots > 0 && wrongWordsList.length > 0) {
      const uncoveredWrongWords = wrongWordsList.filter((w) => !coveredWrongWordIds.has(w.id));
      const dynamicPool = uncoveredWrongWords.length > 0 ? uncoveredWrongWords : wrongWordsList;
      const dynamicWrong = generatePracticeQuestions({
        sourceWords: dynamicPool,
        allWords: words,
        categories: wrongCats,
        difficulty,
        count: remainingSlots,
        priorityWords: dynamicPool,
        progressMap: state.progressMap,
        allowWordRepeat: remainingSlots > dynamicPool.length,
        revisionDays: wrongRevisionDays,
        defectiveKeys: state.defectiveQuestionKeys,
        strictScoped: true,
      });
      for (const q of dynamicWrong) {
        if (examQuestions.length >= targetCount) break;
        if (!seenPrompts.has(q.prompt)) {
          seenPrompts.add(q.prompt);
          examQuestions.push(q);
        }
      }
    }

    // 3. Top off from remaining missedQuestionList if any slots remain
    for (const rec of missedQuestionList) {
      if (examQuestions.length >= targetCount) break;
      if (seenPrompts.has(rec.prompt)) continue;

      const indexedOpts = rec.options.map((text, idx) => ({
        text,
        isCorrect: idx === rec.correctIndex,
      }));
      for (let i = indexedOpts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexedOpts[i], indexedOpts[j]] = [indexedOpts[j], indexedOpts[i]];
      }
      const nextCorrect = indexedOpts.findIndex((o) => o.isCorrect);
      const shuffledTexts = indexedOpts.map((o) => o.text);
      const optionsTuple: [string, string, string, string] = [
        shuffledTexts[0] || '',
        shuffledTexts[1] || '',
        shuffledTexts[2] || '',
        shuffledTexts[3] || '',
      ];
      const safeCorrect = (nextCorrect >= 0 && nextCorrect <= 3 ? nextCorrect : 0) as 0 | 1 | 2 | 3;
      const q: PracticeQuestion = {
        id: `wrong-${rec.key}-${Date.now()}-${examQuestions.length}`,
        category: rec.category,
        difficulty: rec.difficulty,
        wordId: rec.wordId,
        targetWord: rec.targetWord,
        passageGroupId: rec.passageGroupId,
        passageOrder: rec.passageOrder,
        passageTitle: rec.passageTitle,
        passageText: rec.passageText,
        questionFormat: rec.questionFormat,
        prompt: rec.prompt,
        contextSentence: rec.contextSentence,
        options: optionsTuple,
        correctIndex: safeCorrect,
        explanation: rec.explanation,
        explanationDetail: rec.explanationDetail,
      };
      seenPrompts.add(q.prompt);
      examQuestions.push(q);
    }

    if (examQuestions.length === 0) {
      await showNotice(
        'Cannot Start Exam',
        'No questions could be prepared from your wrong answers yet.'
      );
      return;
    }

    const normalizedWrongQuestions = applyRevisionContextRule(
      examQuestions,
      words,
      wrongRevisionDays
    );

    const totalSec = Math.max(60, effectiveDuration * 60);
    autoSubmittedRef.current = false;
    setActiveExamTitleOverride(`Wrong Answers Exam (${normalizedWrongQuestions.length} Qs)`);
    setTotalDurationSeconds(totalSec);
    setEndTimestamp(Date.now() + totalSec * 1000);
    setRemainingSeconds(totalSec);
    setAnswers({});
    setMarkedSet(new Set());
    setPaletteOpen(false);
    setActiveMockAttemptId(null);
    setLiveQuestions(normalizedWrongQuestions);
    setResumePoint({
      view: 'mock_exam',
      label: 'Wrong Answers Exam',
      updatedAt: new Date().toISOString(),
    });
  };

  const handleManualSubmit = async () => {
    if (!liveQuestions) return;
    const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
    const unanswered = liveQuestions.length - answeredCount;
    const ok = await askConfirm({
      title: 'Submit Mock Examination?',
      message: `You have answered ${answeredCount} of ${liveQuestions.length} questions (${unanswered} unanswered). Marking: +${positiveMark} / −${negativeMark}.`,
      confirmLabel: 'Submit Exam',
    });
    if (ok) {
      finalizeAndSubmit(false);
    }
  };

  const handleRetakeAttempt = (attempt: MockExamAttempt) => {
    if (attempt.retakeConfig) {
      void launchExamFromConfig({
        ...attempt.retakeConfig,
        title: `${attempt.retakeConfig.title} (Retake)`,
      });
      return;
    }
    const wordIds = Array.from(
      new Set(attempt.reviews.map((r) => r.wordId).filter((id): id is string => Boolean(id)))
    );
    if (wordIds.length > 0) {
      const wordsInAttempt = words.filter((w) => wordIds.includes(w.id));
      const daysInAttempt = Array.from(new Set(wordsInAttempt.map((w) => w.d)));
      void launchExamFromConfig({
        title: `${attempt.title} (Retake)`,
        questionCount: attempt.totalQuestions,
        durationMinutes: Math.max(5, Math.round(attempt.durationSeconds / 60)),
        positiveMark: attempt.positiveMark,
        negativeMark: attempt.negativeMark,
        categories: Array.from(new Set(attempt.reviews.map((r) => r.category))),
        difficulty: 'mixed',
        sourceScope: 'custom',
        customSelection: {
          selectedDays: daysInAttempt,
          selectedSections: [],
          useAllWords: false,
          timed: !attempt.untimed,
        },
      });
    } else {
      void launchExamFromConfig({
        title: `${attempt.title} (Retake)`,
        questionCount: attempt.totalQuestions,
        durationMinutes: Math.max(5, Math.round(attempt.durationSeconds / 60)),
        positiveMark: attempt.positiveMark,
        negativeMark: attempt.negativeMark,
        categories: Array.from(new Set(attempt.reviews.map((r) => r.category))),
        difficulty: 'mixed',
        sourceScope: 'all',
      });
    }
  };

  // 1. Live Examination Screen (Scrollable List Order; Answers Revealed Only After Submission; Submit at Top)
  if (liveQuestions) {
    const optionLetters = ['A', 'B', 'C', 'D'] as const;
    const answeredTotal = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
    const progressPct = Math.round((answeredTotal / Math.max(1, liveQuestions.length)) * 100);
    const lowTime = !isUntimedLive && remainingSeconds <= 60;

    return (
      <div className="max-w-3xl mx-auto space-y-4 pb-16">
        {/* Single Slim Sticky Top Exam Bar */}
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 shadow-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={async () => {
                  const ok = await askConfirm({
                    title: 'Leave Mock Exam?',
                    message: 'Your current exam answers have not been submitted yet. Leave this exam?',
                    confirmLabel: 'Leave',
                    tone: 'danger',
                  });
                  if (!ok) return;
                  setLiveQuestions(null);
                  setPaletteOpen(false);
                  if (directLaunchRef.current) {
                    goBack();
                  }
                }}
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                  {activeExamTitleOverride || title} &middot; +{positiveMark}/&minus;{negativeMark}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {answeredTotal}/{liveQuestions.length} ({progressPct}%)
                  {markedSet.size > 0 && (
                    <span className="ml-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      &middot; {markedSet.size} marked
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div
                className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-xs font-bold tabular-nums border ${
                  lowTime
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {isUntimedLive
                    ? `Untimed (${formatSeconds(elapsedSeconds)})`
                    : formatSeconds(remainingSeconds)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPaletteOpen((v) => !v)}
                className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                  paletteOpen
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Palette</span>
              </button>

              <button
                type="button"
                onClick={handleManualSubmit}
                className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap transition"
              >
                <Send className="w-3 h-3" />
                <span>Submit Exam</span>
              </button>
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {paletteOpen && (
            <div className="max-h-[45vh] overflow-y-auto pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Jump to Question
                </span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Answered
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" /> Marked
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-slate-200 dark:bg-slate-700" /> Empty
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
                {liveQuestions.map((_, idx) => {
                  const isAns = answers[idx] !== null && answers[idx] !== undefined;
                  const isMrk = markedSet.has(idx);

                  let cls =
                    'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent';
                  if (isMrk) {
                    cls =
                      'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-400';
                  } else if (isAns) {
                    cls =
                      'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-400';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPaletteOpen(false);
                        document
                          .getElementById(`mock-q-${idx}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className={`h-9 rounded-lg border text-xs font-bold tabular-nums transition ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Vertical List of All Exam Questions (Answers & Explanations Revealed After Submit) */}
        <div className="space-y-4">
          {liveQuestions.map((q, qIdx) => {
            const selected = answers[qIdx] ?? null;
            const isMarked = markedSet.has(qIdx);
            const catMeta = PRACTICE_CATEGORIES.find((c) => c.id === q.category);
            const prevQ = qIdx > 0 ? liveQuestions[qIdx - 1] : undefined;
            const showPassageBox =
              Boolean(q.passageText) &&
              (!q.passageGroupId || prevQ?.passageGroupId !== q.passageGroupId);

            return (
              <React.Fragment key={q.id}>
                {showPassageBox && (
                  <div className="rounded-2xl bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-4 sm:p-5 space-y-2 shadow-sm">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      {q.passageTitle || 'Connected Reading Passage'}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      {q.passageText}
                    </p>
                  </div>
                )}
                <div
                  id={`mock-q-${qIdx}`}
                  className="scroll-mt-44 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3"
                >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold tabular-nums">
                      Q{qIdx + 1}
                    </span>
                    <span>{catMeta?.shortLabel}</span>
                    <span>&middot;</span>
                    <span className="capitalize">{q.difficulty}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {selected !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          soundService.playClick();
                          setAnswers((prev) => ({
                            ...prev,
                            [qIdx]: null,
                          }));
                        }}
                        className="min-h-[30px] inline-flex items-center px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setMarkedSet((prev) => {
                          const next = new Set(prev);
                          if (next.has(qIdx)) next.delete(qIdx);
                          else next.add(qIdx);
                          return next;
                        })
                      }
                      className={`min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                        isMarked
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Flag className={`w-3 h-3 ${isMarked ? 'fill-current' : ''}`} />
                      <span>{isMarked ? 'Marked' : 'Mark'}</span>
                    </button>
                  </div>
                </div>

                {q.contextSentence && (
                  <div className="rounded-lg bg-indigo-50/75 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900 px-3 py-2 text-xs text-indigo-900 dark:text-indigo-200">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mr-1.5">
                      Context:
                    </span>
                    <span className="italic">&ldquo;{q.contextSentence}&rdquo;</span>
                  </div>
                )}

                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line leading-snug">
                  {q.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx;
                    const btnStyle = isSelected
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-100 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-indigo-300 dark:hover:border-indigo-700';

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          soundService.playClick();
                          setAnswers((prev) => ({
                            ...prev,
                            [qIdx]: optIdx,
                          }));
                        }}
                        className={`w-full min-h-[42px] rounded-xl border px-3 py-2 text-left flex items-center justify-between gap-2.5 transition cursor-pointer ${btnStyle}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`h-6 w-6 shrink-0 rounded-md border flex items-center justify-center text-[11px] font-bold transition ${
                              isSelected
                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {optionLetters[optIdx]}
                          </span>
                          <span className="text-xs sm:text-sm font-medium leading-snug">{opt}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Exam Result & Answer Review Screen
  if (viewingAttempt) {
    const filteredReviews = viewingAttempt.reviews.filter((r) => {
      if (reviewFilter === 'correct') return r.isCorrect;
      if (reviewFilter === 'incorrect') return r.selectedIndex !== null && !r.isCorrect;
      if (reviewFilter === 'unanswered') return r.selectedIndex === null;
      if (reviewFilter === 'marked') return r.isMarkedForReview;
      return true;
    });

    const optionLetters = ['A', 'B', 'C', 'D'] as const;

    return (
      <div className="max-w-4xl mx-auto space-y-4 pb-10">
        <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setStudyingWordId(null);
                setActiveMockAttemptId(null);
                if (resultOriginRef.current === 'external') {
                  goBack();
                }
              }}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div className="min-w-0 truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
              {viewingAttempt.title}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleRetakeAttempt(viewingAttempt)}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake</span>
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Examination Result Scorecard
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {viewingAttempt.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {new Date(viewingAttempt.completedAt).toLocaleString()} &middot; Marking: +
              {viewingAttempt.positiveMark} / &minus;{viewingAttempt.negativeMark}
              {viewingAttempt.untimed ? ' · Untimed' : ''}
            </p>
            {viewingAttempt.selectedSections && viewingAttempt.selectedSections.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {viewingAttempt.selectedSections.map((sec) => (
                  <span
                    key={sec}
                    className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <ResultMetric label="Total Marks" value={`${viewingAttempt.totalMarks} / ${viewingAttempt.maxMarks}`} tone="indigo" />
            <ResultMetric label="Accuracy" value={`${viewingAttempt.accuracyPercent}%`} tone="emerald" />
            <ResultMetric label="Correct" value={String(viewingAttempt.correctCount)} tone="emerald" />
            <ResultMetric label="Incorrect" value={String(viewingAttempt.incorrectCount)} tone="rose" />
            <ResultMetric label="Unanswered" value={String(viewingAttempt.unansweredCount)} />
            <ResultMetric label="Total Questions" value={String(viewingAttempt.totalQuestions)} />
            <ResultMetric label="Time Consumed" value={formatSeconds(viewingAttempt.timeConsumedSeconds)} />
            <ResultMetric label="Time Remaining" value={formatSeconds(viewingAttempt.timeRemainingSeconds)} />
          </div>
        </div>

        {/* Review Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `All (${viewingAttempt.reviews.length})` },
              { id: 'incorrect', label: `Incorrect (${viewingAttempt.incorrectCount})` },
              { id: 'unanswered', label: `Unanswered (${viewingAttempt.unansweredCount})` },
              { id: 'correct', label: `Correct (${viewingAttempt.correctCount})` },
              {
                id: 'marked',
                label: `Marked (${viewingAttempt.reviews.filter((r) => r.isMarkedForReview).length})`,
              },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReviewFilter(f.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                reviewFilter === f.id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Helper Tip for Option Word Learning */}
        <div className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 px-3.5 py-2.5 flex items-center gap-2 text-xs text-indigo-800 dark:text-indigo-200">
          <BookOpen className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <span>
            Tap any option word (<strong>A</strong>, <strong>B</strong>, <strong>C</strong>, <strong>D</strong>) below to open its teaching window and come right back to these results.
          </span>
        </div>

        {/* Detailed Answer Review */}
        <div className="space-y-3">
          {filteredReviews.map((rev, idx) => {
            const prevRev = idx > 0 ? filteredReviews[idx - 1] : undefined;
            const showPassageBox =
              Boolean(rev.passageText) &&
              (!rev.passageGroupId || prevRev?.passageGroupId !== rev.passageGroupId);

            return (
              <React.Fragment key={`${rev.questionId}-${idx}`}>
                {showPassageBox && (
                  <div className="rounded-2xl bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-4 sm:p-5 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      {rev.passageTitle || 'Connected Reading Passage'}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      {rev.passageText}
                    </p>
                  </div>
                )}
                <div
                  id={`mock-review-q-${idx}`}
                  className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    #{idx + 1} &middot;{' '}
                    {PRACTICE_CATEGORIES.find((c) => c.id === rev.category)?.label}
                    {rev.isMarkedForReview ? ' · Marked' : ''}
                  </div>
                  {rev.contextSentence && (
                    <div className="my-1.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 px-3 py-2 text-xs text-indigo-900 dark:text-indigo-200">
                      <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mr-1.5">
                        Context:
                      </span>
                      <span className="italic">&ldquo;{rev.contextSentence}&rdquo;</span>
                    </div>
                  )}
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line">
                    {rev.prompt}
                  </p>
                </div>
                {rev.selectedIndex === null ? (
                  <span className="text-xs font-bold text-slate-400 shrink-0">Unanswered</span>
                ) : rev.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {rev.options.map((opt, oIdx) => {
                  const isCorrectOpt = oIdx === rev.correctIndex;
                  const isUserOpt = oIdx === rev.selectedIndex;
                  let cls =
                    'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30';
                  if (isCorrectOpt) {
                    cls =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold hover:ring-2 hover:ring-emerald-400/50';
                  } else if (isUserOpt && !isCorrectOpt) {
                    cls =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-semibold hover:ring-2 hover:ring-rose-400/50';
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setLearningOption({
                          term: opt,
                          contextHint: rev.explanation,
                          questionCategory: rev.category,
                          questionTargetWord: rev.targetWord,
                          correctOption: rev.options[rev.correctIndex],
                          isCorrectOption: isCorrectOpt,
                          questionPrompt: rev.prompt,
                          explanationDetail: resolveReviewExplanationDetail(rev, words),
                        })
                      }
                      aria-label={`Learn word ${opt}`}
                      className={`w-full text-left rounded-lg border px-3 py-2.5 flex items-center justify-between gap-2 transition cursor-pointer ${cls}`}
                    >
                      <span>
                        <strong>{optionLetters[oIdx]}.</strong> {opt}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {isUserOpt && (
                          <span className="text-[10px] uppercase font-bold">Your pick</span>
                        )}
                        <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 underline">
                          Learn
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <QuestionExplanationCard
                explanation={resolveReviewExplanationDetail(rev, words)}
                isCorrect={rev.selectedIndex === null ? null : rev.isCorrect}
                selectedOption={
                  rev.selectedIndex !== null ? rev.options[rev.selectedIndex] : undefined
                }
                targetWordId={rev.wordId}
                onInspectWord={(id) => setStudyingWordId(id)}
                reported={Boolean(
                  rev.reportedDefective ||
                    state.defectiveQuestionKeys?.includes(buildQuestionDefectKey(rev))
                )}
                onReportIssue={() =>
                  reportDefectiveQuestion({
                    question: rev,
                    wasCorrect: rev.selectedIndex === null ? null : rev.isCorrect,
                    mode: 'mock',
                    examAttemptId: viewingAttempt.id,
                  })
                }
              />
                </div>
              </React.Fragment>
            );
          })}
        </div>

        <OptionWordModal
          initialTerm={learningOption?.term ?? null}
          contextHint={learningOption?.contextHint}
          questionCategory={learningOption?.questionCategory}
          questionTargetWord={learningOption?.questionTargetWord}
          correctOption={learningOption?.correctOption}
          isCorrectOption={learningOption?.isCorrectOption}
          questionPrompt={learningOption?.questionPrompt}
          explanationDetail={learningOption?.explanationDetail}
          backLabel="Back to Exam Results"
          onClose={() => setLearningOption(null)}
        />

        <WordStudyModal
          wordId={studyingWordId}
          backLabel="Back to Exam Results"
          onClose={() => setStudyingWordId(null)}
        />
      </div>
    );
  }

  // 3. Mock Exam Builder, Wrong Answers Exam & Persistent Exam History Tabs
  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-8">
      <div className="sticky top-0 z-30 -mx-3 sm:mx-0 sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b sm:border border-slate-200 dark:border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={goBack}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
            Mock Examination
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          {state.examHistory.length} saved
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('new')}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'new'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Create Mock Exam
        </button>
        <button
          type="button"
          onClick={() => setTab('custom')}
          className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'custom'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Custom Section Exam</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('wrong')}
          className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'wrong'
              ? 'bg-rose-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          <span>Wrong Answers ({wrongQueueCount})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'history'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Exam History ({state.examHistory.length})</span>
        </button>
      </div>

      {tab === 'custom' ? (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Custom Section Exam Builder
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Combine multiple Days and Revision Sections (Weak, Due Now, Boxes 1&ndash;5, Mastered, Learning, Bookmarked) into one tailored exam.
              </p>
            </div>
            <div className="shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 px-3.5 py-2 text-center">
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {customResolved.pool.length.toLocaleString()}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
                Unique Words
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Exam Title
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* 1. Multi-select Revision & Mastery Sections */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Revision &amp; Learning Sections (select one or multiple)
              </span>
              {customSelection.selectedSections.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setCustomSelection((prev) => ({ ...prev, selectedSections: [] }))
                  }
                  className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  Clear Sections
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CUSTOM_REVISION_SECTIONS.map((sec) => {
                const active = customSelection.selectedSections.includes(sec);
                const count = sectionCounts[sec];
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() =>
                      setCustomSelection((prev) => ({
                        ...prev,
                        selectedSections: active
                          ? prev.selectedSections.filter((s) => s !== sec)
                          : [...prev.selectedSections, sec],
                      }))
                    }
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition tabular-nums ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {CUSTOM_SECTION_LABELS[sec]} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Multi-select Days */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Include Specific Days ({customSelection.selectedDays.length} selected)
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCustomSelection((prev) => ({
                      ...prev,
                      selectedDays: Array.from(new Set([...prev.selectedDays, currentDailyGroup])),
                    }))
                  }
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  + Day {currentDailyGroup}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const last3 = [
                      Math.max(1, currentDailyGroup - 2),
                      Math.max(1, currentDailyGroup - 1),
                      currentDailyGroup,
                    ];
                    setCustomSelection((prev) => ({
                      ...prev,
                      selectedDays: Array.from(new Set([...prev.selectedDays, ...last3])),
                    }));
                  }}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  + Last 3 Days
                </button>
                {customSelection.selectedDays.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setCustomSelection((prev) => ({ ...prev, selectedDays: [] }))
                    }
                    className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    Clear Days
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-36 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1.5">
              {groups.map((g) => {
                const active = customSelection.selectedDays.includes(g);
                return (
                  <button
                    key={`custom-day-${g}`}
                    type="button"
                    onClick={() =>
                      setCustomSelection((prev) => ({
                        ...prev,
                        selectedDays: active
                          ? prev.selectedDays.filter((d) => d !== g)
                          : [...prev.selectedDays, g],
                      }))
                    }
                    className={`h-8 rounded-lg text-[11px] font-bold border tabular-nums transition ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    D{g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Question Count + All Words Mode + Timer Option */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Question Count
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customSelection.useAllWords}
                    onChange={(e) =>
                      setCustomSelection((prev) => ({
                        ...prev,
                        useAllWords: e.target.checked,
                      }))
                    }
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  <span>All Available ({Math.min(300, customResolved.pool.length)})</span>
                </label>
              </div>
              <input
                type="text"
                inputMode="numeric"
                disabled={customSelection.useAllWords}
                value={
                  customSelection.useAllWords
                    ? String(Math.min(300, customResolved.pool.length))
                    : customCountInput
                }
                onChange={(e) => setCustomCountInput(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-60 tabular-nums"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Timer Option
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customSelection.timed}
                    onChange={(e) =>
                      setCustomSelection((prev) => ({
                        ...prev,
                        timed: e.target.checked,
                      }))
                    }
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  <span>Enable Countdown Timer</span>
                </label>
              </div>
              <input
                type="text"
                inputMode="numeric"
                disabled={!customSelection.timed}
                value={customSelection.timed ? customDurationInput : 'No time limit'}
                onChange={(e) => setCustomDurationInput(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 disabled:opacity-60 tabular-nums"
              />
            </div>
          </div>

          {/* 4. Categories & Difficulty */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Question Formats ({selectedCategories.length}/12)
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategories(DEFAULT_PRACTICE_CATEGORIES)}
                  className="font-semibold text-slate-600 dark:text-slate-300 hover:underline"
                >
                  Word-Scoped Default 7
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCategories(PRACTICE_CATEGORIES.map((c) => c.id))}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  All 12
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRACTICE_CATEGORIES.map((c) => {
                const on = selectedCategories.includes(c.id);
                return (
                  <button
                    key={`custom-cat-${c.id}`}
                    type="button"
                    onClick={() =>
                      setSelectedCategories((prev) =>
                        prev.includes(c.id)
                          ? prev.length === 1
                            ? prev
                            : prev.filter((x) => x !== c.id)
                          : [...prev, c.id]
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      on
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={customResolved.pool.length === 0}
            onClick={() => void startCustomSectionExam()}
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white text-sm font-bold shadow-sm transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              Start Custom Exam (
              {customSelection.useAllWords
                ? `All ${Math.min(300, customResolved.pool.length)}`
                : Math.min(customResolved.pool.length || 0, Number(customCountInput) || 25)}{' '}
              Qs &middot;{' '}
              {customSelection.timed ? `${customDurationInput || 20}m` : 'Untimed'})
            </span>
          </button>
        </section>
      ) : tab === 'new' ? (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Timed Mock Examination
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Simulates competitive BCS &amp; Bank exams with background-accurate timer, palette navigation, and negative marking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Examination Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Number of Questions (5&ndash;100)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={questionCountInput}
                onChange={(e) => {
                  const digits = e.target.value.replace(/[^0-9]/g, '');
                  setQuestionCountInput(digits);
                  if (digits !== '') {
                    const n = Number(digits);
                    if (n >= 5 && n <= 100) {
                      setQuestionCount(n);
                    }
                  }
                }}
                onBlur={() => {
                  const n = Number(questionCountInput);
                  const clamped =
                    questionCountInput === '' || !Number.isFinite(n)
                      ? 25
                      : Math.min(100, Math.max(5, Math.round(n)));
                  setQuestionCount(clamped);
                  setQuestionCountInput(String(clamped));
                }}
                placeholder="e.g. 40 or 50"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {[15, 25, 40, 50, 75, 100].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setQuestionCount(preset);
                      setQuestionCountInput(String(preset));
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition tabular-nums ${
                      questionCount === preset && questionCountInput === String(preset)
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Duration (Minutes)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={durationInput}
                onChange={(e) => {
                  const digits = e.target.value.replace(/[^0-9]/g, '');
                  setDurationInput(digits);
                  if (digits !== '') {
                    const n = Number(digits);
                    if (n >= 1 && n <= 180) {
                      setDurationMinutes(n);
                    }
                  }
                }}
                onBlur={() => {
                  const n = Number(durationInput);
                  const clamped =
                    durationInput === '' || !Number.isFinite(n)
                      ? 20
                      : Math.min(180, Math.max(1, Math.round(n)));
                  setDurationMinutes(clamped);
                  setDurationInput(String(clamped));
                }}
                placeholder="e.g. 30"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {[10, 20, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      setDurationMinutes(mins);
                      setDurationInput(String(mins));
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition tabular-nums ${
                      durationMinutes === mins && durationInput === String(mins)
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Correct Answer Mark (+)
              </label>
              <input
                type="number"
                step="0.25"
                min={0.5}
                max={5}
                value={positiveMark}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (!Number.isNaN(val)) setPositiveMark(Math.min(5, Math.max(0.25, val)));
                }}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Negative Penalty (&minus;)
              </label>
              <input
                type="number"
                step="0.05"
                min={0}
                max={2}
                value={negativeMark}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (!Number.isNaN(val)) setNegativeMark(Math.min(2, Math.max(0, val)));
                }}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Vocabulary Scope ({scopedWords.length.toLocaleString()} words)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'range', label: 'Day Range' },
                    { id: 'all', label: 'All Words' },
                    { id: 'weak', label: 'Weak' },
                    { id: 'bookmarked', label: 'Bookmarked' },
                  ] as const
                ).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSourceScope(sc.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      sourceScope === sc.id
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              {sourceScope === 'range' && (
                <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        From Day / Group
                      </label>
                      <select
                        value={fromDay}
                        onChange={(e) => setFromDay(Number(e.target.value))}
                        className="w-full min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums"
                      >
                        {groups.map((g) => (
                          <option key={g} value={g}>
                            Day {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Till Day / Group
                      </label>
                      <select
                        value={toDay}
                        onChange={(e) => setToDay(Number(e.target.value))}
                        className="w-full min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums"
                      >
                        {groups.map((g) => (
                          <option key={g} value={g}>
                            Day {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setFromDay(1);
                        setToDay(currentDailyGroup);
                      }}
                      className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                    >
                      1 &ndash; Today ({currentDailyGroup})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFromDay(currentDailyGroup);
                        setToDay(currentDailyGroup);
                      }}
                      className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                    >
                      Only Day {currentDailyGroup}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFromDay(Math.max(1, currentDailyGroup - 4));
                        setToDay(currentDailyGroup);
                      }}
                      className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                    >
                      Last 5 Days
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFromDay(1);
                        setToDay(maxGroup);
                      }}
                      className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                    >
                      All (1&ndash;{maxGroup})
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Difficulty Tier
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['easy', 'medium', 'hard', 'mixed'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`min-h-[38px] rounded-xl text-xs font-semibold capitalize border ${
                      difficulty === lvl
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Included Categories ({selectedCategories.length}/12)
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategories(DEFAULT_PRACTICE_CATEGORIES)}
                  className="font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
                >
                  Default 7
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCategories(PRACTICE_CATEGORIES.map((c) => c.id))}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Include All
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRACTICE_CATEGORIES.map((c) => {
                const on = selectedCategories.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategories((prev) =>
                        prev.includes(c.id)
                          ? prev.length === 1
                            ? prev
                            : prev.filter((x) => x !== c.id)
                          : [...prev, c.id]
                      )
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      on
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => void startMockExam()}
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              Begin Timed Exam ({questionCount} Questions &middot; {durationMinutes}m)
            </span>
          </button>
        </section>
      ) : tab === 'wrong' ? (
        /* Dedicated Wrong Answers Section & Mock Exam */
        <section className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Wrong Answers Mock Exam
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Every question or word you miss in Practice or Mock Exams is saved here and automatically appears frequently in regular Mock Tests until you answer it correctly 3 times in a row.
                </p>
              </div>
              <div className="shrink-0 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-2 text-center">
                <div className="text-lg font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                  {wrongQueueCount}
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-500">
                  Tracked Wrong
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Number of Wrong-Answer Questions
                </label>
                <input
                  type="text"
                  value={wrongExamCountInput}
                  onChange={(e) => setWrongExamCountInput(e.target.value)}
                  placeholder="e.g. 25, 40, or All"
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {['10', '25', '40', '50', 'All'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWrongExamCountInput(preset)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition tabular-nums ${
                        wrongExamCountInput.toLowerCase() === preset.toLowerCase()
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Duration (Minutes)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={wrongExamDurationInput}
                  onChange={(e) => setWrongExamDurationInput(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="e.g. 15"
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[10, 15, 25, 30, 45].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setWrongExamDurationInput(String(mins))}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition tabular-nums ${
                        wrongExamDurationInput === String(mins)
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={wrongQueueCount === 0}
              onClick={() => void startWrongAnswersExam()}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 text-white text-sm font-bold shadow-sm transition"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                Start Exam of Wrong Answers ({wrongExamCountInput || '25'} &middot; {wrongExamDurationInput || '15'}m)
              </span>
            </button>
          </div>

          {/* Wrong Answers List */}
          {wrongQueueCount === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No pending wrong answers right now. Keep taking practice quizzes and mock exams!
            </div>
          ) : (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Tracked Wrong Questions &amp; Words ({wrongQueueCount})
              </h3>
              <div className="space-y-2.5">
                {missedQuestionList.map((rec) => {
                  const linkedWord = rec.wordId ? wordById.get(rec.wordId) : undefined;
                  const streak = linkedWord
                    ? getProgress(linkedWord.id).consecutiveCorrect || 0
                    : rec.consecutiveCorrect || 0;
                  const correctOpt = rec.options[rec.correctIndex] || rec.targetWord || rec.prompt;
                  return (
                    <div
                      key={rec.key}
                      className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className="text-rose-600 dark:text-rose-400">
                            Missed {rec.wrongCount}x
                          </span>
                          <span className="text-slate-400">&middot;</span>
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Streak {Math.min(3, streak)}/3
                          </span>
                          <span className="text-slate-400">&middot;</span>
                          <span className="text-slate-500">
                            {PRACTICE_CATEGORIES.find((c) => c.id === rec.category)?.shortLabel}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {rec.prompt}
                        </p>
                        <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                          Answer: {correctOpt}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {rec.wordId ? (
                          <button
                            type="button"
                            onClick={() => openWordDetail(rec.wordId!)}
                            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                          >
                            Learn Word
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setLearningOption({
                                term: correctOpt,
                                contextHint: rec.explanation,
                                questionCategory: rec.category,
                                questionTargetWord: rec.targetWord,
                                correctOption: correctOpt,
                                isCorrectOption: true,
                                questionPrompt: rec.prompt,
                                explanationDetail: resolveReviewExplanationDetail(rec, words),
                              })
                            }
                            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                          >
                            Learn Answer
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {wrongWordsList
                  .filter((w) => !missedQuestionList.some((m) => m.wordId === w.id))
                  .map((w) => {
                    const p = getProgress(w.id);
                    const totalWrong = p.practiceIncorrect + p.mockIncorrect;
                    const streak = p.consecutiveCorrect || 0;
                    return (
                      <div
                        key={w.id}
                        className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                            <span className="text-rose-600 dark:text-rose-400">
                              Wrong {totalWrong}x
                            </span>
                            <span className="text-slate-400">&middot;</span>
                            <span className="text-emerald-600 dark:text-emerald-400">
                              Streak {Math.min(3, streak)}/3
                            </span>
                            <span className="text-slate-400">&middot;</span>
                            <span className="text-slate-500">Group {w.d}</span>
                          </div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {w.w}{' '}
                            <span className="font-normal text-xs text-slate-500">({w.p})</span>
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-300">{w.s}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => openWordDetail(w.id)}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 self-start sm:self-auto"
                        >
                          Learn Word
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Persistent Append-Only Exam History */
        <section className="space-y-3">
          {state.examHistory.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No mock examinations completed yet. Every submitted exam is permanently stored here.
            </div>
          ) : (
            state.examHistory.map((attempt) => (
              <div
                key={attempt.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
              >
                <button
                  type="button"
                  onClick={() => {
                    resultOriginRef.current = 'history';
                    setActiveMockAttemptId(attempt.id);
                    setReviewFilter('all');
                  }}
                  className="flex-1 text-left min-w-0"
                >
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {attempt.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {new Date(attempt.completedAt).toLocaleString()} &middot; Duration:{' '}
                    {formatSeconds(attempt.timeConsumedSeconds)}
                    {attempt.untimed ? ' (Untimed)' : ''}
                  </p>
                  {attempt.selectedSections && attempt.selectedSections.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {attempt.selectedSections.map((sec) => (
                        <span
                          key={sec}
                          className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                        >
                          {sec}
                        </span>
                      ))}
                    </div>
                  )}
                </button>

                <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums shrink-0">
                  <div>
                    <span className="text-slate-400 block">Score</span>
                    <strong className="text-sm text-indigo-600 dark:text-indigo-400">
                      {attempt.totalMarks} / {attempt.maxMarks}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Accuracy</span>
                    <strong className="text-sm text-emerald-600 dark:text-emerald-400">
                      {attempt.accuracyPercent}%
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">✓ / ✗</span>
                    <strong className="text-sm text-slate-800 dark:text-slate-200">
                      {attempt.correctCount} / {attempt.incorrectCount}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRetakeAttempt(attempt)}
                    className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 text-xs font-semibold transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      )}

      <OptionWordModal
        initialTerm={learningOption?.term ?? null}
        contextHint={learningOption?.contextHint}
        questionCategory={learningOption?.questionCategory}
        questionTargetWord={learningOption?.questionTargetWord}
        correctOption={learningOption?.correctOption}
        isCorrectOption={learningOption?.isCorrectOption}
        questionPrompt={learningOption?.questionPrompt}
        explanationDetail={learningOption?.explanationDetail}
        backLabel="Back to Wrong Answers"
        onClose={() => setLearningOption(null)}
      />
    </div>
  );
};

const ResultMetric: React.FC<{
  label: string;
  value: string;
  tone?: 'default' | 'indigo' | 'emerald' | 'rose';
}> = ({ label, value, tone = 'default' }) => {
  const color = {
    default: 'text-slate-900 dark:text-slate-100',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    rose: 'text-rose-600 dark:text-rose-400',
  }[tone];

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 text-base font-bold tabular-nums ${color}`}>{value}</div>
    </div>
  );
};
