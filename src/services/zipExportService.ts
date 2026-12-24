export const NETLIFY_PWA_ZIP_FILENAME = 'iba-netlify-pwa.zip';

/**
 * Fetches the pre-built compact production static bundle (/iba-netlify-pwa.zip)
 * generated from `dist/` containing the entire IBA app (Vocabulary, Mathematics,
 * TOEFL Grammar, manifest, service worker, workbox runtime, icons, and Netlify config).
 *
 * Dynamically imports JSZip only in the rare fallback path where the static archive
 * has not been generated yet.
 */
export async function generateNetlifyDeployZip(): Promise<{
  blob: Blob;
  isProductionBundle: boolean;
}> {
  try {
    const res = await fetch(`/${NETLIFY_PWA_ZIP_FILENAME}`, { cache: 'no-store' });
    if (res.ok) {
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 50000) {
        const header = new Uint8Array(buf.slice(0, 2));
        if (header[0] === 0x50 && header[1] === 0x4b) {
          return {
            blob: new Blob([buf], { type: 'application/zip' }),
            isProductionBundle: true,
          };
        }
      }
    }
  } catch {
    // Fall through to lightweight fallback archive
  }

  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  zip.file('_redirects', '/*    /index.html   200\n');
  zip.file(
    'netlify.toml',
    `[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/manifest.webmanifest"
  [headers.values]
    Content-Type = "application/manifest+json; charset=utf-8"
    Cache-Control = "public, max-age=0, must-revalidate"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Service-Worker-Allowed = "/"
    Cache-Control = "public, max-age=0, must-revalidate"
[[headers]]
  for = "/data/*"
  [headers.values]
    Cache-Control = "public, max-age=3600, stale-while-revalidate=86400"
`
  );

  zip.file(
    'IBA_NETLIFY_PWA_README.txt',
    `=======================================================
   IBA — NETLIFY DEPLOY & PWABUILDER APK GUIDE
=======================================================
Complete offline-ready bundle covering Vocabulary,
Mathematics, TOEFL Grammar, and Bangla Literature.

1. RUN PRODUCTION BUILD LOCALLY (if from source):
   npm install && npm run build

2. DEPLOY TO NETLIFY:
   - Open https://app.netlify.com/drop
   - Drag and drop the dist/ folder (or extracted ${NETLIFY_PWA_ZIP_FILENAME})
   - Open the HTTPS URL and tap "Install App" / "Add to Home Screen".

3. PACKAGE AN ANDROID APK WITH PWABUILDER:
   - Visit https://www.pwabuilder.com
   - Paste your Netlify HTTPS URL and generate your Android package.
=======================================================
`
  );

  const fallbackManifest = {
    id: '/',
    name: 'IBA',
    short_name: 'IBA',
    description:
      'Unified offline-first learning app for Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature.',
    theme_color: '#0f172a',
    background_color: '#0f172a',
    display: 'standalone',
    orientation: 'any',
    lang: 'en',
    dir: 'ltr',
    categories: ['education', 'books'],
    start_url: '/',
    scope: '/',
    icons: [
      { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  zip.file('manifest.webmanifest', JSON.stringify(fallbackManifest, null, 2));

  const blob = await zip.generateAsync({ type: 'blob' });
  return { blob, isProductionBundle: false };
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
