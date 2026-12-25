import { MathChapter, MathQuestion } from '../types/math';

export const CHAPTER_TYPE_ORDER: Record<MathChapter, readonly string[]> = {
  'Number System': [
    'Number Classification (Rational/Irrational)',
    'Prime & Composite Numbers',
    'Even, Odd & Consecutive Integers',
    'Divisibility & Remainders',
    'Factors, Multiples & Trailing Zeros',
    'Unit Digit, Squares & Roots',
    'Fractions, Decimals & Simplification',
    'Range, Signs & Inequalities',
    'Digits, Place Value & Number Properties',
  ],
  'H.C.F and L.C.M': [
    'Direct H.C.F, L.C.M & Algebraic',
    'Product, H.C.F & L.C.M Relation',
    'Ratio with H.C.F & L.C.M',
    'Divisors & Factors Count',
    'Bells, Signals & Periodic Meetings',
    'Remainders, Addition & Subtraction',
    'Equal Grouping, Packing & Cutting',
  ],
  'Algebraic Expression': [
    'Square Identities (a² + b², x ± 1/x)',
    'Cube Identities (a³ ± b³, x³ ± 1/x³)',
    'Factorization, Expansion & Polynomials',
    'Decimal, Fraction & Surd Simplification',
    'Algebraic Equations & Ratios',
    'Algebraic Word Problems & Evaluation',
  ],
  Equation: [
    'Linear & Algebraic Equations',
    'Simultaneous Equations',
    'Quadratic & Higher-Degree Equations',
    'Cost, Price & Shopping Problems',
    'Fixed & Variable Cost / Billing',
    'Coins, Notes & Mix Problems',
    'Fractions & Sharing Problems',
    'Number, Transfer & Comparison',
    'Unitary Method & Work Rate',
    'Line, Arrangement & Geometry',
  ],
  'Sequence and Series': [
    'Arithmetic Progression (nth Term)',
    'Sum of Series',
    'Geometric Progression & Doubling',
    'Number Pattern & Missing Term',
    'Alternating & Fibonacci Series',
    'Consecutive Integers & Average',
  ],
  'Function and Set': [
    'Function Evaluation & Operations',
    'Two-Set Venn Diagrams',
    'Three-Set Venn Diagrams',
    'Percentage & Survey Set Problems',
    'Set Counting & Min/Max Overlap',
  ],
  'Exponential and Logarithm': [
    'Laws of Exponents & Simplification',
    'Exponential Equations',
    'Logarithms',
    'Roots, Surds & Nested Radicals',
    'Powers, Factors & Unit Digits',
    'Growth & Word Problems',
  ],
  Inequality: [
    'Linear & Compound Inequalities',
    'Sign Properties & Positive/Negative',
    'Range, Maximum & Minimum Values',
    'Quadratic & Absolute Value Inequalities',
    'Fraction & Power Comparisons',
    'Word Problems on Inequalities',
  ],
  Average: [
    'Basic & Algebraic Averages',
    'Combined & Weighted Averages',
    'Consecutive Numbers & Series Averages',
    'Inclusion, Exclusion & Replacement',
    'Age & Group Weight Averages',
    'Runs, Marks & Correction Errors',
    'Maximum, Minimum & Median-Mode',
    'Income, Expense & Word Problems',
  ],
  'Problems on Numbers': [
    'Basic Number Equations',
    'Two-Digit & Three-Digit Numbers',
    'Fraction & Ratio Word Problems',
    'Fraction Comparison & Ordering',
    'Sum, Difference & Product of Numbers',
    'Consecutive, Even/Odd & Parity',
    'Decimal, Algebraic & Custom Operations',
    'Container, Sharing & Practical Problems',
  ],
  'Problems on Ages': [
    'Present & Direct Age Relations',
    'Ratio of Ages',
    'Past & Future Age Shifts',
    'Sum & Difference of Ages',
    'Average Age Problems',
    'Multi-Person & Family Age Problems',
  ],
  Percentage: [
    'Basic Percentage & Conversions',
    'Successive Change & Net Effect',
    'Price, Consumption & Expenditure',
    'Income, Expense & Savings',
    'Exams, Marks & Pass/Fail',
    'Elections, Population & Growth',
    'Discount, Tax, VAT & Commission',
    'Word Problems, Sets & Mixtures',
  ],
  'Ratio and Proportion': [
    'Basic Ratios, Proportions & Algebraic',
    'Combined & Continued Ratios',
    'Dividing Amounts & Sharing',
    'Adding, Removing & Ratio Change',
    'Income, Expense & Coins/Notes',
    'Class, Group & Percentage Ratios',
    'Ages, Numbers & Speed Ratios',
    'Mixtures, Solutions & Word Problems',
  ],
  Partnership: [
    'Simple Partnership (Equal Time)',
    'Compound Partnership (Different Times)',
    'Reserve, Charity & Conditional Profit',
  ],
  'Time and Work': [
    'Individual & Combined Work Rate',
    'Leaving, Joining & Sequential Work',
    'Efficiency & Comparative Speed',
    'Unitary Method & Chain Rule (MDH)',
    'Men, Women & Boys Equivalence',
    'Machines, Production & Rate Problems',
    'Wages, Payments & Work Sharing',
  ],
  'Pipes & Cisterns': [
    'Inlet Pipes Working Together',
    'Inlet & Outlet Pipes (Filling & Emptying)',
    'Pipes Opened or Closed Sequentially',
    'Tank Capacity & Volume Problems',
  ],
  'Time, Speed and Distance': [
    'Basic Speed, Time & Distance',
    'Average Speed & Multi-Part Journeys',
    'Speed Change & Time Difference',
    'Relative Speed: Same Direction (Overtaking)',
    'Relative Speed: Opposite Direction & Meeting',
    'Walk & Ride / Ratios of Speed & Time',
  ],
  'Boats and Streams': [
    'Boat & Stream Speed Basics',
    'Round-Trip & Total Time',
    'Loaded vs. Empty / Ratio & Time Comparison',
    'System of Upstream & Downstream Equations',
    'Source Misplaced (LCM / Periodic Meeting)',
  ],
  'Problem on Trains': [
    'Unit Conversion & Crossing a Pole/Man',
    'Crossing a Platform or Bridge',
    'Relative Speed: Moving Person or Train',
    'Two Trains Meeting & Catch-Up',
    'Speed Ratios & Multi-Part Journeys',
    'Speed Change & Time Difference',
  ],
  Mixture: [
    'Adding Water, Salt, Sugar or Acid',
    'Evaporation & Concentration Change',
    'Replacement & Successive Mixing',
    'Alligation & Price Ratio',
    'Mixing & Selling for Profit/Loss',
    'Weight, Specific Gravity & Ratios',
    'Source Misplaced (Discount / Successive %)',
  ],
  'Simple Interest': [
    'Basic Interest, Principal, Rate & Time',
    'Amount at Two Different Times',
    'Doubling, Tripling & Fractional Growth',
    'Split Investments & Blended Rates',
    'Comparing Equal Interest & Combined Sums',
    'Short-Term, Tax & Rate Change',
  ],
  'Compound Interest': [
    'Annual Compound Amount & Interest',
    'Semiannual & Monthly Compounding',
    'Finding Time, Rate & Present Value',
  ],
  'Profit-Loss': [
    'Basic Cost, Selling Price & Profit/Loss %',
    'Price Difference (Loss to Profit Shift)',
    'Marked Price, Discount & Commission',
    'Quantity-Based (Cost vs. Selling of n Items)',
    'Two Items, Ratios & Overall Gain/Loss',
    'If Bought Cheaper & Sold Lower/Higher',
    'Spoilage, Theft & Mixed Goods',
    'Successive % Change & Markup/Markdown',
    'Source Misplaced (Partnership)',
  ],
};

