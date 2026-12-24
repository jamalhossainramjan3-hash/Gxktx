import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronRight,
  Clock,
  Layers,
  LayoutList,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { GroupWordSlider } from './GroupWordSlider';
import { useVocab } from '../context/VocabContext';
import { parseImportedVocabPayload } from '../services/storageService';
import { VocabWord, WordStatus } from '../types';
import { KeyWordStar } from './KeyWordStar';
import {
  matchesSourceFilter,
  SOURCE_FILTER_OPTIONS,
  SourceFilterKey,
} from './WordExampleAndSource';
import { WordFormModal } from './WordFormModal';

export const GroupsView: React.FC = () => {
  const {
    state,
    words,
    groups,
    duplicateClusters,
    selectedGroup,
    groupSliderIndices,
    setGroupSliderIndex,
    navigateTo,
    openWordDetail,
    getProgress,
    toggleWordBookmark,
    speakWord,
    importWords,
    showNotice,
    setResumePoint,
    addSearchHistory,
    removeSearchHistoryItem,
    clearSearchHistory,
  } = useVocab();

  const [tab, setTab] = useState<'groups' | 'duplicates'>('groups');
  const [groupDisplayMode, setGroupDisplayMode] = useState<'slider' | 'list'>('slider');
  const [sliderInitialIndex, setSliderInitialIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WordStatus>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilterKey>('all');
  const [keyOnly, setKeyOnly] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Save search query automatically after brief pause when >= 2 chars
  useEffect(() => {
    const clean = searchQuery.trim();
    if (clean.length < 2) return;
    const timer = window.setTimeout(() => {
      addSearchHistory(clean);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [searchQuery, addSearchHistory]);

  // Group stats calculation
  const groupSummaries = useMemo(() => {
    const map = new Map<
      number,
      { group: number; total: number; studied: number; unstudied: number; mastered: number; keyCount: number }
    >();

    for (const g of groups) {
      map.set(g, { group: g, total: 0, studied: 0, unstudied: 0, mastered: 0, keyCount: 0 });
    }

    for (const w of words) {
      const entry = map.get(w.d) || {
        group: w.d,
        total: 0,
        studied: 0,
        unstudied: 0,
        mastered: 0,
        keyCount: 0,
      };
      entry.total++;
      if (w.k === 1) entry.keyCount++;
      const prog = getProgress(w.id);
      if (prog.status === 'mastered') {
        entry.mastered++;
        entry.studied++;
      } else if (prog.status === 'learning') {
        entry.studied++;
      } else {
        entry.unstudied++;
      }
      map.set(w.d, entry);
    }

    return Array.from(map.values()).sort((a, b) => a.group - b.group);
  }, [words, groups, getProgress]);

  // Global search results when typing >= 1 char while not inside a specific group (or inside group)
  const filteredWords = useMemo(() => {
    let base = words;
    if (selectedGroup !== null) {
      base = base.filter((w) => w.d === selectedGroup);
    }
    if (keyOnly) {
      base = base.filter((w) => w.k === 1);
    }
    if (sourceFilter !== 'all') {
      base = base.filter((w) => matchesSourceFilter(w, sourceFilter));
    }
    if (statusFilter !== 'all') {
      base = base.filter((w) => getProgress(w.id).status === statusFilter);
    }
    if (trimmedQuery) {
      base = base.filter((w) => {
        if (w.w.toLowerCase().includes(trimmedQuery)) return true;
        if (w.s.toLowerCase().includes(trimmedQuery)) return true;
        if (w.m.toLowerCase().includes(trimmedQuery)) return true;
        if (w.x.toLowerCase().includes(trimmedQuery)) return true;
        if (w.examSource && w.examSource.toLowerCase().includes(trimmedQuery)) return true;
        if (w.sy.some((sy) => sy.toLowerCase().includes(trimmedQuery))) return true;
        if (w.an.some((an) => an.toLowerCase().includes(trimmedQuery))) return true;
        return false;
      });
    }
    return base;
  }, [words, selectedGroup, keyOnly, sourceFilter, statusFilter, trimmedQuery, getProgress]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const maxN = words.reduce((acc, w) => Math.max(acc, w.n), 1583);
      const nextGroup = selectedGroup ?? Math.max(...groups, 106) + 1;
      const parsed = parseImportedVocabPayload(text, maxN + 1, nextGroup);
      if (parsed.length === 0) {
        await showNotice(
          'No Words Found',
          'Could not detect valid English vocabulary entries in that file. Supported formats: JSON array or CSV (word,pos,definition,example,synonyms,antonyms,group).'
        );
        return;
      }
      importWords(parsed);
      await showNotice(
        'Import Complete',
        `Imported ${parsed.length} vocabulary words safely without overwriting your existing collection.`
      );
    } catch {
      await showNotice('Import Failed', 'Please verify the file is valid UTF-8 JSON or CSV.');
    }
  };

  const handleOpenGroup = (g: number) => {
    setSliderInitialIndex(0);
    setGroupSliderIndex(g, 0);
    setResumePoint({
      view: 'groups',
      groupNumber: g,
      label: `Group ${g}`,
      updatedAt: new Date().toISOString(),
    });
    navigateTo('groups', { groupNumber: g });
  };

  const renderWordRow = (word: VocabWord, index: number, contextIds: string[]) => {
    const prog = getProgress(word.id);
    const totalRight = prog.practiceCorrect + prog.mockCorrect;
    const totalWrong = prog.practiceIncorrect + prog.mockIncorrect;
    const streak = prog.consecutiveCorrect ?? (prog.status === 'mastered' ? 3 : 0);
    const statusLabel =
      prog.status === 'mastered' ? 'Mastered' : prog.status === 'learning' ? 'Learning' : 'New';
    const statusColor =
      prog.status === 'mastered'
        ? 'text-emerald-600 dark:text-emerald-400'
        : prog.status === 'learning'
        ? 'text-indigo-600 dark:text-indigo-400'
        : 'text-slate-500 dark:text-slate-400';

    return (
      <div
        key={word.id}
        className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 p-3.5 flex items-center justify-between gap-3 transition"
      >
        <button
          type="button"
          onClick={() => {
            if (trimmedQuery.length >= 2) {
              addSearchHistory(searchQuery.trim());
            }
            if (index < 100) {
              setSliderInitialIndex(index);
              if (selectedGroup !== null) {
                setGroupSliderIndex(selectedGroup, index);
              }
              setGroupDisplayMode('slider');
            } else {
              openWordDetail(word.id, contextIds);
            }
          }}
          className="flex-1 text-left min-w-0"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-base font-bold text-slate-900 dark:text-slate-100">
              {word.w}
            </span>
            {word.k === 1 && <KeyWordStar variant="compact" />}
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {word.p} &middot; Group {word.d}
            </span>
            <span className={`text-xs font-semibold ${statusColor}`}>{statusLabel}</span>
          </div>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate">
            {word.s}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="font-medium">
              Box {prog.leitnerBox} &middot; {Math.min(3, streak)}/3 in a row &middot; {totalRight}✓ / {totalWrong}✗
            </span>
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => speakWord(word.w)}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label={`Pronounce ${word.w}`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleWordBookmark(word.id)}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition ${
              prog.bookmarked
                ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            aria-label={prog.bookmarked ? `Remove bookmark for ${word.w}` : `Bookmark ${word.w}`}
          >
            <Bookmark className={`w-4 h-4 ${prog.bookmarked ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => openWordDetail(word.id, contextIds)}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label={`Open details for ${word.w}`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  const showingWordList =
    selectedGroup !== null ||
    trimmedQuery.length > 0 ||
    statusFilter !== 'all' ||
    sourceFilter !== 'all' ||
    keyOnly;
  const contextIds = filteredWords.map((w) => w.id);

  return (
    <div className="space-y-5">
      {/* Top Toolbar: Search + Add + Import */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim().length >= 2) {
                  addSearchHistory(searchQuery.trim());
                }
              }}
              placeholder={
                selectedGroup !== null
                  ? `Search inside Group ${selectedGroup}...`
                  : `Search all ${words.length.toLocaleString()} words, synonyms, definitions...`
              }
              className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-10 pr-9 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Word</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap transition"
            >
              <Upload className="w-4 h-4" />
              <span>Import CSV/JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Word Search History Strip */}
        {state.searchHistory.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
              <Clock className="w-3 h-3" />
              <span>Recent:</span>
            </span>
            {state.searchHistory.map((term) => (
              <div
                key={term}
                className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery(term);
                    addSearchHistory(term);
                  }}
                  className="px-2.5 py-1 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
                >
                  {term}
                </button>
                <button
                  type="button"
                  onClick={() => removeSearchHistoryItem(term)}
                  className="pr-2 pl-0.5 py-1 text-slate-400 hover:text-rose-500"
                  aria-label={`Remove "${term}" from search history`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={clearSearchHistory}
              className="text-[11px] font-semibold text-slate-400 hover:text-rose-500 px-1.5 py-1 transition"
            >
              Clear
            </button>
          </div>
        )}

        {/* Sub-navigation: Groups vs Duplicate-Looking Inspector vs Status + Key Words Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedGroup !== null ? (
              <button
                type="button"
                onClick={() => navigateTo('groups', { groupNumber: undefined })}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All {groups.length} Groups</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setTab('groups')}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    tab === 'groups'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Groups ({groups.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('duplicates')}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    tab === 'duplicates'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Duplicate / Similar ({duplicateClusters.length})</span>
                </button>
              </>
            )}
          </div>

          {tab === 'groups' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as SourceFilterKey)}
                aria-label="Filter by book or exam source"
                className="min-h-[34px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {SOURCE_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setKeyOnly((k) => !k)}
                className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                  keyOnly
                    ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${keyOnly ? 'fill-amber-400 text-amber-500' : ''}`} />
                <span>Key Words</span>
              </button>
              {(['all', 'new', 'learning', 'mastered'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                    statusFilter === st
                      ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Duplicate & Confusable Pair Inspector */}
      {tab === 'duplicates' && selectedGroup === null && trimmedQuery.length === 0 ? (
        <section className="space-y-3">
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <strong>Preserved Safely:</strong> {duplicateClusters.length} spelling variants, exact collisions, and look-alike word pairs were detected across your {words.length.toLocaleString()} words. None are silently deleted—click any entry to inspect or edit.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {duplicateClusters.map((cluster) => (
              <div
                key={cluster.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {cluster.label}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {cluster.reason.replace('_', ' ')}
                  </span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {cluster.words.map((cw) => (
                    <button
                      key={cw.id}
                      type="button"
                      onClick={() => openWordDetail(cw.id, cluster.words.map((x) => x.id))}
                      className="w-full py-2 text-left flex items-center justify-between gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {cw.w}
                        </span>
                        <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                          #{cw.n} &middot; Group {cw.d} &middot; {cw.s}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : showingWordList ? (
        /* Word Deck (Slidable Box OR Compact List inside Group / Search Results) */
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {selectedGroup !== null ? `Group ${selectedGroup}` : 'Matching Vocabulary'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filteredWords.length.toLocaleString()} words
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-0.5 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setGroupDisplayMode('slider')}
                  className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                    groupDisplayMode === 'slider'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Slide Box</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGroupDisplayMode('list')}
                  className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                    groupDisplayMode === 'list'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                  <span>List</span>
                </button>
              </div>

              {selectedGroup !== null && filteredWords.length >= 4 && (
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('practice', {
                      practicePreset: {
                        sourceScope: 'group',
                        groupNumber: selectedGroup,
                        count: filteredWords.length,
                      },
                    })
                  }
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice Group {selectedGroup}</span>
                </button>
              )}
            </div>
          </div>

          {filteredWords.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No vocabulary entries matched your search or status filter.
            </div>
          ) : groupDisplayMode === 'slider' ? (
            <>
              <GroupWordSlider
                words={filteredWords}
                initialIndex={
                  selectedGroup !== null
                    ? (groupSliderIndices[selectedGroup] ?? sliderInitialIndex)
                    : sliderInitialIndex
                }
                contextIds={contextIds}
                onIndexChange={(idx) => {
                  if (selectedGroup !== null) {
                    setGroupSliderIndex(selectedGroup, idx);
                  }
                }}
                onEditWord={(w) => openWordDetail(w.id, contextIds)}
              />
              {filteredWords.length > 100 && (
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-1">
                  Slide Box shows the first 100 matches. Switch to List or filter by Group/Source to narrow down.
                </p>
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                {filteredWords
                  .slice(0, 200)
                  .map((word, idx) => renderWordRow(word, idx, contextIds))}
              </div>
              {filteredWords.length > 200 && (
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-2">
                  Showing first 200 matches. Refine your search query to narrow results.
                </p>
              )}
            </>
          )}
        </section>
      ) : (
        /* 106 Vocabulary Groups Grid */
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {groupSummaries.map((g) => {
            const pct = g.total > 0 ? Math.round((g.studied / g.total) * 100) : 0;
            return (
              <button
                key={g.group}
                type="button"
                onClick={() => handleOpenGroup(g.group)}
                className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 p-4 shadow-sm transition space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      Group {g.group}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {g.total} words &middot; {g.mastered} mastered
                      {g.keyCount > 0 ? ` · ${g.keyCount} ★ key` : ''}
                    </p>
                  </div>
                  <span className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                    {pct}%
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>Studied: {g.studied}</span>
                  <span>Unstudied: {g.unstudied}</span>
                  <span>Mastered: {g.mastered}</span>
                </div>
              </button>
            );
          })}
        </section>
      )}

      <WordFormModal
        isOpen={formOpen}
        defaultGroup={selectedGroup ?? 1}
        onClose={() => setFormOpen(false)}
      />
    </div>
  );
};
