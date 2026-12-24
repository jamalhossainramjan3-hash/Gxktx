import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const PWA_MANIFEST = {
  id: '/',
  name: 'IBA',
  short_name: 'IBA',
  description:
    'IBA — Unified offline-first learning app for Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature (বর্ণসাথী) with spaced repetition, adaptive practice, and timed mock exams.',
  theme_color: '#0f172a',
  background_color: '#0f172a',
  display: 'standalone' as const,
  display_override: ['standalone', 'minimal-ui'] as ('standalone' | 'minimal-ui')[],
  prefer_related_applications: false,
  orientation: 'any' as const,
  lang: 'en',
  dir: 'ltr' as const,
  categories: ['education', 'books'],
  start_url: '/',
  scope: '/',
  icons: [
    {
      src: '/pwa-192x192.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any',
    },
    {
      src: '/pwa-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'any',
    },
    {
      src: '/pwa-maskable-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
};

const DEV_OFFLINE_SW = `
const DEV_CACHE = 'iba-dev-offline-v11';
const CORE_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/icon.svg',
  '/bornosathi-icon.svg',
];

async function matchCached(req) {
  const exact = await caches.match(req, { ignoreVary: true });
  if (exact) return exact;
  if (req.mode === 'navigate') {
    return (
      (await caches.match('/', { ignoreVary: true })) ||
      (await caches.match('/index.html', { ignoreVary: true })) ||
      (await caches.match(req, { ignoreSearch: true, ignoreVary: true }))
    );
  }
  return undefined;
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(DEV_CACHE).then((cache) =>
      Promise.allSettled(
        CORE_SHELL_URLS.map((url) => cache.add(url).catch(() => {}))
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => {
        const hadOld = keys.some((k) => k !== DEV_CACHE);
        return Promise.all(
          keys
            .filter((k) => k !== DEV_CACHE)
            .map((k) => caches.delete(k))
        ).then(() => hadOld);
      })
      .then(async (hadOld) => {
        await self.clients.claim();
        if (hadOld) {
          const clients = await self.clients.matchAll({ type: 'window' });
          await Promise.all(
            clients.map((client) => client.navigate(client.url).catch(() => {}))
          );
        }
      })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/__vite_ping') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/@id/') ||
    /\.(tsx?|jsx?|mjs|js)$/i.test(url.pathname)
  ) return;
  if (
    url.pathname.startsWith('/assets/aistudio/') ||
    url.pathname.endsWith('.zip') ||
    url.pathname.endsWith('.pdf')
  ) return;

  const isDataJson = url.pathname.startsWith('/data/') && url.pathname.endsWith('.json');
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    /\.(svg|png|ico|woff2?|css|webmanifest|json)$/i.test(url.pathname);

  event.respondWith(
    (async () => {
      const cached = await matchCached(req);
      if (cached && isDataJson) {
        return cached;
      }
      if (cached && isStaticAsset) {
        event.waitUntil(
          fetch(req)
            .then((res) => {
              if (res && res.ok) {
                return caches.open(DEV_CACHE).then((cache) => cache.put(req, res));
              }
            })
            .catch(() => {})
        );
        return cached;
      }

      let timerId;
      try {
        const networkPromise = fetch(req);
        const res = cached
          ? await Promise.race([
              networkPromise,
              new Promise((resolve) => {
                timerId = setTimeout(() => resolve(null), 2000);
              }),
            ])
          : await networkPromise;
        if (timerId) clearTimeout(timerId);

        if (res && res.ok) {
          const clone = res.clone();
          caches.open(DEV_CACHE).then((cache) => cache.put(req, clone)).catch(() => {});
          return res;
        }
        if (cached) {
          return cached;
        }
        return res || Response.error();
      } catch {
        if (timerId) clearTimeout(timerId);
        if (cached) return cached;
        return Response.error();
      }
    })()
  );
});
`;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        useCredentials: true,
        includeAssets: [
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: PWA_MANIFEST,
        workbox: {
          maximumFileSizeToCacheInBytes: 18 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,svg,woff,woff2}'],
          globIgnores: [
            '**/assets/aistudio/**',
            '**/data/**',
            '**/bornosathi-data-*.js',
            '**/bornosathi-dossiers-*.js',
            '**/workDossiers-*.js',
            '**/vocab-engine-*.js',
            '**/vocab-embedded-backup-*.js',
            '**/toefl-data-*.js',
            '**/math-data-*.js',
            '**/*.pdf',
            '**/*.zip',
            '**/iba-netlify-pwa.zip',
            '**/_headers',
            '**/_redirects',
            '**/netlify.toml',
          ],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          navigateFallback: 'index.html',
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/__\/auth/,
            /^\/__\/firebase/,
            /^\/assets\/aistudio\//,
            /\.pdf$/,
            /\.zip$/,
          ],
          ignoreURLParametersMatching: [/.*/],
          runtimeCaching: [
            {
              urlPattern: ({ request, url, sameOrigin }) =>
                sameOrigin &&
                request.mode === 'navigate' &&
                !url.pathname.startsWith('/api/') &&
                !url.pathname.startsWith('/assets/aistudio/') &&
                !url.pathname.endsWith('.pdf') &&
                !url.pathname.endsWith('.zip'),
              handler: 'NetworkFirst',
              options: {
                cacheName: 'iba-nav-runtime',
                networkTimeoutSeconds: 1,
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && url.pathname.startsWith('/data/') && url.pathname.endsWith('.json'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'iba-data-runtime-v2',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && url.pathname.startsWith('/assets/') && !url.pathname.startsWith('/assets/aistudio/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'iba-assets-runtime',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ request, url, sameOrigin }) =>
                sameOrigin &&
                request.mode !== 'navigate' &&
                !url.pathname.startsWith('/assets/') &&
                !url.pathname.startsWith('/api/') &&
                !url.pathname.endsWith('.pdf') &&
                !url.pathname.endsWith('.zip'),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'iba-local-runtime',
                expiration: {
                  maxEntries: 80,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url }) =>
                url.origin === 'https://fonts.googleapis.com' ||
                url.origin === 'https://fonts.gstatic.com',
              handler: 'CacheFirst',
              options: {
                cacheName: 'iba-google-fonts-v1',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
      {
        name: 'dev-offline-pwa',
        apply: 'serve',
        transformIndexHtml(html) {
          if (html.includes('rel="manifest"')) return html;
          return html.replace(
            '</head>',
            '  <link rel="manifest" href="/manifest.webmanifest" crossorigin="use-credentials" />\n  </head>'
          );
        },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (urlPath === '/sw.js') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
              res.setHeader('Service-Worker-Allowed', '/');
              res.end(DEV_OFFLINE_SW);
              return;
            }
            if (urlPath === '/dev-sw.js') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
              res.end(`
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== 'iba-dev-offline-v10').map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => clients.forEach((client) => client.navigate(client.url)))
  );
});
`);
              return;
            }
            if (urlPath === '/manifest.webmanifest') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
              res.setHeader('Cache-Control', 'no-cache');
              res.end(JSON.stringify(PWA_MANIFEST));
              return;
            }
            next();
          });
        },
      },
    ],
    build: {
      chunkSizeWarningLimit: 700,
      rolldownOptions: {
        output: {
          codeSplitting: {
            includeDependenciesRecursively: false,
            groups: [
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 40,
              },
              {
                name: 'vendor-icons',
                test: /node_modules[\\/]lucide-react[\\/]/,
                priority: 40,
              },
              {
                name: 'vendor-zip',
                test: /node_modules[\\/]jszip[\\/]/,
                priority: 40,
              },
              {
                name: 'vocab-embedded-backup',
                test: /src[\\/]data[\\/]embeddedVocabBackup\.json/,
                priority: 35,
              },
              {
                name: 'vocab-data',
                test: /src[\\/]data[\\/](allWords106\.json|wordEnrichmentMaps)/,
                priority: 30,
              },
              {
                name: 'vocab-dict',
                test: /src[\\/]data[\\/](offlineReferenceBank|offlineWordDictionary)/,
                priority: 30,
              },
              {
                name: 'vocab-bangla',
                test: /src[\\/]data[\\/]bangla/,
                priority: 30,
              },
              {
                name: 'vocab-banks',
                test: /src[\\/]data[\\/](mentorQuestionsData|previousQuestions|qbankData)/,
                priority: 30,
              },
              {
                name: 'vocab-engine',
                test: /src[\\/]data[\\/](questionEngine|enrichmentData|generated|curated|naturalSentences)/,
                priority: 25,
              },
              {
                name: 'toefl-data',
                test: /src[\\/]data[\\/]toefl/,
                priority: 25,
              },
              {
                name: 'math-data',
                test: /src[\\/]data[\\/]math/,
                priority: 25,
              },
              {
                name: 'bornosathi-data',
                test: /src[\\/]bangla[\\/]data[\\/]questionBank\.json/,
                priority: 30,
              },
              {
                name: 'bornosathi-dossiers',
                test: /src[\\/]bangla[\\/]data[\\/]workDossiers\.json/,
                priority: 30,
              },
              {
                name: 'bornosathi-ui',
                test: /src[\\/]bangla[\\/](components|data[\\/]studyNotes|BornoSathiApp|hooks)/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'motion/react',
        'canvas-confetti',
        'jszip',
      ],
    },
    server: {
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true,
    },
  };
});
