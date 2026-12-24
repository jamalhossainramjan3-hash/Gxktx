import { RawMathQuestionInput } from '../types/math';

export const MATH_PIPES_CISTERNS_Q1_TO_24: RawMathQuestionInput[] = [
  {
    id: 'pipe-q-1',
    originalNumber: '1',
    numericOrder: 1,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn: null,
    questionBn: 'একটি বালতির ভেতরের আয়তনে 1.5 লিটার হলে 450 লিটারে কত বালতি পানি হবে?',
    options: ['300 বালতি', '450 বালতি', '500 বালতি', '675 বালতি', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 300 বালতি',
    explanation: '450 লিটারে পানি হবে = 450 ÷ 1.5 = 300 বালতি।',
    examReference: 'বাংলাদেশ গ্যাস ফিল্ডস কোম্পানি লিমিটেড এর সহকারী ম্যানেজার ২০১১',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-2',
    originalNumber: '2',
    numericOrder: 2,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn:
      'Two pipes A and B would fill a tank in 20 and 30 minutes respectively. Both pipes being open, find when A must be turned off so that the tank may be just filled in 15 minutes?',
    questionBn:
      'দুটি পাইপ A এবং B যথাক্রমে 20 এবং 30 মিনিটে একটি ট্যাংক পূর্ণ করে। দুটি পাইপ খোলা থাকলে পাইপ A কখন বন্ধ করলে ট্যাংকটি 15 মিনিটে পূর্ণ হবে?',
    options: ['After 10 mins', 'After 15 mins', 'After 20 mins', 'After 13 mins'],
    correctIndex: 0,
    correctAnswerNote: '(a) After 10 mins',
    explanation:
      'ধরি, x মিনিট পর পাইপ A বন্ধ করা হয়। B পুরো 15 মিনিট খোলা থাকে। প্রশ্নমতে, x/20 + 15/30 = 1 ⇒ x/20 = 1/2 ⇒ x = 10 মিনিট।',
    examReference:
      'Premier Bank Ltd. Recruitment Test for Trainee Junior Officer (Cash) 2021',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-3',
    originalNumber: '3',
    numericOrder: 3,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      "A tank that was 10% full was emptied into a 50-liter bucket. If the oil now fills 40% of the bucket's volume. Then what is half of the capacity of the tank in liters?",
    questionBn:
      '10% পূর্ণ একটি ট্যাংক একটি 50 লিটার বালতিতে খালি করা হলো। এখন যদি তেল দ্বারা বালতির 40% আয়তন পূর্ণ করা হয় তাহলে লিটারে ট্যাংকের ধারণ ক্ষমতার অর্ধেক কত হবে?',
    options: ['50 liters', '100 liters', '150 liters', '200 liters', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 100 liters',
    explanation:
      'বালতির 40% = 50 × 0.40 = 20 লিটার। অর্থাৎ ট্যাংকের 10% = 20 লিটার। ∴ অর্ধেক বা 50% ধারণ ক্ষমতা = 20 × 5 = 100 লিটার।',
    examReference: 'পায়রা বন্দর কর্তৃপক্ষের বিভিন্ন পদ ২০২০',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-4',
    originalNumber: '4',
    numericOrder: 4,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      'A petrol tank is 1/2 full has 8 gallons petrol removed. The tank is then 1/10 full. What is the capacity, in gallons of the tank?',
    questionBn:
      'অর্ধপূর্ণ একটি পেট্রোল ট্যাংকের 8 গ্যালন পেট্রোল অপসারণ করা হলে ট্যাংকটি এখন 1/10 পূর্ণ হলে এর মোট ধারণ ক্ষমতা কত?',
    options: ['40', '15½', '20', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 20',
    explanation:
      'অপসারিত অংশ = 1/2 − 1/10 = 4/10 = 2/5 অংশ। ∴ মোট ধারণ ক্ষমতা = 8 ÷ (2/5) = 20 গ্যালন।',
    examReference: 'পেট্রোবাংলা এর সহকারী ব্যবস্থাপক ২০১৬',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-5',
    originalNumber: '5',
    numericOrder: 5,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn: null,
    questionBn:
      'দুইটি নল দিয়ে একটি চৌবাচ্চা 8 মিনিটে পূর্ণ হয়। নল দুটি খুলে দেয়ার 6 মিনিট পর প্রথম নলটি বন্ধ করে দেয়ায় চৌবাচ্চাটির পূর্ণ হতে আরও 6 মিনিট লাগলে দ্বিতীয় নলটি দিয়ে চৌবাচ্চাটি এককভাবে পূর্ণ করতে কত মিনিট লাগবে?',
    options: ['12', '16', '20', '24', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 24',
    explanation:
      '6 মিনিটে উভয় নলে পূর্ণ = 6/8 = 3/4 অংশ। অবশিষ্ট 1/4 অংশ দ্বিতীয় নল 6 মিনিটে পূর্ণ করে। ∴ দ্বিতীয় নল একা সম্পূর্ণ পূর্ণ করবে 6 × 4 = 24 মিনিটে।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF)-এর কার্যালয়ের জুনিয়র অডিটর ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-6',
    originalNumber: '6',
    numericOrder: 6,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet & Outlet Pipes (Filling & Emptying)',
    questionEn: null,
    questionBn:
      'দুটি নল দিয়ে একটি ট্যাংক যথাক্রমে 12 ও 15 ঘণ্টায় পূর্ণ হয়। তৃতীয় একটি নল দ্বারা সেটা 20 ঘণ্টায় খালি হয়। তিনটি নল একসাথে খুলে দিলে ট্যাংকটি কত সময়ে পূর্ণ হবে?',
    options: ['12 ঘণ্টায়', '10 ঘণ্টায়', '8 ঘণ্টায়', '7 ঘণ্টায়', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 10 ঘণ্টায়',
    explanation:
      'তিনটি নল একত্রে 1 ঘণ্টায় পূর্ণ করে = 1/12 + 1/15 − 1/20 = (5 + 4 − 3)/60 = 6/60 = 1/10 অংশ। ∴ ট্যাংকটি 10 ঘণ্টায় পূর্ণ হবে।',
    examReference:
      'তিতাস গ্যাস ফিল্ড কোম্পানি লিমিটেড এর সহকারী অফিসার (জেনারেল) ২০১৮; বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের স্টোর কিপার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-7',
    originalNumber: '7',
    numericOrder: 7,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet Pipes Working Together',
    questionEn: null,
    questionBn:
      'সম্পূর্ণ খালি একটি চৌবাচ্চা একটি পাইপ লাইন দিয়ে 5 ঘণ্টায় সম্পূর্ণ ভর্তি করা হয়। দ্বিতীয় একটি পাইপ দিয়ে চৌবাচ্চাটি পূর্ণ করতে 3 ঘণ্টা সময় লাগে। দুটি পাইপ একসাথে ব্যবহার করে চৌবাচ্চাটি 2/3 অংশ পূর্ণ করতে সময় লাগবে?',
    options: ['2/5', '3/4', '5/4', '1/2'],
    correctIndex: 2,
    correctAnswerNote: '(c) 5/4',
    explanation:
      'একত্রে 1 ঘণ্টায় পূর্ণ হয় = 1/5 + 1/3 = 8/15 অংশ ⇒ সম্পূর্ণ পূর্ণ হয় 15/8 ঘণ্টায়। ∴ 2/3 অংশ পূর্ণ হতে সময় = (15/8) × (2/3) = 5/4 ঘণ্টা।',
    examReference: 'কর্ণফুলী গ্যাস ডিস্ট্রিবিউশন কোম্পানি লিমিটেড এর টেকনিশিয়ান ২০২৪',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-8',
    originalNumber: '8',
    numericOrder: 8,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn: null,
    questionBn:
      'দুটি পাইপ দ্বারা একটি ট্যাংক 8 মিনিটে পূর্ণ হয়। পাইপ দুটি খুলে দেয়ার 4 মিনিট পর প্রথম পাইপটি বন্ধ করে দেয়ায় ট্যাংক পূর্ণ হতে আরও 6 মিনিট সময় লাগল। প্রত্যেক পাইপ দিয়ে আলাদাভাবে ট্যাংক পূর্ণ হতে কত মিনিট লাগবে?',
    options: ['18 ও 12', '24 ও 12', '15 ও 12', '10 ও 15', '20 ও 23'],
    correctIndex: 1,
    correctAnswerNote: '(b) 24 ও 12',
    explanation:
      '4 মিনিটে পূর্ণ = 4/8 = 1/2 অংশ। অবশিষ্ট 1/2 অংশ ২য় পাইপ 6 মিনিটে পূর্ণ করে ⇒ ২য় পাইপ একা 12 মিনিটে। ১ম পাইপ 1 মিনিটে পূর্ণ করে = 1/8 − 1/12 = 1/24 অংশ ⇒ ১ম পাইপ একা 24 মিনিটে।',
    examReference:
      'কর্ণফুলী গ্যাস ডিস্ট্রিবিউশন কোম্পানি লিমিটেড এর সার্ভেয়ার ২০২৪; বাংলাদেশ পরিসংখ্যান ব্যুরোর পরিসংখ্যান অ্যাসিস্টেন্ট অফিসার ২০১৪',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-9',
    originalNumber: '9',
    numericOrder: 9,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet & Outlet Pipes (Filling & Emptying)',
    questionEn: null,
    questionBn:
      'নল ক দ্বারা একটি ট্যাংক 28 মিনিটে পূর্ণ হয়। নল খ দ্বারা ট্যাংকটি 14 মিনিটে পূর্ণ হয়। নল গ দ্বারা ট্যাংকটি 42 মিনিটে খালি হয়। তিনটি নল একসাথে খুলে দেওয়া হলে, ট্যাংকটি পূর্ণ হতে কত মিনিট লাগবে?',
    options: ['21', '18', '12', '9', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 12',
    explanation:
      'একত্রে 1 মিনিটে পূর্ণ হয় = 1/28 + 1/14 − 1/42 = (3 + 6 − 2)/84 = 7/84 = 1/12 অংশ। ∴ ট্যাংকটি 12 মিনিটে পূর্ণ হবে।',
    examReference: 'NSI (Junior Field Officer-2019)',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-10',
    originalNumber: '10',
    numericOrder: 10,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn:
      'Three pipes P, Q and R together can fill a tank in 6 hours. After working together for 2 hours, R is closed and P and Q filled the remaining part in 7 hours. In how many hours R alone can fill the tank?',
    questionBn:
      'তিনটি পাইপ P, Q এবং R এক সাথে একটি ট্যাংক 6 ঘণ্টায় পূরণ করতে পারে। 2 ঘণ্টা এক সাথে কাজ করার পরে R বন্ধ হয়ে যায় এবং P ও Q 7 ঘণ্টার মধ্যে অবশিষ্ট অংশ পূর্ণ করে। R একা কত ঘণ্টায় ট্যাংক পূরণ করতে পারে?',
    options: ['10', '12', '14', '16', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 14',
    explanation:
      '2 ঘণ্টায় তিনটিতে পূর্ণ = 2/6 = 1/3 অংশ। বাকি 2/3 অংশ P ও Q 7 ঘণ্টায় পূর্ণ করে ⇒ 1 ঘণ্টায় 2/21 অংশ। ∴ R একা 1 ঘণ্টায় পূর্ণ করে = 1/6 − 2/21 = (7 − 4)/42 = 1/14 অংশ ⇒ 14 ঘণ্টায়।',
    examReference:
      'বাখরাবাদ গ্যাস ডিস্ট্রিবিউশন কোম্পানি লি. এর সহকারী ব্যবস্থাপক (একাউন্টস/রাজস্ব/অডিট) ২০১৭',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-11',
    originalNumber: '11',
    numericOrder: 11,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet & Outlet Pipes (Filling & Emptying)',
    questionEn:
      'A pipe fills a tank in p minutes and another pipe fills the tank in q minutes. A different pipe makes the tank empty in r minutes. If all these three pipes are opened then in how many minutes the tank will be full?',
    questionBn:
      'দুটি পাইপ আলাদাভাবে যথাক্রমে p ও q মিনিটে একটি ট্যাংক পূর্ণ করতে পারে। অন্য একটি পাইপ দ্বারা ট্যাংকটি r মিনিটে খালি হয়। সবগুলো পাইপ একত্রে খুলে দিলে কত মিনিটে ট্যাংকটি পূর্ণ হবে?',
    options: [
      '(p + q − q)/pqr',
      '(pq + pr − pq)/pqr',
      '(pq + qr − pr)/pqr',
      'pqr/(qr + pr − pq)',
      'None',
    ],
    correctIndex: 3,
    correctAnswerNote: '(d) pqr/(qr + pr − pq)',
    explanation:
      '1 মিনিটে তিনটি পাইপ পূর্ণ করে = 1/p + 1/q − 1/r = (qr + pr − pq)/pqr অংশ। ∴ সম্পূর্ণ পূর্ণ হতে লাগবে pqr/(qr + pr − pq) মিনিট।',
    examReference: 'বাংলাদেশ সেতু কর্তৃপক্ষের সহকারী পরিচালক ২০২০',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-12',
    originalNumber: '12',
    numericOrder: 12,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn: null,
    questionBn:
      'দুইটি পাইপ একটানা একটি ট্যাংক 20 এবং 24 মিনিটে পূর্ণ করতে পারে এবং অপর একটি পাইপ প্রতি মিনিটে ট্যাংক হতে 3 গ্যালন পানি খালি করতে পারে। তিনটি পাইপ একসাথে খুলে দিলে ট্যাংকটি 15 মিনিটে পূর্ণ হয়। ট্যাংকটির ধারণক্ষমতা কত গ্যালন?',
    options: ['60', '100', '120', '180', 'কোনটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 120',
    explanation:
      'ধরি, ৩য় পাইপ x মিনিটে খালি করে। 1/20 + 1/24 − 1/x = 1/15 ⇒ 1/x = (6 + 5 − 8)/120 = 3/120 = 1/40 ⇒ x = 40 মিনিট। ∴ ধারণক্ষমতা = 40 × 3 = 120 গ্যালন।',
    examReference: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক ২০২৫',
    difficulty: 'medium',
    sourceAuditNote:
      'Source answer circle misprints (a), while the source’s own printed solution correctly calculates 120 gallons = (c).',
  },
  {
    id: 'pipe-q-13',
    originalNumber: '13',
    numericOrder: 13,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet Pipes Working Together',
    questionEn: null,
    questionBn:
      'একটি পাইপ দ্বারা একটি ট্যাংক 3 ঘণ্টায় পূর্ণ হয়। দ্বিতীয় পাইপটি দ্বারা ট্যাংকটি পূর্ণ হতে 6 ঘণ্টা সময় লাগে। দুটি পাইপ একসাথে ছেড়ে দেয়া হলে ট্যাংকটি পূর্ণ হতে কত মিনিট লাগবে?',
    options: ['60', '90', '120', '140', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 120',
    explanation:
      'একত্রে 1 ঘণ্টায় পূর্ণ হয় = 1/3 + 1/6 = 1/2 অংশ ⇒ সম্পূর্ণ পূর্ণ হয় 2 ঘণ্টা বা 120 মিনিটে।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী ক্যাশিয়ার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-14',
    originalNumber: '14',
    numericOrder: 14,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn: null,
    questionBn:
      'একটি পানি পূর্ণ ট্যাংকের 1/6 অংশের পানি পড়ে গেলে 324 লিটার খরচ হলো। তারপর দেখা গেল ট্যাংকের 2/3 অংশ তখনও পূর্ণ রয়েছে। ট্যাংকের ধারণ ক্ষমতা কত লিটার?',
    options: ['1780', '1944', '2044', '3048', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 1944',
    explanation:
      'ট্যাংকের 1/6 অংশ = 324 লিটার। ∴ সম্পূর্ণ ধারণ ক্ষমতা = 324 × 6 = 1944 লিটার।',
    examReference: 'চট্টগ্রাম বন্দর কর্তৃপক্ষের নিম্নমান বহিঃসহকারী ২০১৭',
    difficulty: 'easy',
    sourceAuditNote:
      'As noted in the source, the original exam stem is internally inconsistent (after losing 1/6, 5/6 remains rather than 2/3); the official solution uses 1/6 = 324 ⇒ 1944 liters = (b).',
  },
  {
    id: 'pipe-q-15',
    originalNumber: '15',
    numericOrder: 15,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet Pipes Working Together',
    questionEn: null,
    questionBn:
      'সম্পূর্ণ খালি একটি চৌবাচ্চা একটি পাইপ দিয়ে 5 ঘণ্টায় সম্পূর্ণ ভর্তি করা যায়। দ্বিতীয় একটি পাইপ দিয়ে চৌবাচ্চাটি ভর্তি করা যায় 3 ঘণ্টায়। দুই পাইপ এক সাথে ব্যবহার করে চৌবাচ্চাটির 2/3 অংশ ভর্তি করতে কত সময় লাগবে?',
    options: ['5/4 ঘণ্টা', '2/3 ঘণ্টা', '5/2 ঘণ্টা', '4/5 ঘণ্টা'],
    correctIndex: 0,
    correctAnswerNote: '(a) 5/4 ঘণ্টা',
    explanation:
      'একত্রে 1 ঘণ্টায় পূর্ণ করে = 1/5 + 1/3 = 8/15 অংশ ⇒ সম্পূর্ণ 15/8 ঘণ্টায়। ∴ 2/3 অংশ ভর্তি করতে লাগবে = (15/8) × (2/3) = 5/4 ঘণ্টা।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের উপসহকারী পরিচালক ২০০৯',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-16',
    originalNumber: '16',
    numericOrder: 16,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      'A rectangular fish tank with dimensions 80 cm × 60 cm × 15 cm can be filled with tap A at the rate of 680 cm³ every 2 minutes and can be emptied with tap B at the rate of 140 cm³ every minute. If Jamal leaves both taps open at 2:30 pm, when will the tank be filled to 1/3 its capacity?',
    questionBn:
      'একটি আয়তাকার মাছের ট্যাংকের ধারগুলো যথাক্রমে 80 সে.মি. × 60 সে.মি. × 15 সে.মি. যা ট্যাপ A দ্বারা প্রতি 2 মিনিটে 680 সে.মি.³ পূর্ণ হয় এবং ট্যাপ B দ্বারা প্রতি মিনিটে 140 সে.মি.³ খালি হয়। যদি জামাল উভয় ট্যাপ 2:30 pm এ খোলা রাখে তবে কখন ঐ ট্যাংকের ধারণ ক্ষমতার 1/3 পূর্ণ হবে?',
    options: ['3:45 pm', '4:15 pm', '4:30 pm', '5:15 pm', '5:30 pm'],
    correctIndex: 2,
    correctAnswerNote: '(c) 4:30 pm',
    explanation:
      'ট্যাংকের আয়তন = 80 × 60 × 15 = 72000 সে.মি.³; এর 1/3 = 24000 সে.মি.³। প্রতি মিনিটে নিট ভর্তি = 680/2 − 140 = 340 − 140 = 200 সে.মি.³। সময় = 24000 ÷ 200 = 120 মিনিট = 2 ঘণ্টা। ∴ সময় হবে 2:30 pm + 2 ঘণ্টা = 4:30 pm।',
    examReference: 'জাতীয় নিরাপত্তা গোয়েন্দা সংস্থা (NSI) এর AD ২০২৫',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-17',
    originalNumber: '17',
    numericOrder: 17,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      'A gas tank is 1/5 th full and needs 32 gallons more to be 3/7 th full. What is the capacity of the tank?',
    questionBn:
      'একটি গ্যাস ট্যাংকের 1/5 অংশ পূর্ণ এবং 3/7 অংশ পূর্ণ হওয়ার জন্য আরও 32 গ্যালন গ্যাস প্রয়োজন। ট্যাংকের ধারণক্ষমতা কত?',
    options: ['115', '120', '135', '140'],
    correctIndex: 3,
    correctAnswerNote: '(d) 140',
    explanation:
      'ধরি, ধারণক্ষমতা x গ্যালন। 3x/7 − x/5 = 32 ⇒ (15x − 7x)/35 = 32 ⇒ 8x = 32 × 35 ⇒ x = 140 গ্যালন।',
    examReference: 'IFIC Bank Ltd. (TSO-2019); Islami Bank Bangladesh Ltd. (PO-2019)',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-18',
    originalNumber: '18',
    numericOrder: 18,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      'When n liters of fuel was added to a tank that was already 1/3 full, the tank was filled to 7/9 of its capacity. In terms of n, what is the capacity of the tank, in liters?',
    questionBn:
      '1/3 পূর্ণ একটি ট্যাংকে n লিটার তেল যোগ করা হলে ট্যাংক এর সক্ষমতার 7/9 অংশ পূর্ণ হয়। n এর সাপেক্ষে ট্যাংক এর সক্ষমতা কত?',
    options: ['10n/9', '4n/3', '3n/4', '9n/4', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 9n/4',
    explanation:
      'ধরি, ধারণক্ষমতা C লিটার। n = (7/9 − 1/3)C = (4/9)C ⇒ C = 9n/4 লিটার।',
    examReference: 'পেট্রোবাংলার সহকারী ব্যবস্থাপক (প্রশাসন) ২০২৪',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-19',
    originalNumber: '19',
    numericOrder: 19,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Tank Capacity & Volume Problems',
    questionEn:
      'A pipe can fill up an empty tank in 14 minutes. Another pipe flows out 12 liter of water per minute. If the two pipes are opened together and the empty tank is filled up in 98 minutes, how much water does the tank contain?',
    questionBn:
      'একটি নল কোন একটি খালি চৌবাচ্চাকে 14 মিনিটে পূর্ণ করতে পারে। অপর একটি নল দ্বারা মিনিটে 12 লিটার পানি বের হয়। উভয় নল খোলা থাকলে তা ভর্তি হতে 98 মিনিট নেয়। চৌবাচ্চার ধারণক্ষমতা কত?',
    options: ['178 liter', '184 liter', '192 liter', '196 liter', '216 liter'],
    correctIndex: 3,
    correctAnswerNote: '(d) 196 liter',
    explanation:
      'ধরি, ধারণক্ষমতা x লিটার। (x/14 − 12) × 98 = x ⇒ 7x − 1176 = x ⇒ 6x = 1176 ⇒ x = 196 লিটার।',
    examReference: 'ইউনাইটেড কমার্শিয়াল ব্যাংক (UCB)-এর প্রবেশনারি অফিসার ২০২১',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-20',
    originalNumber: '20',
    numericOrder: 20,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet & Outlet Pipes (Filling & Emptying)',
    questionEn: null,
    questionBn:
      'একটি পানির ট্যাংকের ১ম নল খুলে দিলে ট্যাংকটি 2 ঘণ্টায় পূর্ণ হয়। ২য় ও ৩য় নল খুলে দিলে ট্যাংকটি যথাক্রমে 4 ঘণ্টায় ও 5 ঘণ্টায় খালি হয়। তিনটি নল একত্রে খুলে দিলে খালি ট্যাংকটি কত ঘণ্টায় পূর্ণ হবে?',
    options: ['20', '18', '16', '12', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 20',
    explanation:
      'একত্রে 1 ঘণ্টায় পূর্ণ হয় = 1/2 − 1/4 − 1/5 = (10 − 5 − 4)/20 = 1/20 অংশ। ∴ ট্যাংকটি 20 ঘণ্টায় পূর্ণ হবে।',
    examReference: 'দুর্নীতি দমন কমিশন (দুদক) Assistant Manager নিয়োগ পরীক্ষা ২০১৫',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-21',
    originalNumber: '21',
    numericOrder: 21,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn:
      'A water tank can be filled by two pipes A and B in 60 minutes and 40 minutes respectively. How many minutes will it take to fill the tank from empty state if B is used for half the time, and A and B fill it together for the other half?',
    questionBn:
      'একটি ট্যাংক A এবং B দুটি পাইপ দিয়ে আলাদাভাবে যথাক্রমে 60 মিনিট এবং 40 মিনিটে পূর্ণ করা যায়। খালি অবস্থা থেকে পূর্ণ করার জন্য অর্ধেক সময় B খোলা থাকলে এবং পরবর্তী অর্ধেক সময় A ও B উভয় খোলা থাকলে পূর্ণ হতে মোট সময় কত?',
    options: ['30 minutes', '40 minutes', '42 minutes', '57 minutes', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 30 minutes',
    explanation:
      'ধরি, মোট সময় t মিনিট। (A + B) 1 মিনিটে করে 1/60 + 1/40 = 1/24 অংশ। প্রশ্নমতে, (t/2)(1/40) + (t/2)(1/24) = 1 ⇒ t/80 + t/48 = 1 ⇒ 8t/240 = 1 ⇒ t = 30 মিনিট।',
    examReference: 'Jamuna Bank Ltd. (PO-2012)',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-22',
    originalNumber: '22',
    numericOrder: 22,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn:
      'Three pipes P, Q and R can fill a tank in 6 hours. After working all three together for 2 hours, R is closed and P and Q can fill the remaining part in 7 hours. The number of hours taken by R alone to fill the tank is–',
    questionBn:
      'P, Q, R তিনটি পাইপ একত্রে একটি ট্যাংক 6 ঘণ্টায় পূর্ণ করতে পারে। 2 ঘণ্টা তিনটি পাইপ একত্রে কাজ করার পর R বন্ধ করা হলো এবং P ও Q পরবর্তী 7 ঘণ্টায় বাকি অংশ পূর্ণ করল। R একা ট্যাংকটি কত সময়ে পূর্ণ করতে পারবে?',
    options: ['10', '12', '14', '16', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 14',
    explanation:
      '2 ঘণ্টায় তিনটিতে পূর্ণ = 2/6 = 1/3 অংশ। বাকি 2/3 অংশ P ও Q 7 ঘণ্টায় পূর্ণ করে ⇒ 1 ঘণ্টায় 2/21 অংশ। ∴ R 1 ঘণ্টায় পূর্ণ করে = 1/6 − 2/21 = 1/14 অংশ ⇒ 14 ঘণ্টায়।',
    examReference: 'Islami Bank Bangladesh Ltd. (PO-2017)',
    difficulty: 'medium',
  },
  {
    id: 'pipe-q-23',
    originalNumber: '23',
    numericOrder: 23,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Inlet Pipes Working Together',
    questionEn:
      'Two pipes A and B can fill a tank in 20 and 30 Minutes respectively. If both the pipes are used together, then how long will it take to fill the tank?',
    questionBn:
      'A ও B দুটি নল কোন ট্যাংক যথাক্রমে 20 ও 30 মিনিটে পূর্ণ করতে পারে। দুটি নল একত্রে ট্যাংকটি কত সময়ে পূর্ণ করতে পারবে?',
    options: ['12 min', '15 min', '25 min', '28 min'],
    correctIndex: 0,
    correctAnswerNote: '(a) 12 min',
    explanation: 'প্রয়োজনীয় সময় = (20 × 30)/(20 + 30) = 600/50 = 12 মিনিট।',
    examReference: 'IFIC Bank Ltd. (MTO-2018)',
    difficulty: 'easy',
  },
  {
    id: 'pipe-q-24',
    originalNumber: '24',
    numericOrder: 24,
    collection: 'main',
    chapter: 'Pipes & Cisterns',
    questionType: 'Pipes Opened or Closed Sequentially',
    questionEn:
      'One pipe A can fill the tank in 24 minutes but another pipe B can empty the tank in 40 minutes. If the tank was filled 3/4 of the tank after 9 minutes B closed how much time to need fill the tank if A is running from beginning?',
    questionBn: null,
    options: ['10', '15', '12', '6', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 15',
    explanation:
      '9 মিনিট পর ট্যাংকটি 3/4 অংশ পূর্ণ হলে বাকি থাকে 1/4 অংশ। B বন্ধ করার পর A একা (1/4) × 24 = 6 মিনিটে বাকি অংশ পূর্ণ করে ⇒ শুরু থেকে মোট সময় = 9 + 6 = 15 মিনিট। (বইয়ের বিকল্প হিসাবে 1/4 ÷ (1/24 − 1/40) = 15 মিনিট দেখানো হয়েছে।)',
    examReference: "IBA (MBA)-Dec'21",
    difficulty: 'medium',
    sourceAuditNote:
      'Memory-based source wording is slightly ambiguous (and prints lowercase "pipe a"). Both total time from start after B closes at 9 min (9 + 24×1/4 = 15) and the source’s net-rate step ((1/4)/(1/60) = 15) yield (b) 15.',
  },
];
