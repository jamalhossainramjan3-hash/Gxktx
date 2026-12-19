import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { BookSource } from '../types.ts';
import { loadPdfBlob } from './pdfStorage.ts';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const docCache = new Map<string, PDFDocumentProxy>();

export async function openPdfDocument(book: BookSource): Promise<PDFDocumentProxy> {
  const cached = docCache.get(book.id);
  if (cached) return cached;

  // Prefer server/public URL for fast HTTP range streaming if available
  if (book.url) {
    try {
      const task = pdfjsLib.getDocument({
        url: book.url,
        rangeChunkSize: 65536 * 8,
        disableAutoFetch: true,
        disableStream: false,
      });
      const pdf = await task.promise;
      docCache.set(book.id, pdf);
      return pdf;
    } catch (err) {
      console.warn('Failed opening PDF from URL, trying IndexedDB fallback:', err);
    }
  }

  // Fallback to IndexedDB blob
  const blob = await loadPdfBlob(book.id);
  if (blob) {
    const buf = await blob.arrayBuffer();
    const task = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
    const pdf = await task.promise;
    docCache.set(book.id, pdf);
    return pdf;
  }

  throw new Error(
    `PDF ফাইলটি (${book.fileName}) পাওয়া যায়নি। অনুগ্রহ করে ফাইলটি আবার আপলোড করুন।`,
  );
}

export async function getPdfPageCountFromBlob(file: Blob): Promise<number> {
  const buf = await file.arrayBuffer();
  const task = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
  const pdf = await task.promise;
  const count = pdf.numPages;
  await task.destroy();
  return count;
}

export function clearPdfCache(bookId?: string): void {
  if (bookId) {
    const doc = docCache.get(bookId);
    if (doc) {
      doc.cleanup().catch(() => {});
      docCache.delete(bookId);
    }
  } else {
    for (const doc of docCache.values()) {
      doc.cleanup().catch(() => {});
    }
    docCache.clear();
  }
}

export interface RenderedPageImage {
  dataUrl: string;
  base64: string;
  width: number;
  height: number;
}

export async function renderPdfPageToImage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  options: {
    scale?: number;
    rotationOffset?: number;
    splitHalf?: 'full' | 'left' | 'right';
    jpegQuality?: number;
    maxDimension?: number;
  } = {},
): Promise<RenderedPageImage> {
  const {
    scale = 1.6,
    rotationOffset = 0,
    splitHalf = 'full',
    jpegQuality = 0.86,
    maxDimension = 1800,
  } = options;

  const page = await pdf.getPage(pageNumber);
  const baseRotation = (page.rotate + rotationOffset + 360) % 360;
  let viewport = page.getViewport({ scale, rotation: baseRotation });

  // Clamp very large pages to prevent memory spikes or giant payloads
  const maxSide = Math.max(viewport.width, viewport.height);
  if (splitHalf === 'full' && maxSide > maxDimension) {
    const adjustedScale = scale * (maxDimension / maxSide);
    viewport = page.getViewport({ scale: adjustedScale, rotation: baseRotation });
  } else if (splitHalf !== 'full' && Math.max(viewport.width / 2, viewport.height) > maxDimension) {
    const adjustedScale = scale * (maxDimension / Math.max(viewport.width / 2, viewport.height));
    viewport = page.getViewport({ scale: adjustedScale, rotation: baseRotation });
  }

  const fullCanvas = document.createElement('canvas');
  fullCanvas.width = Math.floor(viewport.width);
  fullCanvas.height = Math.floor(viewport.height);
  const ctx = fullCanvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, fullCanvas.width, fullCanvas.height);

  await page.render({
    canvasContext: ctx,
    viewport,
    canvas: fullCanvas,
  }).promise;

  let targetCanvas = fullCanvas;

  if (splitHalf === 'left' || splitHalf === 'right') {
    // Include a small 2% center overlap so questions near the binding crease are never cut off
    const overlap = Math.floor(fullCanvas.width * 0.025);
    const halfWidth = Math.floor(fullCanvas.width / 2) + overlap;
    const sx = splitHalf === 'left' ? 0 : Math.max(0, Math.floor(fullCanvas.width / 2) - overlap);
    const sw = splitHalf === 'left' ? halfWidth : fullCanvas.width - sx;

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = sw;
    cropCanvas.height = fullCanvas.height;
    const cropCtx = cropCanvas.getContext('2d');
    if (cropCtx) {
      cropCtx.fillStyle = '#FFFFFF';
      cropCtx.fillRect(0, 0, sw, fullCanvas.height);
      cropCtx.drawImage(fullCanvas, sx, 0, sw, fullCanvas.height, 0, 0, sw, fullCanvas.height);
      targetCanvas = cropCanvas;
    }
  }

  const dataUrl = targetCanvas.toDataURL('image/jpeg', jpegQuality);
  const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');

  // Clean up GPU/RAM backing
  fullCanvas.width = 0;
  fullCanvas.height = 0;
  if (targetCanvas !== fullCanvas) {
    targetCanvas.width = 0;
    targetCanvas.height = 0;
  }

  page.cleanup();

  return {
    dataUrl,
    base64,
    width: Math.floor(viewport.width),
    height: Math.floor(viewport.height),
  };
}
