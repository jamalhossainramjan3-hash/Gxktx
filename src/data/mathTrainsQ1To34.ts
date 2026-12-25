import { RawMathQuestionInput } from '../types/math';

export const MATH_TRAINS_Q1_TO_34: RawMathQuestionInput[] = [
  {
    id: 'tr-q-1',
    originalNumber: '1',
    numericOrder: 1,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      '300 মিটার দীর্ঘ একটি মালবাহী ট্রেন ঘণ্টায় 72 কিলোমিটার বেগে 25 সেকেন্ডে একটি সেতু অতিক্রম করে। সেতুটির দৈর্ঘ্য কত?',
    options: ['200 মিটার', '220 মিটার', '250 মিটার', '300 মিটার', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 200 মিটার',
    explanation:
      'ট্রেনের বেগ = 72 × (1000 / 3600) = 20 মি./সে.। ধরি সেতুর দৈর্ঘ্য x মিটার, মোট দূরত্ব = (x + 300) মিটার। দূরত্ব = বেগ × সময় ⇒ x + 300 = 20 × 25 = 500 ⇒ x = 200 মিটার।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী ক্যাশিয়ার ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-2',
    originalNumber: '2',
    numericOrder: 2,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train takes 20 seconds to cross a pole. It takes 50 seconds to cross the platform. What is the ratio of the length of the platform to that of the train?',
    questionBn:
      'একটি ট্রেন একটি খুঁটি অতিক্রম করতে 20 সেকেন্ড সময় নেয়। প্ল্যাটফর্ম অতিক্রম করতে 50 সেকেন্ড সময় লাগে। প্ল্যাটফর্মের দৈর্ঘ্য এবং ট্রেনের দৈর্ঘ্যের অনুপাত কত?',
    options: ['2 : 3', '2 : 5', '5 : 2', '3 : 2', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 3 : 2',
    explanation:
      'ধরি, ট্রেনের দৈর্ঘ্য = t, প্ল্যাটফর্মের দৈর্ঘ্য = p এবং বেগ = v। খুঁটি অতিক্রমে: t = 20v ... (i)। প্ল্যাটফর্ম অতিক্রমে: p + t = 50v ⇒ p + 20v = 50v ⇒ p = 30v ... (ii)। ∴ p : t = 30v : 20v = 3 : 2।',
    examReference: 'সাধারণ বিমা কর্পোরেশনের সহকারী ব্যবস্থাপক ২০২৪',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'tr-q-3',
    originalNumber: '3',
    numericOrder: 3,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      '72 কি.মি./ঘণ্টা বেগে চলমান একটি ট্রেন 580 মিটার দীর্ঘ একটি প্ল্যাটফর্মকে 56 সেকেন্ডে অতিক্রম করে। ট্রেনটির দৈর্ঘ্য 540 মিটার হলে, 160 মিটার দীর্ঘ একটি সেতু অতিক্রম করতে ট্রেনটির কত সেকেন্ড সময় লাগবে?',
    options: ['35', '28', '27', '8', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 35',
    explanation:
      'ট্রেনের বেগ = 72 × (5/18) = 20 মি./সে.। সেতুসহ মোট দূরত্ব = 540 + 160 = 700 মিটার। ∴ প্রয়োজনীয় সময় = 700 ÷ 20 = 35 সেকেন্ড।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF)-এর কার্যালয়ের জুনিয়র অডিটর ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-4',
    originalNumber: '4',
    numericOrder: 4,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'একটি ট্রেন 20 কি.মি./ঘণ্টা বেগে চলছে। একজন ব্যক্তি একই দিকে 15 কি.মি./ঘণ্টা বেগে চলছে। ট্রেনটি যদি ব্যক্তিটিকে 3 মিনিটে অতিক্রম করে, তাহলে ট্রেনের দৈর্ঘ্য কত?',
    options: ['200 মিটার', '220 মিটার', '225 মিটার', '250 মিটার', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 250 মিটার',
    explanation:
      'আপেক্ষিক বেগ = (20 − 15) = 5 কি.মি./ঘণ্টা = 5 × (5/18) = 25/18 মি./সে.। 3 মিনিট = 180 সেকেন্ড। ∴ ট্রেনের দৈর্ঘ্য = (25/18) × 180 = 250 মিটার।',
    examReference: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশনের সহকারী কর্মকর্তা/কাম কম্পিউটার মুদ্রাক্ষরিক ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-5',
    originalNumber: '5',
    numericOrder: 5,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train crosses a signal pole in 20 seconds while it crosses a 200 meter long platform in 45 seconds. What is the length of the train in meter?',
    questionBn:
      'একটি ট্রেন একটি সিগন্যাল পিলার 20 সেকেন্ডে অতিক্রম করে যেখানে একটি 200 মি. লম্বা প্ল্যাটফর্ম 45 সেকেন্ডে অতিক্রম করে। ট্রেনের দৈর্ঘ্য কত?',
    options: ['120', '150', '160', '200'],
    correctIndex: 2,
    correctAnswerNote: '(c) 160',
    explanation:
      'ধরি, ট্রেনের দৈর্ঘ্য L এবং বেগ v। L = 20v এবং L + 200 = 45v। বিয়োগ করে: 25v = 200 ⇒ v = 8 মি./সে.। ∴ L = 20 × 8 = 160 মিটার।',
    examReference: 'শিল্প মন্ত্রণালয়ের অধীন বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-6',
    originalNumber: '6',
    numericOrder: 6,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn: 'একটি ট্রেন ঘণ্টায় 180 কিলোমিটার বেগে চললে প্রতি সেকেন্ডে ট্রেনটি কত মিটার চলবে?',
    options: ['20', '40', '50', '60', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 50',
    explanation: 'ট্রেনের বেগ = 180 কি.মি./ঘণ্টা = 180 × (1000 / 3600) = 50 মিটার/সেকেন্ড।',
    examReference: 'বাংলাদেশ পানি উন্নয়ন বোর্ডের হিসাব করণিক ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-7',
    originalNumber: '7',
    numericOrder: 7,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'একটি ট্রেন ঘণ্টায় 48 কি.মি. বেগে 21 সেকেন্ডে একটি সেতু অতিক্রম করল। ট্রেনটির দৈর্ঘ্য 80 মিটার হলে সেতুটির দৈর্ঘ্য কত মিটার?',
    options: ['140', '180', '200', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 200',
    explanation:
      'ট্রেনের বেগ = 48 × (1000 / 3600) = 40/3 মি./সে.। 80 + সেতুর দৈর্ঘ্য = (40/3) × 21 = 280 ⇒ সেতুর দৈর্ঘ্য = 280 − 80 = 200 মিটার।',
    examReference: 'মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তরের উচ্চমান সহকারী ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-8',
    originalNumber: '8',
    numericOrder: 8,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'একটি প্ল্যাটফর্মের দৈর্ঘ্য 100 মিটার। 150 মিটার লম্বা একটি ট্রেনকে ঐ প্ল্যাটফর্ম অতিক্রম করতে কত মিটার দূরত্ব অতিক্রম করতে হবে?',
    options: ['100', '150', '200', '250'],
    correctIndex: 3,
    correctAnswerNote: '(d) 250',
    explanation: 'মোট অতিক্রান্ত দূরত্ব = ট্রেনের দৈর্ঘ্য + প্ল্যাটফর্মের দৈর্ঘ্য = 150 + 100 = 250 মিটার।',
    examReference: 'পানি উন্নয়ন বোর্ডের অফিস সহায়ক ২০১৫',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-9',
    originalNumber: '9',
    numericOrder: 9,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'কমলাপুর স্টেশন থেকে একটি ট্রেন সকাল 7 টার সময় ঘণ্টায় 30 কি.মি. গতিতে চট্টগ্রামের উদ্দেশ্যে রওনা দিল। সকাল 9 টায় আরেকটি ট্রেন ঘণ্টায় 40 কি.মি. গতিতে চট্টগ্রামের উদ্দেশ্যে রওনা দিল। ট্রেন দুটি কমলাপুর থেকে কত কি.মি. দূরে মিলিত হবে?',
    options: ['120', '240', '360', 'কোনোটিই নয়'],
    correctIndex: 1,
    correctAnswerNote: '(b) 240',
    explanation:
      'মনে করি, কমলাপুর থেকে x কি.মি. দূরে মিলিত হবে। সময়ের পার্থক্য 9 − 7 = 2 ঘণ্টা। প্রশ্নমতে, x/30 − x/40 = 2 ⇒ (4x − 3x)/120 = 2 ⇒ x = 240 কি.মি.।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স কার্যালয়ের অধীন অডিটর ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-10',
    originalNumber: '10',
    numericOrder: 10,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Two trains started their journey from Dhaka and Chittagong towards each other at the speed of 40 kph and 20 kph at 8.30 am. When will they meet if the distance is 657 km?',
    questionBn:
      'দুটি ট্রেন ঢাকা এবং চট্টগ্রাম থেকে সকাল 8.30 টায় পরস্পরের দিকে যথাক্রমে 40 কি.মি./ঘণ্টা এবং 20 কি.মি./ঘণ্টা গতিতে যাত্রা শুরু করল। যদি ঢাকা ও চট্টগ্রামের দূরত্ব 657 কি.মি. হয়, তাহলে তারা কখন মিলিত হবে?',
    options: ['6:30 pm', '6:27 pm', '7:30 pm', '7:27 pm', 'None of these'],
    correctIndex: 3,
    correctAnswerNote: '(d) 7:27 pm',
    explanation:
      'আপেক্ষিক গতি = 40 + 20 = 60 কি.মি./ঘণ্টা। মিলিত হতে সময় = 657 ÷ 60 = 10.95 ঘণ্টা। 0.95 ঘণ্টা = 0.95 × 60 = 57 মিনিট। ∴ মিলিত হওয়ার সময় = সকাল 8:30 + 10 ঘণ্টা 57 মিনিট = সন্ধ্যা 7:27 pm।',
    examReference: 'বেজা এর সহকারী পরিচালক ২০২৩',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-11',
    originalNumber: '11',
    numericOrder: 11,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'কমলাপুর স্টেশন থেকে একটি ট্রেন সকাল 8 টার সময় ঘণ্টায় 30 কি.মি. গতিতে চট্টগ্রামের উদ্দেশ্যে রওনা দিল। সকাল 9 টায় আরেকটি ট্রেন ঘণ্টায় 40 কি.মি. গতিতে চট্টগ্রামের উদ্দেশ্যে রওনা দিল। ট্রেন দুটি কমলাপুর থেকে কত কি.মি. দূরে মিলিত হবে?',
    options: ['120', '240', '360', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 120',
    explanation:
      'ধরি, কমলাপুর থেকে x কি.মি. দূরে মিলিত হবে। সময়ের পার্থক্য = 1 ঘণ্টা। প্রশ্নমতে, x/30 − x/40 = 1 ⇒ (4x − 3x)/120 = 1 ⇒ x = 120 কি.মি.।',
    examReference: 'মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তরের উচ্চমান সহকারী ২০১৭',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-12',
    originalNumber: '12',
    numericOrder: 12,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'At 8 am two trains started traveling towards each other from stations 300 km apart. They passed each other at 12 noon, the same day. If the average speed of the faster train was 9 km more than that of the slower train, then what is the speed of the faster train in km/hr?',
    questionBn:
      'সকাল 8 টায় 300 km দূরত্বে দুটি ট্রেন একে অপরের দিকে স্টেশন হতে যাত্রা শুরু করল। তারা একে অপরকে একই দিনে 12 টায় অতিক্রম করে। যদি দ্রুততর ট্রেনটির গড় গতিবেগ অন্য ট্রেন হতে 9 km/hr বেশি হয় তবে দ্রুততর ট্রেনটির গতিবেগ কত?',
    options: ['40', '42', '45', 'None'],
    correctIndex: 1,
    correctAnswerNote: '(b) 42',
    explanation:
      'ধরি, দ্রুততর ট্রেনের গতি = x km/hr এবং অন্য ট্রেনের গতি = (x − 9) km/hr। সময় = 12 − 8 = 4 ঘণ্টা। প্রশ্নমতে, 4x + 4(x − 9) = 300 ⇒ 8x − 36 = 300 ⇒ 8x = 336 ⇒ x = 42 km/hr।',
    examReference: 'BAPEX এর সহকারী ব্যবস্থাপক ২০২৩',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-13',
    originalNumber: '13',
    numericOrder: 13,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A 250 meter long train passes a person in 10 seconds. The person was running at 5 km/hr in the opposite direction of the train. What is the speed of the train in km/hr?',
    questionBn:
      '250 মিটার লম্বা একটি ট্রেন একজন ব্যক্তিকে 10 সেকেন্ডে অতিক্রম করে। লোকটি ট্রেনের বিপরীত দিকে ঘণ্টায় 5 কি.মি. গতিতে দৌড়াচ্ছিল। ট্রেনের গতি কত?',
    options: ['50', '55', '75', '85', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 85',
    explanation:
      'আপেক্ষিক গতি = 250 / 10 = 25 মি./সে. = 25 × (18/5) = 90 কি.মি./ঘণ্টা। বিপরীত দিকে হওয়ায়, ট্রেনের গতি + 5 = 90 ⇒ ট্রেনের গতি = 85 কি.মি./ঘণ্টা।',
    examReference: 'পেট্রোবাংলার সহকারী ব্যবস্থাপক (প্রশাসন) ২০২৪',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-14',
    originalNumber: '14',
    numericOrder: 14,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'ঘণ্টায় 54 কি.মি. বেগে চলা একটি ট্রেন রেললাইনের পাশের একটি খুঁটিকে 17 সেকেন্ডে অতিক্রম করে। ট্রেনটির দৈর্ঘ্য কত?',
    options: ['120 মিটার', '155 মিটার', '220 মিটার', '255 মিটার', 'কোনোটিই নয়'],
    correctIndex: 3,
    correctAnswerNote: '(d) 255 মিটার',
    explanation:
      'ট্রেনের বেগ = 54 × (5/18) = 15 মি./সে.। ∴ ট্রেনের দৈর্ঘ্য = 15 × 17 = 255 মিটার।',
    examReference: 'মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তরের সাঁট-লিপিকার কাম কম্পিউটার অপারেটর ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-15',
    originalNumber: '15',
    numericOrder: 15,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'ঘণ্টায় 93 কি.মি. বেগে চলমান একটি ট্রেন 90 মিটার দীর্ঘ একটি সেতুকে 12 সেকেন্ডে অতিক্রম করে। 245 মিটার দীর্ঘ একটি সেতু অতিক্রম করতে ট্রেনটির কত সময় লাগবে?',
    options: ['12 সেকেন্ড', '15 সেকেন্ড', '18 সেকেন্ড', '24 সেকেন্ড', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 18 সেকেন্ড',
    explanation:
      'ট্রেনের বেগ = 93 × (5/18) = 155/6 মি./সে.। ধরি, ট্রেনের দৈর্ঘ্য x মিটার। 90 + x = 12 × (155/6) = 310 ⇒ x = 220 মিটার। 245 মিটার সেতু অতিক্রমে মোট দূরত্ব = 245 + 220 = 465 মিটার। ∴ সময় = 465 ÷ (155/6) = 465 × 6 / 155 = 18 সেকেন্ড।',
    examReference: 'বাংলাদেশ লোক-প্রশাসন প্রশিক্ষণ কেন্দ্রের বিভিন্ন পদ ২০১৯',
    difficulty: 'medium',
  },
  {
    id: 'tr-q-16',
    originalNumber: '16',
    numericOrder: 16,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train travels 10 miles at a speed of 50 miles per hour. How fast must the train travel on the return trip if the round-trip travel time is 20 minutes?',
    questionBn:
      'একটি ট্রেন 50 মাইল/ঘণ্টা বেগে 10 মাইল পথ যায়। যাওয়া আসা 20 মিনিটে সম্পন্ন করতে ফেরার পথে কত বেগে চলতে হবে?',
    options: ['55 miles/hour', '60 miles/hour', '65 miles/hour', '75 miles/hour', 'None'],
    correctIndex: 3,
    correctAnswerNote: '(d) 75 miles/hour',
    explanation:
      'যেতে সময় = 10/50 = 1/5 ঘণ্টা = 12 মিনিট। ফিরতে সময় = 20 − 12 = 8 মিনিট = 8/60 = 2/15 ঘণ্টা। ∴ ফেরার বেগ = 10 ÷ (2/15) = 75 miles/hour।',
    examReference: 'বাংলাদেশ সেতু কর্তৃপক্ষের সহকারী পরিচালক ২০২০',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-17',
    originalNumber: '17',
    numericOrder: 17,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      "ট্রেন মধুমতি স্টেশন 'ক' থেকে ভোর 4 টায় যাত্রা শুরু করে এবং সকাল 11 টায় স্টেশন 'খ' তে পৌঁছায়। আবার ট্রেন তিস্তা স্টেশন 'খ' থেকে সকাল 5:30 টায় যাত্রা শুরু করে সকাল 10 টায় স্টেশন 'ক' তে পৌঁছায়। ট্রেন দুটি সকাল কয়টায় পরস্পরকে অতিক্রম করা শুরু করেছিল?",
    options: ['7:28', '7:30', '7:33', '7:45', 'কোনোটিই নয়'],
    correctIndex: 4,
    correctAnswerNote: '(e) কোনোটিই নয়',
    explanation:
      'মধুমতি ট্রেনের মোট সময় = 11 − 4 = 7 ঘণ্টা; তিস্তা ট্রেনের মোট সময় = 10 − 5:30 = 4.5 ঘণ্টা। ধরি ভোর 4 টার t ঘণ্টা পর ট্রেন দুটি মিলিত হবে। তিস্তা 1.5 ঘণ্টা পরে ছাড়ে, তাই তার সময় (t − 1.5) ঘণ্টা। প্রশ্নমতে, t/7 + (t − 1.5)/4.5 = 1 ⇒ (9t + 14t − 21)/63 = 1 ⇒ 23t = 84 ⇒ t = 84/23 ≈ 3 ঘণ্টা 39 মিনিট। ∴ মিলিত হওয়ার সময় = ভোর 4:00 + 3:39 = সকাল 7:39।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF)-এর কার্যালয়ের অধীন অডিটর ২০১৯',
    difficulty: 'hard',
    hasStarMark: true,
    sourceAuditNote:
      'Source solution correctly derives t = 84/23 ≈ 3 hr 39 min (7:39 AM) though it prints "(4 + 84/23) = 7:39" as a minor notation typo.',
  },
  {
    id: 'tr-q-18',
    originalNumber: '18',
    numericOrder: 18,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Train X covers a distance of 150 km in 2 hours. Train Y covers a distance of 135 km in 3 hours. What is the ratio of speed of train X to train Y?',
    questionBn:
      'X ট্রেনটি 150 km যায় 2 ঘণ্টায়। Y ট্রেন 135 km যায় 3 ঘণ্টায়। ট্রেন X এবং ট্রেন Y এর বেগের অনুপাত কত?',
    options: ['3 : 2', '5 : 3', '7 : 4', '9 : 5'],
    correctIndex: 1,
    correctAnswerNote: '(b) 5 : 3',
    explanation:
      'X এর বেগ = 150 / 2 = 75 কি.মি./ঘণ্টা। Y এর বেগ = 135 / 3 = 45 কি.মি./ঘণ্টা। ∴ বেগের অনুপাত = 75 : 45 = 5 : 3।',
    examReference: 'শিল্প মন্ত্রণালয়ের অধীন বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-19',
    originalNumber: '19',
    numericOrder: 19,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'দুটি ট্রেন 60 কি.মি./ঘণ্টা এবং 90 কি.মি./ঘণ্টা বেগে একই স্থান হতে একে অপরের বিপরীত দিকে চলছে। এদের দৈর্ঘ্য যথাক্রমে 1.10 কিলোমিটার এবং 0.9 কিলোমিটার হলে ধীরগতির ট্রেনটির দ্রুতগতির ট্রেনটিকে অতিক্রম করতে কত সেকেন্ড সময় লাগবে?',
    options: ['36', '45', '48', '49', 'কোনোটিই নয়'],
    correctIndex: 2,
    correctAnswerNote: '(c) 48',
    explanation:
      'আপেক্ষিক গতি = 60 + 90 = 150 কি.মি./ঘণ্টা। মোট দূরত্ব = 1.10 + 0.9 = 2 কি.মি.। ∴ সময় = (2 / 150) ঘণ্টা = (1/75) × 3600 = 48 সেকেন্ড।',
    examReference: 'পায়রা বন্দর কর্তৃপক্ষের বিভিন্ন পদ ২০১৯',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-20',
    originalNumber: '20',
    numericOrder: 20,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Two trains starting at the same time from 2 stations 400 km apart and going in opposite direction cross each other at a distance of 240 km from one of the stations. What is the ratio of their speeds?',
    questionBn:
      'দুটি ট্রেন একই সময়ে 400 km দূরের দুটি স্টেশন থেকে একে অপরের দিকে যাত্রা শুরু করে এবং কোনো একটি স্টেশন থেকে 240 km দূরে তারা মিলিত হয়। তাদের বেগের অনুপাত নিচের কোনটি?',
    options: ['3 : 2', '4 : 3', '5 : 3', 'None'],
    correctIndex: 0,
    correctAnswerNote: '(a) 3 : 2',
    explanation:
      'একটি ট্রেন 240 km গেলে অপর ট্রেনটি একই সময়ে যায় = 400 − 240 = 160 km। সময় সমান হওয়ায় বেগের অনুপাত দূরত্বের অনুপাতের সমান = 240 : 160 = 3 : 2।',
    examReference: 'শিল্প মন্ত্রণালয়ের অধীন বিসিআইসি-এর সহকারী ব্যবস্থাপক (প্রশাসন) ২০১৮',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-21',
    originalNumber: '21',
    numericOrder: 21,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A jogger running at 9 km/hr alongside a railway track is 240 metres ahead of the engine of a 120 metres long train running at 45 km/hr in the same direction. In how much time will the train pass the jogger?',
    questionBn:
      'একজন ব্যক্তি 45 km/hr বেগে চলমান 120 মিটার দীর্ঘ একটি ট্রেনের ইঞ্জিনের 240 মিটার সামনে থেকে একই দিকে 9 km/hr বেগে দৌড়াচ্ছে। ট্রেনটি কত সময়ে ঐ ব্যক্তিকে অতিক্রম করবে?',
    options: ['3.6 sec', '18 sec', '36 sec', '72 sec', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 36 sec',
    explanation:
      'আপেক্ষিক বেগ = 45 − 9 = 36 km/hr = 36 × (5/18) = 10 m/s। মোট অতিক্রান্ত দূরত্ব = 240 + 120 = 360 মিটার। ∴ সময় = 360 / 10 = 36 সেকেন্ড।',
    examReference: 'Dutch Bangla Bank Ltd. (AO-2017)',
    difficulty: 'easy',
    hasStarMark: true,
    duplicateGroup: 'train-jogger-240-120',
  },
  {
    id: 'tr-q-22',
    originalNumber: '22',
    numericOrder: 22,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train 110 metres long is running with a speed of 60 km/hr. In what time will it pass a man who is running at 6 km/hr in the direction opposite to that in which the train is going?',
    questionBn:
      '110 মিটার দৈর্ঘ্যের একটি ট্রেন 60 km/hr বেগে চলে। বিপরীত দিক থেকে 6 km/hr বেগে চলমান একজন ব্যক্তিকে অতিক্রম করতে কত সময় লাগবে?',
    options: ['5 sec', '6 sec', '7 sec', '10 sec', 'None of these'],
    correctIndex: 1,
    correctAnswerNote: '(b) 6 sec',
    explanation:
      'আপেক্ষিক বেগ = 60 + 6 = 66 km/hr = 66 × (5/18) = 55/3 m/s। ∴ সময় = 110 ÷ (55/3) = 6 সেকেন্ড।',
    examReference: 'Jamuna Bank Ltd. (PO-2012)',
    difficulty: 'easy',
    sourceAuditNote: 'Source Bangla prints "একই দিকে" though the English stem and solution use opposite direction (60 + 6 = 66 km/hr).',
  },
  {
    id: 'tr-q-23',
    originalNumber: '23',
    numericOrder: 23,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train 120 meter long is travelling at a speed of 60 km/h. The time in which it will pass a passerby, walking at 6 km/h in the same direction is',
    questionBn:
      '120 মিটার দীর্ঘ একটি ট্রেন 60 km/hr বেগে চলে একই দিকে 6 km/h বেগে চলা একজন পথচারীকে কত সময়ে অতিক্রম করবে?',
    options: ['3 sec', '8 sec', '9 sec', '6 sec'],
    correctIndex: 1,
    correctAnswerNote: '(b) 8 sec',
    explanation:
      'আপেক্ষিক বেগ = 60 − 6 = 54 km/h = 54 × (5/18) = 15 m/s। ∴ সময় = 120 / 15 = 8 সেকেন্ড।',
    examReference: 'IFIC Bank Ltd. (MTO-2018)',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-24',
    originalNumber: '24',
    numericOrder: 24,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train 125 m long passes a man, running at 5 km/hr in the same direction in which the train is going in 10 seconds. The speed of the train is?',
    questionBn:
      '125 মিটার দৈর্ঘ্য বিশিষ্ট একটি ট্রেন একই দিকে 5 km/hr বেগে গমনরত একজন পথযাত্রীকে 10 সেকেন্ডে অতিক্রম করে। ট্রেনের বেগ কত?',
    options: ['45 km/hr', '50 km/hr', '54 km/hr', '55 km/hr'],
    correctIndex: 1,
    correctAnswerNote: '(b) 50 km/hr',
    explanation:
      'আপেক্ষিক বেগ = 125 / 10 = 12.5 m/s = 12.5 × (18/5) = 45 km/hr। একই দিকে হওয়ায়: ট্রেনের বেগ − 5 = 45 ⇒ ট্রেনের বেগ = 50 km/hr।',
    examReference: 'IFIC Bank Ltd. (MTO-2017)',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-25',
    originalNumber: '25',
    numericOrder: 25,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train 150 meter long and running at a speed of 60 km per hour takes 30 seconds to cross a bridge. What is the length of the bridge?',
    questionBn:
      '150 মিটার দীর্ঘ একটি ট্রেন ঘণ্টায় 60 km বেগে চলে 30s এ একটি সেতুকে অতিক্রম করে। সেতুর দৈর্ঘ্য কত?',
    options: ['350 meter', '450 meter', '500 meter', '650 meter'],
    correctIndex: 0,
    correctAnswerNote: '(a) 350 meter',
    explanation:
      'ট্রেনের বেগ = 60 × (5/18) = 50/3 m/s। 150 + সেতুর দৈর্ঘ্য = (50/3) × 30 = 500 ⇒ সেতুর দৈর্ঘ্য = 500 − 150 = 350 মিটার।',
    examReference: 'Islami Bank Bangladesh Ltd. (PO-2019)',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-26',
    originalNumber: '26',
    numericOrder: 26,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn: null,
    questionBn:
      'একটি ট্রেন 180 কি.মি./ঘণ্টা বেগে চলে 25 সেকেন্ডে 800 মিটার দীর্ঘ একটি সেতু অতিক্রম করে। ট্রেনটির দৈর্ঘ্য কত মিটার?',
    options: ['450', '900', '1250', '1800', 'কোনোটিই নয়'],
    correctIndex: 0,
    correctAnswerNote: '(a) 450',
    explanation:
      'ট্রেনের বেগ = 180 × (5/18) = 50 মি./সে.। 25 সেকেন্ডে অতিক্রান্ত দূরত্ব = 50 × 25 = 1250 মিটার। ∴ ট্রেনের দৈর্ঘ্য = 1250 − 800 = 450 মিটার।',
    examReference: 'কন্ট্রোলার জেনারেল ডিফেন্স ফাইন্যান্স (CGDF) (Junior Auditor-2019)',
    difficulty: 'easy',
  },
  {
    id: 'tr-q-27',
    originalNumber: '27',
    numericOrder: 27,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Two trains are moving in opposite directions at 60 km/hr and 90 km/hr. Their lengths are 1.10 km and 0.9 km respectively. The time taken by the slower train to cross the faster train in seconds is–',
    questionBn:
      'দুটি ট্রেন পরস্পর বিপরীত দিকে 60 km/hr ও 90 km/hr বেগে চলছে। ট্রেনদ্বয়ের দৈর্ঘ্য যথাক্রমে 1.1 km ও 0.9 km। দ্রুততর ট্রেনটিকে মন্থর ট্রেনটি কত সময়ে অতিক্রম করবে?',
    options: ['36', '45', '48', '49', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 48',
    explanation:
      'আপেক্ষিক বেগ = 60 + 90 = 150 km/hr। মোট দূরত্ব = 1.1 + 0.9 = 2 km। ∴ সময় = (2 / 150) × 3600 = 48 সেকেন্ড।',
    examReference: 'United Commercial Bank Ltd. (MTO-2017); Islami Bank Bangladesh Ltd. (PO-2017)',
    difficulty: 'easy',
    duplicateGroup: 'trains-60-90-1.1-0.9',
  },
  {
    id: 'tr-q-28',
    originalNumber: '28',
    numericOrder: 28,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train started its journey at 8 : 45 AM and travels for 1 hour at a speed of 45 km/hr and then it travels at 60 km/hr constant velocity. It has to reach a destination 255 km apart from its starting point then when will it reach its destination?',
    questionBn:
      'একটি ট্রেন সকাল 8:45 am এ যাত্রা শুরু করে। এটি 1 ঘণ্টা 45 কি.মি./ঘণ্টা গতিতে চলে। তারপর 60 কি.মি./ঘণ্টা সমবেগে চলতে থাকে। ট্রেনটিকে শুরুর স্থান হতে 255 কি.মি. দূরত্বের একটি গন্তব্যে পৌঁছাতে হবে। তাহলে এটি কখন তার গন্তব্যে পৌঁছাবে?',
    options: ['11.15 am', '12.15 pm', '1.15 pm', '1.15 am', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 1.15 pm',
    explanation:
      'প্রথম 1 ঘণ্টায় অতিক্রান্ত দূরত্ব = 45 কি.মি.। বাকি দূরত্ব = 255 − 45 = 210 কি.মি.। 60 কি.মি./ঘণ্টা বেগে বাকি পথ যেতে সময় = 210 / 60 = 3.5 ঘণ্টা। মোট সময় = 1 + 3.5 = 4.5 ঘণ্টা। ∴ পৌঁছানোর সময় = সকাল 8:45 + 4 ঘণ্টা 30 মিনিট = দুপুর 1:15 pm।',
    examReference: 'BSTI এর বিভিন্ন পদ ২০২৫',
    difficulty: 'easy',
    hasStarMark: true,
  },
  {
    id: 'tr-q-29',
    originalNumber: '29',
    numericOrder: 29,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Train Karnafuli starts from Chittagong at 6 AM and reaches Dhaka at 4 PM. Train Paharika starts from Dhaka at 7 AM and reaches Chittagong at 7:30 PM. At what time will the trains cross each other?',
    questionBn:
      'ট্রেন কর্ণফুলী সকাল ৬টায় চট্টগ্রাম থেকে ছেড়ে দুপুর ৪টায় ঢাকায় পৌঁছায়। ট্রেন পাহাড়িকা সকাল ৭টায় ঢাকা থেকে ছেড়ে সন্ধ্যা ৭টা ৩০ মিনিটে চট্টগ্রামে পৌঁছায়। ট্রেন দুটি কখন একে অপরকে অতিক্রম করবে?',
    options: ['11 AM', '11:40 AM', '12 PM', '12:45 PM', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 12 PM',
    explanation:
      'কর্ণফুলীর মোট সময় = 10 ঘণ্টা (বেগ d/10)। পাহাড়িকার মোট সময় = 12.5 ঘণ্টা (বেগ d/12.5)। ধরি, সকাল 6 টা থেকে t ঘণ্টা পর তারা মিলিত হবে। তাহলে t/10 + (t − 1)/12.5 = 1 ⇒ (12.5t + 10t − 10)/125 = 1 ⇒ 22.5t = 135 ⇒ t = 6 ঘণ্টা। ∴ মিলিত হওয়ার সময় = সকাল 6 + 6 ঘণ্টা = দুপুর 12 PM।',
    examReference: "IBA (MBA)-May '18",
    difficulty: 'medium',
  },
  {
    id: 'tr-q-30',
    originalNumber: '30',
    numericOrder: 30,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      "Train Green Arrow leaves Station A for Station B everyday at 7 PM. On a certain day, it was delayed by 2 hours. To cover up the time, it increased its average speed by 20% but still arrived at Station B 1 hour later than the scheduled time. What is the usual duration of the train's journey from Station A to Station B?",
    questionBn:
      'গ্রিন অ্যারো ট্রেনটি প্রতিদিন সন্ধ্যা 7টায় স্টেশন A থেকে স্টেশন B এর উদ্দেশ্যে ছেড়ে যায়। একটি নির্দিষ্ট দিনে ট্রেনটি 2 ঘণ্টা দেরি করে ছেড়েছিল। এই সময়টুকু পুষিয়ে নিতে এটি তার গড় গতি 20% বাড়িয়েছিল, কিন্তু তবুও নির্ধারিত সময়ের চেয়ে 1 ঘণ্টা দেরিতে স্টেশন B তে পৌঁছায়। স্টেশন A থেকে স্টেশন B পর্যন্ত ট্রেনের ভ্রমণের স্বাভাবিক সময়কাল কত?',
    options: ['6 hours', '6.5 hours', '8 hours', '8.5 hours', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 6 hours',
    explanation:
      'ধরি, স্বাভাবিক সময় t ঘণ্টা এবং স্বাভাবিক বেগ v। দূরত্ব d = vt। 2 ঘণ্টা দেরিতে ছেড়ে মাত্র 1 ঘণ্টা দেরিতে পৌঁছানোয় ভ্রমণ সময় = (t − 1) ঘণ্টা এবং নতুন বেগ = 1.2v। প্রশ্নমতে, vt = 1.2v(t − 1) ⇒ t = 1.2t − 1.2 ⇒ 0.2t = 1.2 ⇒ t = 6 ঘণ্টা।',
    examReference: "IBA (MBA)-May '18",
    difficulty: 'medium',
    hasStarMark: true,
  },
  {
    id: 'tr-q-31',
    originalNumber: '31',
    numericOrder: 31,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A jogger running at 9 kmph alongside a railway track is 240 metres ahead of the engine of a 120 metres long train running at 45 kmph in the same direction. In how much time will the train pass the jogger?',
    questionBn: null,
    options: ['3.6 sec', '18 sec', '36 sec', '72 sec', 'None of these'],
    correctIndex: 2,
    correctAnswerNote: '(c) 36 sec',
    explanation:
      'আপেক্ষিক বেগ = 45 − 9 = 36 km/hr = 10 m/s। মোট দূরত্ব = 240 + 120 = 360 m। ∴ সময় = 360 / 10 = 36 সেকেন্ড।',
    examReference: "examveda; IBA (MBA)-June '17",
    difficulty: 'easy',
    duplicateGroup: 'train-jogger-240-120',
  },
  {
    id: 'tr-q-32',
    originalNumber: '32',
    numericOrder: 32,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'Two trains starting at the same time from 2 stations 200 km apart and going towards each other cross each other at a distance of 110 km from one of the stations. What is the ratio of their speeds?',
    questionBn: null,
    options: ['11 : 9', '13 : 11', '3 : 2', '7 : 5', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 11 : 9',
    explanation:
      'একটি ট্রেন 110 km গেলে অপর ট্রেন একই সময়ে যায় = 200 − 110 = 90 km। ∴ বেগের অনুপাত = 110 : 90 = 11 : 9।',
    examReference: "gmatclub.com; IBA (MBA)-Dec '17",
    difficulty: 'easy',
  },
  {
    id: 'tr-q-33',
    originalNumber: '33',
    numericOrder: 33,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'A train when moves at an average speed of 75 km/hr, reaches its destination on time. When its average speed becomes 50 km/hr, it takes 1 more hour to reach its destination. Find the length of the journey in km.',
    questionBn: null,
    options: ['150', '180', '200', '240', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 150',
    explanation:
      'ধরি, দূরত্ব d km। প্রশ্নমতে, d/50 − d/75 = 1 ⇒ (3d − 2d)/150 = 1 ⇒ d = 150 km।',
    examReference: "IBA (MBA)-Dec '17",
    difficulty: 'easy',
  },
  {
    id: 'tr-q-34',
    originalNumber: '34',
    numericOrder: 34,
    collection: 'main',
    chapter: 'Problem on Trains',
    questionEn:
      'If two trains start from opposite direction Dhaka to Chittagong and the total distance is 675 km and cross each other after 3 hours. 1st train reaches its destination after 16 hours and 2nd do 25 hours, overall how much time do they (1 + 2 train) need?',
    questionBn: null,
    options: ['47 hours', '19 hours', '28 hours', '56 hours', 'None of these'],
    correctIndex: 0,
    correctAnswerNote: '(a) 47 hours',
    explanation:
      'মিলিত হওয়ার আগে উভয় ট্রেন 3 ঘণ্টা চলে। মিলিত হওয়ার পর ১ম ট্রেনটি গন্তব্যে পৌঁছাতে আরও 16 ঘণ্টা নেয়, তাই তার মোট সময় = 3 + 16 = 19 ঘণ্টা। ২য় ট্রেনটি আরও 25 ঘণ্টা নেয়, তাই তার মোট সময় = 3 + 25 = 28 ঘণ্টা। ∴ উভয় ট্রেনের মোট সম্মিলিত সময় = 19 + 28 = 47 ঘণ্টা। (উল্লেখ্য: মিলিত হওয়ার পর সময়ের অনুপাত থেকে বেগের অনুপাত v₁ : v₂ = √25 : √16 = 5 : 4; v₁ + v₂ = 675/3 = 225 km/h ⇒ v₁ = 125 km/h, v₂ = 100 km/h।)',
    examReference: "IBA (MBA)-Dec '21",
    difficulty: 'hard',
    sourceAuditNote:
      'Source PDF circles (c) 28 hours and writes "675/v1 = 16, 675/v2 = 25, Total Time: 16 + 25 = 41 hours" (inconsistent with v1 + v2 = 225). Interpreting 16 hr and 25 hr as post-meeting times gives individual totals 19 hr and 28 hr, and combined (1+2) time = 19 + 28 = 47 hours (a).',
  },
];
