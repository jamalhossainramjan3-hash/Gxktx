import type { CuratedMCQItem } from './enrichmentData';

// Upgrade 3 Bank Part 2:
// - UPGRADE3_CONTEXTUAL_DOES_NOT_FIT (24 IBA/Bank contextual incorrect usage questions)
// - UPGRADE3_PREPOSITIONS (12 authentic exam preposition items)
// - UPGRADE3_GROUP_VERBS (12 authentic exam phrasal verb items)
// - UPGRADE3_IDIOMS (12 authentic exam idiom-in-context items)
// - UPGRADE3_ANALOGY_RELATIONS (40 diverse analogies spanning 10 semantic relationships)
// Total = 100 items.

export const UPGRADE3_CONTEXTUAL_DOES_NOT_FIT: CuratedMCQItem[] = [
  {
    id: 'u3-fit-01',
    difficulty: 'medium',
    targetWord: 'mitigate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is the word "mitigate" used INCORRECTLY?',
    options: [
      'Flood embankments helped mitigate seasonal crop damage across coastal unions.',
      'Transparent procurement audits mitigated investors’ anxiety over hidden liabilities.',
      'The new medicine immediately mitigated his acute migraine within twenty minutes.',
      'Aggressive tariff hikes were designed to mitigate export competitiveness abroad.'
    ],
    correctIndex: 3,
    explanation: '"Mitigate" means to lessen pain, severity, or harm. Raising tariffs harms rather than softens competitiveness, and one does not "mitigate" a positive trait.',
    partOfSpeech: 'Verb',
    whyItFits: 'Sentence D pairs "mitigate" with a desirable goal ("export competitiveness"), reversing its core sense of reducing harm or severity.',
    optionMeta: {
      'Flood embankments helped mitigate seasonal crop damage across coastal unions.': {
        en: 'Valid usage: lessening physical damage',
        bn: 'সঠিক ব্যবহার: ক্ষতির তীব্রতা কমানো বোঝাচ্ছে',
        why: 'Crop damage is negative, so reducing it uses "mitigate" properly.'
      },
      'Transparent procurement audits mitigated investors’ anxiety over hidden liabilities.': {
        en: 'Valid usage: easing financial anxiety',
        bn: 'সঠিক ব্যবহার: বিনিয়োগকারীদের উদ্বেগ কমানো',
        why: 'Anxiety is unwelcome; reducing it fits "mitigate" accurately.'
      },
      'The new medicine immediately mitigated his acute migraine within twenty minutes.': {
        en: 'Valid usage: relieving physical pain',
        bn: 'সঠিক ব্যবহার: তীব্র মাথাব্যথা প্রশমন করা',
        why: 'Mitigating pain or migraines is standard formal usage.'
      },
      'Aggressive tariff hikes were designed to mitigate export competitiveness abroad.': {
        en: 'Incorrect usage: "mitigate" means reduce harm, not weaken a positive asset',
        bn: 'ভুল ব্যবহার: রপ্তানি সক্ষমতা কমানোর ক্ষেত্রে "mitigate" শব্দটি অর্থগতভাবে ভুল'
      }
    }
  },
  {
    id: 'u3-fit-02',
    difficulty: 'hard',
    targetWord: 'specious',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Identify the sentence where the word "specious" is used INCORRECTLY:',
    options: [
      'Regulators dismissed the firm’s specious accounting claims after checking invoices.',
      'Her specious reasoning sounded persuasive at first yet rested on fabricated data.',
      'The luxurious hotel offered specious conference halls seating eight hundred delegates.',
      'Critics exposed the spokesperson’s specious excuse as mere deflection.'
    ],
    correctIndex: 2,
    explanation: '"Specious" means superficially plausible but actually deceptive or false—never "roomy/large" (which is "spacious").',
    partOfSpeech: 'Adjective',
    whyItFits: 'Sentence C confuses "specious" (deceptively plausible) with "spacious" (having ample room).',
    optionMeta: {
      'Regulators dismissed the firm’s specious accounting claims after checking invoices.': {
        en: 'Valid usage: deceptively plausible claims',
        bn: 'সঠিক ব্যবহার: বাহ্যত যুক্তিসঙ্গত কিন্তু আসলে ভুয়া দাবি',
        why: 'Accounting claims that mislead auditors fit "specious".'
      },
      'Her specious reasoning sounded persuasive at first yet rested on fabricated data.': {
        en: 'Valid usage: false but appealing argument',
        bn: 'সঠিক ব্যবহার: আপাতদৃষ্টিতে বিশ্বাসযোগ্য কিন্তু ভিত্তিহীন যুক্তি',
        why: 'Reasoning based on fabricated data exemplifies "specious".'
      },
      'The luxurious hotel offered specious conference halls seating eight hundred delegates.': {
        en: 'Incorrect usage: confuses "specious" (deceptive) with "spacious" (roomy)',
        bn: 'ভুল ব্যবহার: "spacious" (প্রশস্ত) বোঝাতে ভুলবশত "specious" লেখা হয়েছে'
      },
      'Critics exposed the spokesperson’s specious excuse as mere deflection.': {
        en: 'Valid usage: hollow, misleading excuse',
        bn: 'সঠিক ব্যবহার: বিভ্রান্তিকর বা ঠুনকো অজুহাত',
        why: 'An excuse exposed as deflection is properly termed "specious".'
      }
    }
  },
  {
    id: 'u3-fit-03',
    difficulty: 'medium',
    targetWord: 'sanction',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence does the word "sanction" NOT fit grammatically or semantically?',
    options: [
      'The central bank refused to sanction unauthorized offshore equity transfers.',
      'Multilateral trade sanctions restricted imports of dual-use industrial turbines.',
      'With formal board sanction, the treasury launched its green bond program.',
      'Volunteers decided to sanction warm blankets across flood shelters overnight.'
    ],
    correctIndex: 3,
    explanation: '"Sanction" means either official approval or a punitive penalty—never physical distribution of supplies.',
    partOfSpeech: 'Verb / Noun',
    whyItFits: 'Distributing blankets requires a verb like "distribute" or "deliver", not "sanction".',
    optionMeta: {
      'The central bank refused to sanction unauthorized offshore equity transfers.': {
        en: 'Valid usage: officially authorize or approve',
        bn: 'সঠিক ব্যবহার: আনুষ্ঠানিকভাবে অনুমোদন দেওয়া',
        why: 'Refusing to authorize transfers is a core meaning of "sanction".'
      },
      'Multilateral trade sanctions restricted imports of dual-use industrial turbines.': {
        en: 'Valid usage: coercive economic penalties',
        bn: 'সঠিক ব্যবহার: বাণিজ্যিক নিষেধাজ্ঞা বা শাস্তিমূলক ব্যবস্থা',
        why: 'Economic penalties are correctly called "sanctions".'
      },
      'With formal board sanction, the treasury launched its green bond program.': {
        en: 'Valid usage: formal institutional approval',
        bn: 'সঠিক ব্যবহার: বোর্ডের আনুষ্ঠানিক অনুমোদন',
        why: 'Noun "sanction" denotes authoritative consent here.'
      },
      'Volunteers decided to sanction warm blankets across flood shelters overnight.': {
        en: 'Incorrect usage: cannot mean distribute relief goods',
        bn: 'ভুল ব্যবহার: ত্রাণ বিতরণ বোঝাতে "sanction" ব্যবহার করা যায় না'
      }
    }
  },
  {
    id: 'u3-fit-04',
    difficulty: 'hard',
    targetWord: 'peruse',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Select the sentence in which "peruse" is used INCORRECTLY:',
    options: [
      'Auditors must peruse every procurement annex before signing off on disbursements.',
      'She spent Sunday evening perusing archival treaties line by line.',
      'Before signing the mortgage deed, buyers should peruse all penalty clauses carefully.',
      'Waiters perused hot soup hastily into porcelain bowls before the banquet began.'
    ],
    correctIndex: 3,
    explanation: '"Peruse" means to read thoroughly or examine a text with care; it cannot mean pouring or serving soup.',
    partOfSpeech: 'Verb',
    whyItFits: 'Sentences A, B, and C involve reading documents; Sentence D misuses "peruse" as a physical culinary action.',
    optionMeta: {
      'Auditors must peruse every procurement annex before signing off on disbursements.': {
        en: 'Valid usage: inspect written annexes carefully',
        bn: 'সঠিক ব্যবহার: নথিপত্র খুঁটিয়ে পড়া বা যাচাই করা',
        why: 'Examining procurement documents carefully fits "peruse".'
      },
      'She spent Sunday evening perusing archival treaties line by line.': {
        en: 'Valid usage: reading treaties thoroughly',
        bn: 'সঠিক ব্যবহার: ঐতিহাসিক চুক্তি মনোযোগ দিয়ে পড়া',
        why: 'Line-by-line examination matches the precise sense of "peruse".'
      },
      'Before signing the mortgage deed, buyers should peruse all penalty clauses carefully.': {
        en: 'Valid usage: reading legal clauses attentively',
        bn: 'সঠিক ব্যবহার: চুক্তির শর্তগুলো সতর্কভাবে পড়া',
        why: 'Reading legal penalty clauses carefully exemplifies "peruse".'
      },
      'Waiters perused hot soup hastily into porcelain bowls before the banquet began.': {
        en: 'Incorrect usage: "peruse" applies only to reading or examining texts',
        bn: 'ভুল ব্যবহার: স্যুপ ঢালার ক্ষেত্রে "peruse" ক্রিয়াটি সম্পূর্ণ অসঙ্গত'
      }
    }
  },
  {
    id: 'u3-fit-05',
    difficulty: 'medium',
    targetWord: 'ambivalent',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "ambivalent" used INCORRECTLY?',
    options: [
      'Exporters felt ambivalent about currency depreciation, welcoming orders yet fearing import costs.',
      'Voters remained ambivalent toward the merger, praising efficiency while dreading layoffs.',
      'Trained equally in finance and law, the consultant offered ambivalent mastery of both fields.',
      'Economists voiced ambivalent conclusions because inflation cooled while unemployment crept upward.'
    ],
    correctIndex: 2,
    explanation: '"Ambivalent" means having mixed, conflicting feelings—not being versatile or skillful in two areas ("ambidextrous" or "versatile").',
    partOfSpeech: 'Adjective',
    whyItFits: 'Mastery of two disciplines is versatility or dual competence, whereas "ambivalent" implies emotional contradiction.',
    optionMeta: {
      'Exporters felt ambivalent about currency depreciation, welcoming orders yet fearing import costs.': {
        en: 'Valid usage: mixed positive and negative reactions',
        bn: 'সঠিক ব্যবহার: বিপরীতমুখী বা মিশ্র অনুভূতি',
        why: 'Simultaneous welcome and fear clearly demonstrate ambivalence.'
      },
      'Voters remained ambivalent toward the merger, praising efficiency while dreading layoffs.': {
        en: 'Valid usage: torn between competing outcomes',
        bn: 'সঠিক ব্যবহার: ইতিবাচক ও নেতিবাচক উভয় মনোভাব থাকা',
        why: 'Praise mixed with dread defines ambivalence.'
      },
      'Trained equally in finance and law, the consultant offered ambivalent mastery of both fields.': {
        en: 'Incorrect usage: confuses conflicting emotion with dual expertise',
        bn: 'ভুল ব্যবহার: দ্বৈত দক্ষতা বোঝাতে "ambivalent" ব্যবহার করা ভুল'
      },
      'Economists voiced ambivalent conclusions because inflation cooled while unemployment crept upward.': {
        en: 'Valid usage: conflicted assessment',
        bn: 'সঠিক ব্যবহার: দ্বিধান্বিত বা মিশ্র মূল্যায়ন',
        why: 'Mixed economic signals legitimately produce ambivalent conclusions.'
      }
    }
  },
  {
    id: 'u3-fit-06',
    difficulty: 'hard',
    targetWord: 'refute',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Which sentence misuses the verb "refute"?',
    options: [
      'Satellite telemetry definitively refuted claims that the cargo vessel sailed off course.',
      'The defense attorney refuted each forensic exhibit with audited shipping manifests.',
      'The committee chair casually refuted the lunch invitation without stating any reason.',
      'Clinical trials decisively refuted earlier rumors linking the supplement to insomnia.'
    ],
    correctIndex: 2,
    explanation: '"Refute" means to prove a claim false with evidence—never merely to decline or turn down an invitation.',
    partOfSpeech: 'Verb',
    whyItFits: 'Turning down an invitation requires "declined" or "refused", not "refuted" (disproved).',
    optionMeta: {
      'Satellite telemetry definitively refuted claims that the cargo vessel sailed off course.': {
        en: 'Valid usage: disproved a factual assertion',
        bn: 'সঠিক ব্যবহার: প্রমাণের মাধ্যমে দাবি খণ্ডন করা',
        why: 'Telemetry disproving a claim is standard usage of "refute".'
      },
      'The defense attorney refuted each forensic exhibit with audited shipping manifests.': {
        en: 'Valid usage: rebutted evidence with proof',
        bn: 'সঠিক ব্যবহার: দলিল দিয়ে যুক্তি খণ্ডন করা',
        why: 'Rebutting exhibits with manifests exemplifies "refute".'
      },
      'The committee chair casually refuted the lunch invitation without stating any reason.': {
        en: 'Incorrect usage: confuses "refute" (disprove) with "refuse/decline" (reject an invite)',
        bn: 'ভুল ব্যবহার: আমন্ত্রণ প্রত্যাখ্যান করতে "refuse/decline" হয়, "refute" নয়'
      },
      'Clinical trials decisively refuted earlier rumors linking the supplement to insomnia.': {
        en: 'Valid usage: proved medical rumors false',
        bn: 'সঠিক ব্যবহার: গুজব অসত্য প্রমাণ করা',
        why: 'Trials proving rumors wrong accurately apply "refute".'
      }
    }
  },
  {
    id: 'u3-fit-07',
    difficulty: 'medium',
    targetWord: 'pragmatic',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Identify the sentence where "pragmatic" is used INCORRECTLY:',
    options: [
      'Facing tight budgets, the dean chose a pragmatic repair schedule over costly rebuilding.',
      'Her pragmatic negotiation style prioritized workable compromises over ideological slogans.',
      'A pragmatic bridge design balances load safety with local engineering capacity.',
      'The composer’s pragmatic symphony overwhelmed listeners with unbridled mystical ecstasy.'
    ],
    correctIndex: 3,
    explanation: '"Pragmatic" means practical, realistic, and focused on results—incompatible with "unbridled mystical ecstasy".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Mystical ecstasy describes romantic or rhapsodic passion, directly contradicting practical pragmatism.',
    optionMeta: {
      'Facing tight budgets, the dean chose a pragmatic repair schedule over costly rebuilding.': {
        en: 'Valid usage: practical budget decision',
        bn: 'সঠিক ব্যবহার: বাস্তবসম্মত ও কার্যকর সিদ্ধান্ত',
        why: 'Prioritizing affordable repairs over costly rebuilding is pragmatic.'
      },
      'Her pragmatic negotiation style prioritized workable compromises over ideological slogans.': {
        en: 'Valid usage: realistic compromise-focused approach',
        bn: 'সঠিক ব্যবহার: আদর্শিক স্লোগানের বদলে বাস্তবমুখী সমঝোতা',
        why: 'Valuing workable compromise over dogma defines "pragmatic".'
      },
      'A pragmatic bridge design balances load safety with local engineering capacity.': {
        en: 'Valid usage: grounded engineering design',
        bn: 'সঠিক ব্যবহার: স্থানীয় সক্ষমতা অনুযায়ী বাস্তবসম্মত নকশা',
        why: 'Engineering adapted to real constraints is pragmatic.'
      },
      'The composer’s pragmatic symphony overwhelmed listeners with unbridled mystical ecstasy.': {
        en: 'Incorrect usage: practical realism clashes with "unbridled mystical ecstasy"',
        bn: 'ভুল ব্যবহার: "বাস্তবমুখী" বিশেষণটি অতিন্দ্রিয় আবেগময় সুরের বর্ণনার সাথে সাংঘর্ষিক'
      }
    }
  },
  {
    id: 'u3-fit-08',
    difficulty: 'hard',
    targetWord: 'fastidious',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "fastidious" used INCORRECTLY?',
    options: [
      'A fastidious archivist verified every date stamp before digitizing the manuscripts.',
      'Investors admired the auditor’s fastidious attention to footnote disclosures.',
      'Requiring sterile instruments, the fastidious surgeon inspected every tray personally.',
      'Moving with fastidious haste, the reckless courier tossed fragile parcels onto the truck.'
    ],
    correctIndex: 3,
    explanation: '"Fastidious" means meticulous and attentive to tiny detail—contradicted by "reckless" and careless tossing of parcels.',
    partOfSpeech: 'Adjective',
    whyItFits: 'A fastidious person is painstakingly careful, whereas a reckless courier tossing parcels is careless.',
    optionMeta: {
      'A fastidious archivist verified every date stamp before digitizing the manuscripts.': {
        en: 'Valid usage: painstaking archival precision',
        bn: 'সঠিক ব্যবহার: অতিশয় খুঁতখুঁতে ও সতর্কতা',
        why: 'Checking every stamp shows meticulous care.'
      },
      'Investors admired the auditor’s fastidious attention to footnote disclosures.': {
        en: 'Valid usage: scrupulous audit focus',
        bn: 'সঠিক ব্যবহার: সূক্ষ্ম বিষয়ে নিখুঁত মনোযোগ',
        why: 'Scrupulous examination of footnotes matches "fastidious".'
      },
      'Requiring sterile instruments, the fastidious surgeon inspected every tray personally.': {
        en: 'Valid usage: exacting hygiene standards',
        bn: 'সঠিক ব্যবহার: পরিচ্ছন্নতায় কঠোর সতর্কতা',
        why: 'Exacting standards of cleanliness accurately describe "fastidious".'
      },
      'Moving with fastidious haste, the reckless courier tossed fragile parcels onto the truck.': {
        en: 'Incorrect usage: contradicts "reckless" carelessness',
        bn: 'ভুল ব্যবহার: বেপরোয়া ও অসতর্ক আচরণের সাথে "fastidious" (খুঁতখুঁতে যত্নশীল) মানানসই নয়'
      }
    }
  },
  {
    id: 'u3-fit-09',
    difficulty: 'medium',
    targetWord: 'alleviate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Choose the sentence where "alleviate" is used INCORRECTLY:',
    options: [
      'Targeted food vouchers helped alleviate acute winter hardship among riverine families.',
      'Improved commuter rail scheduling alleviated peak-hour congestion across downtown roads.',
      'Debt restructuring alleviated immediate liquidity pressure on municipal utilities.',
      'Unregulated dumping alleviated river toxicity to hazardous concentrations.'
    ],
    correctIndex: 3,
    explanation: '"Alleviate" means to ease or reduce suffering or difficulty—never to raise toxicity to "hazardous concentrations".',
    partOfSpeech: 'Verb',
    whyItFits: 'Raising toxicity to hazardous levels is "aggravated" or "elevated", not "alleviated".',
    optionMeta: {
      'Targeted food vouchers helped alleviate acute winter hardship among riverine families.': {
        en: 'Valid usage: easing hardship',
        bn: 'সঠিক ব্যবহার: দুর্দশা লাঘব করা',
        why: 'Vouchers ease winter hardship properly.'
      },
      'Improved commuter rail scheduling alleviated peak-hour congestion across downtown roads.': {
        en: 'Valid usage: reducing traffic congestion',
        bn: 'সঠিক ব্যবহার: যানজট প্রশমন করা',
        why: 'Easing congestion is standard usage.'
      },
      'Debt restructuring alleviated immediate liquidity pressure on municipal utilities.': {
        en: 'Valid usage: relieving financial strain',
        bn: 'সঠিক ব্যবহার: আর্থিক চাপ কমানো',
        why: 'Relieving liquidity pressure uses "alleviate" precisely.'
      },
      'Unregulated dumping alleviated river toxicity to hazardous concentrations.': {
        en: 'Incorrect usage: confuses "alleviate" (reduce) with "elevate/aggravate" (worsen)',
        bn: 'ভুল ব্যবহার: বিষক্রিয়া বৃদ্ধি বোঝাতে "alleviate" (উপশম করা) ব্যবহার করা ভুল'
      }
    }
  },
  {
    id: 'u3-fit-10',
    difficulty: 'hard',
    targetWord: 'proliferate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence does "proliferate" fail to fit logically or grammatically?',
    options: [
      'Mobile payment agents proliferated rapidly across rural bazaars within five years.',
      'Misleading loan advertisements began to proliferate on unverified messaging channels.',
      'Strict zoning laws helped proliferate illegal billboards to virtually zero last quarter.',
      'Renewable microgrids have proliferated across off-grid island settlements.'
    ],
    correctIndex: 2,
    explanation: '"Proliferate" means to multiply or increase rapidly in numbers—contradicted by reducing billboards "to virtually zero".',
    partOfSpeech: 'Verb',
    whyItFits: 'Reducing a count to zero requires a verb like "curb" or "reduce", not "proliferate" (multiply rapidly).',
    optionMeta: {
      'Mobile payment agents proliferated rapidly across rural bazaars within five years.': {
        en: 'Valid usage: multiplied swiftly across areas',
        bn: 'সঠিক ব্যবহার: দ্রুত সংখ্যায় বৃদ্ধি পাওয়া',
        why: 'Intransitive rapid growth matches "proliferate".'
      },
      'Misleading loan advertisements began to proliferate on unverified messaging channels.': {
        en: 'Valid usage: spreading in large numbers',
        bn: 'সঠিক ব্যবহার: ব্যাপক হারে ছড়িয়ে পড়া',
        why: 'Ads multiplying across channels fit naturally.'
      },
      'Strict zoning laws helped proliferate illegal billboards to virtually zero last quarter.': {
        en: 'Incorrect usage: "proliferate" means multiply, not shrink to zero (and is intransitive)',
        bn: 'ভুল ব্যবহার: সংখ্যা শূন্যে নামিয়ে আনা বোঝাতে "proliferate" (দ্রুত বংশবৃদ্ধি/প্রসার) সম্পূর্ণ বিপরীত'
      },
      'Renewable microgrids have proliferated across off-grid island settlements.': {
        en: 'Valid usage: expanded widely in number',
        bn: 'সঠিক ব্যবহার: দ্রুত বিস্তৃত হওয়া',
        why: 'Intransitive expansion of microgrids fits properly.'
      }
    }
  },
  {
    id: 'u3-fit-11',
    difficulty: 'medium',
    targetWord: 'candid',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Select the sentence in which "candid" is used INCORRECTLY:',
    options: [
      'Shareholders appreciated the CEO’s candid admission of supply-chain miscalculations.',
      'During the exit interview, the engineer gave a candid critique of outdated software.',
      'The minister offered a candid, roundabout refusal designed to disguise his real stance.',
      'Candid boardroom debates often surface risks hidden in glossy presentations.'
    ],
    correctIndex: 2,
    explanation: '"Candid" means frank, honest, and straightforward—contradicted by "roundabout" and "designed to disguise his real stance".',
    partOfSpeech: 'Adjective',
    whyItFits: 'A statement designed to disguise someone’s real stance is evasive or disingenuous, never "candid".',
    optionMeta: {
      'Shareholders appreciated the CEO’s candid admission of supply-chain miscalculations.': {
        en: 'Valid usage: honest admission of mistakes',
        bn: 'সঠিক ব্যবহার: অকপট ও সৎ স্বীকারোক্তি',
        why: 'Openly admitting mistakes defines "candid".'
      },
      'During the exit interview, the engineer gave a candid critique of outdated software.': {
        en: 'Valid usage: frank and blunt critique',
        bn: 'সঠিক ব্যবহার: স্পষ্ট ও খোলামেলা সমালোচনা',
        why: 'Frank feedback in an exit interview is properly "candid".'
      },
      'The minister offered a candid, roundabout refusal designed to disguise his real stance.': {
        en: 'Incorrect usage: direct contradiction with "roundabout" and "disguise"',
        bn: 'ভুল ব্যবহার: উদ্দেশ্য গোপন করা এবং ঘুরিয়ে বলার সাথে "candid" (অকপট) সাংঘর্ষিক'
      },
      'Candid boardroom debates often surface risks hidden in glossy presentations.': {
        en: 'Valid usage: outspoken internal debate',
        bn: 'সঠিক ব্যবহার: খোলামেলা আলোচনা',
        why: 'Openly surfacing hidden risks fits "candid".'
      }
    }
  },
  {
    id: 'u3-fit-12',
    difficulty: 'hard',
    targetWord: 'vindicate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Identify the sentence where "vindicate" is used INCORRECTLY:',
    options: [
      'Fresh ledger receipts completely vindicated the clerk accused of embezzlement.',
      'Subsequent drought harvests vindicated agronomists who urged resilient seed varieties.',
      'The referee vindicated the injured striker with a strict two-match suspension.',
      'Newly declassified cables vindicated historians who doubted the official timeline.'
    ],
    correctIndex: 2,
    explanation: '"Vindicate" means to clear someone of blame or prove them right—not to punish them with a suspension.',
    partOfSpeech: 'Verb',
    whyItFits: 'Imposing a two-match suspension penalizes a player ("penalized" or "sanctioned"), the opposite of clearing blame ("vindicate").',
    optionMeta: {
      'Fresh ledger receipts completely vindicated the clerk accused of embezzlement.': {
        en: 'Valid usage: cleared from false accusation',
        bn: 'সঠিক ব্যবহার: মিথ্যা অভিযোগ থেকে নির্দোষ প্রমাণ করা',
        why: 'Receipts proving innocence fit "vindicate" directly.'
      },
      'Subsequent drought harvests vindicated agronomists who urged resilient seed varieties.': {
        en: 'Valid usage: proved predictions right',
        bn: 'সঠিক ব্যবহার: ভবিষ্যদ্বাণী সঠিক প্রমাণ করা',
        why: 'Events confirming prior advice exemplify "vindicate".'
      },
      'The referee vindicated the injured striker with a strict two-match suspension.': {
        en: 'Incorrect usage: penalizing someone is the opposite of clearing/vindicating them',
        bn: 'ভুল ব্যবহার: কাউকে শাস্তি দেওয়া বোঝাতে "vindicate" (নির্দোষ প্রমাণ করা) ভুল'
      },
      'Newly declassified cables vindicated historians who doubted the official timeline.': {
        en: 'Valid usage: proved scholars’ skepticism justified',
        bn: 'সঠিক ব্যবহার: ঐতিহাসিকদের যুক্তির যথার্থতা প্রমাণ করা',
        why: 'Cables confirming historians’ doubts fit cleanly.'
      }
    }
  },
  {
    id: 'u3-fit-13',
    difficulty: 'medium',
    targetWord: 'ephemeral',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "ephemeral" used INCORRECTLY?',
    options: [
      'Analysts warned that speculative cryptocurrency rallies are often ephemeral.',
      'Morning mist clinging to the tea gardens proved ephemeral under rising sun.',
      'Granite aqueducts built by ancient engineers remain an ephemeral monument today.',
      'Social media outrage rarely translates into policy because attention spans are ephemeral.'
    ],
    correctIndex: 2,
    explanation: '"Ephemeral" means lasting for a very short time—incompatible with enduring granite aqueducts that still stand today.',
    partOfSpeech: 'Adjective',
    whyItFits: 'Ancient granite monuments standing today are enduring or perennial, the exact opposite of "ephemeral".',
    optionMeta: {
      'Analysts warned that speculative cryptocurrency rallies are often ephemeral.': {
        en: 'Valid usage: short-lived market surges',
        bn: 'সঠিক ব্যবহার: ক্ষণস্থায়ী বাজার উত্থান',
        why: 'Brief speculative surges are truly ephemeral.'
      },
      'Morning mist clinging to the tea gardens proved ephemeral under rising sun.': {
        en: 'Valid usage: quickly vanishing mist',
        bn: 'সঠিক ব্যবহার: দ্রুত মিলিয়ে যাওয়া কুয়াশা',
        why: 'Mist disappearing in sunlight fits properly.'
      },
      'Granite aqueducts built by ancient engineers remain an ephemeral monument today.': {
        en: 'Incorrect usage: ancient standing granite is enduring, not short-lived',
        bn: 'ভুল ব্যবহার: যুগ যুগ ধরে টিকে থাকা স্থাপনাকে "ক্ষণস্থায়ী" বলা অসঙ্গত'
      },
      'Social media outrage rarely translates into policy because attention spans are ephemeral.': {
        en: 'Valid usage: fleeting public attention',
        bn: 'সঠিক ব্যবহার: ক্ষণস্থায়ী জনমনোযোগ',
        why: 'Fleeting online attention matches "ephemeral".'
      }
    }
  },
  {
    id: 'u3-fit-14',
    difficulty: 'hard',
    targetWord: 'disseminate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Which sentence uses "disseminate" INCORRECTLY?',
    options: [
      'Extension officers disseminated drought-resistant planting guides across sixty villages.',
      'Central banks disseminate quarterly inflation forecasts to anchor market expectations.',
      'The spy disseminated sensitive blueprints inside a locked steel vault.',
      'Public broadcasters helped disseminate cyclone evacuation alerts ahead of landfall.'
    ],
    correctIndex: 2,
    explanation: '"Disseminate" means to spread information or ideas widely—not to hide blueprints inside a locked vault.',
    partOfSpeech: 'Verb',
    whyItFits: 'Locking blueprints away conceals them ("concealed" or "sequestered"), the opposite of spreading widely ("disseminate").',
    optionMeta: {
      'Extension officers disseminated drought-resistant planting guides across sixty villages.': {
        en: 'Valid usage: distributing guides widely',
        bn: 'সঠিক ব্যবহার: তথ্য বা নির্দেশিকা ব্যাপকভাবে প্রচার করা',
        why: 'Spreading guides across sixty villages exemplifies dissemination.'
      },
      'Central banks disseminate quarterly inflation forecasts to anchor market expectations.': {
        en: 'Valid usage: publishing economic forecasts widely',
        bn: 'সঠিক ব্যবহার: পূর্বাভাস জনসমক্ষে প্রকাশ করা',
        why: 'Sharing policy forecasts widely matches "disseminate".'
      },
      'The spy disseminated sensitive blueprints inside a locked steel vault.': {
        en: 'Incorrect usage: locking inside a vault hides rather than spreads information',
        bn: 'ভুল ব্যবহার: ভল্টে লুকিয়ে রাখা বোঝাতে "disseminate" (ব্যাপক প্রচার) ব্যবহার ভুল'
      },
      'Public broadcasters helped disseminate cyclone evacuation alerts ahead of landfall.': {
        en: 'Valid usage: broadcasting urgent warnings broadly',
        bn: 'সঠিক ব্যবহার: সতর্কবার্তা সর্বত্র ছড়িয়ে দেওয়া',
        why: 'Broadcasting emergency alerts fits accurately.'
      }
    }
  },
  {
    id: 'u3-fit-15',
    difficulty: 'medium',
    targetWord: 'reticent',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Choose the sentence where "reticent" is used INCORRECTLY:',
    options: [
      'Reticent witnesses seldom volunteer details unless questioned sympathetically.',
      'The chief economist stayed reticent regarding next quarter’s interest-rate vote.',
      'Known for reticent gossiping, the talkative columnist broadcast secrets every morning.',
      'Rural savers remained reticent about adopting unfamiliar digital wallets.'
    ],
    correctIndex: 2,
    explanation: '"Reticent" means reserved or reluctant to speak—directly contradicting "gossiping", "talkative", and broadcasting secrets.',
    partOfSpeech: 'Adjective',
    whyItFits: 'A talkative columnist broadcasting secrets is garrulous or indiscreet, never "reticent".',
    optionMeta: {
      'Reticent witnesses seldom volunteer details unless questioned sympathetically.': {
        en: 'Valid usage: reserved speakers hesitant to share',
        bn: 'সঠিক ব্যবহার: স্বল্পভাষী বা কথা বলতে অনিচ্ছুক',
        why: 'Not volunteering details defines "reticent".'
      },
      'The chief economist stayed reticent regarding next quarter’s interest-rate vote.': {
        en: 'Valid usage: tight-lipped about upcoming policy',
        bn: 'সঠিক ব্যবহার: নীতিগত সিদ্ধান্তে নীরব বা সংযত থাকা',
        why: 'Keeping quiet on policy votes fits cleanly.'
      },
      'Known for reticent gossiping, the talkative columnist broadcast secrets every morning.': {
        en: 'Incorrect usage: contradicts "talkative" and "broadcast secrets"',
        bn: 'ভুল ব্যবহার: বাচাল ও গুজব রটনাকারীকে "স্বল্পভাষী" বলা স্ববিরোধী'
      },
      'Rural savers remained reticent about adopting unfamiliar digital wallets.': {
        en: 'Valid usage: hesitant or reserved toward adoption',
        bn: 'সঠিক ব্যবহার: নতুন কিছু গ্রহণে দ্বিধাগ্রস্ত বা সংকুচিত',
        why: 'Reluctance toward unfamiliar tech is standard extended usage.'
      }
    }
  },
  {
    id: 'u3-fit-16',
    difficulty: 'hard',
    targetWord: 'exacerbate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "exacerbate" used INCORRECTLY?',
    options: [
      'Hoarding essential grains during floods can rapidly exacerbate retail inflation.',
      'Sudden credit freezes often exacerbate liquidity stress at mid-tier banks.',
      'Early physiotherapy exercises helped exacerbate his shoulder pain until he recovered fully.',
      'Cutting urban tree cover without drainage upgrades will exacerbate heat islands.'
    ],
    correctIndex: 2,
    explanation: '"Exacerbate" means to make a problem or pain worse—incompatible with "until he recovered fully".',
    partOfSpeech: 'Verb',
    whyItFits: 'Rehabilitation exercises helping a patient recover "alleviate" pain rather than worsen ("exacerbate") it.',
    optionMeta: {
      'Hoarding essential grains during floods can rapidly exacerbate retail inflation.': {
        en: 'Valid usage: worsening inflation',
        bn: 'সঠিক ব্যবহার: মূল্যস্ফীতি আরও বাড়িয়ে তোলা',
        why: 'Hoarding worsens inflation.'
      },
      'Sudden credit freezes often exacerbate liquidity stress at mid-tier banks.': {
        en: 'Valid usage: aggravating financial stress',
        bn: 'সঠিক ব্যবহার: তারল্য সংকট আরও তীব্র করা',
        why: 'Freezes deepen liquidity stress.'
      },
      'Early physiotherapy exercises helped exacerbate his shoulder pain until he recovered fully.': {
        en: 'Incorrect usage: "exacerbate" means worsen, conflicting with recovery',
        bn: 'ভুল ব্যবহার: সুস্থ হয়ে ওঠার প্রেক্ষাপটে ব্যথা কমানো অর্থে "exacerbate" (তীব্রতর করা) ভুল'
      },
      'Cutting urban tree cover without drainage upgrades will exacerbate heat islands.': {
        en: 'Valid usage: worsening urban heat',
        bn: 'সঠিক ব্যবহার: তাপমাত্রাজনিত সমস্যা আরও বাড়ানো',
        why: 'Removing shade makes heat islands worse.'
      }
    }
  },
  {
    id: 'u3-fit-17',
    difficulty: 'medium',
    targetWord: 'coherent',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Select the sentence in which "coherent" is used INCORRECTLY:',
    options: [
      'A coherent fiscal framework aligns tax reform with realistic capital budgets.',
      'Witnesses gave remarkably coherent accounts matching timestamped security footage.',
      'Despite fever and exhaustion, his speech remained coherent and well-organized.',
      'Critics mocked the coherent pamphlet as a jumble of contradictory fragments.'
    ],
    correctIndex: 3,
    explanation: '"Coherent" means logical, unified, and clear—directly contradicted by "a jumble of contradictory fragments".',
    partOfSpeech: 'Adjective',
    whyItFits: 'A jumble of contradictory fragments is "incoherent", the exact antonym of "coherent".',
    optionMeta: {
      'A coherent fiscal framework aligns tax reform with realistic capital budgets.': {
        en: 'Valid usage: logically unified framework',
        bn: 'সঠিক ব্যবহার: সুসংগত ও যুক্তিযুক্ত কাঠামো',
        why: 'Aligning tax and budget policy is coherent.'
      },
      'Witnesses gave remarkably coherent accounts matching timestamped security footage.': {
        en: 'Valid usage: consistent and logical testimony',
        bn: 'সঠিক ব্যবহার: ধারাবাহিক ও স্পষ্ট বিবরণ',
        why: 'Accounts aligning with evidence are coherent.'
      },
      'Despite fever and exhaustion, his speech remained coherent and well-organized.': {
        en: 'Valid usage: lucid and clear speech',
        bn: 'সঠিক ব্যবহার: স্পষ্ট ও সুশৃঙ্খল বক্তব্য',
        why: 'Well-organized speech defines "coherent".'
      },
      'Critics mocked the coherent pamphlet as a jumble of contradictory fragments.': {
        en: 'Incorrect usage: logical unity clashes with "contradictory fragments"',
        bn: 'ভুল ব্যবহার: স্ববিরোধী টুকরো কথার জগাখিচুড়িকে "coherent" (সুসংগত) বলা ভুল'
      }
    }
  },
  {
    id: 'u3-fit-18',
    difficulty: 'hard',
    targetWord: 'opaque',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Identify the sentence where "opaque" is used INCORRECTLY:',
    options: [
      'Frosted laboratory glass provides an opaque barrier against direct glare.',
      'Watchdogs faulted the subsidiary’s opaque ownership trail through shell companies.',
      'Opaque statistical footnotes left bondholders guessing how debt ratios were derived.',
      'Journalists praised the ministry’s opaque open-data portal for publishing every line clearly.'
    ],
    correctIndex: 3,
    explanation: '"Opaque" means impossible to see through or difficult to understand—never open and clearly explained.',
    partOfSpeech: 'Adjective',
    whyItFits: 'A portal praised for publishing every line clearly is "transparent", the antonym of "opaque".',
    optionMeta: {
      'Frosted laboratory glass provides an opaque barrier against direct glare.': {
        en: 'Valid usage: blocking light physically',
        bn: 'সঠিক ব্যবহার: আলো অপ্রবেশ্য বা অস্বচ্ছ আবরণ',
        why: 'Frosted glass blocking light fits literally.'
      },
      'Watchdogs faulted the subsidiary’s opaque ownership trail through shell companies.': {
        en: 'Valid usage: deliberately unclear financial trail',
        bn: 'সঠিক ব্যবহার: অস্পষ্ট ও গোপন মালিকানা কাঠামো',
        why: 'Obscure shell trails are routinely called opaque.'
      },
      'Opaque statistical footnotes left bondholders guessing how debt ratios were derived.': {
        en: 'Valid usage: obscure and hard-to-interpret prose',
        bn: 'সঠিক ব্যবহার: দুর্বোধ্য বা অস্পষ্ট তথ্য',
        why: 'Confusing technical footnotes fit "opaque".'
      },
      'Journalists praised the ministry’s opaque open-data portal for publishing every line clearly.': {
        en: 'Incorrect usage: "opaque" (obscure) contradicts publishing everything clearly',
        bn: 'ভুল ব্যবহার: স্পষ্টভাবে সব তথ্য প্রকাশ করা পোর্টালকে "opaque" (অস্বচ্ছ) বলা বিপরীত'
      }
    }
  },
  {
    id: 'u3-fit-19',
    difficulty: 'medium',
    targetWord: 'substantiate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "substantiate" used INCORRECTLY?',
    options: [
      'Auditors asked the contractor to substantiate fuel invoices with signed delivery logs.',
      'Field surveys substantiated complaints that rural clinics lacked cold-chain storage.',
      'Without customs receipts, the importer could not substantiate his tax-credit claim.',
      'Gossip columnists substantiated baseless rumors solely by inventing anonymous whispers.'
    ],
    correctIndex: 3,
    explanation: '"Substantiate" means to prove with solid evidence—impossible to accomplish "solely by inventing anonymous whispers".',
    partOfSpeech: 'Verb',
    whyItFits: 'Inventing anonymous whispers fabricates rumors rather than proving them with verifiable evidence.',
    optionMeta: {
      'Auditors asked the contractor to substantiate fuel invoices with signed delivery logs.': {
        en: 'Valid usage: backing invoices with logs',
        bn: 'সঠিক ব্যবহার: স্বাক্ষরিত নথি দিয়ে বিল প্রমাণ করা',
        why: 'Supporting claims with logs defines "substantiate".'
      },
      'Field surveys substantiated complaints that rural clinics lacked cold-chain storage.': {
        en: 'Valid usage: confirming complaints empirically',
        bn: 'সঠিক ব্যবহার: জরিপের মাধ্যমে অভিযোগের সত্যতা প্রমাণ করা',
        why: 'Empirical surveys proving complaints fit cleanly.'
      },
      'Without customs receipts, the importer could not substantiate his tax-credit claim.': {
        en: 'Valid usage: proving a tax claim with documents',
        bn: 'সঠিক ব্যবহার: রসিদ দিয়ে কর-ছাড়ের দাবি প্রমাণ করা',
        why: 'Requiring receipts to prove claims is exact usage.'
      },
      'Gossip columnists substantiated baseless rumors solely by inventing anonymous whispers.': {
        en: 'Incorrect usage: invented whispers cannot supply real proof',
        bn: 'ভুল ব্যবহার: ভিত্তিহীন কল্পনা দিয়ে কোনো কিছু "প্রমাণ" (substantiate) করা যায় না'
      }
    }
  },
  {
    id: 'u3-fit-20',
    difficulty: 'hard',
    targetWord: 'indifferent',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Choose the sentence where "indifferent" is used INCORRECTLY:',
    options: [
      'Yields stayed sluggish because global buyers were indifferent to ungraded tea lots.',
      'Though critics raved, the novelist remained indifferent to fleeting literary prizes.',
      'Indifferent maintenance along rural culverts accelerates monsoon road erosion.',
      'With passionate, indifferent devotion, volunteers guarded the nesting sea turtles nightly.'
    ],
    correctIndex: 3,
    explanation: '"Indifferent" means unconcerned, apathetic, or mediocre—contradicted directly by "passionate devotion".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Passionate devotion entails intense care and commitment, which is the opposite of indifference.',
    optionMeta: {
      'Yields stayed sluggish because global buyers were indifferent to ungraded tea lots.': {
        en: 'Valid usage: showing no buyer interest',
        bn: 'সঠিক ব্যবহার: ক্রেতাদের অনাগ্রহ বা উদাসীনতা',
        why: 'Lack of buyer interest uses "indifferent to" properly.'
      },
      'Though critics raved, the novelist remained indifferent to fleeting literary prizes.': {
        en: 'Valid usage: unconcerned about awards',
        bn: 'সঠিক ব্যবহার: পুরস্কারের প্রতি নির্মোহ বা উদাসীন',
        why: 'Lack of concern for awards matches "indifferent".'
      },
      'Indifferent maintenance along rural culverts accelerates monsoon road erosion.': {
        en: 'Valid usage: careless or mediocre quality',
        bn: 'সঠিক ব্যবহার: দায়সারা বা নিম্নমানের রক্ষণাবেক্ষণ',
        why: '"Indifferent" also means mediocre/half-hearted in formal prose.'
      },
      'With passionate, indifferent devotion, volunteers guarded the nesting sea turtles nightly.': {
        en: 'Incorrect usage: "passionate devotion" cancels out "indifferent" (uncaring)',
        bn: 'ভুল ব্যবহার: গভীর আবেগময় নিষ্ঠার সাথে "indifferent" (উদাসীন) সম্পূর্ণ পরস্পরবিরোধী'
      }
    }
  },
  {
    id: 'u3-fit-21',
    difficulty: 'medium',
    targetWord: 'emulate',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence does "emulate" NOT fit the context?',
    options: [
      'Emerging cooperatives sought to emulate the dairy union’s transparent pricing model.',
      'Apprentice drafters studied veteran blueprints closely to emulate their clean linework.',
      'Strict environmental norms aim to emulate toxic chemical spills across industrial zones.',
      'Young exporters tried to emulate Singapore’s disciplined port logistics.'
    ],
    correctIndex: 2,
    explanation: '"Emulate" means to imitate an admired standard or strive to equal someone—one prevents, never emulates, toxic spills.',
    partOfSpeech: 'Verb',
    whyItFits: 'Toxic chemical spills are hazards to eliminate or prevent, not models worthy of imitation ("emulate").',
    optionMeta: {
      'Emerging cooperatives sought to emulate the dairy union’s transparent pricing model.': {
        en: 'Valid usage: imitate an admirable model',
        bn: 'সঠিক ব্যবহার: সফল মডেল অনুসরণ বা অনুকরণ করা',
        why: 'Copying a successful pricing model fits "emulate".'
      },
      'Apprentice drafters studied veteran blueprints closely to emulate their clean linework.': {
        en: 'Valid usage: match skilled craftsmanship',
        bn: 'সঠিক ব্যবহার: দক্ষতা অনুকরণের চেষ্টা করা',
        why: 'Striving to match veteran work exemplifies "emulate".'
      },
      'Strict environmental norms aim to emulate toxic chemical spills across industrial zones.': {
        en: 'Incorrect usage: norms prevent rather than imitate toxic spills',
        bn: 'ভুল ব্যবহার: বিষাক্ত বর্জ্য নিঃসরণ রোধ করা হয়, অনুকরণ (emulate) করা হয় না'
      },
      'Young exporters tried to emulate Singapore’s disciplined port logistics.': {
        en: 'Valid usage: match high logistics efficiency',
        bn: 'সঠিক ব্যবহার: উন্নত ব্যবস্থাপনার অনুকরণ করা',
        why: 'Following an admired port benchmark uses "emulate" aptly.'
      }
    }
  },
  {
    id: 'u3-fit-22',
    difficulty: 'hard',
    targetWord: 'obsolete',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Identify the sentence where "obsolete" is used INCORRECTLY:',
    options: [
      'Digital clearinghouses rendered paper passbooks largely obsolete in urban branches.',
      'Spare parts are scarce because that diesel turbine model became obsolete decades ago.',
      'Engineers deployed obsolete cutting-edge sensors launched only yesterday.',
      'Encrypted mobile signatures made manual rubber-stamp ledgers obsolete.'
    ],
    correctIndex: 2,
    explanation: '"Obsolete" means out of date and no longer in use—directly contradicting "cutting-edge" and "launched only yesterday".',
    partOfSpeech: 'Adjective',
    whyItFits: 'Brand-new cutting-edge technology cannot simultaneously be outdated ("obsolete").',
    optionMeta: {
      'Digital clearinghouses rendered paper passbooks largely obsolete in urban branches.': {
        en: 'Valid usage: replaced outdated paper passbooks',
        bn: 'সঠিক ব্যবহার: পুরোনো ব্যবস্থাকে অপ্রচলিত করে দেওয়া',
        why: 'Digital tools making paper outdated fits precisely.'
      },
      'Spare parts are scarce because that diesel turbine model became obsolete decades ago.': {
        en: 'Valid usage: discontinued old hardware',
        bn: 'সঠিক ব্যবহার: বহু আগে অপ্রচলিত হয়ে যাওয়া যন্ত্র',
        why: 'Older out-of-production machines are obsolete.'
      },
      'Engineers deployed obsolete cutting-edge sensors launched only yesterday.': {
        en: 'Incorrect usage: "obsolete" (outdated) directly clashes with "cutting-edge"',
        bn: 'ভুল ব্যবহার: সদ্য উদ্ভাবিত অত্যাধুনিক যন্ত্রকে "অপ্রচলিত" বলা স্ববিরোধী'
      },
      'Encrypted mobile signatures made manual rubber-stamp ledgers obsolete.': {
        en: 'Valid usage: superseded manual stamping',
        bn: 'সঠিক ব্যবহার: পুরোনো পদ্ধতির প্রচলন শেষ হওয়া',
        why: 'Replacing manual stamps accurately describes obsolescence.'
      }
    }
  },
  {
    id: 'u3-fit-23',
    difficulty: 'medium',
    targetWord: 'disparity',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'In which sentence is "disparity" used INCORRECTLY?',
    options: [
      'The census highlighted a sharp wage disparity between urban tech hubs and rural districts.',
      'Subsidized rail passes helped narrow the regional mobility disparity.',
      'Auditors noticed a suspicious disparity between reported inventory and warehouse counts.',
      'Identical twins shared a striking disparity in height because both measured exactly 172 cm.'
    ],
    correctIndex: 3,
    explanation: '"Disparity" means a noticeable difference or inequality—contradicted by measuring "exactly 172 cm" (equality, or "parity").',
    partOfSpeech: 'Noun',
    whyItFits: 'Identical measurements represent "parity" (equality), the exact opposite of "disparity".',
    optionMeta: {
      'The census highlighted a sharp wage disparity between urban tech hubs and rural districts.': {
        en: 'Valid usage: unequal regional pay gap',
        bn: 'সঠিক ব্যবহার: আয়ের স্পষ্ট বৈষম্য বা পার্থক্য',
        why: 'Pay gaps are standard "disparity".'
      },
      'Subsidized rail passes helped narrow the regional mobility disparity.': {
        en: 'Valid usage: narrowing inequality in transit access',
        bn: 'সঠিক ব্যবহার: যাতায়াত সুবিধার বৈষম্য কমানো',
        why: 'Inequality between regions uses "disparity" aptly.'
      },
      'Auditors noticed a suspicious disparity between reported inventory and warehouse counts.': {
        en: 'Valid usage: mismatch between two figures',
        bn: 'সঠিক ব্যবহার: দুই হিসাবের মধ্যে অমিল বা গরমিল',
        why: 'Gap between books and stock fits "disparity".'
      },
      'Identical twins shared a striking disparity in height because both measured exactly 172 cm.': {
        en: 'Incorrect usage: identical measurements show parity, not disparity',
        bn: 'ভুল ব্যবহার: উভয়ের উচ্চতা সমান হলে সেখানে "disparity" (বৈষম্য) থাকে না'
      }
    }
  },
  {
    id: 'u3-fit-24',
    difficulty: 'hard',
    targetWord: 'complacent',
    questionFormat: 'contextual_incorrect_usage',
    prompt: 'Select the sentence in which "complacent" is used INCORRECTLY:',
    options: [
      'After three profitable quarters, management grew complacent and ignored rising defaults.',
      'Complacent flood-control officials delayed sluice-gate repairs before cyclone season.',
      'A complacent cybersecurity team rests solely on outdated firewalls.',
      'Driven by complacent paranoia, the sleepless guard checked every perimeter lock hourly.'
    ],
    correctIndex: 3,
    explanation: '"Complacent" means smugly unconcerned or overly relaxed about danger—contradicted by "paranoia" and checking every lock hourly.',
    partOfSpeech: 'Adjective',
    whyItFits: 'An anxious guard obsessively checking locks every hour is vigilant or paranoid, never "complacent".',
    optionMeta: {
      'After three profitable quarters, management grew complacent and ignored rising defaults.': {
        en: 'Valid usage: overconfident neglect after success',
        bn: 'সঠিক ব্যবহার: সাফল্যের পর আত্মতুষ্ট হয়ে সতর্কতা হারানো',
        why: 'Ignoring risks due to comfort defines "complacent".'
      },
      'Complacent flood-control officials delayed sluice-gate repairs before cyclone season.': {
        en: 'Valid usage: overly relaxed failure to prepare',
        bn: 'সঠিক ব্যবহার: দায়িত্বে উদাসীন ও আত্মতুষ্ট থাকা',
        why: 'Delaying repairs out of false security fits cleanly.'
      },
      'A complacent cybersecurity team rests solely on outdated firewalls.': {
        en: 'Valid usage: uncritical satisfaction with weak defense',
        bn: 'সঠিক ব্যবহার: পুরোনো ব্যবস্থায় নিশ্চিন্ত হয়ে বসে থাকা',
        why: 'Resting on outdated defenses exemplifies complacency.'
      },
      'Driven by complacent paranoia, the sleepless guard checked every perimeter lock hourly.': {
        en: 'Incorrect usage: smug relaxation directly opposes sleepless paranoia',
        bn: 'ভুল ব্যবহার: অতিসতর্ক ও উদ্বিগ্ন আচরণকে "complacent" (নিশ্চিন্ত/আত্মতুষ্ট) বলা যায় না'
      }
    }
  }
];