function classifyNumberSystem(text: string): string {
  if (/rational|irrational|মূলদ|অমূলদ|বাস্তব সংখ্যা|স্বাভাবিক সংখ্যা|real number|natural number|whole number|imaginary|binary|বাইনারি|দশমিক থেকে|roman|রোমান/i.test(text)) {
    return 'Number Classification (Rational/Irrational)';
  }
  if (/prime|composite|মৌলিক|যৌগিক|সহমৌলিক|co-?prime/i.test(text)) {
    return 'Prime & Composite Numbers';
  }
  if (/unit'?s?\s*digit|last\s*digit|একক\s*স্থানীয়|এককের\s*অঙ্ক|square\s*root|perfect\s*square|বর্গমূল|পূর্ণ\s*বর্গ|পূর্ণবর্গ|ঘনমূল|cube\s*root|cube\s*of|√|∛/i.test(text)) {
    return 'Unit Digit, Squares & Roots';
  }
  if (/trailing\s*zero|zeroes?\s*at\s*the\s*end|শূন্যের\s*সংখ্যা|factorial|!\b|divisor|factor|গুণনীয়ক|উৎপাদক|ভাজক|multiple|গুণিতক/i.test(text)) {
    return 'Factors, Multiples & Trailing Zeros';
  }
  if (/divisible|remainder|divide[ds]?|division|বিভাজ্য|ভাগশেষ|অবশিষ্ট|ভাগফল|ভাজ্য|নিঃশেষে|ভাগ\s*কর/i.test(text)) {
    return 'Divisibility & Remainders';
  }
  if (/\beven\b|\bodd\b|consecutive|parity|জোড়|বিজোড়|ক্রমিক|পরপর/i.test(text)) {
    return 'Even, Odd & Consecutive Integers';
  }
  if (/decimal|fraction|দশমিক|ভগ্নাংশ|পৌনঃপুনিক|recurring|÷|\d\/\d/i.test(text)) {
    return 'Fractions, Decimals & Simplification';
  }
  if (/[<>≤≥]|maximum|minimum|greatest\s+possible|least\s+possible|negative|সর্বোচ্চ|সর্বনিম্ন|ঋণাত্মক/i.test(text)) {
    return 'Range, Signs & Inequalities';
  }
  if (/digit|অঙ্ক|place\s*value|স্থানীয়\s*মান|base\s*10|largest|smallest|বৃহত্তম|ক্ষুদ্রতম/i.test(text)) {
    return 'Digits, Place Value & Number Properties';
  }
  return 'Digits, Place Value & Number Properties';
}

