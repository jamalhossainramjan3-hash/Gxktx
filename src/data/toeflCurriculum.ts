import { ToeflLesson } from '../types/toefl';

export const TOEFL_LESSONS: ToeflLesson[] = [
  {
    "id": "l3",
    "n": "3",
    "lessonNumber": 3,
    "t": "Normal Sentence Pattern",
    "pg": "pp. 39–43",
    "tp": "Subject, verb, complement, modifier, dummy it/there",
    "overviewSummary": "Every English sentence follows the order Subject + Verb + Complement + Modifier. A subject and a verb are always required. The complement answers “what?” or “whom?”, and the modifier answers “when?”, “where?” or “how?”. A prepositional phrase can be a modifier, but it is never the subject or the complement.",
    "overviewTrick": "Memory line S-V-C-M: Who? Does what? To what or whom? When, where, how?",
    "overviewExamTechnique": "In Written Expression questions, first find the subject and the verb. If either is missing, or a modifier sits between the verb and its complement, that part is the error.",
    "subLessons": [
      {
        "id": "l3-s0",
        "code": "3.1",
        "lessonId": "l3",
        "lessonNumber": 3,
        "title": "Subject",
        "legacySubtopic": "Subject",
        "summary": "The subject is the doer of the action and normally comes before the verb. It is a noun or noun phrase and never begins with a preposition. Impersonal sentences use it (It rains a lot here). With there, the real subject comes after the verb and controls it (There were two accidents).",
        "rules": [
          "The subject is the doer of the action and normally comes before the verb. It is a noun or noun phrase and never begins with a preposition. Impersonal sentences use it (It rains a lot here). With there, the real subject comes after the verb and controls it (There were two accidents)."
        ],
        "tricks": [
          "No subject in the sentence? Add the dummy subject it or there."
        ],
        "examTechniques": [
          "Cross out every prepositional phrase first. The subject is never inside one."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Cross out every prepositional phrase first. The subject is never inside one.",
          "Shortcut check: No subject in the sentence? Add the dummy subject it or there."
        ],
        "examples": [
          {
            "text": "It is widely believed that the glacier will retreat further. — dummy it; the clause is the real subject",
            "correctSentence": "It is widely believed that the glacier will retreat further.",
            "note": "dummy it; the clause is the real subject"
          },
          {
            "text": "There remain several unresolved questions about the funding. — the real subject, questions, is plural",
            "correctSentence": "There remain several unresolved questions about the funding.",
            "note": "the real subject, questions, is plural"
          },
          {
            "text": "The chief editor of the three regional newspapers resigned. — the subject is not inside “of the three regional newspapers”",
            "correctSentence": "The chief editor of the three regional newspapers resigned.",
            "note": "the subject is not inside “of the three regional newspapers”"
          },
          {
            "text": "Why the experiment failed puzzled the whole team. — a noun clause can be the subject",
            "correctSentence": "Why the experiment failed puzzled the whole team.",
            "note": "a noun clause can be the subject"
          },
          {
            "text": "Studying abroad changes how students think about home. — a gerund phrase as subject",
            "correctSentence": "Studying abroad changes how students think about home.",
            "note": "a gerund phrase as subject"
          }
        ],
        "revisionSummary": "No subject in the sentence? Add the dummy subject it or there. | Trap check: Cross out every prepositional phrase first. The subject is never inside one."
      },
      {
        "id": "l3-s1",
        "code": "3.2",
        "lessonId": "l3",
        "lessonNumber": 3,
        "title": "Verb",
        "legacySubtopic": "Verb",
        "summary": "The verb can be one word or a phrase made of auxiliaries plus a main verb (has been waiting). Every sentence needs a finite verb, and auxiliaries always come before the main verb.",
        "rules": [
          "The verb can be one word or a phrase made of auxiliaries plus a main verb (has been waiting). Every sentence needs a finite verb, and auxiliaries always come before the main verb."
        ],
        "tricks": [
          "An -ing form or to + verb on its own is not a full verb."
        ],
        "examTechniques": [
          "If a long group of words has no finite verb, it is a fragment."
        ],
        "patternsKeywords": [
          "Verb"
        ],
        "commonTraps": [
          "If a long group of words has no finite verb, it is a fragment.",
          "Shortcut check: An -ing form or to + verb on its own is not a full verb."
        ],
        "examples": [
          {
            "text": "The report, which was delayed by the storm, has been revised twice. — find the main verb after the relative clause",
            "correctSentence": "The report, which was delayed by the storm, has been revised twice.",
            "note": "find the main verb after the relative clause"
          },
          {
            "text": "Rarely do the committee members disagree in public. — the auxiliary and main verb are separated",
            "correctSentence": "Rarely do the committee members disagree in public.",
            "note": "the auxiliary and main verb are separated"
          },
          {
            "text": "The students who had been warned ignored the rule. — ignored is the main verb; had been warned is inside the clause",
            "correctSentence": "The students who had been warned ignored the rule.",
            "note": "ignored is the main verb; had been warned is inside the clause"
          },
          {
            "text": "Neither the manager nor the clerks were told about the change. — be + participle forms the verb phrase",
            "correctSentence": "Neither the manager nor the clerks were told about the change.",
            "note": "be + participle forms the verb phrase"
          },
          {
            "text": "She must have been waiting for hours. — a four-word verb phrase",
            "correctSentence": "She must have been waiting for hours.",
            "note": "a four-word verb phrase"
          }
        ],
        "revisionSummary": "An -ing form or to + verb on its own is not a full verb. | Trap check: If a long group of words has no finite verb, it is a fragment."
      },
      {
        "id": "l3-s2",
        "code": "3.3",
        "lessonId": "l3",
        "lessonNumber": 3,
        "title": "Complement",
        "legacySubtopic": "Complement",
        "summary": "The complement completes the verb and usually follows it in active sentences. It answers what or whom. Not every sentence needs one, and it never begins with a preposition.",
        "rules": [
          "The complement completes the verb and usually follows it in active sentences. It answers what or whom. Not every sentence needs one, and it never begins with a preposition."
        ],
        "tricks": [
          "Ask “what?” or “whom?” right after the verb."
        ],
        "examTechniques": [
          "If the word group after the verb starts with a preposition, it is a modifier, not a complement."
        ],
        "patternsKeywords": [
          "what?",
          "whom?"
        ],
        "commonTraps": [
          "If the word group after the verb starts with a preposition, it is a modifier, not a complement.",
          "Shortcut check: Ask “what?” or “whom?” right after the verb."
        ],
        "examples": [
          {
            "text": "The inspector examined the damaged wiring carefully. — answers what? and comes before the modifier",
            "correctSentence": "The inspector examined the damaged wiring carefully.",
            "note": "answers what? and comes before the modifier"
          },
          {
            "text": "The board elected Dr. Mehta last Thursday. — answers whom?",
            "correctSentence": "The board elected Dr. Mehta last Thursday.",
            "note": "answers whom?"
          },
          {
            "text": "She wants to resign before the audit begins. — a verb phrase can complete wants",
            "correctSentence": "She wants to resign before the audit begins.",
            "note": "a verb phrase can complete wants"
          },
          {
            "text": "Nobody noticed that the valve was leaking. — a clause as complement",
            "correctSentence": "Nobody noticed that the valve was leaking.",
            "note": "a clause as complement"
          },
          {
            "text": "The lecture covered the causes of the war in great detail. — “in great detail” is a modifier",
            "correctSentence": "The lecture covered the causes of the war in great detail.",
            "note": "“in great detail” is a modifier"
          }
        ],
        "revisionSummary": "Ask “what?” or “whom?” right after the verb. | Trap check: If the word group after the verb starts with a preposition, it is a modifier, not a complement."
      },
      {
        "id": "l3-s3",
        "code": "3.4",
        "lessonId": "l3",
        "lessonNumber": 3,
        "title": "Modifier",
        "legacySubtopic": "Modifier",
        "summary": "A modifier tells when, where or how. It is often a prepositional phrase or an adverb. When there are several modifiers, the time modifier usually comes last. A modifier normally cannot split the verb from its complement (She drove the car downtown, not She drove downtown the car).",
        "rules": [
          "A modifier tells when, where or how. It is often a prepositional phrase or an adverb. When there are several modifiers, the time modifier usually comes last. A modifier normally cannot split the verb from its complement (She drove the car downtown, not She drove downtown the car)."
        ],
        "tricks": [
          "Place first, time last."
        ],
        "examTechniques": [
          "A modifier wedged between a verb and its complement is a likely error."
        ],
        "patternsKeywords": [
          "Modifier"
        ],
        "commonTraps": [
          "A modifier wedged between a verb and its complement is a likely error.",
          "Shortcut check: Place first, time last."
        ],
        "examples": [
          {
            "text": "The pilot landed the plane safely despite the storm. — manner modifier",
            "correctSentence": "The pilot landed the plane safely despite the storm.",
            "note": "manner modifier"
          },
          {
            "text": "The firm opened a branch in Dhaka last year. — place before time",
            "correctSentence": "The firm opened a branch in Dhaka last year.",
            "note": "place before time"
          },
          {
            "text": "Early next morning, the crew inspected the site. — a modifier can start a sentence",
            "correctSentence": "Early next morning, the crew inspected the site.",
            "note": "a modifier can start a sentence"
          },
          {
            "text": "The committee will vote on the budget at its next meeting. — the modifier follows the complement",
            "correctSentence": "The committee will vote on the budget at its next meeting.",
            "note": "the modifier follows the complement"
          },
          {
            "text": "She drove the car on the highway, not *drove on the highway the car*. — never split the verb and its complement",
            "correctSentence": "She drove the car on the highway, not *drove on the highway the car*.",
            "note": "never split the verb and its complement"
          }
        ],
        "revisionSummary": "Place first, time last. | Trap check: A modifier wedged between a verb and its complement is a likely error."
      }
    ]
  },
  {
    "id": "l4",
    "n": "4",
    "lessonNumber": 4,
    "t": "The Noun Phrase",
    "pg": "pp. 44–53",
    "tp": "Count and non-count nouns, a/an, the, other",
    "overviewSummary": "A noun phrase ends in a noun. Decide first whether the noun is count or non-count, because that controls the quantity word. Count nouns: a/an, many, few, fewer, number of. Non-count nouns: much, little, less, amount of. A/an introduces one unspecified singular count noun, and the marks something known, unique or specific. Other has four forms: another, the other, other, the others.",
    "overviewTrick": "The “one ___” test: if you cannot say “one ___”, the noun is non-count (information, news, advice, homework, furniture).",
    "overviewExamTechnique": "Before checking anything else, label every noun after much, many, few, little, fewer, less.",
    "subLessons": [
      {
        "id": "l4-s0",
        "code": "4.1",
        "lessonId": "l4",
        "lessonNumber": 4,
        "title": "Count and Non-Count Nouns",
        "legacySubtopic": "Count and Non-Count Nouns",
        "summary": "Count nouns have a plural and can be counted (person-people). Non-count nouns have no plural and need a unit to be counted (a glass of milk, a piece of advice). Words like news, physics and politics look plural but are non-count. Time is count when it means occasions (three times) and non-count when it means duration (too much time).",
        "rules": [
          "Count nouns have a plural and can be counted (person-people). Non-count nouns have no plural and need a unit to be counted (a glass of milk, a piece of advice). Words like news, physics and politics look plural but are non-count. Time is count when it means occasions (three times) and non-count when it means duration (too much time)."
        ],
        "tricks": [
          "Plural-looking but non-count: news, physics, mathematics, politics, economics."
        ],
        "examTechniques": [
          "Forms such as informations, advices or many homework are typical planted errors."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count"
        ],
        "commonTraps": [
          "Forms such as informations, advices or many homework are typical planted errors.",
          "Shortcut check: Plural-looking but non-count: news, physics, mathematics, politics, economics."
        ],
        "examples": [
          {
            "text": "The lab received a great deal of equipment but few instruments. — equipment is non-count; instruments is count",
            "correctSentence": "The lab received a great deal of equipment but few instruments.",
            "note": "equipment is non-count; instruments is count"
          },
          {
            "text": "Much of the news was encouraging, yet little progress was made. — news is non-count",
            "correctSentence": "Much of the news was encouraging, yet little progress was made.",
            "note": "news is non-count"
          },
          {
            "text": "The students had less homework but wrote fewer essays. — less + non-count, fewer + count",
            "correctSentence": "The students had less homework but wrote fewer essays.",
            "note": "less + non-count, fewer + count"
          },
          {
            "text": "We spent too much time on the first section. — time as duration is non-count",
            "correctSentence": "We spent too much time on the first section.",
            "note": "time as duration is non-count"
          },
          {
            "text": "She has been late six times this semester. — time as occasions is count",
            "correctSentence": "She has been late six times this semester.",
            "note": "time as occasions is count"
          }
        ],
        "revisionSummary": "Plural-looking but non-count: news, physics, mathematics, politics, economics. | Trap check: Forms such as informations, advices or many homework are typical planted errors."
      },
      {
        "id": "l4-s1",
        "code": "4.2",
        "lessonId": "l4",
        "lessonNumber": 4,
        "title": "A and An",
        "legacySubtopic": "A and An",
        "summary": "A/an goes only before a singular count noun. The sound of the next word decides: an hour, an heir, an umbrella; a house, a university, a European, a union.",
        "rules": [
          "A/an goes only before a singular count noun. The sound of the next word decides: an hour, an heir, an umbrella; a house, a university, a European, a union."
        ],
        "tricks": [
          "Say the next word aloud. Vowel sound means an."
        ],
        "examTechniques": [
          "The word right after the article decides, even when it is an adjective: a whole hour, an old university."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count"
        ],
        "commonTraps": [
          "The word right after the article decides, even when it is an adjective: a whole hour, an old university.",
          "Shortcut check: Say the next word aloud. Vowel sound means an."
        ],
        "examples": [
          {
            "text": "She plans to study a European language at an honors seminar. — /j/ sound versus a vowel sound",
            "correctSentence": "She plans to study a European language at an honors seminar.",
            "note": "/j/ sound versus a vowel sound"
          },
          {
            "text": "It took an hour and a half to cross a one-way street. — hour: vowel sound; one-way: /w/",
            "correctSentence": "It took an hour and a half to cross a one-way street.",
            "note": "hour: vowel sound; one-way: /w/"
          },
          {
            "text": "He is an MBA candidate and a U.S. citizen. — MBA sounds like “em”; U.S. sounds like “you”",
            "correctSentence": "He is an MBA candidate and a U.S. citizen.",
            "note": "MBA sounds like “em”; U.S. sounds like “you”"
          },
          {
            "text": "She was given an unusual assignment and a unique opportunity. — unusual vs. unique",
            "correctSentence": "She was given an unusual assignment and a unique opportunity.",
            "note": "unusual vs. unique"
          },
          {
            "text": "Please bring a hotel receipt and an honest account. — the h in hotel is pronounced; honest has a silent h",
            "correctSentence": "Please bring a hotel receipt and an honest account.",
            "note": "the h in hotel is pronounced; honest has a silent h"
          }
        ],
        "revisionSummary": "Say the next word aloud. Vowel sound means an. | Trap check: The word right after the article decides, even when it is an adjective: a whole hour, an old university."
      },
      {
        "id": "l4-s2",
        "code": "4.3",
        "lessonId": "l4",
        "lessonNumber": 4,
        "title": "The",
        "legacySubtopic": "The",
        "summary": "Use the for things both speaker and listener know, or for unique things (the sun). General statements with plural or non-count nouns take no article (Honesty matters). Usually no article: names of people, most countries, continents, states, languages, sports, holidays, meals, abstract nouns. Use the with oceans, seas, rivers, mountain ranges, plural lakes and countries with plural names (the Alps, the United States), and with ordinal numbers (the second lesson).",
        "rules": [
          "Use the for things both speaker and listener know, or for unique things (the sun). General statements with plural or non-count nouns take no article (Honesty matters). Usually no article: names of people, most countries, continents, states, languages, sports, holidays, meals, abstract nouns. Use the with oceans, seas, rivers, mountain ranges, plural lakes and countries with plural names (the Alps, the United States), and with ordinal numbers (the second lesson)."
        ],
        "tricks": [
          "Singular lake or mount: no the (Lake Erie). Plural or range: the (the Great Lakes, the Andes)."
        ],
        "examTechniques": [
          "Cardinal number after the noun means no article (lesson four); ordinal number before the noun means the (the fourth lesson)."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count"
        ],
        "commonTraps": [
          "Cardinal number after the noun means no article (lesson four); ordinal number before the noun means the (the fourth lesson).",
          "Shortcut check: Singular lake or mount: no the (Lake Erie). Plural or range: the (the Great Lakes, the Andes)."
        ],
        "examples": [
          {
            "text": "She has crossed the Alps and sailed on the Atlantic, but never visited Lake Geneva. — ranges and oceans take the; a singular lake does not",
            "correctSentence": "She has crossed the Alps and sailed on the Atlantic, but never visited Lake Geneva.",
            "note": "ranges and oceans take the; a singular lake does not"
          },
          {
            "text": "She wrote about the Korean War and about World War Two. — a number after the noun removes the",
            "correctSentence": "She wrote about the Korean War and about World War Two.",
            "note": "a number after the noun removes the"
          },
          {
            "text": "Honesty is valued, but the honesty of the witness was doubted. — general versus specific",
            "correctSentence": "Honesty is valued, but the honesty of the witness was doubted.",
            "note": "general versus specific"
          },
          {
            "text": "He studies at the University of Chicago, not at Lincoln College. — the + University of…",
            "correctSentence": "He studies at the University of Chicago, not at Lincoln College.",
            "note": "the + University of…"
          },
          {
            "text": "Please read chapter four, which is the fourth chapter of the book. — cardinal after the noun: no article; ordinal: the",
            "correctSentence": "Please read chapter four, which is the fourth chapter of the book.",
            "note": "cardinal after the noun: no article; ordinal: the"
          }
        ],
        "revisionSummary": "Singular lake or mount: no the (Lake Erie). Plural or range: the (the Great Lakes, the Andes). | Trap check: Cardinal number after the noun means no article (lesson four); ordinal number before the noun means the (the fourth lesson)."
      },
      {
        "id": "l4-s3",
        "code": "4.4",
        "lessonId": "l4",
        "lessonNumber": 4,
        "title": "Other",
        "legacySubtopic": "Other",
        "summary": "Another + singular count noun means one more. The other + singular means the last one. Other + plural (or non-count) means some more. The other + plural (or non-count) means all the rest. As pronouns they become another, the other, others, the others. Other never takes -s before a noun. Say these or those alone, never these ones or those ones.",
        "rules": [
          "Another + singular count noun means one more. The other + singular means the last one. Other + plural (or non-count) means some more. The other + plural (or non-count) means all the rest. As pronouns they become another, the other, others, the others. Other never takes -s before a noun. Say these or those alone, never these ones or those ones."
        ],
        "tricks": [
          "An-other = one more. The other = the last or the rest."
        ],
        "examTechniques": [
          "Count how many items are left. Exactly two items means the other."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count"
        ],
        "commonTraps": [
          "Count how many items are left. Exactly two items means the other.",
          "Shortcut check: An-other = one more. The other = the last or the rest."
        ],
        "examples": [
          {
            "text": "Three reports supported the claim; the others rejected it. — the others = all the rest",
            "correctSentence": "Three reports supported the claim; the others rejected it.",
            "note": "the others = all the rest"
          },
          {
            "text": "Some delegates voted yes; others abstained. — others = some more, unspecified",
            "correctSentence": "Some delegates voted yes; others abstained.",
            "note": "others = some more, unspecified"
          },
          {
            "text": "This sample is contaminated, so please bring another one. — another = one more",
            "correctSentence": "This sample is contaminated, so please bring another one.",
            "note": "another = one more"
          },
          {
            "text": "Of the two options, I prefer the other. — exactly two items",
            "correctSentence": "Of the two options, I prefer the other.",
            "note": "exactly two items"
          },
          {
            "text": "These chairs are broken; those are fine. — never “those ones”",
            "correctSentence": "These chairs are broken; those are fine.",
            "note": "never “those ones”"
          }
        ],
        "revisionSummary": "An-other = one more. The other = the last or the rest. | Trap check: Count how many items are left. Exactly two items means the other."
      }
    ]
  },
  {
    "id": "l5",
    "n": "5",
    "lessonNumber": 5,
    "t": "The Verb Phrase",
    "pg": "pp. 54–67",
    "tp": "Tenses and aspects, present perfect, past perfect, irregular verbs",
    "overviewSummary": "Match the tense to the time signal. Simple present: facts and habits. Present progressive: happening now. Simple past: finished at a definite time. Past progressive: in progress when something else happened. Present perfect: indefinite time, repeated actions, or an action that continues to now. Past perfect: the earlier of two past events.",
    "overviewTrick": "A definite past time (yesterday, ago, in 2009) means simple past, never present perfect.",
    "overviewExamTechnique": "Underline the time expression before reading the options; it usually settles the tense. Learn the past participles of irregular verbs.",
    "subLessons": [
      {
        "id": "l5-s0",
        "code": "5.1",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Tenses and Aspects",
        "legacySubtopic": "Tenses and Aspects",
        "summary": "Tense gives the time; aspect adds the shape of the action: simple, progressive (be + -ing) or perfect (have + past participle). The verb after each auxiliary must take the right form.",
        "rules": [
          "Tense gives the time; aspect adds the shape of the action: simple, progressive (be + -ing) or perfect (have + past participle). The verb after each auxiliary must take the right form."
        ],
        "tricks": [
          "Have is followed by a participle, be by -ing, and a modal by the base form."
        ],
        "examTechniques": [
          "Check the verb form after every auxiliary in the sentence."
        ],
        "patternsKeywords": [
          "Tenses and Aspects"
        ],
        "commonTraps": [
          "Check the verb form after every auxiliary in the sentence.",
          "Shortcut check: Have is followed by a participle, be by -ing, and a modal by the base form."
        ],
        "examples": [
          {
            "text": "By the time the auditors arrived, the clerks had already destroyed the files. — past perfect",
            "correctSentence": "By the time the auditors arrived, the clerks had already destroyed the files.",
            "note": "past perfect"
          },
          {
            "text": "The firm has been losing customers since the new fee was introduced. — present perfect progressive + simple past after since",
            "correctSentence": "The firm has been losing customers since the new fee was introduced.",
            "note": "present perfect progressive + simple past after since"
          },
          {
            "text": "She has been working here since 2019 and is training two new colleagues. — perfect progressive + present progressive",
            "correctSentence": "She has been working here since 2019 and is training two new colleagues.",
            "note": "perfect progressive + present progressive"
          },
          {
            "text": "The tutor explained the rule after the students had made the same error twice. — simple past + past perfect",
            "correctSentence": "The tutor explained the rule after the students had made the same error twice.",
            "note": "simple past + past perfect"
          },
          {
            "text": "While I was reading, the phone rang, and I had already finished the chapter. — three aspects in one sentence",
            "correctSentence": "While I was reading, the phone rang, and I had already finished the chapter.",
            "note": "three aspects in one sentence"
          }
        ],
        "revisionSummary": "Have is followed by a participle, be by -ing, and a modal by the base form. | Trap check: Check the verb form after every auxiliary in the sentence."
      },
      {
        "id": "l5-s1",
        "code": "5.2",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Common Irregular Verbs",
        "legacySubtopic": "Common Irregular Verbs",
        "summary": "Regular verbs use -ed for both past and participle. Irregular verbs change form: begin-began-begun, break-broke-broken, drive-drove-driven, eat-ate-eaten, fall-fell-fallen, write-wrote-written.",
        "rules": [
          "Regular verbs use -ed for both past and participle. Irregular verbs change form: begin-began-begun, break-broke-broken, drive-drove-driven, eat-ate-eaten, fall-fell-fallen, write-wrote-written."
        ],
        "tricks": [
          "Chant the three forms together: break, broke, broken."
        ],
        "examTechniques": [
          "After have, has, had, or in a passive, the participle is required. Picking the simple past form there is a common trap."
        ],
        "patternsKeywords": [
          "Common Irregular Verbs"
        ],
        "commonTraps": [
          "After have, has, had, or in a passive, the participle is required. Picking the simple past form there is a common trap.",
          "Shortcut check: Chant the three forms together: break, broke, broken."
        ],
        "examples": [
          {
            "text": "The vase had been broken before anyone saw it. — broken is the participle",
            "correctSentence": "The vase had been broken before anyone saw it.",
            "note": "broken is the participle"
          },
          {
            "text": "Costs have risen, but wages have fallen and several firms have begun layoffs. — three participles",
            "correctSentence": "Costs have risen, but wages have fallen and several firms have begun layoffs.",
            "note": "three participles"
          },
          {
            "text": "She swam across the lake, and he had swum it twice before. — swam / swum",
            "correctSentence": "She swam across the lake, and he had swum it twice before.",
            "note": "swam / swum"
          },
          {
            "text": "The pipe burst after the water had frozen. — burst is unchanged; frozen is the participle",
            "correctSentence": "The pipe burst after the water had frozen.",
            "note": "burst is unchanged; frozen is the participle"
          },
          {
            "text": "The letter was written in 1990 and hidden until the family found it. — participles after be",
            "correctSentence": "The letter was written in 1990 and hidden until the family found it.",
            "note": "participles after be"
          }
        ],
        "revisionSummary": "Chant the three forms together: break, broke, broken. | Trap check: After have, has, had, or in a passive, the participle is required. Picking the simple past form there is a common trap."
      },
      {
        "id": "l5-s2",
        "code": "5.3",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Simple Present",
        "legacySubtopic": "Simple Present",
        "summary": "Use the simple present for facts, routines and general truths. Add -s or -es for he, she and it.",
        "rules": [
          "Use the simple present for facts, routines and general truths. Add -s or -es for he, she and it."
        ],
        "tricks": [
          "He, she, it: add -s."
        ],
        "examTechniques": [
          "Check the -s on the verb against the subject."
        ],
        "patternsKeywords": [
          "Simple Present"
        ],
        "commonTraps": [
          "Check the -s on the verb against the subject.",
          "Shortcut check: He, she, it: add -s."
        ],
        "examples": [
          {
            "text": "Light travels faster than sound. — a fact",
            "correctSentence": "Light travels faster than sound.",
            "note": "a fact"
          },
          {
            "text": "The shuttle leaves at six every morning. — a schedule",
            "correctSentence": "The shuttle leaves at six every morning.",
            "note": "a schedule"
          },
          {
            "text": "Each of the committee members reviews the file independently. — each is singular",
            "correctSentence": "Each of the committee members reviews the file independently.",
            "note": "each is singular"
          },
          {
            "text": "She rarely accepts late submissions. — habit",
            "correctSentence": "She rarely accepts late submissions.",
            "note": "habit"
          },
          {
            "text": "Water boils at a lower temperature at high altitudes. — a general truth",
            "correctSentence": "Water boils at a lower temperature at high altitudes.",
            "note": "a general truth"
          }
        ],
        "revisionSummary": "He, she, it: add -s. | Trap check: Check the -s on the verb against the subject."
      },
      {
        "id": "l5-s3",
        "code": "5.4",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Present Progressive",
        "legacySubtopic": "Present Progressive",
        "summary": "Form it with am/is/are + -ing for actions happening now or temporary situations. State verbs such as know, want, own and belong are normally not used in the progressive.",
        "rules": [
          "Form it with am/is/are + -ing for actions happening now or temporary situations. State verbs such as know, want, own and belong are normally not used in the progressive."
        ],
        "tricks": [
          "Now or at the moment: -ing."
        ],
        "examTechniques": [
          "A state verb in the progressive is probably the error."
        ],
        "patternsKeywords": [
          "Present Progressive"
        ],
        "commonTraps": [
          "A state verb in the progressive is probably the error.",
          "Shortcut check: Now or at the moment: -ing."
        ],
        "examples": [
          {
            "text": "The engineers are testing the bridge at the moment. — now",
            "correctSentence": "The engineers are testing the bridge at the moment.",
            "note": "now"
          },
          {
            "text": "I am staying with relatives this month while my flat is repaired. — temporary",
            "correctSentence": "I am staying with relatives this month while my flat is repaired.",
            "note": "temporary"
          },
          {
            "text": "Prices are rising faster than wages this year. — a developing trend",
            "correctSentence": "Prices are rising faster than wages this year.",
            "note": "a developing trend"
          },
          {
            "text": "She owns two flats and is renting a third. — own is a state verb",
            "correctSentence": "She owns two flats and is renting a third.",
            "note": "own is a state verb"
          },
          {
            "text": "He is always complaining about the schedule. — progressive with always shows irritation",
            "correctSentence": "He is always complaining about the schedule.",
            "note": "progressive with always shows irritation"
          }
        ],
        "revisionSummary": "Now or at the moment: -ing. | Trap check: A state verb in the progressive is probably the error."
      },
      {
        "id": "l5-s4",
        "code": "5.5",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Simple Past",
        "legacySubtopic": "Simple Past",
        "summary": "Use the simple past for an action finished at a definite time in the past (yesterday, last year, two weeks ago, in 1999).",
        "rules": [
          "Use the simple past for an action finished at a definite time in the past (yesterday, last year, two weeks ago, in 1999)."
        ],
        "tricks": [
          "Definite time means simple past."
        ],
        "examTechniques": [
          "If you see ago or last night, reject has/had + participle."
        ],
        "patternsKeywords": [
          "Simple Past"
        ],
        "commonTraps": [
          "If you see ago or last night, reject has/had + participle.",
          "Shortcut check: Definite time means simple past."
        ],
        "examples": [
          {
            "text": "The bridge collapsed in 1998 and was rebuilt the following year. — definite times",
            "correctSentence": "The bridge collapsed in 1998 and was rebuilt the following year.",
            "note": "definite times"
          },
          {
            "text": "They moved here ten years ago. — ago requires the simple past",
            "correctSentence": "They moved here ten years ago.",
            "note": "ago requires the simple past"
          },
          {
            "text": "When I was young, we lived near the harbor. — a past state",
            "correctSentence": "When I was young, we lived near the harbor.",
            "note": "a past state"
          },
          {
            "text": "The manager resigned last Friday, and the board appointed a successor on Monday. — two definite times",
            "correctSentence": "The manager resigned last Friday, and the board appointed a successor on Monday.",
            "note": "two definite times"
          },
          {
            "text": "Edison did not invent the telephone. — did + base verb",
            "correctSentence": "Edison did not invent the telephone.",
            "note": "did + base verb"
          }
        ],
        "revisionSummary": "Definite time means simple past. | Trap check: If you see ago or last night, reject has/had + participle."
      },
      {
        "id": "l5-s5",
        "code": "5.6",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Past Progressive",
        "legacySubtopic": "Past Progressive",
        "summary": "Form it with was/were + -ing. It shows an action in progress at a past moment, often interrupted by a shorter simple past action (I was reading when the lights went out).",
        "rules": [
          "Form it with was/were + -ing. It shows an action in progress at a past moment, often interrupted by a shorter simple past action (I was reading when the lights went out)."
        ],
        "tricks": [
          "Long background action: -ing. Short interrupting action: simple past."
        ],
        "examTechniques": [
          "While plus an ongoing background action usually calls for past progressive."
        ],
        "patternsKeywords": [
          "Past Progressive"
        ],
        "commonTraps": [
          "While plus an ongoing background action usually calls for past progressive.",
          "Shortcut check: Long background action: -ing. Short interrupting action: simple past."
        ],
        "examples": [
          {
            "text": "The lights went out while the surgeon was operating. — interrupted action",
            "correctSentence": "The lights went out while the surgeon was operating.",
            "note": "interrupted action"
          },
          {
            "text": "At nine last night I was grading papers while my roommate was cooking. — two simultaneous actions",
            "correctSentence": "At nine last night I was grading papers while my roommate was cooking.",
            "note": "two simultaneous actions"
          },
          {
            "text": "The driver was not paying attention when the truck swerved. — negative progressive",
            "correctSentence": "The driver was not paying attention when the truck swerved.",
            "note": "negative progressive"
          },
          {
            "text": "As the delegates were arriving, a protest began outside. — as + progressive",
            "correctSentence": "As the delegates were arriving, a protest began outside.",
            "note": "as + progressive"
          },
          {
            "text": "What were you doing when the alarm sounded? — question form",
            "correctSentence": "What were you doing when the alarm sounded?",
            "note": "question form"
          }
        ],
        "revisionSummary": "Long background action: -ing. Short interrupting action: simple past. | Trap check: While plus an ongoing background action usually calls for past progressive."
      },
      {
        "id": "l5-s6",
        "code": "5.7",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Present Perfect",
        "legacySubtopic": "Present Perfect",
        "summary": "Form it with have/has + past participle. It is used for an action at an unspecified past time, for actions repeated in the past, and for actions that began in the past and continue now. It is not used with a definite past time.",
        "rules": [
          "Form it with have/has + past participle. It is used for an action at an unspecified past time, for actions repeated in the past, and for actions that began in the past and continue now. It is not used with a definite past time."
        ],
        "tricks": [
          "No definite time, link to now."
        ],
        "examTechniques": [
          "A definite time word such as in 2010 or yesterday next to has/have + participle is an error."
        ],
        "patternsKeywords": [
          "Present Perfect"
        ],
        "commonTraps": [
          "A definite time word such as in 2010 or yesterday next to has/have + participle is an error.",
          "Shortcut check: No definite time, link to now."
        ],
        "examples": [
          {
            "text": "Researchers have found a new species, but no one knows when it first appeared. — indefinite time",
            "correctSentence": "Researchers have found a new species, but no one knows when it first appeared.",
            "note": "indefinite time"
          },
          {
            "text": "He has been to Tokyo twice; he went there in 2015 and 2020. — repeated versus definite time",
            "correctSentence": "He has been to Tokyo twice; he went there in 2015 and 2020.",
            "note": "repeated versus definite time"
          },
          {
            "text": "The mayor has served since 2016, so she is still in office. — continuing to now",
            "correctSentence": "The mayor has served since 2016, so she is still in office.",
            "note": "continuing to now"
          },
          {
            "text": "Has the committee made its decision yet? — question with yet",
            "correctSentence": "Has the committee made its decision yet?",
            "note": "question with yet"
          },
          {
            "text": "This is the third time the alarm has gone off today. — “third time” takes the present perfect",
            "correctSentence": "This is the third time the alarm has gone off today.",
            "note": "“third time” takes the present perfect"
          }
        ],
        "revisionSummary": "No definite time, link to now. | Trap check: A definite time word such as in 2010 or yesterday next to has/have + participle is an error."
      },
      {
        "id": "l5-s7",
        "code": "5.8",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "For / Since",
        "legacySubtopic": "For / Since",
        "summary": "For is followed by a length of time (for six hours, for a decade). Since is followed by the starting point (since 2018, since Monday).",
        "rules": [
          "For is followed by a length of time (for six hours, for a decade). Since is followed by the starting point (since 2018, since Monday)."
        ],
        "tricks": [
          "For = how long. Since = from when."
        ],
        "examTechniques": [
          "Ask “how long?” (for) or “from when?” (since)."
        ],
        "patternsKeywords": [
          "how long?",
          "from when?"
        ],
        "commonTraps": [
          "Ask “how long?” (for) or “from when?” (since).",
          "Shortcut check: For = how long. Since = from when."
        ],
        "examples": [
          {
            "text": "The lab has been closed since the inspection in March. — starting point",
            "correctSentence": "The lab has been closed since the inspection in March.",
            "note": "starting point"
          },
          {
            "text": "She has taught here for nearly two decades. — length of time",
            "correctSentence": "She has taught here for nearly two decades.",
            "note": "length of time"
          },
          {
            "text": "It has not rained since the festival began. — since + simple past clause",
            "correctSentence": "It has not rained since the festival began.",
            "note": "since + simple past clause"
          },
          {
            "text": "We have been waiting for forty minutes. — for + duration",
            "correctSentence": "We have been waiting for forty minutes.",
            "note": "for + duration"
          },
          {
            "text": "He has lived abroad since he graduated, for more than ten years. — both in one sentence",
            "correctSentence": "He has lived abroad since he graduated, for more than ten years.",
            "note": "both in one sentence"
          }
        ],
        "revisionSummary": "For = how long. Since = from when. | Trap check: Ask “how long?” (for) or “from when?” (since)."
      },
      {
        "id": "l5-s8",
        "code": "5.9",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Yet / Already",
        "legacySubtopic": "Yet / Already",
        "summary": "Already is used in affirmative sentences, usually between the auxiliary and the participle. Yet is used in negatives and questions, usually at the end. “Have yet to + verb” means has not done it so far. Yet can also be a conjunction meaning but.",
        "rules": [
          "Already is used in affirmative sentences, usually between the auxiliary and the participle. Yet is used in negatives and questions, usually at the end. “Have yet to + verb” means has not done it so far. Yet can also be a conjunction meaning but."
        ],
        "tricks": [
          "Already = affirmative. Yet = negative or question."
        ],
        "examTechniques": [
          "Already in a negative sentence, or yet in a positive one, is a planted error."
        ],
        "patternsKeywords": [
          "Have yet to + verb"
        ],
        "commonTraps": [
          "Already in a negative sentence, or yet in a positive one, is a planted error.",
          "Shortcut check: Already = affirmative. Yet = negative or question."
        ],
        "examples": [
          {
            "text": "The auditors have already examined the accounts. — affirmative",
            "correctSentence": "The auditors have already examined the accounts.",
            "note": "affirmative"
          },
          {
            "text": "The results have not been published yet. — negative, at the end",
            "correctSentence": "The results have not been published yet.",
            "note": "negative, at the end"
          },
          {
            "text": "Have they signed the contract yet? — question",
            "correctSentence": "Have they signed the contract yet?",
            "note": "question"
          },
          {
            "text": "The board has yet to approve the plan. — has yet to = has not done it so far",
            "correctSentence": "The board has yet to approve the plan.",
            "note": "has yet to = has not done it so far"
          },
          {
            "text": "She doesn’t have the money, yet she wants the car. — yet as a conjunction means but",
            "correctSentence": "She doesn’t have the money, yet she wants the car.",
            "note": "yet as a conjunction means but"
          }
        ],
        "revisionSummary": "Already = affirmative. Yet = negative or question. | Trap check: Already in a negative sentence, or yet in a positive one, is a planted error."
      },
      {
        "id": "l5-s9",
        "code": "5.10",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Present Perfect Progressive",
        "legacySubtopic": "Present Perfect Progressive",
        "summary": "Form it with have/has been + -ing. It stresses the duration of an action that began in the past and is still going on. For this meaning it often matches the present perfect.",
        "rules": [
          "Form it with have/has been + -ing. It stresses the duration of an action that began in the past and is still going on. For this meaning it often matches the present perfect."
        ],
        "tricks": [
          "has/have + BEEN + -ing."
        ],
        "examTechniques": [
          "A continuing action with for or since often allows the progressive form."
        ],
        "patternsKeywords": [
          "Present Perfect Progressive"
        ],
        "commonTraps": [
          "A continuing action with for or since often allows the progressive form.",
          "Shortcut check: has/have + BEEN + -ing."
        ],
        "examples": [
          {
            "text": "The team has been trying to repair the server since dawn. — still going",
            "correctSentence": "The team has been trying to repair the server since dawn.",
            "note": "still going"
          },
          {
            "text": "She has been studying English for six years. — duration",
            "correctSentence": "She has been studying English for six years.",
            "note": "duration"
          },
          {
            "text": "Has it been raining all week? — question",
            "correctSentence": "Has it been raining all week?",
            "note": "question"
          },
          {
            "text": "They have been negotiating since March, and no deal is near. — long action",
            "correctSentence": "They have been negotiating since March, and no deal is near.",
            "note": "long action"
          },
          {
            "text": "Prices have been climbing steadily, so the bank has raised rates twice. — progressive for the trend, perfect for completed raises",
            "correctSentence": "Prices have been climbing steadily, so the bank has raised rates twice.",
            "note": "progressive for the trend, perfect for completed raises"
          }
        ],
        "revisionSummary": "has/have + BEEN + -ing. | Trap check: A continuing action with for or since often allows the progressive form."
      },
      {
        "id": "l5-s10",
        "code": "5.11",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Past Perfect",
        "legacySubtopic": "Past Perfect",
        "summary": "Form it with had + past participle. It shows the earlier of two past events and is common with before, after and when. It can also describe a state that lasted for a while and ended before a later past time.",
        "rules": [
          "Form it with had + past participle. It shows the earlier of two past events and is common with before, after and when. It can also describe a state that lasted for a while and ended before a later past time."
        ],
        "tricks": [
          "Two past events: the earlier one takes had + participle, the later one takes the simple past."
        ],
        "examTechniques": [
          "Put the two events in order on a timeline. The earlier one must be past perfect."
        ],
        "patternsKeywords": [
          "Past Perfect"
        ],
        "commonTraps": [
          "Put the two events in order on a timeline. The earlier one must be past perfect.",
          "Shortcut check: Two past events: the earlier one takes had + participle, the later one takes the simple past."
        ],
        "examples": [
          {
            "text": "After the committee had reviewed the data, it voted. — earlier event",
            "correctSentence": "After the committee had reviewed the data, it voted.",
            "note": "earlier event"
          },
          {
            "text": "He had left before I arrived. — earlier action",
            "correctSentence": "He had left before I arrived.",
            "note": "earlier action"
          },
          {
            "text": "Jack said that he had visited England in 1970. — reported past",
            "correctSentence": "Jack said that he had visited England in 1970.",
            "note": "reported past"
          },
          {
            "text": "Before the lights went out, the clerk had saved the file. — before + simple past",
            "correctSentence": "Before the lights went out, the clerk had saved the file.",
            "note": "before + simple past"
          },
          {
            "text": "The company had grown quickly until the crisis struck. — a state that ended before another past time",
            "correctSentence": "The company had grown quickly until the crisis struck.",
            "note": "a state that ended before another past time"
          }
        ],
        "revisionSummary": "Two past events: the earlier one takes had + participle, the later one takes the simple past. | Trap check: Put the two events in order on a timeline. The earlier one must be past perfect."
      },
      {
        "id": "l5-s11",
        "code": "5.12",
        "lessonId": "l5",
        "lessonNumber": 5,
        "title": "Past Perfect Progressive",
        "legacySubtopic": "Past Perfect Progressive",
        "summary": "Form it with had been + -ing. It shows an action that was continuing up to a past moment and stresses how long it lasted (She had been studying for hours before the power went out).",
        "rules": [
          "Form it with had been + -ing. It shows an action that was continuing up to a past moment and stresses how long it lasted (She had been studying for hours before the power went out)."
        ],
        "tricks": [
          "had + BEEN + -ing."
        ],
        "examTechniques": [
          "A duration phrase plus before and a simple past verb points to this tense."
        ],
        "patternsKeywords": [
          "Past Perfect Progressive"
        ],
        "commonTraps": [
          "A duration phrase plus before and a simple past verb points to this tense.",
          "Shortcut check: had + BEEN + -ing."
        ],
        "examples": [
          {
            "text": "She had been working there for fifteen years before she retired. — duration before a past event",
            "correctSentence": "She had been working there for fifteen years before she retired.",
            "note": "duration before a past event"
          },
          {
            "text": "The ground was wet because it had been raining all night. — cause of a past state",
            "correctSentence": "The ground was wet because it had been raining all night.",
            "note": "cause of a past state"
          },
          {
            "text": "They had been arguing for an hour when the manager walked in. — in progress up to a past moment",
            "correctSentence": "They had been arguing for an hour when the manager walked in.",
            "note": "in progress up to a past moment"
          },
          {
            "text": "He had been living in Oslo for years before he moved to Rome. — duration",
            "correctSentence": "He had been living in Oslo for years before he moved to Rome.",
            "note": "duration"
          },
          {
            "text": "Before the verdict was announced, the jury had been deliberating for six days. — duration",
            "correctSentence": "Before the verdict was announced, the jury had been deliberating for six days.",
            "note": "duration"
          }
        ],
        "revisionSummary": "had + BEEN + -ing. | Trap check: A duration phrase plus before and a simple past verb points to this tense."
      }
    ]
  },
  {
    "id": "sva",
    "n": "6",
    "lessonNumber": 6,
    "t": "Subject-Verb Agreement",
    "pg": "pp. 68–77",
    "tp": "Separated subjects, gerund subjects, collective nouns, a number of / the number of",
    "overviewSummary": "A verb agrees with its true subject, not with the nearest noun. Ignore prepositional phrases and expressions such as with, along with, together with, as well as and accompanied by. Singular: gerund subjects, each, every, the -one/-body/-thing words, collective nouns acting as a unit, amounts of time or money as a whole, and the number of. Plural: a number of, pants, scissors, and subjects joined by and.",
    "overviewTrick": "Strike out the prepositional phrase. What remains is the subject.",
    "overviewExamTechnique": "In error questions with a long subject, jump straight to the verb and test it against the head noun.",
    "subLessons": [
      {
        "id": "sva-s0",
        "code": "6.1",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Subject Separated from the Verb",
        "legacySubtopic": "Subject Separated from the Verb",
        "summary": "Phrases between the subject and the verb do not change agreement. Along with, together with, as well as and accompanied by add information but do not make the subject plural. The word and does make it plural.",
        "rules": [
          "Phrases between the subject and the verb do not change agreement. Along with, together with, as well as and accompanied by add information but do not make the subject plural. The word and does make it plural."
        ],
        "tricks": [
          "“And” adds, “with” does not."
        ],
        "examTechniques": [
          "Cross out the interrupting phrase."
        ],
        "patternsKeywords": [
          "And",
          "with",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Cross out the interrupting phrase.",
          "Shortcut check: “And” adds, “with” does not."
        ],
        "examples": [
          {
            "text": "The cost of the repairs, along with the legal fees, is rising. — along with does not add",
            "correctSentence": "The cost of the repairs, along with the legal fees, is rising.",
            "note": "along with does not add"
          },
          {
            "text": "The chairman, accompanied by two advisers, was late. — accompanied by does not add",
            "correctSentence": "The chairman, accompanied by two advisers, was late.",
            "note": "accompanied by does not add"
          },
          {
            "text": "Several theories on this subject have been proposed. — prepositional phrase",
            "correctSentence": "Several theories on this subject have been proposed.",
            "note": "prepositional phrase"
          },
          {
            "text": "The chairman and two advisers were late. — and makes it plural",
            "correctSentence": "The chairman and two advisers were late.",
            "note": "and makes it plural"
          },
          {
            "text": "A series of lectures on ancient trade was announced. — series is singular",
            "correctSentence": "A series of lectures on ancient trade was announced.",
            "note": "series is singular"
          }
        ],
        "revisionSummary": "“And” adds, “with” does not. | Trap check: Cross out the interrupting phrase."
      },
      {
        "id": "sva-s1",
        "code": "6.2",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Words That Always Take Singular Verbs",
        "legacySubtopic": "Words That Always Take Singular Verbs",
        "summary": "Anybody, anyone, anything, nobody, no one, nothing, somebody, someone, something, everybody, everyone, everything, each, every + noun, and either or neither (when not followed by or/nor) take singular verbs and singular pronouns.",
        "rules": [
          "Anybody, anyone, anything, nobody, no one, nothing, somebody, someone, something, everybody, everyone, everything, each, every + noun, and either or neither (when not followed by or/nor) take singular verbs and singular pronouns."
        ],
        "tricks": [
          "-one, -body, -thing: all singular."
        ],
        "examTechniques": [
          "Ignore the plural noun after each of or either of."
        ],
        "patternsKeywords": [
          "neither + positive helper + S",
          "S + negative helper + either"
        ],
        "commonTraps": [
          "Ignore the plural noun after each of or either of.",
          "Shortcut check: -one, -body, -thing: all singular."
        ],
        "examples": [
          {
            "text": "Everyone on the two committees has received a copy. — everyone is singular",
            "correctSentence": "Everyone on the two committees has received a copy.",
            "note": "everyone is singular"
          },
          {
            "text": "Neither of the proposals is acceptable. — neither of + plural noun takes a singular verb",
            "correctSentence": "Neither of the proposals is acceptable.",
            "note": "neither of + plural noun takes a singular verb"
          },
          {
            "text": "Each of the engineers was asked to sign the form. — each is singular",
            "correctSentence": "Each of the engineers was asked to sign the form.",
            "note": "each is singular"
          },
          {
            "text": "Nothing in the documents suggests fraud. — nothing is singular",
            "correctSentence": "Nothing in the documents suggests fraud.",
            "note": "nothing is singular"
          },
          {
            "text": "Anybody who has lost a ticket should report to the desk. — anybody is singular",
            "correctSentence": "Anybody who has lost a ticket should report to the desk.",
            "note": "anybody is singular"
          }
        ],
        "revisionSummary": "-one, -body, -thing: all singular. | Trap check: Ignore the plural noun after each of or either of."
      },
      {
        "id": "sva-s2",
        "code": "6.3",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "None / No",
        "legacySubtopic": "None / No",
        "summary": "None of + non-count noun takes a singular verb; none of + plural count noun takes a plural verb in this guide’s TOEFL system. No + singular or non-count noun is singular; no + plural noun is plural.",
        "rules": [
          "None of + non-count noun takes a singular verb; none of + plural count noun takes a plural verb in this guide’s TOEFL system. No + singular or non-count noun is singular; no + plural noun is plural."
        ],
        "tricks": [
          "The noun after “of” decides."
        ],
        "examTechniques": [
          "Look at what comes after none of before choosing the verb."
        ],
        "patternsKeywords": [
          "of",
          "many / few / fewer + plural count",
          "much / little / less + non-count"
        ],
        "commonTraps": [
          "Look at what comes after none of before choosing the verb.",
          "Shortcut check: The noun after “of” decides."
        ],
        "examples": [
          {
            "text": "None of the money has been recovered. — none + non-count → singular",
            "correctSentence": "None of the money has been recovered.",
            "note": "none + non-count → singular"
          },
          {
            "text": "None of the witnesses have changed their testimony. — none + plural count → plural",
            "correctSentence": "None of the witnesses have changed their testimony.",
            "note": "none + plural count → plural"
          },
          {
            "text": "No evidence was found at the scene. — no + non-count → singular",
            "correctSentence": "No evidence was found at the scene.",
            "note": "no + non-count → singular"
          },
          {
            "text": "No errors were detected in the second batch. — no + plural → plural",
            "correctSentence": "No errors were detected in the second batch.",
            "note": "no + plural → plural"
          },
          {
            "text": "None of the information is confidential. — non-count",
            "correctSentence": "None of the information is confidential.",
            "note": "non-count"
          }
        ],
        "revisionSummary": "The noun after “of” decides. | Trap check: Look at what comes after none of before choosing the verb."
      },
      {
        "id": "sva-s3",
        "code": "6.4",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Either / Neither",
        "legacySubtopic": "Either / Neither",
        "summary": "With either…or and neither…nor the verb agrees with the noun nearest to it. Either and neither on their own are singular.",
        "rules": [
          "With either…or and neither…nor the verb agrees with the noun nearest to it. Either and neither on their own are singular."
        ],
        "tricks": [
          "The nearest noun wins."
        ],
        "examTechniques": [
          "Underline the noun directly before the verb."
        ],
        "patternsKeywords": [
          "neither + positive helper + S",
          "S + negative helper + either"
        ],
        "commonTraps": [
          "Underline the noun directly before the verb.",
          "Shortcut check: The nearest noun wins."
        ],
        "examples": [
          {
            "text": "Neither the manager nor the clerks were informed. — the nearer noun is plural",
            "correctSentence": "Neither the manager nor the clerks were informed.",
            "note": "the nearer noun is plural"
          },
          {
            "text": "Either the clerks or the manager is responsible. — the nearer noun is singular",
            "correctSentence": "Either the clerks or the manager is responsible.",
            "note": "the nearer noun is singular"
          },
          {
            "text": "Either of the two options is acceptable. — alone, either is singular",
            "correctSentence": "Either of the two options is acceptable.",
            "note": "alone, either is singular"
          },
          {
            "text": "Neither Maria nor her sisters have seen the film. — the nearer noun is plural",
            "correctSentence": "Neither Maria nor her sisters have seen the film.",
            "note": "the nearer noun is plural"
          },
          {
            "text": "Neither the sisters nor Maria has seen the film. — the nearer noun is singular",
            "correctSentence": "Neither the sisters nor Maria has seen the film.",
            "note": "the nearer noun is singular"
          }
        ],
        "revisionSummary": "The nearest noun wins. | Trap check: Underline the noun directly before the verb."
      },
      {
        "id": "sva-s4",
        "code": "6.5",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Gerunds as Subjects",
        "legacySubtopic": "Gerunds as Subjects",
        "summary": "A gerund (verb + -ing) used as the subject takes a singular verb, even when objects follow it (Repairing old clocks takes patience).",
        "rules": [
          "A gerund (verb + -ing) used as the subject takes a singular verb, even when objects follow it (Repairing old clocks takes patience)."
        ],
        "tricks": [
          "An -ing opening takes a singular verb."
        ],
        "examTechniques": [
          "Do not let a plural noun after the gerund mislead you."
        ],
        "patternsKeywords": [
          "verb / preposition + V-ing",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Do not let a plural noun after the gerund mislead you.",
          "Shortcut check: An -ing opening takes a singular verb."
        ],
        "examples": [
          {
            "text": "Running long distances builds endurance. — gerund subject",
            "correctSentence": "Running long distances builds endurance.",
            "note": "gerund subject"
          },
          {
            "text": "Not studying the sample has caused many problems. — negative gerund",
            "correctSentence": "Not studying the sample has caused many problems.",
            "note": "negative gerund"
          },
          {
            "text": "Writing many letters makes her happy. — plural object, singular verb",
            "correctSentence": "Writing many letters makes her happy.",
            "note": "plural object, singular verb"
          },
          {
            "text": "Being cordial to clients is part of the job. — being",
            "correctSentence": "Being cordial to clients is part of the job.",
            "note": "being"
          },
          {
            "text": "Washing with a special cream is recommended. — gerund phrase",
            "correctSentence": "Washing with a special cream is recommended.",
            "note": "gerund phrase"
          }
        ],
        "revisionSummary": "An -ing opening takes a singular verb. | Trap check: Do not let a plural noun after the gerund mislead you."
      },
      {
        "id": "sva-s5",
        "code": "6.6",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Collective Nouns",
        "legacySubtopic": "Collective Nouns",
        "summary": "Group nouns such as committee, family, team, jury, crowd and government take singular verbs when they act as one unit. Animal groups (flock, herd, pack) and amounts of time, money or distance treated as a whole are singular. Majority is singular alone and plural before of + plural noun.",
        "rules": [
          "Group nouns such as committee, family, team, jury, crowd and government take singular verbs when they act as one unit. Animal groups (flock, herd, pack) and amounts of time, money or distance treated as a whole are singular. Majority is singular alone and plural before of + plural noun."
        ],
        "tricks": [
          "A group acting as one unit is singular."
        ],
        "examTechniques": [
          "Check the matching pronoun: it/its goes with collective nouns."
        ],
        "patternsKeywords": [
          "Collective Nouns"
        ],
        "commonTraps": [
          "Check the matching pronoun: it/its goes with collective nouns.",
          "Shortcut check: A group acting as one unit is singular."
        ],
        "examples": [
          {
            "text": "The committee has reached its decision. — acting as a unit",
            "correctSentence": "The committee has reached its decision.",
            "note": "acting as a unit"
          },
          {
            "text": "Twenty dollars is too much for a notebook. — money as a whole",
            "correctSentence": "Twenty dollars is too much for a notebook.",
            "note": "money as a whole"
          },
          {
            "text": "The jury was unanimous and announced its verdict. — unit, so its",
            "correctSentence": "The jury was unanimous and announced its verdict.",
            "note": "unit, so its"
          },
          {
            "text": "The majority of the students believe him. — majority + plural noun",
            "correctSentence": "The majority of the students believe him.",
            "note": "majority + plural noun"
          },
          {
            "text": "A flock of birds is circling the tower. — animal group",
            "correctSentence": "A flock of birds is circling the tower.",
            "note": "animal group"
          }
        ],
        "revisionSummary": "A group acting as one unit is singular. | Trap check: Check the matching pronoun: it/its goes with collective nouns."
      },
      {
        "id": "sva-s6",
        "code": "6.7",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "A Number Of / The Number Of",
        "legacySubtopic": "A Number Of / The Number Of",
        "summary": "A number of + plural noun takes a plural verb because it means many. The number of + plural noun takes a singular verb because the number is one figure.",
        "rules": [
          "A number of + plural noun takes a plural verb because it means many. The number of + plural noun takes a singular verb because the number is one figure."
        ],
        "tricks": [
          "A number = many (plural). The number = one figure (singular)."
        ],
        "examTechniques": [
          "Check whether the word before number is a or the."
        ],
        "patternsKeywords": [
          "because + clause (S+V)",
          "because of + noun phrase"
        ],
        "commonTraps": [
          "Check whether the word before number is a or the.",
          "Shortcut check: A number = many (plural). The number = one figure (singular)."
        ],
        "examples": [
          {
            "text": "A number of applicants have been interviewed. — a number of = many",
            "correctSentence": "A number of applicants have been interviewed.",
            "note": "a number of = many"
          },
          {
            "text": "The number of applicants has doubled. — the number of = one figure",
            "correctSentence": "The number of applicants has doubled.",
            "note": "the number of = one figure"
          },
          {
            "text": "The number of errors in the reports is alarming. — singular",
            "correctSentence": "The number of errors in the reports is alarming.",
            "note": "singular"
          },
          {
            "text": "A number of the proposals were rejected. — plural",
            "correctSentence": "A number of the proposals were rejected.",
            "note": "plural"
          },
          {
            "text": "The number of days in a leap year is 366. — singular",
            "correctSentence": "The number of days in a leap year is 366.",
            "note": "singular"
          }
        ],
        "revisionSummary": "A number = many (plural). The number = one figure (singular). | Trap check: Check whether the word before number is a or the."
      },
      {
        "id": "sva-s7",
        "code": "6.8",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "Nouns That Are Always Plural",
        "legacySubtopic": "Nouns That Are Always Plural",
        "summary": "Pants, trousers, shorts, jeans, scissors, pliers, tweezers and eyeglasses are always plural. With a pair of, the verb becomes singular.",
        "rules": [
          "Pants, trousers, shorts, jeans, scissors, pliers, tweezers and eyeglasses are always plural. With a pair of, the verb becomes singular."
        ],
        "tricks": [
          "Pair of = singular."
        ],
        "examTechniques": [
          "A pair of scissors is, but scissors are."
        ],
        "patternsKeywords": [
          "Nouns That Are Always Plural"
        ],
        "commonTraps": [
          "A pair of scissors is, but scissors are.",
          "Shortcut check: Pair of = singular."
        ],
        "examples": [
          {
            "text": "These scissors are dull. — plural",
            "correctSentence": "These scissors are dull.",
            "note": "plural"
          },
          {
            "text": "A pair of pliers was on the table. — pair of → singular",
            "correctSentence": "A pair of pliers was on the table.",
            "note": "pair of → singular"
          },
          {
            "text": "My glasses were on the desk. — plural",
            "correctSentence": "My glasses were on the desk.",
            "note": "plural"
          },
          {
            "text": "The trousers need pressing. — plural",
            "correctSentence": "The trousers need pressing.",
            "note": "plural"
          },
          {
            "text": "That pair of jeans is too tight. — pair of → singular",
            "correctSentence": "That pair of jeans is too tight.",
            "note": "pair of → singular"
          }
        ],
        "revisionSummary": "Pair of = singular. | Trap check: A pair of scissors is, but scissors are."
      },
      {
        "id": "sva-s8",
        "code": "6.9",
        "lessonId": "sva",
        "lessonNumber": 6,
        "title": "There Is / There Are",
        "legacySubtopic": "There Is / There Are",
        "summary": "After there, the true subject comes after the verb and controls it. Use there is, was, has been with singular or non-count subjects and there are, were, have been with plural subjects.",
        "rules": [
          "After there, the true subject comes after the verb and controls it. Use there is, was, has been with singular or non-count subjects and there are, were, have been with plural subjects."
        ],
        "tricks": [
          "Find the noun after the verb."
        ],
        "examTechniques": [
          "Flip the sentence to test it: Several issues are there."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Flip the sentence to test it: Several issues are there.",
          "Shortcut check: Find the noun after the verb."
        ],
        "examples": [
          {
            "text": "There has been an increase in prices. — singular",
            "correctSentence": "There has been an increase in prices.",
            "note": "singular"
          },
          {
            "text": "There have been several complaints. — plural",
            "correctSentence": "There have been several complaints.",
            "note": "plural"
          },
          {
            "text": "There was water on the floor. — non-count",
            "correctSentence": "There was water on the floor.",
            "note": "non-count"
          },
          {
            "text": "Were there many students in the room? — inverted question",
            "correctSentence": "Were there many students in the room?",
            "note": "inverted question"
          },
          {
            "text": "There have also been a number of telephone calls. — a number of → plural",
            "correctSentence": "There have also been a number of telephone calls.",
            "note": "a number of → plural"
          }
        ],
        "revisionSummary": "Find the noun after the verb. | Trap check: Flip the sentence to test it: Several issues are there."
      }
    ]
  },
  {
    "id": "l7",
    "n": "7",
    "lessonNumber": 7,
    "t": "Pronouns",
    "pg": "pp. 78–82",
    "tp": "Subject and complement pronouns, possessives, reflexives",
    "overviewSummary": "There are five pronoun types: subject, complement (object), possessive adjective, possessive pronoun and reflexive. Choose by function. Subject pronouns come before verbs and after be, than and as. Complement pronouns follow verbs and prepositions. Possessive adjectives come before nouns. Possessive pronouns stand alone. Reflexives refer back to the subject or add emphasis.",
    "overviewTrick": "In a compound, drop the other person to test the pronoun (Maria and me, so me is right as an object).",
    "overviewExamTechnique": "Decide the job of the pronoun in its own clause. Do not choose by how it sounds.",
    "subLessons": [
      {
        "id": "l7-s0",
        "code": "7.1",
        "lessonId": "l7",
        "lessonNumber": 7,
        "title": "Subject Pronouns",
        "legacySubtopic": "Subject Pronouns",
        "summary": "I, you, he, she, it, we, they. They appear as subjects, after be, and after than or as when a verb is understood (He is taller than I [am]).",
        "rules": [
          "I, you, he, she, it, we, they. They appear as subjects, after be, and after than or as when a verb is understood (He is taller than I [am])."
        ],
        "tricks": [
          "Finish the comparison in your head: than I am."
        ],
        "examTechniques": [
          "In a compound subject, remove the other name and test the pronoun."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "In a compound subject, remove the other name and test the pronoun.",
          "Shortcut check: Finish the comparison in your head: than I am."
        ],
        "examples": [
          {
            "text": "It was she who corrected the error. — after be",
            "correctSentence": "It was she who corrected the error.",
            "note": "after be"
          },
          {
            "text": "The director is far more experienced than I. — than I am",
            "correctSentence": "The director is far more experienced than I.",
            "note": "than I am"
          },
          {
            "text": "We students are protesting the fee. — we students",
            "correctSentence": "We students are protesting the fee.",
            "note": "we students"
          },
          {
            "text": "My colleague and I will present the findings. — compound subject",
            "correctSentence": "My colleague and I will present the findings.",
            "note": "compound subject"
          },
          {
            "text": "They finished as quickly as we. — as + subject pronoun",
            "correctSentence": "They finished as quickly as we.",
            "note": "as + subject pronoun"
          }
        ],
        "revisionSummary": "Finish the comparison in your head: than I am. | Trap check: In a compound subject, remove the other name and test the pronoun."
      },
      {
        "id": "l7-s1",
        "code": "7.2",
        "lessonId": "l7",
        "lessonNumber": 7,
        "title": "Complement Pronouns",
        "legacySubtopic": "Complement Pronouns",
        "summary": "Me, you, him, her, it, us, them. They follow verbs and prepositions (between you and me, with them). Words like after and before can also be conjunctions that introduce a clause with its own subject pronoun.",
        "rules": [
          "Me, you, him, her, it, us, them. They follow verbs and prepositions (between you and me, with them). Words like after and before can also be conjunctions that introduce a clause with its own subject pronoun."
        ],
        "tricks": [
          "Between you and me."
        ],
        "examTechniques": [
          "Preposition + pronoun always takes the complement form."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Preposition + pronoun always takes the complement form.",
          "Shortcut check: Between you and me."
        ],
        "examples": [
          {
            "text": "The director gave the report to Maria and me. — object of to",
            "correctSentence": "The director gave the report to Maria and me.",
            "note": "object of to"
          },
          {
            "text": "Between you and me, the plan is weak. — object of between",
            "correctSentence": "Between you and me, the plan is weak.",
            "note": "object of between"
          },
          {
            "text": "The supervisor praised them for their work. — object of praised",
            "correctSentence": "The supervisor praised them for their work.",
            "note": "object of praised"
          },
          {
            "text": "Janet will present after him. — preposition after + object pronoun",
            "correctSentence": "Janet will present after him.",
            "note": "preposition after + object pronoun"
          },
          {
            "text": "Janet will present after he finishes. — conjunction after + subject pronoun",
            "correctSentence": "Janet will present after he finishes.",
            "note": "conjunction after + subject pronoun"
          }
        ],
        "revisionSummary": "Between you and me. | Trap check: Preposition + pronoun always takes the complement form."
      },
      {
        "id": "l7-s2",
        "code": "7.3",
        "lessonId": "l7",
        "lessonNumber": 7,
        "title": "Possessive Adjectives",
        "legacySubtopic": "Possessive Adjectives",
        "summary": "My, your, his, her, its, our, their come before a noun. They are also used for parts of the body. Its is possessive; it’s means it is or it has.",
        "rules": [
          "My, your, his, her, its, our, their come before a noun. They are also used for parts of the body. Its is possessive; it’s means it is or it has."
        ],
        "tricks": [
          "Expand it’s into it is. If that makes no sense, use its."
        ],
        "examTechniques": [
          "Possessive adjective plus a noun is correct, but a possessive adjective standing alone is wrong."
        ],
        "patternsKeywords": [
          "Possessive Adjectives"
        ],
        "commonTraps": [
          "Possessive adjective plus a noun is correct, but a possessive adjective standing alone is wrong.",
          "Shortcut check: Expand it’s into it is. If that makes no sense, use its."
        ],
        "examples": [
          {
            "text": "The cat has injured its paw. — its possessive",
            "correctSentence": "The cat has injured its paw.",
            "note": "its possessive"
          },
          {
            "text": "It’s clear that the company changed its policy. — it’s vs its",
            "correctSentence": "It’s clear that the company changed its policy.",
            "note": "it’s vs its"
          },
          {
            "text": "She forgot her homework. — her",
            "correctSentence": "She forgot her homework.",
            "note": "her"
          },
          {
            "text": "The boy broke his arm. — body parts take possessive adjectives",
            "correctSentence": "The boy broke his arm.",
            "note": "body parts take possessive adjectives"
          },
          {
            "text": "The students submitted their essays on time. — their",
            "correctSentence": "The students submitted their essays on time.",
            "note": "their"
          }
        ],
        "revisionSummary": "Expand it’s into it is. If that makes no sense, use its. | Trap check: Possessive adjective plus a noun is correct, but a possessive adjective standing alone is wrong."
      },
      {
        "id": "l7-s3",
        "code": "7.4",
        "lessonId": "l7",
        "lessonNumber": 7,
        "title": "Possessive Pronouns",
        "legacySubtopic": "Possessive Pronouns",
        "summary": "Mine, yours, his, hers, ours, theirs replace a noun and are never followed by one. They have no apostrophe.",
        "rules": [
          "Mine, yours, his, hers, ours, theirs replace a noun and are never followed by one. They have no apostrophe."
        ],
        "tricks": [
          "No apostrophe in yours, hers, ours, theirs."
        ],
        "examTechniques": [
          "If a noun follows, use the possessive adjective instead."
        ],
        "patternsKeywords": [
          "Possessive Pronouns"
        ],
        "commonTraps": [
          "If a noun follows, use the possessive adjective instead.",
          "Shortcut check: No apostrophe in yours, hers, ours, theirs."
        ],
        "examples": [
          {
            "text": "Your proposal is longer than mine. — mine replaces my proposal",
            "correctSentence": "Your proposal is longer than mine.",
            "note": "mine replaces my proposal"
          },
          {
            "text": "Their coats are heavy; ours are lighter. — ours",
            "correctSentence": "Their coats are heavy; ours are lighter.",
            "note": "ours"
          },
          {
            "text": "This book is not yours; it is hers. — yours / hers",
            "correctSentence": "This book is not yours; it is hers.",
            "note": "yours / hers"
          },
          {
            "text": "Her dress is green and mine is red. — mine",
            "correctSentence": "Her dress is green and mine is red.",
            "note": "mine"
          },
          {
            "text": "The decision is theirs to make. — theirs",
            "correctSentence": "The decision is theirs to make.",
            "note": "theirs"
          }
        ],
        "revisionSummary": "No apostrophe in yours, hers, ours, theirs. | Trap check: If a noun follows, use the possessive adjective instead."
      },
      {
        "id": "l7-s4",
        "code": "7.5",
        "lessonId": "l7",
        "lessonNumber": 7,
        "title": "Reflexive Pronouns",
        "legacySubtopic": "Reflexive Pronouns",
        "summary": "Myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. They refer back to the subject or add emphasis (I did it myself). By + reflexive means alone. Hisself and theirselves are always wrong.",
        "rules": [
          "Myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. They refer back to the subject or add emphasis (I did it myself). By + reflexive means alone. Hisself and theirselves are always wrong."
        ],
        "tricks": [
          "my/your/our + self; him/it/them + self."
        ],
        "examTechniques": [
          "The reflexive must refer to the same person as the subject."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "The reflexive must refer to the same person as the subject.",
          "Shortcut check: my/your/our + self; him/it/them + self."
        ],
        "examples": [
          {
            "text": "The inventors built the prototype themselves. — emphasis",
            "correctSentence": "The inventors built the prototype themselves.",
            "note": "emphasis"
          },
          {
            "text": "He taught himself to code. — himself",
            "correctSentence": "He taught himself to code.",
            "note": "himself"
          },
          {
            "text": "The students decorated the hall by themselves. — alone",
            "correctSentence": "The students decorated the hall by themselves.",
            "note": "alone"
          },
          {
            "text": "She served herself in the cafeteria. — herself",
            "correctSentence": "She served herself in the cafeteria.",
            "note": "herself"
          },
          {
            "text": "You yourselves must correct the errors. — emphasis, plural",
            "correctSentence": "You yourselves must correct the errors.",
            "note": "emphasis, plural"
          }
        ],
        "revisionSummary": "my/your/our + self; him/it/them + self. | Trap check: The reflexive must refer to the same person as the subject."
      }
    ]
  },
  {
    "id": "l8",
    "n": "8",
    "lessonNumber": 8,
    "t": "Verbs as Complements",
    "pg": "pp. 83–89",
    "tp": "Infinitive vs. gerund after verbs, adjectives and prepositions",
    "overviewSummary": "When one verb follows another verb, an adjective, a noun or a preposition, it must have the right form. Some verbs take only an infinitive (decide, plan, hope, want, refuse). Some take only a gerund (enjoy, avoid, finish, suggest, consider, postpone). Some take either (begin, start, like, prefer). After any preposition, use a gerund, including the to in look forward to and object to. Stop, remember and forget change meaning: stop doing something versus stop in order to do something.",
    "overviewTrick": "Preposition + -ing. Plans, wishes and decisions + to.",
    "overviewExamTechnique": "Look at the word directly before the second verb and decide whether it is a verb, adjective, noun or preposition.",
    "subLessons": [
      {
        "id": "l8-s0",
        "code": "8.1",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Verbs Always Followed by the Infinitive",
        "legacySubtopic": "Verbs Always Followed by the Infinitive",
        "summary": "These verbs are followed by to + verb: agree, attempt, decide, demand, expect, fail, hesitate, hope, intend, learn, need, offer, plan, prepare, pretend, refuse, seem, strive, tend, want, wish. The negative puts not before to.",
        "rules": [
          "These verbs are followed by to + verb: agree, attempt, decide, demand, expect, fail, hesitate, hope, intend, learn, need, offer, plan, prepare, pretend, refuse, seem, strive, tend, want, wish. The negative puts not before to."
        ],
        "tricks": [
          "Wanting, planning and deciding verbs take to."
        ],
        "examTechniques": [
          "Memorize this list; it is tested directly."
        ],
        "patternsKeywords": [
          "verb + to + base verb"
        ],
        "commonTraps": [
          "Memorize this list; it is tested directly.",
          "Shortcut check: Wanting, planning and deciding verbs take to."
        ],
        "examples": [
          {
            "text": "The board refused to approve the merger. — refuse + infinitive",
            "correctSentence": "The board refused to approve the merger.",
            "note": "refuse + infinitive"
          },
          {
            "text": "She failed to submit the form. — fail",
            "correctSentence": "She failed to submit the form.",
            "note": "fail"
          },
          {
            "text": "The company plans to expand next year. — plan",
            "correctSentence": "The company plans to expand next year.",
            "note": "plan"
          },
          {
            "text": "They decided not to proceed. — negative infinitive",
            "correctSentence": "They decided not to proceed.",
            "note": "negative infinitive"
          },
          {
            "text": "He seems to have forgotten the deadline. — seem + perfect infinitive",
            "correctSentence": "He seems to have forgotten the deadline.",
            "note": "seem + perfect infinitive"
          }
        ],
        "revisionSummary": "Wanting, planning and deciding verbs take to. | Trap check: Memorize this list; it is tested directly."
      },
      {
        "id": "l8-s1",
        "code": "8.2",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Verbs Always Followed by the Gerund",
        "legacySubtopic": "Verbs Always Followed by the Gerund",
        "summary": "These verbs are followed by a gerund: admit, appreciate, avoid, can’t help, consider, delay, deny, enjoy, finish, mind, miss, postpone, practice, quit, recall, report, resent, resist, resume, risk, suggest.",
        "rules": [
          "These verbs are followed by a gerund: admit, appreciate, avoid, can’t help, consider, delay, deny, enjoy, finish, mind, miss, postpone, practice, quit, recall, report, resent, resist, resume, risk, suggest."
        ],
        "tricks": [
          "Avoid, enjoy, finish, suggest: all -ing."
        ],
        "examTechniques": [
          "Memorize this list as well."
        ],
        "patternsKeywords": [
          "verb / preposition + V-ing"
        ],
        "commonTraps": [
          "Memorize this list as well.",
          "Shortcut check: Avoid, enjoy, finish, suggest: all -ing."
        ],
        "examples": [
          {
            "text": "The accused denied taking the documents. — deny",
            "correctSentence": "The accused denied taking the documents.",
            "note": "deny"
          },
          {
            "text": "We postponed signing the contract. — postpone",
            "correctSentence": "We postponed signing the contract.",
            "note": "postpone"
          },
          {
            "text": "She can’t help worrying. — can’t help",
            "correctSentence": "She can’t help worrying.",
            "note": "can’t help"
          },
          {
            "text": "The council resumed debating the budget. — resume",
            "correctSentence": "The council resumed debating the budget.",
            "note": "resume"
          },
          {
            "text": "They considered selling the building. — consider",
            "correctSentence": "They considered selling the building.",
            "note": "consider"
          }
        ],
        "revisionSummary": "Avoid, enjoy, finish, suggest: all -ing. | Trap check: Memorize this list as well."
      },
      {
        "id": "l8-s2",
        "code": "8.3",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Verbs + Prepositions + Gerund",
        "legacySubtopic": "Verbs + Prepositions + Gerund",
        "summary": "Verb + preposition + gerund: approve of, count on, depend on, give up, insist on, keep on, put off, rely on, succeed in, think about, think of, worry about. Phrases with the preposition to (object to, look forward to, confess to) also take a gerund.",
        "rules": [
          "Verb + preposition + gerund: approve of, count on, depend on, give up, insist on, keep on, put off, rely on, succeed in, think about, think of, worry about. Phrases with the preposition to (object to, look forward to, confess to) also take a gerund."
        ],
        "tricks": [
          "To + -ing when to is a preposition."
        ],
        "examTechniques": [
          "Test it: can a noun follow the to? (look forward to the trip). If yes, use a gerund."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count",
          "verb / preposition + V-ing"
        ],
        "commonTraps": [
          "Test it: can a noun follow the to? (look forward to the trip). If yes, use a gerund.",
          "Shortcut check: To + -ing when to is a preposition."
        ],
        "examples": [
          {
            "text": "He insisted on paying the bill. — insist on",
            "correctSentence": "He insisted on paying the bill.",
            "note": "insist on"
          },
          {
            "text": "She succeeded in persuading the board. — succeed in",
            "correctSentence": "She succeeded in persuading the board.",
            "note": "succeed in"
          },
          {
            "text": "We are looking forward to meeting you. — to is a preposition",
            "correctSentence": "We are looking forward to meeting you.",
            "note": "to is a preposition"
          },
          {
            "text": "They object to being charged twice. — object to",
            "correctSentence": "They object to being charged twice.",
            "note": "object to"
          },
          {
            "text": "I am thinking of applying for the grant. — think of",
            "correctSentence": "I am thinking of applying for the grant.",
            "note": "think of"
          }
        ],
        "revisionSummary": "To + -ing when to is a preposition. | Trap check: Test it: can a noun follow the to? (look forward to the trip). If yes, use a gerund."
      },
      {
        "id": "l8-s3",
        "code": "8.4",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Adjectives + Prepositions + Gerund",
        "legacySubtopic": "Adjectives + Prepositions + Gerund",
        "summary": "Adjective + preposition + gerund: accustomed to, afraid of, capable of, fond of, intent on, interested in, successful in, tired of.",
        "rules": [
          "Adjective + preposition + gerund: accustomed to, afraid of, capable of, fond of, intent on, interested in, successful in, tired of."
        ],
        "tricks": [
          "Preposition means -ing."
        ],
        "examTechniques": [
          "Able to + base verb, but capable of + -ing."
        ],
        "patternsKeywords": [
          "verb / preposition + V-ing"
        ],
        "commonTraps": [
          "Able to + base verb, but capable of + -ing.",
          "Shortcut check: Preposition means -ing."
        ],
        "examples": [
          {
            "text": "She is capable of managing the team. — capable of",
            "correctSentence": "She is capable of managing the team.",
            "note": "capable of"
          },
          {
            "text": "He is fond of reading. — fond of",
            "correctSentence": "He is fond of reading.",
            "note": "fond of"
          },
          {
            "text": "We are accustomed to working late. — accustomed to",
            "correctSentence": "We are accustomed to working late.",
            "note": "accustomed to"
          },
          {
            "text": "They are interested in launching a new product. — interested in",
            "correctSentence": "They are interested in launching a new product.",
            "note": "interested in"
          },
          {
            "text": "The staff are tired of waiting. — tired of",
            "correctSentence": "The staff are tired of waiting.",
            "note": "tired of"
          }
        ],
        "revisionSummary": "Preposition means -ing. | Trap check: Able to + base verb, but capable of + -ing."
      },
      {
        "id": "l8-s4",
        "code": "8.5",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Nouns + Prepositions + Gerund",
        "legacySubtopic": "Nouns + Prepositions + Gerund",
        "summary": "Noun + preposition + gerund: choice of, excuse for, intention of, possibility of, reason for, method for. Any time a preposition is followed by a verb, that verb is a gerund.",
        "rules": [
          "Noun + preposition + gerund: choice of, excuse for, intention of, possibility of, reason for, method for. Any time a preposition is followed by a verb, that verb is a gerund."
        ],
        "tricks": [
          "Preposition means -ing."
        ],
        "examTechniques": [
          "Check the preposition before the second verb."
        ],
        "patternsKeywords": [
          "verb / preposition + V-ing"
        ],
        "commonTraps": [
          "Check the preposition before the second verb.",
          "Shortcut check: Preposition means -ing."
        ],
        "examples": [
          {
            "text": "There is no excuse for missing the deadline. — excuse for",
            "correctSentence": "There is no excuse for missing the deadline.",
            "note": "excuse for"
          },
          {
            "text": "She has developed a method for testing the samples. — method for",
            "correctSentence": "She has developed a method for testing the samples.",
            "note": "method for"
          },
          {
            "text": "He announced his intention of resigning. — intention of",
            "correctSentence": "He announced his intention of resigning.",
            "note": "intention of"
          },
          {
            "text": "There is a possibility of losing the grant. — possibility of",
            "correctSentence": "There is a possibility of losing the grant.",
            "note": "possibility of"
          },
          {
            "text": "What is your reason for leaving? — reason for",
            "correctSentence": "What is your reason for leaving?",
            "note": "reason for"
          }
        ],
        "revisionSummary": "Preposition means -ing. | Trap check: Check the preposition before the second verb."
      },
      {
        "id": "l8-s5",
        "code": "8.6",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Adjectives Followed by the Infinitive",
        "legacySubtopic": "Adjectives Followed by the Infinitive",
        "summary": "These adjectives are followed by an infinitive: anxious, boring, dangerous, hard, eager, easy, good, strange, pleased, prepared, ready, able, usual, common, difficult.",
        "rules": [
          "These adjectives are followed by an infinitive: anxious, boring, dangerous, hard, eager, easy, good, strange, pleased, prepared, ready, able, usual, common, difficult."
        ],
        "tricks": [
          "Adjective with no preposition, then to + verb."
        ],
        "examTechniques": [
          "Able uses to, while capable uses of + -ing."
        ],
        "patternsKeywords": [
          "verb + to + base verb"
        ],
        "commonTraps": [
          "Able uses to, while capable uses of + -ing.",
          "Shortcut check: Adjective with no preposition, then to + verb."
        ],
        "examples": [
          {
            "text": "It is difficult to predict the outcome. — difficult",
            "correctSentence": "It is difficult to predict the outcome.",
            "note": "difficult"
          },
          {
            "text": "They are ready to leave. — ready",
            "correctSentence": "They are ready to leave.",
            "note": "ready"
          },
          {
            "text": "She was pleased to be selected. — pleased",
            "correctSentence": "She was pleased to be selected.",
            "note": "pleased"
          },
          {
            "text": "He is able to handle the pressure, but not capable of ignoring it. — able to vs capable of",
            "correctSentence": "He is able to handle the pressure, but not capable of ignoring it.",
            "note": "able to vs capable of"
          },
          {
            "text": "It is dangerous to drive in this fog. — dangerous",
            "correctSentence": "It is dangerous to drive in this fog.",
            "note": "dangerous"
          }
        ],
        "revisionSummary": "Adjective with no preposition, then to + verb. | Trap check: Able uses to, while capable uses of + -ing."
      },
      {
        "id": "l8-s6",
        "code": "8.7",
        "lessonId": "l8",
        "lessonNumber": 8,
        "title": "Pronouns Before the Gerund or Infinitive",
        "legacySubtopic": "Pronouns Before the Gerund or Infinitive",
        "summary": "Before a gerund, standard written TOEFL English prefers a possessive adjective (We object to their leaving early). Before an infinitive use the complement pronoun (They asked us to leave).",
        "rules": [
          "Before a gerund, standard written TOEFL English prefers a possessive adjective (We object to their leaving early). Before an infinitive use the complement pronoun (They asked us to leave)."
        ],
        "tricks": [
          "Possessive before -ing, object pronoun before to."
        ],
        "examTechniques": [
          "Apply the formal possessive-before-gerund convention in error questions."
        ],
        "patternsKeywords": [
          "verb + to + base verb",
          "verb / preposition + V-ing"
        ],
        "commonTraps": [
          "Apply the formal possessive-before-gerund convention in error questions.",
          "Shortcut check: Possessive before -ing, object pronoun before to."
        ],
        "examples": [
          {
            "text": "We object to their charging extra fees. — possessive before a gerund",
            "correctSentence": "We object to their charging extra fees.",
            "note": "possessive before a gerund"
          },
          {
            "text": "The manager asked us to stay late. — complement pronoun before an infinitive",
            "correctSentence": "The manager asked us to stay late.",
            "note": "complement pronoun before an infinitive"
          },
          {
            "text": "I appreciate your helping us. — possessive before a gerund",
            "correctSentence": "I appreciate your helping us.",
            "note": "possessive before a gerund"
          },
          {
            "text": "She stopped studying at ten; then she stopped to eat. — quit vs pause in order to",
            "correctSentence": "She stopped studying at ten; then she stopped to eat.",
            "note": "quit vs pause in order to"
          },
          {
            "text": "I remember locking the door, but I forgot to turn off the lights. — remember + gerund = recall; forget + infinitive = fail to",
            "correctSentence": "I remember locking the door, but I forgot to turn off the lights.",
            "note": "remember + gerund = recall; forget + infinitive = fail to"
          }
        ],
        "revisionSummary": "Possessive before -ing, object pronoun before to. | Trap check: Apply the formal possessive-before-gerund convention in error questions."
      }
    ]
  },
  {
    "id": "l9",
    "n": "9",
    "lessonNumber": 9,
    "t": "The Verb Need",
    "pg": "pp. 90–91",
    "tp": "Need + infinitive, need + gerund/passive, in need of",
    "overviewSummary": "Need + infinitive is used when a living subject has to do something. For an inanimate subject, use need + gerund or need + to be + past participle. In need of + noun is a phrase that follows be.",
    "overviewTrick": "Person: needs to do. Thing: needs doing or needs to be done.",
    "overviewExamTechnique": "Ask whether the subject can do the action itself.",
    "subLessons": [
      {
        "id": "l9-s0",
        "code": "9.1",
        "lessonId": "l9",
        "lessonNumber": 9,
        "title": "The Verb Need",
        "legacySubtopic": "The Verb Need",
        "summary": "With a person as the subject: needs to + verb. With a thing as the subject: needs + -ing, or needs to be + past participle.",
        "rules": [
          "With a person as the subject: needs to + verb. With a thing as the subject: needs + -ing, or needs to be + past participle."
        ],
        "tricks": [
          "Person = to + verb. Thing = -ing or to be + participle."
        ],
        "examTechniques": [
          "“The car needs to repair” is wrong because the car cannot repair itself."
        ],
        "patternsKeywords": [
          "The car needs to repair",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "“The car needs to repair” is wrong because the car cannot repair itself.",
          "Shortcut check: Person = to + verb. Thing = -ing or to be + participle."
        ],
        "examples": [
          {
            "text": "The students need to submit the forms by Friday. — animate subject: need + infinitive",
            "correctSentence": "The students need to submit the forms by Friday.",
            "note": "animate subject: need + infinitive"
          },
          {
            "text": "The report needs revising before it is sent. — inanimate subject: gerund",
            "correctSentence": "The report needs revising before it is sent.",
            "note": "inanimate subject: gerund"
          },
          {
            "text": "The gate needs to be repaired. — passive",
            "correctSentence": "The gate needs to be repaired.",
            "note": "passive"
          },
          {
            "text": "Does the committee need to meet again? — do-support",
            "correctSentence": "Does the committee need to meet again?",
            "note": "do-support"
          },
          {
            "text": "The roof urgently needs replacing. — gerund",
            "correctSentence": "The roof urgently needs replacing.",
            "note": "gerund"
          }
        ],
        "revisionSummary": "Person = to + verb. Thing = -ing or to be + participle. | Trap check: “The car needs to repair” is wrong because the car cannot repair itself."
      },
      {
        "id": "l9-s1",
        "code": "9.2",
        "lessonId": "l9",
        "lessonNumber": 9,
        "title": "In Need Of",
        "legacySubtopic": "In Need Of",
        "summary": "Be + in need of + noun has the same meaning as the verb need. Because need here is a noun, the phrase must follow be.",
        "rules": [
          "Be + in need of + noun has the same meaning as the verb need. Because need here is a noun, the phrase must follow be."
        ],
        "tricks": [
          "Keep be and keep of."
        ],
        "examTechniques": [
          "A missing be, or a wrong preposition, is the usual error."
        ],
        "patternsKeywords": [
          "because + clause (S+V)",
          "because of + noun phrase"
        ],
        "commonTraps": [
          "A missing be, or a wrong preposition, is the usual error.",
          "Shortcut check: Keep be and keep of."
        ],
        "examples": [
          {
            "text": "The clinic is in need of volunteers. — be in need of + noun",
            "correctSentence": "The clinic is in need of volunteers.",
            "note": "be in need of + noun"
          },
          {
            "text": "Several bridges are in need of repair. — noun",
            "correctSentence": "Several bridges are in need of repair.",
            "note": "noun"
          },
          {
            "text": "The patient was in need of rest. — noun",
            "correctSentence": "The patient was in need of rest.",
            "note": "noun"
          },
          {
            "text": "These schools are in need of new books. — plural",
            "correctSentence": "These schools are in need of new books.",
            "note": "plural"
          },
          {
            "text": "Is the project in need of additional funding? — question with be",
            "correctSentence": "Is the project in need of additional funding?",
            "note": "question with be"
          }
        ],
        "revisionSummary": "Keep be and keep of. | Trap check: A missing be, or a wrong preposition, is the usual error."
      }
    ]
  },
  {
    "id": "l10",
    "n": "10",
    "lessonNumber": 10,
    "t": "Questions",
    "pg": "pp. 92–98",
    "tp": "Yes/no, information, embedded and tag questions",
    "overviewSummary": "To form a question, put the auxiliary or be before the subject. If there is no auxiliary, use do, does or did with the base verb. Subject questions keep statement order (Who called?). Embedded questions keep statement order with no do-support. Tag questions use the same auxiliary, opposite polarity and a subject pronoun.",
    "overviewTrick": "Embedded question = statement order. Tag = flip positive and negative.",
    "overviewExamTechnique": "I wonder where he went, not where did he go.",
    "subLessons": [
      {
        "id": "l10-s0",
        "code": "10.1",
        "lessonId": "l10",
        "lessonNumber": 10,
        "title": "Yes/No Questions",
        "legacySubtopic": "Yes/No Questions",
        "summary": "Put the auxiliary or be before the subject, or use do/does/did + subject + base verb when there is no auxiliary.",
        "rules": [
          "Put the auxiliary or be before the subject, or use do/does/did + subject + base verb when there is no auxiliary."
        ],
        "tricks": [
          "Move the helper in front of the subject."
        ],
        "examTechniques": [
          "Watch for double tense (Did he went)."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Watch for double tense (Did he went).",
          "Shortcut check: Move the helper in front of the subject."
        ],
        "examples": [
          {
            "text": "Has the committee approved the budget? — auxiliary first",
            "correctSentence": "Has the committee approved the budget?",
            "note": "auxiliary first"
          },
          {
            "text": "Did the shipment arrive on time? — did + base",
            "correctSentence": "Did the shipment arrive on time?",
            "note": "did + base"
          },
          {
            "text": "Should we have informed them earlier? — modal + have",
            "correctSentence": "Should we have informed them earlier?",
            "note": "modal + have"
          },
          {
            "text": "Is the manager still attending? — be",
            "correctSentence": "Is the manager still attending?",
            "note": "be"
          },
          {
            "text": "Do you think the plan will work? — do-support",
            "correctSentence": "Do you think the plan will work?",
            "note": "do-support"
          }
        ],
        "revisionSummary": "Move the helper in front of the subject. | Trap check: Watch for double tense (Did he went)."
      },
      {
        "id": "l10-s1",
        "code": "10.2",
        "lessonId": "l10",
        "lessonNumber": 10,
        "title": "Information Questions",
        "legacySubtopic": "Information Questions",
        "summary": "Subject questions (who, what + verb) take no do/did. Complement questions: whom or what + auxiliary + subject + verb. When, where, how and why questions follow the same pattern. Written English uses whom for the object.",
        "rules": [
          "Subject questions (who, what + verb) take no do/did. Complement questions: whom or what + auxiliary + subject + verb. When, where, how and why questions follow the same pattern. Written English uses whom for the object."
        ],
        "tricks": [
          "Who opened it? not Who did open it?"
        ],
        "examTechniques": [
          "Use whom when the question word is the object."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Use whom when the question word is the object.",
          "Shortcut check: Who opened it? not Who did open it?"
        ],
        "examples": [
          {
            "text": "Who called the meeting? — subject question: no did",
            "correctSentence": "Who called the meeting?",
            "note": "subject question: no did"
          },
          {
            "text": "Whom did the director appoint? — complement question",
            "correctSentence": "Whom did the director appoint?",
            "note": "complement question"
          },
          {
            "text": "When does the registration close? — when + does",
            "correctSentence": "When does the registration close?",
            "note": "when + does"
          },
          {
            "text": "What caused the delay? — what as subject",
            "correctSentence": "What caused the delay?",
            "note": "what as subject"
          },
          {
            "text": "Why has the price risen? — why + has",
            "correctSentence": "Why has the price risen?",
            "note": "why + has"
          }
        ],
        "revisionSummary": "Who opened it? not Who did open it? | Trap check: Use whom when the question word is the object."
      },
      {
        "id": "l10-s2",
        "code": "10.3",
        "lessonId": "l10",
        "lessonNumber": 10,
        "title": "Embedded Questions",
        "legacySubtopic": "Embedded Questions",
        "summary": "An embedded question sits inside a sentence or another question. Use question word + subject + verb, with no auxiliary between the question word and the subject. If the question word is the subject, the order does not change. Phrases such as how many, what time and whose + noun count as question words.",
        "rules": [
          "An embedded question sits inside a sentence or another question. Use question word + subject + verb, with no auxiliary between the question word and the subject. If the question word is the subject, the order does not change. Phrases such as how many, what time and whose + noun count as question words."
        ],
        "tricks": [
          "Turn it back into a statement."
        ],
        "examTechniques": [
          "Did, does or is right after the question word inside a statement is an error."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Did, does or is right after the question word inside a statement is an error.",
          "Shortcut check: Turn it back into a statement."
        ],
        "examples": [
          {
            "text": "Nobody knows why the experiment failed. — statement order",
            "correctSentence": "Nobody knows why the experiment failed.",
            "note": "statement order"
          },
          {
            "text": "I wonder where the keys are. — be after the subject",
            "correctSentence": "I wonder where the keys are.",
            "note": "be after the subject"
          },
          {
            "text": "She asked what time the train left. — no did",
            "correctSentence": "She asked what time the train left.",
            "note": "no did"
          },
          {
            "text": "Do you know who will win? — the question word is the subject",
            "correctSentence": "Do you know who will win?",
            "note": "the question word is the subject"
          },
          {
            "text": "Could you tell me how much the tickets cost? — embedded inside a question",
            "correctSentence": "Could you tell me how much the tickets cost?",
            "note": "embedded inside a question"
          }
        ],
        "revisionSummary": "Turn it back into a statement. | Trap check: Did, does or is right after the question word inside a statement is an error."
      },
      {
        "id": "l10-s3",
        "code": "10.4",
        "lessonId": "l10",
        "lessonNumber": 10,
        "title": "Tag Questions",
        "legacySubtopic": "Tag Questions",
        "summary": "Use the same auxiliary as the main clause (or do, does, did if there is none). Make the tag opposite in polarity, keep the same tense, and end with the subject pronoun. Negatives are usually contracted. For there is and it is, repeat there or it. When have is the main verb, standard American English uses do, does or did in the tag.",
        "rules": [
          "Use the same auxiliary as the main clause (or do, does, did if there is none). Make the tag opposite in polarity, keep the same tense, and end with the subject pronoun. Negatives are usually contracted. For there is and it is, repeat there or it. When have is the main verb, standard American English uses do, does or did in the tag."
        ],
        "tricks": [
          "Positive statement, negative tag. Negative statement, positive tag."
        ],
        "examTechniques": [
          "Check that the tag subject is a pronoun that matches the main subject."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Check that the tag subject is a pronoun that matches the main subject.",
          "Shortcut check: Positive statement, negative tag. Negative statement, positive tag."
        ],
        "examples": [
          {
            "text": "The engineers have to report today, don’t they? — have as main verb → do",
            "correctSentence": "The engineers have to report today, don’t they?",
            "note": "have as main verb → do"
          },
          {
            "text": "There aren’t any seats left, are there? — negative → positive tag",
            "correctSentence": "There aren’t any seats left, are there?",
            "note": "negative → positive tag"
          },
          {
            "text": "Maria hasn’t finished yet, has she? — auxiliary has",
            "correctSentence": "Maria hasn’t finished yet, has she?",
            "note": "auxiliary has"
          },
          {
            "text": "You will join us, won’t you? — will",
            "correctSentence": "You will join us, won’t you?",
            "note": "will"
          },
          {
            "text": "It is cold today, isn’t it? — it",
            "correctSentence": "It is cold today, isn’t it?",
            "note": "it"
          }
        ],
        "revisionSummary": "Positive statement, negative tag. Negative statement, positive tag. | Trap check: Check that the tag subject is a pronoun that matches the main subject."
      }
    ]
  },
  {
    "id": "l11",
    "n": "11",
    "lessonNumber": 11,
    "t": "Affirmative Agreement (Too/So)",
    "pg": "pp. 98–100",
    "tp": "Repeating be, an auxiliary, or do/does/did with so and too",
    "overviewSummary": "To show that a second subject does the same, add and so or and too. Mirror the helper of the first clause: be stays be, an auxiliary stays the same auxiliary, and a simple verb becomes do, does or did. The helper must agree with the new subject.",
    "overviewTrick": "Mirror the helper: be to be, will to will, simple verb to do.",
    "overviewExamTechnique": "Check that the helper agrees with the new subject (so does Maria, so do they).",
    "subLessons": [
      {
        "id": "l11-s0",
        "code": "11.1",
        "lessonId": "l11",
        "lessonNumber": 11,
        "title": "With Simple Verbs (Do / Does / Did)",
        "legacySubtopic": "With Simple Verbs (Do / Does / Did)",
        "summary": "To show that a second subject does the same, add and so or and too. Mirror the helper of the first clause: be stays be, an auxiliary stays the same auxiliary, and a simple verb becomes do, does or did. The helper must agree with the new subject.",
        "rules": [
          "To show that a second subject does the same, add and so or and too. Mirror the helper of the first clause: be stays be, an auxiliary stays the same auxiliary, and a simple verb becomes do, does or did. The helper must agree with the new subject."
        ],
        "tricks": [
          "Mirror the helper: be to be, will to will, simple verb to do."
        ],
        "examTechniques": [
          "Check that the helper agrees with the new subject (so does Maria, so do they)."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Check that the helper agrees with the new subject (so does Maria, so do they).",
          "Shortcut check: Mirror the helper: be to be, will to will, simple verb to do."
        ],
        "examples": [
          {
            "text": "Rose likes to travel, and so does her brother. — does",
            "correctSentence": "Rose likes to travel, and so does her brother.",
            "note": "does"
          },
          {
            "text": "The talks will resume on Monday, and so will the conference. — will",
            "correctSentence": "The talks will resume on Monday, and so will the conference.",
            "note": "will"
          },
          {
            "text": "The prices have risen, and so have the rents. — have",
            "correctSentence": "The prices have risen, and so have the rents.",
            "note": "have"
          },
          {
            "text": "I am studying hard, and so are my roommates. — are",
            "correctSentence": "I am studying hard, and so are my roommates.",
            "note": "are"
          },
          {
            "text": "The director must attend, and the secretary must too. — modal + too",
            "correctSentence": "The director must attend, and the secretary must too.",
            "note": "modal + too"
          }
        ],
        "revisionSummary": "Mirror the helper: be to be, will to will, simple verb to do. | Trap check: Check that the helper agrees with the new subject (so does Maria, so do they)."
      },
      {
        "id": "l11-s1",
        "code": "11.2",
        "lessonId": "l11",
        "lessonNumber": 11,
        "title": "With Be & Auxiliaries",
        "legacySubtopic": "With Be & Auxiliaries",
        "summary": "To show that a second subject does the same, add and so or and too. Mirror the helper of the first clause: be stays be, an auxiliary stays the same auxiliary, and a simple verb becomes do, does or did. The helper must agree with the new subject.",
        "rules": [
          "To show that a second subject does the same, add and so or and too. Mirror the helper of the first clause: be stays be, an auxiliary stays the same auxiliary, and a simple verb becomes do, does or did. The helper must agree with the new subject."
        ],
        "tricks": [
          "Mirror the helper: be to be, will to will, simple verb to do."
        ],
        "examTechniques": [
          "Check that the helper agrees with the new subject (so does Maria, so do they)."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Check that the helper agrees with the new subject (so does Maria, so do they).",
          "Shortcut check: Mirror the helper: be to be, will to will, simple verb to do."
        ],
        "examples": [
          {
            "text": "Rose likes to travel, and so does her brother. — does",
            "correctSentence": "Rose likes to travel, and so does her brother.",
            "note": "does"
          },
          {
            "text": "The talks will resume on Monday, and so will the conference. — will",
            "correctSentence": "The talks will resume on Monday, and so will the conference.",
            "note": "will"
          },
          {
            "text": "The prices have risen, and so have the rents. — have",
            "correctSentence": "The prices have risen, and so have the rents.",
            "note": "have"
          },
          {
            "text": "I am studying hard, and so are my roommates. — are",
            "correctSentence": "I am studying hard, and so are my roommates.",
            "note": "are"
          },
          {
            "text": "The director must attend, and the secretary must too. — modal + too",
            "correctSentence": "The director must attend, and the secretary must too.",
            "note": "modal + too"
          }
        ],
        "revisionSummary": "Mirror the helper: be to be, will to will, simple verb to do. | Trap check: Check that the helper agrees with the new subject (so does Maria, so do they)."
      }
    ]
  },
  {
    "id": "l12",
    "n": "12",
    "lessonNumber": 12,
    "t": "Negative Agreement (Either/Neither)",
    "pg": "pp. 100–101",
    "tp": "Negative statement + either, or neither + positive auxiliary",
    "overviewSummary": "After a negative statement, show agreement with and neither + positive helper + subject, or and subject + negative helper + either. Neither already carries the negative, so the helper that follows it is positive.",
    "overviewTrick": "Neither already means not.",
    "overviewExamTechnique": "Neither with a negative verb is a double negative.",
    "subLessons": [
      {
        "id": "l12-s0",
        "code": "12.1",
        "lessonId": "l12",
        "lessonNumber": 12,
        "title": "Either",
        "legacySubtopic": "Either",
        "summary": "After a negative statement, show agreement with and neither + positive helper + subject, or and subject + negative helper + either. Neither already carries the negative, so the helper that follows it is positive.",
        "rules": [
          "After a negative statement, show agreement with and neither + positive helper + subject, or and subject + negative helper + either. Neither already carries the negative, so the helper that follows it is positive."
        ],
        "tricks": [
          "Neither already means not."
        ],
        "examTechniques": [
          "Neither with a negative verb is a double negative."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb",
          "neither + positive helper + S",
          "S + negative helper + either"
        ],
        "commonTraps": [
          "Neither with a negative verb is a double negative.",
          "Shortcut check: Neither already means not."
        ],
        "examples": [
          {
            "text": "I didn’t see him, and Maria didn’t either. — either",
            "correctSentence": "I didn’t see him, and Maria didn’t either.",
            "note": "either"
          },
          {
            "text": "The bank isn’t open, and neither is the post office. — neither + positive auxiliary",
            "correctSentence": "The bank isn’t open, and neither is the post office.",
            "note": "neither + positive auxiliary"
          },
          {
            "text": "She won’t attend, and neither will her colleagues. — will",
            "correctSentence": "She won’t attend, and neither will her colleagues.",
            "note": "will"
          },
          {
            "text": "My brother doesn’t smoke, and neither do I. — do",
            "correctSentence": "My brother doesn’t smoke, and neither do I.",
            "note": "do"
          },
          {
            "text": "They haven’t called, and we haven’t either. — either",
            "correctSentence": "They haven’t called, and we haven’t either.",
            "note": "either"
          }
        ],
        "revisionSummary": "Neither already means not. | Trap check: Neither with a negative verb is a double negative."
      },
      {
        "id": "l12-s1",
        "code": "12.2",
        "lessonId": "l12",
        "lessonNumber": 12,
        "title": "Neither",
        "legacySubtopic": "Neither",
        "summary": "After a negative statement, show agreement with and neither + positive helper + subject, or and subject + negative helper + either. Neither already carries the negative, so the helper that follows it is positive.",
        "rules": [
          "After a negative statement, show agreement with and neither + positive helper + subject, or and subject + negative helper + either. Neither already carries the negative, so the helper that follows it is positive."
        ],
        "tricks": [
          "Neither already means not."
        ],
        "examTechniques": [
          "Neither with a negative verb is a double negative."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb",
          "neither + positive helper + S",
          "S + negative helper + either"
        ],
        "commonTraps": [
          "Neither with a negative verb is a double negative.",
          "Shortcut check: Neither already means not."
        ],
        "examples": [
          {
            "text": "I didn’t see him, and Maria didn’t either. — either",
            "correctSentence": "I didn’t see him, and Maria didn’t either.",
            "note": "either"
          },
          {
            "text": "The bank isn’t open, and neither is the post office. — neither + positive auxiliary",
            "correctSentence": "The bank isn’t open, and neither is the post office.",
            "note": "neither + positive auxiliary"
          },
          {
            "text": "She won’t attend, and neither will her colleagues. — will",
            "correctSentence": "She won’t attend, and neither will her colleagues.",
            "note": "will"
          },
          {
            "text": "My brother doesn’t smoke, and neither do I. — do",
            "correctSentence": "My brother doesn’t smoke, and neither do I.",
            "note": "do"
          },
          {
            "text": "They haven’t called, and we haven’t either. — either",
            "correctSentence": "They haven’t called, and we haven’t either.",
            "note": "either"
          }
        ],
        "revisionSummary": "Neither already means not. | Trap check: Neither with a negative verb is a double negative."
      }
    ]
  },
  {
    "id": "l13",
    "n": "13",
    "lessonNumber": 13,
    "t": "Negation",
    "pg": "pp. 102–103",
    "tp": "Forming negatives, some/any/no, hardly, barely, rarely, seldom",
    "overviewSummary": "Make a sentence negative by putting not after the auxiliary or be. With no auxiliary, use do-support. Use some in affirmatives and any in negatives and questions. No replaces not any, and then the verb stays positive. Hardly, barely, scarcely, rarely and seldom already carry a negative meaning, so the verb must be positive.",
    "overviewTrick": "One negative per clause.",
    "overviewExamTechnique": "Count the negatives in a sentence. Two in one clause is an error.",
    "subLessons": [
      {
        "id": "l13-s0",
        "code": "13.1",
        "lessonId": "l13",
        "lessonNumber": 13,
        "title": "Some / Any",
        "legacySubtopic": "Some / Any",
        "summary": "Some is for affirmative sentences. Any is for negatives and questions. No equals not any, and the verb stays positive (He has no time = He doesn’t have any time).",
        "rules": [
          "Some is for affirmative sentences. Any is for negatives and questions. No equals not any, and the verb stays positive (He has no time = He doesn’t have any time)."
        ],
        "tricks": [
          "Some for yes, any for no or ?."
        ],
        "examTechniques": [
          "Check the quantity word against the sentence type."
        ],
        "patternsKeywords": [
          "Some / Any"
        ],
        "commonTraps": [
          "Check the quantity word against the sentence type.",
          "Shortcut check: Some for yes, any for no or ?."
        ],
        "examples": [
          {
            "text": "We haven’t received any complaints. — negative → any",
            "correctSentence": "We haven’t received any complaints.",
            "note": "negative → any"
          },
          {
            "text": "The clerk gave us some information. — affirmative → some",
            "correctSentence": "The clerk gave us some information.",
            "note": "affirmative → some"
          },
          {
            "text": "Do you have any questions? — question → any",
            "correctSentence": "Do you have any questions?",
            "note": "question → any"
          },
          {
            "text": "He has no time for hobbies. — no = not any",
            "correctSentence": "He has no time for hobbies.",
            "note": "no = not any"
          },
          {
            "text": "There isn’t any coffee left. — negative → any",
            "correctSentence": "There isn’t any coffee left.",
            "note": "negative → any"
          }
        ],
        "revisionSummary": "Some for yes, any for no or ?. | Trap check: Check the quantity word against the sentence type."
      },
      {
        "id": "l13-s1",
        "code": "13.2",
        "lessonId": "l13",
        "lessonNumber": 13,
        "title": "Hardly, Barely, Rarely, Seldom, etc.",
        "legacySubtopic": "Hardly, Barely, Rarely, Seldom, etc.",
        "summary": "Hardly, barely and scarcely mean almost not. Rarely and seldom mean almost never. Hardly ever means almost never. They take positive verbs.",
        "rules": [
          "Hardly, barely and scarcely mean almost not. Rarely and seldom mean almost never. Hardly ever means almost never. They take positive verbs."
        ],
        "tricks": [
          "These words already include not."
        ],
        "examTechniques": [
          "Look for hardly or seldom plus a negative verb, or hardly never."
        ],
        "patternsKeywords": [
          "Hardly, Barely, Rarely, Seldom, etc."
        ],
        "commonTraps": [
          "Look for hardly or seldom plus a negative verb, or hardly never.",
          "Shortcut check: These words already include not."
        ],
        "examples": [
          {
            "text": "She hardly remembers the accident. — positive verb",
            "correctSentence": "She hardly remembers the accident.",
            "note": "positive verb"
          },
          {
            "text": "We barely had time to finish. — barely",
            "correctSentence": "We barely had time to finish.",
            "note": "barely"
          },
          {
            "text": "He rarely attends meetings. — rarely",
            "correctSentence": "He rarely attends meetings.",
            "note": "rarely"
          },
          {
            "text": "They seldom complain. — seldom",
            "correctSentence": "They seldom complain.",
            "note": "seldom"
          },
          {
            "text": "She hardly ever misses a class. — hardly ever",
            "correctSentence": "She hardly ever misses a class.",
            "note": "hardly ever"
          }
        ],
        "revisionSummary": "These words already include not. | Trap check: Look for hardly or seldom plus a negative verb, or hardly never."
      }
    ]
  },
  {
    "id": "l14",
    "n": "14",
    "lessonNumber": 14,
    "t": "Commands",
    "pg": "pp. 103–104",
    "tp": "Commands, negative commands, indirect and negative indirect commands",
    "overviewSummary": "A command uses the base verb with an understood you (Close the door). Make it negative with don’t. Indirect commands use order, ask, tell or say + person + to + base verb. Make them negative by putting not before to.",
    "overviewTrick": "Indirect negative: not + to.",
    "overviewExamTechnique": "Don’t does not combine with to in an indirect command.",
    "subLessons": [
      {
        "id": "l14-s0",
        "code": "14.1",
        "lessonId": "l14",
        "lessonNumber": 14,
        "title": "Direct Commands",
        "legacySubtopic": "Direct Commands",
        "summary": "A command uses the base verb with an understood you (Close the door). Make it negative with don’t. Indirect commands use order, ask, tell or say + person + to + base verb. Make them negative by putting not before to.",
        "rules": [
          "A command uses the base verb with an understood you (Close the door). Make it negative with don’t. Indirect commands use order, ask, tell or say + person + to + base verb. Make them negative by putting not before to."
        ],
        "tricks": [
          "Indirect negative: not + to."
        ],
        "examTechniques": [
          "Don’t does not combine with to in an indirect command."
        ],
        "patternsKeywords": [
          "Direct Commands"
        ],
        "commonTraps": [
          "Don’t does not combine with to in an indirect command.",
          "Shortcut check: Indirect negative: not + to."
        ],
        "examples": [],
        "revisionSummary": "Indirect negative: not + to. | Trap check: Don’t does not combine with to in an indirect command."
      },
      {
        "id": "l14-s1",
        "code": "14.2",
        "lessonId": "l14",
        "lessonNumber": 14,
        "title": "Negative Commands",
        "legacySubtopic": "Negative Commands",
        "summary": "Form a negative command with don’t + base verb. Please can come first.",
        "rules": [
          "Form a negative command with don’t + base verb. Please can come first."
        ],
        "tricks": [
          "Don’t + base verb."
        ],
        "examTechniques": [
          "Do not add to or -ing after don’t."
        ],
        "patternsKeywords": [
          "Negative Commands"
        ],
        "commonTraps": [
          "Do not add to or -ing after don’t.",
          "Shortcut check: Don’t + base verb."
        ],
        "examples": [
          {
            "text": "Don’t forget your passport. — don’t + base",
            "correctSentence": "Don’t forget your passport.",
            "note": "don’t + base"
          },
          {
            "text": "Please don’t park here. — please",
            "correctSentence": "Please don’t park here.",
            "note": "please"
          },
          {
            "text": "Do not leave valuables unattended. — formal",
            "correctSentence": "Do not leave valuables unattended.",
            "note": "formal"
          },
          {
            "text": "Never open the valve alone. — never",
            "correctSentence": "Never open the valve alone.",
            "note": "never"
          },
          {
            "text": "Don’t be late again. — don’t be + adjective",
            "correctSentence": "Don’t be late again.",
            "note": "don’t be + adjective"
          }
        ],
        "revisionSummary": "Don’t + base verb. | Trap check: Do not add to or -ing after don’t."
      },
      {
        "id": "l14-s2",
        "code": "14.3",
        "lessonId": "l14",
        "lessonNumber": 14,
        "title": "Indirect Commands",
        "legacySubtopic": "Indirect Commands",
        "summary": "Order, ask, tell and say + person + infinitive report a command (The coach told Sam to run).",
        "rules": [
          "Order, ask, tell and say + person + infinitive report a command (The coach told Sam to run)."
        ],
        "tricks": [
          "Reported command: person + to + verb."
        ],
        "examTechniques": [
          "A base verb alone after the person is wrong; the infinitive needs to."
        ],
        "patternsKeywords": [
          "verb + to + base verb"
        ],
        "commonTraps": [
          "A base verb alone after the person is wrong; the infinitive needs to.",
          "Shortcut check: Reported command: person + to + verb."
        ],
        "examples": [
          {
            "text": "The captain told the crew to lower the sails. — tell + person + infinitive",
            "correctSentence": "The captain told the crew to lower the sails.",
            "note": "tell + person + infinitive"
          },
          {
            "text": "The doctor ordered him to rest. — order",
            "correctSentence": "The doctor ordered him to rest.",
            "note": "order"
          },
          {
            "text": "She asked us to keep quiet. — ask",
            "correctSentence": "She asked us to keep quiet.",
            "note": "ask"
          },
          {
            "text": "The teacher told the class to open their books. — tell",
            "correctSentence": "The teacher told the class to open their books.",
            "note": "tell"
          },
          {
            "text": "The manager told us to wait. — tell",
            "correctSentence": "The manager told us to wait.",
            "note": "tell"
          }
        ],
        "revisionSummary": "Reported command: person + to + verb. | Trap check: A base verb alone after the person is wrong; the infinitive needs to."
      },
      {
        "id": "l14-s3",
        "code": "14.4",
        "lessonId": "l14",
        "lessonNumber": 14,
        "title": "Negative Indirect Commands",
        "legacySubtopic": "Negative Indirect Commands",
        "summary": "Put not before the infinitive: told Mary not to close the door.",
        "rules": [
          "Put not before the infinitive: told Mary not to close the door."
        ],
        "tricks": [
          "Not goes right before to."
        ],
        "examTechniques": [
          "Don’t after the person is an error."
        ],
        "patternsKeywords": [
          "verb + to + base verb"
        ],
        "commonTraps": [
          "Don’t after the person is an error.",
          "Shortcut check: Not goes right before to."
        ],
        "examples": [
          {
            "text": "The captain told the crew not to abandon the ship. — not before to",
            "correctSentence": "The captain told the crew not to abandon the ship.",
            "note": "not before to"
          },
          {
            "text": "I told her not to worry. — not to",
            "correctSentence": "I told her not to worry.",
            "note": "not to"
          },
          {
            "text": "The nurse told the patient not to eat before the test. — not to",
            "correctSentence": "The nurse told the patient not to eat before the test.",
            "note": "not to"
          },
          {
            "text": "They asked us not to talk during the exam. — not to",
            "correctSentence": "They asked us not to talk during the exam.",
            "note": "not to"
          },
          {
            "text": "She warned him not to trust the agent. — not to",
            "correctSentence": "She warned him not to trust the agent.",
            "note": "not to"
          }
        ],
        "revisionSummary": "Not goes right before to. | Trap check: Don’t after the person is an error."
      }
    ]
  },
  {
    "id": "l15",
    "n": "15",
    "lessonNumber": 15,
    "t": "Modal Auxiliaries",
    "pg": "pp. 112–133",
    "tp": "Will, conditionals, as if, hope/wish, would, used to, would rather, would like, could/may/might, should, must, have to, modals + perfective",
    "overviewSummary": "A modal is followed directly by the simple form of the verb: never -ing, -s, a past form or an infinitive. A modal never takes do/does/did. To make it negative, put not after the modal; to ask a question, start with the modal. Modals show possibility, obligation, certainty, habit and hypothetical situations. Pattern 1: modal + simple form. Pattern 2: modal + have + past participle, usually for past time. After a modal, have is never has or had.",
    "overviewTrick": "Modal + BASE. Past = modal + HAVE + participle.",
    "overviewExamTechnique": "Underline the modal, then check the very next word. -ing, -s, -ed, to, has or had directly after a modal is the error.",
    "subLessons": [
      {
        "id": "l15-s0",
        "code": "15.1",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Will",
        "legacySubtopic": "Will",
        "summary": "Will expresses future certainty. In a real condition the if-clause uses the simple present and the result clause uses will, can, may or must.",
        "rules": [
          "Will expresses future certainty. In a real condition the if-clause uses the simple present and the result clause uses will, can, may or must."
        ],
        "tricks": [
          "If + present, will + base."
        ],
        "examTechniques": [
          "A will inside the if-clause is usually the planted error."
        ],
        "patternsKeywords": [
          "Will"
        ],
        "commonTraps": [
          "A will inside the if-clause is usually the planted error.",
          "Shortcut check: If + present, will + base."
        ],
        "examples": [
          {
            "text": "If the results are positive tomorrow, the company will expand. — if + present, will + base",
            "correctSentence": "If the results are positive tomorrow, the company will expand.",
            "note": "if + present, will + base"
          },
          {
            "text": "The CEO will announce the merger once the board approves it. — time clause uses the present",
            "correctSentence": "The CEO will announce the merger once the board approves it.",
            "note": "time clause uses the present"
          },
          {
            "text": "She will have finished the draft by Friday. — will + have + participle",
            "correctSentence": "She will have finished the draft by Friday.",
            "note": "will + have + participle"
          },
          {
            "text": "We can begin the test if the equipment works. — can in the main clause",
            "correctSentence": "We can begin the test if the equipment works.",
            "note": "can in the main clause"
          },
          {
            "text": "If it rains, the match will not take place. — negative",
            "correctSentence": "If it rains, the match will not take place.",
            "note": "negative"
          }
        ],
        "revisionSummary": "If + present, will + base. | Trap check: A will inside the if-clause is usually the planted error."
      },
      {
        "id": "l15-s1",
        "code": "15.2",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Real Conditions",
        "legacySubtopic": "Real Conditions",
        "summary": "A real (possible) condition has three patterns: if + simple present → will/can/may/must + base (future); if + simple present → simple present (habit); if + simple present → command.",
        "rules": [
          "A real (possible) condition has three patterns: if + simple present → will/can/may/must + base (future); if + simple present → simple present (habit); if + simple present → command."
        ],
        "tricks": [
          "Possible = present in the if-clause."
        ],
        "examTechniques": [
          "Check the tense in the if-clause first; the result clause usually follows from it."
        ],
        "patternsKeywords": [
          "Real Conditions"
        ],
        "commonTraps": [
          "Check the tense in the if-clause first; the result clause usually follows from it.",
          "Shortcut check: Possible = present in the if-clause."
        ],
        "examples": [
          {
            "text": "If the weather improves, we will resume work. — future possible",
            "correctSentence": "If the weather improves, we will resume work.",
            "note": "future possible"
          },
          {
            "text": "If the doctor has morning hours, he visits patients after lunch. — habitual",
            "correctSentence": "If the doctor has morning hours, he visits patients after lunch.",
            "note": "habitual"
          },
          {
            "text": "If you hear from Jane, please call me. — command",
            "correctSentence": "If you hear from Jane, please call me.",
            "note": "command"
          },
          {
            "text": "She will lose her place unless she registers today. — unless + present",
            "correctSentence": "She will lose her place unless she registers today.",
            "note": "unless + present"
          },
          {
            "text": "If the figures are wrong, the board must be told. — must",
            "correctSentence": "If the figures are wrong, the board must be told.",
            "note": "must"
          }
        ],
        "revisionSummary": "Possible = present in the if-clause. | Trap check: Check the tense in the if-clause first; the result clause usually follows from it."
      },
      {
        "id": "l15-s2",
        "code": "15.3",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Unreal Conditions",
        "legacySubtopic": "Unreal Conditions",
        "summary": "An unreal present or future condition: if + simple past (were for be), then would/could/might + base. An unreal past condition: if + past perfect, then would/could/might + have + participle. Had + subject + participle can replace if. The meaning is the opposite of the form: a positive verb means the situation is not true.",
        "rules": [
          "An unreal present or future condition: if + simple past (were for be), then would/could/might + base. An unreal past condition: if + past perfect, then would/could/might + have + participle. Had + subject + participle can replace if. The meaning is the opposite of the form: a positive verb means the situation is not true."
        ],
        "tricks": [
          "Past tense → would + base. Past perfect → would have + participle. Be becomes were."
        ],
        "examTechniques": [
          "Would never appears in the if-clause, and was never replaces were in an unreal condition."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Would never appears in the if-clause, and was never replaces were in an unreal condition.",
          "Shortcut check: Past tense → would + base. Past perfect → would have + participle. Be becomes were."
        ],
        "examples": [
          {
            "text": "Had the engineers inspected the pipe, the leak would not have happened. — inverted had",
            "correctSentence": "Had the engineers inspected the pipe, the leak would not have happened.",
            "note": "inverted had"
          },
          {
            "text": "If the road were open, we could reach the village by noon. — were",
            "correctSentence": "If the road were open, we could reach the village by noon.",
            "note": "were"
          },
          {
            "text": "If she hadn’t missed the flight, she would have attended. — past unreal",
            "correctSentence": "If she hadn’t missed the flight, she would have attended.",
            "note": "past unreal"
          },
          {
            "text": "He would tell you if he knew. — the if-clause can follow",
            "correctSentence": "He would tell you if he knew.",
            "note": "the if-clause can follow"
          },
          {
            "text": "If I had more time, I might finish the report today. — present unreal with might",
            "correctSentence": "If I had more time, I might finish the report today.",
            "note": "present unreal with might"
          }
        ],
        "revisionSummary": "Past tense → would + base. Past perfect → would have + participle. Be becomes were. | Trap check: Would never appears in the if-clause, and was never replaces were in an unreal condition."
      },
      {
        "id": "l15-s3",
        "code": "15.4",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "As If / As Though",
        "legacySubtopic": "As If / As Though",
        "summary": "As if and as though introduce an unreal comparison. After a present main verb use the past tense (were for be). After a past main verb use the past perfect. If the comparison may be true, ordinary tenses are used.",
        "rules": [
          "As if and as though introduce an unreal comparison. After a present main verb use the past tense (were for be). After a past main verb use the past perfect. If the comparison may be true, ordinary tenses are used."
        ],
        "tricks": [
          "Contrary to fact: step the tense one back."
        ],
        "examTechniques": [
          "Was after as if in a contrary-to-fact sentence is wrong; use were."
        ],
        "patternsKeywords": [
          "As If / As Though"
        ],
        "commonTraps": [
          "Was after as if in a contrary-to-fact sentence is wrong; use were.",
          "Shortcut check: Contrary to fact: step the tense one back."
        ],
        "examples": [
          {
            "text": "She spends money as if she were a millionaire. — present unreal: were",
            "correctSentence": "She spends money as if she were a millionaire.",
            "note": "present unreal: were"
          },
          {
            "text": "He talked as though he had met the president. — past: past perfect",
            "correctSentence": "He talked as though he had met the president.",
            "note": "past: past perfect"
          },
          {
            "text": "The old man dresses as if it were winter. — were",
            "correctSentence": "The old man dresses as if it were winter.",
            "note": "were"
          },
          {
            "text": "The clerk looks as though he has found the error, and he may well have. — not contrary to fact: ordinary tense",
            "correctSentence": "The clerk looks as though he has found the error, and he may well have.",
            "note": "not contrary to fact: ordinary tense"
          },
          {
            "text": "They behaved as though nothing had happened. — past perfect",
            "correctSentence": "They behaved as though nothing had happened.",
            "note": "past perfect"
          }
        ],
        "revisionSummary": "Contrary to fact: step the tense one back. | Trap check: Was after as if in a contrary-to-fact sentence is wrong; use were."
      },
      {
        "id": "l15-s4",
        "code": "15.5",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Hope / Wish",
        "legacySubtopic": "Hope / Wish",
        "summary": "Hope can be followed by any tense because the event may be true. Wish is for something that did not or will not happen: wish + past tense (present wish), wish + past perfect (past wish), wish + would/could (future wish). A present tense or present auxiliary never follows wish.",
        "rules": [
          "Hope can be followed by any tense because the event may be true. Wish is for something that did not or will not happen: wish + past tense (present wish), wish + past perfect (past wish), wish + would/could (future wish). A present tense or present auxiliary never follows wish."
        ],
        "tricks": [
          "Hope = maybe. Wish = no."
        ],
        "examTechniques": [
          "Wish + present tense is the planted error."
        ],
        "patternsKeywords": [
          "because + clause (S+V)",
          "because of + noun phrase"
        ],
        "commonTraps": [
          "Wish + present tense is the planted error.",
          "Shortcut check: Hope = maybe. Wish = no."
        ],
        "examples": [
          {
            "text": "I hope that she will accept the offer. — hope takes any tense",
            "correctSentence": "I hope that she will accept the offer.",
            "note": "hope takes any tense"
          },
          {
            "text": "I wish that she would accept the offer. — future wish",
            "correctSentence": "I wish that she would accept the offer.",
            "note": "future wish"
          },
          {
            "text": "We wish we had more time. — present wish",
            "correctSentence": "We wish we had more time.",
            "note": "present wish"
          },
          {
            "text": "He wishes he had studied harder last year. — past wish",
            "correctSentence": "He wishes he had studied harder last year.",
            "note": "past wish"
          },
          {
            "text": "I wish you could have been there. — past wish with could have",
            "correctSentence": "I wish you could have been there.",
            "note": "past wish with could have"
          }
        ],
        "revisionSummary": "Hope = maybe. Wish = no. | Trap check: Wish + present tense is the planted error."
      },
      {
        "id": "l15-s5",
        "code": "15.6",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Would",
        "legacySubtopic": "Would",
        "summary": "Besides conditionals, would expresses a repeated past habit with action verbs (When he was young, he would swim daily). It is followed by the simple form.",
        "rules": [
          "Besides conditionals, would expresses a repeated past habit with action verbs (When he was young, he would swim daily). It is followed by the simple form."
        ],
        "tricks": [
          "Would = past habit."
        ],
        "examTechniques": [
          "Would + -ing is wrong."
        ],
        "patternsKeywords": [
          "Would"
        ],
        "commonTraps": [
          "Would + -ing is wrong.",
          "Shortcut check: Would = past habit."
        ],
        "examples": [
          {
            "text": "Every summer we would hike to the lake. — habit",
            "correctSentence": "Every summer we would hike to the lake.",
            "note": "habit"
          },
          {
            "text": "As a student, she would study in the library until closing. — habit",
            "correctSentence": "As a student, she would study in the library until closing.",
            "note": "habit"
          },
          {
            "text": "On Sundays my grandfather would tell us stories. — habit",
            "correctSentence": "On Sundays my grandfather would tell us stories.",
            "note": "habit"
          },
          {
            "text": "If I were you, I would ask for a refund. — conditional",
            "correctSentence": "If I were you, I would ask for a refund.",
            "note": "conditional"
          },
          {
            "text": "The teacher would always begin with a quiz. — habit",
            "correctSentence": "The teacher would always begin with a quiz.",
            "note": "habit"
          }
        ],
        "revisionSummary": "Would = past habit. | Trap check: Would + -ing is wrong."
      },
      {
        "id": "l15-s6",
        "code": "15.7",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Used To",
        "legacySubtopic": "Used To",
        "summary": "Used to + simple form means a past habit that no longer happens. Be used to and get used to + -ing mean be/become accustomed to. The past-habit form is never use to.",
        "rules": [
          "Used to + simple form means a past habit that no longer happens. Be used to and get used to + -ing mean be/become accustomed to. The past-habit form is never use to."
        ],
        "tricks": [
          "used to + BASE; be/get used to + -ING."
        ],
        "examTechniques": [
          "Look at the next word: base form = old habit, -ing = accustomed."
        ],
        "patternsKeywords": [
          "Used To"
        ],
        "commonTraps": [
          "Look at the next word: base form = old habit, -ing = accustomed.",
          "Shortcut check: used to + BASE; be/get used to + -ING."
        ],
        "examples": [
          {
            "text": "He used to smoke, but he quit. — habit + base",
            "correctSentence": "He used to smoke, but he quit.",
            "note": "habit + base"
          },
          {
            "text": "She is used to working nights. — accustomed + gerund",
            "correctSentence": "She is used to working nights.",
            "note": "accustomed + gerund"
          },
          {
            "text": "They got used to living in the cold. — became accustomed",
            "correctSentence": "They got used to living in the cold.",
            "note": "became accustomed"
          },
          {
            "text": "The firm used to restrict these drugs. — habit",
            "correctSentence": "The firm used to restrict these drugs.",
            "note": "habit"
          },
          {
            "text": "I am not used to eating so late. — negative",
            "correctSentence": "I am not used to eating so late.",
            "note": "negative"
          }
        ],
        "revisionSummary": "used to + BASE; be/get used to + -ING. | Trap check: Look at the next word: base form = old habit, -ing = accustomed."
      },
      {
        "id": "l15-s7",
        "code": "15.8",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Would Rather",
        "legacySubtopic": "Would Rather",
        "summary": "Would rather + simple form (one subject) states a preference; for the past use would rather have + participle. With two subjects: present subjunctive (simple form), or past tense for a present unreal meaning, or past perfect for a past unreal meaning. Negative: put not before the verb, or use didn’t / hadn’t. Than joins the two options.",
        "rules": [
          "Would rather + simple form (one subject) states a preference; for the past use would rather have + participle. With two subjects: present subjunctive (simple form), or past tense for a present unreal meaning, or past perfect for a past unreal meaning. Negative: put not before the verb, or use didn’t / hadn’t. Than joins the two options."
        ],
        "tricks": [
          "Same subject: base. New subject: past (now) or past perfect (before)."
        ],
        "examTechniques": [
          "Would rather that + a present-tense verb is wrong when stating a contrary-to-fact wish."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Would rather that + a present-tense verb is wrong when stating a contrary-to-fact wish.",
          "Shortcut check: Same subject: base. New subject: past (now) or past perfect (before)."
        ],
        "examples": [
          {
            "text": "I would rather walk than wait for the bus. — base form",
            "correctSentence": "I would rather walk than wait for the bus.",
            "note": "base form"
          },
          {
            "text": "She would rather have gone earlier than today. — past",
            "correctSentence": "She would rather have gone earlier than today.",
            "note": "past"
          },
          {
            "text": "I would rather that you call me tomorrow. — subjunctive",
            "correctSentence": "I would rather that you call me tomorrow.",
            "note": "subjunctive"
          },
          {
            "text": "He would rather that his team worked in the same office. — present unreal",
            "correctSentence": "He would rather that his team worked in the same office.",
            "note": "present unreal"
          },
          {
            "text": "They would rather that she had not resigned. — past unreal",
            "correctSentence": "They would rather that she had not resigned.",
            "note": "past unreal"
          }
        ],
        "revisionSummary": "Same subject: base. New subject: past (now) or past perfect (before). | Trap check: Would rather that + a present-tense verb is wrong when stating a contrary-to-fact wish."
      },
      {
        "id": "l15-s8",
        "code": "15.9",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Would Like",
        "legacySubtopic": "Would Like",
        "summary": "Would like + to + verb is used for invitations and polite wishes. Do you like…? asks about general preference, not an invitation.",
        "rules": [
          "Would like + to + verb is used for invitations and polite wishes. Do you like…? asks about general preference, not an invitation."
        ],
        "tricks": [
          "Invitation = Would you like to…?"
        ],
        "examTechniques": [
          "Would like + -ing or would like + base form is wrong."
        ],
        "patternsKeywords": [
          "Would Like"
        ],
        "commonTraps": [
          "Would like + -ing or would like + base form is wrong.",
          "Shortcut check: Invitation = Would you like to…?"
        ],
        "examples": [
          {
            "text": "Would you like to join us for lunch? — invitation",
            "correctSentence": "Would you like to join us for lunch?",
            "note": "invitation"
          },
          {
            "text": "I would like to see the manager. — polite want",
            "correctSentence": "I would like to see the manager.",
            "note": "polite want"
          },
          {
            "text": "The president would like to be re-elected. — infinitive",
            "correctSentence": "The president would like to be re-elected.",
            "note": "infinitive"
          },
          {
            "text": "We would like to order now, please. — polite",
            "correctSentence": "We would like to order now, please.",
            "note": "polite"
          },
          {
            "text": "They would like to study abroad. — infinitive",
            "correctSentence": "They would like to study abroad.",
            "note": "infinitive"
          }
        ],
        "revisionSummary": "Invitation = Would you like to…? | Trap check: Would like + -ing or would like + base form is wrong."
      },
      {
        "id": "l15-s9",
        "code": "15.10",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Could / May / Might",
        "legacySubtopic": "Could / May / Might",
        "summary": "Could, may and might express possibility (present or future) and mean about the same. Maybe is one word meaning perhaps; may be is a verb phrase.",
        "rules": [
          "Could, may and might express possibility (present or future) and mean about the same. Maybe is one word meaning perhaps; may be is a verb phrase."
        ],
        "tricks": [
          "Could = may = might = possibly."
        ],
        "examTechniques": [
          "Maybe is an adverb; do not put it after a subject as a verb."
        ],
        "patternsKeywords": [
          "Could / May / Might"
        ],
        "commonTraps": [
          "Maybe is an adverb; do not put it after a subject as a verb.",
          "Shortcut check: Could = may = might = possibly."
        ],
        "examples": [
          {
            "text": "It might rain this afternoon. — possibility",
            "correctSentence": "It might rain this afternoon.",
            "note": "possibility"
          },
          {
            "text": "He may be at home, or he could be at the office. — two possibilities",
            "correctSentence": "He may be at home, or he could be at the office.",
            "note": "two possibilities"
          },
          {
            "text": "Maybe the delay was a mistake. — maybe = perhaps",
            "correctSentence": "Maybe the delay was a mistake.",
            "note": "maybe = perhaps"
          },
          {
            "text": "The delay may be a mistake. — may be (verb)",
            "correctSentence": "The delay may be a mistake.",
            "note": "may be (verb)"
          },
          {
            "text": "The strike might not end soon. — negative",
            "correctSentence": "The strike might not end soon.",
            "note": "negative"
          }
        ],
        "revisionSummary": "Could = may = might = possibly. | Trap check: Maybe is an adverb; do not put it after a subject as a verb."
      },
      {
        "id": "l15-s10",
        "code": "15.11",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Should",
        "legacySubtopic": "Should",
        "summary": "Should expresses advice, obligation or expectation (The check should arrive next week). Had better, ought to and be supposed to have similar meanings and are followed by the simple form.",
        "rules": [
          "Should expresses advice, obligation or expectation (The check should arrive next week). Had better, ought to and be supposed to have similar meanings and are followed by the simple form."
        ],
        "tricks": [
          "had better + base; ought + TO + base."
        ],
        "examTechniques": [
          "Had better to or ought + base is wrong."
        ],
        "patternsKeywords": [
          "Should"
        ],
        "commonTraps": [
          "Had better to or ought + base is wrong.",
          "Shortcut check: had better + base; ought + TO + base."
        ],
        "examples": [
          {
            "text": "You should see a doctor. — advice",
            "correctSentence": "You should see a doctor.",
            "note": "advice"
          },
          {
            "text": "The package should arrive on Monday. — expectation",
            "correctSentence": "The package should arrive on Monday.",
            "note": "expectation"
          },
          {
            "text": "You had better leave now. — no to",
            "correctSentence": "You had better leave now.",
            "note": "no to"
          },
          {
            "text": "She ought to apologize. — to",
            "correctSentence": "She ought to apologize.",
            "note": "to"
          },
          {
            "text": "He is supposed to submit it today. — supposed to",
            "correctSentence": "He is supposed to submit it today.",
            "note": "supposed to"
          }
        ],
        "revisionSummary": "had better + base; ought + TO + base. | Trap check: Had better to or ought + base is wrong."
      },
      {
        "id": "l15-s11",
        "code": "15.12",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Must",
        "legacySubtopic": "Must",
        "summary": "Must expresses complete obligation (no choice) and a logical conclusion (The lights are off, so he must be asleep).",
        "rules": [
          "Must expresses complete obligation (no choice) and a logical conclusion (The lights are off, so he must be asleep)."
        ],
        "tricks": [
          "Must = no choice or “I’m sure.”"
        ],
        "examTechniques": [
          "In the past, must cannot express obligation; use had to."
        ],
        "patternsKeywords": [
          "I’m sure."
        ],
        "commonTraps": [
          "In the past, must cannot express obligation; use had to.",
          "Shortcut check: Must = no choice or “I’m sure.”"
        ],
        "examples": [
          {
            "text": "One must sign the form before submitting it. — obligation",
            "correctSentence": "One must sign the form before submitting it.",
            "note": "obligation"
          },
          {
            "text": "The grass is wet, so it must be raining. — conclusion",
            "correctSentence": "The grass is wet, so it must be raining.",
            "note": "conclusion"
          },
          {
            "text": "A pharmacist must keep records. — obligation",
            "correctSentence": "A pharmacist must keep records.",
            "note": "obligation"
          },
          {
            "text": "The freezer must be kept at −20 degrees. — passive obligation",
            "correctSentence": "The freezer must be kept at −20 degrees.",
            "note": "passive obligation"
          },
          {
            "text": "She must be exhausted after the trip. — conclusion",
            "correctSentence": "She must be exhausted after the trip.",
            "note": "conclusion"
          }
        ],
        "revisionSummary": "Must = no choice or “I’m sure.” | Trap check: In the past, must cannot express obligation; use had to."
      },
      {
        "id": "l15-s12",
        "code": "15.13",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Have To",
        "legacySubtopic": "Have To",
        "summary": "Have to is a pseudo-modal meaning must. It takes -s with he, she and it. For past obligation use had to, never must.",
        "rules": [
          "Have to is a pseudo-modal meaning must. It takes -s with he, she and it. For past obligation use had to, never must."
        ],
        "tricks": [
          "Past obligation = had to."
        ],
        "examTechniques": [
          "Has to + base. Must have + participle is not obligation."
        ],
        "patternsKeywords": [
          "Have To"
        ],
        "commonTraps": [
          "Has to + base. Must have + participle is not obligation.",
          "Shortcut check: Past obligation = had to."
        ],
        "examples": [
          {
            "text": "George has to call his insurance agent today. — has to",
            "correctSentence": "George has to call his insurance agent today.",
            "note": "has to"
          },
          {
            "text": "Last year all drivers had to pass a new test. — past obligation",
            "correctSentence": "Last year all drivers had to pass a new test.",
            "note": "past obligation"
          },
          {
            "text": "Do you have to leave so early? — question",
            "correctSentence": "Do you have to leave so early?",
            "note": "question"
          },
          {
            "text": "She didn’t have to pay. — negative",
            "correctSentence": "She didn’t have to pay.",
            "note": "negative"
          },
          {
            "text": "Employees have to wear badges. — plural",
            "correctSentence": "Employees have to wear badges.",
            "note": "plural"
          }
        ],
        "revisionSummary": "Past obligation = had to. | Trap check: Has to + base. Must have + participle is not obligation."
      },
      {
        "id": "l15-s13",
        "code": "15.14",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Could / May / Might + Perfective",
        "legacySubtopic": "Could / May / Might + Perfective",
        "summary": "Could/may/might + have + past participle expresses a past possibility: something that perhaps happened.",
        "rules": [
          "Could/may/might + have + past participle expresses a past possibility: something that perhaps happened."
        ],
        "tricks": [
          "Could/may/might + HAVE + participle."
        ],
        "examTechniques": [
          "Have is never has or had here."
        ],
        "patternsKeywords": [
          "Could / May / Might + Perfective"
        ],
        "commonTraps": [
          "Have is never has or had here.",
          "Shortcut check: Could/may/might + HAVE + participle."
        ],
        "examples": [
          {
            "text": "The cause could have been bacteria. — past possibility",
            "correctSentence": "The cause could have been bacteria.",
            "note": "past possibility"
          },
          {
            "text": "John might have gone to the movies. — might have gone",
            "correctSentence": "John might have gone to the movies.",
            "note": "might have gone"
          },
          {
            "text": "It may have rained last night. — may have",
            "correctSentence": "It may have rained last night.",
            "note": "may have"
          },
          {
            "text": "The fire might not have started accidentally. — negative",
            "correctSentence": "The fire might not have started accidentally.",
            "note": "negative"
          },
          {
            "text": "She could have missed the train. — could have",
            "correctSentence": "She could have missed the train.",
            "note": "could have"
          }
        ],
        "revisionSummary": "Could/may/might + HAVE + participle. | Trap check: Have is never has or had here."
      },
      {
        "id": "l15-s14",
        "code": "15.15",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Should + Perfective",
        "legacySubtopic": "Should + Perfective",
        "summary": "Should have + participle expresses an obligation that was not fulfilled in the past. Shouldn’t have + participle means something wrong was done. Was/were supposed to is similar.",
        "rules": [
          "Should have + participle expresses an obligation that was not fulfilled in the past. Shouldn’t have + participle means something wrong was done. Was/were supposed to is similar."
        ],
        "tricks": [
          "should have = it did not happen (but needed to)."
        ],
        "examTechniques": [
          "Should have + participle is not must have + participle."
        ],
        "patternsKeywords": [
          "Should + Perfective"
        ],
        "commonTraps": [
          "Should have + participle is not must have + participle.",
          "Shortcut check: should have = it did not happen (but needed to)."
        ],
        "examples": [
          {
            "text": "John should have gone to the post office. — he did not",
            "correctSentence": "John should have gone to the post office.",
            "note": "he did not"
          },
          {
            "text": "Maria shouldn’t have called him. — she did",
            "correctSentence": "Maria shouldn’t have called him.",
            "note": "she did"
          },
          {
            "text": "The officer should have filed a report. — he did not",
            "correctSentence": "The officer should have filed a report.",
            "note": "he did not"
          },
          {
            "text": "You should have asked before taking it. — you did not ask",
            "correctSentence": "You should have asked before taking it.",
            "note": "you did not ask"
          },
          {
            "text": "They were supposed to arrive at noon. — they did not",
            "correctSentence": "They were supposed to arrive at noon.",
            "note": "they did not"
          }
        ],
        "revisionSummary": "should have = it did not happen (but needed to). | Trap check: Should have + participle is not must have + participle."
      },
      {
        "id": "l15-s15",
        "code": "15.16",
        "lessonId": "l15",
        "lessonNumber": 15,
        "title": "Must + Perfective",
        "legacySubtopic": "Must + Perfective",
        "summary": "Must have + past participle expresses a logical conclusion about the past, not obligation. The negative is must not have + participle.",
        "rules": [
          "Must have + past participle expresses a logical conclusion about the past, not obligation. The negative is must not have + participle."
        ],
        "tricks": [
          "must have = probably did."
        ],
        "examTechniques": [
          "For past obligation use had to, not must have."
        ],
        "patternsKeywords": [
          "Must + Perfective"
        ],
        "commonTraps": [
          "For past obligation use had to, not must have.",
          "Shortcut check: must have = probably did."
        ],
        "examples": [
          {
            "text": "The grass is wet; it must have rained. — probably rained",
            "correctSentence": "The grass is wet; it must have rained.",
            "note": "probably rained"
          },
          {
            "text": "Tony’s lights are out; he must have gone to sleep. — conclusion",
            "correctSentence": "Tony’s lights are out; he must have gone to sleep.",
            "note": "conclusion"
          },
          {
            "text": "She did very well; she must have studied. — she studied",
            "correctSentence": "She did very well; she must have studied.",
            "note": "she studied"
          },
          {
            "text": "Sandra failed; she must not have studied. — probably did not",
            "correctSentence": "Sandra failed; she must not have studied.",
            "note": "probably did not"
          },
          {
            "text": "The vase is broken; someone must have dropped it. — conclusion",
            "correctSentence": "The vase is broken; someone must have dropped it.",
            "note": "conclusion"
          }
        ],
        "revisionSummary": "must have = probably did. | Trap check: For past obligation use had to, not must have."
      }
    ]
  },
  {
    "id": "l16",
    "n": "16",
    "lessonNumber": 16,
    "t": "Adjectives and Adverbs",
    "pg": "pp. 134–137",
    "tp": "Adjectives, adverbs, adjectives after linking verbs",
    "overviewSummary": "Adjectives describe nouns and pronouns (What kind?) and follow linking verbs. Adverbs modify verbs, adjectives and other adverbs (How?). Many adverbs add -ly, but fast, well, hard and late are also adverbs. After linking verbs (be, become, seem, appear, feel, look, smell, sound, taste, remain, stay) use an adjective. If look, feel, smell or taste takes an object and shows an action, use an adverb.",
    "overviewTrick": "Linking verb → adjective. Action verb → adverb.",
    "overviewExamTechnique": "Ask: can I replace the verb with is or are? If yes, an adjective is needed.",
    "subLessons": [
      {
        "id": "l16-s0",
        "code": "16.1",
        "lessonId": "l16",
        "lessonNumber": 16,
        "title": "Adjectives",
        "legacySubtopic": "Adjectives",
        "summary": "Descriptive adjectives show color, size or quality. Limiting adjectives restrict a noun (numbers, possessives, demonstratives, articles, quantity words). Adjectives come before the noun or after a linking verb and do not change for plural, except this/that → these/those.",
        "rules": [
          "Descriptive adjectives show color, size or quality. Limiting adjectives restrict a noun (numbers, possessives, demonstratives, articles, quantity words). Adjectives come before the noun or after a linking verb and do not change for plural, except this/that → these/those."
        ],
        "tricks": [
          "Adjective = What kind?"
        ],
        "examTechniques": [
          "An -ly form before a noun is usually wrong."
        ],
        "patternsKeywords": [
          "Adjectives"
        ],
        "commonTraps": [
          "An -ly form before a noun is usually wrong.",
          "Shortcut check: Adjective = What kind?"
        ],
        "examples": [
          {
            "text": "The violent storm damaged several old bridges. — descriptive + limiting",
            "correctSentence": "The violent storm damaged several old bridges.",
            "note": "descriptive + limiting"
          },
          {
            "text": "These results are more reliable than those. — plural demonstratives",
            "correctSentence": "These results are more reliable than those.",
            "note": "plural demonstratives"
          },
          {
            "text": "The soup tastes delicious. — adjective after a linking verb",
            "correctSentence": "The soup tastes delicious.",
            "note": "adjective after a linking verb"
          },
          {
            "text": "A young engineer solved the problem. — article + adjective",
            "correctSentence": "A young engineer solved the problem.",
            "note": "article + adjective"
          },
          {
            "text": "She gave a brief but convincing speech. — two adjectives",
            "correctSentence": "She gave a brief but convincing speech.",
            "note": "two adjectives"
          }
        ],
        "revisionSummary": "Adjective = What kind? | Trap check: An -ly form before a noun is usually wrong."
      },
      {
        "id": "l16-s1",
        "code": "16.2",
        "lessonId": "l16",
        "lessonNumber": 16,
        "title": "Adverbs",
        "legacySubtopic": "Adverbs",
        "summary": "Adverbs modify verbs, adjectives and other adverbs. Many come from adjectives + -ly; well is the adverb of good; fast and hard are adverbs too. An adverb answers How?",
        "rules": [
          "Adverbs modify verbs, adjectives and other adverbs. Many come from adjectives + -ly; well is the adverb of good; fast and hard are adverbs too. An adverb answers How?"
        ],
        "tricks": [
          "How? → adverb."
        ],
        "examTechniques": [
          "Good/well and bad/badly are the classic traps."
        ],
        "patternsKeywords": [
          "Adverbs"
        ],
        "commonTraps": [
          "Good/well and bad/badly are the classic traps.",
          "Shortcut check: How? → adverb."
        ],
        "examples": [
          {
            "text": "He plays the violin remarkably well. — adverb modifies adverb",
            "correctSentence": "He plays the violin remarkably well.",
            "note": "adverb modifies adverb"
          },
          {
            "text": "The engineers worked quickly and carefully. — two adverbs",
            "correctSentence": "The engineers worked quickly and carefully.",
            "note": "two adverbs"
          },
          {
            "text": "She reviewed her notes thoroughly. — manner",
            "correctSentence": "She reviewed her notes thoroughly.",
            "note": "manner"
          },
          {
            "text": "The test was unusually difficult. — adverb modifies adjective",
            "correctSentence": "The test was unusually difficult.",
            "note": "adverb modifies adjective"
          },
          {
            "text": "The engine runs smoothly, and the driver drives fast. — fast is also an adverb",
            "correctSentence": "The engine runs smoothly, and the driver drives fast.",
            "note": "fast is also an adverb"
          }
        ],
        "revisionSummary": "How? → adverb. | Trap check: Good/well and bad/badly are the classic traps."
      },
      {
        "id": "l16-s2",
        "code": "16.3",
        "lessonId": "l16",
        "lessonNumber": 16,
        "title": "Adjectives with Linking Verbs",
        "legacySubtopic": "Adjectives with Linking Verbs",
        "summary": "Linking verbs connect the subject to an adjective: be, appear, become, feel, look, remain, seem, smell, sound, stay, taste. Be, become and remain can also take a noun phrase. Look, feel, smell and taste can be action verbs with an object, and then they take an adverb.",
        "rules": [
          "Linking verbs connect the subject to an adjective: be, appear, become, feel, look, remain, seem, smell, sound, stay, taste. Be, become and remain can also take a noun phrase. Look, feel, smell and taste can be action verbs with an object, and then they take an adverb."
        ],
        "tricks": [
          "The is/are test."
        ],
        "examTechniques": [
          "“Feels badly” is wrong unless the person is touching something."
        ],
        "patternsKeywords": [
          "Feels badly",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "“Feels badly” is wrong unless the person is touching something.",
          "Shortcut check: The is/are test."
        ],
        "examples": [
          {
            "text": "The flowers smell sweet. — adjective",
            "correctSentence": "The flowers smell sweet.",
            "note": "adjective"
          },
          {
            "text": "The chef tasted the sauce cautiously. — action verb: adverb",
            "correctSentence": "The chef tasted the sauce cautiously.",
            "note": "action verb: adverb"
          },
          {
            "text": "Your plan sounds reasonable. — adjective",
            "correctSentence": "Your plan sounds reasonable.",
            "note": "adjective"
          },
          {
            "text": "The doctor felt the wrist carefully. — action with an object",
            "correctSentence": "The doctor felt the wrist carefully.",
            "note": "action with an object"
          },
          {
            "text": "They remained calm despite the storm. — adjective",
            "correctSentence": "They remained calm despite the storm.",
            "note": "adjective"
          }
        ],
        "revisionSummary": "The is/are test. | Trap check: “Feels badly” is wrong unless the person is touching something."
      }
    ]
  },
  {
    "id": "l17",
    "n": "17",
    "lessonNumber": 17,
    "t": "Comparisons",
    "pg": "pp. 138–149",
    "tp": "Equal and unequal comparisons, illogical comparisons, irregular forms, multiples, double comparatives, no sooner, superlatives",
    "overviewSummary": "Comparisons show degree. Compare like with like. Equal: as…as. Unequal: adjective + -er or more/less + adjective/adverb + than. Double comparative: the + comparative…the + comparative. Superlative for three or more items; comparative for two.",
    "overviewTrick": "Two items = comparative. Three or more = superlative.",
    "overviewExamTechnique": "Check what is being compared; look for that of / those of.",
    "subLessons": [
      {
        "id": "l17-s0",
        "code": "17.1",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Equal Comparisons",
        "legacySubtopic": "Equal Comparisons",
        "summary": "Equal comparisons use as + adjective/adverb + as, or the same + noun + as. Different takes from, never than in formal TOEFL English. A subject pronoun follows as. In negatives so may replace the first as.",
        "rules": [
          "Equal comparisons use as + adjective/adverb + as, or the same + noun + as. Different takes from, never than in formal TOEFL English. A subject pronoun follows as. In negatives so may replace the first as."
        ],
        "tricks": [
          "as…as, the same…as, different from."
        ],
        "examTechniques": [
          "Different than is marked wrong in standard TOEFL Written Expression."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "Different than is marked wrong in standard TOEFL Written Expression.",
          "Shortcut check: as…as, the same…as, different from."
        ],
        "examples": [
          {
            "text": "The new model is as reliable as the old one. — as…as",
            "correctSentence": "The new model is as reliable as the old one.",
            "note": "as…as"
          },
          {
            "text": "Peter is as tall as I. — subject pronoun",
            "correctSentence": "Peter is as tall as I.",
            "note": "subject pronoun"
          },
          {
            "text": "Her address is the same as mine. — the same as",
            "correctSentence": "Her address is the same as mine.",
            "note": "the same as"
          },
          {
            "text": "Our climate is different from Canada’s. — different from",
            "correctSentence": "Our climate is different from Canada’s.",
            "note": "different from"
          },
          {
            "text": "His job is not so difficult as mine. — so in a negative equal comparison",
            "correctSentence": "His job is not so difficult as mine.",
            "note": "so in a negative equal comparison"
          }
        ],
        "revisionSummary": "as…as, the same…as, different from. | Trap check: Different than is marked wrong in standard TOEFL Written Expression."
      },
      {
        "id": "l17-s1",
        "code": "17.2",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Unequal Comparisons",
        "legacySubtopic": "Unequal Comparisons",
        "summary": "Unequal comparisons use -er or more/less + than. -er and more never appear together. Much and far intensify. Fewer goes with count nouns, less with non-count nouns. A subject pronoun follows than.",
        "rules": [
          "Unequal comparisons use -er or more/less + than. -er and more never appear together. Much and far intensify. Fewer goes with count nouns, less with non-count nouns. A subject pronoun follows than."
        ],
        "tricks": [
          "-er = more. Never both."
        ],
        "examTechniques": [
          "More prettier, more faster, more better are planted errors."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count",
          "Subject + Finite Verb"
        ],
        "commonTraps": [
          "More prettier, more faster, more better are planted errors.",
          "Shortcut check: -er = more. Never both."
        ],
        "examples": [
          {
            "text": "He speaks Spanish more fluently than I. — adverb",
            "correctSentence": "He speaks Spanish more fluently than I.",
            "note": "adverb"
          },
          {
            "text": "February has fewer days than March. — count noun",
            "correctSentence": "February has fewer days than March.",
            "note": "count noun"
          },
          {
            "text": "Their job allows them less freedom than ours. — non-count noun",
            "correctSentence": "Their job allows them less freedom than ours.",
            "note": "non-count noun"
          },
          {
            "text": "Harry’s watch is far more expensive than mine. — far",
            "correctSentence": "Harry’s watch is far more expensive than mine.",
            "note": "far"
          },
          {
            "text": "Today is hotter than yesterday. — -er",
            "correctSentence": "Today is hotter than yesterday.",
            "note": "-er"
          }
        ],
        "revisionSummary": "-er = more. Never both. | Trap check: More prettier, more faster, more better are planted errors."
      },
      {
        "id": "l17-s2",
        "code": "17.3",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Illogical Comparisons",
        "legacySubtopic": "Illogical Comparisons",
        "summary": "An illogical comparison compares unlike things. Fix it with a possessive (Jane’s), that of (singular) or those of/in (plural).",
        "rules": [
          "An illogical comparison compares unlike things. Fix it with a possessive (Jane’s), that of (singular) or those of/in (plural)."
        ],
        "tricks": [
          "Same kind with same kind."
        ],
        "examTechniques": [
          "Ask: what exactly is being compared with what?"
        ],
        "patternsKeywords": [
          "Illogical Comparisons"
        ],
        "commonTraps": [
          "Ask: what exactly is being compared with what?",
          "Shortcut check: Same kind with same kind."
        ],
        "examples": [
          {
            "text": "The salary of a professor is higher than that of a secretary. — that of",
            "correctSentence": "The salary of a professor is higher than that of a secretary.",
            "note": "that of"
          },
          {
            "text": "Classes in the university are harder than those in the college. — those in",
            "correctSentence": "Classes in the university are harder than those in the college.",
            "note": "those in"
          },
          {
            "text": "His drawings are as perfect as his instructor’s. — possessive",
            "correctSentence": "His drawings are as perfect as his instructor’s.",
            "note": "possessive"
          },
          {
            "text": "The climate of Florida is milder than that of Maine. — that of",
            "correctSentence": "The climate of Florida is milder than that of Maine.",
            "note": "that of"
          },
          {
            "text": "The prices at this store are lower than those at the mall. — those at",
            "correctSentence": "The prices at this store are lower than those at the mall.",
            "note": "those at"
          }
        ],
        "revisionSummary": "Same kind with same kind. | Trap check: Ask: what exactly is being compared with what?"
      },
      {
        "id": "l17-s3",
        "code": "17.4",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Irregular Comparatives and Superlatives",
        "legacySubtopic": "Irregular Comparatives and Superlatives",
        "summary": "Irregular forms: good/well → better → best; bad/badly → worse → worst; far → farther/further → farthest/furthest; little → less → least; much/many → more → most.",
        "rules": [
          "Irregular forms: good/well → better → best; bad/badly → worse → worst; far → farther/further → farthest/furthest; little → less → least; much/many → more → most."
        ],
        "tricks": [
          "Memorize the irregular table."
        ],
        "examTechniques": [
          "More better and most best are errors."
        ],
        "patternsKeywords": [
          "Irregular Comparatives and Superlatives"
        ],
        "commonTraps": [
          "More better and most best are errors.",
          "Shortcut check: Memorize the irregular table."
        ],
        "examples": [
          {
            "text": "She feels better today than she did last week. — better",
            "correctSentence": "She feels better today than she did last week.",
            "note": "better"
          },
          {
            "text": "The university is farther away than the mall. — farther",
            "correctSentence": "The university is farther away than the mall.",
            "note": "farther"
          },
          {
            "text": "He acts worse now than ever. — worse",
            "correctSentence": "He acts worse now than ever.",
            "note": "worse"
          },
          {
            "text": "This is the least expensive of all. — least",
            "correctSentence": "This is the least expensive of all.",
            "note": "least"
          },
          {
            "text": "That was the worst storm of the decade. — worst",
            "correctSentence": "That was the worst storm of the decade.",
            "note": "worst"
          }
        ],
        "revisionSummary": "Memorize the irregular table. | Trap check: More better and most best are errors."
      },
      {
        "id": "l17-s4",
        "code": "17.5",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Multiple Number Comparatives",
        "legacySubtopic": "Multiple Number Comparatives",
        "summary": "Multiples: half/twice/three times + as + much/many/adjective + as. “Twice more than” is incorrect.",
        "rules": [
          "Multiples: half/twice/three times + as + much/many/adjective + as. “Twice more than” is incorrect."
        ],
        "tricks": [
          "twice AS MUCH AS."
        ],
        "examTechniques": [
          "Check that both as’s are present."
        ],
        "patternsKeywords": [
          "Twice more than"
        ],
        "commonTraps": [
          "Check that both as’s are present.",
          "Shortcut check: twice AS MUCH AS."
        ],
        "examples": [
          {
            "text": "This printer costs twice as much as the other. — twice as much as",
            "correctSentence": "This printer costs twice as much as the other.",
            "note": "twice as much as"
          },
          {
            "text": "Fred ate three times as many oysters as Barney. — as many",
            "correctSentence": "Fred ate three times as many oysters as Barney.",
            "note": "as many"
          },
          {
            "text": "She has half as many records as before. — half as many",
            "correctSentence": "She has half as many records as before.",
            "note": "half as many"
          },
          {
            "text": "The new tower is twice as high as the old one. — twice as high as",
            "correctSentence": "The new tower is twice as high as the old one.",
            "note": "twice as high as"
          },
          {
            "text": "They produce four times as much steel as we do. — as much",
            "correctSentence": "They produce four times as much steel as we do.",
            "note": "as much"
          }
        ],
        "revisionSummary": "twice AS MUCH AS. | Trap check: Check that both as’s are present."
      },
      {
        "id": "l17-s5",
        "code": "17.6",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Double Comparatives",
        "legacySubtopic": "Double Comparatives",
        "summary": "Double comparatives: the + comparative + clause, the + comparative + clause. The second clause must also begin with the + comparative.",
        "rules": [
          "Double comparatives: the + comparative + clause, the + comparative + clause. The second clause must also begin with the + comparative."
        ],
        "tricks": [
          "The more… the more…"
        ],
        "examTechniques": [
          "Missing the in the second clause is the error."
        ],
        "patternsKeywords": [
          "Double Comparatives"
        ],
        "commonTraps": [
          "Missing the in the second clause is the error.",
          "Shortcut check: The more… the more…"
        ],
        "examples": [
          {
            "text": "The hotter it is, the more miserable I feel. — the…the",
            "correctSentence": "The hotter it is, the more miserable I feel.",
            "note": "the…the"
          },
          {
            "text": "The more he rowed, the farther he got. — the more…the",
            "correctSentence": "The more he rowed, the farther he got.",
            "note": "the more…the"
          },
          {
            "text": "The sooner you leave, the earlier you will arrive. — the…the",
            "correctSentence": "The sooner you leave, the earlier you will arrive.",
            "note": "the…the"
          },
          {
            "text": "The higher we flew, the worse she felt. — the…the",
            "correctSentence": "The higher we flew, the worse she felt.",
            "note": "the…the"
          },
          {
            "text": "The more you study, the smarter you become. — the more…the",
            "correctSentence": "The more you study, the smarter you become.",
            "note": "the more…the"
          }
        ],
        "revisionSummary": "The more… the more… | Trap check: Missing the in the second clause is the error."
      },
      {
        "id": "l17-s6",
        "code": "17.7",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "No Sooner",
        "legacySubtopic": "No Sooner",
        "summary": "No sooner is followed by an inverted auxiliary + subject + verb, then than + clause. No longer means not anymore; never write not longer.",
        "rules": [
          "No sooner is followed by an inverted auxiliary + subject + verb, then than + clause. No longer means not anymore; never write not longer."
        ],
        "tricks": [
          "No sooner HAD…THAN."
        ],
        "examTechniques": [
          "Look for when or then after no sooner: wrong."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb",
          "No sooner + aux + S + V + than"
        ],
        "commonTraps": [
          "Look for when or then after no sooner: wrong.",
          "Shortcut check: No sooner HAD…THAN."
        ],
        "examples": [
          {
            "text": "No sooner had we arrived than it began to rain. — inversion + than",
            "correctSentence": "No sooner had we arrived than it began to rain.",
            "note": "inversion + than"
          },
          {
            "text": "No sooner will he arrive than he will want to leave. — will",
            "correctSentence": "No sooner will he arrive than he will want to leave.",
            "note": "will"
          },
          {
            "text": "No sooner had she entered than she sensed someone. — had",
            "correctSentence": "No sooner had she entered than she sensed someone.",
            "note": "had"
          },
          {
            "text": "He no longer works here. — no longer",
            "correctSentence": "He no longer works here.",
            "note": "no longer"
          },
          {
            "text": "She may no longer use the library. — no longer",
            "correctSentence": "She may no longer use the library.",
            "note": "no longer"
          }
        ],
        "revisionSummary": "No sooner HAD…THAN. | Trap check: Look for when or then after no sooner: wrong."
      },
      {
        "id": "l17-s7",
        "code": "17.8",
        "lessonId": "l17",
        "lessonNumber": 17,
        "title": "Positives, Comparatives and Superlatives",
        "legacySubtopic": "Positives, Comparatives and Superlatives",
        "summary": "Use the comparative for two items (the smarter of the two), the superlative for three or more (the + -est/most; in + singular noun, of + plural noun). After one of the + superlative, the noun is plural and the verb is singular. Adverbs use more/most and less/least.",
        "rules": [
          "Use the comparative for two items (the smarter of the two), the superlative for three or more (the + -est/most; in + singular noun, of + plural noun). After one of the + superlative, the noun is plural and the verb is singular. Adverbs use more/most and less/least."
        ],
        "tricks": [
          "Two = er. Three+ = est/most."
        ],
        "examTechniques": [
          "One of the biggest producer is a typical error."
        ],
        "patternsKeywords": [
          "Positives, Comparatives and Superlatives"
        ],
        "commonTraps": [
          "One of the biggest producer is a typical error.",
          "Shortcut check: Two = er. Three+ = est/most."
        ],
        "examples": [
          {
            "text": "Harvey is the smarter of the two boys. — two items",
            "correctSentence": "Harvey is the smarter of the two boys.",
            "note": "two items"
          },
          {
            "text": "Deana is the shortest of the three sisters. — three items",
            "correctSentence": "Deana is the shortest of the three sisters.",
            "note": "three items"
          },
          {
            "text": "Kuwait is one of the biggest oil producers. — plural noun",
            "correctSentence": "Kuwait is one of the biggest oil producers.",
            "note": "plural noun"
          },
          {
            "text": "Sal drove more cautiously than Bob. — adverb comparative",
            "correctSentence": "Sal drove more cautiously than Bob.",
            "note": "adverb comparative"
          },
          {
            "text": "That child behaves the most carelessly of all. — adverb superlative",
            "correctSentence": "That child behaves the most carelessly of all.",
            "note": "adverb superlative"
          }
        ],
        "revisionSummary": "Two = er. Three+ = est/most. | Trap check: One of the biggest producer is a typical error."
      }
    ]
  },
  {
    "id": "l18",
    "n": "18",
    "lessonNumber": 18,
    "t": "Nouns Functioning as Adjectives",
    "pg": "pp. 150–151",
    "tp": "Singular noun adjectives and hyphenated number-noun combinations",
    "overviewSummary": "Nouns can act as adjectives before other nouns (a wool coat, a history teacher). The noun used as an adjective is always singular, even when the noun after it is plural. Number-noun combinations are hyphenated and singular: a ten-page report.",
    "overviewTrick": "Number-noun = hyphen + singular.",
    "overviewExamTechnique": "Ten-pages or ten pages report is a planted error.",
    "subLessons": [
      {
        "id": "l18-s0",
        "code": "18.1",
        "lessonId": "l18",
        "lessonNumber": 18,
        "title": "Hyphenated Number-Noun Modifiers",
        "legacySubtopic": "Hyphenated Number-Noun Modifiers",
        "summary": "Nouns can act as adjectives before other nouns (a wool coat, a history teacher). The noun used as an adjective is always singular, even when the noun after it is plural. Number-noun combinations are hyphenated and singular: a ten-page report.",
        "rules": [
          "Nouns can act as adjectives before other nouns (a wool coat, a history teacher). The noun used as an adjective is always singular, even when the noun after it is plural. Number-noun combinations are hyphenated and singular: a ten-page report."
        ],
        "tricks": [
          "Number-noun = hyphen + singular."
        ],
        "examTechniques": [
          "Ten-pages or ten pages report is a planted error."
        ],
        "patternsKeywords": [
          "Hyphenated Number-Noun Modifiers"
        ],
        "commonTraps": [
          "Ten-pages or ten pages report is a planted error.",
          "Shortcut check: Number-noun = hyphen + singular."
        ],
        "examples": [
          {
            "text": "They took a five-week tour. — five weeks → five-week",
            "correctSentence": "They took a five-week tour.",
            "note": "five weeks → five-week"
          },
          {
            "text": "He has a two-year subscription. — singular",
            "correctSentence": "He has a two-year subscription.",
            "note": "singular"
          },
          {
            "text": "She wrote a ten-page report. — singular",
            "correctSentence": "She wrote a ten-page report.",
            "note": "singular"
          },
          {
            "text": "These are twenty-dollar shoes. — singular",
            "correctSentence": "These are twenty-dollar shoes.",
            "note": "singular"
          },
          {
            "text": "The shop sells five-gallon buckets. — singular",
            "correctSentence": "The shop sells five-gallon buckets.",
            "note": "singular"
          }
        ],
        "revisionSummary": "Number-noun = hyphen + singular. | Trap check: Ten-pages or ten pages report is a planted error."
      },
      {
        "id": "l18-s1",
        "code": "18.2",
        "lessonId": "l18",
        "lessonNumber": 18,
        "title": "Singular Noun Modifiers",
        "legacySubtopic": "Singular Noun Modifiers",
        "summary": "Nouns can act as adjectives before other nouns (a wool coat, a history teacher). The noun used as an adjective is always singular, even when the noun after it is plural. Number-noun combinations are hyphenated and singular: a ten-page report.",
        "rules": [
          "Nouns can act as adjectives before other nouns (a wool coat, a history teacher). The noun used as an adjective is always singular, even when the noun after it is plural. Number-noun combinations are hyphenated and singular: a ten-page report."
        ],
        "tricks": [
          "Number-noun = hyphen + singular."
        ],
        "examTechniques": [
          "Ten-pages or ten pages report is a planted error."
        ],
        "patternsKeywords": [
          "Singular Noun Modifiers"
        ],
        "commonTraps": [
          "Ten-pages or ten pages report is a planted error.",
          "Shortcut check: Number-noun = hyphen + singular."
        ],
        "examples": [
          {
            "text": "They took a five-week tour. — five weeks → five-week",
            "correctSentence": "They took a five-week tour.",
            "note": "five weeks → five-week"
          },
          {
            "text": "He has a two-year subscription. — singular",
            "correctSentence": "He has a two-year subscription.",
            "note": "singular"
          },
          {
            "text": "She wrote a ten-page report. — singular",
            "correctSentence": "She wrote a ten-page report.",
            "note": "singular"
          },
          {
            "text": "These are twenty-dollar shoes. — singular",
            "correctSentence": "These are twenty-dollar shoes.",
            "note": "singular"
          },
          {
            "text": "The shop sells five-gallon buckets. — singular",
            "correctSentence": "The shop sells five-gallon buckets.",
            "note": "singular"
          }
        ],
        "revisionSummary": "Number-noun = hyphen + singular. | Trap check: Ten-pages or ten pages report is a planted error."
      }
    ]
  },
  {
    "id": "l19",
    "n": "19",
    "lessonNumber": 19,
    "t": "Enough with Adjectives, Adverbs and Nouns",
    "pg": "pp. 152–153",
    "tp": "Position of enough",
    "overviewSummary": "Enough follows an adjective or adverb (strong enough, well enough) and comes before a noun (enough money). The noun may be omitted if the meaning is clear (Do you have enough?).",
    "overviewTrick": "Adjective/adverb + enough. Enough + noun.",
    "overviewExamTechnique": "Enough before an adjective is wrong.",
    "subLessons": [
      {
        "id": "l19-s0",
        "code": "19.1",
        "lessonId": "l19",
        "lessonNumber": 19,
        "title": "Enough + Noun / Pronoun",
        "legacySubtopic": "Enough + Noun / Pronoun",
        "summary": "Enough follows an adjective or adverb (strong enough, well enough) and comes before a noun (enough money). The noun may be omitted if the meaning is clear (Do you have enough?).",
        "rules": [
          "Enough follows an adjective or adverb (strong enough, well enough) and comes before a noun (enough money). The noun may be omitted if the meaning is clear (Do you have enough?)."
        ],
        "tricks": [
          "Adjective/adverb + enough. Enough + noun."
        ],
        "examTechniques": [
          "Enough before an adjective is wrong."
        ],
        "patternsKeywords": [
          "adj/adv + enough",
          "enough + noun"
        ],
        "commonTraps": [
          "Enough before an adjective is wrong.",
          "Shortcut check: Adjective/adverb + enough. Enough + noun."
        ],
        "examples": [
          {
            "text": "The soup is hot enough to serve. — after an adjective",
            "correctSentence": "The soup is hot enough to serve.",
            "note": "after an adjective"
          },
          {
            "text": "She speaks well enough to interpret. — after an adverb",
            "correctSentence": "She speaks well enough to interpret.",
            "note": "after an adverb"
          },
          {
            "text": "We have enough chairs for everyone. — before a noun",
            "correctSentence": "We have enough chairs for everyone.",
            "note": "before a noun"
          },
          {
            "text": "I forgot my money; do you have enough? — noun omitted",
            "correctSentence": "I forgot my money; do you have enough?",
            "note": "noun omitted"
          },
          {
            "text": "He did not run fast enough to qualify. — after an adverb",
            "correctSentence": "He did not run fast enough to qualify.",
            "note": "after an adverb"
          }
        ],
        "revisionSummary": "Adjective/adverb + enough. Enough + noun. | Trap check: Enough before an adjective is wrong."
      },
      {
        "id": "l19-s1",
        "code": "19.2",
        "lessonId": "l19",
        "lessonNumber": 19,
        "title": "Adjective / Adverb + Enough",
        "legacySubtopic": "Adjective / Adverb + Enough",
        "summary": "Enough follows an adjective or adverb (strong enough, well enough) and comes before a noun (enough money). The noun may be omitted if the meaning is clear (Do you have enough?).",
        "rules": [
          "Enough follows an adjective or adverb (strong enough, well enough) and comes before a noun (enough money). The noun may be omitted if the meaning is clear (Do you have enough?)."
        ],
        "tricks": [
          "Adjective/adverb + enough. Enough + noun."
        ],
        "examTechniques": [
          "Enough before an adjective is wrong."
        ],
        "patternsKeywords": [
          "adj/adv + enough",
          "enough + noun"
        ],
        "commonTraps": [
          "Enough before an adjective is wrong.",
          "Shortcut check: Adjective/adverb + enough. Enough + noun."
        ],
        "examples": [
          {
            "text": "The soup is hot enough to serve. — after an adjective",
            "correctSentence": "The soup is hot enough to serve.",
            "note": "after an adjective"
          },
          {
            "text": "She speaks well enough to interpret. — after an adverb",
            "correctSentence": "She speaks well enough to interpret.",
            "note": "after an adverb"
          },
          {
            "text": "We have enough chairs for everyone. — before a noun",
            "correctSentence": "We have enough chairs for everyone.",
            "note": "before a noun"
          },
          {
            "text": "I forgot my money; do you have enough? — noun omitted",
            "correctSentence": "I forgot my money; do you have enough?",
            "note": "noun omitted"
          },
          {
            "text": "He did not run fast enough to qualify. — after an adverb",
            "correctSentence": "He did not run fast enough to qualify.",
            "note": "after an adverb"
          }
        ],
        "revisionSummary": "Adjective/adverb + enough. Enough + noun. | Trap check: Enough before an adjective is wrong."
      }
    ]
  },
  {
    "id": "l20",
    "n": "20",
    "lessonNumber": 20,
    "t": "Cause Connectors",
    "pg": "pp. 153–159",
    "tp": "Because / because of, so that, so…that, such…that",
    "overviewSummary": "Cause connectors show reason, purpose and result. Because + clause; because of / due to + noun phrase; so that + clause (purpose); so + adjective/adverb + that; such + (a/an) + adjective + noun + that.",
    "overviewTrick": "because → clause, because of → noun.",
    "overviewExamTechnique": "Check what follows the connector: a clause or a noun phrase.",
    "subLessons": [
      {
        "id": "l20-s0",
        "code": "20.1",
        "lessonId": "l20",
        "lessonNumber": 20,
        "title": "Because / Because Of",
        "legacySubtopic": "Because / Because Of",
        "summary": "Because is always followed by a clause with a subject and a verb. Because of (or due to) is followed only by a noun phrase.",
        "rules": [
          "Because is always followed by a clause with a subject and a verb. Because of (or due to) is followed only by a noun phrase."
        ],
        "tricks": [
          "because + S + V; because of + noun."
        ],
        "examTechniques": [
          "Because of + subject + verb is wrong."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb",
          "because + clause (S+V)",
          "because of + noun phrase"
        ],
        "commonTraps": [
          "Because of + subject + verb is wrong.",
          "Shortcut check: because + S + V; because of + noun."
        ],
        "examples": [
          {
            "text": "We stayed home because it was raining. — clause",
            "correctSentence": "We stayed home because it was raining.",
            "note": "clause"
          },
          {
            "text": "We stayed home because of the rain. — noun phrase",
            "correctSentence": "We stayed home because of the rain.",
            "note": "noun phrase"
          },
          {
            "text": "The students arrived late because there was a traffic jam. — there + verb",
            "correctSentence": "The students arrived late because there was a traffic jam.",
            "note": "there + verb"
          },
          {
            "text": "Because of the oil shortage, we drive less. — at the beginning",
            "correctSentence": "Because of the oil shortage, we drive less.",
            "note": "at the beginning"
          },
          {
            "text": "Production stopped due to a power failure. — due to + noun",
            "correctSentence": "Production stopped due to a power failure.",
            "note": "due to + noun"
          }
        ],
        "revisionSummary": "because + S + V; because of + noun. | Trap check: Because of + subject + verb is wrong."
      },
      {
        "id": "l20-s1",
        "code": "20.2",
        "lessonId": "l20",
        "lessonNumber": 20,
        "title": "Purpose and Result (So That)",
        "legacySubtopic": "Purpose and Result (So That)",
        "summary": "So that introduces a purpose clause with its own subject and verb. The result is future in relation to the first clause, so could/would follow past verbs and can/will follow present ones. That should not be dropped in formal writing.",
        "rules": [
          "So that introduces a purpose clause with its own subject and verb. The result is future in relation to the first clause, so could/would follow past verbs and can/will follow present ones. That should not be dropped in formal writing."
        ],
        "tricks": [
          "so that + S + V."
        ],
        "examTechniques": [
          "Match the modal to the tense of the first clause."
        ],
        "patternsKeywords": [
          "Subject + Finite Verb",
          "so that + S + modal + V"
        ],
        "commonTraps": [
          "Match the modal to the tense of the first clause.",
          "Shortcut check: so that + S + V."
        ],
        "examples": [
          {
            "text": "He studied hard so that he could pass. — past → could",
            "correctSentence": "He studied hard so that he could pass.",
            "note": "past → could"
          },
          {
            "text": "She mailed it early so that it will arrive on time. — present → will",
            "correctSentence": "She mailed it early so that it will arrive on time.",
            "note": "present → will"
          },
          {
            "text": "I am learning German so that I can work in Berlin. — present → can",
            "correctSentence": "I am learning German so that I can work in Berlin.",
            "note": "present → can"
          },
          {
            "text": "They left early so that they would avoid traffic. — past → would",
            "correctSentence": "They left early so that they would avoid traffic.",
            "note": "past → would"
          },
          {
            "text": "Let me know so that I can plan. — present → can",
            "correctSentence": "Let me know so that I can plan.",
            "note": "present → can"
          }
        ],
        "revisionSummary": "so that + S + V. | Trap check: Match the modal to the tense of the first clause."
      },
      {
        "id": "l20-s2",
        "code": "20.3",
        "lessonId": "l20",
        "lessonNumber": 20,
        "title": "Cause and Effect (So, Such)",
        "legacySubtopic": "Cause and Effect (So, Such)",
        "summary": "So + adjective/adverb + that; so many/few + plural count noun + that; so much/little + non-count noun + that. Such + a/an + adjective + singular noun + that; such + adjective + plural or non-count noun + that. So cannot be followed by a noun alone.",
        "rules": [
          "So + adjective/adverb + that; so many/few + plural count noun + that; so much/little + non-count noun + that. Such + a/an + adjective + singular noun + that; such + adjective + plural or non-count noun + that. So cannot be followed by a noun alone."
        ],
        "tricks": [
          "so + adjective; such + noun."
        ],
        "examTechniques": [
          "Such cannot precede an adjective with no noun, and so cannot precede a noun alone."
        ],
        "patternsKeywords": [
          "many / few / fewer + plural count",
          "much / little / less + non-count",
          "so + adj/adv + that",
          "such + (a/an) + adj + noun + that"
        ],
        "commonTraps": [
          "Such cannot precede an adjective with no noun, and so cannot precede a noun alone.",
          "Shortcut check: so + adjective; such + noun."
        ],
        "examples": [
          {
            "text": "The soprano sang so well that she was applauded. — so + adverb",
            "correctSentence": "The soprano sang so well that she was applauded.",
            "note": "so + adverb"
          },
          {
            "text": "They had so many children that they formed a team. — so many",
            "correctSentence": "They had so many children that they formed a team.",
            "note": "so many"
          },
          {
            "text": "He invested so much money that he cannot withdraw. — so much",
            "correctSentence": "He invested so much money that he cannot withdraw.",
            "note": "so much"
          },
          {
            "text": "It was such a hot day that we stayed in. — such a",
            "correctSentence": "It was such a hot day that we stayed in.",
            "note": "such a"
          },
          {
            "text": "She has such exceptional skills that everyone is jealous. — such + plural",
            "correctSentence": "She has such exceptional skills that everyone is jealous.",
            "note": "such + plural"
          }
        ],
        "revisionSummary": "so + adjective; such + noun. | Trap check: Such cannot precede an adjective with no noun, and so cannot precede a noun alone."
      }
    ]
  }
];
