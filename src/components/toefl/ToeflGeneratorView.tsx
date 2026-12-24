import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  HardDriveDownload,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import { useToefl } from '../../context/ToeflContext';
import { TOEFL_LESSONS as TOEFL_LESSONS_SPEC } from '../../data/toeflSpec';
import type {
  ToeflDifficulty,
  ToeflFormat,
  ToeflGenerateResponse,
  ToeflUnitId,
} from '../../types/toeflEngine';

export const ToeflGeneratorView: React.FC = () => {
  const {
    engineDb,
    engineLoading,
    engineError,
    engineOfflineAt,
    refreshEngineDb,
    mergeEngineBatch,
    replaceEngineDb,
    saveEngineOfflineCache,
    askConfirm,
    showNotice,
  } = useToefl();

  const [selectedUnit, setSelectedUnit] = useState<ToeflUnitId>('lesson-3');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('all');
  const [format, setFormat] = useState<ToeflFormat | 'mixed'>('mixed');
  const [difficulty, setDifficulty] = useState<ToeflDifficulty | 'mixed'>('mixed');
  const [batchSize, setBatchSize] = useState<number>(6);
  const [running, setRunning] = useState(false);
  const [autoRunning, setAutoRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [lastBatchError, setLastBatchError] = useState<string | null>(null);
  const stopFlagRef = useRef(false);

  const unitSpec = useMemo(
    () => TOEFL_LESSONS_SPEC.find((l) => l.id === selectedUnit) || TOEFL_LESSONS_SPEC[0],
    [selectedUnit]
  );

  const isMiniTestUnit = selectedUnit === 'mini-test-1' || selectedUnit === 'mini-test-2';
  const progressPct = Math.min(
    100,
    Math.round((engineDb.stats.totalApproved / engineDb.targetTotal) * 1000) / 10
  );

  const runSingleBatch = async (opts?: {
    chapterId?: ToeflUnitId;
    subtopic?: string;
    format?: ToeflFormat | 'mixed';
    difficulty?: ToeflDifficulty | 'mixed';
    count?: number;
  }): Promise<ToeflGenerateResponse | null> => {
    const ch = opts?.chapterId ?? selectedUnit;
    const isMt = ch === 'mini-test-1' || ch === 'mini-test-2';
    const res = await fetch('/api/toefl/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chapterId: ch,
        subtopic: opts?.subtopic ?? selectedSubtopic,
        format: isMt ? 'written_expression' : (opts?.format ?? format),
        difficulty: opts?.difficulty ?? difficulty,
        count: opts?.count ?? batchSize,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error || `Generation failed (${res.status})`);
    }
    mergeEngineBatch(data as ToeflGenerateResponse);
    return data as ToeflGenerateResponse;
  };

  const handleGenerateOneBatch = async () => {
    setRunning(true);
    setLastBatchError(null);
    setStatusMessage(`Generating & validating ${batchSize} original questions for ${unitSpec.label}...`);
    try {
      const resp = await runSingleBatch();
      if (resp) {
        setStatusMessage(
          `Batch complete: +${resp.approved.length} approved, ${resp.rejected.length} rejected (${resp.entry.duplicatesCaught} duplicates/book-similar blocked). Total DB: ${resp.stats.totalApproved}.`
        );
      }
    } catch (err) {
      setLastBatchError(err instanceof Error ? err.message : 'Unable to reach generator.');
      setStatusMessage(null);
    } finally {
      setRunning(false);
    }
  };

  const handleAutoBalanceAll = async () => {
    stopFlagRef.current = false;
    setAutoRunning(true);
    setRunning(true);
    setLastBatchError(null);
    let batchesDone = 0;
    let totalAdded = 0;
    let totalRejected = 0;

    try {
      // Prioritize units most below their Cliffs TOEFL proportional target
      const orderedUnits = [...TOEFL_LESSONS_SPEC].sort((a, b) => {
        const ca = engineDb.stats.byChapter[a.id] || 0;
        const cb = engineDb.stats.byChapter[b.id] || 0;
        return ca / a.targetCount - cb / b.targetCount;
      });

      for (const unit of orderedUnits) {
        if (stopFlagRef.current) break;
        const current = engineDb.stats.byChapter[unit.id] || 0;
        if (current >= unit.targetCount) continue;
        setStatusMessage(
          `Auto-balancing (${batchesDone + 1}/${orderedUnits.length}): ${unit.label} (${unit.title})...`
        );
        const resp = await runSingleBatch({
          chapterId: unit.id,
          subtopic: 'all',
          format: unit.allowedFormats.length === 1 ? unit.allowedFormats[0] : 'mixed',
          difficulty: 'mixed',
          count: 6,
        });
        if (resp) {
          batchesDone += 1;
          totalAdded += resp.approved.length;
          totalRejected += resp.rejected.length;
        }
      }

      setStatusMessage(
        stopFlagRef.current
          ? `Stopped after ${batchesDone} batches (+${totalAdded} approved, ${totalRejected} rejected).`
          : `Auto-balance pass complete across ${batchesDone} units (+${totalAdded} approved, ${totalRejected} rejected).`
      );
    } catch (err) {
      setLastBatchError(err instanceof Error ? err.message : 'Auto-balance stopped due to an error.');
    } finally {
      setAutoRunning(false);
      setRunning(false);
      stopFlagRef.current = false;
    }
  };

  const handleStopAuto = () => {
    stopFlagRef.current = true;
    setStatusMessage('Stopping after the current validated batch finishes...');
  };

  const handleReset = async (mode: 'reseed' | 'empty') => {
    const ok = await askConfirm({
      title: mode === 'reseed' ? 'Reset to Curated Seed Bank?' : 'Clear Entire TOEFL Question Bank?',
      message:
        mode === 'reseed'
          ? 'This will remove generated questions and restore the 240 verified original Cliffs TOEFL seed questions on the server.'
          : 'This will empty the server TOEFL database (0 questions). You can reseed or generate fresh questions afterwards.',
      confirmLabel: mode === 'reseed' ? 'Restore Seed Bank' : 'Clear Bank',
      tone: 'danger',
    });
    if (!ok) return;

    setRunning(true);
    setLastBatchError(null);
    try {
      const res = await fetch('/api/toefl/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode }),
      });
      if (!res.ok) throw new Error(`Reset failed (${res.status})`);
      const db = await res.json();
      replaceEngineDb(db);
      setStatusMessage(
        mode === 'reseed'
          ? `Restored ${db.stats.totalApproved} verified original Cliffs TOEFL seed questions.`
          : 'Server TOEFL database cleared.'
      );
    } catch (err) {
      setLastBatchError(err instanceof Error ? err.message : 'Reset failed.');
    } finally {
      setRunning(false);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(engineDb, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cliffs-toefl-bank-${engineDb.stats.totalApproved}q.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveOffline = async () => {
    saveEngineOfflineCache();
    await showNotice(
      'Saved for Offline Study',
      `${engineDb.stats.totalApproved} validated Cliffs TOEFL questions are now cached locally in your browser.`
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-800 to-slate-900 text-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-200">
              <ShieldCheck className="w-4 h-4" />
              Cliffs TOEFL 5th Edition · Two-Stage Validator
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Validated Question Bank Engine
            </h2>
            <p className="text-sm text-violet-100/90 max-w-2xl">
              Generate original Part A (Structure) and Part B (Written Expression) batches matching Cliffs TOEFL Lessons 3–20 and Mini-Tests 1 &amp; 2. Every item passes deterministic schema checks, duplicate &amp; book-originality filtering, and an independent editor review before saving permanently.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void refreshEngineDb()}
              disabled={engineLoading || running}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${engineLoading ? 'animate-spin' : ''}`} />
              Sync DB
            </button>
            <button
              type="button"
              onClick={handleSaveOffline}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <HardDriveDownload className="w-3.5 h-3.5" />
              Cache Offline
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-violet-900 hover:bg-violet-50 text-xs font-bold transition"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
          </div>
        </div>

        {/* Honest Progress Toward 3,000+ */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-violet-100 tabular-nums">
            <span>
              Current Verified Bank: {engineDb.stats.totalApproved.toLocaleString()} /{' '}
              {engineDb.targetTotal.toLocaleString()} target
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${Math.max(progressPct, 1.5)}%` }}
            />
          </div>
          {engineOfflineAt && (
            <p className="text-[11px] text-violet-200/80">
              Last cached offline: {new Date(engineOfflineAt).toLocaleString()}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
          <div className="rounded-2xl bg-white/10 px-3 py-2">
            <div className="text-[10px] uppercase tracking-wide text-violet-200">Curated Original</div>
            <div className="text-lg font-extrabold tabular-nums">
              {engineDb.stats.bySource.curated_original.toLocaleString()}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 px-3 py-2">
            <div className="text-[10px] uppercase tracking-wide text-violet-200">AI Validated</div>
            <div className="text-lg font-extrabold tabular-nums">
              {engineDb.stats.bySource.gemini_validated.toLocaleString()}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 px-3 py-2">
            <div className="text-[10px] uppercase tracking-wide text-violet-200">Part A / Part B</div>
            <div className="text-lg font-extrabold tabular-nums">
              {engineDb.stats.byFormat.structure} / {engineDb.stats.byFormat.written_expression}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 px-3 py-2">
            <div className="text-[10px] uppercase tracking-wide text-violet-200">Duplicates Blocked</div>
            <div className="text-lg font-extrabold tabular-nums">
              {engineDb.stats.totalDuplicatesBlocked}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 px-3 py-2 col-span-2 sm:col-span-1">
            <div className="text-[10px] uppercase tracking-wide text-violet-200">Total Rejected</div>
            <div className="text-lg font-extrabold tabular-nums">
              {engineDb.stats.totalRejectedLogged}
            </div>
          </div>
        </div>
      </section>

      {engineError && (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{engineError}</span>
        </div>
      )}

      {/* Batch Controls */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Generate &amp; Validate Batch
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void handleReset('reseed')}
              disabled={running}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              <Database className="w-3.5 h-3.5" />
              Reset to 240 Seed
            </button>
            <button
              type="button"
              onClick={() => void handleReset('empty')}
              disabled={running}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear DB
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <label className="space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Unit (Lessons 3–20 / Mini-Tests)</span>
            <select
              value={selectedUnit}
              onChange={(e) => {
                setSelectedUnit(e.target.value as ToeflUnitId);
                setSelectedSubtopic('all');
              }}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              {TOEFL_LESSONS_SPEC.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}: {u.title} ({engineDb.stats.byChapter[u.id] || 0}/{u.targetCount})
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Subtopic</span>
            <select
              value={selectedSubtopic}
              onChange={(e) => setSelectedSubtopic(e.target.value)}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Subtopics (Proportional)</option>
              {unitSpec.subtopics.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Format</span>
            <select
              value={isMiniTestUnit ? 'written_expression' : format}
              disabled={isMiniTestUnit}
              onChange={(e) => setFormat(e.target.value as ToeflFormat | 'mixed')}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-medium text-slate-900 dark:text-slate-100 disabled:opacity-60"
            >
              {isMiniTestUnit ? (
                <option value="written_expression">Part B Only (Mini-Test)</option>
              ) : (
                <>
                  <option value="mixed">Mixed (Part A + B)</option>
                  <option value="structure">Part A: Structure</option>
                  <option value="written_expression">Part B: Written Expression</option>
                </>
              )}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Difficulty</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as ToeflDifficulty | 'mixed')}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              <option value="mixed">Mixed (Easy / Med / Hard)</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Batch Size</span>
            <select
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              <option value={4}>4 Questions</option>
              <option value={6}>6 Questions</option>
              <option value={8}>8 Questions</option>
              <option value={10}>10 Questions</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={running}
            onClick={() => void handleGenerateOneBatch()}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            {running && !autoRunning ? 'Validating Batch...' : `Generate 1 Batch (${batchSize} Qs)`}
          </button>

          {!autoRunning ? (
            <button
              type="button"
              disabled={running}
              onClick={() => void handleAutoBalanceAll()}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              Auto-Balance All 20 Units
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopAuto}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition"
            >
              <Square className="w-4 h-4" />
              Stop Auto-Balance
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-3.5 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {lastBatchError && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 px-3.5 py-2.5 text-xs font-medium text-rose-900 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{lastBatchError}</span>
          </div>
        )}
      </section>

      {/* Proportional Distribution Table across all 20 Cliffs Units */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Cliffs TOEFL Distribution (20 Units Toward 3,000+)
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            Answer keys: A {engineDb.stats.byAnswerKey.A} · B {engineDb.stats.byAnswerKey.B} · C{' '}
            {engineDb.stats.byAnswerKey.C} · D {engineDb.stats.byAnswerKey.D}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-4 py-2.5 font-bold">Unit</th>
                <th className="px-3 py-2.5 font-bold">Group</th>
                <th className="px-3 py-2.5 font-bold text-right">Approved</th>
                <th className="px-3 py-2.5 font-bold text-right">Target</th>
                <th className="px-4 py-2.5 font-bold w-40">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {TOEFL_LESSONS_SPEC.map((u) => {
                const count = engineDb.stats.byChapter[u.id] || 0;
                const pct = Math.min(100, Math.round((count / u.targetCount) * 100));
                return (
                  <tr
                    key={u.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer"
                    onClick={() => {
                      setSelectedUnit(u.id);
                      setSelectedSubtopic('all');
                    }}
                  >
                    <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                      {u.label}: {u.title}
                    </td>
                    <td className="px-3 py-2.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {u.group}
                    </td>
                    <td className="px-3 py-2.5 text-right font-bold">{count}</td>
                    <td className="px-3 py-2.5 text-right text-slate-500">{u.targetCount}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-violet-600 dark:bg-violet-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold w-8 text-right">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rejection & Duplicate Audit Log */}
      {engineDb.rejectedLog.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Recent Rejected &amp; Blocked Candidates ({engineDb.rejectedLog.length})
            </h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
            {engineDb.rejectedLog.slice(0, 30).map((item) => (
              <div key={item.id} className="px-4 py-2.5 text-xs space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                    {item.stage.replace('_', ' ')} · {item.chapterId}
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-slate-700 dark:text-slate-300 truncate">
                  {item.statementPreview}
                </div>
                <div className="text-slate-500 dark:text-slate-400">{item.reason}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