function classifyHcfLcm(text: string): string {
  if (/bell|clock|signal|flash|traffic|light|interval|meet|ঘণ্টা|ঘন্টা|অন্তর|একত্রে|বাজতে/i.test(text)) {
    return 'Bells, Signals & Periodic Meetings';
  }
  if (/ratio|অনুপাত|\d\s*:\s*\d/i.test(text)) {
    return 'Ratio with H.C.F & L.C.M';
  }
  if (/product|গুণফল|একটি সংখ্যা.*অপর সংখ্যা|other number/i.test(text) && /(হ|ল|গ)\.সা\.গু|h\.?c\.?f|l\.?c\.?m|g\.?c\.?d/i.test(text)) {
    return 'Product, H.C.F & L.C.M Relation';
  }
  if (/divisor|factor|ভাজক|গুণনীয়ক|উৎপাদক/i.test(text)) {
    return 'Divisors & Factors Count';
  }
  if (/remainder|added|add|subtract|least number|smallest number|অবশিষ্ট|যোগ করলে|যোগ করা|বিয়োগ|ক্ষুদ্রতম সংখ্যা|কমপক্ষে আরো|not exceeding|বর্গাকারে|represent integers/i.test(text)) {
    return 'Remainders, Addition & Subtraction';
  }
  if (/cube|tile|wire|tree|row|coin|pack|chocolate|pen|boys|students|seated|plant|equal|block|মুদ্রা|সারি|চকলেট|ছাত্র|ভাগ করা/i.test(text)) {
    return 'Equal Grouping, Packing & Cutting';
  }
  return 'Direct H.C.F, L.C.M & Algebraic';
}

