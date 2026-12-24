import type { CuratedMCQItem } from './enrichmentData';
import { GENERATED_READING_COMP_PART_2 } from './generatedReadingCompPart2';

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

const PASSAGES_PART_1: RCPassageDef[] = [
  {
    id: 'rc-iba-001',
    title: 'Reading Comprehension · Transmission Lags in Monetary Policy',
    difficulty: 'medium',
    passage:
      'When a central bank raises its policy interest rate to curb inflation, the desired slowdown in consumer prices rarely appears overnight. Economists describe this delay as the monetary transmission lag, which typically spans four to eight quarters. Commercial banks first adjust interbank borrowing costs, yet corporate loan contracts repriced annually and households locked into fixed-rate mortgages respond far more gradually. Furthermore, fiscal subsidies or imported commodity shocks can temporarily blunt tighter credit conditions, misleading impatient observers into declaring monetary tightening ineffective prematurely. Disciplined policymakers therefore calibrate rate paths against forward-looking expectations rather than yesterday’s headline index.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the primary idea of the passage?',
        options: [
          'Monetary policy rate hikes always fail when commodity prices rise.',
          'Policy rate adjustments take considerable time to influence consumer inflation.',
          'Commercial banks refuse to follow central bank interest rate directives.',
          'Central banks should rely exclusively on yesterday’s price index.'
        ],
        correctIndex: 1,
        explanation: 'The passage explains why monetary tightening affects inflation gradually due to transmission lags and institutional frictions.',
        whyItFits: 'The passage centers on why interest-rate changes take four to eight quarters to ripple through loans, mortgages, and prices.',
        optionMeta: {
          'Policy rate adjustments take considerable time to influence consumer inflation.': {
            en: 'Accurately summarizes the central focus on delayed monetary transmission.',
            bn: 'নীতি সুদহারের পরিবর্তন ভোক্তা মূল্যস্ফীতিতে প্রভাব ফেলতে উল্লেখযোগ্য সময় নেয়।'
          },
          'Monetary policy rate hikes always fail when commodity prices rise.': {
            en: 'Overstates a temporary blunting effect as total permanent failure.',
            bn: 'পণ্যমূল্য বাড়লে সুদহার বৃদ্ধি সবসময় ব্যর্থ হয়।',
            why: 'The passage states shocks only temporarily blunt tighter credit, not that hikes always fail.'
          },
          'Commercial banks refuse to follow central bank interest rate directives.': {
            en: 'Contradicts the text, which notes commercial banks adjust interbank costs first.',
            bn: 'বাণিজ্যিক ব্যাংকগুলো কেন্দ্রীয় ব্যাংকের নির্দেশ মানতে অস্বীকার করে।',
            why: 'Banks do adjust interbank rates quickly; the delay lies in annual loan contracts and fixed mortgages.'
          },
          'Central banks should rely exclusively on yesterday’s price index.': {
            en: 'Directly reverses the concluding recommendation.',
            bn: 'কেন্দ্রীয় ব্যাংকের কেবল গতকালের মূল্যসূচকের ওপর নির্ভর করা উচিত।',
            why: 'The final sentence urges calibrating against forward-looking expectations rather than past data.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'blunt',
        prompt: 'In the context of the passage, the word "blunt" most nearly means:',
        options: ['sharpen', 'weaken', 'accelerate', 'legalize'],
        correctIndex: 1,
        explanation: 'Here "blunt" means to reduce the force or effectiveness of tighter credit conditions.',
        whyItFits: 'Fiscal subsidies and import shocks soften or weaken the immediate impact of tighter credit.',
        optionMeta: {
          weaken: {
            en: 'reduce the intensity or effectiveness of',
            bn: 'দুর্বল বা ভোঁতা করা'
          },
          sharpen: {
            en: 'make more acute or intense',
            bn: 'তীক্ষ্ণ করা',
            why: 'Sharpen is the opposite of dulling or weakening an impact.'
          },
          accelerate: {
            en: 'speed up or hasten',
            bn: 'ত্বরান্বিত করা',
            why: 'The passage notes shocks delay and offset tightening rather than speeding it up.'
          },
          legalize: {
            en: 'make lawful by statute',
            bn: 'বৈধ করা',
            why: 'Legalization has no relevance to economic shock transmission.'
          }
        }
      },
      {
        order: 3,
        skill: 'inference',
        prompt: 'What can be inferred about critics who judge a rate hike to be ineffective after two months?',
        options: [
          'They overlook multi-quarter contractual and structural lags.',
          'They prefer higher fiscal subsidies over monetary policy.',
          'They have access to superior corporate mortgage data.',
          'They expect commercial banks to abolish fixed-rate loans.'
        ],
        correctIndex: 0,
        explanation: 'Because transmission spans 4–8 quarters, judging a policy after two months ignores built-in lags.',
        whyItFits: 'The text warns that impatient observers declare tightening ineffective prematurely because they miss structural delays.',
        optionMeta: {
          'They overlook multi-quarter contractual and structural lags.': {
            en: 'Valid inference directly grounded in the 4–8 quarter lag explanation.',
            bn: 'তারা একাধিক প্রান্তিকের চুক্তিগত ও কাঠামোগত বিলম্বকে উপেক্ষা করেন।'
          },
          'They prefer higher fiscal subsidies over monetary policy.': {
            en: 'Unsupported assumption about observers’ policy preferences.',
            bn: 'তারা আর্থিক নীতির চেয়ে রাজস্ব ভর্তুকি পছন্দ করেন।',
            why: 'Fiscal subsidies are mentioned only as an interfering factor, not a preference of observers.'
          },
          'They have access to superior corporate mortgage data.': {
            en: 'Contradicted by their premature misjudgment.',
            bn: 'তাদের কাছে কর্পোরেট বন্ধকের উন্নততর তথ্য রয়েছে।',
            why: 'Nothing suggests they hold better data; rather, they misread short-term outcomes.'
          },
          'They expect commercial banks to abolish fixed-rate loans.': {
            en: 'Extreme claim absent from the passage.',
            bn: 'তারা আশা করেন ব্যাংকগুলো স্থির সুদের ঋণ বাতিল করবে।',
            why: 'Fixed-rate mortgages explain lag behavior, not a policy demand to abolish them.'
          }
        }
      },
      {
        order: 4,
        skill: 'tone_attitude',
        prompt: 'Which best describes the author’s tone toward monetary policymaking?',
        options: [
          'Cautious and analytical',
          'Sarcastic and dismissive',
          'Panic-stricken and urgent',
          'Nostalgic and sentimental'
        ],
        correctIndex: 0,
        explanation: 'The author calmly explains mechanisms, warns against impatience, and advocates disciplined foresight.',
        whyItFits: 'Measured vocabulary like "disciplined", "calibrate", and "span four to eight quarters" reflects an analytical, cautious tone.',
        optionMeta: {
          'Cautious and analytical': {
            en: 'Objective, reasoned, and measured in evaluating policy mechanisms.',
            bn: 'সতর্ক ও বিশ্লেষণাত্মক'
          },
          'Sarcastic and dismissive': {
            en: 'Mocking or contemptuous.',
            bn: 'বিদ্রূপাত্মক ও তাচ্ছিল্যপূর্ণ',
            why: 'The passage uses neutral academic prose without mockery.'
          },
          'Panic-stricken and urgent': {
            en: 'Alarmist and frantic.',
            bn: 'আতঙ্কিত ও জরুরি',
            why: 'The text counsels patience rather than panic.'
          },
          'Nostalgic and sentimental': {
            en: 'Longing affectionately for the past.',
            bn: 'স্মৃতিকাতর ও আবেগপ্রবণ',
            why: 'Economics transmission mechanisms are treated objectively, not sentimentally.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-002',
    title: 'Reading Comprehension · Non-Performing Loans & Credit Culture',
    difficulty: 'hard',
    passage:
      'Persistent non-performing loans rarely stem from macroeconomic downturns alone; more often, they reflect weak governance inside lending institutions. When credit appraisal is subordinated to personal patronage, collateral valuations are inflated and cash-flow projections go unverified. Subsequent debt rescheduling disguised as routine restructuring merely defers loss recognition, eroding bank capital silently while crowding out creditworthy small manufacturers. Genuine balance-sheet repair therefore requires transparent asset classification, independent board risk committees, and swift legal enforcement of recovery decrees rather than cosmetic accounting forbearance.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'Which statement best captures the author’s central argument?',
        options: [
          'Macroeconomic downturns are the sole cause of bad bank loans.',
          'Resolving bad loans demands governance and legal accountability rather than accounting deferrals.',
          'Small manufacturers create more bad loans than large corporate borrowers.',
          'Debt rescheduling permanently eliminates capital shortfalls in commercial banks.'
        ],
        correctIndex: 1,
        explanation: 'The author argues that NPLs stem from governance failures and must be solved through transparency and legal recovery, not cosmetic rescheduling.',
        whyItFits: 'The passage contrasts weak governance and accounting forbearance with real repair via transparent classification and legal enforcement.',
        optionMeta: {
          'Resolving bad loans demands governance and legal accountability rather than accounting deferrals.': {
            en: 'Captures the core thesis contrasting real reform with cosmetic forbearance.',
            bn: 'খেলাপি ঋণ নিরসনে কাগুজে স্থগিতাদেশের বদলে সুশাসন ও আইনি জবাবদিহি প্রয়োজন।'
          },
          'Macroeconomic downturns are the sole cause of bad bank loans.': {
            en: 'Directly contradicted by the opening sentence.',
            bn: 'সামষ্টিক অর্থনৈতিক মন্দাই খারাপ ঋণের একমাত্র কারণ।',
            why: 'The first sentence states NPLs "rarely stem from macroeconomic downturns alone".'
          },
          'Small manufacturers create more bad loans than large corporate borrowers.': {
            en: 'Inverts the relationship described in the passage.',
            bn: 'ক্ষুদ্র উৎপাদনকারীরা বড় ঋণগ্রহীতাদের চেয়ে বেশি খেলাপি ঋণ তৈরি করে।',
            why: 'Small manufacturers are described as creditworthy victims crowded out by bad loans.'
          },
          'Debt rescheduling permanently eliminates capital shortfalls in commercial banks.': {
            en: 'Contradicts the claim that rescheduling only defers loss recognition.',
            bn: 'ঋণ পুনঃতফসিলীকরণ স্থায়ীভাবে মূলধন ঘাটতি দূর করে।',
            why: 'The text explicitly says rescheduling "merely defers loss recognition, eroding bank capital silently".'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'forbearance',
        prompt: 'As used in the final sentence, "forbearance" most closely refers to:',
        options: [
          'strict immediate foreclosure',
          'lenient delay in enforcing repayment rules',
          'external auditing of branch expenses',
          'public equity issuance'
        ],
        correctIndex: 1,
        explanation: 'Regulatory or accounting forbearance refers to holding back from enforcing strict rules or recognizing losses.',
        whyItFits: 'Paired with "cosmetic accounting", forbearance denotes leniently postponing loss recognition and recovery.',
        optionMeta: {
          'lenient delay in enforcing repayment rules': {
            en: 'Refraining from strict enforcement or delaying loss recognition.',
            bn: 'ঋণ আদায়ে নমনীয়তা বা বিলম্ব প্রদর্শন'
          },
          'strict immediate foreclosure': {
            en: 'Rapid seizure of pledged collateral.',
            bn: 'তাৎক্ষণিক কঠোর সম্পদ বাজেয়াপ্তকরণ',
            why: 'Foreclosure is an aggressive enforcement step, opposite to forbearance.'
          },
          'external auditing of branch expenses': {
            en: 'Independent inspection of operating budgets.',
            bn: 'শাখা ব্যয়ের বাহ্যিক নিরীক্ষা',
            why: 'Auditing branch expenses is unrelated to deferring loan losses.'
          },
          'public equity issuance': {
            en: 'Selling shares to public investors.',
            bn: 'জনসাধারণের কাছে শেয়ার ইস্যু',
            why: 'Equity issuance raises capital, whereas cosmetic forbearance hides capital erosion.'
          }
        }
      },
      {
        order: 3,
        skill: 'unsupported_statement',
        prompt: 'Which of the following is NOT supported by the passage?',
        options: [
          'Personal patronage can distort credit risk assessments.',
          'Hidden loan losses can reduce financing available to small producers.',
          'Cosmetic restructuring openly reveals true capital strength.',
          'Inflated collateral values often accompany weak credit appraisal.'
        ],
        correctIndex: 2,
        explanation: 'Cosmetic restructuring conceals rather than reveals true capital weakness.',
        whyItFits: 'The passage states disguised restructuring erodes bank capital silently, contradicting any claim that it openly reveals strength.',
        optionMeta: {
          'Cosmetic restructuring openly reveals true capital strength.': {
            en: 'False statement directly opposed to the text.',
            bn: 'লোকদেখানো পুনর্গঠন প্রকৃত মূলধন শক্তি প্রকাশ করে।'
          },
          'Personal patronage can distort credit risk assessments.': {
            en: 'Explicitly stated in sentence two.',
            bn: 'ব্যক্তিগত আনুকূল্য ঋণ ঝুঁকি মূল্যায়নকে বিকৃত করতে পারে।',
            why: 'Sentence two directly links patronage to inflated collateral and unverified projections.'
          },
          'Hidden loan losses can reduce financing available to small producers.': {
            en: 'Supported by "crowding out creditworthy small manufacturers".',
            bn: 'লুকানো ঋণ ক্ষতি ক্ষুদ্র উৎপাদকদের অর্থায়ন কমিয়ে দিতে পারে।',
            why: 'This is directly stated in sentence three.'
          },
          'Inflated collateral values often accompany weak credit appraisal.': {
            en: 'Explicitly supported by sentence two.',
            bn: 'দুর্বল ঋণ মূল্যায়নের সাথে প্রায়ই স্ফীত জামানত মূল্য যুক্ত থাকে।',
            why: 'Sentence two confirms inflated valuations occur when appraisal is subordinated.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'According to the passage, what happens when loan loss recognition is repeatedly postponed?',
        options: [
          'Creditworthy small firms face tighter access to capital.',
          'Independent risk committees automatically dissolve.',
          'Macroeconomic downturns cease to affect borrowers.',
          'Collateral valuations become more accurate over time.'
        ],
        correctIndex: 0,
        explanation: 'Postponing loss recognition erodes capital silently and crowds out productive small manufacturers.',
        whyItFits: 'Sentence three explicitly connects deferred loss recognition to crowding out creditworthy small manufacturers.',
        optionMeta: {
          'Creditworthy small firms face tighter access to capital.': {
            en: 'Directly follows from "crowding out creditworthy small manufacturers".',
            bn: 'যোগ্য ক্ষুদ্র প্রতিষ্ঠানগুলো পুঁজি প্রাপ্তিতে সংকটের মুখে পড়ে।'
          },
          'Independent risk committees automatically dissolve.': {
            en: 'Unsupported causal link.',
            bn: 'স্বাধীন ঝুঁকি কমিটি স্বয়ংক্রিয়ভাবে ভেঙে যায়।',
            why: 'The text recommends creating independent committees, not that they dissolve.'
          },
          'Macroeconomic downturns cease to affect borrowers.': {
            en: 'Illogical claim absent from the text.',
            bn: 'সামষ্টিক মন্দা আর ঋণগ্রহীতাদের প্রভাবিত করে না।',
            why: 'Macroeconomic cycles remain relevant throughout.'
          },
          'Collateral valuations become more accurate over time.': {
            en: 'Contradicts the pattern of ongoing distortion.',
            bn: 'সময়ের সাথে জামানত মূল্যায়ন আরও নির্ভুল হয়।',
            why: 'Delaying recognition hides inaccuracy rather than correcting it.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-003',
    title: 'Reading Comprehension · Algorithmic Credit Scoring',
    difficulty: 'medium',
    passage:
      'Digital lenders increasingly deploy machine-learning algorithms to evaluate thin-file applicants who lack conventional collateral or formal pay stubs. By analyzing mobile payment velocity, utility bill timeliness, and merchant transaction histories, automated models can approve microloans within minutes rather than weeks. Yet convenience introduces subtle risks: algorithms trained on biased historical records can inadvertently penalize rural regions or seasonal workers whose cash inflows arrive irregularly rather than monthly. Responsible financial inclusion therefore demands periodic model audits alongside human appeals channels.',
    questions: [
      {
        order: 1,
        skill: 'authors_purpose',
        prompt: 'Why did the author write this passage?',
        options: [
          'To outlaw automated credit models in commercial banking',
          'To highlight both the inclusion benefits and fairness risks of algorithmic lending',
          'To instruct software engineers on coding payment databases',
          'To prove that utility bills are unreliable indicators of income'
        ],
        correctIndex: 1,
        explanation: 'The passage balances the speed and inclusion gains of ML scoring against bias risks requiring audits and human appeals.',
        whyItFits: 'First two sentences explain inclusion gains; the next two note fairness pitfalls and recommend safeguards.',
        optionMeta: {
          'To highlight both the inclusion benefits and fairness risks of algorithmic lending': {
            en: 'Accurately reflects the balanced pros-and-risks structure.',
            bn: 'অ্যালগরিদমিক ঋণের অন্তর্ভুক্তিমূলক সুবিধা ও ন্যায্যতা-সংক্রান্ত ঝুঁকি উভয়ই তুলে ধরা'
          },
          'To outlaw automated credit models in commercial banking': {
            en: 'Too extreme; the author advocates audits, not a ban.',
            bn: 'বাণিজ্যিক ব্যাংকিংয়ে স্বয়ংক্রিয় ক্রেডিট মডেল নিষিদ্ধ করা',
            why: 'The author supports responsible inclusion through model audits and human appeals.'
          },
          'To instruct software engineers on coding payment databases': {
            en: 'No technical coding instructions appear.',
            bn: 'সফটওয়্যার প্রকৌশলীদের পেমেন্ট ডেটাবেস কোডিং শেখানো',
            why: 'The passage discusses policy and inclusion outcomes, not programming.'
          },
          'To prove that utility bills are unreliable indicators of income': {
            en: 'Utility bill timeliness is cited positively for thin-file underwriting.',
            bn: 'উপযোগিতা বিল আয়ের অবিশ্বস্ত সূচক তা প্রমাণ করা',
            why: 'The text views alternative data as enabling fast approvals for thin-file borrowers.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'Who might be unfairly penalized by poorly audited credit algorithms?',
        options: [
          'Salaried urban executives with long bank histories',
          'Seasonal earners with irregular cash-flow patterns',
          'Government bondholders seeking corporate credit',
          'Software vendors building payment apps'
        ],
        correctIndex: 1,
        explanation: 'Sentence three explicitly mentions rural regions and seasonal workers with irregular cash inflows.',
        whyItFits: 'Biased historical models expect uniform monthly paychecks and may misclassify seasonal incomes as high risk.',
        optionMeta: {
          'Seasonal earners with irregular cash-flow patterns': {
            en: 'Directly identified in sentence three.',
            bn: 'অনিয়মিত নগদ প্রবাহসম্পন্ন মৌসুমি উপার্জনকারীরা'
          },
          'Salaried urban executives with long bank histories': {
            en: 'Traditional monthly earners fit historical model bias.',
            bn: 'দীর্ঘ ব্যাংক ইতিহাসসম্পন্ন বেতনভুক্ত শহুরে নির্বাহীরা',
            why: 'Monthly salaried urban profiles are advantaged, not penalized, by legacy data.'
          },
          'Government bondholders seeking corporate credit': {
            en: 'Not mentioned in the passage.',
            bn: 'কর্পোরেট ঋণপ্রত্যাশী সরকারি বন্ডধারীরা',
            why: 'The text focuses on thin-file individuals and microloan applicants.'
          },
          'Software vendors building payment apps': {
            en: 'Not identified as affected borrowers.',
            bn: 'পেমেন্ট অ্যাপ নির্মাতা সফটওয়্যার বিক্রেতারা',
            why: 'Vendors are not the disadvantaged borrower group discussed.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'inadvertently',
        prompt: 'The word "inadvertently" in sentence three is closest in meaning to:',
        options: ['deliberately', 'unintentionally', 'legally', 'permanently'],
        correctIndex: 1,
        explanation: '"Inadvertently" means accidentally or without conscious intention.',
        whyItFits: 'Models replicate historical bias unintentionally unless specifically audited against skewed training records.',
        optionMeta: {
          unintentionally: {
            en: 'without intending or realizing it',
            bn: 'অনিচ্ছাকৃতভাবে বা অজান্তেই'
          },
          deliberately: {
            en: 'on purpose and consciously',
            bn: 'ইচ্ছাকৃতভাবে',
            why: 'Deliberately is the exact opposite of inadvertently.'
          },
          legally: {
            en: 'in accordance with the law',
            bn: 'আইনগতভাবে',
            why: 'Legally concerns compliance rather than accidental intent.'
          },
          permanently: {
            en: 'for all future time',
            bn: 'স্থায়ীভাবে',
            why: 'Audits can correct the issue, and the word describes intent rather than duration.'
          }
        }
      },
      {
        order: 4,
        skill: 'best_title',
        prompt: 'Which title would be most appropriate for this passage?',
        options: [
          'The End of Paper Utility Bills',
          'Balancing Speed and Fairness in Algorithmic Lending',
          'Why Rural Workers Reject Mobile Payments',
          'Manual Paperwork in Twentieth-Century Banking'
        ],
        correctIndex: 1,
        explanation: 'The title captures both the rapid credit approval benefit and the need for fairness safeguards.',
        whyItFits: 'Every paragraph element feeds into balancing fast thin-file lending with unbiased oversight.',
        optionMeta: {
          'Balancing Speed and Fairness in Algorithmic Lending': {
            en: 'Comprehensive title matching both halves of the passage.',
            bn: 'অ্যালগরিদমিক ঋণে গতি ও ন্যায্যতার ভারসাম্য'
          },
          'The End of Paper Utility Bills': {
            en: 'Focuses on a minor detail out of context.',
            bn: 'কাগজের উপযোগিতা বিলের সমাপ্তি',
            why: 'Utility bills are only mentioned as one alternative data input.'
          },
          'Why Rural Workers Reject Mobile Payments': {
            en: 'Distorts the passage’s facts.',
            bn: 'গ্রামীণ শ্রমিকরা কেন মোবাইল পেমেন্ট প্রত্যাখ্যান করে',
            why: 'Rural workers are described as potentially misjudged by models, not rejecting payments.'
          },
          'Manual Paperwork in Twentieth-Century Banking': {
            en: 'Irrelevant historical focus.',
            bn: 'বিংশ শতাব্দীর ব্যাংকিংয়ে কায়িক কাগজপত্র',
            why: 'The passage addresses contemporary machine-learning credit models.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-004',
    title: 'Reading Comprehension · Export Concentration Risk',
    difficulty: 'easy',
    passage:
      'For decades, a heavy reliance on ready-made apparel fueled rapid export growth and job creation in several developing economies. However, concentrating over eighty percent of merchandise earnings in a single sector leaves external balances exposed whenever global fashion demand cools or freight corridors face disruption. Expanding light engineering, agro-processing, and digital services demands targeted skill training, predictable customs clearance, and reliable power supply. Though diversification takes years to mature, economies that cultivate multiple export engines weather global downturns with noticeably steadier foreign exchange reserves.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the main point of the passage?',
        options: [
          'Apparel manufacturing has stopped creating jobs in developing nations.',
          'Diversifying into varied export sectors strengthens economic resilience against shocks.',
          'Digital services should completely replace light engineering exports.',
          'Customs delays have no effect on agro-processing competitiveness.'
        ],
        correctIndex: 1,
        explanation: 'While apparel drove past growth, cultivating diverse export sectors stabilizes foreign reserves during global downturns.',
        whyItFits: 'The passage weighs single-sector vulnerability against the long-term stability gained from diversified exports.',
        optionMeta: {
          'Diversifying into varied export sectors strengthens economic resilience against shocks.': {
            en: 'Captures the overarching recommendation and benefit.',
            bn: 'রপ্তানি খাতে বৈচিত্র্য আনলে বৈশ্বিক ধাক্কার বিপরীতে অর্থনৈতিক স্থিতিশীলতা বাড়ে।'
          },
          'Apparel manufacturing has stopped creating jobs in developing nations.': {
            en: 'Unfounded claim; past success is acknowledged.',
            bn: 'তৈরি পোশাক খাত উন্নয়নশীল দেশে কর্মসংস্থান সৃষ্টি বন্ধ করেছে।',
            why: 'The text notes apparel fueled growth and jobs without saying it stopped completely.'
          },
          'Digital services should completely replace light engineering exports.': {
            en: 'Both are recommended together, not one replacing the other.',
            bn: 'ডিজিটাল সেবাকে সম্পূর্ণভাবে লাইট ইঞ্জিনিয়ারিংয়ের স্থলাভিষিক্ত হতে হবে।',
            why: 'The author groups light engineering, agro-processing, and digital services together.'
          },
          'Customs delays have no effect on agro-processing competitiveness.': {
            en: 'Contradicts the explicit need for predictable customs clearance.',
            bn: 'কাস্টমস বিলম্ব কৃষি-প্রক্রিয়াজাতকরণের ওপর কোনো প্রভাব ফেলে না।',
            why: 'Predictable customs clearance is listed as an essential enabler.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'Which factor is listed as a prerequisite for scaling non-traditional exports?',
        options: [
          'Predictable customs clearance',
          'Higher import tariffs on machinery',
          'Fixed exchange rate pegs',
          'Eliminating vocational training'
        ],
        correctIndex: 0,
        explanation: 'Sentence three cites targeted skill training, predictable customs clearance, and reliable power supply.',
        whyItFits: 'Predictable customs clearance is explicitly named in the third sentence.',
        optionMeta: {
          'Predictable customs clearance': {
            en: 'Directly stated in sentence three.',
            bn: 'অনুমানযোগ্য ও নিয়মিত কাস্টমস ছাড়পত্র'
          },
          'Higher import tariffs on machinery': {
            en: 'Not mentioned in the passage.',
            bn: 'যন্ত্রপাতির ওপর উচ্চ আমদানি শুল্ক',
            why: 'Tariffs are not discussed anywhere in the text.'
          },
          'Fixed exchange rate pegs': {
            en: 'Not discussed in the text.',
            bn: 'স্থির বিনিময় হার ব্যবস্থা',
            why: 'Foreign exchange reserves are mentioned as an outcome, not fixed pegs.'
          },
          'Eliminating vocational training': {
            en: 'Opposes the stated need for targeted skill training.',
            bn: 'কারিগরি প্রশিক্ষণ বাতিল করা',
            why: 'The text specifically calls for targeted skill training.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'weather',
        prompt: 'In the final sentence, the verb "weather" most nearly means:',
        options: ['predict', 'withstand', 'ignore', 'provoke'],
        correctIndex: 1,
        explanation: '"To weather a downturn" idiomatically means to survive or withstand difficult conditions intact.',
        whyItFits: 'Diversified economies withstand global economic downturns with steadier reserves.',
        optionMeta: {
          withstand: {
            en: 'endure or come safely through difficulty',
            bn: 'মোকাবিলা করে টিকে থাকা'
          },
          predict: {
            en: 'forecast in advance',
            bn: 'পূর্বাভাস দেওয়া',
            why: 'Economies endure downturns rather than merely forecasting them here.'
          },
          ignore: {
            en: 'pay no attention to',
            bn: 'উপেক্ষা করা',
            why: 'Withstanding a shock implies resilience, not obliviousness.'
          },
          provoke: {
            en: 'trigger or incite',
            bn: 'উস্কে দেওয়া',
            why: 'Diversification cushions against downturns rather than causing them.'
          }
        }
      },
      {
        order: 4,
        skill: 'inference',
        prompt: 'What does the author imply about the timeline of export diversification?',
        options: [
          'It yields immediate reserve surpluses within a month.',
          'It requires patient long-term investment rather than quick fixes.',
          'It can only begin after apparel exports fall to zero.',
          'It succeeds without upgrades to national power infrastructure.'
        ],
        correctIndex: 1,
        explanation: 'The final sentence explicitly notes "diversification takes years to mature".',
        whyItFits: 'Recognizing that diversification takes years implies sustained patience and structural investment.',
        optionMeta: {
          'It requires patient long-term investment rather than quick fixes.': {
            en: 'Directly follows from "takes years to mature" and infrastructure needs.',
            bn: 'এতে তাৎক্ষণিক সমাধানের বদলে ধৈর্যশীল দীর্ঘমেয়াদী বিনিয়োগ প্রয়োজন।'
          },
          'It yields immediate reserve surpluses within a month.': {
            en: 'Contradicted by "takes years to mature".',
            bn: 'এটি এক মাসের মধ্যেই তাৎক্ষণিক রিজার্ভ উদ্বৃত্ত এনে দেয়।',
            why: 'The passage cautions that maturity takes years.'
          },
          'It can only begin after apparel exports fall to zero.': {
            en: 'Unwarranted extreme claim.',
            bn: 'পোশাক রপ্তানি শূন্যে নেমে আসার পরই কেবল এটি শুরু করা যায়।',
            why: 'Diversification builds new engines alongside existing apparel trade.'
          },
          'It succeeds without upgrades to national power infrastructure.': {
            en: 'Contradicted by the requirement for reliable power supply.',
            bn: 'জাতীয় বিদ্যুৎ অবকাঠামো উন্নয়ন ছাড়াই এটি সফল হয়।',
            why: 'Reliable power supply is explicitly cited as necessary.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-005',
    title: 'Reading Comprehension · The Paradox of Choice in Retail Finance',
    difficulty: 'medium',
    passage:
      'Traditional economic theory assumes that offering consumers an ever-wider menu of savings and insurance plans unambiguously raises welfare. Behavioral economists, however, have documented a phenomenon known as choice overload: when retail savers confront thirty subtly differentiated pension tiers filled with dense fee schedules, many delay enrollment altogether or default into sub-optimal cash accounts. Simplifying options into three transparent benchmark tiers—coupled with clear fee disclosures—consistently lifts participation rates without restricting genuine investor autonomy.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What contrast forms the core of this passage?',
        options: [
          'Classical expectations of more choice versus behavioral evidence of decision paralysis',
          'High inflation versus low central bank reserve ratios',
          'Online brokerage platforms versus brick-and-mortar bank tellers',
          'Corporate pension funds versus municipal infrastructure bonds'
        ],
        correctIndex: 0,
        explanation: 'The passage contrasts traditional theory (more choices help) with behavioral findings (too many complex choices stall decisions).',
        whyItFits: 'Sentence one introduces traditional theory, and sentence two presents behavioral choice overload as the counterpoint.',
        optionMeta: {
          'Classical expectations of more choice versus behavioral evidence of decision paralysis': {
            en: 'Precisely captures the theoretical contrast in the passage.',
            bn: 'অধিক বিকল্প নিয়ে প্রচলিত প্রত্যাশা বনাম সিদ্ধান্তহীনতার আচরণগত প্রমাণ'
          },
          'High inflation versus low central bank reserve ratios': {
            en: 'Unrelated macroeconomic topics.',
            bn: 'উচ্চ মূল্যস্ফীতি বনাম কেন্দ্রীয় ব্যাংকের কম রিজার্ভ অনুপাত',
            why: 'Neither inflation nor reserve ratios are discussed.'
          },
          'Online brokerage platforms versus brick-and-mortar bank tellers': {
            en: 'Delivery channels are not mentioned.',
            bn: 'অনলাইন ব্রোকারেজ বনাম প্রথাগত ব্যাংক শাখা',
            why: 'The text compares plan complexity, not physical vs digital channels.'
          },
          'Corporate pension funds versus municipal infrastructure bonds': {
            en: 'Bonds are absent from the passage.',
            bn: 'কর্পোরেট পেনশন তহবিল বনাম পৌর অবকাঠামো বন্ড',
            why: 'Only retail savings, pension tiers, and insurance plans are cited.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'How do retail savers frequently react when faced with thirty complex pension plans?',
        options: [
          'They hire institutional hedge fund managers.',
          'They postpone enrolling or remain in low-return cash defaults.',
          'They sue financial regulators for excessive fees.',
          'They diversify evenly across all thirty plans.'
        ],
        correctIndex: 1,
        explanation: 'Sentence two explicitly states many delay enrollment altogether or default into sub-optimal cash accounts.',
        whyItFits: 'Complexity triggers procrastination and passive cash defaults.',
        optionMeta: {
          'They postpone enrolling or remain in low-return cash defaults.': {
            en: 'Directly paraphrases sentence two.',
            bn: 'তারা তালিকাভুক্তি বিলম্বিত করে বা অকার্যকর নগদ অ্যাকাউন্টে থেকে যায়।'
          },
          'They hire institutional hedge fund managers.': {
            en: 'Not mentioned in the text.',
            bn: 'তারা প্রাতিষ্ঠানিক হেজ ফান্ড ম্যানেজার নিয়োগ করে।',
            why: 'Retail savers respond with inaction, not hedge fund hiring.'
          },
          'They sue financial regulators for excessive fees.': {
            en: 'Unsupported dramatic claim.',
            bn: 'তারা অতিরিক্ত ফির জন্য নিয়ন্ত্রকদের বিরুদ্ধে মামলা করে।',
            why: 'No litigation is mentioned.'
          },
          'They diversify evenly across all thirty plans.': {
            en: 'Contradicts decision paralysis.',
            bn: 'তারা ত্রিশটি পরিকল্পনাতেই সমানভাবে বিনিয়োগ করে।',
            why: 'Savers avoid choosing rather than spreading funds across all thirty.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'autonomy',
        prompt: 'In the final sentence, "autonomy" most nearly means:',
        options: [
          'dependence on subsidies',
          'freedom of independent choice',
          'compulsory enrollment',
          'accounting complexity'
        ],
        correctIndex: 1,
        explanation: '"Autonomy" refers to the ability of investors to make independent decisions.',
        whyItFits: 'Simplifying choices to three clear tiers preserves meaningful investor freedom of choice.',
        optionMeta: {
          'freedom of independent choice': {
            en: 'self-directed decision-making freedom',
            bn: 'স্বাধীন সিদ্ধান্ত গ্রহণের স্বাধীনতা'
          },
          'dependence on subsidies': {
            en: 'relying on state financial aid',
            bn: 'ভর্তুকির ওপর নির্ভরশীলতা',
            why: 'Autonomy means independence, the opposite of dependence.'
          },
          'compulsory enrollment': {
            en: 'mandatory forced participation',
            bn: 'বাধ্যতামূলক অংশগ্রহণ',
            why: 'Compulsion restricts choice, whereas autonomy preserves it.'
          },
          'accounting complexity': {
            en: 'intricate financial reporting rules',
            bn: 'হিসাবরক্ষণের জটিলতা',
            why: 'Complexity is what the simplified tiers aim to remove.'
          }
        }
      },
      {
        order: 4,
        skill: 'inference',
        prompt: 'What policy recommendation aligns best with the passage?',
        options: [
          'Eliminating all fee disclosures to avoid alarming savers',
          'Presenting a concise set of well-labeled default and comparison options',
          'Forcing savers to complete thirty-page exams before investing',
          'Replacing pension accounts entirely with short-term cash holdings'
        ],
        correctIndex: 1,
        explanation: 'Simplifying choices into transparent benchmark tiers with clear fee disclosures lifts participation.',
        whyItFits: 'Concise, transparent framing eliminates choice overload while aiding informed saving.',
        optionMeta: {
          'Presenting a concise set of well-labeled default and comparison options': {
            en: 'Matches the recommendation of three transparent benchmark tiers.',
            bn: 'সুস্পষ্টভাবে চিহ্নিত সংক্ষিপ্ত বিকল্প ও তুলনার তালিকা উপস্থাপন করা'
          },
          'Eliminating all fee disclosures to avoid alarming savers': {
            en: 'Contradicts "clear fee disclosures".',
            bn: 'সঞ্চয়কারীদের ভয় না দেখাতে ফি সংক্রান্ত সব তথ্য বাদ দেওয়া',
            why: 'The text endorses clear fee disclosures, not hiding fees.'
          },
          'Forcing savers to complete thirty-page exams before investing': {
            en: 'Increases friction rather than simplifying enrollment.',
            bn: 'বিনিয়োগের আগে ৩০ পৃষ্ঠার পরীক্ষা বাধ্যতামূলক করা',
            why: 'Added friction worsens delayed enrollment.'
          },
          'Replacing pension accounts entirely with short-term cash holdings': {
            en: 'Cash accounts are called "sub-optimal" in the text.',
            bn: 'পেনশন অ্যাকাউন্ট সম্পূর্ণভাবে স্বল্পমেয়াদী নগদ জমার মাধ্যমে প্রতিস্থাপন করা',
            why: 'Defaulting into cash is described as a negative outcome of overload.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-006',
    title: 'Reading Comprehension · Urban Microclimates and Tree Canopies',
    difficulty: 'easy',
    passage:
      'Rapidly expanding concrete surfaces and dark asphalt rooftops trap solar radiation throughout densely built cities, creating urban heat islands that stay several degrees warmer than surrounding rural wetlands—especially after sunset. While mechanical air-conditioning cools indoor offices, its exhaust pumps additional waste heat into narrow alleys and strains peak electricity grids. Urban planners increasingly favor restoring continuous roadside tree canopies, permeable pavements, and shaded pocket parks. Besides lowering neighborhood ambient temperatures through evapotranspiration, tree-lined corridors absorb stormwater runoff and modestly curb airborne particulate dust.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'Which sentence best summarizes the passage?',
        options: [
          'Urban greenery offers multi-purpose relief from city heat and storm runoff.',
          'Air-conditioning is the only practical solution to urban heat waves.',
          'Rural wetlands emit more solar heat after sunset than asphalt streets.',
          'Permeable pavements completely replace the need for urban trees.'
        ],
        correctIndex: 0,
        explanation: 'The passage explains urban heat islands and highlights how tree canopies and green design mitigate heat, runoff, and dust.',
        whyItFits: 'Green infrastructure lowers temperatures, absorbs stormwater, and reduces dust while easing grid strain.',
        optionMeta: {
          'Urban greenery offers multi-purpose relief from city heat and storm runoff.': {
            en: 'Accurately captures both the cooling and stormwater/dust co-benefits.',
            bn: 'শহুরে সবুজায়ন তাপমাত্রা ও বৃষ্টির পানি জমার সমস্যায় বহুমুখী উপশম দেয়।'
          },
          'Air-conditioning is the only practical solution to urban heat waves.': {
            en: 'Air-conditioning is noted to add waste heat outdoors and strain grids.',
            bn: 'শহুরে তাপপ্রবাহ মোকাবিলায় শীতাতপ নিয়ন্ত্রণই একমাত্র বাস্তবসম্মত সমাধান।',
            why: 'The text highlights drawbacks of relying strictly on mechanical AC.'
          },
          'Rural wetlands emit more solar heat after sunset than asphalt streets.': {
            en: 'Reverses the comparison in sentence one.',
            bn: 'সূর্যাস্তের পর গ্রামীণ জলাভূমি পিচঢালা রাস্তার চেয়ে বেশি তাপ ছড়ায়।',
            why: 'Cities stay warmer than surrounding rural wetlands, not vice versa.'
          },
          'Permeable pavements completely replace the need for urban trees.': {
            en: 'Both are combined together in planner strategies.',
            bn: 'ভেদ্য ফুটপাথ শহুরে গাছের প্রয়োজনীয়তাকে সম্পূর্ণ দূর করে।',
            why: 'Planners pair canopies, permeable pavements, and pocket parks together.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'What unintended drawback of mechanical air-conditioning does the passage identify?',
        options: [
          'It releases extra heat outdoors and pressures electricity supply.',
          'It stops rainfall from soaking into permeable pavements.',
          'It freezes underground water pipes during summer nights.',
          'It increases concrete production costs for developers.'
        ],
        correctIndex: 0,
        explanation: 'Sentence two explicitly states AC exhaust pumps waste heat into alleys and strains peak electricity grids.',
        whyItFits: 'Both outdoor exhaust heat and peak electrical demand are specifically mentioned.',
        optionMeta: {
          'It releases extra heat outdoors and pressures electricity supply.': {
            en: 'Directly stated in sentence two.',
            bn: 'এটি বাইরে অতিরিক্ত তাপ নির্গত করে এবং বিদ্যুৎ গ্রিডের ওপর চাপ সৃষ্টি করে।'
          },
          'It stops rainfall from soaking into permeable pavements.': {
            en: 'Unmentioned and physically unrelated.',
            bn: 'এটি বৃষ্টির পানিকে ভেদ্য রাস্তায় প্রবেশে বাধা দেয়।',
            why: 'AC has nothing to do with pavement permeability.'
          },
          'It freezes underground water pipes during summer nights.': {
            en: 'Fabricated detail absent from the passage.',
            bn: 'এটি গ্রীষ্মের রাতে ভূগর্ভস্থ পানির পাইপ জমিয়ে দেয়।',
            why: 'No mention of underground pipes appears.'
          },
          'It increases concrete production costs for developers.': {
            en: 'Absent from the passage.',
            bn: 'এটি আবাসন নির্মাতাদের কংক্রিট উৎপাদন ব্যয় বাড়ায়।',
            why: 'Construction material pricing is not discussed.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'curb',
        prompt: 'In the final sentence, "curb" most nearly means:',
        options: ['amplify', 'restrain', 'scatter', 'monitor'],
        correctIndex: 1,
        explanation: '"Curb" means to check, limit, or restrain something undesirable (here, airborne dust).',
        whyItFits: 'Tree canopies modestly reduce or restrain airborne particulate dust.',
        optionMeta: {
          restrain: {
            en: 'hold back or reduce the level of',
            bn: 'নিয়ন্ত্রণ বা হ্রাস করা'
          },
          amplify: {
            en: 'increase or make louder/stronger',
            bn: 'বৃদ্ধি করা',
            why: 'Trees reduce dust rather than amplifying it.'
          },
          scatter: {
            en: 'disperse widely in random directions',
            bn: 'ছড়িয়ে দেওয়া',
            why: 'Canopies trap/reduce dust rather than spreading it.'
          },
          monitor: {
            en: 'observe or measure over time',
            bn: 'পর্যবেক্ষণ করা',
            why: 'Trees physically lower particulate levels rather than acting as sensors.'
          }
        }
      },
      {
        order: 4,
        skill: 'unsupported_statement',
        prompt: 'Which statement is NOT mentioned in the passage?',
        options: [
          'Dark asphalt absorbs daytime solar radiation.',
          'Evapotranspiration helps cool urban neighborhoods.',
          'Municipal governments subsidize rooftop solar panels.',
          'Tree-lined streets help absorb excess storm water.'
        ],
        correctIndex: 2,
        explanation: 'Solar panel subsidies are never mentioned in the passage.',
        whyItFits: 'Solar radiation is discussed only in terms of concrete/asphalt heat trapping, not photovoltaic subsidies.',
        optionMeta: {
          'Municipal governments subsidize rooftop solar panels.': {
            en: 'Absent from the text.',
            bn: 'পৌর কর্তৃপক্ষ ছাদে সৌর প্যানেলে ভর্তুকি দেয়।'
          },
          'Dark asphalt absorbs daytime solar radiation.': {
            en: 'Supported by sentence one.',
            bn: 'গাঢ় অ্যাসফল্ট দিনের সৌর বিকিরণ শোষণ করে।',
            why: 'Sentence one mentions dark asphalt trapping solar radiation.'
          },
          'Evapotranspiration helps cool urban neighborhoods.': {
            en: 'Supported by the final sentence.',
            bn: 'ইভাপোট্রান্সপিরেশন শহরের পাড়া-মহল্লা ঠান্ডা রাখতে সাহায্য করে।',
            why: 'Directly named in the final sentence.'
          },
          'Tree-lined streets help absorb excess storm water.': {
            en: 'Supported by the final sentence.',
            bn: 'বৃক্ষশোভিত সড়ক অতিরিক্ত বৃষ্টির পানি শোষণে সহায়তা করে।',
            why: 'Explicitly noted in the closing sentence.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-007',
    title: 'Reading Comprehension · The Misuse of GDP as Sole Progress Metric',
    difficulty: 'hard',
    passage:
      'Gross Domestic Product remains indispensable for tracking short-term business cycles, tax capacity, and aggregate market output. Yet treating GDP per capita as a comprehensive proxy for national well-being distorts policy priorities in subtle ways. An economy that clears old-growth wetlands to build speculative warehouses records immediate construction value while ignoring long-term flood-mitigation losses; similarly, unpaid caregiving inside households contributes profoundly to human capital yet registers zero in conventional national accounts. Consequently, modern statistical agencies increasingly supplement headline output figures with environmental natural-capital ledgers and multidimensional health-and-education indices.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What is the author’s central claim about GDP?',
        options: [
          'GDP should be abolished by national statistical offices immediately.',
          'GDP is useful for economic output tracking but inadequate alone for measuring holistic welfare.',
          'Unpaid household caregiving reduces a nation’s long-term tax capacity.',
          'Clearing wetlands has zero measurable impact on construction output.'
        ],
        correctIndex: 1,
        explanation: 'The author calls GDP "indispensable" for market tracking yet incomplete for overall welfare, motivating supplemental metrics.',
        whyItFits: 'The passage neither discards GDP nor idolizes it—instead arguing for complementary natural-capital and social indices.',
        optionMeta: {
          'GDP is useful for economic output tracking but inadequate alone for measuring holistic welfare.': {
            en: 'Faithfully captures the balanced critique and policy conclusion.',
            bn: 'জিডিপি বাজার উৎপাদন পরিমাপে দরকারি হলেও সামগ্রিক কল্যাণ মাপার জন্য এককভাবে যথেষ্ট নয়।'
          },
          'GDP should be abolished by national statistical offices immediately.': {
            en: 'Contradicts "GDP remains indispensable".',
            bn: 'জাতীয় পরিসংখ্যান সংস্থাগুলোর উচিত অবিলম্বে জিডিপি বাতিল করা।',
            why: 'The text advocates supplementing GDP, not abolishing it.'
          },
          'Unpaid household caregiving reduces a nation’s long-term tax capacity.': {
            en: 'Misreads sentence three.',
            bn: 'অবৈতনিক পারিবারিক সেবা দীর্ঘমেয়াদী কর সক্ষমতা কমিয়ে দেয়।',
            why: 'Caregiving contributes profoundly to human capital; it is simply omitted from output accounts.'
          },
          'Clearing wetlands has zero measurable impact on construction output.': {
            en: 'Contradicts the example noting immediate construction value.',
            bn: 'জলাভূমি ভরাট করলে নির্মাণ খাতের উৎপাদনে কোনো প্রভাব পড়ে না।',
            why: 'Warehouse building boosts short-term construction GDP while omitting ecological losses.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'Why does the author cite the example of clearing wetlands to build warehouses?',
        options: [
          'To show how GDP can rise while unrecorded ecological risks worsen',
          'To advocate faster deregulation of commercial real estate',
          'To prove that flood damage cannot be insured privately',
          'To criticize rural migration into industrial cities'
        ],
        correctIndex: 0,
        explanation: 'The example shows GDP counting short-term warehouse construction while omitting the lost flood-protection value of wetlands.',
        whyItFits: 'It illustrates a blind spot where market output rises even as protective natural capital is destroyed.',
        optionMeta: {
          'To show how GDP can rise while unrecorded ecological risks worsen': {
            en: 'Explains the exact rhetorical purpose of the warehouse illustration.',
            bn: 'অলিখিত পরিবেশগত ঝুঁকি বাড়লেও কীভাবে জিডিপি বাড়তে পারে তা দেখানো'
          },
          'To advocate faster deregulation of commercial real estate': {
            en: 'Opposite of the cautionary tone.',
            bn: 'বাণিজ্যিক আবাসন খাতে দ্রুত নিয়ন্ত্রণ শিথিল করার পক্ষে মত দেওয়া',
            why: 'The example warns against uncounted environmental destruction.'
          },
          'To prove that flood damage cannot be insured privately': {
            en: 'Insurance markets are not mentioned.',
            bn: 'বন্যার ক্ষয়ক্ষতি বেসরকারিভাবে বীমা করা যায় না তা প্রমাণ করা',
            why: 'The example addresses accounting omissions, not insurance pricing.'
          },
          'To criticize rural migration into industrial cities': {
            en: 'Migration is outside the passage’s scope.',
            bn: 'শিল্পনগরীতে গ্রামীণ অভিবাসনের সমালোচনা করা',
            why: 'No demographic migration is mentioned.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'proxy',
        prompt: 'In sentence two, the word "proxy" most nearly means:',
        options: ['obstacle', 'substitute indicator', 'legal penalty', 'tax exemption'],
        correctIndex: 1,
        explanation: 'A "proxy" in statistics is an indirect stand-in measure used to represent another concept.',
        whyItFits: 'GDP per capita is often used as a stand-in or substitute indicator for overall human well-being.',
        optionMeta: {
          'substitute indicator': {
            en: 'a figure used to represent or stand in for another measure',
            bn: 'বিকল্প সূচক বা প্রতিনিধি মান'
          },
          obstacle: {
            en: 'a barrier blocking progress',
            bn: 'প্রতিবন্ধকতা',
            why: 'GDP serves as an imperfect stand-in measure, not a physical barrier.'
          },
          'legal penalty': {
            en: 'a punishment imposed by court',
            bn: 'আইনি শাস্তি',
            why: 'Irrelevant to national accounting definitions.'
          },
          'tax exemption': {
            en: 'freedom from taxation',
            bn: 'কর অব্যাহতি',
            why: 'Unrelated to statistical measurement.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'What would natural-capital ledgers most likely help policymakers avoid?',
        options: [
          'Counting short-term extraction gains without deducting resource depletion',
          'Tracking short-term recessions and quarterly tax revenues',
          'Recording wages earned in formal manufacturing factories',
          'Measuring public literacy and life expectancy trends'
        ],
        correctIndex: 0,
        explanation: 'Natural-capital ledgers account for environmental depletion alongside market construction output.',
        whyItFits: 'They directly address the wetland blind spot where destruction went unrecorded.',
        optionMeta: {
          'Counting short-term extraction gains without deducting resource depletion': {
            en: 'Matches the environmental accounting correction described.',
            bn: 'সম্পদ ক্ষয় বাদ না দিয়েই স্বল্পমেয়াদী উত্তোলনের লাভ হিসাব করার ভুল'
          },
          'Tracking short-term recessions and quarterly tax revenues': {
            en: 'Standard GDP already excels at this.',
            bn: 'স্বল্পমেয়াদী মন্দা ও ত্রৈমাসিক কর রাজস্ব পর্যবেক্ষণ করা',
            why: 'The text states GDP remains indispensable for business cycles and tax capacity.'
          },
          'Recording wages earned in formal manufacturing factories': {
            en: 'Already captured in standard national output accounts.',
            bn: 'আনুষ্ঠানিক কারখানায় অর্জিত মজুরি নথিভুক্ত করা',
            why: 'Formal wages are not the missing piece natural-capital ledgers solve.'
          },
          'Measuring public literacy and life expectancy trends': {
            en: 'That role belongs to multidimensional health-and-education indices, not natural-capital ledgers.',
            bn: 'জনসাধারণের সাক্ষরতা ও গড় আয়ুর প্রবণতা পরিমাপ করা',
            why: 'Natural capital tracks ecological assets; health-and-education indices cover social outcomes.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-008',
    title: 'Reading Comprehension · Sovereign Debt Maturity Profiles',
    difficulty: 'hard',
    passage:
      'Debt sustainability hinges not merely on a country’s aggregate debt-to-GDP ratio, but equally on the maturity profile and currency composition of its obligations. Two governments carrying identical sixty-percent debt loads can face sharply divergent risks: a state borrowing largely in domestic currency via ten-year fixed bonds enjoys predictable servicing schedules, whereas one rolling over short-term foreign-currency bills remains acutely vulnerable to sudden global rate spikes and exchange-rate depreciation. Extending average maturities and deepening local institutional bond markets therefore insulate public budgets against abrupt external liquidity freezes.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'Why can two countries with the same debt-to-GDP ratio face very different fiscal risks?',
        options: [
          'Differences in debt currency and repayment horizon alter vulnerability to external shocks.',
          'Sixty-percent debt levels automatically trigger sovereign default everywhere.',
          'Ten-year domestic bonds carry higher currency risk than foreign bills.',
          'Exchange-rate movements only affect nations with zero foreign borrowing.'
        ],
        correctIndex: 0,
        explanation: 'The passage demonstrates that currency denomination and maturity length critically shape rollover and exchange-rate risk.',
        whyItFits: 'Domestic long-term fixed debt is insulated, whereas short-term foreign-currency debt faces rollover and currency shocks.',
        optionMeta: {
          'Differences in debt currency and repayment horizon alter vulnerability to external shocks.': {
            en: 'Accurately explains why composition matters beyond headline ratios.',
            bn: 'ঋণের মুদ্রা ও মেয়াদের পার্থক্য বাহ্যিক ধাক্কার বিপরীতে ঝুঁকির মাত্রা বদলে দেয়।'
          },
          'Sixty-percent debt levels automatically trigger sovereign default everywhere.': {
            en: 'Contradicts the first country example showing predictable servicing.',
            bn: '৬০ শতাংশ ঋণের মাত্রা সর্বত্র স্বয়ংক্রিয়ভাবে ঋণখেলাপি সৃষ্টি করে।',
            why: 'The text contrasts safe vs risky outcomes at the very same 60% ratio.'
          },
          'Ten-year domestic bonds carry higher currency risk than foreign bills.': {
            en: 'Reverses the actual relationship.',
            bn: 'দশ বছর মেয়াদী দেশীয় বন্ডে বৈদেশিক বিলের চেয়ে বেশি মুদ্রা ঝুঁকি থাকে।',
            why: 'Domestic currency debt avoids foreign exchange-rate mismatch.'
          },
          'Exchange-rate movements only affect nations with zero foreign borrowing.': {
            en: 'Directly inverted logic.',
            bn: 'বিনিময় হারের পরিবর্তন কেবল যাদের বৈদেশিক ঋণ নেই তাদেরই প্রভাবিত করে।',
            why: 'Depreciation hurts borrowers holding foreign-currency obligations.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'insulate',
        prompt: 'In the final sentence, "insulate" most nearly means:',
        options: ['expose', 'shield', 'privatize', 'accelerate'],
        correctIndex: 1,
        explanation: '"Insulate" means to protect or shield from harmful external forces.',
        whyItFits: 'Longer maturities and local bond markets protect public budgets from sudden liquidity freezes.',
        optionMeta: {
          shield: {
            en: 'protect from outside disruption',
            bn: 'সুরক্ষিত রাখা বা ঢাল হিসেবে রক্ষা করা'
          },
          expose: {
            en: 'leave unprotected against risk',
            bn: 'ঝুঁকির মুখে উন্মুক্ত করা',
            why: 'Expose is the direct antonym of insulate.'
          },
          privatize: {
            en: 'transfer from public to private ownership',
            bn: 'বেসরকারীকরণ করা',
            why: 'The text discusses bond structure, not privatizing state assets.'
          },
          accelerate: {
            en: 'cause to happen faster',
            bn: 'ত্বরান্বিত করা',
            why: 'Budget resilience slows vulnerability rather than accelerating crises.'
          }
        }
      },
      {
        order: 3,
        skill: 'inference',
        prompt: 'What vulnerability arises specifically from relying on short-term foreign-currency bills?',
        options: [
          'Refinancing costs can jump sharply just as the local currency weakens.',
          'Domestic institutional investors lose interest in long-term pensions.',
          'Fixed interest coupons remain permanently frozen below inflation.',
          'Public tax revenues grow too rapidly to allocate.'
        ],
        correctIndex: 0,
        explanation: 'Rolling over short-term foreign bills exposes borrowers simultaneously to global interest rate spikes and local currency depreciation.',
        whyItFits: 'Sentence two highlights combined exposure to rate hikes during rollovers and currency weakening.',
        optionMeta: {
          'Refinancing costs can jump sharply just as the local currency weakens.': {
            en: 'Synthesizes "rolling over short-term foreign-currency bills", "rate spikes", and "depreciation".',
            bn: 'স্থানীয় মুদ্রার মান কমার সাথে সাথে পুনঃঅর্থায়ন ব্যয় হঠাৎ বেড়ে যেতে পারে।'
          },
          'Domestic institutional investors lose interest in long-term pensions.': {
            en: 'Unsupported external claim.',
            bn: 'দেশীয় প্রাতিষ্ঠানিক বিনিয়োগকারীরা দীর্ঘমেয়াদী পেনশনে আগ্রহ হারায়।',
            why: 'Local institutional investors are noted as stabilizers when markets deepen.'
          },
          'Fixed interest coupons remain permanently frozen below inflation.': {
            en: 'Applies to long fixed bonds rather than frequently rolled-over bills.',
            bn: 'স্থির সুদহার স্থায়ীভাবে মূল্যস্ফীতির নিচে জমে থাকে।',
            why: 'Short-term bills reset frequently at prevailing market rates.'
          },
          'Public tax revenues grow too rapidly to allocate.': {
            en: 'Contradicts budget stress under liquidity freezes.',
            bn: 'সরকারি কর রাজস্ব এত দ্রুত বাড়ে যে বণ্টন করা যায় না।',
            why: 'Liquidity freezes threaten budgets, not excess revenues.'
          }
        }
      },
      {
        order: 4,
        skill: 'best_title',
        prompt: 'Which title best fits this passage?',
        options: [
          'Why Local Currency Depreciation Helps Importers',
          'Beyond Ratios: How Debt Structure Shapes Fiscal Resilience',
          'Abolishing Bond Markets in Emerging Economies',
          'Calculating Aggregate GDP Growth in Wartime'
        ],
        correctIndex: 1,
        explanation: 'The title emphasizes looking past headline ratios to maturity and currency composition.',
        whyItFits: 'Every sentence explores how structural composition defines real sovereign debt sustainability.',
        optionMeta: {
          'Beyond Ratios: How Debt Structure Shapes Fiscal Resilience': {
            en: 'Precisely mirrors the passage’s main contrast and conclusion.',
            bn: 'অনুপাতের বাইরে: ঋণের কাঠামো কীভাবে রাজস্ব স্থিতিশীলতা নির্ধারণ করে'
          },
          'Why Local Currency Depreciation Helps Importers': {
            en: 'Factually backwards and unrelated.',
            bn: 'কেন স্থানীয় মুদ্রার অবমূল্যায়ন আমদানিকারকদের সাহায্য করে',
            why: 'Depreciation hurts importers and foreign-debt holders.'
          },
          'Abolishing Bond Markets in Emerging Economies': {
            en: 'The passage favors deepening local bond markets, not abolishing them.',
            bn: 'উদীয়মান অর্থনীতিতে বন্ড বাজার বাতিল করা',
            why: 'Directly opposes the closing policy recommendation.'
          },
          'Calculating Aggregate GDP Growth in Wartime': {
            en: 'Wartime GDP accounting is never discussed.',
            bn: 'যুদ্ধকালীন সামগ্রিক জিডিপি প্রবৃদ্ধি হিসাব করা',
            why: 'Outside the text’s subject matter.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-009',
    title: 'Reading Comprehension · Open-Book Examinations vs Rote Memorization',
    difficulty: 'easy',
    passage:
      'Critics occasionally dismiss open-book university examinations as lax assessments that reward minimal preparation. Yet well-crafted open-book problems test far more than passive recall: because students already have formulas and statutes in front of them, instructors can design messy, realistic scenarios requiring synthesis, evidence evaluation, and clear reasoning under time limits. By contrast, closed-book tests heavy on verbatim definitions often encourage eleventh-hour cramming that evaporates weeks after finals. When timed thoughtfully and graded on analytical rigor rather than transcription, open-book exams cultivate habits aligned with real professional problem-solving.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the author’s view of well-designed open-book exams?',
        options: [
          'They require less academic effort than closed-book memorization tests.',
          'They shift evaluation toward critical analysis and authentic problem-solving.',
          'They should eliminate time limits entirely for all students.',
          'They help students memorize verbatim statutory definitions faster.'
        ],
        correctIndex: 1,
        explanation: 'The passage argues well-crafted open-book tests assess synthesis and reasoning rather than short-lived cramming.',
        whyItFits: 'The author rebuts the "lax" criticism by detailing analytical rigor and workplace relevance.',
        optionMeta: {
          'They shift evaluation toward critical analysis and authentic problem-solving.': {
            en: 'Captures the central defense and benefit argued by the author.',
            bn: 'এগুলো মূল্যায়নকে গভীর বিশ্লেষণ ও বাস্তব সমস্যা সমাধানের দিকে নিয়ে যায়।'
          },
          'They require less academic effort than closed-book memorization tests.': {
            en: 'This is the critics’ view that the author refutes.',
            bn: 'এগুলোতে মুখস্থ পরীক্ষার চেয়ে কম একাডেমিক পরিশ্রম প্রয়োজন হয়।',
            why: 'The author calls that dismissal a misconception about well-crafted tests.'
          },
          'They should eliminate time limits entirely for all students.': {
            en: 'Contradicted by "under time limits" and "timed thoughtfully".',
            bn: 'এগুলোতে সব শিক্ষার্থীর জন্য সময়সীমা সম্পূর্ণ তুলে দেওয়া উচিত।',
            why: 'Time constraints remain part of rigorous open-book design.'
          },
          'They help students memorize verbatim statutory definitions faster.': {
            en: 'Verbatim recall is linked to closed-book cramming, not open-book synthesis.',
            bn: 'এগুলো শিক্ষার্থীদের আক্ষরিক সংজ্ঞা দ্রুত মুখস্থ করতে সাহায্য করে।',
            why: 'Students already have references in front of them, making verbatim cramming unnecessary.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'lax',
        prompt: 'In sentence one, "lax" most nearly means:',
        options: ['strict', 'lenient', 'experimental', 'expensive'],
        correctIndex: 1,
        explanation: '"Lax" means insufficiently strict, slack, or overly lenient.',
        whyItFits: 'Critics accuse open-book tests of being easy or overly lenient ("lax").',
        optionMeta: {
          lenient: {
            en: 'not sufficiently strict or demanding',
            bn: 'শিথিল বা ঢিলেঢালা'
          },
          strict: {
            en: 'rigorous and exacting',
            bn: 'কঠোর',
            why: 'Strict is an antonym of lax.'
          },
          experimental: {
            en: 'based on untested new methods',
            bn: 'পরীক্ষামূলক',
            why: 'Critics attack rigor/difficulty, not novelty alone.'
          },
          expensive: {
            en: 'costly to administer',
            bn: 'ব্যয়বহুল',
            why: 'Cost is not mentioned.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'According to the author, what is a common flaw of definition-heavy closed-book exams?',
        options: [
          'They promote short-term cramming that is quickly forgotten.',
          'They require grading exclusively on workplace synthesis.',
          'They leave students without enough formulas to read during class.',
          'They encourage copying directly from open reference manuals.'
        ],
        correctIndex: 0,
        explanation: 'Sentence three notes closed-book definition tests encourage "eleventh-hour cramming that evaporates weeks after finals".',
        whyItFits: 'Rote memorization before exams leads to rapid forgetting afterward.',
        optionMeta: {
          'They promote short-term cramming that is quickly forgotten.': {
            en: 'Directly paraphrases sentence three.',
            bn: 'এগুলো স্বল্পমেয়াদী মুখস্থ বিদ্যাকে উৎসাহিত করে যা দ্রুত ভুলে যাওয়া হয়।'
          },
          'They require grading exclusively on workplace synthesis.': {
            en: 'Describes open-book exams, not closed-book ones.',
            bn: 'এগুলোতে কেবল কর্মক্ষেত্রের সমন্বয় দক্ষতার ওপর নম্বর দেওয়া হয়।',
            why: 'Workplace problem-solving is attributed to open-book assessment.'
          },
          'They leave students without enough formulas to read during class.': {
            en: 'Inaccurate generalization outside the exam room.',
            bn: 'এগুলো শিক্ষার্থীদের ক্লাসে পড়ার জন্য পর্যাপ্ত সূত্র ছাড়াই রাখে।',
            why: 'The text refers to exam conditions, not classroom reading materials.'
          },
          'They encourage copying directly from open reference manuals.': {
            en: 'Impossible in closed-book settings.',
            bn: 'এগুলো খোলা রেফারেন্স বই থেকে সরাসরি নকল করাকে উৎসাহিত করে।',
            why: 'Closed-book tests prohibit reference manuals; "transcription" is a pitfall only when open-book tests are poorly written.'
          }
        }
      },
      {
        order: 4,
        skill: 'tone_attitude',
        prompt: 'How does the author regard the objection raised by critics in sentence one?',
        options: [
          'As a misconception that overlooks rigorous exam design',
          'As irrefutable proof against modern university education',
          'As an argument too trivial to merit any discussion',
          'As evidence that formulas should be banned from engineering courses'
        ],
        correctIndex: 0,
        explanation: 'The author politely counters critics by explaining what makes open-book exams challenging when properly designed.',
        whyItFits: 'Using "Yet well-crafted..." directly addresses and corrects the misconception with reasoned criteria.',
        optionMeta: {
          'As a misconception that overlooks rigorous exam design': {
            en: 'Balanced rebuttal anchored in design conditions.',
            bn: 'যথাযথ পরীক্ষার কাঠামোকে উপেক্ষা করে গড়ে ওঠা একটি ভুল ধারণা হিসেবে'
          },
          'As irrefutable proof against modern university education': {
            en: 'The author disagrees with the critics.',
            bn: 'আধুনিক বিশ্ববিদ্যালয় শিক্ষার বিরুদ্ধে অকাট্য প্রমাণ হিসেবে',
            why: 'The author defends well-crafted open-book testing.'
          },
          'As an argument too trivial to merit any discussion': {
            en: 'The entire paragraph constructively engages with the objection.',
            bn: 'আলোচনার অযোগ্য তুচ্ছ যুক্তি হিসেবে',
            why: 'Dismissiveness contradicts the constructive explanation.'
          },
          'As evidence that formulas should be banned from engineering courses': {
            en: 'Engineering formulas are never targeted for removal.',
            bn: 'প্রকৌশল কোর্স থেকে সূত্র নিষিদ্ধ করার প্রমাণ হিসেবে',
            why: 'Allowing formulas during testing is actually part of open-book design.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-010',
    title: 'Reading Comprehension · Cold-Chain Logistics in Agriculture',
    difficulty: 'medium',
    passage:
      'In many agrarian regions, bumper harvests paradoxically fail to raise smallholder incomes because high post-harvest spoilage forces farmers to sell perishable vegetables immediately at depressed farmgate prices. Lacking temperature-controlled storage and refrigerated transport, rural cooperatives watch nearly a third of seasonal mangoes, tomatoes, and leafy greens rot before reaching urban wholesalers—even as city shoppers pay steep markups for scarce off-season produce. Expanding modular solar-powered cold hubs near village markets can curb physical waste, stabilize farm revenues across weeks rather than hours, and narrow rural-urban price volatility.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What problem and solution are primarily addressed in the passage?',
        options: [
          'Excess urban demand solved by banning perishable exports',
          'Post-harvest agricultural spoilage mitigated through local cold-chain hubs',
          'High fertilizer prices resolved by relocating farmers to cities',
          'Shortage of farm labor solved by replacing vegetables with grain'
        ],
        correctIndex: 1,
        explanation: 'The passage explains how lacking cold storage hurts farmers and consumers, and proposes solar cold hubs to reduce waste and price swings.',
        whyItFits: 'Both the diagnosis (spoilage & distressed sales) and remedy (modular solar cold hubs) focus on cold-chain infrastructure.',
        optionMeta: {
          'Post-harvest agricultural spoilage mitigated through local cold-chain hubs': {
            en: 'Directly summarizes both core problem and proposed intervention.',
            bn: 'স্থানীয় হিমাগার কেন্দ্রের মাধ্যমে ফসল কাটার পর পচন হ্রাস করা'
          },
          'Excess urban demand solved by banning perishable exports': {
            en: 'Exports are never mentioned.',
            bn: 'পচনশীল পণ্য রপ্তানি নিষিদ্ধ করে শহরের বাড়তি চাহিদা মেটানো',
            why: 'The bottleneck lies between village markets and domestic urban wholesalers.'
          },
          'High fertilizer prices resolved by relocating farmers to cities': {
            en: 'Irrelevant fabricated concepts.',
            bn: 'কৃষকদের শহরে স্থানান্তরের মাধ্যমে সারের উচ্চ মূল্য সমাধান করা',
            why: 'Neither fertilizers nor farmer relocation is mentioned.'
          },
          'Shortage of farm labor solved by replacing vegetables with grain': {
            en: 'Labor and grain crops do not appear in the passage.',
            bn: 'শাকসবজির বদলে শস্য চাষ করে কৃষি শ্রমিক সংকট মেটানো',
            why: 'The text addresses perishables storage, not crop substitution.'
          }
        }
      },
      {
        order: 2,
        skill: 'inference',
        prompt: 'Why is the outcome of a bumper harvest described as "paradoxical" in sentence one?',
        options: [
          'Higher farm output fails to lift farmer earnings due to spoilage-driven distress sales.',
          'Farmers deliberately destroy their finest produce to attract tourists.',
          'Urban wholesalers refuse to buy fresh tomatoes during peak harvest.',
          'Cold storage makes mangoes spoil faster than open-air transport.'
        ],
        correctIndex: 0,
        explanation: 'Normally a larger harvest implies higher income, yet without storage farmers must dump produce immediately at rock-bottom prices.',
        whyItFits: 'The contradiction between abundant yield and stagnant farm income explains "paradoxically".',
        optionMeta: {
          'Higher farm output fails to lift farmer earnings due to spoilage-driven distress sales.': {
            en: 'Accurately explains the economic paradox stated in sentence one.',
            bn: 'পচনের ভয়ে কম দামে বিক্রির কারণে বেশি ফলনও কৃষকের আয় বাড়াতে পারে না।'
          },
          'Farmers deliberately destroy their finest produce to attract tourists.': {
            en: 'Absurd claim absent from the text.',
            bn: 'পর্যটকদের আকৃষ্ট করতে কৃষকরা ইচ্ছাকৃতভাবে সেরা ফসল নষ্ট করে।',
            why: 'Spoilage is involuntary infrastructure loss, not deliberate destruction.'
          },
          'Urban wholesalers refuse to buy fresh tomatoes during peak harvest.': {
            en: 'Contradicted by the logistical failure before reaching wholesalers.',
            bn: 'ভরা মৌসুমে শহরের পাইকাররা তাজা টমেটো কিনতে অস্বীকার করে।',
            why: 'The produce rots in transit or spoils before reaching wholesalers.'
          },
          'Cold storage makes mangoes spoil faster than open-air transport.': {
            en: 'Reverses basic preservation logic in the passage.',
            bn: 'হিমাগারে রাখলে খোলা পরিবহনের চেয়ে দ্রুত আম নষ্ট হয়।',
            why: 'Cold hubs specifically prevent rotting and extend market window.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'depressed',
        prompt: 'In sentence one, "depressed farmgate prices" most nearly refers to prices that are:',
        options: ['emotionally sad', 'artificially inflated', 'unusually low', 'strictly regulated'],
        correctIndex: 2,
        explanation: 'In economics, "depressed prices" means pushed abnormally low due to oversupply or urgent selling.',
        whyItFits: 'Forced immediate dumping of perishable crops drives farmgate prices sharply downward.',
        optionMeta: {
          'unusually low': {
            en: 'pushed down below normal market value',
            bn: 'স্বাভাবিকের চেয়ে অনেক কম'
          },
          'emotionally sad': {
            en: 'literal psychological sense inapplicable to prices',
            bn: 'মানসিকভাবে বিষণ্ণ',
            why: 'Prices cannot experience emotions.'
          },
          'artificially inflated': {
            en: 'pushed above fair value',
            bn: 'কৃত্রিমভাবে স্ফীত',
            why: 'Inflated prices are steep (like urban off-season markups), opposite to depressed farmgate prices.'
          },
          'strictly regulated': {
            en: 'fixed by government decree',
            bn: 'কঠোরভাবে নিয়ন্ত্রিত',
            why: 'Distress sales reflect market glut, not statutory price controls.'
          }
        }
      },
      {
        order: 4,
        skill: 'logical_conclusion',
        prompt: 'What would likely happen to consumer food prices if rural cold hubs spread widely?',
        options: [
          'Seasonal price spikes in cities would become milder.',
          'Perishable vegetables would disappear from village markets.',
          'Smallholders would be forced to sell produce within two hours.',
          'Spoilage rates would rise above fifty percent.'
        ],
        correctIndex: 0,
        explanation: 'Sentence three notes cold hubs "narrow rural-urban price volatility", smoothing steep off-season spikes.',
        whyItFits: 'Extending shelf life spreads supply beyond the harvest peak, reducing sharp price swings.',
        optionMeta: {
          'Seasonal price spikes in cities would become milder.': {
            en: 'Directly supported by "narrow rural-urban price volatility".',
            bn: 'শহরে মৌসুমি মূল্যের হঠাৎ উল্লম্ফন কমে আসবে।'
          },
          'Perishable vegetables would disappear from village markets.': {
            en: 'Contradicts preservation and improved distribution.',
            bn: 'গ্রামের বাজার থেকে পচনশীল সবজি হারিয়ে যাবে।',
            why: 'Hubs preserve availability rather than eliminating it.'
          },
          'Smallholders would be forced to sell produce within two hours.': {
            en: 'Cold storage extends selling horizons to weeks rather than hours.',
            bn: 'ক্ষুদ্র কৃষকরা দুই ঘণ্টার মধ্যে ফসল বেচতে বাধ্য হবে।',
            why: 'The text states revenues stabilize across weeks rather than hours.'
          },
          'Spoilage rates would rise above fifty percent.': {
            en: 'Directly contradicts curbing physical waste.',
            bn: 'ফসল নষ্টের হার পঞ্চাশ শতাংশের ওপরে উঠে যাবে।',
            why: 'Cold hubs specifically cut physical waste.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-011',
    title: 'Reading Comprehension · Corporate Whistleblower Protections',
    difficulty: 'hard',
    passage:
      'Internal audit departments often uncover accounting irregularities long before external regulators arrive, yet junior staff frequently remain silent out of fear of career retaliation. When a firm lacks encrypted anonymous reporting channels and enforceable anti-retaliation bylaws, early warnings of procurement kickbacks or safety shortcuts stay buried until a public crisis erupts—inflicting far graver reputational and legal damage on shareholders. Forward-looking boards therefore treat credible whistleblower protections not as adversarial compliance burdens, but as cost-effective insurance against catastrophic governance failure.',
    questions: [
      {
        order: 1,
        skill: 'authors_purpose',
        prompt: 'What is the primary purpose of this passage?',
        options: [
          'To argue that strong whistleblower protections protect long-term shareholder value',
          'To show why external regulators are unnecessary inside corporations',
          'To explain encryption software protocols for IT administrators',
          'To discourage junior staff from questioning procurement contracts'
        ],
        correctIndex: 0,
        explanation: 'The passage reframes whistleblower protection from a burden into proactive insurance protecting shareholders from crisis.',
        whyItFits: 'It shows how silence breeds costly public scandals while safe reporting averts catastrophic failure.',
        optionMeta: {
          'To argue that strong whistleblower protections protect long-term shareholder value': {
            en: 'Captures the core governance argument.',
            bn: 'শক্তিশালী হুইসেলব্লোয়ার সুরক্ষা যে দীর্ঘমেয়াদী শেয়ারহোল্ডার স্বার্থ রক্ষা করে তা যুক্তি দিয়ে দেখানো'
          },
          'To show why external regulators are unnecessary inside corporations': {
            en: 'Does not argue against external regulators.',
            bn: 'প্রতিষ্ঠানের ভেতরে বাহ্যিক নিয়ন্ত্রকদের অপ্রয়োজনীয়তা দেখানো',
            why: 'External regulators are mentioned simply to contrast early internal detection.'
          },
          'To explain encryption software protocols for IT administrators': {
            en: 'Encryption is mentioned in passing as one safeguard.',
            bn: 'আইটি প্রশাসকদের জন্য এনক্রিপশন সফটওয়্যার প্রোটোকল ব্যাখ্যা করা',
            why: 'No technical software tutorial is presented.'
          },
          'To discourage junior staff from questioning procurement contracts': {
            en: 'Directly opposite to the passage.',
            bn: 'কনিষ্ঠ কর্মীদের ক্রয় চুক্তি নিয়ে প্রশ্ন তুলতে নিরুৎসাহিত করা',
            why: 'The text encourages safe channels so staff do not stay silent.'
          }
        }
      },
      {
        order: 2,
        skill: 'supporting_detail',
        prompt: 'Why do junior employees often hesitate to report internal misconduct?',
        options: [
          'They fear professional retaliation against their careers.',
          'They receive bonuses for hiding procurement kickbacks.',
          'External regulators forbid internal audit reports.',
          'Shareholders oppose encrypted digital communication.'
        ],
        correctIndex: 0,
        explanation: 'Sentence one explicitly mentions "fear of career retaliation".',
        whyItFits: 'Without anti-retaliation bylaws, employees risk demotion, dismissal, or stalled careers.',
        optionMeta: {
          'They fear professional retaliation against their careers.': {
            en: 'Explicitly stated in the opening sentence.',
            bn: 'তারা নিজেদের পেশাগত জীবনে প্রতিশোধমূলক ব্যবস্থার ভয় পান।'
          },
          'They receive bonuses for hiding procurement kickbacks.': {
            en: 'Unsupported cynical assumption.',
            bn: 'তারা দুর্নীতি লুকানোর জন্য বোনাস পান।',
            why: 'Fear—not bribery bonuses—explains their silence in the passage.'
          },
          'External regulators forbid internal audit reports.': {
            en: 'Absent and implausible.',
            bn: 'বাহ্যিক নিয়ন্ত্রকরা অভ্যন্তরীণ নিরীক্ষা প্রতিবেদন নিষিদ্ধ করে।',
            why: 'Internal audits are presented as helpful early detectors.'
          },
          'Shareholders oppose encrypted digital communication.': {
            en: 'Contradicted by boards treating safeguards as shareholder insurance.',
            bn: 'শেয়ারহোল্ডাররা এনক্রিপ্টেড ডিজিটাল যোগাযোগের বিরোধিতা করে।',
            why: 'Safe channels ultimately protect shareholders.'
          }
        }
      },
      {
        order: 3,
        skill: 'word_in_context',
        targetWord: 'adversarial',
        prompt: 'In the final sentence, "adversarial" most nearly means:',
        options: ['cooperative', 'hostile or oppositional', 'automated', 'profitable'],
        correctIndex: 1,
        explanation: '"Adversarial" means characterized by conflict, hostility, or opposition.',
        whyItFits: 'Enlightened boards stop seeing whistleblower systems as hostile burdens and view them as protective insurance.',
        optionMeta: {
          'hostile or oppositional': {
            en: 'acting as an opponent or adversary',
            bn: 'বিরোধী বা শত্রুভাবাপন্ন'
          },
          cooperative: {
            en: 'working together willingly',
            bn: 'সহযোগিতামূলক',
            why: 'Cooperative is the antonym of adversarial.'
          },
          automated: {
            en: 'operated mechanically without humans',
            bn: 'স্বয়ংক্রিয়',
            why: 'Unrelated to interpersonal or governance attitudes.'
          },
          profitable: {
            en: 'generating financial gain',
            bn: 'লাভজনক',
            why: 'Paired with "burdens", adversarial clearly carries a conflict connotation.'
          }
        }
      },
      {
        order: 4,
        skill: 'inference',
        prompt: 'What can be inferred about suppressing early warnings of corporate misconduct?',
        options: [
          'It usually escalates eventual legal and reputational losses.',
          'It permanently eliminates procurement kickbacks.',
          'It reduces the cost of external regulatory compliance over time.',
          'It strengthens board governance without changing bylaws.'
        ],
        correctIndex: 0,
        explanation: 'Sentence two notes warnings stay buried "until a public crisis erupts—inflicting far graver reputational and legal damage".',
        whyItFits: 'Delayed intervention allows misconduct to compound until external exposure causes severe damage.',
        optionMeta: {
          'It usually escalates eventual legal and reputational losses.': {
            en: 'Directly supported by sentence two.',
            bn: 'এটি সাধারণত পরবর্তী আইনি ও সুনামগত ক্ষতিকে আরও বাড়িয়ে তোলে।'
          },
          'It permanently eliminates procurement kickbacks.': {
            en: 'Concealing misconduct lets it persist rather than stopping it.',
            bn: 'এটি ক্রয়-সংক্রান্ত ঘুষ স্থায়ীভাবে নির্মূল করে।',
            why: 'Silence allows problems to fester into public crises.'
          },
          'It reduces the cost of external regulatory compliance over time.': {
            en: 'Public crises incur far higher legal costs.',
            bn: 'এটি সময়ের সাথে বাহ্যিক নিয়মকানুন পালনের ব্যয় কমায়।',
            why: 'The passage calls safe protections "cost-effective insurance" precisely because crises are expensive.'
          },
          'It strengthens board governance without changing bylaws.': {
            en: 'Contradicts the need for enforceable anti-retaliation bylaws.',
            bn: 'এটি উপবিধি পরিবর্তন ছাড়াই পর্ষদের সুশাসন শক্তিশালী করে।',
            why: 'Governance fails when warnings are suppressed.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-012',
    title: 'Reading Comprehension · Peer Review and Scientific Self-Correction',
    difficulty: 'medium',
    passage:
      'Public trust in empirical science does not rest on the assumption that individual researchers are infallible. Rather, scientific reliability emerges from institutional skepticism: pre-publication peer review scrutinizes experimental methodology, while post-publication replication tests whether independent laboratories can reproduce claimed findings using distinct samples. High-profile retractions, though sometimes exploited by cynics to disparage research broadly, actually demonstrate that self-correction mechanisms remain active. A system that quietly buries flawed results is far less trustworthy than one willing to overturn flawed consensus openly.',
    questions: [
      {
        order: 1,
        skill: 'central_argument',
        prompt: 'What is the central message of the passage?',
        options: [
          'Individual scientists never commit methodological errors.',
          'Open scrutiny and public correction make science trustworthy, not individual perfection.',
          'Peer review before publication guarantees every result is permanently true.',
          'Retracted papers prove that independent replication rarely works.'
        ],
        correctIndex: 1,
        explanation: 'The author argues science gains credibility through collective skepticism, replication, and open retraction of errors.',
        whyItFits: 'Sentences one through four contrast individual fallibility with collective self-correction as the foundation of trust.',
        optionMeta: {
          'Open scrutiny and public correction make science trustworthy, not individual perfection.': {
            en: 'Accurately captures the thesis.',
            bn: 'ব্যক্তিগত ত্রুটিহীনতা নয়, বরং উন্মুক্ত যাচাই ও প্রকাশ্য সংশোধনই বিজ্ঞানকে বিশ্বস্ত করে তোলে।'
          },
          'Individual scientists never commit methodological errors.': {
            en: 'Directly denied in sentence one.',
            bn: 'ব্যক্তিগতভাবে বিজ্ঞানীরা কখনোই পদ্ধতিগত ভুল করেন না।',
            why: 'The opening sentence explicitly states researchers are not assumed to be infallible.'
          },
          'Peer review before publication guarantees every result is permanently true.': {
            en: 'Overstates peer review; post-publication replication and retractions are still needed.',
            bn: 'প্রকাশপূর্ব পিয়ার রিভিউ প্রতিটি ফলাফল স্থায়ীভাবে সত্য হওয়ার নিশ্চয়তা দেয়।',
            why: 'If pre-publication review caught everything, retractions wouldn’t occur.'
          },
          'Retracted papers prove that independent replication rarely works.': {
            en: 'Retractions prove self-correction works.',
            bn: 'প্রত্যাহারকৃত গবেষণাপত্র প্রমাণ করে যে স্বাধীন পুনরাবৃত্তি খুব কমই কাজ করে।',
            why: 'The author describes cynics making that distortion, then refutes it.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'disparage',
        prompt: 'In sentence three, "disparage" most nearly means:',
        options: ['finance', 'belittle', 'verify', 'translate'],
        correctIndex: 1,
        explanation: '"Disparage" means to speak slightingly of or belittle the worth of something.',
        whyItFits: 'Cynics seize on retractions to belittle or discredit scientific research broadly.',
        optionMeta: {
          belittle: {
            en: 'regard or represent as being of little worth',
            bn: 'তুচ্ছতাচ্ছিল্য বা হেয় করা'
          },
          finance: {
            en: 'provide funding for',
            bn: 'অর্থায়ন করা',
            why: 'Cynics attack science’s credibility rather than funding it.'
          },
          verify: {
            en: 'confirm the truth of',
            bn: 'যাচাই করা',
            why: 'Verification is part of replication, not cynical dismissal.'
          },
          translate: {
            en: 'express in another language',
            bn: 'অনুবাদ করা',
            why: 'Contextually irrelevant.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'How do pre-publication peer review and post-publication replication differ in role?',
        options: [
          'Peer review examines experimental design before release, whereas independent labs test reproducibility afterward.',
          'Peer review checks funding sources, whereas replication sets textbook prices.',
          'Peer review happens only after retractions, whereas replication precedes writing.',
          'Both processes rely exclusively on the original researcher’s private notes.'
        ],
        correctIndex: 0,
        explanation: 'Sentence two contrasts pre-publication scrutiny of methodology with post-publication reproduction by independent labs.',
        whyItFits: 'The timing and specific function of each step are cleanly laid out in sentence two.',
        optionMeta: {
          'Peer review examines experimental design before release, whereas independent labs test reproducibility afterward.': {
            en: 'Accurately paraphrases sentence two.',
            bn: 'পিয়ার রিভিউ প্রকাশের আগে পদ্ধতি যাচাই করে, আর স্বাধীন ল্যাবগুলো পরে ফলাফলের পুনরাবৃত্তি পরীক্ষা করে।'
          },
          'Peer review checks funding sources, whereas replication sets textbook prices.': {
            en: 'Fabricated duties absent from the text.',
            bn: 'পিয়ার রিভিউ তহবিলের উৎস দেখে এবং পুনরাবৃত্তি পাঠ্যবইয়ের দাম ঠিক করে।',
            why: 'Neither funding audits nor book pricing appear in the passage.'
          },
          'Peer review happens only after retractions, whereas replication precedes writing.': {
            en: 'Reverses the chronological order completely.',
            bn: 'পিয়ার রিভিউ কেবল প্রত্যাহারের পরে হয় এবং পুনরাবৃত্তি লেখার আগে ঘটে।',
            why: 'Pre-publication comes before release; post-publication comes after.'
          },
          'Both processes rely exclusively on the original researcher’s private notes.': {
            en: 'Replication specifically uses independent laboratories and distinct samples.',
            bn: 'উভয় প্রক্রিয়া কেবল মূল গবেষকের ব্যক্তিগত নোটের ওপর নির্ভর করে।',
            why: 'Independence across labs and samples is explicitly required.'
          }
        }
      },
      {
        order: 4,
        skill: 'tone_attitude',
        prompt: 'What is the author’s attitude toward high-profile scientific retractions?',
        options: [
          'They are a healthy indicator of active institutional accountability.',
          'They signal an irreversible collapse of laboratory standards.',
          'They should be kept confidential to protect journal reputations.',
          'They happen only in fields that skip peer review.'
        ],
        correctIndex: 0,
        explanation: 'The author views open retractions positively as proof that self-correction works.',
        whyItFits: 'Sentence four explicitly prefers an institution willing to overturn flawed claims openly over one that hides errors.',
        optionMeta: {
          'They are a healthy indicator of active institutional accountability.': {
            en: 'Matches sentences three and four accurately.',
            bn: 'এগুলো সক্রিয় প্রাতিষ্ঠানিক জবাবদিহির একটি সুস্থ নির্দেশক।'
          },
          'They signal an irreversible collapse of laboratory standards.': {
            en: 'Matches the cynics’ claim that the author rejects.',
            bn: 'এগুলো গবেষণাগারের মানের অপূরণীয় পতনের ইঙ্গিত দেয়।',
            why: 'The author argues retractions prove self-correction is alive.'
          },
          'They should be kept confidential to protect journal reputations.': {
            en: 'Directly opposed by the final sentence.',
            bn: 'জার্নালের সুনাম রক্ষায় এগুলো গোপন রাখা উচিত।',
            why: 'Burying flawed results quietly reduces trustworthiness.'
          },
          'They happen only in fields that skip peer review.': {
            en: 'Unsupported absolute claim.',
            bn: 'এগুলো কেবল সেইসব ক্ষেত্রেই ঘটে যেগুলো পিয়ার রিভিউ এড়িয়ে চলে।',
            why: 'No discipline comparison appears.'
          }
        }
      }
    ]
  },
  {
    id: 'rc-iba-013',
    title: 'Reading Comprehension · Remittances and Productive Investment',
    difficulty: 'medium',
    passage:
      'Workers’ remittances transferred through formal banking channels constitute a vital pillar of balance-of-payments stability for labor-exporting nations, outstripping foreign direct investment in several Asian and African economies. Historically, recipient households allocated most incoming funds to immediate consumption, housing upgrades, and debt repayment—lifting living standards significantly. Yet economists note that channeling even a modest share of remittance savings into micro-enterprise equity, agri-processing, or diaspora infrastructure bonds could multiply domestic job creation once formal transfer fees decline further.',
    questions: [
      {
        order: 1,
        skill: 'main_idea',
        prompt: 'What is the main focus of this passage?',
        options: [
          'Why remittance inflows damage balance-of-payments stability',
          'How lowering transfer fees and channeling remittances into productive assets can amplify economic gains',
          'Why foreign direct investment always exceeds migrant remittances',
          'How recipient households waste money on housing upgrades'
        ],
        correctIndex: 1,
        explanation: 'The passage notes remittances already bolster external balances and household welfare, and shows how lower fees plus investment instruments can expand job creation.',
        whyItFits: 'It moves cleanly from current macroeconomic/household benefits to future multiplier potential via productive investment.',
        optionMeta: {
          'How lowering transfer fees and channeling remittances into productive assets can amplify economic gains': {
            en: 'Accurately captures the main developmental progression.',
            bn: 'পাঠানোর খরচ কমিয়ে ও রেমিট্যান্সকে উৎপাদনশীল খাতে বিনিয়োগ করে কীভাবে অর্থনৈতিক সুফল বাড়ানো যায়'
          },
          'Why remittance inflows damage balance-of-payments stability': {
            en: 'Reverses sentence one.',
            bn: 'রেমিট্যান্স প্রবাহ কেন লেনদেন ভারসাম্যের স্থিতিশীলতা নষ্ট করে',
            why: 'Remittances are called a "vital pillar of balance-of-payments stability".'
          },
          'Why foreign direct investment always exceeds migrant remittances': {
            en: 'Contradicts "outstripping foreign direct investment".',
            bn: 'কেন সরাসরি বিদেশি বিনিয়োগ সবসময় প্রবাসী আয়ের চেয়ে বেশি থাকে',
            why: 'Remittances surpass FDI in several economies mentioned.'
          },
          'How recipient households waste money on housing upgrades': {
            en: 'Text says consumption and housing lifted "living standards significantly", not wasted money.',
            bn: 'প্রাপক পরিবারগুলো কীভাবে আবাসন উন্নয়নে অর্থ অপচয় করে',
            why: 'The author evaluates household spending constructively while pointing out new investment options.'
          }
        }
      },
      {
        order: 2,
        skill: 'word_in_context',
        targetWord: 'outstripping',
        prompt: 'In sentence one, "outstripping" most nearly means:',
        options: ['falling behind', 'surpassing', 'replacing', 'blocking'],
        correctIndex: 1,
        explanation: '"Outstripping" means exceeding or going beyond something in amount or scale.',
        whyItFits: 'Remittances exceed ("outstrip") foreign direct investment in several labor-exporting economies.',
        optionMeta: {
          surpassing: {
            en: 'exceeding in size or amount',
            bn: 'ছাড়িয়ে যাওয়া বা অতিক্রম করা'
          },
          'falling behind': {
            en: 'lagging below another measure',
            bn: 'পিছিয়ে পড়া',
            why: 'Antonym of outstripping.'
          },
          replacing: {
            en: 'taking the place of completely',
            bn: 'সম্পূর্ণ প্রতিস্থাপন করা',
            why: 'Both inflows coexist; one simply exceeds the other in volume.'
          },
          blocking: {
            en: 'preventing entry',
            bn: 'প্রতিবন্ধকতা সৃষ্টি করা',
            why: 'Remittances do not block FDI.'
          }
        }
      },
      {
        order: 3,
        skill: 'supporting_detail',
        prompt: 'According to the passage, what could help encourage remittance-backed domestic investment?',
        options: [
          'Reducing formal transfer charges and offering diaspora bonds or enterprise funds',
          'Prohibiting recipient families from repaying personal debts',
          'Restricting remittances exclusively to informal cash couriers',
          'Eliminating all agri-processing industries from rural districts'
        ],
        correctIndex: 0,
        explanation: 'Sentence three links formal fee reductions with micro-enterprise equity, agri-processing, and diaspora infrastructure bonds.',
        whyItFits: 'Both fee declines and structured investment vehicles are explicitly named.',
        optionMeta: {
          'Reducing formal transfer charges and offering diaspora bonds or enterprise funds': {
            en: 'Directly paraphrases sentence three.',
            bn: 'আনুষ্ঠানিক অর্থ পাঠানোর ফি কমানো এবং ডায়াস্পোরা বন্ড বা ক্ষুদ্র উদ্যোগ তহবিল প্রদান করা'
          },
          'Prohibiting recipient families from repaying personal debts': {
            en: 'No prohibition is advocated.',
            bn: 'প্রাপক পরিবারগুলোকে ব্যক্তিগত ঋণ পরিশোধে নিষেধাজ্ঞা দেওয়া',
            why: 'Debt repayment is acknowledged positively as lifting living standards.'
          },
          'Restricting remittances exclusively to informal cash couriers': {
            en: 'Text emphasizes "formal banking channels".',
            bn: 'রেমিট্যান্স কেবল অনানুষ্ঠানিক নগদ বাহকদের মধ্যে সীমাবদ্ধ রাখা',
            why: 'Formal channels underpin balance-of-payments stability.'
          },
          'Eliminating all agri-processing industries from rural districts': {
            en: 'Agri-processing is a recommended target sector.',
            bn: 'গ্রামীণ জেলা থেকে সব কৃষি-প্রক্রিয়াজাতকরণ শিল্প বিলুপ্ত করা',
            why: 'Agri-processing is listed as a productive job multiplier.'
          }
        }
      },
      {
        order: 4,
        skill: 'unsupported_statement',
        prompt: 'Which of the following is NOT supported by the passage?',
        options: [
          'Remittances often exceed FDI in certain Asian and African countries.',
          'Recipient families have historically used remittances for housing and debt payoff.',
          'Diverting all household consumption funds would double global interest rates.',
          'Formal banking transfers support external payments stability.'
        ],
        correctIndex: 2,
        explanation: 'Global interest rates and total consumption bans are nowhere mentioned.',
        whyItFits: 'Sentence three suggests redirecting "even a modest share" into investment, with zero mention of global interest rates.',
        optionMeta: {
          'Diverting all household consumption funds would double global interest rates.': {
            en: 'Fabricated claim absent from the passage.',
            bn: 'সমস্ত পারিবারিক ভোগ ব্যয় সরিয়ে নিলে বৈশ্বিক সুদের হার দ্বিগুণ হবে।'
          },
          'Remittances often exceed FDI in certain Asian and African countries.': {
            en: 'Directly stated in sentence one.',
            bn: 'এশিয়া ও আফ্রিকার কিছু দেশে রেমিট্যান্স প্রায়ই এফডিআই-কে ছাড়িয়ে যায়।',
            why: 'Supported explicitly in the opening sentence.'
          },
          'Recipient families have historically used remittances for housing and debt payoff.': {
            en: 'Directly stated in sentence two.',
            bn: 'প্রাপক পরিবারগুলো ঐতিহাসিকভাবে আবাসন ও ঋণ পরিশোধে রেমিট্যান্স ব্যবহার করেছে।',
            why: 'Explicitly noted in sentence two.'
          },
          'Formal banking transfers support external payments stability.': {
            en: 'Directly stated in sentence one.',
            bn: 'আনুষ্ঠানিক ব্যাংকিং স্থানান্তর বহিঃলেনদেন ভারসাম্যের স্থিতিশীলতায় সহায়তা করে।',
            why: 'Supported in sentence one.'
          }
        }
      }
    ]
  }
];

function materializeRC(defs: RCPassageDef[]): CuratedMCQItem[] {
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

export const GENERATED_READING_COMP_PART_1: CuratedMCQItem[] = materializeRC(PASSAGES_PART_1);

export const GENERATED_READING_COMP: CuratedMCQItem[] = [
  ...GENERATED_READING_COMP_PART_1,
  ...GENERATED_READING_COMP_PART_2,
];
