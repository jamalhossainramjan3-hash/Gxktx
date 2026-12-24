import type {
  BankChapter,
  BankQuestion,
  MockHistoryItem,
  QuestionBankData,
  QuestionStat,
  UserNote,
  UserState,
} from '../types/bank';

export const STORAGE_KEY = 'bornosathi_user_state_v2';

export function createDefaultUserState(): UserState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return {
    version: 2,
    theme: prefersDark ? 'dark' : 'light',
    starredIds: [],
    unstarredAutoIds: [],
    difficultIds: [],
    masteredIds: [],
    studiedIds: [],
    questionStats: {},
    questionEdits: {},
    customQuestions: [],
    userNotes: [],
    mockHistory: [],
    practiceHistory: [],
    dailyGoal: 20,
    negativeMarking: true,
    instantReveal: true,
  };
}

export function loadUserState(): UserState {
  const defaults = createDefaultUserState();
  if (typeof window === 'undefined') return defaults;
  try {
    // Seamlessly migrate from v1 if present
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem('bornosathi_user_state_v1');
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserState>;
    return {
      ...defaults,
      ...parsed,
      starredIds: Array.isArray(parsed.starredIds) ? Array.from(new Set(parsed.starredIds)) : [],
      unstarredAutoIds: Array.isArray(parsed.unstarredAutoIds)
        ? Array.from(new Set(parsed.unstarredAutoIds))
        : [],
      difficultIds: Array.isArray(parsed.difficultIds) ? Array.from(new Set(parsed.difficultIds)) : [],
      masteredIds: Array.isArray(parsed.masteredIds) ? Array.from(new Set(parsed.masteredIds)) : [],
      studiedIds: Array.isArray(parsed.studiedIds) ? Array.from(new Set(parsed.studiedIds)) : [],
      questionStats: parsed.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
      questionEdits: parsed.questionEdits && typeof parsed.questionEdits === 'object' ? parsed.questionEdits : {},
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      userNotes: Array.isArray(parsed.userNotes) ? parsed.userNotes : [],
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      practiceHistory: Array.isArray(parsed.practiceHistory) ? parsed.practiceHistory.slice(0, 800) : [],
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaults.theme,
      dailyGoal: typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0 ? parsed.dailyGoal : 20,
      negativeMarking: typeof parsed.negativeMarking === 'boolean' ? parsed.negativeMarking : true,
      instantReveal: typeof parsed.instantReveal === 'boolean' ? parsed.instantReveal : true,
    };
  } catch {
    return defaults;
  }
}

let pendingSaveTimer: number | null = null;
let pendingSaveState: UserState | null = null;

export function saveUserState(state: UserState): void {
  if (pendingSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSaveTimer);
    pendingSaveTimer = null;
  }
  pendingSaveState = null;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not save local state:', err);
  }
}

export function scheduleSaveUserState(state: UserState, delayMs = 280): void {
  pendingSaveState = state;
  if (typeof window === 'undefined') return;
  if (pendingSaveTimer !== null) {
    window.clearTimeout(pendingSaveTimer);
  }
  pendingSaveTimer = window.setTimeout(() => {
    pendingSaveTimer = null;
    const latest = pendingSaveState;
    pendingSaveState = null;
    if (latest) {
      saveUserState(latest);
    }
  }, delayMs);
}

export function flushUserState(): void {
  if (pendingSaveTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSaveTimer);
    pendingSaveTimer = null;
  }
  const latest = pendingSaveState;
  pendingSaveState = null;
  if (latest) {
    saveUserState(latest);
  }
}

export function isQuestionStarred(q: BankQuestion, state: UserState): boolean {
  if (state.starredIds.includes(q.id)) return true;
  if (q.isImportant && !state.unstarredAutoIds.includes(q.id)) return true;
  return false;
}

export function getEffectiveStarredIds(
  questions: BankQuestion[],
  state: UserState,
): Set<string> {
  const set = new Set<string>(state.starredIds);
  const unstarred = new Set<string>(state.unstarredAutoIds);
  for (const q of questions) {
    if (q.isImportant && !unstarred.has(q.id)) {
      set.add(q.id);
    }
  }
  return set;
}

export function toBengaliDigits(value: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

export function normalizeText(text: string): string {
  return (text || '')
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/\s+/g, ' ')
    .trim();
}

export function optionLabel(opt: string): string {
  const m = (opt || '').trim().match(/^([কখগঘঙa-eA-E])[).:\s-]/);
  return m ? m[1].toLowerCase() : '';
}