function classifyAlgebra(text: string): string {
  if (/³|\^3|\bcube\b|ঘন/i.test(text) && !/∛/.test(text)) {
    return 'Cube Identities (a³ ± b³, x³ ± 1/x³)';
  }
  if (/remainder|ভাগশেষ|polynomial|বহুপদী|divisible|বিভাজ্য|factor|উৎপাদক|expand|বিস্তৃতি/i.test(text)) {
    return 'Factorization, Expansion & Polynomials';
  }
  if (/²|\^2|1\/[a-z]|[a-z]\s*[+\-−]\s*[a-z].*(?:ab|xy|pq)|বর্গ/i.test(text)) {
    return 'Square Identities (a² + b², x ± 1/x)';
  }
  if (/simplify|সরল|equivalent to|closest to|√|∛|0\.\d|÷|×|in terms of|double.*triple|triple.*double/i.test(text)) {
    return 'Decimal, Fraction & Surd Simplification';
  }
  if (/বেতন|টাকা|সঞ্চয়|মার্বেল|সপ্তাহ|tk\.|company|women|men|number.*exceeds|subtracted from|of a number|age|বয়স|দাম|কিন/i.test(text)) {
    return 'Algebraic Word Problems & Evaluation';
  }
  if (/=|ratio|অনুপাত|value of/i.test(text)) {
    return 'Algebraic Equations & Ratios';
  }
  return 'Algebraic Word Problems & Evaluation';
}

function classifyAges(text: string): string {
  if (/average|গড়/i.test(text)) {
    return 'Average Age Problems';
  }
  if (/ratio|অনুপাত|\d+\s*:\s*\d+/i.test(text)) {
    return 'Ratio of Ages';
  }
  if (/family|married|marriage|wedding|born|birth|sister|brother|mother.*father|father.*mother|grand|three|four|পরিবার|বিবাহ|বিয়ে|জন্ম|মাতা.*পিতা|পিতা.*মাতা|বোন|ভাই|দাদা|নানা/i.test(text)) {
    return 'Multi-Person & Family Age Problems';
  }
  if (/sum of.*ages?|total.*age|together|difference|সমষ্টি|যোগফল|পার্থক্য|অন্তর|কম|বেশি|older|younger|exceeds/i.test(text) && !/ago|hence|later|after|before|পূর্বে|আগে|পরে|পর/i.test(text)) {
    return 'Sum & Difference of Ages';
  }
  if (/ago|hence|later|after|before|years from now|পূর্বে|আগে|পরে|পর/i.test(text)) {
    return 'Past & Future Age Shifts';
  }
  return 'Present & Direct Age Relations';
}

function classifyPercentage(text: string): string {
  if (/election|vote|voter|candidate|population|town|city|village|doubled|নিবাচন|নির্বাচন|ভোট|প্রার্থী|জনসংখ্যা|লোকসংখ্যা|গ্রাম|শহর/i.test(text)) {
    return 'Elections, Population & Growth';
  }
  if (/exam|examination|pass|fail|marks|score|test|পরীক্ষা|পাস|পাশ|ফেল|নম্বর|উত্তীর্ণ/i.test(text)) {
    return 'Exams, Marks & Pass/Fail';
  }
  if (/discount|vat|tax|commission|marked price|regular price|dividend|share|insurance|interest|waiver|ছাড়|মূল্যছাড়|ডিসকাউন্ট|ভ্যাট|ট্যাক্স|শুল্ক|কমিশন|লিখিত মূল্য|মুনাফার হার|আয়কর|বিক্রয়\s*কর|কর\s*(?:কর্তন|দিতে|যোগ্য|মুক্ত|ের\s*হার|পূর্ব|সহ)|মওকুফ/i.test(text)) {
    return 'Discount, Tax, VAT & Commission';
  }
  if (/income|salary|wage|earn|spend|spent|expense|expenditure|save|saving|rent|donation|আয়|বেতন|মজুরি|খরচ|ব্যয়|সঞ্চয়|জমা|ভাড়া|সম্পদের/i.test(text) && !/consumption|ভোগ|ব্যবহার.*কমা/i.test(text)) {
    return 'Income, Expense & Savings';
  }
  if (/consumption|reduce.*price.*more|price.*increased.*reduce|price.*decreas.*increase|former value|diesel|oil|sugar|salt|rice|mango|tea|budget|ভোগ|ব্যবহার|চিনি|লবণ|তেল|আম|চা পাতা|কাপড়ের মূল্য|খরচ.*বৃদ্ধি.*না/i.test(text)) {
    return 'Price, Consumption & Expenditure';
  }
  if (/increased.*then|reduced.*then|decreased.*then|successive|revenue|area|volume|height|length|breadth|net effect|trapezium|restore to the original|পরবর্তীতে|আবার.*(?:কম|বাড়|বৃদ্ধি|হ্রাস)|পুনরায়|আয়তন|ক্ষেত্রফল|মোটে.*উপর|প্রতি\s*বছর|প্রতিবছর|টিকিট|বাসের/i.test(text)) {
    return 'Successive Change & Net Effect';
  }
  if (/club|school|class|student|male|female|boys|girls|men|women|defective|box|marble|pen|tank|bucket|sugar cane|sugarcane|survey|shipment|mixture|milk|water|পাত্র|ট্যাংক|ক্লাব|স্কুল|কলেজ|শ্রেণিকক্ষ|পুরুষ|মহিলা|নারী|ছাত্র|ছাত্রী|বালক|বালিকা|ত্রুটি|মার্বেল|জরিপ|আম|বাক্স/i.test(text)) {
    return 'Word Problems, Sets & Mixtures';
  }
  return 'Basic Percentage & Conversions';
}

