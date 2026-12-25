import { RawMathQuestionInput } from '../types/math';

export const MATH_COMPOUND_INTEREST_PRACTICE_P1_TO_2: RawMathQuestionInput[] = [
  {
    id: 'ci-p-1',
    originalNumber: 'P1',
    numericOrder: 1,
    collection: 'practice',
    chapter: 'Compound Interest',
    questionEn: 'Tk. 2,000 earns 6% p.a. compounded semiannually. To the nearest Taka, what is the balance after 1 year?',
    questionBn: null,
    options: ['Tk. 2060', 'Tk. 2120', 'Tk. 2122', 'Tk. 2247', 'Tk. 2258'],
    correctIndex: 2,
    correctAnswerNote: '(c) Tk. 2122',
    explanation: 'A = 2000 × (1.03)² = 2000 × 1.0609 = 2121.80 ≈ 2,122 টাকা।',
    examReference: 'MBA 05-06',
    difficulty: 'easy',
  },
  {
    id: 'ci-p-2',
    originalNumber: 'P2',
    numericOrder: 2,
    collection: 'practice',
    chapter: 'Compound Interest',
    questionEn: 'What principal invested today at 10% compounded annually yields Tk. 12,100 in 2 years?',
    questionBn: null,
    options: ['Tk. 10,000', 'Tk. 13,350', 'Tk. 13,310', 'Tk. 14,250', 'Tk. 11,000'],
    correctIndex: 0,
    correctAnswerNote: '(a) Tk. 10,000',
    explanation: 'P = 12,100 / (1.1)² = 12,100 / 1.21 = 10,000 টাকা।',
    examReference: 'BBA 09-10',
    difficulty: 'easy',
  },
];
