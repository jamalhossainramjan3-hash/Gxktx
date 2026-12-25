import { RawMathQuestionInput } from '../types/math';

export const MATH_BOATS_STREAMS_Q1_TO_16: RawMathQuestionInput[] = [
  {
    id: 'bs-q-1',
    originalNumber: '1',
    numericOrder: 1,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'A boat sails m miles upstream at r miles/hr. If the speed of the stream is s miles/hr, how long will it take the boat to return to its starting point?',
    questionBn:
      'একটি নৌকা r মাইল/ঘণ্টা গতিতে m মাইল উজানে চলে। যদি স্রোতের গতি s মাইল/ঘণ্টা হয়, তাহলে নৌকাটি আদি স্থানে ফিরে আসতে কতক্ষণ সময় নেবে?',
    options: ['m / (r + 2s)', 'mr - s', 'm / (r + s)', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) m / (r + 2s)',
    explanation:
      'ধরি, স্থির পানিতে নৌকার গতি x মাইল/ঘণ্টা। স্রোতের বিপরীতে নৌকার গতি = (x − s) মাইল/ঘণ্টা এবং স্রোতের অনুকূলে নৌকার গতি = (x + s) মাইল/ঘণ্টা। প্রশ্নমতে, x − s = r ⇒ x = r + s। সুতরাং স্রোতের অনুকূলে নৌকার গতি = (r + s) + s = (r + 2s) মাইল/ঘণ্টা। ∴ ফেরার সময় = দূরত্ব ÷ গতি = m / (r + 2s) ঘণ্টা।',
    examReference: 'পেট্রোবাংলা এর সহকারী ব্যবস্থাপক ২০১৬',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'bs-q-2',
    originalNumber: '2',
    numericOrder: 2,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'স্থির পানিতে একটি নৌকার গতিবেগ ঘণ্টায় 6 কি.মি.। এরূপ নৌকার স্রোতের অনুকূলে 32 কি.মি. পথ যেতে 4 ঘণ্টা সময় লেগেছে। ফিরে আসার সময় স্রোতের বিপরীতে নৌকাটির কয় ঘণ্টা সময় লাগবে?',
    options: ['6', '8', '9', '10', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 8',
    explanation:
      'ধরি, স্রোতের বেগ = x কি.মি./ঘণ্টা। স্রোতের অনুকূলে নৌকার বেগ = (6 + x) কি.মি./ঘণ্টা। প্রশ্নমতে, 32 / (6 + x) = 4 ⇒ 6 + x = 8 ⇒ x = 2 কি.মি./ঘণ্টা। স্রোতের বিপরীতে নৌকার বেগ = (6 − 2) = 4 কি.মি./ঘণ্টা। ∴ ফিরে আসার সময় = 32 / 4 = 8 ঘণ্টা।',
    examReference: 'রাজধানী উন্নয়ন কর্তৃপক্ষ (রাজউক) এর ইমারত পরিদর্শক ২০১৪',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'bs-q-3',
    originalNumber: '3',
    numericOrder: 3,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'নৌকা ও স্রোতের গতিবেগ যথাক্রমে 18 কি.মি. ও 6 কি.মি.। নদীপথে 48 কি.মি. অতিক্রম করে পুনরায় ফিরে আসতে কত সময় লাগবে?',
    options: ['9 ঘণ্টা', '4 ঘণ্টা', '7 ঘণ্টা', '5 ঘণ্টা', '6 ঘণ্টা'],
    correctIndex: 4,
    correctAnswerNote: '(e) 6 ঘণ্টা',
    explanation:
      'স্রোতের অনুকূলে বেগ = 18 + 6 = 24 কি.মি./ঘণ্টা। স্রোতের প্রতিকূলে বেগ = 18 − 6 = 12 কি.মি./ঘণ্টা। অনুকূলে 48 কি.মি. যেতে সময় = 48 / 24 = 2 ঘণ্টা। প্রতিকূলে 48 কি.মি. যেতে সময় = 48 / 12 = 4 ঘণ্টা। ∴ মোট সময় = 2 + 4 = 6 ঘণ্টা।',
    examReference:
      'কর্ণফুলী গ্যাস ডিস্ট্রিবিউশন কোম্পানী লিমিটেড এর সার্ভেয়ার ২০১২; গ্যাস ট্রান্সমিশন কোম্পানী লিমিটেড এর সহকারী অফিসার (হিসাব/অর্থায়ন) ২০১৬',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-4',
    originalNumber: '4',
    numericOrder: 4,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'স্রোতের বিপরীতে নৌকার বেগ 8 কি.মি./ঘণ্টা এবং স্থির পানিতে নৌকার বেগ 13 কি.মি./ঘণ্টা হলে স্রোতের অনুকূলে 144 কি.মি. অতিক্রম করে পুনরায় পূর্বের স্থানে ফিরে আসতে মোট কত ঘণ্টা সময় লাগবে?',
    options: ['26', '28', '30', '32', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 26',
    explanation:
      'স্থির পানিতে নৌকার বেগ u = 13 কি.মি./ঘণ্টা। স্রোতের বিপরীতে u − v = 8 ⇒ 13 − v = 8 ⇒ v = 5 কি.মি./ঘণ্টা। স্রোতের অনুকূলে বেগ = u + v = 13 + 5 = 18 কি.মি./ঘণ্টা। অনুকূলে সময় = 144 / 18 = 8 ঘণ্টা। প্রতিকূলে সময় = 144 / 8 = 18 ঘণ্টা। ∴ মোট সময় = 8 + 18 = 26 ঘণ্টা।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF) (Junior Auditor-2019)',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-5',
    originalNumber: '5',
    numericOrder: 5,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      "A man rowed 3 miles upstream in 90 minutes. If the river flowed with current of 2 miles per hour, how long did the man's return trip take?",
    questionBn:
      'একজন ব্যক্তি স্রোতের বিপরীতে 90 মিনিটে 3 মাইল অতিক্রম করে। স্রোতের গতিবেগ 2 মাইল/ঘণ্টা হলে, ফিরতি যাত্রায় লোকটির কতক্ষণ সময় লাগবে?',
    options: ['20 minutes', '50 minutes', '30 minutes', '60 minutes'],
    correctIndex: 2,
    correctAnswerNote: '(c) 30 minutes',
    explanation:
      'ধরি, স্থির পানিতে নৌকার গতি x মাইল/ঘণ্টা। 90 মিনিট = 90/60 = 1.5 ঘণ্টা। স্রোতের প্রতিকূলে: (x − 2) × 1.5 = 3 ⇒ x − 2 = 2 ⇒ x = 4 মাইল/ঘণ্টা। স্রোতের অনুকূলে বেগ = 4 + 2 = 6 মাইল/ঘণ্টা। ∴ ফিরতি সময় = 3 / 6 = 1/2 ঘণ্টা = 30 মিনিট।',
    examReference: 'Premier Bank Ltd. Recruitment Test for Trainee Junior Officer (Cash) 2021',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-6',
    originalNumber: '6',
    numericOrder: 6,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'A ferry, when empty, travels twice as fast as when it is full. It travels 20 miles south with a cargo, spends 30 minutes for unloading, and returns to its original port empty in a total of 8 hours, what is the speed of the ferry when it is empty?',
    questionBn:
      'একটি ফেরি যখন খালি থাকে, তখন এটি পূর্ণ হওয়ার চেয়ে দ্বিগুণ দ্রুত ভ্রমণ করে। এটি একটি কার্গো নিয়ে 20 মাইল দক্ষিণে ভ্রমণ করে, আনলোড করার জন্য 30 মিনিট ব্যয় করে এবং মোট 8 ঘণ্টার মধ্যে তার আসল বন্দরে খালি ফিরে আসে; যখন এটি খালি থাকে তখন ফেরির গতি কত?',
    options: ['8 mph', '10 mph', '12 mph', '15 mph', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 8 mph',
    explanation:
      'ধরি, পূর্ণ অবস্থায় ফেরির গতি = x মাইল/ঘণ্টা এবং খালি অবস্থায় = 2x মাইল/ঘণ্টা। আনলোড সময় = 30 মিনিট = 0.5 ঘণ্টা। প্রশ্নমতে, 20/x + 20/(2x) = 8 − 0.5 = 7.5 ⇒ (40 + 20)/(2x) = 7.5 ⇒ 30/x = 7.5 ⇒ x = 4। ∴ খালি অবস্থায় গতি = 2 × 4 = 8 mph।',
    examReference: 'গ্যাস ট্রান্সমিশন কোম্পানী লিমিটেড এর সহকারী ব্যবস্থাপক ২০১৬',
    difficulty: 'medium',
    sourceAuditNote: 'Source Bangla prints "মোট 40 ঘণ্টার মধ্যে" as a typo for "মোট 8 ঘণ্টার মধ্যে".',
  },
  {
    id: 'bs-q-7',
    originalNumber: '7',
    numericOrder: 7,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'একটি নৌকা মালামালসহ যে গতিতে চলে, খালি থাকলে তার দ্বিগুণ গতিতে চলে। নৌকাটি মালামালসহ 40 কি.মি. অতিক্রম করে, দুই ঘণ্টা ব্যয় করে নৌকা থেকে মালামাল নামায় এবং খালি অবস্থায় পূর্বের স্থানে ফিরে আসে। সব মিলিয়ে যদি 17 ঘণ্টা সময় লেগে থাকে, তাহলে খালি অবস্থায় নৌকাটির বেগ কত কি.মি./ঘণ্টা ছিল?',
    options: ['2', '4', '8', '6', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 8',
    explanation:
      'ধরি, মালামালসহ নৌকার বেগ = v কি.মি./ঘণ্টা এবং খালি অবস্থায় = 2v কি.মি./ঘণ্টা। প্রশ্নমতে, 40/v + 2 + 40/(2v) = 17 ⇒ 40/v + 20/v = 15 ⇒ 60/v = 15 ⇒ v = 4। ∴ খালি অবস্থায় বেগ = 2 × 4 = 8 কি.মি./ঘণ্টা।',
    examReference:
      'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF)-এর কার্যালয়ের জুনিয়র অডিটর ২০১৯; কৃষি মন্ত্রণালয়ের সাঁট-মুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর ও বিভিন্ন পদ ২০১৯',
    difficulty: 'medium',
  },
  {
    id: 'bs-q-8',
    originalNumber: '8',
    numericOrder: 8,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'যদি কোনো ব্যক্তি স্রোতের অনুকূলে 6 কি.মি./ঘণ্টা বেগে এবং প্রতিকূলে 2 কি.মি./ঘণ্টা বেগে সাঁতরাতে পারে, তবে স্থির পানিতে তার বেগ কত কি.মি./ঘণ্টা হবে?',
    options: ['4', '2', '5', '6', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 4',
    explanation:
      'ব্যক্তির বেগ + স্রোতের বেগ = 6 কি.মি./ঘণ্টা এবং ব্যক্তির বেগ − স্রোতের বেগ = 2 কি.মি./ঘণ্টা। দুটি সমীকরণ যোগ করে: 2 × ব্যক্তির বেগ = 8 ⇒ স্থির পানিতে ব্যক্তির বেগ = 4 কি.মি./ঘণ্টা।',
    examReference: 'কৃষি মন্ত্রণালয়ের সাঁট-মুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর ও বিভিন্ন পদ ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-9',
    originalNumber: '9',
    numericOrder: 9,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'স্রোতের বিপরীতে একটি নৌকা 52 মিনিটে 13 কি.মি. যেতে পারে। স্রোতের বেগ 4 কি.মি./ঘণ্টা। স্থির পানিতে নৌকার বেগ কত?',
    options: ['19 কি.মি./ঘণ্টা', '23 কি.মি./ঘণ্টা', '13 কি.মি./ঘণ্টা', '11 কি.মি./ঘণ্টা', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 19 কি.মি./ঘণ্টা',
    explanation:
      'স্রোতের বিপরীতে নৌকাটি 52 মিনিটে যায় 13 কি.মি.। ∴ 60 মিনিটে (1 ঘণ্টায়) যায় = (13 × 60) / 52 = 15 কি.মি.। ∴ স্থির পানিতে নৌকার বেগ = প্রতিকূলের বেগ + স্রোতের বেগ = 15 + 4 = 19 কি.মি./ঘণ্টা।',
    examReference: 'তিতাস গ্যাস ফিল্ড কোম্পানি লিমিটেড এর সহকারী অফিসার (জেনারেল) ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-10',
    originalNumber: '10',
    numericOrder: 10,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      "A man's speed with the current of a river is 15 km/h and the speed of the current is 2.5 km/hr. What is the man's speed against the current?",
    questionBn:
      'একটি নদীর স্রোতের সাথে একজন মানুষের গতি 15 কিমি/ঘণ্টা এবং স্রোতের গতিবেগ 2.5 কিমি/ঘণ্টা। স্রোতের বিপরীতে মানুষের গতির গতি কত?',
    options: ['8.5 km/hr', '9 km/hr', '10 km/hr', '12.5 km/hr', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 10 km/hr',
    explanation:
      'ধরি, স্থির পানিতে ব্যক্তির গতি u এবং স্রোতের গতি v = 2.5 km/h। u + v = 15 ⇒ u = 15 − 2.5 = 12.5 km/h। ∴ স্রোতের বিপরীতে গতি = u − v = 12.5 − 2.5 = 10 km/hr।',
    examReference: 'বাংলাদেশ বিমান কর্পোরেশনের সহকারী ব্যবস্থাপক ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-11',
    originalNumber: '11',
    numericOrder: 11,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'A certain river has current of 4 miles per hour. A boat takes twice as long to travel upstream between two points as it does to travel downstream between the same two points. What is the speed of the boat in still water?',
    questionBn:
      'একটি নদীর স্রোতের বেগ 4 mph। দুটি নির্দিষ্ট স্থানের মধ্যে যাতায়াতের সময় কোন নৌকার স্রোতের প্রতিকূলে যেতে যে সময় লাগে তা স্রোতের অনুকূলে যেতে প্রয়োজনীয় সময়ের দ্বিগুণ। স্থির পানিতে নৌকার বেগ কত?',
    options: ['6 miles per hour', '8 miles per hour', '12 miles per hour', 'cannot be determined'],
    correctIndex: 2,
    correctAnswerNote: '(c) 12 miles per hour',
    explanation:
      'ধরি, স্থির পানিতে নৌকার বেগ = v mph এবং দূরত্ব = x মাইল। অনুকূলে বেগ = (v + 4) এবং প্রতিকূলে বেগ = (v − 4)। প্রশ্নমতে, x/(v − 4) = 2 × x/(v + 4) ⇒ 2(v − 4) = v + 4 ⇒ 2v − 8 = v + 4 ⇒ v = 12 mph।',
    examReference: 'IFIC Bank Ltd. (TAO-2018)',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-12',
    originalNumber: '12',
    numericOrder: 12,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'The effective speed of a boat travelling downstream is 20 kmph, whereas it is 10 kmph upstream. What is the speed of the stream current in kmph?',
    questionBn:
      'স্রোতের অনুকূলে নৌকার বেগ 20 kmph এবং স্রোতের প্রতিকূলে নৌকার বেগ 10 kmph। স্রোতের বেগ কত?',
    options: ['3', '4', '5', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 5',
    explanation:
      'ধরি, নৌকার বেগ = x এবং স্রোতের বেগ = y kmph। x + y = 20 এবং x − y = 10। বিয়োগ করে: 2y = 10 ⇒ y = 5 kmph।',
    examReference: 'Dutch-Bangla Bank Ltd. (PO-2015)',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-13',
    originalNumber: '13',
    numericOrder: 13,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'A boat goes 8 km in one hour along the stream and 2 km in one hour against the stream. The speed in km/hr of the stream is —',
    questionBn:
      'একটি নৌকা স্রোত বরাবর এক ঘণ্টায় 8 কি.মি. এবং স্রোতের বিপরীতে এক ঘণ্টায় 2 কি.মি. চলে। স্রোতের গতি ঘণ্টায় কত কি.মি.?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    correctAnswerNote: '(b) 3',
    explanation:
      'ধরি, নৌকার বেগ x এবং স্রোতের বেগ y। x + y = 8 এবং x − y = 2। যোগ করে: 2x = 10 ⇒ x = 5। ∴ y = 8 − 5 = 3 কি.মি./ঘণ্টা।',
    examReference: 'বাংলাদেশ কেমিক্যাল ইন্ডাস্ট্রিজ কর্পোরেশনের সহকারী বাণিজ্যিক কর্মকর্তা ২০২১',
    difficulty: 'easy',
  },
  {
    id: 'bs-q-14',
    originalNumber: '14',
    numericOrder: 14,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionType: 'Source Misplaced (LCM / Periodic Meeting)',
    questionEn:
      'A, B and C start at the same time in the same direction to run around a circular stadium. A completes a round in 252 seconds, B in 308 seconds and C in 198 seconds, all starting at the same point. After what time will they meet again at the starting point?',
    questionBn:
      'A, B, C একই সময়ে একটি বৃত্তাকার মাঠের একই বিন্দু থেকে একই দিক বরাবর এর চারপাশে দৌড়াতে শুরু করল। এরা যথাক্রমে 252, 308 ও 198 সেকেন্ড সময়ে একটি আবর্তন সম্পন্ন করে। কতক্ষণ পরপর এরা শুরুর বিন্দুতে মিলিত হবে?',
    options: [
      '26 minutes and 18 seconds',
      '42 minutes and 36 seconds',
      '45 minutes',
      '46 minutes and 12 seconds',
    ],
    correctIndex: 3,
    correctAnswerNote: '(d) 46 minutes and 12 seconds',
    explanation:
      '252 = 2² × 3² × 7, 308 = 2² × 7 × 11, 198 = 2 × 3² × 11। ল.সা.গু = 2² × 3² × 7 × 11 = 2772 সেকেন্ড। 2772 ÷ 60 = 46 মিনিট 12 সেকেন্ড।',
    examReference: 'Premier Bank Ltd. (TJO-2020)',
    difficulty: 'easy',
    sourceAuditNote:
      'This LCM circular-track problem is printed inside Chapter 18 (Boats and Streams) in the source PDF right after Q13; kept faithfully here.',
  },
  {
    id: 'bs-q-15',
    originalNumber: '15',
    numericOrder: 15,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn:
      'Azam can swim 10 km upstream and 25 km downstream in 12 hours. He can also swim 15 km upstream and 50 km downstream in 20 hours. How many hours will it take for him to cover 17.5 km in downstream if the rate of current increases by 40%?',
    questionBn:
      'আজম স্রোতের প্রতিকূলে 10 কিলোমিটার এবং স্রোতের অনুকূলে 25 কিলোমিটার 12 ঘণ্টায় সাঁতার কাটতে পারে। সে স্রোতের প্রতিকূলে 15 কিলোমিটার এবং স্রোতের অনুকূলে 50 কিলোমিটার 20 ঘণ্টায় সাঁতার কাটতে পারে। যদি স্রোতের গতি 40% বৃদ্ধি পায়, তাহলে স্রোতের অনুকূলে 17.5 কিলোমিটার অতিক্রম করতে তার কত ঘণ্টা সময় লাগবে?',
    options: ['4.5 hours', '4 hours', '3.5 hours', '3 hours', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      'ধরি, স্থির পানিতে আজমের গতি = u এবং স্রোতের গতি = v কি.মি./ঘণ্টা। ১ম শর্তে: 10/(u − v) + 25/(u + v) = 12 ... (i)। ২য় শর্তে: 15/(u − v) + 50/(u + v) = 20 ... (ii)। (i)×2 − (ii): 5/(u − v) = 4 ⇒ u − v = 5/4 = 1.25। (i) এ বসিয়ে: 8 + 25/(u + v) = 12 ⇒ u + v = 25/4 = 6.25। সমাধান করে: u = 15/4 = 3.75 এবং v = 10/4 = 2.5 কি.মি./ঘণ্টা। স্রোতের গতি 40% বাড়লে নতুন স্রোতের বেগ = 2.5 × 1.4 = 3.5 কি.মি./ঘণ্টা। নতুন অনুকূল বেগ = 3.75 + 3.5 = 7.25 = 29/4 কি.মি./ঘণ্টা। ∴ 17.5 কি.মি. যেতে সময় = 17.5 ÷ (29/4) = 70/29 ≈ 2.41 ঘণ্টা।',
    examReference: "IBA (MBA)-May '18",
    difficulty: 'hard',
    sourceAuditNote:
      'Source solution writes 17.4 × 4 / 29 = 2.4 hours as a minor typo for 17.5 × 4 / 29 = 70/29 ≈ 2.41 hours; option (e) None of these is correct either way.',
  },
  {
    id: 'bs-q-16',
    originalNumber: '16',
    numericOrder: 16,
    collection: 'main',
    chapter: 'Boats and Streams',
    questionEn: null,
    questionBn:
      'নৌকা ও স্রোতের বেগ যথাক্রমে ঘণ্টায় 18 কি.মি. ও 6 কি.মি.। নদীপথে 72 কি.মি. অতিক্রম করে পুনরায় ফিরে আসতে কত ঘণ্টা সময় লাগবে?',
    options: ['8', '9', '10', '11', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 9',
    explanation:
      'স্রোতের অনুকূলে বেগ = 18 + 6 = 24 কি.মি./ঘণ্টা। স্রোতের প্রতিকূলে বেগ = 18 − 6 = 12 কি.মি./ঘণ্টা। ∴ অতিক্রম করে পুনরায় ফিরে আসতে মোট সময় = (72 / 24) + (72 / 12) = 3 + 6 = 9 ঘণ্টা।',
    examReference: 'দুর্নীতি দমন কমিশন (দুদক) Assistant Manager নিয়োগ পরীক্ষা ২০১৫',
    difficulty: 'easy',
  },
];
