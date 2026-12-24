import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ZIP_NAME = 'iba-netlify-pwa.zip';

const EXCLUDED_DIRS = new Set(['dev-dist', 'node_modules', '.git']);
const EXCLUDED_EXTENSIONS = new Set(['.zip', '.pdf']);
const EXCLUDED_FILES = new Set(['vocab-offline.html', '.DS_Store', 'Thumbs.db']);

function shouldExclude(relPosix) {
  const parts = relPosix.split('/');
  if (parts.some((p) => EXCLUDED_DIRS.has(p))) return true;
  if (relPosix.startsWith('assets/aistudio/') || relPosix === 'assets/aistudio') return true;
  const base = parts[parts.length - 1];
  if (EXCLUDED_FILES.has(base)) return true;
  const ext = path.extname(base).toLowerCase();
  if (EXCLUDED_EXTENSIONS.has(ext)) return true;
  return false;
}

function collectFiles(dir, baseDir = dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPosix = path.relative(baseDir, fullPath).split(path.sep).join('/');
    if (shouldExclude(relPosix)) continue;
    if (entry.isDirectory()) {
      collectFiles(fullPath, baseDir, acc);
    } else if (entry.isFile()) {
      acc.push({ fullPath, relPosix });
    }
  }
  return acc;
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('[build-netlify-zip] dist/ does not exist. Run vite build first.');
    process.exit(1);
  }

  const zip = new JSZip();
  const files = collectFiles(DIST_DIR);
  const included = new Set();

  for (const { fullPath, relPosix } of files) {
    const data = fs.readFileSync(fullPath);
    zip.file(relPosix, data);
    included.add(relPosix);
  }

  // Ensure Netlify SPA & PWA headers exist in the bundle
  if (!included.has('_redirects')) {
    zip.file('_redirects', '/* /index.html 200\n');
  }
  if (!included.has('netlify.toml')) {
    zip.file(
      'netlify.toml',
      `[build]\n  publish = "."\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200\n\n[[headers]]\n  for = "/sw.js"\n  [headers.values]\n    Cache-Control = "public, max-age=0, must-revalidate"\n    Service-Worker-Allowed = "/"\n\n[[headers]]\n  for = "/manifest.webmanifest"\n  [headers.values]\n    Cache-Control = "public, max-age=0, must-revalidate"\n    Content-Type = "application/manifest+json; charset=utf-8"\n`
    );
  }

  zip.file(
    'IBA_NETLIFY_PWA_README.txt',
    [
      'IBA — Complete Offline-Ready Learning App (Netlify & PWA)',
      '=========================================================',
      'Includes: Vocabulary, Mathematics, TOEFL Grammar, and Bangla Literature (বর্ণসাথী).',
      '',
      'How to deploy to Netlify (no build step required):',
      '1. Extract this ZIP folder, OR drag & drop the extracted folder directly onto https://app.netlify.com/drop',
      '2. Wait ~10 seconds for Netlify to publish your HTTPS link.',
      '3. Open the link in Chrome (Android/Desktop) or Safari (iOS) and tap "Install App" / "Add to Home Screen".',
      '4. Once opened once, the app caches its full offline bundle automatically via the built-in Service Worker.',
      '',
      'Backup tip:',
      'Use General Settings -> Total App Backup to export or restore Vocabulary, Mathematics, TOEFL, and Bangla Literature progress together.',
      '',
    ].join('\n')
  );

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  const distZip = path.join(DIST_DIR, ZIP_NAME);
  const publicZip = path.join(PUBLIC_DIR, ZIP_NAME);
  fs.writeFileSync(distZip, buffer);
  fs.writeFileSync(publicZip, buffer);

  const sizeMb = (buffer.length / (1024 * 1024)).toFixed(2);
  console.log(`[build-netlify-zip] Built ${ZIP_NAME}: ${files.length} files, ${sizeMb} MB`);
}

main().catch((err) => {
  console.error('[build-netlify-zip] Failed:', err);
  process.exit(1);
});