export function isOptionCorrect(option: string, correctAnswer: string): boolean {
  if (!option || !correctAnswer) return false;
  const oNorm = normalizeText(option);
  const cNorm = normalizeText(correctAnswer);
  if (oNorm === cNorm) return true;

  const oLbl = optionLabel(option);
  const cLbl = optionLabel(correctAnswer);
  if (oLbl && cLbl && oLbl === cLbl) return true;

  if (cNorm.length <= 2 && oLbl && oLbl === cNorm.replace(/[).:\s]/g, '')) return true;

  const stripPrefix = (s: string) => s.replace(/^[কখগঘঙa-eA-E][).:\s-]+/, '').trim();
  const oBody = stripPrefix(oNorm);
  const cBody = stripPrefix(cNorm);
  if (oBody && cBody && oBody === cBody) return true;

  return false;
}

export function findCorrectOption(options: string[], correctAnswer: string): string {
  if (!correctAnswer || !options.length) return '';
  return options.find((opt) => isOptionCorrect(opt, correctAnswer)) || '';
}

export function mergeEditedQuestions(
  bank: QuestionBankData,
  questionEdits: UserState['questionEdits'],
  customQuestions: UserState['customQuestions'],
): BankQuestion[] {
  const hasEdits = Object.keys(questionEdits).length > 0;
  const editedQuestions = hasEdits
    ? bank.questions.map((q) => {
        const patch = questionEdits[q.id];
        return patch ? { ...q, ...patch, id: q.id } : q;
      })
    : bank.questions;
  return customQuestions.length > 0 ? [...customQuestions, ...editedQuestions] : editedQuestions;
}

export function buildChaptersFromQuestions(
  bank: QuestionBankData,
  questions: BankQuestion[],
): BankChapter[] {
  const chapterMap = new Map<string, BankChapter>();
  for (const ch of bank.chapters) {
    chapterMap.set(ch.id, {
      ...ch,
      questionCount: 0,
      importantCount: 0,
      subtopics: {},
    });
  }

  for (const q of questions) {
    const chId = q.chapterId || `g_${q.chapterName}`;
    let ch = chapterMap.get(chId);
    if (!ch) {
      ch = {
        id: chId,
        name: q.chapterName || 'সাধারণ বাংলা সাহিত্য',
        isWriter: Boolean(q.writerName),
        period: q.period || 'আধুনিক যুগ',
        questionCount: 0,
        importantCount: 0,
        subtopics: {},
      };
      chapterMap.set(chId, ch);
    }
    ch.questionCount += 1;
    if (q.isImportant) {
      ch.importantCount = (ch.importantCount || 0) + 1;
    }
    const sub = q.subtopic || 'পরীক্ষায় আসা প্রশ্ন';
    ch.subtopics[sub] = (ch.subtopics[sub] || 0) + 1;
  }

  return Array.from(chapterMap.values())
    .filter((c) => c.questionCount > 0)
    .sort((a, b) => {
      if (a.isWriter !== b.isWriter) return a.isWriter ? -1 : 1;
      return b.questionCount - a.questionCount || a.name.localeCompare(b.name, 'bn');
    });
}

export function mergeQuestionsWithState(
  bank: QuestionBankData,
  state: UserState,
): { questions: BankQuestion[]; chapters: BankChapter[] } {
  const allQuestions = mergeEditedQuestions(bank, state.questionEdits, state.customQuestions);
  const chapters = buildChaptersFromQuestions(bank, allQuestions);
  return { questions: allQuestions, chapters };
}

export function getDailyQuestions(
  questions: BankQuestion[],
  count: number,
  dateKey?: string,
): BankQuestion[] {
  const importantMcq = questions.filter((q) => q.questionType === 'mcq' && q.correctAnswer && q.isImportant);
  const mcqPool = questions.filter((q) => q.questionType === 'mcq' && q.correctAnswer);
  const pool = importantMcq.length >= count ? importantMcq : mcqPool.length >= count ? mcqPool : questions;
  if (pool.length <= count) return pool;

  const key = dateKey || new Date().toISOString().slice(0, 10);
  let seed = 0;
  for (let i = 0; i < key.length; i++) {
    seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  }

  const picked: BankQuestion[] = [];
  const used = new Set<number>();
  let s = seed || 1337;
  while (picked.length < count && used.size < pool.length) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const idx = s % pool.length;
    if (!used.has(idx)) {
      used.add(idx);
      picked.push(pool[idx]);
    }
  }
  return picked;
}

export function getTodayAnsweredCount(state: UserState): number {
  const today = new Date().toISOString().slice(0, 10);
  return state.practiceHistory.filter((h) => h.timestamp.startsWith(today)).length;
}

export function getStudyStreakDays(state: UserState): number {
  if (!state.practiceHistory.length) return 0;
  const days = new Set(state.practiceHistory.map((h) => h.timestamp.slice(0, 10)));
  let streak = 0;
  const d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (days.has(key)) {
      streak += 1;
      d.setDate(d.getDate() - 1);
    } else if (streak === 0) {
      d.setDate(d.getDate() - 1);
      if (!days.has(d.toISOString().slice(0, 10))) break;
    } else {
      break;
    }
  }
  return streak;
}