export const UPGRADE3_PREPOSITIONS: CuratedMCQItem[] = [
  {
    id: 'u3-prep-01',
    difficulty: 'medium',
    targetWord: 'impervious',
    prompt: 'The revised bond covenant appears impervious _____ speculative exchange-rate fluctuations.',
    options: ['to', 'from', 'against', 'with'],
    correctIndex: 0,
    explanation: 'Formal academic and banking English strictly pairs "impervious" with "to" (unaffected by).',
    partOfSpeech: 'Preposition',
    whyItFits: '"Impervious to" means unable to be affected or penetrated by external shocks.',
    optionMeta: {
      to: { en: 'standard complement after "impervious"', bn: '"impervious" শব্দের পর সঠিক preposition হলো "to"' },
      from: { en: 'incorrect pairing with impervious', bn: 'ভুল প্রিপজিশন', why: '"Immune from" exists occasionally, not "impervious from".' },
      against: { en: 'incorrect pairing with impervious', bn: 'ভুল প্রিপজিশন', why: '"Impervious" does not take "against".' },
      with: { en: 'incorrect pairing with impervious', bn: 'ভুল প্রিপজিশন', why: '"Impervious" requires "to", never "with".' }
    }
  },
  {
    id: 'u3-prep-02',
    difficulty: 'hard',
    targetWord: 'remonstrate',
    prompt: 'Small depositors began to remonstrate _____ bank directors over unexpected account maintenance charges.',
    options: ['with', 'at', 'for', 'into'],
    correctIndex: 0,
    explanation: 'You remonstrate WITH a person (protest firmly) and remonstrate AGAINST a policy or measure.',
    partOfSpeech: 'Preposition',
    whyItFits: 'Because the object is a group of people ("bank directors"), idiomatic English uses "remonstrate with".',
    optionMeta: {
      with: { en: 'protest firmly to a person ("remonstrate with someone")', bn: 'কারও সাথে প্রতিবাদ বা আপত্তি জানানো অর্থে "with" বসে' },
      at: { en: 'unidiomatic after remonstrate', bn: 'ভুল প্রিপজিশন', why: 'Standard grammar uses "with" before people.' },
      for: { en: 'unidiomatic after remonstrate', bn: 'ভুল প্রিপজিশন', why: '"Remonstrate for" is incorrect.' },
      into: { en: 'unidiomatic after remonstrate', bn: 'ভুল প্রিপজিশন', why: '"Into" implies direction, not protest.' }
    }
  },
  {
    id: 'u3-prep-03',
    difficulty: 'medium',
    targetWord: 'incompatible',
    prompt: 'Off-balance-sheet guarantees proved incompatible _____ Basel liquidity-coverage norms.',
    options: ['with', 'to', 'from', 'upon'],
    correctIndex: 0,
    explanation: 'The adjective "incompatible" always collocates with "with" when contrasting two rules or qualities.',
    partOfSpeech: 'Preposition',
    whyItFits: '"Incompatible with" expresses inability to coexist alongside regulatory norms.',
    optionMeta: {
      with: { en: 'correct collocation: incompatible with', bn: '"incompatible" শব্দের পর সর্বদা "with" বসে' },
      to: { en: 'wrong preposition; "contrary" takes "to"', bn: 'ভুল প্রিপজিশন', why: '"Contrary to" uses "to", whereas "incompatible" takes "with".' },
      from: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Never pairs with "from".' },
      upon: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Upon" does not follow "incompatible".' }
    }
  },
  {
    id: 'u3-prep-04',
    difficulty: 'hard',
    targetWord: 'vested',
    prompt: 'Authority to revoke noncompliant brokerage licenses is vested _____ the Securities Commission.',
    options: ['in', 'upon', 'on', 'into'],
    correctIndex: 0,
    explanation: 'Legal and statutory English distinguishes "vest authority IN an institution" from "vest an institution WITH authority".',
    partOfSpeech: 'Preposition',
    whyItFits: 'When power is placed under an agency’s jurisdiction, the fixed legal phrase is "vested in".',
    optionMeta: {
      in: { en: 'correct legal idiom: vested in a body', bn: 'আইনি ভাষায় ক্ষমতা অর্পিত থাকা অর্থে "vested in" বসে' },
      upon: { en: 'unidiomatic after "vested"', bn: 'ভুল প্রিপজিশন', why: '"Conferred upon" uses "upon", not "vested".' },
      on: { en: 'unidiomatic after "vested"', bn: 'ভুল প্রিপজিশন', why: '"Bestowed on" uses "on", not "vested".' },
      into: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Not used in statutory vesting clauses.' }
    }
  },
  {
    id: 'u3-prep-05',
    difficulty: 'easy',
    targetWord: 'oblivious',
    prompt: 'Speculators rushed into overvalued tech stocks, seemingly oblivious _____ tightening credit costs.',
    options: ['to', 'from', 'against', 'about'],
    correctIndex: 0,
    explanation: 'Standard formal English pairs "oblivious" with "to" (or occasionally "of", not among these distractors).',
    partOfSpeech: 'Preposition',
    whyItFits: '"Oblivious to" means unaware of or indifferent to an obvious risk.',
    optionMeta: {
      to: { en: 'standard collocation: oblivious to', bn: '"oblivious" এর পর "to" (উদাসীন বা অসচেতন অর্থে) বসে' },
      from: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Oblivious" never takes "from".' },
      against: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Oblivious" does not take "against".' },
      about: { en: 'nonstandard in exam grammar', bn: 'ভুল প্রিপজিশন', why: 'IBA/Bank grammar requires "oblivious to" (or "of").' }
    }
  },
  {
    id: 'u3-prep-06',
    difficulty: 'hard',
    targetWord: 'animosity',
    prompt: 'Longstanding trade disputes bred mutual animosity _____ rival shipping cartels.',
    options: ['between', 'into', 'upon', 'from'],
    correctIndex: 0,
    explanation: 'Animosity shared reciprocally by two sides uses "between"; feelings directed outward take "toward" or "against".',
    partOfSpeech: 'Preposition',
    whyItFits: 'Reciprocal hostility ("mutual animosity") calls for "between".',
    optionMeta: {
      between: { en: 'correct for mutual hostility involving two sides', bn: 'পারস্পরিক শত্রুতা বোঝাতে "between" ব্যবহৃত হয়' },
      into: { en: 'incorrect after animosity', bn: 'ভুল প্রিপজিশন', why: 'Never links animosity to parties.' },
      upon: { en: 'incorrect after animosity', bn: 'ভুল প্রিপজিশন', why: '"Upon" does not express hostility between rivals.' },
      from: { en: 'incorrect here', bn: 'ভুল প্রিপজিশন', why: '"From" would indicate source rather than mutual antagonism.' }
    }
  },
  {
    id: 'u3-prep-07',
    difficulty: 'medium',
    targetWord: 'tantamount',
    prompt: 'Delaying loan classification beyond statutory deadlines is tantamount _____ concealing nonperforming assets.',
    options: ['to', 'with', 'as', 'for'],
    correctIndex: 0,
    explanation: '"Tantamount" always takes "to" plus a noun or gerund phrase ("tantamount to doing something").',
    partOfSpeech: 'Preposition',
    whyItFits: '"Tantamount to" means virtually equivalent in seriousness to something else.',
    optionMeta: {
      to: { en: 'fixed collocation: tantamount to + gerund', bn: '"tantamount" শব্দের পর সর্বদা "to" বসে' },
      with: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Consistent with" uses "with", not "tantamount".' },
      as: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Regarded as" uses "as", never "tantamount as".' },
      for: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Tantamount" never pairs with "for".' }
    }
  },
  {
    id: 'u3-prep-08',
    difficulty: 'medium',
    targetWord: 'conducive',
    prompt: 'Predictable tariff schedules are far more conducive _____ long-term manufacturing investment than sudden exemptions.',
    options: ['to', 'for', 'with', 'in'],
    correctIndex: 0,
    explanation: '"Conducive" always takes "to" (meaning helpful in producing a desired outcome).',
    partOfSpeech: 'Preposition',
    whyItFits: 'High-frequency IBA exam rule: "conducive to", never "conducive for".',
    optionMeta: {
      to: { en: 'fixed exam rule: conducive to', bn: 'সহায়ক বা অনুকূল অর্থে "conducive to" বসে' },
      for: { en: 'common exam trap', bn: 'সাধারণ ভুল প্রিপজিশন', why: 'Candidates mistakenly use "for", but "conducive" strictly requires "to".' },
      with: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Does not collocate with "with".' },
      in: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Never pairs with "in".' }
    }
  },
  {
    id: 'u3-prep-09',
    difficulty: 'hard',
    targetWord: 'acquiesce',
    prompt: 'Rather than litigate for years, minority directors chose to acquiesce _____ the restructuring settlement.',
    options: ['in', 'on', 'against', 'with'],
    correctIndex: 0,
    explanation: 'Formal written English pairs "acquiesce" with "in" (accept something passively without protest).',
    partOfSpeech: 'Preposition',
    whyItFits: 'Though "to" appears informally, standard competitive exams test "acquiesce in".',
    optionMeta: {
      in: { en: 'traditional formal collocation: acquiesce in', bn: 'শর্ত বা সিদ্ধান্ত মেনে নেওয়া অর্থে প্রমিত ইংরেজিতে "acquiesce in" বসে' },
      on: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Agree on" takes "on", not "acquiesce".' },
      against: { en: 'opposite meaning', bn: 'ভুল অর্থ', why: 'Implies resistance rather than acceptance.' },
      with: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Comply with" takes "with", not "acquiesce".' }
    }
  },
  {
    id: 'u3-prep-10',
    difficulty: 'easy',
    targetWord: 'adept',
    prompt: 'Forensic accountants are particularly adept _____ spotting circular shell-company invoices.',
    options: ['at', 'into', 'upon', 'of'],
    correctIndex: 0,
    explanation: '"Adept" pairs with "at" (or "in") before a skill or "-ing" gerund.',
    partOfSpeech: 'Preposition',
    whyItFits: '"Adept at spotting" is the clearest standard collocation for practical skill.',
    optionMeta: {
      at: { en: 'standard collocation: adept at + gerund', bn: 'দক্ষ অর্থে "adept at" ব্যবহৃত হয়' },
      into: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Into" indicates motion, not skill.' },
      upon: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Adept" does not pair with "upon".' },
      of: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Capable of" uses "of", whereas "adept" uses "at/in".' }
    }
  },
  {
    id: 'u3-prep-11',
    difficulty: 'hard',
    targetWord: 'bereft',
    prompt: 'Divested of core depots and skilled dispatchers, the courier fleet stood bereft _____ competitive value.',
    options: ['of', 'from', 'without', 'off'],
    correctIndex: 0,
    explanation: '"Bereft" always takes "of" (meaning deprived of or completely lacking).',
    partOfSpeech: 'Preposition',
    whyItFits: '"Bereft of" is an invariable formal collocation.',
    optionMeta: {
      of: { en: 'fixed formal phrase: bereft of', bn: 'বঞ্চিত বা শূন্য অর্থে "bereft" এর পর "of" বসে' },
      from: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: '"Deprived" and "bereft" both require "of", not "from".' },
      without: { en: 'redundant and ungrammatical', bn: 'ভুল প্রিপজিশন', why: '"Bereft" already means without.' },
      off: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Not used after "bereft".' }
    }
  },
  {
    id: 'u3-prep-12',
    difficulty: 'medium',
    targetWord: 'indispensable',
    prompt: 'Reliable cold-chain transport has become indispensable _____ exporting fresh horticulture produce.',
    options: ['to', 'from', 'with', 'against'],
    correctIndex: 0,
    explanation: '"Indispensable" pairs with "to" (essential to someone/something) or "for" (a purpose); among these options, "to" is exact.',
    partOfSpeech: 'Preposition',
    whyItFits: '"Indispensable to" connects the necessity directly to the export activity.',
    optionMeta: {
      to: { en: 'standard complement: indispensable to', bn: 'অপরিহার্য অর্থে "indispensable to" সঠিক' },
      from: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Cannot pair "indispensable" with "from".' },
      with: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Never pairs with "with".' },
      against: { en: 'wrong preposition', bn: 'ভুল প্রিপজিশন', why: 'Used for defense, not essential necessity.' }
    }
  }
];

