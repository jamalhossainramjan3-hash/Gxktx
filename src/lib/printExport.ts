import type { ChapterRecord, QuestionRecord } from '../types.ts';
import { SUBCATEGORY_LABELS_BN } from '../types.ts';

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function exportChapterAsPrintablePdf(
  title: string,
  chapter: ChapterRecord | null,
  questions: QuestionRecord[],
  includeAiExplanation = true,
): void {
  const rowsHtml = questions
    .map((q, idx) => {
      const optionsHtml =
        q.options.length > 0
          ? `<ul class="opts">${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>`
          : '';
      const origExp =
        q.originalExplanation && q.originalExplanation !== 'Explanation not available'
          ? `<div class="exp orig"><strong>মূল বইয়ের ব্যাখ্যা:</strong> ${escapeHtml(q.originalExplanation)}</div>`
          : `<div class="exp muted"><strong>মূল বইয়ের ব্যাখ্যা:</strong> Explanation not available</div>`;
      const aiExp =
        includeAiExplanation && q.aiExplanation
          ? `<div class="exp ai"><strong>AI অতিরিক্ত ব্যাখ্যা:</strong> ${escapeHtml(q.aiExplanation)}</div>`
          : '';
      const meta = [
        q.questionType === 'mcq' ? 'MCQ' : 'লিখিত',
        q.writerName,
        q.literaryWork,
        SUBCATEGORY_LABELS_BN[q.subcategory] || q.subcategory,
        q.examNameYear,
        `PDF পৃষ্ঠা ${q.pageNumber}`,
        q.printedPageNumber ? `বই পৃষ্ঠা ${q.printedPageNumber}` : '',
      ]
        .filter(Boolean)
        .join(' · ');

      return `
        <article class="q-card">
          <div class="q-meta">${idx + 1}. ${escapeHtml(meta)}</div>
          <div class="q-text">${escapeHtml(q.questionText)}</div>
          ${optionsHtml}
          <div class="q-ans"><strong>সঠিক উত্তর:</strong> ${escapeHtml(q.correctAnswer || 'উল্লেখ নেই')}</div>
          ${origExp}
          ${aiExp}
        </article>
      `;
    })
    .join('\n');

  const html = `<!doctype html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Noto+Serif+Bengali:wght@500;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: "Hind Siliguri", system-ui, sans-serif;
      color: #0f172a;
      background: #fff;
      margin: 0;
      padding: 28px 32px;
      line-height: 1.6;
      font-size: 13px;
    }
    header {
      border-bottom: 1.5px solid #0f5c6e;
      padding-bottom: 12px;
      margin-bottom: 20px;
    }
    h1 {
      font-family: "Noto Serif Bengali", Georgia, serif;
      font-size: 22px;
      margin: 0 0 4px 0;
      color: #0f172a;
    }
    .sub { font-size: 12px; color: #475569; }
    .q-card {
      break-inside: avoid;
      border-bottom: 1px solid #e2e8f0;
      padding: 12px 0;
    }
    .q-meta { font-size: 11px; color: #64748b; margin-bottom: 4px; }
    .q-text {
      font-family: "Noto Serif Bengali", Georgia, serif;
      font-size: 14.5px;
      font-weight: 600;
      margin-bottom: 6px;
      white-space: pre-wrap;
    }
    .opts {
      margin: 4px 0 8px 0;
      padding-left: 18px;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3px 16px;
    }
    .q-ans {
      font-size: 12.5px;
      color: #065f46;
      margin-bottom: 5px;
    }
    .exp {
      font-size: 12px;
      padding: 6px 10px;
      margin-top: 4px;
      border-radius: 4px;
      white-space: pre-wrap;
    }
    .exp.orig { background: #f8fafc; border: 1px solid #e2e8f0; }
    .exp.ai { background: #f0fdfa; border: 1px solid #ccfbf1; }
    .exp.muted { color: #64748b; font-style: italic; }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(title)}</h1>
    <div class="sub">
      ${chapter?.period ? `যুগ: ${escapeHtml(chapter.period)} · ` : ''}মোট প্রশ্ন: ${questions.length} · প্রস্তুত: ${new Date().toLocaleDateString('bn-BD')} · BornoSathi Study Archive
    </div>
  </header>
  ${rowsHtml || '<p>এই অধ্যায়ে কোনো প্রশ্ন পাওয়া যায়নি।</p>'}
</body>
</html>`;

  // Print via hidden iframe (avoids window.open popup blocks inside iFrames)
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc) return;
  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        if (document.body.contains(iframe)) document.body.removeChild(iframe);
      }, 2000);
    }, 350);
  };

  iframe.onload = triggerPrint;
  // Backup trigger in case onload already fired
  triggerPrint();
}
