import type { CuratedMCQItem } from './enrichmentData';

// Gemini-generated IBA Dhaka & Bangladesh Bank AD Error Identification, Sentence Correction, and Choose-the-Correct-Sentence items.
export const GENERATED_IBA_FIND_CORRECT_WORD: CuratedMCQItem[] = [
  {
    "id": "iba-err-0392",
    "difficulty": "easy",
    "targetWord": "suffice",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"A brief explanation of the monetary policy changes will suffices for the trainees before the workshop begins.\"",
    "options": [
      "A brief explanation",
      "of the monetary policy changes",
      "before the workshop begins",
      "will suffices for the trainees"
    ],
    "correctIndex": 3,
    "explanation": "Modal auxiliary verbs such as 'will', 'shall', 'can', and 'could' must be followed by the base form of a verb. Therefore, 'will suffices' is grammatically incorrect and should be 'will suffice'.",
    "partOfSpeech": "verb",
    "whyItFits": "Modal auxiliary verbs must be followed by the bare infinitive form of the verb without any suffix.",
    "optionMeta": {
      "A brief explanation": {
        "en": "functions as the singular subject noun phrase",
        "bn": "একবচন সাবজেক্ট ফ্রেজ",
        "why": "The subject noun phrase is correctly formed."
      },
      "of the monetary policy changes": {
        "en": "functions as a modifying prepositional phrase",
        "bn": "মডিফাইং প্রিপজিশনাল ফ্রেজ",
        "why": "The prepositional modifier correctly links to 'explanation'."
      },
      "will suffices for the trainees": {
        "en": "contains the subject-verb / modal agreement error ('will suffices')",
        "bn": "এখানে মডাল ভার্বের পর ভুল রূপ ব্যবহৃত হয়েছে ('will suffices' এর জায়গায় 'will suffice' হবে)"
      },
      "before the workshop begins": {
        "en": "functions as a dependent time clause",
        "bn": "নির্ভরশীল সময়ের ক্লজ",
        "why": "The subordinate clause is grammatically correct and punctuated properly."
      }
    }
  },
  {
    "id": "iba-err-0393",
    "difficulty": "medium",
    "targetWord": "inundate",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The central bank was inundate with loan applications after the announcement of the low-interest stimulus package.\"",
    "options": [
      "was inundate with",
      "The central bank",
      "loan applications after",
      "the low-interest stimulus package"
    ],
    "correctIndex": 0,
    "explanation": "In a passive voice construction ('was inundate'), the past participle form of the verb is required. 'Inundate' is the base form, whereas 'inundated' is the correct past participle.",
    "partOfSpeech": "verb",
    "whyItFits": "Passive voice structures require the past participle form of the verb ('inundated') rather than the base form ('inundate').",
    "optionMeta": {
      "The central bank": {
        "en": "functions as the subject of the passive sentence",
        "bn": "প্যাসিভ বাক্যের সাবজেক্ট",
        "why": "The subject is properly placed and formatted."
      },
      "was inundate with": {
        "en": "contains the verb form error; 'inundate' must be past participle 'inundated'",
        "bn": "এখানে ভার্বের রূপগত ভুল আছে; 'inundate' এর পরিবর্তে 'inundated' হবে"
      },
      "loan applications after": {
        "en": "functions as the object of the preposition with appropriate time conjunction",
        "bn": "প্রিপজিশনের অবজেক্ট এবং সময়সূচক সংযোজক",
        "why": "This segment is grammatically sound."
      },
      "the low-interest stimulus package": {
        "en": "functions as a compound adjective modifying noun phrase",
        "bn": "যৌগিক বিশেষণযুক্ত নাউন ফ্রেজ",
        "why": "The hyphenated modifier and noun phrase are correctly constructed."
      }
    }
  },
  {
    "id": "iba-err-0394",
    "difficulty": "medium",
    "targetWord": "contingent",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The final approval of the foreign investment project are contingent upon the completion of rigorous environmental studies.\"",
    "options": [
      "The final approval",
      "are contingent upon",
      "of the foreign investment project",
      "the completion of rigorous environmental studies"
    ],
    "correctIndex": 1,
    "explanation": "The head noun of the subject phrase is 'approval', which is singular. Therefore, the singular verb 'is' must be used instead of the plural verb 'are'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Subject-verb agreement requires the singular verb 'is' to match the singular head noun 'approval', not the nearby plural noun 'project'.",
    "optionMeta": {
      "The final approval": {
        "en": "functions as the singular subject head noun phrase",
        "bn": "একবচন প্রধান সাবজেক্ট ফ্রেজ",
        "why": "The noun 'approval' is singular and determines the verb number."
      },
      "of the foreign investment project": {
        "en": "functions as an intervening prepositional phrase",
        "bn": "মধ্যবর্তী প্রিপজিশনাল ফ্রেজ",
        "why": "This phrase correctly modifies 'approval' without altering its grammatical number."
      },
      "are contingent upon": {
        "en": "contains the subject-verb agreement error ('are' instead of 'is')",
        "bn": "এখানে সাবজেক্ট-ভার্ব এগ্রিমেন্টের ভুল রয়েছে ('are' এর বদলে 'is' হবে)"
      },
      "the completion of rigorous environmental studies": {
        "en": "functions as the object of the preposition 'upon'",
        "bn": "প্রিপজিশন 'upon' এর অবজেক্ট",
        "why": "The prepositional object phrase is correctly structured."
      }
    }
  },
  {
    "id": "iba-err-0395",
    "difficulty": "medium",
    "targetWord": "preclude",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Strict compliance regulations precludes financial institutions from engaging in high-risk speculative trading.\"",
    "options": [
      "Strict compliance regulations",
      "from engaging in",
      "precludes financial institutions",
      "high-risk speculative trading"
    ],
    "correctIndex": 2,
    "explanation": "The subject 'Strict compliance regulations' is plural. Therefore, the verb must be plural ('preclude') rather than singular ('precludes').",
    "partOfSpeech": "verb",
    "whyItFits": "A plural subject ('regulations') requires a plural verb form without an 's' suffix ('preclude').",
    "optionMeta": {
      "Strict compliance regulations": {
        "en": "functions as the plural subject noun phrase",
        "bn": "বহুবচন সাবজেক্ট নাউন ফ্রেজ",
        "why": "The subject noun is plural and requires a plural verb."
      },
      "precludes financial institutions": {
        "en": "contains the subject-verb agreement error ('precludes' instead of 'preclude')",
        "bn": "এখানে সাবজেক্ট-ভার্ব এগ্রিমেন্টের ভুল রয়েছে ('precludes' এর বদলে 'preclude' হবে)"
      },
      "from engaging in": {
        "en": "functions as the correct prepositional collocation after 'preclude'",
        "bn": "'preclude' এর পর সঠিক প্রিপজিশনাল কোলোকেশন",
        "why": "The phrasal collocation 'preclude ... from engaging in' is idiomatically correct."
      },
      "high-risk speculative trading": {
        "en": "functions as the object gerund phrase",
        "bn": "অবজেক্ট হিসেবে জিরান্ড ফ্রেজ",
        "why": "The gerund phrase is properly constructed and punctuated."
      }
    }
  },
  {
    "id": "iba-err-0396",
    "difficulty": "medium",
    "targetWord": "discreet",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The board members agreed to hire a discrete financial advisor to investigate the confidential merger proposals.\"",
    "options": [
      "The board members agreed",
      "the confidential merger proposals",
      "financial advisor to investigate",
      "to hire a discrete"
    ],
    "correctIndex": 3,
    "explanation": "This is a confusable word error. 'Discrete' means separate or distinct, whereas 'discreet' means careful, prudent, and tactful. Since the context deals with confidential matters, 'discreet' must be used.",
    "partOfSpeech": "adjective",
    "whyItFits": "Confusable word error: 'discrete' (separate) is misused for 'discreet' (tactful and confidential).",
    "optionMeta": {
      "The board members agreed": {
        "en": "functions as the main subject-verb clause",
        "bn": "প্রধান সাবজেক্ট-ভার্ব ক্লজ",
        "why": "The subject and past tense verb agree correctly."
      },
      "to hire a discrete": {
        "en": "contains the confusable word error ('discrete' should be 'discreet')",
        "bn": "এখানে শব্দের ভুল প্রয়োগ হয়েছে ('discrete' এর স্থানে 'discreet' হবে)"
      },
      "financial advisor to investigate": {
        "en": "functions as the object noun and infinitive purpose clause",
        "bn": "অবজেক্ট নাউন এবং উদ্দেশ্যমূলক ইনফিনিটিভ ক্লজ",
        "why": "The noun phrase and infinitive structure are grammatically correct."
      },
      "the confidential merger proposals": {
        "en": "functions as the direct object noun phrase of the investigation",
        "bn": "অনুসন্ধানের প্রত্যক্ষ কর্ম বা অবজেক্ট নাউন ফ্রেজ",
        "why": "The modifiers and plural noun are correctly aligned."
      }
    }
  },
  {
    "id": "iba-err-0397",
    "difficulty": "hard",
    "targetWord": "sagacious",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Had the chief executive been more sagacious in her strategic forecasting, the company would averted the severe liquidity crisis.\"",
    "options": [
      "the company would averted",
      "more sagacious in her strategic forecasting",
      "Had the chief executive been",
      "the severe liquidity crisis"
    ],
    "correctIndex": 0,
    "explanation": "In a third conditional sentence inverted without 'if' ('Had the ...'), the main clause must use the structure 'would/could/might have + past participle'. Therefore, 'would averted' is missing 'have' and must be 'would have averted'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Inverted third conditional structures require the perfect modal construction 'would have averted' rather than 'would averted'.",
    "optionMeta": {
      "Had the chief executive been": {
        "en": "functions as the inverted third conditional clause",
        "bn": "ইনভার্টেড থার্ড কন্ডিশনাল ক্লজ",
        "why": "Inversion replacing 'If the CEO had been' is grammatically correct."
      },
      "more sagacious in her strategic forecasting": {
        "en": "functions as the adjective complement phrase with proper modifier",
        "bn": "সঠিক পরিপূরক অ্যাডজেক্টিভ ফ্রেজ",
        "why": "The comparative adjective and prepositional modifier are correctly used."
      },
      "the company would averted": {
        "en": "contains the conditional tense error (missing auxiliary 'have' before 'averted')",
        "bn": "এখানে কন্ডিশনাল টেন্সের ভুল রয়েছে ('would averted' এর বদলে 'would have averted' হবে)"
      },
      "the severe liquidity crisis": {
        "en": "functions as the direct object noun phrase",
        "bn": "প্রত্যক্ষ কর্ম বা অবজেক্ট নাউন ফ্রেজ",
        "why": "The noun phrase is correctly formed and appropriate for the context."
      }
    }
  },
  {
    "id": "iba-err-0399",
    "difficulty": "hard",
    "targetWord": "allusion",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The economic analyst made a subtle illusion to the 2008 financial collapse while discussing the current housing market bubble.\"",
    "options": [
      "The economic analyst made",
      "the 2008 financial collapse",
      "a subtle illusion to",
      "while discussing the current housing market bubble"
    ],
    "correctIndex": 2,
    "explanation": "Confusable word error: 'illusion' means a deceptive appearance or false impression, whereas 'allusion' means an indirect reference. The analyst made a reference, so 'allusion' is required.",
    "partOfSpeech": "noun",
    "whyItFits": "Confusable word error: 'illusion' (false perception) is incorrectly used instead of 'allusion' (an indirect reference).",
    "optionMeta": {
      "The economic analyst made": {
        "en": "functions as the subject and past tense verb",
        "bn": "সাবজেক্ট এবং পাস্ট টেন্সের ভার্ব",
        "why": "The subject-verb combination is grammatically correct."
      },
      "a subtle illusion to": {
        "en": "contains the confusable word error ('illusion' should be 'allusion')",
        "bn": "এখানে শব্দের ভুল প্রয়োগ রয়েছে ('illusion' এর বদলে 'allusion' হবে)"
      },
      "the 2008 financial collapse": {
        "en": "functions as the object of the reference preposition",
        "bn": "রেফারেন্সের প্রিপজিশনাল অবজেক্ট",
        "why": "This historical reference phrase is correctly capitalized and structured."
      },
      "while discussing the current housing market bubble": {
        "en": "functions as a dependent participial time clause",
        "bn": "নির্ভরশীল পার্টিসিপল সময়সূচক ক্লজ",
        "why": "The dependent clause is grammatically sound and contextually appropriate."
      }
    }
  },
  {
    "id": "iba-err-0404",
    "difficulty": "medium",
    "targetWord": "ramification",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Each ramification of the new tax policy were thoroughly analyzed by the economic advisory board.\"",
    "options": [
      "Each ramification of",
      "the new tax policy",
      "by the economic advisory board.",
      "were thoroughly analyzed"
    ],
    "correctIndex": 3,
    "explanation": "'Each' is singular and requires the singular verb 'was' instead of the plural verb 'were'.",
    "partOfSpeech": "Noun",
    "whyItFits": "The subject 'Each ramification' is singular, so the passive verb must be 'was thoroughly analyzed' rather than 'were thoroughly analyzed'.",
    "optionMeta": {
      "Each ramification of": {
        "en": "Singular distributive subject phrase",
        "bn": "একবচন নির্দেশক বিভাজক কর্তার বাক্যাংশ",
        "why": "This segment is correct; 'Each' correctly takes a singular noun phrase."
      },
      "the new tax policy": {
        "en": "Prepositional object noun phrase",
        "bn": "অবরোহী বাক্যাংশের বিশেষ্য কর্ম",
        "why": "This segment is correct; modifiers and nouns are properly ordered."
      },
      "were thoroughly analyzed": {
        "en": "Erroneous plural verb in passive voice",
        "bn": "কর্মবাচ্যে ভুল বহুবচন ক্রিয়াপদ"
      },
      "by the economic advisory board.": {
        "en": "Agent prepositional phrase",
        "bn": "কর্তারক অবরোহী বাক্যাংশ",
        "why": "This segment is correct; the agent is properly introduced by 'by'."
      }
    }
  },
  {
    "id": "iba-err-0406",
    "difficulty": "hard",
    "targetWord": "recondite",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Had the financial analyst comprehended the recondite econometric models, she would prevent the catastrophic investment loss.\"",
    "options": [
      "Had the financial analyst",
      "would prevent the catastrophic",
      "econometric models, she",
      "comprehended the recondite"
    ],
    "correctIndex": 1,
    "explanation": "In a third conditional inverted structure ('Had + subject + past participle'), the main clause must use 'would have + past participle' ('would have prevented'), not 'would prevent'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The third conditional requires the modal perfect 'would have prevented' in the main clause to express counterfactual past results.",
    "optionMeta": {
      "Had the financial analyst": {
        "en": "Inverted third conditional clause start",
        "bn": "উলটো তৃতীয় শর্তবাচক উপবাক্যের শুরু",
        "why": "This segment is correct; inverted auxiliary 'Had' correctly forms the conditional clause."
      },
      "comprehended the recondite": {
        "en": "Past participle and adjective modifier",
        "bn": "অতীত কৃদন্ত পদ এবং বিশেষণ সংশোধক",
        "why": "This segment is correct; 'recondite' properly modifies 'econometric models'."
      },
      "econometric models, she": {
        "en": "Object noun phrase and main clause subject",
        "bn": "কর্ম বিশেষ্য বাক্যাংশ এবং প্রধান বাক্যের কর্তা",
        "why": "This segment is correct; punctuation and pronoun reference are accurate."
      },
      "would prevent the catastrophic": {
        "en": "Incorrect modal auxiliary tense in conditional",
        "bn": "শর্তবাক্যে ভুল মোডাল অক্সিলিয়ারি কাল"
      }
    }
  },
  {
    "id": "iba-err-0407",
    "difficulty": "hard",
    "targetWord": "misanthrope",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Neither the CEO nor the chief financial officer, despite being known as a verified misanthrope, were willing to address the shareholders.\"",
    "options": [
      "Neither the CEO nor",
      "the chief financial officer,",
      "a verified misanthrope, were willing",
      "despite being known as"
    ],
    "correctIndex": 2,
    "explanation": "With 'Neither... nor', the verb agrees with the closer subject ('the chief financial officer'), which is singular, so it requires 'was willing' instead of 'were willing'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Proximity rule dictates that the verb must agree with 'the chief financial officer' (singular), requiring 'was willing' instead of the plural 'were willing'.",
    "optionMeta": {
      "Neither the CEO nor": {
        "en": "Correlative conjunction subject start",
        "bn": "সহসম্বন্ধীয় সংযোজক কর্তার শুরু",
        "why": "This segment is grammatically correct as part of the correlative pairing."
      },
      "the chief financial officer,": {
        "en": "Closer singular subject noun phrase",
        "bn": "নিকটবর্তী একবচন কর্তা বিশেষ্য বাক্যাংশ",
        "why": "This segment is correct and serves as the second subject element."
      },
      "despite being known as": {
        "en": "Prepositional participial phrase",
        "bn": "অবরোহী কৃদন্ত পদ বাক্যাংশ",
        "why": "This segment is correct; it introduces the concessive modifier."
      },
      "a verified misanthrope, were willing": {
        "en": "Subject-verb disagreement with singular closer subject",
        "bn": "নিকটবর্তী একবচন কর্তার সাথে ক্রিয়া মিলের ভুল"
      }
    }
  },
  {
    "id": "iba-err-0408",
    "difficulty": "hard",
    "targetWord": "dissonance",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The persistent cognitive dissonance between corporate policy and ethical standards demand an immediate executive review.\"",
    "options": [
      "The persistent cognitive dissonance",
      "between corporate policy",
      "and ethical standards",
      "demand an immediate executive review."
    ],
    "correctIndex": 3,
    "explanation": "The true subject of the sentence is the singular noun 'dissonance' (modified by 'cognitive dissonance'), so the verb must be singular ('demands') instead of plural ('demand').",
    "partOfSpeech": "Noun",
    "whyItFits": "The head noun 'dissonance' is singular, so the present tense verb must be 'demands' rather than 'demand'.",
    "optionMeta": {
      "The persistent cognitive dissonance": {
        "en": "Singular subject noun phrase with modifiers",
        "bn": "সংশোধক সহ একবচন কর্তা বিশেষ্য বাক্যাংশ",
        "why": "This segment is correct; 'dissonance' is the singular head noun of the subject."
      },
      "between corporate policy": {
        "en": "Prepositional modifier phrase",
        "bn": "অবরোহী সংশোধক বাক্যাংশ",
        "why": "This segment is correct; 'between' properly connects the relational nouns."
      },
      "and ethical standards": {
        "en": "Conjoined prepositional object",
        "bn": "সংযুক্ত অবরোহী কর্ম",
        "why": "This segment is correct; it completes the compound comparison."
      },
      "demand an immediate executive review.": {
        "en": "Plural verb with singular subject",
        "bn": "একবচন কর্তার সাথে বহুবচন ক্রিয়া"
      }
    }
  },
  {
    "id": "iba-err-0409",
    "difficulty": "easy",
    "targetWord": "dissident",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Several political dissident voiced their strong opposition against the controversial monetary policy.\"",
    "options": [
      "Several political dissident",
      "voiced their strong opposition",
      "against the controversial",
      "monetary policy"
    ],
    "correctIndex": 0,
    "explanation": "The determiner 'Several' requires a plural noun. 'dissident' should be pluralized as 'dissidents'.",
    "partOfSpeech": "noun",
    "whyItFits": "Quantifiers like 'Several' must be followed by plural countable nouns.",
    "optionMeta": {
      "Several political dissident": {
        "en": "Quantifier with modifying adjective and singular noun",
        "bn": "কোয়ান্টিফায়ার, বিশেষণ এবং একবচন বিশেষ্য"
      },
      "voiced their strong opposition": {
        "en": "Verb phrase expressing vocal disagreement",
        "bn": "মৌখিক দ্বিমত প্রকাশকারী ভার্ব ফ্রেজ",
        "why": "The verb 'voiced' correctly matches a subject in past tense."
      },
      "against the controversial": {
        "en": "Prepositional phrase introducing the object of disagreement",
        "bn": "দ্বিমতের বিষয়বস্তু নির্দেশক প্রেপজিশনাল ফ্রেজ",
        "why": "The preposition 'against' is appropriately used with opposition."
      },
      "monetary policy": {
        "en": "Standard economic compound noun phrase",
        "bn": "প্রমিত অর্থনৈতিক যৌগিক বিশেষ্য ফ্রেজ",
        "why": "The compound noun correctly identifies the central bank policy."
      }
    }
  },
  {
    "id": "iba-err-0410",
    "difficulty": "medium",
    "targetWord": "precedence",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Regulatory compliance must take precedence above profit maximization in every commercial bank.\"",
    "options": [
      "Regulatory compliance must take",
      "precedence above profit",
      "maximization in every",
      "commercial bank"
    ],
    "correctIndex": 1,
    "explanation": "The noun 'precedence' is followed by the preposition 'over', not 'above'. Therefore, 'precedence above profit' is incorrect.",
    "partOfSpeech": "noun",
    "whyItFits": "The correct idiomatic collocation is 'take precedence over', not 'above'.",
    "optionMeta": {
      "Regulatory compliance must take": {
        "en": "Subject phrase with modal and base verb",
        "bn": "মোডাল এবং বেস ভার্বযুক্ত সাবজেক্ট ফ্রেজ",
        "why": "The modal verb and subject noun phrase are grammatically sound."
      },
      "precedence above profit": {
        "en": "Noun followed by incorrect preposition and object",
        "bn": "বিশেষ্য যার পরে ভুল প্রেপজিশন এবং অবজেক্ট রয়েছে"
      },
      "maximization in every": {
        "en": "Noun phrase modifier with distributive determiner",
        "bn": "বন্টনমূলক নির্দেশকযুক্ত নাউন ফ্রেজ মডিফায়ার",
        "why": "The determiner 'every' correctly precedes a singular countable noun."
      },
      "commercial bank": {
        "en": "Singular noun phrase representing banking institutions",
        "bn": "ব্যাংকিং প্রতিষ্ঠান নির্দেশক একবচন নাউন ফ্রেজ",
        "why": "The singular noun is correct following 'every'."
      }
    }
  },
  {
    "id": "iba-err-0412",
    "difficulty": "hard",
    "targetWord": "tenet",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"It is crucial that every central banker adheres strictly to the core tenet of price stability.\"",
    "options": [
      "It is crucial that",
      "tenet of price stability",
      "strictly to the core",
      "every central banker adheres"
    ],
    "correctIndex": 3,
    "explanation": "After 'It is crucial that', the subjunctive mood requires the base form of the verb ('adhere'), not 'adheres'. Therefore, 'every central banker adheres' contains a mood error.",
    "partOfSpeech": "noun",
    "whyItFits": "Mandative adjectives like 'crucial' require the subjunctive clause to use the base verb form ('adhere').",
    "optionMeta": {
      "It is crucial that": {
        "en": "Impersonal introductory clause with mandative adjective",
        "bn": "অনুজ্ঞাসূচক বিশেষণযুক্ত অব্যক্ত সূচনা ধারা",
        "why": "This introductory structure correctly triggers the mandative subjunctive."
      },
      "every central banker adheres": {
        "en": "Distributive subject with incorrectly conjugated verb",
        "bn": "বন্টনমূলক সাবজেক্ট যার সাথে ভুলভাবে সংযোজিত ক্রিয়া রয়েছে"
      },
      "strictly to the core": {
        "en": "Adverbial modifier with prepositional phrase",
        "bn": "প্রেপজিশনাল ফ্রেজযুক্ত অ্যাডভার্বিয়াল মডিফায়ার",
        "why": "The adverb 'strictly' correctly modifies the following prepositional relation."
      },
      "tenet of price stability": {
        "en": "Core principle noun phrase with modifying prepositional phrase",
        "bn": "মূল নীতিবাচক বিশেষ্য ফ্রেজ যার সাথে প্রেপজিশনাল মডিফায়ার আছে",
        "why": "The vocabulary word 'tenet' and its modifying phrase are used accurately."
      }
    }
  },
  {
    "id": "iba-err-0413",
    "difficulty": "hard",
    "targetWord": "ebullient",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Despite the ebullient market sentiment, few investors was willing to commit capital to speculative startups.\"",
    "options": [
      "few investors was",
      "Despite the ebullient market sentiment,",
      "willing to commit capital",
      "to speculative startups"
    ],
    "correctIndex": 0,
    "explanation": "The quantifier 'few' is plural, so it must take the plural verb 'were' instead of the singular verb 'was'. Therefore, 'few investors was' is incorrect.",
    "partOfSpeech": "adjective",
    "whyItFits": "The subject 'few investors' is plural and requires the plural verb 'were', not the singular 'was'.",
    "optionMeta": {
      "Despite the ebullient market sentiment,": {
        "en": "Prepositional concessive phrase with adjective modifier",
        "bn": "বিশেষণ মডিফায়ারযুক্ত প্রেপজিশনাল কনসেসিভ ফ্রেজ",
        "why": "The prepositional phrase and modifying adjective are used correctly."
      },
      "few investors was": {
        "en": "Plural quantifier and noun paired with singular verb",
        "bn": "বহুবচন কোয়ান্টিফায়ার এবং বিশেষ্যের সাথে একবচন ক্রিয়া"
      },
      "willing to commit capital": {
        "en": "Adjective followed by infinitive phrase",
        "bn": "ইনফিনিটিভ ফ্রেজযুক্ত বিশেষণ",
        "why": "The adjective 'willing' correctly takes the infinitive complement."
      },
      "to speculative startups": {
        "en": "Prepositional phrase indicating direction or recipient",
        "bn": "দিক বা প্রাপક নির্দেশক প্রেপজিশনাল ফ্রেজ",
        "why": "The preposition and modifier correctly specify the investment targets."
      }
    }
  },
  {
    "id": "iba-err-0414",
    "difficulty": "easy",
    "targetWord": "normalcy",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Restoring economic normalcy after the unprecedented fiscal crisis require rigorous planning by the central bank.\"",
    "options": [
      "Restoring economic normalcy",
      "require rigorous planning",
      "after the unprecedented fiscal crisis",
      "by the central bank."
    ],
    "correctIndex": 1,
    "explanation": "The subject of the sentence is the gerund phrase 'Restoring economic normalcy', which is singular. Therefore, the singular verb 'requires' should be used instead of 'require'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Subject-verb agreement requires a singular verb for a gerund phrase subject.",
    "optionMeta": {
      "Restoring economic normalcy": {
        "en": "Gerund phrase acting as the singular subject of the sentence",
        "bn": "বাক্যের একবচন সাবজেক্ট হিসেবে কাজ করা জেরান্ড ফ্রেজ",
        "why": "This is the grammatically correct singular subject requiring a singular verb."
      },
      "after the unprecedented fiscal crisis": {
        "en": "Prepositional phrase indicating time",
        "bn": "সময় নির্দেশক প্রিপজিশনাল ফ্রেজ",
        "why": "This prepositional phrase is correctly structured and grammatically sound."
      },
      "require rigorous planning": {
        "en": "Verb phrase containing an agreement error",
        "bn": "সাবজেক্ট-ভার্ব এগ্রিমেন্টে ভুল থাকা ভার্ব ফ্রেজ"
      },
      "by the central bank.": {
        "en": "Prepositional phrase denoting the agent",
        "bn": "কর্তা নির্দেশক প্রিপজিশনাল ফ্রেজ",
        "why": "This phrase correctly identifies the agent and is grammatically correct."
      }
    }
  },
  {
    "id": "iba-err-0417",
    "difficulty": "medium",
    "targetWord": "concise",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The board requested that the managing director submits a concise report before the quarterly budget meeting begins.\"",
    "options": [
      "the managing director submits",
      "The board requested that",
      "a concise report before",
      "the quarterly budget meeting begins."
    ],
    "correctIndex": 0,
    "explanation": "After verbs of demand or request such as 'requested that', the subjunctive mood requires the base form of the verb ('submit') rather than the indicative form ('submits').",
    "partOfSpeech": "Adjective",
    "whyItFits": "Subjunctive mood requires the bare infinitive form after demanding or requesting verbs.",
    "optionMeta": {
      "The board requested that": {
        "en": "Main clause triggering the subjunctive mood",
        "bn": "সাবজাংক্টিভ মুড তৈরি কারক মূল ক্লজ",
        "why": "This clause correctly introduces a subjunctive requirement without error."
      },
      "the managing director submits": {
        "en": "Subordinate clause with incorrect verb mood",
        "bn": "ভুল ভার্ব মুডযুক্ত অধীনস্থ ক্লজ"
      },
      "a concise report before": {
        "en": "Noun phrase object with temporal conjunction",
        "bn": "সময়বাচক কনজাংশনসহ নাউন ফ্রেজ অবজেক্ট",
        "why": "This phrase is grammatically sound and correctly structured."
      },
      "the quarterly budget meeting begins.": {
        "en": "Subordinate temporal clause with correct agreement",
        "bn": "সঠিক এগ্রিমেন্টযুক্ত অধীনস্থ সময়বাচক ক্লজ",
        "why": "This clause has proper subject-verb agreement and tense."
      }
    }
  },
  {
    "id": "iba-err-0420",
    "difficulty": "medium",
    "targetWord": "propensity",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Investors with a high propensity for risk-taking often allocates their capital into volatile emerging markets.\"",
    "options": [
      "Investors with a high propensity",
      "emerging markets.",
      "their capital into volatile",
      "for risk-taking often allocates"
    ],
    "correctIndex": 3,
    "explanation": "The plural subject 'Investors' requires the plural verb 'allocate' instead of the singular verb 'allocates'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Subject-verb agreement requires plural verb 'allocate' for plural noun 'Investors'.",
    "optionMeta": {
      "Investors with a high propensity": {
        "en": "Plural subject noun phrase with modifier",
        "bn": "মডিফায়ারসহ বহুবচন সাবজেক্ট নাউন ফ্রেজ",
        "why": "This segment contains the correct plural subject."
      },
      "for risk-taking often allocates": {
        "en": "Prepositional modifier and verb with agreement error",
        "bn": "প্রিপজিশনাল মডিফায়ার এবং এগ্রিমেন্ট ভুলযুক্ত ভার্ব"
      },
      "their capital into volatile": {
        "en": "Object phrase with preposition",
        "bn": "প্রিপজিশনযুক্ত অবজেক্ট ফ্রেজ",
        "why": "This segment is grammatically correct."
      },
      "emerging markets.": {
        "en": "Compound noun object",
        "bn": "যৌগিক নাউন অবজেক্ট",
        "why": "This segment is grammatically correct."
      }
    }
  },
  {
    "id": "iba-err-0421",
    "difficulty": "hard",
    "targetWord": "malignant",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Had the regulatory agency detected the malignant corporate fraud earlier, fewer retail investors would lose their life savings.\"",
    "options": [
      "would lose their life savings.",
      "the malignant corporate fraud earlier,",
      "fewer retail investors",
      "Had the regulatory agency detected"
    ],
    "correctIndex": 0,
    "explanation": "This is a third conditional sentence expressing a counterfactual past situation. The main clause must use the structure 'would have + past participle' ('would have lost') rather than 'would lose'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Third conditional requires 'would have + past participle' in the main clause for past counterfactuals.",
    "optionMeta": {
      "Had the regulatory agency detected": {
        "en": "Inverted third conditional protasis in past perfect",
        "bn": "পাস্ট পারফেক্টে ইনভার্টেড থার্ড কন্ডিশনাল প্রোটাসিস",
        "why": "This is a grammatically correct inverted third conditional clause."
      },
      "the malignant corporate fraud earlier,": {
        "en": "Object noun phrase with adverb",
        "bn": "অ্যাডভার্বসহ অবজেক্ট নাউন ফ্রেজ",
        "why": "This segment is grammatically sound."
      },
      "fewer retail investors": {
        "en": "Subject noun phrase of the main clause",
        "bn": "প্রধান ক্লজের সাবজেক্ট নাউন ফ্রেজ",
        "why": "This segment is correctly structured with the proper quantifier 'fewer'."
      },
      "would lose their life savings.": {
        "en": "Main clause with incorrect conditional tense",
        "bn": "ভুল কন্ডিশনাল টেন্সযুক্ত প্রধান ক্লজ"
      }
    }
  },
  {
    "id": "iba-err-0423",
    "difficulty": "hard",
    "targetWord": "irresolute",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Being irresolute during moments of severe economic crisis are a luxury that neither the board nor the CEO can afford.\"",
    "options": [
      "Being irresolute during moments",
      "of severe economic crisis",
      "are a luxury that",
      "neither the board nor the CEO can afford."
    ],
    "correctIndex": 2,
    "explanation": "The subject is the gerund phrase 'Being irresolute during moments of severe economic crisis', which is singular. Therefore, the linking verb must be singular ('is') instead of plural ('are').",
    "partOfSpeech": "Adjective",
    "whyItFits": "A gerund phrase subject requires a singular verb regardless of intervening plural nouns.",
    "optionMeta": {
      "Being irresolute during moments": {
        "en": "Gerund phrase beginning the subject",
        "bn": "সাবজেক্ট গঠনকারী জেরান্ড ফ্রেজ",
        "why": "This is part of the singular gerund subject and is grammatically correct."
      },
      "of severe economic crisis": {
        "en": "Prepositional phrase modifying moments",
        "bn": "moments কে মডিফাইকারী প্রিপজিশনাল ফ্রেজ",
        "why": "This prepositional modifier is correctly formed."
      },
      "are a luxury that": {
        "en": "Linking verb with subject-verb agreement error",
        "bn": "সাবজেক্ট-ভার্ব এগ্রিমেন্ট ভুলযুক্ত লিংকিং ভার্ব"
      },
      "neither the board nor the CEO can afford.": {
        "en": "Relative clause with correct correlative conjunctions",
        "bn": "সঠিক পারস্পরিক কনজাংশনযুক্ত রিলেটিভ ক্লজ",
        "why": "The correlative structure 'neither... nor' correctly agrees with the singular noun 'CEO'."
      }
    }
  },
  {
    "id": "iba-err-0424",
    "difficulty": "easy",
    "targetWord": "enhance",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The central bank introduced new monetary policies to enhance economic growth and curbing inflation rates simultaneously.\"",
    "options": [
      "The central bank",
      "to enhance economic growth",
      "simultaneously",
      "and curbing inflation rates"
    ],
    "correctIndex": 3,
    "explanation": "The segment contains a parallelism error. It coordinates the infinitive 'to enhance' with the gerund 'curbing', which should instead be 'and curb'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Parallel structure requires elements joined by coordinating conjunctions to share the same grammatical form.",
    "optionMeta": {
      "The central bank": {
        "en": "Subject noun phrase acting as the agent of the sentence",
        "bn": "কেন্দ্রীয় ব্যাংক (বাক্যের মূল কর্তা)",
        "why": "This segment is grammatically correct as the subject of the sentence."
      },
      "to enhance economic growth": {
        "en": "Infinitive phrase functioning adverbially to express purpose",
        "bn": "অর্থনৈতিক প্রবৃদ্ধি বৃদ্ধি করার জন্য",
        "why": "This infinitive phrase is grammatically sound and correctly introduces the purpose."
      },
      "and curbing inflation rates": {
        "en": "Erroneous gerund phrase breaking parallel structure",
        "bn": "এবং মুদ্রাস্ফীতির হার নিয়ন্ত্রণ করা (সমান্তরালতার নিয়ম লঙ্ঘন করেছে)"
      },
      "simultaneously": {
        "en": "Adverb modifying the action of the policies",
        "bn": "একই সাথে",
        "why": "This adverb correctly modifies the verb phrases regarding policy implementation."
      }
    }
  },
  {
    "id": "iba-err-0426",
    "difficulty": "easy",
    "targetWord": "stringent",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Neither the managing director nor the board members was willing to relax the stringent lending criteria.\"",
    "options": [
      "Neither the managing director",
      "was willing",
      "nor the board members",
      "to relax"
    ],
    "correctIndex": 1,
    "explanation": "The segment 'was willing' is incorrect because with 'neither...nor', the verb must agree with the closer subject 'the board members', which is plural ('were willing').",
    "partOfSpeech": "Adjective",
    "whyItFits": "Subject-verb agreement rule for correlative conjunctions states that the verb agrees with the nearer subject.",
    "optionMeta": {
      "Neither the managing director": {
        "en": "First subject part of the correlative conjunction construction",
        "bn": "ব্যবস্থাপনা পরিচালকও নন",
        "why": "This first part of the subject is structurally correct."
      },
      "nor the board members": {
        "en": "Second plural subject part determining the verb number",
        "bn": "কিংবা পর্ষদের সদস্যরাও নন",
        "why": "This plural noun phrase is the closer subject that dictates a plural verb."
      },
      "was willing": {
        "en": "Erroneous singular verb form failing agreement rule",
        "bn": "ইচ্ছুক ছিলেন (একবচন হওয়ায় ভুল)"
      },
      "to relax": {
        "en": "Infinitive phrase following the adjective willing",
        "bn": "শিথিল করতে",
        "why": "This infinitive phrase correctly follows the adjective 'willing'."
      }
    }
  },
  {
    "id": "iba-err-0428",
    "difficulty": "medium",
    "targetWord": "transgression",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The internal auditor insisted that every financial transgression must be reported to the compliance committee immediately.\"",
    "options": [
      "The internal auditor",
      "insisted that",
      "every financial transgression",
      "must be reported"
    ],
    "correctIndex": 3,
    "explanation": "After verbs of mandating or insisting like 'insisted that', the subordinate clause must use the subjunctive mood ('be reported' without 'must'), or standard modal past if not subjunctive, but mixing 'insisted that' with 'must be reported' is redundant/incorrect; standard subjunctive requires 'be reported'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Subjunctive mood rules require the base form of the verb in 'that' clauses following verbs of insistence.",
    "optionMeta": {
      "The internal auditor": {
        "en": "Singular subject noun phrase representing the bank official",
        "bn": "অভ্যন্তরীণ নিরীক্ষক",
        "why": "This subject is grammatically correct and fits the banking context."
      },
      "insisted that": {
        "en": "Reporting verb triggering the subjunctive mood requirement",
        "bn": "জোর দিয়ে বলেছিলেন যে",
        "why": "This reporting verb is correct and correctly introduces the subjunctive clause."
      },
      "every financial transgression": {
        "en": "Subject noun phrase inside the subordinate clause",
        "bn": "প্রতিটি আর্থিক নিয়ম লঙ্ঘন",
        "why": "This noun phrase correctly incorporates the target vocabulary word."
      },
      "must be reported": {
        "en": "Erroneous verb phrase violating subjunctive mood rules",
        "bn": "অবশ্যই রিপোর্ট করতে হবে (সাবজাংক্টিভ নিয়মের ত্রুটি)"
      }
    }
  },
  {
    "id": "iba-err-0429",
    "difficulty": "medium",
    "targetWord": "hinder",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Unforeseen regulatory delays often hinder foreign investors to expand their operations in emerging markets.\"",
    "options": [
      "to expand their",
      "often hinder",
      "foreign investors",
      "Unforeseen regulatory delays"
    ],
    "correctIndex": 0,
    "explanation": "The verb 'hinder' takes the pattern 'hinder someone from doing something', not 'hinder someone to do something'. Thus, 'to expand' is incorrect.",
    "partOfSpeech": "Verb",
    "whyItFits": "Idiomatic usage requires 'hinder + object + from + gerund' rather than an infinitive.",
    "optionMeta": {
      "Unforeseen regulatory delays": {
        "en": "Plural subject noun phrase describing market friction",
        "bn": "অপ্রত্যাশিত নিয়ন্ত্রক বিলম্ব",
        "why": "This subject noun phrase is grammatically sound."
      },
      "often hinder": {
        "en": "Adverb and verb combination denoting regular impediment",
        "bn": "প্রায়শই বাধা সৃষ্টি করে",
        "why": "This verb is correctly conjugated for the plural subject."
      },
      "foreign investors": {
        "en": "Direct object noun phrase affected by the action",
        "bn": "বিদেশী বিনিয়োগকারী",
        "why": "This direct object is correctly placed after the verb 'hinder'."
      },
      "to expand their": {
        "en": "Erroneous infinitive phrase following hinder",
        "bn": "তাদের প্রসারিত করতে (ভুল ইনফিনিটিভ গঠন)"
      }
    }
  },
  {
    "id": "iba-err-0431",
    "difficulty": "medium",
    "targetWord": "baffle",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The sudden collapse of the regional bank continued to baffle financial analysts whom had predicted steady growth.\"",
    "options": [
      "The sudden collapse",
      "of the regional bank",
      "whom had predicted",
      "continued to baffle"
    ],
    "correctIndex": 2,
    "explanation": "The relative pronoun 'whom' is in the objective case, but it functions as the subject of the verb 'had predicted' inside the relative clause, so it must be 'who'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Relative pronouns acting as subjects of clauses must take the subjective case ('who').",
    "optionMeta": {
      "The sudden collapse": {
        "en": "Subject noun phrase denoting the event",
        "bn": "আঞ্চলিক ব্যাংকের হঠাৎ পতন",
        "why": "This subject noun phrase is correctly formed."
      },
      "of the regional bank": {
        "en": "Prepositional modifier specifying the institution",
        "bn": "আঞ্চলিক ব্যাংকটির",
        "why": "This prepositional phrase correctly modifies 'collapse'."
      },
      "continued to baffle": {
        "en": "Main verb phrase indicating persistent confusion",
        "bn": "অব্যাহতভাবে বিভ্রান্ত করছিল\"",
        "why": "This verb phrase is grammatically sound."
      },
      "whom had predicted": {
        "en": "Erroneous relative pronoun case acting as a subject",
        "bn": "যাঁরা ভবিষ্যদ্বাণী করেছিলেন (ভুল সর্বনাম কেস)"
      }
    }
  },
  {
    "id": "iba-err-0432",
    "difficulty": "hard",
    "targetWord": "infallible",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Had the risk management committee been more rigorous, they would have prevented the infallible error that triggered the crisis.\"",
    "options": [
      "Had the risk management",
      "been more rigorous",
      "they would have prevented",
      "the infallible error"
    ],
    "correctIndex": 3,
    "explanation": "The adjective 'infallible' means 'incapable of making mistakes' or 'unerring', which contradicts the noun 'error' (an infallible error is a logical contradiction/semantic misuse). Furthermore, committees are typically treated as singular ('it') in formal American English, though plural is acceptable in British; the primary error here is the lexical contradiction/misuse of 'infallible'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Semantic misuse of a vocabulary word creates an illogical collocation with the modified noun.",
    "optionMeta": {
      "Had the risk management": {
        "en": "Inverted third conditional clause opening",
        "bn": "ঝুঁকি ব্যবস্থাপনা কমিটি যদি",
        "why": "This inverted conditional structure is grammatically correct."
      },
      "been more rigorous": {
        "en": "Complement part of the conditional clause",
        "bn": "আরও কঠোর হতো",
        "why": "This segment correctly completes the past conditional protasis."
      },
      "they would have prevented": {
        "en": "Main clause expressing the hypothetical past result",
        "bn": "তাহলে তারা রোধ করতে পারত",
        "why": "This conditional apodosis follows standard third conditional rules."
      },
      "the infallible error": {
        "en": "Erroneous collocation with a semantically contradictory adjective",
        "bn": "অব্যর্থ ত্রুটি (শব্দগত অর্থগত বিরোধ)"
      }
    }
  },
  {
    "id": "iba-err-0433",
    "difficulty": "hard",
    "targetWord": "acclaimed",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The newly appointed CEO, whom is widely acclaimed for restructuring distressed firms, presented a comprehensive turnaround strategy.\"",
    "options": [
      "whom is widely acclaimed",
      "The newly appointed CEO",
      "for restructuring distressed",
      "presented a comprehensive"
    ],
    "correctIndex": 0,
    "explanation": "The relative pronoun 'whom' is in the objective case, but it serves as the subject of the verb 'is' inside the relative clause. It must be corrected to 'who'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "A relative pronoun must take the subjective case ('who') when it acts as the subject of its own clause.",
    "optionMeta": {
      "The newly appointed CEO": {
        "en": "Subject noun phrase denoting the corporate leader",
        "bn": "নবনিযুক্ত প্রধান নির্বাহী কর্মকর্তা",
        "why": "This subject phrase is grammatically correct."
      },
      "whom is widely acclaimed": {
        "en": "Erroneous relative clause using objective pronoun as subject",
        "bn": "যাঁকে ব্যাপকভাবে প্রশংসিত করা হয় (অবজেক্টিভ প্রোনাউনের ভুল ব্যবহার)"
      },
      "for restructuring distressed": {
        "en": "Prepositional phrase with a gerund modifying the acclaim",
        "bn": "দুর্বল প্রতিষ্ঠান পুনর্গঠনের জন্য",
        "why": "This phrase is grammatically sound and uses appropriate financial terminology."
      },
      "presented a comprehensive": {
        "en": "Main verb phrase introducing the strategy",
        "bn": "একটি ব্যাপক কৌশল উপস্থাপন করেছিলেন",
        "why": "This main verb phrase correctly matches the subject in tense and number."
      }
    }
  },
  {
    "id": "iba-err-0436",
    "difficulty": "easy",
    "targetWord": "capricious",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The capricious nature of the global currency markets make economic forecasting extremely difficult.\"",
    "options": [
      "The capricious nature",
      "of the global currency markets",
      "extremely difficult",
      "make economic forecasting"
    ],
    "correctIndex": 3,
    "explanation": "The verb 'make' does not agree in number with its singular subject 'nature'. It should be 'makes'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Subject-verb agreement requires the singular verb 'makes' to match the singular head noun 'nature', ignoring the intervening plural noun 'markets'.",
    "optionMeta": {
      "The capricious nature": {
        "en": "Singular subject noun phrase containing target word",
        "bn": "স্বভাবগত অস্থিরতা",
        "why": "This serves as the singular subject of the sentence, requiring a singular verb."
      },
      "of the global currency markets": {
        "en": "Prepositional modifier phrase",
        "bn": "বৈশ্বিক মুদ্রা বাজারের",
        "why": "This prepositional phrase modifies 'nature' and does not determine the verb number."
      },
      "make economic forecasting": {
        "en": "Contains the subject-verb agreement error",
        "bn": "অর্থনৈতিক প্রাক্কলন তৈরি করে"
      },
      "extremely difficult": {
        "en": "Object complement adjective phrase",
        "bn": "অত্যন্ত কঠিন",
        "why": "This functions correctly as an adjective complement describing economic forecasting."
      }
    }
  },
  {
    "id": "iba-err-0437",
    "difficulty": "medium",
    "targetWord": "affluent",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Several affluent investors from Dhaka has proposed funding the new technological startup incubator.\"",
    "options": [
      "from Dhaka has proposed",
      "Several affluent investors",
      "funding the new",
      "technological startup incubator"
    ],
    "correctIndex": 0,
    "explanation": "The auxiliary verb 'has' is incorrect because the subject 'investors' is plural and requires 'have'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Subject-verb agreement mandates a plural verb ('have') to match the plural subject noun 'investors'.",
    "optionMeta": {
      "Several affluent investors": {
        "en": "Plural subject noun phrase with target word",
        "bn": "কয়েকজন ধনী বিনিয়োগকারী",
        "why": "This is a plural noun phrase acting as the correct subject of the clause."
      },
      "from Dhaka has proposed": {
        "en": "Contains subject-verb agreement error",
        "bn": "ঢাকা থেকে প্রস্তাব করেছে"
      },
      "funding the new": {
        "en": "Gerund phrase indicating action",
        "bn": "নতুন অর্থায়ন করা",
        "why": "This gerund phrase correctly takes a direct object without any grammatical flaw."
      },
      "technological startup incubator": {
        "en": "Compound noun object phrase",
        "bn": "প্রযুক্তিগত স্টার্টআপ ইনকিউবেটর",
        "why": "This functions properly as the direct object of the gerund 'funding'."
      }
    }
  },
  {
    "id": "iba-err-0438",
    "difficulty": "hard",
    "targetWord": "opprobrium",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Despite facing severe opprobrium from regulatory bodies, the corrupt executives refused returning the embezzled funds.\"",
    "options": [
      "Despite facing severe",
      "refused returning the embezzled funds",
      "the corrupt executives",
      "opprobrium from regulatory bodies"
    ],
    "correctIndex": 1,
    "explanation": "The verb 'refuse' must be followed by an infinitive ('refused to return') rather than a gerund ('returning').",
    "partOfSpeech": "Noun",
    "whyItFits": "Complement error: the verb 'refuse' takes an infinitive complement, so 'returning' should be corrected to 'to return'.",
    "optionMeta": {
      "Despite facing severe": {
        "en": "Prepositional concessive clause starter",
        "bn": "তীব্র মুখোমুখি হওয়া সত্ত্বেও",
        "why": "This concessive clause is grammatically sound, using a preposition followed by a participle."
      },
      "opprobrium from regulatory bodies": {
        "en": "Object noun phrase with target word",
        "bn": "নিয়ন্ত্রক সংস্থাগুলোর পক্ষ থেকে গ্লানি",
        "why": "This functions correctly as the object of the participle 'facing'."
      },
      "the corrupt executives": {
        "en": "Main clause subject noun phrase",
        "bn": "দুর্নীতিগ্রস্ত নির্বাহীরা",
        "why": "This serves as the proper plural subject for the main verb 'refused'."
      },
      "refused returning the embezzled funds": {
        "en": "Contains verbal complement error",
        "bn": "আত্মসাৎ করা তহবিল ফেরত দিতে অস্বীকার করেছিল"
      }
    }
  },
  {
    "id": "iba-err-0440",
    "difficulty": "medium",
    "targetWord": "bashful",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Although she was naturally bashful during meetings, her written proposals was always exceptionally detailed and persuasive.\"",
    "options": [
      "Although she was naturally",
      "bashful during meetings",
      "always exceptionally detailed and persuasive",
      "her written proposals was"
    ],
    "correctIndex": 3,
    "explanation": "The subject 'proposals' is plural, but the verb 'was' is singular. It must be 'were'.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Subject-verb agreement requires the plural verb 'were' to match the plural subject 'proposals'.",
    "optionMeta": {
      "Although she was naturally": {
        "en": "Subordinate concessive clause",
        "bn": "যদিও সে স্বাভাবিকভাবে ছিল",
        "why": "This clause correctly uses a subject and a past tense linking verb."
      },
      "bashful during meetings": {
        "en": "Predicate adjective phrase with target word",
        "bn": "বৈঠকের সময় লাজুক",
        "why": "This functions correctly as the predicate adjective description for the pronoun 'she'."
      },
      "her written proposals was": {
        "en": "Contains subject-verb agreement error",
        "bn": "তার লিখিত প্রস্তাবগুলো ছিল"
      },
      "always exceptionally detailed and persuasive": {
        "en": "Predicate adjective complement",
        "bn": "সর্বদা ব্যতিক্রমীভাবে বিস্তারিত এবং প্ররোচক",
        "why": "This coordinates multiple adjectives correctly following the linking verb."
      }
    }
  },
  {
    "id": "iba-err-0444",
    "difficulty": "hard",
    "targetWord": "zest",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Not only did the young entrepreneur exhibit extraordinary zest for innovation, but she also manage all financial logistics flawlessly.\"",
    "options": [
      "Not only did the young",
      "entrepreneur exhibit extraordinary zest",
      "for innovation, but she also",
      "manage all financial logistics flawlessly."
    ],
    "correctIndex": 3,
    "explanation": "In correlative conjunctions ('not only... but also'), the verb tense must parallel. Since 'did... exhibit' is past tense, 'manage' must be past tense ('managed').",
    "partOfSpeech": "Noun",
    "whyItFits": "Parallelism and tense consistency: the auxiliary 'did' governs the past tense, so 'manage' must be 'managed'.",
    "optionMeta": {
      "Not only did the young": {
        "en": "Correlative conjunction inversion starter",
        "bn": "কেবল যুবকরাই নয়",
        "why": "This correctly uses subject-auxiliary inversion following 'Not only'."
      },
      "entrepreneur exhibit extraordinary zest": {
        "en": "Subject and base verb phrase with target word",
        "bn": "উদ্যোক্তা প্রদর্শন অসাধারণ উদ্দীপনা",
        "why": "This phrase correctly follows the auxiliary 'did' with a base verb."
      },
      "for innovation, but she also": {
        "en": "Transition clause of correlative pair",
        "bn": "উদ্ভাবনের জন্য, তবে সে আরও",
        "why": "This correctly establishes the second half of the 'not only... but also' structure."
      },
      "manage all financial logistics flawlessly.": {
        "en": "Contains verb tense parallelism error",
        "bn": "সমস্ত আর্থিক লজিস্টিক ত্রুটিহীনভাবে পরিচালনা করুন"
      }
    }
  },
  {
    "id": "iba-err-0445",
    "difficulty": "hard",
    "targetWord": "covet",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Hardly had the central bank announced the new interest rates than several commercial banks began to covet market share.\"",
    "options": [
      "than several commercial banks",
      "announced the new interest rates",
      "Hardly had the central bank",
      "began to covet market share."
    ],
    "correctIndex": 0,
    "explanation": "The correlative correlative pair 'Hardly... when' (or 'scarcely... when') must be used, not 'Hardly... than'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Correlative pairing rule: 'Hardly' or 'Scarcely' must be followed by 'when' (or 'before'), not 'than' (which pairs with 'no sooner').",
    "optionMeta": {
      "Hardly had the central bank": {
        "en": "Inverted past perfect clause starter",
        "bn": "কেন্দ্রীয় ব্যাংক সবেমাত্র ঘোষণা করেছিল",
        "why": "This inversion after 'Hardly' is grammatically correct."
      },
      "announced the new interest rates": {
        "en": "Participle phrase with direct object",
        "bn": "নতুন সুদের হার ঘোষণা করেছে",
        "why": "This past participle phrase correctly completes the auxiliary verb structure."
      },
      "than several commercial banks": {
        "en": "Contains correlative conjunction pairing error",
        "bn": "কয়েকটি বাণিজ্যিক ব্যাংকের চেয়ে"
      },
      "began to covet market share.": {
        "en": "Main clause verb phrase with target word",
        "bn": "বাজারের অংশীদারিত্ব লোভ করতে শুরু করেছে",
        "why": "This correctly utilizes the infinitive complement following the verb 'began'."
      }
    }
  },
  {
    "id": "iba-err-0446",
    "difficulty": "medium",
    "targetWord": "idiosyncrasy",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Every corporate leader has their own unique idiosyncrasy when it comes to managing high-stakes negotiations.\"",
    "options": [
      "Every corporate leader",
      "has their own unique",
      "idiosyncrasy when it comes",
      "to managing high-stakes negotiations."
    ],
    "correctIndex": 1,
    "explanation": "Pronoun-antecedent agreement error: 'Every corporate leader' is singular, so it should take the singular possessive pronoun 'his or her' or 'its' instead of the plural 'their'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Pronoun agreement rule: singular distributive antecedents like 'Every corporate leader' require singular pronouns ('his or her').",
    "optionMeta": {
      "Every corporate leader": {
        "en": "Singular distributive subject noun phrase",
        "bn": "প্রতিটি কর্পোরেট নেতা",
        "why": "This functions correctly as a singular distributive subject."
      },
      "has their own unique": {
        "en": "Contains pronoun-antecedent agreement error with target word",
        "bn": "নিজস্ব অনন্য আছে"
      },
      "idiosyncrasy when it comes": {
        "en": "Direct object and relative clause",
        "bn": "ব্যতিক্রমী স্বভাব যখন আসে",
        "why": "This correctly pairs the singular noun with an idiomatic temporal clause."
      },
      "to managing high-stakes negotiations.": {
        "en": "Prepositional gerund phrase",
        "bn": "উচ্চ-ঝুঁকিপূর্ণ আলোচনা পরিচালনার ক্ষেত্রে",
        "why": "This correctly uses a gerund after the preposition 'to' in a phrasal context."
      }
    }
  },
  {
    "id": "iba-err-0447",
    "difficulty": "easy",
    "targetWord": "permit",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The central bank do not permit commercial lenders to bypass the mandated capital reserve requirements during a liquidity crunch.\"",
    "options": [
      "The central bank",
      "commercial lenders",
      "do not permit",
      "mandated capital reserve"
    ],
    "correctIndex": 2,
    "explanation": "The subject 'The central bank' is singular and requires the singular auxiliary verb 'does' instead of 'do'.",
    "partOfSpeech": "verb",
    "whyItFits": "Subject-verb agreement dictates that a singular third-person subject takes a singular verb.",
    "optionMeta": {
      "The central bank": {
        "en": "Subject noun phrase, singular third person",
        "bn": "কেন্দ্রীয় ব্যাংক, একবচন কর্তা",
        "why": "This subject is grammatically correct and correctly triggers a singular verb."
      },
      "do not permit": {
        "en": "Plural auxiliary verb with singular subject",
        "bn": "বহুবচন সাহায্যকারী ক্রিয়া যা একবচনের সাথে ভুল"
      },
      "commercial lenders": {
        "en": "Direct object noun phrase",
        "bn": "বাণিজ্যিক ঋণদাতা, কর্মপদ",
        "why": "This phrase correctly functions as the plural object of the infinitive verb 'permit'."
      },
      "mandated capital reserve": {
        "en": "Adjectival modifier phrase",
        "bn": "বাধ্যতামূলক মূলধন রিজার্ভ বুঝাতে সঠিক বিশেষণগুচ্ছ",
        "why": "This phrase correctly modifies requirements without any grammatical flaw."
      }
    }
  },
  {
    "id": "iba-err-0448",
    "difficulty": "easy",
    "targetWord": "august",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The august board of directors announced that they will increase dividend payouts for all shareholders next month.\"",
    "options": [
      "The august board",
      "announced that",
      "for all shareholders",
      "they will increase"
    ],
    "correctIndex": 3,
    "explanation": "Since the announcement refers to a scheduled corporate decision, the past tense 'announced' requires the future-in-the-past 'would' instead of 'will'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Sequence of tenses requires that a past reporting verb governs a corresponding past or conditional form.",
    "optionMeta": {
      "The august board": {
        "en": "Singular collective subject with adjective",
        "bn": "সম্মানিত পর্ষদ, একবচন কর্তা",
        "why": "The adjective and subject agreement are entirely proper here."
      },
      "announced that": {
        "en": "Past tense reporting verb and conjunction",
        "bn": "অতীত কালের মূল ক্রিয়া এবং সংযোজক",
        "why": "This main verb correctly sets the past time frame for the dependent clause."
      },
      "they will increase": {
        "en": "Future tense modal inside past context",
        "bn": "অতীতের প্রেক্ষাপটে ভবিষ্যৎ কালের ভুল প্রয়োগ"
      },
      "for all shareholders": {
        "en": "Prepositional phrase indicating beneficiaries",
        "bn": "সকল শেয়ারহোল্ডারের জন্য নির্দেশক অব্যয়গুচ্ছ",
        "why": "The prepositional phrase is grammatically sound and properly positioned."
      }
    }
  },
  {
    "id": "iba-err-0449",
    "difficulty": "easy",
    "targetWord": "indifferent",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Many retail investors remained indifferent regarding the sudden volatility in the foreign exchange market.\"",
    "options": [
      "regarding the",
      "remained indifferent",
      "Many retail investors",
      "sudden volatility"
    ],
    "correctIndex": 0,
    "explanation": "The adjective 'indifferent' standardly takes the preposition 'to' rather than 'regarding'.",
    "partOfSpeech": "adjective",
    "whyItFits": "Idiomatic preposition usage requires 'indifferent to' instead of 'indifferent regarding'.",
    "optionMeta": {
      "Many retail investors": {
        "en": "Plural subject noun phrase",
        "bn": "অনেক খুচরা বিনিয়োগকারী, বহুবচন কর্তা",
        "why": "The subject and its determiner are correctly matched and grammatically sound."
      },
      "remained indifferent": {
        "en": "Linking verb with predicate adjective",
        "bn": "সংযোজক ক্রিয়া এবং বিশেষ্য গুণবাচক পদ",
        "why": "The linking verb and adjective pairing is grammatically correct."
      },
      "regarding the": {
        "en": "Prepositional choice following indifferent",
        "bn": "ভুল অব্যয় ব্যবহারের অংশ"
      },
      "sudden volatility": {
        "en": "Noun phrase object of preposition",
        "bn": "হঠাৎ বাজার অস্থিরতা বুঝাতে বিশেষ্য পদগুচ্ছ",
        "why": "This noun phrase functions correctly as the object within the prepositional phrase."
      }
    }
  },
  {
    "id": "iba-err-0450",
    "difficulty": "medium",
    "targetWord": "bolster",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"To bolster its foreign exchange reserves, the central bank implemented strict export controls and has increased interest rates.\"",
    "options": [
      "To bolster its",
      "and has increased",
      "implemented strict",
      "the central bank"
    ],
    "correctIndex": 1,
    "explanation": "Lack of parallelism: the past tense verb 'implemented' must coordinate with another past tense verb 'increased', not the present perfect 'has increased'.",
    "partOfSpeech": "verb",
    "whyItFits": "Parallel structure requires verbs sharing the same subject in a compound predicate to match in tense.",
    "optionMeta": {
      "To bolster its": {
        "en": "Infinitive phrase expressing purpose",
        "bn": "উদ্দেশ্য প্রকাশকারী ইনফিনিটিভ গুচ্ছ",
        "why": "The infinitive phrase correctly introduces the purpose of the policy action."
      },
      "the central bank": {
        "en": "Main subject of the independent clause",
        "bn": "প্রধান বাক্যের মূল কর্তা",
        "why": "The subject noun phrase is properly formulated and placed."
      },
      "implemented strict": {
        "en": "Simple past verb with adjective",
        "bn": "অতীত কালের ক্রিয়া এবং বিশেষণ",
        "why": "This verb establishes the simple past tense timeline for the sentence actions."
      },
      "and has increased": {
        "en": "Present perfect verb breaking tense parallelism",
        "bn": "অসামঞ্জস্যপূর্ণ বর্তমান পূর্ণকাল"
      }
    }
  },
  {
    "id": "iba-err-0451",
    "difficulty": "medium",
    "targetWord": "appraise",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Before approving the industrial loan, the senior credit officer insisted that the collateral properties is appraised by an independent auditor.\"",
    "options": [
      "Before approving the",
      "insisted that the",
      "collateral properties is",
      "appraised by"
    ],
    "correctIndex": 2,
    "explanation": "In a mandative subjunctive clause following 'insisted that', the plural subject 'collateral properties' must take the base verb 'be' rather than 'is'.",
    "partOfSpeech": "verb",
    "whyItFits": "Subjunctive mood requires the base form of the verb after verbs of demand, request, or insistence.",
    "optionMeta": {
      "Before approving the": {
        "en": "Prepositional time clause modifier",
        "bn": "সময় নির্দেশক অব্যয়গত গুচ্ছ",
        "why": "This introductory phrase correctly establishes the timing of the loan review."
      },
      "insisted that the": {
        "en": "Demand verb triggering subjunctive mood",
        "bn": "দাবি সূচক ক্রিয়া যা সাবজাংক্টিভ রূপ নির্দেশ করে",
        "why": "The reporting verb correctly introduces a mandative clause requirement."
      },
      "collateral properties is": {
        "en": "Plural subject paired with singular verb",
        "bn": "বহুবচন কর্তার সাথে একবচন ক্রিয়ার ভুল প্রয়োগ"
      },
      "appraised by": {
        "en": "Passive participle with agent preposition",
        "bn": "কর্মবাচ্য রূপ এবং কর্তাকারক নির্দেশক",
        "why": "This passive construction correctly links to the external agent."
      }
    }
  },
  {
    "id": "iba-err-0456",
    "difficulty": "hard",
    "targetWord": "remonstrate",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Had the chief risk officer remonstrated against the high-risk investment strategy earlier, the financial institution could avert the subsequent bankruptcy.\"",
    "options": [
      "Had the chief",
      "risk officer remonstrated",
      "against the high-risk",
      "could avert the"
    ],
    "correctIndex": 3,
    "explanation": "In a third conditional sentence expressing a hypothetical past counterfactual, the main clause requires 'could have averted' instead of 'could avert'.",
    "partOfSpeech": "verb",
    "whyItFits": "Third conditional structures require 'would/could/might have + past participle' in the main clause.",
    "optionMeta": {
      "Had the chief": {
        "en": "Inverted third conditional clause starter",
        "bn": "উল্টানো তৃতীয় শর্তবাচক বাক্যের প্রথমাংশ",
        "why": "Inverting 'Had' with the subject correctly forms a formal third conditional clause."
      },
      "risk officer remonstrated": {
        "en": "Subject and past participle verb",
        "bn": "কর্তা এবং অতীত কৃদন্ত ক্রিয়া",
        "why": "This segment properly contains the subject and past participle of the conditional clause."
      },
      "against the high-risk": {
        "en": "Prepositional phrase modifying objection",
        "bn": "ঝুঁকিপূর্ণ বিনিয়োগের বিরুদ্ধে প্রতিবাদ বুঝাতে অব্যয়গুচ্ছ",
        "why": "The prepositional phrase accurately describes the target of the remonstration."
      },
      "could avert the": {
        "en": "Incorrect modal verb tense in third conditional",
        "bn": "তৃতীয় শর্তে ভুল মোডাল ক্রিয়ার কাল"
      }
    }
  },
  {
    "id": "iba-err-0457",
    "difficulty": "hard",
    "targetWord": "lugubrious",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Despite the lugubrious tone of the annual report, the investors remained optimistic regarding the company's long-term profitability.\"",
    "options": [
      "regarding the company's",
      "tone of the",
      "annual report, the",
      "Despite the lugubrious"
    ],
    "correctIndex": 0,
    "explanation": "Idiomatic preposition error: 'optimistic' takes the preposition 'about' rather than 'regarding' in standard formal usage.",
    "partOfSpeech": "adjective",
    "whyItFits": "Adjectives of attitude and emotion ('optimistic', 'hopeful') standardly require 'about' or 'toward'.",
    "optionMeta": {
      "Despite the lugubrious": {
        "en": "Preposition of concession with adjective",
        "bn": "স্বত্ব্যবোধক অব্যয় এবং বিষণ্ণ বিশেষণ",
        "why": "This prepositional phrase correctly establishes a concessive condition."
      },
      "tone of the": {
        "en": "Noun phrase indicating mood or quality",
        "bn": "প্রতিবেদনের ভাব বা সুর নির্দেশক অংশ",
        "why": "The noun phrase correctly identifies the property of the report."
      },
      "annual report, the": {
        "en": "Noun adjunct and subject article",
        "bn": "বার্ষিক প্রতিবেদন এবং কর্তার নির্দেশক",
        "why": "This segment bridges the dependent concessive clause and the main subject."
      },
      "regarding the company's": {
        "en": "Incorrect preposition following optimistic",
        "bn": "আশাবাদী শব্দের পর ভুল অব্যয় ব্যবহার"
      }
    }
  },
  {
    "id": "iba-err-0458",
    "difficulty": "hard",
    "targetWord": "harangue",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"The union leader delivered a fiery harangue to the striking workers, urging them maintaining their picket lines until management offered a fair wage.\"",
    "options": [
      "delivered a fiery",
      "urging them maintaining",
      "harangue to the",
      "until management offered"
    ],
    "correctIndex": 1,
    "explanation": "Gerund complement error: the verb 'urge' requires an infinitive clause structure ('urging them to maintain') rather than a participle phrase with a bare gerund ('them maintaining').",
    "partOfSpeech": "noun",
    "whyItFits": "The verb 'urge' takes an object followed by an infinitive (urge someone to do something).",
    "optionMeta": {
      "delivered a fiery": {
        "en": "Past tense verb with descriptive adjective",
        "bn": "অতীত কালের ক্রিয়া এবং জোরালো বিশেষণ",
        "why": "This verb phrase correctly introduces the action of speech delivery."
      },
      "harangue to the": {
        "en": "Noun object with directional preposition",
        "bn": "বক্তৃতা এবং দিক নির্দেশক অব্যয়",
        "why": "The noun functions properly as the direct object of the delivery."
      },
      "urging them maintaining": {
        "en": "Incorrect gerund complement structure",
        "bn": "ভুল জেরাড কমপ্লিমেন্ট কাঠামো"
      },
      "until management offered": {
        "en": "Subordinating time clause with subject-verb",
        "bn": "কর্তা ও ক্রিয়া সহ সময় নির্দেশক অধীন বাক্যংশ",
        "why": "This clause correctly specifies the time boundary for the picket lines."
      }
    }
  },
  {
    "id": "iba-err-0459",
    "difficulty": "hard",
    "targetWord": "plutocracy",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Economists argued that the proposed tax reforms would transform the democratic welfare state into a rigid plutocracy whom prioritizes corporate wealth over public welfare.\"",
    "options": [
      "transform the democratic",
      "welfare state into",
      "whom prioritizes corporate",
      "a rigid plutocracy"
    ],
    "correctIndex": 2,
    "explanation": "Relative pronoun error: 'plutocracy' is a non-human entity, so it must be modified by 'that' or 'which' rather than the subjective relative pronoun 'whom'.",
    "partOfSpeech": "noun",
    "whyItFits": "Relative pronouns must agree in animacy; 'whom' is strictly for human objects, whereas non-human nouns take 'which' or 'that'.",
    "optionMeta": {
      "transform the democratic": {
        "en": "Infinitive complement verb with adjective",
        "bn": "পরিবর্তন করার ক্রিয়া এবং গণতান্ত্রিক বিশেষণ",
        "why": "This segment correctly initiates the transformation outcome of the policy."
      },
      "welfare state into": {
        "en": "Noun phrase object and preposition",
        "bn": "কল্যাণ রাষ্ট্র এবং রূপান্তরের অব্যয়",
        "why": "The noun phrase and preposition form a correct directional transition."
      },
      "a rigid plutocracy": {
        "en": "Determiner, adjective, and target noun",
        "bn": "নির্ধারক, বিশেষণ এবং লক্ষ্য বিশেষ্য পদ",
        "why": "This noun phrase serves correctly as the destination object of the transformation."
      },
      "whom prioritizes corporate": {
        "en": "Incorrect relative pronoun for non-human entity",
        "bn": "অমানব সত্তার জন্য ভুল আপেক্ষিক সর্বনাম"
      }
    }
  },
  {
    "id": "iba-err-0460",
    "difficulty": "medium",
    "targetWord": "innate",
    "questionFormat": "error_identification",
    "prompt": "Identify the segment containing a grammatical or usage error:\n\"Despite lacking formal training in corporate finance, the young entrepreneur demonstrated an innate ability for identifying profitable market niches.\"",
    "options": [
      "Despite lacking formal",
      "training in corporate",
      "finance, the young",
      "ability for identifying"
    ],
    "correctIndex": 3,
    "explanation": "Idiomatic collocation error: the noun 'ability' standardly takes the infinitive ('ability to identify') rather than the preposition 'for' followed by a gerund.",
    "partOfSpeech": "adjective",
    "whyItFits": "Nouns denoting capacity or capability ('ability', 'capacity') take the infinitive form to state the action.",
    "optionMeta": {
      "Despite lacking formal": {
        "en": "Prepositional concessive clause starter",
        "bn": "স্বত্ব্যবোধক প্রথমাংশ",
        "why": "This participial phrase correctly establishes the concessive condition."
      },
      "training in corporate": {
        "en": "Noun phrase object with preposition",
        "bn": "প্রাতিষ্ঠানিক প্রশিক্ষণ নির্দেশক অংশ",
        "why": "The phrase accurately defines the domain of missing training."
      },
      "finance, the young": {
        "en": "Subject noun phrase with modifier",
        "bn": "বিশেষ্য এবং তরুণ উদ্যোক্তা নির্দেশক অংশ",
        "why": "This segment correctly concludes the introductory clause and introduces the subject."
      },
      "ability for identifying": {
        "en": "Incorrect prepositional complement after ability",
        "bn": "এবিলিটি শব্দের পর ভুল অব্যয় ও জেরাড"
      }
    }
  },
  {
    "id": "iba-gram-0461",
    "difficulty": "easy",
    "targetWord": "acclimatize",
    "questionFormat": "choose_correct_sentence",
    "prompt": "Choose the grammatically accurate and idiomatic sentence:",
    "options": [
      "It took the expatriate several weeks to acclimatize to the harsh winter climate.",
      "It took the expatriate several weeks to acclimatizing to the harsh winter climate.",
      "It took the expatriate several weeks for acclimatizing to the harsh winter climate.",
      "It took the expatriate several weeks to acclimatize in the harsh winter climate."
    ],
    "correctIndex": 0,
    "explanation": "The infinitive 'to acclimatize' is correctly used after 'took [someone] several weeks' to express purpose. 'Acclimatize' takes the preposition 'to' rather than 'in'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Proper infinitive verb form and prepositional usage.",
    "optionMeta": {
      "It took the expatriate several weeks to acclimatize to the harsh winter climate.": {
        "en": "Correct usage of infinitive and preposition",
        "bn": "অপরিচিত পরিবেশে অভ্যস্ত হওয়া বোঝাতে সঠিক ইনফিনিটিভ এবং প্রিপজিশন ব্যবহৃত হয়েছে।"
      },
      "It took the expatriate several weeks to acclimatizing to the harsh winter climate.": {
        "en": "Incorrect use of gerund after 'to' instead of base verb",
        "bn": "ইনফিনিটিভ 'to'-এর পরে জিরান্ড (-ing) ব্যবহার করা ভুল।",
        "why": "The particle 'to' functions as part of the infinitive marker here, requiring the base verb 'acclimatize' instead of the gerund."
      },
      "It took the expatriate several weeks for acclimatizing to the harsh winter climate.": {
        "en": "Incorrect prepositional phrase structure",
        "bn": "ভুল প্রিপজিশনাল ফ্রেজ ব্যবহার করা হয়েছে।",
        "why": "The structure 'took [someone] time to do something' requires the infinitive 'to acclimatize', not the preposition 'for' followed by a gerund."
      },
      "It took the expatriate several weeks to acclimatize in the harsh winter climate.": {
        "en": "Incorrect preposition following acclimatize",
        "bn": "acclimatize শব্দের পর ভুল প্রিপজিশন 'in' ব্যবহার করা হয়েছে।",
        "why": "The verb 'acclimatize' correctly pairs with the preposition 'to' to indicate adaptation to a new environment, not 'in'."
      }
    }
  },
  {
    "id": "iba-gram-0462",
    "difficulty": "easy",
    "targetWord": "permeable",
    "questionFormat": "sentence_correction",
    "prompt": "Select the option that best corrects the bracketed segment in:\n\"Having reviewed the quarterly ledger, [errors were immediately flagged by the auditor].\"",
    "options": [
      "errors were flagged immediately by the auditor",
      "the auditor immediately flagged errors",
      "there were errors flagged immediately by the auditor",
      "having errors flagged by the auditor instantly"
    ],
    "correctIndex": 1,
    "explanation": "Option A fixes the dangling modifier by placing the logical subject of the participial phrase ('the auditor') immediately after the comma.",
    "partOfSpeech": "Adjective",
    "whyItFits": "Resolves dangling modifier errors by ensuring the introductory participle modifies the correct agent.",
    "optionMeta": {
      "the auditor immediately flagged errors": {
        "en": "Correctly places the agent right after the introductory participle.",
        "bn": "সূচনামূলক পার্টিসিপলের ঠিক পরেই সঠিক কর্তা স্থাপন করেছে।"
      },
      "errors were flagged immediately by the auditor": {
        "en": "Leaves the dangling modifier uncorrected in the passive voice.",
        "bn": "প্যাসিভ ভয়েসের কারণে ঝুলে থাকা মডিফায়ার ত্রুটি ঠিক হয়নি।",
        "why": "The passive structure keeps 'errors' as the subject, which cannot logically 'review the quarterly ledger'."
      },
      "there were errors flagged immediately by the auditor": {
        "en": "Maintains the dangling modifier with an expletive subject.",
        "bn": "এক্সপ্লেটিভ সাবজেক্ট ব্যবহারের মাধ্যমে মডিফায়ারের ত্রুটি বহাল রেখেছে।",
        "why": "The introductory 'there' does not perform the reviewing action, leaving the participle dangling."
      },
      "having errors flagged by the auditor instantly": {
        "en": "Fails to provide a main independent clause predicate.",
        "bn": "বাক্যের প্রধান অংশ বা সমাপ্তি ক্রিয়া প্রদান করতে ব্যর্থ হয়েছে।",
        "why": "This phrase lacks a finite verb, leaving the entire sentence a fragmented fragment."
      }
    }
  },
  {
    "id": "iba-gram-0463",
    "difficulty": "easy",
    "targetWord": "castigate",
    "questionFormat": "choose_correct_sentence",
    "prompt": "Choose the sentence with accurate subject-verb agreement and modifier placement:",
    "options": [
      "Publicly the manager deciding to castigate the employee for his negligence.",
      "The manager decided publicly for to castigate the employee for his negligence.",
      "The manager decided to castigate the employee publicly for his negligence.",
      "To castigate publicly the employee the manager were deciding for his negligence."
    ],
    "correctIndex": 2,
    "explanation": "Option A places the adverb correctly after the infinitive phrase and maintains correct subject-verb agreement with the singular subject 'manager'.",
    "partOfSpeech": "Verb",
    "whyItFits": "Accurate placement of adverbs and standard verb complementation make option A grammatically flawless.",
    "optionMeta": {
      "The manager decided to castigate the employee publicly for his negligence.": {
        "en": "Correct placement of the infinitive and adverb with a singular subject.",
        "bn": "সঠিক বিষয় এবং ক্রিয়ার মিলসহ নির্ভুল বাক্য।"
      },
      "The manager decided publicly for to castigate the employee for his negligence.": {
        "en": "Incorrect use of 'for to' before the infinitive verb.",
        "bn": "ইনফিনিটিভের পূর্বে ভুলভাবে 'for to' ব্যবহার করা হয়েছে।",
        "why": "The structure 'for to' is ungrammatical in standard English when introducing an infinitive."
      },
      "Publicly the manager deciding to castigate the employee for his negligence.": {
        "en": "Fragmented sentence lacking a finite main verb.",
        "bn": "বাক্যে কোনো সমাপিকা ক্রিয়া বা সঠিক টেন্স নেই।",
        "why": "Using 'deciding' without an auxiliary verb creates a sentence fragment."
      },
      "To castigate publicly the employee the manager were deciding for his negligence.": {
        "en": "Subject-verb agreement error with singular subject and plural verb.",
        "bn": "একবচন সাবজেক্টের সাথে বহুবচন ভার্ব ব্যবহার করায় ভুল হয়েছে।",
        "why": "The singular subject 'manager' cannot take the plural verb 'were'."
      }
    }
  },
  {
    "id": "iba-gram-0464",
    "difficulty": "easy",
    "targetWord": "ambience",
    "questionFormat": "sentence_correction",
    "prompt": "Select the option that best corrects the bracketed segment in:\n\"Despite the dim lighting, [the restaurant's cozy ambience were praised by everyone].\"",
    "options": [
      "the restaurant cozy ambience have been praising everyone",
      "the restaurant's cozy ambiances were praised by everyone",
      "the restaurant's cozy ambience are praised by everyone",
      "the restaurant's cozy ambience was praised by everyone"
    ],
    "correctIndex": 3,
    "explanation": "The noun 'ambience' is singular, so it requires the singular verb 'was' to maintain correct subject-verb agreement.",
    "partOfSpeech": "Noun",
    "whyItFits": "Singular subjects demand singular verb forms in standard English grammar.",
    "optionMeta": {
      "the restaurant's cozy ambience was praised by everyone": {
        "en": "Correct singular subject 'ambience' paired with singular verb 'was'.",
        "bn": "একবচন সাবজেক্টের সাথে একবচন ভার্বের সঠিক ব্যবহার।"
      },
      "the restaurant's cozy ambiances were praised by everyone": {
        "en": "Pluralizing 'ambience' changes the intended uncountable noun meaning incorrectly.",
        "bn": "অগণন বিশেষ্যকে ভুলভাবে বহুবচন করা হয়েছে।",
        "why": "Ambience is typically treated as an uncountable noun and should not be pluralized here."
      },
      "the restaurant's cozy ambience are praised by everyone": {
        "en": "Disagreement between singular subject and plural verb 'are'.",
        "bn": "একবচন সাবজেক্টের সাথে বহুবচন ভার্ব 'are' ব্যবহারের ভুল।",
        "why": "The singular subject 'ambience' cannot take the plural verb 'are'."
      },
      "the restaurant cozy ambience have been praising everyone": {
        "en": "Incorrect voice and tense structure creating logical confusion.",
        "bn": "ভুল ভয়েস ও টেন্স ব্যবহারের কারণে অর্থের অসংগতি তৈরি হয়েছে।",
        "why": "The passive voice is required since the ambience is praised by people, not praising them."
      }
    }
  },
  {
    "id": "iba-gram-0465",
    "difficulty": "easy",
    "targetWord": "paucity",
    "questionFormat": "choose_correct_sentence",
    "prompt": "Identify the sentence that maintains proper parallelism and noun phrase structure:",
    "options": [
      "The paucity of resources and the lack of funding hindered the project.",
      "The paucity of resources and lack of funding was hindering project.",
      "Paucity of resources and lack of funding were hinder the project.",
      "A paucity of resources alongside lack of fund were hindered the project."
    ],
    "correctIndex": 0,
    "explanation": "Option A uses parallel noun phrases ('The paucity of resources and the lack of funding') with a correct plural verb concept, though here treated as compound subject taking plural. Wait, 'The paucity... and the lack...' is a compound subject taking plural verb 'hindered'.",
    "partOfSpeech": "Noun",
    "whyItFits": "Parallel noun phrases joined by 'and' correctly take the plural past tense verb 'hindered'.",
    "optionMeta": {
      "The paucity of resources and the lack of funding hindered the project.": {
        "en": "Parallel noun phrases with correct past tense verb.",
        "bn": "সমান্তরাল নাউন ফ্রেজ এবং সঠিক পাস্ট টেন্সের ব্যবহার।"
      },
      "The paucity of resources and lack of funding was hindering project.": {
        "en": "Missing article before 'project' and incorrect singular verb for compound subject.",
        "bn": "প্রজেক্ট শব্দের আগে আর্টিকেল নেই এবং কম্পাউন্ড সাবজেক্টের সাথে একবচন ভার্ব ব্যবহার করা হয়েছে।",
        "why": "Compound subjects joined by 'and' require a plural verb and 'project' needs an article or determiner."
      },
      "Paucity of resources and lack of funding were hinder the project.": {
        "en": "Grammatical error using auxiliary 'were' directly with base verb 'hinder'.",
        "bn": "সাহায্যকারী ভার্বের সাথে বেজ ভার্ব ব্যবহারের ব্যাকরণগত ত্রুটি।",
        "why": "The auxiliary 'were' cannot be directly followed by the base verb 'hinder' in active voice."
      },
      "A paucity of resources alongside lack of fund were hindered the project.": {
        "en": "Incorrect plural verb with 'alongside' and ungrammatical passive construction 'were hindered'.",
        "bn": "'alongside' এর নিয়ম লঙ্ঘন এবং ভুল প্যাসিভ স্ট্রাকচার।",
        "why": "Phrases like 'alongside' do not form compound subjects like 'and', making the verb structure invalid."
      }
    }
  },
  {
    "id": "iba-gram-0466",
    "difficulty": "medium",
    "targetWord": "inept",
    "questionFormat": "sentence_correction",
    "prompt": "Select the option that best corrects the bracketed segment in:\n\"Realizing that [the committee were inept at handling negotiations], the chairman intervened.\"",
    "options": [
      "the committee were ineptly to handle negotiations",
      "the committee was inept at handling negotiations",
      "the committee was ineptly handle negotiations",
      "the committee were inept handle negotiations"
    ],
    "correctIndex": 1,
    "explanation": "Collective nouns like 'committee' can take singular verbs in American English, and 'inept at handling' is the standard adjectival complement structure.",
    "partOfSpeech": "Adjective",
    "whyItFits": "The adjective 'inept' takes the preposition 'at' followed by a gerund ('handling'), matching standard idiom.",
    "optionMeta": {
      "the committee was inept at handling negotiations": {
        "en": "Correct singular verb and proper adjectival complement idiom 'inept at handling'.",
        "bn": "সঠিক একবচন ভার্ব এবং উপযুক্ত ইডিয়ম 'inept at handling' এর ব্যবহার।"
      },
      "the committee were ineptly to handle negotiations": {
        "en": "Incorrect adverbial form 'ineptly' instead of adjective 'inept'.",
        "bn": "বিশেষণের পরিবর্তে ভুলভাবে ক্রিয়াবিশেষণ ব্যবহারের ত্রুটি।",
        "why": "The linking verb requires an adjective ('inept'), not an adverb ('ineptly')."
      },
      "the committee was ineptly handle negotiations": {
        "en": "Ungrammatical combination of adverb and base verb after a linking verb.",
        "bn": "লিংকিং ভার্বের পরে এডভার্ব ও বেজ ভার্বের অব্যাকরণগত মিশ্রণ।",
        "why": "Adverbs cannot directly precede a base verb in this clause structure."
      },
      "the committee were inept handle negotiations": {
        "en": "Missing preposition and gerund after the adjective 'inept'.",
        "bn": "বিশেষণের পরে প্রয়োজনীয় প্রিপজিশন এবং জিরান্ডের অনুপস্থিতি।",
        "why": "The adjective 'inept' must be followed by 'at' before another verb form."
      }
    }
  },
  {
    "id": "iba-gram-0467",
    "difficulty": "medium",
    "targetWord": "amass",
    "questionFormat": "choose_correct_sentence",
    "prompt": "Select the sentence free from modifier errors and dangling structures:",
    "options": [
      "Amassing a massive fortune, the philanthropic foundations were funded by the entrepreneur.",
      "Having amassed a massive fortune, several philanthropic foundations were funded by him.",
      "Having amassed a massive fortune, the entrepreneur funded several philanthropic foundations.",
      "To amass a massive fortune, several foundations were funded by the entrepreneur."
    ],
    "correctIndex": 2,
    "explanation": "A participial phrase ('Having amassed...') must modify the logical doer of the action immediately following the comma ('the entrepreneur').",
    "partOfSpeech": "Verb",
    "whyItFits": "Option A correctly places the subject 'the entrepreneur' right after the introductory participle phrase.",
    "optionMeta": {
      "Having amassed a massive fortune, the entrepreneur funded several philanthropic foundations.": {
        "en": "Correct participial modifier correctly attached to the logical subject.",
        "bn": "সঠিক পার্টিসিপায়াল মডিফায়ার এবং সাবজেক্টের মিল।"
      },
      "Having amassed a massive fortune, several philanthropic foundations were funded by him.": {
        "en": "Dangling participle error because foundations did not amass the fortune.",
        "bn": "ঝুলন্ত পার্টিসিপল ত্রুটি কারণ ফাউন্ডেশনগুলো সম্পদ অর্জন করেনি।",
        "why": "The foundations cannot amass a fortune; thus, the modifier is left dangling."
      },
      "Amassing a massive fortune, the philanthropic foundations were funded by the entrepreneur.": {
        "en": "Dangling modifier implying the foundations amassed the fortune.",
        "bn": "ভুল মডিফায়ার ব্যবহারের ফলে ভুল অর্থ প্রকাশ পাচ্ছে।",
        "why": "The present participle erroneously connects the fortune accumulation to the foundations."
      },
      "To amass a massive fortune, several foundations were funded by the entrepreneur.": {
        "en": "Infinitive of purpose incorrectly dangling with a passive main clause.",
        "bn": "উদ্দেশ্যসূচক ইনফিনিটিভ এবং প্যাসিভ ক্লজের অসংগতি।",
        "why": "The infinitive phrase does not logically modify the subject 'foundations'."
      }
    }
  }
];
