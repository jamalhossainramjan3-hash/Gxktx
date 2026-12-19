import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, History, Play, XCircle } from 'lucide-react';
import type { ChapterRecord, MockTestAttempt, QuestionRecord } from '../types.ts';

interface MockTestViewProps {
  chapters: ChapterRecord[];
  questions: QuestionRecord[];
  mockTests: MockTestAttempt[];
  negativeMarkValue: number;
  onSaveMockTest: (attempt: Partial<MockTestAttempt>) => Promise<void>;
}

function matchAnswer(opt: string, answer: string): boolean {
  if (!answer.trim()) return false;
  const o = opt.trim().toLowerCase();
  const a = answer.trim().toLowerCase();
  if (o === a || o.includes(a) || a.includes(o)) return true;
  const oKey = o.match(/^([কখগঘabcd])[).:\s]/);
  const aKey = a.match(/^([কখগঘabcd])(?:[).:\s]|$)/);
  return Boolean(oKey && aKey && oKey[1] === aKey[1]);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MockTestView({
  chapters,
  questions,
  mockTests,
  negativeMarkValue,
  onSaveMockTest,
}: MockTestViewProps) {
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [title, setTitle] = useState('বাংলা সাহিত্য মক টেস্ট');
  const [chapterId, setChapterId] = useState('all');
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [negativeMarking, setNegativeMarking] = useState(true);

  const [testQuestions, setTestQuestions] = useState<QuestionRecord[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [lastResult, setLastResult] = useState<MockTestAttempt | null>(null);

  const eligibleMcqs = useMemo(() => {
    return questions.filter(
      (q) =>
        q.questionType === 'mcq' &&
        q.options.length > 0 &&
        q.correctAnswer.trim().length > 0 &&
        (chapterId === 'all' || q.chapterId === chapterId),
    );
  }, [questions, chapterId]);

  const handleSubmitExam = async () => {
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;
    for (const q of testQuestions) {
      const chosen = answers[q.id];
      if (!chosen) {
        skipped++;
      } else if (matchAnswer(chosen, q.correctAnswer)) {
        correct++;
      } else {
        incorrect++;
      }
    }
    const penalty = negativeMarking ? incorrect * negativeMarkValue : 0;
    const score = Number((correct - penalty).toFixed(2));
    const attempt: Partial<MockTestAttempt> = {
      title: title.trim() || 'বাংলা সাহিত্য মক টেস্ট',
      durationSeconds: durationMinutes * 60,
      negativeMarking,
      totalQuestions: testQuestions.length,
      answered: correct + incorrect,
      correct,
      incorrect,
      skipped,
      score,
      questionIds: testQuestions.map((q) => q.id),
      answers,
      chapterFilter: chapterId === 'all' ? 'সকল অধ্যায়' : chapters.find((c) => c.id === chapterId)?.name,
    };
    setLastResult({
      ...(attempt as MockTestAttempt),
      id: 'local_preview',
      createdAt: new Date().toISOString(),
    });
    setPhase('result');
    await onSaveMockTest(attempt);
  };

  useEffect(() => {
    if (phase !== 'running' || durationMinutes <= 0) return;
    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft, durationMinutes]);

  const handleStart = () => {
    const picked = shuffle(eligibleMcqs).slice(0, Math.min(questionCount, eligibleMcqs.length));
    setTestQuestions(picked);
    setAnswers({});
    setSecondsLeft(durationMinutes > 0 ? durationMinutes * 60 : 0);
    setPhase('running');
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-3xl">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            র‍্যান্ডম মক টেস্ট (Mock Test)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            বিসিএস ও ব্যাংক পরীক্ষার মতো সময় ও নেগেটিভ মার্কিংসহ কাস্টম মডেল টেস্ট দিন।
          </p>
        </div>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                পরীক্ষার নাম
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                অধ্যায় / লেখক
              </span>
              <select
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="all">সকল অধ্যায় (র‍্যান্ডম)</option>
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                প্রশ্ন সংখ্যা
              </span>
              <input
                type="number"
                min={1}
                max={Math.max(1, eligibleMcqs.length)}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                সময় (মিনিট, ০ = আনটাইমড)
              </span>
              <input
                type="number"
                min={0}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={negativeMarking}
              onChange={(e) => setNegativeMarking(e.target.checked)}
            />
            <span>নেগেটিভ মার্কিং চালু রাখুন (প্রতিটি ভুল উত্তরে −{negativeMarkValue})</span>
          </label>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              উত্তরসহ মোট {eligibleMcqs.length}টি MCQ প্রস্তুত আছে
            </span>
            <button
              type="button"
              disabled={eligibleMcqs.length === 0}
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-5 py-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-40"
            >
              <Play className="w-4 h-4" />
              <span>পরীক্ষা শুরু করুন</span>
            </button>
          </div>
        </section>

        {/* History */}
        {mockTests.length > 0 && (
          <section className="space-y-3">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <History className="w-4 h-4" /> পূর্ববর্তী মক টেস্টের ফলাফল
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {mockTests.slice(0, 10).map((m) => (
                <div
                  key={m.id}
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{m.title}</div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {m.chapterFilter || 'সকল'} · {new Date(m.createdAt).toLocaleString('bn-BD')}
                    </div>
                  </div>
                  <div className="font-mono-num text-right">
                    <span className="font-semibold text-[#0F5C6E] dark:text-teal-400">
                      স্কোর: {m.score} / {m.totalQuestions}
                    </span>
                    <div className="text-slate-500">
                      সঠিক {m.correct} · ভুল {m.incorrect} · বাকি {m.skipped}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === 'running') {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-5 max-w-4xl">
        <div className="sticky top-14 z-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {title}
            </h1>
            <p className="text-xs text-slate-500 tabular-nums">
              উত্তর দিয়েছেন {answeredCount} / {testQuestions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {durationMinutes > 0 && (
              <span className="inline-flex items-center gap-1.5 font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Clock className="w-4 h-4 text-[#0F5C6E] dark:text-teal-400" />
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            )}
            <button
              type="button"
              onClick={handleSubmitExam}
              className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] dark:bg-teal-500 dark:text-slate-950 px-4 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
            >
              সাবমিট করুন
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {testQuestions.map((q, idx) => {
            const chosen = answers[q.id] || '';
            return (
              <article
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  প্রশ্ন {idx + 1} · {q.chapterName}
                  {q.examNameYear ? ` · ${q.examNameYear}` : ''}
                </div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                  {q.questionText}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`text-left rounded-lg border px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${
                        chosen === opt
                          ? 'border-[#0F5C6E] dark:border-teal-400 bg-teal-50 dark:bg-teal-950/40 font-medium text-slate-900 dark:text-slate-100'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // Result view
  const r = lastResult!;
  const accuracy = r.answered > 0 ? Math.round((r.correct / r.answered) * 100) : 0;

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">পরীক্ষার ফলাফল</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {r.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="rounded-lg bg-[#0F5C6E] hover:bg-[#0B4A59] px-4 py-2 text-xs font-medium text-white cursor-pointer"
          >
            নতুন মক টেস্ট
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">মোট স্কোর</div>
            <div className="font-mono-num text-xl font-bold text-[#0F5C6E] dark:text-teal-400">
              {r.score}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">সঠিকতা</div>
            <div className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-100">
              {accuracy}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">সঠিক</div>
            <div className="font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400">
              {r.correct}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">ভুল</div>
            <div className="font-mono-num text-xl font-bold text-rose-700 dark:text-rose-400">
              {r.incorrect}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">স্কিপড</div>
            <div className="font-mono-num text-xl font-bold text-slate-600 dark:text-slate-300">
              {r.skipped}
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          বিস্তারিত উত্তরপত্র পর্যালোচনা
        </h2>
        {testQuestions.map((q, idx) => {
          const chosen = answers[q.id];
          const ok = Boolean(chosen && matchAnswer(chosen, q.correctAnswer));
          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">
                  #{idx + 1} · {q.chapterName} · পৃষ্ঠা {q.pageNumber}
                </span>
                {!chosen ? (
                  <span className="text-slate-500">উত্তর দেওয়া হয়নি</span>
                ) : ok ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> সঠিক
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium">
                    <XCircle className="w-3.5 h-3.5" /> ভুল
                  </span>
                )}
              </div>
              <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {q.questionText}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span>
                  আপনার উত্তর:{' '}
                  <strong className={ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                    {chosen || '—'}
                  </strong>
                </span>
                <span>
                  সঠিক উত্তর:{' '}
                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {q.correctAnswer}
                  </strong>
                </span>
              </div>
              {q.originalExplanation && q.originalExplanation !== 'Explanation not available' && (
                <p className="text-slate-600 dark:text-slate-300 pt-1">
                  <strong>মূল বইয়ের ব্যাখ্যা:</strong> {q.originalExplanation}
                </p>
              )}
              {q.aiExplanation && (
                <p className="text-[#0F5C6E] dark:text-teal-300 pt-1">
                  <strong>AI ব্যাখ্যা:</strong> {q.aiExplanation}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
