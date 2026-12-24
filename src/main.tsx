import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// In dev preview, if an older service worker was controlling this tab, update it right away
// and reload once when the new service worker takes over so Vite bundle hashes never mismatch.
if (typeof window !== 'undefined' && import.meta.env.DEV && 'serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  if (hadController) {
    navigator.serviceWorker.addEventListener(
      'controllerchange',
      () => {
        try {
          const last = Number(sessionStorage.getItem('iba_sw_reload_ts') || '0');
          if (Date.now() - last > 8000) {
            sessionStorage.setItem('iba_sw_reload_ts', String(Date.now()));
            window.location.reload();
          }
        } catch {
          window.location.reload();
        }
      },
      { once: true }
    );
  }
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