export const UPGRADE3_GROUP_VERBS: CuratedMCQItem[] = [
  {
    id: 'u3-gv-01',
    difficulty: 'medium',
    targetWord: 'rule out',
    prompt: 'Given persistent food inflation, central bankers refused to _____ another policy-rate increase.',
    options: ['rule out', 'call off', 'put down', 'see through'],
    correctIndex: 0,
    explanation: '"Rule out" means to exclude a possibility from consideration.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Refusing to exclude another rate hike fits the exact economic sense of "rule out".',
    optionMeta: {
      'rule out': { en: 'exclude or eliminate as a possibility', bn: 'সম্ভাবনা নাকচ করা বা বাদ দেওয়া' },
      'call off': { en: 'cancel a scheduled event', bn: 'বাতিল করা', why: 'Used for planned events like strikes or meetings, not hypothetical policy options.' },
      'put down': { en: 'suppress or record in writing', bn: 'দমন করা বা লিখে রাখা', why: 'Does not mean excluding an economic policy option.' },
      'see through': { en: 'detect deception or finish a task', bn: 'ভেতরের উদ্দেশ্য বুঝতে পারা', why: 'Semantic mismatch with refusing to exclude an option.' }
    }
  },
  {
    id: 'u3-gv-02',
    difficulty: 'hard',
    targetWord: 'bear out',
    prompt: 'Subsequent customs records completely _____ the whistleblower’s allegations of under-invoicing.',
    options: ['bore out', 'brought round', 'gave over', 'laid by'],
    correctIndex: 0,
    explanation: '"Bear out" (past: bore out) means to confirm, corroborate, or support the truth of a claim.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Documentary records proving allegations true exemplifies "bore out".',
    optionMeta: {
      'bore out': { en: 'confirmed or corroborated evidence', bn: 'সত্যতা সমর্থন বা প্রমাণ করা' },
      'brought round': { en: 'persuaded or revived someone', bn: 'জ্ঞান ফেরানো বা রাজি করানো', why: 'Applies to people, not records confirming allegations.' },
      'gave over': { en: 'stopped doing something', bn: 'বিরত হওয়া', why: 'Does not mean confirming claims.' },
      'laid by': { en: 'saved money or goods for future use', bn: 'সঞ্চয় করে রাখা', why: 'Irrelevant to proving allegations.' }
    }
  },
  {
    id: 'u3-gv-03',
    difficulty: 'medium',
    targetWord: 'phase out',
    prompt: 'Commercial banks plan to _____ legacy magnetic-stripe cards gradually over the next eighteen months.',
    options: ['phase out', 'ward off', 'turn in', 'back up'],
    correctIndex: 0,
    explanation: '"Phase out" means to discontinue or withdraw something systematically in stages.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: '"Gradually over the next eighteen months" precisely matches staged withdrawal ("phase out").',
    optionMeta: {
      'phase out': { en: 'discontinue gradually in stages', bn: 'ধাপে ধাপে বাতিল বা বন্ধ করা' },
      'ward off': { en: 'repel or fend off danger', bn: 'প্রতিহত করা', why: 'Applies to threats/illness, not card technology transitions.' },
      'turn in': { en: 'submit or go to sleep', bn: 'জমা দেওয়া', why: 'Users turn in badges; banks withdraw products via phasing out.' },
      'back up': { en: 'support or copy digital files', bn: 'সমর্থন করা বা ব্যাকআপ রাখা', why: 'Means preserving rather than retiring legacy cards.' }
    }
  },
  {
    id: 'u3-gv-04',
    difficulty: 'hard',
    targetWord: 'fall back on',
    prompt: 'When export orders dried up, the cooperative had to _____ reserve emergency deposits.',
    options: ['fall back on', 'do away with', 'make up for', 'look down on'],
    correctIndex: 0,
    explanation: '"Fall back on" means to rely on reserves or contingency resources when primary plans fail.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Using reserve deposits during a downturn is the classic context for "fall back on".',
    optionMeta: {
      'fall back on': { en: 'rely on backup savings or plans in difficulty', bn: 'সংকটে সঞ্চিত রিজার্ভ বা বিকল্পের আশ্রয় নেওয়া' },
      'do away with': { en: 'abolish or eliminate completely', bn: 'বিলুপ্ত করা', why: 'A struggling cooperative uses reserves rather than abolishing them.' },
      'make up for': { en: 'compensate for a loss', bn: 'ক্ষতিপূরণ করা', why: 'One makes up for lost time, not "make up for reserve deposits".' },
      'look down on': { en: 'regard with contempt', bn: 'তাচ্ছিল্য করা', why: 'Incorrect meaning.' }
    }
  },
  {
    id: 'u3-gv-05',
    difficulty: 'medium',
    targetWord: 'iron out',
    prompt: 'Legal teams from both ministries met in Dhaka to _____ minor jurisdiction disputes before signing.',
    options: ['iron out', 'brush off', 'write off', 'break down'],
    correctIndex: 0,
    explanation: '"Iron out" means to resolve minor obstacles, discrepancies, or disagreements smoothly.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Resolving minor disputes ahead of signing an agreement defines "iron out".',
    optionMeta: {
      'iron out': { en: 'smooth away or resolve minor difficulties', bn: 'ছোটখাটো মতভেদ বা সমস্যা মিটিয়ে ফেলা' },
      'brush off': { en: 'dismiss casually or rudely', bn: 'উড়িয়ে দেওয়া বা অগ্রাহ্য করা', why: 'Ignoring disputes before signing causes trouble rather than resolving them.' },
      'write off': { en: 'cancel a bad debt or total loss', bn: 'অনাদায়ী হিসেবে বাদ দেওয়া', why: 'Financial accounting term, not resolving treaty text.' },
      'break down': { en: 'collapse or analyze parts', bn: 'ভেঙে পড়া বা বিশ্লেষণ করা', why: 'Conflicts don’t get resolved by breaking down.' }
    }
  },
  {
    id: 'u3-gv-06',
    difficulty: 'hard',
    targetWord: 'zero in on',
    prompt: 'Instead of scattering audits everywhere, inspectors decided to _____ high-risk import invoices.',
    options: ['zero in on', 'hold out for', 'put up with', 'fall out with'],
    correctIndex: 0,
    explanation: '"Zero in on" means to focus one’s attention or effort precisely on a specific target.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Contrasting "scattering audits" with concentrating narrowly on high-risk files matches "zero in on".',
    optionMeta: {
      'zero in on': { en: 'focus closely and directly on a target', bn: 'নির্দিষ্ট লক্ষ্যের ওপর পূর্ণ মনোযোগ কেন্দ্রীভূত করা' },
      'hold out for': { en: 'refuse to settle until demands are met', bn: 'ভালো শর্তের আশায় অপেক্ষা করা', why: 'Fits bargaining, not inspection focus.' },
      'put up with': { en: 'tolerate reluctantly', bn: 'সহ্য করা', why: 'Inspectors target rather than tolerate risky invoices.' },
      'fall out with': { en: 'quarrel with someone', bn: 'কারও সাথে ঝগড়া করা', why: 'Applies to personal disputes, not invoice selection.' }
    }
  },
  {
    id: 'u3-gv-07',
    difficulty: 'easy',
    targetWord: 'scale up',
    prompt: 'Once pilot trials succeeded in Bogura, the agribusiness moved quickly to _____ solar irrigation nationwide.',
    options: ['scale up', 'step down', 'turn down', 'call off'],
    correctIndex: 0,
    explanation: '"Scale up" means to increase the size, volume, or reach of an operation after a small test.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Expanding from pilot trials to nationwide rollout defines "scale up".',
    optionMeta: {
      'scale up': { en: 'expand size or production substantially', bn: 'পরিসর বা উৎপাদন ব্যাপকভাবে বাড়ানো' },
      'step down': { en: 'resign from an office', bn: 'পদত্যাগ করা', why: 'Unrelated to expanding pilot programs.' },
      'turn down': { en: 'reject an offer or lower volume', bn: 'প্রত্যাখ্যান করা', why: 'Opposes nationwide expansion.' },
      'call off': { en: 'cancel an activity', bn: 'বাতিল করা', why: 'Contradicts successful pilot rollout.' }
    }
  },
  {
    id: 'u3-gv-08',
    difficulty: 'hard',
    targetWord: 'gloss over',
    prompt: 'Shareholder activists accused the annual report of trying to _____ sharp losses in the freight division.',
    options: ['gloss over', 'pore over', 'tide over', 'take over'],
    correctIndex: 0,
    explanation: '"Gloss over" means to conceal, downplay, or treat an unpleasant fault superficially.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Accusing a report of disguising sharp losses matches "gloss over".',
    optionMeta: {
      'gloss over': { en: 'hide or minimize flaws superficially', bn: 'ত্রুটি বা ক্ষতি হালকাভাবে এড়িয়ে যাওয়া বা আড়াল করা' },
      'pore over': { en: 'study a text very intently', bn: 'মনোযোগ দিয়ে পড়া', why: 'Reports don’t read losses; analysts pore over reports.' },
      'tide over': { en: 'help someone survive a short crisis', bn: 'সাময়িক সংকট কাটিয়ে উঠতে সাহায্য করা', why: 'Does not mean concealing division losses.' },
      'take over': { en: 'assume control of a company', bn: 'দায়িত্ব বা নিয়ন্ত্রণ গ্রহণ করা', why: 'Irrelevant to reporting dishonesty.' }
    }
  },
  {
    id: 'u3-gv-09',
    difficulty: 'medium',
    targetWord: 'ward off',
    prompt: 'Healthy foreign-exchange reserves help an economy _____ speculative attacks on its currency.',
    options: ['ward off', 'give in', 'pass out', 'bring up'],
    correctIndex: 0,
    explanation: '"Ward off" means to avert, deflect, or fend off an impending threat or attack.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Defending a currency against speculative attacks is standard usage of "ward off".',
    optionMeta: {
      'ward off': { en: 'fend off or avert danger or attack', bn: 'বিপদ বা আক্রমণ প্রতিহত করা' },
      'give in': { en: 'surrender or yield', bn: 'হার মানা', why: 'Opposes defending against speculative attacks.' },
      'pass out': { en: 'lose consciousness or distribute', bn: 'অজ্ঞান হওয়া বা বিতরণ করা', why: 'Unrelated to reserve defense.' },
      'bring up': { en: 'raise a child or mention a topic', bn: 'প্রসঙ্গ তোলা বা লালন-পালন করা', why: 'Does not mean repelling attacks.' }
    }
  },
  {
    id: 'u3-gv-10',
    difficulty: 'hard',
    targetWord: 'stem from',
    prompt: 'Chronic bottlenecks at regional substations largely _____ decades of deferred grid maintenance.',
    options: ['stem from', 'bank on', 'dawn on', 'verge on'],
    correctIndex: 0,
    explanation: '"Stem from" means to originate from or be caused by an underlying factor.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Linking current bottlenecks directly to past deferred maintenance expresses causation ("stem from").',
    optionMeta: {
      'stem from': { en: 'arise or originate as a result of', bn: 'কোনো উৎস বা কারণ থেকে উদ্ভূত হওয়া' },
      'bank on': { en: 'rely confidently upon', bn: 'ভরসা করা', why: 'Grid problems do not rely on deferred maintenance.' },
      'dawn on': { en: 'gradually become clear to someone’s mind', bn: 'হঠাৎ উপলব্ধি হওয়া', why: 'Requires a human experiencer ("dawned on me").' },
      'verge on': { en: 'approach closely or border on', bn: 'প্রায় কাছাকাছি পৌঁছানো', why: 'Expresses degree, not historical root cause.' }
    }
  },
  {
    id: 'u3-gv-11',
    difficulty: 'medium',
    targetWord: 'tide over',
    prompt: 'Emergency working-capital loans helped small spinning mills _____ the sudden jump in cotton prices.',
    options: ['tide over', 'lay off', 'wear down', 'map out'],
    correctIndex: 0,
    explanation: '"Tide [someone] over [a period/crisis]" means to supply temporary aid that helps endure a difficult interval.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Emergency loans helping firms survive a temporary price spike is exact usage of "tide over".',
    optionMeta: {
      'tide over': { en: 'assist through a temporary period of hardship', bn: 'সাময়িক আর্থিক বা কঠিন সংকট কাটিয়ে উঠতে সাহায্য করা' },
      'lay off': { en: 'dismiss employees', bn: 'কর্মী ছাঁটাই করা', why: 'Working-capital loans help firms survive, not dismiss cotton prices.' },
      'wear down': { en: 'gradually weaken or erode', bn: 'ক্রমে দুর্বল করে ফেলা', why: 'Loans support firms rather than eroding cotton prices.' },
      'map out': { en: 'plan something in detail', bn: 'বিস্তারিত পরিকল্পনা করা', why: 'Does not mean surviving a sudden price spike.' }
    }
  },
  {
    id: 'u3-gv-12',
    difficulty: 'medium',
    targetWord: 'draw up',
    prompt: 'Compliance officers worked overtime to _____ clear anti-money-laundering guidelines for branch tellers.',
    options: ['draw up', 'drop off', 'get by', 'run down'],
    correctIndex: 0,
    explanation: '"Draw up" means to draft or compose a formal document, contract, list, or set of rules.',
    partOfSpeech: 'Phrasal Verb',
    whyItFits: 'Preparing formal written guidelines requires "draw up".',
    optionMeta: {
      'draw up': { en: 'draft or formulate a formal plan or document', bn: 'আনুষ্ঠানিক খসড়া বা নীতিমালা প্রণয়ন করা' },
      'drop off': { en: 'deliver or decrease', bn: 'পৌঁছে দেওয়া বা কমে যাওয়া', why: 'Compliance officers draft guidelines rather than delivering them casually.' },
      'get by': { en: 'manage with minimal resources', bn: 'কোনোমতে চালিয়ে নেওয়া', why: 'Intransitive; cannot take "guidelines" as direct object.' },
      'run down': { en: 'criticize or lose power', bn: 'নিন্দা করা বা দুর্বল হওয়া', why: 'Incompatible with preparing regulatory manuals.' }
    }
  }
];

