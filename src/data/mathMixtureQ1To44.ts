import { RawMathQuestionInput } from '../types/math';

export const MATH_MIXTURE_Q1_TO_44: RawMathQuestionInput[] = [
  {
    id: 'mix-q-1',
    originalNumber: '1',
    numericOrder: 1,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '5 ভাগ চিনি এবং 3 ভাগ মরিচ দিয়ে মিষ্টি সস তৈরি করা হয়। অন্যদিকে 5 ভাগ মরিচ এবং 3 ভাগ চিনি দিয়ে ঝাল সস তৈরি করা হয়। 24 কাপ মিষ্টি সসের সাথে কত কাপ মরিচ মেশালে ঝাল সস তৈরি করা যাবে?',
    options: ['6', '12', '16', '24', '30'],
    correctIndex: 2,
    correctAnswerNote: '(c) 16',
    explanation:
      '24 কাপ মিষ্টি সসে মরিচ = (3/8) × 24 = 9 কাপ এবং চিনি = (5/8) × 24 = 15 কাপ। ধরি, x কাপ মরিচ মেশাতে হবে। ঝাল সসে মরিচ : চিনি = 5 : 3। প্রশ্নমতে, (9 + x) / 15 = 5 / 3 ⇒ 27 + 3x = 75 ⇒ 3x = 48 ⇒ x = 16।',
    examReference: 'সাধারণ বিমা কর্পোরেশনের জুনিয়র অফিসার ২০২৪',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-2',
    originalNumber: '2',
    numericOrder: 2,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'সোনা পানির চেয়ে 19 গুণ ভারী এবং তামা পানির চেয়ে 9 গুণ ভারী। ধাতু দুটো কি অনুপাতে মিশ্রিত করলে উক্ত মিশ্রণ পানির চেয়ে 15 গুণ ভারী হবে?',
    options: ['2 : 3', '4 : 3', '3 : 2', '3 : 4', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 3 : 2',
    explanation:
      'ধরি, সোনা x এবং তামা y অনুপাতে মিশ্রিত করা হলো। প্রশ্নমতে, 19x + 9y = 15(x + y) ⇒ 4x = 6y ⇒ x / y = 3 / 2 ⇒ x : y = 3 : 2।',
    examReference: 'কৃষি সম্প্রসারণ অধিদপ্তরের স্টোর কিপার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-3',
    originalNumber: '3',
    numericOrder: 3,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '64 কিলোগ্রামের বালি ও পাথরের টুকরার মিশ্রণে বালির পরিমাণ 25%। কত কিলোগ্রাম বালি মিশালে নতুন মিশ্রণে পাথরের টুকরার পরিমাণ 40% হবে?',
    options: ['6', '12', '16', '22', 'কোনোটিই নয়'],
    correctIndex: 4,
    correctAnswerNote: '(e) কোনোটিই নয়',
    explanation:
      'বালির পরিমাণ = 64 এর 25% = 16 কেজি; পাথর = 64 − 16 = 48 কেজি। নতুন মিশ্রণে পাথর 40% হলে মোট মিশ্রণ = 48 ÷ 0.4 = 120 কেজি। নতুন বালির পরিমাণ = 120 − 48 = 72 কেজি। ∴ বালি মেশাতে হবে = 72 − 16 = 56 কেজি।',
    examReference: 'রাজধানী উন্নয়ন কর্তৃপক্ষ (রাজউক) এর ইমারত পরিদর্শক ২০১৪',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'mix-q-4',
    originalNumber: '4',
    numericOrder: 4,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '10% লবণযুক্ত 12 লিটারের একটি দ্রবণ থেকে 2 লিটার পানি বাষ্পীভূত করা হলে, অবশিষ্ট দ্রবণে কত শতাংশ লবণ থাকবে?',
    options: ['6%', '10%', '12%', '14.4%', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 12%',
    explanation:
      '12 লিটার দ্রবণে লবণ = 12 এর 10% = 1.2 লিটার। 2 লিটার পানি বাষ্পীভূত হলে মোট দ্রবণ = 12 − 2 = 10 লিটার। ∴ লবণের শতকরা হার = (1.2 / 10) × 100 = 12%।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী অফিসার/কাম কম্পিউটার মুদ্রাক্ষরিক ২০১৮',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'mix-q-5',
    originalNumber: '5',
    numericOrder: 5,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '40 কেজি জৈব ও ইউরিয়া সারের মিশ্রণে জৈব সারের পরিমাণ 10%। কত কেজি জৈব সার মিশালে নতুন মিশ্রণে জৈব সারের পরিমাণ 20% হবে?',
    options: ['4', '5', '6', '7', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 5',
    explanation:
      'জৈব সার = 40 এর 10% = 4 কেজি। ধরি, x কেজি জৈব সার মেশাতে হবে। প্রশ্নমতে, 4 + x = 0.2(40 + x) ⇒ 20 + 5x = 40 + x ⇒ 4x = 20 ⇒ x = 5 কেজি।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী ক্যাশিয়ার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-6',
    originalNumber: '6',
    numericOrder: 6,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '180 কেজি ওজনের একটি সারের মিশ্রণে জৈব ও ইউরিয়া সারের অনুপাত 2 : 1। আরো কত কেজি ইউরিয়া সার মিশালে সেই অনুপাত 1 : 2 হবে?',
    options: ['180 কেজি', '140 কেজি', '120 কেজি', '240 কেজি', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 180 কেজি',
    explanation:
      'জৈব সার = 180 × (2/3) = 120 কেজি এবং ইউরিয়া = 180 × (1/3) = 60 কেজি। ধরি x কেজি ইউরিয়া মেশাতে হবে। প্রশ্নমতে, 120 / (60 + x) = 1 / 2 ⇒ 60 + x = 240 ⇒ x = 180 কেজি।',
    examReference: 'তিতাস গ্যাস ফিল্ড কোম্পানি লিমিটেড এর সহকারী অফিসার (জেনারেল) ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-7',
    originalNumber: '7',
    numericOrder: 7,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '16 লিটার দুধ ও পানির মিশ্রণে 10% পানি আছে। ঐ মিশ্রণে কতটুকু পানি মিশালে নতুন মিশ্রণে দুধের পরিমাণ 80% হবে?',
    options: ['2', '8', '10', '20', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 2',
    explanation:
      'পানি = 16 এর 10% = 1.6 লিটার এবং দুধ = 14.4 লিটার। ধরি x লিটার পানি যোগ করতে হবে। নতুন মিশ্রণে দুধ 80% মানে পানি 20%। প্রশ্নমতে, (1.6 + x) / (16 + x) = 20 / 100 = 1/5 ⇒ 8 + 5x = 16 + x ⇒ 4x = 8 ⇒ x = 2 লিটার।',
    examReference: 'গ্যাস ট্রান্সমিশন কোম্পানী লিমিটেড এর সহকারী অফিসার (হিসাব/অর্থায়ন) ২০১৬',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-8',
    originalNumber: '8',
    numericOrder: 8,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '60 লিটারের একটি মিশ্রণে দুধ ও পানির অনুপাত 2 : 1। অনুপাত 1 : 2 করতে কত লিটার পানি মেশাতে হবে?',
    options: ['20', '30', '50', '60', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 60',
    explanation:
      'দুধ = 60 × (2/3) = 40 লিটার এবং পানি = 20 লিটার। ধরি x লিটার পানি মেশাতে হবে। প্রশ্নমতে, 40 / (20 + x) = 1 / 2 ⇒ 20 + x = 80 ⇒ x = 60 লিটার।',
    examReference: 'বাংলাদেশ পানি উন্নয়ন বোর্ডের হিসাব করণিক ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-9',
    originalNumber: '9',
    numericOrder: 9,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '66 লিটার কেরোসিন ও পেট্রোলের মিশ্রণের অনুপাত 7 : 4। ঐ মিশ্রণে আর কত লিটার পেট্রোল মিশালে অনুপাত 3 : 2 হবে?',
    options: ['2', '4', '6', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 4',
    explanation:
      'কেরোসিন = 66 × (7/11) = 42 লিটার এবং পেট্রোল = 24 লিটার। ধরি x লিটার পেট্রোল মেশাতে হবে। প্রশ্নমতে, 42 / (24 + x) = 3 / 2 ⇒ 84 = 72 + 3x ⇒ 3x = 12 ⇒ x = 4 লিটার।',
    examReference: 'দুর্নীতি দমন কমিশনের সহকারী পরিচালক ২০১৩',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-10',
    originalNumber: '10',
    numericOrder: 10,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'An acid and water solution containing 30% acid must be added to an acid and water solution containing 80% acid to create 20 liters of a solution with 45% acid concentration. How many liters of the 30% solution are needed?',
    questionBn:
      'একটি এসিড ও পানির মিশ্রণ যেটিতে 30% এসিড রয়েছে। তার সাথে আরেকটি এসিড ও পানির মিশ্রণ যাতে 80% এসিড রয়েছে। পরস্পর মিশ্রিত করে 20 লিটারের 45% এসিড যুক্ত মিশ্রণ তৈরি করা হলো। তাহলে 30% এসিডযুক্ত মিশ্রণের কত লিটার লাগবে?',
    options: ['14', '12', '11', '10'],
    correctIndex: 0,
    correctAnswerNote: '(a) 14',
    explanation:
      'ধরি 30% এসিড দ্রবণ x লিটার এবং 80% এসিড দ্রবণ (20 − x) লিটার। প্রশ্নমতে, 0.3x + 0.8(20 − x) = 0.45 × 20 ⇒ 0.3x + 16 − 0.8x = 9 ⇒ 0.5x = 7 ⇒ x = 14 লিটার।',
    examReference: 'বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০২২',
    difficulty: 'medium',
  },
  {
    id: 'mix-q-11',
    originalNumber: '11',
    numericOrder: 11,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'In what proportion must rice at Tk. 40/kg be mixed with rice at Tk. 45/kg so that the mixture costs Tk. 41.25/kg?',
    questionBn:
      'কোন অনুপাতে 40 টাকা/কেজি দরের চালের সাথে 45 টাকা/কেজি দরের চাল মেশালে মিশ্রণের দাম 41.25 টাকা/কেজি হবে?',
    options: ['1 : 3', '1 : 2', '1 : 1', '2 : 1'],
    correctIndex: null,
    correctAnswerNote: '3 : 1 (printed options omit 3 : 1)',
    explanation:
      'ধরি, 40 টাকা/কেজি চাল p কেজি এবং 45 টাকা/কেজি চাল q কেজি। প্রশ্নমতে, 40p + 45q = 41.25(p + q) ⇒ 3.75q = 1.25p ⇒ p / q = 3.75 / 1.25 = 3 / 1। ∴ নির্ণেয় অনুপাত (40 টাকা : 45 টাকা) = 3 : 1। (যাচাই: 3×40 + 1×45 = 165; 165 ÷ 4 = 41.25 টাকা/কেজি)।',
    examReference: 'গ্যাস ট্রান্সমিশন কোম্পানী লিমিটেড এর সহকারী ব্যবস্থাপক ২০১৬',
    difficulty: 'medium',
    hasStarMark: true,
    hasMissingOptionInSource: true,
    sourceAuditNote:
      'Source PDF erroneously marks (a) 1 : 3 and misreads p/q as 1/3. The true ratio of Tk. 40/kg to Tk. 45/kg rice is 3 : 1 (which is missing from the printed options).',
  },
  {
    id: 'mix-q-12',
    originalNumber: '12',
    numericOrder: 12,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'দুইশত গ্রাম চিনি ও পানির শরবতে 40% চিনি আছে। ঐ শরবতে কত গ্রাম চিনি মিশালে চিনির পরিমাণ 50% হবে?',
    options: ['30', '40', '63', '62', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 40',
    explanation:
      'চিনি = 200 এর 40% = 80 গ্রাম এবং পানি = 120 গ্রাম। নতুন মিশ্রণে চিনি 50% হলে পানিও 50% হবে, অর্থাৎ চিনি ও পানি সমান হবে। ∴ চিনি যোগ করতে হবে = 120 − 80 = 40 গ্রাম।',
    examReference: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অফিস সহায়ক ২০১৫',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-13',
    originalNumber: '13',
    numericOrder: 13,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A 60 litre mixture of sugar and water contains sugar and water in the ratio 2 : 3. How many litres of the mixture should be replaced by sugar so that the ratio of sugar and water becomes 1 : 1?',
    questionBn:
      '60 লিটার মিশ্রণে চিনি ও পানির অনুপাত 2 : 3। চিনি ও পানির অনুপাত 1 : 1 করতে মিশ্রণটির কত লিটার চিনি দ্বারা প্রতিস্থাপন করতে হবে?',
    options: ['6', '10', '15', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 10',
    explanation:
      'চিনি = 60 × (2/5) = 24 লিটার, পানি = 36 লিটার। ধরি y লিটার মিশ্রণ তুলে y লিটার চিনি যোগ করা হলো। প্রশ্নমতে, (24 − 2y/5 + y) / (36 − 3y/5) = 1 ⇒ 24 + 3y/5 = 36 − 3y/5 ⇒ 6y/5 = 12 ⇒ y = 10 লিটার।',
    examReference: 'গ্যাস ট্রান্সমিশন কোম্পানী লিমিটেড এর সহকারী ব্যবস্থাপক ২০১৮',
    difficulty: 'medium',
  },
  {
    id: 'mix-q-14',
    originalNumber: '14',
    numericOrder: 14,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'How many litres of water should be added to a 65 litre mixture of milk and water containing milk and water in the ratio of 8 : 5 such that the resultant mixture contains 50% water?',
    questionBn: null,
    options: ['15', '20', '22', '25', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) 15',
    explanation:
      'দুধ = 65 × (8/13) = 40 লিটার এবং পানি = 25 লিটার। নতুন মিশ্রণে 50% পানি থাকতে হলে পানি ও দুধ সমান হতে হবে। ∴ পানি যোগ করতে হবে = 40 − 25 = 15 লিটার।',
    examReference: 'বাংলাদেশ কেমিক্যাল ইন্ডাস্ট্রিজ কর্পোরেশনের সহকারী পরিচালক ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-15',
    originalNumber: '15',
    numericOrder: 15,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A cement mixture is composed of 3 elements. By weight, 1/3 of the mixture is sand, 3/5 is water and the remaining 12 pounds of the mixture is gravel. What is the weight of the entire mixture in pounds?',
    questionBn:
      'একটা সিমেন্ট মিশ্রণ 3টি উপাদানে তৈরি। মিশ্রণের 1/3 অংশ বালি, 3/5 অংশ পানি এবং অবশিষ্ট 12 পাউন্ড নুড়ি পাথর। পুরো মিশ্রণের ওজন কত পাউন্ড?',
    options: ['60', '80', '90', '180', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 180',
    explanation:
      'বালি + পানি = 1/3 + 3/5 = 14/15 অংশ। ∴ নুড়ি পাথর = 1 − 14/15 = 1/15 অংশ। 1/15 অংশ = 12 পাউন্ড ⇒ সম্পূর্ণ মিশ্রণ = 12 × 15 = 180 পাউন্ড।',
    examReference:
      'সিলেট গ্যাস ফিল্ড কোম্পানী লিমিটেড-এর সহকারী ব্যবস্থাপক (সাধারণ) ২০১৮; বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)-এর সহকারী সচিব/সহকারী পরিচালক (প্রশাসন) ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-16',
    originalNumber: '16',
    numericOrder: 16,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Raisa took one cup of half olive-oil and half vinegar and poured it in a jar that had equal parts of olive-oil, vinegar and water. If the result is a three-cup mixture of salad dressing, what portion of the dressing is olive-oil?',
    questionBn:
      'রাইসা একটি কাপের অর্ধেক অলিভ অয়েল বাকি অর্ধেক ভিনেগার একটি জারে ঢালা হয় যেখানে অলিভ অয়েল, ভিনেগার ও পানি সমান পরিমাণে ছিল। এতে তিন কাপের সমান পরিমাণ মিশ্রণের সালাদ ড্রেসিংয়ে কত শতাংশ অলিভ অয়েল রয়েছে?',
    options: ['5/15', '5/6', '9/16', '7/18', '2/5'],
    correctIndex: 3,
    correctAnswerNote: '(d) 7/18',
    explanation:
      '১ কাপ মিশ্রণে অলিভ অয়েল = 1/2 কাপ এবং ভিনেগার = 1/2 কাপ। মোট মিশ্রণ 3 কাপ হওয়ায় জারে আগে ছিল 2 কাপ (সমান 3 অংশে প্রতিটি 2/3 কাপ করে অলিভ অয়েল, ভিনেগার ও পানি)। মোট অলিভ অয়েল = 2/3 + 1/2 = 7/6 কাপ। ∴ অলিভ অয়েলের অংশ = (7/6) ÷ 3 = 7/18।',
    examReference: 'জাতীয় নিরাপত্তা গোয়েন্দা সংস্থা (NSI) এর AD ২০২৫',
    difficulty: 'medium',
  },
  {
    id: 'mix-q-17',
    originalNumber: '17',
    numericOrder: 17,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A chemist is mixing acid and water. Out of the 30 ml mixture, 10 ml is acid. How much ml of acid must be mixed such that a 50/50 mixture of water and acid is attained if no additional water is added?',
    questionBn:
      'একজন রসায়নবিদ পানি এবং এসিড মিশ্রিত করছে। 30 মিলি মিশ্রণে, 10 মিলি এসিড। কত মিলি এসিড যোগ করলে পানি এর এসিডের অনুপাত 50 : 50 হবে?',
    options: ['20', '10', '40', '30', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 10',
    explanation:
      'এসিড = 10 ml এবং পানি = 30 − 10 = 20 ml। ধরি x ml এসিড যোগ করতে হবে। প্রশ্নমতে, 10 + x = 20 ⇒ x = 10 ml।',
    examReference: 'বাংলাদেশ ক্ষুদ্র ও কুটির শিল্প কর্পোরেশন (BSCIC)-এর সম্প্রসারণ কর্মকর্তা, পরিদর্শন অফিসার ও অন্যান্য পদ ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-18',
    originalNumber: '18',
    numericOrder: 18,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'By mixing two qualities of pulses in the ratio 2 : 3 and selling the mixture at the rate of Tk. 22 per kilogram, a shopkeeper makes a profit of 10%. If the cost of the smaller quantity be Tk. 14 per kg, the cost in Tk. per kg of the larger quantity is —',
    questionBn: null,
    options: ['23', '24', '25', '26'],
    correctIndex: 1,
    correctAnswerNote: '(b) 24',
    explanation:
      'ধরি বড় অংশের ক্রয়মূল্য x টাকা/কেজি। মিশ্রণের গড় ক্রয়মূল্য = (2 × 14 + 3x) / 5 = (28 + 3x) / 5। 10% লাভে বিক্রয়মূল্য 22 টাকা হওয়ায়, 1.1 × (28 + 3x) / 5 = 22 ⇒ (28 + 3x) / 5 = 20 ⇒ 28 + 3x = 100 ⇒ 3x = 72 ⇒ x = 24 টাকা।',
    examReference: 'তিতাস গ্যাস ট্রান্সমিশন অ্যান্ড ডিস্ট্রিবিউশন কোম্পানি লিমিটেড-এর সহকারী ব্যবস্থাপক (সাধারণ) ২০১৭',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-19',
    originalNumber: '19',
    numericOrder: 19,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A fruit salad is made by mixing 3 kgs of mango costing Tk. 120 per kg and 2 kgs of papaya costing Tk 100 per kg and 2 kgs of grapes costing Tk 140 per kg. At what price (in Taka) per kg should the mixture be sold to make a profit of 25%?',
    questionBn:
      'প্রতি কেজি 120 টাকা দরের 3 kg আম, 100 টাকা দরের 2 kg পেঁপে ও 140 টাকা দরের 2 kg আঙুর মিশিয়ে ফ্রুট সালাদ তৈরি করা হলো। প্রতি কেজি কত টাকা দরে এই সালাদ বিক্রয় করলে 25% লাভ হবে?',
    options: ['125', '150', '175', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 150',
    explanation:
      'মোট ক্রয়মূল্য = (3 × 120) + (2 × 100) + (2 × 140) = 360 + 200 + 280 = 840 টাকা। মোট ওজন = 3 + 2 + 2 = 7 কেজি। 25% লাভে বিক্রয়মূল্য = 840 × 1.25 = 1050 টাকা। ∴ প্রতি কেজি বিক্রয়মূল্য = 1050 ÷ 7 = 150 টাকা।',
    examReference: 'বাখরাবাদ গ্যাস ডিস্ট্রিবিউশন কোম্পানী লি. এর সহকারী ব্যবস্থাপক (জেনারেল) ২০১৭',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'mix-q-20',
    originalNumber: '20',
    numericOrder: 20,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Three types of rice costing Tk. 100/kg, Tk. 110/kg and Tk. 130/kg are mixed together and the mixture is sold Tk. 120/kg. In what ratio were these different types mixed so that no profit or loss was incurred?',
    questionBn:
      'তিন রকমের চাল প্রতি কেজি 100, 110 ও 130 টাকা দরে মিশিয়ে প্রতি কেজি 120 টাকায় বিক্রি করা হয়েছে। কোন অনুপাতে চালগুলো মেশানো হয়েছে যাতে লাভ বা ক্ষতি না হয়?',
    options: ['11 : 1 : 2', '1 : 2 : 3', '2 : 1 : 3', '1 : 1 : 4', 'None of these'],
    correctIndex: 4,
    correctAnswerNote: '(e) None of these',
    explanation:
      'ধরি তিন প্রকার চালের পরিমাণ Q₁, Q₂, Q₃। লাভ বা ক্ষতি না হওয়ায় 100Q₁ + 110Q₂ + 130Q₃ = 120(Q₁ + Q₂ + Q₃) ⇒ 20Q₁ + 10Q₂ = 10Q₃ ⇒ Q₃ = 2Q₁ + Q₂। প্রদত্ত অপশনগুলোর কোনোটিই (a: 11+1=12≠2; b: 2+2=4≠3; c: 4+1=5≠3; d: 2+1=3≠4) শর্তটি পূরণ করে না (যেমন Q₁=1, Q₂=1 হলে Q₃=3, অনুপাত 1:1:3)। ∴ সঠিক উত্তর (e) None of these।',
    examReference: 'Dutch Bangla Bank Ltd. Recruitment Test for Sales Manager 2024',
    difficulty: 'hard',
  },
  {
    id: 'mix-q-21',
    originalNumber: '21',
    numericOrder: 21,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A trader mixes 26 kg of rice at Tk. 20 per kg with 30 kg of rice of another variety at Tk. 36 per kg and sells the mixture at Tk. 30 per kg. His profit percent is :',
    questionBn:
      'একজন ব্যবসায়ী 20 টাকা কেজি দরে 26 কেজি চালের সাথে 36 টাকা কেজি দরে 30 কেজি অন্যান্য জাতের চাল মিশিয়ে মিশ্রণটি 30 টাকা কেজি দরে বিক্রি করেন। তার লাভের শতাংশ হলো:',
    options: ['5%', '0%', '8%', '10%', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) 5%',
    explanation:
      'ক্রয়মূল্য = (26 × 20) + (30 × 36) = 520 + 1080 = 1600 টাকা। বিক্রয়মূল্য = (26 + 30) × 30 = 56 × 30 = 1680 টাকা। লাভের হার = (1680 − 1600) / 1600 × 100 = 80 / 16 = 5%।',
    examReference: 'Dutch Bangla Bank Ltd. Recruitment Test for Trainee Officer 2023',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-22',
    originalNumber: '22',
    numericOrder: 22,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'পানি ও লবণের 36 কেজি ওজনের একটি দ্রবণে লবণ ও পানির অনুপাত 4 : 5। যদি দ্রবণে আরো 6 কেজি পানি যোগ করা হয়, তাহলে নতুন দ্রবণে পানি ও লবণের অনুপাত কত হবে?',
    options: ['13 : 10', '13 : 8', '8 : 13', '15 : 13', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 13 : 8',
    explanation:
      'লবণ = 36 × (4/9) = 16 কেজি এবং পানি = 36 × (5/9) = 20 কেজি। 6 কেজি পানি যোগ করলে নতুন পানি = 20 + 6 = 26 কেজি। ∴ পানি ও লবণের অনুপাত = 26 : 16 = 13 : 8।',
    examReference: 'বাংলাদেশ লোক-প্রশাসন প্রশিক্ষণ কেন্দ্রের বিভিন্ন পদ ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-23',
    originalNumber: '23',
    numericOrder: 23,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'একটি দ্রবণে লবণ ও পানির অনুপাত 3 : 4। অপর একটি দ্রবণে লবণ ও পানির অনুপাত 5 : 2। দ্বিতীয় দ্রবণটির সাথে প্রথম দ্রবণটি কী অনুপাতে মিশালে নতুন দ্রবণে লবণ ও পানির অনুপাত সমান হবে?',
    options: ['9 : 11', '3 : 2', '4 : 5', '3 : 1', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 3 : 1',
    explanation:
      '১ম দ্রবণে লবণ = 3/7 অংশ এবং ২য় দ্রবণে লবণ = 5/7 অংশ। ধরি ১ম দ্রবণ N লিটার এবং ২য় দ্রবণ M লিটার। নতুন দ্রবণে লবণ 1/2 অংশ। প্রশ্নমতে, (3N/7) + (5M/7) = (N + M)/2 ⇒ 6N + 10M = 7N + 7M ⇒ 3M = N ⇒ N : M = 3 : 1।',
    examReference: 'পেট্রোবাংলার সহকারী অফিসার (জেনারেল) ২০২৪',
    difficulty: 'medium',
    hasStarMark: true,
    sourceAuditNote:
      'Source PDF asks for "2nd with 1st" but its solution and marked answer (d) 3 : 1 give the ratio 1st : 2nd (N : M = 3 : 1).',
  },
  {
    id: 'mix-q-24',
    originalNumber: '24',
    numericOrder: 24,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'একটি সম্পূর্ণরূপে পূর্ণ পাত্রের 3 অংশ পানি এবং 5 অংশ সিরাপ। পাত্রটি থেকে মিশ্রণটির কিছু অংশ ফেলে দিয়ে পাত্রটি পানি দিয়ে পূর্ণ করা হলো। এর ফলে নতুন মিশ্রণটির অর্ধেক পানি এবং অর্ধেক সিরাপ হলে, পাত্রটি থেকে কত অংশ ফেলে দেওয়া হয়েছিল?',
    options: ['1/2', '1/3', '1/4', '1/5', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 1/5',
    explanation:
      'প্রাথমিক সিরাপের অংশ = 5 / (3 + 5) = 5/8। ধরি x অংশ মিশ্রণ তুলে পানি দ্বারা প্রতিস্থাপন করা হলো। অবশিষ্ট সিরাপ = 5/8 − (5/8)x = 1/2 ⇒ (5/8)x = 1/8 ⇒ x = 1/5 অংশ।',
    examReference: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক ২০১৫',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-25',
    originalNumber: '25',
    numericOrder: 25,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'A 16-ounce jar of birdseed is 10% sesame. How much sesame must be added to make the jar 20% sesame?',
    questionBn:
      'একটি 16 আউন্সের পাখির খাবারের জারে 10% তিল আছে। জারটিকে 20% তিল বানানোর জন্য আর কত তিল মেশাতে হবে?',
    options: ['1 ounce', '1.6 ounce', '2 ounce', '2.4 ounce', '4 ounce'],
    correctIndex: 2,
    correctAnswerNote: '(c) 2 ounce',
    explanation:
      'প্রাথমিক তিল = 16 × 0.10 = 1.6 আউন্স। ধরি x আউন্স তিল মেশাতে হবে। প্রশ্নমতে, (1.6 + x) / (16 + x) = 0.20 ⇒ 1.6 + x = 3.2 + 0.2x ⇒ 0.8x = 1.6 ⇒ x = 2 আউন্স।',
    examReference: "IBA (MBA)-Dec '20",
    difficulty: 'easy',
  },
  {
    id: 'mix-q-26',
    originalNumber: '26',
    numericOrder: 26,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'In a 24kg of solution of water and acid, acid is 80%, how many water should be added so that it will be 50% in solution?',
    questionBn: null,
    options: ['12.5', '14.0', '14.4', '15', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 14.4',
    explanation:
      'এসিড = 24 × 0.8 = 19.2 kg। ধরি x kg পানি যোগ করা হবে। প্রশ্নমতে, 19.2 / (24 + x) = 0.5 ⇒ 19.2 = 12 + 0.5x ⇒ 0.5x = 7.2 ⇒ x = 14.4 kg।',
    examReference: "IBA (MBA)-Dec '21",
    difficulty: 'easy',
  },
  {
    id: 'mix-q-27',
    originalNumber: '27',
    numericOrder: 27,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'How many liters of water must be evaporated from 50 liters of a 3% sugar solution to get a 5% sugar solution?',
    questionBn:
      '3% চিনির 50 লিটার দ্রবণ থেকে কতটুকু পানি বাষ্পীভূত হলে তা 5% চিনির দ্রবণে পরিণত হবে?',
    options: ['6', '8', '10', '20', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 20',
    explanation:
      'চিনি = 50 × (3/100) = 1.5 লিটার। ধরি x লিটার পানি বাষ্পীভূত হবে। প্রশ্নমতে, 1.5 = 0.05(50 − x) ⇒ 50 − x = 30 ⇒ x = 20 লিটার।',
    examReference: 'বাংলাদেশ সেতু কর্তৃপক্ষের সহকারী পরিচালক ২০২০',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-28',
    originalNumber: '28',
    numericOrder: 28,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'পানি ও চিনির একটি মিশ্রণে পানি ও চিনির অনুপাত 8 : 3। যদি এটাতে 2 কেজি চিনি যোগ করা হয় তাহলে তাদের অনুপাত হয় 2 : 1। মূল দ্রবণে চিনির পরিমাণ কত কেজি ছিল?',
    options: ['4', '4.5', '6', '5', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 6',
    explanation:
      'ধরি পানি 8x কেজি এবং চিনি 3x কেজি। প্রশ্নমতে, 8x / (3x + 2) = 2 / 1 ⇒ 8x = 6x + 4 ⇒ 2x = 4 ⇒ x = 2। ∴ মূল চিনি = 3 × 2 = 6 কেজি।',
    examReference: 'কৃষি সম্প্রসারণ অধিদপ্তরের ক্যাশিয়ার ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-29',
    originalNumber: '29',
    numericOrder: 29,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Moll purchases a grout mixture that contains 20 pounds of pea gravel, which costs 2 taka per pound, and 30 pounds of concrete sand, which costs 3 taka per pound. If the mixture contains only pea gravel and concrete sand, what is the average cost per pound, in taka, for the entire grout mixture?',
    questionBn:
      'মল একটি মিশ্রণ ক্রয় করে যার মধ্যে মটর নুড়ি 20 পাউন্ড আছে যার প্রতি পাউন্ড 2 টাকা এবং কনক্রীট বালু আছে 30 পাউন্ড যার প্রতি পাউন্ডের মূল্য 3 টাকা। যদি মিশ্রণটি মটর নুড়ি ও কনক্রীট বালু দ্বারা তৈরি করা হয়, তবে মিশ্রণটির গড় প্রতি পাউন্ড মূল্য কত?',
    options: ['1.95', '2.20', '2.35', '2.60'],
    correctIndex: 3,
    correctAnswerNote: '(d) 2.60',
    explanation:
      'মিশ্রণটির গড় মূল্য = (20 × 2 + 30 × 3) / (20 + 30) = (40 + 90) / 50 = 130 / 50 = 2.60 টাকা।',
    examReference: 'বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০২২',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-30',
    originalNumber: '30',
    numericOrder: 30,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'এক দোকানদার 15 টাকা ও 20 টাকা কেজি দরে দুধরনের চা কী অনুপাতে মেশালে মিশ্রিত চায়ের দাম প্রতি কেজি 16 টাকা 50 পয়সা হবে?',
    options: ['5 : 7', '7 : 3', '3 : 7', '4 : 5', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 7 : 3',
    explanation:
      'মিশ্রণ বিধি অনুযায়ী: (20 − 16.50) : (16.50 − 15) = 3.5 : 1.5 = 7 : 3।',
    examReference: 'বেসামরিক বিমান চলাচল কর্তৃপক্ষের প্রশাসনিক কর্মকর্তা ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-31',
    originalNumber: '31',
    numericOrder: 31,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'একজন বিক্রেতা 110 টাকা কেজি দরের কিছু চায়ের সাথে 100 টাকা কেজি দরের দ্বিগুণ পরিমাণ চা মিশিয়ে 120 টাকা কেজি দরে বিক্রি করে মোট 2000 টাকা লাভ করে। বিক্রেতা দ্বিতীয় প্রকারের কত কেজি চা ক্রয় করেছিল?',
    options: ['100', '80', '50', '60', '75'],
    correctIndex: 1,
    correctAnswerNote: '(b) 80',
    explanation:
      'ধরি ১ম প্রকার x কেজি এবং ২য় প্রকার 2x কেজি। মোট ক্রয়মূল্য = 110x + 100(2x) = 310x। মোট বিক্রয়মূল্য = 3x × 120 = 360x। প্রশ্নমতে, 360x − 310x = 2000 ⇒ 50x = 2000 ⇒ x = 40। ∴ ২য় প্রকার চায়ের পরিমাণ = 2 × 40 = 80 কেজি।',
    examReference: 'বাংলাদেশ পরিসংখ্যান ব্যুরোর পরিসংখ্যান অ্যাসিস্ট্যান্ট অফিসার ২০১৪',
    difficulty: 'medium',
    duplicateGroup: 'tea-110-100-120-2000',
  },
  {
    id: 'mix-q-32',
    originalNumber: '32',
    numericOrder: 32,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'In a company 60 percent of the male employees and 70 percent of the female employees eat only veg food. If 66 percent of all the employees eat only veg food, what is the ratio of female to male employees?',
    questionBn:
      'একটি কোম্পানির 60% পুরুষ কর্মচারী এবং 70% মহিলা কর্মচারী শুধুমাত্র নিরামিষ খায়। যদি সকল কর্মচারীর 66% নিরামিষ খায় তাহলে কোম্পানিতে মহিলা এবং পুরুষ কর্মচারীর অনুপাত কত?',
    options: ['3/10', '3/2', '3/4', '5/6'],
    correctIndex: 1,
    correctAnswerNote: '(b) 3/2',
    explanation:
      'ধরি পুরুষ x এবং মহিলা y। প্রশ্নমতে, 0.60x + 0.70y = 0.66(x + y) ⇒ 0.04y = 0.06x ⇒ y / x = 6 / 4 = 3 / 2।',
    examReference: 'শিল্প মন্ত্রণালয়ের অধীন বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০১৮',
    difficulty: 'easy',
    hasStarMark: true,
    sourceAuditNote: 'Source PDF highlights (c) 3/4 in error while its own solution correctly yields y/x = 6/4 = 3/2, which is (b).',
  },
  {
    id: 'mix-q-33',
    originalNumber: '33',
    numericOrder: 33,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Kalam bought two varieties of rice, costing Tk. 50/kg and Tk. 60/kg each and mixed them in some ratio. Then he sold the mixture at Tk. 70/kg, making a profit of 20%. What was the ratio of the mixture?',
    questionBn:
      'কালাম 50 টাকা এবং 60 টাকা কেজি দরে দুই রকমের চাল কিনে মিশিয়ে 70 টাকা কেজি দরে বিক্রি করলো। এতে তার 20% লাভ হয়। সে কি অনুপাতে চাল মিশিয়েছিল?',
    options: ['1 : 10', '1 : 5', '2 : 7', '3 : 8', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 1 : 5',
    explanation:
      '20% লাভে বিক্রয়মূল্য 70 টাকা হলে ক্রয়মূল্য = 70 / 1.2 = 350/6 টাকা। প্রশ্নমতে, (50x + 60y) × 1.2 = 70(x + y) ⇒ 60x + 72y = 70x + 70y ⇒ 2y = 10x ⇒ x / y = 1 / 5 ⇒ x : y = 1 : 5।',
    examReference:
      'বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)-এর সহকারী সচিব/সহকারী পরিচালক (প্রশাসন) ২০১৯; BAPEX এর সহকারী ব্যবস্থাপক ২০২৩',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-34',
    originalNumber: '34',
    numericOrder: 34,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Solution X contains 40% salt and 60% water by weights. Solution Y contains 25% salt and 75% water. If a mixture of X and Y contains 30% salt, what percent of the weight of this mixture is solution X?',
    questionBn: null,
    options: ['10%', '33.3%', '40%', '42.5%', '60%'],
    correctIndex: 1,
    correctAnswerNote: '(b) 33.3%',
    explanation:
      'প্রশ্নমতে, 0.40X + 0.25Y = 0.30(X + Y) ⇒ 0.10X = 0.05Y ⇒ Y = 2X। ∴ মিশ্রণে X এর শতকরা পরিমাণ = X / (X + 2X) × 100 = 100/3 ≈ 33.3%।',
    examReference: 'তিতাস গ্যাস ট্রান্সমিশন অ্যান্ড ডিস্ট্রিবিউশন কোম্পানী লিমিটেড-এর সহকারী ব্যবস্থাপক (সাধারণ) ২০১৭',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-35',
    originalNumber: '35',
    numericOrder: 35,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Sumon bought 2 varieties of rice, costing Taka 8 per kg. and Taka 12 per kg. each, and mixed them in some ratio. Then he sold the mixture at Taka 12 per kg., making a profit of 20%. What was the ratio of the mixture?',
    questionBn:
      'সুমন প্রতি কেজি 8 টাকা ও 12 টাকা দরে দুই প্রকার চাল কিনে মেশাল। এরপর সে মিশ্রণটি 12 টাকা কেজি দরে বিক্রয় করল। এতে 20% লাভ হলো। মিশ্রণের অনুপাত কত ছিল?',
    options: ['2 : 1', '1 : 2', '1 : 1', '3 : 1', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 1 : 1',
    explanation:
      '20% লাভে বিক্রয়মূল্য 12 টাকা হলে মিশ্রণের গড় ক্রয়মূল্য = 12 / 1.2 = 10 টাকা/কেজি। মিশ্রণ বিধি অনুযায়ী: (12 − 10) : (10 − 8) = 2 : 2 = 1 : 1।',
    examReference: 'বাংলাদেশ সেতু কর্তৃপক্ষের সহকারী পরিচালক ২০২০',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'mix-q-36',
    originalNumber: '36',
    numericOrder: 36,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'সত্তর লিটার পেট্রোল অকটেন মিশ্রণে পেট্রোল ও অকটেনের অনুপাত 5 : 2। এই মিশ্রণে আর কত লিটার অকটেন মিশালে পেট্রোল ও অকটেনের অনুপাত 2 : 1 হবে?',
    options: ['5', '7', '10', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 5',
    explanation:
      'পেট্রোল = 70 × (5/7) = 50 লিটার এবং অকটেন = 20 লিটার। ধরি x লিটার অকটেন মেশাতে হবে। প্রশ্নমতে, 50 / (20 + x) = 2 / 1 ⇒ 40 + 2x = 50 ⇒ x = 5 লিটার।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স কার্যালয়ের অধীন অডিটর ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-37',
    originalNumber: '37',
    numericOrder: 37,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      'চব্বিশ টাকা দরে ক্রয় করে 25 কেজি চালের সাথে 42 টাকা দরে ক্রয় করা কত কেজি চাল মিশিয়ে 40 টাকা দরে বিক্রি করলে 25% মুনাফা হবে?',
    options: ['20', '12.5', '16', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 20',
    explanation:
      '25% লাভে বিক্রয়মূল্য 40 টাকা হলে মিশ্রণের গড় ক্রয়মূল্য = 40 / 1.25 = 32 টাকা/কেজি। ধরি 42 টাকা দরের x কেজি চাল মেশাতে হবে। প্রশ্নমতে, 25 × 24 + 42x = 32(25 + x) ⇒ 600 + 42x = 800 + 32x ⇒ 10x = 200 ⇒ x = 20 কেজি।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স কার্যালয়ের অধীন অডিটর ২০১৭',
    difficulty: 'medium',
  },
  {
    id: 'mix-q-38',
    originalNumber: '38',
    numericOrder: 38,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'In a solution of 60 litre of sugar and water, 20% is sugar. How much water (in litre) must be added to make a solution that is 8% sugar?',
    questionBn:
      '60 লিটার চিনি এবং পানির মিশ্রণে 20% চিনি। কত লিটার পানি যোগ করলে 8% চিনির মিশ্রণ হবে?',
    options: ['60', '72', '90', 'None'],
    correctIndex: 2,
    correctAnswerNote: '(c) 90',
    explanation:
      'চিনি = 60 এর 20% = 12 লিটার। ধরি x লিটার পানি মেশাতে হবে। প্রশ্নমতে, 0.08(60 + x) = 12 ⇒ 60 + x = 150 ⇒ x = 90 লিটার।',
    examReference: 'Dutch Bangla Bank Ltd. (PO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-39',
    originalNumber: '39',
    numericOrder: 39,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'In what ratio must a grocer mix two varieties of tea worth Tk. 60 per kg and Tk. 65 per kg so that by selling the mixture at Tk. 68.20 per kg he may gain 10%?',
    questionBn:
      'প্রতি কেজি 60 টাকা ও প্রতি কেজি 65 টাকা দরের দুটি ভিন্ন প্রকারের চালকে কি অনুপাতে মিশ্রিত করলে প্রতি কেজি 68.20 টাকা দরে বিক্রি করলে 10% লাভ হবে?',
    options: ['3 : 2', '3 : 4', '3 : 5', '4 : 5', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) 3 : 2',
    explanation:
      '10% লাভে বিক্রয়মূল্য 68.20 টাকা হলে মিশ্রণের গড় ক্রয়মূল্য = 68.20 / 1.1 = 62 টাকা/কেজি। মিশ্রণ বিধি অনুযায়ী: (65 − 62) : (62 − 60) = 3 : 2।',
    examReference: 'Islami Bank Bangladesh Ltd. (PO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'mix-q-40',
    originalNumber: '40',
    numericOrder: 40,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Solution X is 10 percent alcohol by volume and solution Y is 30 percent alcohol by volume. How many milliliters of solution Y must be added to 200 milliliters of solution X to create a solution that is 25 percent alcohol by volume?',
    questionBn:
      'দ্রবণ X এ অ্যালকোহলের পরিমাণ 10% ও দ্রবণ Y এ অ্যালকোহলের পরিমাণ 30%। 25% অ্যালকোহল দ্রবণ তৈরি করতে 200 মি.লি. X এর সাথে কত মি.লি. Y যোগ করতে হবে?',
    options: ['600', '800', '300', '250', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 600',
    explanation:
      '200 ml দ্রবণ X এ অ্যালকোহল = 20 ml। ধরি a ml দ্রবণ Y যোগ করতে হবে। প্রশ্নমতে, 20 + 0.3a = 0.25(200 + a) ⇒ 20 + 0.3a = 50 + 0.25a ⇒ 0.05a = 30 ⇒ a = 600 ml।',
    examReference: 'United Commercial Bank Ltd. (MTO-2017)',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-41',
    originalNumber: '41',
    numericOrder: 41,
    collection: 'main',
    chapter: 'Mixture',
    questionEn: null,
    questionBn:
      '110 টাকা কেজি দরের কিছু চায়ের সাথে 100 টাকা কেজি দরের দ্বিগুণ পরিমাণ চা মিশিয়ে মিশ্রিত চা 120 টাকা কেজি দরে বিক্রি করলে মোট 2,000 টাকা লাভ হয়। মিশ্রণে দ্বিতীয় প্রকারের কত কেজি চা ছিল?',
    options: ['100', '80', '50', '60', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 80',
    explanation:
      'ধরি ১ম প্রকার x কেজি এবং ২য় প্রকার 2x কেজি। মোট ক্রয়মূল্য = 110x + 200x = 310x; মোট বিক্রয়মূল্য = 120 × 3x = 360x। 360x − 310x = 2000 ⇒ x = 40। ∴ ২য় প্রকার = 2 × 40 = 80 কেজি।',
    examReference: 'দুর্নীতি দমন কমিশন (দুদক) Assistant Manager নিয়োগ পরীক্ষা ২০১৫',
    difficulty: 'medium',
    duplicateGroup: 'tea-110-100-120-2000',
  },
  {
    id: 'mix-q-42',
    originalNumber: '42',
    numericOrder: 42,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Solution Y is 40 percent sugar by volume and solution X is 20 percent sugar by volume. How many gallons of solution X must be added to 150 gallons of solution Y to create a solution that is 25 percent sugar by volume?',
    questionBn:
      'দ্রবণ Y এর আয়তনের 40% চিনি এবং দ্রবণ X এর আয়তনের 20% চিনি। 25% চিনির দ্রবণ তৈরির জন্য দ্রবণ Y এর 150 গ্যালনের সাথে কত গ্যালন দ্রবণ X মেশাতে হবে?',
    options: ['75', '150', '240', '450', 'None of these'],
    correctIndex: 3,
    correctAnswerNote: '(d) 450',
    explanation:
      '150 গ্যালন Y এ চিনি = 150 এর 40% = 60 গ্যালন। ধরি v গ্যালন X যোগ করতে হবে। প্রশ্নমতে, 60 + 0.2v = 0.25(150 + v) ⇒ 60 + 0.2v = 37.5 + 0.25v ⇒ 0.05v = 22.5 ⇒ v = 450 গ্যালন।',
    examReference: 'City Bank Ltd. (MTO-2018); Dutch Bangla Bank Ltd. (AO-2017)',
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'mix-q-43',
    originalNumber: '43',
    numericOrder: 43,
    collection: 'main',
    chapter: 'Mixture',
    questionType: 'Source Misplaced (Discount / Successive %)',
    questionEn:
      'At a certain bookstore, the regular price of each book is 20 percent less than its listed price. If during a sale the price of each book at the store was 15 percent less than its regular price, the price of a book during the sale was what percent less than its listed price?',
    questionBn: null,
    options: ['30%', '32%', '35%', '38%', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 32%',
    explanation:
      'ধরি তালিকা মূল্য (listed price) = 100। নিয়মিত মূল্য = 100 − 20 = 80। সেলের সময় মূল্য = 80 এর 85% = 68। ∴ তালিকা মূল্যের তুলনায় ছাড় = 100 − 68 = 32%।',
    examReference: "IBA (MBA)-June '17",
    difficulty: 'easy',
    sourceAuditNote:
      'This successive-discount question is printed inside Chapter 20 (Mixture) in the source PDF; kept faithfully here.',
  },
  {
    id: 'mix-q-44',
    originalNumber: '44',
    numericOrder: 44,
    collection: 'main',
    chapter: 'Mixture',
    questionEn:
      'Silver is 26 times as heavy as Gold and Iron is 17 times as heavy as Gold. You have to prepare a mixture (of silver & Iron) which is 23 times as heavy as Gold. What will be the ratio of Iron to silver in the mixture?',
    questionBn: null,
    options: ['2 : 1', '2 : 3', '3 : 5', '1 : 2', 'None of these'],
    correctIndex: 3,
    correctAnswerNote: '(d) 1 : 2',
    explanation:
      'ধরি রুপা S এবং লোহা I। প্রশ্নমতে, (26S + 17I) / (S + I) = 23 ⇒ 26S + 17I = 23S + 23I ⇒ 3S = 6I ⇒ S : I = 2 : 1। ∴ লোহা : রুপা (Iron : Silver) = 1 : 2।',
    examReference: "gmatclub.com; IBA (MBA)-June '17",
    difficulty: 'easy',
    sourceAuditNote:
      'Source PDF bubble marks (a) 2 : 1 even though its own solution concludes I : S = 1 : 2, which is (d).',
  },
];
