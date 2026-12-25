export interface OfflineCacheStatus {
  mode: 'pwa_cached' | 'pwa_installing' | 'standalone_file' | 'unsupported';
  isOfflineReady: boolean;
  cachedAssetCount: number;
  isPersistedStorage: boolean;
  usageMB: number | null;
  quotaMB: number | null;
}

const DEV_CACHE_NAME = 'iba-dev-offline-v12';
let swOfflineReady = false;
let initialized = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore UI subscriber errors
    }
  });
}

export function subscribeOfflineCache(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isFileProtocol(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window.location.protocol === 'file:' || window.location.protocol === 'content:')
  );
}

async function warmDevOfflineCache(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open(DEV_CACHE_NAME);
    const origin = window.location.origin;
    const urls = new Set<string>([
      `${origin}/`,
      `${origin}/index.html`,
      `${origin}/manifest.webmanifest`,
      `${origin}/pwa-192x192.png`,
      `${origin}/pwa-512x512.png`,
      `${origin}/pwa-maskable-512x512.png`,
      `${origin}/apple-touch-icon.png`,
      `${origin}/icon.svg`,
      `${origin}/bornosathi-icon.svg`,
    ]);

    if ('performance' in window && typeof performance.getEntriesByType === 'function') {
      const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      for (const entry of entries) {
        try {
          const parsed = new URL(entry.name);
          if (
            parsed.origin === origin &&
            !parsed.pathname.startsWith('/api/') &&
            !parsed.pathname.startsWith('/src/') &&
            !parsed.pathname.startsWith('/node_modules/') &&
            !parsed.pathname.startsWith('/@vite/') &&
            !parsed.pathname.startsWith('/@react-refresh') &&
            !parsed.pathname.startsWith('/assets/aistudio/') &&
            !parsed.pathname.endsWith('.zip') &&
            !parsed.pathname.endsWith('.pdf') &&
            !/\.(tsx?|jsx?|mjs|js)$/i.test(parsed.pathname)
          ) {
            urls.add(parsed.href);
          }
        } catch {
          // Ignore invalid resource URLs
        }
      }
    }

    await Promise.all(
      Array.from(urls).map(async (url) => {
        try {
          const existing = await cache.match(url, { ignoreVary: true });
          if (existing) return;
          const res = await fetch(url, { credentials: 'same-origin', cache: 'default' });
          if (res && res.ok) {
            await cache.put(url, res);
          }
        } catch {
          // Ignore individual fetch errors while offline
        }
      })
    );
    swOfflineReady = true;
    notifyListeners();
  } catch {
    // Ignore cache warm-up errors
  }
}

export function initOfflineServiceWorker(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  if (navigator.storage?.persist) {
    void navigator.storage
      .persisted()
      .then((already) => (already ? true : navigator.storage.persist()))
      .then(() => notifyListeners())
      .catch(() => {});
  }

  if (isFileProtocol() || !('serviceWorker' in navigator)) {
    notifyListeners();
    return;
  }

  void (async () => {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const reg of regs) {
        const scriptUrl =
          reg.active?.scriptURL || reg.installing?.scriptURL || reg.waiting?.scriptURL || '';
        if (scriptUrl.includes('dev-sw.js')) {
          await reg.unregister();
        }
      }

      const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

      const markIfActive = () => {
        if (!import.meta.env.DEV && (registration.active || navigator.serviceWorker.controller)) {
          swOfflineReady = true;
          notifyListeners();
        }
      };
      markIfActive();

      if (registration.installing) {
        registration.installing.addEventListener('statechange', markIfActive);
      }
      registration.addEventListener('updatefound', () => {
        registration.installing?.addEventListener('statechange', markIfActive);
      });
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!import.meta.env.DEV) {
          swOfflineReady = true;
        }
        notifyListeners();
      });

      await navigator.serviceWorker.ready;
      if (!import.meta.env.DEV) {
        swOfflineReady = true;
        notifyListeners();
        if (navigator.onLine) {
          void registration.update().catch(() => {});
        }
        return;
      }

      // In dev, run a single gentle idle warm-up using default browser cache
      if (navigator.onLine) {
        const ric = (
          window as unknown as {
            requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback;
        if (ric) {
          ric(() => void warmDevOfflineCache(), { timeout: 3000 });
        } else {
          window.setTimeout(() => void warmDevOfflineCache(), 1500);
        }
      } else {
        notifyListeners();
      }
    } catch {
      // Ignore registration error in restricted preview contexts
    }
  })();
}

export async function getOfflineCacheStatus(): Promise<OfflineCacheStatus> {
  if (typeof window === 'undefined') {
    return {
      mode: 'unsupported',
      isOfflineReady: false,
      cachedAssetCount: 0,
      isPersistedStorage: false,
      usageMB: null,
      quotaMB: null,
    };
  }

  let isPersistedStorage = false;
  let usageMB: number | null = null;
  let quotaMB: number | null = null;

  try {
    if (navigator.storage?.persisted) {
      isPersistedStorage = await navigator.storage.persisted();
    }
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      if (typeof est.usage === 'number') {
        usageMB = Math.round((est.usage / (1024 * 1024)) * 100) / 100;
      }
      if (typeof est.quota === 'number') {
        quotaMB = Math.round(est.quota / (1024 * 1024));
      }
    }
  } catch {
    // Ignore storage estimate unavailability
  }

  if (isFileProtocol()) {
    return {
      mode: 'standalone_file',
      isOfflineReady: true,
      cachedAssetCount: 1,
      isPersistedStorage,
      usageMB,
      quotaMB,
    };
  }

  if (!('serviceWorker' in navigator)) {
    return {
      mode: 'unsupported',
      isOfflineReady: false,
      cachedAssetCount: 0,
      isPersistedStorage,
      usageMB,
      quotaMB,
    };
  }

  let cachedAssetCount = 0;
  let hasActiveController = Boolean(navigator.serviceWorker.controller);

  try {
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      for (const name of cacheNames) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        cachedAssetCount += keys.length;
      }
    }
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg?.active) {
      hasActiveController = true;
    }
  } catch {
    // Ignore Cache API read errors
  }

  const isOfflineReady = swOfflineReady || (hasActiveController && cachedAssetCount > 0);
  return {
    mode: isOfflineReady ? 'pwa_cached' : 'pwa_installing',
    isOfflineReady,
    cachedAssetCount,
    isPersistedStorage,
    usageMB,
    quotaMB,
  };
}
