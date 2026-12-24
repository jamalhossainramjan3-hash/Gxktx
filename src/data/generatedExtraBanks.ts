import type { CuratedMCQItem } from './enrichmentData';

// Gemini-generated extra exam MCQs across collocations, analogies, spelling, and one-word substitution.
export const GENERATED_EXTRA_PREPOSITIONS: CuratedMCQItem[] = [
  {
    "id": "gextra-prep-1",
    "difficulty": "medium",
    "targetWord": "conducive",
    "prompt": "A quiet environment is highly _____ to effective studying and concentration.",
    "options": [
      "for",
      "to",
      "towards",
      "with"
    ],
    "correctIndex": 1,
    "explanation": "The adjective 'conducive' is invariably followed by the preposition 'to' to indicate something that contributes or leads to a specific outcome.",
    "partOfSpeech": "adjective",
    "whyItFits": "Conducive to means making a certain situation or outcome likely or possible, fitting the contextual requirement.",
    "optionMeta": {
      "for": {
        "en": "intended to be given to or used for",
        "bn": "জন্য",
        "why": "'For' is incorrect because 'conducive' strictly pairs with 'to'."
      },
      "to": {
        "en": "in the direction of; used with conducive",
        "bn": "প্রতি বা দিকে"
      },
      "towards": {
        "en": "in the direction of",
        "bn": "এর দিকে",
        "why": "'Towards' implies spatial direction, whereas 'conducive' requires the fixed preposition 'to'."
      },
      "with": {
        "en": "having or possessing",
        "bn": "সাথে",
        "why": "'With' does not collocate with 'conducive'."
      }
    }
  },
  {
    "id": "gextra-prep-2",
    "difficulty": "hard",
    "targetWord": "vested",
    "prompt": "All executive powers are _____ in the board of directors according to the company charter.",
    "options": [
      "on",
      "with",
      "in",
      "over"
    ],
    "correctIndex": 2,
    "explanation": "The adjective 'vested' is followed by the preposition 'in' when rights, powers, or properties are legally given or secured to a person or body.",
    "partOfSpeech": "adjective",
    "whyItFits": "Vested in means formally conferred upon or legally granted to a specific authority.",
    "optionMeta": {
      "on": {
        "en": "physically touching a surface",
        "bn": "উপরে",
        "why": "'On' is incorrect; rights are 'vested in' an entity, not 'on' it."
      },
      "with": {
        "en": "accompanied by",
        "bn": "সাথে",
        "why": "While a person can be 'vested with authority', powers themselves are 'vested in' an authority."
      },
      "in": {
        "en": "expressing inclusion or conferral; used with vested",
        "bn": "মধ্যে বা অর্পিত"
      },
      "over": {
        "en": "extending above or across",
        "bn": "উপরে",
        "why": "'Over' does not create the correct legal collocation for 'vested'."
      }
    }
  },
  {
    "id": "gextra-prep-3",
    "difficulty": "hard",
    "targetWord": "culminate",
    "prompt": "The months of intense negotiations will eventually _____ in a comprehensive trade agreement.",
    "options": [
      "to",
      "into",
      "at",
      "in"
    ],
    "correctIndex": 3,
    "explanation": "The verb 'culminate' takes the preposition 'in' to indicate the final result or peak of a process.",
    "partOfSpeech": "verb",
    "whyItFits": "Culminate in means to reach a climax or point of highest development, resulting in a specific outcome.",
    "optionMeta": {
      "to": {
        "en": "indicating direction",
        "bn": "প্রতি",
        "why": "'To' is incorrect as 'culminate' requires 'in'."
      },
      "into": {
        "en": "expressing transformation",
        "bn": "মধ্যে",
        "why": "People often mistakenly use 'into', but standard English idiom mandates 'culminate in'."
      },
      "in": {
        "en": "expressing the final outcome; used with culminate",
        "bn": "পর্যাবসিত হওয়া"
      },
      "at": {
        "en": "expressing a specific point",
        "bn": "বরাবর বা তে",
        "why": "'At' does not pair with 'culminate' to show the resulting event."
      }
    }
  },
  {
    "id": "gextra-prep-4",
    "difficulty": "medium",
    "targetWord": "bereft",
    "prompt": "After the scandal, his argument was completely _____ of any logical reasoning or factual support.",
    "options": [
      "of",
      "with",
      "from",
      "without"
    ],
    "correctIndex": 0,
    "explanation": "The adjective 'bereft' is followed by 'of' to denote being deprived of or lacking something.",
    "partOfSpeech": "adjective",
    "whyItFits": "Bereft of means lacking or deprived of something expected or necessary.",
    "optionMeta": {
      "from": {
        "en": "indicating source",
        "bn": "হতে",
        "why": "'From' is incorrect; 'bereft' strictly takes 'of'."
      },
      "with": {
        "en": "accompanied by",
        "bn": "সাথে",
        "why": "Using 'with' contradicts the meaning of lacking something."
      },
      "of": {
        "en": "denoting deprivation; used with bereft",
        "bn": "বঞ্চিত"
      },
      "without": {
        "en": "lacking",
        "bn": "ছাড়া",
        "why": "Although semantically close, standard grammar requires 'bereft of' rather than 'bereft without'."
      }
    }
  },
  {
    "id": "gextra-prep-5",
    "difficulty": "hard",
    "targetWord": "confer",
    "prompt": "The university decided to _____ an honorary doctorate on the renowned scientist.",
    "options": [
      "to",
      "on",
      "upon",
      "with"
    ],
    "correctIndex": 1,
    "explanation": "The verb 'confer' takes the preposition 'on' (or 'upon') when bestowing a title, honor, or degree upon someone.",
    "partOfSpeech": "verb",
    "whyItFits": "Confer an honor on someone is the correct idiomatic structure for granting a distinction.",
    "optionMeta": {
      "to": {
        "en": "indicating recipient",
        "bn": "প্রতি",
        "why": "'To' is often confused here, but 'confer' requires 'on' or 'upon'."
      },
      "on": {
        "en": "indicating bestowing; used with confer",
        "bn": "প্রদান করা"
      },
      "upon": {
        "en": "formal equivalent to on",
        "bn": "উপরে",
        "why": "While 'upon' is also acceptable, 'on' is the primary listed option and commonly preferred in modern testing."
      },
      "with": {
        "en": "having a discussion with someone",
        "bn": "সাথে",
        "why": "'Confer with' means to have a discussion, but here an honor is being bestowed, requiring 'on'."
      }
    }
  },
  {
    "id": "gextra-prep-6",
    "difficulty": "medium",
    "targetWord": "prevail",
    "prompt": "The defense attorney managed to _____ upon the witness to alter her testimony.",
    "options": [
      "on",
      "over",
      "upon",
      "with"
    ],
    "correctIndex": 2,
    "explanation": "The phrasal verb structure 'prevail upon' means to persuade someone to do something.",
    "partOfSpeech": "verb",
    "whyItFits": "Prevail upon means to successfully persuade or urge someone, fitting the action of convincing the witness.",
    "optionMeta": {
      "on": {
        "en": "touching a surface",
        "bn": "উপরে",
        "why": "While 'prevail on' is also used, 'prevail upon' is the classic formal collocation for persuasion."
      },
      "upon": {
        "en": "formally used to mean persuade; used with prevail",
        "bn": "প্ররোচিত করা"
      },
      "over": {
        "en": "defeating someone",
        "bn": "পরাজিত করে",
        "why": "'Prevail over' means to defeat an opponent, not to persuade someone."
      },
      "with": {
        "en": "accompanied by",
        "bn": "সাথে",
        "why": "'Prevail with' is obsolete or incorrect in this context of urging a person."
      }
    }
  },
  {
    "id": "gextra-prep-7",
    "difficulty": "medium",
    "targetWord": "entrusted",
    "prompt": "The junior officer was _____ with the confidential documents of the mission.",
    "options": [
      "to",
      "in",
      "by",
      "with"
    ],
    "correctIndex": 3,
    "explanation": "The past participle/adjective 'entrusted' takes the preposition 'with' when assigning a responsibility or task to someone.",
    "partOfSpeech": "adjective",
    "whyItFits": "Entrusted with means given the responsibility of caring for something valuable or confidential.",
    "optionMeta": {
      "to": {
        "en": "indicating direction",
        "bn": "প্রতি",
        "why": "We say 'entrust something to someone', but when the person is the subject ('entrusted'), we use 'with'."
      },
      "in": {
        "en": "inside",
        "bn": "মধ্যে",
        "why": "'In' does not collocate with 'entrusted'."
      },
      "with": {
        "en": "denoting assignment of responsibility; used with entrusted",
        "bn": "দায়িত্বপ্রাপ্ত"
      },
      "by": {
        "en": "agent marker",
        "bn": "কর্তৃক",
        "why": "'By' indicates the person doing the entrusting in a passive clause, not the object of trust."
      }
    }
  },
  {
    "id": "gextra-prep-8",
    "difficulty": "hard",
    "targetWord": "yearn",
    "prompt": "During his long exile, he continued to _____ for his homeland and family.",
    "options": [
      "for",
      "after",
      "to",
      "toward"
    ],
    "correctIndex": 0,
    "explanation": "The verb 'yearn' is typically followed by the preposition 'for' to express an intense longing or desire for something.",
    "partOfSpeech": "verb",
    "whyItFits": "Yearn for means to have a strong earnest desire or longing, fitting the context of missing home.",
    "optionMeta": {
      "to": {
        "en": "indicating infinitive or direction",
        "bn": "প্রতি",
        "why": "'Yearn' can take an infinitive verb (e.g., yearn to see), but before a noun object, it requires 'for'."
      },
      "after": {
        "en": "following in time or place",
        "bn": "পরে",
        "why": "While 'yearn after' exists in literary contexts, 'yearn for' is the standard primary collocation."
      },
      "for": {
        "en": "expressing desire or longing; used with yearn",
        "bn": "জন্য ব্যাকুল হওয়া"
      },
      "toward": {
        "en": "in the direction of",
        "bn": "এর দিকে",
        "why": "'Toward' does not form the standard idiom for expressing deep longing."
      }
    }
  },
  {
    "id": "gextra-prep-9",
    "difficulty": "hard",
    "targetWord": "heedless",
    "prompt": "He drove down the winding road at night, _____ of the severe storm warnings.",
    "options": [
      "off",
      "of",
      "about",
      "from"
    ],
    "correctIndex": 1,
    "explanation": "The adjective 'heedless' takes the preposition 'of' to indicate showing a reckless lack of care or attention.",
    "partOfSpeech": "adjective",
    "whyItFits": "Heedless of means showing no care or attention to a danger or warning, making 'of' the correct choice.",
    "optionMeta": {
      "off": {
        "en": "away from",
        "bn": "দূরে",
        "why": "'Off' is a spatial preposition and does not collocate with 'heedless'."
      },
      "of": {
        "en": "indicating disregard; used with heedless",
        "bn": "بے-খবর বা অমনোযোগী"
      },
      "about": {
        "en": "concerning",
        "bn": "সম্পর্কে",
        "why": "'About' is incorrect; the fixed preposition for heedless is 'of'."
      },
      "from": {
        "en": "indicating source",
        "bn": "থেকে",
        "why": "'From' does not fit the adjectival pattern of 'heedless'."
      }
    }
  },
  {
    "id": "gextra-prep-10",
    "difficulty": "easy",
    "targetWord": "adjacent",
    "prompt": "Their house is located right _____ to the city park.",
    "options": [
      "near",
      "beside",
      "to",
      "by"
    ],
    "correctIndex": 2,
    "explanation": "The adjective 'adjacent' is always followed by the preposition 'to' to denote being next to or adjoining something.",
    "partOfSpeech": "adjective",
    "whyItFits": "Adjacent to means next to or adjoining something else, making 'to' the required grammatical partner.",
    "optionMeta": {
      "near": {
        "en": "close to",
        "bn": "কা কাছে",
        "why": "'Near' is an independent preposition/adjective and is not used after 'adjacent'."
      },
      "beside": {
        "en": "at the side of",
        "bn": "পাশে",
        "why": "Using 'beside' creates redundancy or grammatical error since 'adjacent' requires 'to'."
      },
      "to": {
        "en": "indicating proximity; used with adjacent",
        "bn": "সংলগ্ন"
      },
      "by": {
        "en": "next to or beside",
        "bn": "দ্বারা বা পাশে",
        "why": "'By' does not collocate with 'adjacent'."
      }
    }
  },
  {
    "id": "gextra-prep-11",
    "difficulty": "easy",
    "targetWord": "reminiscent",
    "prompt": "The old mansion's architecture was strongly reminiscent _____ Victorian gothic design.",
    "options": [
      "about",
      "from",
      "to",
      "of"
    ],
    "correctIndex": 3,
    "explanation": "The adjective 'reminiscent' takes the preposition 'of' to denote reminding one of something else.",
    "partOfSpeech": "adjective",
    "whyItFits": "Reminiscent of means tending to remind one of something.",
    "optionMeta": {
      "of": {
        "en": "belonging to or relating to",
        "bn": "এর"
      },
      "from": {
        "en": "indicating origin",
        "bn": "হতে",
        "why": "Incorrect collocation."
      },
      "to": {
        "en": "indicating direction",
        "bn": "প্রতি",
        "why": "Does not pair with reminiscent."
      },
      "about": {
        "en": "concerning",
        "bn": "সম্পর্কে",
        "why": "Grammatically incorrect for this adjective."
      }
    }
  },
  {
    "id": "gextra-prep-12",
    "difficulty": "medium",
    "targetWord": "susceptible",
    "prompt": "Young children are particularly susceptible _____ viral infections during the change of seasons.",
    "options": [
      "to",
      "for",
      "against",
      "in"
    ],
    "correctIndex": 0,
    "explanation": "The adjective 'susceptible' requires the preposition 'to' to indicate vulnerability or liability.",
    "partOfSpeech": "adjective",
    "whyItFits": "Susceptible to means likely or liable to be influenced or harmed by a particular thing.",
    "optionMeta": {
      "for": {
        "en": "intended to benefit or directed toward",
        "bn": "জন্য",
        "why": "Incorrect preposition choice."
      },
      "to": {
        "en": "expressing vulnerability or direction",
        "bn": "বরাবর বা প্রতি"
      },
      "against": {
        "en": "resisting",
        "bn": "বিরুদ্ধে",
        "why": "Conveys the exact opposite meaning."
      },
      "in": {
        "en": "contained within",
        "bn": "মধ্যে",
        "why": "Not used with susceptible."
      }
    }
  },
  {
    "id": "gextra-prep-13",
    "difficulty": "hard",
    "targetWord": "tantamount",
    "prompt": "His refusal to cooperate with the investigation is tantamount _____ an admission of guilt.",
    "options": [
      "with",
      "to",
      "like",
      "as"
    ],
    "correctIndex": 1,
    "explanation": "The adjective 'tantamount' meaning equivalent in seriousness is followed strictly by 'to'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Tantamount to means equivalent in value, significance, or effect.",
    "optionMeta": {
      "to": {
        "en": "indicating equivalence or direction",
        "bn": "সমান বা প্রতি"
      },
      "with": {
        "en": "accompanying",
        "bn": "সাথে",
        "why": "Incorrect preposition for tantamount."
      },
      "like": {
        "en": "similar to",
        "bn": "মত",
        "why": "Not a preposition used in this collocation."
      },
      "as": {
        "en": "in the capacity of",
        "bn": "হিসাবে",
        "why": "Grammatically wrong after tantamount."
      }
    }
  },
  {
    "id": "gextra-prep-14",
    "difficulty": "easy",
    "targetWord": "imbued",
    "prompt": "Her speeches were deeply imbued _____ a sense of profound national pride.",
    "options": [
      "by",
      "in",
      "with",
      "on"
    ],
    "correctIndex": 2,
    "explanation": "The past participle 'imbued' (inspired or permeated with a feeling or quality) takes the preposition 'with'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Imbued with means inspired or permeated strongly with a quality or tone.",
    "optionMeta": {
      "with": {
        "en": "equipped or filled by means of",
        "bn": "দ্বারা বা সাথে"
      },
      "in": {
        "en": "located inside",
        "bn": "মধ্যে",
        "why": "Incorrect preposition."
      },
      "by": {
        "en": "agent marker",
        "bn": "কর্তৃক",
        "why": "Does not fit the idiom."
      },
      "on": {
        "en": "placed upon",
        "bn": "উপরে",
        "why": "Does not collocate with imbued."
      }
    }
  },
  {
    "id": "gextra-prep-15",
    "difficulty": "easy",
    "targetWord": "cognizant",
    "prompt": "The management is fully cognizant _____ the risks involved in this new venture.",
    "options": [
      "in",
      "about",
      "to",
      "of"
    ],
    "correctIndex": 3,
    "explanation": "The adjective 'cognizant' meaning having knowledge or being aware of takes the preposition 'of'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Cognizant of means having awareness or realization of something.",
    "optionMeta": {
      "of": {
        "en": "expressing relation or connection",
        "bn": "এর"
      },
      "about": {
        "en": "concerning",
        "bn": "সম্পর্কে",
        "why": "Commonly misused, but formal grammar requires 'of'."
      },
      "to": {
        "en": "toward",
        "bn": "প্রতি",
        "why": "Incorrect preposition."
      },
      "in": {
        "en": "within",
        "bn": "মধ্যে",
        "why": "Incorrect collocation."
      }
    }
  },
  {
    "id": "gextra-prep-16",
    "difficulty": "hard",
    "targetWord": "estranged",
    "prompt": "Following the bitter family dispute, he became entirely estranged _____ his siblings.",
    "options": [
      "from",
      "with",
      "off",
      "out"
    ],
    "correctIndex": 0,
    "explanation": "The adjective 'estranged' meaning no longer close or affectionate to someone takes the preposition 'from'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Estranged from means no longer close to or communicating with someone.",
    "optionMeta": {
      "from": {
        "en": "indicating separation or departure",
        "bn": "থেকে"
      },
      "with": {
        "en": "together",
        "bn": "সাথে",
        "why": "Gives the opposite meaning of separation."
      },
      "off": {
        "en": "away from",
        "bn": "দূরে",
        "why": "Not standard collocation."
      },
      "out": {
        "en": "outside",
        "bn": "বাইরে",
        "why": "Grammatically incorrect."
      }
    }
  },
  {
    "id": "gextra-prep-17",
    "difficulty": "medium",
    "targetWord": "detrimental",
    "prompt": "Excessive consumption of fast food is detrimental _____ overall physical health.",
    "options": [
      "for",
      "to",
      "against",
      "towards"
    ],
    "correctIndex": 1,
    "explanation": "Detrimental consistently takes the preposition 'to' to indicate the target or entity harmed by something.",
    "partOfSpeech": "adjective",
    "whyItFits": "The adjective detrimental requires 'to' to show the negative impact directed at health.",
    "optionMeta": {
      "to": {
        "en": "indicating direction or recipient",
        "bn": "প্রতি"
      },
      "for": {
        "en": "intended for or in favor of",
        "bn": "জন্য",
        "why": "Incorrect preposition; detrimental does not take 'for'."
      },
      "against": {
        "en": "opposing",
        "bn": "বিরুদ্ধে",
        "why": "Grammatically incorrect with this adjective."
      },
      "towards": {
        "en": "in the direction of",
        "bn": "দিকে",
        "why": "Not used with detrimental in standard English grammar."
      }
    }
  },
  {
    "id": "gextra-prep-18",
    "difficulty": "easy",
    "targetWord": "indifferent",
    "prompt": "Citizens cannot remain indifferent _____ the widespread corruption plaguing the public sector.",
    "options": [
      "about",
      "for",
      "to",
      "towards"
    ],
    "correctIndex": 2,
    "explanation": "Indifferent takes 'to' to express a lack of interest, concern, or sympathy regarding something.",
    "partOfSpeech": "adjective",
    "whyItFits": "The adjective indifferent pairs with 'to' to denote apathy toward a specific matter.",
    "optionMeta": {
      "to": {
        "en": "indicating the object of apathy",
        "bn": "প্রতি"
      },
      "for": {
        "en": "on behalf of",
        "bn": "জন্য",
        "why": "Does not fit the adjectival collocation."
      },
      "about": {
        "en": "concerning",
        "bn": "সম্পর্কে",
        "why": "While sometimes used colloquially, 'to' is the standard formal preposition tested in competitive exams."
      },
      "towards": {
        "en": "in relation to",
        "bn": "দিকে",
        "why": "Less precise than 'to' for this fixed collocation."
      }
    }
  },
  {
    "id": "gextra-prep-19",
    "difficulty": "medium",
    "targetWord": "implicate",
    "prompt": "The confidential documents found at the scene tended to implicate several high-ranking officials _____ the embezzlement scam.",
    "options": [
      "for",
      "with",
      "into",
      "in"
    ],
    "correctIndex": 3,
    "explanation": "Implicate takes 'in' to show that someone is involved or connected with a crime or wrongdoing.",
    "partOfSpeech": "verb",
    "whyItFits": "The verb implicate requires 'in' to specify the illegal or sensitive matter one is tangled within.",
    "optionMeta": {
      "in": {
        "en": "expressing inclusion within a situation",
        "bn": "মধ্যে"
      },
      "with": {
        "en": "accompanying",
        "bn": "সাথে",
        "why": "Incorrect preposition; we implicate someone 'in' a crime, not 'with'."
      },
      "into": {
        "en": "entering a state",
        "bn": "ভিতরে",
        "why": "Does not fit the static relationship of being involved in a wrongdoing."
      },
      "for": {
        "en": "because of",
        "bn": "জন্য",
        "why": "Incorrect collocation for this verb."
      }
    }
  },
  {
    "id": "gextra-prep-20",
    "difficulty": "hard",
    "targetWord": "vouch",
    "prompt": "I can safely vouch _____ his integrity and professional competence based on our years of collaboration.",
    "options": [
      "for",
      "to",
      "on",
      "by"
    ],
    "correctIndex": 0,
    "explanation": "Vouch takes 'for' when asserting or confirming the honesty, reliability, or excellence of someone or something.",
    "partOfSpeech": "verb",
    "whyItFits": "The verb vouch pairs with 'for' to signify giving a guarantee or personal assurance.",
    "optionMeta": {
      "for": {
        "en": "in support of or guaranteeing",
        "bn": "পক্ষে বা জন্য"
      },
      "to": {
        "en": "toward a recipient",
        "bn": "প্রতি",
        "why": "Incorrect preposition; you vouch 'for' a person, not 'to'."
      },
      "on": {
        "en": "surrounding a topic",
        "bn": "উপর",
        "why": "Does not form a valid idiom with vouch."
      },
      "by": {
        "en": "through the agency of",
        "bn": "দ্বারা",
        "why": "Grammatically incorrect in this context."
      }
    }
  },
  {
    "id": "gextra-prep-21",
    "difficulty": "hard",
    "targetWord": "absolve",
    "prompt": "The independent inquiry board decided to absolve the junior officer _____ any blame regarding the operational failure.",
    "options": [
      "from",
      "both from and of",
      "of",
      "with"
    ],
    "correctIndex": 1,
    "explanation": "Absolve can take either 'from' or 'of' to mean declaring someone free from blame, guilt, or responsibility.",
    "partOfSpeech": "verb",
    "whyItFits": "Both 'from' and 'of' are accepted standard prepositions used after absolve in competitive English grammar.",
    "optionMeta": {
      "from": {
        "en": "releasing from a burden",
        "bn": "হতে মুক্ত করা",
        "why": "While correct, option C encompasses both valid choices ('from' and 'of')."
      },
      "of": {
        "en": "detaching from a charge",
        "bn": "এর দায়মুক্তি",
        "why": "While correct, option C encompasses both valid choices."
      },
      "both from and of": {
        "en": "interchangeable valid prepositions",
        "bn": "উভয়ই সঠিক"
      },
      "with": {
        "en": "in company with",
        "bn": "সাথে",
        "why": "Incorrect preposition for absolve."
      }
    }
  },
  {
    "id": "gextra-prep-22",
    "difficulty": "medium",
    "targetWord": "exempt",
    "prompt": "Senior citizens and low-income earners are exempt _____ paying certain local municipal taxes.",
    "options": [
      "out",
      "of",
      "from",
      "with"
    ],
    "correctIndex": 2,
    "explanation": "Exempt takes 'from' to indicate freedom from an obligation, duty, or payment that others must fulfill.",
    "partOfSpeech": "adjective",
    "whyItFits": "The adjective exempt pairs with 'from' to specify the rule or obligation one is excused from.",
    "optionMeta": {
      "from": {
        "en": "indicating release or separation",
        "bn": "হতে মুক্ত"
      },
      "of": {
        "en": "expressing possession or relation",
        "bn": "এর",
        "why": "Incorrect preposition; we are exempt 'from' something, not 'of'."
      },
      "out": {
        "en": "external position",
        "bn": "বাহিরে",
        "why": "Grammatically incomplete and incorrect."
      },
      "with": {
        "en": "accompanied by",
        "bn": "সাথে",
        "why": "Does not fit the meaning of being excused."
      }
    }
  },
  {
    "id": "gextra-prep-23",
    "difficulty": "hard",
    "targetWord": "preclude",
    "prompt": "A tight budget will preclude the research team _____ purchasing advanced laboratory equipment this fiscal year.",
    "options": [
      "in",
      "against",
      "for",
      "from"
    ],
    "correctIndex": 3,
    "explanation": "Preclude takes 'from' followed by a gerund (-ing form) to mean preventing something from happening.",
    "partOfSpeech": "verb",
    "whyItFits": "The verb preclude pairs with 'from' to establish the barrier or prevention of an action.",
    "optionMeta": {
      "from": {
        "en": "preventing execution",
        "bn": "হতে বিরত রাখা"
      },
      "against": {
        "en": "in opposition",
        "bn": "বিরুদ্ধে",
        "why": "Incorrect preposition usage with preclude."
      },
      "for": {
        "en": "destined for",
        "bn": "জন্য",
        "why": "Does not form the correct structure for preventing an action."
      },
      "in": {
        "en": "inside",
        "bn": "মধ্যে",
        "why": "Incorrect preposition choice."
      }
    }
  },
  {
    "id": "gextra-prep-24",
    "difficulty": "medium",
    "targetWord": "reconcile",
    "prompt": "She found it difficult to reconcile her career ambitions _____ her family responsibilities.",
    "options": [
      "with",
      "to",
      "for",
      "between"
    ],
    "correctIndex": 0,
    "explanation": "Reconcile takes 'with' when making two different ideas, facts, or claims consistent with each other.",
    "partOfSpeech": "verb",
    "whyItFits": "Reconcile with means to find a way in which two opposing things can coexist.",
    "optionMeta": {
      "with": {
        "en": "in the company or relation of",
        "bn": "সাথে"
      },
      "to": {
        "en": "toward a state or condition",
        "bn": "প্রতি",
        "why": "Used when reconciling oneself to an unpleasant situation, not balancing two things."
      },
      "for": {
        "en": "in support of or in exchange of",
        "bn": "জন্য",
        "why": "Grammatically incorrect after reconcile."
      },
      "between": {
        "en": "separating two items",
        "bn": "মধ্যে",
        "why": "Not the standard preposition for this verb structure."
      }
    }
  },
  {
    "id": "gextra-prep-25",
    "difficulty": "medium",
    "targetWord": "disgusted",
    "prompt": "Citizens were deeply disgusted _____ the rampant corruption in the public sector.",
    "options": [
      "at",
      "with",
      "by",
      "upon"
    ],
    "correctIndex": 1,
    "explanation": "Disgusted typically takes 'with' when referring to a state of strong dislike caused by something unpleasant.",
    "partOfSpeech": "adjective",
    "whyItFits": "Disgusted with indicates a strong feeling of annoyance and displeasure toward a situation or behavior.",
    "optionMeta": {
      "at": {
        "en": "expressing the site or cause of a reaction",
        "bn": "প্রতি",
        "why": "Less common than with for situations involving corruption."
      },
      "with": {
        "en": "feeling or showing strong annoyance",
        "bn": "সাথে"
      },
      "by": {
        "en": "identifying the agent",
        "bn": "কর্তৃক",
        "why": "Sometimes used in passive voice, but with is preferred here."
      },
      "upon": {
        "en": "on top of or immediately after",
        "bn": "উপরে",
        "why": "Grammatically incorrect after disgusted."
      }
    }
  },
  {
    "id": "gextra-prep-26",
    "difficulty": "hard",
    "targetWord": "inflicted",
    "prompt": "Severe psychological trauma was inflicted _____ the innocent captives during the war.",
    "options": [
      "to",
      "upon",
      "on",
      "against"
    ],
    "correctIndex": 2,
    "explanation": "Inflict is paired with 'on' or 'upon' to mean causing something unpleasant to be suffered.",
    "partOfSpeech": "verb",
    "whyItFits": "Inflicted on means imposed as a burden, hardship, or penalty.",
    "optionMeta": {
      "on": {
        "en": "physically in contact with or affecting",
        "bn": "উপরে"
      },
      "upon": {
        "en": "more formal variant of on",
        "bn": "উপর",
        "why": "While acceptable, 'on' is the standard primary collocation in this context."
      },
      "to": {
        "en": "toward a destination",
        "bn": "প্রতি",
        "why": "Incorrect prepositional choice."
      },
      "against": {
        "en": "in opposition to",
        "bn": "বিরুদ্ধে",
        "why": "Does not fit the verb inflict directly."
      }
    }
  },
  {
    "id": "gextra-prep-27",
    "difficulty": "easy",
    "targetWord": "anchored",
    "prompt": "Their traditional values are firmly anchored _____ centuries of cultural heritage.",
    "options": [
      "within",
      "on",
      "at",
      "in"
    ],
    "correctIndex": 3,
    "explanation": "Anchored takes 'in' to indicate the firm foundation or source in which something is fixed.",
    "partOfSpeech": "adjective",
    "whyItFits": "Anchored in means securely based or rooted in a specific foundation.",
    "optionMeta": {
      "in": {
        "en": "expressing containment or basis",
        "bn": "মধ্যে"
      },
      "on": {
        "en": "surface contact",
        "bn": "উপরে",
        "why": "Less accurate than 'in' for abstract cultural heritage."
      },
      "at": {
        "en": "exact location",
        "bn": "এ",
        "why": "Incorrect preposition."
      },
      "within": {
        "en": "inside the bounds of",
        "bn": "ভিতরে",
        "why": "Although possible, 'in' is the idiomatic standard."
      }
    }
  },
  {
    "id": "gextra-prep-28",
    "difficulty": "hard",
    "targetWord": "steeped",
    "prompt": "The ancient city is steeped _____ history, folklore, and timeless traditions.",
    "options": [
      "in",
      "with",
      "by",
      "through"
    ],
    "correctIndex": 0,
    "explanation": "Steeped is followed by 'in' to mean heavily surrounded by or imbued with a quality.",
    "partOfSpeech": "adjective",
    "whyItFits": "Steeped in means completely soaked in or surrounded by a quality or influence.",
    "optionMeta": {
      "in": {
        "en": "surrounded or filled with",
        "bn": "মধ্যে"
      },
      "with": {
        "en": "accompaniment",
        "bn": "সাথে",
        "why": "Incorrect preposition."
      },
      "by": {
        "en": "agent marker",
        "bn": "কর্তৃক",
        "why": "Grammatically incorrect."
      },
      "through": {
        "en": "from one end to another",
        "bn": "মাধ্যমে",
        "why": "Does not form the correct adjective idiom."
      }
    }
  },
  {
    "id": "gextra-prep-29",
    "difficulty": "hard",
    "targetWord": "precluded",
    "prompt": "His lack of formal qualifications precluded him _____ applying for the senior position.",
    "options": [
      "against",
      "from",
      "of",
      "in"
    ],
    "correctIndex": 1,
    "explanation": "Preclude is strictly followed by 'from' and a gerund to mean preventing something from happening.",
    "partOfSpeech": "verb",
    "whyItFits": "Precluded from means prevented or made impossible from doing something.",
    "optionMeta": {
      "from": {
        "en": "indicating separation or prevention",
        "bn": "হতে"
      },
      "against": {
        "en": "opposition",
        "bn": "বিরুদ্ধে",
        "why": "Incorrect choice."
      },
      "of": {
        "en": "belonging or relating to",
        "bn": "এর",
        "why": "Grammatically wrong."
      },
      "in": {
        "en": "inside",
        "bn": "মধ্যে",
        "why": "Incorrect preposition."
      }
    }
  },
  {
    "id": "gextra-prep-30",
    "difficulty": "hard",
    "targetWord": "exult",
    "prompt": "The team began to _____ in their unexpected victory after months of grueling training.",
    "options": [
      "at",
      "over",
      "in",
      "upon"
    ],
    "correctIndex": 2,
    "explanation": "The verb exult is followed by 'in' to express triumphant joy or jubilation over an achievement.",
    "partOfSpeech": "verb",
    "whyItFits": "Exult in means to show or feel a lively or triumphant joy, matching the celebration of victory.",
    "optionMeta": {
      "in": {
        "en": "expressing involvement or focus",
        "bn": "এ বা মধ্যে"
      },
      "over": {
        "en": "above or concerning",
        "bn": "উপরে",
        "why": "While 'exult over' is sometimes used, 'exult in' is the standard primary collocation for expressing joyous immersion."
      },
      "at": {
        "en": "expressing a specific cause",
        "bn": "এ",
        "why": "Exult standardly takes 'in' rather than 'at'."
      },
      "upon": {
        "en": "on top of",
        "bn": "উপরে",
        "why": "Exult does not take 'upon'."
      }
    }
  },
  {
    "id": "gextra-prep-31",
    "difficulty": "hard",
    "targetWord": "liable",
    "prompt": "The company directors are personally liable _____ any financial losses incurred.",
    "options": [
      "on",
      "to",
      "against",
      "for"
    ],
    "correctIndex": 3,
    "explanation": "Liable takes the preposition for when denoting legal or financial responsibility for something.",
    "partOfSpeech": "adjective",
    "whyItFits": "Liable for means legally responsible for a debt, action, or loss.",
    "optionMeta": {
      "for": {
        "en": "indicating responsibility or exchange",
        "bn": "জন্য"
      },
      "to": {
        "en": "indicating susceptibility or obligation toward someone",
        "bn": "প্রতি",
        "why": "Liable to means likely to suffer from something or legally bound to a person, whereas liable for is used for specific debts or losses."
      },
      "against": {
        "en": "facing opposition",
        "bn": "বিরুদ্ধে",
        "why": "Liable against is incorrect."
      },
      "on": {
        "en": "touching a surface",
        "bn": "উপরে",
        "why": "Liable on is incorrect."
      }
    }
  }
];