function classifyRatio(text: string): string {
  if (/mixture|solution|milk|water|acid|alloy|মিশ্রণ|দুধ|পানি|অ্যাসিড/i.test(text)) {
    return 'Mixtures, Solutions & Word Problems';
  }
  if (/income|salary|expense|expenditure|saving|coin|note|rupee|paisa|আয়|বেতন|ব্যয়|খরচ|সঞ্চয়|মুদ্রা|নোট/i.test(text)) {
    return 'Income, Expense & Coins/Notes';
  }
  if (/age|speed|বয়স|বেগ|গতি/i.test(text)) {
    return 'Ages, Numbers & Speed Ratios';
  }
  if (/boy|girl|male|female|student|class|%|percent|ছাত্র|ছাত্রী|বালক|বালিকা|পুরুষ|মহিলা|শতাংশ/i.test(text)) {
    return 'Class, Group & Percentage Ratios';
  }
  if (/add|added|subtract|remove|increase|decrease|becomes|যোগ|বিয়োগ|বৃদ্ধি|হ্রাস/i.test(text)) {
    return 'Adding, Removing & Ratio Change';
  }
  if (/divide|share|distribute|ভাগ|বণ্টন/i.test(text)) {
    return 'Dividing Amounts & Sharing';
  }
  if (/[a-z]\s*:\s*[a-z].*[a-z]\s*:\s*[a-z]|ক\s*:\s*খ.*খ\s*:\s*গ/i.test(text)) {
    return 'Combined & Continued Ratios';
  }
  return 'Basic Ratios, Proportions & Algebraic';
}

function classifyPartnership(text: string): string {
  if (/charity|donate|reserve|saving|salary|দান|সঞ্চিত|সংরক্ষিত/i.test(text)) {
    return 'Reserve, Charity & Conditional Profit';
  }
  if (/month|after|join|withdraw|leave|মাস|পরে|যোগ|তুলে/i.test(text)) {
    return 'Compound Partnership (Different Times)';
  }
  return 'Simple Partnership (Equal Time)';
}

function classifyTimeWork(text: string): string {
  if (/wage|earn|paid|pay|tk\.|bdt|মজুরি|পারিশ্রমিক|টাকা/i.test(text)) {
    return 'Wages, Payments & Work Sharing';
  }
  if (/machine|type|page|bottle|toy|produce|print|মেশিন|টাইপ|পৃষ্ঠা|বোতল|উৎপাদন/i.test(text)) {
    return 'Machines, Production & Rate Problems';
  }
  if (/woman|women|boy|boys|child|children|মহিলা|নারী|বালক|শিশু/i.test(text)) {
    return 'Men, Women & Boys Equivalence';
  }
  if (/twice|thrice|fast|faster|efficient|efficiency|দক্ষ|দ্বিগুণ|তিনগুণ|গতি/i.test(text)) {
    return 'Efficiency & Comparative Speed';
  }
  if (/left|leave|leaves|join|joins|alternate|every\s+2nd|চলে\s*যায়|চলে\s*গেল|যোগ\s*দেয়|অবশিষ্ট/i.test(text)) {
    return 'Leaving, Joining & Sequential Work';
  }
  if (/soldier|garrison|food|provision|contractor|hours\/day|workers|সৈন্য|খাবার|খাদ্য|ঠিকাদার|দৈনিক/i.test(text)) {
    return 'Unitary Method & Chain Rule (MDH)';
  }
  return 'Individual & Combined Work Rate';
}

