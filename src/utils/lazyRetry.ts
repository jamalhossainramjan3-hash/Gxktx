import React, { lazy } from 'react';

const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Loading chunk \d+ failed/i;

const RELOAD_GUARD_KEY = 'iba_chunk_reload_ts';
const RELOAD_COOLDOWN_MS = 15000;

export function isChunkLoadError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? `${error.name}: ${error.message}`
      : typeof error === 'string'
        ? error
        : '';
  return CHUNK_ERROR_RE.test(message);
}

/**
 * Checks whether a single automatic recovery reload is allowed (prevents reload loops).
 */
export function canAutoReloadForChunkError(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
    return !Number.isFinite(last) || Date.now() - last > RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function clearChunkReloadGuard(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Clears stale runtime/navigation caches (never user localStorage progress!) and reloads once
 * so the browser fetches the latest index.html and matching hashed JS chunks.
 */
export async function recoverFromStaleChunk(): Promise<boolean> {
  if (!canAutoReloadForChunkError()) return false;
  try {
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
  } catch {
    return false;
  }

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      await reg?.update().catch(() => {});
    }
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.includes('nav-runtime') || name.includes('assets-runtime'))
          .map((name) => caches.delete(name)),
      );
    }
  } catch {
    // Ignore cache API failures in restricted contexts
  }

  window.location.reload();
  return true;
}

/**
 * Retries a dynamic ES module import when a transient network hiccup or dev-server restart
 * interrupts module loading.
 */
export async function retryImport<T>(
  importer: () => Promise<T>,
  retries = 2,
  delayMs = 350,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await importer();
    } catch (err) {
      lastError = err;
      if (attempt < retries && isChunkLoadError(err)) {
        await new Promise((resolve) => window.setTimeout(resolve, delayMs * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

/**
 * React.lazy wrapper that retries transient dynamic import failures instead of crashing immediately.
 */
export function lazyRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
) {
  return lazy(() => retryImport(importer));
}

/**
 * Safely prefetches a lazy module in the background without triggering unhandled promise rejections.
 */
export function safePrefetch(importer: () => Promise<unknown>): void {
  void importer().catch(() => {
    // Background warm-up is best-effort only; actual navigation uses lazyRetry.
  });
}