export const GENERATED_EXTRA_GROUP_VERBS: CuratedMCQItem[] = [
  {
    "id": "gextra-gv-1",
    "difficulty": "hard",
    "targetWord": "rule out",
    "prompt": "Detectives could not _____ the possibility of an inside job after inspecting the security logs.",
    "options": [
      "rule over",
      "rule out",
      "rule off",
      "rule down"
    ],
    "correctIndex": 1,
    "explanation": "To 'rule out' means to dismiss or exclude something as a possibility.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Detectives kept the possibility open, meaning they could not exclude it ('rule out').",
    "optionMeta": {
      "rule out": {
        "en": "to exclude or dismiss",
        "bn": "বাদ দেওয়া বা অসম্ভব বলে গণ্য করা"
      },
      "rule over": {
        "en": "to govern or dominate",
        "bn": "শাসন করা",
        "why": "Means to exercise control over someone."
      },
      "rule off": {
        "en": "to draw a line to separate",
        "bn": "দাগ টেনে আলাদা করা",
        "why": "Literal meaning of separating with a line."
      },
      "rule down": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle."
      }
    }
  },
  {
    "id": "gextra-gv-2",
    "difficulty": "hard",
    "targetWord": "boil down to",
    "prompt": "Despite the long speeches, the core argument seemed to _____ a simple lack of funding.",
    "options": [
      "boil up to",
      "boil over to",
      "boil down to",
      "boil off to"
    ],
    "correctIndex": 2,
    "explanation": "To 'boil down to' means to have something as a main or fundamental result.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "The complex arguments reduced to a single fundamental cause ('boil down to').",
    "optionMeta": {
      "boil down to": {
        "en": "to be summarized as essentially",
        "bn": "মূলত পর্যবসিত হওয়া"
      },
      "boil over to": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle combination."
      },
      "boil up to": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle combination."
      },
      "boil off to": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle combination."
      }
    }
  },
  {
    "id": "gextra-gv-3",
    "difficulty": "medium",
    "targetWord": "brush aside",
    "prompt": "The manager chose to _____ all the constructive feedback provided by his junior staff.",
    "options": [
      "brush up",
      "brush down",
      "brush over",
      "brush aside"
    ],
    "correctIndex": 3,
    "explanation": "To 'brush aside' means to treat something as unimportant or to ignore it.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "The manager ignored the feedback, making 'brush aside' the correct phrasal verb.",
    "optionMeta": {
      "brush aside": {
        "en": "to dismiss or ignore",
        "bn": "উপেক্ষা করা"
      },
      "brush down": {
        "en": "to clean clothing by brushing",
        "bn": "ঝুড়ে পরিষ্কার করা",
        "why": "Literal meaning of cleaning clothes."
      },
      "brush over": {
        "en": "to deal with briefly",
        "bn": "সংক্ষেপে আলোচনা করা",
        "why": "Means to touch upon lightly, not dismiss entirely."
      },
      "brush up": {
        "en": "to improve knowledge",
        "bn": "জ্ঞান ঝালিয়ে নেওয়া",
        "why": "Means to refresh one's skills or knowledge."
      }
    }
  },
  {
    "id": "gextra-gv-4",
    "difficulty": "medium",
    "targetWord": "shore up",
    "prompt": "The central bank injected massive funds into the market to _____ the falling national currency.",
    "options": [
      "shore up",
      "shore down",
      "shore out",
      "shore over"
    ],
    "correctIndex": 0,
    "explanation": "To 'shore up' means to support or prop up something that is weak or collapsing.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Funds were injected to support the weakening currency, matching 'shore up'.",
    "optionMeta": {
      "shore up": {
        "en": "to support or strengthen",
        "bn": "শক্তিশালী করা বা সমর্থন জোগানো"
      },
      "shore down": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle."
      },
      "shore out": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle."
      },
      "shore over": {
        "en": "not a standard phrasal verb",
        "bn": "ভুল ফ্রেজাল ভার্ব",
        "why": "Incorrect particle."
      }
    }
  },
  {
    "id": "gextra-gv-5",
    "difficulty": "easy",
    "targetWord": "own up to",
    "prompt": "After being confronted with undeniable evidence, the young boy finally decided to _____ breaking the window.",
    "options": [
      "own in to",
      "own up to",
      "own out to",
      "own over to"
    ],
    "correctIndex": 1,
    "explanation": "Own up to means to confess or admit to something bad or illegal.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Admitting to breaking the window matches own up to.",
    "optionMeta": {
      "own up to": {
        "en": "to confess or admit",
        "bn": "স্বীকার করা"
      },
      "own in to": {
        "en": "to accept internally",
        "bn": "মনে মনে স্বীকার করা",
        "why": "Incorrect prepositional particle."
      },
      "own out to": {
        "en": "to declare openly",
        "bn": "খোলাখুলি ঘোষণা করা",
        "why": "Not a standard phrasal verb."
      },
      "own over to": {
        "en": "to transfer ownership",
        "bn": "মালিকানা হস্তান্তর করা",
        "why": "Does not mean to confess."
      }
    }
  },
  {
    "id": "gextra-gv-6",
    "difficulty": "medium",
    "targetWord": "lash out at",
    "prompt": "Stressed by continuous media scrutiny, the celebrity began to _____ the reporters outside his house.",
    "options": [
      "lash back at",
      "lash down at",
      "lash out at",
      "lash through at"
    ],
    "correctIndex": 2,
    "explanation": "Lash out at means to suddenly attack or criticize someone fiercely.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Attacking reporters verbally or physically matches lash out at.",
    "optionMeta": {
      "lash back at": {
        "en": "to retaliate in words or deeds",
        "bn": "পাল্টা জবাব দেওয়া",
        "why": "While close, lash out at is the idiom for sudden aggressive attack."
      },
      "lash out at": {
        "en": "to attack fiercely",
        "bn": "আক্রমণ করা বা চড়াও হওয়া"
      },
      "lash down at": {
        "en": "to rain heavily",
        "bn": "প্রবল বেগে বর্ষণ হওয়া",
        "why": "Used for rain, not aggressive human behavior."
      },
      "lash through at": {
        "en": "to strike continuously",
        "bn": "ধারাবাহিকভাবে আঘাত করা",
        "why": "Incorrect idiomatic construction."
      }
    }
  },
  {
    "id": "gextra-gv-7",
    "difficulty": "hard",
    "targetWord": "flesh out",
    "prompt": "The author needs to _____ the outline of the novel with more detailed character descriptions.",
    "options": [
      "flesh up",
      "flesh in",
      "flesh down",
      "flesh out"
    ],
    "correctIndex": 3,
    "explanation": "Flesh out means to add more details or information to something.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Adding details to an outline corresponds to flesh out.",
    "optionMeta": {
      "flesh up": {
        "en": "to gain weight",
        "bn": "মোটা হওয়া",
        "why": "Usually means to put on weight, not add details."
      },
      "flesh out": {
        "en": "to add details",
        "bn": "বিস্তারিত করা"
      },
      "flesh down": {
        "en": "to reduce substance",
        "bn": "কমানো",
        "why": "Not a standard phrasal verb."
      },
      "flesh in": {
        "en": "to fill inside",
        "bn": "ভিতরে পূর্ণ করা",
        "why": "Incorrect particle."
      }
    }
  },
  {
    "id": "gextra-gv-8",
    "difficulty": "hard",
    "targetWord": "dole out",
    "prompt": "The charity organization began to _____ warm blankets and food packets to the homeless refugees.",
    "options": [
      "dole out",
      "dole down",
      "dole up",
      "dole off"
    ],
    "correctIndex": 0,
    "explanation": "Dole out means to distribute food, money, or assistance in small portions.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Distributing blankets and food items matches dole out.",
    "optionMeta": {
      "dole up": {
        "en": "to dress nicely",
        "bn": "সুন্দর পোশাক পরা",
        "why": "Means to dress up, unrelated to distribution."
      },
      "dole down": {
        "en": "to lower provisions",
        "bn": "সরবরাহ কমানো",
        "why": "Incorrect phrasal verb."
      },
      "dole out": {
        "en": "to distribute rations or aid",
        "bn": "বিতরণ করা"
      },
      "dole off": {
        "en": "to dispose of lazily",
        "bn": "অলসভাবে পার করে দেওয়া",
        "why": "Not a standard English idiom."
      }
    }
  },
  {
    "id": "gextra-gv-9",
    "difficulty": "hard",
    "targetWord": "pan out",
    "prompt": "Despite their initial high hopes, the new business partnership did not _____ as expected.",
    "options": [
      "pan up",
      "pan out",
      "pan off",
      "pan down"
    ],
    "correctIndex": 1,
    "explanation": "Pan out means to develop or happen in a successful way.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "When a plan or partnership succeeds or fails to develop well, we use pan out.",
    "optionMeta": {
      "pan up": {
        "en": "to tilt a camera upward",
        "bn": "ক্যামেরা উপরের দিকে ঘোরানো",
        "why": "Used in cinematography, not general outcomes."
      },
      "pan down": {
        "en": "to tilt a camera downward",
        "bn": "ক্যামেরা নিচের দিকে ঘোরানো",
        "why": "Cinematography term, irrelevant here."
      },
      "pan off": {
        "en": "to wash away sediment",
        "bn": "ধুয়ে ফেলা",
        "why": "Not a standard idiom for outcomes."
      },
      "pan out": {
        "en": "to develop successfully",
        "bn": "সফল হওয়া বা পরিণতি পাওয়া"
      }
    }
  },
  {
    "id": "gextra-gv-10",
    "difficulty": "medium",
    "targetWord": "hash out",
    "prompt": "The two business partners sat down in a conference room to _____ the terms of their new partnership contract.",
    "options": [
      "hash up",
      "hash over",
      "hash out",
      "hash down"
    ],
    "correctIndex": 2,
    "explanation": "Hash out means to discuss a problem or issue thoroughly in order to reach an agreement.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Discussing contract terms to reach agreement is hashing out.",
    "optionMeta": {
      "hash up": {
        "en": "to bungle or ruin something",
        "bn": "গন্ডগোল পাকানো",
        "why": "Means to make a mess of something."
      },
      "hash out": {
        "en": "to discuss thoroughly to reach a settlement",
        "bn": "বিস্তারিত আলোচনা করে মীমাংসা করা"
      },
      "hash over": {
        "en": "to talk about something repeatedly without resolution",
        "bn": "একই বিষয় নিয়ে বারবার আলোচনা করা",
        "why": "Often implies talking without necessarily reaching a firm decision."
      },
      "hash down": {
        "en": "not a standard phrasal verb",
        "bn": "অপ্রচলিত ফ্রেসাল ভার্ব",
        "why": "Invalid particle."
      }
    }
  },
  {
    "id": "gextra-gv-11",
    "difficulty": "hard",
    "targetWord": "taper off",
    "prompt": "After weeks of intense production, the factory orders finally began to _____ as the holiday season ended.",
    "options": [
      "taper up",
      "taper out",
      "taper down",
      "taper off"
    ],
    "correctIndex": 3,
    "explanation": "Taper off means to diminish or become gradually smaller or less frequent.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Orders decreasing gradually after a busy period matches taper off.",
    "optionMeta": {
      "taper up": {
        "en": "not a standard phrasal verb",
        "bn": "অপ্রচলিত ফ্রেসাল ভার্ব",
        "why": "Invalid expression."
      },
      "taper out": {
        "en": "not a standard phrasal verb",
        "bn": "অপ্রচলিত ফ্রেসাল ভার্ব",
        "why": "Incorrect particle."
      },
      "taper down": {
        "en": "less common than taper off for general decrease",
        "bn": "কমে যাওয়া",
        "why": "While understood, taper off is the standard idiom for a gradual reduction in activity or volume."
      },
      "taper off": {
        "en": "to decrease gradually in quantity or intensity",
        "bn": "ক্রমান্বয়ে হ্রাস পাওয়া"
      }
    }
  },
  {
    "id": "gextra-gv-12",
    "difficulty": "hard",
    "targetWord": "clamp down on",
    "prompt": "Local authorities decided to _____ illegal parking in the downtown commercial district starting Monday.",
    "options": [
      "clamp down on",
      "clamp up with",
      "clamp over to",
      "clamp out from"
    ],
    "correctIndex": 0,
    "explanation": "Clamp down on means to act strictly to prevent or stop something illegal or unwanted.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Taking strict measures against illegal parking requires 'clamp down on'.",
    "optionMeta": {
      "clamp down on": {
        "en": "to act strictly against",
        "bn": "কঠোর ব্যবস্থা নেওয়া"
      },
      "clamp up with": {
        "en": "invalid phrasal verb",
        "bn": "ভুল রূপ",
        "why": "Not a standard idiom."
      },
      "clamp over to": {
        "en": "incorrect phrasing",
        "bn": "ভুল ফ্রেসাল ভার্ব",
        "why": "Grammatically incorrect particle combination."
      },
      "clamp out from": {
        "en": "non-standard form",
        "bn": "ভুল রূপ",
        "why": "Does not exist in standard English usage."
      }
    }
  },
  {
    "id": "gextra-gv-13",
    "difficulty": "hard",
    "targetWord": "stand in for",
    "prompt": "Since the lead vocalist fell ill with flu, the deputy singer had to _____ her during the concert.",
    "options": [
      "stand up to",
      "stand in for",
      "stand by for",
      "stand out from"
    ],
    "correctIndex": 1,
    "explanation": "Stand in for means to take someone's place temporarily.",
    "partOfSpeech": "phrasal verb",
    "whyItFits": "Replacing the sick lead singer temporarily requires 'stand in for'.",
    "optionMeta": {
      "stand in for": {
        "en": "to substitute for someone",
        "bn": "বিকল্প হিসেবে দায়িত্ব পালন করা"
      },
      "stand up to": {
        "en": "to resist or defend oneself against",
        "bn": "সাহসী মোকাবিলা করা",
        "why": "Means to resist bravely, not act as a substitute."
      },
      "stand by for": {
        "en": "to wait for further instructions",
        "bn": "অপেক্ষা করা",
        "why": "Means to wait attentively for news or instructions."
      },
      "stand out from": {
        "en": "to be noticeably superior or different",
        "bn": "স্বতন্ত্রভাবে নজর কাড়া",
        "why": "Means to be easily noticeable due to excellence."
      }
    }
  }
];

