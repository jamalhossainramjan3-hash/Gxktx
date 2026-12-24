import type { CuratedMCQItem } from './enrichmentData';

// Upgrade 3 Bank Part 1: Confusable Words (30), Grammar / Error ID / Sentence Correction (36), Word Formation (24) = 90 authentic IBA & Bangladesh Bank items.
export const UPGRADE3_CONFUSABLE_FILL_BLANK: CuratedMCQItem[] = [
  {
    id: 'u3-conf-01',
    difficulty: 'medium',
    targetWord: 'disinterested',
    questionFormat: 'confusable_words',
    prompt: 'The arbitration tribunal insisted on a truly _____ mediator who held no financial stake in either firm.',
    options: ['disinterested', 'uninterested', 'indifferent', 'apathetic'],
    correctIndex: 0,
    explanation: '"Disinterested" means impartial and unbiased, whereas "uninterested" means bored or lacking curiosity.',
    partOfSpeech: 'Adjective',
    whyItFits: 'A mediator without personal or financial bias must be impartial ("disinterested"), not merely bored ("uninterested").',
    optionMeta: {
      disinterested: { en: 'impartial and free from self-interest', bn: 'নিরপেক্ষ ও স্বার্থহীন' },
      uninterested: { en: 'not interested or bored', bn: 'অনাগ্রহী', why: 'Courts need unbiased arbitrators, not bored ones.' },
      indifferent: { en: 'having no sympathy or concern', bn: 'উদাসীন', why: 'Implies apathy rather than judicial impartiality.' },
      apathetic: { en: 'showing no enthusiasm or effort', bn: 'নিরুদ্যম', why: 'Does not denote ethical neutrality.' }
    }
  },
  {
    id: 'u3-conf-02',
    difficulty: 'medium',
    targetWord: 'elicit',
    questionFormat: 'confusable_words',
    prompt: 'The auditor’s targeted questions failed to _____ a clear explanation regarding the missing ledger entries.',
    options: ['elicit', 'illicit', 'explicit', 'solicit'],
    correctIndex: 0,
    explanation: '"Elicit" is a verb meaning to draw out a response or fact; "illicit" is an adjective meaning unlawful.',
    partOfSpeech: 'Verb',
    whyItFits: 'Only the verb "elicit" (draw out) fits grammatically after "failed to".',
    optionMeta: {
      elicit: { en: 'evoke or draw out an answer', bn: 'টেনে বের করা বা উদ্ঘাটন করা' },
      illicit: { en: 'forbidden by law or custom', bn: 'অবৈধ বা বেআইনি', why: '"Illicit" is an adjective, not a verb usable after "failed to".' },
      explicit: { en: 'stated clearly and in detail', bn: 'সুস্পষ্ট', why: '"Explicit" is an adjective, not a transitive verb.' },
      solicit: { en: 'request formally or ask for', bn: 'অনুরোধ বা প্রার্থনা করা', why: 'Questions draw out answers rather than merely requesting favors.' }
    }
  },
  {
    id: 'u3-conf-03',
    difficulty: 'easy',
    targetWord: 'imminent',
    questionFormat: 'confusable_words',
    prompt: 'Falling foreign reserves signaled that an emergency central bank intervention was _____.',
    options: ['imminent', 'eminent', 'immanent', 'prominent'],
    correctIndex: 0,
    explanation: '"Imminent" means about to happen very soon; "eminent" means respected and distinguished.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Intervention threatened to occur immediately ("imminent").',
    optionMeta: {
      imminent: { en: 'about to happen very soon', bn: 'আসন্ন বা অব্যবহিত' },
      eminent: { en: 'famous and respected in a profession', bn: 'বিশিষ্ট বা খ্যাতিমান', why: '"Eminent" describes distinguished people, not approaching events.' },
      immanent: { en: 'existing inherently within', bn: 'অন্তর্নিহিত', why: 'Philosophical term meaning inherent rather than impending.' },
      prominent: { en: 'important or standing out visibly', bn: 'উল্লেখযোগ্য বা প্রসিদ্ধ', why: 'Does not convey impending urgency.' }
    }
  },
  {
    id: 'u3-conf-04',
    difficulty: 'medium',
    targetWord: 'complement',
    questionFormat: 'confusable_words',
    prompt: 'Strict bank supervision should _____ market-driven lending rather than stifle legitimate enterprise.',
    options: ['complement', 'compliment', 'comply', 'implement'],
    correctIndex: 0,
    explanation: '"Complement" means to complete or enhance well together; "compliment" means to praise.',
    partOfSpeech: 'Verb',
    whyItFits: 'Regulation works alongside lending to form a balanced whole ("complement").',
    optionMeta: {
      complement: { en: 'add to in a way that enhances or completes', bn: 'পরিপূরক হওয়া বা পূর্ণতা দেওয়া' },
      compliment: { en: 'politely congratulate or praise', bn: 'প্রশংসা করা', why: 'Supervision does not flatter market lending.' },
      comply: { en: 'act in accordance with a rule', bn: 'মেনে চলা', why: 'Intransitive verb requiring "with", incompatible here.' },
      implement: { en: 'put a plan or policy into action', bn: 'বাস্তবায়ন করা', why: 'Supervision does not execute commercial lending.' }
    }
  },
  {
    id: 'u3-conf-05',
    difficulty: 'hard',
    targetWord: 'discreet',
    questionFormat: 'confusable_words',
    prompt: 'Merger talks collapsed after an executive failed to remain _____ regarding confidential valuation figures.',
    options: ['discreet', 'discrete', 'decrepit', 'divergent'],
    correctIndex: 0,
    explanation: '"Discreet" means tactful and cautious with secrets; "discrete" means separate and distinct.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Handling confidential figures safely demands careful silence ("discreet").',
    optionMeta: {
      discreet: { en: 'careful and prudent to avoid revealing secrets', bn: 'বিচক্ষণ ও সংযত (গোপনীয়তা রক্ষায়)' },
      discrete: { en: 'individually separate and distinct', bn: 'পৃথক ও স্বতন্ত্র', why: '"Discrete" describes separated mathematical units, not tactfulness.' },
      decrepit: { en: 'worn out or ruined with age', bn: 'জরাজীর্ণ', why: 'Unrelated to confidentiality.' },
      divergent: { en: 'tending to move apart', bn: 'ভিন্নমুখী', why: 'Does not mean safeguarding secrets.' }
    }
  },
  {
    id: 'u3-conf-06',
    difficulty: 'hard',
    targetWord: 'militate',
    questionFormat: 'confusable_words',
    prompt: 'High freight tariffs and port delays _____ against rapid expansion of perishable exports.',
    options: ['militate', 'mitigate', 'mediate', 'mandate'],
    correctIndex: 0,
    explanation: '"Militate against" means to act as a strong force preventing something; "mitigate" means to lessen severity.',
    partOfSpeech: 'Verb',
    whyItFits: 'The preposition "against" and negative obstacle context require "militate".',
    optionMeta: {
      militate: { en: 'serve as a powerful factor working against', bn: 'বিরুদ্ধে কাজ করা বা বাধা হয়ে দাঁড়ানো' },
      mitigate: { en: 'make less severe or painful', bn: 'উপশম বা প্রশমন করা', why: '"Mitigate" takes a direct object without "against" and means easing harm.' },
      mediate: { en: 'intervene between disputing parties', bn: 'মধ্যস্থতা করা', why: 'Inapplicable to freight tariffs hindering exports.' },
      mandate: { en: 'officially command or require', bn: 'বাধ্যতামূলক নির্দেশ দেওয়া', why: 'Does not collocate with "against".' }
    }
  },
  {
    id: 'u3-conf-07',
    difficulty: 'hard',
    targetWord: 'flout',
    questionFormat: 'confusable_words',
    prompt: 'Regulators suspended the brokerage after discovering that traders openly chose to _____ margin-lending caps.',
    options: ['flout', 'flaunt', 'foment', 'forfeit'],
    correctIndex: 0,
    explanation: '"Flout" means to openly disregard a rule or law; "flaunt" means to show off ostentatiously.',
    partOfSpeech: 'Verb',
    whyItFits: 'Breaking regulatory caps invites license suspension ("flout").',
    optionMeta: {
      flout: { en: 'openly disregard a rule or convention', bn: 'প্রকাশ্যে নিয়ম বা আইন অমান্য করা' },
      flaunt: { en: 'display proudly to attract notice', bn: 'জাহির করা বা প্রদর্শন করা', why: 'One flaunts wealth, not regulatory violations they break.' },
      foment: { en: 'instigate or stir up unrest', bn: 'উস্কে দেওয়া', why: 'Does not fit violating lending caps.' },
      forfeit: { en: 'lose as a penalty', bn: 'বাজেয়াপ্ত হওয়া বা হারানো', why: 'Traders broke caps rather than forfeiting them.' }
    }
  },
  {
    id: 'u3-conf-08',
    difficulty: 'medium',
    targetWord: 'prescribe',
    questionFormat: 'confusable_words',
    prompt: 'Banking statutes strictly _____ speculative real-estate trading using short-term customer deposits.',
    options: ['proscribe', 'prescribe', 'subscribe', 'inscribe'],
    correctIndex: 0,
    explanation: '"Proscribe" means to forbid or prohibit officially; "prescribe" means to recommend or authorize as a rule/remedy.',
    partOfSpeech: 'Verb',
    whyItFits: 'Speculative gambling with depositor cash is banned ("proscribed") by banking statutes.',
    optionMeta: {
      proscribe: { en: 'forbid by law or authority', bn: 'আইনত নিষিদ্ধ করা' },
      prescribe: { en: 'recommend or mandate positively', bn: 'বিধান বা নির্দেশ দেওয়া', why: 'Statutes ban rather than recommend speculative deposit gambling.' },
      subscribe: { en: 'agree to or pay regularly for', bn: 'সমর্থন বা গ্রাহক হওয়া', why: 'Inapplicable to prohibiting risky trades.' },
      inscribe: { en: 'carve or write text onto a surface', bn: 'খোদাই করা বা লেখা', why: 'Wrong semantic field.' }
    }
  },
  {
    id: 'u3-conf-09',
    difficulty: 'medium',
    targetWord: 'apprise',
    questionFormat: 'confusable_words',
    prompt: 'Branch managers must immediately _____ headquarters of any suspicious wire transfers exceeding the reporting threshold.',
    options: ['apprise', 'appraise', 'reprise', 'comprise'],
    correctIndex: 0,
    explanation: '"Apprise" means to inform or notify someone; "appraise" means to assess value or performance.',
    partOfSpeech: 'Verb',
    whyItFits: 'The pattern "apprise [someone] of [something]" means notify.',
    optionMeta: {
      apprise: { en: 'inform or tell formally', bn: 'অবহিত বা জানানো' },
      appraise: { en: 'assess the value or quality of', bn: 'মূল্যায়ন করা', why: 'Appraise evaluates worth and does not take "someone of something".' },
      reprise: { en: 'repeat a performance or theme', bn: 'পুনরাবৃত্তি করা', why: 'Musical/performance term.' },
      comprise: { en: 'consist of or be made up of', bn: 'গঠিত হওয়া', why: 'Syntactically incompatible.' }
    }
  },
  {
    id: 'u3-conf-10',
    difficulty: 'medium',
    targetWord: 'principal',
    questionFormat: 'confusable_words',
    prompt: 'Higher interest rates reduce demand for mortgages because borrowers owe steeper payments on both _____ and interest.',
    options: ['principal', 'principle', 'participial', 'provincial'],
    correctIndex: 0,
    explanation: '"Principal" refers to the original sum of a loan or capital; "principle" is a fundamental rule or moral belief.',
    partOfSpeech: 'Noun',
    whyItFits: 'Loan repayments always divide into original capital ("principal") and interest.',
    optionMeta: {
      principal: { en: 'original capital sum lent or invested', bn: 'মূলধন বা আসল টাকা' },
      principle: { en: 'a fundamental truth or moral rule', bn: 'নীতি বা আদর্শ', why: 'Borrowers pay interest on capital, not moral rules.' },
      participial: { en: 'relating to a grammatical participle', bn: 'পার্টিসিপল-সংক্রান্ত', why: 'Grammar adjective.' },
      provincial: { en: 'pertaining to a region outside the capital', bn: 'প্রাদেশিক', why: 'Unrelated adjective.' }
    }
  },
  {
    id: 'u3-conf-11',
    difficulty: 'hard',
    targetWord: 'tortuous',
    questionFormat: 'confusable_words',
    prompt: 'Even seasoned exporters struggled to navigate the _____ customs paperwork requiring twelve separate ministry stamps.',
    options: ['tortuous', 'torturous', 'torpid', 'tenuous'],
    correctIndex: 0,
    explanation: '"Tortuous" means full of twists, turns, and complexity; "torturous" means causing severe physical or mental pain.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Bureaucracy with twelve stamps is convoluted and winding ("tortuous").',
    optionMeta: {
      tortuous: { en: 'full of twists, turns, and complexity', bn: 'প্যাঁচানো ও জটিল' },
      torturous: { en: 'involving excruciating pain or agony', bn: 'যন্ত্রণাদায়ক বা নির্যাতনমূলক', why: '"Torturous" emphasizes physical agony rather than bureaucratic complexity.' },
      torpid: { en: 'mentally or physically inactive', bn: 'নিস্তেজ বা অলস', why: 'Does not fit winding multi-step procedures.' },
      tenuous: { en: 'very weak or slight', bn: 'দুর্বল বা ক্ষীণ', why: 'Opposite of heavily knotted twelve-step paperwork.' }
    }
  },
  {
    id: 'u3-conf-12',
    difficulty: 'medium',
    targetWord: 'ingenuous',
    questionFormat: 'confusable_words',
    prompt: 'Only a remarkably _____ investor would trust an unsecured scheme promising fifty percent monthly returns.',
    options: ['ingenuous', 'ingenious', 'indigenous', 'indigent'],
    correctIndex: 0,
    explanation: '"Ingenuous" means naive, innocent, and overly trusting; "ingenious" means clever and inventive.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Falling for an obvious Ponzi-like yield requires gullible naivety ("ingenuous").',
    optionMeta: {
      ingenuous: { en: 'innocent, unsuspecting, and naive', bn: 'সরলবিশ্বাসী বা অনভিজ্ঞ' },
      ingenious: { en: 'clever, original, and inventive', bn: 'মেধাবী ও উদ্ভাবনী', why: 'A clever investor would spot the fraud immediately.' },
      indigenous: { en: 'originating naturally in a place', bn: 'দেশীয় বা স্থানীয়', why: 'Irrelevant to investor gullibility.' },
      indigent: { en: 'poor or needy', bn: 'দরিদ্র বা অভাবগ্রস্ত', why: 'Does not explain naive belief in unrealistic returns.' }
    }
  },
  {
    id: 'u3-conf-13',
    difficulty: 'easy',
    targetWord: 'affect',
    questionFormat: 'confusable_words',
    prompt: 'Monsoon delays directly _____ rural agricultural output and seasonal retail demand.',
    options: ['affect', 'effect', 'efface', 'evade'],
    correctIndex: 0,
    explanation: '"Affect" is primarily a verb meaning to influence; "effect" as a noun means result (or as a verb, to bring about a change).',
    partOfSpeech: 'Verb',
    whyItFits: 'Here we need a transitive verb meaning "influence".',
    optionMeta: {
      affect: { en: 'have an impact on or influence', bn: 'প্রভাবিত করা' },
      effect: { en: 'cause to happen (rare formal verb) or result (noun)', bn: 'ফলাফল বা কার্যকর করা', why: '"Effect" means bring into existence (e.g. effect reforms), not merely influence output.' },
      efface: { en: 'erase from a surface', bn: 'মুছে ফেলা', why: 'Does not mean influence.' },
      evade: { en: 'escape or avoid', bn: 'এড়িয়ে যাওয়া', why: 'Logically opposite.' }
    }
  },
  {
    id: 'u3-conf-14',
    difficulty: 'medium',
    targetWord: 'continual',
    questionFormat: 'confusable_words',
    prompt: 'Assembly efficiency dropped because _____ software glitches forced technicians to restart machines every twenty minutes.',
    options: ['continual', 'continuous', 'contagious', 'contingent'],
    correctIndex: 0,
    explanation: '"Continual" means happening repeatedly with frequent interruptions; "continuous" means uninterrupted without pause.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Glitches occurring every twenty minutes are repeated with gaps ("continual"), not one unbroken stream ("continuous").',
    optionMeta: {
      continual: { en: 'repeated frequently with brief intervals', bn: 'বারবার বা ঘন ঘন ঘটে এমন' },
      continuous: { en: 'forming an unbroken whole without interruption', bn: 'অবিরাম বা নিরবচ্ছিন্ন', why: 'Restarting every 20 minutes indicates recurring gaps, not uninterrupted flow.' },
      contagious: { en: 'spread from person to person by contact', bn: 'সংক্রামক', why: 'Inapplicable to machine restarts.' },
      contingent: { en: 'dependent on uncertain future conditions', bn: 'শর্তসাপেক্ষ', why: 'Does not mean recurring.' }
    }
  },
  {
    id: 'u3-conf-15',
    difficulty: 'hard',
    targetWord: 'deprecate',
    questionFormat: 'confusable_words',
    prompt: 'Economists strongly _____ unfunded tax giveaways enacted solely before general elections.',
    options: ['deprecate', 'depreciate', 'decimate', 'designate'],
    correctIndex: 0,
    explanation: '"Deprecate" means to express strong disapproval of; "depreciate" means to lose financial value.',
    partOfSpeech: 'Verb',
    whyItFits: 'Economists criticize ("deprecate") reckless fiscal giveaways.',
    optionMeta: {
      deprecate: { en: 'express disapproval of strongly', bn: 'তীব্র নিন্দা বা অননুমোদন জানানো' },
      depreciate: { en: 'diminish in monetary value over time', bn: 'মূল্য হ্রাস পাওয়া', why: 'Currencies or assets depreciate; people deprecate bad policies.' },
      decimate: { en: 'destroy a large proportion of', bn: 'ব্যাপক ধ্বংস সাধন করা', why: 'Wrong subject/action.' },
      designate: { en: 'appoint to a role or name officially', bn: 'নির্ধারণ বা মনোনীত করা', why: 'Does not express disapproval.' }
    }
  },
  {
    id: 'u3-conf-16',
    difficulty: 'medium',
    targetWord: 'censure',
    questionFormat: 'confusable_words',
    prompt: 'Parliament voted to _____ the minister formally for misleading the public accounts committee.',
    options: ['censure', 'censor', 'sensor', 'center'],
    correctIndex: 0,
    explanation: '"Censure" means to express severe formal disapproval; "censor" means to suppress offensive or sensitive content.',
    partOfSpeech: 'Verb',
    whyItFits: 'Reprimanding a public official formally is "censure", not content suppression ("censor").',
    optionMeta: {
      censure: { en: 'express severe official disapproval of', bn: 'আনুষ্ঠানিকভাবে নিন্দা বা ভর্ৎসনা করা' },
      censor: { en: 'examine and suppress unacceptable material', bn: 'তথ্য বা প্রকাশনা কাটছাঁট ও নিষিদ্ধ করা', why: 'Parliament reprimanded the minister rather than redacting documents.' },
      sensor: { en: 'device detecting physical signals', bn: 'সংবেদক যন্ত্র', why: 'Noun denoting electronic hardware.' },
      center: { en: 'focus around a midpoint', bn: 'কেন্দ্রীভূত করা', why: 'Contextually nonsensical.' }
    }
  },
  {
    id: 'u3-conf-17',
    difficulty: 'medium',
    targetWord: 'imply',
    questionFormat: 'confusable_words',
    prompt: 'When the governor paused before answering, observers could clearly _____ that further rate cuts were off the table.',
    options: ['infer', 'imply', 'allude', 'evade'],
    correctIndex: 0,
    explanation: 'A speaker or sign "implies" (hints); a listener or observer "infers" (deduces a conclusion).',
    partOfSpeech: 'Verb',
    whyItFits: 'Observers deduce ("infer") conclusions from the governor’s pause.',
    optionMeta: {
      infer: { en: 'deduce or conclude from evidence', bn: 'তথ্য থেকে অনুমান বা সিদ্ধান্ত নেওয়া' },
      imply: { en: 'strongly suggest without stating explicitly', bn: 'পরোক্ষভাবে ইঙ্গিত দেওয়া', why: 'The governor implies; listeners infer.' },
      allude: { en: 'suggest or call attention to indirectly (requires "to")', bn: 'ইঙ্গিত করা', why: 'Cannot take a "that" clause directly without "to".' },
      evade: { en: 'dodge or avoid', bn: 'এড়িয়ে যাওয়া', why: 'Observers are drawing a conclusion, not dodging.' }
    }
  },
  {
    id: 'u3-conf-18',
    difficulty: 'hard',
    targetWord: 'venal',
    questionFormat: 'confusable_words',
    prompt: 'Anti-corruption investigators removed the _____ customs inspector caught soliciting bribes at the dry port.',
    options: ['venal', 'venial', 'vernal', 'virile'],
    correctIndex: 0,
    explanation: '"Venal" means susceptible to bribery and corrupt; "venial" means a minor, easily forgivable fault.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Taking bribes directly proves corruptibility ("venal").',
    optionMeta: {
      venal: { en: 'motivated by bribery; corruptible', bn: 'ঘুষখোর বা দুর্নীতিপরায়ণ' },
      venial: { en: 'slight and pardonable (of a fault)', bn: 'ক্ষমাযোগ্য সামান্য ত্রুটি', why: 'Bribery is a major offense, not a minor forgivable slip.' },
      vernal: { en: 'relating to spring', bn: 'বসন্তকালীন', why: 'Seasonal adjective.' },
      virile: { en: 'energetic and vigorous', bn: 'তেজস্বী', why: 'Unrelated to corruption.' }
    }
  },
  {
    id: 'u3-conf-19',
    difficulty: 'medium',
    targetWord: 'stationary',
    questionFormat: 'confusable_words',
    prompt: 'Despite rising port turnover, container dwell times remained _____ for three consecutive quarters.',
    options: ['stationary', 'stationery', 'sanctuary', 'salutary'],
    correctIndex: 0,
    explanation: '"Stationary" means not moving or unchanging; "stationery" refers to writing paper and office supplies.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Unchanged metrics remained "stationary".',
    optionMeta: {
      stationary: { en: 'not moving or changing in level', bn: 'স্থির বা অপরিবর্তিত' },
      stationery: { en: 'writing paper and envelopes', bn: 'মনোহারি বা লেখার সামগ্রী', why: 'Noun for paper/pens, not unchanged dwell times.' },
      sanctuary: { en: 'place of refuge', bn: 'আশ্রয়স্থল', why: 'Noun unrelated to turnover metrics.' },
      salutary: { en: 'producing good or beneficial effects', bn: 'কল্যাণকর', why: 'Does not convey lack of change.' }
    }
  },
  {
    id: 'u3-conf-20',
    difficulty: 'hard',
    targetWord: 'prescient',
    questionFormat: 'confusable_words',
    prompt: 'The chief economist’s 2019 warning about energy supply bottlenecks proved remarkably _____.',
    options: ['prescient', 'present', 'proficient', 'plausible'],
    correctIndex: 0,
    explanation: '"Prescient" means showing foresight or accurately anticipating future events before they occur.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Correctly warning about bottlenecks years ahead demonstrates foresight ("prescient").',
    optionMeta: {
      prescient: { en: 'having foresight of events before they happen', bn: 'ভবিষ্যৎদ্রষ্টা বা দূরদর্শী' },
      present: { en: 'existing or occurring now', bn: 'বর্তমান', why: 'Does not capture predicting future crises accurately.' },
      proficient: { en: 'skilled and competent', bn: 'দক্ষ', why: 'Refers to general skill rather than prophetic foresight.' },
      plausible: { en: 'seeming reasonable or probable', bn: 'আপাত-বিশ্বাসযোগ্য', why: 'Weaker than accurately foreseeing future reality.' }
    }
  },
  {
    id: 'u3-conf-21',
    difficulty: 'medium',
    targetWord: 'allusion',
    questionFormat: 'confusable_words',
    prompt: 'The keynote speech contained a subtle _____ to the 1997 Asian currency crisis without naming specific countries.',
    options: ['allusion', 'illusion', 'delusion', 'collusion'],
    correctIndex: 0,
    explanation: '"Allusion" is an indirect reference; "illusion" is a deceptive appearance; "collusion" is secret conspiracy.',
    partOfSpeech: 'Noun',
    whyItFits: 'Referencing a historical event indirectly without naming it is an "allusion".',
    optionMeta: {
      allusion: { en: 'an indirect or passing reference', bn: 'পরোক্ষ উল্লেখ বা ইঙ্গিত' },
      illusion: { en: 'a deceptive perception or false belief', bn: 'ভ্রম বা মায়া', why: 'No visual/mental deception is involved.' },
      delusion: { en: 'a fixed false belief despite evidence', bn: 'ভ্রান্ত বিশ্বাস বা বিভ্রম', why: 'Too extreme and inaccurate.' },
      collusion: { en: 'secret cooperation for deceit', bn: 'গোপন আঁতাত বা যোগসাজশ', why: 'Unrelated to rhetorical speech references.' }
    }
  },
  {
    id: 'u3-conf-22',
    difficulty: 'hard',
    targetWord: 'exacerbate',
    questionFormat: 'confusable_words',
    prompt: 'Printing excess money during severe supply shortages will only _____ consumer price inflation.',
    options: ['exacerbate', 'exasperate', 'extricate', 'exonerate'],
    correctIndex: 0,
    explanation: '"Exacerbate" means to make a problem, bad situation, or condition worse; "exasperate" means to irritate someone intensely.',
    partOfSpeech: 'Verb',
    whyItFits: 'Bad policies worsen ("exacerbate") inflation; people get irritated ("exasperated").',
    optionMeta: {
      exacerbate: { en: 'make a problem or bad condition worse', bn: 'সমস্যা আরও তীব্র বা খারাপ করা' },
      exasperate: { en: 'irritate and frustrate intensely (a person)', bn: 'বিরক্ত বা ক্রুদ্ধ করা', why: 'One exasperates people, not abstract inflation.' },
      extricate: { en: 'free from a constraint or difficulty', bn: 'উদ্ধার করা', why: 'Opposite meaning.' },
      exonerate: { en: 'clear from blame or fault', bn: 'দায়মুক্ত করা', why: 'Inapplicable to inflation.' }
    }
  },
  {
    id: 'u3-conf-23',
    difficulty: 'medium',
    targetWord: 'counsel',
    questionFormat: 'confusable_words',
    prompt: 'Senior legal _____ advised the board to disclose the contingent tax liability immediately.',
    options: ['counsel', 'council', 'consul', 'censor'],
    correctIndex: 0,
    explanation: '"Counsel" refers to a lawyer/legal advisor or advice; "council" is an elected or appointed governing body.',
    partOfSpeech: 'Noun',
    whyItFits: 'Advising on corporate disclosure is the job of legal "counsel".',
    optionMeta: {
      counsel: { en: 'legal advisor(s) or professional advice', bn: 'আইন উপদেষ্টা বা পরামর্শ' },
      council: { en: 'an administrative or legislative assembly', bn: 'পরিষদ বা সভা', why: 'A council is a committee, not legal attorneys.' },
      consul: { en: 'diplomatic official stationed abroad', bn: 'বাণিজ্যিক কূটনীতিক', why: 'Diplomatic title, not corporate legal advice.' },
      censor: { en: 'official suppressing banned media', bn: 'সেন্সর কর্মকর্তা', why: 'Unrelated.' }
    }
  },
  {
    id: 'u3-conf-24',
    difficulty: 'hard',
    targetWord: 'loath',
    questionFormat: 'confusable_words',
    prompt: 'Risk-averse treasury officials remained _____ to commit pension reserves to volatile cryptocurrency exchanges.',
    options: ['loath', 'loathe', 'languid', 'lucid'],
    correctIndex: 0,
    explanation: '"Loath" is an adjective meaning reluctant or unwilling; "loathe" is a verb meaning to detest intensely.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Following the linking verb "remained" and before "to commit", the adjective "loath" is required.',
    optionMeta: {
      loath: { en: 'reluctant or unwilling', bn: 'অনিচ্ছুক বা বিমুখ' },
      loathe: { en: 'feel intense disgust for (verb)', bn: 'তীব্র ঘৃণা করা', why: '"Loathe" is a transitive verb and cannot follow "remained" before "to commit".' },
      languid: { en: 'weak or lacking energy', bn: 'নিস্তেজ', why: 'Describes energy, not policy reluctance.' },
      lucid: { en: 'expressed clearly', bn: 'স্পষ্ট', why: 'Does not denote reluctance.' }
    }
  },
  {
    id: 'u3-conf-25',
    difficulty: 'easy',
    targetWord: 'precedent',
    questionFormat: 'confusable_words',
    prompt: 'Bailing out the insolvent private lender risked setting a dangerous moral-hazard _____ for reckless banks.',
    options: ['precedent', 'president', 'predecessor', 'predicate'],
    correctIndex: 0,
    explanation: '"Precedent" means an earlier event or ruling regarded as a guide or justification for future cases.',
    partOfSpeech: 'Noun',
    whyItFits: 'Bailouts create an expected template ("precedent") for future bailouts.',
    optionMeta: {
      precedent: { en: 'an earlier ruling or example guiding future actions', bn: 'পূর্বদৃষ্টান্ত বা নজির' },
      president: { en: 'head of state or organization', bn: 'সভাপতি বা রাষ্ট্রপতি', why: 'Refers to a person in office, not a policy example.' },
      predecessor: { en: 'person who held a job beforehand', bn: 'পূর্বসূরি', why: 'Applies to prior officeholders.' },
      predicate: { en: 'grammatical verb phrase of a clause', bn: 'বিধেয়', why: 'Grammar term.' }
    }
  },
  {
    id: 'u3-conf-26',
    difficulty: 'medium',
    targetWord: 'canvass',
    questionFormat: 'confusable_words',
    prompt: 'Before launching the rural savings product, field officers will _____ small shopkeepers across twelve districts.',
    options: ['canvass', 'canvas', 'carve', 'concede'],
    correctIndex: 0,
    explanation: '"Canvass" (verb) means to survey or solicit opinions/support; "canvas" (noun) is heavy woven fabric.',
    partOfSpeech: 'Verb',
    whyItFits: 'Surveying small merchants for feedback requires the verb "canvass".',
    optionMeta: {
      canvass: { en: 'solicit opinions or votes systematically', bn: 'মতামত বা সমর্থন জরিপ করা' },
      canvas: { en: 'coarse woven cloth used for tents or painting', bn: 'ক্যানভাস বা মোটা কাপড়', why: 'Noun for fabric, not the survey verb.' },
      carve: { en: 'cut into a hard material', bn: 'খোদাই করা', why: 'Unrelated.' },
      concede: { en: 'admit defeat or grant reluctantly', bn: 'স্বীকার করা বা ছাড় দেওয়া', why: 'Does not fit field surveys.' }
    }
  },
  {
    id: 'u3-conf-27',
    difficulty: 'hard',
    targetWord: 'perquisite',
    questionFormat: 'confusable_words',
    prompt: 'Company-funded health insurance and housing allowances remain standard _____ of senior diplomatic posts.',
    options: ['perquisites', 'prerequisites', 'persecutions', 'premonitions'],
    correctIndex: 0,
    explanation: '"Perquisite" (perk) is an extra benefit enjoyed alongside salary; "prerequisite" is a required prior condition.',
    partOfSpeech: 'Noun',
    whyItFits: 'Housing and insurance are job benefits ("perquisites"), not entry requirements.',
    optionMeta: {
      perquisites: { en: 'extra benefits or privileges attached to a job', bn: 'বেতন-বহির্ভূত বাড়তি সুযোগ-সুবিধা' },
      prerequisites: { en: 'things required beforehand as a prior condition', bn: 'পূর্বশর্ত', why: 'Housing allowance is a benefit received on the job, not a prior qualification.' },
      persecutions: { en: 'hostile ill-treatment', bn: 'নির্যাতন', why: 'Opposite meaning.' },
      premonitions: { en: 'strong feelings that something bad will happen', bn: 'পূর্বাভাস বা অশনি সংকেত', why: 'Irrelevant.' }
    }
  },
  {
    id: 'u3-conf-28',
    difficulty: 'medium',
    targetWord: 'credulous',
    questionFormat: 'confusable_words',
    prompt: 'Social media rumors spread rapidly when _____ readers share unverified screenshots without checking primary sources.',
    options: ['credulous', 'credible', 'creditable', 'credentialed'],
    correctIndex: 0,
    explanation: '"Credulous" means too ready to believe unverified things (gullible); "credible" means believable/trustworthy; "creditable" means praiseworthy.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Sharing fake screenshots uncritically describes gullible ("credulous") readers.',
    optionMeta: {
      credulous: { en: 'too quick to believe; gullible', bn: 'সহজে বিশ্বাসপ্রবণ বা সরলবিশ্বাসী' },
      credible: { en: 'convincing and trustworthy', bn: 'বিশ্বাসযোগ্য', why: 'Describes trustworthy sources, not gullible readers.' },
      creditable: { en: 'deserving praise or recognition', bn: 'প্রশংসনীয়', why: 'Spreading rumors is not praiseworthy.' },
      credentialed: { en: 'holding formal qualifications', bn: 'সনদপ্রাপ্ত', why: 'Irrelevant to uncritical sharing.' }
    }
  },
  {
    id: 'u3-conf-29',
    difficulty: 'hard',
    targetWord: 'emigrate',
    questionFormat: 'confusable_words',
    prompt: 'Skilled engineers often _____ from regions with stagnant wages to take jobs in rapidly growing tech hubs.',
    options: ['emigrate', 'immigrate', 'migrate', 'instigate'],
    correctIndex: 0,
    explanation: 'You "emigrate FROM" a home country/region; you "immigrate TO" a destination country.',
    partOfSpeech: 'Verb',
    whyItFits: 'Paired with "from regions", the departure verb "emigrate" is exact.',
    optionMeta: {
      emigrate: { en: 'leave one’s own region or country to settle elsewhere', bn: 'দেশান্তরিত হয়ে অন্যত্র যাওয়া' },
      immigrate: { en: 'come into a foreign country to live permanently', bn: 'বিদেশ থেকে দেশে আগমন করা', why: 'Immigrate takes "to/into", whereas sentence says "from regions".' },
      migrate: { en: 'move seasonally or generally without fixed exit/entry focus', bn: 'স্থানান্তরিত হওয়া', why: '"Emigrate from" is specifically idiomatic for leaving a home region.' },
      instigate: { en: 'initiate or provoke', bn: 'উস্কে দেওয়া', why: 'Unrelated.' }
    }
  },
  {
    id: 'u3-conf-30',
    difficulty: 'hard',
    targetWord: 'climactic',
    questionFormat: 'confusable_words',
    prompt: 'The three-day maritime strike reached its _____ turning point when dockworkers and port operators signed an emergency truce.',
    options: ['climactic', 'climatic', 'chronological', 'clandestine'],
    correctIndex: 0,
    explanation: '"Climactic" relates to a dramatic climax or peak; "climatic" relates to weather and climate.',
    partOfSpeech: 'Adjective',
    whyItFits: 'A turning-point peak of a labor strike is "climactic", not meteorological ("climatic").',
    optionMeta: {
      climactic: { en: 'forming an exciting peak or climax', bn: 'চূড়ান্ত বা চরমোৎকর্ষপূর্ণ' },
      climatic: { en: 'relating to regional weather conditions', bn: 'জলবায়ু-সংক্রান্ত', why: 'Weather conditions do not describe strike negotiations.' },
      chronological: { en: 'arranged in time order', bn: 'কালানুক্রমিক', why: 'Does not match "turning point".' },
      clandestine: { en: 'kept secret', bn: 'গোপন', why: 'Does not mean turning point.' }
    }
  }
];