function classifyPipes(text: string): string {
  if (/liter|litre|gallon|capacity|volume|cm³|লিটার|গ্যালন|ধারণক্ষমতা|আয়তন/i.test(text)) {
    return 'Tank Capacity & Volume Problems';
  }
  if (/closed|turn.*off|after|বন্ধ|পরে|অর্ধেক\s*সময়/i.test(text)) {
    return 'Pipes Opened or Closed Sequentially';
  }
  if (/empty|empties|emptied|leak|outlet|খালি|নির্গমন/i.test(text)) {
    return 'Inlet & Outlet Pipes (Filling & Emptying)';
  }
  return 'Inlet Pipes Working Together';
}

function classifyTimeSpeedDistance(text: string): string {
  if (/walk.*ride|bicycle|ratio.*speed|ratio.*time|সাইকেল|হেঁটে.*গিয়ে|অনুপাত/i.test(text)) {
    return 'Walk & Ride / Ratios of Speed & Time';
  }
  if (/opposite|towards each other|meet|cross each other|বিপরীত|মিলিত|দেখা\s*হবে/i.test(text)) {
    return 'Relative Speed: Opposite Direction & Meeting';
  }
  if (/overtake|catch up|same direction|beats|অতিক্রম|একই\s*দিকে/i.test(text)) {
    return 'Relative Speed: Same Direction (Overtaking)';
  }
  if (/late|earlier|early|instead of|faster.*less|slower.*more|আগে|দেরি|বৃদ্ধি\s*করা|কমে\s*যা/i.test(text)) {
    return 'Speed Change & Time Difference';
  }
  if (/average|return|round trip|partly|half|গড়|ফিরে\s*আস|অর্ধেক/i.test(text)) {
    return 'Average Speed & Multi-Part Journeys';
  }
  return 'Basic Speed, Time & Distance';
}

function classifyBoatsStreams(text: string): string {
  if (/stadium|circular|252|মিলিত/i.test(text)) {
    return 'Source Misplaced (LCM / Periodic Meeting)';
  }
  if (/10\s*km.*25\s*km|15\s*km.*50\s*km|40%/i.test(text)) {
    return 'System of Upstream & Downstream Equations';
  }
  if (/twice as fast|empty|cargo|unloading|twice as long|দ্বিগুণ|মালামাল|খালি/i.test(text)) {
    return 'Loaded vs. Empty / Ratio & Time Comparison';
  }
  if (/return|starting point|48|72|144|ফিরে\s*আস/i.test(text)) {
    return 'Round-Trip & Total Time';
  }
  return 'Boat & Stream Speed Basics';
}

function classifyTrains(text: string): string {
  if (/delayed|on time|takes 1 more hour|round-trip|ফেরার\s*পথে|দেরি|স্বাভাবিক/i.test(text)) {
    return 'Speed Change & Time Difference';
  }
  if (/ratio of.*speed|বেগের\s*অনুপাত|travels for 1 hour|constant velocity|সমবেগে/i.test(text)) {
    return 'Speed Ratios & Multi-Part Journeys';
  }
  if (/towards each other|same direction.*stations|from.*to.*at \d|cross each other|মিলিত|পরস্পরের\s*দিকে|কর্ণফুলী|মধুমতি|কমলাপুর/i.test(text)) {
    return 'Two Trains Meeting & Catch-Up';
  }
  if (/jogger|passerby|running at \d|walking at \d|moving in opposite|বিপরীত\s*দিকে|একই\s*দিকে/i.test(text)) {
    return 'Relative Speed: Moving Person or Train';
  }
  if (/platform|bridge|প্ল্যাটফর্ম|সেতু/i.test(text)) {
    return 'Crossing a Platform or Bridge';
  }
  return 'Unit Conversion & Crossing a Pole/Man';
}