export const GENERATED_EXTRA_PHRASES_IDIOMS: CuratedMCQItem[] = [
  {
    "id": "gextra-idiom-1",
    "difficulty": "easy",
    "targetWord": "cut corners",
    "prompt": "What does the idiom \"cut corners\" mean?",
    "options": [
      "To take a physical shortcut while walking",
      "To do something perfunctorily or poorly to save time or money",
      "To divide a geometric shape into equal parts",
      "To cancel a project before it begins"
    ],
    "correctIndex": 1,
    "explanation": "To cut corners means to perform a task in a careless, hurried, or cheap manner, sacrificing quality for the sake of efficiency or economy.",
    "partOfSpeech": "idiom",
    "whyItFits": "The idiom specifically refers to taking shortcuts in a process that compromises standards, making the first option correct.",
    "optionMeta": {
      "To do something perfunctorily or poorly to save time or money": {
        "en": "To perform a task hastily or with reduced standards to economize time or resources.",
        "bn": "সময় বা অর্থ বাঁচানোর জন্য কোনো কাজ তাড়াহুড়ো করে বা খারাপভাবে করা।"
      },
      "To take a physical shortcut while walking": {
        "en": "To physically alter a route to make it shorter.",
        "bn": "হাঁটার সময় কোনো শারীরিক শর্টকাট নেওয়া।",
        "why": "This is a literal interpretation, whereas the idiom is used metaphorically for processes and actions."
      },
      "To divide a geometric shape into equal parts": {
        "en": "To segment an angle or shape mathematically.",
        "bn": "কোনো জ্যামিতিক আকৃতিকে সমান ভাগে ভাগ করা।",
        "why": "This relates to geometry and has nothing to do with the idiomatic meaning."
      },
      "To cancel a project before it begins": {
        "en": "To terminate an initiative prematurely.",
        "bn": "শুরু হওয়ার আগেই কোনো প্রকল্প বাতিল করা।",
        "why": "Cutting corners involves executing the task poorly, not canceling it altogether."
      }
    }
  },
  {
    "id": "gextra-idiom-2",
    "difficulty": "easy",
    "targetWord": "weather the storm",
    "prompt": "What does the idiom \"weather the storm\" mean?",
    "options": [
      "To travel through a severe thunderstorm safely",
      "To predict meteorological changes accurately",
      "To survive a difficult situation or period",
      "To cause trouble during a crisis"
    ],
    "correctIndex": 2,
    "explanation": "To weather the storm means to endure a period of hardship or crisis successfully until it passes.",
    "partOfSpeech": "idiom",
    "whyItFits": "It metaphorically uses a literal storm to represent a difficult phase that one successfully survives.",
    "optionMeta": {
      "To survive a difficult situation or period": {
        "en": "To successfully endure a crisis or hardship.",
        "bn": "একটি কঠিন পরিস্থিতি বা সময় সফলভাবে পার করা।"
      },
      "To predict meteorological changes accurately": {
        "en": "To forecast weather conditions correctly.",
        "bn": "আবহাওয়ার পরিবর্তন সঠিকভাবে পূর্বাভাস করা।",
        "why": "This is a literal focus on weather forecasting rather than the metaphorical endurance."
      },
      "To travel through a severe thunderstorm safely": {
        "en": "To navigate physical bad weather without harm.",
        "bn": "নিরাপদে কোনো মারাত্মক ঝড়ের মধ্যে দিয়ে ভ্রমণ করা।",
        "why": "This is a literal interpretation of the components rather than the idiomatic meaning."
      },
      "To cause trouble during a crisis": {
        "en": "To exacerbate an existing problem.",
        "bn": "সঙ্কটের সময় সমস্যা তৈরি করা।",
        "why": "Weathering a storm implies enduring and overcoming adversity, not adding to it."
      }
    }
  },
  {
    "id": "gextra-idiom-3",
    "difficulty": "medium",
    "targetWord": "throw caution to the wind",
    "prompt": "In the sentence: \"Deciding to invest all his savings in the startup, he chose to throw caution to the wind,\" what does \"throw caution to the wind\" mean?",
    "options": [
      "To complain about environmental conditions",
      "To carefully calculate every possible outcome",
      "To dismiss bad advice from friends",
      "To act recklessly and take a huge risk"
    ],
    "correctIndex": 3,
    "explanation": "To throw caution to the wind means to behave recklessly, abandon care, and take a major risk without worrying about the consequences.",
    "partOfSpeech": "idiom",
    "whyItFits": "Investing all savings into a startup represents a bold, uncalculated risk, matching the meaning of abandoning all caution.",
    "optionMeta": {
      "To act recklessly and take a huge risk": {
        "en": "To stop being careful and take a bold, dangerous chance.",
        "bn": "বেপরোয়াভাবে আচরণ করা এবং বড় ঝুঁকি নেওয়া।"
      },
      "To carefully calculate every possible outcome": {
        "en": "To analyze risks thoroughly before acting.",
        "bn": "প্রতিটি সম্ভাব্য ফলাফল সাবধানে হিসাব করা।",
        "why": "This is the exact opposite of the idiom, which denotes a lack of caution."
      },
      "To dismiss bad advice from friends": {
        "en": "To ignore unhelpful suggestions.",
        "bn": "বন্ধুদের খারাপ পরামর্শ প্রত্যাখ্যান করা।",
        "why": "The phrase refers to abandoning caution, not specifically dismissing advice."
      },
      "To complain about environmental conditions": {
        "en": "To express frustration regarding the weather.",
        "bn": "পরিবেশগত অবস্থা সম্পর্কে অভিযোগ করা।",
        "why": "This misinterprets 'caution' and 'wind' literally."
      }
    }
  },
  {
    "id": "gextra-idiom-4",
    "difficulty": "medium",
    "targetWord": "play devil's advocate",
    "prompt": "What does it mean to \"play devil's advocate\" in a discussion?",
    "options": [
      "To argue against an idea purely to provoke debate or test its validity",
      "To actively support the most unpopular person in a group",
      "To defend a criminal in a court of law",
      "To intentionally sabotage a project from within"
    ],
    "correctIndex": 0,
    "explanation": "To play devil's advocate means to express an opinion you do not necessarily hold, simply to encourage a debate or test the strength of an argument.",
    "partOfSpeech": "idiom",
    "whyItFits": "It describes the argumentative strategy of taking the opposing side for the sake of discussion.",
    "optionMeta": {
      "To argue against an idea purely to provoke debate or test its validity": {
        "en": "To take a contrary stance for the sake of discussion.",
        "bn": "তর্ক উসকে দিতে বা এর সত্যতা যাচাই করতে কোনো ধারণার বিরুদ্ধে যুক্তি দেখানো।"
      },
      "To actively support the most unpopular person in a group": {
        "en": "To champion someone who is ostracized.",
        "bn": "একটি দলের সবচেয়ে অজনপ্রিয় ব্যক্তিকে সক্রিয়ভাবে সমর্থন করা।",
        "why": "It refers to opposing an argument, not supporting an unpopular individual."
      },
      "To defend a criminal in a court of law": {
        "en": "To act as a defense attorney for a guilty party.",
        "bn": "আইনের আদালতে কোনো অপরাধীর পক্ষে লড়াই করা।",
        "why": "This is a literal legal reference, whereas the idiom is conversational and conceptual."
      },
      "To intentionally sabotage a project from within": {
        "en": "To act maliciously to ruin a group effort.",
        "bn": "ভেতর থেকে ইচ্ছাকৃতভাবে কোনো প্রকল্প পণ্ড করা।",
        "why": "Playing devil's advocate is a constructive conversational tool, not malicious sabotage."
      }
    }
  },
  {
    "id": "gextra-idiom-5",
    "difficulty": "medium",
    "targetWord": "pull no punches",
    "prompt": "In the sentence: \"The film critic pulled no punches in his review of the disastrous sequel,\" what does \"pull no punches\" mean?",
    "options": [
      "To physically attack someone without warning",
      "To speak with complete and blunt honesty without softening criticism",
      "To avoid physical exertion in a strenuous task",
      "To refuse financial support to a failing business"
    ],
    "correctIndex": 1,
    "explanation": "To pull no punches means to give criticism, feedback, or opinions directly and severely without trying to be polite or spare someone's feelings.",
    "partOfSpeech": "idiom",
    "whyItFits": "A critic who pulls no punches delivers harsh, unvarnished judgment on a bad film.",
    "optionMeta": {
      "To speak with complete and blunt honesty without softening criticism": {
        "en": "To express harsh truths directly without holding back.",
        "bn": "সমালোচনা নরম না করে সম্পূর্ণ ও স্পষ্ট ভাষায় সত্য বলা।"
      },
      "To physically attack someone without warning": {
        "en": "To strike an opponent unexpectedly.",
        "bn": "পূর্ব সতর্কতা ছাড়া কাউকে শারীরিক আক্রমণ করা।",
        "why": "This is a literal interpretation of boxing terminology, but the idiom is used metaphorically for communication."
      },
      "To avoid physical exertion in a strenuous task": {
        "en": "To slack off during heavy work.",
        "bn": "কঠিন কাজে শারীরিক পরিশ্রম এড়ানো।",
        "why": "It pertains to verbal expression or critique, not physical labor."
      },
      "To refuse financial support to a failing business": {
        "en": "To cut off funding.",
        "bn": "ব্যর্থ ব্যবসায় আর্থিক সহায়তা দিতে অস্বীকৃতি জানানো।",
        "why": "This does not match the conversational or critical context of the idiom."
      }
    }
  },
  {
    "id": "gextra-idiom-6",
    "difficulty": "easy",
    "targetWord": "bite the bullet",
    "prompt": "What does the idiom \"bite the bullet\" mean?",
    "options": [
      "To make a quick decision under extreme pressure",
      "To accept defeat in an ongoing battle",
      "To force oneself to endure a painful or unpleasant situation",
      "To show bravery in front of an enemy"
    ],
    "correctIndex": 2,
    "explanation": "To bite the bullet means to face a difficult situation with fortitude and undergo a painful experience that is inevitable.",
    "partOfSpeech": "idiom",
    "whyItFits": "It describes resigning oneself to a harsh reality and pushing through it courageously.",
    "optionMeta": {
      "To force oneself to endure a painful or unpleasant situation": {
        "en": "To face an inevitable hardship with courage.",
        "bn": "কোনো বেদনাদায়ক বা অপছন্দের পরিস্থিতি সহ্য করার জন্য নিজেকে বাধ্য করা।"
      },
      "To accept defeat in an ongoing battle": {
        "en": "To surrender when losing.",
        "bn": "চলমান লড়াইয়ে পরাজয় স্বীকার করা।",
        "why": "It means enduring a challenge, not giving up or surrendering."
      },
      "To make a quick decision under extreme pressure": {
        "en": "To choose rapidly in a crisis.",
        "bn": "চরম চাপের মুখে দ্রুত সিদ্ধান্ত নেওয়া।",
        "why": "Speed is not the core meaning; enduring hardship is."
      },
      "To show bravery in front of an enemy": {
        "en": "To display courage against adversaries.",
        "bn": "শত্রুর সামনে সাহসিকতা প্রদর্শন করা।",
        "why": "While it involves bravery, it is specifically about enduring unavoidable pain or difficulty."
      }
    }
  },
  {
    "id": "gextra-idiom-7",
    "difficulty": "hard",
    "targetWord": "at loggerheads",
    "prompt": "In the sentence: \"The management and the union remain at loggerheads over wage increases,\" what does \"at loggerheads\" mean?",
    "options": [
      "Confused and unable to reach a consensus",
      "Collaborating closely to solve a complex problem",
      "Engaged in a friendly negotiation process",
      "In stubborn dispute and strong disagreement"
    ],
    "correctIndex": 3,
    "explanation": "To be at loggerheads means to be in fierce, irreconcilable dispute or disagreement with someone.",
    "partOfSpeech": "idiom",
    "whyItFits": "Management and unions struggling over wages are locked in a persistent, stubborn conflict.",
    "optionMeta": {
      "In stubborn dispute and strong disagreement": {
        "en": "Engaged in a persistent and intractable conflict.",
        "bn": "একগুঁয়ে বিতর্ক ও তীব্র মতবিরোধে লিপ্ত।"
      },
      "Collaborating closely to solve a complex problem": {
        "en": "Working together harmoniously.",
        "bn": "একটি জটিল সমস্যা সমাধানের জন্য ঘনিষ্ঠভাবে সহযোগিতা করা।",
        "why": "This is the exact opposite of being in a bitter dispute."
      },
      "Engaged in a friendly negotiation process": {
        "en": "Talking peacefully to reach an agreement.",
        "bn": "একটি বন্ধুত্বপূর্ণ আলোচনার প্রক্রিয়ায় যুক্ত।",
        "why": "Loggerheads imply hostility and deadlock, not friendly talks."
      },
      "Confused and unable to reach a consensus": {
        "en": "Simply puzzled without conflict.",
        "bn": "বিভ্রান্ত এবং ঐক্যমতে পৌঁছাতে অক্ষম।",
        "why": "Confusion is different from an active, stubborn disagreement."
      }
    }
  },
  {
    "id": "gextra-idiom-8",
    "difficulty": "hard",
    "targetWord": "off the cuff",
    "prompt": "What does the expression \"off the cuff\" mean?",
    "options": [
      "Spoken or done without any preparation or rehearsal",
      "Formal and meticulously planned in advance",
      "Secretive and hidden from public view",
      "Discarded as useless or irrelevant"
    ],
    "correctIndex": 0,
    "explanation": "Off the cuff means improvised, extemporaneous, or spoken without prior preparation or notes.",
    "partOfSpeech": "idiom",
    "whyItFits": "It refers to impromptu remarks made on the spot.",
    "optionMeta": {
      "Spoken or done without any preparation or rehearsal": {
        "en": "Impromptu and spontaneous.",
        "bn": "কোনো পূর্ব প্রস্তুতি বা মহড়া ছাড়াই উচ্চারিত বা কৃত।"
      },
      "Formal and meticulously planned in advance": {
        "en": "Carefully structured and scripted.",
        "bn": "আনুষ্ঠানিক এবং আগে থেকেই নিখুঁতভাবে পরিকল্পিত।",
        "why": "This contradicts the spontaneous nature of off-the-cuff remarks."
      },
      "Secretive and hidden from public view": {
        "en": "Confidential and clandestine.",
        "bn": "গোপনীয় এবং সাধারণ দৃষ্টির আড়ালে রাখা।",
        "why": "It refers to spontaneity, not secrecy."
      },
      "Discarded as useless or irrelevant": {
        "en": "Thrown away because of no value.",
        "bn": "অকেজো বা অপ্রাসঙ্গিক হিসেবে ফেলে দেওয়া।",
        "why": "This confuses the idiom with literal cuffs or waste."
      }
    }
  },
  {
    "id": "gextra-idiom-9",
    "difficulty": "hard",
    "targetWord": "red herring",
    "prompt": "In a mystery novel, what is a \"red herring\"?",
    "options": [
      "A vital piece of physical evidence found at a crime scene",
      "A misleading clue or distraction intended to divert attention from the truth",
      "A dangerous suspect who turns out to be innocent",
      "A hidden message left behind by the antagonist"
    ],
    "correctIndex": 1,
    "explanation": "A red herring is something that misleads or distracts from a relevant or important issue, often used in mysteries to throw investigators off track.",
    "partOfSpeech": "idiom",
    "whyItFits": "It perfectly describes a false clue designed to confuse detectives and readers alike.",
    "optionMeta": {
      "A misleading clue or distraction intended to divert attention from the truth": {
        "en": "A deceptive distraction drawing focus away from the core issue.",
        "bn": "সত্য থেকে মনোযোগ সরিয়ে নেওয়ার উদ্দেশ্যে একটি বিভ্রান্তিকর সূত্র।"
      },
      "A vital piece of physical evidence found at a crime scene": {
        "en": "Crucial proof that solves a case.",
        "bn": "অপরাধের স্থান থেকে পাওয়া একটি অত্যন্ত গুরুত্বপূর্ণ আলামত।",
        "why": "A red herring is false and misleading, not vital or accurate proof."
      },
      "A dangerous suspect who turns out to be innocent": {
        "en": "A falsely accused individual.",
        "bn": "একজন বিপজ্জনক সন্দেহভাজন যে শেষ পর্যন্ত নির্দোষ প্রমাণিত হয়।",
        "why": "A suspect is a person, whereas a red herring is a clue or piece of information."
      },
      "A hidden message left behind by the antagonist": {
        "en": "A cryptic note from a villain.",
        "bn": "খলনায়কের রেখে যাওয়া কোনো গোপন বার্তা।",
        "why": "Cryptic messages are different from distracting false clues."
      }
    }
  },
  {
    "id": "gextra-idiom-10",
    "difficulty": "hard",
    "targetWord": "white elephant",
    "prompt": "What does the term \"white elephant\" refer to?",
    "options": [
      "A grand project that brings immense profit to its owner",
      "An extremely rare and valuable collector's item",
      "A possession that is useless or troublesome, costing more than it is worth",
      "A sacred animal worshipped in ancient traditions"
    ],
    "correctIndex": 2,
    "explanation": "A white elephant refers to a burdensome possession that costs a lot of money to maintain but provides little to no utility or value.",
    "partOfSpeech": "idiom",
    "whyItFits": "It highlights something expensive to keep up yet practically useless.",
    "optionMeta": {
      "A possession that is useless or troublesome, costing more than it is worth": {
        "en": "An expensive, burdensome item with no real utility.",
        "bn": "এমন কোনো জিনিস যা মূল্যহীন অথচ রক্ষণাবেক্ষণে অনেক খরচ হয়।"
      },
      "An extremely rare and valuable collector's item": {
        "en": "A precious artifact of high worth.",
        "bn": "খুবই দুর্লভ এবং মূল্যবান সংগ্রহযোগ্য বস্তু।",
        "why": "A white elephant has high maintenance costs without being truly valuable or useful."
      },
      "A grand project that brings immense profit to its owner": {
        "en": "A highly lucrative business venture.",
        "bn": "একটি বিশাল প্রকল্প যা এর মালিককে প্রচুর মুনাফা এনে দেয়।",
        "why": "It brings financial burden, not immense profit."
      },
      "A sacred animal worshipped in ancient traditions": {
        "en": "A revered creature in mythology.",
        "bn": "প্রাচীন ঐতিহ্যে পূজিত একটি পবিত্র প্রাণী।",
        "why": "While historically derived from royal gifts of albino elephants, the modern idiom means a financial burden."
      }
    }
  },
  {
    "id": "gextra-idiom-11",
    "difficulty": "hard",
    "targetWord": "swan song",
    "prompt": "In the sentence: \"The legendary guitarist announced that this winter tour will be his swan song,\" what does \"swan song\" mean?",
    "options": [
      "A sudden artistic comeback after a long hiatus",
      "A melodious song written in honor of a lost friend",
      "A collaborative musical project featuring multiple artists",
      "A final performance, appearance, or contribution before retirement or death"
    ],
    "correctIndex": 3,
    "explanation": "A swan song is the final performance, activity, or work of a person's career before they retire or pass away.",
    "partOfSpeech": "idiom",
    "whyItFits": "The winter tour represents the guitarist's final farewell performance.",
    "optionMeta": {
      "A final performance, appearance, or contribution before retirement or death": {
        "en": "A last farewell act of one's professional life.",
        "bn": "অবসর বা মৃত্যুর আগে শেষ পরিবেশনা বা অবদান।"
      },
      "A melodious song written in honor of a lost friend": {
        "en": "A musical tribute to someone who passed away.",
        "bn": "কোনো হারানো বন্ধুর স্মরণে রচিত সুরের গান।",
        "why": "It refers to a final act by the person themselves, not a tribute to another."
      },
      "A collaborative musical project featuring multiple artists": {
        "en": "An ensemble music album.",
        "bn": "একাধিক শিল্পীর সমন্বয়ে একটি যৌথ সঙ্গীত প্রকল্প।",
        "why": "Collaboration is not implied; it specifically means a final farewell work."
      },
      "A sudden artistic comeback after a long hiatus": {
        "en": "A triumphant return to the stage.",
        "bn": "দীর্ঘ বিরতির পর শিল্পের জগতে আকস্মিক প্রত্যাবর্তন।",
        "why": "A comeback is a return, whereas a swan song is a final departure."
      }
    }
  },
  {
    "id": "gextra-idiom-12",
    "difficulty": "hard",
    "targetWord": "carte blanche",
    "prompt": "What does the phrase \"carte blanche\" mean?",
    "options": [
      "Complete freedom to act as one wishes",
      "A strict set of rules that must be obeyed",
      "An official document granting travel rights",
      "A blank resignation letter signed in advance"
    ],
    "correctIndex": 0,
    "explanation": "Carte blanche translates from French as 'blank paper' and idiomatically means having full discretionary power or unconditional authority.",
    "partOfSpeech": "idiom",
    "whyItFits": "It signifies complete autonomy and permission to make any choice desired.",
    "optionMeta": {
      "Complete freedom to act as one wishes": {
        "en": "Unconditional authority and full discretion.",
        "bn": "নিজের ইচ্ছামতো কাজ করার পূর্ণ স্বাধীনতা।"
      },
      "A strict set of rules that must be obeyed": {
        "en": "Rigid regulations and guidelines.",
        "bn": "নিয়মকানুনের একটি কঠোর তালিকা যা মানতেই হবে।",
        "why": "This is the opposite of having freedom of action."
      },
      "An official document granting travel rights": {
        "en": "A passport or visa permit.",
        "bn": "ভ্রমণের অধিকার প্রদানকারী একটি আনুষ্ঠানিক নথি।",
        "why": "It is not limited to travel permits; it applies to general decision-making power."
      },
      "A blank resignation letter signed in advance": {
        "en": "A pre-signed termination document.",
        "bn": "আগে থেকেই স্বাক্ষরিত একটি খালি পদত্যাগপত্র।",
        "why": "This is a literal misconception of a paper document rather than the idiomatic power."
      }
    }
  },
  {
    "id": "gextra-idiom-13",
    "difficulty": "medium",
    "targetWord": "status quo",
    "prompt": "What does the phrase \"status quo\" mean in political or social contexts?",
    "options": [
      "A radical shift toward revolutionary reforms",
      "The existing state of affairs or current conditions",
      "The legal framework governing civil rights",
      "A historical document outlining past treaties"
    ],
    "correctIndex": 1,
    "explanation": "Status quo refers to the current, existing state of social, political, or economic conditions.",
    "partOfSpeech": "idiom",
    "whyItFits": "It maintains how things are currently set up without making changes.",
    "optionMeta": {
      "The existing state of affairs or current conditions": {
        "en": "The way things currently stand without alteration.",
        "bn": "বর্তমান অবস্থা বা বিদ্যমান পরিস্থিতি।"
      },
      "A radical shift toward revolutionary reforms": {
        "en": "A dramatic change in society.",
        "bn": "বিপ্লবী সংস্কারের দিকে একটি আমূল পরিবর্তন।",
        "why": "The status quo represents keeping things as they are, not making radical shifts."
      },
      "The legal framework governing civil rights": {
        "en": "Constitutional laws protecting citizens.",
        "bn": "নাগরিক অধিকার নিয়ন্ত্রণকারী আইনি কাঠামো।",
        "why": "It refers to current conditions broadly, not specifically legal frameworks."
      },
      "A historical document outlining past treaties": {
        "en": "Archival records of past agreements.",
        "bn": "অতীতের চুক্তিগুলোর বিবরণী সম্বলিত ঐতিহাসিক দলিল।",
        "why": "It has nothing to do with historical treaties."
      }
    }
  },
  {
    "id": "gextra-idiom-14",
    "difficulty": "medium",
    "targetWord": "wild goose chase",
    "prompt": "In the sentence: \"Looking for the lost keys in the entire forest turned out to be a wild goose chase,\" what does \"wild goose chase\" mean?",
    "options": [
      "An unexpected journey across difficult terrain",
      "A fast-paced adventure involving tracking animals",
      "A foolish and hopeless pursuit of something unattainable",
      "A pleasant walk through nature to clear one's mind"
    ],
    "correctIndex": 2,
    "explanation": "A wild goose chase is a futile, pointless search or pursuit for something that is impossible to find or achieve.",
    "partOfSpeech": "idiom",
    "whyItFits": "Searching an entire forest for keys is a hopeless and impractical effort.",
    "optionMeta": {
      "A foolish and hopeless pursuit of something unattainable": {
        "en": "A futile and frustrating endeavor.",
        "bn": "অর্জনা অসম্ভব এমন কিছুর একটি বোকামি ও আশাহীন অনুসন্ধান।"
      },
      "A fast-paced adventure involving tracking animals": {
        "en": "A wildlife hunting expedition.",
        "bn": "প্রাণী ট্র্যাকিংয়ের সাথে জড়িত একটি দ্রুতগতির অভিযান।",
        "why": "It is a metaphorical pursuit, not a literal hunt for geese."
      },
      "An unexpected journey across difficult terrain": {
        "en": "A harsh, unforeseen trip.",
        "bn": "কঠিন ভূখণ্ডের ওপর দিয়ে একটি অপ্রত্যাশিত যাত্রা।",
        "why": "The difficulty is in the futility of the search, not just the physical terrain."
      },
      "A pleasant walk through nature to clear one's mind": {
        "en": "A relaxing stroll outdoors.",
        "bn": "মন শান্ত করার জন্য প্রকৃতির মধ্যে দিয়ে একটি মনোরম হাঁটা।",
        "why": "A wild goose chase is frustrating and pointless, not relaxing or pleasant."
      }
    }
  },
  {
    "id": "gextra-idiom-15",
    "difficulty": "medium",
    "targetWord": "turn a blind eye",
    "prompt": "In the sentence: \"The supervisor chose to turn a blind eye to the minor infractions committed by the senior staff,\" what does \"turn a blind eye\" mean?",
    "options": [
      "To fail to notice important details due to carelessness",
      "To suffer from a sudden, temporary loss of eyesight",
      "To wear protective eyewear during a safety inspection",
      "To deliberately ignore a wrong action or wrongdoing"
    ],
    "correctIndex": 3,
    "explanation": "To turn a blind eye means to refuse to acknowledge or deliberately ignore something that you know is wrong.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 accurately captures the intentional overlooking of a rule violation or wrongdoing.",
    "optionMeta": {
      "To deliberately ignore a wrong action or wrongdoing": {
        "en": "To pretend not to notice an offense or violation",
        "bn": "কোনো ভুল কাজ বা অনিয়ম জেনেশুনে উপেক্ষা করা"
      },
      "To suffer from a sudden, temporary loss of eyesight": {
        "en": "To experience a medical issue with vision",
        "bn": "হঠাৎ করে চোখে সাময়িক দৃষ্টিশক্তি হারিয়ে ফেলা",
        "why": "This is a literal medical interpretation rather than the figurative idiom."
      },
      "To wear protective eyewear during a safety inspection": {
        "en": "To put on safety goggles or glasses",
        "bn": "নিরাপত্তা পরিদর্শনের সময় চোখে প্রতিরক্ষামূলক চশমা পরা",
        "why": "This misinterprets the phrase by taking the word blind literally in a physical context."
      },
      "To fail to notice important details due to carelessness": {
        "en": "To miss something purely by accident",
        "bn": "অসাবধানতার কারণে গুরুত্বপূর্ণ বিবরণ লক্ষ্য করতে ব্যর্থ হওয়া",
        "why": "Turning a blind eye is a conscious, deliberate choice, not accidental oversight."
      }
    }
  },
  {
    "id": "gextra-idiom-16",
    "difficulty": "medium",
    "targetWord": "read between the lines",
    "prompt": "In the sentence: \"Her polite email seemed friendly, but if you read between the lines, she was actually extremely angry,\" what does \"read between the lines\" mean?",
    "options": [
      "To understand the hidden meaning or underlying intent of something",
      "To proofread a document line by line for grammatical errors",
      "To decode secret messages written in invisible ink",
      "To skip boring passages in a lengthy legal contract"
    ],
    "correctIndex": 0,
    "explanation": "To read between the lines means to look for or discover a meaning that is implied rather than explicitly stated.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 accurately explains discerning implicit meanings or hidden messages.",
    "optionMeta": {
      "To understand the hidden meaning or underlying intent of something": {
        "en": "To grasp what is implied but not directly stated",
        "bn": "কোনো কিছুর অন্তর্নিহিত বা লুকানো অর্থ বুঝতে পারা"
      },
      "To proofread a document line by line for grammatical errors": {
        "en": "To check text carefully for typos",
        "bn": "ব্যাকরণগত ভুলের জন্য একটি নথির প্রতিটি লাইন প্রুফরিড করা",
        "why": "This is a literal interpretation of checking lines of text rather than interpreting subtle meaning."
      },
      "To decode secret messages written in invisible ink": {
        "en": "To reveal hidden cryptography",
        "bn": "অদৃশ্য কালিতে লেখা গোপন বার্তা ডিকোড করা",
        "why": "This is far too literal and treats the phrase as a spy thriller trope."
      },
      "To skip boring passages in a lengthy legal contract": {
        "en": "To read selectively and skim text",
        "bn": "দীর্ঘ আইনি চুক্তির বিরক্তিকর অংশগুলো এড়িয়ে যাওয়া",
        "why": "Skimming skips text, whereas reading between the lines requires deep scrutiny of implications."
      }
    }
  },
  {
    "id": "gextra-idiom-17",
    "difficulty": "hard",
    "targetWord": "miss the boat",
    "prompt": "In the sentence: \"He waited too long to apply for the scholarship and ended up missing the boat,\" what does \"miss the boat\" mean?",
    "options": [
      "To arrive late at a harbor and lose a scheduled voyage",
      "To fail to take advantage of an opportunity because of slow action",
      "To make a booking error when traveling by sea",
      "To misunderstand a metaphorical instruction given by a mentor"
    ],
    "correctIndex": 1,
    "explanation": "To miss the boat means to miss an opportunity because you were too slow to act or failed to take prompt advantage of it.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 correctly identifies the loss of an opportunity due to delayed action.",
    "optionMeta": {
      "To fail to take advantage of an opportunity because of slow action": {
        "en": "To lose a chance due to being too late or hesitant",
        "bn": "ধীরগতির কারণে সুযোগ হাতছাড়া করা"
      },
      "To arrive late at a harbor and lose a scheduled voyage": {
        "en": "To physically fail to board a watercraft",
        "bn": "বন্দরে দেরিতে পৌঁছে নির্ধারিত জলযান ধরতে ব্যর্থ হওয়া",
        "why": "This is a literal translation, whereas the idiom is primarily used for missed non-maritime opportunities."
      },
      "To make a booking error when traveling by sea": {
        "en": "To commit a reservation mistake for a cruise",
        "bn": "সমুদ্রপথে ভ্রমণের সময় বুকিং এ ভুল করা",
        "why": "Booking errors are logistical mistakes, not the intended meaning of the idiom."
      },
      "To misunderstand a metaphorical instruction given by a mentor": {
        "en": "To fail to comprehend guidance",
        "bn": "কোনো শিক্ষকের দেওয়া রূপক নির্দেশনা বুঝতে ব্যর্থ হওয়া",
        "why": "Misunderstanding is cognitive, whereas missing the boat is about failing to act in time."
      }
    }
  },
  {
    "id": "gextra-idiom-18",
    "difficulty": "hard",
    "targetWord": "hit the nail on the head",
    "prompt": "What does it mean when someone's analysis is said to \"hit the nail on the head\"?",
    "options": [
      "To build a structure with absolute precision and durability",
      "To cause severe physical injury through clumsiness",
      "To describe or find exactly the right answer or cause",
      "To make a forceful, aggressive point during an argument"
    ],
    "correctIndex": 2,
    "explanation": "To hit the nail on the head means to find or state the exact truth, or to be precisely right about something.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 accurately captures the precision of identifying the exact correct point or truth.",
    "optionMeta": {
      "To describe or find exactly the right answer or cause": {
        "en": "To be completely correct in an assessment",
        "bn": "সঠিক উত্তর বা কারণ একদম নিখুঁতভাবে চিহ্নিত করা"
      },
      "To cause severe physical injury through clumsiness": {
        "en": "To hurt oneself accidentally while doing carpentry",
        "bn": "অসাবধানতার কারণে গুরুতর শারীরিক আঘাত পাওয়া",
        "why": "This is a literal interpretation involving carpentry tools."
      },
      "To build a structure with absolute precision and durability": {
        "en": "To construct something flawlessly",
        "bn": "পরম নিখুঁত ও টেকসইভাবে কোনো কাঠামো তৈরি করা",
        "why": "Construction accuracy is not what the idiom represents in conversation."
      },
      "To make a forceful, aggressive point during an argument": {
        "en": "To emphasize a point aggressively in debate",
        "bn": "তর্কের সময় জোরালো ও আক্রমণাত্মকভাবে কোনো যুক্তি উপস্থাপন করা",
        "why": "It emphasizes accuracy rather than forcefulness or aggression."
      }
    }
  },
  {
    "id": "gextra-idiom-19",
    "difficulty": "hard",
    "targetWord": "break the ice",
    "prompt": "In the sentence: \"The host told a funny joke at the beginning of the seminar to break the ice,\" what does \"break the ice\" mean?",
    "options": [
      "To reveal a shocking and unexpected secret",
      "To shatter frozen water on a cold winter morning",
      "To start a hostile argument to clear the air",
      "To make people feel more relaxed and comfortable in a social setting"
    ],
    "correctIndex": 3,
    "explanation": "To break the ice means to do or say something to relieve tension or make people feel comfortable when meeting for the first time.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 accurately depicts easing social tension and encouraging conversation.",
    "optionMeta": {
      "To make people feel more relaxed and comfortable in a social setting": {
        "en": "To relieve tension and encourage friendly conversation among strangers",
        "bn": "সামাজিক পরিবেশে লোকজনকে স্বচ্ছন্দ ও আরামদায়ক করা"
      },
      "To shatter frozen water on a cold winter morning": {
        "en": "To crack ice physically",
        "bn": "শীতের সকালে বরফ ভাঙা",
        "why": "This is a literal interpretation of ice, ignoring the social idiom."
      },
      "To start a hostile argument to clear the air": {
        "en": "To initiate a conflict",
        "bn": "পরিবেশ পরিষ্কার করতে বা শত্রুভাবাপন্ন হতে কোনো ঝগড়া শুরু করা",
        "why": "Breaking the ice creates warmth and comfort, not hostility."
      },
      "To reveal a shocking and unexpected secret": {
        "en": "To disclose confidential information",
        "bn": "কোনো চমকপ্রদ ও অপ্রত্যাশিত গোপন তথ্য প্রকাশ করা",
        "why": "Revealing secrets is related to spilling beans, not easing initial social tension."
      }
    }
  },
  {
    "id": "gextra-idiom-20",
    "difficulty": "hard",
    "targetWord": "back to the drawing board",
    "prompt": "What does it mean when a team has to go \"back to the drawing board\"?",
    "options": [
      "To start again with a new plan after a previous attempt has failed",
      "To return to an architectural office to sketch a blueprint",
      "To cancel a project permanently due to lack of funds",
      "To review past financial records to find accounting errors"
    ],
    "correctIndex": 0,
    "explanation": "To go back to the drawing board means to start planning something all over again because a previous attempt failed.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 precisely captures starting fresh with a new strategy following a failure.",
    "optionMeta": {
      "To start again with a new plan after a previous attempt has failed": {
        "en": "To restart planning from scratch following a failure",
        "bn": "পূর্ববর্তী প্রচেষ্টা ব্যর্থ হওয়ার পর নতুন পরিকল্পনা নিয়ে পুনরায় শুরু করা"
      },
      "To return to an architectural office to sketch a blueprint": {
        "en": "To go back to physical drafting tables",
        "bn": "নকশা করার টেবিলে ফিরে গিয়ে ব্লুপ্রিন্ট আঁকা",
        "why": "This is a literal interpretation of drafting boards rather than the idiom's figurative meaning."
      },
      "To cancel a project permanently due to lack of funds": {
        "en": "To scrap an initiative entirely",
        "bn": "তহবিলের অভাবে চিরতরে একটি প্রকল্প বাতিল করা",
        "why": "Going back to the drawing board implies trying again with a new plan, not permanent abandonment."
      },
      "To review past financial records to find accounting errors": {
        "en": "To audit past accounts",
        "bn": "হিসাবের ভুল খুঁজে বের করতে অতীতের আর্থিক রেকর্ড পর্যালোচনা করা",
        "why": "Auditing accounts is unrelated to strategic re-planning."
      }
    }
  },
  {
    "id": "gextra-idiom-21",
    "difficulty": "hard",
    "targetWord": "leave no stone unturned",
    "prompt": "In the sentence: \"The detective promised to leave no stone unturned in her search for the missing evidence,\" what does \"leave no stone unturned\" mean?",
    "options": [
      "To search a physical garden by flipping heavy rocks",
      "To try every possible course of action to achieve a result",
      "To avoid missing any tiny detail during a standard audit",
      "To refuse to alter any aspect of a pre-existing plan"
    ],
    "correctIndex": 1,
    "explanation": "To leave no stone unturned means to try every possible method or course of action in order to find something or achieve a goal.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 perfectly mirrors conducting an exhaustive and thorough search or effort.",
    "optionMeta": {
      "To try every possible course of action to achieve a result": {
        "en": "To make an exhaustive and thorough effort",
        "bn": "কোনো ফল অর্জনের জন্য সম্ভাব্য সমস্ত উপায় বা পদক্ষেপ গ্রহণ করা"
      },
      "To search a physical garden by flipping heavy rocks": {
        "en": "To literally turn over garden stones",
        "bn": "ভারী পাথর উল্টে শারীরিক বাগান তল্লাশি করা",
        "why": "This is a literal interpretation of stones, missing the exhaustive metaphorical meaning."
      },
      "To avoid missing any tiny detail during a standard audit": {
        "en": "To check numbers carefully",
        "bn": "একটি সাধারণ অডিট চলাকালীন কোনো ছোট বিবরণ বাদ না দেওয়া",
        "why": "While thorough, it specifically applies to general courses of action and searches, not just audits."
      },
      "To refuse to alter any aspect of a pre-existing plan": {
        "en": "To remain completely rigid",
        "bn": "পূর্ব-বিদ্যমান পরিকল্পনার কোনো দিক পরিবর্তন করতে অস্বীকার করা",
        "why": "This contradicts the phrase, which implies flexibility in trying everything."
      }
    }
  },
  {
    "id": "gextra-idiom-22",
    "difficulty": "hard",
    "targetWord": "speak volumes",
    "prompt": "What does it mean when an action or event is said to \"speak volumes\"?",
    "options": [
      "To publish a large collection of books on a specific topic",
      "To make a very loud noise that can be heard from afar",
      "To convey a great deal of meaning or information without using words",
      "To talk continuously for hours without making sense"
    ],
    "correctIndex": 2,
    "explanation": "To speak volumes means to convey a strong, clear message or a great deal of information without using spoken words.",
    "partOfSpeech": "idiom",
    "whyItFits": "Option 0 correctly captures expressing profound meaning implicitly through actions or evidence.",
    "optionMeta": {
      "To convey a great deal of meaning or information without using words": {
        "en": "To communicate profound significance implicitly through actions",
        "bn": "শব্দ ব্যবহার না করে প্রচুর অর্থ বা তথ্য প্রকাশ করা"
      },
      "To make a very loud noise that can be heard from afar": {
        "en": "To produce massive volume in sound",
        "bn": "দূর থেকে শোনা যায় এমন খুব জোরে শব্দ করা",
        "why": "This confuses sound volume with the expressive meaning of the idiom."
      },
      "To publish a large collection of books on a specific topic": {
        "en": "To write multiple library volumes",
        "bn": "একটি নির্দিষ্ট বিষয়ে বইয়ের একটি বড় সংগ্রহ প্রকাশ করা",
        "why": "This misinterprets 'volumes' as books instead of expressive weight."
      },
      "To talk continuously for hours without making sense": {
        "en": "To ramble incoherently",
        "bn": "কোনো অর্থ ছাড়াই ঘণ্টার পর ঘণ্টা একটানা কথা বলা",
        "why": "Speaking volumes is about silent, powerful expression, not endless talking."
      }
    }
  },
  {
    "id": "gextra-idiom-23",
    "difficulty": "easy",
    "targetWord": "silver lining",
    "prompt": "Even though the flight was delayed for hours, the \"silver lining\" was that we got to spend extra time exploring the airport shops. What does \"silver lining\" mean?",
    "options": [
      "a decorative edge on a uniform",
      "a financial reimbursement for travel inconveniences",
      "a reflective material used in aviation",
      "a comforting or hopeful aspect of an otherwise desperate situation"
    ],
    "correctIndex": 3,
    "explanation": "A silver lining is a comforting or hopeful element found in a difficult, gloomy, or unpleasant situation.",
    "partOfSpeech": "idiom",
    "whyItFits": "It accurately denotes finding a positive aspect within a bad experience.",
    "optionMeta": {
      "a decorative edge on a uniform": {
        "en": "metallic trim on clothing",
        "bn": "পোশাকের আলংকারিক প্রান্ত",
        "why": "This is a literal interpretation of the words silver and lining."
      },
      "a comforting or hopeful aspect of an otherwise desperate situation": {
        "en": "a positive side to a bad event",
        "bn": "দুর্ভাগ্যের মধ্যেও আশার আলো বা ইতিবাচক দিক"
      },
      "a reflective material used in aviation": {
        "en": "shiny insulation for aircraft",
        "bn": "বিমান চালনায় ব্যবহৃত প্রতিফলক উপাদান",
        "why": "This is unrelated to the idiom's metaphorical meaning."
      },
      "a financial reimbursement for travel inconveniences": {
        "en": "compensation for delays",
        "bn": "যাত্রার অসুবিধার জন্য আর্থিক ক্ষতিপূরণ",
        "why": "This refers to compensation, not a hopeful aspect of a bad situation."
      }
    }
  }
];

