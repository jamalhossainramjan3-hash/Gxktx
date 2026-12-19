import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.AI_GEN_MODEL || 'gemini-3.5-flash-lite';
const BANK_PATH = path.resolve(process.cwd(), 'src/data/questionBank.json');
const PUBLIC_BANK_PATH = path.resolve(process.cwd(), 'public/data/questionBank.json');
const OUT_DIR = path.resolve(process.cwd(), 'data/ai_priority_questions');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface PriorityWriterSpec {
  name: string;
  chapterId: string;
  chapterName: string;
  tier: 1 | 2 | 3;
  period: string;
  targetNewCount: number;
  keyFocus: string;
}

const PRIORITY_WRITERS: PriorityWriterSpec[] = [
  // === Tier 1 (প্রথম অগ্রাধিকার — ১৫ জন) ===
  {
    name: 'রবীন্দ্রনাথ ঠাকুর',
    chapterId: 'w_12w5bkl',
    chapterName: 'রবীন্দ্রনাথ ঠাকুর',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'গীতাঞ্জলি, সোনার তরী, বলাকা, গোরা, ঘরে-বাইরে, চোখের বালি, শেষের কবিতা, চার অধ্যায়, রক্তকরবী, ডাকঘর, বিসর্জন, চিত্রাঙ্গদা, কাবুলিওয়ালা, নষ্টনীড়, ছদ্মনাম (ভানুসিংহ ঠাকুর), উপাধি, নোবেল ১৯১৩, প্রথম কাব্য/উপন্যাস/নাটক/ছোটগল্প ও বিখ্যাত চরিত্র',
  },
  {
    name: 'কাজী নজরুল ইসলাম',
    chapterId: 'w_7jrbcb',
    chapterName: 'কাজী নজরুল ইসলাম',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'অগ্নি-বীণা, বিদ্রোহী, প্রলয়োল্লাস, সাম্যবাদী, ছায়ানট, বাঁধন-হারা, মৃত্যুক্ষুধা, কুহেলিকা, রিক্তের বেদন, ব্যথার দান, শিউলিমালা, ঝিলিমিলি, আলেয়া, যুগবাণী, রাজবন্দীর জবানবন্দী, ধূমকেতু/লাঙ্গল পত্রিকা, উপাধি, জন্ম-মৃত্যু, প্রথম রচনা',
  },
  {
    name: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    chapterId: 'w_17enghk',
    chapterName: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'দুর্গেশনন্দিনী (প্রথম সার্থক বাংলা উপন্যাস, ১৮৬৫), কপালকুণ্ডলা, মৃণালিনী, বিষবৃক্ষ, কৃষ্ণকান্তের উইল, আনন্দমঠ, দেবী চৌধুরাণী, রজনী, চন্দ্রশেখর, কমলাকান্তের দপ্তর, বঙ্গদর্শন পত্রিকা, সাহিত্যসম্রাট উপাধি, বিখ্যাত উক্তি (তুমি অধম তাই বলিয়া...)',
  },
  {
    name: 'মাইকেল মধুসূদন দত্ত',
    chapterId: 'w_1oj8jvc',
    chapterName: 'মাইকেল মধুসূদন দত্ত',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'মেঘনাদবধ কাব্য, তিলোত্তমাসম্ভব, বীরাঙ্গনা, ব্রজাঙ্গনা, চতুর্দশপদী কবিতাবলী (সনেট), শর্মিষ্ঠা (প্রথম আধুনিক বাংলা নাটক), পদ্মাবতী, কৃষ্ণকুমারী, একেই কি বলে সভ্যতা, বুড়ো সালিকের ঘাড়ে রোঁ, অমিত্রাক্ষর ছন্দ, দ্য ক্যাপটিভ লেডি',
  },
  {
    name: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
    chapterId: 'w_1ytc37f',
    chapterName: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'বাংলা গদ্যের জনক, বর্ণপরিচয়, বেতাল পঞ্চবিংশতি, শকুন্তলা, সীতার বনবাস, ভ্রান্তিবিলাস (কমেডি অব এররস), বিধবা বিবাহ প্রচলন, উপাধি (বিদ্যাসাগর, দয়ার সাগর), প্রথম মৌলিক রচনা (প্রভাবতী সম্ভাষণ)',
  },
  {
    name: 'শরৎচন্দ্র চট্টোপাধ্যায়',
    chapterId: 'w_uc4zmw',
    chapterName: 'শরৎচন্দ্র চট্টোপাধ্যায়',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 14,
    keyFocus: 'বড়দিদি, দেবদাস, শ্রীকান্ত (৪ খণ্ড), চরিত্রহীন, গৃহদাহ, পথের দাবী (ব্রিটিশ সরকার নিষিদ্ধ), দেনাপাওনা, পল্লীসমাজ, পরিণীতা, পণ্ডিতমশাই, মহেশ, বিলাসী, অভাগীর স্বর্গ, ছদ্মনাম (অনিলা দেবী), জগত্তারিণী পদক ও ডি.লিট',
  },
  {
    name: 'মীর মশাররফ হোসেন',
    chapterId: 'w_14nl3vi',
    chapterName: 'মীর মশাররফ হোসেন',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'বিষাদ-সিন্ধু, রত্নবতী, জমিদার দর্পণ, বসন্তকুমারী, গাজী মিয়ার বস্তানী, উদাসীন পথিকের মনের কথা, আমার জীবনী, ছদ্মনাম (গাজী মিয়া), আজীজন নেহার ও হিতকরী পত্রিকা',
  },
  {
    name: 'বেগম রোকেয়া',
    chapterId: 'w_fz2hjp',
    chapterName: 'বেগম রোকেয়া সাখাওয়াত হোসেন',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'সুলতানার স্বপ্ন (Sultana\'s Dream, ১৯০৫), মতিচুর (১ম ও ২য় খণ্ড), অবরোধবাসিনী, পদ্মরাগ, পিপাসা, স্ত্রীজাতির অবনতি, জন্ম-মৃত্যু (৯ ডিসেম্বর), সাখাওয়াত মেমোরিয়াল গার্লস স্কুল, আঞ্জুমানে খাওয়াতীনে ইসলাম',
  },
  {
    name: 'জসীমউদদীন',
    chapterId: 'w_7zrlyg',
    chapterName: 'জসীমউদ্দীন',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'পল্লীকবি উপাধি, রাখালী, নকশী কাঁথার মাঠ, সোজন বাদিয়ার ঘাট, বালুচর, ধানক্ষেত, হাসু, এক পয়সার বাঁশী, কবর (কবিতা, ছাত্রজীবনে কল্লোল পত্রিকায়), বেদের মেয়ে (নাটক), বোবা কাহিনী (উপন্যাস), জীবন কথা, চলে মুসাফির',
  },
  {
    name: 'জীবনানন্দ দাশ',
    chapterId: 'w_12axwlx',
    chapterName: 'জীবনানন্দ দাশ',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'রূপসী বাংলার কবি, নির্জনতার কবি, ঝরা পালক (প্রথম কাব্য), ধূসর পাণ্ডুলিপি, বনলতা সেন, মহাপৃথিবী, সাতটি তারার তিমির, রূপসী বাংলা, বেলা অবেলা কালবেলা, মাল্যবান (উপন্যাস), কবিতার কথা (প্রবন্ধ), জন্ম-মৃত্যু (বরিশাল)',
  },
  {
    name: 'প্যারীচাঁদ মিত্র',
    chapterId: 'w_4oohsx',
    chapterName: 'প্যারীচাঁদ মিত্র',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'ছদ্মনাম টেকচাঁদ ঠাকুর, আলালের ঘরের দুলাল (১৮৫৮, বাংলা সাহিত্যের প্রথম উপন্যাস), মদ খাওয়া বড় দায় জাত থাকার কি উপায়, অভেদী, আধ্যাত্মিকা, মাসিক পত্রিকা সম্পাদনা, আলালী ভাষা ও ঠকচাচা চরিত্র',
  },
  {
    name: 'দীনবন্ধু মিত্র',
    chapterId: 'w_14ll9ub',
    chapterName: 'দীনবন্ধু মিত্র',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'নীলদর্পণ (১৮৬০, ঢাকা থেকে প্রথম প্রকাশিত, ইংরেজি অনুবাদ মাইকেল মধুসূদন দত্ত), নবীন তপস্বিনী, সধবার একাদশী (নিমচাঁদ চরিত্র), বিয়ে পাগলা বুড়ো, লীলাবতী, জামাই বারিক, কমলে কামিনী, জন্ম-মৃত্যু',
  },
  {
    name: 'দ্বিজেন্দ্রলাল রায়',
    chapterId: 'w_4bhrf8',
    chapterName: 'দ্বিজেন্দ্রলাল রায়',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 12,
    keyFocus: 'শাজাহান, নূরজাহান, মেবার পতন, চন্দ্রগুপ্ত, প্রতাপসিংহ, সাজাহান, তারাবাঈ, বিরহ, কল্কি অবতার, একঘরে, ধনধান্য পুষ্প ভরা (দেশাত্মবোধক গান), আর্যগাথা, হাসির গান, ডি.এল. রায়',
  },
  {
    name: 'প্রমথ চৌধুরী',
    chapterId: 'w_1hzjhq0',
    chapterName: 'প্রমথ চৌধুরী',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'চলিত রীতির প্রবর্তক, ছদ্মনাম বীরবল, সবুজপত্র পত্রিকা (১৯১৪), বীরবলের হালখাতা, তেল-নুন-লকড়ী, রায়তের কথা, বই পড়া, চার ইয়ারী কথা, সনেট পঞ্চাশৎ, পদচারণ, ভাষা ও সাহিত্য বিষয়ক প্রবন্ধ',
  },
  {
    name: 'সৈয়দ ওয়ালীউল্লাহ',
    chapterId: 'w_az2j2k',
    chapterName: 'সৈয়দ ওয়ালীউল্লাহ',
    tier: 1,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'লালসালু (মজিদ, জমিলা, রহিমা চরিত্র), চাঁদের অমাবস্যা (আরেফ আলী, কাদের), কাঁদো নদী কাঁদো, বহিপীর (নাটক), তরঙ্গভঙ্গ, সুড়ঙ্গ, নয়নচারা ও দুই তীর (ছোটগল্প), ফরাসি অনুবাদ Tree Without Roots',
  },

  // === Tier 2 (দ্বিতীয় অগ্রাধিকার — ১৫ জন) ===
  {
    name: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়',
    chapterId: 'w_y0zmb2',
    chapterName: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'পথের পাঁচালী (অপু-দুর্গা), অপরাজিত, আরণ্যক, ইছামতী (রবীন্দ্র পুরস্কার), চাঁদের পাহাড়, দৃষ্টিপ্রদীপ, দেবযান, আদর্শ হিন্দু হোটেল, মেঘমল্লার, মৌরীফুল, যাত্রাবদল, পুঁইমাচা',
  },
  {
    name: 'মানিক বন্দ্যোপাধ্যায়',
    chapterId: 'w_wiyxjs',
    chapterName: 'মানিক বন্দ্যোপাধ্যায়',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'পদ্মা নদীর মাঝি (কুবের-কপিলা-হোসেন মিয়া), পুতুল নাচের ইতিকথা (শশী-কুসুম), জননী, দিবারাত্রির কাব্য, শহরতলী, অহিংসা, চতুষ্কোণ, অতসী মামী, প্রাগৈতিহাসিক, সরীসৃপ, আসল নাম প্রবোধকুমার বন্দ্যোপাধ্যায়',
  },
  {
    name: 'তারাশঙ্কর বন্দ্যোপাধ্যায়',
    chapterId: 'w_8p6yxz',
    chapterName: 'তারাশঙ্কর বন্দ্যোপাধ্যায়',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'গণদেবতা (জ্ঞানপীঠ পুরস্কার), পঞ্চগ্রাম, কবি, হাঁসুলী বাঁকের উপকথা, ধাত্রীদেবতা, কালিন্দী, আরোগ্য নিকেতন, চৈতালী ঘূর্ণি, জলসাঘর, বেদেনী, ডাকহরকরা',
  },
  {
    name: 'বেগম সুফিয়া কামাল',
    chapterId: 'w_14scyvz',
    chapterName: 'বেগম সুফিয়া কামাল',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'সাঁঝের মায়া (নজরুলের ভূমিকা), মায়া কাজল, মন ও জীবন, কেয়ার কাঁটা (গল্পগ্রন্থ), একাত্তরের ডায়েরী (মুক্তিযুদ্ধভিত্তিক স্মৃতিকথা), উদাত্ত পৃথিবী, প্রশস্তি ও প্রার্থনা, জননী সাহসিকা উপাধি, বেগম পত্রিকা',
  },
  {
    name: 'ফররুখ আহমদ',
    chapterId: 'w_1k05vqj',
    chapterName: 'ফররুখ আহমদ',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'মুসলিম রেনেসাঁর কবি, সাত সাগরের মাঝি, সিরাজাম মুনীরা, হাতেম তায়ী (কাহিনীকাব্য), নৌফেল ও হাতেম (কাব্যনাট্য), মুহূর্তের কবিতা (সনেট), পাখির বাসা ও হরফের ছড়া (শিশুসাহিত্য), পাঞ্জেরী কবিতা',
  },
  {
    name: 'শামসুর রাহমান',
    chapterId: 'w_1h9q4q4',
    chapterName: 'শামসুর রাহমান',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'নাগরিক কবি, প্রথম গান দ্বিতীয় মৃত্যুর আগে, রৌদ্র করোটিতে, বিধ্বস্ত নীলিমা, নিজ বাসভূমে, বন্দী শিবির থেকে, বুক তার বাংলাদেশের হৃদয়, স্বাধীনতা তুমি, তোমাকে পাওয়ার জন্য হে স্বাধীনতা, আসাদের শার্ট, কালের ধুলোয় লেখা',
  },
  {
    name: 'সৈয়দ শামসুল হক',
    chapterId: 'w_h6gmbm',
    chapterName: 'সৈয়দ শামসুল হক',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'সব্যসাচী লেখক, পরানের গহীন ভিতর, বৈশাখে রচিত পংক্তিমালা, পায়ের আওয়াজ পাওয়া যায়, নূরলদীনের সারাজীবন, ঈর্ষা, নিষিদ্ধ লোবান, নীল দংশন, খেলারাম খেলে যা, তাস (ছোটগল্প)',
  },
  {
    name: 'আল মাহমুদ',
    chapterId: 'w_1nxw2fy',
    chapterName: 'আল মাহমুদ',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'লোক লোকান্তর, কালের কলস, সোনালী কাবিন, মায়াবী পর্দা দুলে ওঠো, বখতিয়ারের ঘোড়া, পানকৌড়ির রক্ত (গল্প), ডাহুকী, কাবিলের বোন, উপমহাদেশ, যেভাবে বেড়ে উঠি (আত্মজীবনী)',
  },
  {
    name: 'আবুল ফজল',
    chapterId: 'w_7hnz2w',
    chapterName: 'আবুল ফজল',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'চৌচির (উপন্যাস), রাঙা প্রভাত, প্রদীপ ও পতঙ্গ, মাটির পৃথিবী, রেখাচিত্র (আত্মজীবনী), সাহিত্য ও সংস্কৃতি সাধনা, মানবতন্ত্র, দুর্দিনের দিনলিপি, শিখা গোষ্ঠী/বুদ্ধির মুক্তি আন্দোলন',
  },
  {
    name: 'সৈয়দ মুজতবা আলী',
    chapterId: 'w_1wzfx4',
    chapterName: 'সৈয়দ মুজতবা আলী',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'ছদ্মনাম সত্যপীর, দেশে-বিদেশে (ভ্রমণকাহিনী), পঞ্চতন্ত্র, চাচা কাহিনী, ময়ূরকণ্ঠী, শবনম (উপন্যাস), অবিশ্বাস্য, জলে-ডাঙ্গায়, টুনি মেম, পণ্ডিত মশাই, বই কেনা',
  },
  {
    name: 'শওকত ওসমান',
    chapterId: 'w_1t48e8v',
    chapterName: 'শওকত ওসমান',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'জননী, ক্রীতদাসের হাসি (আদমজী পুরস্কার), জাহান্নাম হইতে বিদায়, দুই সৈনিক, নেকড়ে অরণ্য, সমাগম, রাজা উপাখ্যান, জুনু আপা ও অন্যান্য গল্প, আমলার মামলা (নাটক), আসল নাম শেখ আজিজুর রহমান',
  },
  {
    name: 'সেলিনা হোসেন',
    chapterId: 'w_ge5jx5',
    chapterName: 'সেলিনা হোসেন',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'হাঙর নদী গ্রেনেড (মুক্তিযুদ্ধ), পোকামাকড়ের ঘরবসতি, গায়ত্রী সন্ধ্যা, নীল ময়ূরের যৌবন (চর্যাপদভিত্তিক), জলোচ্ছ্বাস, মগ্ন চৈতন্যে শিস, কাঁটাতারে প্রজাপতি, যাপিত জীবন, বাংলা একাডেমি পুরস্কার',
  },
  {
    name: 'হুমায়ূন আহমেদ',
    chapterId: 'w_11r1ll1',
    chapterName: 'হুমায়ূন আহমেদ',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'নন্দিত নরকে (প্রথম উপন্যাস), শঙ্খনীল কারাগার, জোছনা ও জননীর গল্প, আগুনের পরশমণি, শ্যামল ছায়া, মধ্যাহ্ন, দেয়াল, হিমু ও মিসির আলি সিরিজ, দেবী, এইসব দিনরাত্রি, বহুব্রীহি, কোথাও কেউ নেই',
  },
  {
    name: 'আহমদ ছফা',
    chapterId: 'w_1b24vx5',
    chapterName: 'আহমদ ছফা',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'ওঙ্কার (গণঅভ্যুত্থান), গাভী বিত্তান্ত, সূর্য তুমি সাথী, অর্ধেক নারী অর্ধেক ঈশ্বর, পুষ্প বৃক্ষ এবং বিহঙ্গ পুরাণ, যদ্যপি আমার গুরু, বাঙালি মুসলমানের মন, বুদ্ধিবৃত্তির নতুন বিন্যাস, জাগ্রত বাংলাদেশ',
  },
  {
    name: 'আখতারুজ্জামান ইলিয়াস',
    chapterId: 'w_1es0j51',
    chapterName: 'আখতারুজ্জামান ইলিয়াস',
    tier: 2,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'চিলেকোঠার সেপাই (৬৯-এর গণঅভ্যুত্থান), খোয়াবনামা (তেভাগা ও ফকির আন্দোলন), অন্য ঘরে অন্য স্বর, খোঁয়ারি, দুধে ভাতে উৎপাত, দোজখের ওম, জাল স্বপ্ন স্বপ্নের জাল, সংস্কৃতির ভাঙা সেতু (প্রবন্ধ)',
  },

  // === Tier 3 (তৃতীয় অগ্রাধিকার — ১৬ জন) ===
  {
    name: 'বিহারীলাল চক্রবর্তী',
    chapterId: 'w_xi8d2d',
    chapterName: 'বিহারীলাল চক্রবর্তী',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'ভোরের পাখি উপাধি (রবীন্দ্রনাথ দিয়েছেন), গীতিকবিতার জনক, সারদামঙ্গল, বঙ্গসুন্দরী, সাধের আসন, নিসর্গসন্দর্শন, প্রেমপ্রবাহিণী, বন্ধুবিয়োগ',
  },
  {
    name: 'কায়কোবাদ',
    chapterId: 'w_9556vc',
    chapterName: 'কায়কোবাদ',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'আসল নাম মোহাম্মদ কাজেম আল কোরেশী, মহাশ্মশান (পানিপথের তৃতীয় যুদ্ধভিত্তিক মহাকাব্য), অশ্রুমালা, শিবমন্দির, বিরহবিলাপ, অমিয়ধারা, কুসুমকানন, মহররম শরীফ',
  },
  {
    name: 'সত্যেন্দ্রনাথ দত্ত',
    chapterId: 'w_satyendranath',
    chapterName: 'সত্যেন্দ্রনাথ দত্ত',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'ছন্দের জাদুকর উপাধি, সবিতা, সন্ধিক্ষণ, বেণু ও বীণা, হোমশিখা, কুহু ও কেকা, অভ্র-আবীর, তীর্থসলিল, তীর্থরেণু, পালকির গান, ঝর্ণার গান, আমরা কবিতা',
  },
  {
    name: 'আবুল মনসুর আহমদ',
    chapterId: 'w_pyth9j',
    chapterName: 'আবুল মনসুর আহমদ',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'আয়না (ব্যঙ্গ গল্পগ্রন্থ), ফুড কনফারেন্স, গালিভারের সফরনামা, আসমানী পর্দা, আমার দেখা রাজনীতির পঞ্চাশ বছর (আত্মজীবনী), সত্য মিথ্যা, জীবন ক্ষুধা, বাংলা একাডেমি পুরস্কার',
  },
  {
    name: 'মোতাহের হোসেন চৌধুরী',
    chapterId: 'w_motaher_hossain',
    chapterName: 'মোতাহের হোসেন চৌধুরী',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 10,
    keyFocus: 'সংস্কৃতি-কথা (প্রবন্ধ), সভ্যতা ও সুখ (অনুবাদ), শিক্ষা ও মনুষ্যত্ব প্রবন্ধ, বুদ্ধির মুক্তি আন্দোলন, শিখা পত্রিকার লেখক, বার্ট্রান্ড রাসেল ও ক্লাইভ বেলের অনুবাদক',
  },
  {
    name: 'সিকান্দার আবু জাফর',
    chapterId: 'w_w5sr1l',
    chapterName: 'সিকান্দার আবু জাফর',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'সমকাল পত্রিকার সম্পাদক, আমাদের সংগ্রাম চলবেই, বাংলা ছাড়ো কবিতা, প্রসন্ন প্রহর, বৈরী বৃষ্টিতে, তিমিরান্তিক, শকুন্তলা, সিরাজ-উদ-দৌলা ও মহাকবির প্রয়াণ (নাটক)',
  },
  {
    name: 'মুনীর চৌধুরী',
    chapterId: 'w_b1rhjr',
    chapterName: 'মুনীর চৌধুরী',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'কবর (ভাষা আন্দোলনভিত্তিক নাটক), রক্তাক্ত প্রান্তর (পানিপথের ৩য় যুদ্ধ), চিঠি, দণ্ডকারণ্য, কেউ কিছু বলতে পারে না, মুখরা রমণী বশীকরণ, রূপার কৌটা, মীর মানস, তুলনামূলক সমালোচনা, বাংলা কী-বোর্ড মুনীর অপটিমা',
  },
  {
    name: 'জহির রায়হান',
    chapterId: 'w_qu6bpy',
    chapterName: 'জহির রায়হান',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'হাজার বছর ধরে (টুনি, মন্তু), আরেক ফাল্গুন (ভাষা আন্দোলন), বরফ গলা নদী, শেষ বিকেলের মেয়ে, আর কত দিন, তৃষ্ণা, কয়েকজন মৃত্যু, জীবন থেকে নেয়া ও স্টপ জেনোসাইড (চলচ্চিত্র)',
  },
  {
    name: 'আবু ইসহাক',
    chapterId: 'w_wdflwa',
    chapterName: 'আবু ইসহাক',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'সূর্য দীঘল বাড়ী (জয়গুন, হাশু, ১৯৫৫), পদ্মার পলিদ্বীপ, মহাপতঙ্গ (ছোটগল্প), হারেম, জোঁক (বিখ্যাত ছোটগল্প)',
  },
  {
    name: 'হাসান আজিজুল হক',
    chapterId: 'w_7ob0mt',
    chapterName: 'হাসান আজিজুল হক',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'আগুনপাখি (উপন্যাস), সাবিত্রী উপাখ্যান, আত্মজা ও একটি করবী গাছ (ছোটগল্প), সমুদ্রের স্বপ্ন শীতের অরণ্য, জীবন ঘষে আগুন, নামহীন গোত্রহীন, পাতালে হাসপাতালে, রাঢ়বঙ্গের কথা',
  },
  {
    name: 'হেলাল হাফিজ',
    chapterId: 'w_helal_hafiz',
    chapterName: 'হেলাল হাফিজ',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'যে জলে আগুন জ্বলে (১৯৮৬), নিষিদ্ধ সম্পাদকীয় ("এখন যৌবন যার মিছিলে যাবার তার শ্রেষ্ঠ সময়"), কবিতা একাত্তর, বেদনাকে বলেছি কেঁদো না, কাব্যগ্রন্থ ও বাংলা একাডেমি পুরস্কার',
  },
  {
    name: 'সেলিম আল দীন',
    chapterId: 'w_1uvzlm0',
    chapterName: 'সেলিম আল দীন',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'নাট্যাচার্য উপাধি, কিত্তনখোলা, কেরামতমঙ্গল, চাকা, হাত হদাই, যৈবতী কন্যার মন, হরগজ, প্রাচ্য, নিমজ্জন, মুনতাসীর ফ্যান্টাসি, জন্ডিস ও বিবিধ বেলুন, জাহাঙ্গীরনগর বিশ্ববিদ্যালয় নাটক ও নাট্যতত্ত্ব বিভাগ',
  },
  {
    name: 'রশীদ করীম',
    chapterId: 'w_py4b26',
    chapterName: 'রশীদ করিম',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'উত্তম পুরুষ, প্রসন্ন পাষাণ, আমার যত গ্লানি, প্রেম একটি লাল গোলাপ, সাধারণ লোকের কাহিনী, একালের রূপকথা, প্রথম প্রেম',
  },
  {
    name: 'রাজিয়া খান',
    chapterId: 'w_1q13lmo',
    chapterName: 'রাজিয়া খান',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'বটতলার উপন্যাস, অনুকল্প, প্রতিচিত্র, চিত্রকাব্য, হে মহাজীবন, দ্রৌপদী, বাংলা একাডেমি ও একুশে পদকপ্রাপ্ত',
  },
  {
    name: 'মাহমুদুল হক',
    chapterId: 'w_e1esch',
    chapterName: 'মাহমুদুল হক',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'জীবন আমার বোন (মুক্তিযুদ্ধ), খেলাঘর, যেখানে খোরগোশ, কালো বরফ (দেশভাগ), নিরাপদ তন্দ্রা, অনুর পাঠশালা, মাটির জাহাজ, অশরীরী',
  },
  {
    name: 'ইমদাদুল হক মিলন',
    chapterId: 'w_b6um83',
    chapterName: 'ইমদাদুল হক মিলন',
    tier: 3,
    period: 'আধুনিক যুগ',
    targetNewCount: 8,
    keyFocus: 'নূরজাহান (মহাকাব্যিক উপন্যাস), যাবজ্জীবন, পরাধীনতা, কালো ঘোড়া, রূপনগর, বান্দাবাড়ি, মেঘবালিকা, কালাকাল, ভোরের পাখি',
  },
];