export function getLast7DaysActivity(state: UserState): Array<{ label: string; total: number; correct: number }> {
  const dayNames = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
  const result: Array<{ label: string; total: number; correct: number }> = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const key = d.toISOString().slice(0, 10);
    const entries = state.practiceHistory.filter((h) => h.timestamp.startsWith(key));
    result.push({
      label: dayNames[d.getDay()],
      total: entries.length,
      correct: entries.filter((e) => e.isCorrect).length,
    });
  }
  return result;
}

export function getWeakQuestionIds(stats: Record<string, QuestionStat>): string[] {
  return Object.entries(stats)
    .filter(([, s]) => s.incorrect > 0 && (!s.lastCorrect || s.incorrect >= s.correct))
    .map(([id]) => id);
}

export function buildBackupPayload(state: UserState) {
  return {
    app: 'BornoSathi',
    exportedAt: new Date().toISOString(),
    version: 2,
    userState: state,
  };
}

export function parseBackupPayload(rawText: string): UserState | null {
  try {
    const parsed = JSON.parse(rawText);
    const candidate = parsed?.userState || parsed;
    if (!candidate || typeof candidate !== 'object') return null;
    const defaults = createDefaultUserState();
    return {
      ...defaults,
      ...candidate,
      starredIds: Array.isArray(candidate.starredIds) ? Array.from(new Set(candidate.starredIds)) : [],
      unstarredAutoIds: Array.isArray(candidate.unstarredAutoIds)
        ? Array.from(new Set(candidate.unstarredAutoIds))
        : [],
      difficultIds: Array.isArray(candidate.difficultIds) ? Array.from(new Set(candidate.difficultIds)) : [],
      masteredIds: Array.isArray(candidate.masteredIds) ? Array.from(new Set(candidate.masteredIds)) : [],
      studiedIds: Array.isArray(candidate.studiedIds) ? Array.from(new Set(candidate.studiedIds)) : [],
      questionStats: candidate.questionStats && typeof candidate.questionStats === 'object' ? candidate.questionStats : {},
      questionEdits: candidate.questionEdits && typeof candidate.questionEdits === 'object' ? candidate.questionEdits : {},
      customQuestions: Array.isArray(candidate.customQuestions) ? candidate.customQuestions : [],
      userNotes: Array.isArray(candidate.userNotes) ? candidate.userNotes : [],
      mockHistory: Array.isArray(candidate.mockHistory) ? candidate.mockHistory : [],
      practiceHistory: Array.isArray(candidate.practiceHistory) ? candidate.practiceHistory.slice(0, 800) : [],
      theme: candidate.theme === 'dark' || candidate.theme === 'light' ? candidate.theme : defaults.theme,
      dailyGoal: typeof candidate.dailyGoal === 'number' && candidate.dailyGoal > 0 ? candidate.dailyGoal : 20,
      negativeMarking: typeof candidate.negativeMarking === 'boolean' ? candidate.negativeMarking : true,
      instantReveal: typeof candidate.instantReveal === 'boolean' ? candidate.instantReveal : true,
    };
  } catch {
    return null;
  }
}

export function mergeUserStates(base: UserState, incoming: UserState): UserState {
  const uniq = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));
  const customMap = new Map<string, BankQuestion>();
  for (const q of [...base.customQuestions, ...incoming.customQuestions]) customMap.set(q.id, q);
  const noteMap = new Map<string, UserNote>();
  for (const n of [...base.userNotes, ...incoming.userNotes]) noteMap.set(n.id, n);
  const mockMap = new Map<string, MockHistoryItem>();
  for (const m of [...incoming.mockHistory, ...base.mockHistory]) mockMap.set(m.id, m);

  return {
    ...base,
    starredIds: uniq(base.starredIds, incoming.starredIds),
    unstarredAutoIds: uniq(base.unstarredAutoIds, incoming.unstarredAutoIds),
    difficultIds: uniq(base.difficultIds, incoming.difficultIds),
    masteredIds: uniq(base.masteredIds, incoming.masteredIds),
    studiedIds: uniq(base.studiedIds, incoming.studiedIds),
    questionStats: { ...base.questionStats, ...incoming.questionStats },
    questionEdits: { ...base.questionEdits, ...incoming.questionEdits },
    customQuestions: Array.from(customMap.values()),
    userNotes: Array.from(noteMap.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    mockHistory: Array.from(mockMap.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 100),
    practiceHistory: [...incoming.practiceHistory, ...base.practiceHistory]
      .filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i)
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .slice(0, 800),
  };
}