export const GENERATED_EXTRA_ANALOGY: CuratedMCQItem[] = [
  {
    "id": "gextra-ana-1",
    "difficulty": "easy",
    "targetWord": "THERMOMETER : TEMPERATURE ::",
    "prompt": "THERMOMETER : TEMPERATURE ::",
    "options": [
      "ruler : weight",
      "barometer : pressure",
      "clock : distance",
      "scale : volume"
    ],
    "correctIndex": 1,
    "explanation": "A thermometer is an instrument used to measure temperature, just as a barometer is an instrument used to measure atmospheric pressure.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is instrument-to-measured property; a thermometer measures temperature and a barometer measures pressure.",
    "optionMeta": {
      "barometer : pressure": {
        "en": "an instrument measuring atmospheric pressure",
        "bn": "বায়ুমণ্ডলীয় চাপ মাপার যন্ত্র"
      },
      "ruler : weight": {
        "en": "a tool for measuring length used for weight",
        "bn": "ওজন মাপার জন্য দৈর্ঘ্যের মাপক",
        "why": "A ruler measures length, not weight."
      },
      "clock : distance": {
        "en": "a tool for time used for distance",
        "bn": "দূরত্ব মাপার জন্য ঘড়ি",
        "why": "A clock measures time, not distance."
      },
      "scale : volume": {
        "en": "a tool for mass used for volume",
        "bn": "আয়তন মাপার জন্য দাঁড়িপাল্লা",
        "why": "A scale measures weight or mass, not volume."
      }
    }
  },
  {
    "id": "gextra-ana-2",
    "difficulty": "easy",
    "targetWord": "APIARY : BEE ::",
    "prompt": "APIARY : BEE ::",
    "options": [
      "nest : spider",
      "kennel : cat",
      "stable : horse",
      "web : bird"
    ],
    "correctIndex": 2,
    "explanation": "An apiary is a place where bees are kept, just as a stable is a building where horses are kept.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is dwelling/shelter to its occupant; an apiary houses bees and a stable houses horses.",
    "optionMeta": {
      "stable : horse": {
        "en": "a building set apart for the lodging of horses",
        "bn": "ঘোড়ার থাকার স্থান বা ঘোড়াশাল"
      },
      "kennel : cat": {
        "en": "a shelter for a dog used for a cat",
        "bn": "বিড়ালের জন্য কুকুরের ঘর",
        "why": "A kennel is for dogs, not cats."
      },
      "nest : spider": {
        "en": "a structure made by birds used for a spider",
        "bn": "মাকড়সার জন্য পাখির বাসা",
        "why": "Spiders do not typically live in nests; webs are spun."
      },
      "web : bird": {
        "en": "a web made by a spider used for a bird",
        "bn": "পাখির জন্য মাকড়সার জাল",
        "why": "A web is built by spiders, not birds."
      }
    }
  },
  {
    "id": "gextra-ana-3",
    "difficulty": "easy",
    "targetWord": "SKELETON : BONE ::",
    "prompt": "SKELETON : BONE ::",
    "options": [
      "house : brick",
      "sentence : word",
      "book : author",
      "alphabet : letter"
    ],
    "correctIndex": 3,
    "explanation": "A skeleton is composed of bones, just as an alphabet is composed of letters.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is whole to its component parts; a skeleton consists of bones and an alphabet consists of letters.",
    "optionMeta": {
      "alphabet : letter": {
        "en": "a set of letters used in a language",
        "bn": "বর্ণমালা ও বর্ণ"
      },
      "sentence : word": {
        "en": "a set of words forming a grammatical unit",
        "bn": "বাক্য ও শব্দ",
        "why": "While a sentence is made of words, skeleton and bone represent a structural framework composed of fundamental units, analogous to an alphabet and its letters."
      },
      "book : author": {
        "en": "a written work and its creator",
        "bn": "বই এবং লেখক",
        "why": "An author creates a book, not part of its material composition."
      },
      "house : brick": {
        "en": "a building made of bricks",
        "bn": "বাড়ি এবং ইট",
        "why": "While bricks compose a house, alphabet and letter form an exhaustive system of fundamental units like bones to a skeleton."
      }
    }
  },
  {
    "id": "gextra-ana-4",
    "difficulty": "medium",
    "targetWord": "PAUCITY : DETHERS ::",
    "prompt": "PAUCITY : DEARTH ::",
    "options": [
      "abundance : surplus",
      "solitude : company",
      "weakness : strength",
      "brevity : length"
    ],
    "correctIndex": 0,
    "explanation": "Paucity and dearth are synonyms meaning scarcity or lack, just as abundance and surplus are synonyms meaning plenty.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is synonymity; paucity means the same as dearth, and abundance means the same as surplus.",
    "optionMeta": {
      "abundance : surplus": {
        "en": "a very large quantity of something",
        "bn": "প্রাচুর্য এবং উদ্বৃত্ত"
      },
      "solitude : company": {
        "en": "the state of being alone and companionship",
        "bn": "নিঃসঙ্গতা এবং সঙ্গী",
        "why": "Solitude and company are antonyms, not synonyms."
      },
      "weakness : strength": {
        "en": "lack of strength and physical power",
        "bn": "দুর্বলতা এবং শক্তি",
        "why": "Weakness and strength are antonyms."
      },
      "brevity : length": {
        "en": "conciseness and measurement of distance",
        "bn": "সংক্ষিপ্ততা এবং দৈর্ঘ্য",
        "why": "Brevity relates to shortness, not matching the direct synonym pair."
      }
    }
  },
  {
    "id": "gextra-ana-5",
    "difficulty": "medium",
    "targetWord": "EPHEMERAL : TRANSIENT ::",
    "prompt": "EPHEMERAL : TRANSIENT ::",
    "options": [
      "volatile : stable",
      "perpetual : eternal",
      "lucid : obscure",
      "fickle : steadfast"
    ],
    "correctIndex": 1,
    "explanation": "Ephemeral and transient are synonyms meaning short-lived, just as perpetual and eternal are synonyms meaning lasting forever.",
    "partOfSpeech": "adjective",
    "whyItFits": "Both word pairs represent synonymous adjectives denoting duration (short-lived and everlasting respectively).",
    "optionMeta": {
      "perpetual : eternal": {
        "en": "never ending or changing",
        "bn": "চিরস্থায়ী এবং অনন্ত"
      },
      "volatile : stable": {
        "en": "liable to change rapidly and firmly fixed",
        "bn": "উদ্বায়ী এবং স্থিতিশীল",
        "why": "Volatile and stable are antonyms."
      },
      "lucid : obscure": {
        "en": "expressed clearly and not discovered/uncertain",
        "bn": "স্পষ্ট এবং অস্পষ্ট",
        "why": "Lucid and obscure are antonyms."
      },
      "fickle : steadfast": {
        "en": "changing frequently and resolutely committed",
        "bn": "চঞ্চল এবং অটল",
        "why": "Fickle and steadfast are antonyms."
      }
    }
  },
  {
    "id": "gextra-ana-6",
    "difficulty": "medium",
    "targetWord": "OBDURATE : COMPASSION ::",
    "prompt": "OBDURATE : COMPASSION ::",
    "options": [
      "arrogant : pride",
      "gullible : credulity",
      "melancholy : joy",
      "audacious : courage"
    ],
    "correctIndex": 2,
    "explanation": "An obdurate person lacks compassion, just as a melancholy person lacks joy.",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship is a character trait paired with a quality they crucially lack; obdurate means stubborn and unfeeling, lacking compassion.",
    "optionMeta": {
      "melancholy : joy": {
        "en": "a feeling of pensive sadness and a feeling of great pleasure",
        "bn": "বিষণ্ণতা এবং আনন্দ"
      },
      "gullible : credulity": {
        "en": "easily persuaded and a tendency to be ready to believe",
        "bn": "সহজবিশ্বাসী এবং প্রবণতা",
        "why": "Gullible people possess high credulity, not a lack of it."
      },
      "arrogant : pride": {
        "en": "having an exaggerated sense of one's own value and a feeling of deep pleasure",
        "bn": "অহংকারী এবং গর্ব",
        "why": "Arrogant people possess an excess of pride."
      },
      "audacious : courage": {
        "en": "showing a willingness to take surprisingly bold risks and bravery",
        "bn": "দুসাহসী এবং সাহস",
        "why": "Audacious individuals possess courage."
      }
    }
  },
  {
    "id": "gextra-ana-7",
    "difficulty": "medium",
    "targetWord": "ZOOLOGY : ANIMALS ::",
    "prompt": "ZOOLOGY : ANIMALS ::",
    "options": [
      "botany : rocks",
      "cardiology : plants",
      "geology : stars",
      "pediatrics : children"
    ],
    "correctIndex": 3,
    "explanation": "Zoology is the scientific study of animals, just as pediatrics is the branch of medicine concerned with children.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is study/field to its subject matter; zoology studies animals and pediatrics treats children.",
    "optionMeta": {
      "pediatrics : children": {
        "en": "the branch of medicine dealing with children",
        "bn": "শিশুচিকিৎসাবিজ্ঞান এবং শিশু"
      },
      "cardiology : plants": {
        "en": "the study of the heart used with plants",
        "bn": "হৃৎপিণ্ডের চিকিৎসাবিজ্ঞান এবং উদ্ভিদ",
        "why": "Cardiology studies the heart, not plants."
      },
      "geology : stars": {
        "en": "the study of the earth used with stars",
        "bn": "ভূত্ত্বক বিজ্ঞান এবং নক্ষত্র",
        "why": "Geology studies the Earth, not stars."
      },
      "botany : rocks": {
        "en": "the study of plants used with rocks",
        "bn": "উদ্ভিদবিজ্ঞান এবং শিলা",
        "why": "Botany studies plants, not rocks."
      }
    }
  },
  {
    "id": "gextra-ana-8",
    "difficulty": "medium",
    "targetWord": "MERCURIAL : MOOD ::",
    "prompt": "MERCURIAL : MOOD ::",
    "options": [
      "capricious : behavior",
      "stolid : emotion",
      "dogmatic : flexibility",
      "pious : sin"
    ],
    "correctIndex": 0,
    "explanation": "Mercurial describes someone whose mood changes unpredictably, just as capricious describes someone whose behavior changes unpredictably.",
    "partOfSpeech": "adjective",
    "whyItFits": "Mercurial characterizes unpredictable shifts in mood, matching capricious characterizing unpredictable shifts in behavior.",
    "optionMeta": {
      "capricious : behavior": {
        "en": "given to sudden and unaccountable changes of mood or behavior",
        "bn": "খেয়ালী এবং আচরণ"
      },
      "stolid : emotion": {
        "en": "calm and dependable showing little emotion",
        "bn": "ভাবলেশহীন এবং আবেগ",
        "why": "Stolid means lacking emotional expression, whereas mercurial means having erratic moods."
      },
      "dogmatic : flexibility": {
        "en": "inclined to lay down principles as incontrovertibly true and adaptability",
        "bn": "গোঁড়া এবং নমনীয়তা",
        "why": "Dogmatic implies a lack of flexibility."
      },
      "pious : sin": {
        "en": "devoutly religious and an immoral act",
        "bn": "ধার্মিক এবং পাপ",
        "why": "Pious describes devotion to religion, not changing behavior."
      }
    }
  },
  {
    "id": "gextra-ana-9",
    "difficulty": "hard",
    "targetWord": "SOPORIFIC : ALERTNESS ::",
    "prompt": "SOPORIFIC : ALERTNESS ::",
    "options": [
      "stimulant : energy",
      "anesthetic : sensation",
      "nutrient : growth",
      "antidote : poison"
    ],
    "correctIndex": 1,
    "explanation": "A soporific induces sleep and thereby destroys or removes alertness, just as an anesthetic induces numbness and removes sensation.",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship is agent to the state it suppresses or eliminates; soporific removes alertness and anesthetic removes sensation.",
    "optionMeta": {
      "anesthetic : sensation": {
        "en": "a substance that induces insensitivity to pain",
        "bn": "চেতনানাশক এবং অনুভূতি"
      },
      "stimulant : energy": {
        "en": "a substance that raises levels of physiological activity",
        "bn": "উত্তেজক এবং শক্তি",
        "why": "A stimulant increases energy, rather than removing it."
      },
      "nutrient : growth": {
        "en": "a substance providing nourishment essential for growth",
        "bn": "পুষ্টিকর উপাদান এবং বৃদ্ধি",
        "why": "A nutrient promotes growth, rather than reducing it."
      },
      "antidote : poison": {
        "en": "a medicine that takes away the effects of a poison",
        "bn": "বিষের প্রতিষেধক এবং বিষ",
        "why": "An antidote neutralizes a poison, but anesthetic directly parallels the sensory suppression of soporific."
      }
    }
  },
  {
    "id": "gextra-ana-10",
    "difficulty": "hard",
    "targetWord": "DISSEMINATE : INFORMATION ::",
    "prompt": "DISSEMINATE : INFORMATION ::",
    "options": [
      "suppress : truth",
      "hoard : wealth",
      "foment : unrest",
      "conserve : energy"
    ],
    "correctIndex": 2,
    "explanation": "To disseminate is to spread or scatter information widely, just as to foment is to instigate or spread unrest.",
    "partOfSpeech": "verb",
    "whyItFits": "The relationship is an action verb paired with the abstract entity it actively spreads or propagates.",
    "optionMeta": {
      "foment : unrest": {
        "en": "instigate or stir up an undesirable or violent sentiment",
        "bn": "উস্কে দেওয়া এবং অশান্তি"
      },
      "hoard : wealth": {
        "en": "amass money or valued objects and hide or store away",
        "bn": "জমা করা এবং সম্পদ",
        "why": "Hoarding means storing away, whereas dissemination means scattering widely."
      },
      "suppress : truth": {
        "en": "forcibly put an end to or prevent the development of",
        "bn": "চাপিয়ে রাখা এবং সত্য",
        "why": "Suppressing is an antonym to disseminating."
      },
      "conserve : energy": {
        "en": "protect from harm or destruction",
        "bn": "সংরক্ষণ করা এবং শক্তি",
        "why": "Conserving means saving or retaining, not spreading widely."
      }
    }
  },
  {
    "id": "gextra-ana-11",
    "difficulty": "hard",
    "targetWord": "OSTENTATIOUS : SHOWY ::",
    "prompt": "OSTENTATIOUS : SHOWY ::",
    "options": [
      "ambiguous : clear",
      "belligerent : peaceful",
      "pusillanimous : brave",
      "pusillanimous : cowardly"
    ],
    "correctIndex": 3,
    "explanation": "Ostentatious and showy are synonyms meaning designed to impress or attract notice, just as pusillanimous and cowardly are synonyms meaning lacking courage.",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship is synonymity between descriptive adjectives.",
    "optionMeta": {
      "pusillanimous : cowardly": {
        "en": "showing a lack of courage or determination",
        "bn": "ভীতু এবং কাপুরুষোচিত"
      },
      "belligerent : peaceful": {
        "en": "hostile and aggressive, and free from disturbance",
        "bn": "যুদ্ধংদেহী এবং শান্তিপূর্ণ",
        "why": "Belligerent and peaceful are antonyms."
      },
      "pusillanimous : brave": {
        "en": "timid and ready to face and endure danger",
        "bn": "ভীতু এবং সাহসী",
        "why": "Pusillanimous and brave are antonyms."
      },
      "ambiguous : clear": {
        "en": "open to more than one interpretation and easy to perceive",
        "bn": "অস্পষ্ট এবং স্পষ্ট",
        "why": "Ambiguous and clear are antonyms."
      }
    }
  },
  {
    "id": "gextra-ana-12",
    "difficulty": "hard",
    "targetWord": "MENDACIOUS : TRUTH ::",
    "prompt": "MENDACIOUS : TRUTH ::",
    "options": [
      "spurious : authenticity",
      "veracious : honesty",
      "copious : scarcity",
      "audacious : boldness"
    ],
    "correctIndex": 0,
    "explanation": "A mendacious person or statement lacks truth (lying/false), just as a spurious item lacks authenticity (fake/counterfeit).",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship pairs an adjective indicating falsity or fakeness with the quality or property it crucially lacks.",
    "optionMeta": {
      "spurious : authenticity": {
        "en": "not being what it purports to be and the quality of being authentic",
        "bn": "জাল এবং সত্যতা"
      },
      "veracious : honesty": {
        "en": "speaking or representing the truth and the quality of being honest",
        "bn": "সত্যপরায়ণ এবং সততা",
        "why": "Veracious possesses honesty, whereas mendacious lacks truth."
      },
      "copious : scarcity": {
        "en": "abundant in supply or quantity and the state of being scarce",
        "bn": "প্রচুর এবং স্বল্পতা",
        "why": "Copious and scarcity are mismatched in direct property-lacking logic."
      },
      "audacious : boldness": {
        "en": "showing a willingness to take bold risks and the quality of being daring",
        "bn": "দুসাহসী এবং সাহসিকতা",
        "why": "Audacious possesses boldness."
      }
    }
  },
  {
    "id": "gextra-ana-13",
    "difficulty": "medium",
    "targetWord": "TACITURN : TALK ::",
    "prompt": "TACITURN : TALK ::",
    "options": [
      "loquacious : speak",
      "parsimonious : spend",
      "gregarious : hide",
      "fastidious : eat"
    ],
    "correctIndex": 1,
    "explanation": "A taciturn person is reserved and reluctant to talk, just as a parsimonious person is extremely unwilling to spend money.",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship is a character trait characterized by strict restraint or withholding of a specific action (talking and spending respectively).",
    "optionMeta": {
      "parsimonious : spend": {
        "en": "unwilling to spend money or use resources",
        "bn": "কৃপণ এবং ব্যয় করা"
      },
      "loquacious : speak": {
        "en": "tending to talk a great deal and to utter words",
        "bn": "বাচাল এবং কথা বলা",
        "why": "A loquacious person loves to speak, unlike taciturn which means reluctant to talk."
      },
      "gregarious : hide": {
        "en": "fond of company and to conceal oneself",
        "bn": "মিশুক এবং লুকিয়ে থাকা",
        "why": "Gregarious means sociable, not necessarily related to hiding."
      },
      "fastidious : eat": {
        "en": "very attentive to and concerned about accuracy and detail, and to consume food",
        "bn": "খুঁতখুঁতে এবং খাওয়া",
        "why": "Fastidious means meticulous, not specifically withholding eating."
      }
    }
  },
  {
    "id": "gextra-ana-14",
    "difficulty": "easy",
    "targetWord": "SCALPEL : SURGEON",
    "prompt": "SCALPEL : SURGEON ::",
    "options": [
      "wheel : driver",
      "book : reader",
      "brush : painter",
      "pen : paper"
    ],
    "correctIndex": 2,
    "explanation": "A scalpel is a primary tool used by a surgeon in their profession.",
    "partOfSpeech": "noun",
    "whyItFits": "A scalpel is the quintessential tool used by a surgeon to perform operations, just as a brush is the primary tool used by a painter to create art.",
    "optionMeta": {
      "brush : painter": {
        "en": "tool used by an artist",
        "bn": "শিল্পী কর্তৃক ব্যবহৃত তুলি"
      },
      "book : reader": {
        "en": "object read by someone",
        "bn": "পাঠক কর্তৃক পঠিত বই",
        "why": "A book is read by a reader, not used as a specialized professional tool to perform work."
      },
      "wheel : driver": {
        "en": "component of a vehicle",
        "bn": "গাড়ির অংশ",
        "why": "A wheel is a component of a vehicle operated by a driver, not a handheld professional instrument."
      },
      "pen : paper": {
        "en": "instrument and surface",
        "bn": "কলম এবং কাগজ",
        "why": "A pen is used on paper, representing an instrument and its medium, not an instrument and its wielder."
      }
    }
  },
  {
    "id": "gextra-ana-15",
    "difficulty": "easy",
    "targetWord": "ARCHIPELAGO : ISLAND",
    "prompt": "ARCHIPELAGO : ISLAND ::",
    "options": [
      "ocean : wave",
      "mountain : peak",
      "forest : tree",
      "constellation : star"
    ],
    "correctIndex": 3,
    "explanation": "An archipelago is a group or chain of islands.",
    "partOfSpeech": "noun",
    "whyItFits": "An archipelago is composed of a collection of islands, just as a constellation is composed of a collection of stars.",
    "optionMeta": {
      "constellation : star": {
        "en": "group of stars",
        "bn": "নক্ষত্রপুঞ্জ"
      },
      "mountain : peak": {
        "en": "elevation and summit",
        "bn": "পাহাড় এবং চূড়া",
        "why": "A peak is a part of a mountain, whereas an archipelago is a collection of multiple distinct islands."
      },
      "forest : tree": {
        "en": "collection of trees",
        "bn": "বন এবং গাছ",
        "why": "While a forest is made of trees, a constellation matches the geographical group-to-member relationship of an archipelago more precisely."
      },
      "ocean : wave": {
        "en": "body of water and movement",
        "bn": "সমুদ্র এবং ঢেউ",
        "why": "Waves are disturbances on the surface of an ocean, not the fundamental constituent units."
      }
    }
  },
  {
    "id": "gextra-ana-16",
    "difficulty": "medium",
    "targetWord": "VACCINE : IMMUNITY",
    "prompt": "VACCINE : IMMUNITY ::",
    "options": [
      "exercise : strength",
      "study : ignorance",
      "medicine : disease",
      "food : hunger"
    ],
    "correctIndex": 0,
    "explanation": "A vaccine is administered to produce immunity against a disease.",
    "partOfSpeech": "noun",
    "whyItFits": "A vaccine is designed to induce immunity, just as regular exercise is undertaken to build physical strength.",
    "optionMeta": {
      "exercise : strength": {
        "en": "activity and resulting power",
        "bn": "ব্যায়াম এবং শক্তি"
      },
      "study : ignorance": {
        "en": "learning versus lack of knowledge",
        "bn": "অধ্যয়ন এবং অজ্ঞতা",
        "why": "Study reduces ignorance rather than producing a positive condition like immunity."
      },
      "medicine : disease": {
        "en": "treatment and affliction",
        "bn": "ওষুধ এবং রোগ",
        "why": "Medicine combats disease, whereas a vaccine prevents it by conferring immunity."
      },
      "food : hunger": {
        "en": "sustenance and deficiency state",
        "bn": "খাবার এবং ক্ষুধা",
        "why": "Food satisfies hunger, whereas a vaccine actively builds a protective biological state."
      }
    }
  },
  {
    "id": "gextra-ana-17",
    "difficulty": "medium",
    "targetWord": "COMPASS : NAVIGATION",
    "prompt": "COMPASS : NAVIGATION ::",
    "options": [
      "thermometer : temperature",
      "stethoscope : auscultation",
      "chronometer : time",
      "telescope : astronomy"
    ],
    "correctIndex": 1,
    "explanation": "A compass is an instrument used specifically for navigation.",
    "partOfSpeech": "noun",
    "whyItFits": "A compass is a navigational instrument used to guide direction, just as a stethoscope is a medical instrument used for auscultation (listening to internal sounds).",
    "optionMeta": {
      "thermometer : temperature": {
        "en": "device and measured property",
        "bn": "তাপমাত্রা মাপার যন্ত্র",
        "why": "A thermometer measures temperature, whereas a compass is used actively to perform navigation."
      },
      "telescope : astronomy": {
        "en": "instrument and field of study",
        "bn": "দূরবীক্ষণ যন্ত্র এবং জ্যোতির্বিজ্ঞান",
        "why": "A telescope is used in astronomy, but a compass is an active process tool rather than a field study tool."
      },
      "chronometer : time": {
        "en": "device and abstract concept",
        "bn": "সময় মাপার যন্ত্র",
        "why": "A chronometer measures time, whereas a compass directs movement."
      },
      "stethoscope : auscultation": {
        "en": "instrument and medical action",
        "bn": "স্টেথোস্কোপ এবং শ্রবণ পরীক্ষা"
      }
    }
  },
  {
    "id": "gextra-ana-18",
    "difficulty": "medium",
    "targetWord": "LETHARGY : ENERGY",
    "prompt": "LETHARGY : ENERGY ::",
    "options": [
      "wealth : poverty",
      "chaos : order",
      "apathy : emotion",
      "noise : sound"
    ],
    "correctIndex": 2,
    "explanation": "Lethargy is a state characterized by a severe lack of energy.",
    "partOfSpeech": "noun",
    "whyItFits": "Lethargy is the complete deficiency of energy, just as apathy is the complete deficiency of emotion or enthusiasm.",
    "optionMeta": {
      "apathy : emotion": {
        "en": "lack of feeling",
        "bn": "আবেগহীনতা"
      },
      "chaos : order": {
        "en": "complete disorder",
        "bn": "অরাজকতা এবং শৃঙ্খলা",
        "why": "Chaos is the absence of order, but apathy-emotion is a direct psychological state parallel."
      },
      "wealth : poverty": {
        "en": "financial opposites",
        "bn": "সম্পদ এবং দারিদ্র্য",
        "why": "These are antonyms rather than a trait and its lacking attribute."
      },
      "noise : sound": {
        "en": "loud disturbance",
        "bn": "কোলাহল এবং শব্দ",
        "why": "Noise is a type of sound, not a lack of it."
      }
    }
  },
  {
    "id": "gextra-ana-19",
    "difficulty": "medium",
    "targetWord": "CATERPILLAR : BUTTERFLY",
    "prompt": "CATERPILLAR : BUTTERFLY ::",
    "options": [
      "larva : mosquito",
      "kitten : cat",
      "seed : plant",
      "tadpole : frog"
    ],
    "correctIndex": 3,
    "explanation": "A caterpillar is the larval developmental stage of a butterfly.",
    "partOfSpeech": "noun",
    "whyItFits": "A caterpillar transforms through metamorphosis into a butterfly, just as a tadpole transforms into a frog.",
    "optionMeta": {
      "tadpole : frog": {
        "en": "larva and adult amphibian",
        "bn": "ব্যাঙাচি এবং ব্যাঙ"
      },
      "kitten : cat": {
        "en": "young and adult mammal",
        "bn": "বিড়ালছানা এবং বিড়াল",
        "why": "A kitten is an immature mammal that grows directly without undergoing biological metamorphosis."
      },
      "seed : plant": {
        "en": "embryo and flora",
        "bn": "বীজ এবং উদ্ভিদ",
        "why": "A seed grows into a plant, but it is not a mobile larval stage undergoing structural metamorphosis."
      },
      "larva : mosquito": {
        "en": "stage and insect",
        "bn": "লার্ভা এবং মশা",
        "why": "This is too general; tadpole to frog mirrors the specific animal metamorphosis life stage best."
      }
    }
  },
  {
    "id": "gextra-ana-20",
    "difficulty": "hard",
    "targetWord": "PHILATELIST : STAMPS",
    "prompt": "PHILATELIST : STAMPS ::",
    "options": [
      "numismatist : coins",
      "astronomer : stars",
      "botanist : animals",
      "linguist : numbers"
    ],
    "correctIndex": 0,
    "explanation": "A philatelist is a person who collects or studies stamps.",
    "partOfSpeech": "noun",
    "whyItFits": "A philatelist specializes in the collection and study of stamps, just as a numismatist specializes in coins.",
    "optionMeta": {
      "numismatist : coins": {
        "en": "coin collector",
        "bn": "মুদ্রাতত্ত্ববিদ বা মুদ্রা সংগ্রাহক"
      },
      "astronomer : stars": {
        "en": "scientist studying celestial bodies",
        "bn": "জ্যোতির্বিজ্ঞানী",
        "why": "An astronomer studies celestial bodies rather than collecting them as a hobbyist or specialist archivist."
      },
      "botanist : animals": {
        "en": "plant scientist and fauna",
        "bn": "উদ্ভিদবিদ এবং প্রাণী",
        "why": "A botanist studies plants, making this option factually mismatched."
      },
      "linguist : numbers": {
        "en": "language expert and digits",
        "bn": "ভাষাবিদ এবং সংখ্যা",
        "why": "A linguist studies language, not numbers."
      }
    }
  },
  {
    "id": "gextra-ana-21",
    "difficulty": "easy",
    "targetWord": "ARID : PARCHED",
    "prompt": "ARID : PARCHED ::",
    "options": [
      "humid : dry",
      "frigid : freezing",
      "warm : boiling",
      "dark : bright"
    ],
    "correctIndex": 1,
    "explanation": "Arid means extremely dry; parched is an intensive degree of dry.",
    "partOfSpeech": "adjective",
    "whyItFits": "Arid describes extreme dryness, just as frigid describes extreme cold or freezing temperatures.",
    "optionMeta": {
      "frigid : freezing": {
        "en": "extremely cold",
        "bn": "অত্যন্ত ঠান্ডা বা হিমায়িত"
      },
      "humid : dry": {
        "en": "moist versus lacking moisture",
        "bn": "আর্দ্র এবং শুষ্ক",
        "why": "These are antonyms."
      },
      "warm : boiling": {
        "en": "hot and bubbling",
        "bn": "উষ্ণ এবং ফুটন্ত",
        "why": "Warm is mild, whereas arid is intense; the intensity scale does not align correctly."
      },
      "dark : bright": {
        "en": "light opposites",
        "bn": "অন্ধকার এবং উজ্জ্বল",
        "why": "These are antonyms."
      }
    }
  },
  {
    "id": "gextra-ana-22",
    "difficulty": "medium",
    "targetWord": "EPHEMERAL : TIME",
    "prompt": "EPHEMERAL : TIME ::",
    "options": [
      "valuable : cost",
      "frequent : duration",
      "local : space",
      "massive : weight"
    ],
    "correctIndex": 2,
    "explanation": "Ephemeral means lasting for a very short time.",
    "partOfSpeech": "adjective",
    "whyItFits": "Ephemeral relates to a very short duration of time, just as local relates to a restricted region of space.",
    "optionMeta": {
      "local : space": {
        "en": "restricted area",
        "bn": "স্থানীয় এবং স্থান"
      },
      "frequent : duration": {
        "en": "repeated often and length",
        "bn": "ঘন ঘন এবং সময়কাল",
        "why": "Frequent relates to frequency rather than spatial or temporal limitation bounds."
      },
      "valuable : cost": {
        "en": "expensive and price",
        "bn": "মূল্যবান এবং খরচ",
        "why": "Valuable describes high worth, not spatial or temporal limitation."
      },
      "massive : weight": {
        "en": "heavy and heaviness measure",
        "bn": "বিশাল এবং ওজন",
        "why": "Massive describes large scale, not localized bounds."
      }
    }
  },
  {
    "id": "gextra-ana-23",
    "difficulty": "easy",
    "targetWord": "CHISEL : SCULPTOR ::",
    "prompt": "CHISEL : SCULPTOR ::",
    "options": [
      "scalpel : patient",
      "pen : writer",
      "brush : easel",
      "hammer : carpenter"
    ],
    "correctIndex": 3,
    "explanation": "A chisel is a tool used by a sculptor to shape materials. Similarly, a hammer is a primary tool used by a carpenter.",
    "partOfSpeech": "noun : noun",
    "whyItFits": "The relationship is worker and their essential tool. A sculptor uses a chisel, and a carpenter uses a hammer.",
    "optionMeta": {
      "hammer : carpenter": {
        "en": "A hand tool with a heavy head used for pounding, used by a woodworker.",
        "bn": "হাতুড়ি : কাঠমিস্ত্রি"
      },
      "pen : writer": {
        "en": "An instrument for writing, used by an author.",
        "bn": "কলম : লেখক",
        "why": "While a pen is a tool for a writer, the hammer-carpenter pairing aligns more directly with the physical crafting nature of a chisel and sculptor."
      },
      "brush : easel": {
        "en": "An artist's tool paired with a wooden frame for holding canvas.",
        "bn": "তুলি : চিত্রফলক",
        "why": "An easel is a surface or stand, not the worker who uses the brush."
      },
      "scalpel : patient": {
        "en": "A surgical knife paired with the person undergoing treatment.",
        "bn": "স্ক্যালপেল : রোগী",
        "why": "A patient is operated on using a scalpel, not the person wielding the tool."
      }
    }
  },
  {
    "id": "gextra-ana-24",
    "difficulty": "medium",
    "targetWord": "ALACRITY : HESITATION ::",
    "prompt": "ALACRITY : HESITATION ::",
    "options": [
      "solicitude : indifference",
      "audacity : boldness",
      "candor : honesty",
      "fervor : passion"
    ],
    "correctIndex": 0,
    "explanation": "Alacrity means brisk and cheerful readiness, which is the exact opposite of hesitation. Solicitude means care or concern, which is the opposite of indifference.",
    "partOfSpeech": "noun : noun",
    "whyItFits": "Antonym noun pair: the words represent opposing human psychological attitudes or states.",
    "optionMeta": {
      "solicitude : indifference": {
        "en": "Care or concern paired with lack of interest or sympathy.",
        "bn": "উৎকণ্ঠা : উদাসীনতা"
      },
      "audacity : boldness": {
        "en": "A willingness to take bold risks paired with daring behavior.",
        "bn": "সাহসিকতা : বীরত্ব",
        "why": "These are synonyms rather than antonyms."
      },
      "candor : honesty": {
        "en": "The quality of being open and honest in expression.",
        "bn": "সরলতা : সততা",
        "why": "These words share a synonymous semantic meaning."
      },
      "fervor : passion": {
        "en": "Intense and passionate feeling.",
        "bn": "উত্তেজনা : আবেগ",
        "why": "Fervor and passion are synonymous terms."
      }
    }
  },
  {
    "id": "gextra-ana-25",
    "difficulty": "medium",
    "targetWord": "OBDURATE : PERSUASION ::",
    "prompt": "OBDURATE : PERSUASION ::",
    "options": [
      "flexible : bendability",
      "vulnerable : protection",
      "fragile : breakability",
      "pliant : yielding"
    ],
    "correctIndex": 1,
    "explanation": "Obdurate means stubbornly refusing to change one's opinion, making someone completely resistant to persuasion. Vulnerable means exposed to the possibility of being harmed, making someone resistant or lacking protection.",
    "partOfSpeech": "adjective : noun",
    "whyItFits": "The adjective describes a state of absolute resistance or immunity to the noun action.",
    "optionMeta": {
      "vulnerable : protection": {
        "en": "Open to attack or damage, lacking safety measures.",
        "bn": "সংবেদনশীল : সুরক্ষা"
      },
      "flexible : bendability": {
        "en": "Capable of bending easily without breaking.",
        "bn": "নমনীয় : নমনীয়তা",
        "why": "Flexible possesses bendability rather than resisting it."
      },
      "fragile : breakability": {
        "en": "Easily broken or damaged.",
        "bn": "ভঙ্গুর : ভঙ্গুরতা",
        "why": "Fragile is characterized by and prone to breakability."
      },
      "pliant : yielding": {
        "en": "Easily bent or influenced.",
        "bn": "নমনীয় : নমনীয়",
        "why": "Pliant means yielding, representing matching properties rather than resistance."
      }
    }
  },
  {
    "id": "gextra-ana-26",
    "difficulty": "hard",
    "targetWord": "CALUMNY : REPUTATION ::",
    "prompt": "CALUMNY : REPUTATION ::",
    "options": [
      "encomium : praise",
      "panacea : disease",
      "sabotage : property",
      "elegy : sadness"
    ],
    "correctIndex": 2,
    "explanation": "Calumny is the making of false and defamatory statements in order to damage someone's reputation. Sabotage is the deliberate destruction or damage of property.",
    "partOfSpeech": "noun : noun",
    "whyItFits": "Destructive action paired with the specific target entity that suffers damage from that action.",
    "optionMeta": {
      "encomium : praise": {
        "en": "A speech or piece of writing that praises highly.",
        "bn": "প্রশংসামূলক বক্তৃতা : প্রশংসা",
        "why": "Encomium is a form of praise, establishing a synonymous or constructive relationship rather than destructive."
      },
      "sabotage : property": {
        "en": "The deliberate destruction of assets or infrastructure.",
        "bn": "নাশকতা : সম্পত্তি"
      },
      "panacea : disease": {
        "en": "A solution or remedy for all difficulties or diseases.",
        "bn": "সর্বরোগের ওষুধ : রোগ",
        "why": "A panacea cures or heals a disease rather than damaging it."
      },
      "elegy : sadness": {
        "en": "A poem of serious reflection, typically a lament for the dead.",
        "bn": "শোকগাথা : বিষণ্ণতা",
        "why": "Elegy expresses sadness rather than causing structural damage to a target entity."
      }
    }
  },
  {
    "id": "gextra-ana-27",
    "difficulty": "medium",
    "targetWord": "PANEGYRIC : PRAISE ::",
    "prompt": "PANEGYRIC : PRAISE ::",
    "options": [
      "satire : humor",
      "eulogy : life",
      "homily : church",
      "diatribe : criticism"
    ],
    "correctIndex": 3,
    "explanation": "A panegyric is a public speech or published text written to praise someone or something intensely. A diatribe is a forceful and bitter verbal attack against someone or something, characterized by severe criticism.",
    "partOfSpeech": "noun : noun",
    "whyItFits": "Definition-based relationship where the first term is a formal piece of writing or speech dedicated entirely to expressing the second concept.",
    "optionMeta": {
      "diatribe : criticism": {
        "en": "A forceful and bitter verbal attack containing harsh critique.",
        "bn": "তীব্র আক্রমণাত্মক ভাষণ : সমালোচনা"
      },
      "eulogy : life": {
        "en": "A speech that praises someone who has recently died.",
        "bn": "প্রশংসাভষাভাষণ : জীবন",
        "why": "A eulogy praises a person's life, but diatribe-criticism matches the intense emotional polarity of panegyric-praise directly."
      },
      "homily : church": {
        "en": "A religious discourse or sermon delivered locally.",
        "bn": "ধর্মোপদেশ : গির্জা",
        "why": "A homily is delivered in a church, representing location rather than core expressive content."
      },
      "satire : humor": {
        "en": "The use of humor, irony, or exaggeration to expose stupidity.",
        "bn": "ব্যাঙ্গ : হাস্যরস",
        "why": "Satire uses humor as a literary device rather than being defined strictly as an expression of humor."
      }
    }
  },
  {
    "id": "gextra-ana-28",
    "difficulty": "medium",
    "targetWord": "SOLICITUDE : INDIFFERENCE",
    "prompt": "SOLICITUDE : INDIFFERENCE ::",
    "options": [
      "ardor : apathy",
      "harmony : accord",
      "pleasure : pain",
      "clarity : confusion"
    ],
    "correctIndex": 0,
    "explanation": "Solicitude means care or concern, which is the exact antonym of indifference. Similarly, ardor means intense enthusiasm, which is the exact antonym of apathy.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is strong antonymy involving emotional or mental states. Solicitude is the opposite of indifference, and ardor is the opposite of apathy.",
    "optionMeta": {
      "ardor : apathy": {
        "en": "enthusiasm or passion",
        "bn": "উদ্দীপনা : ঔদাসীন্য"
      },
      "harmony : accord": {
        "en": "agreement or concord",
        "bn": "সাদৃশ্য : ঐক্য",
        "why": "Harmony and accord are synonyms, not antonyms."
      },
      "pleasure : pain": {
        "en": "a feeling of happy satisfaction and enjoyment",
        "bn": "আনন্দ : বেদনা",
        "why": "While pleasure and pain are antonyms, ardor and apathy capture the precise psychological engagement scale of solicitude and indifference."
      },
      "clarity : confusion": {
        "en": "the quality of being coherent and intelligible",
        "bn": "স্পষ্টতা : বিভ্রান্তি",
        "why": "Clarity and confusion deal with mental clearness rather than emotional care/concern versus cold neglect."
      }
    }
  },
  {
    "id": "gextra-ana-29",
    "difficulty": "hard",
    "targetWord": "VULNERABLE : PROTECTION",
    "prompt": "VULNERABLE : PROTECTION ::",
    "options": [
      "innocent : guilt",
      "ignorant : knowledge",
      "fragile : care",
      "thirsty : water"
    ],
    "correctIndex": 1,
    "explanation": "Vulnerable means lacking protection, just as ignorant means lacking knowledge.",
    "partOfSpeech": "adjective",
    "whyItFits": "The relationship is a state of susceptibility paired with what is missing or needed to prevent harm. Vulnerable implies a deficit of protection, and ignorant implies a deficit of knowledge.",
    "optionMeta": {
      "ignorant : knowledge": {
        "en": "lacking knowledge or awareness in general",
        "bn": "অজ্ঞ : জ্ঞান"
      },
      "innocent : guilt": {
        "en": "not guilty of a crime or offense",
        "bn": "নির্দোষ : অপরাধ",
        "why": "Innocent means free from guilt, whereas vulnerable means exposed to harm due to a lack of protection."
      },
      "fragile : care": {
        "en": "easily broken or damaged",
        "bn": "ভঙ্গুর : যত্ন",
        "why": "Fragile items require care, but vulnerable describes an exposed condition lacking defensive shields."
      },
      "thirsty : water": {
        "en": "feeling a need to drink",
        "bn": "তৃষ্ণার্ত : পানি",
        "why": "Thirsty describes a physiological craving for water, whereas vulnerable represents a structural exposure to risk."
      }
    }
  },
  {
    "id": "gextra-ana-30",
    "difficulty": "hard",
    "targetWord": "SABOTAGE : PROPERTY",
    "prompt": "SABOTAGE : PROPERTY ::",
    "options": [
      "perjury : oath",
      "forgery : signature",
      "defamation : character",
      "plagiarism : idea"
    ],
    "correctIndex": 2,
    "explanation": "Sabotage is the deliberate destruction or damage of property, just as defamation is the deliberate damage or destruction of someone's character.",
    "partOfSpeech": "verb",
    "whyItFits": "The relationship is a destructive act directed at a specific target asset. Sabotage targets and ruins property, and defamation targets and ruins character.",
    "optionMeta": {
      "defamation : character": {
        "en": "the action of damaging the good reputation of someone",
        "bn": "মানহানি : চরিত্র"
      },
      "forgery : signature": {
        "en": "the action of forging or producing a copy of a document",
        "bn": "জালকরণ : স্বাক্ষর",
        "why": "Forgery is the creation of a fake item, not necessarily the destruction or ruin of the target."
      },
      "perjury : oath": {
        "en": "the offense of wilfully telling an untruth in a court after taking an oath",
        "bn": "মিথ্যা শপথ : শপথ",
        "why": "Perjury is the violation of a verbal solemn promise, whereas sabotage damages physical substance."
      },
      "plagiarism : idea": {
        "en": "the practice of taking someone else's work and passing them off as one's own",
        "bn": "সাংস্কৃতিক চুরি : ধারণা",
        "why": "Plagiarism is misappropriation rather than direct destruction of character or property."
      }
    }
  },
  {
    "id": "gextra-ana-31",
    "difficulty": "hard",
    "targetWord": "DIATRIBE : CRITICISM",
    "prompt": "DIATRIBE : CRITICISM ::",
    "options": [
      "plea : request",
      "satire : humor",
      "elegy : sorrow",
      "tribute : praise"
    ],
    "correctIndex": 3,
    "explanation": "A diatribe is a forceful and bitter verbal attack, which is an extreme or magnified form of criticism. Similarly, a tribute is an act or statement showing gratitude or respect, which is an extreme or formal form of praise.",
    "partOfSpeech": "noun",
    "whyItFits": "The relationship is a specialized or intensified communicative expression of an underlying attitude. A diatribe is harsh criticism, and a tribute is elevated praise.",
    "optionMeta": {
      "tribute : praise": {
        "en": "an act, statement, or gift that is intended to show gratitude, respect, or admiration",
        "bn": "শ্রদ্ধার্ঘ্য : প্রশংসা"
      },
      "satire : humor": {
        "en": "the use of humor, irony, exaggeration, or ridicule to expose and criticize people's stupidity",
        "bn": "ব্যঙ্গ : হাস্যরস",
        "why": "Satire utilizes humor as a medium to criticize, whereas diatribe is pure intensified criticism itself."
      },
      "elegy : sorrow": {
        "en": "a poem of serious reflection, typically a lament for the dead",
        "bn": "শোকগাথা : বেদনা",
        "why": "An elegy expresses sorrow, but tribute mirrors the exact directional elevation of diatribe to criticism."
      },
      "plea : request": {
        "en": "a urgent and emotional request",
        "bn": "অনুরোধ : আবেদন",
        "why": "A plea is an urgent request, but tribute captures the formal intensification matching diatribe."
      }
    }
  },
  {
    "id": "gextra-ana-32",
    "difficulty": "medium",
    "targetWord": "FOMENT : UNREST",
    "prompt": "FOMENT : UNREST ::",
    "options": [
      "instigate : trouble",
      "suppress : rebellion",
      "quell : riot",
      "alleviate : pain"
    ],
    "correctIndex": 0,
    "explanation": "To foment is to instigate or stir up undesirable or violent sentiments like unrest, just as to instigate is to bring about or initiate trouble.",
    "partOfSpeech": "verb",
    "whyItFits": "The relationship is cause and effect where an agent actively provokes a negative social condition. Fomenting causes unrest, and instigating causes trouble.",
    "optionMeta": {
      "instigate : trouble": {
        "en": "bring about or initiate an action or event",
        "bn": "উসকে দেওয়া : সমস্যা"
      },
      "suppress : rebellion": {
        "en": "forcibly put an end to",
        "bn": "দমন করা : বিদ্রোহ",
        "why": "Suppressing is an action to stop or end a condition, whereas fomenting is an action to start or aggravate it."
      },
      "quell : riot": {
        "en": "put an end to a rebellion or other disorder, typically by the use of force",
        "bn": "দমন করা : দাঙ্গা",
        "why": "Quelling stops a disturbance, opposite to fomenting."
      },
      "alleviate : pain": {
        "en": "make suffering, deficiency, or a problem less severe",
        "bn": "প্রশমিত করা : ব্যথা",
        "why": "Alleviating reduces or cures a negative state rather than generating it."
      }
    }
  },
  {
    "id": "gextra-ana-33",
    "difficulty": "medium",
    "targetWord": "ANARCHY : ORDER",
    "prompt": "ANARCHY : ORDER ::",
    "options": [
      "chaos : confusion",
      "silence : noise",
      "speed : velocity",
      "harmony : melody"
    ],
    "correctIndex": 1,
    "explanation": "Anarchy is the complete absence of order, just as silence is the complete absence of noise.",
    "partOfSpeech": "noun",
    "whyItFits": "Antonym or absence relationship: anarchy means lack of order; silence means lack of noise.",
    "optionMeta": {
      "chaos : confusion": {
        "en": "disorder and bewilderment",
        "bn": "অরাজকতা ও বিভ্রান্তি",
        "why": "Chaos and confusion are synonyms, not antonyms like anarchy and order."
      },
      "silence : noise": {
        "en": "absence of sound",
        "bn": "নীরবতা এবং শব্দ"
      },
      "speed : velocity": {
        "en": "rates of motion",
        "bn": "গতি এবং বেগ",
        "why": "These are closely related physical terms, not an absence relationship."
      },
      "harmony : melody": {
        "en": "musical elements",
        "bn": "ঐকতান এবং সুর",
        "why": "These are musical components that complement each other rather than being polar opposites."
      }
    }
  },
  {
    "id": "gextra-ana-34",
    "difficulty": "easy",
    "targetWord": "HAMMER : CARPENTER",
    "prompt": "HAMMER : CARPENTER ::",
    "options": [
      "scalpel : surgeon",
      "scissors : tailor",
      "wrench : mechanic",
      "chisel : sculptor"
    ],
    "correctIndex": 2,
    "explanation": "A hammer is a primary tool used by a carpenter, just as a wrench is a primary tool used by a mechanic.",
    "partOfSpeech": "noun",
    "whyItFits": "Worker and standard tool: a carpenter uses a hammer, and a mechanic uses a wrench.",
    "optionMeta": {
      "scalpel : surgeon": {
        "en": "surgical cutting tool",
        "bn": "চিকিৎসকের অস্ত্র",
        "why": "A scalpel is medical, whereas a hammer is construction/manual trade."
      },
      "scissors : tailor": {
        "en": "cloth cutting tool",
        "bn": "দর্জির কাঁচি",
        "why": "While scissors are used by tailors, a wrench and mechanic pair mirrors the heavy-duty manual trade of a carpenter."
      },
      "chisel : sculptor": {
        "en": "stone carving tool",
        "bn": "ভাস্করের ছেনি",
        "why": "A chisel carves material, whereas a hammer strikes nails."
      },
      "wrench : mechanic": {
        "en": "tool used to tighten bolts",
        "bn": "মিস্ত্রির রেঞ্চ"
      }
    }
  },
  {
    "id": "gextra-ana-35",
    "difficulty": "medium",
    "targetWord": "LOCAL : SPACE",
    "prompt": "LOCAL : SPACE ::",
    "options": [
      "prompt : speed",
      "frequent : duration",
      "brief : interval",
      "temporary : time"
    ],
    "correctIndex": 3,
    "explanation": "Local relates to a restricted space, just as temporary relates to a restricted time.",
    "partOfSpeech": "adjective",
    "whyItFits": "Dimension limitation: local restricts spatial scope, and temporary restricts temporal scope.",
    "optionMeta": {
      "temporary : time": {
        "en": "lasting for a limited time",
        "bn": "সাময়িক এবং সময়"
      },
      "frequent : duration": {
        "en": "happening often",
        "bn": "ঘনঘন এবং স্থায়িত্বকাল",
        "why": "Frequent relates to frequency rather than framing the entire dimension of time."
      },
      "brief : interval": {
        "en": "short duration",
        "bn": "সংক্ষিপ্ত এবং ব্যবধান",
        "why": "Brief describes the length of an interval, not the dimensional concept itself."
      },
      "prompt : speed": {
        "en": "acting quickly",
        "bn": "তৎপর এবং গতি",
        "why": "Prompt relates to promptness, failing to match the precise spatial-temporal dual categories of local and temporary."
      }
    }
  }
];

