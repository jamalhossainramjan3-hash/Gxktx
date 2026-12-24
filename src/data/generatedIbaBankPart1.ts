import type { CuratedMCQItem } from './enrichmentData';

// Gemini-generated IBA Dhaka & Bangladesh Bank AD Synonym (replace underlined), Contextual Antonym, and Polysemous/Confusable Definition items.
export const GENERATED_IBA_SYNONYM: CuratedMCQItem[] = [
  {
    "id": "iba-syn-0001",
    "difficulty": "easy",
    "targetWord": "crude",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"crude\" in: \"The startup presented a crude prototype during the initial funding round, hoping to refine it later.\"",
    "options": [
      "unrefined",
      "polished",
      "intricate",
      "costly"
    ],
    "correctIndex": 0,
    "explanation": "'Crude' means in a natural, raw, or undeveloped state. 'Unrefined' is the closest synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "'Unrefined' perfectly captures the raw, preliminary state of the prototype described in the sentence.",
    "optionMeta": {
      "unrefined": {
        "en": "In a raw or unpolished state; basic",
        "bn": "অপরিষ্কৃত বা অপরিশোধিত"
      },
      "polished": {
        "en": "Refined and elegant",
        "bn": "মার্জিত",
        "why": "This is an antonym, as it implies a finished and perfected state."
      },
      "intricate": {
        "en": "Very complicated or detailed",
        "bn": "জটিল",
        "why": "This describes complexity, not a raw or preliminary condition."
      },
      "costly": {
        "en": "Expensive",
        "bn": "ব্যায়বহুল",
        "why": "The context relates to the prototype's development stage, not its price."
      }
    }
  },
  {
    "id": "iba-syn-0002",
    "difficulty": "easy",
    "targetWord": "disperse",
    "questionFormat": "replace_underlined",
    "prompt": "In the sentence: \"Security personnel ordered the crowd to \"disperse\" after the rally concluded.\", which word best substitutes for the underlined word?",
    "options": [
      "assemble",
      "scatter",
      "convene",
      "persist"
    ],
    "correctIndex": 1,
    "explanation": "'Disperse' means to break up and move in different directions. 'Scatter' is its direct synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "'Scatter' maintains the original meaning of breaking up a crowd in a public setting.",
    "optionMeta": {
      "scatter": {
        "en": "To spread out or separate",
        "bn": "ছত্রভঙ্গ হওয়া"
      },
      "assemble": {
        "en": "To gather together",
        "bn": "সমাবেত হওয়া",
        "why": "This is the exact opposite of dispersing or breaking up."
      },
      "convene": {
        "en": "To come together for a meeting",
        "bn": "আহ্বান করা বা মিলিত হওয়া",
        "why": "This means to gather together, which is antonymous to dispersing."
      },
      "persist": {
        "en": "To continue firmly",
        "bn": "লেগে থাকা",
        "why": "This implies continuing an action rather than leaving or scattering."
      }
    }
  },
  {
    "id": "iba-syn-0003",
    "difficulty": "easy",
    "targetWord": "punishment",
    "questionFormat": "replace_underlined",
    "prompt": "Which option can best replace \"punishment\" in: \"The court determined that a severe punishment was necessary to deter financial fraudsters.\"",
    "options": [
      "pardon",
      "reward",
      "penalty",
      "incentive"
    ],
    "correctIndex": 2,
    "explanation": "'Punishment' refers to a sanction or penalty imposed for wrongdoing. 'Penalty' is the closest equivalent.",
    "partOfSpeech": "noun",
    "whyItFits": "'Penalty' is the standard legal equivalent for a punishment imposed by a court.",
    "optionMeta": {
      "penalty": {
        "en": "A punishment imposed for breaking a law",
        "bn": "শাস্তি বা জরিমানা"
      },
      "reward": {
        "en": "A thing given in recognition of service",
        "bn": "পুরস্কার",
        "why": "This means a positive return, opposite to a punitive measure."
      },
      "pardon": {
        "en": "Forgiveness of a fault or crime",
        "bn": "ক্ষমা",
        "why": "This means releasing someone from punishment rather than imposing it."
      },
      "incentive": {
        "en": "A thing that motivates or encourages",
        "bn": "প্রণোদনা",
        "why": "An incentive encourages action, unlike a punishment which deters it."
      }
    }
  },
  {
    "id": "iba-syn-0004",
    "difficulty": "easy",
    "targetWord": "impede",
    "questionFormat": "replace_underlined",
    "prompt": "In the central bank memo: \"Bureaucratic delays must not \"impede\" the flow of emergency liquidity to commercial branches.\", which word best replaces \"impede\"?",
    "options": [
      "promote",
      "expedite",
      "facilitate",
      "hinder"
    ],
    "correctIndex": 3,
    "explanation": "'Impede' means to delay or obstruct progress. 'Hinder' is a direct synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "'Hinder' accurately reflects the concept of obstructing financial liquidity.",
    "optionMeta": {
      "hinder": {
        "en": "To make it difficult for someone to do something",
        "bn": "বাধা দেওয়া"
      },
      "expedite": {
        "en": "To make an action happen sooner",
        "bn": "ত্বরান্বিত করা",
        "why": "This is an antonym meaning to speed up progress."
      },
      "facilitate": {
        "en": "To make a process easy or easier",
        "bn": "সহজতর করা",
        "why": "This is an antonym meaning to assist or make easy."
      },
      "promote": {
        "en": "To support or encourage",
        "bn": "উন্নীত করা বা উৎসাহিত করা",
        "why": "This implies encouraging growth rather than obstructing progress."
      }
    }
  },
  {
    "id": "iba-syn-0005",
    "difficulty": "easy",
    "targetWord": "resentment",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"resentment\" in: \"The sudden wage cut generated widespread resentment among the bank workers.\"",
    "options": [
      "bitterness",
      "gratitude",
      "harmony",
      "sympathy"
    ],
    "correctIndex": 0,
    "explanation": "'Resentment' is anger or ill-will felt at treated unfairly. 'Bitterness' best fits this context.",
    "partOfSpeech": "noun",
    "whyItFits": "'Bitterness' matches the deep-seated anger described in response to unfair treatment.",
    "optionMeta": {
      "bitterness": {
        "en": "Anger and disappointment at being treated unfairly",
        "bn": "তিক্ততা বা ক্ষোভ"
      },
      "gratitude": {
        "en": "The quality of being thankful",
        "bn": "কৃতজ্ঞতা",
        "why": "This is an antonym describing appreciation rather than anger."
      },
      "harmony": {
        "en": "Agreement or concord",
        "bn": "সম্প্রীতি",
        "why": "This represents peaceful agreement, contrasting with anger or ill-will."
      },
      "sympathy": {
        "en": "Feelings of pity and sorrow for someone else",
        "bn": "সহানুভূতি",
        "why": "This refers to compassion for others rather than grievance over one's treatment."
      }
    }
  },
  {
    "id": "iba-syn-0006",
    "difficulty": "medium",
    "targetWord": "acclimatize",
    "questionFormat": "replace_underlined",
    "prompt": "In the HR report: \"New recruits usually take a few weeks to \"acclimatize\" to the high-pressure environment of investment banking.\", which option best replaces the underlined word?",
    "options": [
      "alienate",
      "adapt",
      "succumb",
      "revert"
    ],
    "correctIndex": 1,
    "explanation": "'Acclimatize' means to adjust to a new environment or conditions. 'Adapt' is its precise synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "'Adapt' fits seamlessly into the context of adjusting to a corporate workplace environment.",
    "optionMeta": {
      "adapt": {
        "en": "To become adjusted to new conditions",
        "bn": "খাপ খাইয়ে নেওয়া"
      },
      "alienate": {
        "en": "To cause someone to feel isolated",
        "bn": "পর করে দেওয়া",
        "why": "This means to push away or isolate, which is opposite to integrating/adapting."
      },
      "succumb": {
        "en": "To fail to resist pressure",
        "bn": "নতি স্বীকার করা",
        "why": "This means to give in to pressure or illness, not to adjust effectively."
      },
      "revert": {
        "en": "To return to a previous state",
        "bn": "পূর্বাবস্থায় ফিরে যাওয়া",
        "why": "This refers to returning to a past condition, not adapting to a new one."
      }
    }
  },
  {
    "id": "iba-syn-0007",
    "difficulty": "medium",
    "targetWord": "scrutinize",
    "questionFormat": "replace_underlined",
    "prompt": "In the audit task force guidelines: \"Inspectors are instructed to \"scrutinize\" every foreign exchange transaction exceeding five million taka.\", which word best replaces the underlined word?",
    "options": [
      "endorse",
      "overlook",
      "examine",
      "disregard"
    ],
    "correctIndex": 2,
    "explanation": "'Scrutinize' means to examine or inspect closely and thoroughly. 'Examine' is the accurate substitute.",
    "partOfSpeech": "verb",
    "whyItFits": "'Examine' conveys the close inspection required in a financial auditing context.",
    "optionMeta": {
      "examine": {
        "en": "To inspect thoroughly and critically",
        "bn": "সূক্ষ্মভাবে পরীক্ষা করা"
      },
      "overlook": {
        "en": "To fail to notice or consider",
        "bn": "উপেক্ষা করা",
        "why": "This is an antonym meaning to fail to notice or ignore."
      },
      "endorse": {
        "en": "To declare approval of",
        "bn": "অনুমোদন করা",
        "why": "This means to approve, which happens after an examination, not the act of examining."
      },
      "disregard": {
        "en": "To pay no attention to",
        "bn": "অবহেলা করা",
        "why": "This means to ignore intentionally, which contradicts scrutinizing."
      }
    }
  },
  {
    "id": "iba-syn-0008",
    "difficulty": "medium",
    "targetWord": "murky",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"murky\" in: \"The financial analyst warned that the company's murky ownership structure posed significant investment risks.\"",
    "options": [
      "explicit",
      "transparent",
      "luminous",
      "obscure"
    ],
    "correctIndex": 3,
    "explanation": "'Murky' means dark, unclear, or obscure. 'Obscure' is the best fit in this context.",
    "partOfSpeech": "adjective",
    "whyItFits": "'Obscure' captures the vague, non-transparent nature of the corporate ownership structure.",
    "optionMeta": {
      "obscure": {
        "en": "Not discovered or known about; uncertain",
        "bn": "অস্পষ্ট বা ঝাপসা"
      },
      "transparent": {
        "en": "Easy to perceive or understand",
        "bn": "স্বচ্ছ",
        "why": "This is an antonym meaning open and easy to see through."
      },
      "luminous": {
        "en": "Full of or shedding light",
        "bn": "উজ্জ্বল",
        "why": "This means bright and clear, opposite to murky."
      },
      "explicit": {
        "en": "Stated clearly and in detail",
        "bn": "স্পষ্ট ও সুনির্দিষ্ট",
        "why": "This means fully clear and unambiguous, which is an antonym."
      }
    }
  },
  {
    "id": "iba-syn-0009",
    "difficulty": "medium",
    "targetWord": "remiss",
    "questionFormat": "replace_underlined",
    "prompt": "In the compliance director's note: \"The bank would be \"remiss\" if it failed to report suspicious money transfers within twenty-four hours.\", which option best replaces \"remiss\"?",
    "options": [
      "negligent",
      "scrupulous",
      "meticulous",
      "vigilant"
    ],
    "correctIndex": 0,
    "explanation": "'Remiss' means lacking care or attention to duty. 'Negligent' is the most accurate synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "'Negligent' fits the legal and regulatory duty context of failing to perform a required action.",
    "optionMeta": {
      "negligent": {
        "en": "Failing to take proper care in doing something",
        "bn": "দায়িত্বজ্ঞানহীন বা অবহেলাকারী"
      },
      "scrupulous": {
        "en": "Diligent, thorough, and extremely attentive to details",
        "bn": "ক্ষুঁতখুঁতে বা বিবেকবান",
        "why": "This is an antonym indicating extreme care and diligence."
      },
      "meticulous": {
        "en": "Showing great attention to detail",
        "bn": "অতি সতর্ক",
        "why": "This implies being thorough and careful, opposite to remiss."
      },
      "vigilant": {
        "en": "Keeping careful watch for possible danger",
        "bn": "সজাগ বা সতর্ক",
        "why": "This means being watchful and alert, which is the opposite of careless."
      }
    }
  },
  {
    "id": "iba-syn-0010",
    "difficulty": "medium",
    "targetWord": "debilitate",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"debilitate\" in the policy brief: \"Prolonged high inflation threatens to debilitatingly weaken domestic purchasing power and severely weaken the economy.\"",
    "options": [
      "fortify",
      "enfeeble",
      "invigorate",
      "reinvigorate"
    ],
    "correctIndex": 1,
    "explanation": "'Debilitate' means to make someone or something weak or infirm. 'Enfeeble' is an exact synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "'Enfeeble' precisely matches the meaning of weakening economic strength.",
    "optionMeta": {
      "enfeeble": {
        "en": "Make feeble or weak",
        "bn": "দুর্বল করা"
      },
      "fortify": {
        "en": "Strengthen with defensive works or support",
        "bn": "শক্তিশালী করা",
        "why": "This is an antonym meaning to strengthen or protect."
      },
      "invigorate": {
        "en": "Give strength or energy to",
        "bn": "প্রাণবন্ত করা",
        "why": "This is an antonym meaning to energize or strengthen."
      },
      "reinvigorate": {
        "en": "Give new energy or strength to",
        "bn": "পুনরুজ্জীবিত করা",
        "why": "This means to restore strength, opposite to debilitating."
      }
    }
  },
  {
    "id": "iba-syn-0011",
    "difficulty": "hard",
    "targetWord": "obviate",
    "questionFormat": "replace_underlined",
    "prompt": "In the banking operations manual: \"The introduction of automated clearing houses will \"obviate\" the need for physical check processing.\", which option best replaces the underlined word?",
    "options": [
      "engender",
      "necessitate",
      "preclude",
      "encourage"
    ],
    "correctIndex": 2,
    "explanation": "'Obviate' means to remove a need or difficulty, or to prevent something from happening. 'Preclude' is the closest formal synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "'Preclude' captures the sense of making something unnecessary or preventing its occurrence.",
    "optionMeta": {
      "preclude": {
        "en": "Prevent from happening; make impossible",
        "bn": "নিবারণ করা বা অপ্রয়োজনীয় করা"
      },
      "necessitate": {
        "en": "Make something necessary as a result or consequence",
        "bn": "প্রয়োজনীয় করে তোলা",
        "why": "This is an exact antonym meaning to make necessary."
      },
      "engender": {
        "en": "Cause or give rise to a feeling, situation, or condition",
        "bn": "জন্ম দেওয়া বা ঘটানো",
        "why": "This means to create or produce, rather than remove or make unnecessary."
      },
      "encourage": {
        "en": "Give support, confidence, or hope to",
        "bn": "উৎসাহিত করা",
        "why": "This means to foster or promote, not eliminate a requirement."
      }
    }
  },
  {
    "id": "iba-syn-0012",
    "difficulty": "hard",
    "targetWord": "coda",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"coda\" in: \"The chairman's speech provided a fitting coda to an extraordinary decade of institutional expansion.\"",
    "options": [
      "overture",
      "preamble",
      "prologue",
      "epilogue"
    ],
    "correctIndex": 3,
    "explanation": "'Coda' means a concluding event, remark, or section. 'Epilogue' is the most suitable synonym in this literary context.",
    "partOfSpeech": "noun",
    "whyItFits": "'Epilogue' conveys the idea of a concluding summary or ending section.",
    "optionMeta": {
      "epilogue": {
        "en": "A section or speech at the end of a book or play that serves as a comment on or a conclusion to what has happened",
        "bn": "উপসংহার বা শেষ অংশ"
      },
      "preamble": {
        "en": "A preliminary or preparatory statement; an introduction",
        "bn": "প্রস্তাবনা",
        "why": "This is an introductory part, making it an antonym of a concluding coda."
      },
      "prologue": {
        "en": "A separate introductory section of a literary or musical work",
        "bn": "প্রাক্খথন",
        "why": "This refers to the opening section, contrasting a concluding section."
      },
      "overture": {
        "en": "An introduction to something substantial",
        "bn": "সূচনা বা প্রস্তাব",
        "why": "This refers to an initial proposal or opening piece, not an ending."
      }
    }
  },
  {
    "id": "iba-syn-0013",
    "difficulty": "hard",
    "targetWord": "motley",
    "questionFormat": "replace_underlined",
    "prompt": "In the case study narrative: \"The task force was composed of a \"motley\" group of economists, tech experts, and field investigators.\", which word best substitutes for \"motley\"?",
    "options": [
      "heterogeneous",
      "homogeneous",
      "uniform",
      "monolithic"
    ],
    "correctIndex": 0,
    "explanation": "'Motley' means incongruously varied in character or appearance. 'Heterogeneous' is the precise academic synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "'Heterogeneous' matches the description of a diverse, varied group of experts.",
    "optionMeta": {
      "heterogeneous": {
        "en": "Diverse in character or content",
        "bn": "বহুবিধ উপাদানসংবলিত বা বিচিত্র"
      },
      "homogeneous": {
        "en": "Of the same kind; alike",
        "bn": "সমজাতীয়",
        "why": "This is an antonym meaning composed of identical parts."
      },
      "uniform": {
        "en": "Not changing in form or character; remaining the same in all cases",
        "bn": "একরূপ বা অভিন্ন",
        "why": "This means identical or consistent throughout, which is opposite to motley."
      },
      "monolithic": {
        "en": "Large, powerful, and indivisible or uniform",
        "bn": "একক বা অখণ্ড",
        "why": "This describes a singular, uniform structure, contrasting a varied assortment."
      }
    }
  },
  {
    "id": "iba-syn-0014",
    "difficulty": "easy",
    "targetWord": "matrimony",
    "questionFormat": "replace_underlined",
    "prompt": "In the central bank HR portal message: \"Employees must update their emergency contact details following any change in their matrimony status.\", which word best replaces \"matrimony\"?",
    "options": [
      "divorce",
      "marriage",
      "employment",
      "resignation"
    ],
    "correctIndex": 1,
    "explanation": "\"Matrimony\" refers to the state of being married. \"Marriage\" is the exact synonym in this professional administrative context.",
    "partOfSpeech": "noun",
    "whyItFits": "It provides a precise, direct synonym for matrimony without altering the formal HR sentence context.",
    "optionMeta": {
      "marriage": {
        "en": "the formal union of two people; state of being married",
        "bn": "বিবাহ বা বিবাহিত অবস্থা"
      },
      "divorce": {
        "en": "the legal dissolution of a marriage",
        "bn": "বিবাহবিচ্ছেদ",
        "why": "Divorce refers to the legal end of a marriage, which is the antonym of matrimony."
      },
      "employment": {
        "en": "the state of having paid work",
        "bn": "কর্মসংস্থান",
        "why": "Employment refers to job status, which is unrelated to legal marital status."
      },
      "resignation": {
        "en": "an act of retiring or giving up a position",
        "bn": "পদত্যাগ",
        "why": "Resignation refers to quitting a position, which is unrelated to legal marriage."
      }
    }
  },
  {
    "id": "iba-syn-0015",
    "difficulty": "easy",
    "targetWord": "obedience",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"obedience\" in: \"The operations manual stresses strict obedience to all anti-money laundering regulations.\"",
    "options": [
      "defiance",
      "indifference",
      "compliance",
      "negligence"
    ],
    "correctIndex": 2,
    "explanation": "\"Obedience\" means compliance with an order, request, or law. \"Compliance\" fits perfectly in institutional and banking contexts.",
    "partOfSpeech": "noun",
    "whyItFits": "It correctly captures the meaning of following established rules and regulations in corporate directives.",
    "optionMeta": {
      "defiance": {
        "en": "open resistance or bold disobedience",
        "bn": "অবাধ্যতা বা অবজ্ঞা",
        "why": "Defiance means resisting rules, which is the exact antonym of obedience."
      },
      "compliance": {
        "en": "the action or fact of complying with a wish or command",
        "bn": "রীতি বা নিয়ম মেনে চলা / অনুবর্তিতা"
      },
      "indifference": {
        "en": "lack of interest, concern, or sympathy",
        "bn": "উদাসীনতা",
        "why": "Indifference means lack of concern, not the act of following rules."
      },
      "negligence": {
        "en": "failure to take proper care in doing something",
        "bn": "অবহেলা",
        "why": "Negligence implies careless oversight rather than dutiful adherence to mandates."
      }
    }
  },
  {
    "id": "iba-syn-0017",
    "difficulty": "easy",
    "targetWord": "customary",
    "questionFormat": "replace_underlined",
    "prompt": "In the executive summary: \"It is customary for the board to review quarterly earnings before releasing the dividend announcement.\", which option best replaces \"customary\"?",
    "options": [
      "conventional",
      "unusual",
      "mandatory",
      "preposterous"
    ],
    "correctIndex": 0,
    "explanation": "\"Customary\" means according to the customs or usual practices associated with a particular society, place, or set of circumstances. \"Conventional\" is the closest synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "It accurately reflects established business tradition and typical standard practice.",
    "optionMeta": {
      "unusual": {
        "en": "not habitually or commonly occurring",
        "bn": "অস্বাভাবিক",
        "why": "Unusual is an antonym, describing something out of the ordinary."
      },
      "conventional": {
        "en": "based on or in accordance with what is generally done",
        "bn": "প্রচলিত বা প্রথাগত"
      },
      "mandatory": {
        "en": "required by law or rules; compulsory",
        "bn": "বাধ্যতামূলক",
        "why": "Mandatory implies a strict legal obligation rather than a traditional custom."
      },
      "preposterous": {
        "en": "contrary to reason or common sense; ridiculous",
        "bn": "হাস্যকর বা অযৌক্তিক",
        "why": "Preposterous means absurd, which completely changes the intended neutral meaning."
      }
    }
  },
  {
    "id": "iba-syn-0018",
    "difficulty": "easy",
    "targetWord": "gullible",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"gullible\" in: \"Financial fraudsters often target gullible retail investors with promises of guaranteed high returns.\"",
    "options": [
      "astute",
      "credulous",
      "skeptical",
      "candid"
    ],
    "correctIndex": 1,
    "explanation": "\"Gullible\" means easily persuaded to believe something. \"Credulous\" is its exact synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "It captures the characteristic of being overly trusting and easily deceived by fraudulent claims.",
    "optionMeta": {
      "astute": {
        "en": "having or showing an ability to accurately assess situations",
        "bn": "চতুর বা বিচক্ষণ",
        "why": "Astute means sharp-minded and discerning, which is antonymous to gullible."
      },
      "credulous": {
        "en": "having or showing too great a readiness to believe things",
        "bn": "অতিবিশ্বাসপ্রবণ বা সহজে প্রতারণীয়"
      },
      "skeptical": {
        "en": "not easily convinced; having doubts or reservations",
        "bn": "সন্দেহপ্রবণ",
        "why": "Skeptical means doubtful and hesitant to believe, an antonym of gullible."
      },
      "candid": {
        "en": "truthful and straightforward; frank",
        "bn": "কপটতাহীন বা স্পষ্টভাষী",
        "why": "Candid means honest and frank, which describes openness rather than foolish trust."
      }
    }
  },
  {
    "id": "iba-syn-0019",
    "difficulty": "medium",
    "targetWord": "altruism",
    "questionFormat": "replace_underlined",
    "prompt": "In the foundation's annual report: \"The chairman's altruism was evident in his decision to endow micro-grants for rural entrepreneurs.\", which word best replaces \"altruism\"?",
    "options": [
      "frugality",
      "avarice",
      "philanthropy",
      "prudence"
    ],
    "correctIndex": 2,
    "explanation": "\"Altruism\" refers to disinterested and selfless concern for the well-being of others. \"Philanthropy\" matches this meaning in corporate social responsibility contexts.",
    "partOfSpeech": "noun",
    "whyItFits": "It provides a natural corporate and charitable substitute for selfless generosity.",
    "optionMeta": {
      "philanthropy": {
        "en": "the desire to promote the welfare of others, expressed especially by generous donation of money",
        "bn": "জনহিতৈষণা বা মানবকল্যাণ"
      },
      "avarice": {
        "en": "extreme greed for wealth or material gain",
        "bn": "অর্থলিপ্সা বা লোভ",
        "why": "Avarice means extreme greed, which is opposite to selfless giving."
      },
      "frugality": {
        "en": "the quality of being economical with money or resources",
        "bn": "মিতব্যয়িতা",
        "why": "Frugality means thriftiness, which relates to saving money rather than donating it."
      },
      "prudence": {
        "en": "the quality of being cautious or wise",
        "bn": "দূরদর্শিতা বা বুদ্ধিমত্তা",
        "why": "Prudence means cautious wisdom in management, not necessarily selfless benevolence."
      }
    }
  },
  {
    "id": "iba-syn-0020",
    "difficulty": "medium",
    "targetWord": "inane",
    "questionFormat": "replace_underlined",
    "prompt": "Which option can best replace \"inane\" in: \"The committee dismissed the consultant's inane remarks as a waste of billable hours during the restructuring audit.\"",
    "options": [
      "profound",
      "lucid",
      "incisive",
      "fatuous"
    ],
    "correctIndex": 3,
    "explanation": "\"Inane\" means silly, foolish, or lacking sense. \"Fatuous\" is a formal synonym meaning foolish or pointless.",
    "partOfSpeech": "adjective",
    "whyItFits": "It correctly expresses the senseless and absurd nature of the discarded remarks.",
    "optionMeta": {
      "profound": {
        "en": "very great or intense; showing deep insight",
        "bn": "গভীর বা প্রজ্ঞাময়",
        "why": "Profound means deeply insightful, which is the direct opposite of inane."
      },
      "fatuous": {
        "en": "silly and pointless; foolish",
        "bn": "অসার বা বোকাটে"
      },
      "incisive": {
        "en": "intelligently analytical and clear-thinking",
        "bn": "তীক্ষ্ণ বা বিচক্ষণ",
        "why": "Incisive means sharp and perceptive, contrasting directly with silly remarks."
      },
      "lucid": {
        "en": "expressed clearly; easy to understand",
        "bn": "স্পষ্ট বা সহজবোধ্য",
        "why": "Lucid refers to clarity of expression, whereas inane refers to lack of substance."
      }
    }
  },
  {
    "id": "iba-syn-0021",
    "difficulty": "medium",
    "targetWord": "audacious",
    "questionFormat": "replace_underlined",
    "prompt": "In the strategic plan review: \"The bank took an audacious step by acquiring a tech firm to revamp its digital banking platform.\", which word best replaces \"audacious\"?",
    "options": [
      "daring",
      "timid",
      "prudent",
      "cautious"
    ],
    "correctIndex": 0,
    "explanation": "\"Audacious\" means showing a willingness to take surprisingly bold risks. \"Daring\" is the most suitable synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "It captures the bold and adventurous business strategy described in the sentence.",
    "optionMeta": {
      "timid": {
        "en": "showing a lack of courage or confidence; easily frightened",
        "bn": "ভীতু বা দ্বিধাগ্রস্ত",
        "why": "Timid means lacking courage, which is the antonym of audacious."
      },
      "daring": {
        "en": "adventurous or boldly courageous",
        "bn": "সাহসী বা দুঃসাহসিক"
      },
      "prudent": {
        "en": "acting with or showing care and thought for the future",
        "bn": "দূরদর্শী বা সচেতন",
        "why": "Prudent means careful and risk-averse, opposite to high-risk bold action."
      },
      "cautious": {
        "en": "careful to avoid potential problems or dangers",
        "bn": "সতর্ক",
        "why": "Cautious implies restraint and risk aversion, contrary to bold risk-taking."
      }
    }
  },
  {
    "id": "iba-syn-0022",
    "difficulty": "medium",
    "targetWord": "futile",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"futile\" in: \"The central bank realized that intervention was futile without structural fiscal reforms.\"",
    "options": [
      "efficacious",
      "fruitless",
      "potent",
      "rewarding"
    ],
    "correctIndex": 1,
    "explanation": "\"Futile\" means incapable of producing any useful result; pointless. \"Fruitless\" is an exact synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "It highlights the complete lack of successful outcome or effect in the macroeconomic context.",
    "optionMeta": {
      "fruitless": {
        "en": "failing to achieve the desired results; unproductive or useless",
        "bn": "ব্যর্থ বা নিষ্ফল"
      },
      "efficacious": {
        "en": "successful in producing a desired or intended result; effective",
        "bn": "ফলপ্রসূ",
        "why": "Efficacious means effective, which is the direct opposite of futile."
      },
      "potent": {
        "en": "having great power, influence, or effect",
        "bn": "শক্তিশালী বা প্রভাবশালী",
        "why": "Potent means powerful and effective, contrasting with useless effort."
      },
      "rewarding": {
        "en": "providing satisfaction or financial gain",
        "bn": "পুরস্কারজনক বা সন্তোষজনক",
        "why": "Rewarding means producing positive outcomes, an antonym to pointless failure."
      }
    }
  },
  {
    "id": "iba-syn-0023",
    "difficulty": "medium",
    "targetWord": "accolade",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate newsletter: \"The CEO received the highest accolade from the trade association for leadership during the financial crisis.\", which option best replaces \"accolade\"?",
    "options": [
      "censure",
      "reprimand",
      "commendation",
      "indictment"
    ],
    "correctIndex": 2,
    "explanation": "\"Accolade\" means an award or privilege granted as a special honor or as an acknowledgment of merit. \"Commendation\" fits best.",
    "partOfSpeech": "noun",
    "whyItFits": "It provides a formal professional term for recognition and honor earned by leadership.",
    "optionMeta": {
      "censure": {
        "en": "the expression of formal disapproval",
        "bn": "তিরস্কার বা ভর্ৎসনা",
        "why": "Censure means harsh criticism or disapproval, which is opposite to an honor."
      },
      "commendation": {
        "en": "an award or praise given to someone for an achievement",
        "bn": "প্রশংসা বা সম্মাননা"
      },
      "reprimand": {
        "en": "a formal expression of disapproval",
        "bn": "কঠোর তিরস্কার",
        "why": "Reprimand is an official rebuke, contradicting the idea of receiving an award."
      },
      "indictment": {
        "en": "a formal charge or accusation of a serious crime",
        "bn": "অভিযোগ বা অভিযুক্তকরণ",
        "why": "Indictment refers to formal legal accusation, not praise or award."
      }
    }
  },
  {
    "id": "iba-syn-0024",
    "difficulty": "medium",
    "targetWord": "defiance",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"defiance\" in the audit note: \"The branch officer displayed explicit defiance by refusing to lock the vault as mandated.\"",
    "options": [
      "submissiveness",
      "allegiance",
      "deference",
      "rebellion"
    ],
    "correctIndex": 3,
    "explanation": "\"Defiance\" means open resistance or bold disobedience. \"Rebellion\" captures this spirit of deliberate refusal to comply.",
    "partOfSpeech": "noun",
    "whyItFits": "It accurately reflects open refusal to adhere to mandatory operational authority.",
    "optionMeta": {
      "submissiveness": {
        "en": "readiness to conform to the authority or will of others",
        "bn": "বশ্যতা বা অনুগত ভাব",
        "why": "Submissiveness means ready obedience, which is the antonym of defiance."
      },
      "rebellion": {
        "en": "open resistance to authority or control",
        "bn": "বিদ্রোহ বা অমান্যকরণ"
      },
      "deference": {
        "en": "polite submission and respect",
        "bn": "শ্রদ্ধাপূর্বক বশ্যতা",
        "why": "Deference means respectful submission, an exact opposite of defiance."
      },
      "allegiance": {
        "en": "loyalty or commitment to a superior or group",
        "bn": "আনুগত্য",
        "why": "Allegiance means loyalty, which contradicts open disobedience."
      }
    }
  },
  {
    "id": "iba-syn-0025",
    "difficulty": "hard",
    "targetWord": "surfeit",
    "questionFormat": "replace_underlined",
    "prompt": "In the economic policy memorandum: \"A surfeit of liquidity in the commercial banking sector forced the central bank to issue treasury bills to mop up excess funds.\", which word best replaces \"surfeit\"?",
    "options": [
      "glut",
      "dearth",
      "deficit",
      "paucity"
    ],
    "correctIndex": 0,
    "explanation": "\"Surfeit\" means an excessive amount of something. \"Glut\" is a precise financial term for an oversupply or excess.",
    "partOfSpeech": "noun",
    "whyItFits": "It functions as an exact macroeconomic term describing market oversupply.",
    "optionMeta": {
      "dearth": {
        "en": "a scarcity or lack of something",
        "bn": "ঘাটতি বা অভাব",
        "why": "Dearth means severe shortage, which is an antonym of surfeit."
      },
      "glut": {
        "en": "an excessively abundant supply of something",
        "bn": "প্রাচুর্য বা চাহিদার চেয়ে অতিরিক্ত জোগান"
      },
      "deficit": {
        "en": "the amount by which something is too small",
        "bn": "ঘাটতি",
        "why": "Deficit refers to a shortage or loss, opposing excess surplus."
      },
      "paucity": {
        "en": "the presence of something only in small or insufficient quantities",
        "bn": "স্বল্পতা",
        "why": "Paucity means smallness of quantity, contradicting an excess or surplus."
      }
    }
  },
  {
    "id": "iba-syn-0026",
    "difficulty": "hard",
    "targetWord": "refractory",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"refractory\" in: \"The board struggled to implement reforms across refractory branch offices that routinely ignored policy updates.\"",
    "options": [
      "pliant",
      "recalcitrant",
      "compliant",
      "docile"
    ],
    "correctIndex": 1,
    "explanation": "\"Refractory\" means stubborn, unmanageable, or resistant to authority. \"Recalcitrant\" is an exact high-level synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "It provides an advanced vocabulary match describing stubborn corporate non-compliance.",
    "optionMeta": {
      "recalcitrant": {
        "en": "having an obstinately uncooperative attitude toward authority",
        "bn": "একগুঁয়ে বা অবাধ্য"
      },
      "pliant": {
        "en": "easily influenced or bent; flexible",
        "bn": "নমনীয় বা সহজে পরিচালনাযোগ্য",
        "why": "Pliant means easily managed or flexible, which is antonymous to refractory."
      },
      "compliant": {
        "en": "inclined to agree with others or obey rules",
        "bn": "অনুবর্তী বা নিয়মমান্যকারী",
        "why": "Compliant means obediently following rules, opposite to stubborn resistance."
      },
      "docile": {
        "en": "ready to accept control or instruction; submissive",
        "bn": "সহজবশ্য বা শান্ত",
        "why": "Docile means easily managed and submissive, an antonym of stubborn resistance."
      }
    }
  },
  {
    "id": "iba-syn-0027",
    "difficulty": "hard",
    "targetWord": "minutiae",
    "questionFormat": "replace_underlined",
    "prompt": "In the forensic audit summary: \"The chief compliance officer became bogged down in the minutiae of daily ledger reconciliations instead of focusing on systemic risk.\", which option best replaces \"minutiae\"?",
    "options": [
      "essentials",
      "fundamentals",
      "trivia",
      "overview"
    ],
    "correctIndex": 2,
    "explanation": "\"Minutiae\" refers to small, precise, or trivial details. \"Trivia\" or small particulars matches this sense of non-essential fine points.",
    "partOfSpeech": "noun",
    "whyItFits": "It highlights obsessing over insignificant details rather than high-level priorities.",
    "optionMeta": {
      "essentials": {
        "en": "things that are absolutely necessary or important",
        "bn": "মৌলিক বা অপরিহার্য বিষয়সমূহ",
        "why": "Essentials refers to crucial main points, which is the antonym of small details."
      },
      "trivia": {
        "en": "unimportant matters or minor details",
        "bn": "ক্ষুদ্রাতিক্ষুদ্র বা তুচ্ছ খুঁটিনাটি"
      },
      "fundamentals": {
        "en": "central or primary principles",
        "bn": "মৌলিক মূলনীতিসমূহ",
        "why": "Fundamentals refers to core principles, not insignificant fine details."
      },
      "overview": {
        "en": "a general review or summary",
        "bn": "সারসংক্ষেপ বা সামগ্রিক দৃশ্য",
        "why": "Overview implies a high-level summary, whereas minutiae refers to deep fine details."
      }
    }
  },
  {
    "id": "iba-syn-0028",
    "difficulty": "easy",
    "targetWord": "plenteous",
    "questionFormat": "replace_underlined",
    "prompt": "In the sentence: \"The agricultural sector reported a plenteous harvest following the favorable monsoon rains.\", which option best replaces \"plenteous\" without altering the meaning?",
    "options": [
      "perishable",
      "meager",
      "uncertain",
      "abundant"
    ],
    "correctIndex": 3,
    "explanation": "'Plenteous' means existing in large amounts; plentiful. 'Abundant' is its direct synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Abundant' precisely matches 'plenteous' in the context of an agricultural yield.",
    "optionMeta": {
      "abundant": {
        "en": "Existing or available in large quantities; plentiful.",
        "bn": "প্রচুর বা প্রাচুর্যময়"
      },
      "meager": {
        "en": "Lacking in quantity or quality.",
        "bn": "নগণ্য বা অপর্যাপ্ত",
        "why": "This is an antonym, meaning insufficient or lacking in quantity."
      },
      "uncertain": {
        "en": "Not able to be relied on; not known or definite.",
        "bn": "অনিশ্চিত",
        "why": "This refers to unpredictability, not the volume or quantity of the yield."
      },
      "perishable": {
        "en": "Likely to decay or go bad quickly.",
        "bn": "পচনশীল",
        "why": "This describes the shelf-life of produce rather than its abundance."
      }
    }
  },
  {
    "id": "iba-syn-0029",
    "difficulty": "easy",
    "targetWord": "brochure",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"brochure\" in: \"The marketing division distributed a detailed brochure outlining the terms of the new SME deposit scheme.\"",
    "options": [
      "booklet",
      "ledger",
      "contract",
      "manifesto"
    ],
    "correctIndex": 0,
    "explanation": "A 'brochure' is a small book or magazine containing pictures and information about a product or service. 'Booklet' is the best functional equivalent.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Booklet' conveys the same meaning of an informational printed document used for promotional purposes.",
    "optionMeta": {
      "ledger": {
        "en": "A book or other collection of financial accounts.",
        "bn": "খতিয়ান বা হিসাবের বই",
        "why": "A ledger is an accounting book used for recording transaction balances."
      },
      "booklet": {
        "en": "A small, thin book with a paper cover, typically giving information.",
        "bn": "ছোট পুস্তিকা"
      },
      "contract": {
        "en": "A written or spoken agreement that is intended to be enforceable by law.",
        "bn": "চুক্তিপত্র",
        "why": "A contract is a legally binding agreement, not an informational leaflet."
      },
      "manifesto": {
        "en": "A public declaration of policy and aims.",
        "bn": "ইশতেহার",
        "why": "A manifesto is a formal declaration of intentions or political beliefs."
      }
    }
  },
  {
    "id": "iba-syn-0030",
    "difficulty": "easy",
    "targetWord": "intense",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"intense\" in the internal audit observation: \"The firm faced intense competition from digital financial service providers.\"?",
    "options": [
      "moderate",
      "fierce",
      "superficial",
      "sporadic"
    ],
    "correctIndex": 1,
    "explanation": "'Intense' means of extreme force, degree, or strength. 'Fierce' appropriately describes strong, intense market competition.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Fierce' accurately reflects the high degree of severity implicit in 'intense competition'.",
    "optionMeta": {
      "fierce": {
        "en": "Having or showing a heartfelt and powerful intensity; aggressive.",
        "bn": "তীব্র বা প্রচণ্ড"
      },
      "moderate": {
        "en": "Average in amount, intensity, degree, or quality.",
        "bn": "মধ্যম বা পরিমিত",
        "why": "This implies a low or medium level, which directly contradicts 'intense'."
      },
      "superficial": {
        "en": "Existing or occurring at or on the surface; shallow.",
        "bn": "ভাসা ভাসা বা বাহ্যিক",
        "why": "This means shallow or lacking depth, whereas 'intense' implies deep force."
      },
      "sporadic": {
        "en": "Occurring at irregular intervals or only in a few places.",
        "bn": "বিক্ষিপ্ত বা অনিয়মিত",
        "why": "This refers to irregular frequency rather than strength or degree."
      }
    }
  },
  {
    "id": "iba-syn-0031",
    "difficulty": "easy",
    "targetWord": "enrage",
    "questionFormat": "replace_underlined",
    "prompt": "In the memorandum: \"Unilateral cuts to employee allowances will certainly enrage the labor union leadership.\", which option best replaces \"enrage\"?",
    "options": [
      "reassure",
      "mollify",
      "infuriate",
      "bewilder"
    ],
    "correctIndex": 2,
    "explanation": "'Enrage' means to make extremely angry. 'Infuriate' is a direct synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "'Infuriate' captures the intense anger denoted by 'enrage' in a professional workplace dispute context.",
    "optionMeta": {
      "infuriate": {
        "en": "Make extremely angry and impatient.",
        "bn": "ক্ষুব্ধ বা ক্রুদ্ধ করা"
      },
      "mollify": {
        "en": "Appease the anger or anxiety of someone.",
        "bn": "শান্ত করা বা প্রশমিত করা",
        "why": "This is an antonym meaning to soothe or calm down."
      },
      "reassure": {
        "en": "Say or do something to remove the doubts and fears of someone.",
        "bn": "আশ্বস্ত করা",
        "why": "This means to restore confidence, which is opposite in emotional tone."
      },
      "bewilder": {
        "en": "Cause someone to become perplexed and confused.",
        "bn": "হতাশ বা বিভ্রান্ত করা",
        "why": "This means to puzzle or confuse rather than to make angry."
      }
    }
  },
  {
    "id": "iba-syn-0032",
    "difficulty": "easy",
    "targetWord": "pleasure",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"pleasure\" in: \"It gives the board great pleasure to announce a dividend payout for the fiscal year.\"",
    "options": [
      "indifference",
      "anxiety",
      "reluctance",
      "delight"
    ],
    "correctIndex": 3,
    "explanation": "'Pleasure' refers to a feeling of happy satisfaction and enjoyment. 'Delight' fits best in this formal expression of happiness.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Delight' is a direct synonym expressing happy satisfaction.",
    "optionMeta": {
      "delight": {
        "en": "Great pleasure or joy.",
        "bn": "আনন্দ বা সন্তোষ"
      },
      "anxiety": {
        "en": "A feeling of worry, nervousness, or unease.",
        "bn": "উদ্বেগ বা উৎকণ্ঠা",
        "why": "This represents stress or worry, which is opposite to satisfaction."
      },
      "reluctance": {
        "en": "Unwillingness or disinclination to do something.",
        "bn": "অনিচ্ছা বা দ্বিধা",
        "why": "This means hesitation or unwillingness to act."
      },
      "indifference": {
        "en": "Lack of interest, concern, or sympathy.",
        "bn": "উদাসীনতা",
        "why": "This signifies a complete lack of feeling or concern."
      }
    }
  },
  {
    "id": "iba-syn-0033",
    "difficulty": "medium",
    "targetWord": "clandestine",
    "questionFormat": "replace_underlined",
    "prompt": "In the forensic audit report: \"The investigation uncovered a clandestine transfer of offshore assets to an unregistered entity.\", which word best replaces \"clandestine\"?",
    "options": [
      "covert",
      "transparent",
      "legitimate",
      "conspicuous"
    ],
    "correctIndex": 0,
    "explanation": "'Clandestine' means kept secret or done secretively, especially because illicit. 'Covert' is a precise synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Covert' maintains the exact sense of secret, hidden financial transactions.",
    "optionMeta": {
      "covert": {
        "en": "Not openly acknowledged or displayed; secret.",
        "bn": "গুপ্ত বা গোপনীয়"
      },
      "transparent": {
        "en": "Easy to perceive or detect; open and honest.",
        "bn": "স্বচ্ছ বা সুস্পষ্ট",
        "why": "This is an antonym meaning completely open and clear."
      },
      "legitimate": {
        "en": "Conforming to the law or to rules.",
        "bn": "বৈধ বা আইনসম্মত",
        "why": "This refers to legal status rather than secrecy."
      },
      "conspicuous": {
        "en": "Attracting notice or attention; clearly visible.",
        "bn": "দৃষ্টিআকর্ষণকারী বা স্পষ্ট",
        "why": "This is an antonym meaning easily seen or noticeable."
      }
    }
  },
  {
    "id": "iba-syn-0034",
    "difficulty": "medium",
    "targetWord": "sanguine",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"sanguine\" in: \"Despite macroeconomic headwinds, the chief risk officer remained sanguine about the bank's loan recovery prospects.\"",
    "options": [
      "apprehensive",
      "optimistic",
      "skeptical",
      "cynical"
    ],
    "correctIndex": 1,
    "explanation": "'Sanguine' means optimistic or positive, especially in an apparently bad or difficult situation. 'Optimistic' is the appropriate synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Optimistic' accurately substitutes 'sanguine' when describing a hopeful outlook despite challenging conditions.",
    "optionMeta": {
      "optimistic": {
        "en": "Hopeful and confident about the future.",
        "bn": "আশাবাদী"
      },
      "apprehensive": {
        "en": "Anxious or fearful that something bad or unpleasant will happen.",
        "bn": "শঙ্কিত বা উদ্বিগ্ন",
        "why": "This is an antonym meaning worried or fearful about the future."
      },
      "skeptical": {
        "en": "Not easily convinced; having doubts or reservations.",
        "bn": "সন্দেহপ্রবণ",
        "why": "This implies doubt, which opposes a hopeful disposition."
      },
      "cynical": {
        "en": "Believing that people are motivated by self-interest; distrustful.",
        "bn": "নিরাশাবাদী বা মানবদ্বেষী",
        "why": "This describes a distrustful or negative view of motives."
      }
    }
  },
  {
    "id": "iba-syn-0035",
    "difficulty": "medium",
    "targetWord": "ardent",
    "questionFormat": "replace_underlined",
    "prompt": "Which option can best substitute for \"ardent\" in the financial circular: \"The governor remains an ardent supporter of cashless payment ecosystems.\"?",
    "options": [
      "apathetic",
      "tepid",
      "fervent",
      "casual"
    ],
    "correctIndex": 2,
    "explanation": "'Ardent' means enthusiastic or passionate. 'Fervent' is a close synonym conveying strong emotion or commitment.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Fervent' correctly captures the passionate advocacy described by 'ardent'.",
    "optionMeta": {
      "fervent": {
        "en": "Having or displaying a passionate intensity.",
        "bn": "প্রবল বা উৎসাহী"
      },
      "tepid": {
        "en": "Showing little enthusiasm.",
        "bn": "কুসুম কুসুম বা উৎসাহহীন",
        "why": "This means showing little enthusiasm or lukewarm interest."
      },
      "apathetic": {
        "en": "Showing or feeling no interest, enthusiasm, or concern.",
        "bn": "উদাসীন",
        "why": "This is an antonym denoting complete lack of feeling or passion."
      },
      "casual": {
        "en": "Relaxed and unconcerned; lacking deep commitment.",
        "bn": "সাধারণ বা অনিয়মিত",
        "why": "This implies an unconcerned or informal attitude without strong passion."
      }
    }
  },
  {
    "id": "iba-syn-0036",
    "difficulty": "medium",
    "targetWord": "redundant",
    "questionFormat": "replace_underlined",
    "prompt": "In the operations review: \"The implementation of automated compliance checks rendered several legacy auditing procedures redundant.\", which word best replaces \"redundant\"?",
    "options": [
      "pivotal",
      "indispensable",
      "imperative",
      "superfluous"
    ],
    "correctIndex": 3,
    "explanation": "'Redundant' means not or no longer needed or useful; superfluous. 'Superfluous' is its ideal synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Superfluous' conveys the exact meaning of extra or unneeded steps in a workflow.",
    "optionMeta": {
      "superfluous": {
        "en": "Unnecessary, especially through being more than enough.",
        "bn": "অনাবশ্যক বা অতিরিক্ত"
      },
      "indispensable": {
        "en": "Absolutely necessary.",
        "bn": "অপরিহার্য",
        "why": "This is an antonym meaning essential or mandatory."
      },
      "imperative": {
        "en": "Of vital importance; crucial.",
        "bn": "জরুরি বা আবশ্যিক",
        "why": "This means absolutely required or vital."
      },
      "pivotal": {
        "en": "Of crucial importance in relation to the development or success of something else.",
        "bn": "মূল বা কেন্দ্রীয়",
        "why": "This means central or crucial to success."
      }
    }
  },
  {
    "id": "iba-syn-0037",
    "difficulty": "medium",
    "targetWord": "burgeon",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"burgeon\" in: \"Analysts project that cross-border e-commerce payments will burgeon over the next decade.\"",
    "options": [
      "flourish",
      "dwindle",
      "stagnate",
      "fluctuate"
    ],
    "correctIndex": 0,
    "explanation": "'Burgeon' means to begin to grow or increase rapidly; flourish. 'Flourish' is the closest contextual synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "'Flourish' matches the idea of rapid growth and expanding volume.",
    "optionMeta": {
      "flourish": {
        "en": "Grow or develop in a healthy or vigorous way.",
        "bn": "সমৃদ্ধ হওয়া বা দ্রুত বৃদ্ধি পাওয়া"
      },
      "dwindle": {
        "en": "Diminish gradually in size, amount, or strength.",
        "bn": "হ্রাস পাওয়া বা কমে যাওয়া",
        "why": "This is an antonym meaning to shrink or decrease."
      },
      "stagnate": {
        "en": "Cease developing, growing, or progressing.",
        "bn": "স্থবির হওয়া",
        "why": "This means to stop growing or moving altogether."
      },
      "fluctuate": {
        "en": "Rise and fall irregularly in number or amount.",
        "bn": "উঠানামা করা",
        "why": "This means to shift up and down irregularly rather than grow."
      }
    }
  },
  {
    "id": "iba-syn-0038",
    "difficulty": "medium",
    "targetWord": "devious",
    "questionFormat": "replace_underlined",
    "prompt": "Which option best substitutes for \"devious\" in the risk warning: \"Regulators warned financial institutions against resorting to devious accounting practices to conceal non-performing loans.\"?",
    "options": [
      "scrupulous",
      "deceitful",
      "candid",
      "straightforward"
    ],
    "correctIndex": 1,
    "explanation": "'Devious' means showing a skillful use of underhanded tactics to achieve goals. 'Deceitful' is the correct equivalent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Deceitful' aligns with dishonest methods used to mask financial metrics.",
    "optionMeta": {
      "deceitful": {
        "en": "Guilty of or involving deceit; misleading others.",
        "bn": "প্রতারণাপূর্ণ বা শঠ"
      },
      "scrupulous": {
        "en": "Diligent, thorough, and extremely attentive to details; honest.",
        "bn": "নীতিবান বা সূক্ষ্ম বিচারসম্পন্ন",
        "why": "This refers to being moral and meticulous, an antonym of devious."
      },
      "candid": {
        "en": "Truthful and straightforward; frank.",
        "bn": "কপটতাহীন বা খোলাখুলি",
        "why": "This means open and honest, which directly opposes devious."
      },
      "straightforward": {
        "en": "Uncomplicated and easy to understand; honest.",
        "bn": "সহজ-সরল বা সরাসরি",
        "why": "This means direct and transparent without trickery."
      }
    }
  },
  {
    "id": "iba-syn-0039",
    "difficulty": "hard",
    "targetWord": "harbinger",
    "questionFormat": "replace_underlined",
    "prompt": "In the macroeconomic commentary: \"The persistent inversion of the yield curve was viewed by traders as a reliable harbinger of economic recession.\", which word best replaces \"harbinger\"?",
    "options": [
      "byproduct",
      "aftermath",
      "portent",
      "relic"
    ],
    "correctIndex": 2,
    "explanation": "A 'harbinger' is a person or thing that announces or signals the approach of another; a forerunner or omen. 'Portent' means a sign or warning that something momentous is likely to happen.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Portent' accurately captures the predictive sign or omen aspect inherent in 'harbinger'.",
    "optionMeta": {
      "portent": {
        "en": "A sign or warning that something, especially something momentous or calamitous, is likely to happen.",
        "bn": "পূর্বলক্ষণ বা পূর্বাভাস"
      },
      "aftermath": {
        "en": "The consequences or aftereffects of a significant unpleasant event.",
        "bn": "পরবর্তী ফল বা পরিণতি",
        "why": "This refers to the result following an event, not a prior sign."
      },
      "byproduct": {
        "en": "An incidental or secondary product made in the manufacture or synthesis of something else.",
        "bn": "উপজাত দ্রব্য বা পরোক্ষ ফল",
        "why": "This means a secondary consequence or item produced during a process."
      },
      "relic": {
        "en": "An object surviving from an earlier time, especially one of historical or sentimental interest.",
        "bn": "স্মারক বা ধ্বংসাবশেষ",
        "why": "This refers to a survivor or artifact from the past, not an indicator of the future."
      }
    }
  },
  {
    "id": "iba-syn-0040",
    "difficulty": "hard",
    "targetWord": "archaic",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"archaic\" in: \"The ministry urged state banks to overhaul their archaic paper-based clearing systems.\"",
    "options": [
      "expeditious",
      "cutting-edge",
      "contemporaneous",
      "antiquated"
    ],
    "correctIndex": 3,
    "explanation": "'Archaic' means very old or old-fashioned. 'Antiquated' is an exact synonym used to describe outdated processes or equipment.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Antiquated' accurately describes legacy systems that are obsolete.",
    "optionMeta": {
      "antiquated": {
        "en": "Old-fashioned or outdated.",
        "bn": "সেকেলে বা মান্ধাতার আমলের"
      },
      "cutting-edge": {
        "en": "Highly advanced; innovative.",
        "bn": "অত্যাধুনিক",
        "why": "This is an antonym meaning highly modern or advanced."
      },
      "contemporaneous": {
        "en": "Existing or occurring in the same period of time.",
        "bn": "সমসাময়িক",
        "why": "This means existing at the same time, not necessarily old."
      },
      "expeditious": {
        "en": "Done with speed and efficiency.",
        "bn": "ক্ষিপ্র বা দ্রুত",
        "why": "This refers to speed and efficiency rather than age."
      }
    }
  },
  {
    "id": "iba-syn-0041",
    "difficulty": "hard",
    "targetWord": "rubric",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"rubric\" in the governance policy: \"All commercial bank loan applications must be evaluated strictly under the newly established credit risk rubric.\"?",
    "options": [
      "guideline",
      "anomaly",
      "bottleneck",
      "discrepancy"
    ],
    "correctIndex": 0,
    "explanation": "A 'rubric' is a heading, category, or set of instructions/rules under which something is evaluated. 'Guideline' fits the context of evaluation standards.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Guideline' serves as a precise synonym for an authoritative set of instructions or framework used in evaluations.",
    "optionMeta": {
      "guideline": {
        "en": "A general rule, principle, or piece of advice.",
        "bn": "নির্দেশিকা বা নীতিমালা"
      },
      "anomaly": {
        "en": "Something that deviates from what is standard, normal, or expected.",
        "bn": "ব্যতিক্রম বা অসঙ্গতি",
        "why": "This means an irregularity or deviation from the norm."
      },
      "bottleneck": {
        "en": "A point of congestion or blockage in a system.",
        "bn": "বাধা বা প্রতিবন্ধকতা",
        "why": "This refers to an obstacle or point of congestion in a process."
      },
      "discrepancy": {
        "en": "A lack of compatibility or similarity between two or more facts.",
        "bn": "গরমিল বা অমিল",
        "why": "This means an inconsistency or mismatch between records."
      }
    }
  },
  {
    "id": "iba-syn-0042",
    "difficulty": "easy",
    "targetWord": "subsequent",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate restructuring plan: \"The initial merger failed, but \"subsequent\" talks led to a breakthrough.\", which option best replaces \"subsequent\" without altering the meaning?",
    "options": [
      "previous",
      "following",
      "hasty",
      "preliminary"
    ],
    "correctIndex": 1,
    "explanation": "Subsequent means coming after in time or order, which is synonymous with following.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The context requires a word that denotes an event happening later in time.",
    "optionMeta": {
      "following": {
        "en": "Coming after in time or order",
        "bn": "পরবর্তী"
      },
      "previous": {
        "en": "Existing or occurring before in time or order",
        "bn": "পূর্ববর্তী",
        "why": "This is an antonym, meaning coming before rather than after."
      },
      "hasty": {
        "en": "Done with excessive speed or urgency",
        "bn": "তাড়াহুড়ো করা",
        "why": "Hasty describes speed or recklessness, not temporal sequence."
      },
      "preliminary": {
        "en": "Denoting an action or event preceding or done in preparation for something fuller or more important",
        "bn": "প্রাথমিক",
        "why": "Preliminary means preparatory or prior, contrary to subsequent."
      }
    }
  },
  {
    "id": "iba-syn-0043",
    "difficulty": "easy",
    "targetWord": "amicable",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"amicable\" in: \"The trade dispute was resolved through amicable negotiations between the two nations.\"",
    "options": [
      "protracted",
      "belligerent",
      "friendly",
      "formal"
    ],
    "correctIndex": 2,
    "explanation": "Amicable describes relations characterized by friendliness and absence of discord.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Negotiations that resolve a trade dispute peacefully are friendly and cooperative.",
    "optionMeta": {
      "friendly": {
        "en": "Kind and pleasant",
        "bn": "বন্ধুভাবাপন্ন"
      },
      "belligerent": {
        "en": "Hostile and aggressive",
        "bn": "যুদ্ধংদেহী",
        "why": "Belligerent means hostile, which is the exact opposite of amicable."
      },
      "protracted": {
        "en": "Lasting for a long time or longer than expected",
        "bn": "দীর্ঘায়িত",
        "why": "Protracted refers to duration rather than the friendly nature of an interaction."
      },
      "formal": {
        "en": "Done in accordance with convention or etiquette",
        "bn": "প্রাতিষ্ঠানিক বা আনুষ্ঠানিক",
        "why": "Formal refers to procedure, whereas amicable describes the positive tone."
      }
    }
  },
  {
    "id": "iba-syn-0044",
    "difficulty": "easy",
    "targetWord": "plummet",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"plummet\" in the market report: \"Share prices began to plummet following the announcement of tighter regulatory controls.\"",
    "options": [
      "fluctuate",
      "soar",
      "stabilize",
      "plunge"
    ],
    "correctIndex": 3,
    "explanation": "Plummet means to fall or drop straight down at high speed, making plunge a direct synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "The context concerns a sharp downward movement in stock market prices.",
    "optionMeta": {
      "plunge": {
        "en": "Jump or dive quickly and with force",
        "bn": "দ্রুত পতন ঘটা"
      },
      "soar": {
        "en": "Fly or rise high in the air",
        "bn": "ঊর্ধ্বগামী হওয়া",
        "why": "Soar means to rise rapidly, which is an antonym to plummet."
      },
      "stabilize": {
        "en": "Make or become unlikely to change, fail, or decline",
        "bn": "স্থির হওয়া",
        "why": "Stabilize implies stopping a fall, whereas plummet describes the fall itself."
      },
      "fluctuate": {
        "en": "Rise and fall irregularly in number or amount",
        "bn": "উত্থান-পতন ঘটা",
        "why": "Fluctuate implies erratic movement in both directions, not a sharp drop."
      }
    }
  },
  {
    "id": "iba-syn-0045",
    "difficulty": "easy",
    "targetWord": "equitable",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate governance memo: \"The committee recommended a more equitable distribution of dividends among minority shareholders.\", which option best replaces \"equitable\"?",
    "options": [
      "fair",
      "unequal",
      "arbitrary",
      "generous"
    ],
    "correctIndex": 0,
    "explanation": "Equitable means fair and impartial, perfectly aligning with fair.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Dividend distribution policies strive to be just and balanced among stakeholders.",
    "optionMeta": {
      "fair": {
        "en": "Treating people equally without favoritism",
        "bn": "ন্যায়সঙ্গত"
      },
      "unequal": {
        "en": "Not equal in quantity, rank, or value",
        "bn": "অসমান",
        "why": "Unequal is an antonym of equitable in this financial context."
      },
      "arbitrary": {
        "en": "Based on random choice or personal whim",
        "bn": "ইচ্ছামাফিক",
        "why": "Arbitrary implies lack of reason or fairness, contrasting with equitable."
      },
      "generous": {
        "en": "Showing a readiness to give more of something",
        "bn": "উদার",
        "why": "Generous implies bounty beyond obligation rather than objective fairness."
      }
    }
  },
  {
    "id": "iba-syn-0046",
    "difficulty": "easy",
    "targetWord": "optimism",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"optimism\" in: \"Despite high inflation figures, business optimism remained resilient across the manufacturing sector.\"",
    "options": [
      "skepticism",
      "hopefulness",
      "apathy",
      "anxiety"
    ],
    "correctIndex": 1,
    "explanation": "Optimism refers to hopefulness and confidence about the future.",
    "partOfSpeech": "Noun",
    "whyItFits": "The sentence highlights positive confidence despite adverse macroeconomic data.",
    "optionMeta": {
      "hopefulness": {
        "en": "Feeling or inspiring optimism about a future event",
        "bn": "আশাবাদ"
      },
      "skepticism": {
        "en": "A cynical attitude of doubt",
        "bn": "সংশয়বাদ",
        "why": "Skepticism is the direct antonym of optimism."
      },
      "apathy": {
        "en": "Lack of interest, enthusiasm, or concern",
        "bn": "উদাসীনতা",
        "why": "Apathy denotes indifference rather than hopeful confidence."
      },
      "anxiety": {
        "en": "A feeling of worry, nervousness, or unease",
        "bn": "উদ্বেগ",
        "why": "Anxiety is a state of distress, which opposes confidence."
      }
    }
  },
  {
    "id": "iba-syn-0047",
    "difficulty": "medium",
    "targetWord": "empirical",
    "questionFormat": "replace_underlined",
    "prompt": "In the research methodology chapter: \"Economic models must be validated using empirical data rather than purely theoretical assumptions.\", which option best replaces \"empirical\"?",
    "options": [
      "speculative",
      "hypothetical",
      "observational",
      "abstract"
    ],
    "correctIndex": 2,
    "explanation": "Empirical means based on, concerned with, or verifiable by observation or experience rather than theory.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Scientific and economic validations rely on data gathered from observation and experiment.",
    "optionMeta": {
      "observational": {
        "en": "Relating to or based on observation",
        "bn": "পর্যবেক্ষণলব্ধ"
      },
      "hypothetical": {
        "en": "Based on a suggested idea or theory",
        "bn": "কাল্পনিক বা অনুমিত",
        "why": "Hypothetical is the opposite of empirical evidence."
      },
      "speculative": {
        "en": "Engaged in, expressing, or based on conjecture",
        "bn": "অনুমাননির্ভর",
        "why": "Speculative data lacks the rigorous verification associated with empirical proof."
      },
      "abstract": {
        "en": "Existing in thought or as an idea but not having a physical or concrete existence",
        "bn": "বিমূর্ত",
        "why": "Abstract refers to conceptual thinking rather than concrete observable data."
      }
    }
  },
  {
    "id": "iba-syn-0048",
    "difficulty": "medium",
    "targetWord": "chagrin",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"chagrin\" in: \"Much to the chagrin of the board directors, quarterly revenues fell short of projections.\"",
    "options": [
      "apathy",
      "delight",
      "indifference",
      "annoyance"
    ],
    "correctIndex": 3,
    "explanation": "Chagrin denotes distress or embarrassment at having failed or been humiliated.",
    "partOfSpeech": "Noun",
    "whyItFits": "Missing financial projections naturally causes annoyance and vexation for the board.",
    "optionMeta": {
      "annoyance": {
        "en": "The feeling or state of being annoyed",
        "bn": "বিরক্তি"
      },
      "delight": {
        "en": "Great pleasure",
        "bn": "আনন্দ",
        "why": "Delight is an antonym, as financial shortfalls do not bring pleasure."
      },
      "indifference": {
        "en": "Lack of interest, concern, or sympathy",
        "bn": "উদাসীনতা",
        "why": "Board members would not be indifferent to missed revenue targets."
      },
      "apathy": {
        "en": "Absence of passion, emotion, or excitement",
        "bn": "নিস্পৃহতা",
        "why": "Apathy implies a lack of emotional response incompatible with corporate governance."
      }
    }
  },
  {
    "id": "iba-syn-0049",
    "difficulty": "medium",
    "targetWord": "specious",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"specious\" in the audit report: \"The promoter presented specious arguments to justify the inflated asset valuations.\"",
    "options": [
      "misleading",
      "valid",
      "cogent",
      "rigorous"
    ],
    "correctIndex": 0,
    "explanation": "Specious means superficially plausible, but actually wrong, making misleading the ideal synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Arguments used to justify fake asset valuations are deceptively attractive yet fundamentally false.",
    "optionMeta": {
      "misleading": {
        "en": "Giving the wrong idea or impression",
        "bn": "ভ্রান্তিকর"
      },
      "valid": {
        "en": "Legally or officially acceptable; sound",
        "bn": "বৈধ বা সঠিক",
        "why": "Valid is an antonym; specious arguments lack genuine soundness."
      },
      "cogent": {
        "en": "Clear, logical, and convincing",
        "bn": "যুক্তিগ্রাহ্য",
        "why": "Cogent implies persuasive truth, whereas specious implies deceitful plausibility."
      },
      "rigorous": {
        "en": "Extremely thorough and careful",
        "bn": "কঠোর বা সূক্ষ্ম",
        "why": "Rigorous describes analytical depth, not deceptive argumentation."
      }
    }
  },
  {
    "id": "iba-syn-0050",
    "difficulty": "medium",
    "targetWord": "nuance",
    "questionFormat": "replace_underlined",
    "prompt": "In the central bank policy document: \"A skilled economist must appreciate every regulatory nuance before revising monetary guidelines.\", which option best replaces \"nuance\"?",
    "options": [
      "blunder",
      "subtlety",
      "oversight",
      "clarity"
    ],
    "correctIndex": 1,
    "explanation": "Nuance refers to a subtle difference in meaning, expression, or sound, synonymous with subtlety.",
    "partOfSpeech": "Noun",
    "whyItFits": "Regulatory frameworks contain fine shades of difference that require careful interpretation.",
    "optionMeta": {
      "subtlety": {
        "en": "The quality or state of being subtle",
        "bn": "সূক্ষ্মতা"
      },
      "blunder": {
        "en": "A careless mistake",
        "bn": "বড় ভুল",
        "why": "A blunder is an error, whereas nuance is a fine distinction."
      },
      "oversight": {
        "en": "An unintentional omission or mistake",
        "bn": "ত্রুটি বা অনিচ্ছাকৃত ভুল",
        "why": "Oversight implies a failure to notice something, not a fine detail."
      },
      "clarity": {
        "en": "The quality of transparency or distinctness",
        "bn": "স্পষ্টতা",
        "why": "Clarity is the state of being obvious, which contrasts with hidden nuances."
      }
    }
  },
  {
    "id": "iba-syn-0051",
    "difficulty": "medium",
    "targetWord": "farcical",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"farcical\" in: \"The handling of the bidding process descended into a farcical display of bureaucratic incompetence.\"",
    "options": [
      "solemn",
      "dignified",
      "absurd",
      "methodical"
    ],
    "correctIndex": 2,
    "explanation": "Farcical means of or resembling a farce, characterized by absurd or ridiculous events.",
    "partOfSpeech": "Adjective",
    "whyItFits": "A bidding process marred by extreme incompetence becomes ridiculous and absurd.",
    "optionMeta": {
      "absurd": {
        "en": "Wildly unreasonable, illogical, or inappropriate",
        "bn": "অযৌক্তিক বা হাস্যকর"
      },
      "dignified": {
        "en": "Having or showing a serious and calm manner",
        "bn": "মর্যাদাপূর্ণ",
        "why": "Dignified is an antonym describing respectful decorum."
      },
      "solemn": {
        "en": "Formal and dignified; serious",
        "bn": "গম্ভীর",
        "why": "Solemn implies gravity, whereas farcical implies ridiculous comedy."
      },
      "methodical": {
        "en": "Done according to a systematic or established form of procedure",
        "bn": "পদ্ধতিগত",
        "why": "Methodical denotes organized efficiency, the opposite of a chaotic farce."
      }
    }
  },
  {
    "id": "iba-syn-0052",
    "difficulty": "medium",
    "targetWord": "saccharine",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"saccharine\" in the literary review: \"The author's saccharine descriptions of rural village life detracted from the novel's realism.\"",
    "options": [
      "laconic",
      "austere",
      "harsh",
      "overly sweet"
    ],
    "correctIndex": 3,
    "explanation": "Saccharine means excessively sweet or sentimental, matching overly sweet.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Descriptions that are cloying and excessively sentimental undermine realistic prose.",
    "optionMeta": {
      "overly sweet": {
        "en": "Excessively sugary or sentimental in tone",
        "bn": "অতিরিক্ত মিষ্টি বা ভাবালু"
      },
      "austere": {
        "en": "Severe or strict in manner, attitude, or appearance",
        "bn": "কঠোর বা সাদামাটা",
        "why": "Austere means stark or unadorned, which is the opposite of saccharine."
      },
      "harsh": {
        "en": "Unpleasantly rough or jarring",
        "bn": "কঠোর",
        "why": "Harsh describes severe unpleasantness rather than cloying sentimentality."
      },
      "laconic": {
        "en": "Using very few words",
        "bn": "সংক্ষিপ্তভাষী",
        "why": "Laconic refers to brevity of speech, not emotional excess."
      }
    }
  },
  {
    "id": "iba-syn-0053",
    "difficulty": "hard",
    "targetWord": "vestige",
    "questionFormat": "replace_underlined",
    "prompt": "In the historical analysis of the institution: \"The investigation revealed not a single vestige of the original accounting records from 1990.\", which option best replaces \"vestige\"?",
    "options": [
      "trace",
      "abundance",
      "mountain",
      "bulk"
    ],
    "correctIndex": 0,
    "explanation": "Vestige means a trace of something that is disappearing or no longer exists, synonymous with trace.",
    "partOfSpeech": "Noun",
    "whyItFits": "The sentence emphasizes that even a small remaining sign or footprint of the old records is missing.",
    "optionMeta": {
      "trace": {
        "en": "A mark, object, or other indication of the existence or passing of something",
        "bn": "চিহ্ন বা অবশেষ"
      },
      "abundance": {
        "en": "A very large quantity of something",
        "bn": "প্রাচুর্য",
        "why": "Abundance means a large quantity, which is the opposite of a vestige."
      },
      "mountain": {
        "en": "A large natural elevation of the earth's surface",
        "bn": "পাহাড়",
        "why": "Mountain is a literal geographic term unsuitable for abstract remnants."
      },
      "bulk": {
        "en": "The mass or magnitude of something large",
        "bn": "বৃহৎ অংশ",
        "why": "Bulk refers to the major part or mass, whereas vestige refers to a minute remnant."
      }
    }
  },
  {
    "id": "iba-syn-0054",
    "difficulty": "hard",
    "targetWord": "odium",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"odium\" in: \"The corrupt banking executive faced widespread odium following the collapse of the lending institution.\"",
    "options": [
      "adulation",
      "reproach",
      "acclamation",
      "veneration"
    ],
    "correctIndex": 1,
    "explanation": "Odium means general or widespread hatred or disgust incurred by a person's actions, akin to reproach or condemnation.",
    "partOfSpeech": "Noun",
    "whyItFits": "Public disgrace and severe condemnation are directed at individuals responsible for corporate scandals.",
    "optionMeta": {
      "reproach": {
        "en": "The expression of disapproval or disappointment",
        "bn": "তিরস্কার বা নিন্দা"
      },
      "adulation": {
        "en": "Excessive admiration or praise",
        "bn": "অত্যধিক প্রশংসা",
        "why": "Adulation is the polar opposite of odium."
      },
      "acclamation": {
        "en": "Strong and enthusiastic approval or praise",
        "bn": "উচ্ছ্বসিত প্রশংসা",
        "why": "Acclamation represents public praise rather than public hatred."
      },
      "veneration": {
        "en": "Great respect; reverence",
        "bn": "শ্রদ্ধা বা ভক্তি",
        "why": "Veneration is deep reverence, contradicting the disgrace implied by odium."
      }
    }
  },
  {
    "id": "iba-syn-0055",
    "difficulty": "hard",
    "targetWord": "obscure",
    "questionFormat": "replace_underlined",
    "prompt": "In the legal brief: \"The attorney cited an obscure precedent tucked away in nineteenth-century maritime law.\", which option best replaces \"obscure\"?",
    "options": [
      "notorious",
      "prominent",
      "little-known",
      "manifest"
    ],
    "correctIndex": 2,
    "explanation": "Obscure means not discovered or known about; uncertain, making little-known an exact synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Legal arguments sometimes rely on obscure, hidden cases that few lawyers recognize.",
    "optionMeta": {
      "little-known": {
        "en": "Not widely known or recognized",
        "bn": "অপরিচিত বা কম পরিচিত"
      },
      "prominent": {
        "en": "Important; famous",
        "bn": "বিশিষ্ট",
        "why": "Prominent means well-known, which is an antonym to obscure."
      },
      "notorious": {
        "en": "Famous or well known, typically for some bad quality or deed",
        "bn": "কুখ্যাত",
        "why": "Notorious implies scandalous fame, not hidden obscurity."
      },
      "manifest": {
        "en": "Clear or obvious to the eye or mind",
        "bn": "সুস্পষ্ট",
        "why": "Manifest means plain and evident, contrasting with obscure."
      }
    }
  },
  {
    "id": "iba-syn-0056",
    "difficulty": "easy",
    "targetWord": "false",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate financial statement review: \"The board discovered several \"false\" declarations in the asset report.\", which option best replaces \"false\" without altering the meaning?",
    "options": [
      "valid",
      "accurate",
      "genuine",
      "spurious"
    ],
    "correctIndex": 3,
    "explanation": "False means not true or fake. Spurious matches this meaning of being deceptive or not genuine.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Spurious accurately replaces false in context denoting deceitful or unauthentic entries.",
    "optionMeta": {
      "spurious": {
        "en": "not being what it purports to be; false or fake",
        "bn": "নকল বা জাল"
      },
      "accurate": {
        "en": "correct in all details; exact",
        "bn": "সঠিক",
        "why": "Accurate is an antonym of false, meaning correct and precise."
      },
      "genuine": {
        "en": "truly what something is said to be; authentic",
        "bn": "আসল বা খাঁটি",
        "why": "Genuine is an antonym, meaning authentic rather than false."
      },
      "valid": {
        "en": "logically or legally sound",
        "bn": "বৈধ",
        "why": "Valid means well-grounded or correct, which opposes false."
      }
    }
  },
  {
    "id": "iba-syn-0057",
    "difficulty": "easy",
    "targetWord": "close",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"close\" in: \"The central bank maintained a \"close\" watch on the fluctuating exchange rates.\"",
    "options": [
      "vigilant",
      "distant",
      "remote",
      "detached"
    ],
    "correctIndex": 0,
    "explanation": "Here 'close' means careful, attentive, and thorough, which is synonymous with vigilant.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Vigilant captures the exact attentive quality implied by close monitoring.",
    "optionMeta": {
      "vigilant": {
        "en": "keeping careful watch for possible danger or difficulties",
        "bn": "সজাগ বা সতর্ক"
      },
      "distant": {
        "en": "far away in space or time",
        "bn": "দূরবর্তী",
        "why": "Distant refers to physical or emotional separation, not attentive observation."
      },
      "remote": {
        "en": "situated far from the main centre",
        "bn": "বিচ্ছিন্ন বা দূরবর্তী",
        "why": "Remote indicates lack of proximity or connection, contrary to close oversight."
      },
      "detached": {
        "en": "aloof and objective; unconnected",
        "bn": "বিচ্ছিন্ন বা নিরপেক্ষ",
        "why": "Detached implies indifference rather than the careful attention of a close watch."
      }
    }
  },
  {
    "id": "iba-syn-0058",
    "difficulty": "easy",
    "targetWord": "document",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"document\" in the legal memo: \"The attorney presented a vital \"document\" supporting the copyright claim.\"?",
    "options": [
      "speech",
      "instrument",
      "rumor",
      "thought"
    ],
    "correctIndex": 1,
    "explanation": "A document in a legal context is a formal written instrument or deed.",
    "partOfSpeech": "Noun",
    "whyItFits": "Instrument serves as a formal legal synonym for a written document.",
    "optionMeta": {
      "instrument": {
        "en": "a formal legal document such as a contract or deed",
        "bn": "আইনি দলিল বা দলিলপত্র"
      },
      "speech": {
        "en": "a formal address delivered to an audience",
        "bn": "বক্তৃতা",
        "why": "Speech is spoken communication, whereas a document is written."
      },
      "rumor": {
        "en": "a currently circulating story or report of uncertain truth",
        "bn": "গুজব",
        "why": "A rumor lacks the formal written verification characteristic of a legal document."
      },
      "thought": {
        "en": "an idea or opinion produced by thinking",
        "bn": "চিন্তাভাবনা",
        "why": "Thought is an intangible mental concept, not a tangible written record."
      }
    }
  },
  {
    "id": "iba-syn-0059",
    "difficulty": "easy",
    "targetWord": "vogue",
    "questionFormat": "replace_underlined",
    "prompt": "In the fashion industry report: \"Sustainable textiles are currently the \"vogue\" among top European designers.\", which option best replaces \"vogue\" without altering the meaning?",
    "options": [
      "archacism",
      "obsolescence",
      "fashion",
      "stagnation"
    ],
    "correctIndex": 2,
    "explanation": "Vogue means the prevailing fashion or popular trend at a particular time.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fashion is the direct synonym for vogue in trends.",
    "optionMeta": {
      "fashion": {
        "en": "a popular trend, especially in styles of dress or behavior",
        "bn": "ফ্যাশন বা জনপ্রিয় ধারা"
      },
      "obsolescence": {
        "en": "the state of being outdated or no longer produced",
        "bn": "প্রচলনহীনতা",
        "why": "Obsolescence means going out of style, which is the opposite of vogue."
      },
      "archacism": {
        "en": "a thing that is very old or old-fashioned",
        "bn": "পুরাতনপন্থী বা অপ্রচলিত শব্দ",
        "why": "Archaism denotes something obsolete, unlike current popular vogue."
      },
      "stagnation": {
        "en": "lack of activity, growth, or development",
        "bn": "স্থবিরতা",
        "why": "Stagnation refers to immobility and lack of progress, not style trends."
      }
    }
  },
  {
    "id": "iba-syn-0060",
    "difficulty": "easy",
    "targetWord": "revive",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"revive\" in: \"The government introduced subsidies to \"revive\" the struggling agricultural sector.\"",
    "options": [
      "abolishes",
      "dismantles",
      "destroys",
      "resuscitates"
    ],
    "correctIndex": 3,
    "explanation": "Revive means to bring back to life or reinvigorate, matching resuscitate.",
    "partOfSpeech": "Verb",
    "whyItFits": "Resuscitates means to restore to life or vigor, perfectly fitting economic recovery.",
    "optionMeta": {
      "resuscitates": {
        "en": "revives someone or something from unconsciousness or apparent death",
        "bn": "পুনরুজ্জীবিত করা"
      },
      "dismantles": {
        "en": "take apart piece by piece",
        "bn": "ভেঙে ফেলা",
        "why": "Dismantles means taking apart, which is the opposite of reviving."
      },
      "destroys": {
        "en": "put an end to the existence of something by damaging or ruining it",
        "bn": "ধ্বংস করা",
        "why": "Destroys is an antonym meaning to ruin completely."
      },
      "abolishes": {
        "en": "formally put an end to a system, practice, or institution",
        "bn": "বাতিল করা",
        "why": "Abolishes means ending an institution, not bringing it back to health."
      }
    }
  },
  {
    "id": "iba-syn-0061",
    "difficulty": "medium",
    "targetWord": "converge",
    "questionFormat": "replace_underlined",
    "prompt": "In the urban planning seminar: \"Representatives from all regional branches are expected to \"converge\" at the headquarters for the annual budget summit.\", which option best replaces \"converge\" without altering the meaning?",
    "options": [
      "assemble",
      "disperse",
      "scatter",
      "separate"
    ],
    "correctIndex": 0,
    "explanation": "Converge means to come from different directions and meet at a single point, synonymous with assemble.",
    "partOfSpeech": "Verb",
    "whyItFits": "Assemble captures the movement of gathering together at one central location.",
    "optionMeta": {
      "assemble": {
        "en": "gather together in one place for a common purpose",
        "bn": "একত্রিত হওয়া"
      },
      "disperse": {
        "en": "distribute or spread over a wide area",
        "bn": "ছড়িয়ে পড়া",
        "why": "Disperse is an antonym meaning to scatter or move apart."
      },
      "scatter": {
        "en": "throw in various random directions",
        "bn": "ছত্রভঙ্গ করা",
        "why": "Scatter means to spread out in different directions, opposite of meeting at a point."
      },
      "separate": {
        "en": "cause to move or be apart",
        "bn": "পৃথক করা",
        "why": "Separate means moving away from each other, contradicting convergence."
      }
    }
  },
  {
    "id": "iba-syn-0062",
    "difficulty": "medium",
    "targetWord": "rigorous",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"rigorous\" in: \"The central bank applies \"rigorous\" stress tests to commercial lenders.\"",
    "options": [
      "lax",
      "stringent",
      "superficial",
      "cursory"
    ],
    "correctIndex": 1,
    "explanation": "Rigorous means extremely thorough, strict, and demanding, matching stringent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Stringent denotes strict and exacting requirements, perfectly matching rigorous testing.",
    "optionMeta": {
      "stringent": {
        "en": "strict, precise, and exacting",
        "bn": "কঠোর বা নিখুঁত"
      },
      "lax": {
        "en": "not sufficiently strict, severe, or careful",
        "bn": "শিথিল বা অমনোযোগী",
        "why": "Lax is an antonym meaning careless or overly lenient."
      },
      "superficial": {
        "en": "existing or occurring at or on the surface; not thorough",
        "bn": "উপরিতল সংক্রান্ত বা অগভীর",
        "why": "Superficial implies a lack of depth, contradicting rigorous examination."
      },
      "cursory": {
        "en": "hasty and therefore not thorough or detailed",
        "bn": "ভাসমান বা তড়িঘড়ি করা",
        "why": "Cursory means brief and hurried, opposite of rigorous depth."
      }
    }
  },
  {
    "id": "iba-syn-0063",
    "difficulty": "medium",
    "targetWord": "impetuous",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"impetuous\" in the risk assessment report: \"His \"impetuous\" investment strategy resulted in massive portfolio losses.\"?",
    "options": [
      "cautious",
      "prudent",
      "rash",
      "deliberate"
    ],
    "correctIndex": 2,
    "explanation": "Impetuous describes acting or done quickly and without thought or care, synonymous with rash.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Rash accurately describes hasty decision-making devoid of proper calculation.",
    "optionMeta": {
      "rash": {
        "en": "displaying or done with a lack of careful consideration of the possible consequences",
        "bn": "বিবেচনাহীন বা হঠকারী"
      },
      "prudent": {
        "en": "acting with or showing care and thought for the future",
        "bn": "বিচক্ষণ",
        "why": "Prudent is an antonym meaning wise and careful about choices."
      },
      "cautious": {
        "en": "careful to avoid potential problems or dangers",
        "bn": "সতর্ক",
        "why": "Cautious implies careful forethought, opposing impetuous behavior."
      },
      "deliberate": {
        "en": "done consciously and intentionally",
        "bn": "সুপরিকল্পিত",
        "why": "Deliberate implies careful planning, contrary to impetuous impulse."
      }
    }
  },
  {
    "id": "iba-syn-0064",
    "difficulty": "medium",
    "targetWord": "euphoric",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"euphoric\" in: \"Following the unexpected quarterly profit surge, traders were in a \"euphoric\" state.\"",
    "options": [
      "morose",
      "despondent",
      "melancholy",
      "ecstatic"
    ],
    "correctIndex": 3,
    "explanation": "Euphoric means feeling intense excitement and happiness, matching ecstatic.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Ecstatic denotes overwhelming happiness and delight, capturing high market optimism.",
    "optionMeta": {
      "ecstatic": {
        "en": "feeling or expressing overwhelming happiness or joyful excitement",
        "bn": "অত্যন্ত আনন্দিত বা উল্লসিত"
      },
      "despondent": {
        "en": "in low spirits from loss of hope or courage",
        "bn": "হাদাহত বা হতাশ",
        "why": "Despondent is an antonym meaning extremely depressed and hopeless."
      },
      "melancholy": {
        "en": "a feeling of pensive sadness, typically with no obvious cause",
        "bn": "বিষাদগ্রস্ত",
        "why": "Melancholy implies gloomy sadness, which is opposite to euphoric joy."
      },
      "morose": {
        "en": "sullen and ill-tempered",
        "bn": "মরুস্বভাব বা খিটখিটে",
        "why": "Morose means sullen and gloomy, contradicting an upbeat euphoric mood."
      }
    }
  },
  {
    "id": "iba-syn-0065",
    "difficulty": "medium",
    "targetWord": "deprecate",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"deprecate\" in the policy memo: \"The committee chairman did not hesitate to \"deprecate\" the flawed regulatory framework.\"?",
    "options": [
      "condemn",
      "endorse",
      "applaud",
      "sanction"
    ],
    "correctIndex": 0,
    "explanation": "Deprecate means to express earnest disapproval of something, synonymous with condemn.",
    "partOfSpeech": "Verb",
    "whyItFits": "Condemn captures the critical stance and severe disapproval expressed toward a bad policy.",
    "optionMeta": {
      "condemn": {
        "en": "express complete disapproval of, typically in public; censure",
        "bn": "নিন্দা করা"
      },
      "endorse": {
        "en": "declare one's public approval or support of",
        "bn": "সমর্থন করা",
        "why": "Endorse is an antonym meaning to give public support or approval."
      },
      "applaud": {
        "en": "show approval or praise loudly",
        "bn": "প্রশংসা করা",
        "why": "Applaud means to praise, which is the exact opposite of deprecating."
      },
      "sanction": {
        "en": "give official permission or approval for an action",
        "bn": "অনুমোদন দেওয়া",
        "why": "Sanction means official approval or authorization, contradicting criticism."
      }
    }
  },
  {
    "id": "iba-syn-0066",
    "difficulty": "hard",
    "targetWord": "tortuous",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate restructuring report: \"The legal team had to navigate a \"tortuous\" path through multiple tax loopholes.\", which option best replaces \"tortuous\" without altering the meaning?",
    "options": [
      "straightforward",
      "convoluted",
      "direct",
      "linear"
    ],
    "correctIndex": 1,
    "explanation": "Tortuous means full of twists and turns or excessively complex, matching convoluted.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Convoluted denotes extreme complexity and winding twists, matching tortuous paths.",
    "optionMeta": {
      "convoluted": {
        "en": "extremely complex and difficult to follow",
        "bn": "জটিল বা প্যাঁচালো"
      },
      "straightforward": {
        "en": "uncomplicated and easy to do or understand",
        "bn": "সোজা বা সহজবোধ্য",
        "why": "Straightforward is an antonym meaning simple and direct."
      },
      "direct": {
        "en": "extending or moving from one place to another without changing direction",
        "bn": "সরাসরি",
        "why": "Direct implies an unswerving path, opposing the twists of a tortuous route."
      },
      "linear": {
        "en": "arranged in or extending along a straight or nearly straight line",
        "bn": "রৈখিক",
        "why": "Linear means progressing in a straight line, unlike tortuous complexity."
      }
    }
  },
  {
    "id": "iba-syn-0067",
    "difficulty": "hard",
    "targetWord": "rancor",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"rancor\" in: \"Despite the bitter takeover battle, the executives parted ways without any lingering \"rancor\".\"",
    "options": [
      "goodwill",
      "amity",
      "malice",
      "harmony"
    ],
    "correctIndex": 2,
    "explanation": "Rancor means bitterness or resentfulness, which is synonymous with malice.",
    "partOfSpeech": "Noun",
    "whyItFits": "Malice denotes deep-seated spite and ill will, matching rancor.",
    "optionMeta": {
      "malice": {
        "en": "the intention or desire to do evil; ill will",
        "bn": "বিদ্বেষ বা দুর্জ্জয় রাগ"
      },
      "amity": {
        "en": "a friendly relationship",
        "bn": "সদ্ভাব বা বন্ধুত্ব",
        "why": "Amity is an antonym meaning peaceful friendship and harmony."
      },
      "goodwill": {
        "en": "friendly, helpful, or cooperative feelings or attitude",
        "bn": "সদিচ্ছা",
        "why": "Goodwill represents positive relations, directly opposing rancorous bitterness."
      },
      "harmony": {
        "en": "the state of being in agreement or concord",
        "bn": "সৈকত বা মিল",
        "why": "Harmony implies peace and agreement, countering rancor."
      }
    }
  },
  {
    "id": "iba-syn-0068",
    "difficulty": "hard",
    "targetWord": "panegyric",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"panegyric\" in the literary critique: \"The retiring CEO was honored with a glowing \"panegyric\" detailing his decades of service.\"?",
    "options": [
      "polemic",
      "diatribe",
      "invective",
      "tribute"
    ],
    "correctIndex": 3,
    "explanation": "A panegyric is a speech or piece of writing that praises someone or something highly, synonymous with a tribute.",
    "partOfSpeech": "Noun",
    "whyItFits": "Tribute denotes an expression of gratitude, respect, or admiration fitting a laudatory speech.",
    "optionMeta": {
      "tribute": {
        "en": "an act, statement, or gift that is intended to show gratitude, respect, or admiration",
        "bn": "শ্রদ্ধাঞ্জলি বা প্রশংসা"
      },
      "diatribe": {
        "en": "a forceful and bitter verbal attack against someone or something",
        "bn": "তীক্ষ্ণ সমালোচনা বা আক্রমণাত্মক ভাষণ",
        "why": "Diatribe is an antonym meaning a bitter verbal attack, not praise."
      },
      "invective": {
        "en": "insulting, abusive, or highly critical language",
        "bn": "গালমন্দ বা তীব্র কটূক্তি",
        "why": "Invective refers to harsh abusive language, completely opposite to a panegyric."
      },
      "polemic": {
        "en": "a strong verbal or written attack on someone or something",
        "bn": "বিতর্কিত বা আক্রমণাত্মক রচনা",
        "why": "Polemic is an aggressive argument or attack, contrasting with praise."
      }
    }
  },
  {
    "id": "iba-syn-0069",
    "difficulty": "easy",
    "targetWord": "mysterious",
    "questionFormat": "replace_underlined",
    "prompt": "In the central bank audit report: \"The sudden capital outflow from the regional branch remained a \"mysterious\" phenomenon to the investigators.\", which option best replaces the targeted word without altering the meaning?",
    "options": [
      "enigmatic",
      "lucid",
      "transparent",
      "apparent"
    ],
    "correctIndex": 0,
    "explanation": "Enigmatic means difficult to interpret or mysterious, which directly mirrors the contextual meaning of mysterious.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Enigmatic acts as a precise synonym for mysterious, maintaining the exact sense of inexplicable obscurity.",
    "optionMeta": {
      "enigmatic": {
        "en": "difficult to interpret or mysterious",
        "bn": "রহস্যময়"
      },
      "lucid": {
        "en": "expressed clearly; easy to understand",
        "bn": "সুস্পষ্ট",
        "why": "Lucid means clear and easy to understand, which is the exact opposite of mysterious."
      },
      "transparent": {
        "en": "easy to perceive or detect",
        "bn": "স্বচ্ছ",
        "why": "Transparent implies openness and clarity, failing to capture any element of mystery."
      },
      "apparent": {
        "en": "clearly visible or understood",
        "bn": "দৃশ্যমান",
        "why": "Apparent means obvious or evident, contradicting the hidden nature of a mysterious event."
      }
    }
  },
  {
    "id": "iba-syn-0070",
    "difficulty": "easy",
    "targetWord": "reiterate",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"reiterate\" in: \"The managing director had to \"reiterate\" the monetary policy guidelines during the annual stakeholders meeting.\"",
    "options": [
      "retract",
      "restate",
      "conceal",
      "suppress"
    ],
    "correctIndex": 1,
    "explanation": "Reiterate means to say something again or a number of times for emphasis, making restate the exact synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Restate captures the iterative repetition implied by reiterate in professional communication.",
    "optionMeta": {
      "restate": {
        "en": "state again or differently",
        "bn": "পুনঃবক্তব্য পেশ করা"
      },
      "retract": {
        "en": "draw back or take back something said",
        "bn": "প্রত্যাহার করা",
        "why": "Retract means to withdraw a statement, which is the exact opposite of repeating or reiterating it."
      },
      "conceal": {
        "en": "keep from sight or secret",
        "bn": "লুকানো",
        "why": "Conceal means to hide information, whereas reiterate means to bring it forward again."
      },
      "suppress": {
        "en": "forcibly put an end to",
        "bn": "দমন করা",
        "why": "Suppress means to hold back or stifle, entirely missing the communicative aspect of reiteration."
      }
    }
  },
  {
    "id": "iba-syn-0071",
    "difficulty": "easy",
    "targetWord": "applaud",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"applaud\" in the corporate press release: \"The board of directors chose to \"applaud\" the exceptional compliance record achieved by the branch.\"",
    "options": [
      "condemn",
      "criticize",
      "commend",
      "rebuke"
    ],
    "correctIndex": 2,
    "explanation": "Applaud means to show approval or praise, and commend shares this exact laudatory connotation.",
    "partOfSpeech": "Verb",
    "whyItFits": "Commend serves as a formal synonym for applaud in professional evaluations.",
    "optionMeta": {
      "commend": {
        "en": "praise formally or officially",
        "bn": "প্রশংসা করা"
      },
      "criticize": {
        "en": "indicate the faults of someone or something",
        "bn": "সমালোচনা করা",
        "why": "Criticize denotes disapproval, which runs contrary to the celebratory tone of applauding."
      },
      "condemn": {
        "en": "express complete disapproval of",
        "bn": "নিন্দা করা",
        "why": "Condemn represents severe censure, the polar opposite of offering applause or praise."
      },
      "rebuke": {
        "en": "express sharp disapproval or criticism",
        "bn": "তিরস্কার করা",
        "why": "Rebuke implies reprimanding someone, which conflicts with praising or applauding their work."
      }
    }
  },
  {
    "id": "iba-syn-0072",
    "difficulty": "easy",
    "targetWord": "survive",
    "questionFormat": "replace_underlined",
    "prompt": "In the economic resilience report: \"Many local enterprises managed to \"survive\" the severe liquidity crunch through prudent cost management.\", select the best substitute.",
    "options": [
      "collapse",
      "perish",
      "succumb",
      "endure"
    ],
    "correctIndex": 3,
    "explanation": "Survive means to continue to live or exist despite hardship, matching the meaning of endure.",
    "partOfSpeech": "Verb",
    "whyItFits": "Endure captures the sustained persistence through adversity implied by survive.",
    "optionMeta": {
      "endure": {
        "en": "remain in existence; last",
        "bn": "টিকে থাকা"
      },
      "perish": {
        "en": "die; suffer complete ruin",
        "bn": "ধ্বংস হওয়া",
        "why": "Perish means to be destroyed or die, representing the exact opposite of surviving."
      },
      "succumb": {
        "en": "fail to resist pressure or temptation",
        "bn": "নতি স্বীকার করা",
        "why": "Succumb means to yield to destructive forces rather than overcoming or surviving them."
      },
      "collapse": {
        "en": "fall down or in; give way",
        "bn": "ভেঙে পড়া",
        "why": "Collapse indicates structural or systemic failure, contradicting the concept of survival."
      }
    }
  },
  {
    "id": "iba-syn-0073",
    "difficulty": "easy",
    "targetWord": "auspicious",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"auspicious\" in: \"The commercial bank made an \"auspicious\" debut in the Dhaka stock market with record subscription rates.\"",
    "options": [
      "propitious",
      "ominous",
      "bleak",
      "sinister"
    ],
    "correctIndex": 0,
    "explanation": "Auspicious means conducive to success or favorable, which is synonymous with propitious.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Propitious provides the exact high-register synonym for favorable and promising beginnings.",
    "optionMeta": {
      "propitious": {
        "en": "giving or indicating a good chance of success",
        "bn": "শুভ"
      },
      "ominous": {
        "en": "giving the worrying impression that something bad is going to happen",
        "bn": "অশুভ",
        "why": "Ominous signifies foreboding danger, directly opposing the positive tone of auspicious."
      },
      "bleak": {
        "en": "holding little or no hope for the future",
        "bn": "নিরাশাজনক",
        "why": "Bleak denotes gloom and hopelessness, failing to align with a successful market debut."
      },
      "sinister": {
        "en": "giving the impression that something harmful or evil is happening",
        "bn": "অকল্যাণকর",
        "why": "Sinister implies malevolence, which is completely out of place in financial success contexts."
      }
    }
  },
  {
    "id": "iba-syn-0074",
    "difficulty": "medium",
    "targetWord": "insatiable",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"insatiable\" in the market analysis: \"The conglomerate demonstrated an \"insatiable\" appetite for acquiring smaller tech firms across South Asia.\"",
    "options": [
      "fastidious",
      "unquenchable",
      "satiated",
      "moderate"
    ],
    "correctIndex": 1,
    "explanation": "Insatiable means impossible to satisfy, which directly aligns with unquenchable.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Unquenchable accurately captures an endless, unappeasable drive or desire.",
    "optionMeta": {
      "unquenchable": {
        "en": "not able to be satisfied",
        "bn": "তৃপ্ত করা যায় না এমন"
      },
      "fastidious": {
        "en": "very attentive to and concerned about accuracy and detail",
        "bn": "অত্যন্ত খুঁতখুঁতে",
        "why": "Fastidious means excessively particular or neat, not having anything to do with limitless greed."
      },
      "satiated": {
        "en": "satisfied to the full",
        "bn": "তৃপ্ত",
        "why": "Satiated means fully satisfied, which is the direct semantic antonym of insatiable."
      },
      "moderate": {
        "en": "average in amount, intensity, quality, or degree",
        "bn": "মিতাচারী",
        "why": "Moderate indicates restraint, whereas insatiable describes extreme, boundless appetite."
      }
    }
  },
  {
    "id": "iba-syn-0075",
    "difficulty": "medium",
    "targetWord": "tenacious",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"tenacious\" in: \"The investigative journalist maintained a \"tenacious\" pursuit of the embezzlement scandal despite threats.\"",
    "options": [
      "yielding",
      "vacillating",
      "resolute",
      "fleeting"
    ],
    "correctIndex": 2,
    "explanation": "Tenacious means tending to keep a firm hold of something or persistent, making resolute an ideal synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Resolute conveys unwavering determination and firmness matching a tenacious pursuit.",
    "optionMeta": {
      "resolute": {
        "en": "admirably purposeful, determined, and unwavering",
        "bn": "দৃঢ়প্রতিজ্ঞ"
      },
      "vacillating": {
        "en": "wavering between different opinions or actions; indecisive",
        "bn": "দ্বিধান্বিত",
        "why": "Vacillating implies hesitation and instability, opposing the firm persistence of tenacity."
      },
      "yielding": {
        "en": "giving way under pressure",
        "bn": "নমনীয়",
        "why": "Yielding means giving up or giving in, which contradicts the stubborn persistence of tenacious people."
      },
      "fleeting": {
        "en": "lasting for a very short time",
        "bn": "ক্ষণস্থায়ী",
        "why": "Fleeting refers to brief duration, failing to capture the long-term endurance of a tenacious effort."
      }
    }
  },
  {
    "id": "iba-syn-0076",
    "difficulty": "medium",
    "targetWord": "superficial",
    "questionFormat": "replace_underlined",
    "prompt": "In the administrative review: \"The committee dismissed the report as \"superficial\" because it failed to examine the deep structural flaws in the department.\"",
    "options": [
      "comprehensive",
      "profound",
      "thorough",
      "cursory"
    ],
    "correctIndex": 3,
    "explanation": "Superficial means existing or occurring at or on the surface or lacking depth, matching cursory.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Cursory describes a hasty and therefore superficial review lacking deep analysis.",
    "optionMeta": {
      "cursory": {
        "en": "hasty and therefore not thorough or detailed",
        "bn": "ভাসমান বা অগভীর"
      },
      "profound": {
        "en": "very great or intense; deep",
        "bn": "গভীর",
        "why": "Profound implies deep intellectual depth, which is the polar opposite of superficial."
      },
      "thorough": {
        "en": "performed with great care and completeness",
        "bn": "সম্পূর্ণ ও নিখুঁত",
        "why": "Thorough means exhaustive and detailed, contradicting the shallow nature of a superficial assessment."
      },
      "comprehensive": {
        "en": "complete; including all or nearly all elements or aspects",
        "bn": "সার্বিক",
        "why": "Comprehensive implies an all-inclusive scope, whereas superficial implies incompleteness and lack of depth."
      }
    }
  },
  {
    "id": "iba-syn-0077",
    "difficulty": "medium",
    "targetWord": "insinuate",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"insinuate\" in the diplomatic dispatch: \"The envoy tried to \"insinuate\" that the neighboring state was funding cross-border smuggling.\"",
    "options": [
      "imply",
      "declare",
      "proclaim",
      "assert"
    ],
    "correctIndex": 0,
    "explanation": "Insinuate means to suggest or hint something bad indirectly, making imply the closest contextual match.",
    "partOfSpeech": "Verb",
    "whyItFits": "Imply captures the indirect communication style characteristic of insinuation.",
    "optionMeta": {
      "imply": {
        "en": "strongly suggest the truth or existence of something not expressly stated",
        "bn": "ইঙ্গিতে প্রকাশ করা"
      },
      "declare": {
        "en": "announces publicly or officially",
        "bn": "ঘোষণা করা",
        "why": "Declare means stating something overtly and officially, unlike insinuating indirectly."
      },
      "proclaim": {
        "en": "announce officially or publicly",
        "bn": "উচ্চস্বরে ঘোষণা করা",
        "why": "Proclaim implies open, public announcement, which opposes the subtle nature of insinuation."
      },
      "assert": {
        "en": "state a fact or belief confidently and forcefully",
        "bn": "দৃঢ়ভাবে দাবি করা",
        "why": "Assert denotes forceful and direct declaration, contradicting the covert hinting of insinuation."
      }
    }
  },
  {
    "id": "iba-syn-0079",
    "difficulty": "hard",
    "targetWord": "demagogue",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"demagogue\" in: \"The political analyst warned that the populist leader risked sliding from a charismatic figure into a dangerous \"demagogue\".\"",
    "options": [
      "diplomat",
      "statesman",
      "rabble-rouser",
      "intellectual"
    ],
    "correctIndex": 2,
    "explanation": "A demagogue is a political leader who seeks support by appealing to the desires and prejudices of ordinary people rather than using rational argument; a rabble-rouser is the exact equivalent.",
    "partOfSpeech": "Noun",
    "whyItFits": "Rabble-rouser denotes a disruptive populist agitator matching the pejorative sense of demagogue.",
    "optionMeta": {
      "rabble-rouser": {
        "en": "a person who stirs up the public, typically with inflammatory speeches",
        "bn": "জনতার প্ররোচমাকারী"
      },
      "statesman": {
        "en": "a skilled, experienced, and respected political leader",
        "bn": "খ্যাতিমান রাষ্ট্রনায়ক",
        "why": "Statesman refers to a wise, respected political figure, representing the positive antonym of demagogue."
      },
      "diplomat": {
        "en": "an official representing a country abroad",
        "bn": "কূটনৈতিক",
        "why": "Diplomat refers to a tactful negotiator, which lacks the manipulative agitation of a demagogue."
      },
      "intellectual": {
        "en": "an intellectual person; someone possessing highly developed critical faculties",
        "bn": "বুদ্ধিজীবী",
        "why": "Intellectual pertains to scholarly pursuits, distinct from emotional public crowd manipulation."
      }
    }
  },
  {
    "id": "iba-syn-0080",
    "difficulty": "hard",
    "targetWord": "oblivion",
    "questionFormat": "replace_underlined",
    "prompt": "In the historical retrospective: \"Many pioneering industrial enterprises of the colonial era sank into complete \"oblivion\" following independence.\", select the best substitute.",
    "options": [
      "celebrity",
      "notoriety",
      "prominence",
      "obscurity"
    ],
    "correctIndex": 3,
    "explanation": "Oblivion means the state of being unconscious or unaware of what is happening around one, or more commonly, the state of being forgotten, making obscurity the exact synonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Obscurity denotes the state of being unknown or forgotten, matching sinking into oblivion.",
    "optionMeta": {
      "obscurity": {
        "en": "the state of being unknown, inconspicuous, or unimportant",
        "bn": "অস্পষ্টতা বা অজ্ঞাতকুলশীলতা"
      },
      "notoriety": {
        "en": "the state of being famous or well known for some bad quality or deed",
        "bn": "কুখ্যাত",
        "why": "Notoriety implies being famous for negative reasons, whereas oblivion means being forgotten entirely."
      },
      "prominence": {
        "en": "the state of being important or famous",
        "bn": "বিশিষ্টতা",
        "why": "Prominence means standing out with high fame, directly opposing the forgotten state of oblivion."
      },
      "celebrity": {
        "en": "the state of being well known",
        "bn": "খ্যাতি",
        "why": "Celebrity denotes fame and public acclaim, which contradicts being lost in oblivion."
      }
    }
  },
  {
    "id": "iba-syn-0081",
    "difficulty": "easy",
    "targetWord": "increment",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"increment\" in: \"The junior analyst received a modest salary increment after completing her first year.\"",
    "options": [
      "addition",
      "reduction",
      "penalty",
      "schedule"
    ],
    "correctIndex": 0,
    "explanation": "Increment means a small increase or addition, making 'addition' the correct synonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Increment refers to a regular or small increase in size, value, or amount.",
    "optionMeta": {
      "addition": {
        "en": "an extra thing or amount added",
        "bn": "বৃদ্ধি বা সংযোজন"
      },
      "reduction": {
        "en": "the action or fact of making something smaller",
        "bn": "হ্রাস বা কমানো",
        "why": "Reduction is an antonym, meaning a decrease rather than an increase."
      },
      "penalty": {
        "en": "a punishment imposed for breaking a law",
        "bn": "শাস্তি বা জরিমানা",
        "why": "Penalty refers to punishment, which is unrelated to a salary increase."
      },
      "schedule": {
        "en": "a plan for carrying out a process",
        "bn": "সময়সূচি",
        "why": "Schedule refers to a timeline, not an increase or increment."
      }
    }
  },
  {
    "id": "iba-syn-0082",
    "difficulty": "easy",
    "targetWord": "meager",
    "questionFormat": "replace_underlined",
    "prompt": "In the annual financial disclosure: \"The startup survived on a [meager] budget during its initial operational phase.\", which option best replaces \"meager\" without altering the meaning?",
    "options": [
      "generous",
      "scanty",
      "lavish",
      "ample"
    ],
    "correctIndex": 1,
    "explanation": "Meager means lacking in quantity or quality, for which 'scanty' is a direct synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Meager describes a very small or inadequate amount.",
    "optionMeta": {
      "scanty": {
        "en": "small or insufficient in quantity or amount",
        "bn": "অপ্রতুল বা সামান্য"
      },
      "generous": {
        "en": "showing kindness or larger than usual",
        "bn": "উদার বা পর্যাপ্ত",
        "why": "Generous means plentiful or giving freely, which is the opposite of meager."
      },
      "lavish": {
        "en": "sumptuously rich, elaborate, or copious",
        "bn": "অঢেল বা বিলাসবহুল",
        "why": "Lavish denotes abundance and extravagance, contradicting meager."
      },
      "ample": {
        "en": "enough or more than enough; plentiful",
        "bn": "পর্যাপ্ত",
        "why": "Ample means more than enough, serving as an antonym to meager."
      }
    }
  },
  {
    "id": "iba-syn-0083",
    "difficulty": "easy",
    "targetWord": "curtail",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"curtail\" in the administrative directive: \"Management decided to curtail operational hours to manage soaring utility bills.\"",
    "options": [
      "prolong",
      "expand",
      "reduce",
      "magnify"
    ],
    "correctIndex": 2,
    "explanation": "Curtail means to restrict or reduce in quantity, making 'reduce' the closest synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Curtail implies cutting something short or limiting its scope.",
    "optionMeta": {
      "reduce": {
        "en": "make smaller or less in amount",
        "bn": "কমানো বা হ্রাস করা"
      },
      "expand": {
        "en": "become or make larger or more extensive",
        "bn": "প্রসারিত করা",
        "why": "Expand means to make larger, which is the exact opposite of curtail."
      },
      "prolong": {
        "en": "extend the duration of something",
        "bn": "দীর্ঘায়িত করা",
        "why": "Prolong means to lengthen in time, whereas curtail cuts things short."
      },
      "magnify": {
        "en": "make something appear larger than it is",
        "bn": "বর্ধিত করা",
        "why": "Magnify means to enlarge or intensify, not to cut down."
      }
    }
  },
  {
    "id": "iba-syn-0084",
    "difficulty": "easy",
    "targetWord": "optimist",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"optimist\" in: \"As a lifelong optimist, the founder believed the market would recover by next quarter.\"",
    "options": [
      "skeptic",
      "pessimist",
      "cynic",
      "idealist"
    ],
    "correctIndex": 3,
    "explanation": "An optimist is a hopeful person who looks at the favorable side, similar to an idealist in context.",
    "partOfSpeech": "Noun",
    "whyItFits": "Optimist signifies a disposition focused on positive outcomes.",
    "optionMeta": {
      "idealist": {
        "en": "someone guided by ideals rather than practical considerations",
        "bn": "আদর্শবাদী"
      },
      "pessimist": {
        "en": "a person who tends to see the worst aspect of things",
        "bn": "নিরাশাবাদী",
        "why": "Pessimist is the direct antonym of optimist."
      },
      "cynic": {
        "en": "a person who believes that people are motivated purely by self-interest",
        "bn": "সিনিক বা কুৎসিত সমালোচক",
        "why": "A cynic distrusts human sincerity, differing from a hopeful optimist."
      },
      "skeptic": {
        "en": "a person inclined to question or doubt accepted opinions",
        "bn": "সংশয়বাদী",
        "why": "A skeptic questions claims rather than maintaining inherent hopefulness."
      }
    }
  },
  {
    "id": "iba-syn-0085",
    "difficulty": "easy",
    "targetWord": "colossal",
    "questionFormat": "replace_underlined",
    "prompt": "In the infrastructure project review: \"The engineering firm faced | a [colossal] challenge when the foundation cracked.\", which option best replaces \"colossal\"?",
    "options": [
      "massive",
      "minuscule",
      "trivial",
      "slight"
    ],
    "correctIndex": 0,
    "explanation": "Colossal means extremely large or monumental, matching 'massive'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Colossal emphasizes extraordinary scale or size.",
    "optionMeta": {
      "massive": {
        "en": "large and heavy or solid",
        "bn": "বিশাল বা ভারী"
      },
      "minuscule": {
        "en": "extremely small or tiny",
        "bn": "অণুবীক্ষণিক বা অতি ক্ষুদ্র",
        "why": "Minuscule means very small, which is an antonym of colossal."
      },
      "trivial": {
        "en": "of little value or importance",
        "bn": "তুচ্ছ",
        "why": "Trivial means unimportant, whereas colossal denotes great significance or scale."
      },
      "slight": {
        "en": "small in degree, amount, or size",
        "bn": "সামান্য",
        "why": "Slight implies minimal scale, opposite to colossal."
      }
    }
  },
  {
    "id": "iba-syn-0086",
    "difficulty": "medium",
    "targetWord": "adept",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"adept\" in: \"The chief risk officer was particularly adept at identifying financial anomalies before they escalated.\"",
    "options": [
      "inept",
      "proficient",
      "awkward",
      "novice"
    ],
    "correctIndex": 1,
    "explanation": "Adept means very skilled or proficient at something.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Adept highlights high-level competence and skill.",
    "optionMeta": {
      "proficient": {
        "en": "competent or skilled in doing or using something",
        "bn": "দক্ষ বা পারদর্শী"
      },
      "inept": {
        "en": "having or showing no skill; clumsy",
        "bn": "অদক্ষ",
        "why": "Inept is an antonym meaning lacking skill."
      },
      "awkward": {
        "en": "causing or feeling uneasy embarrassment",
        "bn": "বিশ্রী বা আনাড়ি",
        "why": "Awkward describes lack of grace or social ease, not professional skill."
      },
      "novice": {
        "en": "a person new to or inexperienced in a field or situation",
        "bn": "নবীন বা শিক্ষানবিস",
        "why": "Novice refers to a beginner, whereas adept denotes mastery."
      }
    }
  },
  {
    "id": "iba-syn-0087",
    "difficulty": "medium",
    "targetWord": "untenable",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate restructuring report: \"The legal team argued that the current contract structure was untenable given the regulatory shifts.\", which option best replaces \"untenable\"?",
    "options": [
      "sustainable",
      "viable",
      "indefensible",
      "secure"
    ],
    "correctIndex": 2,
    "explanation": "Untenable means unable to be maintained or defended against attack or objection, matching 'indefensible'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Untenable describes a position or argument that cannot be supported logically.",
    "optionMeta": {
      "indefensible": {
        "en": "not justifiable by argument",
        "bn": "অমর্যাদাকর বা অযৌক্তিক"
      },
      "viable": {
        "en": "capable of working successfully; feasible",
        "bn": "কার্যক্ষম বা বাস্তবসম্মত",
        "why": "Viable means capable of succeeding, which contrasts with untenable."
      },
      "sustainable": {
        "en": "able to be maintained at a certain rate or level",
        "bn": "টেকসই",
        "why": "Sustainable means able to continue, whereas untenable cannot be sustained."
      },
      "secure": {
        "en": "fixed or fastened securely; protected",
        "bn": "নিরাপদ",
        "why": "Secure implies safety and stability, opposite to untenable."
      }
    }
  },
  {
    "id": "iba-syn-0088",
    "difficulty": "medium",
    "targetWord": "homogeneous",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"homogeneous\" in the demographic analysis: \"The consumer base in that rural district was surprisingly homogeneous.\"",
    "options": [
      "varied",
      "diverse",
      "heterogeneous",
      "uniform"
    ],
    "correctIndex": 3,
    "explanation": "Homogeneous means of the same kind or uniform throughout.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Homogeneous denotes a lack of internal variety or difference.",
    "optionMeta": {
      "uniform": {
        "en": "remaining the same in all cases and at all times",
        "bn": "একজাতীয় বা সুষম"
      },
      "diverse": {
        "en": "showing a great deal of variety",
        "bn": "বৈচিত্র্যময়",
        "why": "Diverse means showing variety, which is the opposite of homogeneous."
      },
      "heterogeneous": {
        "en": "diverse in character or content",
        "bn": "মিশ্র বা ভিন্নজাতীয়",
        "why": "Heterogeneous is the direct antonym of homogeneous."
      },
      "varied": {
        "en": "incorporating a number of different types or elements",
        "bn": "বিভিন্নতাযুক্ত",
        "why": "Varied implies diversity, contradicting uniform composition."
      }
    }
  },
  {
    "id": "iba-syn-0089",
    "difficulty": "medium",
    "targetWord": "articulate",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"articulate\" in: \"The newly appointed CEO gave an articulate presentation on the firm's expansion strategy.\"",
    "options": [
      "eloquent",
      "incoherent",
      "mumbling",
      "vague"
    ],
    "correctIndex": 0,
    "explanation": "Articulate means having or showing the ability to speak fluently and coherently, matching 'eloquent'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Articulate describes clear, effective expression.",
    "optionMeta": {
      "eloquent": {
        "en": "fluent or persuasive in speaking or writing",
        "bn": "বাগ্মী বা সুন্দরভাবে ব্যক্ত"
      },
      "incoherent": {
        "en": "expressed in an incomprehensible or confusing way",
        "bn": "অসংলগ্ন",
        "why": "Incoherent means unclear or disordered, opposite to articulate."
      },
      "mumbling": {
        "en": "saying something indistinctly and quietly",
        "bn": "অস্পষ্টভাবে কথা বলা",
        "why": "Mumbling refers to poor vocal delivery, not clear articulation."
      },
      "vague": {
        "en": "of uncertain, indefinite, or unclear character",
        "bn": "অস্পষ্ট",
        "why": "Vague implies lack of clarity, contradicting precise articulation."
      }
    }
  },
  {
    "id": "iba-syn-0090",
    "difficulty": "medium",
    "targetWord": "surrogate",
    "questionFormat": "replace_underlined",
    "prompt": "In the administrative inquiry: \"The board appointed a surrogate to oversee operations during the director's sabbatical.\"",
    "options": [
      "predecessor",
      "substitute",
      "originator",
      "pioneer"
    ],
    "correctIndex": 1,
    "explanation": "A surrogate acts as a substitute or proxy for another person.",
    "partOfSpeech": "Noun",
    "whyItFits": "Surrogate means a person appointed to represent or act for another.",
    "optionMeta": {
      "substitute": {
        "en": "a person or thing acting or serving in place of another",
        "bn": "বিকল্প বা প্রতিনিধি"
      },
      "predecessor": {
        "en": "a person who held a job or office before the current holder",
        "bn": "পূর্বসূরি",
        "why": "Predecessor refers to someone who came before, not a current replacement."
      },
      "originator": {
        "en": "a person who creates or initiates something",
        "bn": "উদ্ভাবক",
        "why": "Originator is the creator, whereas a surrogate acts on behalf of someone else."
      },
      "pioneer": {
        "en": "a person who is first to explore or settle an area",
        "bn": "পথিকৃৎ",
        "why": "Pioneer denotes an early innovator, not a proxy or replacement."
      }
    }
  },
  {
    "id": "iba-syn-0091",
    "difficulty": "medium",
    "targetWord": "apologetic",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"apologetic\" in the customer service review: \"The branch manager was duly apologetic | regarding the banking software outage.\"",
    "options": [
      "defiant",
      "unrepentant",
      "contrite",
      "arrogant"
    ],
    "correctIndex": 2,
    "explanation": "Apologetic means showing regret or remorse, for which 'contrite' is a precise synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Apologetic implies acknowledging fault and expressing regret.",
    "optionMeta": {
      "contrite": {
        "en": "feeling or expressing remorse or penitence",
        "bn": "অনুতপ্ত"
      },
      "unrepentant": {
        "en": "showing no shame or regret about one's actions",
        "bn": "অনুতপ্তহীন",
        "why": "Unrepentant means showing no remorse, making it an antonym."
      },
      "defiant": {
        "en": "showing open resistance or bold disobedience",
        "bn": "বিদ্রোহী বা অবাধ্য",
        "why": "Defiant implies resistance, contradicting an apologetic attitude."
      },
      "arrogant": {
        "en": "having or revealing an exaggerated sense of one's own importance",
        "bn": "অহংকারী",
        "why": "Arrogant shows hubris, opposite to humble or apologetic behavior."
      }
    }
  },
  {
    "id": "iba-syn-0092",
    "difficulty": "hard",
    "targetWord": "infinitesimal",
    "questionFormat": "replace_underlined",
    "prompt": "In the econometric risk model: \"The probability of total default was calculated to be infinitesimal.\"",
    "options": [
      "substantial",
      "immense",
      "appreciable",
      "minute"
    ],
    "correctIndex": 3,
    "explanation": "Infinitesimal means extremely small, exactly matching 'minute' in statistical context.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Infinitesimal describes a quantity so small as to be almost unmeasurable.",
    "optionMeta": {
      "minute": {
        "en": "extremely small or tiny",
        "bn": "অত্যন্ত ক্ষুদ্র"
      },
      "immense": {
        "en": "vast or huge in scale or degree",
        "bn": "বিশাল",
        "why": "Immense means extremely large, which is an antonym of infinitesimal."
      },
      "appreciable": {
        "en": "large enough to be noticed or measured",
        "bn": "উল্লেখযোগ্য পরিমাণে",
        "why": "Appreciable denotes a noticeable amount, contradicting infinitesimal."
      },
      "substantial": {
        "en": "of considerable importance, size, or worth",
        "bn": "যথেষ্ট বা বড়সড়",
        "why": "Substantial means large or solid, opposite to infinitesimal."
      }
    }
  },
  {
    "id": "iba-syn-0093",
    "difficulty": "hard",
    "targetWord": "conjure",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"conjure\" in: \"The marketing campaign aimed to conjure feelings of nostalgia among retired customers.\"",
    "options": [
      "evoke",
      "suppress",
      "banish",
      "quell"
    ],
    "correctIndex": 0,
    "explanation": "Conjure means to call upon or bring to mind, for which 'evoke' is the direct synonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Conjure in a figurative sense means to summon or bring forth memories or feelings.",
    "optionMeta": {
      "evoke": {
        "en": "bring or recall to the conscious mind",
        "bn": "জাগিয়ে তোলা বা স্মরণ করানো"
      },
      "suppress": {
        "en": "forcibly put an end to",
        "bn": "দমন করা",
        "why": "Suppress means to hold back, which is the opposite of conjuring up feelings."
      },
      "banish": {
        "en": "send someone away from a country or place as an official punishment",
        "bn": "নির্বাসিত করা",
        "why": "Banish means to expel, contradicting the act of summoning or invoking."
      },
      "quell": {
        "en": "put an end to a rebellion or other disorder",
        "bn": "প্রশমিত করা",
        "why": "Quell means to suppress or calm, not to bring forth or evoke."
      }
    }
  },
  {
    "id": "iba-syn-0094",
    "difficulty": "hard",
    "targetWord": "charade",
    "questionFormat": "replace_underlined",
    "prompt": "In the diplomatic cable review: \"The peace talks were dismissed by international observers as a mere charade.\"",
    "options": [
      "reality",
      "farce",
      "authenticity",
      "veracity"
    ],
    "correctIndex": 1,
    "explanation": "A charade is an absurd pretence intended to create a pleasant or respectable appearance, making 'farce' the closest synonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Charade implies a false show or mockery of a genuine process.",
    "optionMeta": {
      "farce": {
        "en": "an absurd event or a mockery",
        "bn": "প্রতারণামূলক প্রহসন"
      },
      "reality": {
        "en": "the state of things as they actually exist",
        "bn": "বাস্তবতা",
        "why": "Reality is the factual truth, whereas a charade is a deceptive show."
      },
      "authenticity": {
        "en": "the quality of being authentic or genuine",
        "bn": "প্রামাণিকতা",
        "why": "Authenticity denotes truth and genuineness, contradicting charade."
      },
      "veracity": {
        "en": "conformity to facts; accuracy",
        "bn": "সত্যবাদিতা",
        "why": "Veracity means truthfulness, the exact opposite of a charade."
      }
    }
  },
  {
    "id": "iba-syn-0095",
    "difficulty": "easy",
    "targetWord": "comical",
    "questionFormat": "replace_underlined",
    "prompt": "In the annual office magazine review: \"The HR manager found the cartoon strip deeply [comical] despite its satirical tone.\", which option best replaces \"comical\" without altering the meaning?",
    "options": [
      "tragic",
      "serious",
      "hilarious",
      "mundane"
    ],
    "correctIndex": 2,
    "explanation": "\"Comical\" means causing laughter or amusing, making \"hilarious\" the closest synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "The context demands an adjective meaning funny or amusing.",
    "optionMeta": {
      "hilarious": {
        "en": "Extremely funny or amusing",
        "bn": "অত্যন্ত হাস্যকর বা মজার"
      },
      "serious": {
        "en": "Solemn or grave",
        "bn": "গুরুত্বপূর্ণ বা গম্ভীর",
        "why": "Serious is an antonym, denoting a lack of humor or levity."
      },
      "tragic": {
        "en": "Causing extreme distress or sorrow",
        "bn": "দুঃখজনক বা মর্মান্তিক",
        "why": "Tragic relates to sorrow or disaster rather than humor."
      },
      "mundane": {
        "en": "Lacking interest or excitement",
        "bn": "ঘরোয়া বা একঘেয়ে",
        "why": "Mundane means dull or ordinary, not specifically funny."
      }
    }
  },
  {
    "id": "iba-syn-0096",
    "difficulty": "easy",
    "targetWord": "tedious",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"tedious\" in: \"The junior clerks complained about the [tedious] nature of manual ledger reconciliation.\"",
    "options": [
      "ingenious",
      "thrilling",
      "lucrative",
      "monotonous"
    ],
    "correctIndex": 3,
    "explanation": "\"Tedious\" means tiresome because of length or dullness, perfectly matched by \"monotonous\".",
    "partOfSpeech": "adjective",
    "whyItFits": "The sentence describes a boring, repetitive task.",
    "optionMeta": {
      "monotonous": {
        "en": "Dull, tedious, and repetitious",
        "bn": "একঘেয়ে বা বৈচিত্র্যহীন"
      },
      "thrilling": {
        "en": "Causing excitement and pleasure",
        "bn": "রোমাঞ্চকর বা উত্তেজনাকর",
        "why": "Thrilling is an antonym meaning exciting and engaging."
      },
      "lucrative": {
        "en": "Producing a great deal of profit",
        "bn": "লাভজনক বা অর্থকরী",
        "why": "Lucrative refers to financial gain, unrelated to task fatigue."
      },
      "ingenious": {
        "en": "Clever, original, and inventive",
        "bn": "প্রতিভাবান বা চতুর",
        "why": "Ingenious denotes brilliance, contrary to boring labor."
      }
    }
  },
  {
    "id": "iba-syn-0097",
    "difficulty": "easy",
    "targetWord": "despot",
    "questionFormat": "replace_underlined",
    "prompt": "In the historical political analysis: \"The ruthless [despot] was overthrown by a coalition of trade unionists and students.\", which option best replaces \"despot\" without altering the meaning?",
    "options": [
      "tyrant",
      "democrat",
      "diplomat",
      "pioneer"
    ],
    "correctIndex": 0,
    "explanation": "\"Despot\" refers to a ruler with absolute power, typically exercising it cruelly, matching \"tyrant\".",
    "partOfSpeech": "noun",
    "whyItFits": "The context requires a noun denoting an oppressive, absolute ruler.",
    "optionMeta": {
      "tyrant": {
        "en": "A cruel and oppressive ruler",
        "bn": "স্বৈরাচারী শাসক বা অত্যাচারী"
      },
      "democrat": {
        "en": "An advocate of democracy",
        "bn": "গণতন্ত্রপন্থী",
        "why": "Democrat represents governance by the people, opposite to a despot."
      },
      "diplomat": {
        "en": "An official representing a country abroad",
        "bn": "কূটনীতিক",
        "why": "A diplomat is an ambassador, not a harsh authoritarian ruler."
      },
      "pioneer": {
        "en": "A person who is first to explore an area",
        "bn": "পথিকৃৎ বা অগ্রগামী",
        "why": "Pioneer implies innovation or early entry, not autocracy."
      }
    }
  },
  {
    "id": "iba-syn-0099",
    "difficulty": "easy",
    "targetWord": "morale",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"morale\" in: \"Following consecutive salary cuts, corporate [morale] plummeted to an all-time low.\"",
    "options": [
      "revenue",
      "capital",
      "spirit",
      "sanction"
    ],
    "correctIndex": 2,
    "explanation": "\"Morale\" refers to the confidence, enthusiasm, and discipline of a group, closely matching \"spirit\".",
    "partOfSpeech": "noun",
    "whyItFits": "The sentence discusses the emotional state and confidence level of employees.",
    "optionMeta": {
      "spirit": {
        "en": "The prevailing tone or tendency of a period or group",
        "bn": "মনোবল বা উৎসাহ"
      },
      "capital": {
        "en": "Wealth in the form of money or other assets",
        "bn": "মূলধন বা পুঁজি",
        "why": "Capital refers to financial assets, not psychological state."
      },
      "revenue": {
        "en": "Income, especially of an organization",
        "bn": "রাজস্ব বা আয়",
        "why": "Revenue is monetary income generated by business operations."
      },
      "sanction": {
        "en": "A threatened penalty for disobeying a law",
        "bn": "অনুমোদন বা নিষেধাজ্ঞা",
        "why": "Sanction means official permission or penalty, unrelated to mood."
      }
    }
  },
  {
    "id": "iba-syn-0100",
    "difficulty": "medium",
    "targetWord": "etymology",
    "questionFormat": "replace_underlined",
    "prompt": "In the academic linguistics seminar: \"The professor traced the complex [etymology] of the banking term across three centuries.\", which option best replaces \"etymology\" without altering the meaning?",
    "options": [
      "definition",
      "trajectory",
      "structure",
      "derivation"
    ],
    "correctIndex": 3,
    "explanation": "\"Etymology\" is the study of the origin of words and the historical development of their meanings, synonymous with \"derivation\".",
    "partOfSpeech": "noun",
    "whyItFits": "The context concerns historical linguistic origins of financial terminology.",
    "optionMeta": {
      "derivation": {
        "en": "The tracing of a word's historical development",
        "bn": "শব্দমূল বা উৎপত্তি নির্ণয়"
      },
      "trajectory": {
        "en": "The path followed by a projectile or object",
        "bn": "গতিপথ বা অভিক্ষেপ",
        "why": "Trajectory refers to physical or metaphorical paths, not word roots."
      },
      "structure": {
        "en": "The arrangement of and relations between parts",
        "bn": "কাঠামো বা বিন্যাস",
        "why": "Structure describes organization, not the origin of vocabulary."
      },
      "definition": {
        "en": "The exact statement of the meaning of a word",
        "bn": "সংজ্ঞা বা অর্থ",
        "why": "Definition gives meaning, whereas etymology gives historical origin."
      }
    }
  },
  {
    "id": "iba-syn-0101",
    "difficulty": "medium",
    "targetWord": "knotty",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"knotty\" in the legal brief: \"The panel of judges struggled to resolve the [knotty] tax dispute.\"",
    "options": [
      "labyrinthine",
      "superficial",
      "transparent",
      "lucid"
    ],
    "correctIndex": 0,
    "explanation": "\"Knotty\" describes a problem or difficulty that is complicated and hard to solve, matching \"labyrinthine\".",
    "partOfSpeech": "adjective",
    "whyItFits": "The context highlights an intricate and difficult legal puzzle.",
    "optionMeta": {
      "labyrinthine": {
        "en": "Complicated, irregular, and tortuous",
        "bn": "জটিল বা গোলকধাঁধাময়"
      },
      "superficial": {
        "en": "Existing or occurring at or on the surface",
        "bn": "উপরিতল সংক্রান্ত বা অগভীর",
        "why": "Superficial means shallow, which opposes a deep legal complication."
      },
      "transparent": {
        "en": "Easy to perceive or detect",
        "bn": "স্বচ্ছ বা পরিষ্কার",
        "why": "Transparent implies clarity, whereas knotty means tangled."
      },
      "lucid": {
        "en": "Expressed clearly; easy to understand",
        "bn": "সুস্পষ্ট বা বোধগম্য",
        "why": "Lucid denotes clarity, contradicting a difficult riddle."
      }
    }
  },
  {
    "id": "iba-syn-0102",
    "difficulty": "medium",
    "targetWord": "platitude",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"platitude\" in: \"During the summit, the politician offered little more than empty [platitudes] on economic reform.\"",
    "options": [
      "innovation",
      "banality",
      "critique",
      "doctrine"
    ],
    "correctIndex": 1,
    "explanation": "\"Platitude\" is a remark or statement, especially one with a moral content, that has been used too often to be interesting or thoughtful, synonymous with \"banality\".",
    "partOfSpeech": "noun",
    "whyItFits": "The sentence criticizes worn-out, unoriginal remarks.",
    "optionMeta": {
      "banality": {
        "en": "The fact or condition of being unoriginal",
        "bn": "গতানুগতিকতা বা মামুলি কথা"
      },
      "innovation": {
        "en": "The action or process of innovating",
        "bn": "উদ্ভাবন বা নতুনত্ব",
        "why": "Innovation denotes original creation, opposite to a tired cliché."
      },
      "critique": {
        "en": "A detailed analysis and assessment",
        "bn": "সমালোচনা বা মূল্যায়ন",
        "why": "Critique is an analytical review, not a trite remark."
      },
      "doctrine": {
        "en": "A belief or set of beliefs held and taught",
        "bn": "মতবাদ বা নীতি",
        "why": "Doctrine is a formal body of principles, not a clichéd statement."
      }
    }
  },
  {
    "id": "iba-syn-0103",
    "difficulty": "medium",
    "targetWord": "gainsay",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate audit report: \"The chief financial officer could not [gainsay] the discrepancies found in the quarterly ledger.\", which option best replaces \"gainsay\" without altering the meaning?",
    "options": [
      "endorse",
      "validate",
      "contradict",
      "orchestrate"
    ],
    "correctIndex": 2,
    "explanation": "\"Gainsay\" means to deny or oppose something, making \"contradict\" the correct substitute.",
    "partOfSpeech": "verb",
    "whyItFits": "The CFO was unable to dispute or deny the audit findings.",
    "optionMeta": {
      "contradict": {
        "en": "Deny the truth of a statement by asserting the opposite",
        "bn": "প্রতিবাদ করা বা খণ্ডন করা"
      },
      "validate": {
        "en": "Check or prove the validity or accuracy of something",
        "bn": "বৈধতা দেওয়া বা সত্যতা প্রমাণ করা",
        "why": "Validate means to confirm, which is the opposite of denying."
      },
      "endorse": {
        "en": "Declare one's public approval or support of",
        "bn": "সমর্থন করা",
        "why": "Endorse means to support, whereas gainsay means to oppose."
      },
      "orchestrate": {
        "en": "Plan or coordinate elements of a situation",
        "bn": "পরিকল্পনা করা বা পরিচালনা করা",
        "why": "Orchestrate refers to organizing, unrelated to disputing claims."
      }
    }
  },
  {
    "id": "iba-syn-0104",
    "difficulty": "medium",
    "targetWord": "juxtapose",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"juxtapose\" in the urban planning report: \"The architects decided to [juxtapose] the modern glass tower with the colonial-era town hall.\"",
    "options": [
      "disconnect",
      "segregate",
      "isolate",
      "appose"
    ],
    "correctIndex": 3,
    "explanation": "\"Juxtapose\" means to place or deal with close together for contrasting effect, well represented by \"appose\" or place side-by-side.",
    "partOfSpeech": "verb",
    "whyItFits": "The context involves setting contrasting architectural styles side by side.",
    "optionMeta": {
      "appose": {
        "en": "Place side by side or close together",
        "bn": "পাশাপাশি রাখা"
      },
      "segregate": {
        "en": "Set apart from the rest or from each other",
        "bn": "আলাদা করা বা পৃথক করা",
        "why": "Segregate means to separate, which is an antonym of juxtapose."
      },
      "isolate": {
        "en": "Cause to remain alone or apart from others",
        "bn": "বিচ্ছিন্ন করা",
        "why": "Isolate implies keeping things apart, contradicting placement together."
      },
      "disconnect": {
        "en": "Break the connection of or between",
        "bn": "সংযোগ বিচ্ছিন্ন করা",
        "why": "Disconnect means to sever ties, not place in visual contrast."
      }
    }
  },
  {
    "id": "iba-syn-0105",
    "difficulty": "medium",
    "targetWord": "buttress",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"buttress\" in: \"The central bank took aggressive monetary steps to [buttress] the weakening local currency.\"",
    "options": [
      "bolster",
      "undermine",
      "sabotage",
      "cripple"
    ],
    "correctIndex": 0,
    "explanation": "\"Buttress\" means to support or strengthen a building or an argument/institution, matching \"bolster\".",
    "partOfSpeech": "verb",
    "whyItFits": "The sentence calls for a verb meaning to reinforce or support financial stability.",
    "optionMeta": {
      "bolster": {
        "en": "Support or strengthen",
        "bn": "শক্তিশালী করা বা সমর্থন জোগানো"
      },
      "undermine": {
        "en": "Erosion or weaken gradually",
        "bn": "দুর্বল করা বা ক্ষয় করা",
        "why": "Undermine is an antonym meaning to weaken from beneath."
      },
      "sabotage": {
        "en": "Deliberately destroy, damage, or obstruct",
        "bn": "নাশকতা করা বা ক্ষতি সাধন করা",
        "why": "Sabotage means malicious destruction, opposite to strengthening."
      },
      "cripple": {
        "en": "Cause severe and disabling damage to",
        "bn": "অচল বা পঙ্গু করে দেওয়া",
        "why": "Cripple denotes severe impairment, countering reinforcement."
      }
    }
  },
  {
    "id": "iba-syn-0106",
    "difficulty": "hard",
    "targetWord": "vapid",
    "questionFormat": "replace_underlined",
    "prompt": "In the literary critique review: \"Critics dismissed the novel's dialogue as [vapid], noting its complete absence of intellectual depth.\", which option best replaces \"vapid\" without altering the meaning?",
    "options": [
      "profound",
      "jejune",
      "astute",
      "scintillating"
    ],
    "correctIndex": 1,
    "explanation": "\"Vapid\" means offering nothing that is stimulating or challenging, lacking flavor or substance, matching \"jejune\".",
    "partOfSpeech": "adjective",
    "whyItFits": "The context requires an adjective denoting dull, insipid, and lifeless writing.",
    "optionMeta": {
      "jejune": {
        "en": "Lacking significance or interest; dull",
        "bn": "রসকষহীন বা পানসে"
      },
      "profound": {
        "en": "Very great or intense; showing deep insight",
        "bn": "গভীর বা প্রজ্ঞাপূর্ণ",
        "why": "Profound is an antonym meaning deeply insightful."
      },
      "astute": {
        "en": "Having or showing an ability to accurately assess situations",
        "bn": "বিচক্ষণ বা তীক্ষ্ণধী",
        "why": "Astute implies cleverness, opposite to vapid superficiality."
      },
      "scintillating": {
        "en": "Brilliant and exciting",
        "bn": "উজ্জ্বল বা চমৎকার",
        "why": "Scintillating means sparkling and witty, countering dullness."
      }
    }
  },
  {
    "id": "iba-syn-0107",
    "difficulty": "hard",
    "targetWord": "attrition",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"attrition\" in the human resources memo: \"The firm implemented retention bonuses to combat high staff [attrition] rates.\"",
    "options": [
      "augmentation",
      "accretion",
      "degringolade",
      "proliferation"
    ],
    "correctIndex": 2,
    "explanation": "\"Attrition\" refers to the action or process of gradually reducing the strength or effectiveness of someone or something through sustained attack or pressure, or staff turnover/reduction, akin to \"degringolade\" (downfall/decline).",
    "partOfSpeech": "noun",
    "whyItFits": "The sentence addresses the gradual loss and reduction of workforce personnel.",
    "optionMeta": {
      "degringolade": {
        "en": "A rapid decline or downfall",
        "bn": "দ্রুত পতন বা অবনতি"
      },
      "accretion": {
        "en": "The process of growth or enlargement",
        "bn": "বৃদ্ধি বা সঞ্চয়",
        "why": "Accretion means growth or accumulation, which opposes reduction."
      },
      "augmentation": {
        "en": "The action or process of making something greater",
        "bn": "বৃদ্ধি বা সম্প্রসারণ",
        "why": "Augmentation denotes addition and expansion, not loss."
      },
      "proliferation": {
        "en": "Rapid increase in the number or amount of something",
        "bn": "প্রসার বা বিস্তার",
        "why": "Proliferation means rapid multiplication, contradicting staff shrinkage."
      }
    }
  },
  {
    "id": "iba-syn-0108",
    "difficulty": "hard",
    "targetWord": "soporific",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"soporific\" in: \"The central banker's three-hour monetary policy lecture had a distinctly [soporific] effect on the press corps.\"",
    "options": [
      "mesmerizing",
      "exhilarating",
      "rousing",
      "somniferous"
    ],
    "correctIndex": 3,
    "explanation": "\"Soporific\" means tending to induce drowsiness or sleep, making \"somniferous\" the precise synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "The context describes a boring lecture that causes people to feel sleepy.",
    "optionMeta": {
      "somniferous": {
        "en": "Tending to induce sleep; soporific",
        "bn": "নিদ্রাকর্ষক"
      },
      "exhilarating": {
        "en": "Making one feel very happy, animated, or elated",
        "bn": "উল্লাসজনক বা প্রাণবন্ত",
        "why": "Exhilarating is an antonym meaning exciting and energizing."
      },
      "rousing": {
        "en": "Exciting; stirring",
        "bn": "উত্তেজক বা জাগরণী",
        "why": "Rousing means stirring or active, opposing sleep-inducing."
      },
      "mesmerizing": {
        "en": "Capture the complete attention of; hypnotizing",
        "bn": "সম্মোহনী বা মন্ত্রমুগ্ধকর",
        "why": "Mesmerizing holds intense attention, whereas soporific induces sleep due to boredom."
      }
    }
  },
  {
    "id": "iba-syn-0109",
    "difficulty": "easy",
    "targetWord": "gloomy",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"gloomy\" in: \"The economic outlook remained gloomy despite the fiscal intervention.\"",
    "options": [
      "dismal",
      "promising",
      "vibrant",
      "stable"
    ],
    "correctIndex": 0,
    "explanation": "In this context, 'gloomy' means dark, depressing, or offering little hope; 'dismal' is an exact synonym.",
    "partOfSpeech": "adjective",
    "whyItFits": "The sentence describes a negative economic outlook, making 'dismal' the correct replacement.",
    "optionMeta": {
      "promising": {
        "en": "showing signs of future success",
        "bn": "আশাব্যঞ্জক",
        "why": "This is an antonym, describing a positive rather than a dark outlook."
      },
      "dismal": {
        "en": "depressing or dreary",
        "bn": "বিষন্ন বা হতাশাজনক"
      },
      "vibrant": {
        "en": "full of energy and life",
        "bn": "প্রাণবন্ত",
        "why": "This presents an opposite, lively tone to the dark tone of 'gloomy'."
      },
      "stable": {
        "en": "not likely to change or fail",
        "bn": "স্থিতিশীল",
        "why": "Stability implies neutrality or security, whereas 'gloomy' conveys pessimism."
      }
    }
  },
  {
    "id": "iba-syn-0110",
    "difficulty": "easy",
    "targetWord": "polite",
    "questionFormat": "replace_underlined",
    "prompt": "In the customer service report: \"The representative maintained a \"polite\" demeanor even during difficult exchanges.\", which word best replaces the quoted term?",
    "options": [
      "brusque",
      "courteous",
      "arrogant",
      "hostile"
    ],
    "correctIndex": 1,
    "explanation": "'Polite' means showing good manners and respect for others; 'courteous' has the exact same meaning.",
    "partOfSpeech": "adjective",
    "whyItFits": "The context requires a positive trait of good manners, which 'courteous' fits perfectly.",
    "optionMeta": {
      "courteous": {
        "en": "polite, respectful, or considerate",
        "bn": "নম্র বা ভদ্র"
      },
      "brusque": {
        "en": "abrupt or offhand in speech or manner",
        "bn": "রূঢ়",
        "why": "This is an antonym describing rudeness or abrupt behavior."
      },
      "arrogant": {
        "en": "having an exaggerated sense of one's own importance",
        "bn": "অহংকারী",
        "why": "This describes pride and rudeness, opposite to polite behavior."
      },
      "hostile": {
        "en": "unfriendly or antagonistic",
        "bn": "শত্রুভাবাপন্ন",
        "why": "This indicates active aggression or unfriendliness, which contradicts 'polite'."
      }
    }
  },
  {
    "id": "iba-syn-0111",
    "difficulty": "easy",
    "targetWord": "handy",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"handy\" in the operational guidelines: \"Keeping a backup generator on site proved extremely handy during the grid failure.\"",
    "options": [
      "cumbersome",
      "redundant",
      "useful",
      "costly"
    ],
    "correctIndex": 2,
    "explanation": "'Handy' means convenient to use or useful; 'useful' serves as the best substitute.",
    "partOfSpeech": "adjective",
    "whyItFits": "The sentence emphasizes the practical value of the generator, matching 'useful'.",
    "optionMeta": {
      "cumbersome": {
        "en": "large or heavy and difficult to use",
        "bn": "বোঝাস্বরূপ বা আনাড়ি",
        "why": "This means inconvenient and clumsy, which is the opposite of handy."
      },
      "useful": {
        "en": "able to be used for a practical purpose",
        "bn": "উপকারী বা দরকারী"
      },
      "redundant": {
        "en": "not or no longer needed or useful",
        "bn": "অনাবশ্যক",
        "why": "This implies something is superfluous, whereas 'handy' implies it is needed."
      },
      "costly": {
        "en": "costing a lot of money",
        "bn": "ব্যয়বহুল",
        "why": "This refers to monetary value or expense rather than practical utility."
      }
    }
  },
  {
    "id": "iba-syn-0112",
    "difficulty": "easy",
    "targetWord": "docile",
    "questionFormat": "replace_underlined",
    "prompt": "In the sentence: \"The wild horse became surprisingly docile after weeks of gentle training.\", which option best replaces \"docile\" without altering the meaning?",
    "options": [
      "unpredictable",
      "defiant",
      "aggressive",
      "submissive"
    ],
    "correctIndex": 3,
    "explanation": "'Docile' means ready to accept control or instruction, quiet and manageable; 'submissive' or obedient is closest.",
    "partOfSpeech": "adjective",
    "whyItFits": "The horse accepted training and became calm and manageable, which aligns with 'submissive'.",
    "optionMeta": {
      "submissive": {
        "en": "ready to conform to the authority or will of others",
        "bn": "আজ্ঞাবহ বা বাধ্য"
      },
      "defiant": {
        "en": "showing open resistance or bold disobedience",
        "bn": "অবাধ্য",
        "why": "This is an antonym indicating resistance rather than compliance."
      },
      "aggressive": {
        "en": "ready or likely to attack or confront",
        "bn": "আক্রমণাত্মক",
        "why": "This represents hostile behavior, contrasting with the calm nature of docile."
      },
      "unpredictable": {
        "en": "not able to be foreseen or known in advance",
        "bn": "অপ্রত্যাশিত",
        "why": "Docile animals behave consistently well, whereas unpredictable ones do not."
      }
    }
  },
  {
    "id": "iba-syn-0113",
    "difficulty": "easy",
    "targetWord": "educated",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"educated\" in: \"The survey polled an educated audience to assess policy awareness.\"",
    "options": [
      "literate",
      "ignorant",
      "naive",
      "illiterate"
    ],
    "correctIndex": 0,
    "explanation": "'Educated' means having received an education or possessing knowledge; 'literate' or learned fits best among choices.",
    "partOfSpeech": "adjective",
    "whyItFits": "In a demographic survey context, 'literate' directly mirrors the basic dimension of being educated.",
    "optionMeta": {
      "ignorant": {
        "en": "lacking knowledge or awareness",
        "bn": "অজ্ঞ",
        "why": "This is a direct antonym of educated."
      },
      "literate": {
        "en": "able to read and write; educated",
        "bn": "শিক্ষিত বা সাক্ষর"
      },
      "naive": {
        "en": "lacking experience, wisdom, or judgment",
        "bn": "সরল বা আনাড়ি",
        "why": "Naivety refers to lack of worldly experience, not formal education status."
      },
      "illiterate": {
        "en": "unable to read or write",
        "bn": "নিরক্ষর",
        "why": "This is a direct antonym of educated."
      }
    }
  },
  {
    "id": "iba-syn-0114",
    "difficulty": "medium",
    "targetWord": "acclaim",
    "questionFormat": "replace_underlined",
    "prompt": "In the executive summary: \"The innovative monetary reform earned international \"acclaim\" from financial analysts.\", which word best replaces the quoted term?",
    "options": [
      "censure",
      "praise",
      "indifference",
      "skepticism"
    ],
    "correctIndex": 1,
    "explanation": "'Acclaim' as a noun means enthusiastic praise or approval; 'praise' is the exact synonym.",
    "partOfSpeech": "noun",
    "whyItFits": "The sentence refers to positive recognition from analysts, matching 'praise'.",
    "optionMeta": {
      "censure": {
        "en": "expression of formal disapproval",
        "bn": "তিরস্কার",
        "why": "This is a direct antonym of praise or acclaim."
      },
      "praise": {
        "en": "expression of approval or admiration",
        "bn": "প্রশংসা"
      },
      "indifference": {
        "en": "lack of interest, concern, or sympathy",
        "bn": "উদাসীনতা",
        "why": "Indifference means having no opinion, whereas acclaim is strong approval."
      },
      "skepticism": {
        "en": "an attitude of doubt",
        "bn": "সন্দেহবাদ",
        "why": "Skepticism implies doubt, contradicting public enthusiasm or acclaim."
      }
    }
  },
  {
    "id": "iba-syn-0115",
    "difficulty": "medium",
    "targetWord": "pensive",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"pensive\" in the quarterly address: \"The chairman grew \"pensive\" as he reviewed the declining market share values.\"",
    "options": [
      "jubilant",
      "flippant",
      "thoughtful",
      "carefree"
    ],
    "correctIndex": 2,
    "explanation": "'Pensive' means engaged in, involving, or reflecting deep or serious thought; 'thoughtful' or contemplative is the proper substitute.",
    "partOfSpeech": "adjective",
    "whyItFits": "The chairman is seriously reflecting on bad financial news, which fits 'thoughtful'.",
    "optionMeta": {
      "thoughtful": {
        "en": "absorbed in deep thought",
        "bn": "চিন্তাশীল"
      },
      "flippant": {
        "en": "not showing a serious or respectful attitude",
        "bn": "হালকা বা চপল",
        "why": "Flippant is the opposite of serious and deeply reflective."
      },
      "jubilant": {
        "en": "feeling or expressing great happiness",
        "bn": "উচ্ছ্বসিত",
        "why": "Jubilant implies joy, whereas declining metrics provoke pensive concern."
      },
      "carefree": {
        "en": "free from anxiety or responsibility",
        "bn": "চিন্তামুক্ত",
        "why": "Carefree is an antonym of being deep in serious thought."
      }
    }
  },
  {
    "id": "iba-syn-0116",
    "difficulty": "medium",
    "targetWord": "affable",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"affable\" in: \"The newly appointed director proved to be an affable leader who encouraged open communication.\"",
    "options": [
      "intimidating",
      "aloof",
      "surly",
      "amiable"
    ],
    "correctIndex": 3,
    "explanation": "'Affable' means friendly, good-natured, or easy to talk to; 'amiable' is synonymous.",
    "partOfSpeech": "adjective",
    "whyItFits": "Encouraging open communication describes a approachable and warm leader, matching 'amiable'.",
    "optionMeta": {
      "amiable": {
        "en": "having or displaying a friendly and pleasant manner",
        "bn": "বন্ধুভাবাপন্ন"
      },
      "aloof": {
        "en": "cool and distant",
        "bn": "একাকী বা বিচ্ছিন্ন",
        "why": "Aloof means distant and unreachable, opposite to affable."
      },
      "surly": {
        "en": "bad-tempered and unfriendly",
        "bn": "কর্কশ বা মেজাজী",
        "why": "Surly describes an unpleasant demeanor, antonymous to affable."
      },
      "intimidating": {
        "en": "frightening or overpowering",
        "bn": "ভীতিপ্রদ",
        "why": "An intimidating person prevents open talk, unlike an affable person."
      }
    }
  },
  {
    "id": "iba-syn-0117",
    "difficulty": "medium",
    "targetWord": "nominal",
    "questionFormat": "replace_underlined",
    "prompt": "In the administrative memorandum: \"The committee charged a \"nominal\" fee solely to cover paper processing costs.\", which word best replaces \"nominal\"?",
    "options": [
      "minimal",
      "exorbitant",
      "substantial",
      "exaggerated"
    ],
    "correctIndex": 0,
    "explanation": "'Nominal' (of a price or amount) means existing in name only; very small; 'minimal' is the best substitute.",
    "partOfSpeech": "adjective",
    "whyItFits": "A fee covering only basic paper costs is very small, which fits 'minimal'.",
    "optionMeta": {
      "exorbitant": {
        "en": "unreasonably high",
        "bn": "অত্যধিক",
        "why": "This is an antonym representing extremely high fees."
      },
      "minimal": {
        "en": "smallest in amount or degree",
        "bn": "নামমাত্র বা সামান্য"
      },
      "substantial": {
        "en": "of considerable importance, size, or value",
        "bn": "উল্লেখযোগ্য",
        "why": "Substantial means large, contradicting the small nature of a nominal fee."
      },
      "exaggerated": {
        "en": "stated as greater than it really is",
        "bn": "অতিরঞ্জিত",
        "why": "Exaggerated relates to inflated statements, not token fee sizes."
      }
    }
  },
  {
    "id": "iba-syn-0118",
    "difficulty": "medium",
    "targetWord": "succumb",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"succumb\" in the risk management report: \"The regional bank refused to \"succumb\" to market pressure during the liquidity crunch.\"",
    "options": [
      "withstand",
      "yield",
      "persevere",
      "conquer"
    ],
    "correctIndex": 1,
    "explanation": "'Succumb' means to fail to resist pressure or negative force; 'yield' or surrender is the correct synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "Refusing to succumb means refusing to yield or give in to pressure.",
    "optionMeta": {
      "yield": {
        "en": "give way to arguments, demands, or pressure",
        "bn": "বশ্যতা স্বীকার করা বা নতিস্বীকার করা"
      },
      "withstand": {
        "en": "remain undamaged or unaffected by",
        "bn": "প্রতিরোধ করা",
        "why": "Withstand is the opposite of succumb; it means to hold out against pressure."
      },
      "persevere": {
        "en": "continue in a course of action despite difficulty",
        "bn": "অধ্যাবসায় করা",
        "why": "Persevere means continuing to resist and fight, opposite to giving in."
      },
      "conquer": {
        "en": "overcome and take control of",
        "bn": "জয় করা",
        "why": "Conquer means to defeat the opponent, not surrender to them."
      }
    }
  },
  {
    "id": "iba-syn-0119",
    "difficulty": "hard",
    "targetWord": "browbeat",
    "questionFormat": "replace_underlined",
    "prompt": "In the judicial inquiry summary: \"The defense attorney was admonished for attempting to \"browbeat\" the prosecution witness during cross-examination.\", which option best replaces the quoted term?",
    "options": [
      "coax",
      "mollify",
      "intimidate",
      "placate"
    ],
    "correctIndex": 2,
    "explanation": "'Browbeat' means to bully, intimidate, or disconcert someone by stern or abusive words; 'intimidate' is the precise synonym.",
    "partOfSpeech": "verb",
    "whyItFits": "Admonishing an attorney for harassing a witness points to bullying tactics, matching 'intimidate'.",
    "optionMeta": {
      "intimidate": {
        "en": "frighten or overawe someone, especially to make them do something",
        "bn": "ভীতি প্রদর্শন করা বা ধমকানো"
      },
      "mollify": {
        "en": "appease the anger or anxiety of someone",
        "bn": "শান্ত করা",
        "why": "Mollify means to soothe, which is the direct opposite of browbeating."
      },
      "coax": {
        "en": "persuade someone gradually or gently",
        "bn": "মিষ্টি কথায় রাজি করানো",
        "why": "Coaxing uses gentle persuasion, unlike the harsh bullying of browbeating."
      },
      "placate": {
        "en": "make someone less angry or hostile",
        "bn": "তুষ্ট করা",
        "why": "Placate means pacifying someone, contrasting with stern intimidation."
      }
    }
  },
  {
    "id": "iba-syn-0120",
    "difficulty": "hard",
    "targetWord": "sartorial",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"sartorial\" in: \"The diplomat's sartorial elegance drew as much attention as his policy proposals.\"",
    "options": [
      "linguistic",
      "behavioral",
      "rhetorical",
      "attire-related"
    ],
    "correctIndex": 3,
    "explanation": "'Sartorial' is an adjective relating to tailoring, clothes, or style of dress; 'attire-related' or vestimentary captures this meaning.",
    "partOfSpeech": "adjective",
    "whyItFits": "Sartorial specifically refers to clothing style and tailoring, making 'attire-related' the correct term.",
    "optionMeta": {
      "linguistic": {
        "en": "relating to language or linguistics",
        "bn": "ভাষাগত",
        "why": "Linguistic pertains to speech and language, not clothing."
      },
      "attire-related": {
        "en": "pertaining to clothing or dress style",
        "bn": "পোশাক সংক্রান্ত"
      },
      "rhetorical": {
        "en": "relating to the art of rhetoric or speech",
        "bn": "অলংকারিক বা বাকপটুতা সংক্রান্ত",
        "why": "Rhetorical refers to persuasive speaking skills, not personal clothing choices."
      },
      "behavioral": {
        "en": "involving or relating to behavior",
        "bn": "আচরণগত",
        "why": "Behavioral covers actions and manners, whereas sartorial strictly concerns dress."
      }
    }
  },
  {
    "id": "iba-syn-0121",
    "difficulty": "easy",
    "targetWord": "survive",
    "questionFormat": "replace_underlined",
    "prompt": "In the disaster management report: \"Small enterprises managed to \"survive\" the economic downturn despite severe supply chain disruptions.\", which word best replaces the quoted word?",
    "options": [
      "endure",
      "perish",
      "dwindle",
      "collapse"
    ],
    "correctIndex": 0,
    "explanation": "'Survive' means to continue to live or exist despite hardship, which is closest in meaning to 'endure'.",
    "partOfSpeech": "Verb",
    "whyItFits": "'Endure' accurately preserves the context of persisting through financial hardship.",
    "optionMeta": {
      "endure": {
        "en": "To remain in existence or last through hardship",
        "bn": "টিকে থাকা বা সহ্য করা"
      },
      "perish": {
        "en": "To die or be destroyed completely",
        "bn": "মারা যাওয়া বা ধ্বংস হওয়া",
        "why": "'Perish' is an antonym meaning to die or fail completely."
      },
      "dwindle": {
        "en": "To gradually diminish in size, amount, or strength",
        "bn": "কমে যাওয়া",
        "why": "'Dwindle' means to shrink, which does not capture the idea of staying alive or operational."
      },
      "collapse": {
        "en": "To fall down or fail suddenly",
        "bn": "ভেঙে পড়া",
        "why": "'Collapse' signifies total breakdown, opposing the meaning of survival."
      }
    }
  },
  {
    "id": "iba-syn-0122",
    "difficulty": "easy",
    "targetWord": "mysterious",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"mysterious\" in: \"The audit team uncovered a \"mysterious\" disparity in the firm's balance sheet.\"",
    "options": [
      "obvious",
      "puzzling",
      "transparent",
      "predictable"
    ],
    "correctIndex": 1,
    "explanation": "'Mysterious' refers to something difficult to understand or explain, making 'puzzling' the appropriate synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Puzzling' directly conveys the perplexing nature of the audited discrepancy.",
    "optionMeta": {
      "obvious": {
        "en": "Easily understood or clear",
        "bn": "স্পষ্ট",
        "why": "'Obvious' is an antonym meaning clear or easily understood."
      },
      "puzzling": {
        "en": "Perplexing or hard to explain",
        "bn": "রহস্যজনক বা বিভ্রান্তিকর"
      },
      "transparent": {
        "en": "Easy to perceive or detect",
        "bn": "স্বচ্ছ",
        "why": "'Transparent' means easy to see through, which is opposite in meaning."
      },
      "predictable": {
        "en": "Expected or foreseeable",
        "bn": "পূর্বানুমানযোগ্য",
        "why": "'Predictable' indicates something normal and expected, not mysterious."
      }
    }
  },
  {
    "id": "iba-syn-0123",
    "difficulty": "easy",
    "targetWord": "applaud",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"applaud\" in the public address: \"The governor chose to \"applaud\" the central bank's timely intervention in stabilizing the currency.\"",
    "options": [
      "censure",
      "ignore",
      "praise",
      "reprove"
    ],
    "correctIndex": 2,
    "explanation": "'Applaud' means to express approval or commendation, which directly aligns with 'praise'.",
    "partOfSpeech": "Verb",
    "whyItFits": "'Praise' reflects the public approval expressed by the speaker.",
    "optionMeta": {
      "censure": {
        "en": "To express severe disapproval",
        "bn": "কঠোর সমালোচনা করা",
        "why": "'Censure' means to condemn strongly, an antonym of applaud."
      },
      "praise": {
        "en": "To express warm approval or admiration",
        "bn": "প্রশংসা করা"
      },
      "ignore": {
        "en": "To refuse to take notice of",
        "bn": "উপেক্ষা করা",
        "why": "'Ignore' means to disregard, which lacks any positive evaluation."
      },
      "reprove": {
        "en": "To reprimand or scold",
        "bn": "তিরস্কার করা",
        "why": "'Reprove' means to scold or criticize, contrasting with applaud."
      }
    }
  },
  {
    "id": "iba-syn-0124",
    "difficulty": "easy",
    "targetWord": "superficial",
    "questionFormat": "replace_underlined",
    "prompt": "In the market research overview: \"The consultant's \"superficial\" analysis failed to identify the underlying causes of the deficit.\", which option best replaces the quoted word?",
    "options": [
      "exhaustive",
      "thorough",
      "profound",
      "shallow"
    ],
    "correctIndex": 3,
    "explanation": "'Superficial' means lacking depth or thoroughness, which is synonymous with 'shallow'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Shallow' matches the context of a hasty, non-rigorous examination.",
    "optionMeta": {
      "shallow": {
        "en": "Lacking depth or intellect",
        "bn": "ভাসা ভাসা বা অগভীর"
      },
      "thorough": {
        "en": "Complete and detailed",
        "bn": "পুঙ্খানুপুঙ্খ",
        "why": "'Thorough' is an antonym denoting detailed and deep study."
      },
      "profound": {
        "en": "Very deep or insightful",
        "bn": "গভীর বা সূক্ষ্ম",
        "why": "'Profound' implies great insight, opposite to superficial."
      },
      "exhaustive": {
        "en": "Comprehensive and all-inclusive",
        "bn": "সর্বাত্মক",
        "why": "'Exhaustive' means complete and thorough, contradictory to superficial."
      }
    }
  },
  {
    "id": "iba-syn-0125",
    "difficulty": "easy",
    "targetWord": "reiterate",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"reiterate\" in: \"The chairman felt compelled to \"reiterate\" the company's commitment to ethical lending.\"",
    "options": [
      "repeat",
      "retract",
      "suppress",
      "conceal"
    ],
    "correctIndex": 0,
    "explanation": "'Reiterate' means to say or state something again for emphasis, making 'repeat' the best match.",
    "partOfSpeech": "Verb",
    "whyItFits": "'Repeat' captures the core meaning of stating a policy again.",
    "optionMeta": {
      "retract": {
        "en": "To withdraw a statement or promise",
        "bn": "প্রত্যাহার করা",
        "why": "'Retract' means to take back a statement, which is an antonym."
      },
      "repeat": {
        "en": "To say or do something again",
        "bn": "পুনরাবৃত্তি করা"
      },
      "suppress": {
        "en": "To forcibly put an end to or keep secret",
        "bn": "দমন করা বা লুকিয়ে রাখা",
        "why": "'Suppress' means to hold back or hide, opposing open repetition."
      },
      "conceal": {
        "en": "To hide or keep secret",
        "bn": "গোপন করা",
        "why": "'Conceal' means to obscure, contrasting with making an explicit restatement."
      }
    }
  },
  {
    "id": "iba-syn-0127",
    "difficulty": "medium",
    "targetWord": "concealment",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"concealment\" in the regulatory compliance report: \"The deliberate \"concealment\" of non-performing assets led to severe penal measures.\"",
    "options": [
      "disclosure",
      "exhibition",
      "hiding",
      "manifestation"
    ],
    "correctIndex": 2,
    "explanation": "'Concealment' refers to the action of hiding something or keeping it secret, making 'hiding' the appropriate replacement.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Hiding' maintains the exact meaning of keeping asset details secret.",
    "optionMeta": {
      "disclosure": {
        "en": "The act of making secret information known",
        "bn": "প্রকাশ বা উন্মোচন",
        "why": "'Disclosure' is the exact antonym, meaning making information public."
      },
      "hiding": {
        "en": "The state or act of keeping something out of sight",
        "bn": "গোপনকরণ বা লুকিয়ে রাখা"
      },
      "exhibition": {
        "en": "A public display or showing",
        "bn": "প্রদর্শনী",
        "why": "'Exhibition' means displaying publicly, opposing concealment."
      },
      "manifestation": {
        "en": "An event, action, or object that clearly shows or embodies something",
        "bn": "প্রকাশ বা বিকাশ",
        "why": "'Manifestation' implies clear demonstration, which contradicts hiding."
      }
    }
  },
  {
    "id": "iba-syn-0128",
    "difficulty": "medium",
    "targetWord": "nascent",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"nascent\" in: \"The central bank provided targeted liquidity subsidies to nurture the country's \"nascent\" fintech sector.\"",
    "options": [
      "veteran",
      "moribund",
      "mature",
      "emerging"
    ],
    "correctIndex": 3,
    "explanation": "'Nascent' means just beginning to exist or develop, which matches 'emerging'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Emerging' fits the context of an early-stage industry receiving support.",
    "optionMeta": {
      "emerging": {
        "en": "Becoming apparent or coming into prominence",
        "bn": "উদীয়মান বা বিকাশমান"
      },
      "moribund": {
        "en": "At the point of death or in terminal decline",
        "bn": "মুফূর্ষু বা ক্ষয়িষ্ণু",
        "why": "'Moribund' means dying out, which is opposite to newly developing."
      },
      "mature": {
        "en": "Fully developed physically or operationally",
        "bn": "পূর্ণাঙ্গ বা পরিণত",
        "why": "'Mature' refers to fully established industries, an antonym."
      },
      "veteran": {
        "en": "Having had long experience in a particular field",
        "bn": "অভিজ্ঞ বা প্রবীণ",
        "why": "'Veteran' refers to long-established entities, not new ones."
      }
    }
  },
  {
    "id": "iba-syn-0129",
    "difficulty": "medium",
    "targetWord": "antagonistic",
    "questionFormat": "replace_underlined",
    "prompt": "In the industrial relations briefing: \"The trade union adopted an \"antagonistic\" stance during wage negotiations, stalling agreement.\", which option best replaces the quoted word?",
    "options": [
      "hostile",
      "congenial",
      "amicable",
      "conciliatory"
    ],
    "correctIndex": 0,
    "explanation": "'Antagonistic' means showing active opposition or hostility toward someone or something, which corresponds to 'hostile'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Hostile' accurately characterizes an uncooperative, aggressive posture in negotiations.",
    "optionMeta": {
      "congenial": {
        "en": "Pleasant or agreeable because of suited tastes",
        "bn": "অনুকূল বা মনোপূত",
        "why": "'Congenial' means pleasant or friendly, an opposite tone."
      },
      "hostile": {
        "en": "Unfriendly or aggressive",
        "bn": "শত্রুতাপূর্ণ বা বিরোধী"
      },
      "amicable": {
        "en": "Friendly and peaceable in character",
        "bn": "বন্ধুত্বপূর্ণ",
        "why": "'Amicable' means peaceful and cooperative, contrasting with aggressive."
      },
      "conciliatory": {
        "en": "Intended to pacify or placate",
        "bn": "সমঝোতামূলক",
        "why": "'Conciliatory' means attempting to reconcile, which is antonymous."
      }
    }
  },
  {
    "id": "iba-syn-0130",
    "difficulty": "medium",
    "targetWord": "insatiable",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"insatiable\" in the energy policy review: \"Rapid urbanization has created an \"insatiable\" demand for electricity across commercial hubs.\"",
    "options": [
      "moderate",
      "unquenchable",
      "appeased",
      "glamorous"
    ],
    "correctIndex": 1,
    "explanation": "'Insatiable' means impossible to satisfy, which is identical in meaning to 'unquenchable'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Unquenchable' captures the idea of an ever-growing, relentless appetite for energy.",
    "optionMeta": {
      "unquenchable": {
        "en": "Not capable of being satisfied or extinguished",
        "bn": "অদম্য বা অমেয়"
      },
      "moderate": {
        "en": "Average in amount, intensity, or degree",
        "bn": "পরিমিত",
        "why": "'Moderate' indicates a limited or reasonable level, which is incorrect."
      },
      "appeased": {
        "en": "Pacified or satisfied",
        "bn": "সন্তুষ্ট",
        "why": "'Appeased' describes a satisfied state, directly opposing insatiable."
      },
      "glamorous": {
        "en": "Attractive or exciting",
        "bn": "আকর্ষণীয়",
        "why": "'Glamorous' means charming, which is irrelevant to demand volume."
      }
    }
  },
  {
    "id": "iba-syn-0131",
    "difficulty": "medium",
    "targetWord": "boorish",
    "questionFormat": "replace_underlined",
    "prompt": "In the corporate governance proceedings: \"The director was censured for his \"boorish\" behavior during the annual shareholder meeting.\", which word best replaces the quoted word?",
    "options": [
      "courteous",
      "urbane",
      "churlish",
      "diplomatic"
    ],
    "correctIndex": 2,
    "explanation": "'Boorish' means rough and bad-mannered, making 'churlish' the closest synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Churlish' perfectly matches the sense of unrefined, rude misconduct.",
    "optionMeta": {
      "courteous": {
        "en": "Polite, respectful, or considerate",
        "bn": "ভদ্র বা সৌজন্যমূলক",
        "why": "'Courteous' is an antonym meaning polite and considerate."
      },
      "churlish": {
        "en": "Rude in a mean-spirited and surly way",
        "bn": "অভদ্র বা রুক্ষ"
      },
      "urbane": {
        "en": "Suave, courteous, and refined in manner",
        "bn": "মার্জিত",
        "why": "'Urbane' means refined and sophisticated, an opposite term."
      },
      "diplomatic": {
        "en": "Tactful and delicate in dealing with others",
        "bn": "কূটনৈতিক বা বিচক্ষণ",
        "why": "'Diplomatic' implies tact and politeness, contrasting with boorish."
      }
    }
  },
  {
    "id": "iba-syn-0132",
    "difficulty": "hard",
    "targetWord": "salubrious",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"salubrious\" in: \"The relocation of the regional headquarters to a more \"salubrious\" environment boosted workforce productivity.\"",
    "options": [
      "squalid",
      "insalubrious",
      "deleterious",
      "wholesome"
    ],
    "correctIndex": 3,
    "explanation": "'Salubrious' means health-giving or healthy, making 'wholesome' the exact synonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "'Wholesome' reflects a clean, healthy, and conducive surroundings.",
    "optionMeta": {
      "wholesome": {
        "en": "Conducive to or suggestive of good health and physical well-being",
        "bn": "স্বাস্থ্যকর বা কল্যাণকর"
      },
      "insalubrious": {
        "en": "Not salubrious; unhealthy",
        "bn": "অস্বাস্থ্যকর",
        "why": "'Insalubrious' is a direct antonym meaning unhealthful."
      },
      "deleterious": {
        "en": "Causing harm or damage",
        "bn": "ক্ষতিকর",
        "why": "'Deleterious' means harmful, which contradicts health-promoting."
      },
      "squalid": {
        "en": "Extremely dirty and unpleasant",
        "bn": "নোংরা বা জঘন্য",
        "why": "'Squalid' describes filthy conditions, opposite to salubrious."
      }
    }
  },
  {
    "id": "iba-syn-0133",
    "difficulty": "hard",
    "targetWord": "demagogue",
    "questionFormat": "replace_underlined",
    "prompt": "In the political risk assessment: \"Analysts warned that a rhetoric-driven \"demagogue\" could undermine institutional stability by appealing to popular passions.\", which word best replaces the quoted word?",
    "options": [
      "rabble-rouser",
      "statesman",
      "arbitrator",
      "mediator"
    ],
    "correctIndex": 0,
    "explanation": "'Demagogue' refers to a political leader who seeks support by appealing to popular desires and prejudices rather than by rational argument, which fits 'rabble-rouser'.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Rabble-rouser' captures the precise meaning of an agitator manipulating crowds.",
    "optionMeta": {
      "statesman": {
        "en": "A skilled, experienced, and respected political leader",
        "bn": "প্র বিজ্ঞ ও দূরদর্শী রাজনৈতিক নেতা",
        "why": "'Statesman' denotes a wise, principled leader, functioning as an antonym."
      },
      "rabble-rouser": {
        "en": "A person who makes speeches intended to incite a crowd",
        "bn": "জনগণকে উসকে দেওয়া ব্যক্তিত্ব"
      },
      "arbitrator": {
        "en": "An independent person appointed to settle a dispute",
        "bn": "সালিশকারী",
        "why": "'Arbitrator' is a neutral judge of disputes, unrelated to demagoguery."
      },
      "mediator": {
        "en": "A person who attempts to make people involved in a conflict come to an agreement",
        "bn": "মধ্যস্থতাকারী",
        "why": "'Mediator' brings conflicting sides together neutrally, unlike an agitator."
      }
    }
  },
  {
    "id": "iba-syn-0134",
    "difficulty": "hard",
    "targetWord": "squalor",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"squalor\" in the urban development paper: \"The emergency housing scheme aimed to lift displaced families out of urban \"squalor\".\"",
    "options": [
      "opulence",
      "filth",
      "splendor",
      "decorum"
    ],
    "correctIndex": 1,
    "explanation": "'Squalor' refers to a state of being extremely dirty and unpleasant, especially as a result of poverty or neglect, which matches 'filth'.",
    "partOfSpeech": "Noun",
    "whyItFits": "'Filth' directly describes degraded, wretched, and unsanitary conditions.",
    "optionMeta": {
      "opulence": {
        "en": "Great wealth or luxuriousness",
        "bn": "প্রচুর ধন-সম্পদ বা বিলাসিতা",
        "why": "'Opulence' means great wealth, an antonym of impoverished squalor."
      },
      "filth": {
        "en": "Disgusting dirt or grime",
        "bn": "নোংরা বা পঙ্কিলতা"
      },
      "splendor": {
        "en": "Magnificent and splendid appearance",
        "bn": "জাঁকজমক বা শোভা",
        "why": "'Splendor' means magnificence, opposite to wretched squalor."
      },
      "decorum": {
        "en": "Behavior in keeping with good taste and propriety",
        "bn": "শালীনতা বা শোভন আচরণ",
        "why": "'Decorum' relates to social etiquette, irrelevant to physical living conditions."
      }
    }
  },
  {
    "id": "iba-syn-0135",
    "difficulty": "easy",
    "targetWord": "paucity",
    "questionFormat": "replace_underlined",
    "prompt": "In the fiscal performance review: \"The acute paucity of foreign exchange reserves forced the central bank to impose import restrictions.\", which option best replaces \"paucity\" without altering the meaning?",
    "options": [
      "abundance",
      "surplus",
      "scarcity",
      "stability"
    ],
    "correctIndex": 2,
    "explanation": "'Paucity' means a small amount or insufficient quantity of something. 'Scarcity' is an exact synonym.",
    "partOfSpeech": "noun",
    "whyItFits": "It correctly identifies 'scarcity' as the equivalent noun matching the context of reserve shortages.",
    "optionMeta": {
      "scarcity": {
        "en": "the state of being in short supply or short amount",
        "bn": "ঘাটতি বা স্বল্পতা"
      },
      "surplus": {
        "en": "an amount of something left over when requirements have been met",
        "bn": "উদ্বৃত্ত",
        "why": "This is an antonym, as surplus means an excess rather than a shortage."
      },
      "abundance": {
        "en": "a very large quantity of something",
        "bn": "প্রাচুর্য",
        "why": "This is a direct antonym of paucity."
      },
      "stability": {
        "en": "the state of being stable or steady",
        "bn": "স্থায়িত্ব বা সমতা",
        "why": "Stability refers to steadiness, not to the quantity or shortage of something."
      }
    }
  },
  {
    "id": "iba-syn-0136",
    "difficulty": "easy",
    "targetWord": "demonstrate",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"demonstrate\" in: \"The newly appointed loan officer must demonstrate a thorough understanding of commercial credit risks.\"",
    "options": [
      "conceal",
      "overlook",
      "fabricate",
      "exhibit"
    ],
    "correctIndex": 3,
    "explanation": "'Demonstrate' means to show clearly and deliberately. 'Exhibit' means to show or display clearly.",
    "partOfSpeech": "verb",
    "whyItFits": "It provides a clear direct contextual synonym for showing or displaying competence.",
    "optionMeta": {
      "conceal": {
        "en": "to keep secret or hide from view",
        "bn": "লুকিয়ে রাখা",
        "why": "This is an antonym meaning to hide, which contradicts the prompt's context."
      },
      "exhibit": {
        "en": "to manifest or show clearly",
        "bn": "প্রদর্শন করা"
      },
      "fabricate": {
        "en": "to invent or concoct something, typically with deceitful intent",
        "bn": "জালিয়াতি বা উদ্ভাবন করা",
        "why": "Fabricate implies inventing false information, not demonstrating true understanding."
      },
      "overlook": {
        "en": "to fail to notice or consider",
        "bn": "উপেক্ষা করা",
        "why": "Overlook means to ignore or miss, which is unrelated to displaying knowledge."
      }
    }
  },
  {
    "id": "iba-syn-0137",
    "difficulty": "easy",
    "targetWord": "amass",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"amass\" in the commercial banking brief: \"Conglomerates often attempt to amass capital through private placement bonds before launching expansion projects.\"",
    "options": [
      "accumulate",
      "disperse",
      "squander",
      "deplete"
    ],
    "correctIndex": 0,
    "explanation": "'Amass' means to collect or gather a large amount of something. 'Accumulate' means to gather or build up.",
    "partOfSpeech": "verb",
    "whyItFits": "The term 'accumulate' perfectly captures the action of building up financial capital.",
    "optionMeta": {
      "disperse": {
        "en": "to distribute or spread over a wide area",
        "bn": "ছড়িয়ে দেওয়া",
        "why": "Disperse is an antonym meaning to scatter or spread around."
      },
      "accumulate": {
        "en": "to gather together or acquire an increasing number or quantity of",
        "bn": "জড়ো করা বা সঞ্চয় করা"
      },
      "squander": {
        "en": "to waste something in a reckless and foolish manner",
        "bn": "অপচয় করা",
        "why": "Squander means to waste money foolishly, opposite to gathering it."
      },
      "deplete": {
        "en": "to use up the supply or resources of",
        "bn": "ক্ষয় করা বা নিঃশেষ করা",
        "why": "Deplete means to diminish or reduce capital, which is the opposite of amassing."
      }
    }
  },
  {
    "id": "iba-syn-0138",
    "difficulty": "medium",
    "targetWord": "ambivalent",
    "questionFormat": "replace_underlined",
    "prompt": "In the monetary policy report: \"Board members remained \"ambivalent\" regarding the proposed interest rate hike due to conflicting inflation metrics.\", which option best replaces \"ambivalent\" without altering the meaning?",
    "options": [
      "resolute",
      "equivocal",
      "dogmatic",
      "unanimous"
    ],
    "correctIndex": 1,
    "explanation": "'Ambivalent' means having mixed, uncertain, or contradictory feelings. 'Equivocal' in this context means uncertain or open to variable interpretation.",
    "partOfSpeech": "adjective",
    "whyItFits": "Equivocal matches the state of having mixed feelings or being undecided.",
    "optionMeta": {
      "equivocal": {
        "en": "uncertain or having mixed, ambiguous views",
        "bn": "দ্বিমুখী বা অনিশ্চিত"
      },
      "resolute": {
        "en": "admirably purposeful, determined, and unwavering",
        "bn": "দৃঢ়সংকল্প",
        "why": "Resolute means firm and decided, which is the opposite of ambivalent."
      },
      "dogmatic": {
        "en": "inclined to lay down principles as incontrovertibly true",
        "bn": "একগুঁয়ে বা স্বৈরাচারী",
        "why": "Dogmatic implies expressing opinions strongly and positively, not mixed or uncertain."
      },
      "unanimous": {
        "en": "fully in agreement",
        "bn": "সর্বসম্মত",
        "why": "Unanimous implies complete agreement across a board, not internal uncertainty."
      }
    }
  },
  {
    "id": "iba-syn-0139",
    "difficulty": "medium",
    "targetWord": "enervate",
    "questionFormat": "replace_underlined",
    "prompt": "Choose the option closest in meaning to \"enervate\" in: \"Prolonged liquidity squeezes in the interbank market tend to enervate smaller financial institutions.\"",
    "options": [
      "invigorate",
      "fortify",
      "debilitate",
      "galvanize"
    ],
    "correctIndex": 2,
    "explanation": "'Enervate' means to drain of energy or vitality. 'Debilitate' means to weaken or make feeble.",
    "partOfSpeech": "verb",
    "whyItFits": "Debilitate serves as a direct synonym for weakening or draining vitality from institutions.",
    "optionMeta": {
      "invigorate": {
        "en": "to give strength or energy to",
        "bn": "প্রাণবন্ত করা",
        "why": "Invigorate is an antonym meaning to energize or strengthen."
      },
      "debilitate": {
        "en": "to make someone or something weak and infirm",
        "bn": "দুর্বল করা"
      },
      "fortify": {
        "en": "to strengthen or invigorate mentally or physically",
        "bn": "শক্তিশালী করা",
        "why": "Fortify is an antonym meaning to strengthen against attack or pressure."
      },
      "galvanize": {
        "en": "to shock or excite someone into taking action",
        "bn": "উদ্দীপ্ত করা",
        "why": "Galvanize means to spur into action, whereas enervate means to drain energy."
      }
    }
  },
  {
    "id": "iba-syn-0140",
    "difficulty": "medium",
    "targetWord": "inept",
    "questionFormat": "replace_underlined",
    "prompt": "Which word could best substitute for \"inept\" in the corporate governance report: \"The board censured the executive committee for their inept handling of the cross-border merger.\"",
    "options": [
      "astute",
      "judicious",
      "exemplary",
      "maladroit"
    ],
    "correctIndex": 3,
    "explanation": "'Inept' means lacking skill or competence. 'Maladroit' means clumsy, incompetent, or unskillful.",
    "partOfSpeech": "adjective",
    "whyItFits": "Maladroit precisely matches inept in describing clumsy or incompetent management.",
    "optionMeta": {
      "astute": {
        "en": "having or showing an ability to accurately assess situations",
        "bn": "চতুর বা বিচক্ষণ",
        "why": "Astute means shrewd and competent, which is an antonym of inept."
      },
      "maladroit": {
        "en": "ineffective or clumsy; unskillful",
        "bn": "দক্ষতাহীন বা অদক্ষ"
      },
      "exemplary": {
        "en": "serving as a desirable model; representing the best of its kind",
        "bn": "অনুকরণীয়",
        "why": "Exemplary means outstandingly good, which contradicts inept."
      },
      "judicious": {
        "en": "having, showing, or done with good judgment or sense",
        "bn": "বিচক্ষণ বা বুদ্ধিমান",
        "why": "Judicious means showing wise judgment, whereas inept implies lack of skill."
      }
    }
  }
];

export const GENERATED_IBA_ANTONYM: CuratedMCQItem[] = [
  {
    "id": "iba-ant-0141",
    "difficulty": "easy",
    "targetWord": "disperse",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"disperse\" as used in: \"Police used tear gas to disperse the aggressive crowd outside the stadium\"?",
    "options": [
      "gather",
      "scatter",
      "spread",
      "dismiss"
    ],
    "correctIndex": 0,
    "explanation": "To disperse means to scatter or move away in different directions; its exact antonym is to gather or bring together.",
    "partOfSpeech": "Verb",
    "whyItFits": "The sentence describes scattering a crowd, so the opposite action is bringing people together.",
    "optionMeta": {
      "gather": {
        "en": "to bring together into one place",
        "bn": "একত্রিত করা"
      },
      "scatter": {
        "en": "to distribute widely",
        "bn": "ছত্রভঙ্গ করা",
        "why": "This is a synonym of the target word, not an antonym."
      },
      "spread": {
        "en": "to open out or extend",
        "bn": "ছড়িয়ে দেওয়া",
        "why": "This is a synonym of the target word in this context."
      },
      "dismiss": {
        "en": "to send away",
        "bn": "বিদায় দেওয়া",
        "why": "This is a near synonym indicating sending individuals away."
      }
    }
  },
  {
    "id": "iba-ant-0142",
    "difficulty": "easy",
    "targetWord": "crude",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of petroleum refinement, which choice stands in sharpest contrast to \"crude\" as used in: \"The refinery processes crude oil into usable gasoline and lubricants\"?",
    "options": [
      "raw",
      "refined",
      "natural",
      "basic"
    ],
    "correctIndex": 1,
    "explanation": "Crude means in a natural or unrefined state; the exact opposite in an industrial context is refined.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Crude oil is unprocessed, making its antonym processed or refined.",
    "optionMeta": {
      "refined": {
        "en": "processed to remove impurities",
        "bn": "পরিশোধিত"
      },
      "raw": {
        "en": "in a natural state",
        "bn": "কাঁচা",
        "why": "This is a synonym meaning unrefined or unprocessed."
      },
      "natural": {
        "en": "existing in nature",
        "bn": "প্রাকৃতিক",
        "why": "This is a synonym sharing the core sense of being unaltered."
      },
      "basic": {
        "en": "forming an essential foundation",
        "bn": "মৌলিক",
        "why": "This relates to simplicity rather than the unrefined state of matter."
      }
    }
  },
  {
    "id": "iba-ant-0143",
    "difficulty": "easy",
    "targetWord": "impede",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"impede\" with which option reverses the meaning of: \"Heavy snowfall is likely to impede traffic on the highway tomorrow morning\"?",
    "options": [
      "hinder",
      "block",
      "help",
      "delay"
    ],
    "correctIndex": 2,
    "explanation": "To impede means to delay or prevent progress; its antonym is to help or facilitate.",
    "partOfSpeech": "Verb",
    "whyItFits": "Snow blocks traffic, so the direct opposite is assisting or facilitating movement.",
    "optionMeta": {
      "help": {
        "en": "to make it easier for someone to do something",
        "bn": "সাহায্য করা"
      },
      "block": {
        "en": "to obstruct an opening or passage",
        "bn": "বাধাগ্রস্ত করা",
        "why": "This is a close synonym of impede, meaning to obstruct."
      },
      "hinder": {
        "en": "to create difficulties resulting in obstruction",
        "bn": "পিছনে ঠেলে দেওয়া বা বাধা দেওয়া",
        "why": "This is a direct synonym indicating obstruction."
      },
      "delay": {
        "en": "to make someone or something late",
        "bn": "বিলম্ব করা",
        "why": "This functions as a synonym describing the slowing down of traffic."
      }
    }
  },
  {
    "id": "iba-ant-0144",
    "difficulty": "easy",
    "targetWord": "murky",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"murky\" as used in: \"Divers could not see anything in the murky waters of the pond\"?",
    "options": [
      "cloudy",
      "dark",
      "turbid",
      "clear"
    ],
    "correctIndex": 3,
    "explanation": "Murky means dark and difficult to see through; its antonym is clear.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The context describes water lacking visibility, so the opposite is transparent or clear water.",
    "optionMeta": {
      "clear": {
        "en": "easy to perceive or see through",
        "bn": "স্বচ্ছ"
      },
      "dark": {
        "en": "with little or no light",
        "bn": "অন্ধকার",
        "why": "This is a synonym matching the lack of visibility implied in murky."
      },
      "turbid": {
        "en": "cloudy or thick with suspended matter",
        "bn": "ঘোলাটে",
        "why": "This is a direct synonym of murky referring to muddy water."
      },
      "cloudy": {
        "en": "opaque or thickened with matter",
        "bn": "মেঘাচ্ছন্ন বা ঘোলা",
        "why": "This is a synonym denoting lack of clarity."
      }
    }
  },
  {
    "id": "iba-ant-0145",
    "difficulty": "easy",
    "targetWord": "scrutinize",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of a financial review, which choice stands in sharpest contrast to \"scrutinize\" as used in: \"Auditors will scrutinize every single receipt submitted by the department\"?",
    "options": [
      "ignore",
      "inspect",
      "examine",
      "analyze"
    ],
    "correctIndex": 0,
    "explanation": "To scrutinize means to examine closely and critically; its antonym is to ignore or pay no attention to.",
    "partOfSpeech": "Verb",
    "whyItFits": "Detailed examination requires careful attention, whereas ignoring is the opposite posture.",
    "optionMeta": {
      "ignore": {
        "en": "to refuse to take notice of",
        "bn": "উপেক্ষা করা"
      },
      "inspect": {
        "en": "to look at closely for flaws",
        "bn": "পরীক্ষা করা",
        "why": "This is a synonym representing careful observation."
      },
      "examine": {
        "en": "to inspect in detail",
        "bn": "যাচাই করা",
        "why": "This is a synonym sharing the core idea of close inspection."
      },
      "analyze": {
        "en": "to examine methodically",
        "bn": "বিশ্লেষণ করা",
        "why": "This is a synonym indicating thorough analytical review."
      }
    }
  },
  {
    "id": "iba-ant-0146",
    "difficulty": "medium",
    "targetWord": "acclimatize",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"acclimatize\" with which option reverses the meaning of: \"Mountaineers must spend a few days at base camp to acclimatize to the thin air\"?",
    "options": [
      "adapt",
      "resist",
      "adjust",
      "habituate"
    ],
    "correctIndex": 1,
    "explanation": "To acclimatize means to get used to a new climate or situation; its antonym is to resist or fail to adapt.",
    "partOfSpeech": "Verb",
    "whyItFits": "The sentence refers to adjusting to an environment, so resisting or failing to adapt is the opposite.",
    "optionMeta": {
      "resist": {
        "en": "to withstand the action or effect of",
        "bn": "প্রতিহত করা"
      },
      "adapt": {
        "en": "to adjust to new conditions",
        "bn": "খাপ খাইয়ে নেওয়া",
        "why": "This is a direct synonym of acclimatize."
      },
      "adjust": {
        "en": "to alter or move slightly to fit",
        "bn": "সামঞ্জস্য করা",
        "why": "This is a synonym referring to making necessary changes for adaptation."
      },
      "habituate": {
        "en": "to make familiar with something through use",
        "bn": "অভ্যস্ত করা",
        "why": "This is a synonym denoting the process of becoming accustomed."
      }
    }
  },
  {
    "id": "iba-ant-0147",
    "difficulty": "medium",
    "targetWord": "coda",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of literary structure, which choice stands in sharpest contrast to \"coda\" as used in: \"The poignant essay ended with a brief coda summarizing the author's lifelong regrets\"?",
    "options": [
      "conclusion",
      "finale",
      "foreword",
      "epilogue"
    ],
    "correctIndex": 2,
    "explanation": "A coda is a closing part or conclusion of a literary work or piece of music; its antonym is a foreword or introduction.",
    "partOfSpeech": "Noun",
    "whyItFits": "A coda is at the very end, whereas a foreword is placed at the beginning.",
    "optionMeta": {
      "foreword": {
        "en": "a short introduction to a book",
        "bn": "ভূমিকা"
      },
      "finale": {
        "en": "the last part of a piece of music or performance",
        "bn": "চূড়ান্ত সমাপ্তি",
        "why": "This is a synonym referring to a concluding part."
      },
      "conclusion": {
        "en": "the end or finish of an event or process",
        "bn": "উপসংহার",
        "why": "This is a synonym indicating the final section."
      },
      "epilogue": {
        "en": "a speech at the end of a play",
        "bn": "উপসংহারমূলক বক্তব্য",
        "why": "This is a synonym referring to the closing remarks."
      }
    }
  },
  {
    "id": "iba-ant-0148",
    "difficulty": "medium",
    "targetWord": "rabble",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"rabble\" as used in: \"The politician warned that an angry rabble had gathered outside the parliament building\"?",
    "options": [
      "throng",
      "mob",
      "crowd",
      "elite"
    ],
    "correctIndex": 3,
    "explanation": "Rabble refers to a noisy, disorderly mob of people; its antonym in social stratification is elite.",
    "partOfSpeech": "Noun",
    "whyItFits": "Rabble denotes a disorderly lower or common mass, while elite represents the select upper tier.",
    "optionMeta": {
      "elite": {
        "en": "a select group that is superior in terms of ability or qualities",
        "bn": "অভিজাত শ্রেণী"
      },
      "mob": {
        "en": "a large, disorderly crowd of people",
        "bn": "উত্তেজিত জনতা",
        "why": "This is a direct synonym of rabble."
      },
      "crowd": {
        "en": "a large number of people gathered together",
        "bn": "জনতা",
        "why": "This is a broader synonym sharing the collective human aspect."
      },
      "throng": {
        "en": "a densely packed crowd of people",
        "bn": "ভিড়",
        "why": "This is a synonym denoting a mass of people."
      }
    }
  },
  {
    "id": "iba-ant-0149",
    "difficulty": "medium",
    "targetWord": "motley",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of group composition, which choice stands in sharpest contrast to \"motley\" as used in: \"The expedition team consisted of a motley crew of scientists, thieves, and adventurers\"?",
    "options": [
      "uniform",
      "varied",
      "diverse",
      "assorted"
    ],
    "correctIndex": 0,
    "explanation": "Motley means incongruously composed of many different types or elements; its antonym is uniform.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Motley implies a mixed, heterogeneous collection, whereas uniform implies being all the same.",
    "optionMeta": {
      "uniform": {
        "en": "remaining the same in all cases and at all times",
        "bn": "সুষম বা একরূপ"
      },
      "varied": {
        "en": "incorporating a number of different types or elements",
        "bn": "বৈচিত্র্যময়",
        "why": "This is a synonym of motley meaning diverse."
      },
      "diverse": {
        "en": "showing a great deal of variety",
        "bn": "বৈচিত্র্যপূর্ণ",
        "why": "This is a synonym indicating variety among members."
      },
      "assorted": {
        "en": "consisting of various types mixed together",
        "bn": "মিশ্রিত",
        "why": "This is a synonym denoting a collection of different things."
      }
    }
  },
  {
    "id": "iba-ant-0150",
    "difficulty": "medium",
    "targetWord": "misdemeanor",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"misdemeanor\" with which option reverses the meaning of: \"The young offender was charged with a minor misdemeanor rather than a major offense\"?",
    "options": [
      "infraction",
      "felony",
      "transgression",
      "peccadillo"
    ],
    "correctIndex": 1,
    "explanation": "A misdemeanor is a minor wrongdoing or crime; its legal antonym for a serious crime is a felony.",
    "partOfSpeech": "Noun",
    "whyItFits": "The sentence contrasts a minor crime with a major offense, making felony the precise legal antonym.",
    "optionMeta": {
      "felony": {
        "en": "a crime typically involving violence, regarded as more serious than a misdemeanor",
        "bn": "গুরুতর অপরাধ"
      },
      "infraction": {
        "en": "a petty violation of a law or rule",
        "bn": "আইন লঙ্ঘন",
        "why": "This is a synonym denoting a minor violation."
      },
      "transgression": {
        "en": "an act that goes against a law or rule",
        "bn": "অপরাধ বা লংঘন",
        "why": "This is a synonym referring to a general offense."
      },
      "peccadillo": {
        "en": "a relatively minor fault or sin",
        "bn": "ছোটখাটো পাপ বা ভুল",
        "why": "This is a synonym meaning a slight offense."
      }
    }
  },
  {
    "id": "iba-ant-0151",
    "difficulty": "medium",
    "targetWord": "obviate",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"obviate\" as used in: \"The new software updates will obviate the need for manual data entry\"?",
    "options": [
      "preclude",
      "prevent",
      "cause",
      "forestall"
    ],
    "correctIndex": 2,
    "explanation": "To obviate means to remove the need for or make unnecessary; its antonym is to cause or make necessary.",
    "partOfSpeech": "Verb",
    "whyItFits": "Obviating eliminates a requirement, whereas causing brings that requirement into being.",
    "optionMeta": {
      "cause": {
        "en": "to make something happen",
        "bn": "কারণ হওয়া"
      },
      "prevent": {
        "en": "to keep something from happening",
        "bn": "প্রতিরোধ করা",
        "why": "This aligns closely with the eliminative function of obviate."
      },
      "preclude": {
        "en": "to prevent from happening",
        "bn": "বর্জন করা",
        "why": "This functions similarly to obviate by making something unnecessary or impossible."
      },
      "forestall": {
        "en": "to prevent or obstruct by taking advance action",
        "bn": "অগ্রিম বাধা দেওয়া",
        "why": "This is a near synonym indicating preemptive prevention."
      }
    }
  },
  {
    "id": "iba-ant-0152",
    "difficulty": "hard",
    "targetWord": "alacrity",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of workplace performance, which choice stands in sharpest contrast to \"alacrity\" as used in: \"She accepted the challenging project with remarkable alacrity and enthusiasm\"?",
    "options": [
      "dispatch",
      "celerity",
      "promptness",
      "reluctance"
    ],
    "correctIndex": 3,
    "explanation": "Alacrity means brisk and cheerful readiness or eagerness; its antonym is reluctance or unwillingness.",
    "partOfSpeech": "Noun",
    "whyItFits": "Accepting a task with alacrity shows eagerness, whereas reluctance denotes hesitant unwillingness.",
    "optionMeta": {
      "reluctance": {
        "en": "unwillingness and hesitation",
        "bn": "অনিচ্ছা"
      },
      "celerity": {
        "en": "swiftness of movement",
        "bn": "দ্রুততা",
        "why": "This is a synonym of alacrity referring to speed."
      },
      "promptness": {
        "en": "the quality of acting without delay",
        "bn": "তৎপরতা",
        "why": "This is a synonym denoting quick readiness."
      },
      "dispatch": {
        "en": "promptness and efficiency in dealing with a task",
        "bn": "তৎপরতার সাথে সম্পন্ন করা",
        "why": "This is a synonym implying swift and eager execution."
      }
    }
  },
  {
    "id": "iba-ant-0153",
    "difficulty": "hard",
    "targetWord": "pathos",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"pathos\" with which option reverses the meaning of: \"The film's final scene was filled with such deep pathos that many viewers wept\"?",
    "options": [
      "cheer",
      "tragedy",
      "piteousness",
      "melancholy"
    ],
    "correctIndex": 0,
    "explanation": "Pathos is a quality that evokes pity, sadness, or sorrow; its antonym is cheer or joyfulness.",
    "partOfSpeech": "Noun",
    "whyItFits": "Pathos evokes sorrow and weeping, making cheer its direct emotional opposite.",
    "optionMeta": {
      "cheer": {
        "en": "good spirits or joyful emotion",
        "bn": "উল্লাস বা আনন্দ"
      },
      "tragedy": {
        "en": "an event causing great suffering and distress",
        "bn": "ট্র্যাজেডি বা বিয়োগান্তক ঘটনা",
        "why": "This is a synonym sharing the sorrowful nature of pathos."
      },
      "piteousness": {
        "en": "the quality of inspiring pity",
        "bn": "করুণ ভাব",
        "why": "This is a direct synonym of pathos."
      },
      "melancholy": {
        "en": "a feeling of pensive sadness",
        "bn": "বিষাদ",
        "why": "This is a synonym reflecting the sad tone of the scene."
      }
    }
  },
  {
    "id": "iba-ant-0154",
    "difficulty": "hard",
    "targetWord": "salacious",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of journalistic standards, which choice stands in sharpest contrast to \"salacious\" as used in: \"The tabloid was criticized for publishing salacious details about the celebrity's private life\"?",
    "options": [
      "lewd",
      "decent",
      "lustful",
      "indecent"
    ],
    "correctIndex": 1,
    "explanation": "Salacious means treating sexual matters in an indecent, lewd, or inappropriate way; its antonym is decent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Salacious content is inappropriate and lewd, whereas decent content adheres to moral standards.",
    "optionMeta": {
      "decent": {
        "en": "conforming to accepted standards of respectable behavior",
        "bn": "শালীন বা ভদ্র"
      },
      "lewd": {
        "en": "crude and offensive in a sexual way",
        "bn": "অশালীন",
        "why": "This is a direct synonym of salacious."
      },
      "lustful": {
        "en": "having or showing strong feelings of sexual desire",
        "bn": "কামাসক্ত",
        "why": "This is a synonym reflecting inappropriate sexual focus."
      },
      "indecent": {
        "en": "not conforming with generally accepted standards of morality",
        "bn": "অসদাচরণমূলক বা অশালীন",
        "why": "This is a synonym meaning offensive to moral standards."
      }
    }
  },
  {
    "id": "iba-ant-0155",
    "difficulty": "easy",
    "targetWord": "candid",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"candid\" as used in: \"The corporate director was remarkably candid about the quarterly financial losses\"?",
    "options": [
      "timid",
      "verbose",
      "dishonest",
      "harsh"
    ],
    "correctIndex": 2,
    "explanation": "Candid means honest and open. Its antonym is dishonest.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The sentence describes truthful disclosure, making dishonesty the direct antonym.",
    "optionMeta": {
      "dishonest": {
        "en": "deceitful or lacking integrity",
        "bn": "অসৎ"
      },
      "verbose": {
        "en": "using more words than needed",
        "bn": "শব্দবহুল",
        "why": "Verbose relates to wordiness rather than truthfulness or its direct opposite."
      },
      "timid": {
        "en": "showing a lack of courage",
        "bn": "ভীতু",
        "why": "Timid refers to lack of bravery, not the opposite of being honest and straightforward."
      },
      "harsh": {
        "en": "unpleasantly rough or severe",
        "bn": "কঠোর",
        "why": "Harsh describes severity of tone or texture rather than untruthfulness."
      }
    }
  },
  {
    "id": "iba-ant-0156",
    "difficulty": "easy",
    "targetWord": "vile",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of public behavior, which choice stands in sharpest contrast to \"vile\" as used in: \"The committee condemned the vile remarks made during the assembly\"?",
    "options": [
      "scanty",
      "complex",
      "modest",
      "pleasant"
    ],
    "correctIndex": 3,
    "explanation": "Vile means extremely unpleasant or wicked. Its antonym is pleasant.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Vile denotes severe moral or sensory unpleasantness, which is contrasted by pleasant.",
    "optionMeta": {
      "pleasant": {
        "en": "giving a sense of happy satisfaction",
        "bn": "আনন্দদায়ক"
      },
      "complex": {
        "en": "consisting of many interconnected parts",
        "bn": "জটিল",
        "why": "Complex refers to intricacy, which has no direct relation to moral wickedness."
      },
      "modest": {
        "en": "unassuming in the estimation of one's abilities",
        "bn": "বিনীত",
        "why": "Modest describes humility, whereas vile describes extreme unpleasantness."
      },
      "scanty": {
        "en": "small or insufficient in quantity",
        "bn": "অপ্রতুল",
        "why": "Scanty relates to small quantity rather than moral quality."
      }
    }
  },
  {
    "id": "iba-ant-0157",
    "difficulty": "easy",
    "targetWord": "suffice",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"suffice\" with which option reverses the meaning of: \"A single copy of the audit report will suffice for the tax authorities\"?",
    "options": [
      "lack",
      "surpass",
      "diminish",
      "delay"
    ],
    "correctIndex": 0,
    "explanation": "Suffice means to be enough. Its antonym is lack or fall short.",
    "partOfSpeech": "Verb",
    "whyItFits": "To suffice means to be adequate, whereas to lack means to be deficient.",
    "optionMeta": {
      "lack": {
        "en": "be deficient in or fail to have",
        "bn": "ঘাটতি থাকা"
      },
      "surpass": {
        "en": "exceed; be greater than",
        "bn": "অতিক্রম করা",
        "why": "Surpass means to exceed, which is a degree variation rather than the core antonym of being enough."
      },
      "diminish": {
        "en": "make or become less",
        "bn": "হ্রাস পাওয়া",
        "why": "Diminish means to decrease in size or scope, not to be insufficient."
      },
      "delay": {
        "en": "make someone or something late",
        "bn": "বিলম্ব করা",
        "why": "Delay relates to time management rather than adequacy of resources."
      }
    }
  },
  {
    "id": "iba-ant-0158",
    "difficulty": "easy",
    "targetWord": "scanty",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"scanty\" as used in: \"The investigators found only scanty evidence at the abandoned warehouse\"?",
    "options": [
      "hidden",
      "abundant",
      "reliable",
      "formal"
    ],
    "correctIndex": 1,
    "explanation": "Scanty means barely enough or meager. Its antonym is abundant.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Scanty denotes meager supply, while abundant indicates a plentiful amount.",
    "optionMeta": {
      "abundant": {
        "en": "existing or available in large quantities",
        "bn": "প্রচুর"
      },
      "hidden": {
        "en": "kept out of sight",
        "bn": "লুকানো",
        "why": "Hidden relates to visibility rather than quantity."
      },
      "reliable": {
        "en": "consistently good in quality or performance",
        "bn": "নির্ভরযোগ্য",
        "why": "Reliable pertains to trustworthiness rather than abundance."
      },
      "formal": {
        "en": "done in accordance with rules or convention",
        "bn": "আনুষ্ঠানিক",
        "why": "Formal refers to protocol rather than volume."
      }
    }
  },
  {
    "id": "iba-ant-0159",
    "difficulty": "easy",
    "targetWord": "preclude",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of policy guidelines, which choice stands in sharpest contrast to \"preclude\" as used in: \"Strict regulations preclude any conflict of interest among board members\"?",
    "options": [
      "predict",
      "hinder",
      "allow",
      "support"
    ],
    "correctIndex": 2,
    "explanation": "Preclude means to prevent or make impossible. Its antonym is allow.",
    "partOfSpeech": "Verb",
    "whyItFits": "Preclude stops an action from happening, whereas allow permits it.",
    "optionMeta": {
      "allow": {
        "en": "give permission for or permit",
        "bn": "অনুমতি দেওয়া"
      },
      "hinder": {
        "en": "create difficulties for, resulting in delay",
        "bn": "বাধাগ্রস্ত করা",
        "why": "Hinder is a synonym or near-synonym, meaning to slow down, not the opposite."
      },
      "predict": {
        "en": "estimate or forecast something",
        "bn": "ভবিষ্যদ্বাণী করা",
        "why": "Predict deals with foreseeing events, not permitting them."
      },
      "support": {
        "en": "bear all or part of the weight of",
        "bn": "সমর্থন করা",
        "why": "Support means to back up, which does not directly reverse prevention."
      }
    }
  },
  {
    "id": "iba-ant-0160",
    "difficulty": "medium",
    "targetWord": "scuttle",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"scuttle\" with which option reverses the meaning of: \"The management decided to scuttle the unprofitable project before the fiscal year ended\"?",
    "options": [
      "abandon",
      "prolong",
      "hasten",
      "foster"
    ],
    "correctIndex": 3,
    "explanation": "Scuttle here means to deliberately sink or ruin/discard a plan. Its antonym is to foster or nurture.",
    "partOfSpeech": "Verb",
    "whyItFits": "To scuttle a project means to wreck it, whereas fostering nurtures and promotes it.",
    "optionMeta": {
      "foster": {
        "en": "encourage or promote the development of",
        "bn": "লালনপালন করা"
      },
      "prolong": {
        "en": "extend the duration of",
        "bn": "দীর্ঘায়িত করা",
        "why": "Prolong deals with stretching out time rather than actively nurturing and building up a venture."
      },
      "hasten": {
        "en": "be quick to do something",
        "bn": "ত্বরান্বিত করা",
        "why": "Hasten means to speed up, which does not reverse the destruction of a project."
      },
      "abandon": {
        "en": "cease to support or look after",
        "bn": "পরিত্যাগ করা",
        "why": "Abandon is a synonym of scuttle in the context of discarding a project."
      }
    }
  },
  {
    "id": "iba-ant-0161",
    "difficulty": "medium",
    "targetWord": "inundate",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"inundate\" as used in: \"Customer service representatives were inundated with complaints following the system outage\"?",
    "options": [
      "drain",
      "supply",
      "overwhelm",
      "praise"
    ],
    "correctIndex": 0,
    "explanation": "Inundate means to flood or overwhelm with an excessive amount. Its antonym is drain.",
    "partOfSpeech": "Verb",
    "whyItFits": "Inundating implies filling to excess, while draining removes or depletes.",
    "optionMeta": {
      "drain": {
        "en": "cause the water or other liquid in to run out",
        "bn": "নিষ্কাশন করা"
      },
      "supply": {
        "en": "make available for use",
        "bn": "সরবরাহ করা",
        "why": "Supply means to provide, which lacks the privative contrast of draining an excess."
      },
      "overwhelm": {
        "en": "bury or drown beneath a huge mass",
        "bn": "অভিভূত করা",
        "why": "Overwhelm is a direct synonym of inundate, not an antonym."
      },
      "praise": {
        "en": "express warm approval or admiration of",
        "bn": "প্রশংসা করা",
        "why": "Praise is evaluative rather than quantitative like flooding or draining."
      }
    }
  },
  {
    "id": "iba-ant-0162",
    "difficulty": "medium",
    "targetWord": "partner",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of corporate rivalry, which choice stands in sharpest contrast to \"partner\" as used in: \"The two firms became a strategic partner in developing the new software\"?",
    "options": [
      "associate",
      "opponent",
      "customer",
      "subordinate"
    ],
    "correctIndex": 1,
    "explanation": "Partner implies cooperation and alliance. Its sharpest antonym here is opponent.",
    "partOfSpeech": "Noun",
    "whyItFits": "A partner works collaboratively, whereas an opponent competes against.",
    "optionMeta": {
      "opponent": {
        "en": "someone who competes against another",
        "bn": "প্রতিদ্বন্দ্বী"
      },
      "associate": {
        "en": "someone connected with another professionally",
        "bn": "সহকর্মী",
        "why": "Associate is a synonym denoting a colleague or collaborator."
      },
      "customer": {
        "en": "a person who buys goods or services",
        "bn": "গ্রাহক",
        "why": "A customer is a client, which is a commercial role rather than a direct adversarial opposite."
      },
      "subordinate": {
        "en": "lower in rank or position",
        "bn": "অধীনস্থ",
        "why": "Subordinate denotes hierarchy rather than competitive opposition."
      }
    }
  },
  {
    "id": "iba-ant-0163",
    "difficulty": "medium",
    "targetWord": "contingent",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"contingent\" with which option reverses the meaning of: \"The bonus payment was contingent upon meeting annual sales quotas\"?",
    "options": [
      "uncertain",
      "dependent",
      "independent",
      "mandatory"
    ],
    "correctIndex": 2,
    "explanation": "Contingent means dependent on something else. Its antonym is independent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Contingent signifies conditional reliance, whereas independent means unconditional.",
    "optionMeta": {
      "independent": {
        "en": "free from outside control or influence",
        "bn": "স্বনির্ভর"
      },
      "dependent": {
        "en": "requiring someone or something for financial support",
        "bn": "নির্ভরশীল",
        "why": "Dependent is a direct synonym of contingent, meaning conditional."
      },
      "uncertain": {
        "en": "not able to be relied on",
        "bn": "অনির্দিষ্ট",
        "why": "Uncertain deals with predictability rather than structural conditionality."
      },
      "mandatory": {
        "en": "required by law or rules",
        "bn": "বাধ্যতামূলক",
        "why": "Mandatory means compulsory, but independent is the structural antonym for being conditioned on external factors."
      }
    }
  },
  {
    "id": "iba-ant-0164",
    "difficulty": "medium",
    "targetWord": "dirge",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"dirge\" as used in: \"The memorial service concluded with a mournful dirge played on the flute\"?",
    "options": [
      "sonnet",
      "soliloquy",
      "eulogy",
      "anthem"
    ],
    "correctIndex": 3,
    "explanation": "A dirge is a mournful song for the dead. Its antonym in musical/celebratory tone is an anthem.",
    "partOfSpeech": "Noun",
    "whyItFits": "A dirge is sorrowful and funereal, whereas an anthem is uplifting and celebratory.",
    "optionMeta": {
      "anthem": {
        "en": "a rousing or uplifting song identified with a group",
        "bn": "সংগীত"
      },
      "soliloquy": {
        "en": "an act of speaking one's thoughts aloud when by oneself",
        "bn": "স্বগতউক্তি",
        "why": "Soliloquy refers to dramatic speech, not a musical composition."
      },
      "eulogy": {
        "en": "a speech or piece of writing that praises someone highly",
        "bn": "প্রশংসামূলক বক্তব্য",
        "why": "Eulogy is a speech praising someone, whereas a dirge is a song of mourning."
      },
      "sonnet": {
        "en": "a poem of fourteen lines using any of a number of formal rhyme schemes",
        "bn": "সনেট কবিতা",
        "why": "Sonnet is a poetic structural form rather than an antonym reflecting opposite mood."
      }
    }
  },
  {
    "id": "iba-ant-0165",
    "difficulty": "medium",
    "targetWord": "bucolic",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of living environments, which choice stands in sharpest contrast to \"bucolic\" as used in: \"They left the bustling metropolis for a bucolic village in the countryside\"?",
    "options": [
      "urban",
      "barren",
      "chaotic",
      "formal"
    ],
    "correctIndex": 0,
    "explanation": "Bucolic means rural and peaceful. Its antonym is urban (city-oriented).",
    "partOfSpeech": "Adjective",
    "whyItFits": "Bucolic describes pleasant rural settings, directly opposed by urban environments.",
    "optionMeta": {
      "urban": {
        "en": "in, relating to, or characteristic of a city or town",
        "bn": "শহুরে"
      },
      "barren": {
        "en": "too poor to produce much or any vegetation",
        "bn": "অনুৎপাদনশীল",
        "why": "Barren refers to land infertility, not city versus country life."
      },
      "chaotic": {
        "en": "in a state of complete confusion and disorder",
        "bn": "বিশৃঙ্খল",
        "why": "Chaotic relates to disorder, whereas bucolic specifically means rural rather than just peaceful."
      },
      "formal": {
        "en": "done in accordance with convention",
        "bn": "আনুষ্ঠানিক",
        "why": "Formal has no relation to geographic setting."
      }
    }
  },
  {
    "id": "iba-ant-0166",
    "difficulty": "hard",
    "targetWord": "mendicant",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"mendicant\" with which option reverses the meaning of: \"The city streets were crowded with mendicant travelers seeking daily sustenance\"?",
    "options": [
      "independent",
      "wealthy",
      "generous",
      "arrogant"
    ],
    "correctIndex": 1,
    "explanation": "A mendicant is a beggar. Its antonym is someone who is wealthy.",
    "partOfSpeech": "Noun",
    "whyItFits": "Mendicant denotes poverty and begging, whereas wealthy denotes financial abundance.",
    "optionMeta": {
      "wealthy": {
        "en": "having a great deal of money, resources, or assets",
        "bn": "ধনী"
      },
      "independent": {
        "en": "free from outside control",
        "bn": "স্বাধীন",
        "why": "Independent refers to autonomy rather than direct economic status."
      },
      "generous": {
        "en": "showing a readiness to give more of something",
        "bn": "উদার",
        "why": "Generous describes a giving nature, not the opposite of being a beggar."
      },
      "arrogant": {
        "en": "having an exaggerated sense of one's own importance",
        "bn": "অহংকারী",
        "why": "Arrogant is a personality trait rather than an economic antonym to a beggar."
      }
    }
  },
  {
    "id": "iba-ant-0167",
    "difficulty": "hard",
    "targetWord": "loquacious",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of a formal diplomatic meeting, which choice stands in sharpest contrast to \"loquacious\" as used in: \"Unlike his loquacious colleague, the ambassador kept his remarks brief and focused\"?",
    "options": [
      "simple",
      "guarded",
      "quiet",
      "hostile"
    ],
    "correctIndex": 2,
    "explanation": "Loquacious means talking a lot. Its antonym is quiet or taciturn.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Loquacious denotes talkativeness, which is directly opposed by being quiet.",
    "optionMeta": {
      "quiet": {
        "en": "making little or no noise or talk",
        "bn": "চুপচাপ"
      },
      "guarded": {
        "en": "cautious and having possible reservations",
        "bn": "সতর্ক",
        "why": "Guarded describes cautious demeanor rather than verbal volume or verbosity."
      },
      "simple": {
        "en": "easily understood or done",
        "bn": "সহজ",
        "why": "Simple pertains to complexity, not speech quantity."
      },
      "hostile": {
        "en": "unfriendly or aggressive",
        "bn": "শত্রুতাপূর্ণ",
        "why": "Hostile describes disposition rather than speech habits."
      }
    }
  },
  {
    "id": "iba-ant-0168",
    "difficulty": "hard",
    "targetWord": "zealot",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"zealot\" as used in: \"The fiscal policy was designed by a pragmatic moderate rather than a rigid zealot\"?",
    "options": [
      "pioneer",
      "critic",
      "novice",
      "moderate"
    ],
    "correctIndex": 3,
    "explanation": "A zealot is an extreme enthusiast. Its antonym is a moderate.",
    "partOfSpeech": "Noun",
    "whyItFits": "A zealot displays fanatical extremism, whereas a moderate takes a balanced, middle-ground approach.",
    "optionMeta": {
      "moderate": {
        "en": "average in amount, intensity, quality, or degree",
        "bn": "মধ্যপন্থী"
      },
      "critic": {
        "en": "someone who expresses an unfavorable opinion",
        "bn": "সমালোচক",
        "why": "A critic evaluates or finds fault, not necessarily embodying the middle ground of extremism."
      },
      "novice": {
        "en": "a person new to or inexperienced in a field",
        "bn": "নবীন",
        "why": "Novice refers to experience level rather than ideological extremism."
      },
      "pioneer": {
        "en": "a person who is the first to explore or settle",
        "bn": "পথিকৃৎ",
        "why": "Pioneer relates to innovation and early entry, not moderation."
      }
    }
  },
  {
    "id": "iba-ant-0169",
    "difficulty": "easy",
    "targetWord": "increment",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"increment\" with which option reverses the meaning of: \"The employee received a small increment in his monthly salary\"?",
    "options": [
      "reduction",
      "addition",
      "extension",
      "promotion"
    ],
    "correctIndex": 0,
    "explanation": "Increment refers to an increase or addition. Reduction is the exact antonym representing a decrease.",
    "partOfSpeech": "Noun",
    "whyItFits": "Reduction directly reverses the upward movement denoted by an increment.",
    "optionMeta": {
      "reduction": {
        "en": "a decrease or lowering in size or amount",
        "bn": "হ্রাস বা কমানো"
      },
      "addition": {
        "en": "the action of adding something to something else",
        "bn": "সংযোজন বা বৃদ্ধি",
        "why": "This is a synonym of increment, not an antonym."
      },
      "extension": {
        "en": "an act of making something longer or larger",
        "bn": "সম্প্রসারণ বা বর্ধিতকরণ",
        "why": "This relates to length or duration rather than a monetary increase."
      },
      "promotion": {
        "en": "advancement in rank or position",
        "bn": "পদোন্নতি",
        "why": "This denotes a career advancement rather than a direct financial decrease."
      }
    }
  },
  {
    "id": "iba-ant-0170",
    "difficulty": "easy",
    "targetWord": "meager",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"meager\" as used in: \"The flood victims survived on meager rations for weeks\"?",
    "options": [
      "scarce",
      "ample",
      "paltry",
      "sparse"
    ],
    "correctIndex": 1,
    "explanation": "Meager means lacking in quantity or quality. Ample means enough or more than enough, serving as its antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Ample provides the direct contrast denoting abundance against insufficiency.",
    "optionMeta": {
      "ample": {
        "en": "enough or more than enough; plentiful",
        "bn": "প্রচুর বা যথেষ্ট"
      },
      "scarce": {
        "en": "insufficient for the demand",
        "bn": "দুর্লভ বা অপর্যাপ্ত",
        "why": "This is a synonym of meager, not an antonym."
      },
      "paltry": {
        "en": "small or meager",
        "bn": "নগণ্য বা তুচ্ছ",
        "why": "This shares the same deficient meaning as meager."
      },
      "sparse": {
        "en": "thinly dispersed or scattered",
        "bn": "বিরল বা বিক্ষিপ্ত",
        "why": "This is synonymous with meager in describing sparse amounts."
      }
    }
  },
  {
    "id": "iba-ant-0171",
    "difficulty": "easy",
    "targetWord": "optimist",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of personal outlook, which choice stands in sharpest contrast to \"optimist\" in the sentence: \"As a lifelong optimist, she believed the project would ultimately succeed\"?",
    "options": [
      "idealist",
      "enthusiast",
      "pessimist",
      "critic"
    ],
    "correctIndex": 2,
    "explanation": "An optimist expects favorable outcomes, whereas a pessimist anticipates the worst, making it the direct antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Pessimist represents the exact psychological opposition to an optimist.",
    "optionMeta": {
      "pessimist": {
        "en": "a person who tends to see the worst aspect of things",
        "bn": "হতাশাবাদী বা নৈরাশ্যবাদী"
      },
      "enthusiast": {
        "en": "a person who is very interested in a particular activity or subject",
        "bn": "উৎসাহী ব্যক্তি",
        "why": "An enthusiast shows keen interest, which aligns more closely with optimism than opposing it."
      },
      "idealist": {
        "en": "someone guided by ideals rather than practical considerations",
        "bn": "আদর্শবাদী",
        "why": "An idealist focuses on perfection, which differs from a pessimist's gloomy outlook."
      },
      "critic": {
        "en": "a person who expresses disapproval",
        "bn": "সমালোচক",
        "why": "A critic evaluates things, which does not directly oppose a hopeful outlook."
      }
    }
  },
  {
    "id": "iba-ant-0172",
    "difficulty": "easy",
    "targetWord": "curtail",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"curtail\" with which option reverses the meaning of: \"The administration decided to curtail public spending during the crisis\"?",
    "options": [
      "truncate",
      "reduce",
      "abridge",
      "extend"
    ],
    "correctIndex": 3,
    "explanation": "Curtail means to restrict or reduce. Extend means to lengthen or increase, reversing the meaning.",
    "partOfSpeech": "Verb",
    "whyItFits": "Extend opposes the restrictive nature of curtailing.",
    "optionMeta": {
      "extend": {
        "en": "to make longer or larger; to prolong",
        "bn": "বর্দ্ধিত করা বা দীর্ঘায়িত করা"
      },
      "reduce": {
        "en": "to make smaller or less in amount",
        "bn": "হ্রাস করা",
        "why": "This is a synonym of curtail, not an antonym."
      },
      "abridge": {
        "en": "to shorten a piece of writing without losing the sense",
        "bn": "সংক্ষিপ্ত করা",
        "why": "This means to cut short, serving as a synonym."
      },
      "truncate": {
        "en": "to shorten by cutting off the top or end",
        "bn": "কেটে ছোট করা",
        "why": "This shares the same restrictive meaning as curtail."
      }
    }
  },
  {
    "id": "iba-ant-0173",
    "difficulty": "easy",
    "targetWord": "bondage",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"bondage\" as used in: \"The historical novel depicts the struggle of people breaking free from centuries of bondage\"?",
    "options": [
      "freedom",
      "slavery",
      "servitude",
      "captivity"
    ],
    "correctIndex": 0,
    "explanation": "Bondage refers to the state of being a slave or captive. Freedom is the state of being free, making it the antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Freedom directly counters the confinement implied by bondage.",
    "optionMeta": {
      "freedom": {
        "en": "the power or right to act, speak, or think as one wants",
        "bn": "স্বাধীনতা"
      },
      "slavery": {
        "en": "the state of being a legal slave",
        "bn": "দাসত্ব",
        "why": "This is a direct synonym of bondage, not an antonym."
      },
      "servitude": {
        "en": "the state of being a slave or completely subject to someone",
        "bn": "পরিনির নির্ভরতা বা দাসত্ব",
        "why": "This shares the same meaning of forced submission."
      },
      "captivity": {
        "en": "the state of being imprisoned or confined",
        "bn": "বন্দিদশা",
        "why": "This is synonymous with bondage in context."
      }
    }
  },
  {
    "id": "iba-ant-0174",
    "difficulty": "medium",
    "targetWord": "adept",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of professional skills, which choice stands in sharpest contrast to \"adept\" in: \"Despite being a newcomer, she proved remarkably adept at handling complex negotiations\"?",
    "options": [
      "proficient",
      "clumsy",
      "skillful",
      "expert"
    ],
    "correctIndex": 1,
    "explanation": "Adept means highly skilled or expert. Clumsy means awkward or lacking skill, providing the precise antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Clumsy contrasts with the high competence implied by adept.",
    "optionMeta": {
      "clumsy": {
        "en": "awkward in movement or action; lacking dexterity",
        "bn": "দক্ষতাহীন বা আনাড়ি"
      },
      "proficient": {
        "en": "competent or skilled in doing or using something",
        "bn": "দক্ষ",
        "why": "This is a synonym of adept, not an antonym."
      },
      "skillful": {
        "en": "having or showing skill",
        "bn": "দক্ষ",
        "why": "This shares the exact positive capability meaning as adept."
      },
      "expert": {
        "en": "having a comprehensive and authoritative knowledge",
        "bn": "বিশেষজ্ঞ",
        "why": "This is synonymous with adept in skill level."
      }
    }
  },
  {
    "id": "iba-ant-0175",
    "difficulty": "medium",
    "targetWord": "untenable",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"untenable\" with which option reverses the meaning of: \"The CEO's defense of the failing policy was proven entirely untenable during the board meeting\"?",
    "options": [
      "unsupported",
      "indefensible",
      "tenable",
      "fragile"
    ],
    "correctIndex": 2,
    "explanation": "Untenable means unable to be maintained or defended. Tenable means defensible, thereby reversing the meaning.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Tenable affirms the argument's capability of being successfully defended.",
    "optionMeta": {
      "tenable": {
        "en": "able to be maintained or defended against attack or objection",
        "bn": "যুক্তিযুক্ত বা সমর্থনযোগ্য"
      },
      "indefensible": {
        "en": "not justifiable by argument",
        "bn": "অমর্যাদাকর বা অনির্দেশ্য",
        "why": "This is a direct synonym of untenable."
      },
      "unsupported": {
        "en": "not provided with evidence or backing",
        "bn": "সমর্থনহীন",
        "why": "This aligns closely with the unproven nature of an untenable claim."
      },
      "fragile": {
        "en": "easily broken or damaged",
        "bn": "ভঙ্গুর",
        "why": "This describes physical delicacy rather than logical defensibility."
      }
    }
  },
  {
    "id": "iba-ant-0176",
    "difficulty": "medium",
    "targetWord": "homogeneous",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of demographic studies, which choice stands in sharpest contrast to \"homogeneous\" as used in: \"The research team noted that the sample group was surprisingly homogeneous\"?",
    "options": [
      "identical",
      "uniform",
      "consistent",
      "heterogeneous"
    ],
    "correctIndex": 3,
    "explanation": "Homogeneous means consisting of parts of the same kind. Heterogeneous means diverse in character or content, serving as its antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Heterogeneous directly opposes the uniformity of a homogeneous group.",
    "optionMeta": {
      "heterogeneous": {
        "en": "diverse in character or content",
        "bn": "বৈচিত্র্যময় বা অসমসত্ত্ব"
      },
      "uniform": {
        "en": "remaining the same in all cases and at all times",
        "bn": "একরূপ বা অভিন্ন",
        "why": "This is a synonym of homogeneous, indicating sameness."
      },
      "consistent": {
        "en": "acting or done in the same way over time",
        "bn": "সংগত বা সুসংহত",
        "why": "This relates to regularity rather than structural diversity."
      },
      "identical": {
        "en": "similar in every detail",
        "bn": "অক্ষরান্ত্র বা অবিকল",
        "why": "This means exactly the same, reinforcing homogeneity."
      }
    }
  },
  {
    "id": "iba-ant-0177",
    "difficulty": "medium",
    "targetWord": "apologetic",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"apologetic\" as used in: \"Despite the major error, the manager remained entirely apologetic throughout the inquiry\"?",
    "options": [
      "unrepentant",
      "remorseful",
      "contrite",
      "regretful"
    ],
    "correctIndex": 0,
    "explanation": "Apologetic means showing regret for a fault. Unrepentant means showing no regret or remorse, making it the correct antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Unrepentant completely rejects the remorse expressed by an apologetic stance.",
    "optionMeta": {
      "unrepentant": {
        "en": "showing no shame or regret about one's actions or attitudes",
        "bn": "অনুতাপহীন বা অপরাধবোধহীন"
      },
      "remorseful": {
        "en": "filled with remorse or guilty regret",
        "bn": "অনুতপ্ত",
        "why": "This is a direct synonym of apologetic."
      },
      "contrite": {
        "en": "feeling or expressing remorse or penitence",
        "bn": "পাপবোধে অনুতপ্ত",
        "why": "This shares the same penitent meaning as apologetic."
      },
      "regretful": {
        "en": "feeling or showing regret",
        "bn": "দুঃখিত",
        "why": "This is synonymous with having an apologetic attitude."
      }
    }
  },
  {
    "id": "iba-ant-0178",
    "difficulty": "medium",
    "targetWord": "surrogate",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"surrogate\" with which option reverses the meaning of: \"The board appointed a surrogate to make decisions during the director's absence\"?",
    "options": [
      "deputy",
      "original",
      "proxy",
      "substitute"
    ],
    "correctIndex": 1,
    "explanation": "A surrogate is a substitute or replacement. The original person themselves stands in direct contrast as the primary authority.",
    "partOfSpeech": "Noun",
    "whyItFits": "Original points to the primary principal rather than a replacement proxy.",
    "optionMeta": {
      "original": {
        "en": "present from the beginning; first or primary source",
        "bn": "মূল বা আসল"
      },
      "deputy": {
        "en": "a person appointed as a substitute with power to act",
        "bn": "প্রতিনিধি বা সহায়ক",
        "why": "This is a synonym of surrogate, not an antonym."
      },
      "proxy": {
        "en": "a figure that can be used to represent the value of something in a calculation",
        "bn": "প্রক্সি বা প্রতিনিধি",
        "why": "This functions as a synonym meaning substitute."
      },
      "substitute": {
        "en": "a person or thing acting or serving in place of another",
        "bn": "বিকল্প",
        "why": "This is the direct definition and synonym of surrogate."
      }
    }
  },
  {
    "id": "iba-ant-0179",
    "difficulty": "medium",
    "targetWord": "charade",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of institutional transparency, which choice stands in sharpest contrast to \"charade\" in: \"The committee exposed the entire negotiation process as a meaningless charade\"?",
    "options": [
      "masquerade",
      "pretense",
      "reality",
      "farce"
    ],
    "correctIndex": 2,
    "explanation": "A charade is an absurd pretense or false show. Reality represents genuine truth and substance, serving as its antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Reality directly counters the deceptive facade of a charade.",
    "optionMeta": {
      "reality": {
        "en": "the state of things as they actually exist",
        "bn": "বাস্তবতা বা সত্যতা"
      },
      "pretense": {
        "en": "an attempt to make something that is not the case appear true",
        "bn": "ভান বা কপটতা",
        "why": "This is a direct synonym of charade."
      },
      "masquerade": {
        "en": "a false show or pretense",
        "bn": "ছদ্মবেশ বা কপট আচরণ",
        "why": "This shares the deceitful connotation of charade."
      },
      "farce": {
        "en": "an absurd event or comic dramatic work",
        "bn": "প্রহসন",
        "why": "This is synonymous with an empty, ridiculous show."
      }
    }
  },
  {
    "id": "iba-ant-0180",
    "difficulty": "hard",
    "targetWord": "infinitesimal",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"infinitesimal\" as used in: \"The scientists detected an infinitesimal trace of the chemical compound in the water sample\"?",
    "options": [
      "imperceptible",
      "minute",
      "microscopic",
      "huge"
    ],
    "correctIndex": 3,
    "explanation": "Infinitesimal means extremely small. Huge represents massive scale, functioning as the correct antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Huge contrasts with the virtually unmeasurable smallness of an infinitesimal amount.",
    "optionMeta": {
      "huge": {
        "en": "extremely large; enormous",
        "bn": "বিশাল বা প্রকাণ্ড"
      },
      "minute": {
        "en": "extremely small",
        "bn": "অতি ক্ষুদ্র",
        "why": "This is a direct synonym of infinitesimal."
      },
      "microscopic": {
        "en": "so small as to be visible only with a microscope",
        "bn": "অণুবীক্ষণিক",
        "why": "This shares the meaning of extreme smallness."
      },
      "imperceptible": {
        "en": "impossible to perceive",
        "bn": "অগোচর",
        "why": "This relates to being undetectable rather than massive."
      }
    }
  },
  {
    "id": "iba-ant-0181",
    "difficulty": "hard",
    "targetWord": "conjure",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"conjure\" with which option reverses the meaning of: \"The skilled orator could easily conjure vivid images of hope in the minds of the audience\"?",
    "options": [
      "banish",
      "evoke",
      "summon",
      "invoke"
    ],
    "correctIndex": 0,
    "explanation": "To conjure is to call up or bring forth images or spirits. To banish is to dismiss or drive away, reversing the action.",
    "partOfSpeech": "Verb",
    "whyItFits": "Banish reverses the mental summoning process implied by conjuring.",
    "optionMeta": {
      "banish": {
        "en": "to send away from a country or place as an official punishment",
        "bn": "নির্বাসন করা বা দূর করে দেওয়া"
      },
      "evoke": {
        "en": "to bring or recall to the conscious mind",
        "bn": "স্মরণ করানো বা জাগিয়ে তোলা",
        "why": "This is a direct synonym of conjure."
      },
      "summon": {
        "en": "to authoritatively call on someone to be present",
        "bn": "আহ্বান করা",
        "why": "This acts as a synonym meaning to call forth."
      },
      "invoke": {
        "en": "to cite or appeal to as an authority",
        "bn": "প্রার্থনা করা বা আহ্বান করা",
        "why": "This is synonymous with bringing forth an idea or spirit."
      }
    }
  },
  {
    "id": "iba-ant-0182",
    "difficulty": "hard",
    "targetWord": "contentious",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of diplomatic negotiations, which choice stands in sharpest contrast to \"contentious\" in: \"The ambassadors sought to avoid contentious topics during the preliminary summit\"?",
    "options": [
      "disputed",
      "peaceful",
      "combative",
      "polemical"
    ],
    "correctIndex": 1,
    "explanation": "Contentious means likely to cause heated argument or division. Peaceful describes an environment free from strife, making it the antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Peaceful contrasts directly with the argumentative nature of contentious issues.",
    "optionMeta": {
      "peaceful": {
        "en": "free from disturbance; tranquil",
        "bn": "শান্তিপূর্ণ বা নিরুদ্বেগ"
      },
      "disputed": {
        "en": "argued about; not agreed upon",
        "bn": "বিতর্কিত",
        "why": "This is a synonym of contentious, denoting disagreement."
      },
      "combative": {
        "en": "ready or eager to fight or argue",
        "bn": "যুদ্ধংদেহী বা ঝগড়াটে",
        "why": "This aligns with the aggressive tone of a contentious subject."
      },
      "polemical": {
        "en": "of or involving strongly critical or controversial writing or speech",
        "bn": "বিতর্কধর্মী",
        "why": "This shares the argumentative quality of contentious."
      }
    }
  },
  {
    "id": "iba-ant-0183",
    "difficulty": "easy",
    "targetWord": "comical",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"comical\" as used in: \"The actor's comical antics on stage amused the young audience throughout the play\"?",
    "options": [
      "humorous",
      "funny",
      "serious",
      "absurd"
    ],
    "correctIndex": 2,
    "explanation": "Comical means causing laughter, so its direct antonym in this theatrical context is serious.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Serious directly opposes the humor and lightheartedness conveyed by comical.",
    "optionMeta": {
      "serious": {
        "en": "Solemn or grave",
        "bn": "গম্ভীর"
      },
      "funny": {
        "en": "Causing laughter",
        "bn": "মজাদার",
        "why": "This is a synonym of comical, not an antonym."
      },
      "humorous": {
        "en": "Characterized by humor",
        "bn": "রসিকতাপূর্ণ",
        "why": "This is a direct synonym of comical."
      },
      "absurd": {
        "en": "Wildly unreasonable",
        "bn": "অযৌক্তিক",
        "why": "This shares a similar connotation of eccentricity rather than being an opposite."
      }
    }
  },
  {
    "id": "iba-ant-0184",
    "difficulty": "easy",
    "targetWord": "divisive",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of organizational leadership, which choice stands in sharpest contrast to \"divisive\" as used in: \"The newly elected president tried to heal the divisive factions within the committee\"?",
    "options": [
      "sectarian",
      "polarizing",
      "alienating",
      "unifying"
    ],
    "correctIndex": 3,
    "explanation": "Divisive means causing disagreement or separation, whereas unifying brings people together.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Unifying reverses the fracturing effect described by the word divisive.",
    "optionMeta": {
      "unifying": {
        "en": "Bringing together into a unit",
        "bn": "একত্রিতকারী"
      },
      "polarizing": {
        "en": "Dividing into two contrasting groups",
        "bn": "মেরুকরণকারী",
        "why": "This is a synonym of divisive, meaning it causes division."
      },
      "alienating": {
        "en": "Causing someone to feel isolated",
        "bn": "বিচ্ছিন্নকারী",
        "why": "This is synonymous with divisive as it distances members from each other."
      },
      "sectarian": {
        "en": "Narrowly confined to a sect",
        "bn": "সাম্প্রদায়িক",
        "why": "This reinforces factionalism rather than opposing it."
      }
    }
  },
  {
    "id": "iba-ant-0185",
    "difficulty": "easy",
    "targetWord": "tedious",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"tedious\" with which option reverses the meaning of: \"The researchers found the manual data entry process to be extremely tedious\"?",
    "options": [
      "interesting",
      "monotonous",
      "wearisome",
      "drudgery"
    ],
    "correctIndex": 0,
    "explanation": "Tedious means boring and tiresome due to length or repetition; interesting is its direct opposite.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Interesting contrasts with the dull and wearisome nature of tedious work.",
    "optionMeta": {
      "interesting": {
        "en": "Engaging or fascinating",
        "bn": "আকর্ষণীয়"
      },
      "monotonous": {
        "en": "Dull, tedious, and repetitious",
        "bn": "একঘেয়ে",
        "why": "This is a direct synonym of tedious."
      },
      "wearisome": {
        "en": "Causing physical or mental fatigue",
        "bn": "ক্লান্তিকর",
        "why": "This is synonymous with tedious, representing exhaustion rather than engagement."
      },
      "drudgery": {
        "en": "Hard, menial, and dull work",
        "bn": "কঠোর কায়িক শ্রম",
        "why": "This functions as a noun synonym and does not reverse the adjective meaning."
      }
    }
  },
  {
    "id": "iba-ant-0186",
    "difficulty": "easy",
    "targetWord": "impair",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"impair\" as used in: \"Lack of sleep can severely impair cognitive function during examinations\"?",
    "options": [
      "damage",
      "improve",
      "diminish",
      "compromise"
    ],
    "correctIndex": 1,
    "explanation": "Impair means to damage or weaken, whereas improve means to make better.",
    "partOfSpeech": "Verb",
    "whyItFits": "Improve directly counters the negative degradation denoted by impair.",
    "optionMeta": {
      "improve": {
        "en": "To make or become better",
        "bn": "উন্নতি করা"
      },
      "damage": {
        "en": "To inflict physical harm",
        "bn": "ক্ষতি করা",
        "why": "This is a direct synonym of impair."
      },
      "diminish": {
        "en": "To make or become less",
        "bn": "হ্রাস করা",
        "why": "This is synonymous with impair in terms of reducing capacity."
      },
      "compromise": {
        "en": "To bring into disrepute or danger",
        "bn": "সংকটাপন্ন করা",
        "why": "This aligns closely with the weakening sense of impair."
      }
    }
  },
  {
    "id": "iba-ant-0187",
    "difficulty": "easy",
    "targetWord": "enthrall",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of live performances, which choice stands in sharpest contrast to \"enthrall\" as used in: \"The master storyteller continued to enthrall the spellbound listeners\"?",
    "options": [
      "fascinate",
      "captivate",
      "bore",
      "mesmerize"
    ],
    "correctIndex": 2,
    "explanation": "Enthrall means to capture someone's attention completely; bore means to cause weariness through lack of interest.",
    "partOfSpeech": "Verb",
    "whyItFits": "Bore completely reverses the captivating and spellbinding effect of enthrall.",
    "optionMeta": {
      "bore": {
        "en": "To make weary by dullness",
        "bn": "বিরক্ত করা"
      },
      "captivate": {
        "en": "To attract and hold interest",
        "bn": "মুগ্ধ করা",
        "why": "This is a direct synonym of enthrall."
      },
      "fascinate": {
        "en": "To draw irresistibly attention",
        "bn": "মোহাচ্ছন্ন করা",
        "why": "This is synonymous with enthrall, not an antonym."
      },
      "mesmerize": {
        "en": "To hold spellbound",
        "bn": "সম্মোহিত করা",
        "why": "This matches the intense captivating nature of enthrall."
      }
    }
  },
  {
    "id": "iba-ant-0188",
    "difficulty": "medium",
    "targetWord": "gainsay",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"gainsay\" with which option reverses the meaning of: \"The seasoned diplomat could not gainsay the irrefutable evidence presented by the delegates\"?",
    "options": [
      "repudiate",
      "dispute",
      "contradict",
      "affirm"
    ],
    "correctIndex": 3,
    "explanation": "Gainsay means to deny or oppose, so affirm (to declare true or validate) serves as its precise antonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Affirm directly counters the act of denial or opposition implied by gainsay.",
    "optionMeta": {
      "affirm": {
        "en": "To state as a fact or validate",
        "bn": "দৃঢ়ভাবে সমর্থন করা"
      },
      "dispute": {
        "en": "To argue about or question",
        "bn": "তর্ক করা",
        "why": "This is a synonym of gainsay, meaning to challenge."
      },
      "contradict": {
        "en": "To assert the contrary of",
        "bn": "প্রতিবাদ করা",
        "why": "This is synonymous with gainsay."
      },
      "repudiate": {
        "en": "To refuse to accept or be associated with",
        "bn": "প্রত্যাখ্যান করা",
        "why": "This shares the rejecting stance of gainsay."
      }
    }
  },
  {
    "id": "iba-ant-0189",
    "difficulty": "medium",
    "targetWord": "avow",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"avow\" as used in: \"The accused official refused to avow his involvement in the financial scandal\"?",
    "options": [
      "deny",
      "confess",
      "acknowledge",
      "declare"
    ],
    "correctIndex": 0,
    "explanation": "Avow means to assert or confess openly, whereas deny means to state that something is not true.",
    "partOfSpeech": "Verb",
    "whyItFits": "Deny reverses the open declaration and admission represented by avow.",
    "optionMeta": {
      "deny": {
        "en": "To state that something is not true",
        "bn": "অস্বীকার করা"
      },
      "confess": {
        "en": "To admit acceptance of truth",
        "bn": "স্বীকার করা",
        "why": "This is a synonym of avow in the context of admitting guilt."
      },
      "acknowledge": {
        "en": "To accept or admit the existence of",
        "bn": "স্বীকার করে নেওয়া",
        "why": "This aligns closely with the transparent admission of avow."
      },
      "declare": {
        "en": "To announce publicly",
        "bn": "ঘোষণা করা",
        "why": "This is synonymous with the public assertion aspect of avow."
      }
    }
  },
  {
    "id": "iba-ant-0190",
    "difficulty": "medium",
    "targetWord": "despot",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of political governance, which choice stands in sharpest contrast to \"despot\" as used in: \"The citizens rallied together to overthrow the ruthless despot who had ruled for decades\"?",
    "options": [
      "tyrant",
      "democrat",
      "autocrat",
      "dictator"
    ],
    "correctIndex": 1,
    "explanation": "A despot is an absolute ruler with unrestricted power, whereas a democrat champions government by the people.",
    "partOfSpeech": "Noun",
    "whyItFits": "Democrat provides the exact political opposite to tyrannical, unilateral rule.",
    "optionMeta": {
      "democrat": {
        "en": "An advocate of democracy",
        "bn": "গণতন্ত্রপন্থী"
      },
      "tyrant": {
        "en": "A cruel and oppressive ruler",
        "bn": "অত্যাচারী শাসক",
        "why": "This is a direct synonym of despot."
      },
      "autocrat": {
        "en": "A ruler with absolute power",
        "bn": "স্বৈরাচারী",
        "why": "This shares the exact meaning of an unchecked absolute ruler."
      },
      "dictator": {
        "en": "A ruler with total power over a country",
        "bn": "একনায়ক",
        "why": "This is synonymous with despot."
      }
    }
  },
  {
    "id": "iba-ant-0191",
    "difficulty": "medium",
    "targetWord": "juxtapose",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"juxtapose\" with which option reverses the meaning of: \"The art curator decided to juxtapose the classical paintings with modern abstract sculptures\"?",
    "options": [
      "blend",
      "compare",
      "separate",
      "connect"
    ],
    "correctIndex": 2,
    "explanation": "Juxtapose means to place close together for contrasting effect; separate is its direct spatial and conceptual antonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Separate reverses the close placement implied by juxtaposition.",
    "optionMeta": {
      "separate": {
        "en": "To cause to move or be apart",
        "bn": "পৃথক করা"
      },
      "compare": {
        "en": "To estimate similarities and differences",
        "bn": "তুলনা করা",
        "why": "This is an analytical action that often follows juxtaposition, not an antonym."
      },
      "blend": {
        "en": "To mix substances together",
        "bn": "মিশ্রিত করা",
        "why": "This implies merging rather than establishing a distinct contrast."
      },
      "connect": {
        "en": "To bring together so that a link is established",
        "bn": "যুক্ত করা",
        "why": "This focuses on bonding rather than the side-by-side contrast of juxtaposition."
      }
    }
  },
  {
    "id": "iba-ant-0192",
    "difficulty": "medium",
    "targetWord": "buttress",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"buttress\" as used in: \"The legal team introduced new testimony to buttress their primary argument\"?",
    "options": [
      "support",
      "reinforce",
      "bolster",
      "weaken"
    ],
    "correctIndex": 3,
    "explanation": "Buttress means to strengthen or support, so weaken represents its exact reversal.",
    "partOfSpeech": "Verb",
    "whyItFits": "Weaken directly counters the strengthening function of a buttress.",
    "optionMeta": {
      "weaken": {
        "en": "To make or become weaker",
        "bn": "দুর্বল করা"
      },
      "reinforce": {
        "en": "To strengthen or support",
        "bn": "শক্তিশালী করা",
        "why": "This is a direct synonym of buttress."
      },
      "bolster": {
        "en": "To support or strengthen",
        "bn": "শক্ত করা",
        "why": "This is synonymous with buttress."
      },
      "support": {
        "en": "To bear all or part of the weight",
        "bn": "সমর্থন করা",
        "why": "This is a core synonym of buttress."
      }
    }
  },
  {
    "id": "iba-ant-0193",
    "difficulty": "medium",
    "targetWord": "aggravate",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of crisis management, which choice stands in sharpest contrast to \"aggravate\" as used in: \"Careless remarks by officials could further aggravate the ongoing industrial dispute\"?",
    "options": [
      "alleviate",
      "worsen",
      "exacerbate",
      "intensify"
    ],
    "correctIndex": 0,
    "explanation": "Aggravate means to make a problem or bad situation worse; alleviate means to make suffering or a problem less severe.",
    "partOfSpeech": "Verb",
    "whyItFits": "Alleviate reverses the negative escalation implied by aggravate.",
    "optionMeta": {
      "alleviate": {
        "en": "To make suffering less severe",
        "bn": "লাঘব করা"
      },
      "worsen": {
        "en": "To make or become worse",
        "bn": "খারাপ করা",
        "why": "This is a direct synonym of aggravate."
      },
      "exacerbate": {
        "en": "To make a bad situation worse",
        "bn": "তীব্রতর করা",
        "why": "This is synonymous with aggravate."
      },
      "intensify": {
        "en": "To become more intense or sharp",
        "bn": "তীব্র করা",
        "why": "This aligns with increasing the severity of a situation."
      }
    }
  },
  {
    "id": "iba-ant-0194",
    "difficulty": "hard",
    "targetWord": "etymology",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"etymology\" with which option reverses the meaning of: \"The professor's lecture focused entirely on the etymology of obscure linguistic terms\"?",
    "options": [
      "derivation",
      "outcome",
      "genealogy",
      "philology"
    ],
    "correctIndex": 1,
    "explanation": "Etymology refers to the historical origin and development of words, while outcome refers to a final result or consequence, serving as a conceptual opposite in this structural paradigm.",
    "partOfSpeech": "Noun",
    "whyItFits": "Outcome represents an endpoint or terminal result, contrasting with the origin-focused study of etymology.",
    "optionMeta": {
      "outcome": {
        "en": "A final result or consequence",
        "bn": "ফলাফল"
      },
      "derivation": {
        "en": "The tracing of a word's origin",
        "bn": "ব্যুৎপত্তি",
        "why": "This is a direct synonym of etymology."
      },
      "genealogy": {
        "en": "The study of family lineages",
        "bn": "বংশতালিকা বিদ্যা",
        "why": "This shares a structural focus on tracing origins rather than opposing it."
      },
      "philology": {
        "en": "The study of language in written historical sources",
        "bn": "ভাষা বিজ্ঞান",
        "why": "This is closely related to the study of word histories."
      }
    }
  },
  {
    "id": "iba-ant-0195",
    "difficulty": "hard",
    "targetWord": "vapid",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"vapid\" as used in: \"Critics dismissed the director's latest film as a vapid attempt at cinematic art\"?",
    "options": [
      "jejune",
      "insipid",
      "brilliant",
      "banal"
    ],
    "correctIndex": 2,
    "explanation": "Vapid means offering nothing that is stimulating or challenging (dull and lifeless); brilliant means exceptionally clever, vivid, or intellectually bright.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Brilliant directly counters the lifeless and uninspiring nature of something vapid.",
    "optionMeta": {
      "brilliant": {
        "en": "Exceptionally clever or bright",
        "bn": "উজ্জ্বল বা প্রতিভাবান"
      },
      "insipid": {
        "en": "Lacking flavor or vigor",
        "bn": "নির্জীব বা স্বাদহীন",
        "why": "This is a direct synonym of vapid."
      },
      "jejune": {
        "en": "Naive, simplistic, and superficial",
        "bn": "বালসুলভ বা অগভীর",
        "why": "This is synonymous with vapid regarding a lack of intellectual depth."
      },
      "banal": {
        "en": "So lacking in originality as to be obvious",
        "bn": "গতানুগতিক",
        "why": "This is a synonym denoting lack of freshness."
      }
    }
  },
  {
    "id": "iba-ant-0196",
    "difficulty": "hard",
    "targetWord": "attrition",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of labor economics, which choice stands in sharpest contrast to \"attrition\" as used in: \"The firm struggled with high staff attrition and needed new strategies for retention\"?",
    "options": [
      "weakening",
      "erosion",
      "depletion",
      "growth"
    ],
    "correctIndex": 3,
    "explanation": "Attrition means a gradual reduction in workforce or strength through natural means, whereas growth represents expansion and increase.",
    "partOfSpeech": "Noun",
    "whyItFits": "Growth directly opposes the reduction and wearing down implied by attrition.",
    "optionMeta": {
      "growth": {
        "en": "The process of increasing in amount",
        "bn": "বৃদ্ধি"
      },
      "erosion": {
        "en": "The gradual destruction or diminution",
        "bn": "ক্ষয়",
        "why": "This is a direct synonym of attrition."
      },
      "depletion": {
        "en": "Reduction in the number or quantity",
        "bn": "শূন্যকরণ",
        "why": "This aligns with the reducing effect of attrition."
      },
      "weakening": {
        "en": "The process of losing strength",
        "bn": "দুর্বলকরণ",
        "why": "This is synonymous with the wearing-down process of attrition."
      }
    }
  },
  {
    "id": "iba-ant-0197",
    "difficulty": "easy",
    "targetWord": "inert",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"inert\" as used in: \"After weeks of lying inert on the hospital bed, the patient finally began to show signs of movement\"?",
    "options": [
      "active",
      "dormant",
      "sluggish",
      "motionless"
    ],
    "correctIndex": 0,
    "explanation": "In this context, 'inert' means lacking the ability or strength to move. 'Active' directly reverses this meaning by indicating movement and vitality.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits easy target list item 'inert' with a straightforward clinical context testing physical movement.",
    "optionMeta": {
      "active": {
        "en": "Engaged in action or movement; lively",
        "bn": "সক্রিয় বা প্রাণবন্ত"
      },
      "dormant": {
        "en": "In a state of temporary inactivity or rest",
        "bn": "নিষ্ক্রিয় বা সুপ্ত",
        "why": "This is a synonym of inert, not an antonym."
      },
      "sluggish": {
        "en": "Slow-moving or lacking energy",
        "bn": "মন্থর বা অলস",
        "why": "This is similar in meaning to inert rather than opposite."
      },
      "motionless": {
        "en": "Without movement; still",
        "bn": "নিশ্চল বা স্থির",
        "why": "This is a direct synonym of inert, not an antonym."
      }
    }
  },
  {
    "id": "iba-ant-0198",
    "difficulty": "easy",
    "targetWord": "sparse",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of demographic distribution, which choice stands in sharpest contrast to \"sparse\" in the statement: \"Vegetation was sparse across the arid mountain ridge\"?",
    "options": [
      "meager",
      "dense",
      "barren",
      "scanty"
    ],
    "correctIndex": 1,
    "explanation": "'Sparse' means thinly scattered or meager. 'Dense' means closely compacted or thick, which is the exact antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits easy target word 'sparse' by contrasting light vegetation with thick growth.",
    "optionMeta": {
      "meager": {
        "en": "Lacking in quantity or quality",
        "bn": "নগণ্য বা মেগার",
        "why": "This is a synonym describing small amounts, not the opposite."
      },
      "dense": {
        "en": "Closely compacted or crowded together",
        "bn": "ঘন বা নিবিড়"
      },
      "barren": {
        "en": "Too poor to produce vegetation",
        "bn": "অনূর্বব বা অনুর্বর",
        "why": "This describes a complete lack of vegetation, aligning with sparse."
      },
      "scanty": {
        "en": "Small or insufficient in quantity",
        "bn": "কম বা অপ্রতুল",
        "why": "This is a synonym of sparse rather than an antonym."
      }
    }
  },
  {
    "id": "iba-ant-0199",
    "difficulty": "easy",
    "targetWord": "covert",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"covert\" with which option reverses the meaning of: \"The intelligence agency executed a covert operation to rescue the hostage without alerting enemy forces\"?",
    "options": [
      "surreptitious",
      "clandestine",
      "overt",
      "stealthy"
    ],
    "correctIndex": 2,
    "explanation": "'Covert' means secret or hidden. 'Overt' means open and done publicly, providing a complete contrast.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits easy target word 'covert' using standard military/intelligence context.",
    "optionMeta": {
      "surreptitious": {
        "en": "Kept secret, especially because it would not be approved of",
        "bn": "গুপ্ত বা গোপনে করা",
        "why": "This is a synonym of covert, indicating secret behavior."
      },
      "clandestine": {
        "en": "Kept secret or done secretively",
        "bn": "গোপন বা লুকানো",
        "why": "This is a synonym of covert and does not reverse the sentence."
      },
      "overt": {
        "en": "Done or shown openly; not secret",
        "bn": "প্রকাশ্য বা সবার সামনে"
      },
      "stealthy": {
        "en": "Behaving or done in a cautious and surreptitious manner",
        "bn": "চুপিসারে করা",
        "why": "This is a synonym of covert, not an opposite."
      }
    }
  },
  {
    "id": "iba-ant-0200",
    "difficulty": "easy",
    "targetWord": "confuse",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"confuse\" as used in: \"The complex jargon used by the speaker served only to confuse the audience during the lecture\"?",
    "options": [
      "baffle",
      "muddle",
      "bewilder",
      "clear"
    ],
    "correctIndex": 3,
    "explanation": "'Confuse' means to make someone unable to think clearly or understand. 'Clear' (or clarify) means to make understandable and free from confusion.",
    "partOfSpeech": "Verb",
    "whyItFits": "Fits easy target word 'confuse' in a classroom/lecture setting.",
    "optionMeta": {
      "baffle": {
        "en": "Totally bewilder or perplex",
        "bn": "হতবুদ্ধি করা",
        "why": "This is a synonym of confuse, describing mental perplexity."
      },
      "clear": {
        "en": "To make easily understood or free of confusion",
        "bn": "স্পষ্ট বা পরিষ্কার করা"
      },
      "bewilder": {
        "en": "Cause someone to become perplexed and confused",
        "bn": "বিভ্রান্ত করা",
        "why": "This is a close synonym of confuse, not an antonym."
      },
      "muddle": {
        "en": "Bring into a disordered or confusing state",
        "bn": "গোলমাল করা",
        "why": "This means to make confusing, matching the prompt's meaning."
      }
    }
  },
  {
    "id": "iba-ant-0201",
    "difficulty": "easy",
    "targetWord": "legible",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"legible\" with which option reverses the meaning of: \"The historic manuscript remained remarkably legible despite centuries of storage in damp cellars\"?",
    "options": [
      "illegible",
      "lucid",
      "readable",
      "neat"
    ],
    "correctIndex": 0,
    "explanation": "'Legible' means clear enough to be read. 'Illegible' means impossible or extremely difficult to read.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits easy target word 'legible' using archival/document context.",
    "optionMeta": {
      "readable": {
        "en": "Easy or enjoyable to read",
        "bn": "পাঠযোগ্য",
        "why": "This is a synonym of legible, reinforcing the same meaning."
      },
      "lucid": {
        "en": "Expressed clearly; easy to understand",
        "bn": "সহজবোধ্য বা স্পষ্ট",
        "why": "This is a positive synonym related to clarity rather than unreadability."
      },
      "illegible": {
        "en": "Not clear enough to be read",
        "bn": "অপাঠ্য বা যা পড়া যায় না"
      },
      "neat": {
        "en": "Tidy, with everything in its place",
        "bn": "পরিচ্ছন্ন বা গুছানো",
        "why": "Neatness does not directly contrast with the functional readability of text."
      }
    }
  },
  {
    "id": "iba-ant-0202",
    "difficulty": "medium",
    "targetWord": "derelict",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of urban infrastructure management, which choice stands in sharpest contrast to \"derelict\" in the statement: \"The city council decided to demolish the derelict warehouse near the riverbank\"?",
    "options": [
      "dilapidated",
      "maintained",
      "abandoned",
      "neglected"
    ],
    "correctIndex": 1,
    "explanation": "'Derelict' describes something in a very poor condition as a result of disuse and neglect. 'Maintained' means kept in good condition and regularly cared for.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits medium target word 'derelict' in municipal property management context.",
    "optionMeta": {
      "dilapidated": {
        "en": "In a state of disrepair or ruin as a result of age or neglect",
        "bn": "জীর্ণ বা ভগ্নপ্রায়",
        "why": "This is a synonym of derelict, describing ruined structures."
      },
      "abandoned": {
        "en": "Left completely and no longer used",
        "bn": "পরিত্যক্ত",
        "why": "This is a synonym describing disused property."
      },
      "maintained": {
        "en": "Kept in good condition by regular care",
        "bn": "সংরক্ষিত বা রক্ষণাবেক্ষণকৃত"
      },
      "neglected": {
        "en": "Uncared for or not properly looked after",
        "bn": "অবহেলিত",
        "why": "This is a synonym of derelict, not an antonym."
      }
    }
  },
  {
    "id": "iba-ant-0203",
    "difficulty": "medium",
    "targetWord": "recant",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"recant\" with which option reverses the meaning of: \"Under intense pressure from the tribunal, the scholar refused to recant his controversial theoretical findings\"?",
    "options": [
      "disavow",
      "retract",
      "maintain",
      "repudiate"
    ],
    "correctIndex": 2,
    "explanation": "'Recant' means to formally withdraw or disavow a previously held belief or opinion. 'Maintain' means to assert, defend, or hold firm to a position.",
    "partOfSpeech": "Verb",
    "whyItFits": "Fits medium target word 'recant' within academic/historical trial context.",
    "optionMeta": {
      "maintain": {
        "en": "To state or uphold strongly; assert continuously",
        "bn": "বজায় রাখা বা দৃঢ়ভাবে দাবি করা"
      },
      "retract": {
        "en": "Withdraw a statement or accusation",
        "bn": "ফিরিয়ে নেওয়া",
        "why": "This is a direct synonym of recant."
      },
      "disavow": {
        "en": "Deny any responsibility or support for",
        "bn": "অস্বীকার করা",
        "why": "This is a synonym of recant, meaning to deny prior support."
      },
      "repudiate": {
        "en": "Refuse to accept or be associated with",
        "bn": "প্রত্যাখ্যান করা",
        "why": "This is a synonym of recant, indicating rejection of past views."
      }
    }
  },
  {
    "id": "iba-ant-0204",
    "difficulty": "medium",
    "targetWord": "qualified",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"qualified\" as used in: \"The recruitment board agreed that she was fully qualified to lead the central bank's foreign exchange division\"?",
    "options": [
      "eligible",
      "proficient",
      "adept",
      "incompetent"
    ],
    "correctIndex": 3,
    "explanation": "'Qualified' means officially recognized as possessing necessary skills, training, or ability. 'Incompetent' means lacking the necessary skills or qualifications to do something successfully.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits medium target word 'qualified' in banking hiring board context (Bangladesh Bank style).",
    "optionMeta": {
      "incompetent": {
        "en": "Not having or showing the necessary skills to do something successfully",
        "bn": "অদক্ষ বা অযোগ্য"
      },
      "proficient": {
        "en": "Competent or skilled in doing or using something",
        "bn": "দক্ষ বা পারদর্শী",
        "why": "This is a synonym of qualified, not an antonym."
      },
      "adept": {
        "en": "Very skilled or proficient at something",
        "bn": "সুদক্ষ",
        "why": "This is a synonym indicating high competence."
      },
      "eligible": {
        "en": "Having the right to do or obtain something; satisfying conditions",
        "bn": "যোগ্য বা উপযুক্ত",
        "why": "This is similar in meaning to qualified in administrative settings."
      }
    }
  },
  {
    "id": "iba-ant-0205",
    "difficulty": "medium",
    "targetWord": "waver",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of corporate strategy, which choice stands in sharpest contrast to \"waver\" in the statement: \"The CEO did not waver when faced with market turmoil, sticking strictly to the five-year plan\"?",
    "options": [
      "decide",
      "vacillate",
      "falter",
      "hesitate"
    ],
    "correctIndex": 0,
    "explanation": "'Waver' means to falter, show indecision, or hesitate between choices. 'Decide' means to make a firm resolution or judgment without hesitation.",
    "partOfSpeech": "Verb",
    "whyItFits": "Fits medium target word 'waver' in IBA corporate management scenario.",
    "optionMeta": {
      "falter": {
        "en": "Lose strength or momentum; hesitate",
        "bn": "দ্বিধা করা বা টলে যাওয়া",
        "why": "This is a direct synonym of waver."
      },
      "vacillate": {
        "en": "Alternate or waver between different opinions or actions",
        "bn": "দ্বিধাদ্বন্দ্বে ভোগা",
        "why": "This is a synonym of waver, indicating indecision."
      },
      "decide": {
        "en": "Make a final choice or come to a firm resolution",
        "bn": "সিদ্ধান্ত নেওয়া"
      },
      "hesitate": {
        "en": "Pause before saying or doing something due to uncertainty",
        "bn": "দ্বিধা করা",
        "why": "This is a synonym of waver, not an opposite."
      }
    }
  },
  {
    "id": "iba-ant-0206",
    "difficulty": "medium",
    "targetWord": "truce",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"truce\" with which option reverses the meaning of: \"The opposing military factions agreed to a brief truce to allow humanitarian aid into the besieged city\"?",
    "options": [
      "armistice",
      "war",
      "ceasefire",
      "pact"
    ],
    "correctIndex": 1,
    "explanation": "'Truce' means an agreement between enemies to stop fighting for a certain time. 'War' represents active hostilities and combat, reversing the meaning.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fits medium target word 'truce' in geopolitics/conflict context.",
    "optionMeta": {
      "armistice": {
        "en": "An agreement made by opposing sides in a war to stop fighting",
        "bn": "যুদ্ধবিরতি চুক্তি",
        "why": "This is a synonym for a formal temporary cessation of war."
      },
      "ceasefire": {
        "en": "A temporary stoppage of a war in which each side agrees to stop fighting",
        "bn": "যুদ্ধবিরতি",
        "why": "This is a direct synonym of truce."
      },
      "war": {
        "en": "A state of armed conflict between different nations or groups",
        "bn": "যুদ্ধ বা সশস্ত্র সংগ্রাম"
      },
      "pact": {
        "en": "A formal agreement between individuals or parties",
        "bn": "চুক্তি বা সমঝোতা",
        "why": "A pact is a general agreement, not an opposite of truce."
      }
    }
  },
  {
    "id": "iba-ant-0207",
    "difficulty": "medium",
    "targetWord": "spontaneous",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"spontaneous\" as used in: \"The crowd erupted in spontaneous applause as the choir finished their opening musical piece\"?",
    "options": [
      "impromptu",
      "unplanned",
      "planned",
      "extemporaneous"
    ],
    "correctIndex": 2,
    "explanation": "'Spontaneous' means performed or occurring as a result of a sudden inner impulse, without premeditation. 'Planned' means thought out and arranged in advance.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Fits medium target word 'spontaneous' in public performance context.",
    "optionMeta": {
      "impromptu": {
        "en": "Done without being planned or rehearsed",
        "bn": "উপস্থিত বা পূর্বপ্রস্তুতিহীন",
        "why": "This is a synonym of spontaneous."
      },
      "unplanned": {
        "en": "Not thought out or organized in advance",
        "bn": "পরিকল্পনাহীন",
        "why": "This is a direct synonym of spontaneous."
      },
      "planned": {
        "en": "Decided on or arranged in advance",
        "bn": "পরিকল্পিত"
      },
      "extemporaneous": {
        "en": "Spoken or done without preparation",
        "bn": "পূর্বপ্রস্তুতি ছাড়া কৃত",
        "why": "This is a synonym describing unplanned action."
      }
    }
  },
  {
    "id": "iba-ant-0208",
    "difficulty": "hard",
    "targetWord": "contumely",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of parliamentary debate, which choice stands in sharpest contrast to \"contumely\" in the statement: \"The diplomat endured the opposition party's bitter contumely without losing his composure\"?",
    "options": [
      "insolence",
      "scorn",
      "invective",
      "courtesy"
    ],
    "correctIndex": 3,
    "explanation": "'Contumely' means insolent or insulting language or treatment. 'Courtesy' means polite, respectful, and considerate behavior, standing in sharpest contrast.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fits hard target word 'contumely' in formal diplomatic proceedings context.",
    "optionMeta": {
      "insolence": {
        "en": "Rude and disrespectful behavior",
        "bn": "ঔদ্ধত্য বা উদ্ধত আচরণ",
        "why": "This is a synonym of contumely."
      },
      "scorn": {
        "en": "The feeling or expression of contempt or disdain",
        "bn": "ঘৃণা বা অবজ্ঞা",
        "why": "This is a synonym capturing insulting treatment."
      },
      "courtesy": {
        "en": "Polite, respectful, or considerate behavior",
        "bn": "সৌজন্য বা শিষ্টাচার"
      },
      "invective": {
        "en": "Insulting, abusive, or highly critical language",
        "bn": "গালাগালি বা কটূক্তি",
        "why": "This is a synonym referring to abusive speech."
      }
    }
  },
  {
    "id": "iba-ant-0209",
    "difficulty": "hard",
    "targetWord": "insularity",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"insularity\" with which option reverses the meaning of: \"The economic analyst argued that the nation's financial insularity hindered its integration into global markets\"?",
    "options": [
      "broad-mindedness",
      "provincialism",
      "parochialism",
      "isolationism"
    ],
    "correctIndex": 0,
    "explanation": "'Insularity' means ignorance of or lack of interest in cultures, ideas, or peoples outside one's own experience; narrow-mindedness. 'Broad-mindedness' means willingness to accept or understand different views and global perspectives.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fits hard target word 'insularity' in macroeconomic analyst context.",
    "optionMeta": {
      "parochialism": {
        "en": "A limited or narrow outlook or scope",
        "bn": "সংীর্ণতা বা সংকীর্ণ দৃষ্টিভঙ্গি",
        "why": "This is a synonym for insularity."
      },
      "provincialism": {
        "en": "Narrowness of mind or concern for local interests only",
        "bn": "প্রাদেশিকতা বা সংকীর্ণতা",
        "why": "This is a synonym indicating local narrowness."
      },
      "broad-mindedness": {
        "en": "Tolerance and open-mindedness toward differing ideas",
        "bn": "উদারতা বা প্রশস্ত মানসিকতা"
      },
      "isolationism": {
        "en": "A policy of remaining apart from the affairs of other groups",
        "bn": "বিচ্ছিন্নতাবাদ",
        "why": "This is a synonym related to political/economic insularity."
      }
    }
  },
  {
    "id": "iba-ant-0210",
    "difficulty": "hard",
    "targetWord": "concord",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"concord\" as used in: \"Years of diplomatic maneuvering finally brought concord to the warring border tribes\"?",
    "options": [
      "amity",
      "discord",
      "unanimity",
      "solidarity"
    ],
    "correctIndex": 1,
    "explanation": "'Concord' means agreement or harmony between people or groups. 'Discord' means disagreement between people or lack of harmony, which is the direct opposite.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fits hard target word 'concord' in international relations / border dispute context.",
    "optionMeta": {
      "amity": {
        "en": "A friendly relationship between people or countries",
        "bn": "বন্ধুত্ব বা সদ্ভাব",
        "why": "This is a synonym of concord."
      },
      "discord": {
        "en": "Disagreement between people; lack of harmony",
        "bn": "বিবাদ বা বিষাদ/অনৈক্য"
      },
      "unanimity": {
        "en": "Agreement by all people involved; consensus",
        "bn": "সর্বসম্মতি",
        "why": "This is a synonym reflecting total harmony/agreement."
      },
      "solidarity": {
        "en": "Unity or agreement of feeling or action among individuals",
        "bn": "একাত্মতা বা সংহতি",
        "why": "This is a synonym related to unity and agreement."
      }
    }
  },
  {
    "id": "iba-ant-0211",
    "difficulty": "easy",
    "targetWord": "misty",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"misty\" as used in: \"The early morning landscape was misty, obscuring the distant mountain peaks\"?",
    "options": [
      "hazy",
      "foggy",
      "clear",
      "opaque"
    ],
    "correctIndex": 2,
    "explanation": "Misty means covered with thin fog or obscure, while clear means easily seen through and transparent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The opposite of an obscured or misty view is a completely transparent and clear atmosphere.",
    "optionMeta": {
      "clear": {
        "en": "easy to see through or transparent",
        "bn": "পরিষ্কার"
      },
      "foggy": {
        "en": "full of or obscured by fog",
        "bn": "কুয়াচ্ছন্ন",
        "why": "This is a synonym of misty rather than an antonym, describing similar weather conditions."
      },
      "hazy": {
        "en": "characterized by haze or reduced visibility",
        "bn": "ঝাপসা",
        "why": "This acts as a synonym for misty, not an antonym, as it implies diminished clarity."
      },
      "opaque": {
        "en": "not able to be seen through; not transparent",
        "bn": "অস্বচ্ছ",
        "why": "This describes blocked light rather than the atmospheric clarity contrasted with mist."
      }
    }
  },
  {
    "id": "iba-ant-0212",
    "difficulty": "easy",
    "targetWord": "frugal",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"frugal\" as used in: \"Despite his substantial wealth, he maintained a frugal lifestyle focused on saving money\"?",
    "options": [
      "economical",
      "thrifty",
      "prudent",
      "spendthrift"
    ],
    "correctIndex": 3,
    "explanation": "Frugal means thrifty and careful with resources, whereas spendthrift means spending money extravagantly.",
    "partOfSpeech": "Adjective",
    "whyItFits": "A person who is wasteful or extravagant directly opposes someone who lives frugally.",
    "optionMeta": {
      "spendthrift": {
        "en": "characterized by wasteful and extravagant spending",
        "bn": "অমিতব্যয়ী"
      },
      "thrifty": {
        "en": "using money and other resources carefully and not wastefully",
        "bn": "মিতব্যয়ী",
        "why": "This is a direct synonym of frugal, sharing the same economic cautiousness."
      },
      "prudent": {
        "en": "acting with or showing care and thought for the future",
        "bn": "বিচক্ষণ",
        "why": "This is a synonymous attribute of careful financial planning, not its opposite."
      },
      "economical": {
        "en": "giving good value or service in relation to the amount of money spent",
        "bn": "অর্থনৈতিকভাবে সাশ্রয়ী",
        "why": "This aligns closely with the cost-saving nature of frugality instead of opposing it."
      }
    }
  },
  {
    "id": "iba-ant-0214",
    "difficulty": "easy",
    "targetWord": "prominent",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of visual arrangement, which choice stands in sharpest contrast to \"prominent\" in: \"The monument was built in a prominent location in the city center\"?",
    "options": [
      "conspicuous",
      "inconspicuous",
      "noticeable",
      "salient"
    ],
    "correctIndex": 1,
    "explanation": "Prominent means easily seen and prominent, whereas inconspicuous means not clearly visible or attracting attention.",
    "partOfSpeech": "Adjective",
    "whyItFits": "An object that is easily noticed contrasts sharply with one that blends into the background.",
    "optionMeta": {
      "inconspicuous": {
        "en": "not clearly visible or attracting attention; not conspicuous",
        "bn": "অদৃশ্যমান বা দৃষ্টিহীন"
      },
      "conspicuous": {
        "en": "standing out so as to be clearly visible",
        "bn": "দৃশ্যমান",
        "why": "This is a direct synonym of prominent, denoting high visibility."
      },
      "noticeable": {
        "en": "easily seen or detected; clear",
        "bn": "লক্ষ্যণীয়",
        "why": "This shares the core definition of standing out, making it a synonym."
      },
      "salient": {
        "en": "most noticeable or important",
        "bn": "মুখ্য বা প্রধান",
        "why": "This emphasizes prominence and importance rather than offering a contrast."
      }
    }
  },
  {
    "id": "iba-ant-0215",
    "difficulty": "easy",
    "targetWord": "conducive",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"conducive\" as used in: \"A quiet library environment is conducive to effective studying\"?",
    "options": [
      "favorable",
      "helpful",
      "harmful",
      "beneficial"
    ],
    "correctIndex": 2,
    "explanation": "Conducive means making a certain situation or outcome likely or possible, while harmful means causing damage or detriment.",
    "partOfSpeech": "Adjective",
    "whyItFits": "An environment that hinders or damages success is the exact opposite of one that helps it.",
    "optionMeta": {
      "harmful": {
        "en": "causing or likely to cause damage",
        "bn": "ক্ষতিকর"
      },
      "helpful": {
        "en": "giving or ready to give help",
        "bn": "সহায়ক",
        "why": "This is a synonym of conducive, indicating a positive contribution to a goal."
      },
      "favorable": {
        "en": "expressing approval or advantageous",
        "bn": "অনুকূল",
        "why": "This aligns with the positive, supporting nature of conducive conditions."
      },
      "beneficial": {
        "en": "resulting in good; favorable or advantageous",
        "bn": "কল্যাণকর",
        "why": "This shares a positive correlation with producing good outcomes, not an opposite meaning."
      }
    }
  },
  {
    "id": "iba-ant-0216",
    "difficulty": "medium",
    "targetWord": "annul",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"annul\" with which option reverses the meaning of: \"The supreme court decided to annul the controversial contract due to legal flaws\"?",
    "options": [
      "invalidate",
      "nullify",
      "rescind",
      "validate"
    ],
    "correctIndex": 3,
    "explanation": "Annul means to declare invalid or cancel officially, whereas validate means to check or prove the validity or accuracy of something.",
    "partOfSpeech": "Verb",
    "whyItFits": "Reversing an official cancellation requires confirming or officially validating the agreement.",
    "optionMeta": {
      "validate": {
        "en": "to check or prove the validity or accuracy of something",
        "bn": "বৈধ করা"
      },
      "nullify": {
        "en": "to make legally null and void; invalidate",
        "bn": "বাতিল করা",
        "why": "This is a direct synonym of annul, meaning to cancel rather than confirm."
      },
      "rescind": {
        "en": "to revoke, cancel, or repeal a law, order, or agreement",
        "bn": "রহিত করা",
        "why": "This matches the cancelling action of annul instead of opposing it."
      },
      "invalidate": {
        "en": "to make invalid; deprive of legal force",
        "bn": "অবৈধ ঘোষণা করা",
        "why": "This shares the identical destructive or canceling sense as annul."
      }
    }
  },
  {
    "id": "iba-ant-0217",
    "difficulty": "medium",
    "targetWord": "amend",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of legislative revision, which choice stands in sharpest contrast to \"amend\" in: \"The committee met to amend the bylaws to reflect modern corporate governance standards\"?",
    "options": [
      "retain",
      "modify",
      "alter",
      "revise"
    ],
    "correctIndex": 0,
    "explanation": "Amend means to make changes to a text to improve it, while retain means to continue to keep something unchanged.",
    "partOfSpeech": "Verb",
    "whyItFits": "Instead of changing or modifying a document, keeping it in its original form provides a sharp contrast.",
    "optionMeta": {
      "retain": {
        "en": "to continue to keep something; to keep possession of",
        "bn": "বজায় রাখা"
      },
      "modify": {
        "en": "to make partial or minor changes to something",
        "bn": "রূপান্তর করা",
        "why": "This serves as a close synonym to amend, involving alteration rather than preservation."
      },
      "alter": {
        "en": "to change or cause to change in character or composition",
        "bn": "পরিবর্তন করা",
        "why": "This has the same meaning as making an amendment or change."
      },
      "revise": {
        "en": "to re-examine and make alterations to a written or printed matter",
        "bn": "সংশোধন করা",
        "why": "This is synonymous with amending, as both involve updating or improving text."
      }
    }
  },
  {
    "id": "iba-ant-0218",
    "difficulty": "medium",
    "targetWord": "facade",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"facade\" with which option reverses the meaning of: \"Behind his friendly facade, he harbored deep resentment toward his colleagues\"?",
    "options": [
      "prettense",
      "reality",
      "show",
      "mask"
    ],
    "correctIndex": 1,
    "explanation": "Facade refers to a deceptive outward appearance, whereas reality refers to the true state of things.",
    "partOfSpeech": "Noun",
    "whyItFits": "A false front is contrasted directly by genuine truth and reality.",
    "optionMeta": {
      "reality": {
        "en": "the state of things as they actually exist",
        "bn": "বাস্তবতা"
      },
      "prettense": {
        "en": "an attempt to make something that is not the case appear true",
        "bn": "ভান করা",
        "why": "This acts as a synonym for facade, denoting a false show."
      },
      "show": {
        "en": "an outward display or exhibition",
        "bn": "প্রদর্শন",
        "why": "This represents the superficial surface presentation similar to a facade."
      },
      "mask": {
        "en": "a covering for all or part of the face, used for disguise",
        "bn": "মুখোশ",
        "why": "This is a metaphorical synonym for a false appearance."
      }
    }
  },
  {
    "id": "iba-ant-0219",
    "difficulty": "medium",
    "targetWord": "exacerbate",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"exacerbate\" as used in: \"The heavy rainfall threatened to exacerbate the flooding in the low-lying agricultural districts\"?",
    "options": [
      "intensify",
      "worsen",
      "alleviate",
      "aggravate"
    ],
    "correctIndex": 2,
    "explanation": "Exacerbate means to make a problem or bad situation worse, while alleviate means to make suffering or a problem less severe.",
    "partOfSpeech": "Verb",
    "whyItFits": "Relieving or mitigating a severe condition is the direct antonym of making it worse.",
    "optionMeta": {
      "alleviate": {
        "en": "to make suffering, deficiency, or a problem less severe",
        "bn": "উপশম করা"
      },
      "worsen": {
        "en": "to make or become worse",
        "bn": "খারাপ করা",
        "why": "This is a direct synonym of exacerbate, meaning to increase severity."
      },
      "intensify": {
        "en": "to become or make more intense or sharp",
        "bn": "তীব্রতর করা",
        "why": "This shares the compounding nature of exacerbate rather than reducing it."
      },
      "aggravate": {
        "en": "to make a problem, injury, or offense worse or more serious",
        "bn": "অবনতি ঘটানো",
        "why": "This is synonymous with exacerbating a bad situation."
      }
    }
  },
  {
    "id": "iba-ant-0220",
    "difficulty": "medium",
    "targetWord": "fulminate",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of political discourse, which choice stands in sharpest contrast to \"fulminate\" in: \"The activist continued to fulminate against the new economic policies during the rally\"?",
    "options": [
      "criticize",
      "denounce",
      "protest",
      "praise"
    ],
    "correctIndex": 3,
    "explanation": "Fulminate means to express vehement protest or censure, whereas praise means to express warm approval or admiration.",
    "partOfSpeech": "Verb",
    "whyItFits": "Loudly protesting or attacking something is contrasted by offering praise or commendation.",
    "optionMeta": {
      "praise": {
        "en": "to express warm approval or admiration of",
        "bn": "প্রশংসা করা"
      },
      "denounce": {
        "en": "to publicly declare to be wrong or evil",
        "bn": "নিন্দা করা",
        "why": "This is a synonym of fulminate, involving harsh public criticism."
      },
      "protest": {
        "en": "to express an objection to what someone has said or done",
        "bn": "প্রতিবাদ করা",
        "why": "This forms the core action of fulminating, thus serving as a synonym."
      },
      "criticize": {
        "en": "to indicate the faults of someone or something in a disapproving way",
        "bn": "সমালোচনা করা",
        "why": "This aligns closely with the negative and condemning tone of fulminating."
      }
    }
  },
  {
    "id": "iba-ant-0221",
    "difficulty": "medium",
    "targetWord": "diatribe",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"diatribe\" with which option reverses the meaning of: \"The editorial was little more than a bitter diatribe against the city council's zoning decisions\"?",
    "options": [
      "praise",
      "tirade",
      "polemic",
      "harangue"
    ],
    "correctIndex": 0,
    "explanation": "A diatribe is a forceful and bitter verbal attack, while praise is an expression of approval or admiration.",
    "partOfSpeech": "Noun",
    "whyItFits": "A harsh, hostile verbal assault is opposites with an expression of commendation.",
    "optionMeta": {
      "praise": {
        "en": "the expression of approval or admiration",
        "bn": "প্রশংসা"
      },
      "tirade": {
        "en": "a long, angry speech of criticism or accusation",
        "bn": "দীর্ঘ ক্ষুব্ধ বক্তব্য",
        "why": "This is a synonym of diatribe, describing a bitter verbal attack."
      },
      "polemic": {
        "en": "a strong verbal or written attack on someone or something",
        "bn": "বিতর্কিত আক্রমণ",
        "why": "This matches the argumentative and hostile nature of a diatribe."
      },
      "harangue": {
        "en": "a lengthy and aggressive speech",
        "bn": "উগ্র বক্তৃতা",
        "why": "This acts as a synonymous aggressive verbal outburst."
      }
    }
  },
  {
    "id": "iba-ant-0222",
    "difficulty": "hard",
    "targetWord": "obloquy",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of public reputation, which choice stands in sharpest contrast to \"obloquy\" in: \"Despite facing years of unjustified obloquy, the scientist's pioneering research was finally vindicated\"?",
    "options": [
      "vilification",
      "approval",
      "censure",
      "opprobrium"
    ],
    "correctIndex": 1,
    "explanation": "Obloquy means strong public criticism or verbal abuse resulting in public shame, whereas approval means official acceptance or commendation.",
    "partOfSpeech": "Noun",
    "whyItFits": "Enduring severe public condemnation is sharply contrasted by receiving public approval and esteem.",
    "optionMeta": {
      "approval": {
        "en": "the belief that someone or something is good or acceptable",
        "bn": "অনুমোদন বা প্রশংসা"
      },
      "vilification": {
        "en": "the action of bitterly disparaging someone or something",
        "bn": "কলঙ্কভঞ্জন বা নিন্দা",
        "why": "This is a direct synonym of obloquy, representing severe verbal abuse."
      },
      "censure": {
        "en": "the expression of formal disapproval",
        "bn": "ভর্ৎসনা",
        "why": "This shares the negative, critical sense of obloquy rather than opposing it."
      },
      "opprobrium": {
        "en": "harsh criticism or censure",
        "bn": "জননিন্দা",
        "why": "This acts as a synonym denoting disgrace and harsh public criticism."
      }
    }
  },
  {
    "id": "iba-ant-0223",
    "difficulty": "hard",
    "targetWord": "propitiate",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"propitiate\" with which option reverses the meaning of: \"Ancient rituals were designed to propitiate the angry gods and secure a bountiful harvest\"?",
    "options": [
      "appease",
      "pacify",
      "anger",
      "conciliate"
    ],
    "correctIndex": 2,
    "explanation": "Propitiate means to win or regain the favor of a god, spirit, or person by doing something that pleases them, while anger means to provoke hostility or displeasure.",
    "partOfSpeech": "Verb",
    "whyItFits": "Seeking to calm or win over a deity is the opposite of provoking or angering them.",
    "optionMeta": {
      "anger": {
        "en": "to cause someone to feel annoyed or enraged",
        "bn": "ক্রোধিত করা"
      },
      "pacify": {
        "en": "to quell the anger, agitation, or excitement of",
        "bn": "শান্ত করা",
        "why": "This is a direct synonym of propitiate, meaning to calm or satisfy."
      },
      "appease": {
        "en": "to pacify or placate someone by acceding to their demands",
        "bn": "তুষ্ট করা",
        "why": "This serves as a synonym representing the calming of a disgruntled entity."
      },
      "conciliate": {
        "en": "to stop someone from being angry or discontented",
        "bn": "মীমাংসা করা",
        "why": "This aligns closely with soothing hostility rather than inciting it."
      }
    }
  },
  {
    "id": "iba-ant-0224",
    "difficulty": "hard",
    "targetWord": "ineffable",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of emotional expression, which choice stands in sharpest contrast to \"ineffable\" in: \"The breathtaking view of the Himalayan sunrise evoked an ineffable sense of peace\"?",
    "options": [
      "unutterable",
      "unspeakable",
      "inexpressible",
      "describable"
    ],
    "correctIndex": 3,
    "explanation": "Ineffable means too great or extreme to be expressed or described in words, whereas describable means capable of being described or put into words.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Something that defies description is directly opposed by something that can be easily articulated.",
    "optionMeta": {
      "describable": {
        "en": "capable of being described or portrayed",
        "bn": "বর্ণনাযোগ্য"
      },
      "unspeakable": {
        "en": "too great or extreme to be expressed or described in words",
        "bn": "অবর্ণনীয়",
        "why": "This is a direct synonym of ineffable, meaning beyond expression."
      },
      "inexpressible": {
        "en": "too strong or great to be expressed or described",
        "bn": "অপ্রকাশ্য",
        "why": "This shares the exact definition of defying verbal description."
      },
      "unutterable": {
        "en": "too great, intense, or awful to be expressed",
        "bn": "উচ্চারণাতীত",
        "why": "This acts as a synonymous descriptor for that which cannot be spoken."
      }
    }
  },
  {
    "id": "iba-ant-0225",
    "difficulty": "easy",
    "targetWord": "swiftly",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"swiftly\" as used in: \"The manager acted swiftly to resolve the payroll discrepancy before it escalated\"?",
    "options": [
      "slowly",
      "rapidly",
      "briskly",
      "hastily"
    ],
    "correctIndex": 0,
    "explanation": "Swiftly means moving with high speed. Slowly is the direct antonym, denoting a low speed or gradual pace.",
    "partOfSpeech": "Adverb",
    "whyItFits": "Slowly provides the exact contrary meaning to the adverb swiftly in this operational context.",
    "optionMeta": {
      "slowly": {
        "en": "at a slow pace",
        "bn": "ধীরে ধীরে"
      },
      "rapidly": {
        "en": "very quickly",
        "bn": "দ্রুতগতিতে",
        "why": "Rapidly is a synonym of swiftly, not an antonym."
      },
      "briskly": {
        "en": "active and fast",
        "bn": "চটপটেভাবে",
        "why": "Briskly shares a similar meaning to swiftly and does not reverse it."
      },
      "hastily": {
        "en": "with excessive speed",
        "bn": "তাড়াহুড়ো করে",
        "why": "Hastily means hurriedly, acting as a synonym rather than an antonym."
      }
    }
  },
  {
    "id": "iba-ant-0226",
    "difficulty": "easy",
    "targetWord": "filth",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"filth\" with which option reverses the meaning of: \"Inspectors cited the restaurant for accumulating dangerous levels of filth in the kitchen\"?",
    "options": [
      "sodden",
      "cleanliness",
      "grime",
      "sordid"
    ],
    "correctIndex": 1,
    "explanation": "Filth refers to disgusting dirt or foul matter. Cleanliness is the exact opposite, representing a state of being clean.",
    "partOfSpeech": "Noun",
    "whyItFits": "Cleanliness forms the direct antonym to filth in sanitation evaluations.",
    "optionMeta": {
      "cleanliness": {
        "en": "the state of being clean",
        "bn": "পরিচ্ছন্নতা"
      },
      "sodden": {
        "en": "soaked through",
        "bn": "সিক্ত বা ভেজা",
        "why": "Sodden is an adjective meaning soaked, whereas filth is a noun."
      },
      "grime": {
        "en": "engrained dirt",
        "bn": "ময়লা বা কালি",
        "why": "Grime is a close synonym of filth, not an antonym."
      },
      "sordid": {
        "en": "involving ignoble actions",
        "bn": "অস্বস্তিকর বা জঘন্য",
        "why": "Sordid is an adjective, whereas filth is a noun in this context."
      }
    }
  },
  {
    "id": "iba-ant-0227",
    "difficulty": "easy",
    "targetWord": "improvement",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of corporate metrics, which choice stands in sharpest contrast to \"improvement\" as used in: \"The quarterly financial report showed a steady improvement across all business units\"?",
    "options": [
      "progress",
      "amelioration",
      "setback",
      "advancement"
    ],
    "correctIndex": 2,
    "explanation": "Improvement denotes becoming better or making progress. A setback is a reversal or check in progress.",
    "partOfSpeech": "Noun",
    "whyItFits": "Setback serves as a direct antonym representing a negative turn in performance.",
    "optionMeta": {
      "setback": {
        "en": "a reversal in progress",
        "bn": "পশ্চাদপসরণ বা বিপত্তি"
      },
      "amelioration": {
        "en": "the act of making something better",
        "bn": "উন্নয়ন",
        "why": "Amelioration is a direct synonym of improvement."
      },
      "progress": {
        "en": "forward movement",
        "bn": "অগ্রগতি",
        "why": "Progress aligns with improvement rather than contrasting it."
      },
      "advancement": {
        "en": "development or promotion",
        "bn": "উন্নতি",
        "why": "Advancement is synonymous with improvement in business performance."
      }
    }
  },
  {
    "id": "iba-ant-0228",
    "difficulty": "easy",
    "targetWord": "puerile",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"puerile\" as used in: \"The board members dismissed the speaker's arguments as completely puerile and unprofessional\"?",
    "options": [
      "trivial",
      "infantile",
      "childish",
      "mature"
    ],
    "correctIndex": 3,
    "explanation": "Puerile means childishly silly and trivial. Mature is the direct antonym, denoting adult-like sensible behavior.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Mature directly opposes the childish connotation of puerile in professional settings.",
    "optionMeta": {
      "mature": {
        "en": "fully developed or sensible",
        "bn": "পরিপক্ক"
      },
      "infantile": {
        "en": "characteristic of an infant",
        "bn": "শিশুসুলভ",
        "why": "Infantile is a synonym of puerile, denoting a lack of maturity."
      },
      "childish": {
        "en": "silly or immature",
        "bn": "ছেলেমানুষী",
        "why": "Childish shares the exact same meaning domain as puerile."
      },
      "trivial": {
        "en": "of little value or importance",
        "bn": "তুচ্ছ",
        "why": "Trivial relates to significance rather than developmental maturity."
      }
    }
  },
  {
    "id": "iba-ant-0229",
    "difficulty": "easy",
    "targetWord": "omniscient",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"omniscient\" with which option reverses the meaning of: \"No single strategist can claim to be omniscient regarding future market trends\"?",
    "options": [
      "ignorant",
      "all-knowing",
      "wise",
      "sagacious"
    ],
    "correctIndex": 0,
    "explanation": "Omniscient means knowing everything. Ignorant is the antonym, indicating a lack of knowledge or awareness.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Ignorant correctly reverses the state of possessing all knowledge.",
    "optionMeta": {
      "ignorant": {
        "en": "lacking knowledge or awareness",
        "bn": "অজ্ঞ"
      },
      "all-knowing": {
        "en": "having infinite knowledge",
        "bn": "সর্বজ্ঞ",
        "why": "All-knowing is a direct definition and synonym of omniscient."
      },
      "wise": {
        "en": "having experience and good judgment",
        "bn": "বিজ্ঞ",
        "why": "Wise relates to judgment rather than complete universal knowledge."
      },
      "sagacious": {
        "en": "having keen mental discernment",
        "bn": "দূরদর্শী",
        "why": "Sagacious denotes shrewdness, not the exact opposite of knowing everything."
      }
    }
  },
  {
    "id": "iba-ant-0231",
    "difficulty": "medium",
    "targetWord": "predicament",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"predicament\" as used in: \"Legal advisors worked overnight to extract the firm from its financial predicament\"?",
    "options": [
      "dilemma",
      "quandary",
      "solution",
      "quagmire"
    ],
    "correctIndex": 2,
    "explanation": "A predicament is a difficult, unpleasant, or embarrassing situation. A solution represents the resolution or way out of such trouble.",
    "partOfSpeech": "Noun",
    "whyItFits": "Solution serves as the proper conceptual antonym to a difficult predicament.",
    "optionMeta": {
      "solution": {
        "en": "a means of solving a problem",
        "bn": "সমাধান"
      },
      "quandary": {
        "en": "a state of perplexity",
        "bn": "দ্বিধা বা জটিল অবস্থা",
        "why": "Quandary is a synonym of predicament, not an antonym."
      },
      "dilemma": {
        "en": "a difficult choice between alternatives",
        "bn": "সুসংকট বা উভয়সংকট",
        "why": "Dilemma is synonymous with predicament."
      },
      "quagmire": {
        "en": "a soft boggy area or complex situation",
        "bn": "জটিল বা কাদাটে পরিস্থিতি",
        "why": "Quagmire functions as a synonym representing trouble."
      }
    }
  },
  {
    "id": "iba-ant-0232",
    "difficulty": "medium",
    "targetWord": "ruddy",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"ruddy\" with which option reverses the meaning of: \"Despite working outdoors for decades, his complexion remained surprisingly ruddy and vibrant\"?",
    "options": [
      "rosy",
      "flushed",
      "blooming",
      "pale"
    ],
    "correctIndex": 3,
    "explanation": "Ruddy describes a healthy reddish color of skin. Pale is the antonym, indicating a light or washed-out skin tone.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Pale directly contrasts with the reddish, glowing nature of a ruddy complexion.",
    "optionMeta": {
      "pale": {
        "en": "light in color or having little color",
        "bn": "ফ্যাকাশে"
      },
      "flushed": {
        "en": "red and hot, typically as the result of illness or excitement",
        "bn": "লালচে বা উত্তপ্ত",
        "why": "Flushed is a synonym of ruddy."
      },
      "blooming": {
        "en": "having the freshness and vitality of youth",
        "bn": "উজ্জ্বল বা স্বাস্থ্যোজ্জ্বল",
        "why": "Blooming aligns with the healthy look of ruddy."
      },
      "rosy": {
        "en": "pink or red in color",
        "bn": "গোলাপী বা লালচে",
        "why": "Rosy is synonymous with ruddy."
      }
    }
  },
  {
    "id": "iba-ant-0233",
    "difficulty": "medium",
    "targetWord": "satiate",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of consumer demand, which choice stands in sharpest contrast to \"satiate\" as used in: \"The new product launch did little to satiate the growing market appetite\"?",
    "options": [
      "starve",
      "glut",
      "quench",
      "surfeit"
    ],
    "correctIndex": 0,
    "explanation": "Satiate means to satisfy fully. Starve implies depriving or leaving completely unsatisfied, serving as an antonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Starve creates the exact reverse of satisfying a demand fully.",
    "optionMeta": {
      "starve": {
        "en": "to suffer or cause to suffer from hunger",
        "bn": "অনাহারে রাখা বা বঞ্চিত করা"
      },
      "glut": {
        "en": "supply or fill to excess",
        "bn": "অতিরিক্ত পূর্ণ করা",
        "why": "Glut is a synonym of satiating or overfilling."
      },
      "quench": {
        "en": "satisfy thirst",
        "bn": "নিবৃত্ত করা",
        "why": "Quench is synonymous with satisfying a requirement."
      },
      "surfeit": {
        "en": "cause to desire no more by supplying excess",
        "bn": "অতিরিক্ত ভোজন বা সরবরাহ করানো",
        "why": "Surfeit is a direct synonym of satiate."
      }
    }
  },
  {
    "id": "iba-ant-0234",
    "difficulty": "medium",
    "targetWord": "calumny",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"calumny\" with which option reverses the meaning of: \"The politician fought back against the media calumny with hard evidence\"?",
    "options": [
      "defamation",
      "praise",
      "slander",
      "vilification"
    ],
    "correctIndex": 1,
    "explanation": "Calumny is a damaging false statement or slander. Praise is the antonym, representing commendation and positive acclaim.",
    "partOfSpeech": "Noun",
    "whyItFits": "Praise directly opposes the damaging nature of calumny.",
    "optionMeta": {
      "praise": {
        "en": "express warm approval or admiration",
        "bn": "প্রশংসা"
      },
      "defamation": {
        "en": "the action of damaging the good reputation of someone",
        "bn": "মানহানি",
        "why": "Defamation is a direct synonym of calumny."
      },
      "slander": {
        "en": "the action or crime of making a false spoken statement",
        "bn": "অপবাদ",
        "why": "Slander shares the identical meaning category of false accusation."
      },
      "vilification": {
        "en": "abusive written or spoken statements",
        "bn": "নিন্দাবাদ",
        "why": "Vilification is synonymous with calumny."
      }
    }
  },
  {
    "id": "iba-ant-0235",
    "difficulty": "medium",
    "targetWord": "encroach",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of land property rights, which choice stands in sharpest contrast to \"encroach\" as used in: \"Developers were warned not to encroach upon the protected wetland zone\"?",
    "options": [
      "trespass",
      "infringe",
      "withdraw",
      "invade"
    ],
    "correctIndex": 2,
    "explanation": "Encroach means to intrude gradually upon property or rights. Withdraw means to pull back or retreat, acting as the antonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Withdraw reverses the action of advancing or intruding upon boundaries.",
    "optionMeta": {
      "withdraw": {
        "en": "to pull back or move away",
        "bn": "পিছু হটা বা প্রত্যাহার করা"
      },
      "infringe": {
        "en": "actively break the terms of a law or agreement",
        "bn": "লঙ্ঘন করা",
        "why": "Infringe is a synonym for encroaching."
      },
      "trespass": {
        "en": "enter someone's land without permission",
        "bn": "অনধিকার প্রবেশ করা",
        "why": "Trespass is synonymous with encroachment."
      },
      "invade": {
        "en": "enter a place in large numbers to occupy it",
        "bn": "আক্রমণ করা বা দখল করা",
        "why": "Invade functions as a synonym of encroaching."
      }
    }
  },
  {
    "id": "iba-ant-0236",
    "difficulty": "hard",
    "targetWord": "reconciliation",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"reconciliation\" as used in: \"Despite months of mediation, any hope of reconciliation between the rival factions vanished\"?",
    "options": [
      "rally",
      "accord",
      "detente",
      "quarrel"
    ],
    "correctIndex": 3,
    "explanation": "Reconciliation refers to restoring friendly relations or making peace. A quarrel is a heated argument or dispute, serving as an antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Quarrel captures the state of active hostility rather than peace-making.",
    "optionMeta": {
      "quarrel": {
        "en": "an angry argument or disagreement",
        "bn": "ঝগড়া বা বিরোধ"
      },
      "accord": {
        "en": "an official agreement or treaty",
        "bn": "চুক্তি বা সম্প্রীতি",
        "why": "Accord is a synonym of reconciliation."
      },
      "detente": {
        "en": "the easing of hostility or strained relations",
        "bn": "সম্পর্ক শিথিলকরণ",
        "why": "Detente aligns with the peaceful intent of reconciliation."
      },
      "rally": {
        "en": "come together in order to support a common cause",
        "bn": "সমাবেশ বা ঐক্যবদ্ধ হওয়া",
        "why": "Rally implies coming together, which counters separation or quarrel."
      }
    }
  },
  {
    "id": "iba-ant-0237",
    "difficulty": "hard",
    "targetWord": "inscrutable",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"inscrutable\" with which option reverses the meaning of: \"The CEO maintained an inscrutable expression throughout the high-stakes merger negotiations\"?",
    "options": [
      "clear",
      "enigmatic",
      "arcane",
      "unfathomable"
    ],
    "correctIndex": 0,
    "explanation": "Inscrutable means impossible to understand or interpret. Clear is the antonym, indicating something easily understood and transparent.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Clear directly reverses the impenetrable nature of an inscrutable expression.",
    "optionMeta": {
      "clear": {
        "en": "easy to perceive, understand, or interpret",
        "bn": "স্পষ্ট"
      },
      "enigmatic": {
        "en": "difficult to interpret or mysterious",
        "bn": "রহস্যময়",
        "why": "Enigmatic is a direct synonym of inscrutable."
      },
      "arcane": {
        "en": "understood by few; mysterious",
        "bn": "রহস্যময় বা দুর্গম",
        "why": "Arcane shares a similar meaning of being hard to comprehend."
      },
      "unfathomable": {
        "en": "incapable of being fully explored or understood",
        "bn": "অগাধ বা বোধগম্যতার বাইরে",
        "why": "Unfathomable is synonymous with inscrutable."
      }
    }
  },
  {
    "id": "iba-ant-0238",
    "difficulty": "hard",
    "targetWord": "fatalist",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of strategic business planning, which choice stands in sharpest contrast to \"fatalist\" as used in: \"Unlike the board's resident fatalist, she believed management could actively shape the company's destiny\"?",
    "options": [
      "defeatist",
      "optimist",
      "skeptic",
      "cynic"
    ],
    "correctIndex": 1,
    "explanation": "A fatalist believes that all events are predetermined and inevitable. An optimist believes that outcomes can be positive and influenced by human agency.",
    "partOfSpeech": "Noun",
    "whyItFits": "Optimist contrasts with the passive acceptance of a fatalist.",
    "optionMeta": {
      "optimist": {
        "en": "a person who tends to be hopeful and confident about the future",
        "bn": "আশাবাদী"
      },
      "defeatist": {
        "en": "a person who expects or accepts failure",
        "bn": "হতাশাবাদী",
        "why": "Defeatist is a close synonym of fatalist regarding outcome acceptance."
      },
      "skeptic": {
        "en": "a person inclined to question or doubt accepted opinions",
        "bn": "সংশয়বাদী",
        "why": "A skeptic doubts claims pending evidence rather than opposing fatalism with active confidence."
      },
      "cynic": {
        "en": "a person who believes that people are motivated purely by self-interest",
        "bn": "সিনিক বা সংশয়বাদী",
        "why": "Cynic questions motives rather than accepting predetermined fate."
      }
    }
  },
  {
    "id": "iba-ant-0239",
    "difficulty": "easy",
    "targetWord": "pessimism",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"pessimism\" as used in: \"Despite the economic downturn, the CEO's address was refreshingly free of pessimism\"?",
    "options": [
      "doubt",
      "cynicism",
      "optimism",
      "realism"
    ],
    "correctIndex": 2,
    "explanation": "Pessimism refers to a tendency to see the worst aspect of things. Its direct antonym is optimism, which is a hopeful and confident state of mind.",
    "partOfSpeech": "Noun",
    "whyItFits": "Optimism directly opposes the gloomy outlook of pessimism.",
    "optionMeta": {
      "optimism": {
        "en": "Hopefulness and confidence about the future",
        "bn": "আশাবাদ"
      },
      "cynicism": {
        "en": "An inclination to believe that people are motivated purely by self-interest",
        "bn": "সিনিকবাদ",
        "why": "Cynicism denotes distrust, which is a shade of negativity rather than a true positive antonym."
      },
      "doubt": {
        "en": "A feeling of uncertainty or lack of conviction",
        "bn": "সন্দেহ",
        "why": "Doubt is a state of uncertainty rather than the clear positive counterpart required."
      },
      "realism": {
        "en": "The quality or fact of representing a person or thing in a way that is accurate",
        "bn": "বাস্তববাদ",
        "why": "Realism relates to practicality and accepting situations as they are, not strictly hopefulness."
      }
    }
  },
  {
    "id": "iba-ant-0240",
    "difficulty": "easy",
    "targetWord": "legible",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of historical documents, which choice stands in sharpest contrast to \"legible\" in the sentence: \"The ancient manuscript was barely legible after centuries of decay\"?",
    "options": [
      "neat",
      "clear",
      "obscure",
      "illegible"
    ],
    "correctIndex": 3,
    "explanation": "Legible means clear enough to read. The exact antonym is illegible, meaning not clear enough to be read.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Illegible is the direct prefix-based antonym for readable text.",
    "optionMeta": {
      "illegible": {
        "en": "Not clear enough to be read",
        "bn": "অস্পষ্ট বা পাঠের অযোগ্য"
      },
      "clear": {
        "en": "Easy to perceive, understand, or interpret",
        "bn": "স্পষ্ট",
        "why": "Clear is a synonym of legible, not an antonym."
      },
      "obscure": {
        "en": "Not discovered or known about; uncertain",
        "bn": "অস্পষ্ট",
        "why": "Obscure means difficult to understand or unknown, whereas legible strictly concerns readability."
      },
      "neat": {
        "en": "Tidy, clean, and well-organized",
        "bn": "পরিচ্ছন্ন",
        "why": "Neat refers to tidiness rather than the literal ability to read text."
      }
    }
  },
  {
    "id": "iba-ant-0241",
    "difficulty": "easy",
    "targetWord": "rue",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"rue\" with which option reverses the meaning of: \"The board of directors began to rue their hasty acquisition of the failing tech startup\"?",
    "options": [
      "delight",
      "regret",
      "mourn",
      "laments"
    ],
    "correctIndex": 0,
    "explanation": "To rue means to bitterly regret something. The antonym is to delight in or celebrate it.",
    "partOfSpeech": "Verb",
    "whyItFits": "Delight represents a state of joy that directly reverses sorrow and regret.",
    "optionMeta": {
      "delight": {
        "en": "Please someone greatly or take great pleasure",
        "bn": "আনন্দিত হওয়া"
      },
      "regret": {
        "en": "Feel sad, repentant, or disappointed over an occurrence",
        "bn": "অনুতপ্ত হওয়া",
        "why": "Regret is a direct synonym of rue, making it incorrect for an antonym question."
      },
      "mourn": {
        "en": "Feel or show deep sorrow or regret",
        "bn": "শোক প্রকাশ করা",
        "why": "Mourn shares the sorrowful connotation of rue rather than serving as its opposite."
      },
      "laments": {
        "en": "Express passionate grief about",
        "bn": "বিলাপ করা",
        "why": "Lamenting is synonymous with expressing grief or regret."
      }
    }
  },
  {
    "id": "iba-ant-0242",
    "difficulty": "easy",
    "targetWord": "responsible",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"responsible\" as used in: \"Senior executives are held responsible for regulatory compliance failures\"?",
    "options": [
      "liable",
      "exempt",
      "accountable",
      "answerable"
    ],
    "correctIndex": 1,
    "explanation": "In this governance context, responsible means having an obligation or liability. Exempt means free from an obligation or liability, serving as the antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Exempt completely removes the duty or liability implied by responsible.",
    "optionMeta": {
      "exempt": {
        "en": "Free from an obligation or liability imposed on others",
        "bn": "অব্যাহতিপ্রাপ্ত"
      },
      "liable": {
        "en": "Responsible by law; legally answerable",
        "bn": "আইনগতভাবে দায়ী",
        "why": "Liable is a close synonym of responsible in legal contexts."
      },
      "accountable": {
        "en": "Required or expected to justify actions or decisions",
        "bn": "জবাবদিহি করতে বাধ্য",
        "why": "Accountable shares the exact same meaning as being responsible."
      },
      "answerable": {
        "en": "Responsible for something",
        "bn": "উত্তরাধিকারী বা দায়ী",
        "why": "Answerable is synonymous with being responsible."
      }
    }
  },
  {
    "id": "iba-ant-0243",
    "difficulty": "easy",
    "targetWord": "supple",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of industrial rubber manufacturing, which choice stands in sharpest contrast to \"supple\" in the sentence: \"The new synthetic polymer remained remarkably supple under extreme freezing conditions\"?",
    "options": [
      "pliant",
      "flexible",
      "stiff",
      "elastic"
    ],
    "correctIndex": 2,
    "explanation": "Supple means bending easily and gracefully, or flexible. Stiff means rigid and unbending, providing the sharpest contrast.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Stiff directly opposes the flexibility denoted by supple.",
    "optionMeta": {
      "stiff": {
        "en": "Rigid or firm; difficult to bend or change",
        "bn": "অনমনীয় বা শক্ত"
      },
      "flexible": {
        "en": "Capable of bending easily without breaking",
        "bn": "নমনীয়",
        "why": "Flexible is a primary synonym of supple."
      },
      "pliant": {
        "en": "Easily bent; pliable",
        "bn": "সহজে বাঁকানো যায় এমন",
        "why": "Pliant means flexible and shares the exact meaning of supple."
      },
      "elastic": {
        "en": "Able to resume normal shape after being stretched or compressed",
        "bn": "স্থিতিস্থাপক",
        "why": "Elasticity relates to stretching and springing back, sharing conceptual closeness to flexibility."
      }
    }
  },
  {
    "id": "iba-ant-0244",
    "difficulty": "medium",
    "targetWord": "aver",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"aver\" with which option reverses the meaning of: \"During the cross-examination, the witness continued to aver that the transaction was completely legal\"?",
    "options": [
      "maintain",
      "assert",
      "declare",
      "deny"
    ],
    "correctIndex": 3,
    "explanation": "To aver means to state or assert to be the case. To deny is to state that something is not true, thereby reversing the action.",
    "partOfSpeech": "Verb",
    "whyItFits": "Deny directly counters the affirmative declaration of aver.",
    "optionMeta": {
      "deny": {
        "en": "State that something is not true",
        "bn": "অস্বীকার করা"
      },
      "assert": {
        "en": "State a fact or belief confidently and forcefully",
        "bn": "দৃঢ়ভাবে দাবি করা",
        "why": "Assert is a direct synonym of aver."
      },
      "declare": {
        "en": "Say something in a solemn and emphatic manner",
        "bn": "ঘোষণা করা",
        "why": "Declare is synonymous with making a firm statement."
      },
      "maintain": {
        "en": "Cause or enable a condition or situation to continue",
        "bn": "বজায় রাখা বা দাবি করা",
        "why": "Maintain in this conversational context means to assert or persist in a claim."
      }
    }
  },
  {
    "id": "iba-ant-0245",
    "difficulty": "medium",
    "targetWord": "dross",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of corporate asset valuation, which choice stands in sharpest contrast to \"dross\" in the sentence: \"The auditor quickly separated the valuable intellectual property from the operational dross\"?",
    "options": [
      "asset",
      "waste",
      "refuse",
      "debris"
    ],
    "correctIndex": 0,
    "explanation": "Dross refers to something regarded as worthless, rubbish, or waste. An asset is a useful or valuable thing, making it the antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Asset represents high value, directly countering worthless dross.",
    "optionMeta": {
      "asset": {
        "en": "A useful or valuable thing, person, or quality",
        "bn": "সম্পদ"
      },
      "waste": {
        "en": "Eliminated or discarded substances",
        "bn": "বর্জ্য",
        "why": "Waste is a direct synonym of dross."
      },
      "refuse": {
        "en": "Matter thrown away as worthless",
        "bn": "আবর্জনা",
        "why": "Refuse means trash or waste, synonymous with dross."
      },
      "debris": {
        "en": "Scattered pieces of waste or remains",
        "bn": "ভগ্নাবশেষ বা জঞ্জাল",
        "why": "Debris refers to scattered wreckage or waste, aligning with dross."
      }
    }
  },
  {
    "id": "iba-ant-0246",
    "difficulty": "medium",
    "targetWord": "fervid",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"fervid\" as used in: \"The union leader delivered a fervid speech rallying the factory workers\"?",
    "options": [
      "passionate",
      "dispassionate",
      "ardent",
      "vehement"
    ],
    "correctIndex": 1,
    "explanation": "Fervid means intensely enthusiastic or passionate. Dispassionate means not influenced by strong emotion, acting as the proper antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Dispassionate removes the intense emotional heat characteristic of a fervid speech.",
    "optionMeta": {
      "dispassionate": {
        "en": "Not influenced by strong emotion, and so able to be rational and impartial",
        "bn": "আবেগহীন বা নিরপেক্ষ"
      },
      "passionate": {
        "en": "Showing or caused by strong feelings or a strong belief",
        "bn": "আবেগপূর্ণ",
        "why": "Passionate is a direct synonym of fervid."
      },
      "ardent": {
        "en": "Very enthusiastic or passionate",
        "bn": "উৎসাহী",
        "why": "Ardent means glowing or passionate, synonymous with fervid."
      },
      "vehement": {
        "en": "Showing strong feeling; forceful, passionate, or intense",
        "bn": "প্রবল বা তীব্র",
        "why": "Vehement shares the high emotional intensity of fervid."
      }
    }
  },
  {
    "id": "iba-ant-0247",
    "difficulty": "medium",
    "targetWord": "reprobate",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"reprobate\" with which option reverses the meaning of: \"Despite his reputation as a corporate reprobate, he donated millions to charity\"?",
    "options": [
      "miscreant",
      "scoundrel",
      "saint",
      "rogue"
    ],
    "correctIndex": 2,
    "explanation": "A reprobate is an unprincipled person or scoundrel. A saint is a virtuous, pious person, providing a clear moral antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Saint represents supreme moral goodness, reversing the unprincipled nature of a reprobate.",
    "optionMeta": {
      "saint": {
        "en": "A person acknowledged as holy or virtuous",
        "bn": "ধার্মিক বা পুণ্যবান ব্যক্তি"
      },
      "scoundrel": {
        "en": "An unscrupulous villain",
        "bn": "দুষ্ট লোক বা বদমাইশ",
        "why": "Scoundrel is a direct synonym of reprobate."
      },
      "miscreant": {
        "en": "A person who has done something wrong or unlawful",
        "bn": "অপরাধী",
        "why": "Miscreant refers to an evildoer, synonymous with reprobate."
      },
      "rogue": {
        "en": "A dishonest or unprincipled man",
        "bn": "প্রতারক ব্যক্তি",
        "why": "Rogue shares the negative moral connotation of reprobate."
      }
    }
  },
  {
    "id": "iba-ant-0248",
    "difficulty": "medium",
    "targetWord": "piquancy",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of culinary reviews, which choice stands in sharpest contrast to \"piquancy\" in the sentence: \"The chef added chili flakes to give the sauce a delightful piquancy\"?",
    "options": [
      "pungency",
      "tang",
      "tartness",
      "blandness"
    ],
    "correctIndex": 3,
    "explanation": "Piquancy refers to a pleasantly sharp or appetizing flavor. Blandness refers to a lack of strong flavor or taste, serving as the antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Blandness directly opposes the sharp, stimulating flavor of piquancy.",
    "optionMeta": {
      "blandness": {
        "en": "The quality of lacking strong features or characteristics; tastelessness",
        "bn": "স্বাদহীনতা বা নিস্তেজ ভাব"
      },
      "tang": {
        "en": "A strong taste or smell",
        "bn": "তীব্র স্বাদ বা গন্ধ",
        "why": "Tang is a synonym denoting a sharp, distinctive flavor."
      },
      "tartness": {
        "en": "Sharp or acid in taste",
        "bn": "টক ভাব",
        "why": "Tartness is synonymous with sharp culinary profiles like piquancy."
      },
      "pungency": {
        "en": "Having a sharp and often biting taste or smell",
        "bn": "ঝাল বা তীব্র গন্ধ",
        "why": "Pungency shares the quality of sharp flavor intensity."
      }
    }
  },
  {
    "id": "iba-ant-0249",
    "difficulty": "medium",
    "targetWord": "apprehend",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"apprehend\" as used in: \"The police were quick to apprehend the suspect after the bank heist\"?",
    "options": [
      "release",
      "capture",
      "arrest",
      "seize"
    ],
    "correctIndex": 0,
    "explanation": "In this law enforcement context, apprehend means to arrest someone for a crime. To release is to set free, which acts as the antonym.",
    "partOfSpeech": "Verb",
    "whyItFits": "Release directly undoes the act of capturing or detaining a suspect.",
    "optionMeta": {
      "release": {
        "en": "Allow or enable to escape from confinement",
        "bn": "মুক্তি দেওয়া"
      },
      "capture": {
        "en": "Take into possession or control by force",
        "bn": "গ্রেফতার বা বন্দী করা",
        "why": "Capture is a direct synonym of apprehend in this context."
      },
      "arrest": {
        "en": "Seize someone by legal authority",
        "bn": "গ্রেফতার করা",
        "why": "Arrest is synonymous with apprehend."
      },
      "seize": {
        "en": "Take hold of suddenly and forcibly",
        "bn": "জব্দ করা বা ধরা",
        "why": "Seize means to take control of by force, closely matching apprehend."
      }
    }
  },
  {
    "id": "iba-ant-0250",
    "difficulty": "hard",
    "targetWord": "gouge",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of market regulation against unfair pricing, which choice stands in sharpest contrast to \"gouge\" in the sentence: \"Unscrupulous retailers tried to gouge desperate consumers during the supply shortage\"?",
    "options": [
      "overcharge",
      "smooth",
      "extort",
      "fleecing"
    ],
    "correctIndex": 1,
    "explanation": "To gouge means to overcharge or swindle someone. In a broader semantic range, gouge also means to scoop out or carve a smooth surface, where smooth acts as its physical antonym, or metaphorically a fair market price counteracts overcharging.",
    "partOfSpeech": "Verb",
    "whyItFits": "Smooth serves as the established opposite of the root physical verb meaning to carve out or gouge a trench.",
    "optionMeta": {
      "smooth": {
        "en": "Having an even and regular surface; free from roughness",
        "bn": "মসৃণ করা"
      },
      "overcharge": {
        "en": "Charge someone too much for goods or services",
        "bn": "অতিরিক্ত দাম নেওয়া",
        "why": "Overcharge is a direct synonym of gouge in pricing contexts."
      },
      "extort": {
        "en": "Obtain something by force, threats, or unfair means",
        "bn": "জোর করে আদায় করা",
        "why": "Extort is synonymous with unfair financial extraction."
      },
      "fleecing": {
        "en": "Obtain a great deal of money from someone by swindling",
        "bn": "সর্বস্বান্ত করা",
        "why": "Fleecing shares the exact economic exploitation meaning of gouging."
      }
    }
  },
  {
    "id": "iba-ant-0251",
    "difficulty": "hard",
    "targetWord": "repress",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"repress\" with which option reverses the meaning of: \"The autocratic regime sought to repress any form of public dissent\"?",
    "options": [
      "quell",
      "subdue",
      "express",
      "stifle"
    ],
    "correctIndex": 2,
    "explanation": "To repress means to restrain, inhibit, or hold back. To express is to convey or voice thoughts and feelings openly, reversing the repression.",
    "partOfSpeech": "Verb",
    "whyItFits": "Express allows ideas to come forth openly, whereas repress forces them down.",
    "optionMeta": {
      "express": {
        "en": "Convey a thought or feeling in words or by gestures",
        "bn": "প্রকাশ করা"
      },
      "subdue": {
        "en": "Overcome, quietate, or bring under control",
        "bn": "বশীভূত করা",
        "why": "Subdue is a synonym of repress, meaning to keep down."
      },
      "quell": {
        "en": "Put an end to a rebellion or other disorder, typically by the use of force",
        "bn": "দমন করা",
        "why": "Quell means to suppress, making it a synonym of repress."
      },
      "stifle": {
        "en": "Restrain a reaction or stop oneself acting on an emotion",
        "bn": "দমিয়ে রাখা",
        "why": "Stifle is synonymous with suppressing or holding back."
      }
    }
  },
  {
    "id": "iba-ant-0252",
    "difficulty": "hard",
    "targetWord": "adherence",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of organizational governance, which choice stands in sharpest contrast to \"adherence\" in the sentence: \"Strict adherence to compliance protocols is mandatory for all branches\"?",
    "options": [
      "fidelity",
      "compliance",
      "observance",
      "detachment"
    ],
    "correctIndex": 3,
    "explanation": "Adherence means attachment or commitment to a person, cause, or rule. Detachment means the state of being objective or uninvolved, acting as the antonym.",
    "partOfSpeech": "Noun",
    "whyItFits": "Detachment represents a separation or lack of commitment, contrasting with adherence.",
    "optionMeta": {
      "detachment": {
        "en": "The state of being objective or aloof; lack of involvement",
        "bn": "বিচ্ছিন্নতা বা নিরপেক্ষতা"
      },
      "compliance": {
        "en": "The action or fact of complying with a wish or command",
        "bn": "বিধি পালন বা সম্মতি",
        "why": "Compliance is a direct synonym of adherence to rules."
      },
      "observance": {
        "en": "The practice of complying with a law, custom, or rule",
        "bn": "অনুশাসন পালন",
        "why": "Observance means following rules, synonymous with adherence."
      },
      "fidelity": {
        "en": "Faithfulness to a person, cause, or belief",
        "bn": "আনুগত্য",
        "why": "Fidelity implies strong loyalty and commitment, matching adherence."
      }
    }
  },
  {
    "id": "iba-ant-0253",
    "difficulty": "easy",
    "targetWord": "frugal",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"frugal\" as used in: \"Despite their massive corporate profits, the executives maintained a surprisingly frugal lifestyle\"?",
    "options": [
      "extravagant",
      "thrifty",
      "modest",
      "careful"
    ],
    "correctIndex": 0,
    "explanation": "Frugal means sparing or economical with regard to money or food, making extravagant its exact antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Extravagant directly opposes the economical nature denoted by frugal in the sentence.",
    "optionMeta": {
      "extravagant": {
        "en": "Lacking restraint in spending money or resources",
        "bn": "অমিতব্যয়ী"
      },
      "thrifty": {
        "en": "Using money and other resources carefully and sparingly",
        "bn": "মিতব্যয়ী",
        "why": "This is a synonym of frugal, not an antonym."
      },
      "modest": {
        "en": "Unassuming or moderate in the estimation of one's abilities or achievements",
        "bn": "নম্র বা মাঝারি",
        "why": "This shares a similar restrained meaning to frugal."
      },
      "careful": {
        "en": "Showing potential danger or error avoidance",
        "bn": "সতর্ক",
        "why": "This is a related concept rather than a precise antonym."
      }
    }
  },
  {
    "id": "iba-ant-0254",
    "difficulty": "easy",
    "targetWord": "jovial",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"jovial\" with which option reverses the meaning of: \"The CEO's jovial demeanor during the press conference put the journalists at ease\"?",
    "options": [
      "cheerful",
      "saturnine",
      "amiable",
      "jubilant"
    ],
    "correctIndex": 1,
    "explanation": "Jovial means cheerful and friendly, whereas saturnine means sluggish and gloomy.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Saturnine provides the sharpest contrast to a cheerful and friendly personality.",
    "optionMeta": {
      "saturnine": {
        "en": "Sluggish in temperament; gloomy and morose",
        "bn": "বিমর্ষ বা গম্ভীর"
      },
      "cheerful": {
        "en": "Noticeably happy and optimistic",
        "bn": "হাসিখুশি",
        "why": "This is a direct synonym of jovial."
      },
      "amiable": {
        "en": "Having or displaying a friendly and pleasant manner",
        "bn": "বন্ধুভাবাপন্ন",
        "why": "This is a synonym of jovial."
      },
      "jubilant": {
        "en": "Feeling or expressing great happiness and triumph",
        "bn": "উল্লাসিত",
        "why": "This aligns closely with the positive meaning of jovial."
      }
    }
  },
  {
    "id": "iba-ant-0255",
    "difficulty": "easy",
    "targetWord": "grief",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of personal loss, which choice stands in sharpest contrast to \"grief\"?",
    "options": [
      "anguish",
      "sorrow",
      "joy",
      "mourning"
    ],
    "correctIndex": 2,
    "explanation": "Grief is deep sorrow, so joy represents its direct opposite emotional state.",
    "partOfSpeech": "Noun",
    "whyItFits": "Joy directly opposes the sorrowful meaning of grief.",
    "optionMeta": {
      "joy": {
        "en": "A feeling of great pleasure and happiness",
        "bn": "আনন্দ"
      },
      "sorrow": {
        "en": "A feeling of deep distress caused by loss",
        "bn": "দুঃখ",
        "why": "This is a direct synonym of grief."
      },
      "anguish": {
        "en": "Severe mental or physical pain or suffering",
        "bn": "মর্মবেদনা",
        "why": "This is synonymous with intense grief."
      },
      "mourning": {
        "en": "The expression of deep sorrow for someone's death",
        "bn": "শোকপালন",
        "why": "This is closely related to experiencing grief."
      }
    }
  },
  {
    "id": "iba-ant-0256",
    "difficulty": "easy",
    "targetWord": "sinister",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"sinister\" as used in: \"The detective uncovered a sinister plot to manipulate the stock market\"?",
    "options": [
      "corrupt",
      "malevolent",
      "ominous",
      "benign"
    ],
    "correctIndex": 3,
    "explanation": "Sinister means giving the impression that something harmful or evil is happening, whereas benign means gentle and kind.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Benign serves as the antonym for threatening or evil intent.",
    "optionMeta": {
      "benign": {
        "en": "Gentle and kind; not harmful",
        "bn": "উপকারী বা নিরীহ"
      },
      "malevolent": {
        "en": "Having or showing a wish to do evil to others",
        "bn": "ক্ষতিকারক বা হিংস্র",
        "why": "This is a synonym of sinister."
      },
      "ominous": {
        "en": "Giving the impression that something bad or unpleasant is going to happen",
        "bn": "অশুভ",
        "why": "This shares a similar threatening connotation with sinister."
      },
      "corrupt": {
        "en": "Acting dishonestly in return for money or personal gain",
        "bn": "দুর্নীতিগ্রস্ত",
        "why": "This aligns with the unethical tone of the sinister plot."
      }
    }
  },
  {
    "id": "iba-ant-0257",
    "difficulty": "easy",
    "targetWord": "remarkable",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"remarkable\" with which option reverses the meaning of: \"The startup achieved remarkable growth during its initial fiscal quarter\"?",
    "options": [
      "ordinary",
      "extraordinary",
      "phenomenal",
      "striking"
    ],
    "correctIndex": 0,
    "explanation": "Remarkable means worthy of attention or striking, while ordinary means with no special or distinctive features.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Ordinary creates a complete reversal of exceptional or remarkable performance.",
    "optionMeta": {
      "ordinary": {
        "en": "With no special or distinctive features; normal",
        "bn": "সাধারণ"
      },
      "extraordinary": {
        "en": "Very unusual or remarkable",
        "bn": "অসাধারণ",
        "why": "This is a direct synonym of remarkable."
      },
      "phenomenal": {
        "en": "Very remarkable; extraordinary",
        "bn": "অদ্ভুতপূর্ব",
        "why": "This is synonymous with high-level remarkable growth."
      },
      "striking": {
        "en": "Attracting attention by reason of being unusual",
        "bn": "আকর্ষণীয় বা লক্ষণীয়",
        "why": "This is a synonym of remarkable."
      }
    }
  },
  {
    "id": "iba-ant-0258",
    "difficulty": "medium",
    "targetWord": "affinity",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of cultural integration, which choice stands in sharpest contrast to \"affinity\"?",
    "options": [
      "empathy",
      "aversion",
      "rapport",
      "predilection"
    ],
    "correctIndex": 1,
    "explanation": "Affinity means a spontaneous or natural liking or sympathy for someone or something, whereas aversion is a strong dislike.",
    "partOfSpeech": "Noun",
    "whyItFits": "Aversion provides the exact opposing sentiment to natural attraction or affinity.",
    "optionMeta": {
      "aversion": {
        "en": "A strong dislike or disinclination",
        "bn": "বিতৃষ্ণা বা অনীহা"
      },
      "empathy": {
        "en": "The ability to understand and share the feelings of another",
        "bn": "সহানুভূতি",
        "why": "This supports the concept of social connection inherent in affinity."
      },
      "rapport": {
        "en": "A close and harmonious relationship",
        "bn": "সুসম্পর্ক",
        "why": "This is a close synonym of affinity."
      },
      "predilection": {
        "en": "A preference or special liking for something",
        "bn": "পূর্বানুরাগ",
        "why": "This functions as a synonym of affinity."
      }
    }
  },
  {
    "id": "iba-ant-0259",
    "difficulty": "medium",
    "targetWord": "fulminate",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"fulminate\" with which option reverses the meaning of: \"Union leaders continued to fulminate against the proposed wage cuts during the negotiation session\"?",
    "options": [
      "protest",
      "denounce",
      "praise",
      "rail"
    ],
    "correctIndex": 2,
    "explanation": "Fulminate means to express vehement protest, while praise means to express warm approval or admiration.",
    "partOfSpeech": "Verb",
    "whyItFits": "Praise reverses the critical and angry nature of fulminating.",
    "optionMeta": {
      "praise": {
        "en": "To express warm approval or admiration of",
        "bn": "প্রশংসা করা"
      },
      "denounce": {
        "en": "To publicly declare to be wrong or evil",
        "bn": "তিরস্কার করা",
        "why": "This is a synonym of fulminate."
      },
      "protest": {
        "en": "To express an objection to what someone has said or done",
        "bn": "প্রতিবাদ করা",
        "why": "This represents the core meaning of fulminate."
      },
      "rail": {
        "en": "To complain or protest strongly and bitterly",
        "bn": "তীব্র নিন্দা করা",
        "why": "This is a synonym of fulminate."
      }
    }
  },
  {
    "id": "iba-ant-0260",
    "difficulty": "medium",
    "targetWord": "fickle",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"fickle\" as used in: \"Market analysts noted that consumer loyalty has become increasingly fickle in the digital retail age\"?",
    "options": [
      "volatile",
      "capricious",
      "mercurial",
      "steady"
    ],
    "correctIndex": 3,
    "explanation": "Fickle means changing frequently, especially as regards loyalties or affections, whereas steady means firm and dependable.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Steady represents consistency, which is the direct antithesis of being fickle.",
    "optionMeta": {
      "steady": {
        "en": "Firmly fixed, supported, or balanced; not subject to change",
        "bn": "স্থির বা অবিচল"
      },
      "capricious": {
        "en": "Given to sudden and unaccountable changes of mood or behavior",
        "bn": "খেয়ালি",
        "why": "This is a direct synonym of fickle."
      },
      "mercurial": {
        "en": "Subject to sudden or unpredictable changes of mood or mind",
        "bn": "অস্থিরচিত্ত",
        "why": "This is synonymous with fickle."
      },
      "volatile": {
        "en": "Liable to change rapidly and unpredictably, especially for the worse",
        "bn": "পরিবর্তনশীল",
        "why": "This shares a similar instability theme with fickle."
      }
    }
  },
  {
    "id": "iba-ant-0261",
    "difficulty": "medium",
    "targetWord": "fulsome",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of performance reviews, which choice stands in sharpest contrast to \"fulsome\"?",
    "options": [
      "sincere",
      "excessive",
      "overdone",
      "unctuous"
    ],
    "correctIndex": 0,
    "explanation": "Fulsome typically implies being excessively flattering or insincere, making sincere its precise semantic opposite.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Sincere counters the insincere exaggeration found in fulsome praise.",
    "optionMeta": {
      "sincere": {
        "en": "Free from pretense or deceit; proceeding from genuine feelings",
        "bn": "আন্তরিক"
      },
      "excessive": {
        "en": "More than is necessary, normal, or desirable",
        "bn": "অতিরিক্ত",
        "why": "This is part of the definition of fulsome."
      },
      "overdone": {
        "en": "Done to an excessive degree",
        "bn": "অতিরিক্ত বা মাত্রাতিরিক্ত",
        "why": "This acts as a synonym for fulsome."
      },
      "unctuous": {
        "en": "Characterized by excessive, often hypocritical piousness or flattery",
        "bn": "অত্যধিক তোষামোদকারী",
        "why": "This is a direct synonym of fulsome."
      }
    }
  },
  {
    "id": "iba-ant-0262",
    "difficulty": "medium",
    "targetWord": "trepidation",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"trepidation\" with which option reverses the meaning of: \"The board of directors approached the merger proposal with considerable trepidation\"?",
    "options": [
      "apprehension",
      "calm",
      "dread",
      "consternation"
    ],
    "correctIndex": 1,
    "explanation": "Trepidation is a feeling of fear or agitation about something that may happen, while calm represents peacefulness and absence of nervous tension.",
    "partOfSpeech": "Noun",
    "whyItFits": "Calm reverses the anxious state denoted by trepidation.",
    "optionMeta": {
      "calm": {
        "en": "Not showing or feeling nervousness, anger, or other strong emotions",
        "bn": "শান্ত"
      },
      "apprehension": {
        "en": "Anxiety or fear that something bad will happen",
        "bn": "আশঙ্কা",
        "why": "This is a direct synonym of trepidation."
      },
      "dread": {
        "en": "Great fear or apprehension",
        "bn": "ভয় বা আতঙ্ক",
        "why": "This is synonymous with trepidation."
      },
      "consternation": {
        "en": "Feelings of anxiety or dismay, typically at something unexpected",
        "bn": "উদ্বেগ বা আতঙ্ক",
        "why": "This shares a similar nervous state to trepidation."
      }
    }
  },
  {
    "id": "iba-ant-0263",
    "difficulty": "medium",
    "targetWord": "inkling",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"inkling\" as used in: \"Management had no inkling of the impending labor strike until notice was served\"?",
    "options": [
      "glimmer",
      "suspicion",
      "certainty",
      "notion"
    ],
    "correctIndex": 2,
    "explanation": "An inkling is a slight knowledge or suspicion, whereas certainty represents complete and total knowledge without doubt.",
    "partOfSpeech": "Noun",
    "whyItFits": "Certainty contrasts with the vague hint implied by an inkling.",
    "optionMeta": {
      "certainty": {
        "en": "Firm conviction that something is the case; absolute knowledge",
        "bn": "নিশ্চয়তা"
      },
      "suspicion": {
        "en": "A mild doubt or feeling that something is possible",
        "bn": "সন্দেহ বা অনুমান",
        "why": "This is a close synonym of inkling."
      },
      "glimmer": {
        "en": "A faint sign or idea",
        "bn": "ম্লান আভাস",
        "why": "This functions as a synonym for inkling."
      },
      "notion": {
        "en": "A conception of or belief about something",
        "bn": "ধারণা",
        "why": "This is synonymous with having an inkling."
      }
    }
  },
  {
    "id": "iba-ant-0264",
    "difficulty": "hard",
    "targetWord": "incongruity",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of financial statement analysis, which choice stands in sharpest contrast to \"incongruity\"?",
    "options": [
      "anomaly",
      "discrepancy",
      "inconsistency",
      "appropriateness"
    ],
    "correctIndex": 3,
    "explanation": "Incongruity means the state of being out of place or inconsistent, while appropriateness denotes suitability and proper alignment.",
    "partOfSpeech": "Noun",
    "whyItFits": "Appropriateness directly opposes the mismatched nature of incongruity.",
    "optionMeta": {
      "appropriateness": {
        "en": "The quality of being suitable or proper in the circumstances",
        "bn": "উপযুক্ততা"
      },
      "discrepancy": {
        "en": "A lack of compatibility or similarity between two or more facts",
        "bn": "অমিল বা অসঙ্গতি",
        "why": "This is a direct synonym of incongruity."
      },
      "inconsistency": {
        "en": "The quality or state of being inconsistent or unreliable",
        "bn": "অসংগতি",
        "why": "This is synonymous with incongruity."
      },
      "anomaly": {
        "en": "Something that deviates from what is standard, normal, or expected",
        "bn": "ব্যতিক্রম",
        "why": "This shares a similar meaning of being out of place."
      }
    }
  },
  {
    "id": "iba-ant-0265",
    "difficulty": "hard",
    "targetWord": "inauspicious",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"inauspicious\" with which option reverses the meaning of: \"Despite an inauspicious start plagued by technical glitches, the product launch ultimately succeeded\"?",
    "options": [
      "auspicious",
      "propitious",
      "ominous",
      "unpromising"
    ],
    "correctIndex": 0,
    "explanation": "Inauspicious means not conducive to success or unpromising, whereas auspicious means conducive to success or favorable.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Auspicious provides the exact antonym for a negative starting condition.",
    "optionMeta": {
      "auspicious": {
        "en": "Conducive to success; favorable",
        "bn": "শুভ বা অনুকূল"
      },
      "propitious": {
        "en": "Giving or indicating a good chance of success; favorable",
        "bn": "শুভ লক্ষণযুক্ত",
        "why": "This is a synonym of auspicious, not an antonym."
      },
      "ominous": {
        "en": "Giving the impression that something bad is going to happen",
        "bn": "অশুভ",
        "why": "This functions as a synonym of inauspicious."
      },
      "unpromising": {
        "en": "Not showing prospects of future success or excellence",
        "bn": "অসম্ভাবনাময়",
        "why": "This is a direct synonym of inauspicious."
      }
    }
  },
  {
    "id": "iba-ant-0266",
    "difficulty": "hard",
    "targetWord": "virile",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"virile\" as used in: \"The economic reform package injected virile energy into the stagnant industrial sector\"?",
    "options": [
      "robust",
      "weak",
      "vigorous",
      "potent"
    ],
    "correctIndex": 1,
    "explanation": "Virile in this context means having strength, energy, or force, making weak its direct semantic antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Weak contrasts sharply with the strong and energetic nature of virile.",
    "optionMeta": {
      "weak": {
        "en": "Lacking physical strength and energy",
        "bn": "দুর্বল"
      },
      "robust": {
        "en": "Strong and healthy; vigorous",
        "bn": "শক্তিশালী",
        "why": "This is a synonym of virile."
      },
      "vigorous": {
        "en": "Characterized by involving physical strength, effort, or energy",
        "bn": "শক্তিশালী বা উদ্যমী",
        "why": "This is a synonym of virile."
      },
      "potent": {
        "en": "Having great power, influence, or effect",
        "bn": "ক্ষমতাশালী",
        "why": "This shares a similar strong connotation with virile."
      }
    }
  },
  {
    "id": "iba-ant-0267",
    "difficulty": "easy",
    "targetWord": "separate",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"separate\" with which option reverses the meaning of: \"The legal team sought to separate the two conflicting corporate accounts during the audit\"?",
    "options": [
      "sever",
      "divide",
      "connect",
      "isolate"
    ],
    "correctIndex": 2,
    "explanation": "Separate means to disconnect or set apart, whereas connect means to join together, providing the exact antonym in this audit context.",
    "partOfSpeech": "Verb",
    "whyItFits": "The verb separate means to disjoin, so its antonym must mean to join or unite.",
    "optionMeta": {
      "connect": {
        "en": "To join or fasten together",
        "bn": "সংযুক্ত করা"
      },
      "divide": {
        "en": "To split into parts",
        "bn": "বিভক্ত করা",
        "why": "This is a synonym of separate, not an antonym."
      },
      "sever": {
        "en": "To cut off completely",
        "bn": "বিচ্ছিন্ন করা",
        "why": "This is a near synonym for separate, intensifying the division."
      },
      "isolate": {
        "en": "To set apart from others",
        "bn": "পৃথক করা",
        "why": "This is a synonym of separate, meaning to keep apart."
      }
    }
  },
  {
    "id": "iba-ant-0268",
    "difficulty": "easy",
    "targetWord": "slight",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of evaluating corporate assets, which choice stands in sharpest contrast to \"slight\" in the sentence: \"The board noted only a slight improvement in quarterly margins\"?",
    "options": [
      "nominal",
      "minimal",
      "meager",
      "substantial"
    ],
    "correctIndex": 3,
    "explanation": "Slight means small in degree or amount, while substantial denotes a large and significant amount, serving as the correct antonym.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Slight implies smallness, requiring an adjective that signifies large or considerable size.",
    "optionMeta": {
      "substantial": {
        "en": "Of considerable importance, size, or worth",
        "bn": "যথেষ্ট বা উল্লেখযোগ্য"
      },
      "minimal": {
        "en": "Of a minimum amount or quantity",
        "bn": "ন্যূনতম",
        "why": "This is a synonym for slight, denoting a very small amount."
      },
      "meager": {
        "en": "Lacking in quantity or quality",
        "bn": "অপ্রতুল",
        "why": "This is a synonym for slight, indicating inadequacy."
      },
      "nominal": {
        "en": "Existing in name only or very small",
        "bn": "নামমাত্র",
        "why": "This shares a similar meaning to slight, meaning very small."
      }
    }
  },
  {
    "id": "iba-ant-0269",
    "difficulty": "easy",
    "targetWord": "unkempt",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"unkempt\" as used in: \"The newly appointed manager criticized the unkempt state of the filing room\"?",
    "options": [
      "neat",
      "disheveled",
      "sloppy",
      "messy"
    ],
    "correctIndex": 0,
    "explanation": "Unkempt means messy or untidy, whereas neat means clean, orderly, and well-arranged.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Unkempt describes a disorganized state, so its antonym must mean orderly and clean.",
    "optionMeta": {
      "neat": {
        "en": "Tidy, clean, and orderly",
        "bn": "পরিচ্ছন্ন ও পরিপাটি"
      },
      "disheveled": {
        "en": "Untidy or disordered",
        "bn": "অগোছালো",
        "why": "This is a direct synonym of unkempt, not an antonym."
      },
      "sloppy": {
        "en": "Careless and messy",
        "bn": "অযত্নকৃত",
        "why": "This is synonymous with unkempt, describing poor upkeep."
      },
      "messy": {
        "en": "Untidy or dirty",
        "bn": "অপরিচ্ছন্ন",
        "why": "This shares the same meaning as unkempt."
      }
    }
  },
  {
    "id": "iba-ant-0270",
    "difficulty": "easy",
    "targetWord": "banter",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"banter\" with which option reverses the meaning of: \"The lighthearted banter between the delegates eased the tension before the summit\"?",
    "options": [
      "joking",
      "compliment",
      "badinage",
      "raillery"
    ],
    "correctIndex": 1,
    "explanation": "Banter refers to playful, teasing conversation, whereas a compliment is a formal or polite expression of praise, which contrasts with casual teasing.",
    "partOfSpeech": "Noun",
    "whyItFits": "Banter denotes playful teasing talk, requiring an antonym that represents earnest praise or polite formality.",
    "optionMeta": {
      "compliment": {
        "en": "A polite expression of praise or admiration",
        "bn": "প্রশংসা"
      },
      "joking": {
        "en": "Making jokes or speaking humorously",
        "bn": "মশকরা",
        "why": "This is a synonym of banter, referring to playful talk."
      },
      "badinage": {
        "en": "Humorous or playful conversation",
        "bn": "রসাত্মক কথাবার্তা",
        "why": "This is a formal synonym for banter."
      },
      "raillery": {
        "en": "Good-humored teasing",
        "bn": "মজাদার টিটকারি",
        "why": "This is synonymous with banter."
      }
    }
  },
  {
    "id": "iba-ant-0271",
    "difficulty": "easy",
    "targetWord": "dubious",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of financial reporting, which choice stands in sharpest contrast to \"dubious\" in: \"The auditor expressed dubious views regarding the authenticity of the ledger\"?",
    "options": [
      "skeptical",
      "questionable",
      "certain",
      "doubtful"
    ],
    "correctIndex": 2,
    "explanation": "Dubious means doubtful, uncertain, or suspicious, whereas certain means definite, sure, and unquestionable.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Dubious conveys uncertainty and doubt, so its antonym must denote absolute certainty.",
    "optionMeta": {
      "certain": {
        "en": "Known for sure; established beyond doubt",
        "bn": "নিশ্চিত"
      },
      "questionable": {
        "en": "Doubtful as regards truth or quality",
        "bn": "সন্দেহজনক",
        "why": "This is a direct synonym of dubious."
      },
      "skeptical": {
        "en": "Not easily convinced; having doubts",
        "bn": "সংশয়বাদী",
        "why": "This shares a similar meaning of doubtfulness with dubious."
      },
      "doubtful": {
        "en": "Feeling uncertainty",
        "bn": "সন্দেহপূর্ণ",
        "why": "This is a synonym of dubious."
      }
    }
  },
  {
    "id": "iba-ant-0272",
    "difficulty": "medium",
    "targetWord": "rampant",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"rampant\" with which option reverses the meaning of: \"Monetary authorities struggled to curb rampant inflation during the fiscal crisis\"?",
    "options": [
      "unchecked",
      "unrestrained",
      "widespread",
      "controlled"
    ],
    "correctIndex": 3,
    "explanation": "Rampant means spreading unchecked or violently out of control, whereas controlled means managed, restrained, and kept within limits.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Rampant implies uncontrolled growth, making controlled the logical direct antonym.",
    "optionMeta": {
      "controlled": {
        "en": "Restrained or managed carefully",
        "bn": "নিয়ন্ত্রিত"
      },
      "unrestrained": {
        "en": "Not constrained or checked",
        "bn": "অসংযত",
        "why": "This is a synonym of rampant, meaning lacking control."
      },
      "widespread": {
        "en": "Found or distributed over a large area",
        "bn": "বিস্তৃত",
        "why": "This is synonymous with the contextual scale of rampant."
      },
      "unchecked": {
        "en": "Not restrained or prevented",
        "bn": "অনিয়ন্ত্রিত",
        "why": "This is a synonym for rampant."
      }
    }
  },
  {
    "id": "iba-ant-0273",
    "difficulty": "medium",
    "targetWord": "pliable",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of industrial materials testing, which choice stands in sharpest contrast to \"pliable\" as used in: \"Engineers rejected the alloy because it was not sufficiently pliable for manufacturing\"?",
    "options": [
      "stiff",
      "flexible",
      "yielding",
      "plastic"
    ],
    "correctIndex": 0,
    "explanation": "Pliable means easily bent, flexible, or adaptable, whereas stiff means rigid, inflexible, and resistant to bending.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Pliable describes flexibility and ease of bending, requiring an antonym that signifies rigidity.",
    "optionMeta": {
      "stiff": {
        "en": "Rigid and resistant to bending or shaping",
        "bn": "শক্ত বা অনমনীয়"
      },
      "flexible": {
        "en": "Capable of bending easily without breaking",
        "bn": "নমনীয়",
        "why": "This is a direct synonym of pliable."
      },
      "yielding": {
        "en": "Compliant and ready to bend under pressure",
        "bn": "নম্র বা নমনীয়",
        "why": "This is a synonym of pliable, indicating lack of rigidity."
      },
      "plastic": {
        "en": "Easily shaped or molded",
        "bn": "প্লাস্টিক বা ছাঁচে ফেলার যোগ্য",
        "why": "This shares the flexible, malleable quality of pliable."
      }
    }
  },
  {
    "id": "iba-ant-0274",
    "difficulty": "medium",
    "targetWord": "cadge",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"cadge\" as used in: \"He attempted to cadge funds from his colleagues to finance his startup venture\"?",
    "options": [
      "scrounge",
      "give",
      "beg",
      "mooch"
    ],
    "correctIndex": 1,
    "explanation": "To cadge is to ask for or obtain something (especially money) without paying or by begging, whereas to give is to freely hand over or contribute.",
    "partOfSpeech": "Verb",
    "whyItFits": "Cadge means to take or beg from others, so its antonym must mean to provide or give.",
    "optionMeta": {
      "give": {
        "en": "To freely transfer possession of something to someone",
        "bn": "প্রদান করা"
      },
      "scrounge": {
        "en": "To seek to obtain what is needed through scavenging or begging",
        "bn": "সংগ্রহ করা বা হাত পাতা",
        "why": "This is a direct synonym of cadge."
      },
      "beg": {
        "en": "To ask earnestly for food or money",
        "bn": "ভিক্ষা চাওয়া",
        "why": "This is synonymous with cadge."
      },
      "mooch": {
        "en": "To obtain items by sponging off others",
        "bn": "ফাঁকতলে নেওয়া",
        "why": "This is a synonym of cadge."
      }
    }
  },
  {
    "id": "iba-ant-0275",
    "difficulty": "medium",
    "targetWord": "ethereal",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"ethereal\" with which option reverses the meaning of: \"The symphony possessed an ethereal quality that captivated the entire audience\"?",
    "options": [
      "airy",
      "delicate",
      "heavy",
      "celestial"
    ],
    "correctIndex": 2,
    "explanation": "Ethereal means extremely delicate, light, and almost not of this world, whereas heavy denotes weight, density, and lack of refined lightness.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Ethereal conveys delicate lightness, making heavy the appropriate physical and conceptual antonym.",
    "optionMeta": {
      "heavy": {
        "en": "Of great weight; dense and solid",
        "bn": "ভারী"
      },
      "delicate": {
        "en": "Fine in texture or structure; fragile",
        "bn": "সূক্ষ্ম বা সুকুমার",
        "why": "This is a synonym of ethereal, indicating refinement and lightness."
      },
      "airy": {
        "en": "Delicate, light, or unsubstantial",
        "bn": "বায়বীয় বা হালকা",
        "why": "This is synonymous with ethereal."
      },
      "celestial": {
        "en": "Belonging or relating to heaven",
        "bn": "স্বর্গীয়",
        "why": "This shares the transcendental nuance of ethereal."
      }
    }
  },
  {
    "id": "iba-ant-0276",
    "difficulty": "medium",
    "targetWord": "virulent",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of public health measures, which choice stands in sharpest contrast to \"virulent\" in the sentence: \"The lab identified a virulent strain of the virus that required immediate quarantine\"?",
    "options": [
      "destructive",
      "malicious",
      "pernicious",
      "harmless"
    ],
    "correctIndex": 3,
    "explanation": "Virulent means extremely severe, harmful, or poisonous, whereas harmless means completely safe and incapable of causing injury.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Virulent describes high toxicity and harm, requiring an antonym that signifies complete safety.",
    "optionMeta": {
      "harmless": {
        "en": "Not able or likely to cause damage or harm",
        "bn": "ক্ষতিকর নয়"
      },
      "malicious": {
        "en": "Intended to do harm",
        "bn": "বিদ্বেষপূর্ণ",
        "why": "This shares the harmful connotation of virulent."
      },
      "pernicious": {
        "en": "Having a harmful effect, especially in a gradual way",
        "bn": "ক্ষতিকর",
        "why": "This is a direct synonym of virulent."
      },
      "destructive": {
        "en": "Causing great and irreparable damage",
        "bn": "ধ্বংসাত্মক",
        "why": "This is synonymous with the harmful nature of virulent."
      }
    }
  },
  {
    "id": "iba-ant-0277",
    "difficulty": "medium",
    "targetWord": "engender",
    "questionFormat": "contextual_antonym",
    "prompt": "Which option means the exact opposite of \"engender\" as used in: \"The new fiscal policy is expected to engender greater economic growth\"?",
    "options": [
      "prevent",
      "generate",
      "produce",
      "provoke"
    ],
    "correctIndex": 0,
    "explanation": "To engender is to cause, produce, or bring about, whereas to prevent is to stop something from happening.",
    "partOfSpeech": "Verb",
    "whyItFits": "Engender means to cause or give rise to, so its antonym must mean to stop or prevent.",
    "optionMeta": {
      "prevent": {
        "en": "To keep from happening or arising",
        "bn": "প্রতিরোধ করা"
      },
      "generate": {
        "en": "To produce or create",
        "bn": "উৎপন্ন করা",
        "why": "This is a direct synonym of engender."
      },
      "produce": {
        "en": "To make or manufacture from components",
        "bn": "তৈরি করা",
        "why": "This is synonymous with engender."
      },
      "provoke": {
        "en": "To stimulate or give rise to a reaction",
        "bn": "উস্কে দেওয়া",
        "why": "This shares a similar causative meaning with engender."
      }
    }
  },
  {
    "id": "iba-ant-0278",
    "difficulty": "hard",
    "targetWord": "belabor",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of a board meeting debate, which choice stands in sharpest contrast to \"belabor\" as used in: \"The chairman urged members not to belabor the minor procedural point\"?",
    "options": [
      "overemphasize",
      "lose",
      "harshly critique",
      "reiterate"
    ],
    "correctIndex": 1,
    "explanation": "To belabor means to argue or elaborate at excessive length, whereas to lose a point means to drop it or fail to retain emphasis on it.",
    "partOfSpeech": "Verb",
    "whyItFits": "Belabor means to overemphasize or dwell on a point excessively, making to lose or dismiss the point its direct functional antonym in debate.",
    "optionMeta": {
      "lose": {
        "en": "To fail to maintain or keep track of; to drop",
        "bn": "হারানো বা ত্যাগ করা"
      },
      "overemphasize": {
        "en": "To place too much importance on something",
        "bn": "অতিরিক্ত গুরুত্ব দেওয়া",
        "why": "This is a synonym of belabor."
      },
      "harshly critique": {
        "en": "To evaluate with severe disapproval",
        "bn": "কঠোরভাবে সমালোচনা করা",
        "why": "This alters the meaning into criticism rather than dwelling on a point."
      },
      "reiterate": {
        "en": "To say something again for clarity",
        "bn": "পুনরাবৃত্তি করা",
        "why": "This shares the repetitive nature of belabor."
      }
    }
  },
  {
    "id": "iba-ant-0279",
    "difficulty": "hard",
    "targetWord": "eclat",
    "questionFormat": "contextual_antonym",
    "prompt": "Replacing \"eclat\" with which option reverses the meaning of: \"The corporate restructuring was executed with such éclat that industry analysts were deeply impressed\"?",
    "options": [
      "acclimation",
      "brilliance",
      "dullness",
      "panache"
    ],
    "correctIndex": 2,
    "explanation": "Éclat refers to brilliant display, striking success, or high acclaim, whereas dullness represents a lack of brilliance, excitement, or flair.",
    "partOfSpeech": "Noun",
    "whyItFits": "Éclat denotes brilliant execution and style, so its antonym must denote mediocrity or dullness.",
    "optionMeta": {
      "dullness": {
        "en": "Lack of excitement, brilliance, or liveliness",
        "bn": "নিস্তেজতা বা নিষ্প্রভতা"
      },
      "brilliance": {
        "en": "Intense brightness or exceptional talent",
        "bn": "উজ্জ্বলতা বা প্রতিভা",
        "why": "This is a direct synonym of éclat."
      },
      "acclimation": {
        "en": "The process of becoming accustomed to a new climate or environment",
        "bn": "জলবায়ুর সাথে খাপ খাওয়ানো",
        "why": "This is an unrelated term about adaptation."
      },
      "panache": {
        "en": "Flamboyant confidence of style or manner",
        "bn": "জাঁকজমকপূর্ণ ভাব",
        "why": "This is synonymous with éclat."
      }
    }
  },
  {
    "id": "iba-ant-0280",
    "difficulty": "hard",
    "targetWord": "profess",
    "questionFormat": "contextual_antonym",
    "prompt": "In the context of corporate transparency, which choice stands in sharpest contrast to \"profess\" as used in: \"Executives continued to profess complete ignorance of the illicit transactions\"?",
    "options": [
      "proclaim",
      "declare",
      "avow",
      "conceal"
    ],
    "correctIndex": 3,
    "explanation": "To profess is to claim openly or assert a belief, whereas to conceal is to hide or keep secret what one actually knows.",
    "partOfSpeech": "Verb",
    "whyItFits": "Profess implies open declaration or confession, making conceal the precise contextual antonym for hiding truth.",
    "optionMeta": {
      "conceal": {
        "en": "To keep from sight or secret; to hide",
        "bn": "গোপন করা"
      },
      "declare": {
        "en": "To announce publicly or formally",
        "bn": "ঘোষণা করা",
        "why": "This is a synonym of profess, implying open assertion."
      },
      "avow": {
        "en": "To assert or confess openly",
        "bn": "স্বীকার করা",
        "why": "This is a synonym of profess."
      },
      "proclaim": {
        "en": "To announce officially or publicly",
        "bn": "ঘোষণা করা",
        "why": "This is synonymous with profess."
      }
    }
  }
];

export const GENERATED_IBA_DEFINITION: CuratedMCQItem[] = [
  {
    "id": "iba-def-0281",
    "difficulty": "easy",
    "targetWord": "default",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The rising wave of non-performing loans pushed several regional banks toward default,\" what does \"default\" mean?",
    "options": [
      "Failure to fulfill an obligation or repay a loan",
      "A preset computer software configuration setting",
      "An automatic victory granted in a sports contest",
      "A successful restructuring of corporate debt"
    ],
    "correctIndex": 0,
    "explanation": "In financial contexts, default refers to the failure to repay a debt or fulfill the terms of a financial contract.",
    "partOfSpeech": "noun",
    "whyItFits": "Non-performing loans directly lead to a failure in loan repayment, aligning with financial default.",
    "optionMeta": {
      "Failure to fulfill an obligation or repay a loan": {
        "en": "Failure to meet financial obligations",
        "bn": "আর্থিক বাধ্যবাধকতা পূরণে ব্যর্থতা"
      },
      "A preset computer software configuration setting": {
        "en": "Standard pre-selected technical option",
        "bn": "প্রাক-নির্বাচিত কম্পিউটার সিস্টেম সেটিংস",
        "why": "The computing sense of default is irrelevant to commercial banking and non-performing loans."
      },
      "An automatic victory granted in a sports contest": {
        "en": "Winning due to opponent's absence",
        "bn": "প্রতিদ্বন্দ্বীর অনুপস্থিতিতে স্বয়ংক্রিয় জয়",
        "why": "Sports terminology does not apply to banking crises and rising non-performing loans."
      },
      "A successful restructuring of corporate debt": {
        "en": "Reorganizing corporate financial liabilities",
        "bn": "কর্পোরেট ঋণ সফলভাবে পুনর্গঠন করা",
        "why": "Restructuring is the opposite remedy; default is the actual failure to pay obligations."
      }
    }
  },
  {
    "id": "iba-def-0282",
    "difficulty": "easy",
    "targetWord": "liquid",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The treasurer ensured the firm held enough liquid assets to meet short-term liabilities,\" what does \"liquid\" mean?",
    "options": [
      "Composed of flowing moisture or water",
      "Easily convertible into cash without loss of value",
      "Completely frozen or locked in long-term bonds",
      "Subject to high volatility and market risk"
    ],
    "correctIndex": 1,
    "explanation": "In finance, liquid assets refer to cash or assets that can be quickly and easily converted into cash.",
    "partOfSpeech": "adjective",
    "whyItFits": "Meeting short-term liabilities requires assets that can be readily converted into cash.",
    "optionMeta": {
      "Composed of flowing moisture or water": {
        "en": "Having a fluid physical state",
        "bn": "তরল বা পানির মতো প্রবাহিত অবস্থা",
        "why": "Physical liquidity does not apply to corporate balance sheets and short-term liabilities."
      },
      "Easily convertible into cash without loss of value": {
        "en": "Readily convertible to cash",
        "bn": "সহজে নগদ অর্থে রূপান্তরযোগ্য"
      },
      "Completely frozen or locked in long-term bonds": {
        "en": "Illiquid investments tied up long-term",
        "bn": "দীর্ঘমেয়াদী বন্ডে আটকে থাকা সম্পদ",
        "why": "This describes illiquid assets, which are the exact opposite of what is required to meet immediate liabilities."
      },
      "Subject to high volatility and market risk": {
        "en": "Prone to severe price fluctuations",
        "bn": "উচ্চ বাজার ঝুঁকিপূর্ণ এবং অস্থির",
        "why": "Volatility refers to price instability, whereas liquidity refers to ease of conversion into cash."
      }
    }
  },
  {
    "id": "iba-def-0283",
    "difficulty": "easy",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The central bank extended an emergency overnight credit facility to stabilize the interbank market,\" what does \"facility\" mean?",
    "options": [
      "A physical building or manufacturing plant",
      "An inherent natural aptitude or dexterity",
      "A financial arrangement providing specific borrowing access",
      "A simple software user interface feature"
    ],
    "correctIndex": 2,
    "explanation": "In banking terminology, a facility is a financial arrangement or loan product provided by a bank to meet specific borrowing needs.",
    "partOfSpeech": "noun",
    "whyItFits": "The modifier 'credit facility' explicitly points to a financial borrowing arrangement rather than a physical building.",
    "optionMeta": {
      "A physical building or manufacturing plant": {
        "en": "Tangible infrastructure or premises",
        "bn": "ভৌত অবকাঠামো বা কারখানা ভবন",
        "why": "A credit facility is a financial service agreement, not a physical factory or real estate property."
      },
      "An inherent natural aptitude or dexterity": {
        "en": "Ease in doing something skillfully",
        "bn": "সহজে কাজ করার সহজাত দক্ষতা",
        "why": "Aptitude or skill does not fit the banking context of providing overnight credit to the market."
      },
      "A financial arrangement providing specific borrowing access": {
        "en": "Arrangement for credit or funding",
        "bn": "নির্দিষ্ট ঋণ সুবিধা প্রদানের আর্থিক ব্যবস্থা"
      },
      "A simple software user interface feature": {
        "en": "Digital platform utility function",
        "bn": "ডিজিটাল সফটওয়্যার ইন্টারফেস বৈশিষ্ট্য",
        "why": "Although technology uses the term, 'credit facility' is a core banking term for funding."
      }
    }
  },
  {
    "id": "iba-def-0284",
    "difficulty": "medium",
    "targetWord": "qualify",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The auditor felt compelled to qualify her financial statement report due to missing inventory records,\" what does \"qualify\" mean?",
    "options": [
      "To make someone eligible for a professional position",
      "To reduce the financial value of a corporate asset",
      "To pass a competitive examination with high marks",
      "To restrict or modify a statement by adding reservations"
    ],
    "correctIndex": 3,
    "explanation": "In auditing and formal discourse, to qualify a report or statement means to add reservations, conditions, or exceptions.",
    "partOfSpeech": "verb",
    "whyItFits": "An auditor 'qualifies' an opinion when there are exceptions or missing records, modifying the clean opinion.",
    "optionMeta": {
      "To make someone eligible for a professional position": {
        "en": "To meet prerequisites for a role",
        "bn": "পেশাদার পদের জন্য উপযুক্ত করা",
        "why": "This means meeting job qualifications, whereas an auditor qualifying a report means adding conditional reservations."
      },
      "To restrict or modify a statement by adding reservations": {
        "en": "To add exceptions or limitations",
        "bn": "শর্ত বা সীমাবদ্ধতাযুক্ত করে বক্তব্য সংশোধন করা"
      },
      "To pass a competitive examination with high marks": {
        "en": "To successfully clear a test",
        "bn": "প্রতিযোগিতামূলক পরীক্ষায় কৃতকার্য হওয়া",
        "why": "Passing exams does not match the technical auditing procedure of issuing a qualified report."
      },
      "To reduce the financial value of a corporate asset": {
        "en": "To write down asset valuation",
        "bn": "কর্পোরেট সম্পত্তির আর্থিক মূল্য হ্রাস করা",
        "why": "Reducing asset value is termed a write-down, not qualifying an auditor's report."
      }
    }
  },
  {
    "id": "iba-def-0285",
    "difficulty": "medium",
    "targetWord": "hedge",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Multinational corporations routinely hedge against foreign exchange volatility using derivative contracts,\" what does \"hedge\" mean?",
    "options": [
      "To protect against financial risk by counterbalancing transactions",
      "To plant a row of shrubs along a property boundary",
      "To evade giving a direct answer through vague speech",
      "To trim overgrown vegetation in a corporate garden"
    ],
    "correctIndex": 0,
    "explanation": "In finance, to hedge means to protect oneself against financial risk, typically through financial derivatives like futures or options.",
    "partOfSpeech": "verb",
    "whyItFits": "Using derivative contracts to manage foreign exchange risk is the standard definition of financial hedging.",
    "optionMeta": {
      "To plant a row of shrubs along a property boundary": {
        "en": "To create a living garden fence",
        "bn": "সম্পত্তির সীমানায় ঝোপঝাড়ের বেড়া দেওয়া",
        "why": "Botanical hedging is literal gardening, unrelated to managing currency and derivative risks."
      },
      "To protect against financial risk by counterbalancing transactions": {
        "en": "To offset potential financial losses",
        "bn": "বিপরীতমুখী লেনদেনের মাধ্যমে আর্থিক ঝুঁকি হ্রাস করা"
      },
      "To evade giving a direct answer through vague speech": {
        "en": "To avoid commitment in verbal communication",
        "bn": "অস্পষ্ট কথার মাধ্যমে সরাসরি উত্তর এড়িয়ে যাওয়া",
        "why": "While conversational hedging exists, the context specifically mentions derivative contracts and exchange volatility."
      },
      "To trim overgrown vegetation in a corporate garden": {
        "en": "To prune bushes or landscape plants",
        "bn": "গাছপালা বা ঝোপঝাড় ছাঁটাই করা",
        "why": "Trimming plants has no relevance to corporate foreign exchange management and derivatives."
      }
    }
  },
  {
    "id": "iba-def-0286",
    "difficulty": "medium",
    "targetWord": "float",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The technology startup decided to float its shares on the stock exchange through an initial public offering,\" what does \"float\" mean?",
    "options": [
      "To drift passively on the surface of liquid water",
      "To launch or offer securities for public trading",
      "To keep a failing business alive through temporary loans",
      "To propose an idea casually during a board meeting"
    ],
    "correctIndex": 1,
    "explanation": "In corporate finance, to float a company means to offer its shares to the public for the first time via an IPO.",
    "partOfSpeech": "verb",
    "whyItFits": "Offering shares on a stock exchange via an IPO matches the financial definition of floating a company.",
    "optionMeta": {
      "To drift passively on the surface of liquid water": {
        "en": "To remain buoyant in fluid",
        "bn": "তরল পদার্থের ওপর ভেসে থাকা",
        "why": "Buoyancy is physical flotation, not the issuance of equity shares on a stock exchange."
      },
      "To launch or offer securities for public trading": {
        "en": "To issue shares publicly",
        "bn": "জনসাধারণের কাছে শেয়ার বা সিকিউরিটিজ ছাড় করা"
      },
      "To keep a failing business alive through temporary loans": {
        "en": "To provide short-term financial sustenance",
        "bn": "স্বল্পমেয়াদী ঋণের মাধ্যমে টিকিয়ে রাখা",
        "why": "Although 'floating a debtor' is used informally, offering shares via an IPO is the specific corporate finance definition."
      },
      "To propose an idea casually during a board meeting": {
        "en": "To suggest a concept tentatively",
        "bn": "সভায় কোনো প্রস্তাব বা ধারণা উত্থাপন করা",
        "why": "Floating an idea is conversational, whereas issuing shares in an IPO is a formal regulatory process."
      }
    }
  },
  {
    "id": "iba-def-0287",
    "difficulty": "medium",
    "targetWord": "appraise",
    "questionFormat": "confusable_words",
    "prompt": "Choose the sentence that correctly uses the word \"appraise\" in a standard professional or financial context.",
    "options": [
      "The central bank intends to appraise interest rates upward to curb inflationary pressures.",
      "Management failed to appraise the staff members of the upcoming regulatory policy changes.",
      "The loan officer hired an independent expert to appraise the commercial property's market value.",
      "Auditors will appraise the forged signature on the ledger to confirm corporate fraud."
    ],
    "correctIndex": 2,
    "explanation": "To appraise means to assess or evaluate the value, quality, or nature of something, especially property.",
    "partOfSpeech": "verb",
    "whyItFits": "Evaluating commercial property value for a loan is the precise definition of appraising.",
    "optionMeta": {
      "The loan officer hired an independent expert to appraise the commercial property's market value.": {
        "en": "To evaluate property market worth",
        "bn": "বাণিজ্যিক সম্পত্তির বাজারমূল্য মূল্যায়ন করা"
      },
      "Management failed to appraise the staff members of the upcoming regulatory policy changes.": {
        "en": "Incorrect usage; should be apprise (to inform)",
        "bn": "ভুল ব্যবহার; এখানে 'apprise' (অবগত করা) হওয়া উচিত ছিল",
        "why": "Informing staff requires 'apprise', whereas 'appraise' means assessing monetary value or quality."
      },
      "The central bank intends to appraise interest rates upward to curb inflationary pressures.": {
        "en": "Incorrect usage; should be adjust or raise",
        "bn": "ভুল ব্যবহার; সুদের হার বাড়ানোর জন্য 'raise' ব্যবহার করতে হয়",
        "why": "Interest rates are raised or adjusted, not appraised."
      },
      "Auditors will appraise the forged signature on the ledger to confirm corporate fraud.": {
        "en": "Incorrect usage; signatures are examined or analyzed",
        "bn": "ভুল ব্যবহার; স্বাক্ষর যাচাই বা পরীক্ষা করা হয়",
        "why": "Signatures and forensic evidence are examined or analyzed, not appraised like real estate."
      }
    }
  },
  {
    "id": "iba-def-0288",
    "difficulty": "medium",
    "targetWord": "proscribe",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence demonstrates the correct legal or regulatory use of the word \"proscribe\"?",
    "options": [
      "Accountants proscribe strict depreciation schedules to account for machinery wear and tear.",
      "The finance minister will proscribe a comprehensive fiscal stimulus package during the annual budget speech.",
      "Board members agreed to proscribe the CEO for her outstanding contributions to digital transformation.",
      "The new central bank guidelines proscribe commercial banks from engaging in speculative cryptocurrency trading."
    ],
    "correctIndex": 3,
    "explanation": "To proscribe means to forbid, outlaw, or prohibit something by law or regulation.",
    "partOfSpeech": "verb",
    "whyItFits": "Regulators proscribe (forbid) certain risky activities like speculative trading.",
    "optionMeta": {
      "The new central bank guidelines proscribe commercial banks from engaging in speculative cryptocurrency trading.": {
        "en": "To officially forbid or prohibit an activity",
        "bn": "আইনগতভাবে নিষিদ্ধ বা বেআইনি ঘোষণা করা"
      },
      "The finance minister will proscribe a comprehensive fiscal stimulus package during the annual budget speech.": {
        "en": "Incorrect usage; should be prescribe",
        "bn": "ভুল ব্যবহার; নীতি প্রণয়ন বোঝাতে 'prescribe' বা 'introduce' ব্যবহার হয়",
        "why": "A stimulus package is prescribed or introduced, not forbidden (proscribed)."
      },
      "Board members agreed to proscribe the CEO for her outstanding contributions to digital transformation.": {
        "en": "Incorrect usage; should be praise or commend",
        "bn": "ভুল ব্যবহার; প্রশংসা অর্থে 'praise' বা 'laud' ব্যবহার হয়",
        "why": "Proscribing means forbidding; praising a CEO requires words like commend or laud."
      },
      "Accountants proscribe strict depreciation schedules to account for machinery wear and tear.": {
        "en": "Incorrect usage; should be prescribe or set",
        "bn": "ভুল ব্যবহার; পদ্ধতি নির্ধারণ বোঝাতে 'prescribe' বা 'establish' উপযুক্ত",
        "why": "Accountants establish or prescribe schedules, not outlaw them."
      }
    }
  },
  {
    "id": "iba-def-0289",
    "difficulty": "hard",
    "targetWord": "provision",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The commercial bank made a substantial loan-loss provision to absorb potential defaults in its retail portfolio,\" what does \"provision\" mean?",
    "options": [
      "An amount set aside from earnings to cover probable future losses",
      "A legal clause or condition stated within a formal contract",
      "A supply of food and daily necessities kept for an expedition",
      "The act of providing infrastructure services to rural communities"
    ],
    "correctIndex": 0,
    "explanation": "In banking and accounting, a loan-loss provision is an expense set aside as an allowance for uncollectible loans and bad debts.",
    "partOfSpeech": "noun",
    "whyItFits": "A banking provision refers to funds set aside on the balance sheet to cover anticipated credit losses.",
    "optionMeta": {
      "A supply of food and daily necessities kept for an expedition": {
        "en": "Stock of provisions for survival",
        "bn": "অভিযানের জন্য সংরক্ষিত খাদ্য ও রসদ",
        "why": "This refers to physical provisions or supplies, which is distinct from financial balance sheet provisions."
      },
      "A legal clause or condition stated within a formal contract": {
        "en": "A contractual stipulation or clause",
        "bn": "চুক্তির কোনো ধারা বা শর্ত",
        "why": "While contracts have legal provisions, the sentence specifically targets 'loan-loss provision', an accounting reserve."
      },
      "An amount set aside from earnings to cover probable future losses": {
        "en": "Accounting reserve for anticipated bad debt",
        "bn": "সম্ভাব্য ক্ষতি মোকাবেলায় সংরক্ষিত আর্থিক তহবিল"
      },
      "The act of providing infrastructure services to rural communities": {
        "en": "The general act of supplying services",
        "bn": "সেবা বা অবকাঠামো সরবরাহ করার সাধারণ প্রক্রিয়া",
        "why": "This is the general verbal noun sense of providing, whereas loan-loss provision is a specific accounting balance."
      }
    }
  },
  {
    "id": "iba-def-0290",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly illustrates the usage of the confusable verb \"militate\"?",
    "options": [
      "The development economists will militate a new strategy to eradicate poverty in rural agricultural zones.",
      "Widespread institutional corruption and weak regulatory oversight militate against successful foreign investment.",
      "Prudent fiscal policies tend to militate economic growth by building long-term investor confidence.",
      "The international trade union threatened to militate the port facility until wage demands were met."
    ],
    "correctIndex": 1,
    "explanation": "To militate means to be a powerful factor in preventing or working against something (always followed by 'against').",
    "partOfSpeech": "verb",
    "whyItFits": "Corruption and weak oversight militate against (work against) foreign investment.",
    "optionMeta": {
      "Widespread institutional corruption and weak regulatory oversight militate against successful foreign investment.": {
        "en": "To serve as a strong factor against something",
        "bn": "কোনো কিছুর বিরুদ্ধে শক্তিশালী বাধা হিসেবে কাজ করা"
      },
      "The development economists will militate a new strategy to eradicate poverty in rural agricultural zones.": {
        "en": "Incorrect usage; should be formulate or design",
        "bn": "ভুল ব্যবহার; কৌশল তৈরি অর্থে 'formulate' বা 'devise' ব্যবহার হয়",
        "why": "Economists formulate strategies; militate means to work against an outcome."
      },
      "Prudent fiscal policies tend to militate economic growth by building long-term investor confidence.": {
        "en": "Incorrect usage; should be foster or stimulate",
        "bn": "ভুল ব্যবহার; অর্থনৈতিক প্রবৃদ্ধি বাড়াতে 'foster' বা 'stimulate' উপযুক্ত",
        "why": "Prudent policies foster growth, whereas militate implies opposing or hindering growth."
      },
      "The international trade union threatened to militate the port facility until wage demands were met.": {
        "en": "Incorrect usage; should be blockade or strike",
        "bn": "ভুল ব্যবহার; বন্দর অবরোধ অর্থে 'blockade' বা 'picket' ব্যবহার হয়",
        "why": "Unions blockade or strike facilities; militate is an intransitive verb meaning to work against."
      }
    }
  },
  {
    "id": "iba-def-0291",
    "difficulty": "hard",
    "targetWord": "flaunt",
    "questionFormat": "confusable_words",
    "prompt": "Identify the sentence that correctly distinguishes between \"flaunt\" and \"flout\".",
    "options": [
      "Bank auditors warned management not to flaunt anti-money laundering compliance standards.",
      "The wealthy entrepreneur decided to flout her diamond jewelry at the charity gala event.",
      "Unscrupulous corporate executives often flout regulatory disclosure requirements to hide illicit transactions.",
      "Traders who flaunt established exchange rules face immediate suspension from the trading floor."
    ],
    "correctIndex": 2,
    "explanation": "To flout means to openly disregard a rule or law, whereas to flaunt means to show off boastfully.",
    "partOfSpeech": "verb",
    "whyItFits": "Executive non-compliance with regulations is 'flouting' rules, making option 0 correct.",
    "optionMeta": {
      "Unscrupulous corporate executives often flout regulatory disclosure requirements to hide illicit transactions.": {
        "en": "To openly disregard or disobey rules",
        "bn": "আইন বা নিয়মকে প্রকাশ্যে অমান্য করা"
      },
      "The wealthy entrepreneur decided to flout her diamond jewelry at the charity gala event.": {
        "en": "Incorrect usage; should be flaunt (show off)",
        "bn": "ভুল ব্যবহার; অহংকার প্রদর্শন অর্থে 'flaunt' ব্যবহার করা উচিত",
        "why": "Showing off jewelry requires 'flaunt', not 'flout' (which means to break rules)."
      },
      "Bank auditors warned management not to flaunt anti-money laundering compliance standards.": {
        "en": "Incorrect usage; standards are flouted (disobeyed)",
        "bn": "ভুল ব্যবহার; মানদণ্ড লঙ্ঘন অর্থে 'flout' উপযুক্ত",
        "why": "Compliance standards are broken or flouted, not merely shown off boastfully."
      },
      "Traders who flaunt established exchange rules face immediate suspension from the trading floor.": {
        "en": "Incorrect usage; rules are flouted (defied)",
        "bn": "ভুল ব্যবহার; নিয়ম ভঙ্গ অর্থে 'flout' সঠিক শব্দ",
        "why": "Exchange rules are flouted (defied), not flaunted (displayed boastfully)."
      }
    }
  },
  {
    "id": "iba-def-0292",
    "difficulty": "easy",
    "targetWord": "discount",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Experienced traders tend to discount minor market fluctuations and focus on macro trends,\" what does \"discount\" mean?",
    "options": [
      "To exchange a promissory note for cash at a fee",
      "To reduce the listed selling price of retail goods",
      "To compute the present value of a future cash flow",
      "To disregard or treat as unworthy of serious attention"
    ],
    "correctIndex": 3,
    "explanation": "Here, 'discount' functions as a verb meaning to minimize, dismiss, or disregard something as unimportant.",
    "partOfSpeech": "verb",
    "whyItFits": "In analytical discourse, discounting means overlooking minor noise to see the bigger picture.",
    "optionMeta": {
      "To disregard or treat as unworthy of serious attention": {
        "en": "To dismiss or minimize importance",
        "bn": "উপেক্ষা করা বা গুরুত্ব না দেওয়া"
      },
      "To reduce the listed selling price of retail goods": {
        "en": "To offer a price reduction on merchandise",
        "bn": "পণ্যের দাম কমানো",
        "why": "While a common retail meaning, financial analysts use discount here to mean dismiss or ignore."
      },
      "To compute the present value of a future cash flow": {
        "en": "To calculate current worth of future money",
        "bn": "ভবিষ্যতের অর্থের বর্তমান মূল্য নির্ধারণ করা",
        "why": "This is the specialized corporate finance definition, whereas the sentence refers to ignoring market noise."
      },
      "To exchange a promissory note for cash at a fee": {
        "en": "To cash a negotiable instrument early",
        "bn": "নোট বা বিল বাট্টাকরণ করা",
        "why": "This describes banking note discounting, not mental dismissal of market fluctuations."
      }
    }
  },
  {
    "id": "iba-def-0293",
    "difficulty": "easy",
    "targetWord": "tender",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The government invited a competitive tender for the construction of the new highway bridge,\" what does \"tender\" mean?",
    "options": [
      "A formal offer or bid submitted to execute a contract",
      "A small vessel used to supply larger ships in a harbor",
      "A person who looks after passengers on a railway train",
      "A delicate or sensitive emotional state of mind"
    ],
    "correctIndex": 0,
    "explanation": "In procurement and corporate law, a 'tender' is a formal submission or bid inviting contractors to undertake a project.",
    "partOfSpeech": "noun",
    "whyItFits": "Competitive tenders refer strictly to bidding processes in commercial projects.",
    "optionMeta": {
      "A formal offer or bid submitted to execute a contract": {
        "en": "A formal commercial bid for procurement",
        "bn": "কাজের জন্য আনুষ্ঠানিক দরপত্র"
      },
      "A small vessel used to supply larger ships in a harbor": {
        "en": "A nautical supply boat",
        "bn": "জাহাজের সহায়ক ছোট নৌকা",
        "why": "This is the nautical definition of a tender, completely unrelated to highway construction."
      },
      "A person who looks after passengers on a railway train": {
        "en": "A train attendant or conductor",
        "bn": "রেলকর্মী বা পরিচারক",
        "why": "A train attendant is unrelated to the procurement process described in the sentence."
      },
      "A delicate or sensitive emotional state of mind": {
        "en": "Vulnerability or physical tenderness",
        "bn": "কোমলতা বা সংবেদনশীলতা",
        "why": "This relates to the adjective form meaning soft or sensitive, not a business bid."
      }
    }
  },
  {
    "id": "iba-def-0294",
    "difficulty": "easy",
    "targetWord": "default",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"If the borrower fails to make timely interest payments, they will default on the loan,\" what does \"default\" mean?",
    "options": [
      "To automatically select a predefined setting in software",
      "To fail to fulfill an obligation, particularly a financial one",
      "To lose a sports contest by failing to show up on time",
      "To shift responsibility onto an unsuspecting third party"
    ],
    "correctIndex": 1,
    "explanation": "In banking and finance, 'default' refers to the failure of a debtor to repay principal or interest on a debt obligation.",
    "partOfSpeech": "verb",
    "whyItFits": "Loan default specifically highlights a breach of financial repayment obligations.",
    "optionMeta": {
      "To fail to fulfill an obligation, particularly a financial one": {
        "en": "To breach a debt repayment contract",
        "bn": "ঋণ পরিশোধে ব্যর্থ হওয়া"
      },
      "To automatically select a predefined setting in software": {
        "en": "To rely on system defaults",
        "bn": "পূর্বনির্ধারিত সফটওয়্যার সেটিংস নির্বাচন করা",
        "why": "This refers to computing technology defaults, not credit risk or loan agreements."
      },
      "To lose a sports contest by failing to show up on time": {
        "en": "To forfeit a game",
        "bn": "খেলোয়াড় বা দলের অনুপস্থিতিতে হার মেনে নেওয়া",
        "why": "Forfeiture in sports is distinct from financial debt default."
      },
      "To shift responsibility onto an unsuspecting third party": {
        "en": "To pass the blame",
        "bn": "দায়িত্ব অন্যের ঘাড়ে চাপানো",
        "why": "Defaulting means failing to pay, not transferring operational blame."
      }
    }
  },
  {
    "id": "iba-def-0295",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The commercial bank extended a revolving credit facility to help manage seasonal cash flow gaps,\" what does \"facility\" mean?",
    "options": [
      "An inherent aptitude or natural ease in performing complex tasks",
      "A physical building or infrastructure designed for specific operations",
      "A pre-arranged financial arrangement allowing a customer to borrow funds",
      "A gentle concession granted during tense diplomatic negotiations"
    ],
    "correctIndex": 2,
    "explanation": "In banking terminology, a 'facility' is a formal credit arrangement or loan product provided by a financial institution.",
    "partOfSpeech": "noun",
    "whyItFits": "Credit facility specifically denotes a banking arrangement rather than a physical building or personal talent.",
    "optionMeta": {
      "A pre-arranged financial arrangement allowing a customer to borrow funds": {
        "en": "An approved credit line or loan agreement",
        "bn": "ব্যাংক কর্তৃক অনুমোদিত ঋণ সুবিধা"
      },
      "A physical building or infrastructure designed for specific operations": {
        "en": "A factory or operational site",
        "bn": "ভৌত অবকাঠামো বা কারখানা",
        "why": "While facilities often mean buildings, a credit facility is purely financial."
      },
      "An inherent aptitude or natural ease in performing complex tasks": {
        "en": "Talent or dexterity",
        "bn": "সহজ দক্ষতা বা পারদর্শিতা",
        "why": "Facility can mean ease or skill, but the context here explicitly involves credit and cash flow."
      },
      "A gentle concession granted during tense diplomatic negotiations": {
        "en": "A diplomatic compromise",
        "bn": "কূটনৈতিক ছাড়",
        "why": "This is unrelated to corporate banking and credit lines."
      }
    }
  },
  {
    "id": "iba-def-0296",
    "difficulty": "medium",
    "targetWord": "instrument",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Treasury bills and commercial paper are vital money market instruments,\" what does \"instrument\" mean?",
    "options": [
      "A person manipulated or used by others to achieve a hidden goal",
      "A precision tool used by scientists or engineers in laboratory work",
      "A musical device played to produce harmonious sounds in an orchestra",
      "A formal legal or financial document that defines rights and obligations"
    ],
    "correctIndex": 3,
    "explanation": "In financial and legal contexts, an 'instrument' is a written legal document that defines financial assets or contractual terms.",
    "partOfSpeech": "noun",
    "whyItFits": "Money market instruments are tradable financial documents, not musical tools or laboratory devices.",
    "optionMeta": {
      "A formal legal or financial document that defines rights and obligations": {
        "en": "A tradable financial document or contract",
        "bn": "আইনি বা আর্থিক দলিল"
      },
      "A precision tool used by scientists or engineers in laboratory work": {
        "en": "A technical measuring device",
        "bn": "বৈজ্ঞানিক বা কারিগরি পরিমাপক যন্ত্র",
        "why": "Scientific instruments measure physical quantities, not monetary value in financial markets."
      },
      "A musical device played to produce harmonious sounds in an orchestra": {
        "en": "An acoustic or electronic musical apparatus",
        "bn": "বাদ্যযন্ত্র",
        "why": "Musical instruments pertain to art and music, not money market securities."
      },
      "A person manipulated or used by others to achieve a hidden goal": {
        "en": "A pawn or puppet in a scheme",
        "bn": "ষড়যন্ত্রের হাতিয়ার বা পুতুল",
        "why": "This is a figurative usage regarding people, not financial assets."
      }
    }
  },
  {
    "id": "iba-def-0297",
    "difficulty": "medium",
    "targetWord": "provision",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The central bank directed all commercial banks to increase their loan-loss provisions,\" what does \"provision\" mean?",
    "options": [
      "An amount set aside from profits to cover potential future losses",
      "A legal clause or condition stated within a formal contract",
      "The supply of necessary food and equipment for a journey",
      "An emergency measure enacted during a severe economic crisis"
    ],
    "correctIndex": 0,
    "explanation": "In accounting and banking, a 'provision' is a reserve fund set aside to absorb potential future bad debts or losses.",
    "partOfSpeech": "noun",
    "whyItFits": "Loan-loss provisions refer explicitly to accounting reserves for expected credit defaults.",
    "optionMeta": {
      "An amount set aside from profits to cover potential future losses": {
        "en": "An accounting reserve for bad debts",
        "bn": "সম্ভাব্য ক্ষতির বিপরীতে সঞ্চিতি বা প্রভিশন"
      },
      "A legal clause or condition stated within a formal contract": {
        "en": "A stipulated legal term",
        "bn": "চুক্তির ধারা বা শর্ত",
        "why": "Although provision means a clause in legal texts, banking provisions refer to financial reserves."
      },
      "The supply of necessary food and equipment for a journey": {
        "en": "Supplies or rations",
        "bn": "খাদ্য ও রসদ সরবরাহ",
        "why": "This refers to expedition supplies, not financial reserves."
      },
      "An emergency measure enacted during a severe economic crisis": {
        "en": "A crisis response policy",
        "bn": "সংকটকালীন ব্যবস্থা",
        "why": "Provisions are specific balance sheet reserves, not broad crisis policies."
      }
    }
  },
  {
    "id": "iba-def-0300",
    "difficulty": "hard",
    "targetWord": "remit",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Expatriate workers routinely remit a substantial portion of their earnings to support their families back home,\" what does \"remit\" mean?",
    "options": [
      "To slacken tension on a rope or reduce the intensity of a fever",
      "To cancel or forgive a financial debt, penalty, or tax obligation",
      "To submit a legal case back to a lower court for further review",
      "To send funds or money across geographical distances to a recipient"
    ],
    "correctIndex": 3,
    "explanation": "In international banking and economics, to 'remit' means to transfer money to another party, typically across borders.",
    "partOfSpeech": "verb",
    "whyItFits": "Worker remittances specifically refer to money transfers sent home by expatriate employees.",
    "optionMeta": {
      "To send funds or money across geographical distances to a recipient": {
        "en": "To transfer money internationally",
        "bn": "টাকা বা অর্থ প্রেরণ করা"
      },
      "To cancel or forgive a financial debt, penalty, or tax obligation": {
        "en": "To pardon or waive an obligation",
        "bn": "ঋণ বা শাস্তি মওকুফ করা",
        "why": "While remit can mean to pardon in legal terms, worker remittances are financial transfers."
      },
      "To submit a legal case back to a lower court for further review": {
        "en": "To remand a judicial case",
        "bn": "বিচারিক মামলা নিম্ন আদালতে ফেরত পাঠানো",
        "why": "This is the legal procedure of remand, distinct from sending financial remittances."
      },
      "To slacken tension on a rope or reduce the intensity of a fever": {
        "en": "To abate or lessen",
        "bn": "কমানো বা শিথিল করা",
        "why": "This obsolete usage means to abate or let up, not transfer funds."
      }
    }
  },
  {
    "id": "iba-def-0301",
    "difficulty": "hard",
    "targetWord": "gravity",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The board of directors failed to grasp the gravity of the mounting compliance failures,\" what does \"gravity\" mean?",
    "options": [
      "The extreme seriousness or critical importance of a situation",
      "The natural physical force that attracts objects toward the Earth",
      "A solemn and dignified demeanor maintained during formal meetings",
      "The heavy downward pressure exerted by accumulated operational debt"
    ],
    "correctIndex": 0,
    "explanation": "In formal discourse, 'gravity' denotes the seriousness, solemnity, or profound importance of a circumstance.",
    "partOfSpeech": "noun",
    "whyItFits": "Graves compliance failures imply critical severity, not physical gravitational pull.",
    "optionMeta": {
      "The extreme seriousness or critical importance of a situation": {
        "en": "Profound seriousness or severity",
        "bn": "পরিস্থিতির চরম গুরুত্ব বা গভীরতা"
      },
      "The natural physical force that attracts objects toward the Earth": {
        "en": "Universal gravitational attraction",
        "bn": "মহাকর্ষ বল",
        "why": "This is the physics definition, whereas the sentence addresses the severity of a crisis."
      },
      "A solemn and dignified demeanor maintained during formal meetings": {
        "en": "Sobriety and earnestness in behavior",
        "bn": "আচরণের গাম্ভীর্য",
        "why": "While gravity can mean personal solemnity, the phrase 'grasp the gravity' refers to the seriousness of compliance failures."
      },
      "The heavy downward pressure exerted by accumulated operational debt": {
        "en": "Financial burden or weight",
        "bn": "অর্থনৈতিক ভার বা চাপ",
        "why": "This is a metaphorical blend of physical weight and debt, not the standard definition of gravity as seriousness."
      }
    }
  },
  {
    "id": "iba-def-0302",
    "difficulty": "easy",
    "targetWord": "liquid",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Despite holding valuable real estate, the corporation faced bankruptcy because its assets were not sufficiently liquid,\" what does \"liquid\" mean?",
    "options": [
      "Composed entirely of fluid or aqueous chemical substances",
      "Easily convertible into cash without significant loss of value",
      "Completely free from any outstanding corporate debts",
      "Permanently frozen by a judicial restraining order"
    ],
    "correctIndex": 1,
    "explanation": "In finance and accounting, 'liquid' assets refer to cash or items that can be quickly converted into cash to meet short-term obligations.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The contrast between valuable real estate and inability to pay debts highlights the lack of cash convertibility.",
    "optionMeta": {
      "Composed entirely of fluid or aqueous chemical substances": {
        "en": "Physical state of matter",
        "bn": "তরল পদার্থের অবস্থা",
        "why": "This is the literal physical definition, which is irrelevant to corporate balance sheets."
      },
      "Easily convertible into cash without significant loss of value": {
        "en": "Readily convertible to cash",
        "bn": "সহজে নগদায়নযোগ্য"
      },
      "Completely free from any outstanding corporate debts": {
        "en": "Debt-free status",
        "bn": "ঋণমুক্ত অবস্থা",
        "why": "Liquidity refers to cash conversion speed, not the total absence of liabilities."
      },
      "Permanently frozen by a judicial restraining order": {
        "en": "Legally frozen assets",
        "bn": "আদালত কর্তৃক অবরুদ্ধ সম্পদ",
        "why": "Frozen assets are restricted, whereas liquidity denotes ease of market exchange."
      }
    }
  },
  {
    "id": "iba-def-0303",
    "difficulty": "easy",
    "targetWord": "check",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The monetary committee implemented emergency measures to check the rapidly rising inflation rate,\" what does \"check\" mean?",
    "options": [
      "To inspect or examine for accuracy and correctness",
      "To mark a box with a small handwritten tick",
      "To abruptly stop or restrain a progression",
      "To deposit funds into a commercial checking account"
    ],
    "correctIndex": 2,
    "explanation": "In formal prose, 'to check' can mean to halt, curb, or restrain something undesirable, such as inflation or spreading disease.",
    "partOfSpeech": "Verb",
    "whyItFits": "Emergency monetary measures are designed to curb or halt surging inflation, matching this verb sense.",
    "optionMeta": {
      "To inspect or examine for accuracy and correctness": {
        "en": "To verify or examine",
        "bn": "যাচাই করা বা পরীক্ষা করা",
        "why": "While check means inspect elsewhere, here it refers to controlling or halting a trend."
      },
      "To abruptly stop or restrain a progression": {
        "en": "To curb or halt",
        "bn": "গতিরোধ করা বা নিয়ন্ত্রণ করা"
      },
      "To mark a box with a small handwritten tick": {
        "en": "To place a tick mark",
        "bn": "টিক চিহ্ন দেওয়া",
        "why": "This refers to the noun/verb usage in forms and lists, unrelated to macroeconomic trends."
      },
      "To deposit funds into a commercial checking account": {
        "en": "To use a bank draft",
        "bn": "ব্যাংক চেক ব্যবহার করা",
        "why": "This relates to banking instruments rather than stopping an economic indicator."
      }
    }
  },
  {
    "id": "iba-def-0304",
    "difficulty": "easy",
    "targetWord": "margin",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The brokerage firm required a higher margin before allowing the investor to trade volatile stocks on borrowed funds,\" what does \"margin\" mean?",
    "options": [
      "The blank white space surrounding the edges of a printed page",
      "The minimum threshold distance required for regulatory approval",
      "The absolute difference between total revenue and gross expenditure",
      "Collateral deposited by an investor to cover potential trading losses"
    ],
    "correctIndex": 3,
    "explanation": "In investment and trading, a 'margin' is the collateral that an investor deposits with a broker to cover credit risk from leveraged trades.",
    "partOfSpeech": "Noun",
    "whyItFits": "Trading on borrowed funds requires collateral, which is precisely what a financial margin represents.",
    "optionMeta": {
      "The blank white space surrounding the edges of a printed page": {
        "en": "Page boundary space",
        "bn": "পৃষ্ঠার প্রান্তীয় খালি জায়গা",
        "why": "This is the typographical definition, not the financial term used in stock trading."
      },
      "Collateral deposited by an investor to cover potential trading losses": {
        "en": "Trading collateral deposit",
        "bn": "শেয়ার বাজারের মার্জিন বা জামানত"
      },
      "The absolute difference between total revenue and gross expenditure": {
        "en": "Profit spread",
        "bn": "মুনাফার ব্যবধান",
        "why": "Although related to profit margins, here it specifically denotes leveraged trading collateral."
      },
      "The minimum threshold distance required for regulatory approval": {
        "en": "Regulatory threshold limit",
        "bn": "নিয়ন্ত্রণকারী সীমানা",
        "why": "This misinterprets margin as a spatial or statutory distance rather than financial collateral."
      }
    }
  },
  {
    "id": "iba-def-0305",
    "difficulty": "medium",
    "targetWord": "provision",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Commercial banks must maintain an adequate loan-loss provision to absorb potential defaults,\" what does \"provision\" mean?",
    "options": [
      "An allocation of funds set aside to cover expected future losses",
      "A formal clause or stipulation embedded within a legal contract",
      "A supply of food and daily necessities kept for emergencies",
      "The act of providing essential infrastructure to rural areas"
    ],
    "correctIndex": 0,
    "explanation": "In banking and accounting, a 'provision' is an amount set aside out of profits to cover probable liabilities or bad debts.",
    "partOfSpeech": "Noun",
    "whyItFits": "A loan-loss provision specifically represents capital reserved by a bank against anticipated defaults.",
    "optionMeta": {
      "A supply of food and daily necessities kept for emergencies": {
        "en": "Supplies or rations",
        "bn": "রসদ বা খাদ্যসামগ্রী",
        "why": "This general definition of provisions does not apply to balance sheet loss reserves."
      },
      "A formal clause or stipulation embedded within a legal contract": {
        "en": "Legal contractual clause",
        "bn": "আইনি চুক্তি বা শর্ত",
        "why": "While provision means a legal clause in other contexts, here it denotes a financial reserve."
      },
      "An allocation of funds set aside to cover expected future losses": {
        "en": "Financial loss reserve",
        "bn": "সম্ভাব্য ক্ষতির জন্য রক্ষিত অর্থ"
      },
      "The act of providing essential infrastructure to rural areas": {
        "en": "Act of supplying service",
        "bn": "সরবরাহ বা সেবা প্রদান",
        "why": "This confuses the noun meaning with the verb action of supplying public goods."
      }
    }
  },
  {
    "id": "iba-def-0306",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The corporate borrower successfully negotiated a revolving credit facility with its primary lender,\" what does \"facility\" mean?",
    "options": [
      "A physical building or industrial plant equipped for manufacturing",
      "A pre-arranged financial arrangement providing borrowing access",
      "An inherent natural aptitude or talent for performing tasks",
      "A simplified user interface designed for novice software clients"
    ],
    "correctIndex": 1,
    "explanation": "In banking terminology, a 'facility' refers to an arrangement or service provided by a financial institution, such as a line of credit or overdraft.",
    "partOfSpeech": "Noun",
    "whyItFits": "A revolving credit facility is an authorized banking arrangement that lets a firm borrow repeatedly up to a limit.",
    "optionMeta": {
      "A physical building or industrial plant equipped for manufacturing": {
        "en": "Physical structure or plant",
        "bn": "ভৌত অবকাঠামো বা কারখানা",
        "why": "This refers to real estate or industrial plants, not a banking credit arrangement."
      },
      "An inherent natural aptitude or talent for performing tasks": {
        "en": "Inherent skill or ease",
        "bn": "সহজ দক্ষতা বা যোগ্যতা",
        "why": "Facility can mean ease of execution, but here it describes a formal corporate loan agreement."
      },
      "A pre-arranged financial arrangement providing borrowing access": {
        "en": "Financial credit arrangement",
        "bn": "ব্যাংকিং ঋণ সুবিধা"
      },
      "A simplified user interface designed for novice software clients": {
        "en": "Software convenience feature",
        "bn": "সফটওয়্যার ব্যবহারের সুবিধা",
        "why": "This is an unrelated usage referring to technological design elements."
      }
    }
  },
  {
    "id": "iba-def-0307",
    "difficulty": "medium",
    "targetWord": "instrument",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Treasury bills and commercial paper are highly secure short-term financial instruments,\" what does \"instrument\" mean?",
    "options": [
      "A precision tool used by surgeons during delicate operations",
      "An acoustic device played to produce harmonious musical notes",
      "A written legal document that defines rights, duties, or obligations",
      "A mechanical gadget utilized for measuring barometric pressure"
    ],
    "correctIndex": 2,
    "explanation": "In law and finance, an 'instrument' is a formal legal document that formalizes a legal or financial transaction, such as a bond, note, or check.",
    "partOfSpeech": "Noun",
    "whyItFits": "Treasury bills and commercial paper are formal negotiable documents representing financial obligations.",
    "optionMeta": {
      "A precision tool used by surgeons during delicate operations": {
        "en": "Medical surgical tool",
        "bn": "চিকিৎসা সংক্রান্ত যন্ত্র",
        "why": "This denotes physical surgical tools rather than tradable financial paper."
      },
      "A written legal document that defines rights, duties, or obligations": {
        "en": "Formal legal/financial document",
        "bn": "আইনি বা আর্থিক দলিল"
      },
      "An acoustic device played to produce harmonious musical notes": {
        "en": "Musical apparatus",
        "bn": "সঙ্গীতের যন্ত্র",
        "why": "Financial instruments are documents, not devices for creating music."
      },
      "A mechanical gadget utilized for measuring barometric pressure": {
        "en": "Scientific measuring device",
        "bn": "বৈজ্ঞানিক পরিমাপক যন্ত্র",
        "why": "This describes scientific apparatuses rather than market securities."
      }
    }
  },
  {
    "id": "iba-def-0308",
    "difficulty": "medium",
    "targetWord": "qualify",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The auditor felt obliged to qualify her opinion due to inconsistencies in the inventory valuation,\" what does \"qualify\" mean?",
    "options": [
      "To meet all educational prerequisites for a professional certification",
      "To officially endorse a corporate restructuring plan in writing",
      "To eliminate weak candidates from a competitive recruitment pool",
      "To modify or restrict a statement by adding reservations or caveats"
    ],
    "correctIndex": 3,
    "explanation": "In professional auditing and formal speech, to 'qualify' means to add reservations, restrictions, or exceptions to a statement or opinion.",
    "partOfSpeech": "Verb",
    "whyItFits": "An auditor qualifies an opinion when there are accounting exceptions or missing data, limiting unconditional approval.",
    "optionMeta": {
      "To meet all educational prerequisites for a professional certification": {
        "en": "To attain eligibility",
        "bn": "যোগ্যতা অর্জন করা",
        "why": "While qualify commonly means to become eligible, in auditing it means adding a caveat."
      },
      "To modify or restrict a statement by adding reservations or caveats": {
        "en": "To restrict with caveats",
        "bn": "শর্ত বা আপত্তি যুক্ত করা"
      },
      "To eliminate weak candidates from a competitive recruitment pool": {
        "en": "To screen out applicants",
        "bn": "প্রার্থী বাছাই বা বাদ দেওয়া",
        "why": "This describes the hiring screening process rather than auditing terminology."
      },
      "To officially endorse a corporate restructuring plan in writing": {
        "en": "To officially approve",
        "bn": "আনুষ্ঠানিক অনুমোদন দেওয়া",
        "why": "Qualifying an audit report actually signals caution or disagreement, not endorsement."
      }
    }
  },
  {
    "id": "iba-def-0310",
    "difficulty": "hard",
    "targetWord": "credit",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The accounting department failed to credit the client's account for the returned merchandise,\" what does \"credit\" mean?",
    "options": [
      "To acknowledge someone's publicly stated contribution to a research paper",
      "To enter an amount of money on the right-hand side of an account ledger",
      "To place blind trust in the veracity of an unverified corporate rumor",
      "To grant an authorized extension of borrowing time on an overdue loan"
    ],
    "correctIndex": 1,
    "explanation": "In double-entry bookkeeping, to 'credit' an account is to record a monetary sum on the right-hand side, representing an increase in liabilities/equity or decrease in assets.",
    "partOfSpeech": "Verb",
    "whyItFits": "Recording a refund for returned merchandise requires crediting the client's ledger account.",
    "optionMeta": {
      "To acknowledge someone's publicly stated contribution to a research paper": {
        "en": "To give due attribution",
        "bn": "স্বীকৃতি দেওয়া",
        "why": "This is general attribution, whereas the sentence deals with double-entry accounting entries."
      },
      "To enter an amount of money on the right-hand side of an account ledger": {
        "en": "Accounting credit entry",
        "bn": "হিসাবের ক্রেডিট বা জমা এন্ট্রি"
      },
      "To place blind trust in the veracity of an unverified corporate rumor": {
        "en": "To believe tentatively",
        "bn": "বিশ্বাস করা",
        "why": "To credit can mean to believe, but the banking context requires bookkeeping terminology."
      },
      "To grant an authorized extension of borrowing time on an overdue loan": {
        "en": "To extend credit terms",
        "bn": "ঋণের মেয়াদ বৃদ্ধি করা",
        "why": "This refers to credit extension, not the specific bookkeeping act of crediting an account ledger."
      }
    }
  },
  {
    "id": "iba-def-0312",
    "difficulty": "hard",
    "targetWord": "hedge",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Multinational corporations routinely hedge their foreign exchange exposure using derivative financial contracts,\" what does \"hedge\" mean?",
    "options": [
      "To plant dense bushes and shrubs around the perimeter of a property",
      "To trim overgrown garden hedges meticulously using electric shears",
      "To evade answering a direct question by using ambiguous rhetoric",
      "To protect against financial risk by taking an offsetting market position"
    ],
    "correctIndex": 3,
    "explanation": "In finance, to 'hedge' is to make an investment intended to reduce the risk of adverse price movements in a security or foreign currency.",
    "partOfSpeech": "Verb",
    "whyItFits": "Using derivatives to mitigate foreign exchange exposure is the standard definition of financial hedging.",
    "optionMeta": {
      "To plant dense bushes and shrubs around the perimeter of a property": {
        "en": "To plant boundary bushes",
        "bn": "বেড়া দেওয়া বা ঝোপঝাড় লাগানো",
        "why": "This refers to gardening and landscaping, not corporate financial risk management."
      },
      "To protect against financial risk by taking an offsetting market position": {
        "en": "To mitigate financial risk",
        "bn": "ঝুঁকি হ্রাসের ব্যবস্থা করা"
      },
      "To evade answering a direct question by using ambiguous rhetoric": {
        "en": "To avoid commitment",
        "bn": "স্পষ্ট উত্তর এড়িয়ে যাওয়া",
        "why": "While hedging can mean evasive speech, the financial context requires risk mitigation."
      },
      "To trim overgrown garden hedges meticulously using electric shears": {
        "en": "To prune garden plants",
        "bn": "গাছের ছাঁটাই করা",
        "why": "This relates to landscaping maintenance rather than derivative hedging instruments."
      }
    }
  },
  {
    "id": "iba-def-0313",
    "difficulty": "easy",
    "targetWord": "sanction",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The regulatory agency imposed a strict sanction on the defaulting brokerage firm,\" what does \"sanction\" mean?",
    "options": [
      "A formal penalty or punitive measure",
      "Official approval or authorization",
      "A moral or ethical guideline",
      "A financial grant or subsidy"
    ],
    "correctIndex": 0,
    "explanation": "In legal and regulatory contexts, 'sanction' frequently denotes a penalty imposed for breaching rules, though it can also mean official permission in other contexts.",
    "partOfSpeech": "Noun",
    "whyItFits": "The sentence context involves a defaulting firm and a regulatory penalty, which directly points to a punitive measure.",
    "optionMeta": {
      "A formal penalty or punitive measure": {
        "en": "A penalty for violating a law or rule",
        "bn": "আইন বা নিয়ম ভঙ্গের জন্য শাস্তি"
      },
      "Official approval or authorization": {
        "en": "Permission or official consent",
        "bn": "প্রাতিষ্ঠানিক অনুমোদন বা সম্মতি",
        "why": "Although sanction can mean approval, the context of a defaulting firm requiring regulatory action points toward a penalty."
      },
      "A moral or ethical guideline": {
        "en": "A standard of right conduct",
        "bn": "নৈতিক বা আদর্শগত নির্দেশনা",
        "why": "A sanction is a binding rule or penalty rather than an abstract moral guideline."
      },
      "A financial grant or subsidy": {
        "en": "Monetary assistance provided by the state",
        "bn": "সরকারি আর্থিক অনুদান বা ভর্তুকি",
        "why": "Regulatory agencies impose penalties, not financial subsidies or grants, on defaulting entities."
      }
    }
  },
  {
    "id": "iba-def-0314",
    "difficulty": "easy",
    "targetWord": "check",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The central bank adopted aggressive monetary policies to check runaway inflation,\" what does \"check\" mean?",
    "options": [
      "To examine or inspect for accuracy",
      "To curb, restrain, or halt growth",
      "To mark with a verification symbol",
      "To deposit money into an account"
    ],
    "correctIndex": 1,
    "explanation": "In economic and formal contexts, the verb 'check' means to restrain, curb, or stop something undesirable from spreading or increasing.",
    "partOfSpeech": "Verb",
    "whyItFits": "Inflation is described as runaway, requiring monetary policies to restrain or curb it.",
    "optionMeta": {
      "To examine or inspect for accuracy": {
        "en": "To verify or look over something",
        "bn": "সঠিকতা যাচাই করার জন্য পরীক্ষা করা",
        "why": "While check often means to inspect, here it is used transitively to control or suppress a macroeconomic trend."
      },
      "To curb, restrain, or halt growth": {
        "en": "To suppress or keep in check",
        "bn": "বৃদ্ধি রোধ করা বা দমন করা"
      },
      "To mark with a verification symbol": {
        "en": "To place a tick mark on a list",
        "bn": "টিক চিহ্ন দেওয়া",
        "why": "Marking with a symbol does not fit the context of controlling macroeconomic variables like inflation."
      },
      "To deposit money into an account": {
        "en": "To place funds in a bank",
        "bn": "ব্যাংকে টাকা জমা দেওয়া",
        "why": "This option confuses the verb meaning with banking terms related to checks and deposits."
      }
    }
  },
  {
    "id": "iba-def-0315",
    "difficulty": "easy",
    "targetWord": "discount",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Experienced traders chose to discount the rumors of a hostile takeover as mere speculation,\" what does \"discount\" mean?",
    "options": [
      "To reduce the retail price of an asset",
      "To sell a promissory note before maturity",
      "To disregard, dismiss, or treat as negligible",
      "To calculate future cash flows precisely"
    ],
    "correctIndex": 2,
    "explanation": "Figuratively, 'to discount' means to pay no attention to, disregard, or treat something as unimportant or unlikely.",
    "partOfSpeech": "Verb",
    "whyItFits": "Traders treat the rumors as mere speculation, meaning they dismiss or disregard them.",
    "optionMeta": {
      "To reduce the retail price of an asset": {
        "en": "To offer a price reduction",
        "bn": "পণ্যের দাম কমানো",
        "why": "This is the literal commercial meaning of discounting, not the figurative dismissal of rumors."
      },
      "To disregard, dismiss, or treat as negligible": {
        "en": "To ignore or treat as unimportant",
        "bn": "উপেক্ষা করা বা তুচ্ছ হিসেবে গণ্য করা"
      },
      "To sell a promissory note before maturity": {
        "en": "To cash in a financial instrument early",
        "bn": "মেয়াদ পূর্তির আগে বাণিজ্যিক দলিল বিক্রি করা",
        "why": "This specialized financial definition does not match the cognitive act of ignoring market rumors."
      },
      "To calculate future cash flows precisely": {
        "en": "To compute present value using a rate",
        "bn": "ভবিষ্যতের নগদ প্রবাহের বর্তমান মূল্য হিসাব করা",
        "why": "Discounting cash flows involves financial mathematics, whereas traders here are ignoring unverified gossip."
      }
    }
  },
  {
    "id": "iba-def-0316",
    "difficulty": "easy",
    "targetWord": "yield",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Investors closely monitor the annual dividend yield of blue-chip stocks before purchasing them,\" what does \"yield\" mean?",
    "options": [
      "The structural capacity of a material under load",
      "The total physical output of agricultural production",
      "The act of surrendering to an opposing force",
      "The financial return or profit expressed as a percentage"
    ],
    "correctIndex": 3,
    "explanation": "In finance, 'yield' refers to the earnings generated on an investment, usually expressed as a percentage of the invested amount.",
    "partOfSpeech": "Noun",
    "whyItFits": "Dividend yield refers specifically to the financial return generated by stock dividends relative to the share price.",
    "optionMeta": {
      "The financial return or profit expressed as a percentage": {
        "en": "The investment earnings or interest rate",
        "bn": "বিনিয়োগ থেকে প্রাপ্ত আর্থিক মুনাফা"
      },
      "The total physical output of agricultural production": {
        "en": "The harvest or crop quantity produced",
        "bn": "কৃষি উৎপাদন বা ফসলের পরিমাণ",
        "why": "While yield can mean agricultural harvest, stocks and dividends belong to the financial domain."
      },
      "The act of surrendering to an opposing force": {
        "en": "Submission or capitulation",
        "bn": "আত্মসমর্পণ করা বা নতি স্বীকার করা",
        "why": "Yielding as an action of surrender is a verb sense unrelated to financial dividends."
      },
      "The structural capacity of a material under load": {
        "en": "The point of permanent deformation in physics",
        "bn": "উপাদানের ভারবহন ক্ষমতা বা স্থায়িত্ব সীমা",
        "why": "Yield strength is an engineering term, whereas the sentence discusses stock dividends."
      }
    }
  },
  {
    "id": "iba-def-0317",
    "difficulty": "medium",
    "targetWord": "tender",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The government invited a public tender for the construction of the national highway network,\" what does \"tender\" mean?",
    "options": [
      "A formal offer or bid submitted for a contract",
      "A person who takes care of a machine or store",
      "Legal currency officially offered in settlement of debt",
      "A small vessel providing support to a larger ship"
    ],
    "correctIndex": 0,
    "explanation": "In business and procurement, a 'tender' is a formal invitation or bid to execute a project or supply goods at a stated cost.",
    "partOfSpeech": "Noun",
    "whyItFits": "A public invitation for highway construction refers to inviting competitive bids or proposals.",
    "optionMeta": {
      "A formal offer or bid submitted for a contract": {
        "en": "A competitive proposal for business work",
        "bn": "চুক্তির জন্য আনুষ্ঠানিক দরপত্র বা প্রস্তাব"
      },
      "A person who takes care of a machine or store": {
        "en": "An attendant or caretaker",
        "bn": "কোনো কিছুর পরিচর্যা বা তত্ত্বাবধানকারী",
        "why": "An attendant (like a bartender or machine tender) refers to a person, whereas a public tender is a procurement process."
      },
      "Legal currency officially offered in settlement of debt": {
        "en": "Lawful money such as legal tender",
        "bn": "ঋণ পরিশোধের জন্য আইনগতভাবে স্বীকৃত মুদ্রা",
        "why": "Although 'legal tender' involves money, an invitation for infrastructure construction refers to bidding proposals."
      },
      "A small vessel providing support to a larger ship": {
        "en": "A boat assisting a larger watercraft",
        "bn": "বড় জাহাজকে সাহায্যকারী ছোট জলযান",
        "why": "A nautical tender is a watercraft, which makes no sense in the context of building a highway network."
      }
    }
  },
  {
    "id": "iba-def-0318",
    "difficulty": "medium",
    "targetWord": "default",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The sovereign nation faced severe economic penalties following its default on international bonds,\" what does \"default\" mean?",
    "options": [
      "A preset computer setting activated automatically",
      "Failure to fulfill an obligation, especially financial repayment",
      "Failure to appear in a court proceeding",
      "An inherent flaw in system architecture"
    ],
    "correctIndex": 1,
    "explanation": "In finance and law, a 'default' is the failure to meet legal obligations, such as failing to repay a loan or bond principal.",
    "partOfSpeech": "Noun",
    "whyItFits": "Failing to pay international bonds is a classic financial default.",
    "optionMeta": {
      "A preset computer setting activated automatically": {
        "en": "Standard software configuration",
        "bn": "কম্পিউটারের পূর্বনির্ধারিত সেটিংস",
        "why": "Computer software defaults are irrelevant to sovereign bond repayments."
      },
      "Failure to fulfill an obligation, especially financial repayment": {
        "en": "Non-payment or breach of loan terms",
        "bn": "ঋণ বা আর্থিক বাধ্যবাধকতা পূরণে ব্যর্থতা"
      },
      "Failure to appear in a court proceeding": {
        "en": "Legal non-appearance by a defendant",
        "bn": "আদালতে উপস্থিত হতে ব্যর্থ হওয়া",
        "why": "While legal default means failing to appear in court, international bonds point specifically to financial default."
      },
      "An inherent flaw in system architecture": {
        "en": "A structural defect or design bug",
        "bn": "সিস্টেমের অন্তর্নিহিত ত্রুটি",
        "why": "A defect or bug is not what international financial markets penalize nations for."
      }
    }
  },
  {
    "id": "iba-def-0319",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The commercial bank extended a multi-million dollar credit facility to support the export firm's expansion,\" what does \"facility\" mean?",
    "options": [
      "A physical building used for industrial manufacturing",
      "An aptitude or natural talent for learning languages",
      "An arrangement by which a bank provides financial credit",
      "A user-friendly feature in software applications"
    ],
    "correctIndex": 2,
    "explanation": "In banking terminology, a 'facility' refers to a financial arrangement or loan service made available by a bank to a customer.",
    "partOfSpeech": "Noun",
    "whyItFits": "A 'credit facility' is a banking arrangement providing pre-approved loan funds to a corporate borrower.",
    "optionMeta": {
      "A physical building used for industrial manufacturing": {
        "en": "A factory or plant infrastructure",
        "bn": "শিল্প কারখানা বা ভৌত অবকাঠামো",
        "why": "While facility often means a building, a 'credit facility' is strictly a monetary arrangement."
      },
      "An aptitude or natural talent for learning languages": {
        "en": "Ease and fluency in doing something",
        "bn": "কোনো কিছু করার ক্ষেত্রে সহজাত দক্ষতা বা সাবলীলতা",
        "why": "Facility can mean ease or skill, but commercial banks extend financial products rather than personal talents."
      },
      "An arrangement by which a bank provides financial credit": {
        "en": "A bank-approved loan or credit line",
        "bn": "ব্যাংক কর্তৃক প্রদত্ত ঋণ বা আর্থিক সুবিধা"
      },
      "A user-friendly feature in software applications": {
        "en": "A utility or tool within a program",
        "bn": "সফটওয়্যারের কোনো ব্যবহারকারী-বান্ধব বৈশিষ্ট্য",
        "why": "Software utilities are unrelated to corporate banking credit lines."
      }
    }
  },
  {
    "id": "iba-def-0320",
    "difficulty": "medium",
    "targetWord": "appraise",
    "questionFormat": "confusable_words",
    "prompt": "Choose the sentence that correctly uses the word \"appraise\" in a standard professional context.",
    "options": [
      "The board of directors planned to appraise the bylaws before the annual general meeting.",
      "The foreign minister sought to appraise the ambassador of the latest diplomatic developments.",
      "The customs official tried to appraise the contraband items smuggled across the border.",
      "The senior manager asked the HR department to appraise the performance of all junior officers."
    ],
    "correctIndex": 3,
    "explanation": "'Appraise' means to assess, evaluate, or estimate the value, quality, or performance of something or someone.",
    "partOfSpeech": "Verb",
    "whyItFits": "Evaluating employee performance is a correct application of 'appraise'. Option B confuses it with 'apprise'.",
    "optionMeta": {
      "The senior manager asked the HR department to appraise the performance of all junior officers.": {
        "en": "To assess or evaluate employee performance",
        "bn": "কর্মচারীদের কর্মদক্ষতা মূল্যায়ন করা"
      },
      "The foreign minister sought to appraise the ambassador of the latest diplomatic developments.": {
        "en": "Incorrect use; should be 'apprise' (to inform)",
        "bn": "ভুল ব্যবহার; এখানে 'apprise' (অবগত করা) হওয়া উচিত ছিল",
        "why": "To inform someone of news requires 'apprise', not 'appraise'."
      },
      "The customs official tried to appraise the contraband items smuggled across the border.": {
        "en": "Incorrect context for standard enforcement",
        "bn": "আইন প্রয়োগকারী সংস্থার প্রেক্ষাপটে ভুল ব্যবহার",
        "why": "Contraband is seized or confiscated, not appraised for market valuation in this penal context."
      },
      "The board of directors planned to appraise the bylaws before the annual general meeting.": {
        "en": "Incorrect usage for reviewing rules",
        "bn": "নিয়মাবলী পর্যালোচনার ক্ষেত্রে অনুপযুক্ত শব্দ",
        "why": "Bylaws are amended, enacted, or reviewed, rather than appraised."
      }
    }
  },
  {
    "id": "iba-def-0321",
    "difficulty": "medium",
    "targetWord": "proscribe",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence demonstrates the correct usage of the word \"proscribe\"?",
    "options": [
      "The regulatory body decided to proscribe corrupt lobbying practices and insider trading.",
      "The central bank intends to proscribe new interest rate caps for commercial lenders next quarter.",
      "The finance ministry will proscribe a detailed budget report for the upcoming fiscal year.",
      "The committee voted to proscribe additional funds for rural infrastructure development."
    ],
    "correctIndex": 0,
    "explanation": "'Proscribe' means to forbid, outlaw, or condemn something as harmful or illegal. Do not confuse it with 'prescribe' (to recommend or order).",
    "partOfSpeech": "Verb",
    "whyItFits": "Outlawing corrupt lobbying practices correctly matches the prohibition meaning of 'proscribe'.",
    "optionMeta": {
      "The central bank intends to proscribe new interest rate caps for commercial lenders next quarter.": {
        "en": "Incorrect; interest rate caps are prescribed or set, not forbidden",
        "bn": "ভুল; সুদের হার নির্ধারণের ক্ষেত্রে 'prescribe' ব্যবহার করা উচিত",
        "why": "Setting rules or caps is 'prescribing', whereas proscribing means banning."
      },
      "The regulatory body decided to proscribe corrupt lobbying practices and insider trading.": {
        "en": "To forbid or outlaw illegal practices",
        "bn": "অবৈধ কার্যক্রম নিষিদ্ধ বা বেআইনি ঘোষণা করা"
      },
      "The finance ministry will proscribe a detailed budget report for the upcoming fiscal year.": {
        "en": "Incorrect; reports are prepared or drafted, not proscribed",
        "bn": "ভুল; বাজেট রিপোর্ট প্রণয়ন করা হয়, নিষিদ্ধ করা হয় না",
        "why": "Drafting reports is distinct from officially forbidding illegal actions."
      },
      "The committee voted to proscribe additional funds for rural infrastructure development.": {
        "en": "Incorrect; funds are allocated or appropriated, not proscribed",
        "bn": "ভুল; তহবিল বরাদ্দ করা হয়, নিষিদ্ধ করা হয় না",
        "why": "Allocating funds requires verbs like allocate or appropriate, not proscribe."
      }
    }
  },
  {
    "id": "iba-def-0323",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word \"militate\"?",
    "options": [
      "The board of directors decided to militate against the hostile takeover bid by issuing poison pills.",
      "The ambitious monetary policy reform aims to militate inflation within a strict target band.",
      "Several unfavorable economic indicators tend to militate against immediate interest rate cuts.",
      "Ethical corporate governance practices will militate long-term shareholder value and market trust."
    ],
    "correctIndex": 2,
    "explanation": "'Militate' (almost always followed by 'against') means to be a powerful factor in preventing or working against something. Do not confuse it with 'mitigate' (to make less severe).",
    "partOfSpeech": "Verb",
    "whyItFits": "Unfavorable economic indicators work powerfully against (militate against) interest rate cuts.",
    "optionMeta": {
      "The board of directors decided to militate against the hostile takeover bid by issuing poison pills.": {
        "en": "Incorrect; corporate defenses fight or counter, but 'militate' refers to abstract factors",
        "bn": "ভুল; বাণিজ্যিক প্রতিরক্ষা ব্যবস্থার ক্ষেত্রে এই শব্দটির প্রয়োগ অনুপযুক্ত",
        "why": "Board actions execute defenses, whereas 'militate' describes abstract circumstantial factors operating against an outcome."
      },
      "Several unfavorable economic indicators tend to militate against immediate interest rate cuts.": {
        "en": "To work powerfully against an outcome",
        "bn": "কোনো বিষয়ের বিরুদ্ধে শক্তিশালী বাধা হিসেবে কাজ করা"
      },
      "The ambitious monetary policy reform aims to militate inflation within a strict target band.": {
        "en": "Incorrect use; should be 'mitigate' (to reduce severity)",
        "bn": "ভুল ব্যবহার; মূল্যস্ফীতি কমাতে 'mitigate' বা 'curb' ব্যবহার করা উচিত",
        "why": "Reducing the severity of inflation requires 'mitigate', not 'militate'."
      },
      "Ethical corporate governance practices will militate long-term shareholder value and market trust.": {
        "en": "Incorrect; governance enhances or builds value, not works against it",
        "bn": "ভুল; সুশাসন মূল্য বৃদ্ধি করে, প্রতিবন্ধকতা তৈরি করে না",
        "why": "Building shareholder value is a positive goal, whereas militate implies working against something."
      }
    }
  },
  {
    "id": "iba-def-0324",
    "difficulty": "hard",
    "targetWord": "flout",
    "questionFormat": "confusable_words",
    "prompt": "Choose the sentence that correctly uses the word \"flout\".",
    "options": [
      "The rogue investment firm attempted to flout its illegal offshore transactions from tax auditors.",
      "Experienced traders know how to flout currency fluctuations using sophisticated hedging instruments.",
      "The financial analyst tried to flout the complex mathematical model before presenting it.",
      "Unscrupulous corporations often flout environmental regulations to maximize short-term profits."
    ],
    "correctIndex": 3,
    "explanation": "'Flout' means to openly disobey, mock, or scorn a rule, law, or convention. Do not confuse it with 'flaunt' (to show off boastfully) or 'hide'/'evade'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Openly disobeying environmental regulations is a classic example of to 'flout' the law.",
    "optionMeta": {
      "The rogue investment firm attempted to flout its illegal offshore transactions from tax auditors.": {
        "en": "Incorrect use; should be 'hide', 'conceal', or 'evade'",
        "bn": "ভুল ব্যবহার; তথ্য গোপন করতে 'conceal' বা 'evade' ব্যবহার করা উচিত",
        "why": "Concealing transactions from auditors is evasion, not flouting (which means openly defying)."
      },
      "Unscrupulous corporations often flout environmental regulations to maximize short-term profits.": {
        "en": "To openly disregard or disobey rules",
        "bn": "নিয়মকানুন বা আইন প্রকাশ্যেই অমান্য করা"
      },
      "The financial analyst tried to flout the complex mathematical model before presenting it.": {
        "en": "Incorrect usage; models are tested, analyzed, or explained",
        "bn": "ভুল ব্যবহার; মডেল বিশ্লেষণ বা পরীক্ষা করা হয়",
        "why": "Mathematical models are tested or analyzed, not flouted."
      },
      "Experienced traders know how to flout currency fluctuations using sophisticated hedging instruments.": {
        "en": "Incorrect use; should be 'hedge' or 'mitigate'",
        "bn": "ভুল ব্যবহার; মুদ্রার ওঠানামা রোধ করতে 'hedge' ব্যবহার করা উচিত",
        "why": "Managing financial risk involves hedging, not flouting."
      }
    }
  },
  {
    "id": "iba-def-0325",
    "difficulty": "easy",
    "targetWord": "ingenuous",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"Her ingenuous response during the audit charmed the board members,\" what does \"ingenuous\" mean?",
    "options": [
      "Innocent and frank",
      "Clever and deceitful",
      "Extremely wealthy",
      "Dull and uninspired"
    ],
    "correctIndex": 0,
    "explanation": "In this context, 'ingenuous' means innocent, frank, and unsuspecting.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Accurately reflects the core vocabulary definition of innocent and direct.",
    "optionMeta": {
      "Innocent and frank": {
        "en": "Innocent and frank",
        "bn": "সরল এবং অকপট"
      },
      "Clever and deceitful": {
        "en": "Clever and deceitful",
        "bn": "চতুর এবং প্রতারক",
        "why": "This is the exact opposite meaning of ingenuous, often confused with ingenious."
      },
      "Extremely wealthy": {
        "en": "Extremely wealthy",
        "bn": "অত্যন্ত ধনী",
        "why": "Wealth has no semantic relation to the adjective ingenuous."
      },
      "Dull and uninspired": {
        "en": "Dull and uninspired",
        "bn": "নিরাসক্ত বা অনুৎসাহিত",
        "why": "This describes a lack of creativity rather than innocence or frankness."
      }
    }
  },
  {
    "id": "iba-def-0326",
    "difficulty": "easy",
    "targetWord": "abridge",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The editors decided to abridge the lengthy manuscript before publication,\" what does \"abridge\" mean?",
    "options": [
      "To expand widely",
      "To make shorter",
      "To criticize harshly",
      "To copy manually"
    ],
    "correctIndex": 1,
    "explanation": "To 'abridge' a text means to shorten it while retaining the core substance.",
    "partOfSpeech": "Verb",
    "whyItFits": "Directly corresponds to the standard definition of reducing length.",
    "optionMeta": {
      "To make shorter": {
        "en": "To make shorter",
        "bn": "সংক্ষিপ্ত করা"
      },
      "To expand widely": {
        "en": "To expand widely",
        "bn": "ব্যাপকভাবে প্রসারিত করা",
        "why": "This is the antonym of abridge, referring to making something longer."
      },
      "To criticize harshly": {
        "en": "To criticize harshly",
        "bn": "কঠোরভাবে সমালোচনা করা",
        "why": "Criticism is unrelated to altering the length of a written work."
      },
      "To copy manually": {
        "en": "To copy manually",
        "bn": "হাতে অনুলিপি করা",
        "why": "Copying text does not mean reducing or shortening it."
      }
    }
  },
  {
    "id": "iba-def-0327",
    "difficulty": "easy",
    "targetWord": "hone",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The training program is designed to hone the analytical skills of recruits,\" what does \"hone\" mean?",
    "options": [
      "To confuse completely",
      "To weaken or dampen",
      "To sharpen or improve",
      "To hide or conceal"
    ],
    "correctIndex": 2,
    "explanation": "To 'hone' means to refine or sharpen skills over time to make them more effective.",
    "partOfSpeech": "Verb",
    "whyItFits": "Fits the context of improving professional skills.",
    "optionMeta": {
      "To sharpen or improve": {
        "en": "To sharpen or improve",
        "bn": "ধারালো বা উন্নত করা"
      },
      "To weaken or dampen": {
        "en": "To weaken or dampen",
        "bn": "দুর্বল বা ম্রিয়মান করা",
        "why": "This represents the direct antonymous action of dampening or dulling."
      },
      "To confuse completely": {
        "en": "To confuse completely",
        "bn": "সম্পূর্ণ বিভ্রান্ত করা",
        "why": "Training aims to clarify and improve, not to cause confusion."
      },
      "To hide or conceal": {
        "en": "To hide or conceal",
        "bn": "লুকিয়ে রাখা",
        "why": "Concealing skills contradicts the purpose of professional development."
      }
    }
  },
  {
    "id": "iba-def-0328",
    "difficulty": "easy",
    "targetWord": "indigent",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The state welfare program provides financial aid to indigent families,\" what does \"indigent\" mean?",
    "options": [
      "Deeply religious",
      "Extremely wealthy",
      "Highly educated",
      "Very poor"
    ],
    "correctIndex": 3,
    "explanation": "An 'indigent' person is extremely poor, lacking the basic necessities of life.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Aligns precisely with the financial vulnerability implied in welfare programs.",
    "optionMeta": {
      "Very poor": {
        "en": "Very poor",
        "bn": "অত্যন্ত দরিদ্র"
      },
      "Extremely wealthy": {
        "en": "Extremely wealthy",
        "bn": "অত্যন্ত ধনী",
        "why": "This is the antonym; wealthy families do not require state welfare aid."
      },
      "Highly educated": {
        "en": "Highly educated",
        "bn": "উচ্চশিক্ষিত",
        "why": "Educational status is distinct from financial destitution."
      },
      "Deeply religious": {
        "en": "Deeply religious",
        "bn": "গভীরভাবে ধর্মভীরু",
        "why": "Religiosity is unrelated to economic poverty."
      }
    }
  },
  {
    "id": "iba-def-0329",
    "difficulty": "medium",
    "targetWord": "qualify",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The attorney had to qualify her endorsement so the court would not misinterpret her stance,\" what does \"qualify\" mean?",
    "options": [
      "To make a statement less absolute or add restrictions",
      "To fulfill official educational requirements",
      "To eliminate from a competitive process",
      "To award a professional certification"
    ],
    "correctIndex": 0,
    "explanation": "In legal and formal discourse, to 'qualify' a statement means to limit, modify, or restrict its scope.",
    "partOfSpeech": "Verb",
    "whyItFits": "Captures the rhetorical nuance of limiting an absolute claim in a legal context.",
    "optionMeta": {
      "To make a statement less absolute or add restrictions": {
        "en": "To make a statement less absolute or add restrictions",
        "bn": "কোনো বক্তব্য সীমিত বা সংযত করা"
      },
      "To fulfill official educational requirements": {
        "en": "To fulfill official educational requirements",
        "bn": "প্রাতিষ্ঠানিক যোগ্যতা অর্জন করা",
        "why": "This refers to meeting prerequisites rather than modifying a verbal statement."
      },
      "To eliminate from a competitive process": {
        "en": "To eliminate from a competitive process",
        "bn": "প্রতিযোগিতা থেকে বাদ দেওয়া",
        "why": "Disqualification removes a candidate, whereas qualifying a statement modifies meaning."
      },
      "To award a professional certification": {
        "en": "To award a professional certification",
        "bn": "পেশাদার সনদ প্রদান করা",
        "why": "Attorneys do not award certifications when modifying their arguments."
      }
    }
  },
  {
    "id": "iba-def-0330",
    "difficulty": "medium",
    "targetWord": "settle",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The two corporate giants managed to settle their patent infringement lawsuit out of court,\" what does \"settle\" mean?",
    "options": [
      "To establish permanent residence in a new place",
      "To resolve a dispute through an agreement",
      "To sink slowly to the bottom of a liquid",
      "To pay a monthly utility bill in full"
    ],
    "correctIndex": 1,
    "explanation": "In legal and business contexts, to 'settle' a lawsuit means to resolve the conflict via mutual agreement.",
    "partOfSpeech": "Verb",
    "whyItFits": "Matches the litigation context of resolving legal disputes amicably.",
    "optionMeta": {
      "To resolve a dispute through an agreement": {
        "en": "To resolve a dispute through an agreement",
        "bn": "সমঝোতার মাধ্যমে বিরোধ নিষ্পত্তি করা"
      },
      "To establish permanent residence in a new place": {
        "en": "To establish permanent residence in a new place",
        "bn": "স্থায়ীভাবে বসবাস শুরু করা",
        "why": "Residency settlement applies to immigration, not corporate litigation."
      },
      "To sink slowly to the bottom of a liquid": {
        "en": "To sink slowly to the bottom of a liquid",
        "bn": "তরলের নিচে থিতিয়ে পড়া",
        "why": "Sedimentation describes physical settling, not legal resolution."
      },
      "To pay a monthly utility bill in full": {
        "en": "To pay a monthly utility bill in full",
        "bn": "বিলের অর্থ পরিশোধ করা",
        "why": "While related to accounts, paying bills is narrower than settling a major lawsuit."
      }
    }
  },
  {
    "id": "iba-def-0331",
    "difficulty": "medium",
    "targetWord": "note",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The diplomat struck a conciliatory note during the international peace negotiations,\" what does \"note\" mean?",
    "options": [
      "A paper currency bill issued by the central bank",
      "A short written record or reminder",
      "A particular tone, quality, or attitude",
      "A single musical pitch in a composition"
    ],
    "correctIndex": 2,
    "explanation": "Here, 'note' refers to a specific mood, tone, or attitude conveyed in speech or writing.",
    "partOfSpeech": "Noun / Verb",
    "whyItFits": "Appropriately captures the figurative tone used in diplomatic discourse.",
    "optionMeta": {
      "A particular tone, quality, or attitude": {
        "en": "A particular tone, quality, or attitude",
        "bn": "বিশেষ সুর, ভাব বা মনোভাব"
      },
      "A short written record or reminder": {
        "en": "A short written record or reminder",
        "bn": "সংক্ষিপ্ত লিখিত নোট বা স্মারক",
        "why": "While a note can be written, 'striking a note' is a figurative idiom for tone."
      },
      "A paper currency bill issued by the central bank": {
        "en": "A paper currency bill issued by the central bank",
        "bn": "কেন্দ্রীয় ব্যাংক কর্তৃক ইস্যুকৃত কাগজের নোট",
        "why": "Currency notes are financial instruments, not diplomatic attitudes."
      },
      "A single musical pitch in a composition": {
        "en": "A single musical pitch in a composition",
        "bn": "সংগীতের একক সুর",
        "why": "Although related to acoustic tone, diplomacy uses the word figuratively for attitude."
      }
    }
  },
  {
    "id": "iba-def-0333",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The corporate borrower successfully drew down on its revolving credit facility,\" what does \"facility\" mean?",
    "options": [
      "A pre-arranged financial arrangement allowing a borrower to take loans",
      "A large building equipped for a specific industrial purpose",
      "An innate natural aptitude or ease in doing something",
      "A bathroom amenity provided in commercial office spaces"
    ],
    "correctIndex": 0,
    "explanation": "In finance, a 'credit facility' is a bank loan arrangement providing ongoing borrowing access.",
    "partOfSpeech": "Noun",
    "whyItFits": "Matches the commercial banking definition of a credit line.",
    "optionMeta": {
      "A pre-arranged financial arrangement allowing a borrower to take loans": {
        "en": "A pre-arranged financial arrangement allowing a borrower to take loans",
        "bn": "পূর্বনির্ধারিত ঋণ সুবিধা বা ক্রেডিট লাইন"
      },
      "A large building equipped for a specific industrial purpose": {
        "en": "A large building equipped for a specific industrial purpose",
        "bn": "শিল্প কারখানা বা ভৌত অবকাঠামো",
        "why": "This refers to physical plant infrastructure rather than banking credit."
      },
      "An innate natural aptitude or ease in doing something": {
        "en": "An innate natural aptitude or ease in doing something",
        "bn": "কোনো কিছু করার সহজাত দক্ষতা",
        "why": "Aptitude describes skill fluency, not a financial loan arrangement."
      },
      "A bathroom amenity provided in commercial office spaces": {
        "en": "A bathroom amenity provided in commercial office spaces",
        "bn": "বাথরুম বা প্রসাধন সুবিধা",
        "why": "Facilities can mean restrooms colloquially, but not when drawing down credit."
      }
    }
  },
  {
    "id": "iba-def-0334",
    "difficulty": "hard",
    "targetWord": "gravitas",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The newly appointed central bank governor spoke with the requisite gravitas to calm the volatile markets,\" what does \"gravitas\" mean?",
    "options": [
      "Aggressive and confrontational rhetoric",
      "Dignity, seriousness, and solemn manner",
      "Extreme youth and energetic optimism",
      "Technical expertise in econometric modeling"
    ],
    "correctIndex": 1,
    "explanation": "'Gravitas' denotes a serious demeanor, dignity, and solemn weight appropriate for leadership.",
    "partOfSpeech": "Noun",
    "whyItFits": "Fits the leadership expectation of reassuring markets through calm authority.",
    "optionMeta": {
      "Dignity, seriousness, and solemn manner": {
        "en": "Dignity, seriousness, and solemn manner",
        "bn": "গাম্ভীর্য এবং মর্যাদাবোধ"
      },
      "Aggressive and confrontational rhetoric": {
        "en": "Aggressive and confrontational rhetoric",
        "bn": "আক্রমণাত্মক ও সংঘাতমূলক বক্তব্য",
        "why": "Aggression would worsen volatile markets rather than calm them."
      },
      "Extreme youth and energetic optimism": {
        "en": "Extreme youth and energetic optimism",
        "bn": "অত্যধিক তরুণ বয়স ও উদ্যমী আশাবাদ",
        "why": "Gravitas implies maturity and solemnity, not youthful exuberance."
      },
      "Technical expertise in econometric modeling": {
        "en": "Technical expertise in econometric modeling",
        "bn": "ইকোনোমেট্রিক মডেলিংয়ে কারিগরি দক্ষতা",
        "why": "While governors need expertise, gravitas specifically refers to dignified character."
      }
    }
  },
  {
    "id": "iba-def-0335",
    "difficulty": "hard",
    "targetWord": "inchoate",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, \"The regulatory agency rejected the inchoate proposal because it lacked essential compliance details,\" what does \"inchoate\" mean?",
    "options": [
      "Extremely complex and overly thorough",
      "Deliberately fraudulent and illegal",
      "Just beginning to form and lacking full development",
      "Outdated and legally obsolete"
    ],
    "correctIndex": 2,
    "explanation": "'Inchoate' describes something that is only partly formed or immaturely developed.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Matches the condition of a proposal that is still raw and lacking necessary details.",
    "optionMeta": {
      "Just beginning to form and lacking full development": {
        "en": "Just beginning to form and lacking full development",
        "bn": "প্রাথমিক পর্যায়ে থাকা বা অসম্পূর্ণ"
      },
      "Deliberately fraudulent and illegal": {
        "en": "Deliberately fraudulent and illegal",
        "bn": "ইচ্ছাকৃতভাবে প্রতারণাপূর্ণ ও অবৈধ",
        "why": "Inchoate means underdeveloped, not inherently fraudulent or malicious."
      },
      "Extremely complex and overly thorough": {
        "en": "Extremely complex and overly thorough",
        "bn": "অত্যন্ত জটিল এবং পরিপূর্ণ",
        "why": "An inchoate proposal lacks thoroughness rather than being overly complex."
      },
      "Outdated and legally obsolete": {
        "en": "Outdated and legally obsolete",
        "bn": "পুরাতন এবং অপ্রচলিত",
        "why": "Obsolete refers to things that are old, whereas inchoate refers to new, early-stage ideas."
      }
    }
  },
  {
    "id": "iba-def-0336",
    "difficulty": "hard",
    "targetWord": "scathe",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the editorial, \"The scathing critique of the banking sector exposed deep-seated governance failures,\" what does \"scathing\" (derived from scathe) mean?",
    "options": [
      "Superficial and trivial",
      "Praising and supportive",
      "Ambiguous and neutral",
      "Severely critical and harsh"
    ],
    "correctIndex": 3,
    "explanation": "A 'scathing' critique is remarkably severe, bitter, and harsh in its condemnation.",
    "partOfSpeech": "Verb / Noun",
    "whyItFits": "Reflects the intense critical nature of investigative financial journalism.",
    "optionMeta": {
      "Severely critical and harsh": {
        "en": "Severely critical and harsh",
        "bn": "তীব্র সমালোচনামূলক এবং কঠোর"
      },
      "Praising and supportive": {
        "en": "Praising and supportive",
        "bn": "প্রশংসাসূচক এবং সহায়ক",
        "why": "This is the direct opposite; scathing critiques condemn rather than praise."
      },
      "Ambiguous and neutral": {
        "en": "Ambiguous and neutral",
        "bn": "দ্ব্যর্থক এবং নিরপেক্ষ",
        "why": "A scathing remark is intensely pointed, not neutral or vague."
      },
      "Superficial and trivial": {
        "en": "Superficial and trivial",
        "bn": "ভাসমান এবং অগভীর",
        "why": "Scathing attacks delve deeply into damaging faults rather than remaining trivial."
      }
    }
  },
  {
    "id": "iba-def-0337",
    "difficulty": "easy",
    "targetWord": "instrument",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The government issued a negotiable instrument to facilitate trade', what does the word 'instrument' mean?",
    "options": [
      "A legal document",
      "A scientific tool",
      "A musical device",
      "A manual equipment"
    ],
    "correctIndex": 0,
    "explanation": "In finance and law, an instrument is a formal document that records an agreement or transfers property/rights.",
    "partOfSpeech": "Noun",
    "whyItFits": "Commonly tested polysemous term in banking exams like BB AD.",
    "optionMeta": {
      "A musical device": {
        "en": "A device for producing sound",
        "bn": "বাদ্যযন্ত্র",
        "why": "Context is trade and finance, not artistic performance."
      },
      "A scientific tool": {
        "en": "Apparatus for measuring",
        "bn": "বৈজ্ঞানিক যন্ত্র",
        "why": "Not relevant to government issuance of trade facilities."
      },
      "A legal document": {
        "en": "Formal financial paper",
        "bn": "আইনগত দলিল"
      },
      "A manual equipment": {
        "en": "Mechanical hand tool",
        "bn": "হাতে চালিত সরঞ্জাম",
        "why": "Refers to physical labor tools, not financial contracts."
      }
    }
  },
  {
    "id": "iba-def-0338",
    "difficulty": "easy",
    "targetWord": "note",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The central bank issued a new promissory note last week', what does the word 'note' mean?",
    "options": [
      "A brief message",
      "A financial liability",
      "A musical tone",
      "A mental observation"
    ],
    "correctIndex": 1,
    "explanation": "A promissory note is a signed document containing a written promise to pay a stated sum.",
    "partOfSpeech": "Noun",
    "whyItFits": "Common banking terminology for IBA MBA exams.",
    "optionMeta": {
      "A brief message": {
        "en": "Short written letter",
        "bn": "সংক্ষিপ্ত বার্তা",
        "why": "The sentence refers to a formal debt instrument, not a message."
      },
      "A musical tone": {
        "en": "Pitch of a sound",
        "bn": "সুর বা স্বর",
        "why": "Irrelevant in the context of central bank operations."
      },
      "A financial liability": {
        "en": "Debt obligation document",
        "bn": "আর্থিক ঋণের দলিল"
      },
      "A mental observation": {
        "en": "Remark or thought",
        "bn": "পর্যবেক্ষণ",
        "why": "A promissory note is a physical/digital document, not a thought."
      }
    }
  },
  {
    "id": "iba-def-0339",
    "difficulty": "medium",
    "targetWord": "tender",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The board of directors requested the CEO to tender his resignation', what does 'tender' mean?",
    "options": [
      "To show softness",
      "To cook carefully",
      "To formally offer",
      "To handle gently"
    ],
    "correctIndex": 2,
    "explanation": "In business contexts, to 'tender' means to formally offer or present something for acceptance.",
    "partOfSpeech": "Verb",
    "whyItFits": "Tests the professional usage of a word often associated with physical texture.",
    "optionMeta": {
      "To show softness": {
        "en": "Displaying affection",
        "bn": "কোমলতা প্রদর্শন",
        "why": "This is a literal/emotional meaning, not the corporate one."
      },
      "To formally offer": {
        "en": "Formally present",
        "bn": "আনুষ্ঠানিকভাবে পেশ করা"
      },
      "To cook carefully": {
        "en": "Making food soft",
        "bn": "নরম করে রান্না করা",
        "why": "Used in culinary contexts, not executive boardrooms."
      },
      "To handle gently": {
        "en": "Treat with care",
        "bn": "মৃদুভাবে নাড়াচাড়া",
        "why": "Relates to physical care, not legal/formal procedures."
      }
    }
  },
  {
    "id": "iba-def-0340",
    "difficulty": "medium",
    "targetWord": "float",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The startup plans to float its shares on the stock exchange next quarter', what does 'float' mean?",
    "options": [
      "To stay on water",
      "To move aimlessly",
      "To drift in air",
      "To launch an IPO"
    ],
    "correctIndex": 3,
    "explanation": "To 'float' shares means to offer them for sale on the stock market for the first time.",
    "partOfSpeech": "Verb",
    "whyItFits": "Specific financial terminology common in AD exams.",
    "optionMeta": {
      "To stay on water": {
        "en": "Buoyancy on liquid",
        "bn": "জলে ভাসা",
        "why": "Literal physical meaning, inapplicable to stock shares."
      },
      "To launch an IPO": {
        "en": "Offer shares to public",
        "bn": "শেয়ার বাজারে ছাড়া"
      },
      "To drift in air": {
        "en": "Gliding through atmosphere",
        "bn": "বাতাসে ভাসা",
        "why": "Literal physical movement, incorrect context."
      },
      "To move aimlessly": {
        "en": "Wandering without path",
        "bn": "লক্ষ্যহীনভাবে ঘোরা",
        "why": "Stock issuance is a deliberate, targeted strategic move."
      }
    }
  },
  {
    "id": "iba-def-0341",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The bank extended a credit facility to the small business owner', what does 'facility' mean?",
    "options": [
      "A credit arrangement",
      "An ease of doing",
      "A physical building",
      "A natural talent"
    ],
    "correctIndex": 0,
    "explanation": "In banking, a facility is a formal arrangement to provide a loan or credit line.",
    "partOfSpeech": "Noun",
    "whyItFits": "Tests specialized banking terminology for AD recruitment.",
    "optionMeta": {
      "A physical building": {
        "en": "A place or structure",
        "bn": "স্থাপনা বা ভবন",
        "why": "While a facility can be a building, 'credit facility' is a loan agreement."
      },
      "An ease of doing": {
        "en": "Absence of difficulty",
        "bn": "সহজসাধ্যতা",
        "why": "This is the abstract meaning (e.g., facility of speech), not financial."
      },
      "A credit arrangement": {
        "en": "Loan or credit line",
        "bn": "ঋণ সুবিধা"
      },
      "A natural talent": {
        "en": "Inherent aptitude",
        "bn": "সহজাত দক্ষতা",
        "why": "Banks provide financial products, not biological talents."
      }
    }
  },
  {
    "id": "iba-def-0342",
    "difficulty": "hard",
    "targetWord": "margin",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The trader received a margin call after the stock price plummeted', what does 'margin' mean?",
    "options": [
      "The edge of a page",
      "Collateral for debt",
      "A surplus of profit",
      "A limit of safety"
    ],
    "correctIndex": 1,
    "explanation": "In trading, margin is the collateral deposited by an investor to cover the credit risk.",
    "partOfSpeech": "Noun",
    "whyItFits": "Specific stock market terminology for MBA/BB AD aspirants.",
    "optionMeta": {
      "The edge of a page": {
        "en": "Border of paper",
        "bn": "খাতার প্রান্ত",
        "why": "Literal meaning related to stationery, not financial markets."
      },
      "A surplus of profit": {
        "en": "Net profit percentage",
        "bn": "মুনাফার হার",
        "why": "Refers to 'profit margin', which is different from a 'margin call' context."
      },
      "Collateral for debt": {
        "en": "Borrowed trade security",
        "bn": "জামানত বা মার্জিন"
      },
      "A limit of safety": {
        "en": "Buffer or extra space",
        "bn": "নিরাপদ সীমা",
        "why": "Refers to 'margin of error', not an investment requirement."
      }
    }
  },
  {
    "id": "iba-def-0343",
    "difficulty": "hard",
    "targetWord": "provision",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The bank had to increase its provision for bad debts due to the economic downturn', what does 'provision' mean?",
    "options": [
      "A supply of food",
      "A legal condition",
      "A financial reserve",
      "An act of providing"
    ],
    "correctIndex": 2,
    "explanation": "In accounting, a provision is an amount set aside from profits for a specific liability (like bad debts).",
    "partOfSpeech": "Noun",
    "whyItFits": "High-difficulty banking term involving accounting specificities.",
    "optionMeta": {
      "A supply of food": {
        "en": "Supplies or rations",
        "bn": "রসদ",
        "why": "General meaning related to survival, not corporate finance."
      },
      "A legal condition": {
        "en": "Clause in a contract",
        "bn": "আইনী ধারা",
        "why": "Incorrect because 'provision for debts' is an accounting entry, not a clause."
      },
      "A financial reserve": {
        "en": "Amount set aside",
        "bn": "সঞ্চিত অর্থ"
      },
      "An act of providing": {
        "en": "Action of supplying",
        "bn": "সরবরাহকরণ",
        "why": "Abstract noun form of the verb 'provide', doesn't fit the accounting context."
      }
    }
  },
  {
    "id": "iba-def-0344",
    "difficulty": "easy",
    "targetWord": "sanction",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The international trade committee voted to lift the sanction against the developing nation,' what does 'sanction' mean?",
    "options": [
      "A temporary diplomatic pause",
      "A heavy financial donation",
      "A formal structural review",
      "An official approval or penalty"
    ],
    "correctIndex": 3,
    "explanation": "In legal and economic contexts, 'sanction' can mean official permission (approval) or a coercive measure (penalty).",
    "partOfSpeech": "Noun",
    "whyItFits": "Sanction in trade contexts refers to either official authorization or punitive measures.",
    "optionMeta": {
      "An official approval or penalty": {
        "en": "Official permission or a coercive measure",
        "bn": "প্রাতিষ্ঠানিক অনুমোদন বা শাস্তিমূলক ব্যবস্থা"
      },
      "A heavy financial donation": {
        "en": "A large monetary gift to an organization",
        "bn": "একটি বড় আর্থিক অনুদান",
        "why": "Sanctions do not mean monetary donations or gifts."
      },
      "A formal structural review": {
        "en": "An institutional audit of operations",
        "bn": "একটি আনুষ্ঠানিক কাঠামোগত মূল্যায়ন",
        "why": "It does not refer to audits or structural reviews."
      },
      "A temporary diplomatic pause": {
        "en": "A short halt in international talks",
        "bn": "একটি অস্থায়ী কূটনৈতিক বিরতি",
        "why": "It is unrelated to diplomatic pauses or cessations."
      }
    }
  },
  {
    "id": "iba-def-0345",
    "difficulty": "easy",
    "targetWord": "tender",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The Chief Executive Officer decided to tender her resignation before the annual audit,' what does 'tender' mean?",
    "options": [
      "To formally offer or submit something",
      "To make delicate and sensitive",
      "To review financial accounts",
      "To reduce in value or size"
    ],
    "correctIndex": 0,
    "explanation": "Here, 'tender' is used as a verb meaning to present or formally offer, such as a resignation or payment.",
    "partOfSpeech": "Verb",
    "whyItFits": "Tender in formal corporate language means to present or submit for acceptance.",
    "optionMeta": {
      "To formally offer or submit something": {
        "en": "To present formally for consideration",
        "bn": "আনুষ্ঠানিকভাবে কিছু পেশ করা বা জমা দেওয়া"
      },
      "To make delicate and sensitive": {
        "en": "To cause something to become soft",
        "bn": "কোমল বা সংবেদনশীল করে তোলা",
        "why": "This relates to the physical adjective sense, not the verb of submission."
      },
      "To review financial accounts": {
        "en": "To audit or inspect monetary records",
        "bn": "আর্থিক হিসাব নিরীক্ষা করা",
        "why": "Auditing is done by accountants, not what the CEO tenders."
      },
      "To reduce in value or size": {
        "en": "To diminish or make smaller",
        "bn": "মূল্য বা আকারে হ্রাস করা",
        "why": "Tendering does not imply a reduction in value."
      }
    }
  },
  {
    "id": "iba-def-0346",
    "difficulty": "easy",
    "targetWord": "check",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The central bank implemented new policies to check rising inflation,' what does 'check' mean?",
    "options": [
      "To inspect for accuracy",
      "To restrain or keep in control",
      "To mark with a verification symbol",
      "To deposit funds into an account"
    ],
    "correctIndex": 1,
    "explanation": "In economic prose, 'to check' often means to restrain, curb, or stop the rapid growth of something harmful like inflation.",
    "partOfSpeech": "Verb",
    "whyItFits": "Check as a verb can mean to hold back or curb an unwanted trend.",
    "optionMeta": {
      "To restrain or keep in control": {
        "en": "To curb or hold back an increase",
        "bn": "নিয়ন্ত্রণ করা বা সংযত রাখা"
      },
      "To inspect for accuracy": {
        "en": "To examine something for correctness",
        "bn": "সঠিকতা যাচাই করার জন্য পরীক্ষা করা",
        "why": "While check means inspect elsewhere, here the context is stopping inflation."
      },
      "To mark with a verification symbol": {
        "en": "To place a tick mark next to an item",
        "bn": "চিহ্নিত করা বা টিক চিহ্ন দেওয়া",
        "why": "Marking with a symbol does not fit restraining economic trends."
      },
      "To deposit funds into an account": {
        "en": "To place money in a bank",
        "bn": "হিসাবে অর্থ জমা করা",
        "why": "Depositing funds is unrelated to curbing inflation."
      }
    }
  },
  {
    "id": "iba-def-0347",
    "difficulty": "easy",
    "targetWord": "liquid",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The firm sold its real estate holdings to remain liquid during the downturn,' what does 'liquid' mean?",
    "options": [
      "Clear and transparent in financial reporting",
      "Existing in a fluid, non-solid state",
      "Having sufficient cash or easily convertible assets",
      "Subject to frequent market fluctuations"
    ],
    "correctIndex": 2,
    "explanation": "In finance, a liquid asset is cash or something easily converted into cash without significant loss of value.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Liquid in finance denotes immediate availability of cash or near-cash assets.",
    "optionMeta": {
      "Having sufficient cash or easily convertible assets": {
        "en": "Able to pay debts easily with cash",
        "bn": "পর্যাপ্ত নগদ অর্থ বা সহজে রূপান্তরযোগ্য সম্পদ থাকা"
      },
      "Existing in a fluid, non-solid state": {
        "en": "Flowing freely like water",
        "bn": "তরল বা জলীয় অবস্থায় থাকা",
        "why": "This is the literal physical meaning, not the financial term."
      },
      "Clear and transparent in financial reporting": {
        "en": "Open and easily understood books",
        "bn": "স্বচ্ছ আর্থিক প্রতিবেদন",
        "why": "Financial transparency is termed transparency, not liquidity."
      },
      "Subject to frequent market fluctuations": {
        "en": "Highly volatile in price",
        "bn": "ঘন ঘন বাজারের ওঠানামার শিকার",
        "why": "Liquidity refers to convertibility, not market volatility."
      }
    }
  },
  {
    "id": "iba-def-0348",
    "difficulty": "medium",
    "targetWord": "discount",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The veteran analyst advised the board to discount the short-term market noise,' what does 'discount' mean?",
    "options": [
      "To audit corporate financial statements",
      "To reduce the retail price of goods",
      "To advance cash against a promissory note",
      "To disregard or treat as insignificant"
    ],
    "correctIndex": 3,
    "explanation": "In editorial and analytical contexts, to 'discount' something means to dismiss it as unimportant or irrelevant.",
    "partOfSpeech": "Verb",
    "whyItFits": "Discount can mean to leave out of account or ignore insignificant information.",
    "optionMeta": {
      "To disregard or treat as insignificant": {
        "en": "To take no notice of or ignore",
        "bn": "গুরুত্বহীন হিসেবে উপেক্ষা করা"
      },
      "To reduce the retail price of goods": {
        "en": "To sell at a lower price",
        "bn": "পণ্যের খুচরা মূল্য কমানো",
        "why": "Retail price reduction does not fit ignoring market noise."
      },
      "To advance cash against a promissory note": {
        "en": "To deduct interest in advance on a bill",
        "bn": "দলিল বা নোটের বিপরীতে নগদ অর্থ প্রদান করা",
        "why": "This is the banking technical term, but here it is used metaphorically as disregard."
      },
      "To audit corporate financial statements": {
        "en": "To examine company records thoroughly",
        "bn": "কর্পোরেট আর্থিক বিবরণী নিরীক্ষা করা",
        "why": "Discounting is not equivalent to auditing financial statements."
      }
    }
  },
  {
    "id": "iba-def-0349",
    "difficulty": "medium",
    "targetWord": "default",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The surge in mortgage defaults triggered a wave of foreclosures,' what does 'default' mean?",
    "options": [
      "Failure to fulfill an obligation or repay a loan",
      "A preset computer system configuration",
      "A deliberate refusal to participate in a vote",
      "An intentional legal loophole in a contract"
    ],
    "correctIndex": 0,
    "explanation": "In financial contexts, a default is the failure to meet legal obligations, such as repaying a loan on time.",
    "partOfSpeech": "Noun",
    "whyItFits": "Default specifically denotes breach of financial contracts or failure to pay debts.",
    "optionMeta": {
      "Failure to fulfill an obligation or repay a loan": {
        "en": "Failure to pay financial debts",
        "bn": "দায়িত্ব পালনে বা ঋণ পরিশোধে ব্যর্থতা"
      },
      "A preset computer system configuration": {
        "en": "Standard setting automatically applied",
        "bn": "কম্পিউটার সিস্টেমের পূর্বনির্ধারিত বিন্যাস",
        "why": "This refers to software defaults, not financial defaults."
      },
      "A deliberate refusal to participate in a vote": {
        "en": "Abstaining from an election deliberately",
        "bn": "ভোটাভুটিতে ইচ্ছাকৃতভাবে অংশ না নেওয়া",
        "why": "Political abstention is different from a loan default."
      },
      "An intentional legal loophole in a contract": {
        "en": "A deliberate ambiguity in legal wording",
        "bn": "চুক্তিতে ইচ্ছাকৃত আইনি ফাঁকফোকর",
        "why": "Loopholes are not defaults."
      }
    }
  },
  {
    "id": "iba-def-0350",
    "difficulty": "medium",
    "targetWord": "margin",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The commercial bank expanded its net interest margin during the fiscal quarter,' what does 'margin' mean?",
    "options": [
      "The blank space surrounding the printed text",
      "The difference between interest income and interest paid",
      "The minimum safety buffer required for trading",
      "The extreme outer edge of a financial market"
    ],
    "correctIndex": 1,
    "explanation": "In banking, the net interest margin measures the difference between interest revenue generated by banks and the amount of interest paid out to lenders.",
    "partOfSpeech": "Noun",
    "whyItFits": "Net interest margin is a core profitability metric for banking institutions.",
    "optionMeta": {
      "The difference between interest income and interest paid": {
        "en": "Net profitability spread on banking interest",
        "bn": "সুদ আয় এবং প্রদত্ত সুদের মধ্যকার পার্থক্য"
      },
      "The blank space surrounding the printed text": {
        "en": "The edge or border of a page",
        "bn": "মুদ্রিত পাঠ্যের চারপাশের ফাঁকা জায়গা",
        "why": "This is the typographical meaning, not the banking metric."
      },
      "The minimum safety buffer required for trading": {
        "en": "Collateral deposit for margin trading",
        "bn": "লেনদেনের জন্য প্রয়োজনীয় ন্যূনতম নিরাপত্তার বর্ডার",
        "why": "While margin trading exists, net interest margin refers to banking spread."
      },
      "The extreme outer edge of a financial market": {
        "en": "The periphery of market activities",
        "bn": "আর্থিক বাজারের চরম বাইরের প্রান্ত",
        "why": "It does not mean a geographical or market edge."
      }
    }
  },
  {
    "id": "iba-def-0351",
    "difficulty": "medium",
    "targetWord": "qualify",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The chief economist had to qualify her endorsement of the new tax policy with several caveats,' what does 'qualify' mean?",
    "options": [
      "To possess the professional certification needed",
      "To meet the minimum educational requirements",
      "To make a statement less absolute by adding restrictions",
      "To validate a document through official notarization"
    ],
    "correctIndex": 2,
    "explanation": "To 'qualify' a statement means to limit, modify, or restrict its scope so it is not too sweeping or absolute.",
    "partOfSpeech": "Verb",
    "whyItFits": "Qualifying a statement involves adding conditions or caveats.",
    "optionMeta": {
      "To make a statement less absolute by adding restrictions": {
        "en": "To modify or limit a claim with conditions",
        "bn": "শর্ত বা সীমাবদ্ধতা যুক্ত করে বক্তব্য সীমিত করা"
      },
      "To meet the minimum educational requirements": {
        "en": "To be eligible based on credentials",
        "bn": "ন্যূনতম শিক্ষাগত যোগ্যতা অর্জন করা",
        "why": "This is eligibility, not modifying a statement."
      },
      "To possess the professional certification needed": {
        "en": "To hold a valid professional license",
        "bn": "পেশাদার সার্টিফিকেট থাকা",
        "why": "Certification is separate from narrowing an argument."
      },
      "To validate a document through official notarization": {
        "en": "To authenticate paperwork legally",
        "bn": "অফিসিয়াল নোটারাইজেশনের মাধ্যমে নথি বৈধ করা",
        "why": "Notarization does not match the semantic shift of qualifying an endorsement."
      }
    }
  },
  {
    "id": "iba-def-0352",
    "difficulty": "medium",
    "targetWord": "appraise",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'appraise'?",
    "options": [
      "Auditors will appraise all financial discrepancies discovered during the annual inspection.",
      "Management decided to appraise the entire staff about the upcoming regulatory changes tomorrow.",
      "The central bank governor tried to appraise the volatile currency market through intervention.",
      "The bank hired a certified expert to appraise the commercial property before approving the loan."
    ],
    "correctIndex": 3,
    "explanation": "'Appraise' means to assess the value or quality of something, whereas 'apprise' means to inform or notify.",
    "partOfSpeech": "Verb",
    "whyItFits": "Appraising property refers to evaluating its financial value, which is correct usage.",
    "optionMeta": {
      "The bank hired a certified expert to appraise the commercial property before approving the loan.": {
        "en": "Correct usage of evaluating property value",
        "bn": "বাণিজ্যিক সম্পত্তির মূল্য মূল্যায়ন করার সঠিক ব্যবহার"
      },
      "Management decided to appraise the entire staff about the upcoming regulatory changes tomorrow.": {
        "en": "Incorrect use; should be 'apprise' (inform)",
        "bn": "ভুল ব্যবহার; 'apprise' (অবগত করা) ব্যবহার করা উচিত ছিল",
        "why": "Informing staff requires 'apprise', not 'appraise'."
      },
      "The central bank governor tried to appraise the volatile currency market through intervention.": {
        "en": "Incorrect use of context for valuation",
        "bn": "মূল্যায়নের প্রেক্ষাপটের ভুল ব্যবহার",
        "why": "Markets are stabilized or regulated, not appraised in this manner."
      },
      "Auditors will appraise all financial discrepancies discovered during the annual inspection.": {
        "en": "Incorrect word choice for investigating errors",
        "bn": "ত্রুটি অনুসন্ধানের জন্য ভুল শব্দ চয়ন",
        "why": "Discrepancies are investigated or resolved, not appraised."
      }
    }
  },
  {
    "id": "iba-def-0353",
    "difficulty": "hard",
    "targetWord": "instrument",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence, 'The treasury issued a negotiable financial instrument to raise short-term capital,' what does 'instrument' mean?",
    "options": [
      "A formal legal or financial document",
      "A precision tool used in surgical operations",
      "A musical device played in an orchestra",
      "An electronic gauge used for factory metering"
    ],
    "correctIndex": 0,
    "explanation": "In legal and financial contexts, an 'instrument' is a formal written document that defines rights, duties, or obligations, such as bonds or notes.",
    "partOfSpeech": "Noun",
    "whyItFits": "Financial instruments are formal documents representing legal and financial agreements.",
    "optionMeta": {
      "A formal legal or financial document": {
        "en": "A written legal contract or security",
        "bn": "একটি আনুষ্ঠানিক আইনি বা আর্থিক দলিল"
      },
      "A precision tool used in surgical operations": {
        "en": "Medical equipment used by doctors",
        "bn": "অস্ত্রোপচারে ব্যবহৃত নির্ভুল যন্ত্র",
        "why": "Surgical instruments are unrelated to raising capital."
      },
      "A musical device played in an orchestra": {
        "en": "An apparatus for producing music",
        "bn": "অরকেস্ট্রায় বাজানো বাদ্যযন্ত্র",
        "why": "Musical instruments are unrelated to treasury operations."
      },
      "An electronic gauge used for factory metering": {
        "en": "Industrial measurement equipment",
        "bn": "কারখানায় ব্যবহারের ইলেকট্রনিক পরিমাপক",
        "why": "Industrial meters do not represent financial securities."
      }
    }
  },
  {
    "id": "iba-def-0354",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'militate'?",
    "options": [
      "The board hopes to militate the severe financial losses by cutting operational overhead.",
      "Weak internal controls and poor oversight militate against successful audit compliance.",
      "Economists expect the new trade pact to militate foreign investment in emerging sectors.",
      "Legal experts were asked to militate the ambiguous clauses in the corporate contract."
    ],
    "correctIndex": 1,
    "explanation": "'Militate' means to be a powerful factor against something (usually followed by 'against'), whereas 'mitigate' means to make less severe.",
    "partOfSpeech": "Verb",
    "whyItFits": "Militate against means to work strongly against or serve as a deterrent.",
    "optionMeta": {
      "Weak internal controls and poor oversight militate against successful audit compliance.": {
        "en": "Correct use of 'militate against' (work against)",
        "bn": "'Militate against' (বিরুদ্ধে কাজ করা) এর সঠিক ব্যবহার"
      },
      "The board hopes to militate the severe financial losses by cutting operational overhead.": {
        "en": "Incorrect use; should be 'mitigate' (lessen)",
        "bn": "ভুল ব্যবহার; 'mitigate' (হ্রাস করা) ব্যবহার করা উচিত ছিল",
        "why": "Reducing losses requires 'mitigate', not 'militate'."
      },
      "Economists expect the new trade pact to militate foreign investment in emerging sectors.": {
        "en": "Incorrect usage; fails to convey hindering properly",
        "bn": "ভুল ব্যবহার; সঠিকভাবে বাধা দেওয়া প্রকাশ করে না",
        "why": "Trade pacts encourage investment; if discouraging, it should be 'mitigate' or 'impede'."
      },
      "Legal experts were asked to militate the ambiguous clauses in the corporate contract.": {
        "en": "Incorrect word choice for clarifying text",
        "bn": "পাঠ্য স্পষ্ট করার জন্য ভুল শব্দ চয়ন",
        "why": "Clauses are amended or interpreted, not militated."
      }
    }
  },
  {
    "id": "iba-def-0355",
    "difficulty": "hard",
    "targetWord": "flout",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'flout'?",
    "options": [
      "Regulatory bodies must flout all questionable financial transactions before issuing final approval.",
      "The finance minister tried to flout the critics by presenting robust quarterly growth figures.",
      "Commercial banks that deliberately flout central bank reserve requirements face severe monetary penalties.",
      "The auditor decided to flout the outdated accounting guidelines in favor of modern standards."
    ],
    "correctIndex": 2,
    "explanation": "'Flout' means to openly disobey or disregard a rule or law, whereas 'flaunt' means to show off boastfully.",
    "partOfSpeech": "Verb",
    "whyItFits": "Flouting regulations means openly defying or breaking them.",
    "optionMeta": {
      "Commercial banks that deliberately flout central bank reserve requirements face severe monetary penalties.": {
        "en": "Correct use of 'flout' (openly disobey rules)",
        "bn": "নিয়ম অমান্য করার অর্থে 'flout' এর সঠিক ব্যবহার"
      },
      "The finance minister tried to flout the critics by presenting robust quarterly growth figures.": {
        "en": "Incorrect usage; should be 'confute' or 'silence'",
        "bn": "ভুল ব্যবহার; সমালোচকদের জবাব দেওয়ার ক্ষেত্রে অনুপযুক্ত",
        "why": "Critics are refuted or answered, not flouted."
      },
      "Regulatory bodies must flout all questionable financial transactions before issuing final approval.": {
        "en": "Incorrect usage; regulators investigate or vet transactions",
        "bn": "ভুল ব্যবহার; নিয়ন্ত্রকরা লেনদেন যাচাই করে",
        "why": "Transactions are scrutinized or vetted, not flouted."
      },
      "The auditor decided to flout the outdated accounting guidelines in favor of modern standards.": {
        "en": "Grammatically awkward and contextually imprecise",
        "bn": "ব্যাকরণগতভাবে অপ্রীতিকর এবং প্রসঙ্গগতভাবে ভুল",
        "why": "Guidelines are superseded or replaced, not flouted."
      }
    }
  },
  {
    "id": "iba-def-0356",
    "difficulty": "easy",
    "targetWord": "sanction",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The board of directors refused to sanction the proposed merger until further audits were completed,' what does 'sanction' mean?",
    "options": [
      "To impose a penalty or economic restriction",
      "To delay indefinitely for review",
      "To investigate thoroughly without bias",
      "To give official approval or permission"
    ],
    "correctIndex": 3,
    "explanation": "In this context, 'sanction' means to officially approve or authorize an action.",
    "partOfSpeech": "noun / verb",
    "whyItFits": "The verb sanction has dual meanings in formal prose: to penalize or to officially approve. Here, refusing permission fits the corporate approval context.",
    "optionMeta": {
      "To impose a penalty or economic restriction": {
        "en": "To penalize officially",
        "bn": "দণ্ড বা নিষেধাজ্ঞা আরোপ করা",
        "why": "Although 'sanctions' often means penalties in trade contexts, the verb here refers to granting authorization, not penalizing."
      },
      "To give official approval or permission": {
        "en": "To authorize formally",
        "bn": "প্রাতিষ্ঠানিক অনুমোদন বা সম্মতি দেওয়া"
      },
      "To investigate thoroughly without bias": {
        "en": "To examine carefully",
        "bn": "নিরপেক্ষভাবে পুঙ্খানুপুঙ্খ তদন্ত করা",
        "why": "The word 'sanction' does not mean to investigate; audits serve that separate purpose in the sentence."
      },
      "To delay indefinitely for review": {
        "en": "To postpone an action",
        "bn": "পুন মূল্যায়নের জন্য ঝুলিয়ে রাখা",
        "why": "Sanctioning implies moving forward with authorization rather than delaying or postponing."
      }
    }
  },
  {
    "id": "iba-def-0358",
    "difficulty": "easy",
    "targetWord": "discount",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'Experienced traders decided to discount the rumors of a hostile takeover as market noise,' what does 'discount' mean?",
    "options": [
      "To sell goods at a lower price",
      "To disregard or treat as unimportant",
      "To purchase notes at a reduction",
      "To calculate future cash flows"
    ],
    "correctIndex": 1,
    "explanation": "In editorial and financial commentary, 'discount' often means to dismiss or treat as insignificant.",
    "partOfSpeech": "verb",
    "whyItFits": "Traders discounting rumors means they are ignoring them because they lack credibility, matching the metaphorical definition.",
    "optionMeta": {
      "To sell goods at a lower price": {
        "en": "To offer retail markdown",
        "bn": "কম মূল্যে পণ্য বিক্রি করা",
        "why": "This is the literal retail sense, whereas the sentence uses a metaphorical sense regarding rumors."
      },
      "To disregard or treat as unimportant": {
        "en": "To dismiss or ignore",
        "bn": "গুরুত্বহীন মনে করে আমলে না নেওয়া"
      },
      "To purchase notes at a reduction": {
        "en": "To buy bills at a discount",
        "bn": "বাট্টায় বাণিজ্যিক দলিল কেনা",
        "why": "Financial discounting of notes does not align with dismissing conversational rumors."
      },
      "To calculate future cash flows": {
        "en": "To apply present value math",
        "bn": "ভবিষ্যতের নগদ প্রবাহের বর্তমান মূল্য নির্ণয়",
        "why": "Present value valuation is too specific a banking calculation for dismissing verbal market gossip."
      }
    }
  },
  {
    "id": "iba-def-0359",
    "difficulty": "easy",
    "targetWord": "tender",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The CFO decided to tender her resignation following the earnings disclosure,' what does 'tender' mean?",
    "options": [
      "To bid for a public contract",
      "To make delicate or sensitive",
      "To offer or present formally",
      "To soften through cooking"
    ],
    "correctIndex": 2,
    "explanation": "To 'tender' a resignation or document means to present or offer it formally.",
    "partOfSpeech": "verb",
    "whyItFits": "In official and legal contexts, tendering means making a formal submission of something like a resignation or payment.",
    "optionMeta": {
      "To offer or present formally": {
        "en": "To submit formally",
        "bn": "আনুষ্ঠানিকভাবে পেশ বা প্রদান করা"
      },
      "To make delicate or sensitive": {
        "en": "To render physically soft",
        "bn": "নরম বা সংবেদনশীল করে তোলা",
        "why": "This relates to the physical adjective form rather than the formal action verb of submitting documents."
      },
      "To bid for a public contract": {
        "en": "To submit an enterprise bid",
        "bn": "সরকারি কাজের জন্য দরপত্র দেওয়া",
        "why": "While related to bidding, the specific collocation 'tender her resignation' means to submit a notice."
      },
      "To soften through cooking": {
        "en": "To become tender in food prep",
        "bn": "রান্নার মাধ্যমে নরম করা",
        "why": "This culinary meaning is entirely out of place in a corporate executive resignation context."
      }
    }
  },
  {
    "id": "iba-def-0360",
    "difficulty": "medium",
    "targetWord": "yield",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The 10-year treasury bonds offer a higher yield than short-term bills,' what does 'yield' mean?",
    "options": [
      "To surrender under pressure",
      "To produce agricultural crops",
      "The physical capacity of a facility",
      "The financial return on an investment"
    ],
    "correctIndex": 3,
    "explanation": "In finance, 'yield' refers to the earnings generated on an investment over time, expressed as a percentage.",
    "partOfSpeech": "noun / verb",
    "whyItFits": "Bond yields represent the income return returned to investors, matching the financial context.",
    "optionMeta": {
      "To surrender under pressure": {
        "en": "To capitulate or give way",
        "bn": "চাপের মুখে নতি স্বীকার করা",
        "why": "This is the verbal meaning of yielding to an opponent, not the financial return of a bond."
      },
      "To produce agricultural crops": {
        "en": "To harvest natural produce",
        "bn": "কৃষি ফসল উৎপাদন করা",
        "why": "Agricultural harvest is unrelated to fixed-income securities and treasury bonds."
      },
      "The financial return on an investment": {
        "en": "Investment dividend or interest",
        "bn": "বিনিয়োগ থেকে প্রাপ্ত আর্থিক মুনাফা"
      },
      "The physical capacity of a facility": {
        "en": "Maximum structural output",
        "bn": "কারখানার উৎপাদন ক্ষমতা",
        "why": "Yield in manufacturing refers to output volume, but treasury bonds specifically deal with financial returns."
      }
    }
  },
  {
    "id": "iba-def-0364",
    "difficulty": "medium",
    "targetWord": "remit",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'Expatriate workers remit millions of dollars back to their home countries annually,' what does 'remit' mean?",
    "options": [
      "To cancel a debt or punishment",
      "To decrease in physical intensity",
      "To refer a matter to an agency",
      "To send money as payment"
    ],
    "correctIndex": 3,
    "explanation": "In financial and banking contexts, to 'remit' means to send funds, typically to a recipient in another location.",
    "partOfSpeech": "verb",
    "whyItFits": "Workers sending money across borders are making financial remittances, making 'send money as payment' correct.",
    "optionMeta": {
      "To cancel a debt or punishment": {
        "en": "To pardon or forgive a penalty",
        "bn": "শাস্তি বা ঋণ মওকুফ করা",
        "why": "Remitting a penalty means forgiving it, which contradicts the transfer of funds by expatriates."
      },
      "To send money as payment": {
        "en": "To transfer funds abroad",
        "bn": "টাকা বা অর্থ পাঠানো"
      },
      "To refer a matter to an agency": {
        "en": "To submit for jurisdiction review",
        "bn": "কোনো বিষয় সংশ্লিষ্ট কর্তৃপক্ষের কাছে পাঠানো",
        "why": "Referring a case involves jurisdiction, not the transfer of funds by workers."
      },
      "To decrease in physical intensity": {
        "en": "To abate or subside",
        "bn": "তীব্রতা হ্রাস পাওয়া",
        "why": "A fever or storm may remit (abate), but financial remittances involve sending money."
      }
    }
  },
  {
    "id": "iba-def-0365",
    "difficulty": "easy",
    "targetWord": "remit",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The investigation into the profligate spending of the department fell outside the committee's remit', what does 'remit' mean?",
    "options": [
      "The scope of responsibility or authority",
      "A sum of money sent as payment",
      "To diminish in intensity or strength",
      "A formal pardon for a criminal offense"
    ],
    "correctIndex": 0,
    "explanation": "In this context, 'remit' refers to the area of activity or specific task assigned to a person or group.",
    "partOfSpeech": "noun",
    "whyItFits": "Tests banking/administrative usage of 'remit' vs its common transaction meaning.",
    "optionMeta": {
      "A sum of money sent as payment": {
        "en": "payment transferred via mail or wire",
        "bn": "প্রেরিত অর্থ",
        "why": "This is the financial transaction meaning, but the sentence describes jurisdictional authority."
      },
      "The scope of responsibility or authority": {
        "en": "area of authority or set of tasks",
        "bn": "দায়িত্বের পরিধি"
      },
      "To diminish in intensity or strength": {
        "en": "to slacken or abate in force",
        "bn": "কমে যাওয়া বা শিথিল হওয়া",
        "why": "This is the verb form meaning 'to abate', which does not fit the noun usage in the sentence."
      },
      "A formal pardon for a criminal offense": {
        "en": "cancellation of a debt or penalty",
        "bn": "ক্ষমা বা অব্যাহতি",
        "why": "While 'remit' can mean to forgive a debt, it does not mean a legal pardon for a person here."
      }
    }
  },
  {
    "id": "iba-def-0366",
    "difficulty": "easy",
    "targetWord": "prescribe",
    "questionFormat": "confusable_words",
    "prompt": "Choose the sentence that correctly uses the word 'prescribe'.",
    "options": [
      "The law will prescribe certain types of illegal trading.",
      "The central bank may prescribe certain lending rates.",
      "Management will prescribe all bombastic office behavior.",
      "The court may prescribe the iconoclast's right to speak."
    ],
    "correctIndex": 1,
    "explanation": "To 'prescribe' is to state authoritatively that a rule or action should be carried out.",
    "partOfSpeech": "verb",
    "whyItFits": "Contrasts prescribe (to order) with proscribe (to forbid) in a regulatory setting.",
    "optionMeta": {
      "The central bank may prescribe certain lending rates.": {
        "en": "to issue a rule or direction",
        "bn": "নির্দেশ দেওয়া বা বিধান করা"
      },
      "The law will prescribe certain types of illegal trading.": {
        "en": "to forbid or prohibit an action",
        "bn": "নিষিদ্ধ করা",
        "why": "The word intended here is likely 'proscribe' as the context involves banning illegal activity."
      },
      "Management will prescribe all bombastic office behavior.": {
        "en": "to denounce or condemn",
        "bn": "বর্জন করা",
        "why": "One would proscribe (ban) bombastic behavior, not prescribe (order) it."
      },
      "The court may prescribe the iconoclast's right to speak.": {
        "en": "to outlaw or restrict a right",
        "bn": "অধিকার হরণ করা",
        "why": "Proscribe is the correct term for outlawing or limiting rights or practices."
      }
    }
  },
  {
    "id": "iba-def-0367",
    "difficulty": "easy",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The IMF extended a new credit facility to the nation to curb inflation', what does 'facility' mean?",
    "options": [
      "A physical building or manufacturing plant",
      "A natural ability to do something easily",
      "A formal arrangement for a financial loan",
      "The quality of being easily understood"
    ],
    "correctIndex": 2,
    "explanation": "In banking, a 'facility' is a formal agreement or arrangement that allows a borrower to access funds.",
    "partOfSpeech": "noun",
    "whyItFits": "Standard IBA context for 'facility' shifting from 'building' to 'financial agreement'.",
    "optionMeta": {
      "A physical building or manufacturing plant": {
        "en": "a place or equipment for a purpose",
        "bn": "স্থাপনা বা দালান",
        "why": "This is the physical meaning, whereas the sentence refers to a financial arrangement."
      },
      "A natural ability to do something easily": {
        "en": "aptitude or talent for a task",
        "bn": "নৈপুণ্য বা দক্ষতা",
        "why": "This refers to personal skill, which is irrelevant to an IMF agreement."
      },
      "A formal arrangement for a financial loan": {
        "en": "an agreement to provide funding",
        "bn": "ঋণ সুবিধা বা ব্যবস্থা"
      },
      "The quality of being easily understood": {
        "en": "simplicity or lack of complexity",
        "bn": "সহজবোধ্যতা",
        "why": "This refers to 'facile' or clarity, not a structured credit arrangement."
      }
    }
  },
  {
    "id": "iba-def-0368",
    "difficulty": "easy",
    "targetWord": "note",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The central bank issued a new 100-taka note with advanced security features', what does 'note' mean?",
    "options": [
      "A short written message or record",
      "A formal diplomatic communication",
      "A particular quality in a person's voice",
      "A piece of paper money; a banknote"
    ],
    "correctIndex": 3,
    "explanation": "In a banking context, a 'note' is a piece of paper money or currency issued by a government authority.",
    "partOfSpeech": "noun",
    "whyItFits": "Basic polysemous term used in currency contexts for AD exams.",
    "optionMeta": {
      "A short written message or record": {
        "en": "a brief written documentation",
        "bn": "সংক্ষিপ্ত লিপি",
        "why": "This refers to a memorandum or letter, not physical currency issued by a bank."
      },
      "A piece of paper money; a banknote": {
        "en": "currency or legal tender",
        "bn": "ব্যাংকনোট বা মুদ্রা"
      },
      "A particular quality in a person's voice": {
        "en": "a tone or sound of a specific pitch",
        "bn": "সুর বা কণ্ঠস্বর",
        "why": "This refers to music or linguistics, not the physical output of a central bank."
      },
      "A formal diplomatic communication": {
        "en": "official correspondence between nations",
        "bn": "কূটনৈতিক পত্র",
        "why": "This refers to a 'diplomatic note', which is not what '100-taka' describes here."
      }
    }
  },
  {
    "id": "iba-def-0369",
    "difficulty": "medium",
    "targetWord": "disinterested",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'disinterested' according to formal editorial standards?",
    "options": [
      "The judge gave a disinterested ruling on the case.",
      "The students were disinterested in the arcane lecture.",
      "He was disinterested in leisure and only wanted to work.",
      "An iconoclast is usually disinterested in following rules."
    ],
    "correctIndex": 0,
    "explanation": "In formal usage, 'disinterested' means impartial or unbiased, while 'uninterested' means lack of interest.",
    "partOfSpeech": "adjective",
    "whyItFits": "Common IBA/AD trap involving disinterested vs uninterested.",
    "optionMeta": {
      "The judge gave a disinterested ruling on the case.": {
        "en": "unbiased or free from self-interest",
        "bn": "নিরপেক্ষ বা স্বার্থহীন"
      },
      "The students were disinterested in the arcane lecture.": {
        "en": "having no interest or bored",
        "bn": "আগ্রহহীন",
        "why": "Formal usage requires 'uninterested' here because it implies lack of attention/boredom."
      },
      "He was disinterested in leisure and only wanted to work.": {
        "en": "bored by free time",
        "bn": "মনোযোগহীন",
        "why": "This describes a preference or lack of desire, making 'uninterested' the correct choice."
      },
      "An iconoclast is usually disinterested in following rules.": {
        "en": "not caring about rules",
        "bn": "উদাসীন",
        "why": "Lack of care or desire for something should be expressed using 'uninterested'."
      }
    }
  },
  {
    "id": "iba-def-0370",
    "difficulty": "medium",
    "targetWord": "instrument",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'A promissory note is a negotiable financial instrument that guarantees payment', what does 'instrument' mean?",
    "options": [
      "A tool used for delicate medical procedures",
      "A formal legal document or contract",
      "A device used for producing musical sounds",
      "A person used by another to achieve an aim"
    ],
    "correctIndex": 1,
    "explanation": "In law and finance, an 'instrument' is a formal legal document such as a contract, deed, or bond.",
    "partOfSpeech": "noun",
    "whyItFits": "Tests high-yield banking vocabulary regarding financial documentation.",
    "optionMeta": {
      "A tool used for delicate medical procedures": {
        "en": "a mechanical implement or utensil",
        "bn": "যন্ত্রপাতি",
        "why": "This is the scientific/manual meaning, which is incorrect in a financial context."
      },
      "A formal legal document or contract": {
        "en": "a written legal document",
        "bn": "আইনি দলিল"
      },
      "A device used for producing musical sounds": {
        "en": "musical equipment like a piano",
        "bn": "বাদ্যযন্ত্র",
        "why": "This refers to music, while the sentence explicitly discusses promissory notes."
      },
      "A person used by another to achieve an aim": {
        "en": "someone used as a pawn or means",
        "bn": "হাতিয়ার হিসেবে ব্যবহৃত ব্যক্তি",
        "why": "This is a figurative social meaning, not the technical financial meaning required."
      }
    }
  },
  {
    "id": "iba-def-0371",
    "difficulty": "medium",
    "targetWord": "provision",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The bank must make a provision for bad debts that may not be recovered', what does 'provision' mean?",
    "options": [
      "The act of supplying something for use",
      "A clause in a legal document or contract",
      "An amount of money set aside for future liability",
      "Preparations made in advance for a journey"
    ],
    "correctIndex": 2,
    "explanation": "In accounting, a 'provision' is an amount set aside from profits for a specific known liability or potential loss.",
    "partOfSpeech": "noun",
    "whyItFits": "Differentiates between a 'legal clause' and a 'financial reserve' in banking.",
    "optionMeta": {
      "The act of supplying something for use": {
        "en": "providing or distributing goods",
        "bn": "সরবরাহ",
        "why": "This is the general noun form of 'provide', not the specific accounting term used here."
      },
      "A clause in a legal document or contract": {
        "en": "a specific requirement in a law",
        "bn": "বিধান বা উপধারা",
        "why": "While 'provision' can mean a clause, in the context of 'bad debts', it refers to a reserve fund."
      },
      "An amount of money set aside for future liability": {
        "en": "financial reserve for estimated losses",
        "bn": "সঞ্চিতি বা আগাম ব্যবস্থা"
      },
      "Preparations made in advance for a journey": {
        "en": "supplies or arrangements for travel",
        "bn": "আগাম প্রস্তুতি",
        "why": "This is a literal/general meaning, whereas the context is strictly financial/banking."
      }
    }
  },
  {
    "id": "iba-def-0372",
    "difficulty": "medium",
    "targetWord": "apprise",
    "questionFormat": "confusable_words",
    "prompt": "Choose the sentence that correctly uses the word 'apprise'.",
    "options": [
      "The board will apprise the value of the assets.",
      "An expert was called to apprise the rare painting.",
      "We need to apprise the effectiveness of the plan.",
      "Please apprise the manager of the latest results."
    ],
    "correctIndex": 3,
    "explanation": "To 'apprise' is to inform or notify someone, while 'appraise' is to assess the value or quality.",
    "partOfSpeech": "verb",
    "whyItFits": "Classic confusion pair for AD recruitment testing reporting vs valuation.",
    "optionMeta": {
      "The board will apprise the value of the assets.": {
        "en": "to evaluate or estimate worth",
        "bn": "মূল্যায়ন করা",
        "why": "The correct word here is 'appraise' because the context involves determining value."
      },
      "Please apprise the manager of the latest results.": {
        "en": "to inform or notify someone",
        "bn": "অবহিত করা"
      },
      "We need to apprise the effectiveness of the plan.": {
        "en": "to judge the quality of something",
        "bn": "নিরূপণ করা",
        "why": "One 'appraises' (evaluates) effectiveness; 'apprise' requires an object (the person being informed)."
      },
      "An expert was called to apprise the rare painting.": {
        "en": "to set a price on an object",
        "bn": "দাম নির্ধারণ করা",
        "why": "The sentence involves valuation, so 'appraise' should be used instead of 'apprise'."
      }
    }
  },
  {
    "id": "iba-def-0373",
    "difficulty": "medium",
    "targetWord": "hedge",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'Investors often use gold to hedge against the risk of currency devaluation', what does 'hedge' mean?",
    "options": [
      "To protect oneself against a potential loss",
      "To avoid making a clear or direct statement",
      "To surround a garden with a row of bushes",
      "To limit or restrict something's growth"
    ],
    "correctIndex": 0,
    "explanation": "In finance, to 'hedge' is to make an investment to reduce the risk of adverse price movements in an asset.",
    "partOfSpeech": "verb",
    "whyItFits": "Relates to risk management, a core theme in AD and MBA exams.",
    "optionMeta": {
      "To surround a garden with a row of bushes": {
        "en": "to enclose with a shrubbery fence",
        "bn": "বেড়া দেওয়া",
        "why": "This is the literal gardening meaning, not the figurative financial meaning."
      },
      "To avoid making a clear or direct statement": {
        "en": "to be evasive or roundabout",
        "bn": "এড়িয়ে যাওয়া",
        "why": "This is the verbal/rhetorical meaning of hedge, but the context is investment risk."
      },
      "To protect oneself against a potential loss": {
        "en": "to offset or minimize financial risk",
        "bn": "ঝুঁকি কমানো বা সুরক্ষা করা"
      },
      "To limit or restrict something's growth": {
        "en": "to hem in or confine",
        "bn": "সীমাবদ্ধ করা",
        "why": "Hedge involves protection and balancing, not necessarily the restriction of growth."
      }
    }
  },
  {
    "id": "iba-def-0374",
    "difficulty": "hard",
    "targetWord": "qualify",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The analyst had to qualify her optimistic forecast because of the inordinate debt levels', what does 'qualify' mean?",
    "options": [
      "To meet the required criteria for a position",
      "To make a statement less absolute or extreme",
      "To achieve a certain rank in a competition",
      "To provide someone with a specific skill set"
    ],
    "correctIndex": 1,
    "explanation": "In an editorial or analytical context, 'qualify' means to add reservations or conditions to a statement.",
    "partOfSpeech": "verb",
    "whyItFits": "Advanced polysemy frequently tested in IBA BBA/MBA exams.",
    "optionMeta": {
      "To meet the required criteria for a position": {
        "en": "to be eligible or fit for a role",
        "bn": "যোগ্যতা অর্জন করা",
        "why": "This is the most common meaning, but 'qualify a forecast' means modifying a statement."
      },
      "To make a statement less absolute or extreme": {
        "en": "to add a limitation or reservation",
        "bn": "সীমিত করা বা শর্তযুক্ত করা"
      },
      "To achieve a certain rank in a competition": {
        "en": "to advance to the next stage",
        "bn": "পরবর্তী ধাপে যাওয়া",
        "why": "This is an athletic context, whereas the prompt is about economic forecasting."
      },
      "To provide someone with a specific skill set": {
        "en": "to train or certify someone",
        "bn": "দক্ষ করে তোলা",
        "why": "One qualifies oneself or others for tasks; statements are qualified to show nuance."
      }
    }
  },
  {
    "id": "iba-def-0375",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'militate' according to formal English standards?",
    "options": [
      "We must militate the effects of the profligate spending.",
      "The central bank will militate the new economic policy.",
      "The lack of a quorum will militate against the proposal.",
      "The sage decided to militate his followers into action."
    ],
    "correctIndex": 2,
    "explanation": "'Militate' means to be a powerful factor in preventing something (usually followed by 'against'). It is often confused with 'mitigate'.",
    "partOfSpeech": "verb",
    "whyItFits": "Distinguishes militate (to argue/work against) from mitigate (to soften/lessen).",
    "optionMeta": {
      "The lack of a quorum will militate against the proposal.": {
        "en": "to have a powerful effect or weight against",
        "bn": "বিপক্ষে যাওয়া"
      },
      "The central bank will militate the new economic policy.": {
        "en": "to enforce or implement a policy",
        "bn": "কার্যকর করা",
        "why": "'Militate' is an intransitive verb used with 'against', not a transitive verb for implementing."
      },
      "We must militate the effects of the profligate spending.": {
        "en": "to make less severe or serious",
        "bn": "হ্রাস করা",
        "why": "The word intended here is 'mitigate', which means to lessen or soften the impact."
      },
      "The sage decided to militate his followers into action.": {
        "en": "to organize into a military group",
        "bn": "সংগঠিত করা",
        "why": "This is a confusion with 'militarize' or 'mobilize'; militate refers to factors, not people."
      }
    }
  },
  {
    "id": "iba-def-0376",
    "difficulty": "hard",
    "targetWord": "temper",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The committee advised the governor to temper his candor with a degree of restraint', what does 'temper' mean?",
    "options": [
      "A sudden outburst of anger or frustration",
      "To improve the hardness and elasticity of steel",
      "To bring something to a desired consistency",
      "To serve as a neutralizing or softening agent"
    ],
    "correctIndex": 3,
    "explanation": "To 'temper' something means to make it less extreme or to moderate it by adding something else.",
    "partOfSpeech": "verb",
    "whyItFits": "Nuanced editorial meaning of 'temper' as moderation vs emotional state.",
    "optionMeta": {
      "A sudden outburst of anger or frustration": {
        "en": "a state of mind or rage",
        "bn": "মেজাজ",
        "why": "This is the noun form, whereas the sentence uses 'temper' as a verb meaning to moderate."
      },
      "To improve the hardness and elasticity of steel": {
        "en": "to heat and cool metal for strength",
        "bn": "ধাতু শোধন করা",
        "why": "This is the technical metallurgical meaning, not the figurative behavioral meaning used here."
      },
      "To serve as a neutralizing or softening agent": {
        "en": "to moderate or balance something",
        "bn": "সংযত করা বা প্রশমিত করা"
      },
      "To bring something to a desired consistency": {
        "en": "to tune or adjust a physical substance",
        "bn": "সামঞ্জস্য করা",
        "why": "While similar, this refers to physical mixtures rather than moderating abstract qualities like candor."
      }
    }
  },
  {
    "id": "iba-def-0377",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'militate' according to formal English grammar and standard dictionary definitions?",
    "options": [
      "Widespread institutional corruption will militate against any meaningful economic reform.",
      "The newly appointed governor promised to militate the suffering of flood-affected citizens.",
      "The board decided to militate all the redundant operational departments immediately.",
      "Activists gathered outside parliament to militate for stricter environmental protection laws."
    ],
    "correctIndex": 0,
    "explanation": "'Militate' is an intransitive verb meaning to have a great influence, typically a negative one, in preventing something; it is almost always followed by 'against' and must not be confused with 'mitigate'.",
    "partOfSpeech": "verb",
    "whyItFits": "Option A correctly uses 'militate against' to show how corruption works against economic reform.",
    "optionMeta": {
      "Widespread institutional corruption will militate against any meaningful economic reform.": {
        "en": "Correct use of militate meaning to work against",
        "bn": "মিলিটেট শব্দের সঠিক ব্যবহার যা প্রতিকূলে কাজ করা বোঝায়"
      },
      "The newly appointed governor promised to militate the suffering of flood-affected citizens.": {
        "en": "Incorrect usage confusing militate with mitigate",
        "bn": "মিলিটেট শব্দটিকে মিটিগেট (উপশম করা) এর সাথে ভুলভাবে ব্যবহার করা হয়েছে",
        "why": "Militate means to work against, whereas the context requires mitigate (to alleviate suffering)."
      },
      "The board decided to militate all the redundant operational departments immediately.": {
        "en": "Incorrect usage treating militate as a transitive verb meaning to eliminate",
        "bn": "মিলিটেট শব্দটিকে কর্মযুক্ত ক্রিয়াপদ হিসেবে ভুল ব্যবহার করা হয়েছে",
        "why": "Militate is intransitive and cannot take a direct object like departments."
      },
      "Activists gathered outside parliament to militate for stricter environmental protection laws.": {
        "en": "Incorrect preposition usage with militate",
        "bn": "মিলিটেট শব্দের সাথে ভুল প্রিপোজিশন ব্যবহার করা হয়েছে",
        "why": "Militate is paired with 'against', not 'for' (militate for is a misuse)."
      }
    }
  },
  {
    "id": "iba-def-0378",
    "difficulty": "hard",
    "targetWord": "apprise",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'apprise' according to formal professional standards?",
    "options": [
      "Independent experts were hired to apprise the market value of the commercial real estate portfolio.",
      "The managing director asked his assistant to apprise the board of directors regarding the merger delay.",
      "The central bank intends to apprise all interest rates by fifty basis points next quarter.",
      "Strict regulatory guidelines apprise financial institutions from engaging in high-risk derivative trading."
    ],
    "correctIndex": 1,
    "explanation": "'Apprise' is a transitive verb meaning to inform or notify someone. It is frequently confused with 'appraise' (to assess value) or 'uprise'.",
    "partOfSpeech": "verb",
    "whyItFits": "Option B correctly uses 'apprise' to mean notifying or briefing the board of directors.",
    "optionMeta": {
      "Independent experts were hired to apprise the market value of the commercial real estate portfolio.": {
        "en": "Incorrect usage confusing apprise with appraise",
        "bn": "অ্যাপরাইজ (মূল্যায়ন করা) এর পরিবর্তে ভুলভাবে অ্যাপরাইজ ব্যবহার করা হয়েছে",
        "why": "Determining market value requires 'appraise', not 'apprise' (to inform)."
      },
      "The managing director asked his assistant to apprise the board of directors regarding the merger delay.": {
        "en": "Correct usage of apprise meaning to inform or notify",
        "bn": "অ্যাপরাইজ শব্দের সঠিক ব্যবহার যা অবহিত করা বোঝায়"
      },
      "The central bank intends to apprise all interest rates by fifty basis points next quarter.": {
        "en": "Incorrect usage confusing apprise with raise or adjust",
        "bn": "সুদের হার বাড়ানোর অর্থে অ্যাপরাইজের ভুল প্রয়োগ",
        "why": "Rates are raised or adjusted, not apprised."
      },
      "Strict regulatory guidelines apprise financial institutions from engaging in high-risk derivative trading.": {
        "en": "Incorrect usage confusing apprise with prohibit or prevent",
        "bn": "নিষেধ করার অর্থে অ্যাপরাইজের ভুল প্রয়োগ",
        "why": "Regulations prohibit or prevent, they do not apprise (inform) institutions from trading."
      }
    }
  },
  {
    "id": "iba-def-0379",
    "difficulty": "hard",
    "targetWord": "disinterested",
    "questionFormat": "confusable_words",
    "prompt": "Which sentence correctly uses the word 'disinterested' according to strict grammatical conventions?",
    "options": [
      "The bored students appeared completely disinterested during the lengthy macroeconomics lecture.",
      "Because of poor management, employees have become wholly disinterested in company performance goals.",
      "The arbitration panel must remain strictly disinterested to ensure a fair settlement between the disputing banks.",
      "Investors grew increasingly disinterested in the tech stock after consecutive quarterly losses."
    ],
    "correctIndex": 2,
    "explanation": "'Disinterested' means impartial, unbiased, or having no personal stake in a matter. It is frequently misused to mean 'uninterested' (lacking interest or bored).",
    "partOfSpeech": "adjective",
    "whyItFits": "Option B correctly uses 'disinterested' to denote neutrality and lack of bias in an arbitration panel.",
    "optionMeta": {
      "The bored students appeared completely disinterested during the lengthy macroeconomics lecture.": {
        "en": "Incorrect usage confusing disinterested with uninterested",
        "bn": "অনাগ্রহী বোঝাতে ভুলভাবে ডিসইন্টারেস্টেড ব্যবহার করা হয়েছে",
        "why": "Students who are bored are 'uninterested', not 'disinterested' (impartial)."
      },
      "The arbitration panel must remain strictly disinterested to ensure a fair settlement between the disputing banks.": {
        "en": "Correct usage of disinterested meaning impartial and unbiased",
        "bn": "নিরপেক্ষ বা পক্ষপাতহীন বোঝাতে ডিসইন্টারেস্টেড শব্দের সঠিক ব্যবহার"
      },
      "Because of poor management, employees have become wholly disinterested in company performance goals.": {
        "en": "Incorrect usage confusing disinterested with indifferent or uninterested",
        "bn": "কর্মচারীদের অনীহা প্রকাশে ভুল শব্দ চয়ন",
        "why": "Employees lacking enthusiasm should be described as 'uninterested'."
      },
      "Investors grew increasingly disinterested in the tech stock after consecutive quarterly losses.": {
        "en": "Incorrect usage confusing disinterested with apathetic",
        "bn": "বিনিয়োগকারীদের অনাগ্রহ বোঝাতে ভুল প্রয়োগ",
        "why": "Investors losing interest are 'uninterested' or apathetic, not necessarily impartial."
      }
    }
  },
  {
    "id": "iba-def-0380",
    "difficulty": "easy",
    "targetWord": "render",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The severe liquidity crunch forced the central bank to render emergency assistance to the commercial lender', what does 'render' mean?",
    "options": [
      "To translate from one tongue",
      "To copy accurately onto paper",
      "To express opinions in public",
      "To provide or cause to become"
    ],
    "correctIndex": 3,
    "explanation": "In financial and formal prose, 'render' means to provide, furnish, or cause to become (e.g., render assistance or render invalid).",
    "partOfSpeech": "verb",
    "whyItFits": "The context refers to supplying financial aid during a liquidity crisis.",
    "optionMeta": {
      "To provide or cause to become": {
        "en": "To furnish, supply, or cause to be in a certain condition",
        "bn": "সরবরাহ করা বা কোনো অবস্থায় উপনীত করা"
      },
      "To copy accurately onto paper": {
        "en": "To reproduce a visual image or text precisely",
        "bn": "কাগজে নির্ভুলভাবে নকল বা অঙ্কন করা",
        "why": "This refers to artistic reproduction rather than supplying institutional aid or assistance."
      },
      "To express opinions in public": {
        "en": "To deliver a formal judgment or declaration",
        "bn": "সর্বসমক্ষে মতামত বা রায় প্রকাশ করা",
        "why": "Although a verdict can be rendered, the context specifically involves extending financial assistance."
      },
      "To translate from one tongue": {
        "en": "To convert text from one language into another",
        "bn": "এক ভাষা থেকে অন্য ভাষায় অনুবাদ করা",
        "why": "Textual translation does not fit the banking scenario of emergency financial support."
      }
    }
  },
  {
    "id": "iba-def-0381",
    "difficulty": "easy",
    "targetWord": "garner",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The newly introduced savings scheme managed to garner significant deposits from retail investors', what does 'garner' mean?",
    "options": [
      "To gather or collect",
      "To scatter widely abroad",
      "To destroy completely",
      "To inspect thoroughly"
    ],
    "correctIndex": 0,
    "explanation": "In this banking context, 'garner' means to gather, collect, or acquire deposits or support over time.",
    "partOfSpeech": "verb",
    "whyItFits": "The sentence describes the accumulation of retail investments.",
    "optionMeta": {
      "To gather or collect": {
        "en": "To accumulate or store up something valuable",
        "bn": "সংগ্রহ করা বা জমা করা"
      },
      "To scatter widely abroad": {
        "en": "To disperse items in various directions",
        "bn": "চারদিকে ছড়িয়ে দেওয়া",
        "why": "This is an antonymous action; garnering implies accumulation rather than dispersal."
      },
      "To destroy completely": {
        "en": "To demolish or ruin beyond recognition",
        "bn": "সম্পূর্ণরূপে ধ্বংস করা",
        "why": "Financial schemes aim to attract funds, not destroy or ruin them."
      },
      "To inspect thoroughly": {
        "en": "To examine closely for flaws or compliance",
        "bn": "পুঙ্খানুপুঙ্খভাবে পরীক্ষা করা",
        "why": "Gathering deposits is an act of collection, not an audit or inspection."
      }
    }
  },
  {
    "id": "iba-def-0382",
    "difficulty": "easy",
    "targetWord": "conclude",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The two corporations agreed to conclude the merger negotiations by the end of the fiscal quarter', what does 'conclude' mean?",
    "options": [
      "To begin a brand new project",
      "To bring something to an end",
      "To delay indefinitely",
      "To dispute openly"
    ],
    "correctIndex": 1,
    "explanation": "In business and legal contexts, 'conclude' means to bring an activity, meeting, or negotiation to a formal close.",
    "partOfSpeech": "verb",
    "whyItFits": "The parties are finishing their merger talks by a set deadline.",
    "optionMeta": {
      "To bring something to an end": {
        "en": "To finish or terminate an ongoing process",
        "bn": "কোনো কিছু সমাপ্ত করা"
      },
      "To begin a brand new project": {
        "en": "To initiate or launch a fresh undertaking",
        "bn": "একটি নতুন প্রকল্প শুরু করা",
        "why": "This represents the exact opposite phase of finishing or ending negotiations."
      },
      "To delay indefinitely": {
        "en": "To postpone an action to an unknown future date",
        "bn": "বহাল রাখা বা স্থগিত করা\"",
        "why": "Concluding implies finalization, not postponement or stalling."
      },
      "To dispute openly": {
        "en": "To argue aggressively about terms",
        "bn": "খোলাখুলিভাবে বিতর্ক বা বিরোধ করা",
        "why": "Negotiations may involve dispute, but concluding refers specifically to their termination."
      }
    }
  },
  {
    "id": "iba-def-0383",
    "difficulty": "easy",
    "targetWord": "affluent",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'Private banks are aggressively targeting affluent clients for their wealth management services', what does 'affluent' mean?",
    "options": [
      "Physically exhausted",
      "Extremely poor",
      "Rich and wealthy",
      "Deeply suspicious"
    ],
    "correctIndex": 2,
    "explanation": "In commercial banking, 'affluent' describes individuals or households possessing substantial wealth and financial assets.",
    "partOfSpeech": "adjective",
    "whyItFits": "Wealth management services cater primarily to high-net-worth, well-to-do customers.",
    "optionMeta": {
      "Rich and wealthy": {
        "en": "Having an abundance of money or valuable assets",
        "bn": "ধনী ও সচ্ছল"
      },
      "Extremely poor": {
        "en": "Lacking sufficient money for basic needs",
        "bn": "অত্যন্ত দরিদ্র",
        "why": "Wealth management divisions do not target indigent or low-income populations."
      },
      "Physically exhausted": {
        "en": "Drained of energy through exertion",
        "bn": "শারীরিকভাবে ক্লান্ত",
        "why": "Physical fatigue has no relevance to banking client tier classifications."
      },
      "Deeply suspicious": {
        "en": "Prone to distrusting others",
        "bn": "অত্যন্ত সন্দেহপ্রবণ",
        "why": "This describes a psychological temperament rather than financial standing."
      }
    }
  },
  {
    "id": "iba-def-0385",
    "difficulty": "medium",
    "targetWord": "execute",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The brokerage firm was authorized to execute the trade orders immediately upon market opening', what does 'execute' mean?",
    "options": [
      "To carry out or put into effect",
      "To put a condemned criminal to death",
      "To design architectural blueprints",
      "To abandon a contractual obligation"
    ],
    "correctIndex": 0,
    "explanation": "In financial markets, to 'execute' an order means to successfully complete, fulfill, or carry out a buy or sell transaction.",
    "partOfSpeech": "verb",
    "whyItFits": "The brokerage is instructed to perform the stock trades as soon as trading begins.",
    "optionMeta": {
      "To carry out or put into effect": {
        "en": "To perform an action or complete a transaction",
        "bn": "কার্যকর করা বা সম্পন্ন করা"
      },
      "To put a condemned criminal to death": {
        "en": "To administer capital punishment legally",
        "bn": "মৃত্যুদণ্ড কার্যকর করা",
        "why": "This lethal penal definition is completely out of place in financial trading contexts."
      },
      "To design architectural blueprints": {
        "en": "To draft structural building plans",
        "bn": "স্থাপত্যের নকশা তৈরি করা",
        "why": "Execution in finance refers to order fulfillment, not drafting structural maps."
      },
      "To abandon a contractual obligation": {
        "en": "To break or walk away from an agreement",
        "bn": "চুক্তিনামা পরিত্যাগ করা",
        "why": "Executing an order means fulfilling it, whereas abandoning it means the exact reverse."
      }
    }
  },
  {
    "id": "iba-def-0386",
    "difficulty": "medium",
    "targetWord": "temper",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The central bank decided to temper its aggressive monetary tightening to support slowing growth', what does 'temper' mean?",
    "options": [
      "To harden steel through heating and cooling",
      "To moderate or soften by adding a counteragent",
      "To fly into an uncontrollable rage",
      "To mix ingredients for baking pastry"
    ],
    "correctIndex": 1,
    "explanation": "In policy discourse, 'temper' means to moderate, soften, or tone down an extreme stance or policy measure.",
    "partOfSpeech": "verb",
    "whyItFits": "The central bank is easing its strict tightening stance to protect economic growth.",
    "optionMeta": {
      "To moderate or soften by adding a counteragent": {
        "en": "To lessen the intensity of something harsh",
        "bn": "কঠোরতা কমানো বা ভারসাম্য আনা"
      },
      "To harden steel through heating and cooling": {
        "en": "To treat metal metallurgically for strength",
        "bn": "তাপ ও শীতলীকরণের মাধ্যমে ধাতু শক্ত করা",
        "why": "Although metallurgical tempering exists, monetary policy uses the figurative meaning of moderation."
      },
      "To fly into an uncontrollable rage": {
        "en": "To lose emotional control and become furious",
        "bn": "অনিয়ন্ত্রিত ক্রোধ প্রকাশ করা",
        "why": "Institutions do not 'temper' in the sense of throwing temper tantrums."
      },
      "To mix ingredients for baking pastry": {
        "en": "To blend culinary components carefully",
        "bn": "খাদ্য উপাদান মিশ্রিত করা",
        "why": "Baking preparation bears no connection to monetary policy adjustments."
      }
    }
  },
  {
    "id": "iba-def-0388",
    "difficulty": "medium",
    "targetWord": "facility",
    "questionFormat": "polysemous_context",
    "prompt": "As used in the sentence: 'The multinational corporation secured a multi-million-dollar credit facility from a syndicate of banks', what does 'facility' mean?",
    "options": [
      "A courteous and polite manner of speaking",
      "A physical building used for manufacturing goods",
      "An innate natural aptitude for learning languages",
      "An arrangement allowing a borrower to draw funds"
    ],
    "correctIndex": 3,
    "explanation": "In finance, a 'facility' is a banking arrangement or financial tool that provides a borrower with pre-approved access to credit.",
    "partOfSpeech": "noun",
    "whyItFits": "The company obtained a credit line/loan arrangement from banking partners.",
    "optionMeta": {
      "An arrangement allowing a borrower to draw funds": {
        "en": "A formalized line of credit or financial accommodation",
        "bn": "ঋণ সুবিধা বা আর্থিক বন্দোবস্ত"
      },
      "A physical building used for manufacturing goods": {
        "en": "An industrial plant or factory structure",
        "bn": "উৎপাদন কারখানা বা ভৌত অবকাঠামো",
        "why": "Although facility means a building elsewhere, here it denotes a financial credit line."
      },
      "An innate natural aptitude for learning languages": {
        "en": "A talent for doing something with ease",
        "bn": "সহজে কোনো কাজ করার নৈপুণ্য বা প্রতিভা",
        "why": "Talent or ease of execution does not match a corporate commercial borrowing arrangement."
      },
      "A courteous and polite manner of speaking": {
        "en": "Affability and ease in interpersonal discourse",
        "bn": "বিনয়ী ও মধুর বাচনভঙ্গি",
        "why": "Interpersonal courtesy is unrelated to corporate syndicated credit arrangements."
      }
    }
  },
  {
    "id": "iba-def-0389",
    "difficulty": "hard",
    "targetWord": "militate",
    "questionFormat": "confusable_words",
    "prompt": "Which of the following sentences correctly uses the word 'militate' according to formal academic and banking prose standards?",
    "options": [
      "High inflation and weak corporate governance militate against foreign direct investment.",
      "The board decided to militate the company's financial policy before the annual audit.",
      "Several militant trade unions threatened to militate outside the central bank headquarters.",
      "Auditors were hired to militate the missing funds from the overseas subsidiary accounts."
    ],
    "correctIndex": 0,
    "explanation": "'Militate' (always followed by 'against') means to have a strong force or influence in preventing or making something less likely. It is frequently confused with 'mitigate' (to lessen severity).",
    "partOfSpeech": "verb",
    "whyItFits": "Option A correctly uses 'militate against' to show how inflation and bad governance deter foreign investment.",
    "optionMeta": {
      "High inflation and weak corporate governance militate against foreign direct investment.": {
        "en": "To act as a powerful deterrent or opposing factor",
        "bn": "প্রতিকূলভাবে কাজ করা বা বাধা সৃষ্টি করা"
      },
      "The board decided to militate the company's financial policy before the annual audit.": {
        "en": "Incorrect transitive usage confusing militate with modify or mitigate",
        "bn": "ভুল প্রয়োগ যা 'mitigate' বা 'modify'-এর সাথে তালগোল পাকিয়ে ফেলে",
        "why": "'Militate' cannot take a direct object like a financial policy; it is intransitive and takes 'against'."
      },
      "Several militant trade unions threatened to militate outside the central bank headquarters.": {
        "en": "Confusing the verb militate with political protest actions",
        "bn": "আন্দোলন বা বিক্ষোভ করার অর্থে ভুল ব্যবহার",
        "why": "'Militate' means to exert a logical deterrent force, not to physically protest in the streets."
      },
      "Auditors were hired to militate the missing funds from the overseas subsidiary accounts.": {
        "en": "Confusing militate with investigate or recover",
        "bn": "তদন্ত বা উদ্ধারের অর্থে ভুল ব্যবহার",
        "why": "Auditors investigate or audit funds; they do not 'militate' funds."
      }
    }
  },
  {
    "id": "iba-def-0390",
    "difficulty": "hard",
    "targetWord": "apprise",
    "questionFormat": "confusable_words",
    "prompt": "Which of the following sentences correctly uses the word 'apprise' according to standard business and legal communication rules?",
    "options": [
      "Independent experts were appointed to apprise the market value of the distressed commercial real estate.",
      "The compliance officer must apprise the board of directors immediately regarding any suspicious transactions.",
      "The central bank intends to apprise the penalty for non-compliant commercial lenders next month.",
      "It is necessary to apprise the damaged machinery before filing an insurance claim."
    ],
    "correctIndex": 1,
    "explanation": "'Apprise' means to inform, notify, or give notice to someone. It is frequently confused with 'appraise', which means to assess value or quality.",
    "partOfSpeech": "verb",
    "whyItFits": "Option A correctly uses 'apprise' to mean notifying or informing the board about suspicious transactions.",
    "optionMeta": {
      "The compliance officer must apprise the board of directors immediately regarding any suspicious transactions.": {
        "en": "To inform or notify someone formally",
        "bn": "কাউকে আনুষ্ঠানিকভাবে অবহিত করা"
      },
      "Independent experts were appointed to apprise the market value of the distressed commercial real estate.": {
        "en": "Incorrect usage confusing apprise with appraise (to evaluate value)",
        "bn": "মূল্যায়ন করার অর্থে 'apprise'-এর জায়গায় ভুলভাবে ব্যবহৃত",
        "why": "Assessing market value requires 'appraise', not 'apprise' (which means to inform)."
      },
      "The central bank intends to apprise the penalty for non-compliant commercial lenders next month.": {
        "en": "Incorrect usage confusing apprise with impose or apply",
        "bn": "জরিমানা আরোপ করার অর্থে ভুল ব্যবহার",
        "why": "Penalties are imposed or levied, not 'apprised'."
      },
      "It is necessary to apprise the damaged machinery before filing an insurance claim.": {
        "en": "Incorrect usage confusing apprise with assess or inspect",
        "bn": "ক্ষতি মূল্যায়ন করার অর্থে ভুল ব্যবহার",
        "why": "Inspecting or assessing machinery damage requires 'appraise' or 'inspect'."
      }
    }
  }
];