export const UPGRADE3_IDIOMS: CuratedMCQItem[] = [
  {
    id: 'u3-idiom-01',
    difficulty: 'medium',
    targetWord: 'silver lining',
    prompt: 'Higher global freight costs were painful, yet the _____ was stronger domestic demand for local packaging.',
    options: ['silver lining', 'red tape', 'dark horse', 'wild goose chase'],
    correctIndex: 0,
    explanation: '"A silver lining" is a hopeful or beneficial side of an otherwise unfavorable situation.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Contrasting painful freight costs with a beneficial side effect ("stronger domestic demand") defines "silver lining".',
    optionMeta: {
      'silver lining': { en: 'an encouraging aspect inside a difficult setback', bn: 'মন্দের মধ্যে ভালো দিক বা আশার আলো' },
      'red tape': { en: 'excessive bureaucratic paperwork', bn: 'আমলাতান্ত্রিক জটিলতা', why: 'Red tape is an obstacle, not a comforting side benefit.' },
      'dark horse': { en: 'an unexpected contender or winner', bn: 'অপ্রত্যাশিত শক্তিশালী প্রতিদ্বন্দ্বী', why: 'Refers to competitors, not silver-lining outcomes.' },
      'wild goose chase': { en: 'a futile, pointless search', bn: 'নিষ্ফল বা পণ্ডশ্রম', why: 'Negative fruitless pursuit, incompatible with positive demand growth.' }
    }
  },
  {
    id: 'u3-idiom-02',
    difficulty: 'hard',
    targetWord: 'carte blanche',
    prompt: 'Never give a procurement contractor _____ without caps on unit pricing or change orders.',
    options: ['carte blanche', 'cold shoulder', 'sour grapes', 'bad blood'],
    correctIndex: 0,
    explanation: '"Carte blanche" means unlimited discretionary authority or complete freedom to act as one sees fit.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Warning against unchecked spending authority without pricing caps matches "carte blanche".',
    optionMeta: {
      'carte blanche': { en: 'complete unrestricted freedom to act', bn: 'সম্পূর্ণ স্বাধীন ও অবাধ ক্ষমতা (ব্ল্যাঙ্ক চেক)' },
      'cold shoulder': { en: 'deliberate unfriendliness or snubbing', bn: 'উদাসীন বা শীতল আচরণ', why: 'Pricing caps relate to spending authority, not snubbing.' },
      'sour grapes': { en: 'pretending to despise what one cannot get', bn: 'অপ্রাপ্তির কারণে তাচ্ছিল্য প্রকাশ', why: 'Unrelated to procurement authority.' },
      'bad blood': { en: 'lingering ill will or hostility', bn: 'পুরোনো শত্রুতা বা তিক্ততা', why: 'Does not mean unrestricted authority.' }
    }
  },
  {
    id: 'u3-idiom-03',
    difficulty: 'medium',
    targetWord: 'nip in the bud',
    prompt: 'Routine branch audits exist to _____ accounting irregularities _____ before systemic losses accumulate.',
    options: ['nip ... in the bud', 'keep ... at bay', 'throw ... under the bus', 'sweep ... off their feet'],
    correctIndex: 0,
    explanation: '"Nip something in the bud" means to halt a problem at its very earliest stage before it grows.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Stopping irregularities early "before systemic losses accumulate" directly expresses "nip in the bud".',
    optionMeta: {
      'nip ... in the bud': { en: 'stop a problem at its earliest stage', bn: 'অঙ্কুরেই বিনাশ বা শুরুতেই দমন করা' },
      'keep ... at bay': { en: 'hold a danger back temporarily', bn: 'দূরে সরিয়ে রাখা', why: 'Audits eliminate irregularities early rather than merely keeping them outside.' },
      'throw ... under the bus': { en: 'betray an ally to save oneself', bn: 'নিজেকে বাঁচাতে অন্যকে বিপদে ফেলা', why: 'Applies to scapegoating people, not catching accounting errors.' },
      'sweep ... off their feet': { en: 'impress or charm deeply', bn: 'বিমোহিত করা', why: 'Romantic/enthusiastic idiom, wrong context.' }
    }
  },
  {
    id: 'u3-idiom-04',
    difficulty: 'hard',
    targetWord: 'swan song',
    prompt: 'After thirty years steering monetary policy, the retiring governor called the liquidity reform package his _____.',
    options: ['swan song', 'Achilles’ heel', 'pipe dream', 'litmus test'],
    correctIndex: 0,
    explanation: '"A swan song" is the final notable act, achievement, or farewell performance before retirement.',
    partOfSpeech: 'Idiom',
    whyItFits: 'A retiring leader’s final landmark policy after thirty years fits "swan song".',
    optionMeta: {
      'swan song': { en: 'final major achievement or farewell work', bn: 'বিদায়বেলার শেষ উল্লেখযোগ্য কীর্তি বা কাজ' },
      'Achilles’ heel': { en: 'fatal vulnerability', bn: 'দুর্বলতম স্থান', why: 'A retiring governor celebrates a milestone, not a fatal flaw.' },
      'pipe dream': { en: 'an unattainable fantasy', bn: 'অলীক স্বপ্ন', why: 'Reforms he introduced are concrete, not fantasies.' },
      'litmus test': { en: 'a decisive single indicator', bn: 'চূড়ান্ত পরীক্ষা', why: 'Highlights retirement finale rather than a diagnostic indicator.' }
    }
  },
  {
    id: 'u3-idiom-05',
    difficulty: 'medium',
    targetWord: 'weather the storm',
    prompt: 'Well-capitalized lenders had enough buffer liquidity to _____ during the abrupt bond-market selloff.',
    options: ['weather the storm', 'miss the boat', 'rock the boat', 'jump the gun'],
    correctIndex: 0,
    explanation: '"Weather the storm" means to endure a crisis or turbulent period without collapsing.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Using capital buffers to survive a bond-market selloff matches "weather the storm".',
    optionMeta: {
      'weather the storm': { en: 'survive a severe crisis safely', bn: 'কঠিন সংকট সফলভাবে কাটিয়ে ওঠা' },
      'miss the boat': { en: 'lose an opportunity through delay', bn: 'সুযোগ হাতছাড়া করা', why: 'Contradicts resilience backed by liquidity.' },
      'rock the boat': { en: 'disrupt a stable arrangement', bn: 'স্থিতাবস্থা নষ্ট করা', why: 'Liquidity stabilizes banks rather than causing disruption.' },
      'jump the gun': { en: 'act hastily before the proper time', bn: 'সময়ের আগেই তাড়াহুড়ো করা', why: 'Does not convey enduring market turbulence.' }
    }
  },
  {
    id: 'u3-idiom-06',
    difficulty: 'hard',
    targetWord: 'eleventh hour',
    prompt: 'Treasury negotiators secured emergency bridge financing at the _____, hours before the sovereign coupon fell due.',
    options: ['eleventh hour', 'acid test', 'dead letter', 'ivory tower'],
    correctIndex: 0,
    explanation: '"At the eleventh hour" means at the last possible moment right before a deadline expires.',
    partOfSpeech: 'Idiom',
    whyItFits: '"Hours before the sovereign coupon fell due" explicitly signals last-minute action ("eleventh hour").',
    optionMeta: {
      'eleventh hour': { en: 'the very last moment before a deadline', bn: 'একেবারে শেষ মুহূর্তে' },
      'acid test': { en: 'a conclusive proof of value or truth', bn: 'চূড়ান্ত অগ্নিপরীক্ষা', why: 'Does not denote a point in time ("at the ...").' },
      'dead letter': { en: 'an unenforced law or unclaimed mail', bn: 'অকার্যকর আইন বা বিধি', why: 'Inapplicable to last-minute financing.' },
      'ivory tower': { en: 'aloof detachment from practical reality', bn: 'বাস্তবতাবিবর্জিত কল্পনাজগৎ', why: 'Negotiators acted urgently, not detachedly.' }
    }
  },
  {
    id: 'u3-idiom-07',
    difficulty: 'easy',
    targetWord: 'red tape',
    prompt: 'Automated customs portals eliminated weeks of needless _____ for perishable agricultural exporters.',
    options: ['red tape', 'green light', 'blue blood', 'black sheep'],
    correctIndex: 0,
    explanation: '"Red tape" denotes excessive bureaucratic delays, forms, and procedural bottlenecks.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Digital portals replacing weeks of manual clearance delays clearly refer to eliminating "red tape".',
    optionMeta: {
      'red tape': { en: 'excessive official paperwork and delay', bn: 'লালফিতার দৌরাত্ম্য বা আমলাতান্ত্রিক জটিলতা' },
      'green light': { en: 'official permission to proceed', bn: 'সবুজ সংকেত বা অনুমতি', why: 'Exporters want approval, not elimination of permission.' },
      'blue blood': { en: 'aristocratic lineage', bn: 'আভিজাত্য বা রাজকীয় রক্ত', why: 'Unrelated to customs forms.' },
      'black sheep': { en: 'a disgraced member of a group', bn: 'কুলাঙ্গার বা দলের কলঙ্ক', why: 'Does not refer to bureaucratic procedures.' }
    }
  },
  {
    id: 'u3-idiom-08',
    difficulty: 'hard',
    targetWord: 'status quo',
    prompt: 'Entrenched wholesalers lobbied fiercely to preserve the _____ rather than open rural commodity auctions.',
    options: ['status quo', 'fait accompli', 'quid pro quo', 'persona non grata'],
    correctIndex: 0,
    explanation: '"Status quo" means the existing state of affairs, especially regarding economic or social structures.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Resisting reform to keep existing market arrangements unchanged means preserving the "status quo".',
    optionMeta: {
      'status quo': { en: 'the existing state of affairs', bn: 'বর্তমান বা প্রচলিত স্থিতাবস্থা' },
      'fait accompli': { en: 'an irreversible action already completed', bn: 'ইতিমধ্যেই ঘটে যাওয়া অপরিবর্তনীয় ঘটনা', why: 'Wholesalers seek to block change, not report an accomplished action.' },
      'quid pro quo': { en: 'a favor exchanged for a favor', bn: 'প্রতিদান বা বিনিময় প্রথা', why: 'Means reciprocal trade-off, not maintaining current rules.' },
      'persona non grata': { en: 'an unwelcome or barred person', bn: 'অবাঞ্ছিত ব্যক্তি', why: 'Refers to expelled diplomats/people, not market rules.' }
    }
  },
  {
    id: 'u3-idiom-09',
    difficulty: 'medium',
    targetWord: 'rule of thumb',
    prompt: 'As a rough _____ in microfinance underwriting, household installments rarely exceed thirty percent of cashflow.',
    options: ['rule of thumb', 'bone of contention', 'bolt from the blue', 'blessing in disguise'],
    correctIndex: 0,
    explanation: '"Rule of thumb" means a practical, approximate guideline derived from experience rather than strict theory.',
    partOfSpeech: 'Idiom',
    whyItFits: '"As a rough ... thirty percent of cashflow" signals a heuristic benchmark ("rule of thumb").',
    optionMeta: {
      'rule of thumb': { en: 'a practical approximate guideline', bn: 'অভিজ্ঞতালব্ধ সাধারণ বা মোটামুটি নিয়ম' },
      'bone of contention': { en: 'a subject of bitter dispute', bn: 'বিবাদের মূল কারণ', why: 'Not a rough underwriting guideline.' },
      'bolt from the blue': { en: 'a completely sudden shock', bn: 'বিনা মেঘে বজ্রপাত বা আকস্মিক ঘটনা', why: 'Irrelevant to lending ratios.' },
      'blessing in disguise': { en: 'a misfortune yielding hidden good', bn: 'শাপে বর হওয়া', why: 'Does not mean an underwriting guideline.' }
    }
  },
  {
    id: 'u3-idiom-10',
    difficulty: 'hard',
    targetWord: 'quid pro quo',
    prompt: 'Inspectors terminated the contract after discovering a covert _____ between procurement clerks and vendors.',
    options: ['quid pro quo', 'flash in the pan', 'feather in one’s cap', 'shot in the arm'],
    correctIndex: 0,
    explanation: '"Quid pro quo" refers to an improper or reciprocal exchange ("this for that") in which favors or bribes trade for contracts.',
    partOfSpeech: 'Idiom',
    whyItFits: 'A secret mutual exchange between clerks and vendors violating procurement rules is a "quid pro quo".',
    optionMeta: {
      'quid pro quo': { en: 'a reciprocal favor-for-favor exchange', bn: 'স্বার্থের বিনিময়ে স্বার্থ বা পারস্পরিক লেনদেন' },
      'flash in the pan': { en: 'brief unrepeated success', bn: 'ক্ষণস্থায়ী সাফল্য', why: 'Does not describe illicit collusion.' },
      'feather in one’s cap': { en: 'proud personal achievement', bn: 'গর্ব করার মতো অর্জন', why: 'Positive honor, opposite of an illegal kickback.' },
      'shot in the arm': { en: 'a sudden encouraging boost', bn: 'নতুন উদ্যম বা প্রেরণা', why: 'Positive stimulus, wrong context for contract termination.' }
    }
  },
  {
    id: 'u3-idiom-11',
    difficulty: 'medium',
    targetWord: 'cut corners',
    prompt: 'Safety investigators found that contractors chose to _____ by substituting thinner steel rebar in pier pilings.',
    options: ['cut corners', 'toe the line', 'burn midnight oil', 'break even'],
    correctIndex: 0,
    explanation: '"Cut corners" means taking cheap, careless shortcuts at the expense of quality or safety.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Substituting cheaper, thinner steel to save money at safety’s expense defines "cut corners".',
    optionMeta: {
      'cut corners': { en: 'save money or effort by skipping quality standards', bn: 'মান নষ্ট করে সস্তায় বা শর্টকাটে কাজ সারা' },
      'toe the line': { en: 'obey authority or rules strictly', bn: 'নিয়মকানুন কঠোরভাবে মেনে চলা', why: 'Opposes substituting substandard steel.' },
      'burn midnight oil': { en: 'work diligently late at night', bn: 'গভীর রাত পর্যন্ত পরিশ্রম করা', why: 'Implies extra diligence rather than shoddy shortcuts.' },
      'break even': { en: 'recover exact costs without profit or loss', bn: 'লাভ-ক্ষতি সমান অবস্থায় পৌঁছানো', why: 'Financial point, not safety shortcuts.' }
    }
  },
  {
    id: 'u3-idiom-12',
    difficulty: 'hard',
    targetWord: 'shot in the arm',
    prompt: 'Tariff-free access to regional ports proved a timely _____ for sluggish ceramic exporters.',
    options: ['shot in the arm', 'damp squib', 'white elephant', 'dead end'],
    correctIndex: 0,
    explanation: '"A shot in the arm" means a revitalizing boost or timely stimulus to morale or economic activity.',
    partOfSpeech: 'Idiom',
    whyItFits: 'Tariff-free access reviving sluggish exporters clearly signifies a revitalizing boost ("shot in the arm").',
    optionMeta: {
      'shot in the arm': { en: 'a welcome, revitalizing stimulus or boost', bn: 'নতুন প্রাণশক্তি বা সময়োপযোগী উৎসাহ' },
      'damp squib': { en: 'a disappointing anticlimax', bn: 'হতাশাজনক ব্যর্থতা', why: 'Negative failure, opposite of helping sluggish exporters.' },
      'white elephant': { en: 'a costly yet useless burden', bn: 'ব্যয়বহুল কিন্তু অকেজো বোঝা', why: 'Tariff-free market access is helpful, not a useless burden.' },
      'dead end': { en: 'an impasse with no progress possible', bn: 'কানাগলি বা অচলাবস্থা', why: 'Contradicts positive export opportunity.' }
    }
  }
];