const SCHEMA = {
  type: 'object',
  properties: {
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          questionText: { type: 'string' },
          options: {
            type: 'array',
            items: { type: 'string' },
          },
          correctAnswer: { type: 'string' },
          subtopic: {
            type: 'string',
            enum: [
              'জীবনী',
              'উপন্যাস',
              'নাটক',
              'কাব্য ও কবিতা',
              'প্রবন্ধ',
              'ছোটগল্প',
              'সাহিত্যকর্ম',
              'ছদ্মনাম ও উপাধি',
              'পত্রপত্রিকা ও সংগঠন',
              'মুক্তিযুদ্ধ ও ভাষা আন্দোলন',
              'রচনা ও উক্তি',
              'গুরুত্বপূর্ণ তথ্য',
            ],
          },
          literaryWork: { type: 'string' },
          aiExplanation: { type: 'string' },
        },
        required: [
          'questionText',
          'options',
          'correctAnswer',
          'subtopic',
          'literaryWork',
          'aiExplanation',
        ],
      },
    },
  },
  required: ['questions'],
};

function normQ(s: string): string {
  return String(s || '')
    .toLowerCase()
    .replace(/[\s\u200c\u200d।,?!:;"'’‘“”()\-–—]/g, '')
    .replace(/়/g, '');
}

async function generateForWriter(
  spec: PriorityWriterSpec,
  existingTexts: string[],
): Promise<any[]> {
  const sampleExisting = existingTexts.slice(0, 45).join('\n- ');
  const prompt = `You are a senior BCS & Bangladesh Bank exam question setter for Bangla Literature.
Generate EXACTLY ${spec.targetNewCount} MOST IMPORTANT, HIGH-YIELD Bengali MCQ questions for:
Writer: ${spec.name} (Priority Tier ${spec.tier})
Key exam-tested areas to cover across genres: ${spec.keyFocus}

STRICT QUALITY RULES:
1. Only ask CLASSIC, HIGH-YIELD BCS/Bank/NTRCA/Primary exam questions (birth/death, pen name, title, first work, famous poem/novel/story/drama/essay, characters, famous quotes, major awards, liberation war/language movement works, edited magazines). NO obscure or unnecessary trivia!
2. Every single factual detail MUST be 100% accurate and verified. Do NOT guess or fabricate titles or years. If unsure of an exact year, ask about the author/genre/character/work instead.
3. Spread questions across DIFFERENT categories (poem, novel, drama, short story, essay, biography, pen name/title, magazine/quote).
4. Each question MUST have EXACTLY 4 distinct Bengali options prefixed with "ক) ", "খ) ", "গ) ", "ঘ) ".
5. "correctAnswer" MUST match the EXACT text of one of the 4 options (including its prefix like "খ) ...").
6. "aiExplanation" MUST be a concise, clear 1–2 sentence Bengali explanation with helpful exam context (author, genre, year, character, or related fact).
7. Do NOT duplicate any of the existing questions below:
${sampleExisting ? `- ${sampleExisting}` : '(none yet)'}

Return JSON strictly matching the schema.`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SCHEMA,
        },
        store: false,
      });
      const parsed = JSON.parse((interaction.output_text || '{}').trim());
      const items = Array.isArray(parsed.questions) ? parsed.questions : [];
      return items.filter(
        (q: any) =>
          q &&
          typeof q.questionText === 'string' &&
          q.questionText.trim().length > 6 &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          q.options.includes(q.correctAnswer) &&
          typeof q.aiExplanation === 'string' &&
          q.aiExplanation.trim().length > 5,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`  Retry ${attempt}/4 for ${spec.name}: ${msg.slice(0, 140)}`);
      await new Promise((r) => setTimeout(r, /429|503/.test(msg) ? 4500 * attempt : 2000 * attempt));
    }
  }
  return [];
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY missing');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const bank = JSON.parse(fs.readFileSync(BANK_PATH, 'utf8'));
  const existingNorms = new Set<string>(
    bank.questions.map((q: any) => normQ(q.questionText)),
  );
  const existingByChapter = new Map<string, string[]>();
  for (const q of bank.questions) {
    if (!q.isAiGenerated) {
      const arr = existingByChapter.get(q.chapterId) || [];
      arr.push(String(q.questionText || '').slice(0, 120));
      existingByChapter.set(q.chapterId, arr);
    }
  }

  let totalAdded = 0;

  // Generate with small concurrency (3 at a time) + per-writer checkpoint caching
  const CONCURRENCY = 3;
  for (let i = 0; i < PRIORITY_WRITERS.length; i += CONCURRENCY) {
    const batch = PRIORITY_WRITERS.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (spec) => {
        const ckpt = path.join(OUT_DIR, `${spec.chapterId}.json`);
        if (fs.existsSync(ckpt)) {
          const cached = JSON.parse(fs.readFileSync(ckpt, 'utf8'));
          console.log(`↺ Cached ${spec.name}: ${cached.length} Qs`);
          totalAdded += cached.length;
          return;
        }
        const existingTexts = existingByChapter.get(spec.chapterId) || [];
        const rawItems = await generateForWriter(spec, existingTexts);
        const deduped: any[] = [];
        for (const item of rawItems) {
          const n = normQ(item.questionText);
          if (!n || existingNorms.has(n)) continue;
          if (deduped.some((d) => normQ(d.questionText) === n)) continue;
          deduped.push(item);
        }
        fs.writeFileSync(ckpt, JSON.stringify(deduped, null, 2), 'utf8');
        console.log(`✓ Generated T${spec.tier} ${spec.name}: +${deduped.length}/${spec.targetNewCount}`);
        totalAdded += deduped.length;
      }),
    );
  }

  console.log(`\nTotal cached AI priority questions across ${PRIORITY_WRITERS.length} writers: ${totalAdded}`);

  // Merge cleanly into questionBank.json:
  // 1) Remove any previously merged AI priority questions (idempotent re-run)
  const bookQuestions = bank.questions.filter((q: any) => !q.isAiGenerated);

  // 2) Tag existing book questions for priority writers with priorityTier (DO NOT touch isImportant/star!)
  const tierByChapter = new Map<string, 1 | 2 | 3>();
  for (const spec of PRIORITY_WRITERS) {
    tierByChapter.set(spec.chapterId, spec.tier);
  }
  for (const q of bookQuestions) {
    const t = tierByChapter.get(q.chapterId);
    if (t) {
      q.priorityTier = t;
    } else {
      delete q.priorityTier;
    }
  }

  // 3) Append newly generated AI priority questions (isImportant: false so NOT in Star section!)
  const seenAfterBook = new Set<string>(bookQuestions.map((q: any) => normQ(q.questionText)));
  const newAiQuestions: any[] = [];
  for (const spec of PRIORITY_WRITERS) {
    const ckpt = path.join(OUT_DIR, `${spec.chapterId}.json`);
    if (!fs.existsSync(ckpt)) continue;
    const items = JSON.parse(fs.readFileSync(ckpt, 'utf8'));
    items.forEach((item: any, idx: number) => {
      const n = normQ(item.questionText);
      if (!n || seenAfterBook.has(n)) return;
      seenAfterBook.add(n);
      const tierLabel =
        spec.tier === 1
          ? '১ম অগ্রাধিকার'
          : spec.tier === 2
            ? '২য় অগ্রাধিকার'
            : '৩য় অগ্রাধিকার';
      newAiQuestions.push({
        id: `ai_p${spec.tier}_${spec.chapterId}_${idx + 1}`,
        part: 2,
        questionType: 'mcq',
        questionText: item.questionText.trim(),
        options: item.options.map((o: string) => o.trim()),
        correctAnswer: item.correctAnswer.trim(),
        originalExplanation: 'Explanation not available',
        aiExplanation: item.aiExplanation.trim(),
        writerName: spec.name,
        chapterId: spec.chapterId,
        chapterName: spec.chapterName,
        period: spec.period,
        subtopic: item.subtopic || 'গুরুত্বপূর্ণ তথ্য',
        literaryWork: (item.literaryWork || '').trim(),
        examNameYear: `AI গুরুত্বপূর্ণ প্রশ্ন (${tierLabel})`,
        examCount: 0,
        latestYear: 0,
        isImportant: false, // STRICTLY NOT in the Star ★ section!
        priorityTier: spec.tier,
        isAiGenerated: true,
        pdfPage: 0,
        printedPage: '',
        needsReview: false,
      });
    });
  }

  const mergedQuestions = [...bookQuestions, ...newAiQuestions];

  // 4) Rebuild chapter counts & add any missing priority writer chapters (e.g. সত্যেন্দ্রনাথ দত্ত, মোতাহের হোসেন চৌধুরী, হেলাল হাফিজ)
  const chapterMap = new Map<string, any>();
  for (const ch of bank.chapters) {
    chapterMap.set(ch.id, {
      ...ch,
      questionCount: 0,
      importantCount: 0,
      subtopics: {},
    });
  }
  for (const spec of PRIORITY_WRITERS) {
    if (!chapterMap.has(spec.chapterId)) {
      chapterMap.set(spec.chapterId, {
        id: spec.chapterId,
        name: spec.chapterName,
        isWriter: true,
        period: spec.period,
        questionCount: 0,
        importantCount: 0,
        priorityTier: spec.tier,
        subtopics: {},
      });
    } else {
      chapterMap.get(spec.chapterId).priorityTier = spec.tier;
    }
  }
  for (const q of mergedQuestions) {
    let ch = chapterMap.get(q.chapterId);
    if (!ch) {
      ch = {
        id: q.chapterId,
        name: q.chapterName || q.writerName,
        isWriter: Boolean(q.writerName),
        period: q.period || 'আধুনিক যুগ',
        questionCount: 0,
        importantCount: 0,
        subtopics: {},
      };
      chapterMap.set(q.chapterId, ch);
    }
    ch.questionCount += 1;
    if (q.isImportant) ch.importantCount += 1;
    if (q.subtopic) {
      ch.subtopics[q.subtopic] = (ch.subtopics[q.subtopic] || 0) + 1;
    }
  }

  const rebuiltChapters = [...chapterMap.values()]
    .filter((c) => c.questionCount > 0)
    .sort((a, b) => b.questionCount - a.questionCount);

  bank.questions = mergedQuestions;
  bank.chapters = rebuiltChapters;
  bank.totalQuestions = mergedQuestions.length;
  bank.totalImportant = mergedQuestions.filter((q: any) => q.isImportant).length;
  bank.totalAiQuestions = newAiQuestions.length;
  bank.totalPriorityQuestions = mergedQuestions.filter((q: any) => Boolean(q.priorityTier)).length;
  bank.totalChapters = rebuiltChapters.length;
  bank.totalWriters = rebuiltChapters.filter((c: any) => c.isWriter).length;

  const jsonOut = JSON.stringify(bank);
  fs.writeFileSync(BANK_PATH, jsonOut, 'utf8');
  fs.writeFileSync(PUBLIC_BANK_PATH, jsonOut, 'utf8');

  console.log('\n=== MERGED BANK SUMMARY ===');
  console.log(`Book OCR questions: ${bookQuestions.length}`);
  console.log(`NEW AI priority questions: ${newAiQuestions.length}`);
  console.log(`Total questions: ${bank.totalQuestions}`);
  console.log(`Star ★ post-2020 important (UNCHANGED): ${bank.totalImportant}`);
  console.log(`Priority writers tagged (Tier 1-3, incl. book+AI): ${bank.totalPriorityQuestions}`);
  console.log(`Total chapters: ${bank.totalChapters} | Total writers: ${bank.totalWriters}`);
  console.log(`Size: ${(Buffer.byteLength(jsonOut) / 1024).toFixed(1)} KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