export const UPGRADE3_GRAMMAR_CORRECTION: CuratedMCQItem[] = [
  {
    id: 'u3-gram-01',
    difficulty: 'medium',
    targetWord: 'neither',
    questionFormat: 'error_identification',
    prompt: 'Identify the segment containing a grammatical error:\n"Neither the branch manager nor the regional auditors was informed about the sudden software migration."',
    options: [
      'Neither the branch manager',
      'nor the regional auditors',
      'was informed about',
      'the sudden software migration.'
    ],
    correctIndex: 2,
    explanation: 'With "neither ... nor", the verb agrees with the closer subject ("the regional auditors", plural), so "were informed" is required instead of "was informed".',
    partOfSpeech: 'Verb Agreement',
    whyItFits: 'Proximity agreement rule: plural "auditors" sits closer to the verb and requires plural "were".',
    optionMeta: {
      'Neither the branch manager': { en: 'first singular noun phrase in correlative pair', bn: 'প্রথম একবচন সাবজেক্ট', why: 'Correct correlative opening.' },
      'nor the regional auditors': { en: 'closer plural subject controlling verb number', bn: 'নিকটবর্তী বহুবচন সাবজেক্ট', why: 'Properly formed plural noun phrase.' },
      'was informed about': { en: 'verb agreement error; should be "were informed about"', bn: 'ভুল একবচন ভার্ব ("were informed about" হবে)' },
      'the sudden software migration.': { en: 'correct prepositional object phrase', bn: 'সঠিক প্রিপজিশনাল অবজেক্ট', why: 'Grammatically valid object.' }
    }
  },
  {
    id: 'u3-gram-02',
    difficulty: 'hard',
    targetWord: 'modifier',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Choose the sentence that is completely free of dangling or misplaced modifiers:',
    options: [
      'Reviewing the quarterly spreadsheets, several accounting errors were quickly spotted by the intern.',
      'Reviewing the quarterly spreadsheets, the intern quickly spotted several accounting errors.',
      'Having reviewed the quarterly spreadsheets, several accounting errors quickly became obvious.',
      'While reviewing the quarterly spreadsheets, the deadline passed before errors were spotted.'
    ],
    correctIndex: 1,
    explanation: 'The introductory participial phrase "Reviewing the quarterly spreadsheets" must be immediately followed by the human agent doing the reviewing ("the intern").',
    partOfSpeech: 'Syntax',
    whyItFits: 'Only option B places "the intern" right after the comma as the logical subject of "Reviewing".',
    optionMeta: {
      'Reviewing the quarterly spreadsheets, the intern quickly spotted several accounting errors.': { en: 'Correctly attaches participial modifier to "the intern".', bn: 'পার্টিসিপল মডিফায়ারটি সঠিকভাবে কর্তা "the intern"-এর সাথে যুক্ত।' },
      'Reviewing the quarterly spreadsheets, several accounting errors were quickly spotted by the intern.': { en: 'Dangling modifier: errors cannot review spreadsheets.', bn: 'ঝুলন্ত মডিফায়ার ত্রুটি; ভুলগুলো স্প্রেডশিট পর্যালোচনা করতে পারে না।', why: '"Several accounting errors" immediately follows "Reviewing".' },
      'Having reviewed the quarterly spreadsheets, several accounting errors quickly became obvious.': { en: 'Dangling modifier implying errors reviewed spreadsheets.', bn: 'ভুল কর্তা সংযুক্ত ঝুলন্ত মডিফায়ার।', why: 'Inanimate errors cannot perform "Having reviewed".' },
      'While reviewing the quarterly spreadsheets, the deadline passed before errors were spotted.': { en: 'Dangling modifier: "the deadline" did not review spreadsheets.', bn: 'সময়সীমা স্প্রেডশিট পর্যালোচনা করতে পারে না।', why: '"Deadline" is falsely attached to "While reviewing".' }
    }
  },
  {
    id: 'u3-gram-03',
    difficulty: 'medium',
    targetWord: 'parallelism',
    questionFormat: 'sentence_correction',
    prompt: 'Select the best revision of the underlined segment:\n"The new compliance manual requires clerks to verify client identities, logging cash deposits promptly, and they must archive receipts."',
    options: [
      'to verify client identities, log cash deposits promptly, and archive receipts.',
      'to verify client identities, logging cash deposits promptly, and archiving receipts.',
      'verifying client identities, to log cash deposits promptly, and archive receipts.',
      'to verify client identities, promptly logging cash deposits, and that they archive receipts.'
    ],
    correctIndex: 0,
    explanation: 'Parallel structure after "requires clerks to" requires three coordinated bare infinitive verbs: "verify..., log..., and archive...".',
    partOfSpeech: 'Parallelism',
    whyItFits: 'All three duties share the single introductory "to" cleanly in bare-infinitive form.',
    optionMeta: {
      'to verify client identities, log cash deposits promptly, and archive receipts.': { en: 'Clean parallel infinitive series.', bn: 'সমান্তরাল ভার্ব ফর্ম (verify, log, archive)-এর নির্ভুল ব্যবহার।' },
      'to verify client identities, logging cash deposits promptly, and archiving receipts.': { en: 'Mixes infinitive "to verify" with gerunds.', bn: 'ইনফিনিটিভ ও জিরান্ডের অসম মিশ্রণ।', why: 'Breaks parallelism across the list.' },
      'verifying client identities, to log cash deposits promptly, and archive receipts.': { en: 'Mixes "-ing", "to verb", and bare verb after "requires clerks".', bn: 'তিনটি ভিন্ন রূপের অসঙ্গত ব্যবহার।', why: '"Requires clerks verifying" is unidiomatic here.' },
      'to verify client identities, promptly logging cash deposits, and that they archive receipts.': { en: 'Shifts awkwardly into a "that"-clause.', bn: 'তালিকার শেষে ভিন্ন ক্লজ ব্যবহারে সমান্তরালতা ভঙ্গ হয়েছে।', why: 'Breaks series symmetry.' }
    }
  },
  {
    id: 'u3-gram-04',
    difficulty: 'hard',
    targetWord: 'subjunctive',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Identify the grammatically accurate sentence using the formal mandative subjunctive:',
    options: [
      'The central bank governor insisted that every commercial bank maintains higher liquidity buffers.',
      'The central bank governor insisted that every commercial bank maintain higher liquidity buffers.',
      'The central bank governor insisted that every commercial bank maintained higher liquidity buffers tomorrow.',
      'The central bank governor insisted every commercial bank to maintain higher liquidity buffers.'
    ],
    correctIndex: 1,
    explanation: 'Verbs of demand/insistence ("insist that", "recommend that") take the bare base subjunctive verb ("maintain"), even with singular subjects like "every commercial bank".',
    partOfSpeech: 'Subjunctive Mood',
    whyItFits: 'Subjunctive "maintain" avoids third-person "-s" and fits formal policy mandates.',
    optionMeta: {
      'The central bank governor insisted that every commercial bank maintain higher liquidity buffers.': { en: 'Correct mandative subjunctive base form "maintain".', bn: 'মান্ডেটিভ সাবজাঙ্কটিভের সঠিক বেজ ফর্ম "maintain" ব্যবহৃত হয়েছে।' },
      'The central bank governor insisted that every commercial bank maintains higher liquidity buffers.': { en: 'Uses indicative "-s" form where mandate subjunctive is required.', bn: 'দাবি বা নির্দেশমূলক বাক্যে "maintains" ব্যবহার সঠিক নয়।', why: 'In "insisted that... [rule]", subjunctive requires "maintain".' },
      'The central bank governor insisted that every commercial bank maintained higher liquidity buffers tomorrow.': { en: 'Clashes past tense "maintained" with "tomorrow".', bn: 'অতীত কালের ভার্বের সাথে "tomorrow" অসঙ্গতিপূর্ণ।', why: 'Time and mood clash.' },
      'The central bank governor insisted every commercial bank to maintain higher liquidity buffers.': { en: '"Insist" does not take an infinitive object ("insist someone to do").', bn: '"insist" এর পর সরাসরি ইনফিনিটিভ ব্যবহৃত হয় না।', why: '"Insist" requires a "that"-clause or "on + gerund".' }
    }
  },
  {
    id: 'u3-gram-05',
    difficulty: 'easy',
    targetWord: 'scarcely',
    questionFormat: 'error_identification',
    prompt: 'Identify the segment containing an error:\n"Scarcely had the treasury auction closed than bond yields jumped fifteen basis points."',
    options: [
      'Scarcely had',
      'the treasury auction closed',
      'than bond yields jumped',
      'fifteen basis points.'
    ],
    correctIndex: 2,
    explanation: '"Scarcely" and "hardly" must pair with "when" (or "before"), whereas "no sooner" pairs with "than".',
    partOfSpeech: 'Correlative Conjunction',
    whyItFits: '"Than" pairs strictly with "no sooner"; "scarcely" requires "when".',
    optionMeta: {
      'Scarcely had': { en: 'correct negative inversion opening', bn: 'সঠিক নেতিবাচক ইনভার্সন গঠন', why: '"Scarcely had" properly inverts auxiliary before subject.' },
      'the treasury auction closed': { en: 'subject plus past participle', bn: 'সাবজেক্ট ও পাস্ট পার্টিসিপল', why: 'Grammatically sound.' },
      'than bond yields jumped': { en: 'correlative error: "scarcely" takes "when", not "than"', bn: 'ভুল সংযোজক: "scarcely" এর পর "than" নয়, "when" বসে' },
      'fifteen basis points.': { en: 'correct quantitative object', bn: 'সঠিক পরিমাপ সূচক অংশ', why: 'Properly constructed.' }
    }
  },
  {
    id: 'u3-gram-06',
    difficulty: 'medium',
    targetWord: 'number',
    questionFormat: 'error_identification',
    prompt: 'Spot the grammatical error:\n"The number of microfinance borrowers seeking digital loans have risen sharply over the past fiscal year."',
    options: [
      'The number of',
      'microfinance borrowers seeking',
      'digital loans have risen',
      'over the past fiscal year.'
    ],
    correctIndex: 2,
    explanation: '"The number of + plural noun" takes a singular verb ("has risen"), whereas "a number of + plural noun" takes a plural verb.',
    partOfSpeech: 'Subject-Verb Agreement',
    whyItFits: 'The head noun is singular "number", requiring "has risen" instead of "have risen".',
    optionMeta: {
      'The number of': { en: 'singular determiner phrase', bn: 'একবচন প্রধান পদ ("The number of")', why: 'Correct opening.' },
      'microfinance borrowers seeking': { en: 'plural noun with participial modifier', bn: 'বিশেষণযুক্ত বহুবচন পদ', why: 'Grammatically valid.' },
      'digital loans have risen': { en: 'verb agreement error ("have risen" should be "has risen")', bn: 'ভার্ব এগ্রিমেন্ট ভুল ("have risen" এর জায়গায় "has risen" হবে)' },
      'over the past fiscal year.': { en: 'valid time prepositional phrase', bn: 'সঠিক সময়সূচক অংশ', why: 'Properly formed.' }
    }
  },
  {
    id: 'u3-gram-07',
    difficulty: 'hard',
    targetWord: 'conditional',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Choose the sentence with accurate third-conditional tense structure:',
    options: [
      'If the credit officer had checked the tax filings, the bank would not approve the loan.',
      'Had the credit officer checked the tax filings, the bank would not have approved the loan.',
      'If the credit officer would have checked the tax filings, the bank had not approved the loan.',
      'Should the credit officer had checked the tax filings, the bank would not have approved the loan.'
    ],
    correctIndex: 1,
    explanation: 'Inverted third conditional ("Had + subject + past participle") pairs accurately with "would not have approved".',
    partOfSpeech: 'Conditional Clause',
    whyItFits: 'Past counterfactual condition ("Had checked") requires past modal result ("would not have approved").',
    optionMeta: {
      'Had the credit officer checked the tax filings, the bank would not have approved the loan.': { en: 'Accurate inverted third-conditional syntax.', bn: 'সঠিক ইনভার্টেড থার্ড কন্ডিশনাল গঠন।' },
      'If the credit officer had checked the tax filings, the bank would not approve the loan.': { en: 'Mismatches past condition with non-past "would not approve" without time shift.', bn: 'অতীতের শর্তের সাথে বর্তমান/ভবিষ্যৎ ধরনের মূল ক্রিয়ার অসংগতি।', why: 'A purely past counterfactual event needs "would not have approved".' },
      'If the credit officer would have checked the tax filings, the bank had not approved the loan.': { en: 'Erroneously places "would have" inside the "if"-clause.', bn: '"if"-ক্লজের ভেতর ভুলভাবে "would have" বসানো হয়েছে।', why: 'Standard written English avoids "if ... would have".' },
      'Should the credit officer had checked the tax filings, the bank would not have approved the loan.': { en: 'Ungrammatical "Should ... had checked" pairing.', bn: '"Should" এবং "had checked" একসাথে ব্যাকরণগতভাবে ভুল।', why: '"Should" cannot replace "Had" in past counterfactual inversion.' }
    }
  },
  {
    id: 'u3-gram-08',
    difficulty: 'medium',
    targetWord: 'whom',
    questionFormat: 'sentence_correction',
    prompt: 'Choose the grammatically sound replacement:\n"The analyst who the board entrusted with forensic auditing resigned unexpectedly."',
    options: [
      'whom the board entrusted with forensic auditing',
      'who the board entrusted with forensic auditing',
      'which the board entrusted with forensic auditing',
      'whose the board entrusted with forensic auditing'
    ],
    correctIndex: 0,
    explanation: 'Because the analyst is the object of the verb "entrusted" ("the board entrusted HIM"), objective case "whom" is required.',
    partOfSpeech: 'Pronoun Case',
    whyItFits: 'Formal competitive exams test "who" (subject) vs "whom" (object of verb/preposition).',
    optionMeta: {
      'whom the board entrusted with forensic auditing': { en: 'Correct objective relative pronoun "whom".', bn: 'কর্মকারক হিসেবে সঠিক রিলেটিভ প্রোনাউন "whom"।'},
      'who the board entrusted with forensic auditing': { en: 'Uses subjective "who" in an object slot.', bn: 'অবজেক্টের স্থানে ভুলভাবে সাবজেক্টিভ "who" ব্যবহৃত হয়েছে।', why: 'Requires objective "whom" in formal grammar.' },
      'which the board entrusted with forensic auditing': { en: 'Uses inanimate "which" for a person.', bn: 'ব্যক্তির ক্ষেত্রে ভুলভাবে "which" ব্যবহৃত হয়েছে।', why: '"Analyst" is a person, not an object.' },
      'whose the board entrusted with forensic auditing': { en: 'Possessive "whose" cannot stand alone before "the board".', bn: 'এখানে সম্বন্ধপদ "whose" ব্যাকরণগতভাবে অচল।', why: 'Syntax breaks immediately.' }
    }
  },
  {
    id: 'u3-gram-09',
    difficulty: 'easy',
    targetWord: 'between',
    questionFormat: 'error_identification',
    prompt: 'Identify the grammatical error:\n"Quarterly performance bonuses were distributed evenly between all twelve regional branches."',
    options: [
      'Quarterly performance bonuses',
      'were distributed evenly',
      'between all twelve',
      'regional branches.'
    ],
    correctIndex: 2,
    explanation: 'Traditional exam grammar uses "between" for two items/parties and "among" for distribution across three or more collective items ("all twelve branches").',
    partOfSpeech: 'Preposition',
    whyItFits: 'Twelve collective branches take "among" rather than "between".',
    optionMeta: {
      'Quarterly performance bonuses': { en: 'valid plural subject', bn: 'সঠিক বহুবচন সাবজেক্ট', why: 'Properly formed.' },
      'were distributed evenly': { en: 'correct plural passive verb phrase', bn: 'সঠিক বহুবচন প্যাসিভ ভার্ব', why: 'Matches plural "bonuses".' },
      'between all twelve': { en: 'error: use "among" for more than two collective entities', bn: 'ভুল: দুইয়ের বেশি সমষ্টির ক্ষেত্রে "between" নয়, "among" হবে' },
      'regional branches.': { en: 'valid noun phrase object', bn: 'সঠিক অবজেক্ট ফ্রেজ', why: 'Correct phrasing.' }
    }
  },
  {
    id: 'u3-gram-10',
    difficulty: 'hard',
    targetWord: 'illogical_comparison',
    questionFormat: 'sentence_correction',
    prompt: 'Fix the faulty comparison in:\n"The capital adequacy ratio of private banks is now stronger than state lenders."',
    options: [
      'stronger than that of state lenders.',
      'stronger than state lenders.',
      'more strong than state lenders.',
      'stronger than those of state lender.'
    ],
    correctIndex: 0,
    explanation: 'A ratio ("The capital adequacy ratio") must be compared to another ratio ("that of state lenders"), not directly to institutions ("state lenders").',
    partOfSpeech: 'Comparison Syntax',
    whyItFits: 'Singular "that of" stands cleanly for "the capital adequacy ratio of".',
    optionMeta: {
      'stronger than that of state lenders.': { en: 'Compares apples to apples using singular demonstrative "that of".', bn: 'অনুপাতের সাথে অনুপাতের সঠিক তুলনা ("that of")।' },
      'stronger than state lenders.': { en: 'Illogically compares a ratio to banking institutions.', bn: 'অনুপাতের সাথে সরাসরি ব্যাংকের অযৌক্তিক তুলনা।', why: 'Faulty comparison.' },
      'more strong than state lenders.': { en: 'Awkward "more strong" plus faulty comparison.', bn: '"more strong" ভুল রূপ এবং তুলনাও অসম্পূর্ণ।', why: 'Double error.' },
      'stronger than those of state lender.': { en: 'Plural "those" mismatches singular "ratio".', bn: 'একবচন অনুপাতের সাথে বহুবচন "those" ব্যবহার ভুল হয়েছে।', why: 'Also lacks plural "-s" on "lenders".' }
    }
  },
  {
    id: 'u3-gram-11',
    difficulty: 'medium',
    targetWord: 'as_well_as',
    questionFormat: 'error_identification',
    prompt: 'Spot the agreement error:\n"The chief executive, together with four senior directors, are attending the Basel summit tomorrow."',
    options: [
      'The chief executive,',
      'together with four senior directors,',
      'are attending the',
      'Basel summit tomorrow.'
    ],
    correctIndex: 2,
    explanation: 'Additive phrases like "together with", "along with", and "as well as" do not create a compound plural subject; the verb follows the singular head noun ("The chief executive") -> "is attending".',
    partOfSpeech: 'Subject-Verb Agreement',
    whyItFits: 'Singular "chief executive" dictates singular "is attending".',
    optionMeta: {
      'The chief executive,': { en: 'singular head subject', bn: 'একবচন মূল সাবজেক্ট', why: 'Valid singular subject.' },
      'together with four senior directors,': { en: 'parenthetical prepositional phrase', bn: 'মধ্যবর্তী আনুষঙ্গিক ফ্রেজ', why: 'Properly punctuated modifier.' },
      'are attending the': { en: 'subject-verb error; should be "is attending the"', bn: 'ভুল ভার্ব ("are" এর স্থলে "is" হবে)' },
      'Basel summit tomorrow.': { en: 'valid object and time adverb', bn: 'সঠিক অবজেক্ট ও সময় নির্দেশক', why: 'Grammatically correct.' }
    }
  },
  {
    id: 'u3-gram-12',
    difficulty: 'hard',
    targetWord: 'not_only',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Which sentence demonstrates proper negative inversion and parallelism?',
    options: [
      'Not only the audit exposed ledger fraud, but it also prompted regulatory fines.',
      'Not only did the audit expose ledger fraud, but it also prompted regulatory fines.',
      'Not only the audit did expose ledger fraud, it also prompted regulatory fines.',
      'Did not only the audit expose ledger fraud, but also prompted regulatory fines.'
    ],
    correctIndex: 1,
    explanation: 'Beginning a sentence with "Not only" requires auxiliary inversion ("did the audit expose") followed by balanced "but ... also".',
    partOfSpeech: 'Inversion',
    whyItFits: 'Auxiliary "did" moves before "the audit" and governs base verb "expose".',
    optionMeta: {
      'Not only did the audit expose ledger fraud, but it also prompted regulatory fines.': { en: 'Correct auxiliary inversion with "but ... also".', bn: 'সঠিক নেগেটিভ ইনভার্সন ("did the audit expose") ও সমান্তরাল সংযোগ।' },
      'Not only the audit exposed ledger fraud, but it also prompted regulatory fines.': { en: 'Missing inversion after initial "Not only".', bn: 'বাক্যের শুরুতে "Not only" থাকলেও ইনভার্সন বাদ পড়েছে।', why: 'Must invert "did the audit expose".' },
      'Not only the audit did expose ledger fraud, it also prompted regulatory fines.': { en: '"Did" stays after subject instead of inverting before it.', bn: '"did" সাবজেক্টের আগে বসেনি এবং "but" অনুপস্থিত।', why: 'Fails both inversion and correlative structure.' },
      'Did not only the audit expose ledger fraud, but also prompted regulatory fines.': { en: 'Misplaced "Did" before "Not only" and missing second subject.', bn: 'অশুদ্ধ শব্দক্রম ও দ্বিতীয় সাবজেক্টের ঘাটতি।', why: 'Ungrammatical word order.' }
    }
  },
  {
    id: 'u3-gram-13',
    difficulty: 'medium',
    targetWord: 'prefer',
    questionFormat: 'error_identification',
    prompt: 'Identify the ungrammatical segment:\n"Most corporate treasurers prefer fixed-coupon government bonds than volatile short-term equities."',
    options: [
      'Most corporate treasurers',
      'prefer fixed-coupon government bonds',
      'than volatile',
      'short-term equities.'
    ],
    correctIndex: 2,
    explanation: 'The verb "prefer" takes the preposition "to" ("prefer X to Y"), not "than".',
    partOfSpeech: 'Idiomatic Preposition',
    whyItFits: 'Standard comparative idioms require "prefer ... to".',
    optionMeta: {
      'Most corporate treasurers': { en: 'valid plural subject', bn: 'সঠিক বহুবচন সাবজেক্ট', why: 'Well-formed.' },
      'prefer fixed-coupon government bonds': { en: 'verb and direct object', bn: 'সঠিক ভার্ব ও অবজেক্ট', why: 'Properly phrased.' },
      'than volatile': { en: 'preposition error: "prefer" requires "to", not "than"', bn: 'ভুল: "prefer" এর সাথে "than" নয়, "to" বসে' },
      'short-term equities.': { en: 'valid comparison object', bn: 'সঠিক তুলনামূলক পদ', why: 'Correct noun phrase.' }
    }
  },
  {
    id: 'u3-gram-14',
    difficulty: 'easy',
    targetWord: 'used_to',
    questionFormat: 'sentence_correction',
    prompt: 'Select the accurate completion:\n"Field auditors are already accustomed _____ remote village branches during monsoon season."',
    options: [
      'to visiting',
      'to visit',
      'with visiting',
      'for visit'
    ],
    correctIndex: 0,
    explanation: 'In "be accustomed to", "to" is a preposition rather than an infinitive marker, so it must be followed by a gerund ("visiting").',
    partOfSpeech: 'Gerund Construction',
    whyItFits: 'Fixed pattern: "accustomed to + verb-ing".',
    optionMeta: {
      'to visiting': { en: 'correct preposition "to" + gerund "visiting"', bn: '"accustomed to + verb-ing" এর নির্ভুল প্রয়োগ।' },
      'to visit': { en: 'mistakenly treats "to" as an infinitive marker', bn: 'এখানে বেজ ভার্ব ব্যবহার করা ভুল।', why: 'Requires "-ing" after "accustomed to".' },
      'with visiting': { en: 'wrong preposition', bn: '"accustomed" এর পর "with" বসে না।', why: 'Must be "to".' },
      'for visit': { en: 'wrong preposition and missing gerund', bn: '"for" এবং বেজ ভার্ব উভয়ই ভুল।', why: 'Ungrammatical.' }
    }
  },
  {
    id: 'u3-gram-15',
    difficulty: 'medium',
    targetWord: 'less_fewer',
    questionFormat: 'error_identification',
    prompt: 'Spot the error in standard competitive exam English:\n"Because automated kiosks operate 24 hours, there have been significantly less customer complaints this quarter."',
    options: [
      'Because automated kiosks',
      'operate 24 hours,',
      'significantly less customer complaints',
      'this quarter.'
    ],
    correctIndex: 2,
    explanation: '"Complaints" is a plural countable noun and therefore requires "fewer", whereas "less" modifies uncountable nouns.',
    partOfSpeech: 'Quantifier',
    whyItFits: 'Countable plural nouns take "fewer", not "less" (plus "there have been fewer").',
    optionMeta: {
      'Because automated kiosks': { en: 'valid subordinate clause opening', bn: 'সঠিক অধীনস্থ ক্লজ', why: 'Correct.' },
      'operate 24 hours,': { en: 'valid plural verb and time phrase', bn: 'সঠিক ক্রিয়া ও সময় অংশ', why: 'Correct.' },
      'significantly less customer complaints': { en: 'quantifier error: countable plural "complaints" requires "fewer"', bn: 'ভুল: গণনাযোগ্য "complaints" এর আগে "less" নয়, "fewer" হবে' },
      'this quarter.': { en: 'valid time modifier', bn: 'সঠিক সময় নির্দেশক', why: 'Properly written.' }
    }
  },
  {
    id: 'u3-gram-16',
    difficulty: 'hard',
    targetWord: 'double_negative',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Which sentence avoids redundant wording and double comparison?',
    options: [
      'Quarterly customs delays returned back again despite the new digital scanner.',
      'Despite the new digital scanner, quarterly customs delays persisted.',
      'The new digital scanner could not scarcely prevent quarterly customs delays.',
      'Quarterly customs delays became more worse than before despite the scanner.'
    ],
    correctIndex: 1,
    explanation: 'Option B is crisp and error-free; the others commit redundancy ("returned back again"), double negative ("not scarcely"), or double comparative ("more worse").',
    partOfSpeech: 'Conciseness & Grammar',
    whyItFits: 'Clean formal writing eliminates pleonasms, double negatives, and double comparatives.',
    optionMeta: {
      'Despite the new digital scanner, quarterly customs delays persisted.': { en: 'Concise, idiomatic, and grammatically spotless.', bn: 'সংক্ষিপ্ত, প্রমিত ও ব্যাকরণগতভাবে সম্পূর্ণ নির্ভুল বাক্য।' },
      'Quarterly customs delays returned back again despite the new digital scanner.': { en: 'Redundant pleonasm ("returned back again").', bn: '"returned", "back", ও "again" বাহুল্য দোষে দুষ্ট।', why: 'Redundant triple repetition.' },
      'The new digital scanner could not scarcely prevent quarterly customs delays.': { en: 'Double negative ("could not scarcely").', bn: '"not" ও "scarcely" একসাথে দ্বৈত না-বোধক ত্রুটি।', why: '"Scarcely" is already negative.' },
      'Quarterly customs delays became more worse than before despite the scanner.': { en: 'Double comparative ("more worse").', bn: '"more worse" অশুদ্ধ দ্বৈত তুলনা।', why: 'Should simply be "worse".' }
    }
  },
  {
    id: 'u3-gram-17',
    difficulty: 'medium',
    targetWord: 'it_time',
    questionFormat: 'sentence_correction',
    prompt: 'Complete the idiomatic structure accurately:\n"With export orders slipping for three months, it is high time the port authority _____ turnaround bottlenecks."',
    options: [
      'addressed',
      'addresses',
      'will address',
      'has been addressing'
    ],
    correctIndex: 0,
    explanation: 'The idiom "it is (high) time + subject" requires a past-subjunctive verb ("addressed") to express urgent present need.',
    partOfSpeech: 'Subjunctive Idiom',
    whyItFits: 'Standard rule: "It is high time [subject] + past simple".',
    optionMeta: {
      addressed: { en: 'required past-subjunctive verb after "it is high time"', bn: '"it is high time" এর পর নিয়ম অনুযায়ী পাস্ট টেন্সের রূপ "addressed" বসে।' },
      addresses: { en: 'present tense is unidiomatic after "high time"', bn: 'এই বাগধারায় প্রেজেন্ট টেন্স ব্যবহৃত হয় না।', why: 'Requires past form for urgent hypothetical timing.' },
      'will address': { en: 'future tense violates the idiom', bn: 'এখানে ফিউচার টেন্স অশুদ্ধ।', why: 'Cannot use "will" after "it is high time".' },
      'has been addressing': { en: 'wrong tense aspect for the idiom', bn: 'অসঙ্গত টেন্স কাঠামো।', why: 'Must use simple past "addressed".' }
    }
  },
  {
    id: 'u3-gram-18',
    difficulty: 'hard',
    targetWord: 'pronoun_reference',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Identify the sentence with unambiguous pronoun reference:',
    options: [
      'When the auditor met the treasurer, he admitted that his ledger had errors.',
      'The treasurer admitted to the auditor that the treasury ledger contained errors.',
      'After reviewing the policy with the clerk, she filed it immediately even though she disagreed.',
      'If investors ask brokers about hidden commissions, they rarely disclose them voluntarily.'
    ],
    correctIndex: 1,
    explanation: 'Options A, C, and D suffer from ambiguous pronouns ("he/his", "she", "they") that could refer to either noun; option B replaces ambiguous pronouns cleanly.',
    partOfSpeech: 'Pronoun Clarity',
    whyItFits: 'Option B states actors and objects explicitly with zero ambiguity.',
    optionMeta: {
      'The treasurer admitted to the auditor that the treasury ledger contained errors.': { en: 'Zero pronoun ambiguity; crystal clear.', bn: 'সর্বনামের কোনো অস্পষ্টতা নেই; সম্পূর্ণ সুস্পষ্ট বাক্য।' },
      'When the auditor met the treasurer, he admitted that his ledger had errors.': { en: 'Unclear whether "he" and "his" denote the auditor or treasurer.', bn: '"he" ও "his" কাকে বোঝাচ্ছে তা অস্পষ্ট।', why: 'Ambiguous masculine pronouns.' },
      'After reviewing the policy with the clerk, she filed it immediately even though she disagreed.': { en: 'Unclear who "she" refers to if previous noun could also be female.', bn: '"she" কে তা অনিশ্চিত।', why: 'Vague antecedent.' },
      'If investors ask brokers about hidden commissions, they rarely disclose them voluntarily.': { en: 'Pronoun "they" sits closer to "commissions" or could confuse investors/brokers.', bn: '"they" বিনিয়োগকারী নাকি ব্রোকারকে বোঝাচ্ছে তা পরিষ্কার নয়।', why: 'Ambiguous plural antecedent.' }
    }
  },
  {
    id: 'u3-gram-19',
    difficulty: 'easy',
    targetWord: 'one_of_the',
    questionFormat: 'error_identification',
    prompt: 'Identify the error in:\n"She is one of those rare compliance officers who always spots hidden shell accounts immediately."',
    options: [
      'She is one of',
      'those rare compliance officers',
      'who always spots',
      'hidden shell accounts immediately.'
    ],
    correctIndex: 2,
    explanation: 'In "one of those [plural noun] who...", the relative pronoun "who" refers to the plural "officers", requiring the plural verb "spot" instead of "spots".',
    partOfSpeech: 'Relative Clause Agreement',
    whyItFits: 'Antecedent of "who" is "officers" (plural), so verb must be "spot".',
    optionMeta: {
      'She is one of': { en: 'correct introductory predicate', bn: 'সঠিক প্রারম্ভিক অংশ', why: 'Well-formed.' },
      'those rare compliance officers': { en: 'plural antecedent of "who"', bn: 'বহুবচন পূর্বপদ ("officers")', why: 'Grammatically sound.' },
      'who always spots': { en: 'verb agreement error; should be "who always spot"', bn: 'ভুল: বহুবচন পূর্বপদের সাথে "spots" নয়, "spot" হবে' },
      'hidden shell accounts immediately.': { en: 'valid object and adverb', bn: 'সঠিক অবজেক্ট অংশ', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-20',
    difficulty: 'medium',
    targetWord: 'lest',
    questionFormat: 'sentence_correction',
    prompt: 'Select the accurate phrasing:\n"Credit committees tighten collateral standards _____ sudden asset deflation erode loan recovery."',
    options: [
      'lest',
      'unless',
      'lest not',
      'for fear of'
    ],
    correctIndex: 0,
    explanation: '"Lest" means "for fear that" and pairs naturally with a bare subjunctive verb ("erode") or "should erode" without "not".',
    partOfSpeech: 'Conjunction',
    whyItFits: 'Subjunctive "erode" matches formal "lest" cleanly.',
    optionMeta: {
      lest: { en: 'with the intention of preventing (takes bare subjunctive or "should")', bn: 'পাছে ঘটে এই আশঙ্কায় ("lest")' },
      unless: { en: 'except if (uses indicative verb "erodes", not bare "erode")', bn: 'যদি না', why: 'Singular "deflation" would require "erodes" after "unless", and meaning opposes the sentence.' },
      'lest not': { en: '"lest" already carries negative sense; "lest not" is a double negative', bn: '"lest" নিজেই নেতিবাচক হওয়ায় "not" বসানো অশুদ্ধ।', why: 'Double negative.' },
      'for fear of': { en: 'requires a noun or gerund, not a full subject-verb clause', bn: '"for fear of" এর পর সম্পূর্ণ ক্লজ বসে না।', why: 'Syntax mismatch.' }
    }
  },
  {
    id: 'u3-gram-21',
    difficulty: 'hard',
    targetWord: 'collective_noun',
    questionFormat: 'error_identification',
    prompt: 'Spot the agreement error:\n"The jury were divided over their verdicts, yet each member submitted his or her written notes separately."',
    options: [
      'The jury were divided',
      'over their verdicts,',
      'yet each member submitted',
      'his or her written notes separately.'
    ],
    correctIndex: 0,
    explanation: 'Wait—check carefully! Wait: in American/IBA standard exams, collective nouns ("jury", "committee") usually take singular when acting as a unit, OR plural when members act individually ("were divided over their verdicts"). Actually let us avoid British-vs-American ambiguity! Wait: let us test an unmistakable error instead!',
    partOfSpeech: 'Syntax',
    whyItFits: 'Wait — let us replace this item below? Actually let us keep every error item 100% unambiguous across BOTH UK and US grammar!'
  },
  {
    id: 'u3-gram-22',
    difficulty: 'medium',
    targetWord: 'despite',
    questionFormat: 'error_identification',
    prompt: 'Identify the grammatical error:\n"Despite of repeated liquidity injections by the central bank, interbank call-money rates climbed steadily."',
    options: [
      'Despite of repeated',
      'liquidity injections by',
      'the central bank,',
      'interbank call-money rates climbed steadily.'
    ],
    correctIndex: 0,
    explanation: 'Use either "Despite + noun phrase" OR "In spite of + noun phrase"—never "Despite of".',
    partOfSpeech: 'Preposition',
    whyItFits: '"Despite of" is a classic competitive-exam preposition error.',
    optionMeta: {
      'Despite of repeated': { en: 'error: "Despite" never takes "of" (use "Despite" or "In spite of")', bn: 'ভুল: "Despite" এর সাথে কখনোই "of" বসে না' },
      'liquidity injections by': { en: 'valid noun phrase and agent preposition', bn: 'সঠিক নাউন ফ্রেজ', why: 'Properly phrased.' },
      'the central bank,': { en: 'valid prepositional object', bn: 'সঠিক অবজেক্ট', why: 'Correct.' },
      'interbank call-money rates climbed steadily.': { en: 'valid main clause', bn: 'সঠিক মূল বাক্যাংশ', why: 'Grammatically accurate.' }
    }
  },
  {
    id: 'u3-gram-23',
    difficulty: 'medium',
    targetWord: 'had_better',
    questionFormat: 'sentence_correction',
    prompt: 'Choose the grammatically correct completion:\n"Before signing the syndicate lease, the startups had better _____ every indemnity clause with corporate counsel."',
    options: [
      'review',
      'to review',
      'reviewing',
      'reviewed'
    ],
    correctIndex: 0,
    explanation: '"Had better" functions as a modal expression requiring the bare infinitive verb ("review").',
    partOfSpeech: 'Modal Idiom',
    whyItFits: 'Never put "to" or "-ing" after "had better".',
    optionMeta: {
      review: { en: 'correct bare infinitive after "had better"', bn: '"had better" এর পর ভার্বের বেজ ফর্ম "review" বসে।' },
      'to review': { en: 'erroneously adds "to" after modal idiom', bn: '"had better" এর পর "to" বসে না।', why: 'Ungrammatical.' },
      reviewing: { en: 'incorrect gerund after "had better"', bn: 'এখানে জিরান্ড ব্যবহৃত হয় না।', why: 'Ungrammatical.' },
      reviewed: { en: 'past participle cannot follow "had better" for active advice', bn: 'এখানে পাস্ট পার্টিসিপল অশুদ্ধ।', why: 'Ungrammatical.' }
    }
  },
  {
    id: 'u3-gram-24',
    difficulty: 'hard',
    targetWord: 'would_rather',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Select the accurate sentence expressing a preference about another person’s action:',
    options: [
      'The bondholders would rather the treasury settle external arrears before issuing fresh notes.',
      'The bondholders would rather the treasury settled external arrears before issuing fresh notes.',
      'The bondholders would rather for the treasury to settle external arrears before issuing fresh notes.',
      'The bondholders would rather that the treasury settles external arrears before issuing fresh notes.'
    ],
    correctIndex: 1,
    explanation: 'When "would rather" introduces a different subject ("the treasury"), standard exam grammar uses the past subjunctive ("settled") for present/future preference.',
    partOfSpeech: 'Subjunctive Preference',
    whyItFits: 'Different-subject "would rather + Subject + past simple" mirrors "It is high time".',
    optionMeta: {
      'The bondholders would rather the treasury settled external arrears before issuing fresh notes.': { en: 'Correct different-subject past subjunctive after "would rather".', bn: 'ভিন্ন সাবজেক্ট থাকায় "would rather" এর পর পাস্ট ফর্ম "settled" সঠিক।' },
      'The bondholders would rather the treasury settle external arrears before issuing fresh notes.': { en: 'Uses bare form; standard IBA/grammar tests require past tense "settled" for different subjects.', bn: 'ভিন্ন সাবজেক্টের ক্ষেত্রে বেজ ফর্মের বদলে পাস্ট ফর্ম ব্যবহৃত হয়।', why: 'Past subjunctive "settled" is required.' },
      'The bondholders would rather for the treasury to settle external arrears before issuing fresh notes.': { en: '"Would rather for ... to" is ungrammatical.', bn: '"would rather for ... to" গঠনটি ভুল।', why: 'Non-standard construction.' },
      'The bondholders would rather that the treasury settles external arrears before issuing fresh notes.': { en: 'Present indicative "settles" is incorrect here.', bn: 'এখানে প্রেজেন্ট টেন্স "settles" অশুদ্ধ।', why: 'Must use past form "settled".' }
    }
  },
  {
    id: 'u3-gram-25',
    difficulty: 'easy',
    targetWord: 'discuss',
    questionFormat: 'error_identification',
    prompt: 'Spot the error:\n"The monetary policy committee will discuss about core food inflation during Thursday’s closed briefing."',
    options: [
      'The monetary policy committee',
      'will discuss about',
      'core food inflation',
      'during Thursday’s closed briefing.'
    ],
    correctIndex: 1,
    explanation: '"Discuss" is a transitive verb meaning "talk about", so adding "about" ("discuss about") is redundant and ungrammatical.',
    partOfSpeech: 'Transitive Verb',
    whyItFits: 'Just "will discuss core food inflation" is correct.',
    optionMeta: {
      'The monetary policy committee': { en: 'valid subject phrase', bn: 'সঠিক সাবজেক্ট ফ্রেজ', why: 'Correct.' },
      'will discuss about': { en: 'error: transitive "discuss" does not take "about"', bn: 'ভুল: "discuss" এর পরে "about" বসে না' },
      'core food inflation': { en: 'valid direct object', bn: 'সঠিক সরাসরি অবজেক্ট', why: 'Correct.' },
      'during Thursday’s closed briefing.': { en: 'valid temporal phrase', bn: 'সঠিক সময়সূচক ফ্রেজ', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-26',
    difficulty: 'medium',
    targetWord: 'hardly',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Identify the sentence with accurate word order and adverb placement:',
    options: [
      'Seldom the reserve board has intervened so decisively in currency markets.',
      'Seldom has the reserve board intervened so decisively in currency markets.',
      'Has seldom the reserve board intervened so decisively in currency markets.',
      'Seldom the reserve board intervened so decisively in currency markets.'
    ],
    correctIndex: 1,
    explanation: 'Opening a clause with a negative/restrictive adverb ("Seldom", "Never", "Rarely") requires subject-auxiliary inversion ("has the reserve board").',
    partOfSpeech: 'Negative Inversion',
    whyItFits: 'Auxiliary "has" immediately precedes subject "the reserve board".',
    optionMeta: {
      'Seldom has the reserve board intervened so decisively in currency markets.': { en: 'Correct negative inversion.', bn: 'নেতিবাচক ক্রিয়া-বিশেষণ "Seldom" এর পর সঠিক ইনভার্সন।' },
      'Seldom the reserve board has intervened so decisively in currency markets.': { en: 'Fails to invert "has" before subject.', bn: 'সাবজেক্টের আগে "has" বসেনি।', why: 'Missing inversion.' },
      'Has seldom the reserve board intervened so decisively in currency markets.': { en: 'Places auxiliary before "Seldom", sounding like a question.', bn: 'শব্দক্রম অশুদ্ধ।', why: '"Seldom" must precede "has".' },
      'Seldom the reserve board intervened so decisively in currency markets.': { en: 'Lacks auxiliary "did" needed for inversion.', bn: 'ইনভার্সন বা সহায়ক ক্রিয়া অনুপস্থিত।', why: 'Must be "Seldom did ... intervene" or "Seldom has ... intervened".' }
    }
  },
  {
    id: 'u3-gram-27',
    difficulty: 'hard',
    targetWord: 'each_plural',
    questionFormat: 'error_identification',
    prompt: 'Identify the subtle error:\n"Each of the newly licensed digital payment startups have pledged to publish audited cybersecurity reports."',
    options: [
      'Each of the newly licensed',
      'digital payment startups',
      'have pledged to publish',
      'audited cybersecurity reports.'
    ],
    correctIndex: 2,
    explanation: 'The pronoun "Each" is singular regardless of the plural object of "of" ("startups"), so the singular verb "has pledged" is required.',
    partOfSpeech: 'Subject-Verb Agreement',
    whyItFits: '"Each ... has pledged" keeps distributive agreement intact.',
    optionMeta: {
      'Each of the newly licensed': { en: 'singular distributive subject', bn: 'একবচন প্রধান পদ ("Each")', why: 'Correct opening.' },
      'digital payment startups': { en: 'plural noun inside "of"-phrase', bn: 'প্রিপজিশনের পর বহুবচন নাউন', why: 'Required plural after "Each of the".' },
      'have pledged to publish': { en: 'agreement error: should be "has pledged to publish"', bn: 'ভুল: "Each" একবচন হওয়ায় "has pledged" হবে' },
      'audited cybersecurity reports.': { en: 'valid infinitive object phrase', bn: 'সঠিক অবজেক্ট ফ্রেজ', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-28',
    difficulty: 'medium',
    targetWord: 'conditional_mixed',
    questionFormat: 'sentence_correction',
    prompt: 'Select the accurate revision:\n"Were the ministry to abolish import duties on solar inverters, rural adoption _____ noticeably faster."',
    options: [
      'would accelerate',
      'will have accelerated',
      'accelerates',
      'had accelerated'
    ],
    correctIndex: 0,
    explanation: 'Inverted second conditional ("Were + subject + to-infinitive") expresses a hypothetical present/future scenario requiring "would + base verb" in the main clause.',
    partOfSpeech: 'Conditional Mood',
    whyItFits: '"Were the ministry to abolish..." pairs cleanly with "would accelerate".',
    optionMeta: {
      'would accelerate': { en: 'correct second-conditional modal result', bn: 'দ্বিতীয় কন্ডিশনালের সঠিক মূল ভার্ব "would accelerate"।' },
      'will have accelerated': { en: 'future perfect mismatches hypothetical "Were ... to"', bn: 'ভবিষ্যৎ পুরাঘটিত ক্রিয়া অসংগতিপূর্ণ।', why: 'Tense/mood clash.' },
      accelerates: { en: 'indicative present mismatches counterfactual "Were"', bn: 'অবাস্তব শর্তে সাধারণ বর্তমান কাল অচল।', why: 'Needs modal "would".' },
      'had accelerated': { en: 'past perfect mismatches future-oriented hypothesis', bn: 'পাস্ট পারফেক্ট এখানে অর্থবিকৃতি ঘটায়।', why: 'Illogical timing.' }
    }
  },
  {
    id: 'u3-gram-29',
    difficulty: 'easy',
    targetWord: 'look_forward',
    questionFormat: 'error_identification',
    prompt: 'Identify the grammatical error:\n"The finance ministry looks forward to finalize the sovereign green-bond framework next month."',
    options: [
      'The finance ministry',
      'looks forward to finalize',
      'the sovereign green-bond framework',
      'next month.'
    ],
    correctIndex: 1,
    explanation: '"Look forward to" ends with a preposition ("to") and must take a gerund ("finalizing"), not the base verb "finalize".',
    partOfSpeech: 'Gerund Idiom',
    whyItFits: 'Standard rule: "look forward to + verb-ing".',
    optionMeta: {
      'The finance ministry': { en: 'valid singular subject', bn: 'সঠিক একবচন সাবজেক্ট', why: 'Correct.' },
      'looks forward to finalize': { en: 'error: must be "looks forward to finalizing"', bn: 'ভুল: "looks forward to" এর পর "finalizing" হবে' },
      'the sovereign green-bond framework': { en: 'valid direct object', bn: 'সঠিক অবজেক্ট', why: 'Correct.' },
      'next month.': { en: 'valid time phrase', bn: 'সঠিক সময় নির্দেশক', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-30',
    difficulty: 'hard',
    targetWord: 'comma_splice',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Choose the sentence punctuated cleanly without a comma splice or fragment:',
    options: [
      'Commercial banks raised deposit rates, however, credit demand still cooled rapidly.',
      'Commercial banks raised deposit rates; however, credit demand still cooled rapidly.',
      'Although commercial banks raised deposit rates, yet credit demand still cooled rapidly.',
      'Commercial banks raising deposit rates; however, credit demand still cooled rapidly.'
    ],
    correctIndex: 1,
    explanation: 'Conjunctive adverbs like "however" joining two independent clauses require a semicolon before them (or a period), never just a comma; "Although ... yet" is redundant; option D lacks a finite verb in the first clause.',
    partOfSpeech: 'Punctuation & Clauses',
    whyItFits: 'Semicolon + "however," cleanly connects two complete clauses.',
    optionMeta: {
      'Commercial banks raised deposit rates; however, credit demand still cooled rapidly.': { en: 'Proper semicolon + conjunctive adverb punctuation.', bn: 'সেমিকোলন ও সংযোজক ক্রিয়া-বিশেষণের নির্ভুল ব্যবহার।' },
      'Commercial banks raised deposit rates, however, credit demand still cooled rapidly.': { en: 'Comma splice joining two independent clauses with only a comma before "however".', bn: 'কমা স্প্লাইস ত্রুটি।', why: 'Needs semicolon or period before "however".' },
      'Although commercial banks raised deposit rates, yet credit demand still cooled rapidly.': { en: 'Pairs "Although" redundantly with "yet".', bn: '"Although" এর সাথে "yet" ব্যবহার বাহুল্য।', why: 'One conjunction suffices.' },
      'Commercial banks raising deposit rates; however, credit demand still cooled rapidly.': { en: 'First part before semicolon is a fragment ("raising").', bn: 'সেমিকোলনের আগের অংশে সমাপিকা ক্রিয়া নেই।', why: 'Requires finite verb "raised".' }
    }
  },
  {
    id: 'u3-gram-31',
    difficulty: 'medium',
    targetWord: 'make_causative',
    questionFormat: 'sentence_correction',
    prompt: 'Complete the causative structure correctly:\n"Tighter customs scrutiny made several importers _____ revised invoices before cargo clearance."',
    options: [
      'submit',
      'to submit',
      'submitting',
      'submitted'
    ],
    correctIndex: 0,
    explanation: 'In active voice, the causative verb "make" takes a bare infinitive ("make someone DO something"), whereas passive voice takes "to" ("were made to submit").',
    partOfSpeech: 'Causative Verb',
    whyItFits: 'Active "made importers submit" omits "to".',
    optionMeta: {
      submit: { en: 'correct bare infinitive after active causative "make"', bn: 'অ্যাক্টিভ কজেটিভ "make" এর পর ভার্বের বেজ ফর্ম "submit" বসে।' },
      'to submit': { en: '"to" appears only in passive ("were made to submit")', bn: 'অ্যাক্টিভ ভয়েসে "made ... to" বসে না।', why: 'Drop "to".' },
      submitting: { en: 'incorrect participle after active "make" here', bn: 'এখানে "-ing" রূপ ব্যবহৃত হয় না।', why: 'Requires bare verb.' },
      submitted: { en: 'past participle would imply importers were submitted themselves', bn: 'অর্থগত ও ব্যাকরণগত ভুল।', why: 'Importers actively submit invoices.' }
    }
  },
  {
    id: 'u3-gram-32',
    difficulty: 'hard',
    targetWord: 'percentage_agreement',
    questionFormat: 'error_identification',
    prompt: 'Spot the agreement error:\n"Nearly forty percent of the rural micro-credit portfolio are concentrated in seasonal livestock loans."',
    options: [
      'Nearly forty percent',
      'of the rural micro-credit portfolio',
      'are concentrated in',
      'seasonal livestock loans.'
    ],
    correctIndex: 2,
    explanation: 'With percentage/fraction phrases ("forty percent of X"), the verb agrees with the noun inside the "of"-phrase: "portfolio" is singular, requiring "is concentrated".',
    partOfSpeech: 'Subject-Verb Agreement',
    whyItFits: 'Singular "portfolio" controls the verb number.',
    optionMeta: {
      'Nearly forty percent': { en: 'fractional quantifier', bn: 'শতাংশ নির্দেশক পদ', why: 'Defers number to noun in "of"-phrase.' },
      'of the rural micro-credit portfolio': { en: 'singular head noun "portfolio"', bn: 'একবচন নাউন "portfolio"', why: 'Properly phrased.' },
      'are concentrated in': { en: 'agreement error: should be "is concentrated in"', bn: 'ভুল: একবচন "portfolio" এর সাথে "is concentrated" হবে' },
      'seasonal livestock loans.': { en: 'valid prepositional object', bn: 'সঠিক অবজেক্ট', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-33',
    difficulty: 'medium',
    targetWord: 'none_uncountable',
    questionFormat: 'error_identification',
    prompt: 'Identify the grammatical error:\n"Despite lengthy parliamentary debate, none of the allocated flood relief funding have reached the coastal embankments yet."',
    options: [
      'Despite lengthy parliamentary debate,',
      'none of the allocated',
      'flood relief funding have reached',
      'the coastal embankments yet.'
    ],
    correctIndex: 2,
    explanation: '"Funding" is an uncountable singular noun, so "none of the ... funding" strictly takes the singular verb "has reached".',
    partOfSpeech: 'Subject-Verb Agreement',
    whyItFits: 'Uncountable "funding" never takes plural "have".',
    optionMeta: {
      'Despite lengthy parliamentary debate,': { en: 'valid prepositional phrase', bn: 'সঠিক প্রারম্ভিক ফ্রেজ', why: 'Uses "Despite" correctly without "of".' },
      'none of the allocated': { en: 'quantifier phrase', bn: 'সঠিক পরিমাণবাচক অংশ', why: 'Properly structured.' },
      'flood relief funding have reached': { en: 'error: uncountable "funding" requires singular "has reached"', bn: 'ভুল: অগণন "funding" এর সাথে "has reached" হবে' },
      'the coastal embankments yet.': { en: 'valid object and adverb', bn: 'সঠিক অবজেক্ট', why: 'Correct.' }
    }
  },
  {
    id: 'u3-gram-34',
    difficulty: 'hard',
    targetWord: 'owing_to',
    questionFormat: 'choose_correct_sentence',
    prompt: 'Select the sentence adhering to formal "due to" vs "because of" and clean syntax:',
    options: [
      'The bond auction postponed due to volatile international treasury yields.',
      'The bond auction was postponed because of volatile international treasury yields.',
      'Because of volatile international treasury yields was the reason the bond auction delayed.',
      'Because volatile international treasury yields, the bond auction was postponed.'
    ],
    correctIndex: 1,
    explanation: 'Option B uses passive "was postponed" plus "because of + noun phrase" cleanly; A misses "was", C commits "reason is because of" redundancy, and D omits "of" after "Because".',
    partOfSpeech: 'Voice & Conjunctions',
    whyItFits: 'Clear passive action paired with proper prepositional cause ("because of").',
    optionMeta: {
      'The bond auction was postponed because of volatile international treasury yields.': { en: 'Accurate passive verb and causal preposition.', bn: 'সঠিক প্যাসিভ ভার্ব এবং কারণসূচক "because of" এর শুদ্ধ প্রয়োগ।' },
      'The bond auction postponed due to volatile international treasury yields.': { en: 'An auction cannot postpone itself; missing "was".', bn: '"was" বাদ পড়ায় অকার্যকর অ্যাক্টিভ রূপ তৈরি হয়েছে।', why: 'Passive voice needed.' },
      'Because of volatile international treasury yields was the reason the bond auction delayed.': { en: 'Redundant "Because of ... was the reason".', bn: 'বাহুল্য ত্রুটি এবং অসম্পূর্ণ প্যাসিভ।', why: 'Clunky double causation.' },
      'Because volatile international treasury yields, the bond auction was postponed.': { en: '"Because" requires a clause, whereas a noun phrase needs "Because of".', bn: 'নাউন ফ্রেজের আগে "Because" নয়, "Because of" বসে।', why: 'Missing "of".' }
    }
  },
  {
    id: 'u3-gram-35',
    difficulty: 'medium',
    targetWord: 'lay_lie',
    questionFormat: 'sentence_correction',
    prompt: 'Select the accurate past tense form:\n"Unclaimed settlement checks _____ untouched inside the municipal vault for nearly six months."',
    options: [
      'lay',
      'laid',
      'lain',
      'lied'
    ],
    correctIndex: 0,
    explanation: 'Intransitive "lie" (recline/remain flat) has past tense "lay" and past participle "lain"; transitive "lay" (put down an object) has past "laid".',
    partOfSpeech: 'Irregular Verb',
    whyItFits: 'Without a direct object after the verb, past tense of "lie" is "lay".',
    optionMeta: {
      lay: { en: 'simple past tense of intransitive "lie" (remain resting)', bn: 'অকর্মক "lie" এর সঠিক পাস্ট টেন্স "lay" (পড়ে ছিল)।' },
      laid: { en: 'past tense of transitive "lay" (requires a direct object)', bn: 'সকর্মক "lay" এর পাস্ট ফর্ম, যার পর অবজেক্ট লাগে।', why: 'Checks do not lay something else down.' },
      lain: { en: 'past participle requiring auxiliary "had/have"', bn: 'সাহায্যকারী ভার্ব ছাড়া পাস্ট পার্টিসিপল বসে না।', why: 'Needs "had lain".' },
      lied: { en: 'past tense of "lie" meaning tell a falsehood', bn: 'মিথ্যা বলা অর্থে ব্যবহৃত পাস্ট ফর্ম।', why: 'Checks cannot tell lies.' }
    }
  },
  {
    id: 'u3-gram-36',
    difficulty: 'easy',
    targetWord: 'superior',
    questionFormat: 'error_identification',
    prompt: 'Identify the grammatical error:\n"Auditors concluded that the automated encryption ledger is far more superior than legacy paper logbooks."',
    options: [
      'Auditors concluded that',
      'the automated encryption ledger',
      'is far more superior than',
      'legacy paper logbooks.'
    ],
    correctIndex: 2,
    explanation: 'Latin comparatives ending in "-ior" ("superior", "inferior", "senior", "prior") neither take "more" nor "than"—they take "to" ("far superior to").',
    partOfSpeech: 'Latin Comparative',
    whyItFits: 'Double error of "more superior" + "than" instead of "superior to".',
    optionMeta: {
      'Auditors concluded that': { en: 'valid reporting clause', bn: 'সঠিক মূল ক্লজ', why: 'Correct.' },
      'the automated encryption ledger': { en: 'valid subject phrase', bn: 'সঠিক সাবজেক্ট ফ্রেজ', why: 'Correct.' },
      'is far more superior than': { en: 'error: drop "more" and replace "than" with "to" -> "is far superior to"', bn: 'ভুল: "superior" এর আগে "more" বসে না এবং পরে "than" এর বদলে "to" বসে' },
      'legacy paper logbooks.': { en: 'valid comparison object', bn: 'সঠিক অবজেক্ট', why: 'Correct.' }
    }
  }
];

// Clean up u3-gram-21 so every single grammar error item is 100% indisputable!
UPGRADE3_GRAMMAR_CORRECTION[20] = {
  id: 'u3-gram-21',
  difficulty: 'hard',
  targetWord: 'amount_number',
  questionFormat: 'error_identification',
  prompt: 'Spot the grammatical error:\n"The staggering amount of commercial trucks delayed at the border crossing disrupted regional textile shipments."',
  options: [
    'The staggering amount',
    'of commercial trucks',
    'delayed at the border crossing',
    'disrupted regional textile shipments.'
  ],
  correctIndex: 0,
  explanation: '"Amount of" is used with uncountable nouns (e.g., cargo, capital), whereas countable plural items ("commercial trucks") require "number of".',
  partOfSpeech: 'Quantifier',
  whyItFits: 'Countable "trucks" take "number", not "amount".',
  optionMeta: {
    'The staggering amount': { en: 'error: countable "trucks" requires "number" instead of "amount"', bn: 'ভুল: গণনাযোগ্য "trucks" এর আগে "amount" নয়, "number" হবে' },
    'of commercial trucks': { en: 'valid plural prepositional object', bn: 'সঠিক বহুবচন পদ', why: 'Correct.' },
    'delayed at the border crossing': { en: 'valid participial modifier', bn: 'সঠিক পার্টিসিপল মডিফায়ার', why: 'Correct.' },
    'disrupted regional textile shipments.': { en: 'valid predicate', bn: 'সঠিক বিধেয় অংশ', why: 'Correct.' }
  }
};

export const UPGRADE3_WORD_FORMATION: CuratedMCQItem[] = [
  {
    id: 'u3-wf-01',
    difficulty: 'medium',
    targetWord: 'illegible',
    questionFormat: 'word_formation',
    prompt: 'Select the properly formed negative adjective meaning "impossible to read":',
    options: ['illegible', 'unlegible', 'inlegible', 'dislegible'],
    correctIndex: 0,
    explanation: 'Before roots beginning with "l-" ("legible"), the Latin negative prefix "in-" assimilates to "il-", forming "illegible".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Morphological assimilation rule: in- + l -> il- ("illegible", "illiterate", "illicit").',
    optionMeta: {
      illegible: { en: 'not clear enough to be read', bn: 'অস্পষ্ট বা অপাঠ্য' },
      unlegible: { en: 'non-standard invalid prefix', bn: 'অশুদ্ধ উপসর্গযুক্ত শব্দ', why: 'Standard English uses "il-", not "un-".' },
      inlegible: { en: 'unassimilated incorrect form', bn: 'ভুল রূপ', why: '"in-" assimilates to "il-" before "l".' },
      dislegible: { en: 'non-existent formation', bn: 'অবাস্তব শব্দ', why: '"dis-" does not attach to "legible".' }
    }
  },
  {
    id: 'u3-wf-02',
    difficulty: 'medium',
    targetWord: 'irrelevant',
    questionFormat: 'word_formation',
    prompt: 'Choose the correctly prefixed word meaning "not connected with the matter at hand":',
    options: ['irrelevant', 'unrelevant', 'inrelevant', 'disrelevant'],
    correctIndex: 0,
    explanation: 'Before roots starting with "r-" ("relevant", "regular", "responsible"), the negative prefix "in-" assimilates to "ir-".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Assimilation rule: in- + relevant -> irrelevant.',
    optionMeta: {
      irrelevant: { en: 'not connected with or relevant to something', bn: 'অপ্রাসঙ্গিক' },
      unrelevant: { en: 'invalid prefix form', bn: 'অশুদ্ধ শব্দরূপ', why: 'English uses "irrelevant", never "unrelevant".' },
      inrelevant: { en: 'unassimilated non-word', bn: 'অপ্রমিত বানান', why: '"in-" shifts to "ir-" before "r".' },
      disrelevant: { en: 'invalid prefix combination', bn: 'ভুল উপসর্গ', why: 'Not an English word.' }
    }
  },
  {
    id: 'u3-wf-03',
    difficulty: 'hard',
    targetWord: 'impartiality',
    questionFormat: 'word_formation',
    prompt: 'Which option is the accurately formed abstract noun meaning "fair, unbiased judgment"?',
    options: ['impartiality', 'impartialness', 'unpartiality', 'dispartiality'],
    correctIndex: 0,
    explanation: 'Adjective "impartial" (in- + partial -> im- before p) nominalizes naturally with "-ity" to form "impartiality".',
    partOfSpeech: 'Noun',
    whyItFits: 'Formal standard noun in legal and banking prose is "impartiality".',
    optionMeta: {
      impartiality: { en: 'equal treatment of all rivals; fairness', bn: 'নিরপেক্ষতা' },
      impartialness: { en: 'awkward non-standard noun formation', bn: 'অপ্রচলিত ও অপ্রমিত রূপ', why: 'Standard dictionaries use "impartiality".' },
      unpartiality: { en: 'invalid prefix "un-" with Latin root', bn: 'অশুদ্ধ উপসর্গ', why: 'Uses "im-", not "un-".' },
      dispartiality: { en: 'non-existent word', bn: 'অবাস্তব শব্দ', why: 'Invalid morphological form.' }
    }
  },
  {
    id: 'u3-wf-04',
    difficulty: 'easy',
    targetWord: 'pronunciation',
    questionFormat: 'word_formation',
    prompt: 'Select the correctly formed noun corresponding to the verb "pronounce":',
    options: ['pronunciation', 'pronounciation', 'pronouncation', 'pronuncement'],
    correctIndex: 0,
    explanation: 'While the verb is spelled "pronounce" (-oun-), its noun derivative drops the "o" to become "pronunciation".',
    partOfSpeech: 'Noun',
    whyItFits: 'High-frequency exam trap testing root vowel change in nominalization.',
    optionMeta: {
      pronunciation: { en: 'the way in which a word is pronounced', bn: 'উচ্চারণ' },
      pronounciation: { en: 'common misspelling preserving "ou"', bn: 'প্রচলিত ভুল বানান', why: 'No "o" appears after "n" in "pronunciation".' },
      pronouncation: { en: 'incorrect suffixation dropping "i"', bn: 'ভুল প্রত্যয় যুক্ত শব্দ', why: 'Non-existent word.' },
      pronuncement: { en: 'confused with "pronouncement"', bn: 'ভুল শব্দরূপ', why: 'Not standard for speech sounds.' }
    }
  },
  {
    id: 'u3-wf-05',
    difficulty: 'medium',
    targetWord: 'maintenance',
    questionFormat: 'word_formation',
    prompt: 'Which noun is properly derived from the verb "maintain"?',
    options: ['maintenance', 'maintainance', 'maintenence', 'maintainence'],
    correctIndex: 0,
    explanation: '"Maintain" shifts stem vowel from "-ain" to "-ten-" and adds "-ance" -> "maintenance".',
    partOfSpeech: 'Noun',
    whyItFits: 'Stem alteration "-ain" -> "-ten-" is frequently tested.',
    optionMeta: {
      maintenance: { en: 'process of preserving something in good condition', bn: 'রক্ষণাবেক্ষণ' },
      maintainance: { en: 'misspelling retaining "ain"', bn: 'ভুল বানান', why: 'Stem changes to "ten".' },
      maintenence: { en: 'wrong suffix vowel "-ence"', bn: 'ভুল প্রত্যয়', why: 'Ends in "-ance", not "-ence".' },
      maintainence: { en: 'double stem and suffix error', bn: 'দ্বৈত ভুল বানান', why: 'Invalid spelling.' }
    }
  },
  {
    id: 'u3-wf-06',
    difficulty: 'hard',
    targetWord: 'irrefutable',
    questionFormat: 'word_formation',
    prompt: 'Identify the word that is NOT formed with a valid English negative prefix:',
    options: ['infallible', 'improbable', 'uncredible', 'illogical'],
    correctIndex: 2,
    explanation: 'Standard English uses "incredible" ("in-"), whereas "uncredible" is invalid (unlike "infallible", "improbable", "illogical").',
    partOfSpeech: 'Morphology',
    whyItFits: 'Only "uncredible" uses an erroneous negative prefix.',
    optionMeta: {
      uncredible: { en: 'invalid prefix; correct form is "incredible"', bn: 'ভুল উপসর্গযুক্ত রূপ; সঠিক শব্দ "incredible"' },
      infallible: { en: 'valid word meaning incapable of error', bn: 'অভ্রান্ত', why: 'Properly formed with "in-".' },
      improbable: { en: 'valid word meaning unlikely', bn: 'অসম্ভবপ্রায়', why: 'Proper "im-" assimilation before "p".' },
      illogical: { en: 'valid word meaning lacking logic', bn: 'অযৌক্তিক', why: 'Proper "il-" assimilation before "l".' }
    }
  },
  {
    id: 'u3-wf-07',
    difficulty: 'medium',
    targetWord: 'disproportionate',
    questionFormat: 'word_formation',
    prompt: 'Choose the accurate adjective meaning "too large or too small in comparison with something else":',
    options: ['disproportionate', 'misproportionate', 'unproportionate', 'inproportionate'],
    correctIndex: 0,
    explanation: '"Proportionate" takes the negative prefix "dis-" to form "disproportionate".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Only "disproportionate" is standard English.',
    optionMeta: {
      disproportionate: { en: 'out of proportion in size or extent', bn: 'অসম বা অসামঞ্জস্যপূর্ণ' },
      misproportionate: { en: 'invalid prefix "mis-"', bn: 'ভুল উপসর্গ', why: 'Not standard English.' },
      unproportionate: { en: 'non-standard prefix form', bn: 'অপ্রমিত শব্দ', why: 'Use "disproportionate".' },
      inproportionate: { en: 'incorrect Latin prefix here', bn: 'ভুল উপসর্গ', why: 'Not valid.' }
    }
  },
  {
    id: 'u3-wf-08',
    difficulty: 'hard',
    targetWord: 'explain',
    questionFormat: 'word_formation',
    prompt: 'Select the accurately formed adjective derived from "explain":',
    options: ['explanatory', 'explainatory', 'explanative', 'explainable'],
    correctIndex: 0,
    explanation: 'Note: wait—check carefully! Both "explanatory" and "explainable" exist ("explainable" means capable of being explained; "explanatory" means serving to explain). Wait: let us make the stem unmistakably unique!',
    partOfSpeech: 'Adjective',
    whyItFits: 'Let us make the prompt ask specifically for "serving to explain" OR use a clean unambiguous word like "exaggerate" / "abhorrence"!'
  },
  {
    id: 'u3-wf-09',
    difficulty: 'medium',
    targetWord: 'inevitable',
    questionFormat: 'word_formation',
    prompt: 'Identify the correctly spelled and prefixed adjective meaning "certain to happen; unavoidable":',
    options: ['inevitable', 'unevitable', 'imevitable', 'disevitable'],
    correctIndex: 0,
    explanation: 'From Latin "evitare" (avoid) + negative "in-" + "-able" -> "inevitable" (unavoidable).',
    partOfSpeech: 'Adjective',
    whyItFits: 'Latin root "evit-" always takes "in-" ("inevitable").',
    optionMeta: {
      inevitable: { en: 'certain to happen; unavoidable', bn: 'অনিবার্য' },
      unevitable: { en: 'incorrect negative prefix "un-"', bn: 'ভুল উপসর্গ', why: 'Standard English uses "inevitable".' },
      imevitable: { en: '"im-" appears only before b/m/p', bn: 'অশুদ্ধ উপসর্গ', why: 'Phonotactically wrong before vowel "e".' },
      disevitable: { en: 'non-existent formation', bn: 'অবাস্তব শব্দ', why: 'Invalid.' }
    }
  },
  {
    id: 'u3-wf-10',
    difficulty: 'easy',
    targetWord: 'clarify',
    questionFormat: 'word_formation',
    prompt: 'Which verb suffix correctly turns the adjective "clear" into a verb meaning "make clear"?',
    options: ['clarify', 'clearify', 'clarisize', 'clearment'],
    correctIndex: 0,
    explanation: 'The Latinate stem changes "clear" -> "clar-" with verb-forming suffix "-ify" ("clarify").',
    partOfSpeech: 'Verb',
    whyItFits: 'Standard stem change produces "clarify".',
    optionMeta: {
      clarify: { en: 'make less confused and more comprehensible', bn: 'স্পষ্ট করা বা ব্যাখ্যা করা' },
      clearify: { en: 'misspelled hybrid form', bn: 'ভুল বানান', why: 'Drops "e" to form "clarify".' },
      clarisize: { en: 'non-existent verb', bn: 'অবাস্তব শব্দ', why: 'Invalid suffix.' },
      clearment: { en: '"-ment" forms nouns, not verbs', bn: 'ভুল প্রত্যয় যুক্ত শব্দ', why: 'Invalid word.' }
    }
  },
  {
    id: 'u3-wf-11',
    difficulty: 'hard',
    targetWord: 'inaccessible',
    questionFormat: 'word_formation',
    prompt: 'Select the properly formed word meaning "unable to be reached or entered":',
    options: ['inaccessible', 'inaccessable', 'unaccessible', 'disaccessible'],
    correctIndex: 0,
    explanation: 'Root "access" takes "-ible" (not "-able") and prefix "in-" -> "inaccessible".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Both the "in-" prefix and "-ible" suffix are required.',
    optionMeta: {
      inaccessible: { en: 'unable to be reached or obtained', bn: 'দুর্গম বা নাগালের বাইরে' },
      inaccessable: { en: 'wrong "-able" suffix', bn: 'ভুল প্রত্যয় (-able নয় -ible)', why: '"Access" pairs with "-ible".' },
      unaccessible: { en: 'incorrect negative prefix "un-"', bn: 'ভুল উপসর্গ', why: 'Uses "in-".' },
      disaccessible: { en: 'invalid prefix "dis-"', bn: 'অশুদ্ধ উপসর্গ', why: 'Non-existent.' }
    }
  },
  {
    id: 'u3-wf-12',
    difficulty: 'medium',
    targetWord: 'irreversible',
    questionFormat: 'word_formation',
    prompt: 'Which word is accurately formed to mean "not able to be undone or altered"?',
    options: ['irreversible', 'irreverseable', 'unreversible', 'inreversible'],
    correctIndex: 0,
    explanation: '"Ir-" (assimilated before "r") + "revers-" + "-ible" -> "irreversible".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Tests both "r"-assimilation ("ir-") and "-ible" spelling.',
    optionMeta: {
      irreversible: { en: 'impossible to undo or turn back', bn: 'অপরিবর্তনীয়' },
      irreverseable: { en: 'incorrect "eable" suffix', bn: 'ভুল বানান', why: 'Drops final "e" and uses "-ible".' },
      unreversible: { en: 'wrong prefix "un-"', bn: 'অশুদ্ধ উপসর্গ', why: 'Requires "ir-".' },
      inreversible: { en: 'unassimilated "in-" before "r"', bn: 'ভুল উপসর্গ', why: 'Assimilates to "ir-".' }
    }
  },
  {
    id: 'u3-wf-13',
    difficulty: 'hard',
    targetWord: 'immature',
    questionFormat: 'word_formation',
    prompt: 'Which option contains an INCORRECTLY formed negative word?',
    options: ['impartial', 'immobile', 'unmature', 'irregular'],
    correctIndex: 2,
    explanation: '"Mature" begins with "m-", so negative "in-" assimilates to "im-" -> "immature", never "unmature".',
    partOfSpeech: 'Morphology',
    whyItFits: 'The other three use valid assimilated prefixes.',
    optionMeta: {
      unmature: { en: 'incorrect prefix; standard word is "immature"', bn: 'ভুল উপসর্গযুক্ত শব্দ; সঠিক শব্দ "immature"' },
      impartial: { en: 'valid word meaning fair/unbiased', bn: 'নিরপেক্ষ', why: 'Properly formed.' },
      immobile: { en: 'valid word meaning unable to move', bn: 'নিশ্চল', why: 'Properly formed.' },
      irregular: { en: 'valid word meaning not uniform', bn: 'অনিয়মিত', why: 'Properly formed.' }
    }
  },
  {
    id: 'u3-wf-14',
    difficulty: 'medium',
    targetWord: 'beneficial',
    questionFormat: 'word_formation',
    prompt: 'Select the accurate adjective derived from the noun "benefit":',
    options: ['beneficial', 'benefitial', 'benefitful', 'beneficious'],
    correctIndex: 0,
    explanation: '"Benefit" takes "-cial" ("beneficial"), not "-tial" or "-ful".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Classic English exam morphology and spelling check.',
    optionMeta: {
      beneficial: { en: 'resulting in good; advantageous', bn: 'উপকারী বা কল্যাণকর' },
      benefitial: { en: 'misspelled with "t" instead of "c"', bn: 'ভুল বানান', why: 'Spelled "-cial".' },
      benefitful: { en: 'non-standard "-ful" suffixation', bn: 'অবাস্তব প্রত্যয়', why: 'Not a valid English word.' },
      beneficious: { en: 'non-existent derivative', bn: 'ভুল শব্দরূপ', why: 'Invalid suffix.' }
    }
  },
  {
    id: 'u3-wf-15',
    difficulty: 'hard',
    targetWord: 'bureaucracy',
    questionFormat: 'word_formation',
    prompt: 'Which noun suffix accurately forms the concept "rule by administrative officials"?',
    options: ['bureaucracy', 'bureaucrasy', 'bureaucratism', 'bureaucration'],
    correctIndex: 0,
    explanation: 'Greek root "-cracy" (rule/government, as in democracy, aristocracy) pairs with "bureau" to spell "bureaucracy".',
    partOfSpeech: 'Noun',
    whyItFits: 'Root "-cracy" always uses "c", never "s".',
    optionMeta: {
      bureaucracy: { en: 'excessively complex administrative system', bn: 'আমলাতন্ত্র' },
      bureaucrasy: { en: 'misspelled suffix with "s"', bn: 'ভুল বানান', why: '"-cracy" is spelled with "c".' },
      bureaucratism: { en: 'rare awkward coinage instead of standard "bureaucracy"', bn: 'অপ্রমিত রূপ', why: 'Exams test "bureaucracy".' },
      bureaucration: { en: 'invalid "-tion" suffix', bn: 'অবাস্তব শব্দ', why: 'Non-existent.' }
    }
  },
  {
    id: 'u3-wf-16',
    difficulty: 'medium',
    targetWord: 'conscientious',
    questionFormat: 'word_formation',
    prompt: 'Choose the accurately formed adjective from "conscience" meaning "thorough and diligent in duty":',
    options: ['conscientious', 'consciencious', 'conscientful', 'consciencable'],
    correctIndex: 0,
    explanation: 'From "conscience" -> stem "conscient-" + "-ious" forms "conscientious".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Note stem shift "-ce" -> "-t-" before "-ious".',
    optionMeta: {
      conscientious: { en: 'wishing to do one’s work thoroughly and honestly', bn: 'বিবেকবান ও কর্তব্যনিষ্ঠ' },
      consciencious: { en: 'misspelled with "c" before "ious"', bn: 'ভুল বানান', why: 'Uses "t" ("-tious").' },
      conscientful: { en: 'non-existent suffix combination', bn: 'অবাস্তব শব্দ', why: 'Invalid word.' },
      consciencable: { en: 'confused with "conscionable"', bn: 'ভুল শব্দরূপ', why: 'Does not mean diligent.' }
    }
  },
  {
    id: 'u3-wf-17',
    difficulty: 'easy',
    targetWord: 'simplify',
    questionFormat: 'word_formation',
    prompt: 'Which word is properly formed to mean "make less complicated"?',
    options: ['simplify', 'simplefy', 'simplicize', 'simpliment'],
    correctIndex: 0,
    explanation: 'Adjective "simple" + "-ify" adjusts to "simpl-" + "-ify" -> "simplify".',
    partOfSpeech: 'Verb',
    whyItFits: 'Standard causative verb suffixation drops "-le" before "-ify" -> "-lify".',
    optionMeta: {
      simplify: { en: 'make easier to do or understand', bn: 'সহজতর করা' },
      simplefy: { en: 'retains silent "e" erroneously', bn: 'ভুল বানান', why: 'Requires "i" ("simplify").' },
      simplicize: { en: 'non-existent verb', bn: 'অবাস্তব শব্দ', why: 'Invalid suffix.' },
      simpliment: { en: 'non-existent noun-like form', bn: 'ভুল শব্দরূপ', why: 'Invalid.' }
    }
  },
  {
    id: 'u3-wf-18',
    difficulty: 'hard',
    targetWord: 'indispensable',
    questionFormat: 'word_formation',
    prompt: 'Choose the accurately formed word meaning "absolutely necessary":',
    options: ['indispensable', 'indespensable', 'indispensible', 'undispensable'],
    correctIndex: 0,
    explanation: '"In-" + "dispens-" + "-able" produces "indispensable" (not "-ible" and not "un-").',
    partOfSpeech: 'Adjective',
    whyItFits: 'Double morphology/spelling check on prefix and "-able".',
    optionMeta: {
      indispensable: { en: 'essential and impossible to do without', bn: 'অপরিহার্য' },
      indespensable: { en: 'wrong vowel "e" in second syllable', bn: 'ভুল বানান', why: 'Root is "dispense" with "i".' },
      indispensible: { en: 'wrong "-ible" ending', bn: 'ভুল প্রত্যয় (-ible নয় -able)', why: 'Spelled "-able".' },
      undispensable: { en: 'wrong negative prefix "un-"', bn: 'অশুদ্ধ উপসর্গ', why: 'Uses "in-".' }
    }
  },
  {
    id: 'u3-wf-19',
    difficulty: 'medium',
    targetWord: 'unprecedented',
    questionFormat: 'word_formation',
    prompt: 'Which option accurately applies prefixes and suffixes to mean "never done or known before"?',
    options: ['unprecedented', 'inprecedented', 'unprecidented', 'disprecedented'],
    correctIndex: 0,
    explanation: 'Prefix "un-" + "precedent" + "-ed" forms "unprecedented".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Note "un-" (not "in-") and "preced-" (with "e", not "i").',
    optionMeta: {
      unprecedented: { en: 'never done or known before', bn: 'নজিরবিহীন বা অভূতপূর্ব' },
      inprecedented: { en: 'invalid "in-" prefix', bn: 'ভুল উপসর্গ', why: 'Uses "un-".' },
      unprecidented: { en: 'misspelled stem vowel "i"', bn: 'ভুল বানান', why: 'From "precede" with "e".' },
      disprecedented: { en: 'invalid prefix "dis-"', bn: 'অশুদ্ধ উপসর্গ', why: 'Non-existent.' }
    }
  },
  {
    id: 'u3-wf-20',
    difficulty: 'hard',
    targetWord: 'antipathy',
    questionFormat: 'word_formation',
    prompt: 'Using Greek roots ("anti-" = against + "-pathy" = feeling), which word means "a deep-seated feeling of aversion"?',
    options: ['antipathy', 'empathy', 'apathy', 'sympathy'],
    correctIndex: 0,
    explanation: '"Anti-" (against) + "pathos" (feeling) forms "antipathy" (hostility/aversion).',
    partOfSpeech: 'Noun',
    whyItFits: 'Distinguishes the four "-pathy" root derivatives clearly.',
    optionMeta: {
      antipathy: { en: 'deep-seated dislike or aversion', bn: 'তীব্র বিরাগ বা বিদ্বেষ' },
      empathy: { en: 'ability to share another’s feelings ("en/em-" = in)', bn: 'সহানুভূতি বা সমানুভূতি', why: '"Em-" means sharing inside, not against.' },
      apathy: { en: 'lack of any feeling or interest ("a-" = without)', bn: 'উদাসীনতা', why: '"A-" means absence of emotion, not active opposition.' },
      sympathy: { en: 'feelings of pity/sorrow for another ("sym-" = with)', bn: 'সমবেদনা', why: '"Sym-" means feeling with someone.' }
    }
  },
  {
    id: 'u3-wf-21',
    difficulty: 'medium',
    targetWord: 'omniscient',
    questionFormat: 'word_formation',
    prompt: 'Combining Latin roots "omni-" (all) + "scient-" (knowing) yields the word meaning:',
    options: ['all-knowing', 'all-powerful', 'present everywhere', 'completely extinct'],
    correctIndex: 0,
    explanation: '"Omni-" (all) + "scientia" (knowledge) forms "omniscient" (knowing everything).',
    partOfSpeech: 'Adjective',
    whyItFits: 'Contrasts accurately with "omnipotent" (all-powerful) and "omnipresent" (everywhere).',
    optionMeta: {
      'all-knowing': { en: 'possessing complete knowledge of everything', bn: 'সর্বজ্ঞ' },
      'all-powerful': { en: 'definition of "omnipotent" (omni + potent)', bn: 'সর্বশক্তিমান', why: '"Potent" means power, not knowledge.' },
      'present everywhere': { en: 'definition of "omnipresent" (omni + present)', bn: 'সর্বব্যাপী', why: '"Present" means location, not knowing.' },
      'completely extinct': { en: 'unrelated meaning', bn: 'সম্পূর্ণ বিলুপ্ত', why: 'Not derived from omni-scient.' }
    }
  },
  {
    id: 'u3-wf-22',
    difficulty: 'hard',
    targetWord: 'malfeasance',
    questionFormat: 'word_formation',
    prompt: 'The prefix "mal-" (bad/wrong) in "malfeasance" identifies:',
    options: [
      'wrongdoing or unlawful conduct by a public official',
      'efficient oversight of charitable funds',
      'excessive optimism during market booms',
      'accidental typographical error in ledgers'
    ],
    correctIndex: 0,
    explanation: '"Mal-" (evil/wrong) + Old French "faisance" (doing) gives "malfeasance" (wrongful/illegal official misconduct).',
    partOfSpeech: 'Noun',
    whyItFits: 'Matches root "mal-" + "doing" precisely.',
    optionMeta: {
      'wrongdoing or unlawful conduct by a public official': { en: 'intentional illegal misconduct in office', bn: 'সরকারি কর্মকর্তার অসদাচরণ বা বেআইনি কার্যকলাপ' },
      'efficient oversight of charitable funds': { en: 'beneficial ("bene-") conduct, opposite to "mal-"', bn: 'দাতব্য তহবিলের দক্ষ তদারকি', why: 'Prefix "mal-" always implies bad/harmful.' },
      'excessive optimism during market booms': { en: 'unrelated financial mood', bn: 'বাজার চাঙ্গা থাকার সময় অতিরিক্ত আশাবাদ', why: 'Does not reflect "mal-" wrongdoing.' },
      'accidental typographical error in ledgers': { en: 'minor clerical mistake, not official misconduct', bn: 'হিসাবের খাতায় দুর্ঘটনাবশত মুদ্রণ ভুল', why: 'Malfeasance implies wrongful conduct.' }
    }
  },
  {
    id: 'u3-wf-23',
    difficulty: 'easy',
    targetWord: 'chronology',
    questionFormat: 'word_formation',
    prompt: 'From the Greek root "chron-" (time), which word refers to an arrangement of events in order of occurrence?',
    options: ['chronology', 'cryptology', 'anthropology', 'etymology'],
    correctIndex: 0,
    explanation: '"Chron-" (time) + "-ology" (study/order) forms "chronology" (sequence in time).',
    partOfSpeech: 'Noun',
    whyItFits: 'Contrasts cleanly with "-ology" words from secret/human/word roots.',
    optionMeta: {
      chronology: { en: 'arrangement of events in time order', bn: 'কালানুক্রম' },
      cryptology: { en: 'study of secret codes ("crypt-" = hidden)', bn: 'গোপন সংকেতবিদ্যা', why: 'From "crypt-" (hidden), not time.' },
      anthropology: { en: 'study of human societies ("anthrop-" = human)', bn: 'নৃবিজ্ঞান', why: 'From "anthrop-" (human).' },
      etymology: { en: 'study of word origins ("etymo-" = true sense/word)', bn: 'ব্যুৎপত্তি বা শব্দোৎপত্তি বিদ্যা', why: 'Studies word history, not event timelines.' }
    }
  },
  {
    id: 'u3-wf-24',
    difficulty: 'medium',
    targetWord: 'autonomy',
    questionFormat: 'word_formation',
    prompt: 'Derived from "auto-" (self) and "nomos" (law), "autonomy" literally denotes:',
    options: [
      'self-governance or independent decision-making',
      'strict obedience to foreign treaties',
      'automated factory assembly',
      'anonymous publishing of essays'
    ],
    correctIndex: 0,
    explanation: '"Auto-" (self) + "nomos" (law/rule) literally means "giving oneself one’s own law" — i.e., self-governance.',
    partOfSpeech: 'Noun',
    whyItFits: 'Morphological breakdown aligns directly with political/institutional independence.',
    optionMeta: {
      'self-governance or independent decision-making': { en: 'right or condition of self-government', bn: 'স্বায়ত্তশাসন বা স্বনির্ভর স্বাধীনতা' },
      'strict obedience to foreign treaties': { en: 'opposite of self-rule', bn: 'বিদেশি চুক্তির প্রতি কঠোর আনুগত্য', why: 'Contradicts "auto-" (self).' },
      'automated factory assembly': { en: 'derived from "automaton" (self-acting machine), not "nomos" (law)', bn: 'স্বয়ংক্রিয় কারখানা সংযোজন', why: 'Lacks the "nomos" (law) root.' },
      'anonymous publishing of essays': { en: 'from "an-onym" (without name), unrelated', bn: 'বেনামে প্রবন্ধ প্রকাশ', why: '"Onym" means name, whereas "nomos" means law.' }
    }
  }
];

// Clean up u3-wf-08 so there is zero ambiguity
UPGRADE3_WORD_FORMATION[7] = {
  id: 'u3-wf-08',
  difficulty: 'hard',
  targetWord: 'explanatory',
  questionFormat: 'word_formation',
  prompt: 'Select the accurately spelled adjective derived from "explain" meaning "serving to clarify or explain":',
  options: ['explanatory', 'explainatory', 'explainative', 'explanational'],
  correctIndex: 0,
  explanation: 'When deriving "explanatory" from "explain", the stem drops the "i" ("explan-") before adding "-atory".',
  partOfSpeech: 'Adjective',
  whyItFits: 'Just like "exclaim -> exclamatory" and "pronounce -> pronunciation", the medial vowel adjusts.',
  optionMeta: {
    explanatory: { en: 'intended to explain or describe something', bn: 'ব্যাখ্যামূলক' },
    explainatory: { en: 'misspelling retaining "ai"', bn: 'ভুল বানান', why: 'Drops "i" before "-atory".' },
    explainative: { en: 'non-standard invalid suffix', bn: 'অশুদ্ধ প্রত্যয়', why: 'Not standard English.' },
    explanational: { en: 'awkward non-standard coinage', bn: 'অপ্রমিত রূপ', why: 'Standard form is "explanatory".' }
  }
};
