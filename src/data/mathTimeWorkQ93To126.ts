import { RawMathQuestionInput } from '../types/math';

export const MATH_TIME_WORK_Q93_TO_126: RawMathQuestionInput[] = [
  {
    id: 'tw-q-93',
    originalNumber: '93',
    numericOrder: 93,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Efficiency & Comparative Speed',
    questionEn: null,
    questionBn:
      'রহিম, করিম এবং জামাল একসঙ্গে একটি নির্মাণ প্রকল্পে কাজ করছে। একদিনে জামাল যতটুকু কাজ করে, রহিম ও করিম একত্রে তার দ্বিগুণ কাজ করে। যদি জামাল একা পুরো কাজটি 4 মাসে করতে পারে তবে তিনজন একসঙ্গে কাজ করলে কত দিনে কাজটি শেষ হবে?',
    options: ['30', '40', '50', '60'],
    correctIndex: 1,
    correctAnswerNote: '(b) 40',
    explanation:
      'জামাল 4 মাস বা 120 দিনে করে 1 অংশ ⇒ 1 দিনে 1/120 অংশ। রহিম ও করিম একত্রে 1 দিনে করে = 2 × (1/120) = 1/60 অংশ। তিনজন একত্রে 1 দিনে করে = 1/120 + 1/60 = 3/120 = 1/40 অংশ। ∴ সম্পূর্ণ কাজ 40 দিনে শেষ হবে।',
    examReference: 'বিসিআইসি এর সহকারী প্রশাসনিক কর্মকর্তা ২০২৫',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-94',
    originalNumber: '94',
    numericOrder: 94,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn: null,
    questionBn:
      'দৈনিক 8 ঘণ্টা কাজ করে 47 জন কৃষক 54 দিনে 32 বিঘা জমির ধান কাটতে পারে। দৈনিক কত ঘণ্টা কাজ করলে 141 জন কৃষক 48 দিনে 96 বিঘা জমির ধান কাটতে পারবে?',
    options: ['7', '8', '9', '10', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 9',
    explanation:
      'দৈনিক প্রয়োজনীয় সময় = (8 × 54 × 47 × 96)/(32 × 141 × 48) = 9 ঘণ্টা।',
    examReference: 'বাংলাদেশ পানি উন্নয়ন বোর্ড (BWDB)-এর ডাটা এন্ট্রি অপারেটর ২০১৯',
    difficulty: 'medium',
  },
  {
    id: 'tw-q-95',
    originalNumber: '95',
    numericOrder: 95,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'Distribution of working hours in a factory:\nNumber of Workers | Number of Hours Worked\n20 | 45-50\n15 | 40-44\n25 | 35-39\n16 | 30-34\n4 | 0-29\n80 | Total 3,100\n\nThe number of workers who worked from 40 to 44 hours is x times the numbers who worked up to 34 hours. Where x is?',
    questionBn:
      '(সারণি অনুযায়ী) 40-44 ঘণ্টা কাজ করা শ্রমিকের সংখ্যা 34 ঘণ্টা পর্যন্ত কাজ করা শ্রমিকের x গুণ। x কত?',
    options: ['4', '5', '1.33', '3/4'],
    correctIndex: 3,
    correctAnswerNote: '(d) 3/4',
    explanation:
      '40–44 ঘণ্টা কাজ করা শ্রমিক = 15 জন। 34 ঘণ্টা পর্যন্ত কাজ করা শ্রমিক = 16 + 4 = 20 জন। প্রশ্নমতে, 15 = 20x ⇒ x = 15/20 = 3/4।',
    examReference:
      'Premier Bank Ltd. Recruitment Test for Trainee Junior Officer (Cash) 2021',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-96',
    originalNumber: '96',
    numericOrder: 96,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      '4 mat weavers can weave 4 mats in 4 days. At the same rate, how many mats would be woven by 8 mat weavers in 8 days.',
    questionBn:
      '4 জন তাঁতী 4 দিনে 4টি মাদুর বুনে। 8 জন তাঁতী 8 দিনে কতটি মাদুর বুনবে?',
    options: ['8', '12', '16', '20'],
    correctIndex: 2,
    correctAnswerNote: '(c) 16',
    explanation: '8 জন তাঁতী 8 দিনে বুনবে = (4 × 8 × 8)/(4 × 4) = 16টি মাদুর।',
    examReference: 'IFIC Bank Ltd. (MTO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-97',
    originalNumber: '97',
    numericOrder: 97,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      '5 men can complete a work in 20 days. After 4 days 3 men left. How many more days do the rest of men require to complete the job?',
    questionBn:
      '5 জন লোক একটি কাজ 20 দিনে শেষ করতে পারে। 4 দিন পর 3 জন লোক চলে গেলো। অবশিষ্ট কাজ বাকি লোকজন কত দিনে শেষ করতে পারবে?',
    options: ['40 days', '20 days', '36 days', '24 days'],
    correctIndex: 0,
    correctAnswerNote: '(a) 40 days',
    explanation:
      '4 দিন পর অবশিষ্ট কাজ = 5 × (20 − 4) = 80 জন-দিন। বাকি লোক = 5 − 3 = 2 জন। ∴ সময় লাগবে = 80 ÷ 2 = 40 দিন।',
    examReference: 'IFIC Bank Ltd. (TSO-2019)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-98',
    originalNumber: '98',
    numericOrder: 98,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Leaving, Joining & Sequential Work',
    questionEn:
      'A can do a piece of work in 15 days and B alone can do it in 10 days. B works at it for 5 days and then leaves. A alone can finish the remaining works in?',
    questionBn:
      'A ও B কোন কাজ যথাক্রমে 15 দিন ও 10 দিনে শেষ করতে পারে। 5 দিন কাজ করার পর B চলে যায়। বাকি কাজ A কতদিনে শেষ করতে পারবে?',
    options: ['2', '2.5', '3.5', '3'],
    correctIndex: 1,
    correctAnswerNote: '(b) 2.5',
    explanation:
      'A ও B একত্রে 1 দিনে করে = 1/15 + 1/10 = 1/6 অংশ। 5 দিনে করে = 5/6 অংশ। বাকি কাজ = 1/6 অংশ। A একা করবে = 15 × (1/6) = 2.5 দিনে।',
    examReference: 'IFIC Bank Ltd. (TSO-2019)',
    difficulty: 'medium',
    sourceAuditNote:
      'Source English states "B works at it for 5 days and then leaves" (which yields 7.5 days, not listed), whereas the Bangla version and official solution assume A and B worked together for 5 days, giving (b) 2.5.',
  },
  {
    id: 'tw-q-99',
    originalNumber: '99',
    numericOrder: 99,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Individual & Combined Work Rate',
    questionEn:
      'A can do a piece of work in 4 hours; B and C together can do it in 3 hours, while A and C together can do it in 2 hours. How long will B alone take to do it?',
    questionBn:
      'A একটি কাজ 4 ঘণ্টায় করে। B ও C একত্রে করে 3 ঘণ্টায়। আবার A এবং C একত্রে কাজটি করে 2 ঘণ্টায়। B এর কাজটি একা করতে কতক্ষণ লাগবে?',
    options: ['8 hours', '10 hours', '12 hours', '24 hours', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 12 hours',
    explanation:
      'C এর 1 ঘণ্টার কাজ = 1/2 − 1/4 = 1/4 অংশ। B এর 1 ঘণ্টার কাজ = 1/3 − 1/4 = 1/12 অংশ। ∴ B একা 12 ঘণ্টায় কাজটি করবে।',
    examReference: 'Jamuna Bank Ltd. (PO-2012)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-100',
    originalNumber: '100',
    numericOrder: 100,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Individual & Combined Work Rate',
    questionEn:
      'A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, then the fraction of the work that is left is–',
    questionBn:
      'A একটি কাজ 15 দিনে এবং B একটি কাজ 20 দিনে করতে পারে। তারা একত্রে 4 দিন কাজ করলে, কত অংশ কাজ বাকি থাকবে–',
    options: ['1/4', '1/8', '1/15', '8/15'],
    correctIndex: 3,
    correctAnswerNote: '(d) 8/15',
    explanation:
      'A ও B একত্রে 1 দিনে করে = 1/15 + 1/20 = 7/60 অংশ। 4 দিনে করে = 28/60 = 7/15 অংশ। ∴ বাকি কাজ = 1 − 7/15 = 8/15 অংশ।',
    examReference: 'Dutch Bangla Bank Ltd. (PO-2017); Jamuna Bank Ltd. (PO-2014)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-101',
    originalNumber: '101',
    numericOrder: 101,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'A certain machine produces 8 toys every 4 seconds. If the machine operates without interruption, how many toys will it produce in 2 minutes?',
    questionBn:
      'একটি মেশিন 4 সেকেন্ডে 8টি খেলনা উৎপাদন করে। যদি মেশিনটি একটানা কাজ করে তাহলে 2 মিনিটে কতটি খেলনা উৎপাদন করবে?',
    options: ['60', '120', '240', '480', '960'],
    correctIndex: 2,
    correctAnswerNote: '(c) 240',
    explanation: '2 মিনিট = 120 সেকেন্ড। উৎপাদিত খেলনা = (8/4) × 120 = 240টি।',
    examReference: 'NCC Bank Ltd. (MTO-2011)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-102',
    originalNumber: '102',
    numericOrder: 102,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'A garrison of 500 men had provision for 27 days. After 3 days a reinforcement of 300 men arrived. For how many more days will the remaining food last now?',
    questionBn:
      '500 সদস্যের সৈন্যবহরে 27 দিনের খাদ্য আছে। 3 দিন পর 300 জন যোগ দিল। বাকি খাদ্যে আর কতদিন চলবে?',
    options: ['15', '15.5', '16', '16.5'],
    correctIndex: 0,
    correctAnswerNote: '(a) 15',
    explanation:
      'অবশিষ্ট দিন = 27 − 3 = 24 দিন এবং মোট লোক = 500 + 300 = 800 জন। ∴ খাবার চলবে = (500 × 24)/800 = 15 দিন।',
    examReference: 'IFIC Bank Ltd. (MTO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-103',
    originalNumber: '103',
    numericOrder: 103,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'An industrial loom weaves 0.128 metres of cloth every second. Approximately, how many seconds will it take for the loom to weave 25 metres of cloth?',
    questionBn:
      'একটি তাঁত প্রতি সেকেন্ডে 0.128 মিটার কাপড় তৈরি করে। 25 মিটার কাপড় তৈরিতে কত সেকেন্ড সময় লাগবে?',
    options: ['178', '195', '204', '488', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 195',
    explanation: 'প্রয়োজনীয় সময় = 25 ÷ 0.128 = 25000/128 = 195.3125 ≈ 195 সেকেন্ড।',
    examReference: 'Jamuna Bank Ltd. (PO-2012)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-104',
    originalNumber: '104',
    numericOrder: 104,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'If five students run a mile in 5 minutes, how much time will 50 students take to run a mile?',
    questionBn:
      'যদি 5 জন ছাত্র 5 মিনিটে 1 মাইল দৌড়ায় তাহলে 50 জন ছাত্র 1 মাইল দৌড়াতে কত সময় লাগবে?',
    options: ['10 minutes', '50 minutes', '5 minutes', '20 minutes'],
    correctIndex: 2,
    correctAnswerNote: '(c) 5 minutes',
    explanation:
      'প্রত্যেক ছাত্র আলাদাভাবে একই সাথে দৌড়ায় এবং 5 মিনিটে 1 মাইল অতিক্রম করে। তাই 50 জন ছাত্রেরও 5 মিনিটই লাগবে।',
    examReference: 'IFIC Bank Ltd. (MTO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-105',
    originalNumber: '105',
    numericOrder: 105,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Individual & Combined Work Rate',
    questionEn:
      'A and B can together complete a piece of work in 4 days. If A alone can complete the same work in 12 days, in how many days can B alone complete that work?',
    questionBn:
      'A ও B একত্রে কোন কাজ 4 দিনে করতে পারে যা A একা 12 দিনে করতে পারে। B একা কাজটি কত দিনে করতে পারবে?',
    options: ['5 days', '6 days', '7 days', '8 days'],
    correctIndex: 1,
    correctAnswerNote: '(b) 6 days',
    explanation:
      'B একা 1 দিনে করে = 1/4 − 1/12 = 2/12 = 1/6 অংশ। ∴ সম্পূর্ণ কাজ 6 দিনে করতে পারবে।',
    examReference: 'Premier Bank Ltd. (TJO)-2020',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-106',
    originalNumber: '106',
    numericOrder: 106,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'If it takes 4 hours to dig a hole by 50 workers, how long should it take to dig the same hole by 30 workers?',
    questionBn:
      'একটি গর্ত খনন করতে 50 জন কর্মীর 4 ঘণ্টা সময় লাগে 30 জন কর্মীর জন্য ঐ একই গর্ত খনন করতে কত সময় লাগবে?',
    options: [
      '2 hours 24 minutes',
      '6 hours 12 minutes',
      '5 hours 12 minutes',
      '6 hours 40 minutes',
    ],
    correctIndex: 3,
    correctAnswerNote: '(d) 6 hours 40 minutes',
    explanation:
      '30 জন কর্মীর সময় = (50 × 4)/30 = 20/3 = 6⅔ ঘণ্টা = 6 ঘণ্টা 40 মিনিট।',
    examReference: 'Exim Bank Ltd. (TAO-2018)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-107',
    originalNumber: '107',
    numericOrder: 107,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Men, Women & Boys Equivalence',
    questionEn:
      'If 3 men or 4 women can construct a wall in 44 days, then the number of days that 8 men and 4 women take to construct it is —?',
    questionBn:
      'যদি 3 জন পুরুষ অথবা 4 জন মহিলা 44 দিনে একটি দেয়াল বানাতে পারে তবে 8 জন পুরুষ ও 4 জন মহিলার দেয়ালটিতে বানাতে কত দিন লাগবে।',
    options: ['12 days', '14 days', '16 days', '18 days', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 12 days',
    explanation:
      '4 জন মহিলা ≡ 3 জন পুরুষ। ∴ 8 জন পুরুষ + 4 জন মহিলা = 11 জন পুরুষ। 3 জন পুরুষ করে 44 দিনে ⇒ 11 জন পুরুষ করবে = (3 × 44)/11 = 12 দিনে।',
    examReference: 'ইউনাইটেড কমার্শিয়াল ব্যাংক (UCB)-এর প্রবেশনারি অফিসার ২০২১',
    difficulty: 'easy',
    sourceAuditNote:
      'Source Bangla translation misprints "4 জন পুরুষ ও 4 জন মহিলা" instead of "8 men and 4 women".',
  },
  {
    id: 'tw-q-108',
    originalNumber: '108',
    numericOrder: 108,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Individual & Combined Work Rate',
    questionEn:
      'Mr. X can do a job in 8 days and his son can do it in 12 days. How many days will it take them to complete the job if they work together?',
    questionBn:
      'জনাব X একটি কাজ 8 দিনে এবং তার ছেলে করে 12 দিনে। তারা কাজটি একত্রে করলে কত দিন লাগবে কাজটি শেষ করতে?',
    options: ['5', '24/5', '10', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 24/5',
    explanation:
      'একত্রে 1 দিনে করে = 1/8 + 1/12 = 5/24 অংশ। ∴ সম্পূর্ণ কাজ 24/5 দিনে শেষ হবে।',
    examReference: 'Dutch-Bangla Bank Ltd. (PO-2015)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-109',
    originalNumber: '109',
    numericOrder: 109,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Leaving, Joining & Sequential Work',
    questionEn:
      'Mujahid can do a work in 8 days, while his colleagues Asad takes 12 days and Mithun takes 16 days to complete the same. Mujahid and Asad started the work and after few days Asad left the work keeping it incomplete. Rest of the work was completed by Mujahid and Mithun in 2 days. How long it took to complete the whole work?',
    questionBn:
      'মুজাহিদ কোন কাজ 8 দিনে করতে পারে। তার কলিগ আসাদ ও মিঠুন কাজটি যথাক্রমে 12 দিন ও 16 দিনে করতে পারে। মুজাহিদ ও আসাদ একত্রে কাজটি শুরু করে এবং কয়েকদিন পর আসাদ ছেড়ে দেয়। বাকি কাজ মিঠুন ও মুজাহিদ 2 দিনে শেষ করে। পুরো কাজটি শেষ করতে কতদিন লাগে?',
    options: ['4 days', '5 days', '6 days', '8 days'],
    correctIndex: 1,
    correctAnswerNote: '(b) 5 days',
    explanation:
      'শেষ 2 দিনে মুজাহিদ ও মিঠুন করে = 2 × (1/8 + 1/16) = 3/8 অংশ। পূর্বে সম্পন্ন কাজ = 1 − 3/8 = 5/8 অংশ। মুজাহিদ ও আসাদ 1 দিনে করে = 1/8 + 1/12 = 5/24 অংশ ⇒ 5/8 অংশ করতে লাগে = (5/8) ÷ (5/24) = 3 দিন। ∴ মোট সময় = 3 + 2 = 5 দিন।',
    examReference: 'IFIC Bank Ltd. (TAO-2018)',
    difficulty: 'medium',
  },
  {
    id: 'tw-q-110',
    originalNumber: '110',
    numericOrder: 110,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'One baker can bake either 2 large cakes or 35 small cakes per hour. How many bakers are needed to bake 20 large cakes and 700 small cakes in 3 hours?',
    questionBn:
      'একজন বেকার ঘণ্টায় 2টি বড় কেক বা 35টি ছোট কেক তৈরি করতে পারে। এরূপ কতজন বেকার 3 ঘণ্টায় 20টি বড় কেক ও 700টি ছোট কেক তৈরি করতে পারবে?',
    options: ['12', '15', '8', '10', 'None of these'],
    correctIndex: 3,
    correctAnswerNote: '(d) 10',
    explanation:
      '2টি বড় কেক ≡ 35টি ছোট কেক ⇒ 20টি বড় কেক ≡ 350টি ছোট কেক। মোট = 350 + 700 = 1050টি ছোট কেক। 3 ঘণ্টায় প্রয়োজনীয় বেকার = 1050 ÷ (3 × 35) = 10 জন।',
    examReference: 'United Commercial Bank Ltd. (MTO-2017)',
    difficulty: 'medium',
  },
  {
    id: 'tw-q-111',
    originalNumber: '111',
    numericOrder: 111,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Efficiency & Comparative Speed',
    questionEn:
      'P works twice as fast as Q. If Q can complete a work in 12 days independently, the number of days in which P and Q can together finish the work is :',
    questionBn:
      'Q এর তুলনায় P দুইগুণ দ্রুত কাজ করে। যদি Q কোন কাজ 12 দিনে সম্পন্ন করে, তবে P ও Q একত্রে কাজটি কতদিনে শেষ করতে পারবে?',
    options: ['4 days', '6 days', '3 days', '5 days'],
    correctIndex: 0,
    correctAnswerNote: '(a) 4 days',
    explanation:
      'Q করে 12 দিনে ⇒ P করে 6 দিনে। একত্রে 1 দিনে করে = 1/6 + 1/12 = 1/4 অংশ। ∴ সম্পূর্ণ কাজ 4 দিনে শেষ হবে।',
    examReference: 'Islami Bank Bangladesh Ltd. (PO-2019)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-112',
    originalNumber: '112',
    numericOrder: 112,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'Rashed can stuff advertising circulars into envelopes at the rate of 45 envelopes per minute and Reena requires a minute and a half to stuff the same number of envelopes. Working together, how long will it take Rashed and Reena to stuff 300 envelopes?',
    questionBn:
      'রাশেদ প্রতি মিনিটে 45টি খাম ভর্তি করে এবং রিনা দেড় মিনিটে 45টি খাম ভর্তি করে। একসাথে কাজ করলে 300টি খাম পূর্ণ করতে কত সময় লাগবে?',
    options: [
      '15 minutes',
      '4 minutes',
      '3 minutes 30 seconds',
      '3 minutes 20 seconds',
      '2 minutes',
    ],
    correctIndex: 1,
    correctAnswerNote: '(b) 4 minutes',
    explanation:
      'রাশেদ 1 মিনিটে 45টি এবং রিনা 1 মিনিটে 45 ÷ 1.5 = 30টি খাম ভরে। একত্রে 1 মিনিটে 75টি। ∴ 300টি ভরতে সময় = 300 ÷ 75 = 4 মিনিট।',
    examReference: 'NCC Bank Ltd. (MTO-2011)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-113',
    originalNumber: '113',
    numericOrder: 113,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'Susan can type 10 pages in 5 minutes. Mary can type 5 pages in 10 minutes. Working together how many pages can they type in 30 minutes?',
    questionBn:
      'সুশান 5 মিনিটে 10 পৃষ্ঠা টাইপ করতে পারে। মেরি 10 মিনিটে 5 পৃষ্ঠা টাইপ করতে পারে। তারা একত্রে 30 মিনিটে কত পৃষ্ঠা টাইপ করতে পারবে?',
    options: ['15', '25', '45', '75'],
    correctIndex: 3,
    correctAnswerNote: '(d) 75',
    explanation:
      'সুশান 1 মিনিটে 2 পৃষ্ঠা এবং মেরি 1/2 পৃষ্ঠা। একত্রে 1 মিনিটে 5/2 পৃষ্ঠা। ∴ 30 মিনিটে টাইপ করবে = 30 × (5/2) = 75 পৃষ্ঠা।',
    examReference: 'IFIC Bank Ltd. (MTO-2018)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-114',
    originalNumber: '114',
    numericOrder: 114,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Wages, Payments & Work Sharing',
    questionEn:
      "The wages of 10 workers for six-day week is Tk. 1200. What is the one day's wages of 4 workers?",
    questionBn:
      'সপ্তাহের ছয় কর্মদিবসে 10 জন শ্রমিকের মোট মজুরি 1200 টাকা। 4 জন শ্রমিকের দৈনিক মজুরি কত?',
    options: ['40', '32', '80', '24'],
    correctIndex: 2,
    correctAnswerNote: '(c) 80',
    explanation: '4 জন শ্রমিকের 1 দিনের মজুরি = (1200 × 4)/(10 × 6) = 80 টাকা।',
    examReference: 'IFIC Bank Ltd. (TSO-2019)',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-115',
    originalNumber: '115',
    numericOrder: 115,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Efficiency & Comparative Speed',
    questionEn:
      'Three workers can do a job in 12 days. Two of the workers work twice as fast as the third. How long would it take one of the faster workers to do the job himself?',
    questionBn:
      'তিনজন কর্মী একটি কাজ 12 দিনে শেষ করতে পারে। এদের মধ্যে দুজনের প্রত্যেকে তৃতীয় জনের দ্বিগুণ দক্ষতা সম্পন্ন। দক্ষতর দুজনের মধ্যে যে কোন একজন কাজটি কত দিনে শেষ করতে পারবে?',
    options: ['24', '30', '32', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 30',
    explanation:
      'ধরি, দক্ষতর একজন কর্মী x দিনে করে; তাহলে তৃতীয় কর্মী 2x দিনে করে। 2/x + 1/(2x) = 1/12 ⇒ 5/(2x) = 1/12 ⇒ x = 30 দিন।',
    examReference: 'IFIC Bank Ltd. (MTO-2018)',
    difficulty: 'medium',
  },
  {
    id: 'tw-q-116',
    originalNumber: '116',
    numericOrder: 116,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'x men can do a work in h hours, if 2 men leave the work, the additional men required to complete the work is.',
    questionBn:
      'x জন লোক একটি কাজ h ঘণ্টায় করতে পারে। যদি 2 জন লোক কাজ ছেড়ে চলে যায়, তবে কাজটি সম্পন্ন করতে অতিরিক্ত কত ঘণ্টা সময়ের প্রয়োজন হবে?',
    options: ['h/(x − 2)', '2h/(x − 2)', '(x − 2)/h', '2hx', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 2h/(x − 2)',
    explanation:
      'নতুন লোকসংখ্যা = (x − 2) জন। নতুন সময় T₂ = xh/(x − 2) ঘণ্টা। ∴ অতিরিক্ত সময় = xh/(x − 2) − h = 2h/(x − 2) ঘণ্টা।',
    examReference: "IBA (MBA)-Dec'19",
    difficulty: 'medium',
    sourceAuditNote:
      'Source misprints "additional men required" (and Bangla "কতজন লোকের") instead of "additional hours required"; the solution computes additional time = 2h/(x − 2).',
  },
  {
    id: 'tw-q-117',
    originalNumber: '117',
    numericOrder: 117,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Machines, Production & Rate Problems',
    questionEn:
      'The elevator in an eleven-storied office building travels at the rate of one floor per 1/4 minute, which allows time for picking up and letting down passengers. At the main floor and at the top floor the operator stops for 1 minute. How many complete (return) trips will the operator makes during a 7 hour period?',
    questionBn:
      'একটি এগারো তলা অফিস বিল্ডিং এর এলিভেটর প্রতি 1/4 মিনিটে এক তলা উঠায়, যা যাত্রীদের উঠানো ও নামানোর জন্যও সময় দেয়। মেইন তলা ও উপরের তলায় অপারেটর 1 মিনিটের জন্য থামে। 7 ঘণ্টা সময়কালে অপারেটর কয়টি সম্পূর্ণ (ফেরত) ট্রিপ করবে?',
    options: ['50', '60', '80', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 60',
    explanation:
      '11 তলা ভবনে 10 তলা ওঠা ও 10 তলা নামা = 20 তলা। চলাচলে সময় = 20 × (1/4) = 5 মিনিট। নিচে ও উপরে বিরতি = 2 মিনিট। প্রতি ট্রিপ = 7 মিনিট। 7 ঘণ্টা = 420 মিনিটে সম্পূর্ণ ট্রিপ = 420 ÷ 7 = 60টি।',
    examReference: 'পেট্রোবাংলা এর সহকারী ব্যবস্থাপক ২০১৬',
    difficulty: 'medium',
  },
  {
    id: 'tw-q-118',
    originalNumber: '118',
    numericOrder: 118,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Leaving, Joining & Sequential Work',
    questionEn:
      'Three workers A, B, C working individually can complete a task in 30 days, 15 days and 10 days respectively. If A starts the task alone, and B and C helps A on every 2nd and 3rd day respectively, on which day will the task to be completed?',
    questionBn:
      'তিনজন কর্মী A, B, C আলাদাভাবে একটি কাজ যথাক্রমে 30 দিন, 15 দিন এবং 10 দিনে সম্পন্ন করতে পারে। যদি A একা কাজটি শুরু করে এবং B ও C যথাক্রমে প্রতি ২য় ও ৩য় দিনে A কে সাহায্য করে, তাহলে কাজটি কত দিনে সম্পন্ন হবে?',
    options: ['10th', '12th', '14th', '15th', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      '1 দিনের কাজ: A = 1/30, B = 2/30, C = 3/30। B প্রতি ২য় দিনে (২, ৪, ৬, ৮, ১০ম দিন) এবং C প্রতি ৩য় দিনে (৩, ৬, ৯ম দিন) সাহায্য করে। 11 দিন শেষে মোট কাজ = 11×(1/30) + 5×(2/30) + 3×(3/30) = (11 + 10 + 9)/30 = 30/30 = 1। ∴ কাজটি 11তম দিনে সম্পন্ন হবে (সঠিক উত্তর None of these)।',
    examReference: "IBA (MBA)-May'18",
    difficulty: 'hard',
    sourceAuditNote:
      'Source marks (b) 12th using a flawed 3-day repeating cycle (A, A+B, A+C) that omits day 4 (A+B) and day 6 (A+B+C). Correctly evaluated (identical to Q.91), the task completes on the 11th day, so (e) None of these is correct.',
  },
  {
    id: 'tw-q-119',
    originalNumber: '119',
    numericOrder: 119,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Wages, Payments & Work Sharing',
    questionEn: null,
    questionBn:
      'একটি প্রতিষ্ঠান দৈনিক 8 ঘণ্টার কাজের মজুরি ঘণ্টা প্রতি 250 টাকা। কোন শ্রমিক 8 ঘণ্টার বেশি কাজ করলে, শুধু অতিরিক্ত কর্মঘণ্টার জন্য স্বাভাবিক মজুরির 1.5 গুণ হারে টাকা পায়। কোন শ্রমিক যদি একদিনে 11 ঘণ্টা কাজ করে তবে সে কত টাকা মজুরি পাবে?',
    options: ['1125', '1500', '2000', '3125', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 3125',
    explanation:
      '8 ঘণ্টার স্বাভাবিক মজুরি = 8 × 250 = 2000 টাকা। অতিরিক্ত 3 ঘণ্টার মজুরি = 3 × (250 × 1.5) = 3 × 375 = 1125 টাকা। ∴ মোট মজুরি = 2000 + 1125 = 3125 টাকা।',
    examReference: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক ২০২৫',
    difficulty: 'easy',
  },
  {
    id: 'tw-q-120',
    originalNumber: '120',
    numericOrder: 120,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Wages, Payments & Work Sharing',
    questionEn:
      'A man can build a hut in 9 days; a woman can build the same hut in 12 days and a boy can build that hut in 18 days. After working together for 2 days, the man left and the woman & the boy continued the work for 2 days. After that the woman left too and the boy finished the rest of the work. If the total wage for this work is BDT 7910, how much the boy should receive based on the number of days worked?',
    questionBn:
      'একজন পুরুষ একটি কুঁড়েঘর 9 দিনে তৈরি করতে পারে। একজন মহিলা একই কুঁড়েঘর 12 দিনে তৈরি করতে পারে এবং একজন ছেলে সেটি 18 দিনে তৈরি করতে পারে। একসাথে 2 দিন কাজ করার পর পুরুষটি চলে গেল এবং মহিলা ও ছেলেটি আরও 2 দিন কাজ চালিয়ে গেল। এরপর মহিলাটিও চলে গেল এবং ছেলেটি বাকি কাজ শেষ করলো। যদি এই কাজের মোট মজুরি 7910 টাকা হয়, তাহলে ছেলেটি কত টাকা পাবে তার কাজের দিনের সংখ্যার ভিত্তিতে?',
    options: ['BDT 2260', 'BDT 3390', 'BDT 4520', 'BDT 5085', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      'প্রথম 2 দিনে তিনজন করে = 2(1/9 + 1/12 + 1/18) = 1/2 অংশ। পরের 2 দিনে মহিলা ও ছেলে করে = 2(1/12 + 1/18) = 5/18 অংশ। মোট সম্পন্ন = 1/2 + 5/18 = 7/9 অংশ। বাকি 2/9 অংশ ছেলেটি করে 18 × (2/9) = 4 দিনে। কাজের দিন: পুরুষ 2, মহিলা 4, ছেলে 6 (মোট 12 দিন)। ∴ ছেলেটি পাবে = (6/12) × 7910 = 3955 টাকা।',
    examReference: "IBA (MBA)-May'18",
    difficulty: 'hard',
  },
  {
    id: 'tw-q-121',
    originalNumber: '121',
    numericOrder: 121,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'If 30 men renovate 1/2 of room space in 120 days, how many days would 80 men require to renovate 1/3 of the remaining room space, assuming each person work at the same rate?',
    questionBn:
      'যদি 30 জন লোক একটি ঘরের 1/2 অংশ 120 দিনে সংস্কার করে, তাহলে অবশিষ্ট ঘরের 1/3 অংশ সংস্কার করতে 80 জন লোকের কতদিন লাগবে, যদি প্রত্যেক ব্যক্তি একই গতিতে কাজ করে?',
    options: ['15', '30', '60', '120', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 15',
    explanation:
      'অবশিষ্ট = 1/2 অংশ; এর 1/3 = 1/6 অংশ। 80 জন লোকের 1/6 অংশ করতে সময় = (120 × 30 × 2)/(80 × 6) = 15 দিন।',
    examReference: "IBA (MBA)-May'18",
    difficulty: 'medium',
  },
  {
    id: 'tw-q-122',
    originalNumber: '122',
    numericOrder: 122,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Men, Women & Boys Equivalence',
    questionEn:
      'Working 11 hours/day, 24 men and 33 women can complete the construction of a road in 78 days. The working capacity of 3 women equals to that of 1 man. Now, the authority decides that the road is to be constructed in 55 days by working 13 hours/day. If there are only 27 women present, how many men will be needed?',
    questionBn:
      'প্রতিদিন 11 ঘণ্টা কাজ করে 24 জন পুরুষ এবং 33 জন মহিলা 78 দিনে একটি রাস্তা নির্মাণ সম্পন্ন করতে পারে। 3 জন মহিলার কাজের ক্ষমতা 1 জন পুরুষের সমান। এখন, কর্তৃপক্ষ সিদ্ধান্ত নিয়েছে যে রাস্তাটি 55 দিনের মধ্যে প্রতিদিন 13 ঘণ্টা কাজ করে তৈরি করতে হবে। যদি 27 জন মহিলা উপস্থিত থাকে, তবে কতজন পুরুষের প্রয়োজন হবে?',
    options: ['33', '45', '87', '99', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 33',
    explanation:
      '1M = 3W। প্রথম দলের জনবল = 24 × 3 + 33 = 105W। ধরি, অতিরিক্ত প্রয়োজনীয় পুরুষদের সমতুল্য মহিলা = x। 78 × 11 × 105 = 55 × 13 × (27 + x) ⇒ 27 + x = 126 ⇒ x = 99W। ∴ পুরুষ লাগবে = 99 ÷ 3 = 33 জন।',
    examReference: "IBA (MBA)-May'18",
    difficulty: 'hard',
    sourceAuditNote: "Source English prints 'It there only' instead of 'If there are only'.",
  },
  {
    id: 'tw-q-123',
    originalNumber: '123',
    numericOrder: 123,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'Twelve workers fold 60 sheets of cloth in 9 minutes. If each worker has the same constant rate of folding, how long will it take for 27 workers to fold 180 clothes?',
    questionBn:
      '12 জন শ্রমিক 9 মিনিটে 60টি কাপড় ভাঁজ করেন। যদি প্রতিটি শ্রমিকের কাপড় ভাঁজ করার হার একই হয়, তাহলে 27 জন শ্রমিকের 180টি কাপড় ভাঁজ করতে কত সময় লাগবে?',
    options: ['8', '9', '11', '14', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      '27 জন শ্রমিকের 180টি কাপড় ভাঁজ করতে সময় = (9 × 12 × 180)/(60 × 27) = 12 মিনিট।',
    examReference: "IBA (MBA)-Dec'24",
    difficulty: 'easy',
  },
  {
    id: 'tw-q-124',
    originalNumber: '124',
    numericOrder: 124,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'Apu got a contract to complete a project in 40 days. He engaged 15 workers who could complete the work in 40 days. However, after working for a few days, 5 workers wanted to leave the job. After how many days can Apu grant leave to these 5 worker, so that the project is completed on time?',
    questionBn:
      'অপু একটি প্রকল্পের কাজ 40 দিনের মধ্যে শেষ করার জন্য একটি চুক্তি পেয়েছিলেন। তিনি 15 জন শ্রমিক নিয়োগ করেছিলেন যারা কাজটি 40 দিনের মধ্যে শেষ করতে পারতেন। তবে, কয়েকদিন কাজ করার পর, 5 জন শ্রমিক কাজটি ছেড়ে চলে যেতে চাইলেন। অপু কতদিন পর এই 5 জন শ্রমিককে ছুটি দিতে পারবেন যাতে প্রকল্পটি সময় মতো শেষ হয়?',
    options: ['20', '25', '27', '30', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      '15 জন শ্রমিক মিলে ঠিক 40 দিনেই কাজটি করতে পারে এবং কোনো অতিরিক্ত শ্রমিক নিয়োগ দেওয়া হয়নি। তাই নির্ধারিত 40 দিনের আগে কাউকেই ছুটি দেওয়া যাবে না (40 দিন পর ছুটি দেওয়া সম্ভব)।',
    examReference: "IBA (MBA)-Dec'24",
    difficulty: 'easy',
  },
  {
    id: 'tw-q-125',
    originalNumber: '125',
    numericOrder: 125,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Unitary Method & Chain Rule (MDH)',
    questionEn:
      'John appointed 25 persons to complete a small bridge in 40 days. After 20 days, he appointed 15 more workers and the bridge was completed 5 days earlier. If he had not appointed additional workers by how many days would have been behind the scheduled time?',
    questionBn: null,
    options: ['2 days', '3 days', '4 days', '5 days', '7 days'],
    correctIndex: 2,
    correctAnswerNote: '(c) 4 days',
    explanation:
      'মোট কাজ = (25 × 20) + (40 × 15) = 500 + 600 = 1100 ইউনিট। কেবল 25 জন থাকলে সময় লাগত = 1100 ÷ 25 = 44 দিন। ∴ নির্ধারিত সময়ের চেয়ে 44 − 40 = 4 দিন বেশি লাগত।',
    examReference: "IBA (MBA)-June'17; gmatclub.com",
    difficulty: 'medium',
  },
  {
    id: 'tw-q-126',
    originalNumber: '126',
    numericOrder: 126,
    collection: 'main',
    chapter: 'Time and Work',
    questionType: 'Efficiency & Comparative Speed',
    questionEn:
      'A is twice as good a workman as B and is therefore able to finish to finish a job in 18 days less than B. In how many days they can finish the job working together?',
    questionBn: null,
    options: ['8', '12', '15', '18', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 12',
    explanation:
      'দক্ষতার অনুপাত A : B = 2 : 1 ⇒ সময়ের অনুপাত 1 : 2। পার্থক্য 18 দিন হওয়ায় A = 18 দিন, B = 36 দিন। একত্রে 1 দিনে করে = 1/18 + 1/36 = 3/36 = 1/12 অংশ ⇒ একত্রে 12 দিন।',
    examReference: "IBA (MBA)-Dec'17; gmatclub.com",
    difficulty: 'easy',
  },
];