function classifyMixture(text: string): string {
  if (/bookstore|listed price/i.test(text)) {
    return 'Source Misplaced (Discount / Successive %)';
  }
  if (/replaced|replace|ফেলে\s*দিয়ে|প্রতিস্থাপন/i.test(text)) {
    return 'Replacement & Successive Mixing';
  }
  if (/evaporat|বাষ্পীভূত/i.test(text)) {
    return 'Evaporation & Concentration Change';
  }
  if (/profit|gain|selling|sold|লাভ|মুনাফা|বিক্রি|বিক্রয়/i.test(text)) {
    return 'Mixing & Selling for Profit/Loss';
  }
  if (/times as heavy|gravel|cement|olive-oil|veg food|calories|peanut|ভারী|নুড়ি|নিরামিষ|অলিভ/i.test(text)) {
    return 'Weight, Specific Gravity & Ratios';
  }
  if (/proportion|in what ratio|average cost|per pound|per kg.*cost|কি\s*অনুপাতে|কোন\s*অনুপাতে|গড়/i.test(text)) {
    return 'Alligation & Price Ratio';
  }
  return 'Adding Water, Salt, Sugar or Acid';
}

function classifySimpleInterest(text: string): string {
  if (/120-day|120\s*দিন|tax|levy|1 july|১\s*জুলাই|rate increases|2%\s*বাড়লে/i.test(text)) {
    return 'Short-Term, Tax & Rate Change';
  }
  if (/split|part of|two accounts|two banks|additional|excess|অতিরিক্ত|দুটি\s*হিসাব|বাকি\s*অংশ|অপর\s*অংশ/i.test(text)) {
    return 'Split Investments & Blended Rates';
  }
  if (/double|triple|4 times|7\/5|equal to the principal|equal the deposit|দ্বিগুণ|তিনগুণ|চারগুণ|এক-চতুর্থাংশ|আসলের\s*সমান/i.test(text)) {
    return 'Doubling, Tripling & Fractional Growth';
  }
  if (/in \d+ years and.*in \d+ years|after 2 years.*3 more|3 years.*5 years|3 বছরে.*5 বছরে|2 বছরে.*3 বছর/i.test(text)) {
    return 'Amount at Two Different Times';
  }
  if (/same interest|plus.*interest|equal sums|একত্রে|সমান\s*সুদ|সমপরিমাণ/i.test(text)) {
    return 'Comparing Equal Interest & Combined Sums';
  }
  return 'Basic Interest, Principal, Rate & Time';
}

function classifyCompoundInterest(text: string): string {
  if (/how many years|double|present|today|need to invest|কত\s*বছরে|দ্বিগুণ/i.test(text)) {
    return 'Finding Time, Rate & Present Value';
  }
  if (/semiannually|monthly|অর্ধবার্ষিক|ষাণ্মাসিক|মাসিক/i.test(text)) {
    return 'Semiannual & Monthly Compounding';
  }
  return 'Annual Compound Amount & Interest';
}

function classifyProfitLoss(text: string): string {
  if (/invest.*22,000|বিনিয়োগ করে/i.test(text)) {
    return 'Source Misplaced (Partnership)';
  }
  if (/bought.*cheaper|bought.*less|bought.*for 20%|কমে\s*কিনে/i.test(text)) {
    return 'If Bought Cheaper & Sold Lower/Higher';
  }
  if (/spoil|stolen|damaged|discarded|unsold|নষ্ট|চুরি|অবিক্রীত/i.test(text)) {
    return 'Spoilage, Theft & Mixed Goods';
  }
  if (/marked price|list price|tag price|discount|commission|printed price|asking price|ছাড়|কমিশন|লিখিত|ধার্যমূল্য|তালিকা/i.test(text)) {
    return 'Marked Price, Discount & Commission';
  }
  if (/more.*would|higher.*would|বেশিতে\s*বিক্রি|বেশি\s*দামে\s*বিক্রি|5000\s*টাকার\s*বদলে/i.test(text)) {
    return 'Price Difference (Loss to Profit Shift)';
  }
  if (/two tables|two lamps|two chairs|two bicycles|two computers|two items|50 red|part at 8%|1,000 kg|cost ratio|costs of p and q|দুটি\s*(?:টেবিল|বাতি|চেয়ার|সাইকেল|কম্পিউটার|পণ্যের)/i.test(text)) {
    return 'Two Items, Ratios & Overall Gain/Loss';
  }
  if (/marked up.*then|rises 25%.*drops|rises 20%.*cut|successive|both manufacturer|20%\s*বাড়|25%\s*বাড়/i.test(text)) {
    return 'Successive % Change & Markup/Markdown';
  }
  if (/(?:cost|selling)\s*(?:price)?\s*of\s*\d+|per\s*tk\.|lemons|bananas|mangoes|chocolates|chilies|pens\s*are\s*bought|টাকায়\s*\d+টি|\d+টি\s*(?:কলম|চেয়ার|পেন্সিল|শার্ট|লেবু|কমলা|বল)\s*(?:বিক্রি|ক্রয়|বিক্রয়)/i.test(text)) {
    return 'Quantity-Based (Cost vs. Selling of n Items)';
  }
  return 'Basic Cost, Selling Price & Profit/Loss %';
}