export const UPGRADE3_ANALOGY_RELATIONS: CuratedMCQItem[] = [
  // Relation 1: Part-to-Whole (01-04)
  {
    id: 'u3-ana-01',
    difficulty: 'medium',
    targetWord: 'stanza',
    prompt: 'STANZA : POEM ::',
    options: ['act : play', 'preface : author', 'prose : meter', 'cover : library'],
    correctIndex: 0,
    explanation: 'A stanza is a structural division of a poem, just as an act is a major structural division of a play.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Part-to-whole structural relationship: literary section -> complete work.',
    optionMeta: {
      'act : play': { en: 'structural division of a dramatic work', bn: 'কবিতার অংশ যেমন স্তবক, নাটকের অংশ তেমন অঙ্ক (act)' },
      'preface : author': { en: 'text written by creator (agent, not whole)', bn: 'রচনা ও লেখক', why: 'Author creates the preface rather than being composed of prefaces.' },
      'prose : meter': { en: 'contrasting literary features', bn: 'গদ্য ও ছন্দ', why: 'Prose typically lacks regular meter.' },
      'cover : library': { en: 'wrong scale (cover belongs to a book)', bn: 'মলাট ও গ্রন্থাগার', why: 'A cover is part of a book, not a library.' }
    }
  },
  {
    id: 'u3-ana-02',
    difficulty: 'easy',
    targetWord: 'petal',
    prompt: 'PETAL : COROLLA ::',
    options: ['spoke : wheel', 'root : orchard', 'leaf : drought', 'bark : carpenter'],
    correctIndex: 0,
    explanation: 'Petals are individual parts forming a flower’s corolla, just as spokes are structural parts forming a wheel.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Component-to-assembly (part-to-whole) relation.',
    optionMeta: {
      'spoke : wheel': { en: 'component radiating inside a wheel', bn: 'পাপড়ি যেমন পুষ্পমণ্ডলের অংশ, স্পোক তেমন চাকার অংশ' },
      'root : orchard': { en: 'part of a tree, not an entire orchard', bn: 'শিকড় ও বাগান', why: 'Scale mismatch.' },
      'leaf : drought': { en: 'entity and adverse climate', bn: 'পাতা ও খরা', why: 'Not a part-to-whole relationship.' },
      'bark : carpenter': { en: 'natural covering and artisan', bn: 'বাকল ও ছুতোর', why: 'No structural whole link.' }
    }
  },
  {
    id: 'u3-ana-03',
    difficulty: 'hard',
    targetWord: 'clause',
    prompt: 'CLAUSE : STATUTE ::',
    options: ['article : constitution', 'verdict : bailiff', 'plaintiff : jury', 'appeal : prison'],
    correctIndex: 0,
    explanation: 'A clause is a formal provision inside a statute, just as an article is a foundational section of a constitution.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Part-to-whole legal document relationship.',
    optionMeta: {
      'article : constitution': { en: 'legal section within a supreme charter', bn: 'আইনের ধারা যেমন বিধির অংশ, অনুচ্ছেদ তেমন সংবিধানের অংশ' },
      'verdict : bailiff': { en: 'decision vs courtroom officer', bn: 'রায় ও আদালতের কর্মচারী', why: 'Not a part-to-whole document pair.' },
      'plaintiff : jury': { en: 'litigant vs fact-finding panel', bn: 'বাদী ও জুরি', why: 'Distinct courtroom participants.' },
      'appeal : prison': { en: 'legal action vs facility', bn: 'আপিল ও কারাগার', why: 'No structural relation.' }
    }
  },
  {
    id: 'u3-ana-04',
    difficulty: 'medium',
    targetWord: 'ledger',
    prompt: 'ENTRY : LEDGER ::',
    options: ['pixel : bitmap', 'auditor : vault', 'receipt : counterfeit', 'tax : deficit'],
    correctIndex: 0,
    explanation: 'An entry is an individual unit recorded within a ledger, just as a pixel is an individual unit composing a bitmap image.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Element-to-collective-whole (part-to-whole) relation.',
    optionMeta: {
      'pixel : bitmap': { en: 'single data element inside a full grid', bn: 'খতিয়ানের প্রতিটি ভুক্তি যেমন পুরো লেজার গড়ে, পিক্সেল তেমন বিটম্যাপ গড়ে' },
      'auditor : vault': { en: 'inspector and storage chamber', bn: 'নিরীক্ষক ও ভল্ট', why: 'Agent and location, not part-to-whole.' },
      'receipt : counterfeit': { en: 'genuine vs forged', bn: 'রসিদ ও জাল', why: 'Not compositional.' },
      'tax : deficit': { en: 'revenue policy and fiscal gap', bn: 'কর ও ঘাটতি', why: 'Economic interaction, not part-to-whole.' }
    }
  },
  // Relation 2: Cause-to-Effect (05-08)
  {
    id: 'u3-ana-05',
    difficulty: 'medium',
    targetWord: 'friction',
    prompt: 'FRICTION : ABRASION ::',
    options: ['drought : famine', 'vaccine : epidemic', 'shield : wound', 'anchor : drift'],
    correctIndex: 0,
    explanation: 'Repeated friction causes abrasion (surface wear), just as prolonged drought causes famine.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Direct cause-to-harmful-effect relationship.',
    optionMeta: {
      'drought : famine': { en: 'severe dry spell causing widespread hunger', bn: 'ঘর্ষণে যেমন ক্ষয় হয়, খরায় তেমন দুর্ভিক্ষ হয়' },
      'vaccine : epidemic': { en: 'preventive cure vs outbreak', bn: 'টিকা ও মহামারি', why: 'Vaccines prevent rather than cause epidemics.' },
      'shield : wound': { en: 'protector vs injury prevented', bn: 'ঢাল ও ক্ষত', why: 'Prevention relationship, opposite of causation.' },
      'anchor : drift': { en: 'device stopping drift', bn: 'নোঙর ও ভেসে যাওয়া', why: 'Prevents drift rather than causing it.' }
    }
  },
  {
    id: 'u3-ana-06',
    difficulty: 'hard',
    targetWord: 'negligence',
    prompt: 'NEGLIGENCE : LIABILITY ::',
    options: ['diligence : mastery', 'altruism : greed', 'apathy : fervor', 'brevity : tedium'],
    correctIndex: 0,
    explanation: 'Sustained negligence gives rise to legal liability, just as sustained diligence produces mastery.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Conduct-to-consequence (cause-to-effect) relation.',
    optionMeta: {
      'diligence : mastery': { en: 'steady effort leading to skill mastery', bn: 'অবহেলা যেমন দায়বদ্ধতা ডেকে আনে, অধ্যবসায় তেমন দক্ষতা আনে' },
      'altruism : greed': { en: 'direct antonyms', bn: 'পরার্থপরতা ও লোভ', why: 'Opposing traits, not causal.' },
      'apathy : fervor': { en: 'direct antonyms', bn: 'উদাসীনতা ও প্রবল আগ্রহ', why: 'Opposites.' },
      'brevity : tedium': { en: 'conciseness prevents tedium', bn: 'সংক্ষিপ্ততা ও একঘেয়েমি', why: 'Tedium stems from wordiness, not brevity.' }
    }
  },
  {
    id: 'u3-ana-07',
    difficulty: 'medium',
    targetWord: 'hoarding',
    prompt: 'HOARDING : SCARCITY ::',
    options: ['subsidy : affordability', 'embezzlement : solvency', 'insulation : frostbite', 'quarantine : contagion'],
    correctIndex: 0,
    explanation: 'Hoarding artificially causes scarcity in markets, just as a subsidy produces affordability for buyers.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Economic action-to-result (cause-to-effect) relationship.',
    optionMeta: {
      'subsidy : affordability': { en: 'policy intervention increasing affordability', bn: 'মজুতদারি যেমন সংকট সৃষ্টি করে, ভর্তুকি তেমন ক্রয়ক্ষমতা বাড়ায়' },
      'embezzlement : solvency': { en: 'theft destroying solvency', bn: 'আত্মসাৎ ও সচ্ছলতা', why: 'Embezzlement destroys solvency rather than causing it.' },
      'insulation : frostbite': { en: 'protection preventing frostbite', bn: 'আবরণ ও হিমক্ষত', why: 'Protective prevention, not causation.' },
      'quarantine : contagion': { en: 'containment preventing spread', bn: 'সঙ্গনিরোধ ও সংক্রমণ', why: 'Halts contagion rather than causing it.' }
    }
  },
  {
    id: 'u3-ana-08',
    difficulty: 'easy',
    targetWord: 'catalyst',
    prompt: 'SPARK : CONFLAGRATION ::',
    options: ['germ : infection', 'extinguisher : blaze', 'levee : flood', 'truce : hostility'],
    correctIndex: 0,
    explanation: 'A tiny spark can ignite a massive conflagration, just as a microscopic germ can trigger a widespread infection.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Small trigger-to-major-effect causation.',
    optionMeta: {
      'germ : infection': { en: 'pathogen initiating physical infection', bn: 'স্ফুলিঙ্গ যেমন দাবানল ঘটায়, জীবাণু তেমন সংক্রমণ ঘটায়' },
      'extinguisher : blaze': { en: 'suppression tool vs fire', bn: 'অগ্নিনির্বাপক ও আগুন', why: 'Stops fire rather than starting it.' },
      'levee : flood': { en: 'barrier blocking flood', bn: 'বাঁধ ও বন্যা', why: 'Prevents flooding.' },
      'truce : hostility': { en: 'pause ending hostility', bn: 'যুদ্ধবিরতি ও শত্রুতা', why: 'Stops hostility.' }
    }
  },
  // Relation 3: Degree / Intensity (09-12)
  {
    id: 'u3-ana-09',
    difficulty: 'medium',
    targetWord: 'furious',
    prompt: 'ANNOYED : FURIOUS ::',
    options: ['pleased : ecstatic', 'freezing : cool', 'whispering : mute', 'wealthy : impoverished'],
    correctIndex: 0,
    explanation: 'Furious represents an extreme degree of being annoyed, just as ecstatic represents an extreme degree of being pleased.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Moderate intensity -> extreme intensity in the exact same emotional direction.',
    optionMeta: {
      'pleased : ecstatic': { en: 'mild joy escalated to overwhelming rapture', bn: 'বিরক্তির চরম রূপ যেমন ক্ষুব্ধ, সন্তুষ্টির চরম রূপ তেমন উচ্ছ্বসিত' },
      'freezing : cool': { en: 'extreme comes FIRST (reversed order)', bn: 'তীব্র ঠান্ডা থেকে মৃদু ঠান্ডা (ক্রম উল্টো)', why: 'Order is reversed: extreme-to-mild.' },
      'whispering : mute': { en: 'soft speech vs complete silence', bn: 'ফিসফিস ও বোবা', why: 'Mute is absence of sound, not extreme whispering.' },
      'wealthy : impoverished': { en: 'antonyms', bn: 'ধনী ও নিঃস্ব', why: 'Opposites rather than intensity gradient.' }
    }
  },
  {
    id: 'u3-ana-10',
    difficulty: 'hard',
    targetWord: 'gale',
    prompt: 'BREEZE : GALE ::',
    options: ['trickle : torrent', 'peak : valley', 'ember : ash', 'mist : desert'],
    correctIndex: 0,
    explanation: 'A gale is a violently intense wind compared to a gentle breeze, just as a torrent is a violently intense flow compared to a trickle.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Gentle natural phenomenon -> extreme version of the same phenomenon.',
    optionMeta: {
      'trickle : torrent': { en: 'gentle water stream vs rushing flood', bn: 'মৃদু বাতাসের প্রবল রূপ যেমন ঝড়ো হাওয়া, ক্ষীণ ধারার প্রবল রূপ তেমন প্রবল স্রোত' },
      'peak : valley': { en: 'topographic opposites', bn: 'চূড়া ও উপত্যকা', why: 'Spatial opposites, not degree.' },
      'ember : ash': { en: 'burning remnant vs burnt residue', bn: 'জ্বলন্ত অঙ্গার ও ছাই', why: 'Sequential combustion stage, not intensity.' },
      'mist : desert': { en: 'moisture vs arid biome', bn: 'কুয়াশা ও মরুভূমি', why: 'Contrasting concepts.' }
    }
  },
  {
    id: 'u3-ana-11',
    difficulty: 'medium',
    targetWord: 'penury',
    prompt: 'THRIFT : PENURY ::',
    options: ['caution : paranoia', 'generosity : stinginess', 'candor : deceit', 'chaos : symmetry'],
    correctIndex: 0,
    explanation: 'Penury (extreme want) or miserly excess goes far beyond healthy thrift, just as paranoia exaggerates healthy caution to an extreme.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Prudent degree -> harmful extreme degree.',
    optionMeta: {
      'caution : paranoia': { en: 'healthy prudence exaggerated into irrational fear', bn: 'মিতব্যয়িতার অতিশয্য যেমন চরম দীনতা, সতর্কতার অতিশয্য তেমন সন্দেহবাতিক' },
      'generosity : stinginess': { en: 'direct antonyms', bn: 'উদারতা ও কৃপণতা', why: 'Opposites, not escalated excess.' },
      'candor : deceit': { en: 'direct antonyms', bn: 'সরলতা ও প্রতারণা', why: 'Opposites.' },
      'chaos : symmetry': { en: 'direct antonyms', bn: 'বিশৃঙ্খলা ও সামঞ্জস্য', why: 'Opposites.' }
    }
  },
  {
    id: 'u3-ana-12',
    difficulty: 'hard',
    targetWord: 'adore',
    prompt: 'LIKE : IDOLIZE ::',
    options: ['dislike : abhor', 'despair : hope', 'sprint : stroll', 'criticize : flatter'],
    correctIndex: 0,
    explanation: 'Idolize is an intense extreme of like, just as abhor is an intense extreme of dislike.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Mild attitude -> extreme attitude of the same polarity.',
    optionMeta: {
      'dislike : abhor': { en: 'mild aversion escalated to utter loathing', bn: 'পছন্দ থেকে যেমন অন্ধ ভক্তি, অপছন্দ থেকে তেমন তীব্র ঘৃণা' },
      'despair : hope': { en: 'antonyms', bn: 'হতাশা ও আশা', why: 'Opposites.' },
      'sprint : stroll': { en: 'intense-to-mild reversed order', bn: 'দ্রুত দৌড় ও মন্থর হাঁটা', why: 'Reversed direction of intensity.' },
      'criticize : flatter': { en: 'antonymous actions', bn: 'সমালোচনা ও তোষামোদ', why: 'Opposite directions.' }
    }
  },
  // Relation 4: Tool-to-Function (13-16)
  {
    id: 'u3-ana-13',
    difficulty: 'easy',
    targetWord: 'scalpel',
    prompt: 'SCALPEL : INCISION ::',
    options: ['compass : navigation', 'anvil : silk', 'ledger : disease', 'easel : verdict'],
    correctIndex: 0,
    explanation: 'A scalpel is the precision instrument used to perform an incision, just as a compass is the instrument used for navigation.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Instrument-to-primary-function relation.',
    optionMeta: {
      'compass : navigation': { en: 'instrument used for guiding direction', bn: 'স্ক্যাল্পেল যেমন শল্য-ছেদনের যন্ত্র, কম্পাস তেমন দিকনির্দেশনার যন্ত্র' },
      'anvil : silk': { en: 'blacksmith block vs delicate fabric', bn: 'নেহাই ও রেশম', why: 'Unrelated domain.' },
      'ledger : disease': { en: 'accounting book vs illness', bn: 'খতিয়ান ও রোগ', why: 'No functional link.' },
      'easel : verdict': { en: 'painter’s stand vs legal ruling', bn: 'চিত্রপট-স্ট্যান্ড ও রায়', why: 'Unrelated tools and outcomes.' }
    }
  },
  {
    id: 'u3-ana-14',
    difficulty: 'medium',
    targetWord: 'seismograph',
    prompt: 'SEISMOGRAPH : TREMOR ::',
    options: ['barometer : pressure', 'pendulum : ink', 'chisel : symphony', 'beacon : drought'],
    correctIndex: 0,
    explanation: 'A seismograph measures seismic tremors, just as a barometer measures atmospheric pressure.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Measuring instrument-to-phenomenon-measured relation.',
    optionMeta: {
      'barometer : pressure': { en: 'instrument measuring atmospheric pressure', bn: 'সিসমোগ্রাফ যেমন ভূকম্পন মাপে, ব্যারোমিটার তেমন বায়ুচাপ মাপে' },
      'pendulum : ink': { en: 'oscillating weight vs writing fluid', bn: 'দোলক ও কালি', why: 'Not a measurement relation.' },
      'chisel : symphony': { en: 'carving tool vs orchestral work', bn: 'বাটালি ও সিম্ফনি', why: 'No link.' },
      'beacon : drought': { en: 'warning light vs dry period', bn: 'আলো-সংকেত ও খরা', why: 'Does not measure drought.' }
    }
  },
  {
    id: 'u3-ana-15',
    difficulty: 'hard',
    targetWord: 'sieve',
    prompt: 'SIEVE : SEPARATE ::',
    options: ['ballast : stabilize', 'filter : contaminate', 'tarnish : polish', 'anchor : accelerate'],
    correctIndex: 0,
    explanation: 'A sieve is used to separate particles by size, just as ballast is used in ships to stabilize balance.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Device-to-intended-action relation.',
    optionMeta: {
      'ballast : stabilize': { en: 'heavy material stabilizing a vessel', bn: 'চালুনি যেমন পৃথক করতে ব্যবহৃত হয়, ব্যালাস্ট তেমন জাহাজের ভারসাম্য রক্ষায় ব্যবহৃত হয়' },
      'filter : contaminate': { en: 'a filter purifies, never contaminates', bn: 'ছাঁকনি ও দূষিত করা', why: 'Contradicts true tool function.' },
      'tarnish : polish': { en: 'opposing effects on metal', bn: 'মলিন করা ও পালিশ করা', why: 'Antonymous actions.' },
      'anchor : accelerate': { en: 'an anchor halts, never accelerates', bn: 'নোঙর ও গতি বাড়ানো', why: 'Opposite function.' }
    }
  },
  {
    id: 'u3-ana-16',
    difficulty: 'medium',
    targetWord: 'gavel',
    prompt: 'GAVEL : ADJOURN ::',
    options: ['baton : conduct', 'throttle : stagnate', 'muffler : amplify', 'blindfold : inspect'],
    correctIndex: 0,
    explanation: 'A judge or chair uses a gavel to call order or adjourn, just as a conductor uses a baton to conduct an orchestra.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Ceremonial/functional hand tool -> formal leadership action.',
    optionMeta: {
      'baton : conduct': { en: 'wand used to direct musical performance', bn: 'হাতুড়ি (গ্যাভেল) দিয়ে যেমন সভা মুলতবি করা হয়, ব্যাটন দিয়ে তেমন অর্কেস্ট্রা পরিচালনা করা হয়' },
      'throttle : stagnate': { en: 'throttle controls speed, does not stagnate', bn: 'থ্রটল ও স্থবির হওয়া', why: 'Mismatch of action.' },
      'muffler : amplify': { en: 'a muffler quiets sound, never amplifies', bn: 'মাফলার ও শব্দ বাড়ানো', why: 'Opposite function.' },
      'blindfold : inspect': { en: 'blindfold blocks sight needed for inspection', bn: 'চোখ বাঁধা ও পরীক্ষা করা', why: 'Self-contradictory.' }
    }
  },
  // Relation 5: Worker-to-Workplace (17-20)
  {
    id: 'u3-ana-17',
    difficulty: 'easy',
    targetWord: 'curator',
    prompt: 'CURATOR : MUSEUM ::',
    options: ['warden : prison', 'tenant : blueprint', 'pilot : quarry', 'baker : courtroom'],
    correctIndex: 0,
    explanation: 'A curator oversees and manages a museum, just as a warden oversees and manages a prison.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Custodial official-to-institution relation.',
    optionMeta: {
      'warden : prison': { en: 'chief custodian overseeing a correctional facility', bn: 'জাদুঘরের তত্ত্বাবধায়ক যেমন কিউরেটর, কারাগারের তত্ত্বাবধায়ক তেমন ওয়ার্ডেন' },
      'tenant : blueprint': { en: 'resident vs architectural drawing', bn: 'ভাড়াটে ও নকশা', why: 'Not worker-to-workplace.' },
      'pilot : quarry': { en: 'aviator vs stone excavation site', bn: 'পাইলট ও পাথরখনি', why: 'Wrong workplace.' },
      'baker : courtroom': { en: 'bread maker vs judicial hall', bn: 'বেকার ও আদালত কক্ষ', why: 'Wrong workplace.' }
    }
  },
  {
    id: 'u3-ana-18',
    difficulty: 'medium',
    targetWord: 'metallurgist',
    prompt: 'ASSAYER : LABORATORY ::',
    options: ['stevedore : dockyard', 'cartographer : furnace', 'astronomer : submarine', 'botanist : foundry'],
    correctIndex: 0,
    explanation: 'An assayer tests ore purity in a laboratory, just as a stevedore loads and unloads cargo at a dockyard.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Specialized worker-to-exact-workplace relation.',
    optionMeta: {
      'stevedore : dockyard': { en: 'cargo handler working at ship docks', bn: 'অ্যাসেয়ার যেমন পরীক্ষাগারে কাজ করেন, স্টিভেডোর তেমন ডকইয়ার্ডে কাজ করেন' },
      'cartographer : furnace': { en: 'mapmaker vs smelting oven', bn: 'মানচিত্রকার ও চুল্লি', why: 'Mismatched setting.' },
      'astronomer : submarine': { en: 'sky observer vs underwater craft', bn: 'জ্যোতির্বিদ ও সাবমেরিন', why: 'Astronomers work in observatories.' },
      'botanist : foundry': { en: 'plant scientist vs metal-casting plant', bn: 'উদ্ভিদবিজ্ঞানী ও ঢালাই কারখানা', why: 'Wrong workplace.' }
    }
  },
  {
    id: 'u3-ana-19',
    difficulty: 'hard',
    targetWord: 'actuary',
    prompt: 'ARBITRATOR : TRIBUNAL ::',
    options: ['apothecary : dispensary', 'sculptor : distillery', 'weaver : observatory', 'jurist : greenhouse'],
    correctIndex: 0,
    explanation: 'An arbitrator hears disputes in a tribunal, just as an apothecary prepares medicines in a dispensary.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Practitioner-to-traditional-workplace relation.',
    optionMeta: {
      'apothecary : dispensary': { en: 'pharmacist compounding remedies in a dispensary', bn: 'সালিশকারী যেমন ট্রাইব্যুনালে কাজ করেন, ঔষধ প্রস্তুতকারক তেমন ডিসপেনসারিতে কাজ করেন' },
      'sculptor : distillery': { en: 'carver vs liquor plant', bn: 'ভাস্কর ও মদ কারখানা', why: 'Mismatched.' },
      'weaver : observatory': { en: 'textile artisan vs telescope station', bn: 'তাঁতি ও মানমন্দির', why: 'Mismatched.' },
      'jurist : greenhouse': { en: 'legal scholar vs plant house', bn: 'আইনজ্ঞ ও গ্রিনহাউস', why: 'Mismatched.' }
    }
  },
  {
    id: 'u3-ana-20',
    difficulty: 'medium',
    targetWord: 'teller',
    prompt: 'TELLER : VAULT ::',
    options: ['archivist : repository', 'surgeon : runway', 'captain : kiln', 'cashier : cockpit'],
    correctIndex: 0,
    explanation: 'A bank teller handles safeguarded cash tied to a bank vault, just as an archivist preserves records inside a repository.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Custodial specialist-to-secure-workplace.',
    optionMeta: {
      'archivist : repository': { en: 'record custodian working in an archive repository', bn: 'ব্যাংকের টেলার যেমন ভল্টের সাথে যুক্ত, আর্কাইভিস্ট তেমন সংরক্ষণাগারের সাথে যুক্ত' },
      'surgeon : runway': { en: 'doctor vs aircraft strip', bn: 'সার্জন ও রানওয়ে', why: 'Wrong workplace.' },
      'captain : kiln': { en: 'ship commander vs brick oven', bn: 'ক্যাপ্টেন ও ইটের ভাটা', why: 'Wrong workplace.' },
      'cashier : cockpit': { en: 'store clerk vs aircraft cabin', bn: 'ক্যাশিয়ার ও ককপিট', why: 'Wrong workplace.' }
    }
  },
  // Relation 6: Antonym / Contrast (21-24)
  {
    id: 'u3-ana-21',
    difficulty: 'hard',
    targetWord: 'ephemeral',
    prompt: 'EPHEMERAL : PERENNIAL ::',
    options: ['spurious : authentic', 'lucid : transparent', 'abundant : ample', 'frugal : thrifty'],
    correctIndex: 0,
    explanation: 'Ephemeral (short-lived) and perennial (enduring) are exact antonyms, just as spurious (fake) and authentic (genuine) are exact antonyms.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Precise antonymous pair.',
    optionMeta: {
      'spurious : authentic': { en: 'counterfeit vs genuine (exact antonyms)', bn: 'ক্ষণস্থায়ী ও চিরস্থায়ীর মতো কৃত্রিম ও খাঁটি বিপরীত শব্দ' },
      'lucid : transparent': { en: 'near-synonyms (both mean clear)', bn: 'সমার্থক শব্দজোড়া', why: 'Synonyms rather than antonyms.' },
      'abundant : ample': { en: 'synonyms meaning plentiful', bn: 'সমার্থক শব্দজোড়া', why: 'Synonyms.' },
      'frugal : thrifty': { en: 'synonyms meaning economical', bn: 'সমার্থক শব্দজোড়া', why: 'Synonyms.' }
    }
  },
  {
    id: 'u3-ana-22',
    difficulty: 'medium',
    targetWord: 'taciturn',
    prompt: 'TACITURN : GARRULOUS ::',
    options: ['parsimonious : lavish', 'obstinate : stubborn', 'astute : shrewd', 'candid : frank'],
    correctIndex: 0,
    explanation: 'Taciturn (reluctant to speak) is the direct opposite of garrulous (excessively talkative), just as parsimonious (stingy) is the direct opposite of lavish (extravagant).',
    partOfSpeech: 'Analogy',
    whyItFits: 'Antonymous character traits.',
    optionMeta: {
      'parsimonious : lavish': { en: 'extremely stingy vs wildly generous', bn: 'স্বল্পভাষী ও বাচাল যেমন বিপরীত, কৃপণ ও অপব্যয়ী তেমন বিপরীত' },
      'obstinate : stubborn': { en: 'synonyms', bn: 'সমার্থক শব্দ', why: 'Both mean unyielding.' },
      'astute : shrewd': { en: 'synonyms', bn: 'সমার্থক শব্দ', why: 'Both mean sharp-witted.' },
      'candid : frank': { en: 'synonyms', bn: 'সমার্থক শব্দ', why: 'Both mean outspokenly honest.' }
    }
  },
  {
    id: 'u3-ana-23',
    difficulty: 'hard',
    targetWord: 'exonerate',
    prompt: 'EXONERATE : INDICT ::',
    options: ['bolster : undermine', 'verify : corroborate', 'augment : expand', 'rebuke : censure'],
    correctIndex: 0,
    explanation: 'Exonerate (clear of guilt) opposes indict (formally accuse), just as bolster (strengthen) opposes undermine (weaken).',
    partOfSpeech: 'Analogy',
    whyItFits: 'Antonymous verb pair.',
    optionMeta: {
      'bolster : undermine': { en: 'strengthen support vs erode support', bn: 'অভিযোগমুক্ত করা ও অভিযুক্ত করার মতো শক্তিশালী করা ও দুর্বল করা বিপরীত' },
      'verify : corroborate': { en: 'synonyms meaning confirm', bn: 'সমার্থক ক্রিয়া', why: 'Synonyms.' },
      'augment : expand': { en: 'synonyms meaning enlarge', bn: 'সমার্থক ক্রিয়া', why: 'Synonyms.' },
      'rebuke : censure': { en: 'synonyms meaning reprimand', bn: 'সমার্থক ক্রিয়া', why: 'Synonyms.' }
    }
  },
  {
    id: 'u3-ana-24',
    difficulty: 'medium',
    targetWord: 'turbid',
    prompt: 'TURBID : LIMPID ::',
    options: ['opaque : translucent', 'arid : parched', 'serene : tranquil', 'volatile : erratic'],
    correctIndex: 0,
    explanation: 'Turbid (muddy/cloudy) is the opposite of limpid (crystal clear), just as opaque (blocking light) contrasts with translucent (allowing light through).',
    partOfSpeech: 'Analogy',
    whyItFits: 'Clarity contrast (antonymous pair).',
    optionMeta: {
      'opaque : translucent': { en: 'obscure vs allowing light passage', bn: 'ঘোলা ও স্বচ্ছ যেমন বিপরীত, অস্বচ্ছ ও ঈষৎ স্বচ্ছ তেমন বিপরীত' },
      'arid : parched': { en: 'synonyms meaning extremely dry', bn: 'সমার্থক', why: 'Synonyms.' },
      'serene : tranquil': { en: 'synonyms meaning peaceful', bn: 'সমার্থক', why: 'Synonyms.' },
      'volatile : erratic': { en: 'synonyms meaning unpredictable', bn: 'সমার্থক', why: 'Synonyms.' }
    }
  },
  // Relation 7: Synonym / Near-Synonym (25-28)
  {
    id: 'u3-ana-25',
    difficulty: 'medium',
    targetWord: 'prudent',
    prompt: 'PRUDENT : CIRCUMSPECT ::',
    options: ['rash : impetuous', 'thrifty : spendthrift', 'timid : audacious', 'opaque : lucid'],
    correctIndex: 0,
    explanation: 'Prudent and circumspect are synonyms meaning cautious and wise; similarly, rash and impetuous are synonyms meaning hasty and reckless.',
    partOfSpeech: 'Analogy',
    whyItFits: 'True synonym pair.',
    optionMeta: {
      'rash : impetuous': { en: 'synonyms meaning hasty and reckless', bn: 'সতর্ক ও বিচক্ষণ যেমন সমার্থক, হঠকারী ও বেপরোয়া তেমন সমার্থক' },
      'thrifty : spendthrift': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Economical vs wasteful.' },
      'timid : audacious': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Fearful vs bold.' },
      'opaque : lucid': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Unclear vs crystal clear.' }
    }
  },
  {
    id: 'u3-ana-26',
    difficulty: 'hard',
    targetWord: 'obsequious',
    prompt: 'OBSEQUIOUS : SYCOPHANTIC ::',
    options: ['truculent : belligerent', 'benign : malevolent', 'esoteric : commonplace', 'ephemeral : eternal'],
    correctIndex: 0,
    explanation: 'Obsequious and sycophantic are synonyms meaning overly submissive and flattering; truculent and belligerent are synonyms meaning aggressively hostile.',
    partOfSpeech: 'Analogy',
    whyItFits: 'High-register synonym pair.',
    optionMeta: {
      'truculent : belligerent': { en: 'synonyms meaning fiercely aggressive', bn: 'তোষামোদপূর্ণ যেমন চাটুকার-সমার্থক, উগ্র তেমন কলহপ্রিয়-সমার্থক' },
      'benign : malevolent': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Harmless vs malicious.' },
      'esoteric : commonplace': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Obscure vs ordinary.' },
      'ephemeral : eternal': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Brief vs everlasting.' }
    }
  },
  {
    id: 'u3-ana-27',
    difficulty: 'medium',
    targetWord: 'disparity',
    prompt: 'DISPARITY : DIVERGENCE ::',
    options: ['parity : equivalence', 'chaos : harmony', 'scarcity : glut', 'inertia : velocity'],
    correctIndex: 0,
    explanation: 'Disparity and divergence both express difference or separation; parity and equivalence both express equality.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Synonymous abstract noun pair.',
    optionMeta: {
      'parity : equivalence': { en: 'synonyms meaning equality of value', bn: 'বৈষম্য ও ব্যবধান যেমন সমার্থক, সমতা ও তুল্যতা তেমন সমার্থক' },
      'chaos : harmony': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Disorder vs order.' },
      'scarcity : glut': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Shortage vs oversupply.' },
      'inertia : velocity': { en: 'contrasting physical tendencies', bn: 'জড়তা ও বেগ', why: 'Not synonyms.' }
    }
  },
  {
    id: 'u3-ana-28',
    difficulty: 'easy',
    targetWord: 'lucid',
    prompt: 'LUCID : COHERENT ::',
    options: ['muddled : confused', 'concise : verbose', 'hostile : cordial', 'brittle : supple'],
    correctIndex: 0,
    explanation: 'Lucid and coherent are near-synonyms meaning clear and intelligible; muddled and confused are near-synonyms meaning unclear and disorganized.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Synonymous descriptive pair.',
    optionMeta: {
      'muddled : confused': { en: 'synonyms meaning jumbled and unclear', bn: 'স্পষ্ট ও সুসংগত যেমন সমার্থক, এলোমেলো ও বিভ্রান্ত তেমন সমার্থক' },
      'concise : verbose': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Brief vs wordy.' },
      'hostile : cordial': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Unfriendly vs warm.' },
      'brittle : supple': { en: 'antonyms', bn: 'বিপরীত শব্দ', why: 'Fragile vs flexible.' }
    }
  },
  // Relation 8: Lack / Absence (29-32)
  {
    id: 'u3-ana-29',
    difficulty: 'medium',
    targetWord: 'anarchy',
    prompt: 'ANARCHY : GOVERNMENT ::',
    options: ['apathy : interest', 'monopoly : greed', 'surplus : warehouse', 'democracy : ballot'],
    correctIndex: 0,
    explanation: 'Anarchy is defined by the complete absence of government, just as apathy is defined by the complete absence of interest.',
    partOfSpeech: 'Analogy',
    whyItFits: 'State defined by lack/absence of the second noun.',
    optionMeta: {
      'apathy : interest': { en: 'condition characterized by lack of concern/interest', bn: 'সরকারের অনুপস্থিতি যেমন নৈরাজ্য, আগ্রহের অনুপস্থিতি তেমন উদাসীনতা' },
      'monopoly : greed': { en: 'economic structure and motive', bn: 'একচেটিয়া ও লোভ', why: 'Monopoly is not the absence of greed.' },
      'surplus : warehouse': { en: 'excess stock stored in building', bn: 'উদ্বৃত্ত ও গুদাম', why: 'Location, not absence.' },
      'democracy : ballot': { en: 'system using ballots (presence, not absence)', bn: 'গণতন্ত্র ও ব্যালট', why: 'Ballots define presence inside democracy.' }
    }
  },
  {
    id: 'u3-ana-30',
    difficulty: 'hard',
    targetWord: 'insolvency',
    prompt: 'INSOLVENCY : LIQUIDITY ::',
    options: ['insomnia : sleep', 'verbosity : words', 'turbulence : wind', 'nostalgia : memory'],
    correctIndex: 0,
    explanation: 'Insolvency signifies a fatal lack of liquidity to meet obligations, just as insomnia signifies an inability to obtain sleep.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Condition marked by absence/deficit of the second item.',
    optionMeta: {
      'insomnia : sleep': { en: 'disorder defined by inability to sleep', bn: 'তারল্যের অভাব যেমন দেউলিয়াত্ব, ঘুমের অভাব তেমন অনিদ্রা' },
      'verbosity : words': { en: 'excess of words (opposite of lack)', bn: 'শব্দের বাহুল্য', why: 'Excess rather than absence.' },
      'turbulence : wind': { en: 'agitation involving wind', bn: 'অস্থিরতা ও বাতাস', why: 'Presence, not absence.' },
      'nostalgia : memory': { en: 'fondness tied to memories', bn: 'স্মৃতিকাতরতা ও স্মৃতি', why: 'Relies on memory rather than lacking it.' }
    }
  },
  {
    id: 'u3-ana-31',
    difficulty: 'medium',
    targetWord: 'penury',
    prompt: 'PENURY : WEALTH ::',
    options: ['famine : sustenance', 'opulence : luxury', 'eruption : lava', 'orchestra : symphony'],
    correctIndex: 0,
    explanation: 'Penury is extreme lack of wealth, just as famine is extreme lack of sustenance (food).',
    partOfSpeech: 'Analogy',
    whyItFits: 'Severe deprivation of the second noun.',
    optionMeta: {
      'famine : sustenance': { en: 'catastrophic lack of food', bn: 'সম্পদের চরম অভাব যেমন দারিদ্র্য, খাদ্যের চরম অভাব তেমন দুর্ভিক্ষ' },
      'opulence : luxury': { en: 'abundance of luxury (synonyms)', bn: 'ঐশ্বর্য ও বিলাস', why: 'Abundance rather than lack.' },
      'eruption : lava': { en: 'discharge releasing lava', bn: 'অগ্ন্যুৎপাত ও লাভা', why: 'Emission rather than deficit.' },
      'orchestra : symphony': { en: 'ensemble performing music', bn: 'বাদকদল ও সিম্ফনি', why: 'Performer-to-work.' }
    }
  },
  {
    id: 'u3-ana-32',
    difficulty: 'hard',
    targetWord: 'amnesia',
    prompt: 'AMNESIA : RECOLLECTION ::',
    options: ['anemia : hemoglobin', 'cynicism : suspicion', 'zeal : enthusiasm', 'gluttony : appetite'],
    correctIndex: 0,
    explanation: 'Amnesia is a medical deficit of recollection (memory), just as anemia is a medical deficit of healthy red cells or hemoglobin.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Deficiency disorder -> missing biological/mental faculty.',
    optionMeta: {
      'anemia : hemoglobin': { en: 'deficiency in red-cell hemoglobin', bn: 'স্মৃতিহীনতা যেমন স্মরণের ঘাটতি, রক্তাল্পতা তেমন হিমোগ্লোবিনের ঘাটতি' },
      'cynicism : suspicion': { en: 'characterized by excess suspicion', bn: 'সংশয়বাদ ও সন্দেহ', why: 'Presence/excess, not deficit.' },
      'zeal : enthusiasm': { en: 'near-synonyms', bn: 'উদ্যম ও উৎসাহ', why: 'Presence of enthusiasm.' },
      'gluttony : appetite': { en: 'excess appetite', bn: 'অতিভোজন ও ক্ষুধা', why: 'Excess rather than absence.' }
    }
  },
  // Relation 9: Action-to-Significance (33-36)
  {
    id: 'u3-ana-33',
    difficulty: 'medium',
    targetWord: 'genuflect',
    prompt: 'GENUFLECT : REVERENCE ::',
    options: ['sneer : contempt', 'yawn : alertness', 'applaud : resentment', 'flinch : boldness'],
    correctIndex: 0,
    explanation: 'To genuflect (bend the knee) is a gesture expressing deep reverence, just as to sneer is a facial gesture expressing contempt.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Physical gesture -> attitude or emotion signified.',
    optionMeta: {
      'sneer : contempt': { en: 'facial expression signifying scorn', bn: 'নতজানু হওয়া যেমন শ্রদ্ধার প্রতীক, বিদ্রূপের হাসি তেমন অবজ্ঞার প্রতীক' },
      'yawn : alertness': { en: 'yawning signals fatigue, not alertness', bn: 'হাই তোলা ও সতর্কতা', why: 'Contradicts emotion expressed.' },
      'applaud : resentment': { en: 'applause signals approval, not resentment', bn: 'করতালি ও ক্ষোভ', why: 'Opposite emotion.' },
      'flinch : boldness': { en: 'flinching signals fear, not boldness', bn: 'আঁতকে ওঠা ও সাহস', why: 'Opposite meaning.' }
    }
  },
  {
    id: 'u3-ana-34',
    difficulty: 'hard',
    targetWord: 'grimace',
    prompt: 'GRIMACE : DISCOMFORT ::',
    options: ['shrug : indifference', 'scowl : euphoria', 'wince : delight', 'nod : dissent'],
    correctIndex: 0,
    explanation: 'A grimace expresses physical or emotional discomfort, just as a shrug expresses indifference or uncertainty.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Nonverbal physical expression -> inner state communicated.',
    optionMeta: {
      'shrug : indifference': { en: 'shoulder gesture signaling unconcern', bn: 'মুখ বিকৃত করা যেমন অস্বস্তির প্রকাশ, কাঁধ ঝাঁকানো তেমন উদাসীনতার প্রকাশ' },
      'scowl : euphoria': { en: 'scowling shows anger, not euphoria', bn: 'ভ্রুকুটি ও পরমানন্দ', why: 'Opposite emotion.' },
      'wince : delight': { en: 'wincing shows pain, not delight', bn: 'কুঁকড়ে যাওয়া ও আনন্দ', why: 'Opposite emotion.' },
      'nod : dissent': { en: 'nodding shows agreement, not dissent', bn: 'মাথা নাড়া ও অসম্মতি', why: 'Opposite signal.' }
    }
  },
  {
    id: 'u3-ana-35',
    difficulty: 'medium',
    targetWord: 'frown',
    prompt: 'EMBRACE : AFFECTION ::',
    options: ['salute : respect', 'gasp : boredom', 'groan : bliss', 'shudder : warmth'],
    correctIndex: 0,
    explanation: 'An embrace is a physical gesture signifying affection, just as a salute is a formal gesture signifying respect.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Gesture-to-sentiment signified.',
    optionMeta: {
      'salute : respect': { en: 'formal gesture signifying honor or respect', bn: 'আলিঙ্গন যেমন স্নেহের প্রকাশ, স্যালুট তেমন সম্মানের প্রকাশ' },
      'gasp : boredom': { en: 'gasping expresses shock, not boredom', bn: 'হাঁপানো ও একঘেয়েমি', why: 'Mismatch.' },
      'groan : bliss': { en: 'groaning expresses misery, not bliss', bn: 'আর্তনাদ ও আনন্দ', why: 'Opposites.' },
      'shudder : warmth': { en: 'shuddering expresses cold or horror', bn: 'শিউরে ওঠা ও উষ্ণতা', why: 'Opposites.' }
    }
  },
  {
    id: 'u3-ana-36',
    difficulty: 'hard',
    targetWord: 'waver',
    prompt: 'HESITATE : INDECISION ::',
    options: ['boast : vanity', 'confide : secrecy', 'donate : avarice', 'glare : serenity'],
    correctIndex: 0,
    explanation: 'To hesitate reveals underlying indecision, just as to boast reveals underlying vanity.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Visible behavior -> internal character trait revealed.',
    optionMeta: {
      'boast : vanity': { en: 'bragging behavior revealing excessive pride', bn: 'দ্বিধা করা যেমন সিদ্ধান্তহীনতা প্রকাশ করে, বড়াই করা তেমন অহমিকা প্রকাশ করে' },
      'confide : secrecy': { en: 'confiding shares secrets rather than keeping total silence', bn: 'বিশ্বাস করে বলা ও গোপনীয়তা', why: 'Mismatch of trait.' },
      'donate : avarice': { en: 'donating contradicts greed/avarice', bn: 'দান করা ও লোভ', why: 'Opposites.' },
      'glare : serenity': { en: 'glaring shows anger, not serenity', bn: 'কটমট করে তাকানো ও প্রশান্তি', why: 'Opposites.' }
    }
  },
  // Relation 10: Category-to-Member (37-40)
  {
    id: 'u3-ana-37',
    difficulty: 'easy',
    targetWord: 'sonnet',
    prompt: 'VERSE : SONNET ::',
    options: ['currency : taka', 'tariff : orchard', 'marble : quarry', 'cotton : granite'],
    correctIndex: 0,
    explanation: 'A sonnet is a specific member of the broader category verse (poetry), just as the taka is a specific member of the category currency.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Broad category -> specific member instance.',
    optionMeta: {
      'currency : taka': { en: 'broader category (money) to specific national unit', bn: 'কবিতা শ্রেণির নির্দিষ্ট রূপ যেমন সনেট, মুদ্রা শ্রেণির নির্দিষ্ট রূপ তেমন টাকা' },
      'tariff : orchard': { en: 'trade tax vs fruit farm', bn: 'শুল্ক ও ফলের বাগান', why: 'Unrelated.' },
      'marble : quarry': { en: 'stone vs extraction site', bn: 'মার্বেল ও খনি', why: 'Product-to-source rather than category-to-member.' },
      'cotton : granite': { en: 'fiber vs stone', bn: 'তুলা ও গ্রানাইট', why: 'Unrelated materials.' }
    }
  },
  {
    id: 'u3-ana-38',
    difficulty: 'medium',
    targetWord: 'collateral',
    prompt: 'SECURITY : COLLATERAL ::',
    options: ['beverage : espresso', 'grain : chisel', 'metal : glacier', 'planet : compass'],
    correctIndex: 0,
    explanation: 'Collateral is a specific type of financial security pledged for a loan, just as espresso is a specific type of beverage.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Category-to-member classification.',
    optionMeta: {
      'beverage : espresso': { en: 'drink category to specific coffee beverage', bn: 'ঋণের জামানত যেমন নিরাপত্তার ধরন, এসপ্রেসো তেমন পানীয়ের ধরন' },
      'grain : chisel': { en: 'crop vs carpentry tool', bn: 'শস্য ও বাটালি', why: 'Unrelated.' },
      'metal : glacier': { en: 'mineral vs ice sheet', bn: 'ধাতু ও হিমবাহ', why: 'Unrelated.' },
      'planet : compass': { en: 'celestial body vs navigation tool', bn: 'গ্রহ ও কম্পাস', why: 'Unrelated.' }
    }
  },
  {
    id: 'u3-ana-39',
    difficulty: 'hard',
    targetWord: 'debenture',
    prompt: 'DEBT INSTRUMENT : DEBENTURE ::',
    options: ['rhetoric : hyperbole', 'tariff : hurricane', 'sculpture : ledger', 'timber : mercury'],
    correctIndex: 0,
    explanation: 'A debenture is a specific form of debt instrument, just as hyperbole is a specific figure within rhetoric.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Domain category-to-member relation.',
    optionMeta: {
      'rhetoric : hyperbole': { en: 'broad persuasive art to specific figure of speech', bn: 'ঋণপত্র যেমন ঋণ-দলিলের প্রকার, অতিশয়োক্তি তেমন অলংকারশাস্ত্রের প্রকার' },
      'tariff : hurricane': { en: 'tax vs storm', bn: 'শুল্ক ও ঘূর্ণিঝড়', why: 'Unrelated.' },
      'sculpture : ledger': { en: 'statue vs accounting record', bn: 'ভাস্কর্য ও খতিয়ান', why: 'Unrelated.' },
      'timber : mercury': { en: 'wood vs liquid metal', bn: 'কাঠ ও পারদ', why: 'Unrelated.' }
    }
  },
  {
    id: 'u3-ana-40',
    difficulty: 'medium',
    targetWord: 'alluvium',
    prompt: 'SEDIMENT : ALLUVIUM ::',
    options: ['reptile : gharial', 'mineral : monsoon', 'fungus : viaduct', 'vowel : syllable'],
    correctIndex: 0,
    explanation: 'Alluvium is a specific type of river-deposited sediment, just as a gharial is a specific type of reptile.',
    partOfSpeech: 'Analogy',
    whyItFits: 'Scientific category-to-member taxonomy.',
    optionMeta: {
      'reptile : gharial': { en: 'biological class to specific river crocodilian', bn: 'পলি-শ্রেণির নির্দিষ্ট উদাহরণ যেমন পলিমাটি (alluvium), সরীসৃপের উদাহরণ তেমন ঘড়িয়াল' },
      'mineral : monsoon': { en: 'inorganic substance vs wind season', bn: 'খনিজ ও বর্ষা', why: 'Unrelated.' },
      'fungus : viaduct': { en: 'organism vs arched bridge', bn: 'ছত্রাক ও সেতু', why: 'Unrelated.' },
      'vowel : syllable': { en: 'part-to-whole, not category-to-member', bn: 'স্বরবর্ণ ও সিলেবল', why: 'A syllable contains vowels rather than being a kind of vowel.' }
    }
  }
];