export const GENERATED_EXTRA_ONE_WORD_SUB: CuratedMCQItem[] = [
  {
    "id": "gextra-ows-1",
    "difficulty": "medium",
    "targetWord": "frangible",
    "prompt": "Capable of being easily broken or damaged:",
    "options": [
      "Ductile",
      "Frangible",
      "Malleable",
      "Tenacious"
    ],
    "correctIndex": 1,
    "explanation": "Frangible describes objects that are fragile or easily broken.",
    "partOfSpeech": "adjective",
    "whyItFits": "Derived from Latin 'frangere' (to break), it directly signifies brittleness.",
    "optionMeta": {
      "Ductile": {
        "en": "Able to be drawn out into a thin wire",
        "bn": "নমনীয়",
        "why": "It describes metals that can be stretched, not easily broken."
      },
      "Frangible": {
        "en": "Brittle or easily broken",
        "bn": "ভঙ্গুর"
      },
      "Malleable": {
        "en": "Able to be hammered or pressed permanently out of shape",
        "bn": "পেটানো যায় এমন",
        "why": "It refers to pliability rather than fragility."
      },
      "Tenacious": {
        "en": "Tending to keep a firm hold of something",
        "bn": "অধ্যবসায়ী",
        "why": "It means persistent or adhesive, the opposite of fragile."
      }
    }
  },
  {
    "id": "gextra-ows-2",
    "difficulty": "medium",
    "targetWord": "claustrophobia",
    "prompt": "Extreme or irrational fear of confined spaces:",
    "options": [
      "Agoraphobia",
      "Acrophobia",
      "Claustrophobia",
      "Xenophobia"
    ],
    "correctIndex": 2,
    "explanation": "Claustrophobia is the clinical anxiety disorder involving fear of enclosed spaces.",
    "partOfSpeech": "noun",
    "whyItFits": "'Claustrum' means a locked place and 'phobia' means fear, perfectly fitting the prompt.",
    "optionMeta": {
      "Agoraphobia": {
        "en": "Fear of open spaces",
        "bn": "খোলা স্থানের ভীতি",
        "why": "It is the fear of open or crowded places, the reverse of confined spaces."
      },
      "Claustrophobia": {
        "en": "Fear of confined spaces",
        "bn": "আবদ্ধ স্থানের ভীতি"
      },
      "Acrophobia": {
        "en": "Fear of heights",
        "bn": "উচ্চতাভীতি",
        "why": "It specifies fear of high places, not small rooms."
      },
      "Xenophobia": {
        "en": "Fear of strangers or foreigners",
        "bn": "বিদেশীভীতি",
        "why": "It relates to prejudice against people from other countries."
      }
    }
  },
  {
    "id": "gextra-ows-3",
    "difficulty": "hard",
    "targetWord": "cacophony",
    "prompt": "A harsh, unpleasant mixture of loud sounds:",
    "options": [
      "Euphony",
      "Anachronism",
      "Epigram",
      "Cacophony"
    ],
    "correctIndex": 3,
    "explanation": "Cacophony describes a chaotic and jarring noise.",
    "partOfSpeech": "noun",
    "whyItFits": "'Kakos' means bad and 'phone' means sound, which directly matches the definition.",
    "optionMeta": {
      "Euphony": {
        "en": "The quality of being pleasing to the ear",
        "bn": "শ্রুতিমধুরতা",
        "why": "It is the exact opposite, meaning pleasant sound."
      },
      "Cacophony": {
        "en": "A harsh mixture of sounds",
        "bn": "কর্কশ কোলাহল"
      },
      "Epigram": {
        "en": "A witty, concise saying",
        "bn": "তীক্ষ্ণ ও সংক্ষিপ্ত উক্তি",
        "why": "It is a textual expression, not an auditory phenomenon."
      },
      "Anachronism": {
        "en": "A chronological misplacement",
        "bn": "কালগত অসঙ্গতি",
        "why": "It deals with time errors, not sounds."
      }
    }
  },
  {
    "id": "gextra-ows-4",
    "difficulty": "hard",
    "targetWord": "neologism",
    "prompt": "A newly coined word, expression, or usage:",
    "options": [
      "Neologism",
      "Cacophony",
      "Anachronism",
      "Euphemism"
    ],
    "correctIndex": 0,
    "explanation": "A neologism is a brand-new word or phrase entering a language.",
    "partOfSpeech": "noun",
    "whyItFits": "'Neo' means new and 'logos' means word, accurately defining a linguistic innovation.",
    "optionMeta": {
      "Anachronism": {
        "en": "Something out of historical time",
        "bn": "কালভ্রান্তি",
        "why": "It involves temporal error rather than linguistic invention."
      },
      "Cacophony": {
        "en": "Harsh noise",
        "bn": "কর্কশ ধ্বনি",
        "why": "It relates to unpleasant auditory sensations."
      },
      "Neologism": {
        "en": "A newly coined word",
        "bn": "নতুন শব্দ গঠন"
      },
      "Euphemism": {
        "en": "Polite substitute term",
        "bn": "সৌজন্যমূলক প্রকাশভঙ্গি",
        "why": "It is an indirect expression, not necessarily a newly invented word."
      }
    }
  },
  {
    "id": "gextra-ows-5",
    "difficulty": "hard",
    "targetWord": "usurper",
    "prompt": "A person who takes a position of power or importance illegally or by force:",
    "options": [
      "Pragmatist",
      "Usurper",
      "Philatelist",
      "Ascetic"
    ],
    "correctIndex": 1,
    "explanation": "A usurper unlawfully seizes a throne, title, or authority.",
    "partOfSpeech": "noun",
    "whyItFits": "Derived from Latin 'usurpare' to seize for use, it specifically denotes an illegal ruler.",
    "optionMeta": {
      "Usurper": {
        "en": "One who seizes power illegally",
        "bn": "জবরদখলকারী"
      },
      "Pragmatist": {
        "en": "A practical-minded person",
        "bn": "বাস্তববাদী",
        "why": "It denotes practicality rather than wrongful seizure of authority."
      },
      "Philatelist": {
        "en": "A stamp collector",
        "bn": "টিকিট সংগ্রাহক",
        "why": "It refers to a hobbyist collecting postal items."
      },
      "Ascetic": {
        "en": "A self-denying hermit",
        "bn": "তাপস",
        "why": "It relates to religious austerity, not political usurpation."
      }
    }
  },
  {
    "id": "gextra-ows-6",
    "difficulty": "hard",
    "targetWord": "pragmatist",
    "prompt": "A person who is guided more by practical experience and goals than by theory:",
    "options": [
      "Idealist",
      "Visionary",
      "Pragmatist",
      "Theorist"
    ],
    "correctIndex": 2,
    "explanation": "A pragmatist handles things in a practical, realistic way.",
    "partOfSpeech": "noun",
    "whyItFits": "Pragmatist prioritizes practicality and actual results over abstract theories.",
    "optionMeta": {
      "Idealist": {
        "en": "A person who represents things as idealistic or visionary",
        "bn": "আদর্শবাদী",
        "why": "Idealist focuses on ideals rather than realistic practicalities."
      },
      "Visionary": {
        "en": "Thinking about or planning the future with imagination or wisdom",
        "bn": "দূরদর্শী",
        "why": "Visionary leans toward imaginative foresight rather than practical execution."
      },
      "Pragmatist": {
        "en": "A person guided by practical considerations",
        "bn": "বাস্তববাদী"
      },
      "Theorist": {
        "en": "A person concerned with the theoretical explanation of a subject",
        "bn": "তত্ত্ববিদ",
        "why": "Theorist focuses on abstract theories instead of practical application."
      }
    }
  },
  {
    "id": "gextra-ows-7",
    "difficulty": "medium",
    "targetWord": "ascetic",
    "prompt": "A person who practices severe self-discipline and abstains from physical pleasures:",
    "options": [
      "Hedonist",
      "Sybarite",
      "Glutton",
      "Ascetic"
    ],
    "correctIndex": 3,
    "explanation": "An ascetic leads an austere, strict life often for religious or spiritual reasons.",
    "partOfSpeech": "noun",
    "whyItFits": "Derived from Greek 'asketes' (monk or hermit), an ascetic renounces worldly comforts.",
    "optionMeta": {
      "Hedonist": {
        "en": "A person who believes that the pursuit of pleasure is the most important thing",
        "bn": "সুখবাদী",
        "why": "A hedonist seeks maximum pleasure, directly opposing an ascetic."
      },
      "Ascetic": {
        "en": "A person practicing severe self-discipline",
        "bn": "তপস্বী বা কঠোর সংযমী"
      },
      "Glutton": {
        "en": "An habitually greedy person who eats and drinks excessively",
        "bn": "পেটুক",
        "why": "A glutton indulges heavily in food, contrary to ascetic restraint."
      },
      "Sybarite": {
        "en": "A person self-indulgent in their fondness for luxury and pleasure",
        "bn": "বিলাসী ব্যক্তি",
        "why": "A sybarite loves luxury, whereas an ascetic rejects it."
      }
    }
  },
  {
    "id": "gextra-ows-8",
    "difficulty": "easy",
    "targetWord": "teetotaler",
    "prompt": "A person who never drinks alcohol:",
    "options": [
      "Teetotaler",
      "Gourmet",
      "Glutton",
      "Epicure"
    ],
    "correctIndex": 0,
    "explanation": "A teetotaler practices total abstinence from alcoholic beverages.",
    "partOfSpeech": "noun",
    "whyItFits": "The term stems from total plus the letter 't' for total abstinence.",
    "optionMeta": {
      "Glutton": {
        "en": "An excessively greedy eater",
        "bn": "অত্যধিক ভোজনকারী",
        "why": "A glutton overeats food, unrelated to alcohol consumption."
      },
      "Gourmet": {
        "en": "A connoisseur of good food",
        "bn": "সুখাদ্য রসিক",
        "why": "A gourmet enjoys fine food and drink appreciatively."
      },
      "Teetotaler": {
        "en": "One who abstains from alcohol",
        "bn": "মদ্যপান বর্জনকারী"
      },
      "Epicure": {
        "en": "A person seeking particular pleasure in food and drink",
        "bn": "খাদ্যরসিক",
        "why": "An epicure takes refined pleasure in food and drink, not abstinence."
      }
    }
  }
];

