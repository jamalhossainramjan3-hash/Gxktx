import { RawMathQuestionInput } from '../types/math';

export const MATH_PARTNERSHIP_Q1_TO_13: RawMathQuestionInput[] = [
  {
    id: 'part-q-1',
    originalNumber: '1',
    numericOrder: 1,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Reserve, Charity & Conditional Profit',
    questionEn: null,
    questionBn:
      'আবু এবং বাবু একটি ব্যবসায় 3 : 2 অনুপাতে বিনিয়োগ করে। যদি মোট লাভের 5% সঞ্চিত রাখা হয় এবং বাকি অংশ থেকে আবু 855 টাকা লভ্যাংশ হিসেবে পায়, তবে ব্যবসায়ের মোট লাভ কত টাকা?',
    options: ['1,425', '1,500', '1,550', '1,575', 'কোনটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 1,500',
    explanation:
      'ধরি, মোট লাভ x টাকা। 5% সঞ্চিত রাখলে বণ্টনযোগ্য লাভ = 0.95x। আবুর অংশ = (3/5) × 0.95x = 855 ⇒ 0.95x = 1425 ⇒ x = 1500 টাকা।',
    examReference: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক ২০২৫',
    difficulty: 'easy',
  },
  {
    id: 'part-q-2',
    originalNumber: '2',
    numericOrder: 2,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Compound Partnership (Different Times)',
    questionEn:
      "A starts business with Tk. 3500 and after 5 months, B joins with A as his partner. After a year, the profit is divided between A and B in the ratio 2 : 3. What is B's contribution in Tk. in the capital?",
    questionBn:
      'A 3500 টাকা দিয়ে ব্যবসা শুরু করে এবং 5 মাস পরে, B তার অংশীদার হিসাবে A এর সাথে যোগ দেয়। এক বছর পর, মুনাফা A এবং B এর মধ্যে 2 : 3 অনুপাতে ভাগ করা হয়। মূলধনে B-এর অবদান কত?',
    options: ['9000', '8500', '8000', '7500', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) 9000',
    explanation:
      'ধরি, B এর মূলধন B টাকা (12 − 5 = 7 মাসের জন্য)। (3500 × 12)/(B × 7) = 2/3 ⇒ 6000/B = 2/3 ⇒ B = 9000 টাকা।',
    examReference: 'সাধারণ বিমা কর্পোরেশনের সহকারী ব্যবস্থাপক ২০২৪',
    difficulty: 'easy',
  },
  {
    id: 'part-q-3',
    originalNumber: '3',
    numericOrder: 3,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn:
      'X, Y and Z share Tk. 1800 in such a way that X has 2.5 times as much as Y, and Y has 4 times as much as Z. How much money (in taka) does Z receive?',
    questionBn: null,
    options: ['120', '132', '145', '200'],
    correctIndex: 0,
    correctAnswerNote: '(a) 120',
    explanation:
      'Y = 4Z এবং X = 2.5Y = 10Z। প্রশ্নমতে, 10Z + 4Z + Z = 1800 ⇒ 15Z = 1800 ⇒ Z = 120 টাকা।',
    examReference: 'তিতাস গ্যাস ট্রান্সমিশন অ্যান্ড ডিস্ট্রিবিউশন কোম্পানি লিমিটেড-এর সহকারী ব্যবস্থাপক (সাধারণ) ২০২১',
    difficulty: 'easy',
  },
  {
    id: 'part-q-4',
    originalNumber: '4',
    numericOrder: 4,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Compound Partnership (Different Times)',
    questionEn:
      "Rina and Shila entered into a partnership with their capitals in the ratio 5 : 6. At the end of 8 months, Rina withdraws her capital. If they receive the profit in the ratio 5 : 9, find how long Shila's capital was used?",
    questionBn:
      'রিনা ও শিলা পার্টনারশিপ করে ব্যবসায় নামে। তাদের মূলধনের অনুপাত 5 : 6। 8 মাস শেষে রিনা তার মূলধন তুলে নেয়। যদি তাদের লভ্যাংশের অনুপাত 5 : 9 হয় তাহলে শিলার মূলধন কত মাসের জন্য ছিল?',
    options: ['12 months', '14 months', '16 months', '18 months'],
    correctIndex: 0,
    correctAnswerNote: '(a) 12 months',
    explanation:
      'ধরি, শিলার বিনিয়োগ কাল t মাস। (5 × 8)/(6 × t) = 5/9 ⇒ 40/(6t) = 5/9 ⇒ t = (40 × 9)/(6 × 5) = 12 মাস।',
    examReference: 'Social Islami Bank Ltd. Recruitment Test for Probationary Officer 2020',
    difficulty: 'easy',
  },
  {
    id: 'part-q-5',
    originalNumber: '5',
    numericOrder: 5,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn: null,
    questionBn:
      'A, B ও C 47,000 টাকায় একটি ব্যবসা শুরু করল। A ব্যবসায়ে B এর থেকে 7,000 টাকা বেশি এবং B, C এর থেকে 5,000 টাকা বেশি দিল। মোট লাভ 9,400 টাকা হলে B-এর লাভ কত?',
    options: ['2,000 টাকা', '3,000 টাকা', '5,000 টাকা', '7,000 টাকা', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 3,000 টাকা',
    explanation:
      'ধরি, C = x, B = x + 5000, A = x + 12000। 3x + 17000 = 47000 ⇒ x = 10000। অনুপাত = 22000 : 15000 : 10000 = 22 : 15 : 10 (সমষ্টি 47)। ∴ B এর লাভ = 9400 × (15/47) = 3,000 টাকা।',
    examReference: 'কৃষি মন্ত্রণালয়ের সাঁট-মুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর ও বিভিন্ন পদ ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'part-q-6',
    originalNumber: '6',
    numericOrder: 6,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Compound Partnership (Different Times)',
    questionEn:
      'Three partners shared their profit in a business in the ratio 8 : 7 : 5. They had partnership for 7 months, 8 months and 14 months respectively. What was the ratio of their investment?',
    questionBn:
      'তিনজন পার্টনার কোন ব্যবসা থেকে 8 : 7 : 5 অনুপাতে লভ্যাংশ শেয়ার করল। তারা যথাক্রমে 7, 8 ও 14 মাস ধরে এই কারবারে ছিল। তাদের বিনিয়োগের অনুপাত কত?',
    options: ['8 : 7 : 5', '56 : 28 : 17', '21 : 28 : 38', '64 : 49 : 20', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 64 : 49 : 20',
    explanation:
      'বিনিয়োগের অনুপাত = (লাভ / সময়) = 8/7 : 7/8 : 5/14। 56 (ল.সা.গু.) দ্বারা গুণ করে পাই 64 : 49 : 20।',
    examReference: 'বাংলাদেশ সেতু কর্তৃপক্ষের সহকারী পরিচালক ২০২০',
    difficulty: 'medium',
  },
  {
    id: 'part-q-7',
    originalNumber: '7',
    numericOrder: 7,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Reserve, Charity & Conditional Profit',
    questionEn: null,
    questionBn:
      'মামুন ও সবুজ একটি অংশীদারি ব্যবসায় 2 : 1 অনুপাতে বিনিয়োগ করে। বছর শেষে তারা তাদের মুনাফা থেকে 900 টাকা গরিবদের দান করে দেয় এবং অবশিষ্ট অনুপাতে ভাগ করে নেয়। সবুজের মুনাফা 2000 টাকা হলে, মোট কত?',
    options: ['6900', '7900', '8900', '5900', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 6900',
    explanation:
      'মামুন : সবুজ = 2 : 1। সবুজের মুনাফা 2000 টাকা হলে মামুনের মুনাফা = 4000 টাকা। ∴ মোট মুনাফা = 4000 + 2000 + 900 = 6900 টাকা।',
    examReference: 'NSI (Junior Field Officer-2019)',
    difficulty: 'easy',
  },
  {
    id: 'part-q-8',
    originalNumber: '8',
    numericOrder: 8,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn: null,
    questionBn:
      'ক, খ ও গ একটি ব্যবসায়ে যথাক্রমে 36000 টাকা; 42000 টাকা এবং 72000 টাকা বিনিয়োগ করে। এক বছর পর মূলধন অনুপাতে লাভ বণ্টিত হয় এবং খ 1400 টাকা লাভ পায়। ক ও গ এর লাভের সমষ্টি কত টাকা?',
    options: ['2500 টাকা', '3000 টাকা', '3300 টাকা', '3600 টাকা', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 3600 টাকা',
    explanation:
      'অনুপাত = 36000 : 42000 : 72000 = 6 : 7 : 12 (সমষ্টি 25)। 7/25 অংশ = 1400 ⇒ মোট লাভ = 5000 টাকা। ∴ ক + গ = 5000 − 1400 = 3600 টাকা।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী ক্যাশিয়ার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'part-q-9',
    originalNumber: '9',
    numericOrder: 9,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Compound Partnership (Different Times)',
    questionEn: null,
    questionBn:
      "‘ক’ ও ‘খ’ একটি ব্যবসা শুরু করে এবং 1 বছর পর উপার্জিত লাভ 12000 টাকা থেকে ‘ক’ 8000 টাকা পায়। যদি ‘ক’ 30000 টাকা 4 মাসের জন্য বিনিয়োগ করে থাকে, তাহলে ‘খ’ সারা বছরের জন্য কত টাকা বিনিয়োগ করেছিল?",
    options: ['5000 টাকা', '6000 টাকা', '6500 টাকা', '7000 টাকা', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 5000 টাকা',
    explanation:
      'ধরি, খ এর বিনিয়োগ x টাকা (12 মাস)। লাভের অনুপাত ক : খ = 8000 : 4000 = 2 : 1। প্রশ্নমতে, (30000 × 4)/(12x) = 2/1 ⇒ 10000/x = 2 ⇒ x = 5000 টাকা।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের স্টোর কিপার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'part-q-10',
    originalNumber: '10',
    numericOrder: 10,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn: null,
    questionBn:
      "‘ক’, ‘খ’ ও ‘গ’ একটি অংশীদারী ব্যবসায়ে যথাক্রমে 7500 টাকা, 8500 টাকা এবং 10500 টাকা বিনিয়োগ করে। বছর শেষে 2120 টাকা লাভ হয়। যদি মূলধন অনুপাতে লাভ বণ্টন হয় তাহলে খ কত টাকা পাবে?",
    options: ['600', '680', '720', '840', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 680',
    explanation:
      'অনুপাত = 7500 : 8500 : 10500 = 15 : 17 : 21 (সমষ্টি 53)। ∴ খ পাবে = 2120 × (17/53) = 680 টাকা।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF)-এর কার্যালয়ের জুনিয়র অডিটর ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'part-q-11',
    originalNumber: '11',
    numericOrder: 11,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn: null,
    questionBn:
      'রুবেল, রবি ও সাকিব মোট 11000 টাকা নিয়ে ব্যবসা আরম্ভ করল। রুবেল ও রবি সমান মূলধন দিলেও সাকিব তাদের প্রত্যেকের চেয়ে 1000 টাকা কম বিনিয়োগ করে। ব্যবসায়ে মোট 1210 টাকা মুনাফা হলে সাকিব কত টাকা পাবে?',
    options: ['300', '330', '400', '440', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 330',
    explanation:
      'ধরি, রুবেল = x, রবি = x, সাকিব = x − 1000। 3x − 1000 = 11000 ⇒ x = 4000। অনুপাত = 4000 : 4000 : 3000 = 4 : 4 : 3 (সমষ্টি 11)। ∴ সাকিবের মুনাফা = 1210 × (3/11) = 330 টাকা।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF) (Junior Auditor-2019)',
    difficulty: 'easy',
  },
  {
    id: 'part-q-12',
    originalNumber: '12',
    numericOrder: 12,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Compound Partnership (Different Times)',
    questionEn:
      'A and B started a partnership business investing some amount in the ratio of 3 : 5. C joined them after six months with an amount equal to that of B. In what proportion should the profit at the end of the first year be distributed among A, B and C?',
    questionBn:
      'A ও B যথাক্রমে 3 : 5 অনুপাতে বিনিয়োগ করে একটি অংশীদারি ব্যবসা শুরু করল। 6 মাস পর B এর সমান বিনিয়োগ করে C যোগদান করল। বছর শেষে A, B, C এর লভ্যাংশের অনুপাত কত হবে?',
    options: ['3 : 5 : 2', '3 : 5 : 6', '6 : 10 : 5', 'Cannot be determined', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 6 : 10 : 5',
    explanation:
      'A : B : C = (3 × 12) : (5 × 12) : (5 × 6) = 36 : 60 : 30 = 6 : 10 : 5।',
    examReference: 'City Bank Ltd. (MTO-2018); Dutch Bangla Bank Ltd. (AO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'part-q-13',
    originalNumber: '13',
    numericOrder: 13,
    collection: 'main',
    chapter: 'Partnership',
    questionType: 'Simple Partnership (Equal Time)',
    questionEn:
      'P, Q and R started a business. P invests 3.5 times as much as Q invests and Q invest one third of what R does. If the gross profit is Tk. 1,545, determine the share of P.',
    questionBn:
      'P, Q এবং R একটি ব্যবসা শুরু করে। P, Q এর 3.5 গুণ এবং Q, R এর 1/3 গুণ বিনিয়োগ করে। যদি লাভ 1545 টাকা হয়, তাহলে P এর শেয়ার?',
    options: ['Tk. 618', 'Tk. 309', 'Tk. 720', 'Tk. 721'],
    correctIndex: 3,
    correctAnswerNote: '(d) Tk. 721',
    explanation:
      'P : Q = 3.5 : 1 এবং Q : R = 1 : 3 ⇒ P : Q : R = 3.5 : 1 : 3 = 7 : 2 : 6 (সমষ্টি 15)। ∴ P এর শেয়ার = 1545 × (7/15) = 721 টাকা।',
    examReference: 'IFIC Bank Ltd. (MTO-2017)',
    difficulty: 'easy',
  },
];
