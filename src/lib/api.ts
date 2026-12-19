import type {
  AppSettings,
  BookSource,
  ChapterRecord,
  DashboardStats,
  DuplicateGroup,
  MockTestAttempt,
  OcrPageRecord,
  ProcessPageRequest,
  QuestionRecord,
  StudyDatabase,
} from '../types.ts';

export interface BackupMeta {
  fileName: string;
  createdAt: string;
  sizeBytes: number;
}

export interface DbPayload {
  db: StudyDatabase;
  stats: DashboardStats;
  backups: BackupMeta[];
}

async function handleJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = (await res.json()) as { error?: string };
      if (errBody?.error) message = errBody.error;
    } catch {
      // ignore parse failure
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export async function fetchDatabase(): Promise<DbPayload> {
  return handleJson<DbPayload>(await fetch('/api/db'));
}

export async function updateSettings(patch: Partial<AppSettings>): Promise<{ settings: AppSettings }> {
  return handleJson(
    await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }),
  );
}

export async function createOrUpdateBook(
  book: Partial<BookSource> & { title: string; fileName: string; totalPages: number },
): Promise<{ book: BookSource; activeBookId: string; stats: DashboardStats }> {
  return handleJson(
    await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    }),
  );
}

export async function uploadBookPdfBinary(bookId: string, file: Blob): Promise<{ url: string }> {
  return handleJson(
    await fetch(`/api/books/${encodeURIComponent(bookId)}/upload-pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/pdf' },
      body: file,
    }),
  );
}

export async function activateBook(bookId: string): Promise<{ activeBookId: string; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/books/${encodeURIComponent(bookId)}/activate`, {
      method: 'POST',
    }),
  );
}

export async function resetBookData(bookId: string): Promise<DbPayload> {
  return handleJson(
    await fetch(`/api/books/${encodeURIComponent(bookId)}/reset`, {
      method: 'POST',
    }),
  );
}

export async function processPageOcr(payload: ProcessPageRequest): Promise<{
  page: OcrPageRecord;
  questions: QuestionRecord[];
  newChapters: ChapterRecord[];
  newDuplicates: DuplicateGroup[];
  detectedRotation: number;
  stats: DashboardStats;
}> {
  return handleJson(
    await fetch('/api/ocr/process-page', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  );
}

export async function updatePageRecord(
  pageRecordId: string,
  patch: Partial<OcrPageRecord>,
): Promise<{ page: OcrPageRecord; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/pages/${encodeURIComponent(pageRecordId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }),
  );
}

export async function createChapter(payload: {
  name: string;
  isWriterChapter: boolean;
  period?: string;
  description?: string;
}): Promise<{ chapter: ChapterRecord; stats: DashboardStats }> {
  return handleJson(
    await fetch('/api/chapters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  );
}

export async function updateChapter(
  id: string,
  patch: Partial<ChapterRecord>,
): Promise<{ chapter: ChapterRecord; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/chapters/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }),
  );
}

export async function deleteChapter(id: string): Promise<{ ok: boolean; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/chapters/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  );
}

export async function createQuestion(payload: Partial<QuestionRecord>): Promise<{
  question: QuestionRecord;
  newChapters: ChapterRecord[];
  newDuplicates: DuplicateGroup[];
  stats: DashboardStats;
}> {
  return handleJson(
    await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  );
}

export async function updateQuestion(
  id: string,
  patch: Partial<QuestionRecord>,
): Promise<{ question: QuestionRecord; newChapters: ChapterRecord[]; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/questions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }),
  );
}

export async function deleteQuestion(id: string): Promise<{ ok: boolean; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/questions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  );
}

export async function recordPracticeAttempt(
  id: string,
  correct: boolean,
): Promise<{ question: QuestionRecord; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/questions/${encodeURIComponent(id)}/attempt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correct }),
    }),
  );
}

export async function requestAiExplanation(id: string): Promise<{ question: QuestionRecord }> {
  return handleJson(
    await fetch(`/api/questions/${encodeURIComponent(id)}/ai-explain`, {
      method: 'POST',
    }),
  );
}

export async function scanDuplicates(useAi = false): Promise<{
  newDuplicates: DuplicateGroup[];
  duplicates: DuplicateGroup[];
  stats: DashboardStats;
}> {
  return handleJson(
    await fetch('/api/duplicates/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ useAi }),
    }),
  );
}

export async function resolveDuplicate(
  id: string,
  action: 'merge' | 'keep_both' | 'dismiss',
  keepId?: string,
): Promise<{ ok: boolean; db: StudyDatabase; stats: DashboardStats }> {
  return handleJson(
    await fetch(`/api/duplicates/${encodeURIComponent(id)}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, keepId }),
    }),
  );
}

export async function saveMockTest(
  attempt: Partial<MockTestAttempt>,
): Promise<{ mockTest: MockTestAttempt; mockTests: MockTestAttempt[] }> {
  return handleJson(
    await fetch('/api/mock-tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempt),
    }),
  );
}

export async function importJsonDatabase(
  data: unknown,
  mode: 'merge' | 'replace',
): Promise<DbPayload & { addedQuestions?: number }> {
  return handleJson(
    await fetch('/api/import/json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data, mode }),
    }),
  );
}

export async function createServerBackup(
  label = 'manual',
): Promise<{ backup: BackupMeta; backups: BackupMeta[] }> {
  return handleJson(
    await fetch('/api/backups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label }),
    }),
  );
}

export async function restoreServerBackup(fileName: string): Promise<DbPayload> {
  return handleJson(
    await fetch('/api/backups/restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName }),
    }),
  );
}

export function triggerFileDownload(url: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