export function classifyMathQuestionType(q: {
  chapter: MathChapter;
  questionType?: string;
  questionEn: string | null;
  questionBn: string | null;
  options?: string[];
}): string {
  if (q.questionType && q.questionType.trim().length > 0) {
    return q.questionType.trim();
  }
  const combined = `${q.questionEn || ''} ${q.questionBn || ''}`.trim();

  switch (q.chapter) {
    case 'Number System':
      return classifyNumberSystem(combined);
    case 'H.C.F and L.C.M':
      return classifyHcfLcm(combined);
    case 'Algebraic Expression':
      return classifyAlgebra(combined);
    case 'Problems on Ages':
      return classifyAges(combined);
    case 'Percentage':
      return classifyPercentage(combined);
    case 'Ratio and Proportion':
      return classifyRatio(combined);
    case 'Partnership':
      return classifyPartnership(combined);
    case 'Time and Work':
      return classifyTimeWork(combined);
    case 'Pipes & Cisterns':
      return classifyPipes(combined);
    case 'Time, Speed and Distance':
      return classifyTimeSpeedDistance(combined);
    case 'Boats and Streams':
      return classifyBoatsStreams(combined);
    case 'Problem on Trains':
      return classifyTrains(combined);
    case 'Mixture':
      return classifyMixture(combined);
    case 'Simple Interest':
      return classifySimpleInterest(combined);
    case 'Compound Interest':
      return classifyCompoundInterest(combined);
    case 'Profit-Loss':
      return classifyProfitLoss(combined);
    default:
      return CHAPTER_TYPE_ORDER[q.chapter]?.[0] ?? 'General Problems';
  }
}

export interface MathTypeGroup {
  type: string;
  questions: MathQuestion[];
}

export function groupQuestionsByType(
  chapter: MathChapter,
  questions: MathQuestion[]
): MathTypeGroup[] {
  const map = new Map<string, MathQuestion[]>();
  for (const q of questions) {
    const t = classifyMathQuestionType(q);
    const bucket = map.get(t);
    if (bucket) {
      bucket.push(q);
    } else {
      map.set(t, [q]);
    }
  }

  const order = CHAPTER_TYPE_ORDER[chapter] ?? [];
  const orderIndex = new Map<string, number>(order.map((name, idx) => [name, idx]));

  return Array.from(map.entries())
    .sort(([a], [b]) => {
      const ia = orderIndex.has(a) ? orderIndex.get(a)! : Number.MAX_SAFE_INTEGER;
      const ib = orderIndex.has(b) ? orderIndex.get(b)! : Number.MAX_SAFE_INTEGER;
      if (ia !== ib) return ia - ib;
      return a.localeCompare(b);
    })
    .map(([type, list]) => ({
      type,
      questions: list.slice().sort((a, b) => {
        if (a.collection !== b.collection) {
          const rank = (c: MathQuestion['collection']) => (c === 'main' ? 0 : c === 'practice' ? 1 : 2);
          return rank(a.collection) - rank(b.collection);
        }
        return a.numericOrder - b.numericOrder;
      }),
    }));
}
