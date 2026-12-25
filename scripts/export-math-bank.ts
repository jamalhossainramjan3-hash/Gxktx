import fs from 'node:fs';
import path from 'node:path';
import {
  MATH_MAIN_QUESTIONS,
  MATH_PRACTICE_QUESTIONS,
  MATH_PDF_IMPORT_AUDIT,
} from '../src/data/mathQuestionBank';

const outDir = path.resolve(process.cwd(), 'public', 'data');
const outFile = path.join(outDir, 'math-bank.json');

fs.mkdirSync(outDir, { recursive: true });

const payload = {
  main: MATH_MAIN_QUESTIONS,
  practice: MATH_PRACTICE_QUESTIONS,
  audit: MATH_PDF_IMPORT_AUDIT,
};

fs.writeFileSync(outFile, JSON.stringify(payload), 'utf8');

const sizeKB = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(
  `Generated ${outFile}: ${payload.main.length} main + ${payload.practice.length} practice = ${
    payload.main.length + payload.practice.length
  } total (${sizeKB} KB)`
);
