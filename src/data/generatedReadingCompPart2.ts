import type { CuratedMCQItem } from './enrichmentData';

interface RCPassageDef {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  passage: string;
  questions: Array<{
    order: number;
    skill:
      | 'main_idea'
      | 'central_argument'
      | 'authors_purpose'
      | 'inference'
      | 'tone_attitude'
      | 'word_in_context'
      | 'supporting_detail'
      | 'logical_conclusion'
      | 'unsupported_statement'
      | 'best_title';
    targetWord?: string;
    prompt: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
    whyItFits: string;
    optionMeta: CuratedMCQItem['optionMeta'];
  }>;
}

const PASSAGES_PART_2: RCPassageDef[] = [
  {
    id: 'rc-iba-014',
    title: 'Reading Comprehension · The Mundell–Fleming Monetary Trilemma',
    difficulty: 'hard',
    passage:
      'According to the classic open-economy trilemma, a central bank cannot simultaneously maintain an open capital account, a rigidly fixed exchange rate, and an independent domestic monetary policy. Should authorities attempt all three at once—say, holding the local currency fixed against the dollar while slashing local interest rates below global yields—mobile investors rapidly sell domestic assets for higher-yielding foreign currencies. Defending the peg then forces the central bank to spend scarce foreign exchange reserves until either the peg breaks under speculative pressure, capital controls are imposed, or domestic rates are raised back in line with global benchmarks. Recognizing this structural constraint helps policymakers choose coherent trade-offs rather than chasing incompatible goals.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What constraint does the open-economy trilemma impose on policymakers?',
        options: [
          'They must abandon at least one of free capital flows, a fixed exchange rate, or independent rate-setting.',
          'They cannot keep domestic inflation low while running a trade surplus.',
          'They must prohibit commercial banks from holding dollar reserves.',
          'They can simultaneously peg currencies and cut interest rates indefinitely.'
        ],
        correctIndex: 0,
        explanation: 'The trilemma states only two of the three—open capital, fixed exchange rate, and independent monetary policy—can coexist.',
        whyItFits: 'Sentence one and the closing line emphasize choosing coherent trade-offs among three incompatible goals.',
        optionMeta: {
          'They must abandon at least one of free capital flows, a fixed exchange rate, or independent rate-setting.': {
            en: 'Accurately captures the trilemma trade-off.',
            bn: 'অবাধ পুঁজি প্রবাহ, স্থির বিনিময় হার ও স্বাধীন মুদ্রানীতির মধ্যে অন্তত একটি ছাড়তে হবে।'
          },
          'They cannot keep domestic inflation low while running a trade surplus.': {
            en: 'Confuses trade surplus with capital mobility.',
            bn: 'বাণিজ্য উদ্বৃত্ত থাকলে তারা অভ্যন্তরীণ মূল্যস্ফীতি কম রাখতে পারে না।',
            why: 'Neither trade surplus nor inflation targeting defines the trilemma.'
          },
          'They must prohibit commercial banks from holding dollar reserves.': {
            en: 'Absent from the passage.',
            bn: 'তাদের বাণিজ্যিক ব্যাংকের ডলার রিজার্ভ রাখা নিষিদ্ধ করতে হবে।',
            why: 'Reserve defense belongs to the central bank in the text.'
          },
          'They can simultaneously peg currencies and cut interest rates indefinitely.': {
            en: 'Directly refuted by sentences two and three.',
            bn: 'তারা একইসাথে মুদ্রার হার বেঁধে রেখে অনির্দিষ্টকাল সুদ কমাতে পারে।',
            why: 'Attempting all three drains foreign reserves until the peg breaks.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'What triggers reserve depletion when a central bank tries to cut domestic rates while defending a peg under open capital?',
        options: [
          'Capital flight as investors shift toward higher foreign yields',
          'Sudden surges in local household savings deposits',
          'Elimination of import tariffs on industrial machinery',
          'Immediate appreciation of the pegged local currency'
        ],
        correctIndex: 0,
        explanation: 'Sentence two states mobile investors rapidly sell domestic assets for higher-yielding foreign currencies, forcing reserve sales.',
        whyItFits: 'Yield differentials drive capital outflows that the central bank must cover from reserves to hold the peg.',
        optionMeta: {
          'Capital flight as investors shift toward higher foreign yields': {
            en: 'Directly stated in sentences two and three.',
            bn: 'উচ্চ বৈদেশিক মুনাফার আশায় বিনিয়োগকারীদের পুঁজি বাইরে সরিয়ে নেওয়া'
          },
          'Sudden surges in local household savings deposits': {
            en: 'Contradicts domestic asset sell-offs.',
            bn: 'স্থানীয় পারিবারিক সঞ্চয় আমানতে হঠাৎ বৃদ্ধি',
            why: 'Higher domestic savings would not trigger reserve depletion.'
          },
          'Elimination of import tariffs on industrial machinery': {
            en: 'Unmentioned trade detail.',
            bn: 'শিল্প যন্ত্রপাতির আমদানি শুল্ক বাতিল করা',
            why: 'Tariffs are outside the passage.'
          },
          'Immediate appreciation of the pegged local currency': {
            en: 'Selling domestic assets puts downward, not upward, pressure on the local currency.',
            bn: 'স্থিরকৃত স্থানীয় মুদ্রার তাৎক্ষণিক মূল্যবৃদ্ধি',
            why: 'Downward pressure forces reserve intervention.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'coherent',
        prompt: 'In the final sentence, "coherent" most nearly means:',
        options: ['internally consistent', 'hastily drafted', 'politically popular', 'secretive'],
        correctIndex: 0,
        explanation: '"Coherent trade-offs" are policies that fit together logically without self-contradiction.',
        whyItFits: 'Coherent trade-offs directly contrast with "chasing incompatible goals".',
        optionMeta: {
          'internally consistent': {
            en: 'logical and consistent with constraints',
            bn: 'সামঞ্জস্যপূর্ণ ও যুক্তিসঙ্গত'
          },
          'hastily drafted': {
            en: 'written quickly without care',
            bn: 'তাড়াহুড়ো করে প্রণীত',
            why: 'The text argues for thoughtful alignment, not haste.'
          },
          'politically popular': {
            en: 'widely applauded by voters',
            bn: 'রাজনৈতিকভাবে জনপ্রিয়',
            why: 'Sound trade-offs may be unpopular even when mathematically consistent.'
          },
          secretive: {
            en: 'hidden from public view',
            bn: 'গোপনীয়',
            why: 'Coherence refers to logical compatibility, not secrecy.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'If a government prioritizes strict control over domestic interest rates and free international capital flows, what must it accept?',
        options: [
          'A flexible exchange rate that fluctuates with market forces',
          'A permanent zero-percent inflation ceiling',
          'Total cessation of foreign direct investment',
          'A rigid dollar peg backed by zero reserves'
        ],
        correctIndex: 0,
        explanation: 'Keeping independent monetary policy and open capital requires dropping the fixed exchange rate.',
        whyItFits: 'Under the trilemma, dropping the third leg (fixed rate) means letting the exchange rate adjust flexibly.',
        optionMeta: {
          'A flexible exchange rate that fluctuates with market forces': {
            en: 'Valid deduction from the trilemma choices.',
            bn: 'বাজারের গতিপ্রকৃতি অনুযায়ী পরিবর্তনশীল বিনিময় হার'
          },
          'A permanent zero-percent inflation ceiling': {
            en: 'Unrelated to trilemma mechanics.',
            bn: 'স্থায়ী শূন্য শতাংশ মূল্যস্ফীতির সীমা',
            why: 'Independent policy does not dictate zero inflation.'
          },
          'Total cessation of foreign direct investment': {
            en: 'Open capital allows FDI rather than ending it.',
            bn: 'সরাসরি বিদেশি বিনিয়োগ সম্পূর্ণ বন্ধ হওয়া',
            why: 'Open capital welcomes cross-border investment.'
          },
          'A rigid dollar peg backed by zero reserves': {
            en: 'Contradicts sacrificing the fixed peg.',
            bn: 'শূন্য রিজার্ভ নিয়ে কঠোর ডলার পেগ বজায় রাখা',
            why: 'Impossible under open capital and independent rates.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-015',
    title: 'Reading Comprehension · Sunk-Cost Bias in Capital Budgeting',
    difficulty: 'medium',
    passage:
      'Corporate managers often struggle to terminate failing software or factory ventures once substantial capital has already been committed. Although introductory finance courses teach that past, irrecoverable expenditures—sunk costs—should play zero role in forward-looking investment decisions, executives routinely pour fresh funds into floundering projects simply to avoid admitting an earlier mistake. This escalation of commitment stems partly from reputational anxiety: boards often penalize visible project cancellations more harshly than quiet multi-year underperformance. Organizations that separate project post-mortems from annual bonus penalties recover stranded resources far faster.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'Why do companies frequently keep funding unprofitable projects?',
        options: [
          'Finance textbooks recommend recovering sunk costs before quitting.',
          'Managers fear reputational blame and continue escalating commitment to past outlays.',
          'Software projects always turn profitable in their fifth year.',
          'Boards reward managers with large bonuses whenever ventures are canceled.'
        ],
        correctIndex: 1,
        explanation: 'Executives refuse to pull the plug because admitting past errors damages reputations under punitive board incentives.',
        whyItFits: 'Reputational anxiety and harsher penalties for visible cancellations drive sunk-cost escalation.',
        optionMeta: {
          'Managers fear reputational blame and continue escalating commitment to past outlays.': {
            en: 'Captures both psychological and governance causes explained in the passage.',
            bn: 'ব্যবস্থাপকেরা সুনাম নষ্টের ভয়ে ব্যর্থ প্রকল্পেও পূর্ববর্তী বিনিয়োগ ধরে রাখতে আরও অর্থ ঢালেন।'
          },
          'Finance textbooks recommend recovering sunk costs before quitting.': {
            en: 'Textbooks teach the exact opposite: sunk costs must be ignored.',
            bn: 'অর্থসংস্থান পাঠ্যবইয়ে ডুবে যাওয়া খরচ পুনরুদ্ধারের পর বন্ধ করার পরামর্শ দেওয়া হয়।',
            why: 'Sentence two notes finance courses teach sunk costs should play zero role.'
          },
          'Software projects always turn profitable in their fifth year.': {
            en: 'Unsupported generalization absent from the text.',
            bn: 'সফটওয়্যার প্রকল্প সবসময় পঞ্চম বছরে লাভজনক হয়।',
            why: 'Software is mentioned simply as one example of a failing venture.'
          },
          'Boards reward managers with large bonuses whenever ventures are canceled.': {
            en: 'Inverts sentence three.',
            bn: 'প্রকল্প বাতিল হলেই পর্ষদ ব্যবস্থাপকদের বড় বোনাস দেয়।',
            why: 'Boards actually penalize visible cancellations more harshly than quiet underperformance.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'irrecoverable',
        prompt: 'In sentence two, "irrecoverable" most nearly means:',
        options: [
          'unable to be retrieved or won back',
          'tax-deductible next quarter',
          'insured against theft',
          'borrowed from foreign banks'
        ],
        correctIndex: 0,
        explanation: '"Irrecoverable" refers to money already spent that cannot be recovered regardless of future choices.',
        whyItFits: 'Sunk costs are past outlays that are permanently spent and unrecoverable.',
        optionMeta: {
          'unable to be retrieved or won back': {
            en: 'impossible to recover once spent',
            bn: 'যা আর পুনরুদ্ধার বা ফেরত পাওয়া সম্ভব নয়'
          },
          'tax-deductible next quarter': {
            en: 'eligible for tax reduction',
            bn: 'আগামী প্রান্তিকে কর-ছাড়যোগ্য',
            why: 'Tax treatment is not the definition of sunk/irrecoverable.'
          },
          'insured against theft': {
            en: 'covered by an insurance policy',
            bn: 'চুরির বিরুদ্ধে বীমাকৃত',
            why: 'Unrelated to sunk expenditures.'
          },
          'borrowed from foreign banks': {
            en: 'sourced from overseas lenders',
            bn: 'বিদেশি ব্যাংক থেকে ধার করা',
            why: 'Irrelevant to capital recovery.'
          }
        }
      },
      {
        order: 3,
        skill: 'inference',
        prompt: 'What institutional reform does the final sentence endorse?',
        options: [
          'Evaluating closed ventures as learning exercises rather than automatic bonus cuts',
          'Hiding failing ventures from board oversight permanently',
          'Banning finance graduates from serving on executive boards',
          'Mandating five-year minimum commitments for every factory venture'
        ],
        correctIndex: 0,
        explanation: 'Separating post-mortems from bonus penalties removes fear of admitting mistakes and frees trapped resources.',
        whyItFits: 'De-coupling project termination reviews from punitive bonus cuts encourages rational capital reallocation.',
        optionMeta: {
          'Evaluating closed ventures as learning exercises rather than automatic bonus cuts': {
            en: 'Directly mirrors "separate project post-mortems from annual bonus penalties".',
            bn: 'বন্ধ হওয়া প্রকল্পকে তাৎক্ষণিক বোনাস কর্তনের বদলে শিক্ষণীয় মূল্যায়ন হিসেবে দেখা'
          },
          'Hiding failing ventures from board oversight permanently': {
            en: 'Contradicts transparent post-mortems.',
            bn: 'ব্যর্থ উদ্যোগকে পর্ষদের নজরদারি থেকে স্থায়ীভাবে লুকানো',
            why: 'Post-mortems require open analysis, not concealment.'
          },
          'Banning finance graduates from serving on executive boards': {
            en: 'Nonsensical inference.',
            bn: 'অর্থসংস্থান স্নাতকদের নির্বাহী পর্ষদে নিষিদ্ধ করা',
            why: 'Finance courses actually teach the correct sunk-cost principle.'
          },
          'Mandating five-year minimum commitments for every factory venture': {
            en: 'Would worsen escalation of commitment.',
            bn: 'প্রতিটি কারখানা প্রকল্পে ন্যূনতম পাঁচ বছরের প্রতিশ্রুতি বাধ্যতামূলক করা',
            why: 'The text promotes quicker exit from failing projects.'
          }
        }
      },
      {
        order: 4,
        skill: 'tone_attitude',
        prompt: 'Which phrase best characterizes the author’s perspective on executive decision-making?',
        options: [
          'Psychologically insightful and pragmatic',
          'Purely celebratory of corporate loyalty',
          'Indifferent to shareholder losses',
          'Condemning all corporate innovation'
        ],
        correctIndex: 0,
        explanation: 'The author diagnoses both behavioral incentives (reputational anxiety) and offers a practical structural fix.',
        whyItFits: 'Linking behavioral incentives to actionable organizational governance demonstrates pragmatic insight.',
        optionMeta: {
          'Psychologically insightful and pragmatic': {
            en: 'Combines behavioral explanation with concrete governance solutions.',
            bn: 'মনস্তাত্ত্বিক অন্তর্দৃষ্টিসম্পন্ন ও বাস্তববাদী'
          },
          'Purely celebratory of corporate loyalty': {
            en: 'Sticking with bad ventures is criticized, not praised.',
            bn: 'কর্পোরেট আনুগত্যের একান্ত প্রশংসামূলক',
            why: 'Escalation is framed as wasteful misallocation.'
          },
          'Indifferent to shareholder losses': {
            en: 'Stranded resource recovery directly serves capital efficiency.',
            bn: 'শেয়ারহোল্ডারদের ক্ষতির প্রতি উদাসীন',
            why: 'Recovering stranded funds clearly protects firm value.'
          },
          'Condemning all corporate innovation': {
            en: 'Some ventures naturally fail; the critique is refusing to exit losers.',
            bn: 'সকল কর্পোরেট উদ্ভাবনের নিন্দাসূচক',
            why: 'Exiting failing bets helps redeploy funds to better initiatives.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-016',
    title: 'Reading Comprehension · Greenwashing vs Verified Green Bonds',
    difficulty: 'medium',
    passage:
      'Green bonds—debt instruments earmarked exclusively for renewable energy, clean transit, or climate-resilient water systems—have surged in popularity among institutional asset managers. However, rapid issuance without strict verification invites "greenwashing," wherein conglomerates rebrand routine maintenance loans as eco-friendly finance without lowering net carbon emissions. Credible green-bond frameworks counteract this abuse by requiring pre-issuance second-party technical opinions, ring-fenced escrow accounts preventing fund diversion, and post-issuance annual impact audits reporting kilowatt-hours saved or emissions abated.',
    questions: [
      {
        order: 1,
        skill: 'supporting_detail',
        prompt: 'In the context of green finance, what does "greenwashing" refer to?',
        options: [
          'Cleaning solar panels using rainwater harvesting systems',
          'Labeling ordinary corporate borrowing as eco-friendly without real environmental impact',
          'Investing pension surpluses strictly into wind turbines',
          'Auditing kilowatt-hours saved by municipal rail projects'
        ],
        correctIndex: 1,
        explanation: 'Sentence two defines greenwashing as rebranding routine maintenance loans as eco-friendly without reducing net emissions.',
        whyItFits: 'The definition appears directly inside sentence two.',
        optionMeta: {
          'Labeling ordinary corporate borrowing as eco-friendly without real environmental impact': {
            en: 'Exact paraphrase of sentence two.',
            bn: 'প্রকৃত পরিবেশগত প্রভাব ছাড়াই সাধারণ কর্পোরেট ঋণকে পরিবেশবান্ধব বলে প্রচার করা'
          },
          'Cleaning solar panels using rainwater harvesting systems': {
            en: 'Literal misinterpretation of the word.',
            bn: 'বৃষ্টির পানি সংগ্রহ ব্যবস্থায় সোলার প্যানেল পরিষ্কার করা',
            why: 'Greenwashing is a financial deception metaphor, not literal cleaning.'
          },
          'Investing pension surpluses strictly into wind turbines': {
            en: 'Describes genuine green investment rather than deceptive branding.',
            bn: 'পেনশন উদ্বৃত্ত কেবল বায়ু-বিদ্যুৎ টারবাইনে বিনিয়োগ করা',
            why: 'Legitimate clean energy deployment is not greenwashing.'
          },
          'Auditing kilowatt-hours saved by municipal rail projects': {
            en: 'Describes the anti-greenwashing safeguard, not the abuse itself.',
            bn: 'পৌর রেল প্রকল্পে সাশ্রয় হওয়া কিলোওয়াট-ঘণ্টা নিরীক্ষা করা',
            why: 'Annual impact audits prevent greenwashing.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'earmarked',
        prompt: 'In sentence one, "earmarked" most nearly means:',
        options: ['taxed', 'designated', 'delayed', 'canceled'],
        correctIndex: 1,
        explanation: 'To "earmark" funds means to reserve or designate them for a specific dedicated purpose.',
        whyItFits: 'Green bond proceeds are strictly designated for renewable, clean-transit, or water resilience projects.',
        optionMeta: {
          designated: {
            en: 'set aside or reserved for a particular use',
            bn: 'নির্দিষ্ট উদ্দেশ্যে বরাদ্দ বা চিহ্নিত করা'
          },
          taxed: {
            en: 'subjected to government levy',
            bn: 'কর আরোপিত',
            why: 'Taxes are unrelated to fund allocation.'
          },
          delayed: {
            en: 'postponed to a later date',
            bn: 'বিলম্বিত',
            why: 'Earmarking specifies destination, not timing.'
          },
          canceled: {
            en: 'revoked or called off',
            bn: 'বাতিল করা',
            why: 'Contradicts active issuance.'
          }
        }
      },
      {
        order: 3,
        skill: 'unsupported_statement',
        prompt: 'Which safeguard against greenwashing is NOT listed in the passage?',
        options: [
          'Ring-fenced escrow accounts to block diversion of proceeds',
          'Independent second-party technical reviews prior to bond sale',
          'Mandatory criminal prison terms for institutional asset managers',
          'Annual post-issuance audits tracking quantifiable environmental impact'
        ],
        correctIndex: 2,
        explanation: 'Criminal prison terms for asset managers are never mentioned in the passage.',
        whyItFits: 'Sentence three specifies second-party opinions, ring-fenced escrow, and annual impact audits—never criminal sentencing.',
        optionMeta: {
          'Mandatory criminal prison terms for institutional asset managers': {
            en: 'Fabricated legal detail absent from the passage.',
            bn: 'প্রাতিষ্ঠানিক সম্পদ ব্যবস্থাপকদের জন্য বাধ্যতামূলক কারাদণ্ড'
          },
          'Ring-fenced escrow accounts to block diversion of proceeds': {
            en: 'Explicitly listed in sentence three.',
            bn: 'তহবিল ভিন্ন খাতে প্রবাহ রোধে পৃথক এসক্রো হিসাব',
            why: 'Named directly in the closing sentence.'
          },
          'Independent second-party technical reviews prior to bond sale': {
            en: 'Matches "pre-issuance second-party technical opinions".',
            bn: 'বন্ড বিক্রির আগে স্বাধীন দ্বিতীয় পক্ষের কারিগরি মতামত',
            why: 'Explicitly cited in sentence three.'
          },
          'Annual post-issuance audits tracking quantifiable environmental impact': {
            en: 'Matches "post-issuance annual impact audits reporting kilowatt-hours saved...".',
            bn: 'পরিমাপযোগ্য পরিবেশগত প্রভাব যাচাইয়ে বার্ষিক পরবর্তী নিরীক্ষা',
            why: 'Explicitly named at the end of sentence three.'
          }
        }
      },
      {
        order: 4,
        skill: 'best_title',
        prompt: 'Which title best encapsulates this passage?',
        options: [
          'Guarding Green Finance Against Deceptive Rebranding',
          'Why Coal Plants Outperform Renewable Utilities',
          'Eliminating All Corporate Debt in Emerging Markets',
          'Inside Routine Municipal Maintenance Budgets'
        ],
        correctIndex: 0,
        explanation: 'The passage focuses on protecting green bonds from deceptive rebranding through verification mechanisms.',
        whyItFits: 'Both the greenwashing risk and the three verification tools fit directly under this title.',
        optionMeta: {
          'Guarding Green Finance Against Deceptive Rebranding': {
            en: 'Accurately captures the theme and safeguards.',
            bn: 'প্রতারণামূলক পুনঃনামকরণ থেকে সবুজ অর্থায়নকে সুরক্ষা দেওয়া'
          },
          'Why Coal Plants Outperform Renewable Utilities': {
            en: 'Contradicts green transition context.',
            bn: 'কেন কয়লাভিত্তিক কেন্দ্র নবায়নযোগ্য উৎসের চেয়ে ভালো করে',
            why: 'Coal plants are not mentioned anywhere.'
          },
          'Eliminating All Corporate Debt in Emerging Markets': {
            en: 'Overbroad and incorrect; green bonds are debt instruments themselves.',
            bn: 'উদীয়মান বাজারে সব কর্পোরেট ঋণ বিলুপ্ত করা',
            why: 'The text supports credible bonds, not zero debt.'
          },
          'Inside Routine Municipal Maintenance Budgets': {
            en: 'Misses the greenwashing and bond focus.',
            bn: 'সাধারণ পৌর রক্ষণাবেক্ষণ বাজেটের ভেতরের চিত্র',
            why: 'Routine loans are merely contrasted against genuine climate investments.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-017',
    title: 'Reading Comprehension · Just-in-Time Inventory vs Supply Chain Buffers',
    difficulty: 'medium',
    passage:
      'For over three decades, global manufacturers championed "just-in-time" inventory management, trimming warehouse costs by scheduling raw component deliveries hours before assembly lines needed them. Under tranquil geopolitical conditions and predictable container shipping schedules, lean inventories dramatically raised return on assets. Yet recent port congestion, canal blockades, and regional semiconductor bottlenecks exposed the fragility hidden inside zero-slack supply networks: when one specialized valve or chip stalled at customs, entire assembly plants idled at enormous daily loss. Leading industrialists now pursue a balanced "just-in-case" architecture—maintaining dual regional suppliers and modest strategic safety stocks for critical inputs.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What strategic shift is described in this passage?',
        options: [
          'Moving from ultra-lean single-source supply chains toward resilient buffered sourcing',
          'Abandoning assembly lines in favor of hand-crafted manufacturing',
          'Eliminating container ports in international manufacturing trade',
          'Replacing semiconductor factories with apparel warehouses'
        ],
        correctIndex: 0,
        explanation: 'Manufacturers are shifting from fragile zero-slack "just-in-time" logistics toward resilient "just-in-case" dual sourcing and buffers.',
        whyItFits: 'The passage traces the rise of lean inventories, their breakdown during shocks, and the pivot to strategic safety stocks.',
        optionMeta: {
          'Moving from ultra-lean single-source supply chains toward resilient buffered sourcing': {
            en: 'Captures the historical evolution and thesis.',
            bn: 'অতি-সাশ্রয়ী একক উৎসনির্ভর সরবরাহ শৃঙ্খল থেকে সহনশীল ও বাফারযুক্ত ব্যবস্থায় রূপান্তর'
          },
          'Abandoning assembly lines in favor of hand-crafted manufacturing': {
            en: 'No return to craft workshops is mentioned.',
            bn: 'হস্তশিল্পের জন্য অ্যাসেম্বলি লাইন পরিত্যাগ করা',
            why: 'Assembly plants remain central.'
          },
          'Eliminating container ports in international manufacturing trade': {
            en: 'Impractical distortion of port congestion.',
            bn: 'আন্তর্জাতিক বাণিজ্যে কনটেইনার বন্দর বিলুপ্ত করা',
            why: 'Dual regional suppliers mitigate port risks without abolishing ports.'
          },
          'Replacing semiconductor factories with apparel warehouses': {
            en: 'Unrelated industries.',
            bn: 'সেমিকন্ডাক্টর কারখানার বদলে পোশাকের গুদাম স্থাপন করা',
            why: 'Semiconductors are cited strictly as critical bottleneck inputs.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'tranquil',
        prompt: 'In sentence two, "tranquil" most nearly means:',
        options: ['chaotic', 'stable and peaceful', 'costly', 'unregulated'],
        correctIndex: 1,
        explanation: '"Tranquil" means calm, peaceful, and free of major disturbance.',
        whyItFits: 'Paired with "predictable shipping schedules", tranquil geopolitical conditions describe calm, undisrupted global trade.',
        optionMeta: {
          'stable and peaceful': {
            en: 'calm and untroubled by geopolitical disruption',
            bn: 'শান্ত ও স্থিতিশীল'
          },
          chaotic: {
            en: 'completely disordered',
            bn: 'বিশৃঙ্খল',
            why: 'Chaotic describes the later blockade era, opposite to tranquil.'
          },
          costly: {
            en: 'requiring heavy expense',
            bn: 'ব্যয়বহুল',
            why: 'Tranquil characterizes stability rather than price.'
          },
          unregulated: {
            en: 'lacking government rules',
            bn: 'নিয়ন্ত্রণহীন',
            why: 'Not synonymous with tranquil.'
          }
        }
      },
      {
        order: 3,
        skill: 'inference',
        prompt: 'What does the author imply about "zero-slack" supply networks?',
        options: [
          'They maximize efficiency in calm times but magnify losses during bottlenecks.',
          'They eliminate all warehouse rent forever even during canal blockades.',
          'They require maintaining five regional factories for every bolt.',
          'They protect firms automatically against customs delays.'
        ],
        correctIndex: 0,
        explanation: 'Lean inventories boosted return on assets during calm decades, yet made entire plants idle when a single input stalled.',
        whyItFits: 'Sentences two and three directly pair calm-period capital efficiency with severe shock fragility.',
        optionMeta: {
          'They maximize efficiency in calm times but magnify losses during bottlenecks.': {
            en: 'Accurately synthesizes sentences two and three.',
            bn: 'শান্ত সময়ে এগুলো দক্ষতা সর্বোচ্চ করে, কিন্তু সরবরাহ জটে বিশাল ক্ষতি বাড়িয়ে দেয়।'
          },
          'They eliminate all warehouse rent forever even during canal blockades.': {
            en: 'Idle plants suffered "enormous daily loss", outweighing saved rent.',
            bn: 'খাল অবরোধের মধ্যেও এগুলো সব গুদাম ভাড়া চিরতরে দূর করে।',
            why: 'Savings vanish when assembly lines shut down.'
          },
          'They require maintaining five regional factories for every bolt.': {
            en: 'Zero-slack had the opposite problem—no redundancy.',
            bn: 'এগুলোতে প্রতিটি বোল্টের জন্য পাঁচটি আঞ্চলিক কারখানা রাখা জরুরি।',
            why: 'Zero-slack minimized buffers; "just-in-case" adds modest dual sourcing.'
          },
          'They protect firms automatically against customs delays.': {
            en: 'Customs stalls halted entire plants.',
            bn: 'এগুলো কাস্টমস বিলম্ব থেকে প্রতিষ্ঠানকে স্বয়ংক্রিয়ভাবে রক্ষা করে।',
            why: 'Directly contradicted by sentence three.'
          }
        }
      },
      {
        order: 4,
        skill: 'supporting_detail',
        prompt: 'How do proponents of "just-in-case" manufacturing mitigate single-input bottlenecks?',
        options: [
          'By keeping dual suppliers and selective safety stocks for critical components',
          'By halting assembly lines permanently until shipping fees fall',
          'By ordering every part individually only one hour before use',
          'By ceasing production of goods using specialized valves'
        ],
        correctIndex: 0,
        explanation: 'The closing sentence defines just-in-case as dual regional suppliers plus modest strategic safety stocks.',
        whyItFits: 'Both dual sourcing and selective buffers for critical inputs are explicitly stated.',
        optionMeta: {
          'By keeping dual suppliers and selective safety stocks for critical components': {
            en: 'Exact paraphrase of the final sentence.',
            bn: 'গুরুত্বপূর্ণ যন্ত্রাংশের জন্য দ্বৈত সরবরাহকারী ও পরিমিত নিরাপত্তা মজুত বজায় রেখে'
          },
          'By halting assembly lines permanently until shipping fees fall': {
            en: 'Plant shutdowns are the failure mode they aim to prevent.',
            bn: 'শিপিং ফি না কমা পর্যন্ত অ্যাসেম্বলি লাইন স্থায়ীভাবে বন্ধ রেখে',
            why: 'Contradicts maintaining continuous operations.'
          },
          'By ordering every part individually only one hour before use': {
            en: 'Describes extreme just-in-time, not just-in-case.',
            bn: 'ব্যবহারের এক ঘণ্টা আগে প্রতিটি যন্ত্রাংশ আলাদাভাবে অর্ডার করে',
            why: 'Reverses the shift described.'
          },
          'By ceasing production of goods using specialized valves': {
            en: 'Absent from the passage.',
            bn: 'বিশেষ ভালভ ব্যবহৃত পণ্যের উৎপাদন বন্ধ করে',
            why: 'Manufacturers secure backup supply rather than abandoning products.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-018',
    title: 'Reading Comprehension · Network Effects in Digital Marketplaces',
    difficulty: 'hard',
    passage:
      'Unlike nineteenth-century textile mills that faced diminishing returns once factory floors grew overcrowded, dominant digital platforms often enjoy compounding network effects: every additional buyer attracts more third-party sellers, whose expanded catalog in turn lures even more buyers. While consumers initially cheer seamless one-stop convenience and subsidized delivery, excessive market concentration can eventually tilt bargaining leverage sharply against small merchants. Once rival marketplaces wither, dominant intermediaries may raise commission fees, demote independent brands below private-label clones, and hoard granular consumer analytics—prompting modern antitrust authorities to scrutinize platform neutrality rules closely.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'Why do digital platforms raise unique competition concerns compared with traditional factories?',
        options: [
          'Their scale self-reinforces through network effects, enabling winner-take-most gatekeeping.',
          'They require more textile machinery than nineteenth-century mills.',
          'They never offer subsidized delivery or convenient catalogs to shoppers.',
          'Small merchants automatically control platform commission rates.'
        ],
        correctIndex: 0,
        explanation: 'Self-reinforcing buyer-seller network effects can lock out rivals and grant dominant platforms gatekeeping power over merchants.',
        whyItFits: 'The passage links network effects to eventual market concentration, higher commissions, and private-label favoritism.',
        optionMeta: {
          'Their scale self-reinforces through network effects, enabling winner-take-most gatekeeping.': {
            en: 'Synthesizes the full causal chain of the passage.',
            bn: 'নেটওয়ার্ক প্রভাবের কারণে এদের পরিসর নিজে থেকেই বাড়ে, যা একচেটিয়া নিয়ন্ত্রণের সুযোগ দেয়।'
          },
          'They require more textile machinery than nineteenth-century mills.': {
            en: 'Textile mills are cited purely as an opposite example with diminishing returns.',
            bn: 'এগুলোতে উনিশ শতকের কারখানার চেয়ে বেশি বস্ত্রযন্ত্র প্রয়োজন হয়।',
            why: 'Misreads the opening contrast.'
          },
          'They never offer subsidized delivery or convenient catalogs to shoppers.': {
            en: 'Contradicts sentence two ("initially cheer seamless... and subsidized delivery").',
            bn: 'এগুলো কখনোই ক্রেতাদের ভর্তুকিযুক্ত ডেলিভারি বা সুবিধাজনক তালিকা দেয় না।',
            why: 'Early consumer perks are explicitly acknowledged.'
          },
          'Small merchants automatically control platform commission rates.': {
            en: 'Reverses bargaining leverage in sentences two and three.',
            bn: 'ক্ষুদ্র ব্যবসায়ীরা স্বয়ংক্রিয়ভাবে প্ল্যাটফর্ম কমিশনের হার নিয়ন্ত্রণ করে।',
            why: 'Platforms unilaterally raise commission fees once rivals wither.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'wither',
        prompt: 'In sentence three, "wither" most nearly means:',
        options: ['expand rapidly', 'fade and fail', 'merge peacefully', 'relocate overseas'],
        correctIndex: 1,
        explanation: 'Figuratively, for competing marketplaces to "wither" means to weaken, shrink, and die off.',
        whyItFits: 'Once competitors fade out, the remaining dominant intermediary acquires unchecked pricing leverage.',
        optionMeta: {
          'fade and fail': {
            en: 'lose strength and decline toward collapse',
            bn: 'দুর্বল হয়ে ঝরে পড়া বা বিলুপ্ত হওয়া'
          },
          'expand rapidly': {
            en: 'grow dramatically',
            bn: 'দ্রুত সম্প্রসারিত হওয়া',
            why: 'Opposite of shrinking/dying out.'
          },
          'merge peacefully': {
            en: 'join together amicably',
            bn: 'শান্তিপূর্ণভাবে একীভূত হওয়া',
            why: 'Wither implies decline under competitive pressure, not cooperative merger.'
          },
          'relocate overseas': {
            en: 'move operations abroad',
            bn: 'বিদেশে স্থানান্তরিত হওয়া',
            why: 'Unrelated to geographic relocation.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'Which practice is cited as a symptom of unchecked platform dominance?',
        options: [
          'Demoting independent sellers in search results beneath in-house clones',
          'Sharing raw customer analytics freely with new competing startups',
          'Slashing commission rates to zero once rival platforms exit',
          'Building physical textile factories inside suburban neighborhoods'
        ],
        correctIndex: 0,
        explanation: 'Sentence three explicitly cites demoting independent brands below private-label clones and raising commission fees.',
        whyItFits: 'Self-preferencing of private-label clones is named directly.',
        optionMeta: {
          'Demoting independent sellers in search results beneath in-house clones': {
            en: 'Directly paraphrases sentence three.',
            bn: 'অনুসন্ধান ফলাফলে স্বতন্ত্র বিক্রেতাদের নিচে নামিয়ে নিজস্ব ব্র্যান্ডের অনুকরণ পণ্য ওপরে তুলে ধরা'
          },
          'Sharing raw customer analytics freely with new competing startups': {
            en: 'Platforms "hoard granular consumer analytics", the opposite of sharing freely.',
            bn: 'নতুন প্রতিদ্বন্দ্বী স্টার্টআপগুলোর সাথে গ্রাহক ডেটা বিনামূল্যে ভাগাভাগি করা',
            why: 'Contradicts "hoard granular consumer analytics".'
          },
          'Slashing commission rates to zero once rival platforms exit': {
            en: 'Platforms "raise commission fees" once rivals wither.',
            bn: 'প্রতিদ্বন্দ্বী সরে গেলে কমিশন শূন্যে নামিয়ে আনা',
            why: 'Directly reversed.'
          },
          'Building physical textile factories inside suburban neighborhoods': {
            en: 'Fabricated distortion of the historical comparison.',
            bn: 'শহরতলিতে বাস্তব বস্ত্র কারখানা নির্মাণ করা',
            why: 'Textile mills were only a nineteenth-century economic baseline.'
          }
        }
      },
      {
        order: 4,
        skill: 'inference',
        prompt: 'What would "platform neutrality rules" likely require?',
        options: [
          'Treating third-party merchants fairly rather than rigging visibility toward platform-owned products',
          'Banning consumers from using online shopping apps on weekends',
          'Forcing every software firm to pay nineteenth-century factory wages',
          'Requiring third-party sellers to copy the platform’s private-label packaging'
        ],
        correctIndex: 0,
        explanation: 'Antitrust scrutiny of platform neutrality directly responds to raising fees, hoarding data, and demoting independent brands below private-label clones.',
        whyItFits: 'Neutrality ensures an intermediary acts as an impartial marketplace rather than favoring its own clones.',
        optionMeta: {
          'Treating third-party merchants fairly rather than rigging visibility toward platform-owned products': {
            en: 'Logical regulatory remedy matching the abuses listed.',
            bn: 'নিজস্ব পণ্যের পক্ষে দৃশ্যমানতা পক্ষপাত না করে তৃতীয় পক্ষের বিক্রেতাদের সাথে ন্যায্য আচরণ করা'
          },
          'Banning consumers from using online shopping apps on weekends': {
            en: 'Unrelated restriction.',
            bn: 'সপ্তাহান্তে ক্রেতাদের অনলাইন শপিং অ্যাপ ব্যবহার নিষিদ্ধ করা',
            why: 'Consumer access isn’t targeted; merchant fairness is.'
          },
          'Forcing every software firm to pay nineteenth-century factory wages': {
            en: 'Absurd literalism.',
            bn: 'প্রতিটি সফটওয়্যার ফার্মকে উনিশ শতকের কারখানার মজুরি দিতে বাধ্য করা',
            why: 'Wages are never discussed.'
          },
          'Requiring third-party sellers to copy the platform’s private-label packaging': {
            en: 'Nonsensical inversion.',
            bn: 'তৃতীয় পক্ষের বিক্রেতাদের প্ল্যাটফর্মের নিজস্ব ব্র্যান্ডের মোড়ক নকল করতে বলা',
            why: 'Independent brands are harmed by private-label cloning.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-019',
    title: 'Reading Comprehension · Short-Termism in Quarterly Earnings',
    difficulty: 'medium',
    passage:
      'Listed corporations facing relentless pressure to beat quarterly earnings-per-share forecasts often sacrifice enduring competitiveness for immediate accounting optics. By postponing employee training, deferring laboratory R&D, or trimming preventive equipment maintenance in late December, executives can effortlessly polish fourth-quarter profit margins by a few basis points. However, such myopic maneuvering quietly erodes innovation pipelines and invites expensive machinery breakdowns two years later. Institutional pension funds with multi-decade horizons increasingly urge boards to replace quarterly guidance rituals with three-year strategic milestones—aligning executive equity vesting with sustained value creation.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the central critique presented in the passage?',
        options: [
          'Obsession with meeting quarterly earnings targets encourages harmful cuts to long-term investments.',
          'Preventive machinery maintenance is an unnecessary expense for industrial firms.',
          'Institutional pension funds should trade stocks daily for quick gains.',
          'Listed companies never invest in employee training or research.'
        ],
        correctIndex: 0,
        explanation: 'Pressure to hit short-term EPS forecasts leads executives to cut R&D, training, and maintenance, harming future value.',
        whyItFits: 'The entire passage contrasts quarterly accounting polish against durable multi-year investment.',
        optionMeta: {
          'Obsession with meeting quarterly earnings targets encourages harmful cuts to long-term investments.': {
            en: 'Captures the core problem and causal mechanism.',
            bn: 'ত্রৈমাসিক আয়ের লক্ষ্য পূরণের তাগিদ দীর্ঘমেয়াদী বিনিয়োগে ক্ষতিকর কাটছাঁটকে উৎসাহিত করে।'
          },
          'Preventive machinery maintenance is an unnecessary expense for industrial firms.': {
            en: 'Skipping maintenance triggers "expensive machinery breakdowns later".',
            bn: 'শিল্প প্রতিষ্ঠানের জন্য প্রতিরোধমূলক যন্ত্রপাতি রক্ষণাবেক্ষণ অপ্রয়োজনীয় ব্যয়।',
            why: 'Directly contradicted by sentence three.'
          },
          'Institutional pension funds should trade stocks daily for quick gains.': {
            en: 'Pension funds have "multi-decade horizons" and push for three-year milestones.',
            bn: 'প্রাতিষ্ঠানিক পেনশন তহবিলের দ্রুত লাভের জন্য দৈনিক শেয়ার কেনাবেচা করা উচিত।',
            why: 'Inverts the role of pension funds in the closing sentence.'
          },
          'Listed companies never invest in employee training or research.': {
            en: 'Too extreme; firms sometimes postpone them in late-quarter window dressing.',
            bn: 'তালিকাভুক্ত কোম্পানিগুলো কখনোই কর্মী প্রশিক্ষণ বা গবেষণায় বিনিয়োগ করে না।',
            why: 'Exaggerates a conditional temptation into an absolute claim.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'myopic',
        prompt: 'In sentence three, "myopic" most nearly means:',
        options: ['short-sighted', 'illegal', 'generous', 'transparent'],
        correctIndex: 0,
        explanation: '"Myopic" literally means nearsighted and figuratively denotes short-sighted lack of foresight.',
        whyItFits: 'Boosting quarterly margins at the expense of two-year innovation and equipment health is classic short-sightedness.',
        optionMeta: {
          'short-sighted': {
            en: 'lacking long-term foresight',
            bn: 'স্বল্পদৃষ্টিসম্পন্ন বা অদূরদর্শী'
          },
          illegal: {
            en: 'prohibited by statutory law',
            bn: 'বেআইনি',
            why: 'Trimming December training budgets is legal, just short-sighted.'
          },
          generous: {
            en: 'showing readiness to give freely',
            bn: 'উদার',
            why: 'Cutting training and maintenance is restrictive, not generous.'
          },
          transparent: {
            en: 'open and clear',
            bn: 'স্বচ্ছ',
            why: 'Cosmetic polishing obscures operational health rather than clarifying it.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'How do long-horizon pension funds propose reforming corporate incentives?',
        options: [
          'Tying executive share vesting to multi-year strategic milestones instead of quarterly guidance',
          'Banning late-December vacation days for maintenance technicians',
          'Eliminating all executive equity compensation permanently',
          'Publishing earnings forecasts every single week instead of quarterly'
        ],
        correctIndex: 0,
        explanation: 'Sentence four recommends three-year strategic milestones and aligning executive equity vesting with sustained value creation.',
        whyItFits: 'Both moving away from quarterly guidance and stretching equity vesting appear explicitly.',
        optionMeta: {
          'Tying executive share vesting to multi-year strategic milestones instead of quarterly guidance': {
            en: 'Direct paraphrase of sentence four.',
            bn: 'ত্রৈমাসিক নির্দেশনার বদলে বহু-বছরের কৌশলগত লক্ষ্যমাত্রার সাথে নির্বাহীদের শেয়ার অর্পণ যুক্ত করা'
          },
          'Banning late-December vacation days for maintenance technicians': {
            en: 'Absent from the passage.',
            bn: 'ডিসেম্বরের শেষে রক্ষণাবেক্ষণ কর্মীদের ছুটি নিষিদ্ধ করা',
            why: 'Management deferred maintenance budgets, not technician vacations.'
          },
          'Eliminating all executive equity compensation permanently': {
            en: 'Equity vesting is reshaped, not eliminated.',
            bn: 'সকল নির্বাহী শেয়ারভিত্তিক সম্মানী স্থায়ীভাবে বাতিল করা',
            why: 'Vesting schedules are aligned long-term rather than abolished.'
          },
          'Publishing earnings forecasts every single week instead of quarterly': {
            en: 'Would intensify short-termism.',
            bn: 'ত্রৈমাসিকের বদলে প্রতি সপ্তাহে আয়ের পূর্বাভাস প্রকাশ করা',
            why: 'Opposite of replacing quarterly guidance.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'Why are "immediate accounting optics" described as misleading?',
        options: [
          'Higher near-term profit margins may simply reflect deferred essential maintenance rather than true efficiency.',
          'Basis points cannot be measured accurately by corporate auditors.',
          'Employees trained in December refuse to work during the following spring.',
          'Equipment breakdowns always raise a company’s share price two years later.'
        ],
        correctIndex: 0,
        explanation: 'Polishing Q4 profit margins by deferring training, R&D, and maintenance borrows from future competitiveness.',
        whyItFits: 'Cosmetic cuts make profits look stronger today only by creating heavier operational costs tomorrow.',
        optionMeta: {
          'Higher near-term profit margins may simply reflect deferred essential maintenance rather than true efficiency.': {
            en: 'Accurately captures the illusion created by cutting long-term investments.',
            bn: 'স্বল্পমেয়াদী উচ্চ মুনাফা প্রকৃত দক্ষতার বদলে জরুরি রক্ষণাবেক্ষণ স্থগিত রাখার প্রতিফলন হতে পারে।'
          },
          'Basis points cannot be measured accurately by corporate auditors.': {
            en: 'Auditors’ measurement ability isn’t questioned.',
            bn: 'কর্পোরেট নিরীক্ষকরা বেসিস পয়েন্ট সঠিকভাবে মাপতে পারেন না।',
            why: 'The numbers are technically accurate on paper yet economically deceptive.'
          },
          'Employees trained in December refuse to work during the following spring.': {
            en: 'Nonsensical detail.',
            bn: 'ডিসেম্বরে প্রশিক্ষণপ্রাপ্ত কর্মীরা বসন্তে কাজ করতে অস্বীকার করে।',
            why: 'Absent from the text.'
          },
          'Equipment breakdowns always raise a company’s share price two years later.': {
            en: 'Contradicts "expensive machinery breakdowns".',
            bn: 'যন্ত্রপাতি নষ্ট হলে দুই বছর পর সবসময় শেয়ারের দাম বাড়ে।',
            why: 'Breakdowns erode profitability.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-020',
    title: 'Reading Comprehension · Microcredit Saturation vs Graduation Models',
    difficulty: 'hard',
    passage:
      'Small collateral-free loans pioneered across South Asia demonstrated convincingly that low-income women borrowers maintain repayment rates rivaling—and often exceeding—those of prime corporate clients. Yet empirical evaluations over the past decade reveal that tiny working-capital loans alone rarely propel the ultra-poor out of extreme deprivation; when multiple lenders compete aggressively in the same village, over-indebted households sometimes borrow from one institution simply to service weekly installments at another. Consequently, contemporary poverty-alleviation programs pair micro-finance with asset grants, enterprise coaching, health stipends, and savings accounts—a "graduation" package that addresses structural vulnerability rather than liquidity alone.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What nuance does the passage establish regarding microcredit?',
        options: [
          'Low-income borrowers repay reliably, yet escaping extreme poverty often demands holistic support beyond credit alone.',
          'Microcredit borrowers default far more frequently than corporate borrowers.',
          'Weekly loan installments should be abolished across all commercial banks.',
          'Rural asset grants succeed only when combined with multi-lender overlap.'
        ],
        correctIndex: 0,
        explanation: 'The passage affirms strong repayment records while noting liquidity alone cannot overcome structural poverty without coaching, health support, and assets.',
        whyItFits: 'Sentences one, two, and three move from repayment success to over-indebtedness risks to multi-component graduation programs.',
        optionMeta: {
          'Low-income borrowers repay reliably, yet escaping extreme poverty often demands holistic support beyond credit alone.': {
            en: 'Balances both the positive track record and the graduation upgrade.',
            bn: 'স্বল্প-আয়ের ঋণগ্রহীতারা নিয়মিত কিস্তি শোধ করলেও চরম দারিদ্র্য থেকে উত্তরণে কেবল ঋণের চেয়ে সমন্বিত সহায়তা প্রয়োজন।'
          },
          'Microcredit borrowers default far more frequently than corporate borrowers.': {
            en: 'Directly contradicted by sentence one.',
            bn: 'ক্ষুদ্রঋণ গ্রহীতারা কর্পোরেট গ্রাহকদের চেয়ে অনেক বেশি খেলাপি হন।',
            why: 'Repayment rates rival and often exceed prime corporate clients.'
          },
          'Weekly loan installments should be abolished across all commercial banks.': {
            en: 'Overreaches beyond the specific village overlap critique.',
            bn: 'সকল বাণিজ্যিক ব্যাংকে সাপ্তাহিক কিস্তি বাতিল করা উচিত।',
            why: 'The issue is aggressive overlapping debt without broader support.'
          },
          'Rural asset grants succeed only when combined with multi-lender overlap.': {
            en: 'Multi-lender overlap caused cross-borrowing distress.',
            bn: 'গ্রামীণ সম্পদ অনুদান কেবল বহু-ঋণদাতার ওভারল্যাপের সাথেই সফল হয়।',
            why: 'Aggressive overlap was a drawback, not a helpful ingredient.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'What risk can emerge when several micro-lenders saturate the same village?',
        options: [
          'Borrowers take fresh loans simply to pay off existing installments elsewhere.',
          'Households stop opening savings accounts permanently.',
          'Prime corporate clients abandon urban banks for village cooperatives.',
          'Interest rates automatically fall to negative levels.'
        ],
        correctIndex: 0,
        explanation: 'Sentence two describes over-indebted households borrowing from one lender to service weekly installments at another.',
        whyItFits: 'Loan cycling across competing village lenders is explicitly cited.',
        optionMeta: {
          'Borrowers take fresh loans simply to pay off existing installments elsewhere.': {
            en: 'Directly stated in sentence two.',
            bn: 'ঋণগ্রহীতারা অন্য প্রতিষ্ঠানের কিস্তি মেটাতে নতুন ঋণ নিতে বাধ্য হন।'
          },
          'Households stop opening savings accounts permanently.': {
            en: 'Savings accounts are part of the graduation solution.',
            bn: 'পরিবারগুলো স্থায়ীভাবে সঞ্চয় হিসাব খোলা বন্ধ করে দেয়।',
            why: 'Absent from the critique.'
          },
          'Prime corporate clients abandon urban banks for village cooperatives.': {
            en: 'Fabricated comparison.',
            bn: 'শীর্ষ কর্পোরেট গ্রাহকরা গ্রামীণ সমবায়ের জন্য শহুরে ব্যাংক ত্যাগ করে।',
            why: 'Corporate clients were only a repayment-rate benchmark.'
          },
          'Interest rates automatically fall to negative levels.': {
            en: 'Unmentioned economic claim.',
            bn: 'সুদের হার স্বয়ংক্রিয়ভাবে ঋণাত্মক পর্যায়ে নেমে আসে।',
            why: 'Nothing mentions negative interest rates.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'propel',
        prompt: 'In sentence two, "propel" most nearly means:',
        options: ['drive forward', 'barricade', 'monitor', 'delay'],
        correctIndex: 0,
        explanation: '"Propel out of extreme deprivation" means to push or drive someone upward and out of poverty.',
        whyItFits: 'Tiny working-capital loans alone rarely lift or drive households forward out of extreme deprivation.',
        optionMeta: {
          'drive forward': {
            en: 'push or move onward toward a better state',
            bn: 'এগিয়ে নেওয়া বা উত্তরণ ঘটানো'
          },
          barricade: {
            en: 'block off with obstacles',
            bn: 'প্রতিবন্ধকতা সৃষ্টি করা',
            why: 'Opposite of upward mobility.'
          },
          monitor: {
            en: 'track or supervise closely',
            bn: 'নজরদারি করা',
            why: 'Monitoring does not capture upward economic movement.'
          },
          delay: {
            en: 'slow down or postpone',
            bn: 'বিলম্বিত করা',
            why: 'Opposite of propelling progress.'
          }
        }
      },
      {
        order: 4,
        skill: 'inference',
        prompt: 'Why is the newer multi-part intervention termed a "graduation" package?',
        options: [
          'It equips the ultra-poor with durable skills and buffers so they transition beyond extreme poverty.',
          'It requires borrowers to complete university degrees before receiving asset grants.',
          'It replaces all coaching and health stipends with higher loan penalties.',
          'It guarantees permanent weekly loan cycles for three generations.'
        ],
        correctIndex: 0,
        explanation: 'Combining assets, coaching, health stipends, and savings builds self-reliance so families "graduate" out of extreme poverty.',
        whyItFits: 'Sentence three contrasts addressing structural vulnerability with offering mere liquidity.',
        optionMeta: {
          'It equips the ultra-poor with durable skills and buffers so they transition beyond extreme poverty.': {
            en: 'Matches the purpose of asset grants, coaching, health stipends, and savings.',
            bn: 'এটি হতদরিদ্রদের টেকসই দক্ষতা ও সুরক্ষা দেয় যাতে তারা চরম দারিদ্র্য অতিক্রম করতে পারে।'
          },
          'It requires borrowers to complete university degrees before receiving asset grants.': {
            en: 'Literal confusion with academic graduation.',
            bn: 'সম্পদ অনুদান পাওয়ার আগে বিশ্ববিদ্যালয় ডিগ্রি সম্পন্ন করা বাধ্যতামূলক করে।',
            why: '"Graduation" here refers to graduating out of extreme poverty, not college.'
          },
          'It replaces all coaching and health stipends with higher loan penalties.': {
            en: 'Coaching and health stipends are included, not replaced.',
            bn: 'এটি প্রশিক্ষণ ও স্বাস্থ্য ভাতা বাদ দিয়ে উচ্চ ঋণ জরিমানা চালু করে।',
            why: 'Contradicts sentence three.'
          },
          'It guarantees permanent weekly loan cycles for three generations.': {
            en: 'Trapping families in endless weekly borrowing is the problem it solves.',
            bn: 'এটি তিন প্রজন্ম ধরে স্থায়ী সাপ্তাহিক ঋণ চক্রের নিশ্চয়তা দেয়।',
            why: 'Graduation aims for self-sufficiency rather than perpetual debt.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-021',
    title: 'Reading Comprehension · The Jevons Paradox in Energy Efficiency',
    difficulty: 'hard',
    passage:
      'Intuitively, engineers and policymakers assume that designing cleaner, more fuel-efficient appliances automatically lowers total energy consumption. Yet nineteenth-century economist William Stanley Jevons observed a surprising counter-effect during Britain’s industrial coal boom: when James Watt’s steam engine burned far less coal per unit of mechanical work, coal power suddenly became economical for dozens of new factories, railways, and blast furnaces—causing aggregate national coal usage to soar rather than fall. Modern parallels appear in cloud computing and LED streetlighting: cheaper computing and brighter, low-wattage bulbs invite vastly broader deployment unless efficiency standards are paired with carbon pricing or overall resource caps.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What phenomenon is known as the Jevons Paradox?',
        options: [
          'Technological efficiency gains lower per-unit cost and can paradoxically raise total resource use.',
          'More efficient steam engines always consume twice as much fuel per hour.',
          'Installing LED streetlights immediately forces cloud data centers to shut down.',
          'Policymakers prefer coal steam engines over modern renewable power.'
        ],
        correctIndex: 0,
        explanation: 'When efficiency makes energy cheaper per unit of service, broader adoption can push total consumption higher.',
        whyItFits: 'Both Watt’s steam engine and modern LED/cloud computing demonstrate expanded usage offsetting per-unit savings.',
        optionMeta: {
          'Technological efficiency gains lower per-unit cost and can paradoxically raise total resource use.': {
            en: 'Precise definition of the Jevons Paradox illustrated throughout the text.',
            bn: 'প্রযুক্তিগত দক্ষতা এককপ্রতি ব্যয় কমালেও ব্যাপক ব্যবহারের ফলে মোট সম্পদ ব্যয় বাড়িয়ে দিতে পারে।'
          },
          'More efficient steam engines always consume twice as much fuel per hour.': {
            en: 'Watt’s engine burned "far less coal per unit of mechanical work".',
            bn: 'অধিক দক্ষ বাষ্পীয় ইঞ্জিন সবসময় প্রতি ঘণ্টায় দ্বিগুণ কয়লা পোড়ায়।',
            why: 'Per-unit efficiency genuinely improved; aggregate expansion raised total coal burn.'
          },
          'Installing LED streetlights immediately forces cloud data centers to shut down.': {
            en: 'Both are separate modern examples, not antagonists.',
            bn: 'এলইডি সড়কবাতি স্থাপন করলে ক্লাউড ডেটা সেন্টার বন্ধ হয়ে যায়।',
            why: 'No causal opposition exists between LEDs and cloud servers.'
          },
          'Policymakers prefer coal steam engines over modern renewable power.': {
            en: 'Misreads a historical example as modern preference.',
            bn: 'নীতিনির্ধারকরা আধুনিক নবায়নযোগ্য শক্তির চেয়ে কয়লাচালিত বাষ্পীয় ইঞ্জিন পছন্দ করেন।',
            why: 'Watt’s engine is strictly a nineteenth-century case study.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'Why did Britain’s aggregate coal consumption rise after Watt’s efficiency breakthrough?',
        options: [
          'Cheaper mechanical power made steam engines viable across many new industries.',
          'Coal mines ran out of iron tools needed for sorting fuel.',
          'Britain banned railway construction until coal reserves tripled.',
          'Watt’s engine wasted most of its steam inside residential homes.'
        ],
        correctIndex: 0,
        explanation: 'Sentence two notes lower fuel cost per unit of work made coal economical for new factories, railways, and blast furnaces.',
        whyItFits: 'New industrial applications multiplied aggregate demand.',
        optionMeta: {
          'Cheaper mechanical power made steam engines viable across many new industries.': {
            en: 'Directly stated in sentence two.',
            bn: 'সস্তা যান্ত্রিক শক্তি বহু নতুন শিল্পে বাষ্পীয় ইঞ্জিন ব্যবহারকে লাভজনক করে তুলেছিল।'
          },
          'Coal mines ran out of iron tools needed for sorting fuel.': {
            en: 'Absent from the passage.',
            bn: 'কয়লা খনিগুলোতে জ্বালানি বাছাইয়ের লোহার যন্ত্র ফুরিয়ে গিয়েছিল।',
            why: 'Not mentioned anywhere.'
          },
          'Britain banned railway construction until coal reserves tripled.': {
            en: 'Railways expanded coal power rather than being banned.',
            bn: 'কয়লা মজুত তিনগুণ না হওয়া পর্যন্ত ব্রিটেন রেলপথ নির্মাণ নিষিদ্ধ করেছিল।',
            why: 'Contradicts sentence two.'
          },
          'Watt’s engine wasted most of its steam inside residential homes.': {
            en: 'It was far more efficient, not wasteful.',
            bn: 'ওয়াটের ইঞ্জিন আবাসিক বাড়িতে বেশিরভাগ বাষ্প নষ্ট করত।',
            why: 'Directly opposes "burned far less coal per unit".'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'aggregate',
        prompt: 'In sentence two, "aggregate" most nearly means:',
        options: ['individual', 'total combined', 'imported', 'projected'],
        correctIndex: 1,
        explanation: '"Aggregate national coal usage" means the total combined coal consumed across the entire nation.',
        whyItFits: 'Per-unit consumption dropped, yet combined ("aggregate") national total soared.',
        optionMeta: {
          'total combined': {
            en: 'summed together as a whole',
            bn: 'সমষ্টিগত বা সর্বমোট'
          },
          individual: {
            en: 'pertaining to a single item or person',
            bn: 'ব্যক্তিগত বা একক',
            why: 'Individual unit usage fell, whereas aggregate national usage rose.'
          },
          imported: {
            en: 'brought in from abroad',
            bn: 'আমদানিকৃত',
            why: 'Aggregate denotes sum total, not trade origin.'
          },
          projected: {
            en: 'estimated for the future',
            bn: 'প্রাক্কলিত',
            why: 'Jevons observed actual historical usage, not a projection.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'What policy implication follows from the final sentence?',
        options: [
          'Engineering efficiency standards work best for conservation when reinforced by price signals or usage caps.',
          'Engineers should intentionally design wasteful appliances to curb resource consumption.',
          'LED bulbs should be prohibited on city avenues after midnight.',
          'Cloud computing consumes less electricity than candlelit offices.'
        ],
        correctIndex: 0,
        explanation: 'The closing sentence states efficiency invites wider deployment "unless efficiency standards are paired with carbon pricing or overall resource caps."',
        whyItFits: 'Combining technical standards with economic caps prevents rebound expansion from erasing energy savings.',
        optionMeta: {
          'Engineering efficiency standards work best for conservation when reinforced by price signals or usage caps.': {
            en: 'Directly follows from the closing clause.',
            bn: 'মূল্য সংকেত বা ব্যবহারের সীমার সাথে যুক্ত হলে প্রকৌশলগত দক্ষতার মানদণ্ড সংরক্ষণে সবচেয়ে ভালো কাজ করে।'
          },
          'Engineers should intentionally design wasteful appliances to curb resource consumption.': {
            en: 'Unintended extreme absurdity.',
            bn: 'সম্পদ বাঁচাতে প্রকৌশলীদের ইচ্ছাকৃতভাবে অপচয়কারী যন্ত্র বানানো উচিত।',
            why: 'The text recommends complementary caps/pricing, not sabotaging technology.'
          },
          'LED bulbs should be prohibited on city avenues after midnight.': {
            en: 'Unsupported specific ban.',
            bn: 'মধ্যরাতের পর শহরের রাস্তায় এলইডি বাতি নিষিদ্ধ করা উচিত।',
            why: 'Not suggested by the author.'
          },
          'Cloud computing consumes less electricity than candlelit offices.': {
            en: 'Absurd invented comparison.',
            bn: 'ক্লাউড কম্পিউটিং মোমবাতি জ্বালানো অফিসের চেয়ে কম বিদ্যুৎ খরচ করে।',
            why: 'Nowhere mentioned.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-022',
    title: 'Reading Comprehension · Behavioral Anchoring in Salary & Price Negotiations',
    difficulty: 'easy',
    passage:
      'In both commercial real estate deals and executive recruitment, the very first figure placed on the negotiating table exerts disproportionate influence over the final settlement—even when both parties recognize that the opening number was chosen hastily. Behavioral psychologists call this "anchoring": subsequent counteroffers tend to adjust cautiously around that initial reference point rather than recalculating intrinsic market value from scratch. Seasoned negotiators prepare objective external benchmarks beforehand so an aggressive counterparty’s opening anchor cannot pull final terms away from fair valuation.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What psychological bias does the passage explain?',
        options: [
          'Initial numerical proposals disproportionately sway later counteroffers and final agreements.',
          'Negotiators prefer unwritten agreements over signed real estate contracts.',
          'Executives always reject job offers made during morning interviews.',
          'Market valuations never change once a building is constructed.'
        ],
        correctIndex: 0,
        explanation: 'The passage defines anchoring as the outsized pull of the first figure mentioned on subsequent adjustments.',
        whyItFits: 'Both real estate and salary hiring examples demonstrate how initial numbers skew final outcomes.',
        optionMeta: {
          'Initial numerical proposals disproportionately sway later counteroffers and final agreements.': {
            en: 'Accurately describes anchoring.',
            bn: 'আলোচনায় উত্থাপিত প্রাথমিক সংখ্যা পরবর্তী পাল্টা প্রস্তাব ও চূড়ান্ত সমঝোতায় অসম প্রভাব ফেলে।'
          },
          'Negotiators prefer unwritten agreements over signed real estate contracts.': {
            en: 'Contract formality is never discussed.',
            bn: 'আলোচকরা লিখিত চুক্তির চেয়ে মৌখিক সমঝোতা পছন্দ করেন।',
            why: 'Irrelevant to numerical anchoring.'
          },
          'Executives always reject job offers made during morning interviews.': {
            en: 'Fabricated detail.',
            bn: 'নির্বাহীরা সবসময় সকালের সাক্ষাৎকারের চাকরির প্রস্তাব প্রত্যাখ্যান করেন।',
            why: 'Time of day is never mentioned.'
          },
          'Market valuations never change once a building is constructed.': {
            en: 'Static valuation contradicts dynamic negotiation.',
            bn: 'ভবন নির্মাণের পর বাজারমূল্য কখনোই পরিবর্তিত হয় না।',
            why: 'Not stated in the text.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'intrinsic',
        prompt: 'In sentence two, "intrinsic market value" refers to value that is:',
        options: [
          'inherent and fundamental to the asset',
          'deliberately hidden from tax collectors',
          'calculated exclusively from yesterday’s rumor',
          'doubled automatically every fiscal year'
        ],
        correctIndex: 0,
        explanation: '"Intrinsic" means belonging naturally or fundamentally to the thing itself, independent of arbitrary opening bids.',
        whyItFits: 'Counterparties adjust around an arbitrary anchor instead of computing fundamental ("intrinsic") value independently.',
        optionMeta: {
          'inherent and fundamental to the asset': {
            en: 'true underlying worth grounded in fundamentals',
            bn: 'সম্পদের অন্তর্নিহিত ও মৌলিক প্রকৃত মূল্য'
          },
          'deliberately hidden from tax collectors': {
            en: 'concealed for tax evasion',
            bn: 'কর কর্মকর্তাদের কাছ থেকে ইচ্ছাকৃতভাবে গোপন করা',
            why: 'Unrelated to taxation.'
          },
          'calculated exclusively from yesterday’s rumor': {
            en: 'based on unverified hearsay',
            bn: 'গতকালের গুজবের ওপর ভিত্তি করে হিসাব করা',
            why: 'Intrinsic value relies on objective data, opposite to rumor.'
          },
          'doubled automatically every fiscal year': {
            en: 'fixed artificial growth rate',
            bn: 'প্রতি অর্থবছরে স্বয়ংক্রিয়ভাবে দ্বিগুণ হওয়া',
            why: 'Arbitrary claim absent from the text.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'How do experienced negotiators defend against an extreme opening offer?',
        options: [
          'By arming themselves in advance with objective external valuation benchmarks',
          'By walking out of every negotiation without making a counteroffer',
          'By ignoring all market data and guessing hastily',
          'By adopting the counterparty’s initial number immediately'
        ],
        correctIndex: 0,
        explanation: 'Sentence three notes seasoned negotiators prepare objective external benchmarks beforehand.',
        whyItFits: 'Independent benchmarks prevent an aggressive counterparty’s anchor from distorting the outcome.',
        optionMeta: {
          'By arming themselves in advance with objective external valuation benchmarks': {
            en: 'Directly paraphrases sentence three.',
            bn: 'আগে থেকেই বস্তুনিষ্ঠ বাহ্যিক বাজার মানদণ্ড প্রস্তুত রেখে'
          },
          'By walking out of every negotiation without making a counteroffer': {
            en: 'Contradicts active negotiation preparation.',
            bn: 'কোনো পাল্টা প্রস্তাব না দিয়ে প্রতিটি আলোচনা থেকে বেরিয়ে গিয়ে',
            why: 'Benchmarks help anchor rational counteroffers rather than walking out.'
          },
          'By ignoring all market data and guessing hastily': {
            en: 'Describes poor preparation.',
            bn: 'সমস্ত বাজার তথ্য উপেক্ষা করে তাড়াহুড়োয় অনুমান করে',
            why: 'Opposite of objective preparation.'
          },
          'By adopting the counterparty’s initial number immediately': {
            en: 'Surrenders directly to the anchor.',
            bn: 'প্রতিপক্ষের প্রাথমিক সংখ্যা তাৎক্ষণিকভাবে মেনে নিয়ে',
            why: 'Negates the purpose of preparation.'
          }
        }
      },
      {
        order: 4,
        skill: 'unsupported_statement',
        prompt: 'Which claim is NOT supported by the passage?',
        options: [
          'Anchoring can operate even when participants know the first figure was arbitrary.',
          'Negotiators often adjust cautiously around initial offers.',
          'Preparing benchmarks reduces susceptibility to aggressive anchors.',
          'Psychological anchoring affects only commercial real estate and never salary talks.'
        ],
        correctIndex: 3,
        explanation: 'Sentence one explicitly states anchoring operates in "both commercial real estate deals and executive recruitment".',
        whyItFits: 'Restricting anchoring strictly to real estate contradicts the opening sentence.',
        optionMeta: {
          'Psychological anchoring affects only commercial real estate and never salary talks.': {
            en: 'Directly contradicted by sentence one.',
            bn: 'মনস্তাত্ত্বিক অ্যাঙ্করিং কেবল বাণিজ্যিক আবাসনেই কাজ করে, বেতন আলোচনায় নয়।'
          },
          'Anchoring can operate even when participants know the first figure was arbitrary.': {
            en: 'Supported by "even when both parties recognize that the opening number was chosen hastily".',
            bn: 'প্রাথমিক সংখ্যাটি খেয়ালখুশিমতো নেওয়া জানার পরও অ্যাঙ্করিং কাজ করতে পারে।',
            why: 'Directly grounded in sentence one.'
          },
          'Negotiators often adjust cautiously around initial offers.': {
            en: 'Supported verbatim by sentence two.',
            bn: 'আলোচকরা প্রায়ই প্রাথমিক প্রস্তাবের আশেপাশে সতর্কভাবে সমন্বয় করেন।',
            why: 'Stated explicitly in sentence two.'
          },
          'Preparing benchmarks reduces susceptibility to aggressive anchors.': {
            en: 'Supported by sentence three.',
            bn: 'মানদণ্ড প্রস্তুত রাখা আক্রমণাত্মক অ্যাঙ্করের প্রভাব কমায়।',
            why: 'Explicitly explained in the closing line.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-023',
    title: 'Reading Comprehension · River Ports and Inland Waterway Logistics',
    difficulty: 'easy',
    passage:
      'In deltaic nations crisscrossed by navigable rivers, shifting heavy bulk freight—such as cement clinker, grain, and fertilizer—from congested highways onto inland barges slashes per-ton transport fuel and reduces road-surface wear dramatically. Yet river corridors realize this cost advantage only when seasonal siltation is managed through sustained capital dredging and night-navigation beacons allow vessels to sail safely round the clock. Investing in mechanized river terminals linked cleanly to rail spurs transforms slow waterways into high-capacity industrial arteries.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the primary message of the passage?',
        options: [
          'Modernized inland waterways offer fuel-saving freight relief when backed by dredging and terminal links.',
          'Highways always carry cement clinker more cheaply than river barges.',
          'Siltation permanently prevents barges from carrying fertilizer or grain.',
          'Rail spurs compete destructively against deltaic river ports.'
        ],
        correctIndex: 0,
        explanation: 'Inland barges cut fuel and highway damage, provided nations invest in dredging, night beacons, and rail-linked mechanized terminals.',
        whyItFits: 'Every sentence builds toward unlocking inland waterway capacity through targeted infrastructure.',
        optionMeta: {
          'Modernized inland waterways offer fuel-saving freight relief when backed by dredging and terminal links.': {
            en: 'Accurately summarizes both benefit and infrastructure conditions.',
            bn: 'খনন ও টার্মিনাল সংযোগ থাকলে আধুনিক অভ্যন্তরীণ নৌপথ জ্বালানি-সাশ্রয়ী পণ্য পরিবহন সুবিধা দেয়।'
          },
          'Highways always carry cement clinker more cheaply than river barges.': {
            en: 'Reverses sentence one.',
            bn: 'মহাসড়ক সবসময় নৌকার চেয়ে কম খরচে সিমেন্ট ক্লিংকার পরিবহন করে।',
            why: 'Barges slash per-ton transport fuel and reduce highway wear.'
          },
          'Siltation permanently prevents barges from carrying fertilizer or grain.': {
            en: 'Siltation can be managed via "sustained capital dredging".',
            bn: 'পলি জমা স্থায়ীভাবে সার বা শস্য পরিবহনে বাধা দেয়।',
            why: 'Sentence two provides the dredging solution.'
          },
          'Rail spurs compete destructively against deltaic river ports.': {
            en: 'Rail spurs connect cleanly with river terminals as complements.',
            bn: 'রেল সংযোগ নদী বন্দরগুলোর সাথে ধ্বংসাত্মক প্রতিযোগিতা করে।',
            why: 'Sentence three describes seamless integration, not rivalry.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'What enables barges to operate twenty-four hours a day safely?',
        options: [
          'Night-navigation beacons along river channels',
          'Banning highway trucks after sunset',
          'Removing mechanized cranes from river terminals',
          'Pumping extra silt into shallow estuaries'
        ],
        correctIndex: 0,
        explanation: 'Sentence two explicitly states "night-navigation beacons allow vessels to sail safely round the clock".',
        whyItFits: 'Night beacons directly support 24-hour navigation.',
        optionMeta: {
          'Night-navigation beacons along river channels': {
            en: 'Directly stated in sentence two.',
            bn: 'নৌপথে রাত্রিকালীন দিকনির্দেশক বিকন বাতি'
          },
          'Banning highway trucks after sunset': {
            en: 'Absent from the passage.',
            bn: 'সূর্যাস্তের পর মহাসড়কে ট্রাক চলাচল নিষিদ্ধ করা',
            why: 'No truck curfew is mentioned.'
          },
          'Removing mechanized cranes from river terminals': {
            en: 'Contradicts "mechanized river terminals".',
            bn: 'নদী টার্মিনাল থেকে যান্ত্রিক ক্রেন সরিয়ে ফেলা',
            why: 'Mechanization raises capacity.'
          },
          'Pumping extra silt into shallow estuaries': {
            en: 'Contradicts dredging siltation away.',
            bn: 'অগভীর মোহনায় অতিরিক্ত পলি ফেলা',
            why: 'Dredging removes silt rather than adding it.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'arteries',
        prompt: 'In the final sentence, calling waterways "industrial arteries" emphasizes their role as:',
        options: [
          'vital transport lifelines sustaining commerce',
          'medical clinics located on riverbanks',
          'abandoned channels unfit for cargo',
          'tourist beaches for holiday cruises'
        ],
        correctIndex: 0,
        explanation: 'Just as arteries circulate blood through a body, transport arteries circulate bulk cargo through an economy.',
        whyItFits: 'Mechanized terminals and rail links turn slow rivers into vital high-capacity freight corridors.',
        optionMeta: {
          'vital transport lifelines sustaining commerce': {
            en: 'accurate metaphorical meaning of economic arteries',
            bn: 'বাণিজ্য সচল রাখা অপরিহার্য পরিবহন ধমনী বা লাইফলাইন'
          },
          'medical clinics located on riverbanks': {
            en: 'confused literal medical association',
            bn: 'নদীতীরে অবস্থিত চিকিৎসা কেন্দ্র',
            why: 'Purely metaphorical usage here.'
          },
          'abandoned channels unfit for cargo': {
            en: 'opposite of high-capacity corridors',
            bn: 'পণ্য পরিবহনের অনুপযোগী পরিত্যক্ত খাল',
            why: 'Arteries denote active high-volume flow.'
          },
          'tourist beaches for holiday cruises': {
            en: 'leisure tourism is unmentioned',
            bn: 'অবকাশ যাপনের নৌভ্রমণ কেন্দ্র',
            why: 'Focus is heavy industrial bulk freight.'
          }
        }
      },
      {
        order: 4,
        skill: 'best_title',
        prompt: 'Which title best matches the passage?',
        options: [
          'Unlocking Bulk Logistics Through Modernized River Corridors',
          'Why Rail Networks Should Replace Maritime Ports',
          'Stopping Highway Construction Worldwide',
          'A History of Ancient River Boats'
        ],
        correctIndex: 0,
        explanation: 'The title reflects turning inland waterways into efficient heavy-freight corridors via modern infrastructure.',
        whyItFits: 'All three sentences center on bulk cargo efficiency, dredging/beacons, and terminal-rail modernization.',
        optionMeta: {
          'Unlocking Bulk Logistics Through Modernized River Corridors': {
            en: 'Covers both logistics benefits and modernization steps.',
            bn: 'আধুনিক নৌপথ করিডোরের মাধ্যমে ভারী পণ্য পরিবহনের সম্ভাবনা উন্মোচন'
          },
          'Why Rail Networks Should Replace Maritime Ports': {
            en: 'Inaccurate; rail links complement river terminals.',
            bn: 'রেল নেটওয়ার্ক কেন সমুদ্র বন্দরের বিকল্প হওয়া উচিত',
            why: 'Maritime sea ports aren’t even discussed, and rail complements rivers.'
          },
          'Stopping Highway Construction Worldwide': {
            en: 'Extreme overstatement.',
            bn: 'বিশ্বব্যাপী মহাসড়ক নির্মাণ বন্ধ করা',
            why: 'Easing highway congestion does not mean stopping all roads.'
          },
          'A History of Ancient River Boats': {
            en: 'Modern infrastructure focus, not ancient history.',
            bn: 'প্রাচীন নদীর নৌকার ইতিহাস',
            why: 'Mechanized terminals and night beacons are contemporary.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-024',
    title: 'Reading Comprehension · Generative AI and Entry-Level White-Collar Training',
    difficulty: 'hard',
    passage:
      'Early debates surrounding generative software in finance, law, and consulting tended toward binary extremes: optimists predicted effortless productivity windfalls, while alarmists forecast wholesale replacement of white-collar analysts. Emerging firm-level evidence suggests a subtler organizational tension. Automated drafting and code-synthesis tools dramatically compress routine junior tasks—such as summarizing quarterly filings or cleaning spreadsheets—boosting output per senior partner. Yet if firms eliminate junior analyst cohorts altogether because software handles first drafts, they inadvertently dismantle the apprenticeship pipeline through which tomorrow’s senior partners once learned judgment, client skepticism, and institutional craft. Sustaining long-term talent therefore requires redesigning junior training around audit verification and complex exception handling rather than repetitive boilerplate.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What subtle organizational risk does the author identify regarding AI adoption?',
        options: [
          'Cutting junior roles because software drafts boilerplate may starve firms of future senior talent.',
          'Senior partners refuse to read automated summaries of quarterly filings.',
          'Automated tools have failed to accelerate spreadsheet cleaning.',
          'Law firms will stop hiring senior partners within five years.'
        ],
        correctIndex: 0,
        explanation: 'Automating routine junior work can destroy the apprenticeship ladder that develops senior judgment unless entry-level training evolves.',
        whyItFits: 'Sentences four and five directly link cutting junior roles to dismantling the senior partner apprenticeship pipeline.',
        optionMeta: {
          'Cutting junior roles because software drafts boilerplate may starve firms of future senior talent.': {
            en: 'Precisely captures the central apprenticeship dilemma.',
            bn: 'সফটওয়্যার প্রাথমিক খসড়া তৈরি করে বলে জুনিয়র পদ কমিয়ে দিলে ভবিষ্যতে অভিজ্ঞ জ্যেষ্ঠ নেতৃত্বের সংকট দেখা দিতে পারে।'
          },
          'Senior partners refuse to read automated summaries of quarterly filings.': {
            en: 'Sentence three notes senior partner output increases.',
            bn: 'জ্যেষ্ঠ অংশীদাররা ত্রৈমাসিক প্রতিবেদনের স্বয়ংক্রিয় সারসংক্ষেপ পড়তে অস্বীকার করেন।',
            why: 'Contradicts "boosting output per senior partner".'
          },
          'Automated tools have failed to accelerate spreadsheet cleaning.': {
            en: 'Sentence three says tools "dramatically compress" these routine tasks.',
            bn: 'স্বয়ংক্রিয় টুলগুলো স্প্রেডশিট পরিষ্কারের কাজ দ্রুত করতে ব্যর্থ হয়েছে।',
            why: 'Directly reversed.'
          },
          'Law firms will stop hiring senior partners within five years.': {
            en: 'Distorts the talent pipeline problem.',
            bn: 'আইন প্রতিষ্ঠানগুলো পাঁচ বছরের মধ্যে জ্যেষ্ঠ অংশীদার নিয়োগ বন্ধ করবে।',
            why: 'The concern is an absence of trained internal candidates, not lack of need for senior judgment.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'binary',
        prompt: 'In sentence one, "binary extremes" refers to viewpoints that are:',
        options: [
          'polarized into two simplified opposing camps',
          'written strictly in computer machine code',
          'endorsed unanimously by all economists',
          'published twice every fiscal year'
        ],
        correctIndex: 0,
        explanation: '"Binary" here describes an oversimplified either/or division—utopian optimism versus apocalyptic alarm.',
        whyItFits: 'Sentence two explicitly contrasts "binary extremes" with a "subtler organizational tension".',
        optionMeta: {
          'polarized into two simplified opposing camps': {
            en: 'divided starkly into two absolute positions',
            bn: 'দুটি সরলীকৃত পরস্পরবিরোধী মেরুতে বিভক্ত'
          },
          'written strictly in computer machine code': {
            en: 'technical computing sense mismatched with "debates"',
            bn: 'কম্পিউটারের বাইনারি কোডে লিখিত',
            why: 'The phrase qualifies "debates" and pairs with optimists vs alarmists.'
          },
          'endorsed unanimously by all economists': {
            en: 'unanimous agreement contradicts two conflicting sides',
            bn: 'সকল অর্থনীতিবিদের সর্বসম্মত সমর্থন',
            why: 'Optimists and alarmists hold opposing positions.'
          },
          'published twice every fiscal year': {
            en: 'confused with biannual',
            bn: 'প্রতি অর্থবছরে দুবার প্রকাশিত',
            why: 'Confuses binary with biannual.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'What skills did junior analysts historically acquire while doing routine foundational work?',
        options: [
          'Professional judgment, client skepticism, and institutional craft',
          'Hardware assembly and semiconductor manufacturing',
          'Public marketing campaigns for social media networks',
          'Eliminating senior partner oversight entirely'
        ],
        correctIndex: 0,
        explanation: 'Sentence four specifically names "judgment, client skepticism, and institutional craft".',
        whyItFits: 'Quoted nearly verbatim in the fourth sentence.',
        optionMeta: {
          'Professional judgment, client skepticism, and institutional craft': {
            en: 'Directly stated in sentence four.',
            bn: 'পেশাগত বিচারবুদ্ধি, গ্রাহকের দাবি যাচাইয়ের সতর্কতা ও প্রাতিষ্ঠানিক দক্ষতা'
          },
          'Hardware assembly and semiconductor manufacturing': {
            en: 'Irrelevant industrial domains.',
            bn: 'হার্ডওয়্যার সংযোজন ও সেমিকন্ডাক্টর উৎপাদন',
            why: 'The passage covers finance, law, and consulting.'
          },
          'Public marketing campaigns for social media networks': {
            en: 'Not mentioned in the text.',
            bn: 'সামাজিক মাধ্যমের জনসংযোগ প্রচারণা',
            why: 'Absent from the passage.'
          },
          'Eliminating senior partner oversight entirely': {
            en: 'Apprenticeship builds toward becoming senior partners under oversight.',
            bn: 'জ্যেষ্ঠ অংশীদারদের তদারকি সম্পূর্ণ বিলুপ্ত করা',
            why: 'Contradicts apprenticeship.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'How should firms adapt entry-level roles in light of automated drafting?',
        options: [
          'Train junior staff in auditing AI outputs and resolving complex non-standard anomalies',
          'Forbid junior employees from using computers during their first three years',
          'Assign senior partners to perform all repetitive boilerplate manually',
          'Shut down internal training departments to maximize quarterly bonuses'
        ],
        correctIndex: 0,
        explanation: 'The final sentence urges redesigning junior training around "audit verification and complex exception handling rather than repetitive boilerplate."',
        whyItFits: 'Verification and exception handling preserve human judgment while leveraging software speed.',
        optionMeta: {
          'Train junior staff in auditing AI outputs and resolving complex non-standard anomalies': {
            en: 'Exact alignment with the closing sentence.',
            bn: 'জুনিয়র কর্মীদের এআই ফলাফল যাচাই ও জটিল ব্যতিক্রমী সমস্যা সমাধানে প্রশিক্ষণ দেওয়া'
          },
          'Forbid junior employees from using computers during their first three years': {
            en: 'Impractical Luddite reaction absent from the text.',
            bn: 'প্রথম তিন বছর জুনিয়র কর্মীদের কম্পিউটার ব্যবহার নিষিদ্ধ করা',
            why: 'The text advocates redesigning workflows with software, not banning computers.'
          },
          'Assign senior partners to perform all repetitive boilerplate manually': {
            en: 'Inefficient reversal of comparative advantage.',
            bn: 'সব পুনরাবৃত্তিমূলক খসড়ার কাজ জ্যেষ্ঠ অংশীদারদের হাতে দেওয়া',
            why: 'Automated tools already handle boilerplate cleanly.'
          },
          'Shut down internal training departments to maximize quarterly bonuses': {
            en: 'Destroys the talent pipeline the author seeks to protect.',
            bn: 'ত্রৈমাসিক বোনাস বাড়াতে অভ্যন্তরীণ প্রশিক্ষণ বিভাগ বন্ধ করা',
            why: 'Directly opposes sustaining long-term talent.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-025',
    title: 'Reading Comprehension · Statistical Literacy and Correlation vs Causation',
    difficulty: 'easy',
    passage:
      'Every summer, public health records show that ice-cream sales and accidental drownings surge during the exact same months. Few commentators would argue that eating ice cream causes swimming accidents; rather, warm weather is a classic confounding variable driving both trends independently. Yet in corporate boardrooms and media headlines, mistaking correlation for causation remains remarkably widespread—whether crediting a minor website font change for holiday revenue spikes or blaming remote work for seasonal sales dips. Rigorous decision-makers test rival explanations and control for hidden drivers before committing major budgets.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What logical error does the passage warn against?',
        options: [
          'Assuming that two trends moving together prove one causes the other',
          'Collecting public health statistics during summer months',
          'Allowing employees to work remotely during holiday seasons',
          'Comparing ice-cream prices across neighborhood groceries'
        ],
        correctIndex: 0,
        explanation: 'The passage uses ice-cream and drowning statistics to warn against confusing statistical correlation with causation.',
        whyItFits: 'Hidden third variables (confounders) often drive parallel movements in business and public data.',
        optionMeta: {
          'Assuming that two trends moving together prove one causes the other': {
            en: 'Directly summarizes the correlation-causation fallacy.',
            bn: 'দুটি প্রবণতা একসাথে বাড়লে একটি আরেকটির কারণ বলে ধরে নেওয়ার ভুল'
          },
          'Collecting public health statistics during summer months': {
            en: 'Data collection isn’t criticized; misinterpreting it is.',
            bn: 'গ্রীষ্মকালে জনস্বাস্থ্য পরিসংখ্যান সংগ্রহ করা',
            why: 'Summer records simply supply the example.'
          },
          'Allowing employees to work remotely during holiday seasons': {
            en: 'Remote work is merely one business misattribution example.',
            bn: 'ছুটির মৌসুমে কর্মীদের দূর থেকে কাজ করার অনুমতি দেওয়া',
            why: 'The error is wrongly blaming remote work for seasonal dips.'
          },
          'Comparing ice-cream prices across neighborhood groceries': {
            en: 'Prices are never mentioned.',
            bn: 'পাড়ার দোকানে আইসক্রিমের দাম তুলনা করা',
            why: 'Sales volume, not retail pricing, appears in sentence one.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'In the ice-cream and drowning example, what role does warm weather play?',
        options: [
          'A hidden shared cause driving both trends simultaneously',
          'A statistical error introduced by ice-cream vendors',
          'A secondary outcome caused by swimming pool accidents',
          'An insignificant factor unrelated to summer behavior'
        ],
        correctIndex: 0,
        explanation: 'Sentence two explicitly identifies warm weather as "a classic confounding variable driving both trends independently."',
        whyItFits: 'Heat increases both ice-cream consumption and swimming attendance.',
        optionMeta: {
          'A hidden shared cause driving both trends simultaneously': {
            en: 'Defines a confounding variable accurately.',
            bn: 'একটি অভিন্ন তৃতীয় কারণ যা একইসাথে উভয় প্রবণতাকে চালিত করে'
          },
          'A statistical error introduced by ice-cream vendors': {
            en: 'Weather is real, not a measurement error.',
            bn: 'আইসক্রিম বিক্রেতাদের সৃষ্ট পরিসংখ্যানগত ভুল',
            why: 'The numbers are genuine; the causal leap would be false.'
          },
          'A secondary outcome caused by swimming pool accidents': {
            en: 'Reverses weather causation absurdly.',
            bn: 'সাঁতার দুর্ঘটনার কারণে সৃষ্ট পরোক্ষ ফলাফল',
            why: 'Swimming accidents do not create summer temperatures.'
          },
          'An insignificant factor unrelated to summer behavior': {
            en: 'Directly contradicts sentence two.',
            bn: 'গ্রীষ্মকালীন আচরণের সাথে সম্পর্কহীন নগণ্য বিষয়',
            why: 'Warm weather is the central causal driver.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'confounding',
        prompt: 'In sentence two, a "confounding variable" is one that:',
        options: [
          'distorts apparent relationships by influencing both observed factors',
          'never changes across any season of the year',
          'proves website font changes always raise quarterly sales',
          'eliminates the need for testing rival explanations'
        ],
        correctIndex: 0,
        explanation: 'In statistics, a confounding variable affects both the supposed cause and effect, creating an illusory link.',
        whyItFits: 'Warm weather links two unrelated activities (eating ice cream and swimming), fooling careless observers.',
        optionMeta: {
          'distorts apparent relationships by influencing both observed factors': {
            en: 'exact statistical meaning of a confounder',
            bn: 'উভয় চলককে প্রভাবিত করে আপাত সম্পর্ককে বিভ্রান্তিকর করে তোলা উপাদান'
          },
          'never changes across any season of the year': {
            en: 'warm weather varies directly by season',
            bn: 'যা বছরের কোনো ঋতুতেই পরিবর্তিত হয় না',
            why: 'A constant cannot produce seasonal surges.'
          },
          'proves website font changes always raise quarterly sales': {
            en: 'contradicts the business fallacy example',
            bn: 'যা প্রমাণ করে ওয়েবসাইটের ফন্ট বদলালে সবসময় বিক্রি বাড়ে',
            why: 'Holiday timing was the confounder there.'
          },
          'eliminates the need for testing rival explanations': {
            en: 'the presence of confounders makes testing rival explanations essential',
            bn: 'যা বিকল্প ব্যাখ্যা পরীক্ষার প্রয়োজনীয়তা দূর করে',
            why: 'Reverses sentence four.'
          }
        }
      },
      {
        order: 4,
        skill: 'tone_attitude',
        prompt: 'What is the author’s tone toward boardroom data claims based solely on timing coincidence?',
        options: [
          'Skeptical and constructively cautionary',
          'Enthusiastically supportive',
          'Hostile toward all business marketing',
          'Baffled and pessimistic'
        ],
        correctIndex: 0,
        explanation: 'The author critiques hasty causal claims and advises decision-makers to control for hidden drivers.',
        whyItFits: 'Contrasting naive headlines with "rigorous decision-makers" signals healthy skepticism and practical rigor.',
        optionMeta: {
          'Skeptical and constructively cautionary': {
            en: 'Questions weak claims while recommending rigorous testing.',
            bn: 'সংশয়পূর্ণ ও গঠনমূলকভাবে সতর্ককারী'
          },
          'Enthusiastically supportive': {
            en: 'The author calls it a mistake ("mistaking correlation for causation").',
            bn: 'উৎসাহের সাথে সমর্থনকারী',
            why: 'Clearly opposes naive causal attribution.'
          },
          'Hostile toward all business marketing': {
            en: 'Only warns against faulty inference, not marketing itself.',
            bn: 'সকল ব্যবসায়িক বিপণনের প্রতি বিদ্বেষপূর্ণ',
            why: 'Overgeneralizes a single website font illustration.'
          },
          'Baffled and pessimistic': {
            en: 'The author clearly explains how to fix the error.',
            bn: 'বিভ্রান্ত ও হতাশাবাদী',
            why: 'Closing advice is clear and constructive.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-026',
    title: 'Reading Comprehension · Fiscal Rules and Countercyclical Stabilization',
    difficulty: 'hard',
    passage:
      'To restrain chronic budget deficits, several developing ministries have enacted rigid balanced-budget mandates requiring deficits never to exceed a fixed annual ceiling regardless of economic conditions. While strict fiscal ceilings reassure sovereign bondholders during ordinary expansion years, an inflexible ceiling turns destabilizing when a sharp external recession strikes: tax collections inevitably plunge during downturns, so obeying a fixed nominal deficit limit forces governments to slash public infrastructure and social transfers precisely when private demand is already contracting—deepening unemployment needlessly. Modern fiscal-rule architects increasingly replace rigid nominal caps with cyclically adjusted targets, permitting temporary countercyclical stimulus in recessions in exchange for binding surplus accumulation during boom years.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'Why does the author criticize rigid fixed-ceiling balanced-budget laws?',
        options: [
          'They compel governments to cut spending during recessions, worsening economic downturns.',
          'They forbid bondholders from purchasing government debt during expansion years.',
          'They cause tax revenues to double unexpectedly during external recessions.',
          'They encourage ministries to run endless deficits during economic booms.'
        ],
        correctIndex: 0,
        explanation: 'Fixed nominal caps force spending cuts whenever recession lowers tax revenues, amplifying downturns pro-cyclically.',
        whyItFits: 'Sentence two explains the exact mechanism by which plunging tax collections + rigid caps intensify recessions.',
        optionMeta: {
          'They compel governments to cut spending during recessions, worsening economic downturns.': {
            en: 'Accurately captures the pro-cyclical trap described.',
            bn: 'এগুলো মন্দার সময় সরকারকে ব্যয় কমাতে বাধ্য করে, যা অর্থনৈতিক সংকট আরও বাড়িয়ে দেয়।'
          },
          'They forbid bondholders from purchasing government debt during expansion years.': {
            en: 'Sentence two says strict ceilings actually "reassure sovereign bondholders" in booms.',
            bn: 'এগুলো সমৃদ্ধির বছরে বন্ডধারীদের সরকারি ঋণ কিনতে নিষেধ করে।',
            why: 'Directly contradicted.'
          },
          'They cause tax revenues to double unexpectedly during external recessions.': {
            en: 'Sentence two states "tax collections inevitably plunge during downturns".',
            bn: 'এগুলো বাহ্যিক মন্দার সময় কর রাজস্ব অপ্রত্যাশিতভাবে দ্বিগুণ করে দেয়।',
            why: 'Reversed fact.'
          },
          'They encourage ministries to run endless deficits during economic booms.': {
            en: 'Rigid mandates were enacted specifically to restrain deficits.',
            bn: 'এগুলো অর্থনৈতিক সমৃদ্ধির সময় মন্ত্রণালয়গুলোকে অন্তহীন ঘাটতি চালাতে উৎসাহিত করে।',
            why: 'Contradicts sentence one.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'plunge',
        prompt: 'In sentence two, "plunge" most nearly means:',
        options: ['drop sharply', 'stabilize', 'diversify', 'surge'],
        correctIndex: 0,
        explanation: '"Plunge" means to fall suddenly and steeply.',
        whyItFits: 'During sharp recessions, business activity shrinks and tax receipts drop abruptly.',
        optionMeta: {
          'drop sharply': {
            en: 'fall steeply and suddenly',
            bn: 'হঠাৎ ব্যাপকভাবে কমে যাওয়া'
          },
          stabilize: {
            en: 'hold steady without swings',
            bn: 'স্থিতিশীল হওয়া',
            why: 'Opposite of steep drop.'
          },
          diversify: {
            en: 'spread across varied sources',
            bn: 'বৈচিত্র্যময় হওয়া',
            why: 'Unrelated to revenue drops.'
          },
          surge: {
            en: 'rise rapidly',
            bn: 'দ্রুত বৃদ্ধি পাওয়া',
            why: 'Direct antonym of plunge.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'How do cyclically adjusted fiscal rules preserve long-term debt discipline while protecting recessions?',
        options: [
          'They require saving surpluses in boom periods to offset temporary stimulus during downturns.',
          'They suspend all public infrastructure construction permanently.',
          'They abolish sovereign bond markets during expansion years.',
          'They prevent governments from collecting taxes during booms.'
        ],
        correctIndex: 0,
        explanation: 'Sentence three describes trading temporary stimulus in recessions for binding surplus accumulation during boom years.',
        whyItFits: 'Boom-year surpluses keep multi-year debt credible while allowing downturn cushioning.',
        optionMeta: {
          'They require saving surpluses in boom periods to offset temporary stimulus during downturns.': {
            en: 'Accurate summary of the closing sentence.',
            bn: 'মন্দার সময় সাময়িক প্রণোদনার ভারসাম্য রাখতে সমৃদ্ধির সময়ে উদ্বৃত্ত সঞ্চয় বাধ্যতামূলক করে।'
          },
          'They suspend all public infrastructure construction permanently.': {
            en: 'Cutting infrastructure during recessions was the flaw they avoid.',
            bn: 'এগুলো স্থায়ীভাবে সব অবকাঠামো নির্মাণ বন্ধ করে দেয়।',
            why: 'Reversed.'
          },
          'They abolish sovereign bond markets during expansion years.': {
            en: 'Bondholder confidence remains an objective of sound fiscal rules.',
            bn: 'এগুলো সমৃদ্ধির বছরে সার্বভৌম বন্ড বাজার বিলুপ্ত করে।',
            why: 'Absent from text.'
          },
          'They prevent governments from collecting taxes during booms.': {
            en: 'Surplus accumulation depends on strong boom revenues.',
            bn: 'এগুলো সমৃদ্ধির সময় সরকারকে কর সংগ্রহে বাধা দেয়।',
            why: 'Illogical inversion.'
          }
        }
      },
      {
        order: 4,
        skill: 'unsupported_statement',
        prompt: 'Which statement is NOT supported by the passage?',
        options: [
          'Private demand weakens alongside falling tax revenues in sharp recessions.',
          'Cutting social transfers during a downturn can aggravate unemployment.',
          'Strict deficit caps comfort bond investors during normal growth years.',
          'Cyclically adjusted rules allow unlimited permanent borrowing even during economic booms.'
        ],
        correctIndex: 3,
        explanation: 'Sentence three explicitly requires "binding surplus accumulation during boom years", ruling out unlimited boom borrowing.',
        whyItFits: 'The trade-off demands surpluses in good times rather than permanent borrowing.',
        optionMeta: {
          'Cyclically adjusted rules allow unlimited permanent borrowing even during economic booms.': {
            en: 'Contradicts "binding surplus accumulation during boom years".',
            bn: 'চক্রাকারভাবে সমন্বিত নিয়ম অর্থনৈতিক সমৃদ্ধির সময়েও সীমাহীন স্থায়ী ঋণ নেওয়ার অনুমতি দেয়।'
          },
          'Private demand weakens alongside falling tax revenues in sharp recessions.': {
            en: 'Explicitly supported in sentence two.',
            bn: 'তীব্র মন্দায় কর রাজস্ব কমার পাশাপাশি বেসরকারি চাহিদাও দুর্বল হয়।',
            why: 'Directly stated in sentence two.'
          },
          'Cutting social transfers during a downturn can aggravate unemployment.': {
            en: 'Supported by "deepening unemployment needlessly".',
            bn: 'মন্দার সময় সামাজিক ভাতা কমালে বেকারত্ব আরও তীব্র হতে পারে।',
            why: 'Directly linked in sentence two.'
          },
          'Strict deficit caps comfort bond investors during normal growth years.': {
            en: 'Supported by "reassure sovereign bondholders during ordinary expansion years".',
            bn: 'স্বাভাবিক প্রবৃদ্ধির বছরে কঠোর ঘাটতি সীমা বন্ড বিনিয়োগকারীদের আশ্বস্ত করে।',
            why: 'Explicitly stated in sentence two.'
          }
        }
      }
    ]
  }
];

function materializeRCPart2(defs: RCPassageDef[]): CuratedMCQItem[] {
  const out: CuratedMCQItem[] = [];
  for (const p of defs) {
    for (const q of p.questions) {
      out.push({
        id: `${p.id}-q${q.order}`,
        difficulty: p.difficulty,
        targetWord: q.targetWord,
        passageGroupId: p.id,
        passageOrder: q.order,
        passageTitle: p.title,
        passageText: p.passage,
        questionFormat: 'reading_comprehension',
        prompt: `Question (${q.order}) of ${p.questions.length} — ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        partOfSpeech: 'Reading Comprehension',
        whyItFits: q.whyItFits,
        optionMeta: q.optionMeta,
      });
    }
  }
  return out;
}

export const GENERATED_READING_COMP_PART_2: CuratedMCQItem[] = materializeRCPart2(PASSAGES_PART_2);
