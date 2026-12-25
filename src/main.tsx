import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { recoverFromStaleChunk } from './utils/lazyRetry';

// Recover automatically (at most once per 15s) when a newly deployed build invalidates old chunk hashes.
if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    void recoverFromStaleChunk();
  });
}

// In dev preview, gently check for a newer service worker without forcing abrupt reloads mid-import.
if (typeof window !== 'undefined' && import.meta.env.DEV && 'serviceWorker' in navigator) {
  void navigator.serviceWorker
    .getRegistration()
    .then((reg) => reg?.update())
    .catch(() => {});
}

createRoot(document.getElementById('root')!).render(<App />);

// Defer service worker registration until after first paint and window load
if (typeof window !== 'undefined') {
  const startSw = () => {
    const run = () => {
      void import('./services/offlineCacheService').then((m) => m.initOfflineServiceWorker());
    };
    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    if (ric) {
      ric(run, { timeout: 2500 });
    } else {
      window.setTimeout(run, 1200);
    }
  };

  if (document.readyState === 'complete') {
    startSw();
  } else {
    window.addEventListener('load', startSw, { once: true });
  }
}