export const GENERATED_EXTRA_CORRECT_SPELLING: CuratedMCQItem[] = [
  {
    "id": "gextra-spell-1",
    "difficulty": "medium",
    "targetWord": "bureaucracy",
    "prompt": "Which of the following words is SPELLED INCORRECTLY?",
    "options": [
      "maintenance",
      "bueraucracy",
      "privilege",
      "millennium"
    ],
    "correctIndex": 1,
    "explanation": "Bureaucracy is misspelled as bueraucracy; it should be b-u-r-e-a-u-c-r-a-c-y.",
    "partOfSpeech": "noun",
    "whyItFits": "This option contains the spelling error where 'e' and 'u' are transposed.",
    "optionMeta": {
      "maintenance": {
        "en": "The process of maintaining something.",
        "bn": "রক্ষণাবেক্ষণ",
        "why": "This word is spelled correctly."
      },
      "bueraucracy": {
        "en": "Misspelling of bureaucracy.",
        "bn": "ভুল বানান"
      },
      "privilege": {
        "en": "A special right or advantage.",
        "bn": "বিশেষ সুবিধা",
        "why": "This word is spelled correctly."
      },
      "millennium": {
        "en": "A period of a thousand years.",
        "bn": "সহস্রাব্দ",
        "why": "This word is spelled correctly."
      }
    }
  }
];
