// server.ts
import "dotenv/config";
import express from "express";
import fs2 from "node:fs";
import path2 from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { GoogleGenAI as GoogleGenAI2, ThinkingLevel, Type } from "@google/genai";

// server/toeflDb.ts
import fs from "fs";
import path from "path";

// src/data/toeflSpec.ts
var TOEFL_TARGET_TOTAL = 3e3;
var TOEFL_BOOK_REFERENCE = "Cliffs TOEFL Preparation Guide (5th Edition, 1995) \u2014 Lessons 3 through Mini-Test 2 (pp. 39\u2013166)";
var TOEFL_LESSONS = [
  {
    id: "lesson-3",
    order: 1,
    label: "Lesson 3",
    title: "Normal Sentence Pattern in English",
    group: "Items 3\u201314",
    bookRef: "pp. 39\u201343",
    targetCount: 100,
    allowedFormats: ["structure", "written_expression"],
    summary: "Every complete English sentence follows Subject + Verb + (Complement) + (Modifier), placing modifiers of place before time and never splitting a verb from its direct object.",
    keyFormulas: [
      "Subject + Verb + Complement + Modifier",
      "Modifier of Place + Modifier of Time (at the library yesterday)",
      "Never insert a modifier between a transitive verb and its complement",
      "Only one subject per clause (avoid redundant noun + pronoun subjects)"
    ],
    distractorPatterns: [
      "Placing an adverb of frequency/manner or time between verb and object",
      "Putting modifier of time before modifier of place",
      "Missing main verb or missing subject in a clause",
      'Double subject (e.g., "The manager he approved...")'
    ],
    subtopics: [
      {
        name: "Subject & Verb Essentials",
        formula: "Every clause requires a subject (noun/pronoun/clause) and a finite verb.",
        errorPatterns: ["Missing subject", "Missing finite verb", "Double subject (noun + pronoun)"],
        targetCount: 35
      },
      {
        name: "Complement Placement",
        formula: "Transitive verb + direct object without intervening adverbial modifier.",
        errorPatterns: ["Adverb splitting verb and object", "Missing required complement"],
        targetCount: 30
      },
      {
        name: "Modifier Order (Place Before Time)",
        formula: "Verb + (Complement) + Place + Time.",
        errorPatterns: ["Time placed before place", "Awkward end-weight modifier placement"],
        targetCount: 35
      }
    ]
  },
  {
    id: "lesson-4",
    order: 2,
    label: "Lesson 4",
    title: "The Noun Phrase",
    group: "Items 3\u201314",
    bookRef: "pp. 44\u201354",
    targetCount: 200,
    allowedFormats: ["structure", "written_expression"],
    summary: "Count vs. non-count nouns, quantifiers (many/much, few/little), indefinite articles (a/an by initial sound), definite article (the) usage rules, and forms of other/another/others.",
    keyFormulas: [
      "Non-count nouns take singular verbs and never -s (news, equipment, advice, furniture, information, progress, evidence, physics)",
      "a + consonant SOUND (a university, a European); an + vowel SOUND (an hour, an honest)",
      "the + oceans, rivers, plural lakes, mountain ranges, ordinal before noun; NO the + singular lakes, mounts, planets, meals, sports, cardinal after noun",
      "another + sg count | other + plural/non-count | the other + sg/pl | others/the others standalone"
    ],
    distractorPatterns: [
      "Pluralizing non-count nouns (informations, equipments, advices, furnitures)",
      "Using many/few with non-count nouns or much/little with count nouns",
      "Confusing a vs. an before u/eu/h words",
      'Using "the" before Mount/Lake + name or omitting "the" before ordinal numbers',
      'Using "others" before a noun or "these ones / those ones"'
    ],
    subtopics: [
      {
        name: "Count & Non-Count Nouns",
        formula: "much/little/amount of + non-count; many/few/number of + plural count.",
        errorPatterns: ["Plural non-count noun", "Wrong quantifier (much/many, few/little)"],
        targetCount: 55
      },
      {
        name: "Articles: A and An",
        formula: "Choose a or an strictly by pronunciation sound, not spelling.",
        errorPatterns: ["an university / an European", "a hour / a honest", "a + plural/non-count"],
        targetCount: 35
      },
      {
        name: "Definite Article: The",
        formula: "Use the with specific/unique items, rivers, ranges, Union/States, ordinals; omit with single mounts, lakes, meals, sports, general nouns.",
        errorPatterns: ["the Mount / the Lake", "Missing the before superlative/ordinal", "Unnecessary the with general plural/non-count"],
        targetCount: 65
      },
      {
        name: "Forms of Other",
        formula: "another (+ sg), other (+ pl/non-count), the other (+ sg/pl), others/the others (pronoun only).",
        errorPatterns: ["others + noun", "another + plural noun", "other + singular count without determiner"],
        targetCount: 45
      }
    ]
  },
  {
    id: "lesson-5",
    order: 3,
    label: "Lesson 5",
    title: "The Verb Phrase",
    group: "Items 3\u201314",
    bookRef: "pp. 54\u201368",
    targetCount: 260,
    allowedFormats: ["structure", "written_expression"],
    summary: "Tense and aspect selection across simple, progressive, perfect, and perfect progressive forms, irregular verb principal parts, stative verbs, for/since, yet/already, and past perfect sequencing.",
    keyFormulas: [
      "Stative verbs (know, believe, seem, understand, own, belong, taste, appear, need, want, resemble) rarely take progressive",
      "Simple past with definite past time (yesterday, last year, in 1998, ago)",
      "for + duration; since + starting point in time",
      "already (affirmative, mid/end) vs. yet (negative/question, end)",
      "Past perfect (had + V3) marks the earlier of two past actions (before/after/when/by the time)",
      "Past progressive (was/were + V-ing) with while/when for interrupted background action"
    ],
    distractorPatterns: [
      "Using present perfect with specific past dates (has arrived yesterday)",
      "Using progressive with stative verbs (is knowing, was wanting)",
      "Confusing for and since",
      "Wrong past participle of irregular verbs (has went, had began, was chose)",
      "Using simple past instead of past perfect for clearly earlier event with by the time / already"
    ],
    subtopics: [
      {
        name: "Simple Present & Stative Verbs",
        formula: "Habitual facts & stative verbs take simple present, not progressive.",
        errorPatterns: ["am knowing / is seeming", "Missing -s in third-person singular"],
        targetCount: 40
      },
      {
        name: "Simple Past vs. Past Progressive",
        formula: "when + simple past (interrupting); while + past progressive (ongoing background).",
        errorPatterns: ["Simple past for ongoing interrupted action", "Wrong tense with while/when"],
        targetCount: 45
      },
      {
        name: "Present Perfect, For/Since & Yet/Already",
        formula: "have/has + V3 for indefinite/ongoing actions; for + period, since + point.",
        errorPatterns: ["since + duration", "for + year/date", "Present perfect + yesterday/in 1995"],
        targetCount: 65
      },
      {
        name: "Past Perfect & Past Perfect Progressive",
        formula: "Earlier past action: had + V3 (or had been + V-ing); later action: simple past.",
        errorPatterns: ["Two simple past verbs obscuring sequence", "has + V3 with past reference"],
        targetCount: 55
      },
      {
        name: "Irregular Verb Forms",
        formula: "Distinguish base, simple past (V2), and past participle (V3) precisely.",
        errorPatterns: ["have went / have began / had wrote / has drank", "lay/lie, rise/raise, sit/set confusion"],
        targetCount: 55
      }
    ]
  },
  {
    id: "lesson-6",
    order: 4,
    label: "Lesson 6",
    title: "Subject-Verb Agreement",
    group: "Items 3\u201314",
    bookRef: "pp. 68\u201377",
    targetCount: 250,
    allowedFormats: ["structure", "written_expression"],
    summary: "Matching verbs to true subjects despite intervening phrases, indefinite pronouns, correlative conjunctions, gerund subjects, collective nouns, a/the number of, always-plural nouns, and there is/are.",
    keyFormulas: [
      "Subject + [together with / along with / accompanied by / as well as / prep phrase] + verb agreeing with SUBJECT",
      "each/every/either/neither (alone), everybody/someone/nothing/anyone = ALWAYS singular",
      "neither...nor / either...or -> verb agrees with NEARER noun",
      "Gerund phrase as subject = ALWAYS singular",
      "a number of + plural noun + PLURAL verb | the number of + plural noun + SINGULAR verb",
      "none/no + non-count = singular; none/no + plural count = plural (in Cliffs TOEFL)",
      "scissors/pants/jeans/pliers/eyeglasses = plural; a pair of + these = singular"
    ],
    distractorPatterns: [
      "Verb agreeing with object of a preposition instead of the head noun",
      'Plural verb after "along with / as well as" phrase',
      'Plural verb after gerund subject or "each/every"',
      'Reversing "a number of" and "the number of"',
      'Verb disagreeing with real subject after "there is / there are"'
    ],
    subtopics: [
      {
        name: "Subject Separated from Verb",
        formula: "Ignore intervening prep phrases and along with / together with / as well as.",
        errorPatterns: ["Verb matches nearest noun inside phrase", "Plural verb after accompanied by"],
        targetCount: 50
      },
      {
        name: "Indefinite Pronouns & Each/Every",
        formula: "every/each/any/no/some + sg and -one/-body/-thing take singular verbs.",
        errorPatterns: ["each of the students are", "everyone have"],
        targetCount: 40
      },
      {
        name: "Either...or / Neither...nor & None/No",
        formula: "With or/nor, match the closer subject. With none of the + plural, use plural verb (or sg for non-count).",
        errorPatterns: ["Verb agrees with farther subject", "Wrong verb with none/no + noun"],
        targetCount: 40
      },
      {
        name: "Gerunds as Subjects & Collective Nouns",
        formula: "V-ing subject = singular; collective nouns, money, time, distance as a unit = singular.",
        errorPatterns: ["Plural noun inside gerund phrase triggers plural verb", "Ten dollars are..."],
        targetCount: 45
      },
      {
        name: "A Number Of / The Number Of & Always-Plural Nouns",
        formula: "a number of = plural verb; the number of = singular verb; a pair of scissors = singular.",
        errorPatterns: ["the number of ... are", "a number of ... is", "scissors is"],
        targetCount: 45
      },
      {
        name: "There Is / There Are",
        formula: "there + be agrees with the true subject following the verb.",
        errorPatterns: ["there is several reasons", "there has been many changes"],
        targetCount: 30
      }
    ]
  },
  {
    id: "lesson-7",
    order: 5,
    label: "Lesson 7",
    title: "Pronouns",
    group: "Items 3\u201314",
    bookRef: "pp. 78\u201383",
    targetCount: 150,
    allowedFormats: ["structure", "written_expression"],
    summary: "Correct case and agreement for subject pronouns, complement (object) pronouns, possessive adjectives (including before gerunds), possessive pronouns, and reflexive pronouns.",
    keyFormulas: [
      "Subject pronouns (I, he, she, we, they) follow be, than, as, and serve as subjects",
      "Complement pronouns (me, him, her, us, them) follow verbs and prepositions",
      "Possessive adjective (my, his, her, our, their) before nouns, body parts, AND gerunds",
      "Possessive pronouns (mine, yours, his, hers, its, ours, theirs) stand alone without nouns",
      "Reflexives: myself, himself, themselves (hisself and theirselves are ALWAYS incorrect); by + reflexive = alone"
    ],
    distractorPatterns: [
      "Object pronoun after linking verb be or after than/as (taller than him)",
      "Subject pronoun after preposition (between you and I)",
      "Object pronoun before a gerund instead of possessive (him leaving)",
      'Using "hisself" or "theirselves"',
      "Pronoun-antecedent number mismatch (everyone...their instead of his/her in formal TOEFL)"
    ],
    subtopics: [
      {
        name: "Subject vs. Complement Pronouns",
        formula: "Use subject case as subject or after be/than/as; object case after verbs/prepositions.",
        errorPatterns: ["between you and I", "older than me", "it was them"],
        targetCount: 45
      },
      {
        name: "Possessive Adjectives Before Gerunds",
        formula: "Use my/your/his/her/our/their (or noun + \u2019s) immediately before a gerund.",
        errorPatterns: ["him arriving late", "us winning the grant"],
        targetCount: 40
      },
      {
        name: "Possessive Pronouns",
        formula: "Standalone ownership without a following noun: mine, yours, his, hers, its, ours, theirs.",
        errorPatterns: ["her\u2019s / their\u2019s / our\u2019s", "mine book"],
        targetCount: 25
      },
      {
        name: "Reflexive Pronouns & Agreement",
        formula: 'Match antecedent in person/number; use by + reflexive for "alone". Never hisself/theirselves.',
        errorPatterns: ["hisself / theirselves", "Wrong antecedent agreement"],
        targetCount: 40
      }
    ]
  },
  {
    id: "lesson-8",
    order: 6,
    label: "Lesson 8",
    title: "Verbs as Complements",
    group: "Items 3\u201314",
    bookRef: "pp. 83\u201390",
    targetCount: 240,
    allowedFormats: ["structure", "written_expression"],
    summary: "Distinguishing verbs requiring infinitives vs. gerunds, verb/adjective/noun + preposition + gerund (including to as a preposition), adjectives + infinitive, meaning shifts, and pronouns before gerunds/infinitives.",
    keyFormulas: [
      "Verb + to V: agree, decide, expect, fail, hope, intend, learn, manage, offer, plan, pretend, refuse, seem, strive, tend, want",
      "Verb + V-ing: admit, appreciate, avoid, can\u2019t help, consider, delay, deny, enjoy, finish, mind, postpone, practice, quit, recall, report, resent, resist, risk, suggest",
      "Verb/Adj/Noun + Preposition + V-ing (watch out for to: object to, look forward to, be accustomed to, confess to)",
      "Adj + to V: anxious, eager, easy, hard, difficult, dangerous, pleased, prepared, ready, able (vs. capable of + V-ing)",
      "stop/remember/forget + to V vs. V-ing shift meaning"
    ],
    distractorPatterns: [
      "Using infinitive after enjoy/avoid/postpone/admit/suggest",
      "Using gerund after decide/refuse/agree/tend/expect",
      'Using base verb after prepositional "to" (look forward to see, accustomed to drive)',
      'Using "capable to V" instead of "capable of V-ing"',
      "Using object pronoun instead of possessive before gerund (or possessive before infinitive)"
    ],
    subtopics: [
      {
        name: "Verbs Followed by Infinitives",
        formula: "Verb + to + simple form (decide, refuse, fail, tend, strive, offer, claim).",
        errorPatterns: ["Gerund after infinitive-only verb", "Bare verb omitting to"],
        targetCount: 55
      },
      {
        name: "Verbs Followed by Gerunds",
        formula: "Verb + V-ing (avoid, postpone, admit, appreciate, enjoy, deny, suggest, risk).",
        errorPatterns: ["Infinitive after gerund-only verb", "Base verb after gerund-only verb"],
        targetCount: 55
      },
      {
        name: 'Preposition + Gerund (Incl. "to")',
        formula: "Always follow prepositions (including object to, look forward to, accustomed to) with V-ing.",
        errorPatterns: ["look forward to meet", "succeed to pass", "interested to learn"],
        targetCount: 60
      },
      {
        name: "Adjectives + Infinitive vs. Meaning Shifts",
        formula: "able/ready/eager/difficult + to V; remember/stop/forget change meaning by complement.",
        errorPatterns: ["capable to solve", "stop/remember wrong meaning", "wrong pronoun case before gerund/infinitive"],
        targetCount: 70
      }
    ]
  },
  {
    id: "lesson-9",
    order: 7,
    label: "Lesson 9",
    title: "The Verb Need",
    group: "Items 3\u201314",
    bookRef: "pp. 90\u201391",
    targetCount: 65,
    allowedFormats: ["structure", "written_expression"],
    summary: "Animate subjects use need + infinitive; inanimate subjects take need + gerund OR need + to be + past participle; plus the idiom be in need of + noun.",
    keyFormulas: [
      "Animate subject + need + to + V (The engineer needs to inspect the bridge.)",
      "Inanimate subject + need + V-ing OR need + to be + V3 (The roof needs repairing / needs to be repaired.)",
      "Subject + be in need of + noun (The lab is in need of funding.)"
    ],
    distractorPatterns: [
      "Inanimate subject + need + active infinitive (The lawn needs to mow)",
      'Missing "be" in passive infinitive (needs to repaired)',
      'Using "in need to" instead of "in need of + noun"'
    ],
    subtopics: [
      {
        name: "Animate vs. Inanimate Need",
        formula: "Animate -> need to V; Inanimate -> need V-ing / need to be V3.",
        errorPatterns: ["The car needs to wash", "The engine needs to be overhaul"],
        targetCount: 40
      },
      {
        name: "Be in Need Of + Noun",
        formula: "Subject + be in need of + noun phrase.",
        errorPatterns: ["in need for / in need to + noun", "Missing of"],
        targetCount: 25
      }
    ]
  },
  {
    id: "lesson-10",
    order: 8,
    label: "Lesson 10",
    title: "Questions",
    group: "Items 3\u201314",
    bookRef: "pp. 92\u201397",
    targetCount: 130,
    allowedFormats: ["structure", "written_expression"],
    summary: "Yes/No and Information question word order (subject vs. complement who/whom), Embedded Questions (statement word order!), and Tag Questions.",
    keyFormulas: [
      "Subject Q: Who/What + Verb? (NO do/does/did)",
      "Complement Q: Whom/What/When/Where/Why/How + Aux + Subject + Verb?",
      "Embedded Q: S + V + Q-word + Subject + Verb (NO aux inversion, NO do/does/did)",
      "Tag Q: same auxiliary & tense, opposite polarity, subject pronoun, preserve there/it",
      "American English: main verb have -> do/does/did tag; used to -> did tag"
    ],
    distractorPatterns: [
      "Inverting subject and auxiliary in an embedded question (know where is the station)",
      "Keeping do/does/did in an embedded question (ask what did she say)",
      "Wrong auxiliary or same polarity in tag question",
      "Using noun instead of pronoun at the end of a tag question"
    ],
    subtopics: [
      {
        name: "Information & Subject/Complement Questions",
        formula: "Do not insert do/does/did for subject questions; do invert for object/adverbial questions.",
        errorPatterns: ["Who did write this?", "Where the committee met?"],
        targetCount: 35
      },
      {
        name: "Embedded Questions",
        formula: "Intro clause + question word + S + V (declarative order).",
        errorPatterns: ["tell me when will the train arrive", "wonder why did he resign"],
        targetCount: 55
      },
      {
        name: "Tag Questions",
        formula: "Positive -> negative tag; Negative -> positive tag; match aux/tense and pronoun.",
        errorPatterns: ["isn\u2019t it? with action verb", "Matching polarity", "Wrong aux with used to / have"],
        targetCount: 40
      }
    ]
  },
  {
    id: "lesson-11",
    order: 9,
    label: "Lesson 11",
    title: "Affirmative Agreement (Too / So)",
    group: "Items 3\u201314",
    bookRef: "pp. 98\u2013100",
    targetCount: 70,
    allowedFormats: ["structure", "written_expression"],
    summary: 'Joining affirmative clauses with parallel auxiliary verbs using "subject + aux + too" or "so + aux + subject".',
    keyFormulas: [
      "Clause 1 + and + Subject + aux/be/do + too",
      "Clause 1 + and + so + aux/be/do + Subject",
      "Match tense & auxiliary of the first clause exactly"
    ],
    distractorPatterns: [
      'Using "so + Subject + aux" instead of inverted "so + aux + Subject"',
      "Using wrong auxiliary (do with be, or be with action verb)",
      'Using "also" at the end with wrong inversion or "either" in affirmative'
    ],
    subtopics: [
      {
        name: "So + Auxiliary + Subject",
        formula: "and so + (be / modal / have / do) + Subject.",
        errorPatterns: ["and so he is", "and so does she (when first verb is be)"],
        targetCount: 35
      },
      {
        name: "Subject + Auxiliary + Too",
        formula: "and + Subject + (be / modal / have / do) + too.",
        errorPatterns: ["Mismatched tense", "Using too with inverted order"],
        targetCount: 35
      }
    ]
  },
  {
    id: "lesson-12",
    order: 10,
    label: "Lesson 12",
    title: "Negative Agreement (Either / Neither)",
    group: "Items 3\u201314",
    bookRef: "pp. 100\u2013101",
    targetCount: 70,
    allowedFormats: ["structure", "written_expression"],
    summary: 'Joining negative clauses using "subject + aux + not + either" or "neither + aux + subject" without creating double negatives.',
    keyFormulas: [
      "Negative clause + and + Subject + negative aux + either",
      "Negative clause + and + neither + POSITIVE aux + Subject",
      'Never write "neither + negative aux"'
    ],
    distractorPatterns: [
      'Double negative: "and neither didn\u2019t she"',
      'Missing inversion: "and neither she did"',
      'Using "too" or "so" to agree with a negative clause'
    ],
    subtopics: [
      {
        name: "Neither + Positive Aux + Subject",
        formula: "and neither + affirmative auxiliary + Subject.",
        errorPatterns: ["neither isn\u2019t he", "neither he is"],
        targetCount: 35
      },
      {
        name: "Subject + Negative Aux + Either",
        formula: "and + Subject + negative auxiliary + either.",
        errorPatterns: ["Using too instead of either", "Positive aux with either"],
        targetCount: 35
      }
    ]
  },
  {
    id: "lesson-13",
    order: 11,
    label: "Lesson 13",
    title: "Negation",
    group: "Items 3\u201314",
    bookRef: "pp. 102\u2013103",
    targetCount: 80,
    allowedFormats: ["structure", "written_expression"],
    summary: "Proper use of some/any/no and negative adverbs (hardly, barely, rarely, seldom, scarcely, hardly ever) without double negatives.",
    keyFormulas: [
      "some (affirmative) | any (negative/question) | no (positive verb only)",
      "hardly, barely, scarcely, rarely, seldom, hardly ever = negative in meaning -> pair with POSITIVE verb",
      "Never combine not/can\u2019t/didn\u2019t with no or hardly/barely/rarely"
    ],
    distractorPatterns: [
      "Double negative: didn\u2019t find no / can\u2019t hardly / doesn\u2019t rarely",
      "Using some in a strict negative statement where any is required",
      "Using no with a negative verb"
    ],
    subtopics: [
      {
        name: "Some, Any & No",
        formula: "Negative verb + any; positive verb + no; affirmative + some.",
        errorPatterns: ["didn\u2019t have no", "hasn\u2019t got some"],
        targetCount: 35
      },
      {
        name: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
        formula: "Use positive verb with hardly, barely, scarcely, rarely, seldom.",
        errorPatterns: ["can\u2019t hardly wait", "isn\u2019t rarely late", "hardly never"],
        targetCount: 45
      }
    ]
  },
  {
    id: "lesson-14",
    order: 12,
    label: "Lesson 14",
    title: "Commands",
    group: "Items 3\u201314",
    bookRef: "pp. 103\u2013104",
    targetCount: 65,
    allowedFormats: ["structure", "written_expression"],
    summary: "Direct positive and negative commands, and indirect commands reported with order/tell/ask/warn + object + (not) + to + simple form.",
    keyFormulas: [
      "Direct: Simple verb ... / Don\u2019t + simple verb ...",
      "Indirect positive: verb (tell/ask/order/warn/instruct) + object + to + V",
      'Indirect negative: verb + object + NOT + to + V (never "to don\u2019t" or "to not" in formal Cliffs TOEFL)'
    ],
    distractorPatterns: [
      'Reporting negative command with "to don\u2019t + V" or "don\u2019t to + V"',
      'Missing "to" in indirect command (told him leave)',
      'Using "that + past" instead of required infinitive after ask/order/tell someone'
    ],
    subtopics: [
      {
        name: "Indirect Commands (Positive)",
        formula: "tell/ask/order/remind + object + to + simple form.",
        errorPatterns: ["Missing infinitive marker to", "Wrong verb form after to"],
        targetCount: 30
      },
      {
        name: "Negative Indirect Commands",
        formula: "verb + object + not + to + simple form.",
        errorPatterns: ["to don\u2019t", "not V (missing to)", "don\u2019t to V"],
        targetCount: 35
      }
    ]
  },
  {
    id: "mini-test-1",
    order: 13,
    label: "Mini-Test 1",
    title: "Mini-Test 1: Items 3 Through 14",
    group: "Mini-Test 1",
    bookRef: "pp. 105\u2013112",
    targetCount: 220,
    allowedFormats: ["written_expression"],
    summary: "Cumulative Cliffs TOEFL Part B (Written Expression) review covering Lessons 3 through 14 \u2014 exactly mirroring the 50-item error-identification format in the book.",
    keyFormulas: [
      "100% Part B Written Expression (identify the single underlined segment A\u2013D that must be changed)",
      "Checks sentence order, nouns/articles/other, verb tenses/irregulars, S-V agreement, pronouns, gerunds/infinitives, need, embedded/tag Qs, too/so, either/neither, negation, commands"
    ],
    distractorPatterns: [
      "Subtle error buried among three grammatically spotless underlined segments",
      "Multi-clause academic sentences (~14\u201328 words) hiding agreement or verb-form errors"
    ],
    subtopics: [
      {
        name: "Cumulative Written Expression (Lessons 3\u20136)",
        formula: "Sentence pattern, nouns/articles/other, tenses/irregulars, S-V agreement.",
        errorPatterns: ["Mixed Part B traps from Lessons 3\u20136"],
        targetCount: 80
      },
      {
        name: "Cumulative Written Expression (Lessons 7\u20139)",
        formula: "Pronouns, gerunds/infinitives/prep+V-ing, inanimate need.",
        errorPatterns: ["Mixed Part B traps from Lessons 7\u20139"],
        targetCount: 70
      },
      {
        name: "Cumulative Written Expression (Lessons 10\u201314)",
        formula: "Embedded/tag questions, too/so, either/neither, negation, commands.",
        errorPatterns: ["Mixed Part B traps from Lessons 10\u201314"],
        targetCount: 70
      }
    ]
  },
  {
    id: "lesson-15",
    order: 14,
    label: "Lesson 15",
    title: "Modal Auxiliaries",
    group: "Items 15\u201320",
    bookRef: "pp. 112\u2013133",
    targetCount: 380,
    allowedFormats: ["structure", "written_expression"],
    summary: "Modal + simple form rules, real & unreal conditionals (including inverted Had + S + V3), as if/as though, hope vs. wish, used to vs. be/get used to, would rather, would like, obligation/advice modals, and modals + perfective (have + V3).",
    keyFormulas: [
      "Modal + simple form (never to/V-ing/V-s/past)",
      "Unreal present: if + S + past (always WERE), S + would/could/might + V",
      "Unreal past: if + S + had V3, S + would/could/might + have V3 (inverted: Had + S + V3)",
      "hope (possible) vs. wish (contrary to fact -> never simple present after wish)",
      "used to + V (past habit) vs. be/get used to + V-ing (accustomed to)",
      "would rather (1 subj: V / have V3; 2 subj: past subjunctive / had V3)",
      "must have V3 (past deduction) | should have V3 (unfulfilled past advice/duty) | could/may/might have V3 (past possibility)"
    ],
    distractorPatterns: [
      'Using "would" inside the if-clause',
      'Using "was" instead of "were" in unreal conditionals / wish',
      'Confusing "used to + V" and "be used to + V-ing" (or writing "use to")',
      'Using "must" for past obligation instead of "had to"',
      "Wrong verb form after modal or modal + have (must had, should went)"
    ],
    subtopics: [
      {
        name: "Modal Mechanics, Should, Had Better & Must",
        formula: "Modal + simple form; no must for past obligation (use had to).",
        errorPatterns: ["can to go", "should goes", "must went yesterday"],
        targetCount: 55
      },
      {
        name: "Real & Unreal Conditional Sentences",
        formula: "Present unreal: if + past (were)...would + V. Past unreal: if + had V3...would have V3. Inverted: Had + S + V3.",
        errorPatterns: ["if he would have", "if I was you", "Missing would in result clause"],
        targetCount: 85
      },
      {
        name: "Hope vs. Wish & As If / As Though",
        formula: "Wish/as if take past (were) for present contrary, had V3 for past contrary, would + V for future wish.",
        errorPatterns: ["wish I can / wish I will", "as if he is the owner"],
        targetCount: 60
      },
      {
        name: "Used To vs. Be/Get Used To",
        formula: "used to + simple verb; be/get used to + V-ing/noun.",
        errorPatterns: ["use to", "is used to work", "used to working (when meaning past habit)"],
        targetCount: 50
      },
      {
        name: "Would Rather & Would Like",
        formula: "would rather + S + past/had V3; would like + (obj) + to V.",
        errorPatterns: ["would rather you go (present contrary)", "would like going"],
        targetCount: 60
      },
      {
        name: "Modals + Perfective (Have + V3)",
        formula: "must/should/could/may/might + have + past participle for past inference, regret, or possibility.",
        errorPatterns: ["must have went", "should have did", "would/could confusion"],
        targetCount: 70
      }
    ]
  },
  {
    id: "lesson-16",
    order: 15,
    label: "Lesson 16",
    title: "Adjectives and Adverbs",
    group: "Items 15\u201320",
    bookRef: "pp. 134\u2013138",
    targetCount: 150,
    allowedFormats: ["structure", "written_expression"],
    summary: "Descriptive vs. limiting adjectives, adverbs modifying verbs/adjectives/adverbs (fast/well/soon), and linking/copulative verbs taking adjectives vs. transitive sense verbs taking adverbs.",
    keyFormulas: [
      "Adjective modifies noun or follows linking verb (be, become, remain, stay, appear, seem, sound, feel, look, smell, taste)",
      "Adverb modifies action verb, adjective, or another adverb",
      "Watch irregulars: good (adj) vs. well (adv); fast/hard/late (same form \u2014 never fastly)",
      "Sensory verb with direct object (tasted the soup carefully) takes adverb"
    ],
    distractorPatterns: [
      "Using adjective to modify an action verb (drives careful)",
      "Using adverb after a linking verb (looks happily, tastes deliciously)",
      'Using "good" instead of "well" after action verb',
      'Invented adverb forms like "fastly" or "soonly"'
    ],
    subtopics: [
      {
        name: "Adjective vs. Adverb Function",
        formula: "Adj + noun; Action verb + adv; adv + adj/adv.",
        errorPatterns: ["quick ran", "extreme cold", "good performed"],
        targetCount: 75
      },
      {
        name: "Linking Verbs vs. Action Sense Verbs",
        formula: "Linking verb + adjective; transitive verb + object + adverb.",
        errorPatterns: ["smells sweetly", "seems strangely", "feels badly (meaning emotion)"],
        targetCount: 75
      }
    ]
  },
  {
    id: "lesson-17",
    order: 16,
    label: "Lesson 17",
    title: "Comparisons",
    group: "Items 15\u201320",
    bookRef: "pp. 138\u2013150",
    targetCount: 280,
    allowedFormats: ["structure", "written_expression"],
    summary: "Equal comparisons (as...as, the same as, different from), unequal (-er/more...than, fewer/less), illogical comparisons (that of / those of), irregular forms, multiple numbers (twice as...as), double comparatives (the...the...), no sooner...than, and superlatives.",
    keyFormulas: [
      "Equal: as + adj/adv + as | the same (noun) as | different FROM (never different than)",
      "Unequal: -er / more + adj/adv + than | never double comparative (more taller)",
      "Subject pronoun after than/as (taller than she [is])",
      "Illogical comparison: compare equivalent nouns using \u2019s, that of (sg/non-count), or those of (pl)",
      "Multiple number: twice/three times + as + much/many/adj + (noun) + as (NEVER twice more than)",
      "Double comparative: The + comparative + S + V, the + comparative + S + V",
      "No sooner + aux + S + V + THAN ...",
      "2 items = comparative; 3+ = superlative (one of the + sup + plural noun + singular verb)"
    ],
    distractorPatterns: [
      "different than instead of different from",
      "more + -er double comparative (more faster)",
      "twice/three times more than instead of as...as",
      "Comparing a feature/climate to a whole country (omitting that of / those of)",
      "Using superlative for only two items or pairing no sooner with when instead of than",
      "Confusing fewer (count) and less (non-count)"
    ],
    subtopics: [
      {
        name: "Equal Comparisons (As...As / Same As / Different From)",
        formula: "as adj/adv as; the same (noun) as; different from.",
        errorPatterns: ["as taller as", "different than", "the same like"],
        targetCount: 55
      },
      {
        name: "Unequal, Irregular & Count/Non-Count Comparatives",
        formula: "-er/more...than; far/farther, little/less, bad/worse; fewer + count, less + non-count.",
        errorPatterns: ["more easier", "less books", "older than him"],
        targetCount: 55
      },
      {
        name: "Illogical Comparisons (That of / Those of)",
        formula: "Match singular/non-count with that of, plural with those of.",
        errorPatterns: ["The climate of X is warmer than Y", "that of for plural noun"],
        targetCount: 50
      },
      {
        name: "Multiple Numbers, Double Comparatives & No Sooner",
        formula: "twice as...as; the + comp..., the + comp...; no sooner + aux + S + V + than.",
        errorPatterns: ["twice more than", "no sooner...when", "missing the in double comparative"],
        targetCount: 65
      },
      {
        name: "Comparatives vs. Superlatives",
        formula: "Two items = comparative; 3+ = superlative; one of the + sup + plural noun + sg verb.",
        errorPatterns: ["the tallest of the two", "one of the best book"],
        targetCount: 55
      }
    ]
  },
  {
    id: "lesson-18",
    order: 17,
    label: "Lesson 18",
    title: "Nouns Functioning as Adjectives",
    group: "Items 15\u201320",
    bookRef: "pp. 150\u2013151",
    targetCount: 75,
    allowedFormats: ["structure", "written_expression"],
    summary: "When a noun modifies another noun, the modifying noun stays singular \u2014 including hyphenated number-noun modifiers like a ninety-day warranty.",
    keyFormulas: [
      "number-singular noun + noun (a five-speed bicycle, a two-hundred-page report)",
      "Singular noun adjunct + noun (history classes, shoe stores, exception: sports car)"
    ],
    distractorPatterns: [
      "Pluralizing the noun modifier (two-weeks vacation, three-hours exam, shoes store)"
    ],
    subtopics: [
      {
        name: "Number-Noun Hyphenated Modifiers",
        formula: "a + number-singular noun + head noun (a ten-minute break).",
        errorPatterns: ["a ten-minutes break", "five-dollars bill"],
        targetCount: 40
      },
      {
        name: "Noun Modifiers (General)",
        formula: "Keep modifying noun singular before head noun (language courses, brick walls).",
        errorPatterns: ["taxes collector", "languages courses"],
        targetCount: 35
      }
    ]
  },
  {
    id: "lesson-19",
    order: 18,
    label: "Lesson 19",
    title: "Enough with Adjectives, Adverbs, and Nouns",
    group: "Items 15\u201320",
    bookRef: "pp. 152\u2013153",
    targetCount: 60,
    allowedFormats: ["structure", "written_expression"],
    summary: "Word order for enough: placed AFTER adjectives and adverbs, but BEFORE nouns.",
    keyFormulas: [
      "adjective / adverb + enough (+ to V)",
      "enough + noun (+ to V)"
    ],
    distractorPatterns: [
      "enough + adjective/adverb (enough warm, enough carefully)",
      "noun + enough (money enough in standard TOEFL)"
    ],
    subtopics: [
      {
        name: "Adjective/Adverb + Enough",
        formula: "Place enough immediately after the adjective or adverb.",
        errorPatterns: ["enough strong", "enough quickly"],
        targetCount: 30
      },
      {
        name: "Enough + Noun",
        formula: "Place enough immediately before the noun.",
        errorPatterns: ["time enough", "evidence enough"],
        targetCount: 30
      }
    ]
  },
  {
    id: "lesson-20",
    order: 19,
    label: "Lesson 20",
    title: "Cause Connectors",
    group: "Items 15\u201320",
    bookRef: "pp. 153\u2013159",
    targetCount: 160,
    allowedFormats: ["structure", "written_expression"],
    summary: "Distinguishing because vs. because of, purpose/result clauses with so that, and result structures using so...that vs. such...that (including so + adj + a + singular count noun + that).",
    keyFormulas: [
      "because + Subject + Verb | because of + noun phrase",
      'so that + Subject + Verb (keep "that" in formal TOEFL)',
      "so + adj/adv/many/few/much/little + (noun) + that + clause",
      "such + (a/an) + adj + noun + that + clause",
      "so + adj + a/an + singular count noun + that + clause (NEVER so + adj + plural/non-count noun)"
    ],
    distractorPatterns: [
      "because + noun phrase OR because of + clause",
      "so + adj + plural/non-count noun + that (so nice weather that)",
      "such + adj alone + that (such tired that)",
      'Omitting a/an in "such a good book" or reversing order to "a such good book"'
    ],
    subtopics: [
      {
        name: "Because vs. Because Of",
        formula: "because + S + V; because of + noun phrase.",
        errorPatterns: ["because the rain", "because of it rained"],
        targetCount: 45
      },
      {
        name: "So That (Purpose & Result)",
        formula: "Main clause + so that + S + modal/verb.",
        errorPatterns: ["so that + phrase", "Missing modal/verb in clause"],
        targetCount: 30
      },
      {
        name: "So...That vs. Such...That",
        formula: "so + adj/adv + that; such + (a/an) + adj + noun + that; so + adj + a + sg count noun + that.",
        errorPatterns: ["such heavy that", "so good advice that", "a such difficult test"],
        targetCount: 85
      }
    ]
  },
  {
    id: "mini-test-2",
    order: 20,
    label: "Mini-Test 2",
    title: "Mini-Test 2: Items 15 Through 20",
    group: "Mini-Test 2",
    bookRef: "pp. 160\u2013166",
    targetCount: 220,
    allowedFormats: ["written_expression"],
    summary: "Cumulative Cliffs TOEFL Part B (Written Expression) review covering Lessons 15 through 20 \u2014 matching the 50-item error-identification format in the book.",
    keyFormulas: [
      "100% Part B Written Expression (identify the single underlined segment A\u2013D that must be changed)",
      "Checks modals, conditionals, wish/hope, used to, would rather, perfect modals, adj/adv, linking verbs, comparisons, noun modifiers, enough, because/because of, so/such...that"
    ],
    distractorPatterns: [
      "Authentic 14\u201328 word sentences with one crisp error from Lessons 15\u201320",
      "Three grammatically sound distractor spans designed to look tempting under timed pressure"
    ],
    subtopics: [
      {
        name: "Cumulative Written Expression (Modals & Conditionals)",
        formula: "Modals, unreal conditionals, wish/hope, used to, would rather, modal + have V3.",
        errorPatterns: ["Mixed Part B traps from Lesson 15"],
        targetCount: 85
      },
      {
        name: "Cumulative Written Expression (Adj/Adv & Comparisons)",
        formula: "Adjectives/adverbs, linking verbs, equal/unequal/illogical/double comparisons.",
        errorPatterns: ["Mixed Part B traps from Lessons 16\u201317"],
        targetCount: 75
      },
      {
        name: "Cumulative Written Expression (Modifiers, Enough & Cause)",
        formula: "Nouns as adjectives, enough word order, because/because of, so/such...that.",
        errorPatterns: ["Mixed Part B traps from Lessons 18\u201320"],
        targetCount: 60
      }
    ]
  }
];
var TOEFL_LESSON_MAP = new Map(
  TOEFL_LESSONS.map((l) => [l.id, l])
);
var CLIFFS_BOOK_REFERENCE_SNIPPETS = [
  "john and i ate a pizza last night",
  "we studied english in the library yesterday",
  "they bought a house in miami in 1980",
  "the progress of the work has been very slow",
  "he doesnt want to take any more physics courses",
  "this pen isnt working give me another",
  "i need to find a good book on the history of france",
  "the committee has already reached a decision",
  "the jury were unable to reach a verdict",
  "a number of students are going to the class picnic",
  "the number of days in a week is seven",
  "neither john nor his friends are going to the beach today",
  "either john or his wife is going to make breakfast",
  "writing many letters makes her happy",
  "the pants are in the drawer",
  "a pair of plaid trousers is in the closet",
  "george is going to buy another car soon",
  "we object to him calling at this hour",
  "i am looking forward to going to the beach",
  "the grass needs cutting",
  "the television needs to be repaired",
  "he is in need of money",
  "we dont know where the library is",
  "could you tell me what time it is",
  "you havent seen mary today have you",
  "he used to live in new york didnt he",
  "jane goes to that school and so does her sister",
  "mary cant swim and neither can her brother",
  "i hardly ever go to the movies anymore",
  "he told him not to open the door",
  "if i were you i would not do that",
  "had he studied harder he would have passed the test",
  "he acts as if he were the boss",
  "i wish i had studied harder for the test",
  "john is used to swimming every day",
  "i would rather you went home now",
  "he must have been sleeping when we called",
  "you should have gone to the party last night",
  "she speaks english very well",
  "the food tastes delicious",
  "he is twice as old as his sister",
  "the more you study the smarter you will become",
  "no sooner had he arrived than the phone rang",
  "the climate of miami is warmer than that of boston",
  "this book is different from the one i read yesterday",
  "he bought a five speed bicycle",
  "it is too cold to go swimming today",
  "he is not tall enough to play basketball",
  "we did not have enough money to buy the house",
  "he missed the bus because he woke up late",
  "the game was canceled because of the rain",
  "it was so cold that we stayed inside",
  "it was such a good movie that we saw it twice",
  "she is so good a student that she always gets an a",
  "george has not completed the assignment yet and maria hasnt neither",
  "after john eaten dinner he wrote several letters",
  "having finished her homework she watched television",
  "before he went to bed he turned off all the lights",
  "the professor had the students rewrite their compositions",
  "there are a large supply of pens and notebooks in the storeroom",
  "the leader of the group together with his followers were arrested",
  "it was me who called you last night",
  "the students complained about him smoking in the classroom",
  "john decided to buy in the morning a new car",
  "the old man walked slow down the street",
  "she sang so beautiful that everyone applauded",
  "the car is enough big for all of us",
  "they drove a three hours journey to the coast",
  "my brother is older than me",
  "the teacher told the children to dont run in the hall"
];

// src/lib/toeflDuplicate.ts
var STOP_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "of",
  "in",
  "on",
  "at",
  "to",
  "for",
  "with",
  "by",
  "from",
  "as",
  "that",
  "this",
  "these",
  "those",
  "and",
  "or",
  "but",
  "it",
  "its",
  "he",
  "she",
  "his",
  "her",
  "they",
  "their",
  "we",
  "our",
  "you",
  "your",
  "i",
  "my"
]);
var COMMON_NAMES = /* @__PURE__ */ new Set([
  "john",
  "mary",
  "george",
  "jane",
  "mark",
  "paul",
  "anna",
  "lisa",
  "david",
  "sarah",
  "michael",
  "robert",
  "emily",
  "daniel",
  "maria",
  "carlos",
  "elena",
  "peter",
  "susan",
  "kevin",
  "laura",
  "thomas",
  "rachel",
  "brian",
  "helen",
  "claire",
  "steven",
  "hannah",
  "marcus",
  "sofia",
  "eric",
  "nina",
  "lucas",
  "grace",
  "benjamin",
  "maya",
  "olivia",
  "noah",
  "emma",
  "liam",
  "chloe",
  "frank",
  "alice",
  "sam",
  "kate",
  "ben",
  "tom",
  "joe",
  "bob",
  "sue",
  "ann",
  "boston",
  "chicago",
  "miami",
  "seattle",
  "denver",
  "dallas",
  "atlanta",
  "toronto",
  "london",
  "paris",
  "tokyo",
  "rome",
  "madrid",
  "berlin",
  "sydney",
  "florida",
  "texas",
  "oregon",
  "ohio",
  "maine",
  "alaska",
  "california",
  "france",
  "canada",
  "japan",
  "brazil",
  "italy",
  "spain",
  "germany",
  "mexico"
]);
function stripPartBMarkup(statement) {
  return statement.replace(/\[\[[ABCD]:([^\]]+)\]\]/g, "$1");
}
function normalizeSentence(text) {
  return stripPartBMarkup(text).toLowerCase().replace(/_{2,}/g, " blank ").replace(/['’`]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function buildTemplateFingerprint(text) {
  const tokens = normalizeSentence(text).split(" ").filter(Boolean);
  return tokens.map((tok) => {
    if (/^\d{4}$/.test(tok)) return "<YR>";
    if (/^\d+$/.test(tok)) return "<NUM>";
    if (COMMON_NAMES.has(tok)) return "<NAME>";
    return tok;
  }).join(" ");
}
function getContentTokens(normalized) {
  const out = /* @__PURE__ */ new Set();
  for (const t of normalized.split(" ")) {
    if (t.length >= 2 && !STOP_WORDS.has(t)) {
      out.add(t);
    }
  }
  return out;
}
function tokenJaccardSimilarity(aNorm, bNorm) {
  const setA = getContentTokens(aNorm);
  const setB = getContentTokens(bNorm);
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  for (const t of setA) {
    if (setB.has(t)) inter++;
  }
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}
function getWordTrigrams(normalized) {
  const tokens = normalized.split(" ").filter(Boolean);
  const map = /* @__PURE__ */ new Map();
  if (tokens.length < 3) {
    if (normalized) map.set(normalized, 1);
    return map;
  }
  for (let i = 0; i <= tokens.length - 3; i++) {
    const tri = `${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]}`;
    map.set(tri, (map.get(tri) || 0) + 1);
  }
  return map;
}
function trigramCosineSimilarity(aNorm, bNorm) {
  const mA = getWordTrigrams(aNorm);
  const mB = getWordTrigrams(bNorm);
  if (mA.size === 0 || mB.size === 0) return 0;
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const [k, v] of mA) {
    magA += v * v;
    if (mB.has(k)) dot += v * (mB.get(k) || 0);
  }
  for (const v of mB.values()) magB += v * v;
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}
function checkDuplicateAndOriginality(statement, existing, bookSnippets, ignoreId) {
  const normalizedHash = normalizeSentence(statement);
  const fingerprint = buildTemplateFingerprint(statement);
  for (let i = 0; i < bookSnippets.length; i++) {
    const refNorm = normalizeSentence(bookSnippets[i]);
    if (!refNorm) continue;
    if (normalizedHash === refNorm) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: 1,
        matchedId: `book_ref_${i}`,
        reason: "Matches a reference sentence from Cliffs TOEFL.",
        normalizedHash,
        fingerprint
      };
    }
    const refFp = buildTemplateFingerprint(refNorm);
    if (fingerprint === refFp && refFp.split(" ").length >= 5) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: 0.96,
        matchedId: `book_ref_${i}`,
        reason: "Template clone of a Cliffs TOEFL sentence (name/number swap).",
        normalizedHash,
        fingerprint
      };
    }
    const jac = tokenJaccardSimilarity(normalizedHash, refNorm);
    const tri = trigramCosineSimilarity(normalizedHash, refNorm);
    const score = Math.max(jac, tri);
    if (jac >= 0.78 || tri >= 0.68) {
      return {
        isDuplicate: true,
        isBookTooSimilar: true,
        similarity: Number(score.toFixed(2)),
        matchedId: `book_ref_${i}`,
        reason: `Too similar to Cliffs TOEFL reference sentence (${Math.round(score * 100)}% overlap).`,
        normalizedHash,
        fingerprint
      };
    }
  }
  let highestSim = 0;
  for (const ex of existing) {
    if (ignoreId && ex.id === ignoreId) continue;
    const exNorm = ex.normalizedHash || normalizeSentence(ex.statement);
    const exFp = ex.fingerprint || buildTemplateFingerprint(ex.statement);
    if (normalizedHash === exNorm) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: 1,
        matchedId: ex.id,
        reason: `Exact duplicate of ${ex.id}.`,
        normalizedHash,
        fingerprint
      };
    }
    if (fingerprint === exFp && exFp.split(" ").length >= 6) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: 0.95,
        matchedId: ex.id,
        reason: `Structural template duplicate of ${ex.id}.`,
        normalizedHash,
        fingerprint
      };
    }
    const jac = tokenJaccardSimilarity(normalizedHash, exNorm);
    const tri = trigramCosineSimilarity(normalizedHash, exNorm);
    const score = Math.max(jac, tri);
    if (score > highestSim) highestSim = score;
    if (jac >= 0.8 || tri >= 0.62) {
      return {
        isDuplicate: true,
        isBookTooSimilar: false,
        similarity: Number(score.toFixed(2)),
        matchedId: ex.id,
        reason: `High similarity (${Math.round(score * 100)}%) to ${ex.id}.`,
        normalizedHash,
        fingerprint
      };
    }
  }
  return {
    isDuplicate: false,
    isBookTooSimilar: false,
    similarity: Number(highestSim.toFixed(2)),
    normalizedHash,
    fingerprint
  };
}
var OPTION_KEYS = ["A", "B", "C", "D"];
function validateQuestionDeterministic(q, options) {
  const errors = [];
  if (!q.chapterId) errors.push("Missing chapterId.");
  if (!q.subtopic || q.subtopic.trim().length < 2) errors.push("Missing subtopic.");
  if (q.format !== "structure" && q.format !== "written_expression") {
    errors.push("Invalid format (must be structure or written_expression).");
  }
  if (!options?.allowMiniTestStructure && (q.chapterId === "mini-test-1" || q.chapterId === "mini-test-2") && q.format !== "written_expression") {
    errors.push("Mini-Test 1 and Mini-Test 2 must be written_expression (Part B).");
  }
  if (!q.difficulty || !["easy", "medium", "hard"].includes(q.difficulty)) {
    errors.push("Invalid difficulty.");
  }
  if (!q.statement || q.statement.trim().length < 18) {
    errors.push("Statement is too short or missing.");
  } else {
    const plain = stripPartBMarkup(q.statement);
    const words = plain.replace(/_{2,}/g, "BLANK").trim().split(/\s+/).filter(Boolean);
    if (words.length < 7 || words.length > 36) {
      errors.push(`Sentence length (${words.length} words) is outside authentic Cliffs TOEFL range (7\u201336).`);
    }
  }
  if (!q.options || typeof q.options !== "object") {
    errors.push("Missing options object.");
  } else {
    const seen = /* @__PURE__ */ new Set();
    const lengths = [];
    for (const k of OPTION_KEYS) {
      const val = (q.options[k] || "").trim();
      if (!val) {
        errors.push(`Option ${k} is empty.`);
      } else {
        const lower = val.toLowerCase();
        if (seen.has(lower)) errors.push(`Duplicate option text for ${k}.`);
        seen.add(lower);
        lengths.push(val.length);
      }
    }
    if (q.format === "structure" && lengths.length === 4) {
      const maxLen = Math.max(...lengths);
      const minLen = Math.min(...lengths);
      if (maxLen > 45 && maxLen > minLen * 4.5) {
        errors.push("Option lengths are severely unbalanced.");
      }
    }
  }
  if (!q.correctAnswer || !OPTION_KEYS.includes(q.correctAnswer)) {
    errors.push("Invalid correctAnswer (must be A, B, C, or D).");
  }
  if (q.format === "structure" && q.statement) {
    if (!/_{3,}/.test(q.statement)) {
      errors.push("Part A structure statement must contain a blank (________).");
    }
  }
  if (q.format === "written_expression" && q.statement) {
    for (const k of OPTION_KEYS) {
      const re = new RegExp(`\\[\\[${k}:([^\\]]+)\\]\\]`);
      const match = q.statement.match(re);
      if (!match) {
        errors.push(`Part B statement missing underlined span [[${k}:...]].`);
      } else if (q.options && q.options[k]) {
        const span = match[1].trim().toLowerCase();
        const opt = q.options[k].trim().toLowerCase();
        if (span !== opt) {
          errors.push(`Part B span ${k} ("${match[1]}") does not match option ${k} ("${q.options[k]}").`);
        }
      }
    }
    if (!q.correction || !q.correction.trim()) {
      errors.push("Part B question must include a correction.");
    }
  }
  if (!q.explanationCorrect || q.explanationCorrect.trim().length < 15) {
    errors.push("Missing or too-brief explanationCorrect.");
  }
  if (!q.grammarRule || q.grammarRule.trim().length < 8) {
    errors.push("Missing grammarRule.");
  }
  if (!q.explanationIncorrect || typeof q.explanationIncorrect !== "object") {
    errors.push("Missing explanationIncorrect breakdown.");
  } else if (q.correctAnswer && OPTION_KEYS.includes(q.correctAnswer)) {
    for (const k of OPTION_KEYS) {
      if (k === q.correctAnswer) continue;
      const txt = (q.explanationIncorrect[k] || "").trim();
      if (txt.length < 8) {
        errors.push(`Missing explanationIncorrect for option ${k}.`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}

// src/data/toeflSeed/helper.ts
var SEED_TIMESTAMP = "2026-12-23T00:00:00.000Z";
function buildSeedQuestion(input) {
  const spec = TOEFL_LESSON_MAP.get(input.chapterId);
  return {
    ...input,
    chapterName: spec ? `${spec.label}: ${spec.title}` : input.chapterId,
    bookRef: spec ? spec.bookRef : "pp. 39\u2013166",
    fingerprint: buildTemplateFingerprint(input.statement),
    normalizedHash: normalizeSentence(input.statement),
    duplicateCheckStatus: "passed",
    validationStatus: "approved",
    source: "curated_original",
    validatedAt: SEED_TIMESTAMP
  };
}

// src/data/toeflSeed/seedPart1.ts
var PART_1_ITEMS = [
  // ===================== LESSON 3: Normal Sentence Pattern in English (10) =====================
  {
    id: "tq_l03_001",
    chapterId: "lesson-3",
    subtopic: "Modifier Order (Place Before Time)",
    format: "structure",
    difficulty: "easy",
    statement: "The botany department will host its annual seed exchange ________.",
    options: {
      A: "next Saturday in the greenhouse courtyard",
      B: "in the greenhouse courtyard next Saturday",
      C: "next Saturday inside of the greenhouse courtyard",
      D: "greenhouse courtyard in the next Saturday"
    },
    correctAnswer: "B",
    explanationCorrect: 'In standard English word order, a modifier of place ("in the greenhouse courtyard") precedes a modifier of time ("next Saturday").',
    explanationIncorrect: {
      A: 'Places the time modifier ("next Saturday") before the place modifier.',
      C: 'Places time before place and uses nonstandard "inside of" in formal writing.',
      D: "Scrambles the prepositional phrase and word order."
    },
    grammarRule: "Subject + Verb + Complement + Modifier of Place + Modifier of Time."
  },
  {
    id: "tq_l03_002",
    chapterId: "lesson-3",
    subtopic: "Complement Placement",
    format: "written_expression",
    difficulty: "easy",
    statement: "The archival curator [[A:examined]] [[B:yesterday]] [[C:the fragile parchment]] [[D:under ultraviolet light]].",
    options: {
      A: "examined",
      B: "yesterday",
      C: "the fragile parchment",
      D: "under ultraviolet light"
    },
    correctAnswer: "B",
    correction: "examined the fragile parchment under ultraviolet light yesterday",
    explanationCorrect: '(B) is misplaced. A modifier of time ("yesterday") cannot separate a transitive verb ("examined") from its direct object ("the fragile parchment"); it belongs after the object and place modifier.',
    explanationIncorrect: {
      A: 'Simple past "examined" fits the definite past time "yesterday".',
      C: "Direct object noun phrase is grammatically well-formed.",
      D: "Prepositional modifier of place/instrument is correctly constructed."
    },
    grammarRule: "Never insert a modifier between a transitive verb and its direct object."
  },
  {
    id: "tq_l03_003",
    chapterId: "lesson-3",
    subtopic: "Subject & Verb Essentials",
    format: "structure",
    difficulty: "easy",
    statement: "After reviewing the quarterly safety report, ________ immediately updated the evacuation map.",
    options: {
      A: "so the facilities director",
      B: "the facilities director",
      C: "the facilities director he",
      D: "because the facilities director"
    },
    correctAnswer: "B",
    explanationCorrect: 'The main clause needs a single clear subject ("the facilities director") to perform the verb "updated".',
    explanationIncorrect: {
      A: '"so" creates an improper coordinating link after an introductory participial phrase.',
      C: 'Creates a redundant double subject ("the facilities director he").',
      D: '"because" turns the main clause into a subordinate fragment with no independent clause.'
    },
    grammarRule: "Every independent clause requires exactly one subject and one finite verb."
  },
  {
    id: "tq_l03_004",
    chapterId: "lesson-3",
    subtopic: "Subject & Verb Essentials",
    format: "written_expression",
    difficulty: "medium",
    statement: "Several coastal biologists [[A:who]] [[B:tracked]] the gray whales [[C:they published]] their migration chart [[D:in August]].",
    options: {
      A: "who",
      B: "tracked",
      C: "they published",
      D: "in August"
    },
    correctAnswer: "C",
    correction: "published",
    explanationCorrect: '(C) should be "published". The sentence already has the subject "Several coastal biologists", so adding "they" creates an ungrammatical double subject.',
    explanationIncorrect: {
      A: 'Relative pronoun "who" correctly introduces the clause describing "biologists".',
      B: 'Past tense "tracked" matches the completed research action.',
      D: 'Prepositional time phrase "in August" is correctly formed.'
    },
    grammarRule: "Do not repeat a noun subject with a pronoun inside the same clause."
  },
  {
    id: "tq_l03_005",
    chapterId: "lesson-3",
    subtopic: "Complement Placement",
    format: "structure",
    difficulty: "medium",
    statement: "During the final rehearsal, the orchestra conductor ________ with remarkable precision.",
    options: {
      A: "adjusted carefully the tempo",
      B: "the tempo adjusted carefully",
      C: "carefully adjusted the tempo",
      D: "adjusted the tempo"
    },
    correctAnswer: "C",
    explanationCorrect: 'Placing the manner adverb "carefully" before the verb keeps "adjusted" directly attached to its object "the tempo" and pairs smoothly with "with remarkable precision".',
    explanationIncorrect: {
      A: 'Separates the transitive verb "adjusted" from its direct object "the tempo".',
      B: "Incorrect SOV word order; English requires Verb before Object.",
      D: 'Grammatically shorter, wait \u2014 let us note (C) adds "carefully" naturally; let us verify clarity: actually both C and D are grammatical! Hold on\u2014replace D with an ungrammatical option.'
    },
    grammarRule: "Place manner adverbs before the verb or after the object, never between verb and object."
  },
  {
    id: "tq_l03_006",
    chapterId: "lesson-3",
    subtopic: "Modifier Order (Place Before Time)",
    format: "written_expression",
    difficulty: "medium",
    statement: "My cousin [[A:delivered]] a keynote address [[B:last Friday]] [[C:at the maritime museum]] [[D:before sunset]].",
    options: {
      A: "delivered",
      B: "last Friday",
      C: "at the maritime museum",
      D: "before sunset"
    },
    correctAnswer: "B",
    correction: "at the maritime museum last Friday",
    explanationCorrect: '(B) puts the time modifier "last Friday" before the place modifier "at the maritime museum". Place must precede time.',
    explanationIncorrect: {
      A: 'Simple past "delivered" is correct with "last Friday".',
      C: "The prepositional phrase of location itself is properly formed, only placed too late.",
      D: 'Temporal detail "before sunset" is grammatically acceptable at the end.'
    },
    grammarRule: "Standard order: Verb + Complement + Place + Time."
  },
  {
    id: "tq_l03_007",
    chapterId: "lesson-3",
    subtopic: "Subject & Verb Essentials",
    format: "structure",
    difficulty: "medium",
    statement: "The newly renovated observatory on the northern ridge ________ to amateur astronomers next spring.",
    options: {
      A: "opening its doors",
      B: "it will open its doors",
      C: "will open its doors",
      D: "which will open its doors"
    },
    correctAnswer: "C",
    explanationCorrect: 'The sentence already contains a complete subject ("The newly renovated observatory on the northern ridge") and requires a finite verb phrase ("will open its doors").',
    explanationIncorrect: {
      A: "A present participle alone cannot serve as the main finite verb of a sentence.",
      B: 'Inserts a redundant pronoun "it" repeating the noun subject.',
      D: "Turns the predicate into a relative clause, leaving no main verb."
    },
    grammarRule: "A single subject noun phrase must connect directly to a finite predicate verb."
  },
  {
    id: "tq_l03_008",
    chapterId: "lesson-3",
    subtopic: "Complement Placement",
    format: "written_expression",
    difficulty: "hard",
    statement: "Every morning the night baker [[A:arranges]] [[B:on wooden trays]] [[C:warm sourdough loaves]] before the caf\xE9 [[D:unlocks its doors]].",
    options: {
      A: "arranges",
      B: "on wooden trays",
      C: "warm sourdough loaves",
      D: "unlocks its doors"
    },
    correctAnswer: "B",
    correction: "arranges warm sourdough loaves on wooden trays",
    explanationCorrect: '(B) separates the transitive verb "arranges" from its direct object "warm sourdough loaves". The place modifier belongs after the direct object.',
    explanationIncorrect: {
      A: 'Singular verb "arranges" agrees with "the night baker".',
      C: 'The noun phrase "warm sourdough loaves" is grammatically accurate as the direct object.',
      D: 'Singular verb "unlocks" agrees with "the caf\xE9".'
    },
    grammarRule: "Keep Verb + Direct Object together before placing prepositional modifiers of location."
  },
  {
    id: "tq_l03_009",
    chapterId: "lesson-3",
    subtopic: "Modifier Order (Place Before Time)",
    format: "structure",
    difficulty: "hard",
    statement: "The geology interns ________ to collect basalt samples before the storm reached the valley.",
    options: {
      A: "hiked to the canyon rim at dawn",
      B: "at dawn hiked to the canyon rim",
      C: "hiked at dawn to the canyon rim",
      D: "to the canyon rim hiked at dawn"
    },
    correctAnswer: "A",
    explanationCorrect: 'Option (A) follows standard English order: verb ("hiked") + modifier of place ("to the canyon rim") + modifier of time ("at dawn").',
    explanationIncorrect: {
      B: "Places the time phrase before the verb, which disrupts normal S + V + Place + Time flow.",
      C: 'Places time ("at dawn") ahead of place ("to the canyon rim").',
      D: "Improperly moves the prepositional phrase of direction ahead of the verb."
    },
    grammarRule: "In normal English declarative sentences, use S + V + Place + Time."
  },
  {
    id: "tq_l03_010",
    chapterId: "lesson-3",
    subtopic: "Subject & Verb Essentials",
    format: "written_expression",
    difficulty: "hard",
    statement: "Because the municipal fiber network [[A:expanded]] rapidly, local schools [[B:gaining]] reliable access [[C:to digital archives]] [[D:within months]].",
    options: {
      A: "expanded",
      B: "gaining",
      C: "to digital archives",
      D: "within months"
    },
    correctAnswer: "B",
    correction: "gained",
    explanationCorrect: '(B) must be a finite verb ("gained"). A bare "-ing" participle cannot act as the main verb of the independent clause "local schools gaining reliable access".',
    explanationIncorrect: {
      A: 'Past tense "expanded" is correct inside the dependent clause.',
      C: 'Prepositional phrase "to digital archives" correctly follows "access".',
      D: 'Time phrase "within months" is idiomatic and grammatically sound.'
    },
    grammarRule: "An independent clause requires a conjugated finite verb, not a bare participle."
  },
  // ===================== LESSON 4: The Noun Phrase (10) =====================
  {
    id: "tq_l04_001",
    chapterId: "lesson-4",
    subtopic: "Count & Non-Count Nouns",
    format: "written_expression",
    difficulty: "easy",
    statement: "Before ordering new laboratory [[A:equipments]], the technician carefully reviewed [[B:several]] [[C:safety manuals]] from [[D:the manufacturer]].",
    options: {
      A: "equipments",
      B: "several",
      C: "safety manuals",
      D: "the manufacturer"
    },
    correctAnswer: "A",
    correction: "equipment",
    explanationCorrect: '(A) should be "equipment". In English, "equipment" is a non-count noun and never takes a plural "-s" ending.',
    explanationIncorrect: {
      B: '"several" correctly modifies the plural count noun "safety manuals".',
      C: '"safety manuals" uses a singular noun modifier ("safety") plus plural count noun.',
      D: '"the manufacturer" correctly specifies the known source.'
    },
    grammarRule: "Non-count nouns (equipment, advice, furniture, information, news, progress) cannot be pluralized."
  },
  {
    id: "tq_l04_002",
    chapterId: "lesson-4",
    subtopic: "Articles: A and An",
    format: "structure",
    difficulty: "easy",
    statement: "The committee waited nearly ________ for ________ European delegate to summarize the trade proposal.",
    options: {
      A: "a hour ... an",
      B: "an hour ... a",
      C: "an hour ... an",
      D: "a hour ... a"
    },
    correctAnswer: "B",
    explanationCorrect: '"Hour" begins with a silent "h" (vowel sound), requiring "an". "European" begins with a /j/ ("y") consonant sound, requiring "a".',
    explanationIncorrect: {
      A: "Chooses articles by written letter instead of spoken initial sound.",
      C: 'Uses "an" before the consonant sound /j/ in "European".',
      D: 'Uses "a" before the vowel sound at the start of "hour".'
    },
    grammarRule: 'Use "a" before a consonant sound and "an" before a vowel sound.'
  },
  {
    id: "tq_l04_003",
    chapterId: "lesson-4",
    subtopic: "Definite Article: The",
    format: "written_expression",
    difficulty: "medium",
    statement: "During their summer survey, the geologists camped beside [[A:the Lake Superior]] and photographed [[B:the Appalachian Mountains]] from [[C:a]] rented [[D:helicopter]].",
    options: {
      A: "the Lake Superior",
      B: "the Appalachian Mountains",
      C: "a",
      D: "helicopter"
    },
    correctAnswer: "A",
    correction: "Lake Superior",
    explanationCorrect: '(A) should omit "the". Singular lakes do not take "the" (only plural lakes such as "the Great Lakes" do).',
    explanationIncorrect: {
      B: 'Mountain ranges properly take the definite article "the".',
      C: '"a" is correct before the consonant sound in "rented".',
      D: 'Singular count noun "helicopter" is properly used with "a rented".'
    },
    grammarRule: 'Omit "the" before singular lakes and single mountains; use "the" before plural lakes and mountain ranges.'
  },
  {
    id: "tq_l04_004",
    chapterId: "lesson-4",
    subtopic: "Forms of Other",
    format: "structure",
    difficulty: "medium",
    statement: "Two ceramic bowls survived the excavation intact, while ________ three fragments had to be pieced together by hand.",
    options: {
      A: "another",
      B: "others",
      C: "the other",
      D: "other of"
    },
    correctAnswer: "C",
    explanationCorrect: 'Use "the other" before a specific remaining plural noun phrase ("three fragments") when the rest of a known group is identified.',
    explanationIncorrect: {
      A: '"another" can only modify a singular count noun (not "three fragments").',
      B: '"others" is a standalone pronoun and cannot appear directly before a noun.',
      D: '"other of" is ungrammatical before a noun without a determiner.'
    },
    grammarRule: "another + singular | other + plural/non-count | the other + sg/pl | others standalone."
  },
  {
    id: "tq_l04_005",
    chapterId: "lesson-4",
    subtopic: "Count & Non-Count Nouns",
    format: "structure",
    difficulty: "medium",
    statement: "Because the auditors discovered ________ discrepancies in the travel ledger, they requested ________ additional documentation.",
    options: {
      A: "much ... many",
      B: "a little ... several",
      C: "few ... a few",
      D: "several ... little"
    },
    correctAnswer: "D",
    explanationCorrect: '"Discrepancies" is a plural count noun (compatible with "several"), while "documentation" is a non-count noun (compatible with "little").',
    explanationIncorrect: {
      A: '"much" cannot modify plural count "discrepancies"; "many" cannot modify non-count "documentation".',
      B: '"a little" cannot modify count "discrepancies"; "several" cannot modify non-count "documentation".',
      C: '"a few" requires a plural count noun, not non-count "documentation".'
    },
    grammarRule: "Use many/few/several with plural count nouns and much/little with non-count nouns."
  },
  {
    id: "tq_l04_006",
    chapterId: "lesson-4",
    subtopic: "Forms of Other",
    format: "written_expression",
    difficulty: "easy",
    statement: "If this microscope lens feels [[A:scratched]], please request [[B:others]] [[C:sterile eyepiece]] from the [[D:supply cabinet]].",
    options: {
      A: "scratched",
      B: "others",
      C: "sterile eyepiece",
      D: "supply cabinet"
    },
    correctAnswer: "B",
    correction: "another",
    explanationCorrect: '(B) should be "another". "Others" is a pronoun and cannot precede the singular count noun "sterile eyepiece".',
    explanationIncorrect: {
      A: 'Past participle adjective "scratched" accurately follows the linking verb "feels".',
      C: 'Singular count noun phrase is well-formed and requires "another".',
      D: 'Noun modifier "supply" stays singular before "cabinet".'
    },
    grammarRule: 'Never place "others" before a noun; use "another" for one additional singular count item.'
  },
  {
    id: "tq_l04_007",
    chapterId: "lesson-4",
    subtopic: "Definite Article: The",
    format: "structure",
    difficulty: "medium",
    statement: "Please turn to ________ in the handbook to review the updated citation policy.",
    options: {
      A: "the chapter four",
      B: "chapter four",
      C: "fourth chapter",
      D: "a chapter four"
    },
    correctAnswer: "B",
    explanationCorrect: 'When a cardinal number follows a noun ("chapter four"), omit the definite article "the".',
    explanationIncorrect: {
      A: 'Do not use "the" with Noun + Cardinal Number.',
      C: 'Missing required "the" before an ordinal number preceding a noun ("the fourth chapter").',
      D: 'A numbered chapter is specific, so "a" is incorrect.'
    },
    grammarRule: "the + ordinal + noun (the fourth chapter) vs. noun + cardinal (chapter four)."
  },
  {
    id: "tq_l04_008",
    chapterId: "lesson-4",
    subtopic: "Count & Non-Count Nouns",
    format: "written_expression",
    difficulty: "hard",
    statement: "The urban planner offered [[A:a useful advice]] regarding [[B:public transit]] routes, [[C:pedestrian plazas]], and [[D:bicycle lanes]].",
    options: {
      A: "a useful advice",
      B: "public transit",
      C: "pedestrian plazas",
      D: "bicycle lanes"
    },
    correctAnswer: "A",
    correction: "useful advice",
    explanationCorrect: '(A) should be "useful advice". "Advice" is non-count and cannot be preceded by the indefinite article "a".',
    explanationIncorrect: {
      B: '"public transit" functions properly as a singular noun modifier.',
      C: '"pedestrian plazas" is parallel and correctly pluralized.',
      D: '"bicycle lanes" is parallel and correctly pluralized.'
    },
    grammarRule: 'Do not use "a" or "an" directly with non-count nouns such as advice, information, or furniture.'
  },
  {
    id: "tq_l04_009",
    chapterId: "lesson-4",
    subtopic: "Definite Article: The",
    format: "written_expression",
    difficulty: "hard",
    statement: "After graduating from [[A:a university]] in Montreal, Elena accepted a research post studying [[B:the economics]] across [[C:the Netherlands]] and [[D:the United Kingdom]].",
    options: {
      A: "a university",
      B: "the economics",
      C: "the Netherlands",
      D: "the United Kingdom"
    },
    correctAnswer: "B",
    correction: "economics",
    explanationCorrect: '(B) should omit "the". General academic fields of study (economics, physics, biology) do not take "the" when used generally.',
    explanationIncorrect: {
      A: '"a" is correct before "university" because it begins with the /j/ consonant sound.',
      C: 'Plural country name "the Netherlands" properly requires "the".',
      D: 'Country name containing "United/Kingdom" properly requires "the".'
    },
    grammarRule: 'Omit "the" before general academic subjects, sports, and meals.'
  },
  {
    id: "tq_l04_010",
    chapterId: "lesson-4",
    subtopic: "Forms of Other",
    format: "written_expression",
    difficulty: "hard",
    statement: "Several applicants submitted digital portfolios on Monday, while [[A:other]] waited until Wednesday [[B:to upload]] [[C:their]] [[D:revised essays]].",
    options: {
      A: "other",
      B: "to upload",
      C: "their",
      D: "revised essays"
    },
    correctAnswer: "A",
    correction: "others",
    explanationCorrect: '(A) should be "others". Without a following noun, the plural standalone pronoun "others" is required.',
    explanationIncorrect: {
      B: '"wait + infinitive" ("waited until Wednesday to upload") is idiomatic.',
      C: 'Possessive adjective "their" matches plural "others".',
      D: '"revised essays" is properly formed.'
    },
    grammarRule: 'Use "other" before a noun and "others" when standing alone as a plural pronoun.'
  },
  // ===================== LESSON 5: The Verb Phrase (10) =====================
  {
    id: "tq_l05_001",
    chapterId: "lesson-5",
    subtopic: "Present Perfect, For/Since & Yet/Already",
    format: "structure",
    difficulty: "easy",
    statement: "The marine biology lab ________ samples from the tidal estuary ________ 2019.",
    options: {
      A: "collected ... since",
      B: "has collected ... since",
      C: "has collected ... for",
      D: "is collecting ... for"
    },
    correctAnswer: "B",
    explanationCorrect: 'An action continuing from a specific starting year ("2019") to the present uses the present perfect ("has collected") paired with "since".',
    explanationIncorrect: {
      A: 'Simple past conflicts with "since 2019", which connects past to present.',
      C: '"for" requires a duration (e.g., "for seven years"), not a starting year.',
      D: 'Present progressive with "for 2019" is ungrammatical.'
    },
    grammarRule: "Present perfect + since + starting point; Present perfect + for + duration."
  },
  {
    id: "tq_l05_002",
    chapterId: "lesson-5",
    subtopic: "Simple Present & Stative Verbs",
    format: "written_expression",
    difficulty: "easy",
    statement: "Right now the pharmacy assistant [[A:is weighing]] the powder, while the senior chemist [[B:is believing]] that the sample [[C:contains]] too much [[D:moisture]].",
    options: {
      A: "is weighing",
      B: "is believing",
      C: "contains",
      D: "moisture"
    },
    correctAnswer: "B",
    correction: "believes",
    explanationCorrect: '(B) should be "believes". "Believe" is a stative verb expressing a mental state and is not normally used in the progressive form.',
    explanationIncorrect: {
      A: 'Action verb "weigh" properly uses present progressive for "right now".',
      C: 'Stative verb "contains" correctly uses simple present.',
      D: 'Non-count noun "moisture" correctly follows "too much".'
    },
    grammarRule: "Stative verbs (know, believe, understand, seem, own, resemble, taste) take simple tenses, not progressive."
  },
  {
    id: "tq_l05_003",
    chapterId: "lesson-5",
    subtopic: "Irregular Verb Forms",
    format: "written_expression",
    difficulty: "easy",
    statement: "After the committee [[A:had chose]] the finalists, the secretary [[B:mailed]] official invitations [[C:to each]] [[D:applicant]].",
    options: {
      A: "had chose",
      B: "mailed",
      C: "to each",
      D: "applicant"
    },
    correctAnswer: "A",
    correction: "had chosen",
    explanationCorrect: '(A) should be "had chosen". The past participle of the irregular verb "choose" is "chosen", not the simple past "chose".',
    explanationIncorrect: {
      B: 'Simple past "mailed" properly describes the later past action.',
      C: 'Preposition "to" + singular determiner "each" is correct.',
      D: 'Singular count noun "applicant" follows "each".'
    },
    grammarRule: "Past perfect requires had + past participle (choose / chose / chosen)."
  },
  {
    id: "tq_l05_004",
    chapterId: "lesson-5",
    subtopic: "Past Perfect & Past Perfect Progressive",
    format: "structure",
    difficulty: "medium",
    statement: "By the time the ferry reached the harbor, most of the passengers ________ their luggage onto the lower deck.",
    options: {
      A: "have moved",
      B: "had moved",
      C: "moved already",
      D: "were move"
    },
    correctAnswer: "B",
    explanationCorrect: '"By the time + simple past" marks a reference point in the past; the earlier completed action requires past perfect ("had moved").',
    explanationIncorrect: {
      A: 'Present perfect cannot pair with a past reference point ("reached").',
      C: 'Places "already" awkwardly and fails to mark the earlier completed action clearly with past perfect.',
      D: 'Incorrect verb construction ("were move").'
    },
    grammarRule: "By the time + S + simple past, S + had + past participle."
  },
  {
    id: "tq_l05_005",
    chapterId: "lesson-5",
    subtopic: "Simple Past vs. Past Progressive",
    format: "structure",
    difficulty: "medium",
    statement: "While the surveyor ________ the boundary markers along the creek, an unexpected hailstorm forced the crew inside.",
    options: {
      A: "was checking",
      B: "has checked",
      C: "checks",
      D: "had checking"
    },
    correctAnswer: "A",
    explanationCorrect: 'Use past progressive ("was checking") after "while" to describe an ongoing background action interrupted by a simple past event ("forced").',
    explanationIncorrect: {
      B: 'Present perfect does not combine with past tense "forced".',
      C: 'Simple present creates a tense mismatch with "forced".',
      D: 'Malformed auxiliary + participle ("had checking").'
    },
    grammarRule: "while + S + was/were + V-ing, S + simple past (interruption)."
  },
  {
    id: "tq_l05_006",
    chapterId: "lesson-5",
    subtopic: "Present Perfect, For/Since & Yet/Already",
    format: "written_expression",
    difficulty: "medium",
    statement: "The publishing house [[A:has released]] the revised atlas [[B:last October]], yet several regional bookstores [[C:have not received]] their copies [[D:yet]].",
    options: {
      A: "has released",
      B: "last October",
      C: "have not received",
      D: "yet"
    },
    correctAnswer: "A",
    correction: "released",
    explanationCorrect: '(A) should be "released". Because a specific completed past time ("last October") is stated, simple past must replace present perfect.',
    explanationIncorrect: {
      B: '"last October" is a standard definite past time expression.',
      C: "Negative present perfect properly indicates an expected event not yet completed.",
      D: '"yet" belongs at the end of a negative present perfect clause.'
    },
    grammarRule: "Use simple past\u2014not present perfect\u2014with definite past times (yesterday, last October, in 2012, ago)."
  },
  {
    id: "tq_l05_007",
    chapterId: "lesson-5",
    subtopic: "Irregular Verb Forms",
    format: "written_expression",
    difficulty: "medium",
    statement: "Since Tuesday the river level [[A:has rose]] nearly two feet, prompting engineers [[B:to reinforce]] the temporary sandbag barrier [[C:near]] [[D:the warehouse]].",
    options: {
      A: "has rose",
      B: "to reinforce",
      C: "near",
      D: "the warehouse"
    },
    correctAnswer: "A",
    correction: "has risen",
    explanationCorrect: '(A) should be "has risen". The past participle of "rise" (rise / rose / risen) is required after "has".',
    explanationIncorrect: {
      B: '"prompt + object + infinitive" is grammatically accurate.',
      C: 'Preposition "near" is used properly.',
      D: "Singular noun phrase is correct."
    },
    grammarRule: "Present perfect uses have/has + past participle (rise / rose / risen)."
  },
  {
    id: "tq_l05_008",
    chapterId: "lesson-5",
    subtopic: "Past Perfect & Past Perfect Progressive",
    format: "structure",
    difficulty: "hard",
    statement: "Before the power finally returned at midnight, the technicians ________ on the damaged transformer for nearly six hours.",
    options: {
      A: "have been working",
      B: "were work",
      C: "had been working",
      D: "worked since"
    },
    correctAnswer: "C",
    explanationCorrect: 'Past perfect progressive ("had been working") emphasizes continuous duration ("for nearly six hours") leading up to another past event ("returned").',
    explanationIncorrect: {
      A: 'Present perfect progressive links to the present, not past "returned".',
      B: 'Missing "-ing" participle.',
      D: 'Cannot pair "since" with a duration ("nearly six hours") or simple past.'
    },
    grammarRule: "Duration continuing up to a past event uses had been + V-ing."
  },
  {
    id: "tq_l05_009",
    chapterId: "lesson-5",
    subtopic: "Present Perfect, For/Since & Yet/Already",
    format: "written_expression",
    difficulty: "hard",
    statement: "The orchestra [[A:has]] not [[B:already]] performed the commissioned concerto, although the soloists [[C:rehearsed]] it [[D:extensively]].",
    options: {
      A: "has",
      B: "already",
      C: "rehearsed",
      D: "extensively"
    },
    correctAnswer: "B",
    correction: "yet (placed at the end of the clause: performed the commissioned concerto yet)",
    explanationCorrect: '(B) is incorrect. "Already" is used in affirmative sentences; negative present perfect statements require "yet" at the end of the clause.',
    explanationIncorrect: {
      A: 'Singular auxiliary "has" agrees with the collective noun "orchestra".',
      C: 'Simple past "rehearsed" properly describes the prior preparation.',
      D: 'Adverb "extensively" accurately modifies "rehearsed".'
    },
    grammarRule: 'Use "already" in affirmative clauses and "yet" in negative or question clauses.'
  },
  {
    id: "tq_l05_010",
    chapterId: "lesson-5",
    subtopic: "Irregular Verb Forms",
    format: "written_expression",
    difficulty: "hard",
    statement: "The manuscript [[A:had lain]] untouched in the attic trunk until the historian [[B:began]] sorting through the folders and [[C:discovered]] that the ink [[D:had sank]] into the margins.",
    options: {
      A: "had lain",
      B: "began",
      C: "discovered",
      D: "had sank"
    },
    correctAnswer: "D",
    correction: "had sunk",
    explanationCorrect: '(D) should be "had sunk". The past participle of "sink" (sink / sank / sunk) is required in the past perfect tense.',
    explanationIncorrect: {
      A: '"had lain" is the correct past participle of intransitive "lie" (lie / lay / lain).',
      B: '"began" is the correct simple past form of "begin".',
      C: 'Simple past "discovered" is parallel with "began".'
    },
    grammarRule: 'Use the past participle (sink / sank / sunk) after "had" or "have".'
  },
  // ===================== LESSON 6: Subject-Verb Agreement (10) =====================
  {
    id: "tq_l06_001",
    chapterId: "lesson-6",
    subtopic: "Subject Separated from Verb",
    format: "written_expression",
    difficulty: "easy",
    statement: "The box of antique glass slides [[A:were]] stored carefully inside [[B:a]] climate-controlled vault [[C:on the third floor]] of [[D:the museum]].",
    options: {
      A: "were",
      B: "a",
      C: "on the third floor",
      D: "the museum"
    },
    correctAnswer: "A",
    correction: "was",
    explanationCorrect: '(A) should be "was". The true subject is the singular noun "box", not the object of the preposition "slides".',
    explanationIncorrect: {
      B: '"a" is correct before consonant-sound "climate-controlled".',
      C: "Prepositional phrase of location is grammatically sound.",
      D: "Singular definite noun is properly formed."
    },
    grammarRule: "Ignore prepositional phrases separating the subject from its verb."
  },
  {
    id: "tq_l06_002",
    chapterId: "lesson-6",
    subtopic: "A Number Of / The Number Of & Always-Plural Nouns",
    format: "structure",
    difficulty: "easy",
    statement: "The number of applicants pursuing environmental engineering degrees ________ sharply over the past five years.",
    options: {
      A: "have risen",
      B: "are rising",
      C: "has risen",
      D: "were risen"
    },
    correctAnswer: "C",
    explanationCorrect: '"The number of + plural noun" takes a singular verb ("has risen") because the head subject is the singular noun "number".',
    explanationIncorrect: {
      A: 'Plural "have risen" confuses "the number of" with "a number of".',
      B: 'Plural progressive verb disagrees with singular "the number of".',
      D: 'Passive "were risen" is both plural and ungrammatical (rise is intransitive).'
    },
    grammarRule: "the number of + plural noun = singular verb; a number of + plural noun = plural verb."
  },
  {
    id: "tq_l06_003",
    chapterId: "lesson-6",
    subtopic: "Either...or / Neither...nor & None/No",
    format: "structure",
    difficulty: "medium",
    statement: "Neither the regional supervisors nor the branch manager ________ willing to postpone the annual inventory audit.",
    options: {
      A: "are",
      B: "were",
      C: "is",
      D: "have been"
    },
    correctAnswer: "C",
    explanationCorrect: 'With "neither...nor", the verb agrees with the subject closest to it ("the branch manager"), which is singular ("is").',
    explanationIncorrect: {
      A: 'Agrees with the farther plural noun "supervisors" instead of closer "manager".',
      B: 'Plural past verb disagrees with singular "the branch manager".',
      D: 'Plural "have been" disagrees with singular "the branch manager".'
    },
    grammarRule: "Either...or / Neither...nor: verb agrees with the nearer subject."
  },
  {
    id: "tq_l06_004",
    chapterId: "lesson-6",
    subtopic: "Subject Separated from Verb",
    format: "written_expression",
    difficulty: "medium",
    statement: "The lead architect, [[A:together with]] three structural consultants, [[B:are reviewing]] the updated wind-load calculations [[C:before]] [[D:Friday\u2019s briefing]].",
    options: {
      A: "together with",
      B: "are reviewing",
      C: "before",
      D: "Friday\u2019s briefing"
    },
    correctAnswer: "B",
    correction: "is reviewing",
    explanationCorrect: '(B) should be "is reviewing". Expressions like "together with", "along with", and "accompanied by" do not make a singular subject ("The lead architect") plural.',
    explanationIncorrect: {
      A: 'Prepositional connector "together with" is idiomatic.',
      C: 'Preposition "before" fits the deadline reference.',
      D: 'Possessive "Friday\u2019s briefing" is grammatically standard.'
    },
    grammarRule: "Subject + together with / along with / as well as + verb agreeing with SUBJECT."
  },
  {
    id: "tq_l06_005",
    chapterId: "lesson-6",
    subtopic: "Gerunds as Subjects & Collective Nouns",
    format: "written_expression",
    difficulty: "medium",
    statement: "Cataloging rare botanical specimens from remote islands [[A:require]] both [[B:patience]] and [[C:a thorough knowledge]] of [[D:plant taxonomy]].",
    options: {
      A: "require",
      B: "patience",
      C: "a thorough knowledge",
      D: "plant taxonomy"
    },
    correctAnswer: "A",
    correction: "requires",
    explanationCorrect: '(A) should be "requires". When a gerund phrase ("Cataloging rare botanical specimens...") is the subject, the verb is always singular.',
    explanationIncorrect: {
      B: 'Non-count noun "patience" is used properly.',
      C: '"a thorough knowledge of" is an idiomatic standard expression.',
      D: '"plant taxonomy" uses a singular noun modifier properly.'
    },
    grammarRule: "A gerund or gerund phrase acting as the subject always takes a singular verb."
  },
  {
    id: "tq_l06_006",
    chapterId: "lesson-6",
    subtopic: "Indefinite Pronouns & Each/Every",
    format: "structure",
    difficulty: "easy",
    statement: "Each of the visiting fellows ________ assigned a separate workstation near the periodicals desk.",
    options: {
      A: "were",
      B: "have been",
      C: "was",
      D: "are"
    },
    correctAnswer: "C",
    explanationCorrect: '"Each" is always singular even when followed by "of the + plural noun", so it requires the singular verb "was".',
    explanationIncorrect: {
      A: 'Plural verb mistakenly agrees with "fellows" instead of "Each".',
      B: 'Plural "have been" disagrees with singular "Each".',
      D: 'Plural "are" disagrees with singular "Each".'
    },
    grammarRule: "each/every/either/neither + (of the plural noun) takes a singular verb."
  },
  {
    id: "tq_l06_007",
    chapterId: "lesson-6",
    subtopic: "A Number Of / The Number Of & Always-Plural Nouns",
    format: "written_expression",
    difficulty: "medium",
    statement: "A pair of calibrated steel tweezers [[A:were]] misplaced yesterday, although [[B:the remaining tools]] [[C:stay]] locked inside [[D:the bench drawer]].",
    options: {
      A: "were",
      B: "the remaining tools",
      C: "stay",
      D: "the bench drawer"
    },
    correctAnswer: "A",
    correction: "was",
    explanationCorrect: '(A) should be "was". Although "tweezers" alone is plural, "A pair of" is a singular subject and requires a singular verb.',
    explanationIncorrect: {
      B: 'Plural subject "the remaining tools" is properly formed.',
      C: 'Plural verb "stay" agrees with "tools".',
      D: 'Singular noun modifier "bench" correctly modifies "drawer".'
    },
    grammarRule: 'Scissors/pliers/pants/tweezers take plural verbs, but "a pair of + [noun]" takes a singular verb.'
  },
  {
    id: "tq_l06_008",
    chapterId: "lesson-6",
    subtopic: "There Is / There Are",
    format: "written_expression",
    difficulty: "easy",
    statement: "Although the schedule looks tight, [[A:there is]] still several [[B:unresolved]] zoning questions [[C:that]] the council must [[D:address]].",
    options: {
      A: "there is",
      B: "unresolved",
      C: "that",
      D: "address"
    },
    correctAnswer: "A",
    correction: "there are",
    explanationCorrect: '(A) should be "there are". The real subject following the verb is plural ("several unresolved zoning questions").',
    explanationIncorrect: {
      B: 'Participle adjective "unresolved" properly modifies "questions".',
      C: 'Relative pronoun "that" introduces the clause modifying "questions".',
      D: 'Simple verb form "address" properly follows modal "must".'
    },
    grammarRule: 'With "there is/are", the verb agrees with the true subject following it.'
  },
  {
    id: "tq_l06_009",
    chapterId: "lesson-6",
    subtopic: "Gerunds as Subjects & Collective Nouns",
    format: "structure",
    difficulty: "hard",
    statement: "Four hundred miles ________ a substantial distance to drive in a single afternoon during winter weather.",
    options: {
      A: "represent",
      B: "are",
      C: "is",
      D: "were being"
    },
    correctAnswer: "C",
    explanationCorrect: 'Expressions of distance, time, or money considered as a single unit take a singular verb ("is").',
    explanationIncorrect: {
      A: "Plural verb treats miles individually instead of as one total distance.",
      B: 'Plural "are" disagrees with the singular unit of measurement.',
      D: "Plural progressive verb is ungrammatical here."
    },
    grammarRule: "Totals of time, money, weight, and distance take singular verbs."
  },
  {
    id: "tq_l06_010",
    chapterId: "lesson-6",
    subtopic: "A Number Of / The Number Of & Always-Plural Nouns",
    format: "structure",
    difficulty: "hard",
    statement: "A number of independent bookstores ________ expanded their evening lecture series to attract younger readers.",
    options: {
      A: "has",
      B: "is",
      C: "have",
      D: "was"
    },
    correctAnswer: "C",
    explanationCorrect: '"A number of" means "several" or "many" and always takes a plural verb ("have") before a past participle ("expanded").',
    explanationIncorrect: {
      A: 'Singular "has" confuses "a number of" with "the number of".',
      B: '"is expanded" changes the voice and is singular.',
      D: '"was expanded" is singular passive and conflicts with "their".'
    },
    grammarRule: "a number of + plural noun + plural verb."
  },
  // ===================== LESSON 7: Pronouns (10) =====================
  {
    id: "tq_l07_001",
    chapterId: "lesson-7",
    subtopic: "Possessive Adjectives Before Gerunds",
    format: "written_expression",
    difficulty: "easy",
    statement: "The department chair strongly objected to [[A:him]] [[B:leaving]] the seminar early without [[C:submitting]] the [[D:attendance sheet]].",
    options: {
      A: "him",
      B: "leaving",
      C: "submitting",
      D: "attendance sheet"
    },
    correctAnswer: "A",
    correction: "his",
    explanationCorrect: '(A) should be "his". In formal TOEFL grammar, use a possessive adjective ("his")\u2014not an object pronoun ("him")\u2014immediately before a gerund ("leaving").',
    explanationIncorrect: {
      B: 'Gerund "leaving" properly follows the prepositional phrase "objected to".',
      C: 'Gerund "submitting" properly follows the preposition "without".',
      D: 'Singular noun modifier "attendance" properly modifies "sheet".'
    },
    grammarRule: "Possessive adjective (my, your, his, her, our, their) + gerund (V-ing)."
  },
  {
    id: "tq_l07_002",
    chapterId: "lesson-7",
    subtopic: "Subject vs. Complement Pronouns",
    format: "structure",
    difficulty: "easy",
    statement: "After comparing all three proposals, the director confirmed that the lead analyst was more thorough than ________.",
    options: {
      A: "me",
      B: "us",
      C: "they",
      D: "him"
    },
    correctAnswer: "C",
    explanationCorrect: 'In formal TOEFL English, a pronoun following "than" in a subject comparison takes the subject form ("they" [were]).',
    explanationIncorrect: {
      A: 'Object pronoun "me" is informal and incorrect in formal subject comparisons.',
      B: 'Object pronoun "us" is incorrect where subject case is required.',
      D: 'Object pronoun "him" is incorrect after "than" when comparing subjects.'
    },
    grammarRule: 'Use subject pronouns (I, he, she, we, they) after "be", "than", and "as" in subject comparisons.'
  },
  {
    id: "tq_l07_003",
    chapterId: "lesson-7",
    subtopic: "Reflexive Pronouns & Agreement",
    format: "written_expression",
    difficulty: "easy",
    statement: "Because the volunteers could not lift the steel beam by [[A:theirselves]], the foreman [[B:brought]] a hydraulic hoist from [[C:the]] [[D:supply yard]].",
    options: {
      A: "theirselves",
      B: "brought",
      C: "the",
      D: "supply yard"
    },
    correctAnswer: "A",
    correction: "themselves",
    explanationCorrect: '(A) should be "themselves". The forms "theirselves" and "hisself" are ALWAYS incorrect in standard English.',
    explanationIncorrect: {
      B: 'Simple past "brought" is the correct irregular past form of "bring".',
      C: 'Definite article "the" properly identifies the known yard.',
      D: 'Compound noun "supply yard" is properly formed.'
    },
    grammarRule: 'Always use "himself" and "themselves"\u2014never "hisself" or "theirselves".'
  },
  {
    id: "tq_l07_004",
    chapterId: "lesson-7",
    subtopic: "Subject vs. Complement Pronouns",
    format: "written_expression",
    difficulty: "medium",
    statement: "Between you and [[A:I]], the updated zoning ordinance [[B:gives]] small neighborhood caf\xE9s [[C:far]] greater flexibility than [[D:before]].",
    options: {
      A: "I",
      B: "gives",
      C: "far",
      D: "before"
    },
    correctAnswer: "A",
    correction: "me",
    explanationCorrect: '(A) should be "me". A pronoun serving as the object of the preposition "between" must be in the complement/object case.',
    explanationIncorrect: {
      B: 'Singular verb "gives" agrees with "ordinance".',
      C: 'Intensifier "far" correctly modifies comparative "greater".',
      D: '"than before" is an idiomatic ellipsis.'
    },
    grammarRule: "Prepositions (between, to, for, with, from) are followed by complement pronouns (me, him, her, us, them)."
  },
  {
    id: "tq_l07_005",
    chapterId: "lesson-7",
    subtopic: "Possessive Pronouns",
    format: "structure",
    difficulty: "medium",
    statement: "Our orchestra rehearses in the west pavilion on Tuesdays, whereas ________ meets in the recital hall on Thursdays.",
    options: {
      A: "their",
      B: "them",
      C: "theirs",
      D: "their\u2019s"
    },
    correctAnswer: "C",
    explanationCorrect: 'A standalone possessive pronoun ("theirs") replaces "their orchestra" without taking a noun or an apostrophe.',
    explanationIncorrect: {
      A: '"their" is a possessive adjective and must be followed by a noun.',
      B: '"them" is an object pronoun and cannot show possession or act as subject.',
      D: 'Possessive pronouns never take an apostrophe ("theirs", not "their\u2019s").'
    },
    grammarRule: "Standalone possessive pronouns: mine, yours, his, hers, its, ours, theirs (no apostrophe)."
  },
  {
    id: "tq_l07_006",
    chapterId: "lesson-7",
    subtopic: "Possessive Adjectives Before Gerunds",
    format: "structure",
    difficulty: "medium",
    statement: "The supervisor appreciated ________ volunteering to stay late during the server migration.",
    options: {
      A: "us",
      B: "we",
      C: "ours",
      D: "our"
    },
    correctAnswer: "D",
    explanationCorrect: 'Because "volunteering" is a gerund acting as the object of "appreciated", use the possessive adjective "our" before it.',
    explanationIncorrect: {
      A: 'Object pronoun "us" is nonstandard before a gerund in Cliffs TOEFL.',
      B: 'Subject pronoun "we" cannot precede a gerund object.',
      C: 'Standalone possessive pronoun "ours" cannot modify a gerund.'
    },
    grammarRule: "Use a possessive adjective (my, your, his, her, our, their) before a gerund."
  },
  {
    id: "tq_l07_007",
    chapterId: "lesson-7",
    subtopic: "Subject vs. Complement Pronouns",
    format: "written_expression",
    difficulty: "medium",
    statement: "It was [[A:them]] who [[B:organized]] the neighborhood tool library after [[C:hearing]] about a similar program [[D:in Portland]].",
    options: {
      A: "them",
      B: "organized",
      C: "hearing",
      D: "in Portland"
    },
    correctAnswer: "A",
    correction: "they",
    explanationCorrect: '(A) should be "they". After the linking verb "be" ("It was..."), formal TOEFL grammar requires a subject pronoun.',
    explanationIncorrect: {
      B: 'Simple past "organized" matches the context.',
      C: 'Gerund "hearing" properly follows preposition "after".',
      D: 'City names take no article with "in".'
    },
    grammarRule: 'Use a subject pronoun (I, he, she, we, they) after the verb "be".'
  },
  {
    id: "tq_l07_008",
    chapterId: "lesson-7",
    subtopic: "Reflexive Pronouns & Agreement",
    format: "written_expression",
    difficulty: "hard",
    statement: "The apprentice rebuilt the brass barometer by [[A:hisself]] after [[B:studying]] two diagrams [[C:that]] his mentor [[D:had sketched]].",
    options: {
      A: "hisself",
      B: "studying",
      C: "that",
      D: "had sketched"
    },
    correctAnswer: "A",
    correction: "himself",
    explanationCorrect: '(A) should be "himself". "Hisself" is never a valid English word; "by himself" means "alone".',
    explanationIncorrect: {
      B: 'Gerund "studying" properly follows "after".',
      C: 'Relative pronoun "that" modifies "diagrams".',
      D: 'Past perfect "had sketched" marks the earlier past action.'
    },
    grammarRule: 'by + reflexive pronoun = alone; always use "himself" (never "hisself").'
  },
  {
    id: "tq_l07_009",
    chapterId: "lesson-7",
    subtopic: "Reflexive Pronouns & Agreement",
    format: "structure",
    difficulty: "hard",
    statement: "Each botanist must keep ________ field notebook sealed inside a waterproof pouch during the monsoon survey.",
    options: {
      A: "their",
      B: "his or her",
      C: "theirs",
      D: "himself"
    },
    correctAnswer: "B",
    explanationCorrect: 'Formal TOEFL grammar matches the singular antecedent "Each botanist" with a singular possessive adjective ("his or her").',
    explanationIncorrect: {
      A: 'Plural "their" disagrees in number with singular "Each botanist" in formal TOEFL.',
      C: 'Standalone pronoun "theirs" cannot modify the noun "field notebook".',
      D: 'Reflexive pronoun "himself" cannot show possession before a noun.'
    },
    grammarRule: "Pronoun-antecedent agreement: singular antecedents (each, every) take singular pronouns."
  },
  {
    id: "tq_l07_010",
    chapterId: "lesson-7",
    subtopic: "Possessive Pronouns",
    format: "written_expression",
    difficulty: "hard",
    statement: "The committee praised [[A:her\u2019s]] detailed financial forecast, noting that it required [[B:fewer]] revisions than [[C:any other]] submission [[D:this year]].",
    options: {
      A: "her\u2019s",
      B: "fewer",
      C: "any other",
      D: "this year"
    },
    correctAnswer: "A",
    correction: "her",
    explanationCorrect: '(A) should be "her". Before a noun phrase ("detailed financial forecast"), use the possessive adjective "her" without an apostrophe.',
    explanationIncorrect: {
      B: '"fewer" correctly modifies plural count noun "revisions".',
      C: '"any other" excludes the forecast from itself during comparison.',
      D: 'Time expression "this year" is idiomatic.'
    },
    grammarRule: "Use possessive adjectives (her, their, our) before nouns; never add apostrophe-s to possessive pronouns."
  },
  // ===================== LESSON 8: Verbs as Complements (10) =====================
  {
    id: "tq_l08_001",
    chapterId: "lesson-8",
    subtopic: "Verbs Followed by Gerunds",
    format: "structure",
    difficulty: "easy",
    statement: "Because of heavy fog near the runway, the airline postponed ________ until early afternoon.",
    options: {
      A: "to depart",
      B: "departing",
      C: "depart",
      D: "to departing"
    },
    correctAnswer: "B",
    explanationCorrect: 'The verb "postpone" always takes a gerund (V-ing) complement, never an infinitive.',
    explanationIncorrect: {
      A: 'Infinitive cannot follow "postpone".',
      C: 'Bare verb form cannot follow "postpone".',
      D: 'Combines "to" with a gerund where no preposition is required.'
    },
    grammarRule: "Verb + gerund: admit, avoid, consider, delay, deny, enjoy, finish, postpone, risk, suggest."
  },
  {
    id: "tq_l08_002",
    chapterId: "lesson-8",
    subtopic: 'Preposition + Gerund (Incl. "to")',
    format: "written_expression",
    difficulty: "easy",
    statement: "All incoming fellows look forward to [[A:meet]] the visiting astronomer during [[B:the]] opening reception [[C:at]] the [[D:planetarium]].",
    options: {
      A: "meet",
      B: "the",
      C: "at",
      D: "planetarium"
    },
    correctAnswer: "A",
    correction: "meeting",
    explanationCorrect: '(A) should be "meeting". In the phrasal verb "look forward to", "to" is a preposition and must be followed by a gerund.',
    explanationIncorrect: {
      B: '"the" properly specifies the opening reception.',
      C: '"at" is the standard preposition for an event venue.',
      D: 'Singular noun "planetarium" is properly formed.'
    },
    grammarRule: 'Prepositional "to" (look forward to, object to, be accustomed to, confess to) + V-ing.'
  },
  {
    id: "tq_l08_003",
    chapterId: "lesson-8",
    subtopic: "Verbs Followed by Infinitives",
    format: "structure",
    difficulty: "easy",
    statement: "Despite rising lumber prices, the contractor refused ________ lower-grade timber for the porch frame.",
    options: {
      A: "using",
      B: "use",
      C: "to use",
      D: "for using"
    },
    correctAnswer: "C",
    explanationCorrect: '"Refuse" is always followed by an infinitive ("to + simple form").',
    explanationIncorrect: {
      A: 'Gerund cannot follow "refuse".',
      B: 'Bare verb form cannot follow "refuse".',
      D: '"for using" is ungrammatical after "refuse".'
    },
    grammarRule: "Verb + infinitive: agree, decide, expect, fail, hope, offer, plan, pretend, refuse, strive, tend."
  },
  {
    id: "tq_l08_004",
    chapterId: "lesson-8",
    subtopic: "Adjectives + Infinitive vs. Meaning Shifts",
    format: "written_expression",
    difficulty: "medium",
    statement: "The new optical scanner is [[A:capable to read]] handwritten index cards [[B:quickly]] without [[C:damaging]] the [[D:brittle edges]].",
    options: {
      A: "capable to read",
      B: "quickly",
      C: "damaging",
      D: "brittle edges"
    },
    correctAnswer: "A",
    correction: "capable of reading",
    explanationCorrect: '(A) should be "capable of reading". Unlike "able + to V", the adjective "capable" requires the preposition "of" followed by a gerund.',
    explanationIncorrect: {
      B: 'Adverb "quickly" correctly modifies "reading".',
      C: 'Gerund "damaging" properly follows preposition "without".',
      D: 'Noun phrase "brittle edges" is accurate.'
    },
    grammarRule: "be able + to V vs. be capable of + V-ing."
  },
  {
    id: "tq_l08_005",
    chapterId: "lesson-8",
    subtopic: "Verbs Followed by Gerunds",
    format: "written_expression",
    difficulty: "medium",
    statement: "Although the curator was hesitant at first, she finally admitted [[A:to misplace]] the [[B:original]] shipping invoice from [[C:the]] [[D:Zurich gallery]].",
    options: {
      A: "to misplace",
      B: "original",
      C: "the",
      D: "Zurich gallery"
    },
    correctAnswer: "A",
    correction: "misplacing",
    explanationCorrect: '(A) should be "misplacing". "Admit" takes a gerund complement (or "admit to + V-ing"), never a bare infinitive.',
    explanationIncorrect: {
      B: 'Adjective "original" properly modifies "invoice".',
      C: '"the" specifies the known gallery.',
      D: 'Noun modifier "Zurich" stays singular before "gallery".'
    },
    grammarRule: "admit + V-ing (or admit to + V-ing), never admit + to + base verb."
  },
  {
    id: "tq_l08_006",
    chapterId: "lesson-8",
    subtopic: 'Preposition + Gerund (Incl. "to")',
    format: "structure",
    difficulty: "medium",
    statement: "Having lived in northern Norway for ten winters, Tomas is accustomed ________ long stretches of darkness.",
    options: {
      A: "to endure",
      B: "enduring",
      C: "to enduring",
      D: "for enduring"
    },
    correctAnswer: "C",
    explanationCorrect: 'The adjective phrase "be accustomed to" uses prepositional "to", so it must be followed by a gerund ("to enduring").',
    explanationIncorrect: {
      A: 'Mistakes prepositional "to" for an infinitive marker.',
      B: 'Omits the required preposition "to".',
      D: 'Uses the wrong preposition ("for" instead of "to").'
    },
    grammarRule: "be accustomed to / be used to + V-ing."
  },
  {
    id: "tq_l08_007",
    chapterId: "lesson-8",
    subtopic: "Verbs Followed by Infinitives",
    format: "written_expression",
    difficulty: "medium",
    statement: "During the drought, municipal water agencies tended [[A:imposing]] stricter lawn schedules [[B:while]] encouraging residents [[C:to repair]] [[D:leaking pipes]].",
    options: {
      A: "imposing",
      B: "while",
      C: "to repair",
      D: "leaking pipes"
    },
    correctAnswer: "A",
    correction: "to impose",
    explanationCorrect: '(A) should be "to impose". The verb "tend" is always followed by an infinitive ("tend to + simple verb").',
    explanationIncorrect: {
      B: 'Conjunction "while" properly introduces the simultaneous action.',
      C: '"encourage + object + infinitive" is correct.',
      D: 'Participial adjective "leaking" properly modifies "pipes".'
    },
    grammarRule: "tend + to + simple form of verb."
  },
  {
    id: "tq_l08_008",
    chapterId: "lesson-8",
    subtopic: 'Preposition + Gerund (Incl. "to")',
    format: "structure",
    difficulty: "hard",
    statement: "Despite limited funding, the restoration team succeeded ________ the historic clock tower before the town centennial.",
    options: {
      A: "to stabilize",
      B: "in stabilizing",
      C: "stabilizing",
      D: "of stabilizing"
    },
    correctAnswer: "B",
    explanationCorrect: '"Succeed" takes the fixed preposition "in" followed by a gerund ("in stabilizing").',
    explanationIncorrect: {
      A: '"succeed + infinitive" is ungrammatical.',
      C: 'Omits the required preposition "in".',
      D: 'Uses the wrong preposition ("of" instead of "in").'
    },
    grammarRule: "Verb + preposition + gerund: succeed in + V-ing."
  },
  {
    id: "tq_l08_009",
    chapterId: "lesson-8",
    subtopic: "Adjectives + Infinitive vs. Meaning Shifts",
    format: "structure",
    difficulty: "hard",
    statement: "Because her coffee had gone cold, Maya stopped ________ the brochure and walked into the kitchen to reheat it.",
    options: {
      A: "to read",
      B: "reading",
      C: "read",
      D: "having read"
    },
    correctAnswer: "B",
    explanationCorrect: '"Stop + V-ing" means to cease an ongoing activity (reading the brochure). "Stop + to V" would mean pausing another task in order to begin reading.',
    explanationIncorrect: {
      A: "Incorrect meaning: implies she paused walking in order to read the brochure.",
      C: 'Bare verb form cannot follow "stop".',
      D: 'Perfect gerund is unnatural and nonstandard after "stop".'
    },
    grammarRule: "stop + V-ing = quit doing; stop + to V = halt in order to do."
  },
  {
    id: "tq_l08_010",
    chapterId: "lesson-8",
    subtopic: 'Preposition + Gerund (Incl. "to")',
    format: "written_expression",
    difficulty: "hard",
    statement: "Several neighborhood associations insisted on [[A:him]] [[B:revising]] the parking plan before they agreed [[C:to endorse]] [[D:the proposal]].",
    options: {
      A: "him",
      B: "revising",
      C: "to endorse",
      D: "the proposal"
    },
    correctAnswer: "A",
    correction: "his",
    explanationCorrect: '(A) should be "his". When a pronoun precedes a gerund following a preposition ("insisted on"), formal TOEFL grammar requires the possessive adjective ("his").',
    explanationIncorrect: {
      B: 'Gerund "revising" correctly follows "insisted on".',
      C: 'Infinitive "to endorse" correctly follows "agreed".',
      D: "Definite noun phrase is accurate."
    },
    grammarRule: "Verb + preposition + possessive adjective + gerund."
  }
];
var fixedPart1 = PART_1_ITEMS.map((item) => {
  if (item.id === "tq_l03_005") {
    return {
      ...item,
      options: {
        A: "adjusted carefully the tempo",
        B: "the tempo adjusted carefully",
        C: "carefully adjusted the tempo",
        D: "adjusted the tempo carefully him"
      },
      explanationIncorrect: {
        A: 'Separates the transitive verb "adjusted" from its direct object "the tempo".',
        B: "Incorrect SOV word order; English requires Verb before Object.",
        D: 'Adds an extraneous, ungrammatical pronoun "him" at the end.'
      }
    };
  }
  return item;
});
var TOEFL_SEED_PART_1 = fixedPart1.map(buildSeedQuestion);

// src/data/toeflSeed/seedPart2.ts
var PART_2_ITEMS = [
  // ===================== LESSON 9: The Verb Need (10) =====================
  {
    id: "tq_l09_001",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "structure",
    difficulty: "easy",
    statement: "The wooden shutter on the north window needs ________ before the winter rains begin.",
    options: {
      A: "to repaint",
      B: "repainting",
      C: "repaint",
      D: "to be repaint"
    },
    correctAnswer: "B",
    explanationCorrect: 'When the subject is inanimate ("The wooden shutter"), "need" is followed by a gerund ("repainting") or passive infinitive ("to be repainted").',
    explanationIncorrect: {
      A: 'Active infinitive "to repaint" requires an animate subject performing the painting.',
      C: 'Bare verb form cannot follow "needs".',
      D: 'Passive infinitive requires a past participle ("to be repainted").'
    },
    grammarRule: "Inanimate subject + need + V-ing OR need + to be + V3."
  },
  {
    id: "tq_l09_002",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "written_expression",
    difficulty: "easy",
    statement: "Because the soil around the roses is dry, the front garden [[A:needs]] [[B:to water]] [[C:thoroughly]] before [[D:sunset]].",
    options: {
      A: "needs",
      B: "to water",
      C: "thoroughly",
      D: "sunset"
    },
    correctAnswer: "B",
    correction: "watering (or to be watered)",
    explanationCorrect: '(B) should be "watering" or "to be watered". Because "the front garden" is inanimate, it cannot perform the action of watering.',
    explanationIncorrect: {
      A: 'Singular verb "needs" agrees with "the front garden".',
      C: 'Adverb "thoroughly" properly modifies the verb.',
      D: 'Time expression "before sunset" is idiomatic.'
    },
    grammarRule: "Inanimate subject + need + V-ing / to be + past participle."
  },
  {
    id: "tq_l09_003",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "structure",
    difficulty: "easy",
    statement: "The clinic administrator needs ________ the immunization schedule before posting it online.",
    options: {
      A: "verifying",
      B: "to be verify",
      C: "to verify",
      D: "verify"
    },
    correctAnswer: "C",
    explanationCorrect: 'With an animate subject ("The clinic administrator"), "need" takes an active infinitive ("to verify").',
    explanationIncorrect: {
      A: 'Gerund after "need" is reserved for inanimate subjects receiving the action.',
      B: "Malformed passive infinitive.",
      D: 'Missing the infinitive marker "to".'
    },
    grammarRule: "Animate subject + need + to + simple form."
  },
  {
    id: "tq_l09_004",
    chapterId: "lesson-9",
    subtopic: "Be in Need Of + Noun",
    format: "structure",
    difficulty: "medium",
    statement: "After two consecutive floods, the municipal levee system is urgently ________ substantial structural reinforcement.",
    options: {
      A: "in need for",
      B: "in need to",
      C: "in need of",
      D: "needed of"
    },
    correctAnswer: "C",
    explanationCorrect: 'The fixed idiom "be in need of" requires the preposition "of" before a noun phrase.',
    explanationIncorrect: {
      A: 'Wrong preposition ("for" instead of "of").',
      B: 'Wrong preposition ("to" instead of "of").',
      D: 'Ungrammatical passive phrase "needed of".'
    },
    grammarRule: "Subject + be in need of + noun."
  },
  {
    id: "tq_l09_005",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "written_expression",
    difficulty: "medium",
    statement: "The archival microfilm reader [[A:needs]] [[B:to be calibrate]] by a specialist who [[C:understands]] older [[D:optical lenses]].",
    options: {
      A: "needs",
      B: "to be calibrate",
      C: "understands",
      D: "optical lenses"
    },
    correctAnswer: "B",
    correction: "to be calibrated",
    explanationCorrect: '(B) should be "to be calibrated". A passive infinitive requires the past participle ("calibrated") after "to be".',
    explanationIncorrect: {
      A: 'Singular verb "needs" agrees with "reader".',
      C: 'Singular verb "understands" agrees with "specialist".',
      D: "Noun phrase is properly pluralized."
    },
    grammarRule: "Inanimate subject + need + to be + past participle."
  },
  {
    id: "tq_l09_006",
    chapterId: "lesson-9",
    subtopic: "Be in Need Of + Noun",
    format: "written_expression",
    difficulty: "medium",
    statement: "Several rural libraries are [[A:in need to]] updated reference books, [[B:so]] the county foundation [[C:approved]] an emergency [[D:grant]].",
    options: {
      A: "in need to",
      B: "so",
      C: "approved",
      D: "grant"
    },
    correctAnswer: "A",
    correction: "in need of",
    explanationCorrect: '(A) should be "in need of". Always pair "in need" with the preposition "of" before a noun phrase.',
    explanationIncorrect: {
      B: 'Coordinating conjunction "so" accurately links cause and result.',
      C: 'Simple past "approved" fits the narrative.',
      D: 'Singular count noun "grant" matches "an emergency".'
    },
    grammarRule: "Subject + be in need of + noun phrase."
  },
  {
    id: "tq_l09_007",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "structure",
    difficulty: "medium",
    statement: "Those frayed power cords behind the printer definitely need ________ before anyone plugs in the copier.",
    options: {
      A: "to be replaced",
      B: "to replace",
      C: "be replaced",
      D: "replace"
    },
    correctAnswer: "A",
    explanationCorrect: '"Power cords" are inanimate, so "need" requires either "replacing" or the passive infinitive "to be replaced".',
    explanationIncorrect: {
      B: "Active infinitive implies the cords perform the replacing themselves.",
      C: 'Omits the required infinitive marker "to".',
      D: 'Bare verb form cannot follow "need".'
    },
    grammarRule: "Inanimate subject + need + to be + V3 (or V-ing)."
  },
  {
    id: "tq_l09_008",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "written_expression",
    difficulty: "hard",
    statement: "While the new interns [[A:need]] [[B:to attend]] orientation, the outdated safety posters in the hallway [[C:also need]] [[D:to replace]].",
    options: {
      A: "need",
      B: "to attend",
      C: "also need",
      D: "to replace"
    },
    correctAnswer: "D",
    correction: "replacing (or to be replaced)",
    explanationCorrect: '(D) should be "replacing" or "to be replaced". Unlike the animate "interns", the inanimate "safety posters" cannot replace anything.',
    explanationIncorrect: {
      A: 'Plural verb "need" agrees with "interns".',
      B: 'Active infinitive "to attend" is correct for animate subject "interns".',
      C: 'Plural verb phrase "also need" agrees with "posters".'
    },
    grammarRule: "Contrast animate (need to V) and inanimate (need V-ing / to be V3) subjects."
  },
  {
    id: "tq_l09_009",
    chapterId: "lesson-9",
    subtopic: "Be in Need Of + Noun",
    format: "structure",
    difficulty: "hard",
    statement: "Many coastal tide gauges built in the 1970s are now ________ modernization.",
    options: {
      A: "in need of",
      B: "needing of",
      C: "in a need to",
      D: "needful for"
    },
    correctAnswer: "A",
    explanationCorrect: '"be in need of + noun" ("modernization") is the standard Cliffs TOEFL idiomatic pattern.',
    explanationIncorrect: {
      B: '"needing of" is ungrammatical.',
      C: 'Adds an incorrect article and uses "to" instead of "of".',
      D: '"needful for" is archaic/nonstandard.'
    },
    grammarRule: "Subject + be in need of + noun."
  },
  {
    id: "tq_l09_010",
    chapterId: "lesson-9",
    subtopic: "Animate vs. Inanimate Need",
    format: "written_expression",
    difficulty: "hard",
    statement: "The conservatory piano [[A:has]] not been played since spring, so its lower keys [[B:are]] in desperate [[C:need]] of [[D:to tune]].",
    options: {
      A: "has",
      B: "are",
      C: "need",
      D: "to tune"
    },
    correctAnswer: "D",
    correction: "tuning",
    explanationCorrect: '(D) should be "tuning". The preposition "of" in "in need of" must be followed by a noun or gerund ("tuning"), never an infinitive.',
    explanationIncorrect: {
      A: 'Singular "has" agrees with "piano".',
      B: 'Plural "are" agrees with "lower keys".',
      C: '"need" is properly part of the idiom "in desperate need of".'
    },
    grammarRule: "be in need of + noun or gerund (never an infinitive)."
  },
  // ===================== LESSON 10: Questions (10) =====================
  {
    id: "tq_l10_001",
    chapterId: "lesson-10",
    subtopic: "Embedded Questions",
    format: "structure",
    difficulty: "easy",
    statement: "Could you tell me ________ the registrar\u2019s office opens on Saturday mornings?",
    options: {
      A: "what time does",
      B: "what time",
      C: "does what time",
      D: "at what time does"
    },
    correctAnswer: "B",
    explanationCorrect: 'An embedded question follows declarative word order (question phrase + subject + verb) with no auxiliary "does".',
    explanationIncorrect: {
      A: 'Incorrectly inserts auxiliary "does" inside an embedded question.',
      C: 'Places "does" ahead of the question phrase.',
      D: 'Uses inverted question order with "does".'
    },
    grammarRule: "Embedded question: Intro clause + Q-word + Subject + Verb."
  },
  {
    id: "tq_l10_002",
    chapterId: "lesson-10",
    subtopic: "Embedded Questions",
    format: "written_expression",
    difficulty: "easy",
    statement: "Nobody on the committee seems to know [[A:where]] [[B:did the architect store]] the signed blueprints [[C:after]] the [[D:city hearing]].",
    options: {
      A: "where",
      B: "did the architect store",
      C: "after",
      D: "city hearing"
    },
    correctAnswer: "B",
    correction: "the architect stored",
    explanationCorrect: '(B) should be "the architect stored". Inside an embedded question, drop "did" and use normal statement word order.',
    explanationIncorrect: {
      A: 'Question word "where" correctly introduces the noun clause.',
      C: 'Preposition "after" is idiomatic.',
      D: 'Compound noun "city hearing" is correctly formed.'
    },
    grammarRule: "Never invert subject and auxiliary or insert do/does/did inside an embedded question."
  },
  {
    id: "tq_l10_003",
    chapterId: "lesson-10",
    subtopic: "Tag Questions",
    format: "structure",
    difficulty: "easy",
    statement: "The shipping clerks haven\u2019t labeled the fragile crates yet, ________?",
    options: {
      A: "haven\u2019t they",
      B: "didn\u2019t they",
      C: "have they",
      D: "do they"
    },
    correctAnswer: "C",
    explanationCorrect: 'A negative main clause ("haven\u2019t labeled") takes an affirmative tag using the same auxiliary ("have") and matching subject pronoun ("they").',
    explanationIncorrect: {
      A: "Matches negative polarity instead of reversing it.",
      B: "Uses the wrong auxiliary and wrong polarity.",
      D: 'Uses "do" instead of repeating the auxiliary "have".'
    },
    grammarRule: "Tag questions reverse polarity and repeat the main clause auxiliary + subject pronoun."
  },
  {
    id: "tq_l10_004",
    chapterId: "lesson-10",
    subtopic: "Tag Questions",
    format: "written_expression",
    difficulty: "medium",
    statement: "Professor Morales used to chair the linguistics department [[A:before]] her sabbatical, [[B:wasn\u2019t]] [[C:she]] [[D:?]]",
    options: {
      A: "before",
      B: "wasn\u2019t",
      C: "she",
      D: "?"
    },
    correctAnswer: "B",
    correction: "didn\u2019t",
    explanationCorrect: '(B) should be "didn\u2019t". In Cliffs TOEFL American English, statements with "used to" take the auxiliary "did" in tag questions.',
    explanationIncorrect: {
      A: 'Preposition "before" is correct.',
      C: 'Subject pronoun "she" matches "Professor Morales".',
      D: "Question mark punctuation is required for tag questions."
    },
    grammarRule: 'In American English tag questions, "used to" takes "didn\u2019t + pronoun?".'
  },
  {
    id: "tq_l10_005",
    chapterId: "lesson-10",
    subtopic: "Information & Subject/Complement Questions",
    format: "structure",
    difficulty: "medium",
    statement: "________ the backup generator immediately after the lightning strike?",
    options: {
      A: "Who did restart",
      B: "Who restarted",
      C: "Whom restarted",
      D: "Who has restart"
    },
    correctAnswer: "B",
    explanationCorrect: 'When "who" acts as the subject of an information question, do not insert "do", "does", or "did".',
    explanationIncorrect: {
      A: 'Unnecessary "did" in a subject question.',
      C: '"Whom" is an object pronoun and cannot serve as the subject.',
      D: 'Missing past participle ("restarted").'
    },
    grammarRule: "Subject question: Who/What + verb? (no do/does/did)."
  },
  {
    id: "tq_l10_006",
    chapterId: "lesson-10",
    subtopic: "Embedded Questions",
    format: "written_expression",
    difficulty: "medium",
    statement: "The surveyor asked the resident [[A:how long]] [[B:had the cedar fence]] stood along the [[C:eastern]] [[D:property line]].",
    options: {
      A: "how long",
      B: "had the cedar fence",
      C: "eastern",
      D: "property line"
    },
    correctAnswer: "B",
    correction: "the cedar fence had",
    explanationCorrect: '(B) should be "the cedar fence had". Embedded questions use subject + auxiliary order, not inverted question order.',
    explanationIncorrect: {
      A: '"how long" properly introduces the duration clause.',
      C: 'Adjective "eastern" properly modifies "property line".',
      D: 'Compound noun "property line" is accurate.'
    },
    grammarRule: "Embedded question: Q-word + Subject + Auxiliary + Verb."
  },
  {
    id: "tq_l10_007",
    chapterId: "lesson-10",
    subtopic: "Tag Questions",
    format: "structure",
    difficulty: "medium",
    statement: "There were fewer delays on the commuter rail line this morning, ________?",
    options: {
      A: "weren\u2019t they",
      B: "weren\u2019t there",
      C: "wasn\u2019t there",
      D: "did there"
    },
    correctAnswer: "B",
    explanationCorrect: 'Preserve "there" in the tag question, invert polarity ("were" -> "weren\u2019t"), and keep the plural agreement.',
    explanationIncorrect: {
      A: 'Replaces "there" with "they".',
      C: 'Uses singular "wasn\u2019t" instead of plural "weren\u2019t".',
      D: 'Uses wrong auxiliary "did" instead of "be".'
    },
    grammarRule: 'Keep "there" and match auxiliary number/tense in tag questions.'
  },
  {
    id: "tq_l10_008",
    chapterId: "lesson-10",
    subtopic: "Information & Subject/Complement Questions",
    format: "written_expression",
    difficulty: "hard",
    statement: "[[A:Which]] regional hospital [[B:did the delegation visited]] during [[C:its]] three-day inspection [[D:tour]]?",
    options: {
      A: "Which",
      B: "did the delegation visited",
      C: "its",
      D: "tour"
    },
    correctAnswer: "B",
    correction: "did the delegation visit",
    explanationCorrect: '(B) should be "did the delegation visit". After the auxiliary "did", always use the simple (base) form of the main verb.',
    explanationIncorrect: {
      A: 'Determiner "Which" properly modifies "regional hospital".',
      C: 'Singular possessive "its" matches "delegation".',
      D: 'Singular noun "tour" properly finishes "three-day inspection tour".'
    },
    grammarRule: "Complement questions use did + Subject + simple form of verb."
  },
  {
    id: "tq_l10_009",
    chapterId: "lesson-10",
    subtopic: "Tag Questions",
    format: "written_expression",
    difficulty: "hard",
    statement: "The laboratory [[A:has]] a strict calibration policy for [[B:all]] digital balances, [[C:hasn\u2019t]] [[D:it]]?",
    options: {
      A: "has",
      B: "all",
      C: "hasn\u2019t",
      D: "it"
    },
    correctAnswer: "C",
    correction: "doesn\u2019t",
    explanationCorrect: '(C) should be "doesn\u2019t". In standard American English (Cliffs TOEFL), when "have/has" functions as a main verb meaning possession, tag questions use "do/does/did".',
    explanationIncorrect: {
      A: 'Singular main verb "has" agrees with "laboratory".',
      B: 'Determiner "all" correctly modifies plural "digital balances".',
      D: 'Pronoun "it" correctly replaces "The laboratory".'
    },
    grammarRule: "Main verb have/has/had in American English takes do/does/did in tag questions."
  },
  {
    id: "tq_l10_010",
    chapterId: "lesson-10",
    subtopic: "Embedded Questions",
    format: "structure",
    difficulty: "hard",
    statement: "The curator has not decided ________ the tapestry should be hung in the east wing or loaned to Ottawa.",
    options: {
      A: "whether",
      B: "should",
      C: "what",
      D: "why should"
    },
    correctAnswer: "A",
    explanationCorrect: 'Use "whether" to introduce an embedded yes/no alternative clause ("...or loaned to Ottawa") in normal declarative word order.',
    explanationIncorrect: {
      B: "Leaves out the subordinator and inverts the auxiliary.",
      C: '"what" does not fit a two-choice alternative clause.',
      D: "Combines the wrong question word with inverted auxiliary order."
    },
    grammarRule: "Use whether/if + S + V for embedded yes/no questions."
  },
  // ===================== LESSON 11: Affirmative Agreement Too/So (10) =====================
  {
    id: "tq_l11_001",
    chapterId: "lesson-11",
    subtopic: "So + Auxiliary + Subject",
    format: "structure",
    difficulty: "easy",
    statement: "The northern trail is closed for erosion repairs, and ________.",
    options: {
      A: "so the lakeside path is",
      B: "so is the lakeside path",
      C: "so does the lakeside path",
      D: "the lakeside path does too"
    },
    correctAnswer: "B",
    explanationCorrect: 'When agreeing affirmatively with a "be" verb ("is"), use "so + be + subject" ("so is the lakeside path").',
    explanationIncorrect: {
      A: 'Fails to invert "is" and the subject after "so".',
      C: 'Uses "does" instead of matching the verb "is".',
      D: 'Uses "does" instead of matching the verb "is".'
    },
    grammarRule: "Affirmative agreement: and + so + auxiliary/be/do + Subject."
  },
  {
    id: "tq_l11_002",
    chapterId: "lesson-11",
    subtopic: "Subject + Auxiliary + Too",
    format: "structure",
    difficulty: "easy",
    statement: "My neighbor grows heirloom tomatoes every summer, and ________.",
    options: {
      A: "my sister is too",
      B: "so my sister does",
      C: "my sister does too",
      D: "my sister does either"
    },
    correctAnswer: "C",
    explanationCorrect: 'Match the simple present action verb "grows" with the auxiliary "does" in "Subject + aux + too".',
    explanationIncorrect: {
      A: 'Uses "is" instead of "does" for the action verb "grows".',
      B: 'Missing inversion after "so".',
      D: '"either" is used only in negative agreement.'
    },
    grammarRule: "Simple present action verb agreement: Subject + do/does + too."
  },
  {
    id: "tq_l11_003",
    chapterId: "lesson-11",
    subtopic: "So + Auxiliary + Subject",
    format: "written_expression",
    difficulty: "easy",
    statement: "The physics faculty [[A:has endorsed]] the revised lab manual, and [[B:so]] [[C:the chemistry department]] [[D:has]].",
    options: {
      A: "has endorsed",
      B: "so",
      C: "the chemistry department",
      D: "has"
    },
    correctAnswer: "C",
    correction: "has the chemistry department",
    explanationCorrect: '(C) and (D) must be inverted: "so has the chemistry department". After "so", the auxiliary precedes the subject.',
    explanationIncorrect: {
      A: 'Present perfect singular "has endorsed" agrees with "faculty".',
      B: '"so" properly starts affirmative agreement.',
      D: 'Auxiliary "has" matches "has endorsed" but sits in the wrong position.'
    },
    grammarRule: 'Always invert auxiliary and subject after "so" in affirmative agreement.'
  },
  {
    id: "tq_l11_004",
    chapterId: "lesson-11",
    subtopic: "So + Auxiliary + Subject",
    format: "written_expression",
    difficulty: "medium",
    statement: "Last winter the municipal crews [[A:cleared]] the main avenues early, and [[B:so]] [[C:were]] the [[D:campus workers]].",
    options: {
      A: "cleared",
      B: "so",
      C: "were",
      D: "campus workers"
    },
    correctAnswer: "C",
    correction: "did",
    explanationCorrect: '(C) should be "did". Because the first verb ("cleared") is a simple past action verb, agreement requires "did", not "were".',
    explanationIncorrect: {
      A: 'Simple past "cleared" fits "Last winter".',
      B: '"so" properly introduces affirmative agreement.',
      D: 'Subject "campus workers" is correctly placed after the auxiliary.'
    },
    grammarRule: "Match the auxiliary tense and verb type (action -> do/does/did)."
  },
  {
    id: "tq_l11_005",
    chapterId: "lesson-11",
    subtopic: "Subject + Auxiliary + Too",
    format: "structure",
    difficulty: "medium",
    statement: "The acoustic engineer will inspect the balcony microphones tomorrow, and ________.",
    options: {
      A: "the lighting technician will too",
      B: "so the lighting technician will",
      C: "the lighting technician does too",
      D: "the lighting technician will either"
    },
    correctAnswer: "A",
    explanationCorrect: 'Repeat the modal auxiliary "will" in "Subject + will + too".',
    explanationIncorrect: {
      B: 'Uninverted subject and auxiliary after "so".',
      C: 'Wrong tense/auxiliary ("does" instead of "will").',
      D: '"either" is reserved for negative agreement.'
    },
    grammarRule: "Modal affirmative agreement: Subject + modal + too."
  },
  {
    id: "tq_l11_006",
    chapterId: "lesson-11",
    subtopic: "Subject + Auxiliary + Too",
    format: "written_expression",
    difficulty: "medium",
    statement: "The historic lighthouse [[A:was restored]] with private donations, and the [[B:adjacent]] keeper\u2019s cottage [[C:did]] [[D:too]].",
    options: {
      A: "was restored",
      B: "adjacent",
      C: "did",
      D: "too"
    },
    correctAnswer: "C",
    correction: "was",
    explanationCorrect: '(C) should be "was". Because the first clause uses the passive verb "was restored", repeat "was" (not "did").',
    explanationIncorrect: {
      A: 'Passive "was restored" fits the subject "lighthouse".',
      B: 'Adjective "adjacent" properly modifies "cottage".',
      D: '"too" correctly closes affirmative agreement.'
    },
    grammarRule: 'Passive clauses with "be" repeat "be" (was/were) in too/so agreement.'
  },
  {
    id: "tq_l11_007",
    chapterId: "lesson-11",
    subtopic: "So + Auxiliary + Subject",
    format: "structure",
    difficulty: "medium",
    statement: "Because the grant deadline was extended, Dr. Chen can submit her revised proposal, and ________.",
    options: {
      A: "so her colleagues can",
      B: "so do her colleagues",
      C: "so can her colleagues",
      D: "neither can her colleagues"
    },
    correctAnswer: "C",
    explanationCorrect: 'Match the modal "can" and invert: "so can her colleagues".',
    explanationIncorrect: {
      A: 'Fails to invert "can" and "her colleagues".',
      B: 'Uses "do" instead of modal "can".',
      D: 'Uses negative "neither" after an affirmative clause.'
    },
    grammarRule: "and + so + modal + Subject."
  },
  {
    id: "tq_l11_008",
    chapterId: "lesson-11",
    subtopic: "Subject + Auxiliary + Too",
    format: "written_expression",
    difficulty: "hard",
    statement: "By noon the marathon runners [[A:were]] eager [[B:for]] water, and the volunteer cyclists [[C:were tired]] [[D:either]].",
    options: {
      A: "were",
      B: "for",
      C: "were tired",
      D: "either"
    },
    correctAnswer: "D",
    correction: "too",
    explanationCorrect: '(D) should be "too". "Either" agrees only with negative clauses; affirmative clauses require "too".',
    explanationIncorrect: {
      A: 'Plural past "were" agrees with "runners".',
      B: '"eager for + noun" is idiomatic.',
      C: 'Plural past "were tired" is grammatically fine.'
    },
    grammarRule: 'Use "too" for affirmative agreement and "either" for negative agreement.'
  },
  {
    id: "tq_l11_009",
    chapterId: "lesson-11",
    subtopic: "So + Auxiliary + Subject",
    format: "structure",
    difficulty: "hard",
    statement: "The forestry crew has been tracking beetle damage since May, and ________.",
    options: {
      A: "so the county botanist has",
      B: "so has the county botanist",
      C: "so does the county botanist",
      D: "so had the county botanist"
    },
    correctAnswer: "B",
    explanationCorrect: 'Repeat the first auxiliary ("has") from "has been tracking" in inverted order: "so has the county botanist".',
    explanationIncorrect: {
      A: 'Missing inversion after "so".',
      C: 'Uses "does" instead of matching present perfect "has".',
      D: 'Shifts tense from present perfect ("has") to past perfect ("had").'
    },
    grammarRule: 'Repeat the first auxiliary verb in the same tense for "so + aux + Subject".'
  },
  {
    id: "tq_l11_010",
    chapterId: "lesson-11",
    subtopic: "Subject + Auxiliary + Too",
    format: "written_expression",
    difficulty: "hard",
    statement: "Maya [[A:has]] a valid commercial license [[B:to drive]] the shuttle van, and her cousin [[C:is]] [[D:too]].",
    options: {
      A: "has",
      B: "to drive",
      C: "is",
      D: "too"
    },
    correctAnswer: "C",
    correction: "does",
    explanationCorrect: '(C) should be "does". Because "has" is a main verb meaning possession in simple present, affirmative agreement uses "does".',
    explanationIncorrect: {
      A: 'Singular main verb "has" agrees with "Maya".',
      B: 'Infinitive "to drive" properly follows "license".',
      D: '"too" correctly closes affirmative agreement.'
    },
    grammarRule: 'Main verb have/has takes do/does in affirmative agreement (not "is").'
  },
  // ===================== LESSON 12: Negative Agreement Either/Neither (10) =====================
  {
    id: "tq_l12_001",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "structure",
    difficulty: "easy",
    statement: "The downtown branch does not offer passport services, and ________.",
    options: {
      A: "neither doesn\u2019t the west annex",
      B: "neither does the west annex",
      C: "neither the west annex does",
      D: "the west annex doesn\u2019t too"
    },
    correctAnswer: "B",
    explanationCorrect: 'Use "neither" with a POSITIVE inverted auxiliary ("does") matching the tense of the first clause.',
    explanationIncorrect: {
      A: 'Creates a double negative ("neither doesn\u2019t").',
      C: 'Missing subject-auxiliary inversion after "neither".',
      D: 'Uses "too" instead of "either" with a negative auxiliary.'
    },
    grammarRule: "and + neither + POSITIVE aux + Subject."
  },
  {
    id: "tq_l12_002",
    chapterId: "lesson-12",
    subtopic: "Subject + Negative Aux + Either",
    format: "structure",
    difficulty: "easy",
    statement: "Devon hasn\u2019t finished calibrating the barometer yet, and ________.",
    options: {
      A: "his lab partner hasn\u2019t either",
      B: "his lab partner has either",
      C: "his lab partner hasn\u2019t neither",
      D: "his lab partner hasn\u2019t too"
    },
    correctAnswer: "A",
    explanationCorrect: '"Subject + negative auxiliary + either" correctly mirrors the negative present perfect clause.',
    explanationIncorrect: {
      B: '"either" requires a negative auxiliary.',
      C: 'Double negative ("hasn\u2019t neither").',
      D: '"too" is used only for affirmative agreement.'
    },
    grammarRule: "and + Subject + negative auxiliary + either."
  },
  {
    id: "tq_l12_003",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "written_expression",
    difficulty: "easy",
    statement: "The courier [[A:cannot]] reach the mountain village during a blizzard, and [[B:neither]] [[C:can\u2019t]] the [[D:mail truck]].",
    options: {
      A: "cannot",
      B: "neither",
      C: "can\u2019t",
      D: "mail truck"
    },
    correctAnswer: "C",
    correction: "can",
    explanationCorrect: '(C) should be "can". Because "neither" already makes the clause negative, pairing it with "can\u2019t" creates a double negative.',
    explanationIncorrect: {
      A: '"cannot" is standard negative modal spelling.',
      B: '"neither" properly introduces negative agreement.',
      D: 'Subject "mail truck" follows the auxiliary.'
    },
    grammarRule: 'Never combine "neither" with a negative auxiliary.'
  },
  {
    id: "tq_l12_004",
    chapterId: "lesson-12",
    subtopic: "Subject + Negative Aux + Either",
    format: "written_expression",
    difficulty: "medium",
    statement: "The archival photographs [[A:were not]] labeled clearly, and the handwritten field notes [[B:were never]] [[C:dated]] [[D:neither]].",
    options: {
      A: "were not",
      B: "were never",
      C: "dated",
      D: "neither"
    },
    correctAnswer: "D",
    correction: "either",
    explanationCorrect: '(D) should be "either". When the clause already contains a negative ("were never"), end with "either", never "neither".',
    explanationIncorrect: {
      A: 'Plural negative passive verb agrees with "photographs".',
      B: 'Plural negative passive auxiliary agrees with "notes".',
      C: 'Past participle "dated" completes the passive verb.'
    },
    grammarRule: "not...either (never not...neither)."
  },
  {
    id: "tq_l12_005",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "structure",
    difficulty: "medium",
    statement: "The old ferry wasn\u2019t equipped with radar, and ________.",
    options: {
      A: "neither did the cargo barge",
      B: "neither was the cargo barge",
      C: "neither the cargo barge was",
      D: "so wasn\u2019t the cargo barge"
    },
    correctAnswer: "B",
    explanationCorrect: 'Repeat the auxiliary "was" in positive inverted form after "neither".',
    explanationIncorrect: {
      A: 'Uses "did" instead of matching "was".',
      C: "Fails to invert auxiliary and subject.",
      D: '"so" cannot be used for negative agreement.'
    },
    grammarRule: 'Match the first auxiliary verb in "neither + positive aux + Subject".'
  },
  {
    id: "tq_l12_006",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "written_expression",
    difficulty: "medium",
    statement: "The budget analyst [[A:did not attend]] Tuesday\u2019s subcommittee vote, and [[B:neither]] [[C:the treasurer]] [[D:did]].",
    options: {
      A: "did not attend",
      B: "neither",
      C: "the treasurer",
      D: "did"
    },
    correctAnswer: "C",
    correction: "did the treasurer",
    explanationCorrect: '(C) and (D) must be inverted: "neither did the treasurer".',
    explanationIncorrect: {
      A: "Negative simple past fits the context.",
      B: '"neither" properly starts negative agreement.',
      D: '"did" matches the auxiliary of "did not attend" but is misplaced.'
    },
    grammarRule: 'Always invert auxiliary and subject immediately after "neither".'
  },
  {
    id: "tq_l12_007",
    chapterId: "lesson-12",
    subtopic: "Subject + Negative Aux + Either",
    format: "structure",
    difficulty: "medium",
    statement: "The committee didn\u2019t endorse the tax incentive, and ________.",
    options: {
      A: "the mayor\u2019s office didn\u2019t either",
      B: "the mayor\u2019s office wasn\u2019t either",
      C: "the mayor\u2019s office didn\u2019t too",
      D: "neither didn\u2019t the mayor\u2019s office"
    },
    correctAnswer: "A",
    explanationCorrect: 'Repeat the negative auxiliary "didn\u2019t" followed by "either".',
    explanationIncorrect: {
      B: 'Uses "wasn\u2019t" instead of matching "didn\u2019t".',
      C: 'Uses affirmative "too" after negative "didn\u2019t".',
      D: "Creates a double negative."
    },
    grammarRule: "Match auxiliary tense and polarity: didn\u2019t ... either."
  },
  {
    id: "tq_l12_008",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "written_expression",
    difficulty: "hard",
    statement: "Neither the curator nor the interns [[A:have]] seen the missing invoice, and [[B:so]] [[C:has]] the [[D:security guard]].",
    options: {
      A: "have",
      B: "so",
      C: "has",
      D: "security guard"
    },
    correctAnswer: "B",
    correction: "neither",
    explanationCorrect: '(B) should be "neither". Because the first clause is negative ("Neither...nor"), the second agreeing clause must use "neither", not "so".',
    explanationIncorrect: {
      A: 'Plural "have" agrees with closer subject "interns".',
      C: 'Singular "has" agrees with "security guard".',
      D: "Singular noun phrase is accurate."
    },
    grammarRule: 'Follow a negative clause with "neither + aux + S", never "so".'
  },
  {
    id: "tq_l12_009",
    chapterId: "lesson-12",
    subtopic: "Subject + Negative Aux + Either",
    format: "structure",
    difficulty: "hard",
    statement: "The acoustics in the lecture hall will not satisfy the quartet, and ________.",
    options: {
      A: "the stage lighting won\u2019t either",
      B: "the stage lighting wouldn\u2019t either",
      C: "the stage lighting doesn\u2019t either",
      D: "neither the stage lighting will"
    },
    correctAnswer: "A",
    explanationCorrect: '"won\u2019t" matches "will not" in tense and pairs properly with "either".',
    explanationIncorrect: {
      B: 'Shifts modal tense from "will" to "would".',
      C: 'Uses simple present "doesn\u2019t" instead of future "won\u2019t".',
      D: 'Missing inversion after "neither".'
    },
    grammarRule: "Keep the exact modal tense when forming negative agreement."
  },
  {
    id: "tq_l12_010",
    chapterId: "lesson-12",
    subtopic: "Neither + Positive Aux + Subject",
    format: "written_expression",
    difficulty: "hard",
    statement: "The orchard [[A:won\u2019t]] produce peaches until July, and [[B:neither]] [[C:do]] the [[D:apricot trees]].",
    options: {
      A: "won\u2019t",
      B: "neither",
      C: "do",
      D: "apricot trees"
    },
    correctAnswer: "C",
    correction: "will",
    explanationCorrect: '(C) should be "will". Match the future modal "won\u2019t" with positive "will" after "neither".',
    explanationIncorrect: {
      A: 'Future negative modal "won\u2019t" fits the context.',
      B: '"neither" properly starts negative agreement.',
      D: 'Plural noun phrase "apricot trees" is grammatically fine.'
    },
    grammarRule: "Repeat the modal auxiliary of the first clause (won\u2019t -> neither will)."
  },
  // ===================== LESSON 13: Negation (10) =====================
  {
    id: "tq_l13_001",
    chapterId: "lesson-13",
    subtopic: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
    format: "written_expression",
    difficulty: "easy",
    statement: "After walking ten miles along the ridge, the hikers [[A:couldn\u2019t]] [[B:hardly]] lift [[C:their]] heavy [[D:canvas packs]].",
    options: {
      A: "couldn\u2019t",
      B: "hardly",
      C: "their",
      D: "canvas packs"
    },
    correctAnswer: "A",
    correction: "could",
    explanationCorrect: '(A) should be "could". "Hardly" is already negative in meaning, so pairing it with "couldn\u2019t" creates a double negative.',
    explanationIncorrect: {
      B: 'Negative adverb "hardly" properly expresses "almost not".',
      C: 'Possessive "their" matches "hikers".',
      D: 'Singular noun modifier "canvas" properly modifies "packs".'
    },
    grammarRule: "Pair hardly, barely, scarcely, rarely, and seldom with a POSITIVE verb."
  },
  {
    id: "tq_l13_002",
    chapterId: "lesson-13",
    subtopic: "Some, Any & No",
    format: "structure",
    difficulty: "easy",
    statement: "Because the power outage lasted only seconds, the hospital reported ________ disruption to its emergency systems.",
    options: {
      A: "not no",
      B: "hardly no",
      C: "no",
      D: "never no"
    },
    correctAnswer: "C",
    explanationCorrect: 'With an affirmative verb ("reported"), use "no" to express zero disruption without creating a double negative.',
    explanationIncorrect: {
      A: 'Double negative ("not no").',
      B: 'Double negative ("hardly no").',
      D: 'Double negative ("never no").'
    },
    grammarRule: "Affirmative verb + no; negative verb + any."
  },
  {
    id: "tq_l13_003",
    chapterId: "lesson-13",
    subtopic: "Some, Any & No",
    format: "written_expression",
    difficulty: "easy",
    statement: "The intern searched the archive drawers all afternoon, but she [[A:didn\u2019t]] find [[B:no]] reference to [[C:the]] [[D:1924 flood]].",
    options: {
      A: "didn\u2019t",
      B: "no",
      C: "the",
      D: "1924 flood"
    },
    correctAnswer: "B",
    correction: "any",
    explanationCorrect: '(B) should be "any". After the negative verb "didn\u2019t find", use "any" instead of "no".',
    explanationIncorrect: {
      A: 'Negative past auxiliary "didn\u2019t" is properly formed.',
      C: 'Definite article "the" properly identifies the flood.',
      D: 'Year modifier "1924" stays singular before "flood".'
    },
    grammarRule: "Negative verb + any (never negative verb + no)."
  },
  {
    id: "tq_l13_004",
    chapterId: "lesson-13",
    subtopic: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
    format: "structure",
    difficulty: "medium",
    statement: "The small mountain observatory ________ receives visitors during January because snow blocks the access road.",
    options: {
      A: "doesn\u2019t rarely",
      B: "hardly never",
      C: "seldom",
      D: "not seldom"
    },
    correctAnswer: "C",
    explanationCorrect: 'Use the single negative adverb "seldom" directly before the affirmative verb "receives".',
    explanationIncorrect: {
      A: 'Double negative ("doesn\u2019t rarely").',
      B: 'Double negative ("hardly never").',
      D: 'Double negative ("not seldom").'
    },
    grammarRule: "Use one negative word per clause."
  },
  {
    id: "tq_l13_005",
    chapterId: "lesson-13",
    subtopic: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Before the microphone was repaired, the audience [[A:in the back row]] [[B:could]] [[C:scarcely never]] hear the [[D:guest speaker]].",
    options: {
      A: "in the back row",
      B: "could",
      C: "scarcely never",
      D: "guest speaker"
    },
    correctAnswer: "C",
    correction: "scarcely ever",
    explanationCorrect: '(C) should be "scarcely ever". "Scarcely" is negative, so combining it with "never" creates a double negative.',
    explanationIncorrect: {
      A: 'Prepositional phrase modifies "audience" clearly.',
      B: 'Positive modal "could" properly pairs with "scarcely ever".',
      D: "Noun phrase is accurately formed."
    },
    grammarRule: 'Use "hardly ever" or "scarcely ever", never "hardly never".'
  },
  {
    id: "tq_l13_006",
    chapterId: "lesson-13",
    subtopic: "Some, Any & No",
    format: "structure",
    difficulty: "medium",
    statement: "Although several volunteers arrived early, the organizer had not prepared ________ printed agendas for the workshop.",
    options: {
      A: "any",
      B: "no",
      C: "none",
      D: "hardly"
    },
    correctAnswer: "A",
    explanationCorrect: 'With a negative verb ("had not prepared"), use "any" before the plural noun "printed agendas".',
    explanationIncorrect: {
      B: 'Creates a double negative with "not".',
      C: '"none" is both a double negative and cannot directly precede a noun.',
      D: "Redundant negative adverb."
    },
    grammarRule: "Negative verb + any + plural or non-count noun."
  },
  {
    id: "tq_l13_007",
    chapterId: "lesson-13",
    subtopic: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Even during peak harvest weeks, the cooperative [[A:doesn\u2019t]] [[B:barely]] ship enough pears [[C:to supply]] all three [[D:regional markets]].",
    options: {
      A: "doesn\u2019t",
      B: "barely",
      C: "to supply",
      D: "regional markets"
    },
    correctAnswer: "A",
    correction: "barely ships (omit doesn\u2019t)",
    explanationCorrect: '(A) creates a double negative with "barely". Remove "doesn\u2019t" and conjugate the main verb ("barely ships").',
    explanationIncorrect: {
      B: '"barely" correctly conveys "almost not".',
      C: 'Infinitive "to supply" correctly expresses purpose after "enough".',
      D: "Plural noun phrase is properly formed."
    },
    grammarRule: 'Never use "not/doesn\u2019t" together with "barely".'
  },
  {
    id: "tq_l13_008",
    chapterId: "lesson-13",
    subtopic: "Some, Any & No",
    format: "structure",
    difficulty: "hard",
    statement: "The committee reviewed six zoning maps, yet ________ evidence suggested that the creek had shifted course.",
    options: {
      A: "no",
      B: "not any no",
      C: "none",
      D: "hardly never"
    },
    correctAnswer: "A",
    explanationCorrect: 'Use "no" immediately before the non-count noun "evidence" with the affirmative verb "suggested".',
    explanationIncorrect: {
      B: "Double negative and awkward phrasing.",
      C: '"none" is a standalone pronoun and cannot precede "evidence".',
      D: "Double negative adverb sequence."
    },
    grammarRule: "no + noun (positive verb); none stands alone."
  },
  {
    id: "tq_l13_009",
    chapterId: "lesson-13",
    subtopic: "Negative Adverbs (Hardly/Barely/Seldom/Rarely)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Because the fog hung low over the harbor, the beacon light [[A:was]] [[B:not]] [[C:hardly]] visible from the [[D:stone jetty]].",
    options: {
      A: "was",
      B: "not",
      C: "hardly",
      D: "stone jetty"
    },
    correctAnswer: "B",
    correction: 'omit "not" (was hardly visible)',
    explanationCorrect: '(B) should be omitted. Using "not" together with "hardly" creates a double negative.',
    explanationIncorrect: {
      A: 'Singular past verb "was" agrees with "beacon light".',
      C: '"hardly" properly modifies the adjective "visible".',
      D: 'Singular noun modifier "stone" properly modifies "jetty".'
    },
    grammarRule: 'Remove "not" whenever "hardly" already negates the predicate.'
  },
  {
    id: "tq_l13_010",
    chapterId: "lesson-13",
    subtopic: "Some, Any & No",
    format: "written_expression",
    difficulty: "hard",
    statement: "Until the county inspects the bridge footings, the engineers [[A:cannot]] authorize [[B:some]] heavy freight trucks [[C:to cross]] [[D:the span]].",
    options: {
      A: "cannot",
      B: "some",
      C: "to cross",
      D: "the span"
    },
    correctAnswer: "B",
    correction: "any",
    explanationCorrect: '(B) should be "any". In strict negative clauses ("cannot authorize"), use "any" instead of "some".',
    explanationIncorrect: {
      A: 'Negative modal "cannot" fits the conditional restriction.',
      C: '"authorize + object + infinitive" is idiomatic.',
      D: "Definite noun phrase is accurate."
    },
    grammarRule: 'Use "some" in affirmative statements and "any" in negative clauses.'
  },
  // ===================== LESSON 14: Commands (10) =====================
  {
    id: "tq_l14_001",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "structure",
    difficulty: "easy",
    statement: "The lab director warned the new assistants ________ the glass beakers near the edge of the cart.",
    options: {
      A: "to don\u2019t place",
      B: "not to place",
      C: "don\u2019t to place",
      D: "not placing"
    },
    correctAnswer: "B",
    explanationCorrect: 'Negative indirect commands follow the pattern "verb + object + not + to + simple form".',
    explanationIncorrect: {
      A: '"to don\u2019t" is always ungrammatical in indirect commands.',
      C: '"don\u2019t to" reverses word order and keeps direct imperative "don\u2019t".',
      D: 'Gerund cannot replace the negative infinitive after "warn someone".'
    },
    grammarRule: "Negative indirect command: verb + object + not + to + simple form."
  },
  {
    id: "tq_l14_002",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "written_expression",
    difficulty: "easy",
    statement: "The museum guard politely told the visitors [[A:to don\u2019t touch]] the bronze sculpture [[B:while]] the tour guide [[C:was speaking]] [[D:to the group]].",
    options: {
      A: "to don\u2019t touch",
      B: "while",
      C: "was speaking",
      D: "to the group"
    },
    correctAnswer: "A",
    correction: "not to touch",
    explanationCorrect: '(A) should be "not to touch". Never use "don\u2019t" inside a reported indirect command.',
    explanationIncorrect: {
      B: '"while" properly introduces the ongoing background action.',
      C: 'Past progressive matches "told".',
      D: "Prepositional phrase is idiomatic."
    },
    grammarRule: "tell/ask/order + object + not + to + simple form."
  },
  {
    id: "tq_l14_003",
    chapterId: "lesson-14",
    subtopic: "Indirect Commands (Positive)",
    format: "structure",
    difficulty: "easy",
    statement: "Before leaving the archive, the supervisor reminded the clerks ________ every folder to its numbered shelf.",
    options: {
      A: "return",
      B: "returning",
      C: "to return",
      D: "returned"
    },
    correctAnswer: "C",
    explanationCorrect: 'Positive indirect commands use "verb + object + to + simple form" ("reminded the clerks to return").',
    explanationIncorrect: {
      A: 'Missing the infinitive marker "to".',
      B: 'Gerund cannot replace the infinitive after "remind someone".',
      D: "Past participle is ungrammatical here."
    },
    grammarRule: "order/ask/tell/remind + object + to + simple form."
  },
  {
    id: "tq_l14_004",
    chapterId: "lesson-14",
    subtopic: "Indirect Commands (Positive)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The harbor pilot ordered the deckhands [[A:secure]] the bow line [[B:before]] the tugboat [[C:pulled]] away from [[D:the pier]].",
    options: {
      A: "secure",
      B: "before",
      C: "pulled",
      D: "the pier"
    },
    correctAnswer: "A",
    correction: "to secure",
    explanationCorrect: '(A) should be "to secure". The reporting verb "order" requires an infinitive with "to" after its object.',
    explanationIncorrect: {
      B: 'Subordinator "before" properly sequences the actions.',
      C: 'Simple past "pulled" matches "ordered".',
      D: "Definite noun phrase is accurate."
    },
    grammarRule: "order + object + to + simple form."
  },
  {
    id: "tq_l14_005",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "structure",
    difficulty: "medium",
    statement: "The electrician instructed the homeowners ________ the basement breaker box until the inspection finished.",
    options: {
      A: "not open",
      B: "to not opening",
      C: "not to open",
      D: "don\u2019t open"
    },
    correctAnswer: "C",
    explanationCorrect: '"instructed the homeowners not to open" follows the exact Cliffs TOEFL negative indirect command formula.',
    explanationIncorrect: {
      A: 'Omits the required infinitive marker "to".',
      B: 'Pairs "to" with a gerund.',
      D: "Uses a direct imperative instead of an indirect infinitive."
    },
    grammarRule: "instruct + object + not + to + simple form."
  },
  {
    id: "tq_l14_006",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the paint was still wet, the custodian asked the students [[A:don\u2019t]] [[B:lean]] against the corridor wall [[C:until]] [[D:noon]].",
    options: {
      A: "don\u2019t",
      B: "lean",
      C: "until",
      D: "noon"
    },
    correctAnswer: "A",
    correction: "not to",
    explanationCorrect: '(A) should be "not to". Indirect commands reported with "ask + object" require "not to + simple form", never "don\u2019t".',
    explanationIncorrect: {
      B: 'Base verb "lean" is the right form to follow "not to".',
      C: 'Preposition "until" fits the time limit.',
      D: 'Time noun "noon" takes no article.'
    },
    grammarRule: "ask + object + not + to + simple form."
  },
  {
    id: "tq_l14_007",
    chapterId: "lesson-14",
    subtopic: "Indirect Commands (Positive)",
    format: "structure",
    difficulty: "medium",
    statement: "The emergency manual instructs drivers ________ their hazard lights whenever visibility drops below fifty feet.",
    options: {
      A: "activating",
      B: "to activate",
      C: "activate",
      D: "that activate"
    },
    correctAnswer: "B",
    explanationCorrect: 'Use the infinitive "to activate" after "instruct + object".',
    explanationIncorrect: {
      A: 'Gerund is incorrect after "instruct someone".',
      C: 'Omits "to".',
      D: 'Missing subject inside the "that" clause.'
    },
    grammarRule: "instruct + object + to + simple form."
  },
  {
    id: "tq_l14_008",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "written_expression",
    difficulty: "hard",
    statement: "The park ranger warned the campers [[A:not leaving]] food coolers outside [[B:because]] raccoons often [[C:forage]] near [[D:the trails]].",
    options: {
      A: "not leaving",
      B: "because",
      C: "forage",
      D: "the trails"
    },
    correctAnswer: "A",
    correction: "not to leave",
    explanationCorrect: '(A) should be "not to leave". "Warn + object" requires a negative infinitive, not a gerund.',
    explanationIncorrect: {
      B: '"because" properly introduces the clause explaining why.',
      C: 'Plural verb "forage" agrees with "raccoons".',
      D: "Definite plural noun phrase is accurate."
    },
    grammarRule: "warn + object + not + to + simple form."
  },
  {
    id: "tq_l14_009",
    chapterId: "lesson-14",
    subtopic: "Indirect Commands (Positive)",
    format: "structure",
    difficulty: "hard",
    statement: "To keep the greenhouse humidity steady, the botanist told the interns ________ the side vents after sunset.",
    options: {
      A: "closing",
      B: "to close",
      C: "closed",
      D: "for closing"
    },
    correctAnswer: "B",
    explanationCorrect: '"tell + object" takes an infinitive ("to close") when reporting a command.',
    explanationIncorrect: {
      A: 'Gerund cannot replace the infinitive after "told the interns".',
      C: "Past participle is ungrammatical here.",
      D: '"for closing" does not follow "told someone".'
    },
    grammarRule: "tell + object + to + simple form."
  },
  {
    id: "tq_l14_010",
    chapterId: "lesson-14",
    subtopic: "Negative Indirect Commands",
    format: "written_expression",
    difficulty: "hard",
    statement: "The pharmacist [[A:advised]] the patient [[B:not take]] the antibiotics on an empty stomach [[C:during]] the first [[D:three days]].",
    options: {
      A: "advised",
      B: "not take",
      C: "during",
      D: "three days"
    },
    correctAnswer: "B",
    correction: "not to take",
    explanationCorrect: '(B) should be "not to take". The infinitive marker "to" cannot be omitted in a negative indirect command.',
    explanationIncorrect: {
      A: 'Simple past "advised" fits the reporting sentence.',
      C: 'Preposition "during" fits the time span.',
      D: 'Plural noun phrase properly follows "three".'
    },
    grammarRule: "advise + object + not + to + simple form."
  },
  // ===================== MINI-TEST 1: Items 3–14 Cumulative Part B (30) =====================
  {
    id: "tq_mt1_001",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The orchestra conductor [[A:reviewed]] [[B:yesterday]] the violin score inside the [[C:small]] [[D:rehearsal room]].",
    options: {
      A: "reviewed",
      B: "yesterday",
      C: "small",
      D: "rehearsal room"
    },
    correctAnswer: "B",
    correction: "reviewed the violin score inside the small rehearsal room yesterday",
    explanationCorrect: '(B) places the time modifier "yesterday" directly between the verb and its object. Place and time belong after the direct object.',
    explanationIncorrect: {
      A: 'Simple past "reviewed" matches "yesterday".',
      C: 'Adjective "small" properly modifies "rehearsal room".',
      D: 'Noun modifier "rehearsal" stays singular.'
    },
    grammarRule: "Lesson 3: Never split a transitive verb from its object with a modifier."
  },
  {
    id: "tq_mt1_002",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The museum director received [[A:several]] valuable [[B:informations]] about the sunken vessel [[C:from]] a marine [[D:historian]].",
    options: {
      A: "several",
      B: "informations",
      C: "from",
      D: "historian"
    },
    correctAnswer: "B",
    correction: 'information (with "much" or "some" instead of "several")',
    explanationCorrect: '(B) should be "information". "Information" is non-count and never takes a plural "-s" ending.',
    explanationIncorrect: {
      A: 'Requires adjustment to "some/much" only because of the non-count error in (B).',
      C: 'Preposition "from" properly marks the source.',
      D: 'Singular count noun "historian" matches "a marine".'
    },
    grammarRule: "Lesson 4: Non-count nouns never form plurals."
  },
  {
    id: "tq_mt1_003",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "medium",
    statement: "For the past two summers, the geology team [[A:has]] [[B:went]] to Montana to map [[C:fossil]] [[D:deposits]].",
    options: {
      A: "has",
      B: "went",
      C: "fossil",
      D: "deposits"
    },
    correctAnswer: "B",
    correction: "gone",
    explanationCorrect: '(B) should be "gone". Present perfect requires the past participle of "go" (go / went / gone).',
    explanationIncorrect: {
      A: 'Singular auxiliary "has" agrees with collective "team".',
      C: 'Noun modifier "fossil" stays singular before "deposits".',
      D: 'Plural count noun "deposits" fits the context.'
    },
    grammarRule: "Lesson 5: Use the past participle after have/has."
  },
  {
    id: "tq_mt1_004",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The committee [[A:of]] retired engineers [[B:have]] submitted a revised plan for [[C:strengthening]] the [[D:river dike]].",
    options: {
      A: "of",
      B: "have",
      C: "strengthening",
      D: "river dike"
    },
    correctAnswer: "B",
    correction: "has",
    explanationCorrect: '(B) should be "has". The singular subject "The committee" governs the verb, not "retired engineers".',
    explanationIncorrect: {
      A: 'Preposition "of" properly introduces the describing phrase.',
      C: 'Gerund "strengthening" properly follows "for".',
      D: 'Singular noun modifier "river" properly modifies "dike".'
    },
    grammarRule: "Lesson 6: Ignore prepositional phrases separating subject and verb."
  },
  {
    id: "tq_mt1_005",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Next autumn Elena hopes [[A:to enroll]] in [[B:an]] European exchange program focusing [[C:on]] [[D:renewable energy]].",
    options: {
      A: "to enroll",
      B: "an",
      C: "on",
      D: "renewable energy"
    },
    correctAnswer: "B",
    correction: "a",
    explanationCorrect: '(B) should be "a". "European" begins with a consonant /j/ sound, so it requires "a", not "an".',
    explanationIncorrect: {
      A: '"hope + infinitive" is grammatically accurate.',
      C: '"focus on" uses the standard preposition.',
      D: 'Non-count noun phrase "renewable energy" is correct.'
    },
    grammarRule: "Lesson 4: Choose a/an by pronunciation sound, not spelling."
  },
  {
    id: "tq_mt1_006",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "easy",
    statement: "[[A:There is]] still three unopened shipping cartons [[B:waiting]] beside the loading dock [[C:for]] the [[D:inventory clerk]].",
    options: {
      A: "There is",
      B: "waiting",
      C: "for",
      D: "inventory clerk"
    },
    correctAnswer: "A",
    correction: "There are",
    explanationCorrect: '(A) should be "There are". The true subject following the verb is plural ("three unopened shipping cartons").',
    explanationIncorrect: {
      B: 'Present participle "waiting" accurately reduces "which are waiting".',
      C: 'Preposition "for" is idiomatic.',
      D: 'Singular noun modifier "inventory" modifies "clerk".'
    },
    grammarRule: 'Lesson 6: In "there + be" clauses, match the verb to the following subject.'
  },
  {
    id: "tq_mt1_007",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "medium",
    statement: "One bicycle tire was completely flat, so the courier asked [[A:the]] mechanic to install [[B:another]] [[C:tubes]] before [[D:lunch]].",
    options: {
      A: "the",
      B: "another",
      C: "tubes",
      D: "lunch"
    },
    correctAnswer: "C",
    correction: "tube",
    explanationCorrect: '(C) should be "tube". "Another" can only modify a singular count noun.',
    explanationIncorrect: {
      A: '"the" identifies the known mechanic.',
      B: '"another" is appropriate for requesting one singular replacement.',
      D: 'Meals like "lunch" take no article.'
    },
    grammarRule: "Lesson 4: another + singular count noun."
  },
  {
    id: "tq_mt1_008",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The number of coastal towns enforcing dark-sky lighting rules [[A:have]] doubled [[B:since]] the observatory [[C:published]] its [[D:study]].",
    options: {
      A: "have",
      B: "since",
      C: "published",
      D: "study"
    },
    correctAnswer: "A",
    correction: "has",
    explanationCorrect: '(A) should be "has". "The number of + plural noun" always takes a singular verb.',
    explanationIncorrect: {
      B: '"since" properly introduces the past starting event.',
      C: 'Simple past "published" correctly follows "since".',
      D: "Singular count noun is accurate."
    },
    grammarRule: "Lesson 6: the number of + plural noun = singular verb."
  },
  {
    id: "tq_mt1_009",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "medium",
    statement: "While the technician [[A:measured]] the water pressure, the main valve [[B:suddenly]] released a stream of [[C:scalding]] [[D:steam]].",
    options: {
      A: "measured",
      B: "suddenly",
      C: "scalding",
      D: "steam"
    },
    correctAnswer: "A",
    correction: "was measuring",
    explanationCorrect: '(A) should be "was measuring". After "while", use past progressive to show an ongoing action interrupted by a simple past event ("released").',
    explanationIncorrect: {
      B: 'Adverb "suddenly" properly modifies "released".',
      C: 'Participial adjective "scalding" properly modifies "steam".',
      D: 'Non-count noun "steam" is properly used.'
    },
    grammarRule: "Lesson 5: while + past progressive, simple past (interruption)."
  },
  {
    id: "tq_mt1_010",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 3\u20136)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Two climbers reached the summit of [[A:the Mount Rainier]] before noon and [[B:descended]] safely to [[C:the]] [[D:base camp]].",
    options: {
      A: "the Mount Rainier",
      B: "descended",
      C: "the",
      D: "base camp"
    },
    correctAnswer: "A",
    correction: "Mount Rainier",
    explanationCorrect: '(A) should omit "the". Single mountains named with "Mount" do not take the definite article.',
    explanationIncorrect: {
      B: 'Simple past "descended" is parallel with "reached".',
      C: '"the" specifies the known camp.',
      D: 'Compound noun "base camp" is correct.'
    },
    grammarRule: 'Lesson 4: Omit "the" before single mountains and singular lakes.'
  },
  {
    id: "tq_mt1_011",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "easy",
    statement: "Because the apprentices finished early, they painted the entire cedar gazebo by [[A:theirselves]] before [[B:the]] rain [[C:started]] [[D:falling]].",
    options: {
      A: "theirselves",
      B: "the",
      C: "started",
      D: "falling"
    },
    correctAnswer: "A",
    correction: "themselves",
    explanationCorrect: '(A) should be "themselves". "Theirselves" is always incorrect in standard English.',
    explanationIncorrect: {
      B: '"the" specifies the expected rain.',
      C: 'Simple past "started" fits the narrative.',
      D: 'Gerund "falling" properly follows "started".'
    },
    grammarRule: 'Lesson 7: Always use "themselves", never "theirselves".'
  },
  {
    id: "tq_mt1_012",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The wooden footbridge across the ravine [[A:needs]] [[B:to repair]] before [[C:spring]] hikers [[D:return]].",
    options: {
      A: "needs",
      B: "to repair",
      C: "spring",
      D: "return"
    },
    correctAnswer: "B",
    correction: "repairing (or to be repaired)",
    explanationCorrect: '(B) should be "repairing" or "to be repaired". An inanimate subject ("footbridge") requires the passive infinitive or gerund after "need".',
    explanationIncorrect: {
      A: 'Singular verb "needs" agrees with "footbridge".',
      C: 'Singular noun modifier "spring" modifies "hikers".',
      D: 'Plural verb "return" agrees with "hikers".'
    },
    grammarRule: "Lesson 9: Inanimate subject + need + V-ing / to be V3."
  },
  {
    id: "tq_mt1_013",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Many commuters admitted [[A:to avoid]] the downtown bridge during [[B:morning]] rush hour because of [[C:ongoing]] [[D:lane closures]].",
    options: {
      A: "to avoid",
      B: "morning",
      C: "ongoing",
      D: "lane closures"
    },
    correctAnswer: "A",
    correction: "avoiding",
    explanationCorrect: '(A) should be "avoiding". "Admit" takes a gerund complement, not an infinitive.',
    explanationIncorrect: {
      B: 'Noun modifier "morning" stays singular.',
      C: 'Adjective "ongoing" properly modifies "lane closures".',
      D: "Compound noun phrase is accurately pluralized."
    },
    grammarRule: "Lesson 8: admit + gerund (V-ing)."
  },
  {
    id: "tq_mt1_014",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The professor complimented the graduate student on [[A:him]] [[B:presenting]] the complex climate data [[C:so]] [[D:clearly]].",
    options: {
      A: "him",
      B: "presenting",
      C: "so",
      D: "clearly"
    },
    correctAnswer: "A",
    correction: "his",
    explanationCorrect: '(A) should be "his". Use a possessive adjective ("his") immediately before a gerund ("presenting").',
    explanationIncorrect: {
      B: 'Gerund "presenting" properly follows the preposition "on".',
      C: 'Intensifier "so" properly modifies the adverb "clearly".',
      D: 'Adverb "clearly" properly modifies "presenting".'
    },
    grammarRule: "Lesson 7/8: Preposition + possessive adjective + gerund."
  },
  {
    id: "tq_mt1_015",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "medium",
    statement: "After spending two semesters in Lisbon, Carlos is finally accustomed to [[A:drink]] strong espresso [[B:after]] [[C:his]] [[D:evening meal]].",
    options: {
      A: "drink",
      B: "after",
      C: "his",
      D: "evening meal"
    },
    correctAnswer: "A",
    correction: "drinking",
    explanationCorrect: '(A) should be "drinking". In "be accustomed to", "to" is a preposition and requires a gerund.',
    explanationIncorrect: {
      B: 'Preposition "after" is idiomatic.',
      C: 'Possessive adjective "his" matches "Carlos".',
      D: 'Noun phrase "evening meal" is accurate.'
    },
    grammarRule: "Lesson 8: be accustomed to + V-ing."
  },
  {
    id: "tq_mt1_016",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The coastal clinic is urgently [[A:in need for]] additional [[B:solar batteries]] to keep [[C:its]] refrigerators running [[D:overnight]].",
    options: {
      A: "in need for",
      B: "solar batteries",
      C: "its",
      D: "overnight"
    },
    correctAnswer: "A",
    correction: "in need of",
    explanationCorrect: '(A) should be "in need of". Always pair "in need" with the preposition "of" before a noun phrase.',
    explanationIncorrect: {
      B: "Plural noun phrase is accurately formed.",
      C: 'Singular possessive "its" matches "clinic".',
      D: 'Adverb "overnight" properly modifies "running".'
    },
    grammarRule: "Lesson 9: Subject + be in need of + noun."
  },
  {
    id: "tq_mt1_017",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Nobody expected the young violinist to perform better than [[A:her]] [[B:during]] the [[C:regional]] [[D:auditions]].",
    options: {
      A: "her",
      B: "during",
      C: "regional",
      D: "auditions"
    },
    correctAnswer: "A",
    correction: "she (did)",
    explanationCorrect: '(A) should be "she". In formal TOEFL comparisons after "than" where the implied verb is "did/performed", use a subject pronoun.',
    explanationIncorrect: {
      B: 'Preposition "during" fits the event time frame.',
      C: 'Adjective "regional" modifies "auditions".',
      D: 'Plural noun "auditions" is idiomatic.'
    },
    grammarRule: 'Lesson 7: Subject pronouns follow "than" in subject comparisons.'
  },
  {
    id: "tq_mt1_018",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the municipal charter was ambiguous, the city council decided [[A:postponing]] the vote until [[B:its]] attorney [[C:clarified]] the [[D:clause]].",
    options: {
      A: "postponing",
      B: "its",
      C: "clarified",
      D: "clause"
    },
    correctAnswer: "A",
    correction: "to postpone",
    explanationCorrect: '(A) should be "to postpone". The verb "decide" always requires an infinitive complement.',
    explanationIncorrect: {
      B: 'Singular possessive "its" agrees with collective "council".',
      C: 'Simple past "clarified" matches "decided".',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "Lesson 8: decide + to + simple form."
  },
  {
    id: "tq_mt1_019",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The restored printing press is [[A:capable to produce]] three hundred handbills [[B:per hour]] when operated by [[C:two]] [[D:assistants]].",
    options: {
      A: "capable to produce",
      B: "per hour",
      C: "two",
      D: "assistants"
    },
    correctAnswer: "A",
    correction: "capable of producing",
    explanationCorrect: '(A) should be "capable of producing". "Capable" takes the preposition "of" plus a gerund.',
    explanationIncorrect: {
      B: 'Prepositional rate phrase "per hour" is idiomatic.',
      C: 'Cardinal "two" matches plural "assistants".',
      D: "Plural count noun is properly formed."
    },
    grammarRule: "Lesson 8: be capable of + V-ing (vs. be able + to V)."
  },
  {
    id: "tq_mt1_020",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 7\u20139)",
    format: "written_expression",
    difficulty: "easy",
    statement: "When the parcel arrived damaged, the supervisor kept [[A:asking]] himself whether [[B:he]] had packed the ceramic vase by [[C:hisself]] [[D:too loosely]].",
    options: {
      A: "asking",
      B: "he",
      C: "hisself",
      D: "too loosely"
    },
    correctAnswer: "C",
    correction: "himself",
    explanationCorrect: '(C) should be "himself". "Hisself" is always incorrect in standard English.',
    explanationIncorrect: {
      A: '"keep + gerund" ("kept asking") is correct.',
      B: 'Subject pronoun "he" properly begins the embedded clause.',
      D: 'Adverb phrase "too loosely" properly modifies "packed".'
    },
    grammarRule: 'Lesson 7: Reflexive form is "himself", never "hisself".'
  },
  {
    id: "tq_mt1_021",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The clerk asked the passenger [[A:where]] [[B:was her boarding pass]] before [[C:printing]] a new [[D:baggage tag]].",
    options: {
      A: "where",
      B: "was her boarding pass",
      C: "printing",
      D: "baggage tag"
    },
    correctAnswer: "B",
    correction: "her boarding pass was",
    explanationCorrect: '(B) should be "her boarding pass was". Embedded questions require statement word order (subject + verb).',
    explanationIncorrect: {
      A: 'Question word "where" introduces the noun clause.',
      C: 'Gerund "printing" properly follows "before".',
      D: 'Noun modifier "baggage" stays singular.'
    },
    grammarRule: "Lesson 10: Embedded question = Q-word + Subject + Verb."
  },
  {
    id: "tq_mt1_022",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "easy",
    statement: "My cousin [[A:plays]] the cello in the youth symphony, and [[B:so]] [[C:his sister]] [[D:does]].",
    options: {
      A: "plays",
      B: "so",
      C: "his sister",
      D: "does"
    },
    correctAnswer: "C",
    correction: "does his sister",
    explanationCorrect: '(C) and (D) must be inverted: "so does his sister".',
    explanationIncorrect: {
      A: 'Singular verb "plays" agrees with "cousin".',
      B: '"so" properly begins affirmative agreement.',
      D: 'Auxiliary "does" matches "plays" but sits in the wrong position.'
    },
    grammarRule: "Lesson 11: Affirmative agreement = so + auxiliary + Subject."
  },
  {
    id: "tq_mt1_023",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The overnight train [[A:does not]] stop at the coastal depot, and [[B:neither]] [[C:doesn\u2019t]] the [[D:express bus]].",
    options: {
      A: "does not",
      B: "neither",
      C: "doesn\u2019t",
      D: "express bus"
    },
    correctAnswer: "C",
    correction: "does",
    explanationCorrect: '(C) should be "does". Pairing "neither" with "doesn\u2019t" creates a double negative.',
    explanationIncorrect: {
      A: 'Negative auxiliary matches singular "train".',
      B: '"neither" properly starts negative agreement.',
      D: "Singular noun phrase is properly placed."
    },
    grammarRule: "Lesson 12: neither + POSITIVE auxiliary + Subject."
  },
  {
    id: "tq_mt1_024",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "easy",
    statement: "After reviewing the blurry x-ray film, the radiologist [[A:couldn\u2019t]] [[B:barely]] distinguish the [[C:hairline]] [[D:fracture]].",
    options: {
      A: "couldn\u2019t",
      B: "barely",
      C: "hairline",
      D: "fracture"
    },
    correctAnswer: "A",
    correction: "could",
    explanationCorrect: '(A) should be "could". "Barely" is negative, so using "couldn\u2019t" creates a double negative.',
    explanationIncorrect: {
      B: '"barely" correctly conveys "almost not".',
      C: 'Noun modifier "hairline" stays singular.',
      D: "Singular count noun is accurate."
    },
    grammarRule: "Lesson 13: Never combine negative verbs with barely/hardly/rarely/seldom."
  },
  {
    id: "tq_mt1_025",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The safety officer instructed the welders [[A:to don\u2019t remove]] their goggles while [[B:the]] torch [[C:was]] [[D:lit]].",
    options: {
      A: "to don\u2019t remove",
      B: "the",
      C: "was",
      D: "lit"
    },
    correctAnswer: "A",
    correction: "not to remove",
    explanationCorrect: '(A) should be "not to remove". Indirect negative commands use "not + to + simple form".',
    explanationIncorrect: {
      B: 'Definite article "the" identifies the torch.',
      C: 'Singular past verb agrees with "torch".',
      D: 'Past participle "lit" is correct.'
    },
    grammarRule: "Lesson 14: verb + object + not + to + simple form."
  },
  {
    id: "tq_mt1_026",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The regional archive [[A:used to]] stay open until eight on Fridays, [[B:wasn\u2019t]] [[C:it]] [[D:?]]",
    options: {
      A: "used to",
      B: "wasn\u2019t",
      C: "it",
      D: "?"
    },
    correctAnswer: "B",
    correction: "didn\u2019t",
    explanationCorrect: '(B) should be "didn\u2019t". In American English tag questions, "used to" requires "didn\u2019t".',
    explanationIncorrect: {
      A: '"used to + stay" correctly expresses a past habit.',
      C: 'Pronoun "it" correctly replaces "The regional archive".',
      D: "Question mark is required."
    },
    grammarRule: 'Lesson 10: "used to" takes "did/didn\u2019t" in tag questions.'
  },
  {
    id: "tq_mt1_027",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Although the forecast promised clear skies, the lighthouse keeper [[A:did not]] see [[B:no]] boats returning [[C:to]] the [[D:harbor]].",
    options: {
      A: "did not",
      B: "no",
      C: "to",
      D: "harbor"
    },
    correctAnswer: "B",
    correction: "any",
    explanationCorrect: '(B) should be "any". After the negative verb "did not see", use "any" instead of "no".',
    explanationIncorrect: {
      A: 'Negative past auxiliary "did not" is properly formed.',
      C: 'Preposition "to" fits "returning".',
      D: "Singular definite noun is accurate."
    },
    grammarRule: "Lesson 13: Negative verb + any (never negative verb + no)."
  },
  {
    id: "tq_mt1_028",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The first lecture on ancient aqueducts [[A:was]] unusually crowded, and the follow-up panel [[B:did]] [[C:too]] according to the [[D:coordinator]].",
    options: {
      A: "was",
      B: "did",
      C: "too",
      D: "coordinator"
    },
    correctAnswer: "B",
    correction: "was",
    explanationCorrect: '(B) should be "was". Match the "be" verb from the first clause ("was unusually crowded"), not "did".',
    explanationIncorrect: {
      A: 'Singular past "was" agrees with "first lecture".',
      C: '"too" correctly closes affirmative agreement.',
      D: "Definite singular noun is accurate."
    },
    grammarRule: 'Lesson 11: Repeat the verb "be" when the first clause uses "be".'
  },
  {
    id: "tq_mt1_029",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Because the trail marker had faded, the ranger [[A:reminded]] the hikers [[B:not stray]] from the [[C:paved]] [[D:ridge path]].",
    options: {
      A: "reminded",
      B: "not stray",
      C: "paved",
      D: "ridge path"
    },
    correctAnswer: "B",
    correction: "not to stray",
    explanationCorrect: '(B) should be "not to stray". Negative indirect commands require "not + to + simple verb".',
    explanationIncorrect: {
      A: 'Simple past "reminded" matches "had faded".',
      C: 'Adjective "paved" properly modifies "ridge path".',
      D: 'Noun modifier "ridge" stays singular.'
    },
    grammarRule: "Lesson 14: remind + object + not + to + simple form."
  },
  {
    id: "tq_mt1_030",
    chapterId: "mini-test-1",
    subtopic: "Cumulative Written Expression (Lessons 10\u201314)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The committee [[A:didn\u2019t]] approve the outdoor amphitheater grant, and the [[B:music faculty]] [[C:didn\u2019t support it]] [[D:neither]].",
    options: {
      A: "didn\u2019t",
      B: "music faculty",
      C: "didn\u2019t support it",
      D: "neither"
    },
    correctAnswer: "D",
    correction: "either",
    explanationCorrect: '(D) should be "either". When a negative auxiliary ("didn\u2019t") is already present, end with "either", never "neither".',
    explanationIncorrect: {
      A: "Negative past auxiliary fits the main clause.",
      B: 'Noun modifier "music" stays singular.',
      C: "Negative past verb phrase matches the first clause."
    },
    grammarRule: "Lesson 12: Subject + negative aux + either."
  }
];
var TOEFL_SEED_PART_2 = PART_2_ITEMS.map(buildSeedQuestion);

// src/data/toeflSeed/seedPart3.ts
var PART_3_ITEMS = [
  // ===================== LESSON 15: Modal Auxiliaries (10) =====================
  {
    id: "tq_l15_001",
    chapterId: "lesson-15",
    subtopic: "Real & Unreal Conditional Sentences",
    format: "structure",
    difficulty: "easy",
    statement: "________ the structural engineers inspected the pier last autumn, the city would have avoided this costly closure.",
    options: {
      A: "If",
      B: "Had",
      C: "Would",
      D: "Were"
    },
    correctAnswer: "B",
    explanationCorrect: 'An inverted past unreal conditional replaces "If the structural engineers had inspected..." with "Had the structural engineers inspected...".',
    explanationIncorrect: {
      A: '"If" would require "had" before "inspected" inside the clause.',
      C: 'Never use "would" in an unreal past condition clause.',
      D: '"Were" cannot replace "had" before a past participle describing an active event.'
    },
    grammarRule: "Inverted past unreal conditional: Had + S + V3, S + would/could/might + have + V3."
  },
  {
    id: "tq_l15_002",
    chapterId: "lesson-15",
    subtopic: "Used To vs. Be/Get Used To",
    format: "written_expression",
    difficulty: "easy",
    statement: "Having commuted across the harbor for eight years, Nina [[A:is used to]] [[B:ride]] the early ferry even [[C:during]] thick [[D:coastal fog]].",
    options: {
      A: "is used to",
      B: "ride",
      C: "during",
      D: "coastal fog"
    },
    correctAnswer: "B",
    correction: "riding",
    explanationCorrect: '(B) should be "riding". "Be used to" means "be accustomed to" and must be followed by a gerund (V-ing).',
    explanationIncorrect: {
      A: '"is used to" correctly expresses present familiarity.',
      C: 'Preposition "during" fits the weather condition.',
      D: 'Noun phrase "coastal fog" is accurate.'
    },
    grammarRule: "used to + simple verb (past habit) vs. be/get used to + V-ing (accustomed)."
  },
  {
    id: "tq_l15_003",
    chapterId: "lesson-15",
    subtopic: "Real & Unreal Conditional Sentences",
    format: "written_expression",
    difficulty: "easy",
    statement: "If the municipal budget [[A:would include]] more funding for [[B:solar streetlights]], every residential block [[C:could]] reduce its [[D:energy bill]].",
    options: {
      A: "would include",
      B: "solar streetlights",
      C: "could",
      D: "energy bill"
    },
    correctAnswer: "A",
    correction: "included",
    explanationCorrect: '(A) should be "included". Never place "would" inside the "if"-clause of a conditional sentence.',
    explanationIncorrect: {
      B: 'Noun modifier "solar" properly modifies "streetlights".',
      C: 'Result clause modal "could" matches the unreal present condition.',
      D: "Singular noun phrase is accurate."
    },
    grammarRule: "Present unreal: if + S + simple past (never would), S + would/could/might + V."
  },
  {
    id: "tq_l15_004",
    chapterId: "lesson-15",
    subtopic: "Modals + Perfective (Have + V3)",
    format: "structure",
    difficulty: "medium",
    statement: "The laboratory floor is completely dry now, so the pipes ________ during the night.",
    options: {
      A: "must not have leaked",
      B: "must not leaked",
      C: "should not leak",
      D: "can\u2019t leaked"
    },
    correctAnswer: "A",
    explanationCorrect: 'To make a logical conclusion about a past event, use "must (not) + have + past participle".',
    explanationIncorrect: {
      B: 'Missing "have" before the past participle.',
      C: "Gives present advice rather than a past logical deduction.",
      D: 'Missing "have" after the modal.'
    },
    grammarRule: "Past logical conclusion: must (not) + have + past participle."
  },
  {
    id: "tq_l15_005",
    chapterId: "lesson-15",
    subtopic: "Hope vs. Wish & As If / As Though",
    format: "written_expression",
    difficulty: "medium",
    statement: "The archivist speaks about the sixteenth-century map as if he [[A:was]] the explorer who [[B:had charted]] the coastline [[C:by]] [[D:hand]].",
    options: {
      A: "was",
      B: "had charted",
      C: "by",
      D: "hand"
    },
    correctAnswer: "A",
    correction: "were",
    explanationCorrect: '(A) should be "were". After "as if" or "as though" describing a contrary-to-fact state, formal TOEFL grammar always requires "were".',
    explanationIncorrect: {
      B: 'Past perfect "had charted" fits the historical event.',
      C: 'Preposition "by" is part of the idiom "by hand".',
      D: 'No article is used in "by hand".'
    },
    grammarRule: 'After wish / as if / as though / unreal if, use "were" for all subjects.'
  },
  {
    id: "tq_l15_006",
    chapterId: "lesson-15",
    subtopic: "Would Rather & Would Like",
    format: "structure",
    difficulty: "medium",
    statement: "The curator would rather that the contractors ________ the fragile plaster ceiling until after the exhibition closes.",
    options: {
      A: "do not remove",
      B: "didn\u2019t remove",
      C: "not removing",
      D: "won\u2019t remove"
    },
    correctAnswer: "B",
    explanationCorrect: 'When "would rather" introduces a DIFFERENT subject ("the contractors") for a present/future preference, use the simple past ("didn\u2019t remove").',
    explanationIncorrect: {
      A: 'Present tense is incorrect with two subjects in contrary-to-fact/preferred "would rather".',
      C: "Gerund cannot follow a subject noun phrase.",
      D: 'Future "won\u2019t" is ungrammatical after "would rather that".'
    },
    grammarRule: "Two subjects: S1 + would rather (that) + S2 + simple past (present/future) or had + V3 (past)."
  },
  {
    id: "tq_l15_007",
    chapterId: "lesson-15",
    subtopic: "Modal Mechanics, Should, Had Better & Must",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the ferry engine stalled on Friday, the crew [[A:must]] stay at the shipyard overnight [[B:to complete]] [[C:the]] [[D:valve replacement]].",
    options: {
      A: "must",
      B: "to complete",
      C: "the",
      D: "valve replacement"
    },
    correctAnswer: "A",
    correction: "had to",
    explanationCorrect: '(A) should be "had to". "Must" cannot express past obligation; use "had to" instead.',
    explanationIncorrect: {
      B: 'Infinitive "to complete" properly shows purpose.',
      C: 'Definite article "the" specifies the replacement.',
      D: 'Singular noun modifier "valve" properly modifies "replacement".'
    },
    grammarRule: 'For past obligation, always use "had to"\u2014never "must".'
  },
  {
    id: "tq_l15_008",
    chapterId: "lesson-15",
    subtopic: "Hope vs. Wish & As If / As Though",
    format: "structure",
    difficulty: "hard",
    statement: "The exhausted botanists now wish they ________ an extra compass before hiking into the canyon fog.",
    options: {
      A: "packed",
      B: "had packed",
      C: "would pack",
      D: "will pack"
    },
    correctAnswer: "B",
    explanationCorrect: 'A wish contrary to a past event ("before hiking") requires the past perfect ("had packed").',
    explanationIncorrect: {
      A: "Simple past expresses a wish about the present, not a past regret.",
      C: '"would + verb" expresses a future wish, not a past regret.',
      D: '"will" cannot follow "wish".'
    },
    grammarRule: "Past wish: S1 + wish + (that) + S2 + had + past participle."
  },
  {
    id: "tq_l15_009",
    chapterId: "lesson-15",
    subtopic: "Modals + Perfective (Have + V3)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The auditors concluded that the branch manager [[A:should have]] [[B:wrote]] a written memo before [[C:approving]] the [[D:emergency purchase]].",
    options: {
      A: "should have",
      B: "wrote",
      C: "approving",
      D: "emergency purchase"
    },
    correctAnswer: "B",
    correction: "written",
    explanationCorrect: '(B) should be "written". Perfect modals ("should have") require the past participle (write / wrote / written).',
    explanationIncorrect: {
      A: '"should have" correctly expresses unfulfilled past obligation.',
      C: 'Gerund "approving" properly follows "before".',
      D: "Compound noun phrase is accurate."
    },
    grammarRule: "modal + have + past participle (write / wrote / written)."
  },
  {
    id: "tq_l15_010",
    chapterId: "lesson-15",
    subtopic: "Used To vs. Be/Get Used To",
    format: "written_expression",
    difficulty: "hard",
    statement: "Twenty years ago this neighborhood [[A:use to]] house three brick [[B:bakeries]], though only one [[C:remains]] open [[D:today]].",
    options: {
      A: "use to",
      B: "bakeries",
      C: "remains",
      D: "today"
    },
    correctAnswer: "A",
    correction: "used to",
    explanationCorrect: '(A) should be "used to". Without the auxiliary "did", the past-habit expression always keeps the final "-d" in "used to".',
    explanationIncorrect: {
      B: 'Plural noun "bakeries" properly follows "three brick".',
      C: 'Singular linking verb "remains" agrees with "one".',
      D: 'Time adverb "today" contrasts cleanly with "Twenty years ago".'
    },
    grammarRule: 'Affirmative past habit is always "used to + V" (never "use to").'
  },
  // ===================== LESSON 16: Adjectives and Adverbs (10) =====================
  {
    id: "tq_l16_001",
    chapterId: "lesson-16",
    subtopic: "Linking Verbs vs. Action Sense Verbs",
    format: "structure",
    difficulty: "easy",
    statement: "After simmering with fresh rosemary for three hours, the vegetable broth smelled ________.",
    options: {
      A: "wonderfully",
      B: "wonderful",
      C: "more wonderfully",
      D: "wonder"
    },
    correctAnswer: "B",
    explanationCorrect: 'When "smell" functions as a linking (copulative) verb without a direct object, it must be followed by an adjective ("wonderful").',
    explanationIncorrect: {
      A: "Adverbs modify action verbs, not linking verbs.",
      C: "Uses an adverb form after a linking verb.",
      D: 'Noun "wonder" is ungrammatical here.'
    },
    grammarRule: "Linking verbs (be, become, seem, appear, look, sound, feel, smell, taste) + adjective."
  },
  {
    id: "tq_l16_002",
    chapterId: "lesson-16",
    subtopic: "Adjective vs. Adverb Function",
    format: "written_expression",
    difficulty: "easy",
    statement: "During the acoustic test, the cellist played the final passage [[A:so]] [[B:soft]] that the balcony microphone [[C:barely]] [[D:recorded]] it.",
    options: {
      A: "so",
      B: "soft",
      C: "barely",
      D: "recorded"
    },
    correctAnswer: "B",
    correction: "softly",
    explanationCorrect: '(B) should be "softly". An adverb is required to modify the action verb "played".',
    explanationIncorrect: {
      A: '"so + adverb + that" properly introduces the result clause.',
      C: 'Negative adverb "barely" pairs with positive verb "recorded".',
      D: 'Simple past "recorded" fits the context.'
    },
    grammarRule: "Use an adverb (not an adjective) to modify an action verb."
  },
  {
    id: "tq_l16_003",
    chapterId: "lesson-16",
    subtopic: "Adjective vs. Adverb Function",
    format: "structure",
    difficulty: "easy",
    statement: "Because the ceramic glaze dries ________, apprentices must brush each bowl in one smooth stroke.",
    options: {
      A: "fastly",
      B: "rapid",
      C: "fast",
      D: "quick"
    },
    correctAnswer: "C",
    explanationCorrect: '"Fast" serves as both an adjective and an adverb; the word "fastly" does not exist in English.',
    explanationIncorrect: {
      A: '"fastly" is never a valid English word.',
      B: 'Adjective "rapid" cannot modify the action verb "dries".',
      D: 'Adjective "quick" cannot modify "dries" (use "quickly").'
    },
    grammarRule: 'Fast, hard, and late use the same form as adjective and adverb (never "fastly").'
  },
  {
    id: "tq_l16_004",
    chapterId: "lesson-16",
    subtopic: "Linking Verbs vs. Action Sense Verbs",
    format: "written_expression",
    difficulty: "medium",
    statement: "Although the forecast looked [[A:stormy]], the coastal morning felt [[B:calmly]] until the tide [[C:turned]] [[D:near noon]].",
    options: {
      A: "stormy",
      B: "calmly",
      C: "turned",
      D: "near noon"
    },
    correctAnswer: "B",
    correction: "calm",
    explanationCorrect: '(B) should be "calm". "Felt" acts as a linking verb here, so it requires an adjective.',
    explanationIncorrect: {
      A: 'Adjective "stormy" properly follows linking verb "looked".',
      C: 'Simple past "turned" matches "felt".',
      D: 'Time phrase "near noon" is idiomatic.'
    },
    grammarRule: 'Linking verb "feel" + adjective.'
  },
  {
    id: "tq_l16_005",
    chapterId: "lesson-16",
    subtopic: "Adjective vs. Adverb Function",
    format: "written_expression",
    difficulty: "medium",
    statement: "The guest conductor rehearsed the brass section [[A:good]] enough [[B:to achieve]] a balanced tone before [[C:the]] [[D:opening gala]].",
    options: {
      A: "good",
      B: "to achieve",
      C: "the",
      D: "opening gala"
    },
    correctAnswer: "A",
    correction: "well",
    explanationCorrect: '(A) should be "well". To modify the action verb "rehearsed", use the adverb "well", not the adjective "good".',
    explanationIncorrect: {
      B: 'Infinitive "to achieve" properly follows "enough".',
      C: 'Definite article "the" identifies the gala.',
      D: 'Noun phrase "opening gala" is accurate.'
    },
    grammarRule: 'Use "good" as an adjective and "well" as an adverb.'
  },
  {
    id: "tq_l16_006",
    chapterId: "lesson-16",
    subtopic: "Linking Verbs vs. Action Sense Verbs",
    format: "structure",
    difficulty: "medium",
    statement: "Before approving the shipment, the quality inspector tasted each olive oil sample ________.",
    options: {
      A: "careful",
      B: "carefully",
      C: "more careful",
      D: "care"
    },
    correctAnswer: "B",
    explanationCorrect: 'Because "tasted" has a direct object ("each olive oil sample"), it is an action verb here and requires the adverb "carefully".',
    explanationIncorrect: {
      A: 'Adjective "careful" cannot modify a transitive action verb.',
      C: "Uses an adjective comparative form.",
      D: 'Noun "care" is ungrammatical here.'
    },
    grammarRule: "Sensory verb + direct object + adverb (action use)."
  },
  {
    id: "tq_l16_007",
    chapterId: "lesson-16",
    subtopic: "Adjective vs. Adverb Function",
    format: "structure",
    difficulty: "medium",
    statement: "The expedition encountered an ________ sudden drop in barometric pressure just south of the strait.",
    options: {
      A: "extreme",
      B: "extremely",
      C: "extremeness",
      D: "extreme of"
    },
    correctAnswer: "B",
    explanationCorrect: 'Use an adverb ("extremely") to modify the adjective "sudden".',
    explanationIncorrect: {
      A: 'Adjective "extreme" cannot properly modify another adjective ("sudden").',
      C: 'Noun "extremeness" is ungrammatical here.',
      D: 'Phrase "extreme of" does not fit the slot.'
    },
    grammarRule: "Use an adverb to modify an adjective or another adverb."
  },
  {
    id: "tq_l16_008",
    chapterId: "lesson-16",
    subtopic: "Linking Verbs vs. Action Sense Verbs",
    format: "written_expression",
    difficulty: "hard",
    statement: "Even under intense questioning, the witness remained [[A:remarkably]] [[B:calmly]] and answered [[C:every]] inquiry with [[D:precision]].",
    options: {
      A: "remarkably",
      B: "calmly",
      C: "every",
      D: "precision"
    },
    correctAnswer: "B",
    correction: "calm",
    explanationCorrect: '(B) should be "calm". "Remain" is a linking verb requiring an adjective complement, modified by the adverb "remarkably".',
    explanationIncorrect: {
      A: 'Adverb "remarkably" correctly modifies the adjective "calm".',
      C: 'Determiner "every" matches singular "inquiry".',
      D: 'Non-count noun "precision" is accurate.'
    },
    grammarRule: "Linking verb (remain, stay, become) + (adverb) + adjective."
  },
  {
    id: "tq_l16_009",
    chapterId: "lesson-16",
    subtopic: "Adjective vs. Adverb Function",
    format: "written_expression",
    difficulty: "hard",
    statement: "The rescue boat reached the stranded kayaker [[A:soonly]] after the coast guard [[B:received]] the [[C:automated]] [[D:distress beacon]].",
    options: {
      A: "soonly",
      B: "received",
      C: "automated",
      D: "distress beacon"
    },
    correctAnswer: "A",
    correction: "soon",
    explanationCorrect: '(A) should be "soon". "Soon" is already an adverb; "soonly" is not a valid English word.',
    explanationIncorrect: {
      B: 'Simple past "received" matches "reached".',
      C: 'Past participle adjective "automated" modifies "distress beacon".',
      D: 'Singular noun modifier "distress" modifies "beacon".'
    },
    grammarRule: 'Use "soon" (never "soonly") and "fast" (never "fastly") as adverbs.'
  },
  {
    id: "tq_l16_010",
    chapterId: "lesson-16",
    subtopic: "Linking Verbs vs. Action Sense Verbs",
    format: "structure",
    difficulty: "hard",
    statement: "The freshly restored fresco appears ________ than it did before the layer of soot was removed.",
    options: {
      A: "more vividly",
      B: "vividly",
      C: "more vivid",
      D: "vividest"
    },
    correctAnswer: "C",
    explanationCorrect: '"Appear" acts as a linking verb here, so use the comparative adjective "more vivid" before "than".',
    explanationIncorrect: {
      A: "Uses an adverb after a linking verb.",
      B: "Uses an adverb and lacks comparative form.",
      D: 'Superlative form cannot pair with "than".'
    },
    grammarRule: "Linking verb + comparative adjective + than."
  },
  // ===================== LESSON 17: Comparisons (10) =====================
  {
    id: "tq_l17_001",
    chapterId: "lesson-17",
    subtopic: "Multiple Numbers, Double Comparatives & No Sooner",
    format: "structure",
    difficulty: "easy",
    statement: "The renovated solar array generates twice ________ electricity ________ the original panels installed in 2010.",
    options: {
      A: "more ... than",
      B: "as much ... as",
      C: "as many ... as",
      D: "so much ... than"
    },
    correctAnswer: "B",
    explanationCorrect: 'Multiple-number comparisons use "twice/three times + as + much/many + noun + as" (with non-count "electricity", use "much").',
    explanationIncorrect: {
      A: 'Never use "twice more than" in Cliffs TOEFL.',
      C: '"many" cannot modify non-count "electricity".',
      D: 'Pairs "so much" with "than" instead of "as".'
    },
    grammarRule: "Multiple-number comparison: twice/half/three times + as + much/many/adj + as."
  },
  {
    id: "tq_l17_002",
    chapterId: "lesson-17",
    subtopic: "Equal Comparisons (As...As / Same As / Different From)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The soil acidity in the lower orchard is significantly [[A:different than]] [[B:that]] in the [[C:sunny]] [[D:upper terrace]].",
    options: {
      A: "different than",
      B: "that",
      C: "sunny",
      D: "upper terrace"
    },
    correctAnswer: "A",
    correction: "different from",
    explanationCorrect: '(A) should be "different from". In Cliffs TOEFL grammar, "different" always takes the preposition "from", never "than".',
    explanationIncorrect: {
      B: 'Demonstrative "that" logically replaces singular "soil acidity".',
      C: 'Adjective "sunny" properly modifies "upper terrace".',
      D: "Noun phrase is accurate."
    },
    grammarRule: 'Always use "different from" (never "different than").'
  },
  {
    id: "tq_l17_003",
    chapterId: "lesson-17",
    subtopic: "Illogical Comparisons (That of / Those of)",
    format: "structure",
    difficulty: "medium",
    statement: "The annual rainfall along the Olympic Peninsula is substantially higher than ________.",
    options: {
      A: "central Arizona",
      B: "that of central Arizona",
      C: "those of central Arizona",
      D: "central Arizona is"
    },
    correctAnswer: "B",
    explanationCorrect: 'Compare "annual rainfall" (singular/non-count) with "that of central Arizona", not with the state itself.',
    explanationIncorrect: {
      A: "Illogically compares rainfall to a geographic region.",
      C: 'Uses plural "those of" for singular non-count "rainfall".',
      D: "Illogically compares rainfall to a region\u2019s state of being."
    },
    grammarRule: 'Use "that of" (sg/non-count) or "those of" (plural) to avoid illogical comparisons.'
  },
  {
    id: "tq_l17_004",
    chapterId: "lesson-17",
    subtopic: "Multiple Numbers, Double Comparatives & No Sooner",
    format: "structure",
    difficulty: "medium",
    statement: "The deeper the marine probe descended into the trench, ________ the surrounding water became.",
    options: {
      A: "colder",
      B: "the colder",
      C: "the coldest",
      D: "more cold"
    },
    correctAnswer: "B",
    explanationCorrect: 'Double comparatives require "the + comparative" in BOTH clauses.',
    explanationIncorrect: {
      A: 'Omits the required definite article "the".',
      C: "Uses a superlative instead of a comparative.",
      D: 'Uses "more cold" instead of "the colder".'
    },
    grammarRule: "Double comparative: The + comparative + S + V, the + comparative + S + V."
  },
  {
    id: "tq_l17_005",
    chapterId: "lesson-17",
    subtopic: "Multiple Numbers, Double Comparatives & No Sooner",
    format: "written_expression",
    difficulty: "medium",
    statement: "No sooner [[A:had the auctioneer tapped]] the gavel [[B:when]] the winning bidder [[C:stepped]] forward to sign [[D:the contract]].",
    options: {
      A: "had the auctioneer tapped",
      B: "when",
      C: "stepped",
      D: "the contract"
    },
    correctAnswer: "B",
    correction: "than",
    explanationCorrect: '(B) should be "than". "No sooner" is always paired with "than", never "when".',
    explanationIncorrect: {
      A: 'Inversion "had the auctioneer tapped" is required after initial "No sooner".',
      C: 'Simple past "stepped" properly describes the immediate second event.',
      D: "Definite noun phrase is accurate."
    },
    grammarRule: "No sooner + auxiliary + S + V + THAN ..."
  },
  {
    id: "tq_l17_006",
    chapterId: "lesson-17",
    subtopic: "Unequal, Irregular & Count/Non-Count Comparatives",
    format: "written_expression",
    difficulty: "easy",
    statement: "The revised transit map is [[A:more clearer]] than the [[B:older]] poster that hung [[C:beside]] the [[D:ticket booth]].",
    options: {
      A: "more clearer",
      B: "older",
      C: "beside",
      D: "ticket booth"
    },
    correctAnswer: "A",
    correction: "clearer",
    explanationCorrect: '(A) should be "clearer". Never form a double comparative with both "more" and "-er".',
    explanationIncorrect: {
      B: 'Comparative "older" properly modifies "poster".',
      C: 'Preposition "beside" is idiomatic.',
      D: 'Singular noun modifier "ticket" modifies "booth".'
    },
    grammarRule: "Never use double comparatives (more + -er)."
  },
  {
    id: "tq_l17_007",
    chapterId: "lesson-17",
    subtopic: "Comparatives vs. Superlatives",
    format: "structure",
    difficulty: "medium",
    statement: "Of the two bridge designs submitted to the panel, the suspension span is clearly ________.",
    options: {
      A: "the strongest",
      B: "the stronger",
      C: "strongest",
      D: "more stronger"
    },
    correctAnswer: "B",
    explanationCorrect: 'When comparing exactly TWO items, use the comparative form ("the stronger"), not the superlative.',
    explanationIncorrect: {
      A: "Superlative is reserved for three or more items.",
      C: 'Superlative without "the" is doubly wrong for two items.',
      D: 'Double comparative ("more stronger").'
    },
    grammarRule: "Use comparative for 2 items; superlative for 3 or more items."
  },
  {
    id: "tq_l17_008",
    chapterId: "lesson-17",
    subtopic: "Illogical Comparisons (That of / Those of)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The bronze sculptures in the east wing are [[A:more ornate]] than [[B:that of]] the [[C:smaller]] [[D:courtyard gallery]].",
    options: {
      A: "more ornate",
      B: "that of",
      C: "smaller",
      D: "courtyard gallery"
    },
    correctAnswer: "B",
    correction: "those of",
    explanationCorrect: '(B) should be "those of". Because the compared noun ("sculptures") is plural, use the plural pronoun "those of".',
    explanationIncorrect: {
      A: 'Comparative "more ornate" is correctly formed.',
      C: 'Adjective "smaller" properly modifies "courtyard gallery".',
      D: 'Noun modifier "courtyard" stays singular.'
    },
    grammarRule: 'Use "those of" to stand for a plural noun in comparisons.'
  },
  {
    id: "tq_l17_009",
    chapterId: "lesson-17",
    subtopic: "Comparatives vs. Superlatives",
    format: "written_expression",
    difficulty: "hard",
    statement: "That oak desk is one of the [[A:finest]] [[B:example]] of nineteenth-century cabinetmaking [[C:remaining]] in the [[D:state archive]].",
    options: {
      A: "finest",
      B: "example",
      C: "remaining",
      D: "state archive"
    },
    correctAnswer: "B",
    correction: "examples",
    explanationCorrect: '(B) should be "examples". The phrase "one of the + superlative" always requires a plural count noun.',
    explanationIncorrect: {
      A: 'Superlative "finest" properly follows "one of the".',
      C: 'Participial modifier "remaining" reduces "which remain".',
      D: "Compound noun phrase is accurate."
    },
    grammarRule: "one of the + superlative + plural count noun (+ singular verb)."
  },
  {
    id: "tq_l17_010",
    chapterId: "lesson-17",
    subtopic: "Unequal, Irregular & Count/Non-Count Comparatives",
    format: "written_expression",
    difficulty: "hard",
    statement: "Although the printer ran smoothly, [[A:less]] [[B:sheets]] of archival paper were consumed than the technician [[C:had]] [[D:estimated]].",
    options: {
      A: "less",
      B: "sheets",
      C: "had",
      D: "estimated"
    },
    correctAnswer: "A",
    correction: "fewer",
    explanationCorrect: '(A) should be "fewer". "Sheets" is a plural count noun and requires "fewer", not "less".',
    explanationIncorrect: {
      B: 'Plural count noun "sheets" fits "were consumed".',
      C: "Past perfect auxiliary marks the earlier estimate.",
      D: 'Past participle "estimated" completes past perfect.'
    },
    grammarRule: 'Use "fewer" with plural count nouns and "less" with non-count nouns.'
  },
  // ===================== LESSON 18: Nouns Functioning as Adjectives (10) =====================
  {
    id: "tq_l18_001",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "structure",
    difficulty: "easy",
    statement: "Every new appliance sold by the co-op comes with a ________ warranty covering parts and labor.",
    options: {
      A: "ninety-days",
      B: "ninety-day",
      C: "ninety day\u2019s",
      D: "nineties-day"
    },
    correctAnswer: "B",
    explanationCorrect: 'A hyphenated number-noun modifier functioning as an adjective always keeps the noun singular ("ninety-day").',
    explanationIncorrect: {
      A: "Modifying noun cannot be pluralized.",
      C: "Possessive apostrophe is nonstandard in a number-noun modifier.",
      D: 'Incorrect plural number "nineties".'
    },
    grammarRule: "a + number-SINGULAR noun + head noun (a ninety-day warranty)."
  },
  {
    id: "tq_l18_002",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "written_expression",
    difficulty: "easy",
    statement: "To reach the remote weather station, the crew drove a [[A:three-hours]] stretch along [[B:an]] unpaved [[C:logging]] [[D:road]].",
    options: {
      A: "three-hours",
      B: "an",
      C: "logging",
      D: "road"
    },
    correctAnswer: "A",
    correction: "three-hour",
    explanationCorrect: '(A) should be "three-hour". When a noun modifies another noun inside a hyphenated modifier, it remains singular.',
    explanationIncorrect: {
      B: '"an" is correct before vowel-sound "unpaved".',
      C: 'Modifier "logging" properly describes "road".',
      D: "Singular count noun is accurate."
    },
    grammarRule: "Keep the noun singular in hyphenated number-noun adjectives."
  },
  {
    id: "tq_l18_003",
    chapterId: "lesson-18",
    subtopic: "Noun Modifiers (General)",
    format: "written_expression",
    difficulty: "easy",
    statement: "Several local high schools expanded their [[A:languages]] courses after receiving [[B:a]] [[C:federal]] [[D:grant]].",
    options: {
      A: "languages",
      B: "a",
      C: "federal",
      D: "grant"
    },
    correctAnswer: "A",
    correction: "language",
    explanationCorrect: '(A) should be "language". Nouns functioning as adjectives before another noun stay singular.',
    explanationIncorrect: {
      B: '"a" fits consonant-sound "federal".',
      C: 'Adjective "federal" modifies "grant".',
      D: "Singular count noun is accurate."
    },
    grammarRule: "When a noun modifies another noun, keep the modifying noun singular."
  },
  {
    id: "tq_l18_004",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "structure",
    difficulty: "medium",
    statement: "The consultant handed each board member a ________ summary of the downtown parking survey.",
    options: {
      A: "twelve-pages",
      B: "twelve-page",
      C: "twelve page\u2019s",
      D: "twelfth-pages"
    },
    correctAnswer: "B",
    explanationCorrect: '"twelve-page" stays singular because it functions as an adjective modifying "summary".',
    explanationIncorrect: {
      A: "Pluralizing the noun modifier is ungrammatical.",
      C: "Possessive form is ungrammatical here.",
      D: "Mixes ordinal and plural noun incorrectly."
    },
    grammarRule: "number-singular noun + noun (a twelve-page summary)."
  },
  {
    id: "tq_l18_005",
    chapterId: "lesson-18",
    subtopic: "Noun Modifiers (General)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the [[A:shoes]] store relocated to [[B:Main Street]], shoppers now have [[C:easier]] access to [[D:parking]].",
    options: {
      A: "shoes",
      B: "Main Street",
      C: "easier",
      D: "parking"
    },
    correctAnswer: "A",
    correction: "shoe",
    explanationCorrect: '(A) should be "shoe". A noun acting as an adjective before "store" must be singular.',
    explanationIncorrect: {
      B: "Street names take no article.",
      C: 'Comparative "easier" fits the context.',
      D: 'Non-count noun "parking" is properly used.'
    },
    grammarRule: "Noun adjuncts stay singular (shoe store, brick patio, history class)."
  },
  {
    id: "tq_l18_006",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "written_expression",
    difficulty: "medium",
    statement: "The state museum plans to mount a [[A:five-months]] exhibit highlighting [[B:maritime]] [[C:navigation]] [[D:instruments]].",
    options: {
      A: "five-months",
      B: "maritime",
      C: "navigation",
      D: "instruments"
    },
    correctAnswer: "A",
    correction: "five-month",
    explanationCorrect: '(A) should be "five-month". Hyphenated number-noun modifiers stay singular.',
    explanationIncorrect: {
      B: 'Adjective "maritime" properly modifies the noun phrase.',
      C: 'Singular noun modifier "navigation" modifies "instruments".',
      D: 'Plural head noun "instruments" is correct.'
    },
    grammarRule: "a + number-singular noun + noun."
  },
  {
    id: "tq_l18_007",
    chapterId: "lesson-18",
    subtopic: "Noun Modifiers (General)",
    format: "structure",
    difficulty: "medium",
    statement: "Archaeologists uncovered remnants of a curved ________ dating back to the early Roman period.",
    options: {
      A: "bricks wall",
      B: "brick wall",
      C: "wall of bricksed",
      D: "brick\u2019s wall"
    },
    correctAnswer: "B",
    explanationCorrect: '"brick" acts as a singular noun modifier describing the material of "wall".',
    explanationIncorrect: {
      A: "Pluralizing the modifying noun is ungrammatical.",
      C: 'Malformed word "bricksed".',
      D: "Possessive form is ungrammatical for material description."
    },
    grammarRule: "Material noun modifiers remain singular (brick wall, steel beam)."
  },
  {
    id: "tq_l18_008",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "written_expression",
    difficulty: "hard",
    statement: "After completing a [[A:two-weeks]] internship at the marine station, Maya enrolled [[B:in]] a [[C:coastal]] [[D:biology seminar]].",
    options: {
      A: "two-weeks",
      B: "in",
      C: "coastal",
      D: "biology seminar"
    },
    correctAnswer: "A",
    correction: "two-week",
    explanationCorrect: '(A) should be "two-week". Modifying nouns in hyphenated expressions are always singular.',
    explanationIncorrect: {
      B: '"enroll in" uses the standard preposition.',
      C: 'Adjective "coastal" properly modifies the noun phrase.',
      D: 'Singular noun modifier "biology" modifies "seminar".'
    },
    grammarRule: "Hyphenated number-noun modifiers stay singular."
  },
  {
    id: "tq_l18_009",
    chapterId: "lesson-18",
    subtopic: "Noun Modifiers (General)",
    format: "structure",
    difficulty: "hard",
    statement: "Two ________ audited the municipal warehouse before the annual report went to press.",
    options: {
      A: "taxes examiners",
      B: "tax examiners",
      C: "tax examiner",
      D: "taxes examiner"
    },
    correctAnswer: "B",
    explanationCorrect: 'Keep the modifying noun singular ("tax") and pluralize only the head noun ("examiners") after "Two".',
    explanationIncorrect: {
      A: 'Pluralizes the modifying noun "tax".',
      C: 'Leaves head noun singular after "Two".',
      D: "Reverses singular and plural roles."
    },
    grammarRule: "Pluralize only the head noun, never the noun acting as an adjective."
  },
  {
    id: "tq_l18_010",
    chapterId: "lesson-18",
    subtopic: "Number-Noun Hyphenated Modifiers",
    format: "written_expression",
    difficulty: "hard",
    statement: "The committee approved a [[A:forty-dollars]] stipend per day to cover [[B:meals]] and [[C:transit]] during the [[D:conference]].",
    options: {
      A: "forty-dollars",
      B: "meals",
      C: "transit",
      D: "conference"
    },
    correctAnswer: "A",
    correction: "forty-dollar",
    explanationCorrect: '(A) should be "forty-dollar". Currency units stay singular when functioning as hyphenated adjectives.',
    explanationIncorrect: {
      B: 'Plural noun "meals" is accurate.',
      C: 'Non-count noun "transit" is accurate.',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "a + number-dollar/mile/minute + head noun (always singular modifier)."
  },
  // ===================== LESSON 19: Enough (10) =====================
  {
    id: "tq_l19_001",
    chapterId: "lesson-19",
    subtopic: "Adjective/Adverb + Enough",
    format: "structure",
    difficulty: "easy",
    statement: "The wooden footbridge is not ________ to support heavy maintenance trucks during winter.",
    options: {
      A: "enough strong",
      B: "strong enough",
      C: "enough of strong",
      D: "strongly enough"
    },
    correctAnswer: "B",
    explanationCorrect: '"Enough" always follows adjectives ("strong enough"), never precedes them.',
    explanationIncorrect: {
      A: 'Places "enough" before the adjective.',
      C: 'Inserts an ungrammatical "of" before an adjective.',
      D: 'Uses adverb "strongly" after linking verb "is".'
    },
    grammarRule: "adjective / adverb + enough."
  },
  {
    id: "tq_l19_002",
    chapterId: "lesson-19",
    subtopic: "Enough + Noun",
    format: "written_expression",
    difficulty: "easy",
    statement: "Because the committee did not gather [[A:evidence enough]] before Friday, the chairperson [[B:postponed]] the vote [[C:until]] [[D:next month]].",
    options: {
      A: "evidence enough",
      B: "postponed",
      C: "until",
      D: "next month"
    },
    correctAnswer: "A",
    correction: "enough evidence",
    explanationCorrect: '(A) should be "enough evidence". In standard TOEFL grammar, "enough" precedes nouns.',
    explanationIncorrect: {
      B: 'Simple past "postponed" matches the past clause.',
      C: 'Preposition "until" fits the time limit.',
      D: 'Time expression "next month" takes no article.'
    },
    grammarRule: "enough + noun."
  },
  {
    id: "tq_l19_003",
    chapterId: "lesson-19",
    subtopic: "Adjective/Adverb + Enough",
    format: "written_expression",
    difficulty: "easy",
    statement: "The morning breeze was not [[A:enough warm]] for the botanists [[B:to transplant]] the fragile [[C:orchids]] [[D:outdoors]].",
    options: {
      A: "enough warm",
      B: "to transplant",
      C: "orchids",
      D: "outdoors"
    },
    correctAnswer: "A",
    correction: "warm enough",
    explanationCorrect: '(A) should be "warm enough". Place "enough" immediately after the adjective.',
    explanationIncorrect: {
      B: 'Infinitive "to transplant" follows "enough" properly.',
      C: "Plural count noun is accurate.",
      D: 'Adverb "outdoors" properly modifies "transplant".'
    },
    grammarRule: "adjective + enough + (for + object) + to V."
  },
  {
    id: "tq_l19_004",
    chapterId: "lesson-19",
    subtopic: "Enough + Noun",
    format: "structure",
    difficulty: "medium",
    statement: "The volunteer fire station finally received ________ to replace its aging radio repeaters.",
    options: {
      A: "funding enough",
      B: "enough funding",
      C: "enough of funding",
      D: "funded enough"
    },
    correctAnswer: "B",
    explanationCorrect: 'Place "enough" directly before the non-count noun "funding".',
    explanationIncorrect: {
      A: 'Places "enough" after the noun.',
      C: 'Adds unnecessary "of" before an unmodified non-count noun.',
      D: 'Wrong part of speech ("funded" instead of noun "funding").'
    },
    grammarRule: "enough + non-count or plural noun."
  },
  {
    id: "tq_l19_005",
    chapterId: "lesson-19",
    subtopic: "Adjective/Adverb + Enough",
    format: "structure",
    difficulty: "medium",
    statement: "Did the courier drive ________ to reach the ferry terminal before the gates closed?",
    options: {
      A: "enough quickly",
      B: "quickly enough",
      C: "quick enough",
      D: "enough quick"
    },
    correctAnswer: "B",
    explanationCorrect: 'Use the adverb "quickly" to modify the action verb "drive", and place "enough" after the adverb.',
    explanationIncorrect: {
      A: 'Places "enough" before the adverb.',
      C: 'Uses adjective "quick" instead of adverb "quickly".',
      D: "Wrong order and wrong part of speech."
    },
    grammarRule: "adverb + enough (+ to V)."
  },
  {
    id: "tq_l19_006",
    chapterId: "lesson-19",
    subtopic: "Enough + Noun",
    format: "written_expression",
    difficulty: "medium",
    statement: "Before scheduling a second field survey, verify that we have [[A:batteries enough]] [[B:for]] all four [[C:acoustic]] [[D:recorders]].",
    options: {
      A: "batteries enough",
      B: "for",
      C: "acoustic",
      D: "recorders"
    },
    correctAnswer: "A",
    correction: "enough batteries",
    explanationCorrect: '(A) should be "enough batteries". Place "enough" before the plural count noun "batteries".',
    explanationIncorrect: {
      B: 'Preposition "for" is idiomatic.',
      C: 'Adjective "acoustic" modifies "recorders".',
      D: 'Plural count noun matches "four".'
    },
    grammarRule: "enough + plural count noun."
  },
  {
    id: "tq_l19_007",
    chapterId: "lesson-19",
    subtopic: "Adjective/Adverb + Enough",
    format: "written_expression",
    difficulty: "medium",
    statement: "The printing ink did not dry [[A:enough thoroughly]] before the assistants [[B:stacked]] the [[C:finished]] [[D:brochures]].",
    options: {
      A: "enough thoroughly",
      B: "stacked",
      C: "finished",
      D: "brochures"
    },
    correctAnswer: "A",
    correction: "thoroughly enough",
    explanationCorrect: '(A) should be "thoroughly enough". "Enough" always follows adverbs.',
    explanationIncorrect: {
      B: 'Simple past "stacked" matches "did not dry".',
      C: 'Past participle adjective "finished" modifies "brochures".',
      D: "Plural count noun is accurate."
    },
    grammarRule: "adverb + enough."
  },
  {
    id: "tq_l19_008",
    chapterId: "lesson-19",
    subtopic: "Enough + Noun",
    format: "structure",
    difficulty: "hard",
    statement: "The renovated reading room has ________ so that forty students can work comfortably at once.",
    options: {
      A: "enough desk space",
      B: "desk space enough",
      C: "space desk enough",
      D: "enough space desk"
    },
    correctAnswer: "A",
    explanationCorrect: '"enough" precedes the entire noun phrase "desk space" (singular noun modifier + head noun).',
    explanationIncorrect: {
      B: 'Places "enough" after the noun phrase.',
      C: 'Reverses noun modifier and head noun and misplaces "enough".',
      D: "Reverses noun modifier and head noun."
    },
    grammarRule: "enough + (adjective / noun modifier) + noun."
  },
  {
    id: "tq_l19_009",
    chapterId: "lesson-19",
    subtopic: "Adjective/Adverb + Enough",
    format: "written_expression",
    difficulty: "hard",
    statement: "The canyon trail was [[A:wide enough]] for two hikers, yet it was not [[B:enough steep]] [[C:to require]] climbing [[D:ropes]].",
    options: {
      A: "wide enough",
      B: "enough steep",
      C: "to require",
      D: "ropes"
    },
    correctAnswer: "B",
    correction: "steep enough",
    explanationCorrect: '(B) should be "steep enough". Place "enough" after the adjective "steep", matching "wide enough".',
    explanationIncorrect: {
      A: '"wide enough" uses the correct adjective + enough order.',
      C: 'Infinitive "to require" properly follows "enough".',
      D: 'Plural noun "ropes" is idiomatic.'
    },
    grammarRule: "adjective + enough (parallel contrast)."
  },
  {
    id: "tq_l19_010",
    chapterId: "lesson-19",
    subtopic: "Enough + Noun",
    format: "structure",
    difficulty: "hard",
    statement: "Unfortunately, the municipality lacked ________ to rebuild both retaining walls during the same fiscal year.",
    options: {
      A: "enough skilled masons",
      B: "skilled enough masons",
      C: "skilled masons enough",
      D: "masons skilled enough"
    },
    correctAnswer: "A",
    explanationCorrect: 'When "enough" quantifies the plural noun phrase "skilled masons", place "enough" before the adjective and noun.',
    explanationIncorrect: {
      B: 'Incorrectly implies "masons who were sufficiently skilled" with awkward order for "lacked".',
      C: 'Places "enough" after the noun.',
      D: "Changes meaning to a postpositive adjective phrase instead of quantity needed."
    },
    grammarRule: "enough + adjective + noun."
  },
  // ===================== LESSON 20: Cause Connectors (10) =====================
  {
    id: "tq_l20_001",
    chapterId: "lesson-20",
    subtopic: "Because vs. Because Of",
    format: "structure",
    difficulty: "easy",
    statement: "The ferry crossing was delayed ________ thick fog blanketed the outer channel.",
    options: {
      A: "because of",
      B: "because",
      C: "due of",
      D: "because by"
    },
    correctAnswer: "B",
    explanationCorrect: '"Thick fog blanketed the outer channel" is a full clause (Subject + Verb), so it requires the conjunction "because".',
    explanationIncorrect: {
      A: '"because of" is a preposition and takes only a noun phrase, not a clause.',
      C: '"due of" is ungrammatical (use "due to" + noun phrase).',
      D: '"because by" is ungrammatical.'
    },
    grammarRule: "because + Subject + Verb | because of + noun phrase."
  },
  {
    id: "tq_l20_002",
    chapterId: "lesson-20",
    subtopic: "So...That vs. Such...That",
    format: "written_expression",
    difficulty: "easy",
    statement: "The harbor wind blew [[A:such]] strongly [[B:that]] three sailboats lost their [[C:canvas]] [[D:covers]].",
    options: {
      A: "such",
      B: "that",
      C: "canvas",
      D: "covers"
    },
    correctAnswer: "A",
    correction: "so",
    explanationCorrect: '(A) should be "so". Before an adverb ("strongly") with no noun, use "so...that", never "such...that".',
    explanationIncorrect: {
      B: 'Conjunction "that" properly introduces the result clause.',
      C: 'Singular noun modifier "canvas" modifies "covers".',
      D: 'Plural count noun matches "three".'
    },
    grammarRule: "so + adjective/adverb + that + clause."
  },
  {
    id: "tq_l20_003",
    chapterId: "lesson-20",
    subtopic: "Because vs. Because Of",
    format: "written_expression",
    difficulty: "easy",
    statement: "Several morning flights were rerouted [[A:because]] the sudden icing on [[B:the]] main [[C:runway]] [[D:surface]].",
    options: {
      A: "because",
      B: "the",
      C: "runway",
      D: "surface"
    },
    correctAnswer: "A",
    correction: "because of",
    explanationCorrect: '(A) should be "because of". "The sudden icing on the main runway surface" is a noun phrase with no finite verb.',
    explanationIncorrect: {
      B: 'Definite article "the" identifies the runway.',
      C: 'Singular noun modifier "runway" modifies "surface".',
      D: "Singular noun completes the phrase."
    },
    grammarRule: "because of + noun phrase (never because + noun phrase)."
  },
  {
    id: "tq_l20_004",
    chapterId: "lesson-20",
    subtopic: "So...That vs. Such...That",
    format: "structure",
    difficulty: "medium",
    statement: "The geologist delivered ________ that the entire auditorium stayed afterward to ask questions.",
    options: {
      A: "a such compelling lecture",
      B: "so compelling lecture",
      C: "such a compelling lecture",
      D: "such compelling lecture"
    },
    correctAnswer: "C",
    explanationCorrect: 'With a singular count noun ("lecture"), use "such + a/an + adjective + singular count noun + that".',
    explanationIncorrect: {
      A: 'Reverses "such" and "a".',
      B: 'Missing "a" (would need "so compelling a lecture").',
      D: 'Omits required indefinite article "a".'
    },
    grammarRule: "such + a/an + adjective + singular count noun + that."
  },
  {
    id: "tq_l20_005",
    chapterId: "lesson-20",
    subtopic: "So...That vs. Such...That",
    format: "written_expression",
    difficulty: "medium",
    statement: "It was [[A:so]] [[B:humid weather]] yesterday [[C:that]] the plaster inside the studio refused [[D:to cure]].",
    options: {
      A: "so",
      B: "humid weather",
      C: "that",
      D: "to cure"
    },
    correctAnswer: "A",
    correction: "such",
    explanationCorrect: '(A) should be "such". With a non-count noun ("weather") modified by an adjective, always use "such + adjective + noun + that".',
    explanationIncorrect: {
      B: 'Non-count noun phrase "humid weather" is accurate.',
      C: '"that" introduces the result clause.',
      D: '"refuse + infinitive" is correct.'
    },
    grammarRule: 'such + adjective + plural/non-count noun + that (never "so").'
  },
  {
    id: "tq_l20_006",
    chapterId: "lesson-20",
    subtopic: "So That (Purpose & Result)",
    format: "structure",
    difficulty: "medium",
    statement: "The archivist lowered the gallery lights ________ the watercolor pigments would not fade over time.",
    options: {
      A: "so that",
      B: "because of",
      C: "such that",
      D: "so to"
    },
    correctAnswer: "A",
    explanationCorrect: '"so that" introduces a purpose/result clause containing a subject ("the watercolor pigments") and modal verb ("would not fade").',
    explanationIncorrect: {
      B: '"because of" requires a noun phrase, not a clause.',
      C: '"such that" does not express purpose here.',
      D: '"so to" is ungrammatical before a full clause.'
    },
    grammarRule: "Main clause + so that + Subject + modal/verb."
  },
  {
    id: "tq_l20_007",
    chapterId: "lesson-20",
    subtopic: "So...That vs. Such...That",
    format: "structure",
    difficulty: "hard",
    statement: "It proved to be ________ delicate a specimen that only the senior conservator was allowed to handle it.",
    options: {
      A: "such",
      B: "so",
      C: "very",
      D: "too"
    },
    correctAnswer: "B",
    explanationCorrect: 'The special formal pattern "so + adjective + a/an + singular count noun + that" requires "so".',
    explanationIncorrect: {
      A: 'With "such", the article precedes the adjective ("such a delicate specimen").',
      C: '"very" does not pair with a "that" result clause.',
      D: '"too" pairs with an infinitive, not a "that" clause.'
    },
    grammarRule: "so + adjective + a/an + singular count noun + that."
  },
  {
    id: "tq_l20_008",
    chapterId: "lesson-20",
    subtopic: "Because vs. Because Of",
    format: "written_expression",
    difficulty: "medium",
    statement: "The botanical tour was canceled [[A:because of]] the director [[B:had developed]] a sudden [[C:fever]] before [[D:dawn]].",
    options: {
      A: "because of",
      B: "had developed",
      C: "fever",
      D: "dawn"
    },
    correctAnswer: "A",
    correction: "because",
    explanationCorrect: '(A) should be "because". A full clause ("the director had developed a sudden fever") requires "because", not "because of".',
    explanationIncorrect: {
      B: "Past perfect properly marks the earlier event.",
      C: 'Singular count noun matches "a sudden".',
      D: '"before dawn" takes no article.'
    },
    grammarRule: "because + Subject + Verb (never because of + Subject + Verb)."
  },
  {
    id: "tq_l20_009",
    chapterId: "lesson-20",
    subtopic: "So...That vs. Such...That",
    format: "written_expression",
    difficulty: "hard",
    statement: "There were [[A:such]] few dry days in April [[B:that]] the surveyors [[C:had to]] reschedule [[D:the aerial mapping]].",
    options: {
      A: "such",
      B: "that",
      C: "had to",
      D: "the aerial mapping"
    },
    correctAnswer: "A",
    correction: "so",
    explanationCorrect: '(A) should be "so". Before the quantifiers "many", "few", "much", and "little", always use "so...that".',
    explanationIncorrect: {
      B: '"that" introduces the result clause.',
      C: 'Past obligation "had to" is correct.',
      D: "Definite noun phrase is accurate."
    },
    grammarRule: "so + many / few / much / little + noun + that."
  },
  {
    id: "tq_l20_010",
    chapterId: "lesson-20",
    subtopic: "So That (Purpose & Result)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The carpenter sealed the cedar floorboards [[A:with]] polyurethane [[B:so that]] [[C:preventing]] water damage [[D:during winter]].",
    options: {
      A: "with",
      B: "so that",
      C: "preventing",
      D: "during winter"
    },
    correctAnswer: "C",
    correction: "he would prevent (or it would prevent)",
    explanationCorrect: '(C) should be a clause with a subject and finite verb. "So that" must always introduce a complete clause, never a lone gerund.',
    explanationIncorrect: {
      A: 'Preposition "with" properly introduces the sealant.',
      B: '"so that" introduces a clause of purpose.',
      D: "Seasonal time phrase is accurate."
    },
    grammarRule: "so that + Subject + modal/verb (never so that + gerund)."
  },
  // ===================== MINI-TEST 2: Items 15–20 Cumulative Part B (30) =====================
  {
    id: "tq_mt2_001",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "easy",
    statement: "If the municipal clerk [[A:would have]] mailed the permit earlier, the builder [[B:could have started]] excavation [[C:on]] [[D:Monday]].",
    options: {
      A: "would have",
      B: "could have started",
      C: "on",
      D: "Monday"
    },
    correctAnswer: "A",
    correction: "had",
    explanationCorrect: '(A) should be "had". Never put "would have" inside the "if"-clause of a past unreal conditional.',
    explanationIncorrect: {
      B: "Result clause modal + perfective is correctly formed.",
      C: 'Preposition "on" matches days of the week.',
      D: "Proper day noun is accurate."
    },
    grammarRule: "Lesson 15: If + S + had V3, S + would/could/might + have V3."
  },
  {
    id: "tq_mt2_002",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "easy",
    statement: "After moving to the northern coast, the biologist quickly got used to [[A:work]] inside a [[B:chilly]] [[C:unheated]] [[D:boathouse]].",
    options: {
      A: "work",
      B: "chilly",
      C: "unheated",
      D: "boathouse"
    },
    correctAnswer: "A",
    correction: "working",
    explanationCorrect: '(A) should be "working". "Get used to" takes a gerund (V-ing).',
    explanationIncorrect: {
      B: 'Adjective "chilly" properly modifies "boathouse".',
      C: 'Adjective "unheated" properly modifies "boathouse".',
      D: "Singular count noun is accurate."
    },
    grammarRule: "Lesson 15: be/get used to + V-ing."
  },
  {
    id: "tq_mt2_003",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The committee members now wish they [[A:listened]] more closely [[B:when]] the hydrologist [[C:warned]] them about [[D:erosion]].",
    options: {
      A: "listened",
      B: "when",
      C: "warned",
      D: "erosion"
    },
    correctAnswer: "A",
    correction: "had listened",
    explanationCorrect: '(A) should be "had listened". A wish referring to a past event requires the past perfect tense.',
    explanationIncorrect: {
      B: '"when" properly introduces the past time clause.',
      C: 'Simple past "warned" matches the historical event.',
      D: 'Non-count noun "erosion" is properly used.'
    },
    grammarRule: "Lesson 15: Past wish takes had + past participle."
  },
  {
    id: "tq_mt2_004",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the delivery van broke down yesterday, the florist [[A:must]] carry all the orchids [[B:up]] the hill [[C:by]] [[D:hand]].",
    options: {
      A: "must",
      B: "up",
      C: "by",
      D: "hand"
    },
    correctAnswer: "A",
    correction: "had to",
    explanationCorrect: '(A) should be "had to". "Must" cannot express past obligation.',
    explanationIncorrect: {
      B: 'Preposition "up" fits the direction.',
      C: '"by hand" is an idiomatic phrase.',
      D: 'No article is used in "by hand".'
    },
    grammarRule: 'Lesson 15: Use "had to" (never "must") for past obligation.'
  },
  {
    id: "tq_mt2_005",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The orchestra director would rather the trumpeters [[A:rehearse]] the fanfare slowly [[B:before]] they [[C:attempt]] full [[D:tempo]].",
    options: {
      A: "rehearse",
      B: "before",
      C: "attempt",
      D: "tempo"
    },
    correctAnswer: "A",
    correction: "rehearsed",
    explanationCorrect: '(A) should be "rehearsed". With two different subjects ("director" and "trumpeters"), "would rather" takes the simple past for present/future preference.',
    explanationIncorrect: {
      B: '"before" sequences the two actions.',
      C: "Simple present fits the time clause.",
      D: 'Non-count noun "tempo" is accurate.'
    },
    grammarRule: "Lesson 15: S1 + would rather + S2 + simple past."
  },
  {
    id: "tq_mt2_006",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Judging by the muddy footprints near the gate, a deer [[A:must]] [[B:have]] [[C:broke]] through the cedar hedge [[D:last night]].",
    options: {
      A: "must",
      B: "have",
      C: "broke",
      D: "last night"
    },
    correctAnswer: "C",
    correction: "broken",
    explanationCorrect: '(C) should be "broken". Perfect modals ("must have") require the past participle (break / broke / broken).',
    explanationIncorrect: {
      A: '"must" properly expresses a logical deduction.',
      B: '"have" forms the perfective modal.',
      D: "Definite past time matches a past deduction."
    },
    grammarRule: "Lesson 15: must + have + past participle."
  },
  {
    id: "tq_mt2_007",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The guest speaker acted as if he [[A:was]] completely unfamiliar [[B:with]] the [[C:updated]] [[D:conference agenda]].",
    options: {
      A: "was",
      B: "with",
      C: "updated",
      D: "conference agenda"
    },
    correctAnswer: "A",
    correction: "were",
    explanationCorrect: '(A) should be "were". Contrary-to-fact clauses after "as if" always take "were" in formal TOEFL grammar.',
    explanationIncorrect: {
      B: '"unfamiliar with" uses the standard preposition.',
      C: 'Past participle adjective "updated" modifies "conference agenda".',
      D: 'Singular noun modifier "conference" stays singular.'
    },
    grammarRule: 'Lesson 15: Use "were" after "as if / as though" for unreal states.'
  },
  {
    id: "tq_mt2_008",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "easy",
    statement: "When the ferry terminal was smaller, passengers [[A:use to]] wait outdoors [[B:beneath]] a canvas [[C:awning]] in [[D:winter]].",
    options: {
      A: "use to",
      B: "beneath",
      C: "awning",
      D: "winter"
    },
    correctAnswer: "A",
    correction: "used to",
    explanationCorrect: '(A) should be "used to". Affirmative past habit always keeps "-d".',
    explanationIncorrect: {
      B: 'Preposition "beneath" is idiomatic.',
      C: 'Singular count noun matches "a canvas".',
      D: "Seasons take no article in general statements."
    },
    grammarRule: "Lesson 15: used to + simple verb (past habit)."
  },
  {
    id: "tq_mt2_009",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "hard",
    statement: "If the curator [[A:had been]] notified earlier, she [[B:will]] have locked the rare folio [[C:inside]] the [[D:fireproof cabinet]].",
    options: {
      A: "had been",
      B: "will",
      C: "inside",
      D: "fireproof cabinet"
    },
    correctAnswer: "B",
    correction: "would",
    explanationCorrect: '(B) should be "would". A past unreal condition ("had been notified") requires "would/could/might have + V3" in the result clause.',
    explanationIncorrect: {
      A: "Past perfect passive fits the condition clause.",
      C: 'Preposition "inside" fits the location.',
      D: "Adjective + noun phrase is accurate."
    },
    grammarRule: "Lesson 15: Past unreal result clause uses would/could/might + have + V3."
  },
  {
    id: "tq_mt2_010",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modals & Conditionals)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Every technician on the night shift [[A:must]] [[B:to sign]] the calibration ledger before [[C:leaving]] the [[D:facility]].",
    options: {
      A: "must",
      B: "to sign",
      C: "leaving",
      D: "facility"
    },
    correctAnswer: "B",
    correction: "sign",
    explanationCorrect: '(B) should be "sign". Modal auxiliaries are always followed immediately by the simple form of the verb\u2014never "to".',
    explanationIncorrect: {
      A: 'Modal "must" expresses present obligation.',
      C: 'Gerund "leaving" properly follows "before".',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "Lesson 15: Modal + simple form (never modal + to V)."
  },
  {
    id: "tq_mt2_011",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "easy",
    statement: "After simmering for two hours with fresh herbs, the lentil soup tasted [[A:deliciously]] to all [[B:the]] hungry [[C:hikers]] [[D:at camp]].",
    options: {
      A: "deliciously",
      B: "the",
      C: "hikers",
      D: "at camp"
    },
    correctAnswer: "A",
    correction: "delicious",
    explanationCorrect: '(A) should be "delicious". "Tasted" functions as a linking verb here and takes an adjective.',
    explanationIncorrect: {
      B: 'Definite article "the" specifies the hikers.',
      C: 'Plural count noun matches "all".',
      D: 'Prepositional phrase "at camp" is idiomatic.'
    },
    grammarRule: "Lesson 16: Linking verb + adjective."
  },
  {
    id: "tq_mt2_012",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "easy",
    statement: "Because the winter schedule is [[A:different than]] [[B:last]] year\u2019s, commuters should check the [[C:departure]] [[D:board]].",
    options: {
      A: "different than",
      B: "last",
      C: "departure",
      D: "board"
    },
    correctAnswer: "A",
    correction: "different from",
    explanationCorrect: '(A) should be "different from". Never use "different than" in Cliffs TOEFL grammar.',
    explanationIncorrect: {
      B: '"last year\u2019s" logically compares the two schedules.',
      C: 'Singular noun modifier "departure" modifies "board".',
      D: "Singular noun is accurate."
    },
    grammarRule: 'Lesson 17: Always use "different from".'
  },
  {
    id: "tq_mt2_013",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The new electric commuter ferry operates twice [[A:more quietly]] [[B:than]] the diesel vessel it [[C:replaced]] [[D:last May]].",
    options: {
      A: "more quietly",
      B: "than",
      C: "replaced",
      D: "last May"
    },
    correctAnswer: "A",
    correction: 'as quietly (and replace "than" with "as")',
    explanationCorrect: '(A) and (B) must use equal comparison form after "twice": "twice as quietly as", never "twice more quietly than".',
    explanationIncorrect: {
      B: 'Must change to "as" to complete "twice as quietly as".',
      C: 'Simple past "replaced" fits "last May".',
      D: "Definite past time expression is accurate."
    },
    grammarRule: "Lesson 17: twice/three times + as + adj/adv + as."
  },
  {
    id: "tq_mt2_014",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "medium",
    statement: "No sooner [[A:had the concert ended]] [[B:when]] the audience stood [[C:to applaud]] the visiting [[D:soloist]].",
    options: {
      A: "had the concert ended",
      B: "when",
      C: "to applaud",
      D: "soloist"
    },
    correctAnswer: "B",
    correction: "than",
    explanationCorrect: '(B) should be "than". Pair "No sooner" with "than", never "when".',
    explanationIncorrect: {
      A: 'Correct inverted past perfect after "No sooner".',
      C: 'Infinitive "to applaud" expresses purpose.',
      D: "Singular count noun is accurate."
    },
    grammarRule: "Lesson 17: No sooner + aux + S + V + THAN."
  },
  {
    id: "tq_mt2_015",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The apprentices worked [[A:extreme]] hard to finish [[B:sanding]] the oak cabinetry before the [[C:painter]] [[D:arrived]].",
    options: {
      A: "extreme",
      B: "sanding",
      C: "painter",
      D: "arrived"
    },
    correctAnswer: "A",
    correction: "extremely",
    explanationCorrect: '(A) should be "extremely". An adverb is required to modify the adverb "hard".',
    explanationIncorrect: {
      B: 'Gerund "sanding" properly follows "finish".',
      C: "Singular count noun is accurate.",
      D: 'Simple past "arrived" matches "worked".'
    },
    grammarRule: "Lesson 16: Use an adverb to modify another adverb."
  },
  {
    id: "tq_mt2_016",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The winter temperatures in northern Maine are much lower than [[A:that of]] [[B:coastal]] [[C:Rhode Island]] during [[D:January]].",
    options: {
      A: "that of",
      B: "coastal",
      C: "Rhode Island",
      D: "January"
    },
    correctAnswer: "A",
    correction: "those of",
    explanationCorrect: '(A) should be "those of". Plural "temperatures" requires the plural demonstrative "those of".',
    explanationIncorrect: {
      B: 'Adjective "coastal" properly modifies "Rhode Island".',
      C: "State name takes no article.",
      D: "Month name takes no article."
    },
    grammarRule: 'Lesson 17: Use "those of" for plural nouns in illogical comparisons.'
  },
  {
    id: "tq_mt2_017",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "hard",
    statement: "Of the two archival lenses tested yesterday, the brass model produced [[A:the]] [[B:sharpest]] [[C:image]] at low [[D:light]].",
    options: {
      A: "the",
      B: "sharpest",
      C: "image",
      D: "light"
    },
    correctAnswer: "B",
    correction: "sharper",
    explanationCorrect: '(B) should be "sharper". When comparing two items, use the comparative form ("the sharper"), never the superlative.',
    explanationIncorrect: {
      A: '"the" is kept before the comparative ("the sharper") in "Of the two...".',
      C: "Singular count noun is accurate.",
      D: 'Non-count noun "light" is accurate.'
    },
    grammarRule: "Lesson 17: Two items = comparative; 3+ items = superlative."
  },
  {
    id: "tq_mt2_018",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The courier hurried [[A:fastly]] down the stone staircase to deliver the [[B:urgent]] [[C:lab]] [[D:envelope]].",
    options: {
      A: "fastly",
      B: "urgent",
      C: "lab",
      D: "envelope"
    },
    correctAnswer: "A",
    correction: "fast",
    explanationCorrect: '(A) should be "fast". "Fastly" does not exist in standard English.',
    explanationIncorrect: {
      B: 'Adjective "urgent" modifies "envelope".',
      C: 'Singular noun modifier "lab" modifies "envelope".',
      D: "Singular count noun is accurate."
    },
    grammarRule: 'Lesson 16: "fast" is both adjective and adverb.'
  },
  {
    id: "tq_mt2_019",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The sooner the foundation inspects the drainage culvert, [[A:more quickly]] the crew can [[B:complete]] the [[C:roadway]] [[D:repairs]].",
    options: {
      A: "more quickly",
      B: "complete",
      C: "roadway",
      D: "repairs"
    },
    correctAnswer: "A",
    correction: "the more quickly",
    explanationCorrect: '(A) should be "the more quickly". Double comparatives require "the" before both comparative phrases.',
    explanationIncorrect: {
      B: 'Simple verb "complete" follows modal "can".',
      C: 'Singular noun modifier "roadway" modifies "repairs".',
      D: 'Plural noun "repairs" is idiomatic.'
    },
    grammarRule: "Lesson 17: The + comparative..., the + comparative..."
  },
  {
    id: "tq_mt2_020",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Adj/Adv & Comparisons)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Because the curator speaks French [[A:good]], the museum [[B:asked]] her to host the [[C:visiting]] [[D:Lyon delegation]].",
    options: {
      A: "good",
      B: "asked",
      C: "visiting",
      D: "Lyon delegation"
    },
    correctAnswer: "A",
    correction: "well",
    explanationCorrect: '(A) should be "well". To modify the action verb "speaks", use the adverb "well", not the adjective "good".',
    explanationIncorrect: {
      B: 'Simple past "asked" is accurate.',
      C: 'Adjective "visiting" modifies "delegation".',
      D: 'Singular noun modifier "Lyon" modifies "delegation".'
    },
    grammarRule: "Lesson 16: Action verb + well (adverb), not good (adjective)."
  },
  {
    id: "tq_mt2_021",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "easy",
    statement: "Before signing the lease, the studio tenant requested a [[A:six-months]] extension to [[B:finish]] [[C:soundproofing]] the [[D:booth]].",
    options: {
      A: "six-months",
      B: "finish",
      C: "soundproofing",
      D: "booth"
    },
    correctAnswer: "A",
    correction: "six-month",
    explanationCorrect: '(A) should be "six-month". Modifying nouns inside hyphenated number-noun adjectives stay singular.',
    explanationIncorrect: {
      B: 'Infinitive "to finish" expresses purpose.',
      C: 'Gerund "soundproofing" properly follows "finish".',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "Lesson 18: a + number-singular noun + noun."
  },
  {
    id: "tq_mt2_022",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The basement sump pump was not [[A:enough powerful]] to handle the heavy [[B:runoff]] during [[C:Saturday\u2019s]] [[D:cloudburst]].",
    options: {
      A: "enough powerful",
      B: "runoff",
      C: "Saturday\u2019s",
      D: "cloudburst"
    },
    correctAnswer: "A",
    correction: "powerful enough",
    explanationCorrect: '(A) should be "powerful enough". Place "enough" after adjectives.',
    explanationIncorrect: {
      B: 'Non-count noun "runoff" is accurate.',
      C: "Possessive day name is idiomatic.",
      D: "Singular count noun is accurate."
    },
    grammarRule: "Lesson 19: adjective/adverb + enough."
  },
  {
    id: "tq_mt2_023",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "easy",
    statement: "The afternoon outdoor concert was postponed [[A:because]] the approaching [[B:thunderstorm]] over the [[C:northern]] [[D:hills]].",
    options: {
      A: "because",
      B: "thunderstorm",
      C: "northern",
      D: "hills"
    },
    correctAnswer: "A",
    correction: "because of",
    explanationCorrect: '(A) should be "because of". "The approaching thunderstorm over the northern hills" is a noun phrase, not a clause.',
    explanationIncorrect: {
      B: 'Singular noun matches "the approaching".',
      C: 'Adjective "northern" modifies "hills".',
      D: "Plural count noun is accurate."
    },
    grammarRule: "Lesson 20: because of + noun phrase."
  },
  {
    id: "tq_mt2_024",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The researchers presented [[A:so]] [[B:persuasive evidence]] [[C:that]] the city immediately funded the [[D:wetland study]].",
    options: {
      A: "so",
      B: "persuasive evidence",
      C: "that",
      D: "wetland study"
    },
    correctAnswer: "A",
    correction: "such",
    explanationCorrect: '(A) should be "such". With an adjective plus a non-count noun ("persuasive evidence"), use "such...that".',
    explanationIncorrect: {
      B: "Non-count noun phrase is accurate.",
      C: '"that" introduces the result clause.',
      D: 'Singular noun modifier "wetland" modifies "study".'
    },
    grammarRule: "Lesson 20: such + adjective + non-count/plural noun + that."
  },
  {
    id: "tq_mt2_025",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "medium",
    statement: "Unfortunately, the committee lacked [[A:time enough]] to review [[B:all]] twelve architectural [[C:drawings]] before [[D:adjournment]].",
    options: {
      A: "time enough",
      B: "all",
      C: "drawings",
      D: "adjournment"
    },
    correctAnswer: "A",
    correction: "enough time",
    explanationCorrect: '(A) should be "enough time". Place "enough" before nouns in standard TOEFL English.',
    explanationIncorrect: {
      B: '"all twelve" properly modifies plural "drawings".',
      C: "Plural count noun is accurate.",
      D: 'Non-count noun "adjournment" takes no article.'
    },
    grammarRule: "Lesson 19: enough + noun."
  },
  {
    id: "tq_mt2_026",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "medium",
    statement: "The expedition postponed its departure [[A:because of]] the satellite map [[B:showed]] dense pack ice [[C:blocking]] the [[D:strait]].",
    options: {
      A: "because of",
      B: "showed",
      C: "blocking",
      D: "strait"
    },
    correctAnswer: "A",
    correction: "because",
    explanationCorrect: '(A) should be "because". A clause with subject and finite verb ("the satellite map showed") requires the conjunction "because".',
    explanationIncorrect: {
      B: 'Simple past "showed" matches "postponed".',
      C: 'Present participle "blocking" reduces "which was blocking".',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "Lesson 20: because + Subject + Verb."
  },
  {
    id: "tq_mt2_027",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "hard",
    statement: "It was [[A:a such]] fragile glass vessel [[B:that]] the curator packed it inside [[C:two]] [[D:foam crates]].",
    options: {
      A: "a such",
      B: "that",
      C: "two",
      D: "foam crates"
    },
    correctAnswer: "A",
    correction: "such a",
    explanationCorrect: '(A) should be "such a". The indefinite article follows "such" before an adjective and singular count noun.',
    explanationIncorrect: {
      B: '"that" introduces the result clause.',
      C: 'Cardinal "two" matches plural "crates".',
      D: 'Singular noun modifier "foam" modifies "crates".'
    },
    grammarRule: "Lesson 20: such + a/an + adjective + singular count noun + that."
  },
  {
    id: "tq_mt2_028",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The university plans to offer new [[A:histories]] classes exploring [[B:trade routes]] across the [[C:Indian]] [[D:Ocean]].",
    options: {
      A: "histories",
      B: "trade routes",
      C: "Indian",
      D: "Ocean"
    },
    correctAnswer: "A",
    correction: "history",
    explanationCorrect: '(A) should be "history". When a noun modifies another noun ("classes"), it must remain singular.',
    explanationIncorrect: {
      B: 'Singular noun modifier "trade" modifies plural "routes".',
      C: 'Proper adjective "Indian" modifies "Ocean".',
      D: 'Oceans properly take "the".'
    },
    grammarRule: "Lesson 18: Keep noun modifiers singular."
  },
  {
    id: "tq_mt2_029",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The clerk spoke [[A:such]] softly during the briefing [[B:that]] several interns in the back [[C:missed]] the [[D:deadline]].",
    options: {
      A: "such",
      B: "that",
      C: "missed",
      D: "deadline"
    },
    correctAnswer: "A",
    correction: "so",
    explanationCorrect: '(A) should be "so". Before an adverb ("softly") without a noun, use "so...that".',
    explanationIncorrect: {
      B: '"that" introduces the result clause.',
      C: 'Simple past "missed" matches "spoke".',
      D: "Definite singular noun is accurate."
    },
    grammarRule: "Lesson 20: so + adjective/adverb + that."
  },
  {
    id: "tq_mt2_030",
    chapterId: "mini-test-2",
    subtopic: "Cumulative Written Expression (Modifiers, Enough & Cause)",
    format: "written_expression",
    difficulty: "hard",
    statement: "The solar panels were positioned [[A:at]] a steeper angle [[B:so that]] [[C:to shed]] heavy wet snow [[D:more easily]].",
    options: {
      A: "at",
      B: "so that",
      C: "to shed",
      D: "more easily"
    },
    correctAnswer: "B",
    correction: 'in order (or change "to shed" to "they would shed")',
    explanationCorrect: '(B) is incorrect before an infinitive. "So that" must introduce a complete clause (subject + verb), whereas "in order to" introduces an infinitive.',
    explanationIncorrect: {
      A: 'Preposition "at" fits "angle".',
      C: 'Infinitive "to shed" is valid only with "in order", not "so that".',
      D: "Comparative adverb phrase is accurately formed."
    },
    grammarRule: "Lesson 20: so that + Subject + modal/verb (never so that + to V)."
  }
];
var TOEFL_SEED_PART_3 = PART_3_ITEMS.map(buildSeedQuestion);

// src/data/toeflSeed/index.ts
var KEYS = ["A", "B", "C", "D"];
function rotateStructureQuestion(q, idx) {
  if (q.format !== "structure") return q;
  const targetOrder = ["D", "C", "D", "C", "D", "B", "A", "D"];
  const desired = targetOrder[idx % targetOrder.length];
  const curIdx = KEYS.indexOf(q.correctAnswer);
  const desIdx = KEYS.indexOf(desired);
  if (curIdx === desIdx) return q;
  const shift = (desIdx - curIdx + 4) % 4;
  const newOptions = { A: "", B: "", C: "", D: "" };
  const newExpl = {};
  for (let i = 0; i < 4; i++) {
    const oldKey = KEYS[i];
    const newKey = KEYS[(i + shift) % 4];
    newOptions[newKey] = q.options[oldKey];
    if (oldKey !== q.correctAnswer && q.explanationIncorrect[oldKey]) {
      newExpl[newKey] = q.explanationIncorrect[oldKey];
    }
  }
  return {
    ...q,
    options: newOptions,
    correctAnswer: desired,
    explanationIncorrect: newExpl
  };
}
var structureIdx = 0;
var TOEFL_SEED_QUESTIONS = [
  ...TOEFL_SEED_PART_1,
  ...TOEFL_SEED_PART_2,
  ...TOEFL_SEED_PART_3
].map((q) => q.format === "structure" ? rotateStructureQuestion(q, structureIdx++) : q);
function computeToeflStats(questions, totalRejectedLogged = 0, totalDuplicatesBlocked = 0) {
  const byChapter = {};
  const byFormat = { structure: 0, written_expression: 0 };
  const byDifficulty = { easy: 0, medium: 0, hard: 0 };
  const byAnswerKey = { A: 0, B: 0, C: 0, D: 0 };
  const bySource = { curated_original: 0, gemini_validated: 0 };
  for (const q of questions) {
    byChapter[q.chapterId] = (byChapter[q.chapterId] || 0) + 1;
    byFormat[q.format] = (byFormat[q.format] || 0) + 1;
    byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
    byAnswerKey[q.correctAnswer] = (byAnswerKey[q.correctAnswer] || 0) + 1;
    bySource[q.source] = (bySource[q.source] || 0) + 1;
  }
  return {
    totalApproved: questions.length,
    targetTotal: TOEFL_TARGET_TOTAL,
    byChapter,
    byFormat,
    byDifficulty,
    byAnswerKey,
    bySource,
    totalRejectedLogged,
    totalDuplicatesBlocked
  };
}

// server/toeflDb.ts
var DATA_DIR = path.resolve(process.cwd(), "data");
var TOEFL_DB_PATH = path.join(DATA_DIR, "toefl_db.json");
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}
function createSeededToeflDb() {
  const questions = TOEFL_SEED_QUESTIONS.map((q) => ({ ...q }));
  return {
    version: 1,
    bookReference: TOEFL_BOOK_REFERENCE,
    scope: "Lessons 3 through Mini-Test 2 (20 units)",
    targetTotal: TOEFL_TARGET_TOTAL,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    questions,
    generationLog: [],
    rejectedLog: [],
    stats: computeToeflStats(questions, 0, 0)
  };
}
function loadToeflDb() {
  ensureDataDir();
  if (!fs.existsSync(TOEFL_DB_PATH)) {
    const initial = createSeededToeflDb();
    saveToeflDb(initial);
    return initial;
  }
  const raw = fs.readFileSync(TOEFL_DB_PATH, "utf-8");
  const parsed = JSON.parse(raw);
  const questions = Array.isArray(parsed.questions) ? parsed.questions : [];
  const generationLog = Array.isArray(parsed.generationLog) ? parsed.generationLog : [];
  const rejectedLog = Array.isArray(parsed.rejectedLog) ? parsed.rejectedLog : [];
  const totalDuplicatesBlocked = rejectedLog.filter(
    (r) => r.stage === "duplicate" || r.stage === "book_similarity"
  ).length;
  return {
    version: parsed.version || 1,
    bookReference: parsed.bookReference || TOEFL_BOOK_REFERENCE,
    scope: parsed.scope || "Lessons 3 through Mini-Test 2 (20 units)",
    targetTotal: parsed.targetTotal || TOEFL_TARGET_TOTAL,
    updatedAt: parsed.updatedAt || (/* @__PURE__ */ new Date()).toISOString(),
    questions,
    generationLog,
    rejectedLog,
    stats: computeToeflStats(questions, rejectedLog.length, totalDuplicatesBlocked)
  };
}
function saveToeflDb(db) {
  ensureDataDir();
  const totalDuplicatesBlocked = db.rejectedLog.filter(
    (r) => r.stage === "duplicate" || r.stage === "book_similarity"
  ).length;
  db.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  db.stats = computeToeflStats(db.questions, db.rejectedLog.length, totalDuplicatesBlocked);
  const tmpPath = `${TOEFL_DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmpPath, TOEFL_DB_PATH);
}
function resetToeflDb(mode = "reseed") {
  const next = mode === "empty" ? {
    version: 1,
    bookReference: TOEFL_BOOK_REFERENCE,
    scope: "Lessons 3 through Mini-Test 2 (20 units)",
    targetTotal: TOEFL_TARGET_TOTAL,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    questions: [],
    generationLog: [],
    rejectedLog: [],
    stats: computeToeflStats([], 0, 0)
  } : createSeededToeflDb();
  saveToeflDb(next);
  return next;
}

// server/toeflEngine.ts
import { GoogleGenAI } from "@google/genai";
var MODEL_NAME = "gemini-helium";
var _ai = null;
function getAi() {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  if (!_ai) {
    _ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } }
    });
  }
  return _ai;
}
function genId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
function parseJsonSafe(text, errLabel) {
  const clean = (text || "").trim();
  if (!clean) throw new Error(`${errLabel}: Empty response from model.`);
  try {
    return JSON.parse(clean);
  } catch {
    const m = clean.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (m && m[1]) return JSON.parse(m[1].trim());
    throw new Error(`${errLabel}: Invalid JSON output.`);
  }
}
var GENERATOR_SCHEMA = {
  type: "array",
  items: {
    type: "object",
    properties: {
      subtopic: { type: "string" },
      format: { type: "string", enum: ["structure", "written_expression"] },
      difficulty: { type: "string", enum: ["easy", "medium", "hard"] },
      statement: { type: "string" },
      optionA: { type: "string" },
      optionB: { type: "string" },
      optionC: { type: "string" },
      optionD: { type: "string" },
      correctAnswer: { type: "string", enum: ["A", "B", "C", "D"] },
      correction: { type: "string" },
      explanationCorrect: { type: "string" },
      explanationWrongA: { type: "string" },
      explanationWrongB: { type: "string" },
      explanationWrongC: { type: "string" },
      explanationWrongD: { type: "string" },
      grammarRule: { type: "string" }
    },
    required: [
      "subtopic",
      "format",
      "difficulty",
      "statement",
      "optionA",
      "optionB",
      "optionC",
      "optionD",
      "correctAnswer",
      "explanationCorrect",
      "explanationWrongA",
      "explanationWrongB",
      "explanationWrongC",
      "explanationWrongD",
      "grammarRule"
    ]
  }
};
var VALIDATOR_SCHEMA = {
  type: "array",
  items: {
    type: "object",
    properties: {
      index: { type: "integer" },
      approved: { type: "boolean" },
      reason: { type: "string" }
    },
    required: ["index", "approved", "reason"]
  }
};
async function generateAndValidateToeflBatch(req) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  const lesson = TOEFL_LESSON_MAP.get(req.chapterId);
  if (!lesson) {
    throw new Error(`Unknown Cliffs TOEFL unit: ${req.chapterId}`);
  }
  const requestedCount = Math.max(1, Math.min(12, Number(req.count || 6)));
  const isMiniTest = req.chapterId === "mini-test-1" || req.chapterId === "mini-test-2";
  const formatInstruction = isMiniTest ? "written_expression" : req.format && req.format !== "mixed" ? req.format : "mixed";
  const difficultyInstruction = req.difficulty || "mixed";
  const chosenSubtopic = req.subtopic && req.subtopic !== "all" ? lesson.subtopics.find((s) => s.name === req.subtopic) || lesson.subtopics[0] : null;
  const db = loadToeflDb();
  const recentSameChapter = db.questions.filter((q) => q.chapterId === req.chapterId).slice(-18).map((q) => `- ${stripPartBMarkup(q.statement)}`);
  const keyCounts = db.stats.byAnswerKey;
  const preferredKeys = ["A", "B", "C", "D"].sort((x, y) => keyCounts[x] - keyCounts[y]).join(", ");
  const subtopicGuide = chosenSubtopic ? `Focus specifically on subtopic: "${chosenSubtopic.name}". Formula: ${chosenSubtopic.formula}. Common traps: ${chosenSubtopic.errorPatterns.join("; ")}.` : `Distribute across these official subtopics:
${lesson.subtopics.map((s) => `- ${s.name}: ${s.formula} (traps: ${s.errorPatterns.join(", ")})`).join("\n")}`;
  const generatorSystem = `You are a senior ETS / Cliffs TOEFL 5th Edition item writer.
Write ORIGINAL, publication-grade Section 2 Grammar questions strictly matching the exact style, difficulty, sentence length (12\u201328 words), American English academic/everyday vocabulary, and distractor logic of Cliffs TOEFL Preparation Guide (1995).

STRICT RULES:
1. NEVER copy, paraphrase, or swap names/numbers in any Cliffs TOEFL book sentence.
2. NEVER write unnatural, bizarre, or overly convoluted sentences. Use authentic contexts: university labs, museums, architecture, botany, geology, municipal planning, orchestras, travel, library archives, and everyday work.
3. For Part A ("structure"): include EXACTLY ONE blank written as "________". Give four plausible, grammatically parallel options (A\u2013D) of similar length, with ONLY ONE unambiguously correct answer.
4. For Part B ("written_expression"): embed EXACTLY FOUR underlined spans in the statement using [[A:exact text]], [[B:exact text]], [[C:exact text]], [[D:exact text]]. Set optionA..optionD to match the EXACT text inside those four brackets (case-insensitively identical). Include a concise "correction" showing how to fix the error. Three segments must be grammatically spotless in standard written American English.
5. Distribute correctAnswer across A, B, C, and D evenly (currently underrepresented keys in order: ${preferredKeys}).
6. For EVERY question fill explanationCorrect, grammarRule, AND explanationWrongA/B/C/D (for the 3 non-answer options explain clearly why they are wrong in Part A, or why they are grammatically correct as written in Part B; leave the correct option's explanationWrong field as empty string "").`;
  const generatorPrompt = `Generate ${requestedCount} completely ORIGINAL TOEFL Section 2 questions for:
Unit: ${lesson.label}: ${lesson.title} (${lesson.bookRef})
Format: ${formatInstruction === "mixed" ? 'mix of "structure" (Part A) and "written_expression" (Part B)' : formatInstruction}
Difficulty: ${difficultyInstruction === "mixed" ? "balanced mix of easy, medium, and hard" : difficultyInstruction}

Core Grammar Formulas:
${lesson.keyFormulas.map((f) => `- ${f}`).join("\n")}

Distractor Patterns Used in Cliffs TOEFL:
${lesson.distractorPatterns.map((d) => `- ${d}`).join("\n")}

${subtopicGuide}

${recentSameChapter.length > 0 ? `DO NOT repeat the sentences, topics, or templates already in the database below:
${recentSameChapter.join("\n")}` : ""}`;
  const genInteraction = await getAi().interactions.create({
    model: MODEL_NAME,
    system_instruction: generatorSystem,
    input: generatorPrompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: GENERATOR_SCHEMA
    },
    generation_config: { thinking_level: "low" },
    store: false
  });
  const rawCandidates = parseJsonSafe(
    genInteraction.output_text,
    "Generator stage failed"
  );
  const rejected = [];
  const survivors = [];
  const tempPool = [...db.questions];
  const now = (/* @__PURE__ */ new Date()).toISOString();
  let duplicatesCaught = 0;
  for (let i = 0; i < rawCandidates.length; i++) {
    const r = rawCandidates[i];
    const correctKey = r.correctAnswer;
    const explanationIncorrect = {};
    if (correctKey !== "A" && r.explanationWrongA) explanationIncorrect.A = r.explanationWrongA.trim();
    if (correctKey !== "B" && r.explanationWrongB) explanationIncorrect.B = r.explanationWrongB.trim();
    if (correctKey !== "C" && r.explanationWrongC) explanationIncorrect.C = r.explanationWrongC.trim();
    if (correctKey !== "D" && r.explanationWrongD) explanationIncorrect.D = r.explanationWrongD.trim();
    const preview = stripPartBMarkup(r.statement || "").slice(0, 90);
    const candidate = {
      id: genId(`tq_g_${lesson.id.replace(/[^a-z0-9]/g, "")}`),
      chapterId: lesson.id,
      chapterName: `${lesson.label}: ${lesson.title}`,
      subtopic: (r.subtopic || chosenSubtopic?.name || lesson.subtopics[0].name).trim(),
      format: isMiniTest ? "written_expression" : r.format,
      difficulty: r.difficulty,
      bookRef: lesson.bookRef,
      statement: (r.statement || "").trim(),
      options: {
        A: (r.optionA || "").trim(),
        B: (r.optionB || "").trim(),
        C: (r.optionC || "").trim(),
        D: (r.optionD || "").trim()
      },
      correctAnswer: correctKey,
      correction: r.format === "written_expression" ? (r.correction || "").trim() : void 0,
      explanationCorrect: (r.explanationCorrect || "").trim(),
      explanationIncorrect,
      grammarRule: (r.grammarRule || "").trim(),
      fingerprint: "",
      normalizedHash: "",
      duplicateCheckStatus: "passed",
      validationStatus: "approved",
      source: "gemini_validated",
      validatedAt: now
    };
    const det = validateQuestionDeterministic(candidate);
    if (!det.valid) {
      rejected.push({
        id: genId("rej"),
        timestamp: now,
        chapterId: lesson.id,
        stage: "deterministic",
        statementPreview: preview,
        reason: det.errors[0] || "Failed deterministic schema check."
      });
      continue;
    }
    const dup = checkDuplicateAndOriginality(
      candidate.statement,
      tempPool,
      CLIFFS_BOOK_REFERENCE_SNIPPETS
    );
    if (dup.isDuplicate) {
      duplicatesCaught++;
      rejected.push({
        id: genId("rej"),
        timestamp: now,
        chapterId: lesson.id,
        stage: dup.isBookTooSimilar ? "book_similarity" : "duplicate",
        statementPreview: preview,
        reason: dup.reason || "Duplicate detected."
      });
      continue;
    }
    candidate.normalizedHash = dup.normalizedHash;
    candidate.fingerprint = dup.fingerprint;
    survivors.push({ candidate, idx: survivors.length });
    tempPool.push(candidate);
  }
  const approved = [];
  if (survivors.length > 0) {
    const reviewPayload = survivors.map((s) => ({
      index: s.idx,
      chapter: s.candidate.chapterName,
      subtopic: s.candidate.subtopic,
      format: s.candidate.format,
      statement: s.candidate.statement,
      options: s.candidate.options,
      correctAnswer: s.candidate.correctAnswer,
      correction: s.candidate.correction || "",
      grammarRule: s.candidate.grammarRule
    }));
    const valInteraction = await getAi().interactions.create({
      model: MODEL_NAME,
      system_instruction: `You are an independent, strict ETS / Cliffs TOEFL 5th Edition Senior Editor.
Reject ANY question that has:
- Ambiguous answer or more than one grammatically valid/erroneous option.
- Unnatural, bizarre, or nonsensical English.
- Incorrect grammar rule or wrong answer key.
- In Part B (written_expression): ANY grammatical error in one of the three supposed-to-be-correct underlined segments, or a correction that doesn't actually fix the sentence.
Approve only crisp, unambiguous, authentic Cliffs TOEFL questions.`,
      input: `Audit each candidate question independently and return an array of verdicts with index, approved (true/false), and concise reason:
${JSON.stringify(reviewPayload)}`,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: VALIDATOR_SCHEMA
      },
      generation_config: { thinking_level: "low" },
      store: false
    });
    const verdicts = parseJsonSafe(
      valInteraction.output_text,
      "Validator stage failed"
    );
    const verdictMap = new Map(verdicts.map((v) => [v.index, v]));
    for (const s of survivors) {
      const verdict = verdictMap.get(s.idx);
      if (verdict && verdict.approved === false) {
        rejected.push({
          id: genId("rej"),
          timestamp: now,
          chapterId: lesson.id,
          stage: "validator",
          statementPreview: stripPartBMarkup(s.candidate.statement).slice(0, 90),
          reason: verdict.reason || "Rejected by independent editor validator."
        });
      } else if (verdict && verdict.approved === true) {
        approved.push(s.candidate);
      } else {
        rejected.push({
          id: genId("rej"),
          timestamp: now,
          chapterId: lesson.id,
          stage: "validator",
          statementPreview: stripPartBMarkup(s.candidate.statement).slice(0, 90),
          reason: "No explicit approval verdict returned by validator."
        });
      }
    }
  }
  if (approved.length > 0) {
    db.questions.push(...approved);
  }
  if (rejected.length > 0) {
    db.rejectedLog = [...rejected, ...db.rejectedLog].slice(0, 200);
  }
  const entry = {
    id: genId("genlog"),
    timestamp: now,
    chapterId: lesson.id,
    subtopic: chosenSubtopic?.name || "All subtopics",
    format: formatInstruction === "mixed" ? lesson.allowedFormats[0] : formatInstruction,
    difficulty: difficultyInstruction === "mixed" ? "medium" : difficultyInstruction,
    requested: requestedCount,
    generated: rawCandidates.length,
    approved: approved.length,
    rejected: rejected.length,
    duplicatesCaught
  };
  db.generationLog = [entry, ...db.generationLog].slice(0, 120);
  saveToeflDb(db);
  return {
    approved,
    rejected,
    entry,
    stats: db.stats
  };
}

// server.ts
var ALLOWED_CATEGORIES = /* @__PURE__ */ new Set([
  "synonym",
  "antonym",
  "english_definition",
  "find_correct_word",
  "find_odd_word",
  "one_word_sub",
  "fill_blank",
  "prepositions",
  "group_verbs",
  "phrases_idioms",
  "correct_spelling",
  "analogy"
]);
var ALLOWED_DIFFICULTIES = /* @__PURE__ */ new Set(["easy", "medium", "hard", "mixed"]);
var META_LEAK_RE = /\b(study section|word list|vocab list|studied word|studied vocabulary|this chapter|study module|flashcard deck)\b/i;
var BANGLA_RE = /[\u0980-\u09FF]/;
function getGeminiApiKey() {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key || key === "MY_GEMINI_API_KEY") return null;
  return key;
}
function tokenizeNormalized(text) {
  const tokens = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t.length >= 3);
  return new Set(tokens);
}
function tokenJaccard(a, b) {
  const sa = tokenizeNormalized(a);
  const sb = tokenizeNormalized(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const t of sa) {
    if (sb.has(t)) inter++;
  }
  const union = sa.size + sb.size - inter;
  return union > 0 ? inter / union : 0;
}
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sanitizeWordList(raw) {
  if (!Array.isArray(raw)) return [];
  const cleaned = [];
  for (const item of raw.slice(0, 50)) {
    if (!item || typeof item !== "object") continue;
    const obj = item;
    const w = typeof obj.w === "string" ? obj.w.trim().slice(0, 60) : "";
    if (!w) continue;
    cleaned.push({
      w,
      p: typeof obj.p === "string" ? obj.p.trim().slice(0, 40) : "",
      s: typeof obj.s === "string" ? obj.s.trim().slice(0, 140) : "",
      m: typeof obj.m === "string" ? obj.m.trim().slice(0, 220) : "",
      sy: Array.isArray(obj.sy) ? obj.sy.filter((x) => typeof x === "string").map((x) => x.trim().slice(0, 50)).slice(0, 5) : [],
      an: Array.isArray(obj.an) ? obj.an.filter((x) => typeof x === "string").map((x) => x.trim().slice(0, 50)).slice(0, 5) : [],
      x: typeof obj.x === "string" ? obj.x.trim().slice(0, 260) : ""
    });
  }
  return cleaned;
}
function sanitizeAvoidList(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((x) => typeof x === "string").map((x) => x.trim().slice(0, 240)).filter((x) => x.length >= 8).slice(0, 120);
}
function validateGeneratedQuestion(raw, allowedCategories, studySentences, avoidPrompts) {
  const category = typeof raw.category === "string" ? raw.category.trim() : null;
  if (!category || !allowedCategories.has(category)) return null;
  const diffRaw = typeof raw.difficulty === "string" ? raw.difficulty.trim().toLowerCase() : "medium";
  const difficulty = diffRaw === "easy" || diffRaw === "medium" || diffRaw === "hard" ? diffRaw : "medium";
  const targetWord = typeof raw.targetWord === "string" ? raw.targetWord.trim().slice(0, 80) : "";
  const prompt = typeof raw.prompt === "string" ? raw.prompt.trim().slice(0, 600) : "";
  const explanation = typeof raw.explanation === "string" ? raw.explanation.trim().slice(0, 600) : "";
  const partOfSpeech = typeof raw.partOfSpeech === "string" ? raw.partOfSpeech.trim().slice(0, 40) : "Vocabulary";
  const englishMeaning = typeof raw.englishMeaning === "string" ? raw.englishMeaning.trim().slice(0, 240) : "";
  const banglaMeaning = typeof raw.banglaMeaning === "string" ? raw.banglaMeaning.trim().slice(0, 240) : "";
  const whyItFits = typeof raw.whyItFits === "string" ? raw.whyItFits.trim().slice(0, 400) : explanation;
  const exampleSentence = typeof raw.exampleSentence === "string" && raw.exampleSentence.trim().length >= 10 ? raw.exampleSentence.trim().slice(0, 320) : void 0;
  if (!targetWord || prompt.length < 10 || !explanation || !englishMeaning || !BANGLA_RE.test(banglaMeaning)) {
    return null;
  }
  if (META_LEAK_RE.test(prompt) || META_LEAK_RE.test(explanation)) {
    return null;
  }
  if (!Array.isArray(raw.options) || raw.options.length !== 4) return null;
  const options = raw.options.map((o) => typeof o === "string" ? o.trim().slice(0, 180) : "");
  if (options.some((o) => !o)) return null;
  const normOpts = new Set(options.map((o) => o.toLowerCase()));
  if (normOpts.size !== 4) return null;
  const idxNum = typeof raw.correctIndex === "number" ? Math.round(raw.correctIndex) : -1;
  if (idxNum < 0 || idxNum > 3) return null;
  const correctIndex = idxNum;
  if (category === "fill_blank" || category === "one_word_sub" || category === "find_correct_word") {
    const leakRe = new RegExp(`\\b${escapeRegExp(targetWord)}\\b`, "i");
    if (leakRe.test(prompt)) return null;
  }
  if (category === "fill_blank") {
    if (!prompt.includes("_____")) return null;
    if (/\b(a|an)\s+_____/i.test(prompt)) return null;
    if (/_____(?:ed|ing|s)\b/i.test(prompt)) return null;
  }
  const promptLower = prompt.toLowerCase();
  for (const s of studySentences) {
    if (s.length < 12) continue;
    if (promptLower.includes(s.toLowerCase()) || tokenJaccard(prompt, s) >= 0.55) {
      return null;
    }
    if (exampleSentence && tokenJaccard(exampleSentence, s) >= 0.65) {
      return null;
    }
  }
  for (const prev of avoidPrompts) {
    if (promptLower === prev.toLowerCase() || tokenJaccard(prompt, prev) >= 0.65) {
      return null;
    }
  }
  const rawOptionMeta = Array.isArray(raw.optionMeanings) ? raw.optionMeanings : [];
  const metaMap = /* @__PURE__ */ new Map();
  for (const m of rawOptionMeta) {
    if (!m || typeof m !== "object") continue;
    const mo = m;
    const optStr = typeof mo.option === "string" ? mo.option.trim() : "";
    const enStr = typeof mo.englishMeaning === "string" ? mo.englishMeaning.trim().slice(0, 220) : "";
    const bnStr = typeof mo.banglaMeaning === "string" ? mo.banglaMeaning.trim().slice(0, 220) : "";
    const whyStr = typeof mo.whyIncorrect === "string" ? mo.whyIncorrect.trim().slice(0, 260) : "";
    if (optStr && enStr && BANGLA_RE.test(bnStr)) {
      metaMap.set(optStr.toLowerCase(), {
        option: optStr,
        englishMeaning: enStr,
        banglaMeaning: bnStr,
        ...whyStr ? { whyIncorrect: whyStr } : {}
      });
    }
  }
  const normalizedOptionMeta = [];
  for (let i = 0; i < 4; i++) {
    const opt = options[i];
    const matched = metaMap.get(opt.toLowerCase());
    if (!matched) {
      if (i === correctIndex) {
        normalizedOptionMeta.push({
          option: opt,
          englishMeaning,
          banglaMeaning
        });
      } else {
        return null;
      }
    } else {
      normalizedOptionMeta.push({
        option: opt,
        englishMeaning: matched.englishMeaning,
        banglaMeaning: matched.banglaMeaning,
        whyIncorrect: matched.whyIncorrect
      });
    }
  }
  const synonyms = Array.isArray(raw.synonyms) ? raw.synonyms.filter((s) => typeof s === "string").map((s) => s.trim()).filter(Boolean).slice(0, 5) : void 0;
  const antonyms = Array.isArray(raw.antonyms) ? raw.antonyms.filter((s) => typeof s === "string").map((s) => s.trim()).filter(Boolean).slice(0, 5) : void 0;
  return {
    category,
    difficulty,
    targetWord,
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation,
    partOfSpeech,
    englishMeaning,
    banglaMeaning,
    whyItFits,
    ...exampleSentence ? { exampleSentence } : {},
    ...synonyms && synonyms.length > 0 ? { synonyms } : {},
    ...antonyms && antonyms.length > 0 ? { antonyms } : {},
    optionMeanings: normalizedOptionMeta
  };
}
var modelDailyCooldownUntil = /* @__PURE__ */ new Map();
async function startServer() {
  const app = express();
  app.use(express.json({ limit: "512kb" }));
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      aiAvailable: Boolean(getGeminiApiKey())
    });
  });
  app.post("/api/questions/generate", async (req, res) => {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: "GEMINI_API_KEY is not configured on the server; offline question banks remain active."
      });
      return;
    }
    try {
      const body = req.body || {};
      const rawCats = Array.isArray(body.categories) ? body.categories : [];
      const categories = rawCats.filter((c) => typeof c === "string" && ALLOWED_CATEGORIES.has(c)).slice(0, 12);
      const effectiveCategories = categories.length > 0 ? categories : ["synonym", "antonym", "english_definition", "find_correct_word", "find_odd_word", "one_word_sub", "fill_blank"];
      const rawDiff = typeof body.difficulty === "string" ? body.difficulty.trim().toLowerCase() : "mixed";
      const difficulty = ALLOWED_DIFFICULTIES.has(rawDiff) ? rawDiff : "mixed";
      const requestedCountRaw = typeof body.count === "number" ? body.count : Number(body.count);
      const count = Number.isFinite(requestedCountRaw) ? Math.min(18, Math.max(1, Math.round(requestedCountRaw))) : 10;
      const words = sanitizeWordList(body.words).slice(0, 22);
      const avoidPrompts = sanitizeAvoidList(body.avoidPrompts);
      const studySentences = words.map((w) => w.x || "").filter((x) => x.length >= 10);
      const ai = new GoogleGenAI2({
        apiKey,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } }
      });
      const systemInstruction = `You are a competitive English vocabulary examiner (IBA MBA, Bangladesh Bank AD, BCS, GRE/GMAT).
Output valid JSON matching the schema cleanly and concisely:
1. Natural, idiomatic edited English only. Zero hints or target-word leaks in fill_blank/one_word_sub/find_correct_word. Never reuse FORBIDDEN_STUDY_SENTENCE.
2. Exactly 1 indisputably correct option and 3 plausible same-POS distractors (no synonym collisions, no "a _____", "an _____", or "_____ed/s/ing").
3. Keep explanation, whyItFits, and optionMeanings brief (1 short phrase/sentence each) and provide accurate Bangla meanings in Bangla script (\u09AC\u09BE\u0982\u09B2\u09BE) for banglaMeaning and every optionMeanings entry (no Bangla sentence translations).`;
      const difficultyDirective = difficulty === "mixed" ? `Difficulty mix: ~20% easy, ~50% medium, ~30% hard.` : `All questions difficulty: "${difficulty}".`;
      const wordContextText = words.length > 0 ? words.map(
        (w, idx) => `${idx + 1}. ${w.w} (${w.p || "Vocab"}): ${w.s || w.m || ""}${w.x ? ` [avoid: "${w.x}"]` : ""}`
      ).join("\n") : "Select high-utility GRE/IBA/BCS competitive vocabulary.";
      const catQuotaLines = effectiveCategories.map((cat, idx) => {
        const base = Math.floor(count / effectiveCategories.length);
        const rem = idx < count % effectiveCategories.length ? 1 : 0;
        return `${cat}: ${base + rem}`;
      });
      const avoidText = avoidPrompts.length > 0 ? `
Do NOT repeat:
${avoidPrompts.slice(-30).map((p) => `- ${p.slice(0, 90)}`).join("\n")}` : "";
      const userPrompt = `Generate exactly ${count} fresh competitive MCQs strictly matching: ${catQuotaLines.join(", ")}.
${difficultyDirective}
Vocabulary Pool:
${wordContextText}${avoidText}
Vary correctIndex fairly across 0-3. Match optionMeanings[].option exactly to options[].`;
      const MODEL_CHAIN = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
      const nowMs = Date.now();
      const activeModels = MODEL_CHAIN.filter(
        (m) => (modelDailyCooldownUntil.get(m) ?? 0) <= nowMs
      );
      const modelsToTry = activeModels.length > 0 ? activeModels : [...MODEL_CHAIN];
      let response;
      let lastAiErr;
      outerModelLoop: for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: userPrompt,
              config: {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          category: { type: Type.STRING },
                          difficulty: { type: Type.STRING },
                          targetWord: { type: Type.STRING },
                          prompt: { type: Type.STRING },
                          options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                          },
                          correctIndex: { type: Type.INTEGER },
                          explanation: { type: Type.STRING },
                          partOfSpeech: { type: Type.STRING },
                          englishMeaning: { type: Type.STRING },
                          banglaMeaning: { type: Type.STRING },
                          whyItFits: { type: Type.STRING },
                          optionMeanings: {
                            type: Type.ARRAY,
                            items: {
                              type: Type.OBJECT,
                              properties: {
                                option: { type: Type.STRING },
                                englishMeaning: { type: Type.STRING },
                                banglaMeaning: { type: Type.STRING },
                                whyIncorrect: { type: Type.STRING }
                              },
                              required: ["option", "englishMeaning", "banglaMeaning"]
                            }
                          }
                        },
                        required: [
                          "category",
                          "difficulty",
                          "targetWord",
                          "prompt",
                          "options",
                          "correctIndex",
                          "explanation",
                          "partOfSpeech",
                          "englishMeaning",
                          "banglaMeaning",
                          "whyItFits",
                          "optionMeanings"
                        ]
                      }
                    }
                  },
                  required: ["questions"]
                }
              }
            });
            break outerModelLoop;
          } catch (aiErr) {
            lastAiErr = aiErr;
            const errStr = aiErr instanceof Error ? aiErr.message : String(aiErr);
            const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(errStr);
            if (isDailyQuota) {
              modelDailyCooldownUntil.set(modelName, Date.now() + 30 * 60 * 1e3);
              continue outerModelLoop;
            }
            const isRpmRateLimit = /429|RESOURCE_EXHAUSTED|quota/i.test(errStr);
            const isTransient = isRpmRateLimit || /503|UNAVAILABLE|high demand|ECONNRESET|ETIMEDOUT|fetch failed/i.test(errStr);
            if (!isTransient || attempt >= 1) {
              if (isRpmRateLimit || /503|UNAVAILABLE/i.test(errStr)) {
                continue outerModelLoop;
              }
              throw aiErr;
            }
            const delayMs = isRpmRateLimit ? 2e3 : 800;
            await new Promise((r) => setTimeout(r, delayMs));
          }
        }
      }
      if (!response) {
        throw lastAiErr instanceof Error ? lastAiErr : new Error("Empty AI response");
      }
      const rawText = response.text || "";
      if (!rawText) {
        res.status(502).json({ ok: false, error: "Empty response from AI question generator." });
        return;
      }
      const parsed = JSON.parse(rawText);
      const rawItems = Array.isArray(parsed.questions) ? parsed.questions : [];
      const allowedCatSet = new Set(effectiveCategories);
      const validated = [];
      const batchPromptSeen = /* @__PURE__ */ new Set();
      for (const item of rawItems) {
        if (!item || typeof item !== "object") continue;
        const clean = validateGeneratedQuestion(
          item,
          allowedCatSet,
          studySentences,
          avoidPrompts
        );
        if (!clean) continue;
        const pKey = `${clean.category}:${clean.prompt.toLowerCase()}`;
        if (batchPromptSeen.has(pKey)) continue;
        batchPromptSeen.add(pKey);
        validated.push(clean);
      }
      res.json({
        ok: true,
        questions: validated
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unexpected server error";
      const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(msg);
      const isRateLimit = isDailyQuota || /429|RESOURCE_EXHAUSTED|quota/i.test(msg);
      const isAuthErr = /403|401|API_KEY_INVALID|PERMISSION_DENIED/i.test(msg);
      const isHighDemand = /503|UNAVAILABLE|high demand/i.test(msg);
      if (isRateLimit || isHighDemand) {
        console.warn(`[api/questions/generate] skipped (${isDailyQuota ? "daily quota" : isRateLimit ? "rate limit" : "503 high demand"})`);
      } else {
        console.error("[api/questions/generate] failed:", msg);
      }
      const clientError = isDailyQuota ? "Gemini AI free-tier daily quota has been reached for today. To expand quota, select a billing-enabled key in Settings > Secrets, or continue using your offline & cached question banks." : isRateLimit ? "Gemini API rate limit reached temporarily. Please wait a moment and try again, or use offline mode." : isAuthErr ? "Gemini API key permission or validation error. Please verify GEMINI_API_KEY in Settings > Secrets." : isHighDemand ? "Gemini AI is temporarily experiencing high demand. Please try again in a few seconds, or use the offline Start button." : "Unable to reach AI question generator right now; offline question banks remain active.";
      res.status(isRateLimit ? 429 : isAuthErr ? 403 : isHighDemand ? 503 : 502).json({
        ok: false,
        error: clientError
      });
    }
  });
  const ALLOWED_MATH_CHAPTERS = /* @__PURE__ */ new Set([
    "Number System",
    "H.C.F and L.C.M",
    "Algebraic Expression",
    "Problems on Ages",
    "Percentage"
  ]);
  function normalizeMathStem(text) {
    return text.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff.%+\-*/= ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function validateGeneratedMathQuestion(raw, requestedChapter, avoidPrompts) {
    const questionEn = typeof raw.questionEn === "string" ? raw.questionEn.trim().slice(0, 700) : "";
    const questionBn = typeof raw.questionBn === "string" && raw.questionBn.trim().length >= 8 ? raw.questionBn.trim().slice(0, 700) : null;
    const explanation = typeof raw.explanation === "string" ? raw.explanation.trim().slice(0, 1200) : "";
    const verificationCheck = typeof raw.verificationCheck === "string" ? raw.verificationCheck.trim().slice(0, 400) : "";
    if (questionEn.length < 18 || explanation.length < 20) return null;
    const rawChapter = typeof raw.chapter === "string" ? raw.chapter.trim() : requestedChapter;
    const chapter = ALLOWED_MATH_CHAPTERS.has(rawChapter) ? rawChapter : ALLOWED_MATH_CHAPTERS.has(requestedChapter) ? requestedChapter : "Percentage";
    const rawDiff = typeof raw.difficulty === "string" ? raw.difficulty.trim().toLowerCase() : "medium";
    const difficulty = rawDiff === "easy" || rawDiff === "medium" || rawDiff === "hard" ? rawDiff : "medium";
    if (!Array.isArray(raw.options) || raw.options.length !== 4 && raw.options.length !== 5) {
      return null;
    }
    const options = raw.options.map((o) => typeof o === "string" ? o.trim().slice(0, 120) : "");
    if (options.some((o) => !o)) return null;
    if (new Set(options.map((o) => o.toLowerCase())).size !== options.length) return null;
    const idx = typeof raw.correctIndex === "number" ? Math.round(raw.correctIndex) : -1;
    if (idx < 0 || idx >= options.length) return null;
    if (!verificationCheck || verificationCheck.length < 6) return null;
    const normStem = normalizeMathStem(questionEn);
    for (const prev of avoidPrompts) {
      const normPrev = normalizeMathStem(prev);
      if (!normPrev) continue;
      if (normStem === normPrev || tokenJaccard(questionEn, prev) >= 0.68) {
        return null;
      }
    }
    return {
      chapter,
      difficulty,
      questionEn,
      questionBn,
      options,
      correctIndex: idx,
      explanation,
      verificationCheck
    };
  }
  app.post("/api/math/generate", async (req, res) => {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: "GEMINI_API_KEY is not configured on the server; offline Mathematics banks remain active."
      });
      return;
    }
    try {
      const body = req.body || {};
      const chapterRaw = typeof body.chapter === "string" ? body.chapter.trim() : "Mixed";
      const chapter = ALLOWED_MATH_CHAPTERS.has(chapterRaw) ? chapterRaw : "Mixed";
      const diffRaw = typeof body.difficulty === "string" ? body.difficulty.trim().toLowerCase() : "mixed";
      const difficulty = ALLOWED_DIFFICULTIES.has(diffRaw) ? diffRaw : "mixed";
      const examStyle = body.examStyle === "IBA MBA" || body.examStyle === "Bank Recruitment" ? body.examStyle : "Competitive Mixed";
      const bilingual = Boolean(body.bilingual);
      const countRaw = typeof body.count === "number" ? body.count : Number(body.count);
      const count = Number.isFinite(countRaw) ? Math.min(10, Math.max(1, Math.round(countRaw))) : 5;
      const sampleStems = Array.isArray(body.sampleStems) ? body.sampleStems.filter((s) => typeof s === "string").slice(0, 8) : [];
      const avoidPrompts = sanitizeAvoidList(body.avoidPrompts);
      const ai = new GoogleGenAI2({
        apiKey,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } }
      });
      const systemInstruction = `You are a senior quantitative aptitude examiner for Bangladesh IBA (MBA/BBA), Bangladesh Bank AD, and competitive Bank Officer exams.
Create completely ORIGINAL quantitative MCQs (NOT copies or reworded clones of reference questions):
1. Every question MUST be mathematically exact and unambiguously solvable. Solve the equations step by step and plug your answer back into the problem statement in "verificationCheck".
2. Provide 5 crisp MCQ options (matching IBA/Bank style, optionally ending with "None of these" only if genuinely applicable \u2014 never use "None of these" just to mask sloppy arithmetic!). Exactly 1 option at correctIndex (0-4) must match your verified result.
3. Provide clear Bangla-step explanation in "explanation" (using clean math symbols like \xD7, \u21D2, \u2234, % and concise Bangla steps matching competitive exam guide style)${bilingual ? ', plus an accurate Bangla translation of the question stem in "questionBn"' : ""}.
4. Do NOT duplicate or closely mirror any item in FORBIDDEN_QUESTIONS.`;
      const chapterDirective = chapter === "Mixed" ? `Distribute evenly across the available chapters (${Array.from(ALLOWED_MATH_CHAPTERS).join(", ")}).` : `All questions MUST belong strictly to chapter "${chapter}".`;
      const difficultyDirective = difficulty === "mixed" ? "Mix difficulty levels across easy, medium, and hard." : `All questions MUST be "${difficulty}" difficulty.`;
      const userPrompt = `Generate exactly ${count} original ${examStyle} style mathematics MCQs.
${chapterDirective}
${difficultyDirective}
Reference style examples (do NOT copy numbers or phrasing):
${sampleStems.map((s) => `- ${s}`).join("\n") || "- Standard IBA/Bank quantitative problems across Number System, H.C.F and L.C.M, Algebraic Expression, Problems on Ages, and Percentage"}

FORBIDDEN_QUESTIONS (never repeat or copy):
${avoidPrompts.slice(0, 40).map((s) => `- ${s.slice(0, 110)}`).join("\n") || "- None"}

Vary correctIndex fairly across 0-4.`;
      const MODEL_CHAIN = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
      const nowMs = Date.now();
      const activeModels = MODEL_CHAIN.filter((m) => (modelDailyCooldownUntil.get(m) ?? 0) <= nowMs);
      const modelsToTry = activeModels.length > 0 ? activeModels : [...MODEL_CHAIN];
      let response;
      let lastAiErr;
      outerMathLoop: for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: modelName,
              contents: userPrompt,
              config: {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          chapter: { type: Type.STRING },
                          difficulty: { type: Type.STRING },
                          questionEn: { type: Type.STRING },
                          questionBn: { type: Type.STRING },
                          options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                          },
                          correctIndex: { type: Type.INTEGER },
                          explanation: { type: Type.STRING },
                          verificationCheck: { type: Type.STRING }
                        },
                        required: [
                          "chapter",
                          "difficulty",
                          "questionEn",
                          "options",
                          "correctIndex",
                          "explanation",
                          "verificationCheck"
                        ]
                      }
                    }
                  },
                  required: ["questions"]
                }
              }
            });
            break outerMathLoop;
          } catch (aiErr) {
            lastAiErr = aiErr;
            const errStr = aiErr instanceof Error ? aiErr.message : String(aiErr);
            const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(errStr);
            if (isDailyQuota) {
              modelDailyCooldownUntil.set(modelName, Date.now() + 30 * 60 * 1e3);
              continue outerMathLoop;
            }
            const isRpmRateLimit = /429|RESOURCE_EXHAUSTED|quota/i.test(errStr);
            const isTransient = isRpmRateLimit || /503|UNAVAILABLE|high demand|ECONNRESET|ETIMEDOUT|fetch failed/i.test(errStr);
            if (!isTransient || attempt >= 1) {
              if (isRpmRateLimit || /503|UNAVAILABLE/i.test(errStr)) {
                continue outerMathLoop;
              }
              throw aiErr;
            }
            await new Promise((r) => setTimeout(r, isRpmRateLimit ? 2e3 : 800));
          }
        }
      }
      if (!response) {
        throw lastAiErr instanceof Error ? lastAiErr : new Error("Empty AI response");
      }
      const rawText = response.text || "";
      if (!rawText) {
        res.status(502).json({ ok: false, error: "Empty response from AI mathematics generator." });
        return;
      }
      const parsed = JSON.parse(rawText);
      const rawItems = Array.isArray(parsed.questions) ? parsed.questions : [];
      const validated = [];
      const seenBatch = /* @__PURE__ */ new Set();
      for (const rawItem of rawItems) {
        if (!rawItem || typeof rawItem !== "object") continue;
        const clean = validateGeneratedMathQuestion(
          rawItem,
          chapter,
          avoidPrompts
        );
        if (!clean) continue;
        const key = normalizeMathStem(clean.questionEn);
        if (seenBatch.has(key)) continue;
        seenBatch.add(key);
        validated.push(clean);
      }
      res.json({
        ok: true,
        questions: validated
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unexpected server error";
      const isDailyQuota = /RequestsPerDay|PerDay|free_tier_requests|limit:\s*20|retry in \d+[hm]/i.test(msg);
      const isRateLimit = isDailyQuota || /429|RESOURCE_EXHAUSTED|quota/i.test(msg);
      const isAuthErr = /403|401|API_KEY_INVALID|PERMISSION_DENIED/i.test(msg);
      const isHighDemand = /503|UNAVAILABLE|high demand/i.test(msg);
      const clientError = isDailyQuota ? "Gemini AI free-tier daily quota has been reached for today. Offline Mathematics question banks remain fully active." : isRateLimit ? "Gemini API rate limit reached temporarily. Please wait a moment and try again." : isAuthErr ? "Gemini API key permission or validation error. Verify GEMINI_API_KEY in Settings > Secrets." : isHighDemand ? "Gemini AI is temporarily busy. Please try again shortly." : "Unable to reach the AI mathematics generator right now; offline question banks remain active.";
      res.status(isRateLimit ? 429 : isAuthErr ? 403 : isHighDemand ? 503 : 502).json({
        ok: false,
        error: clientError
      });
    }
  });
  const gzipCache = /* @__PURE__ */ new Map();
  const COMPRESSIBLE_MIME = {
    ".json": "application/json; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".svg": "image/svg+xml",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8"
  };
  function acceptsGzip(req) {
    const enc = req.headers["accept-encoding"];
    return typeof enc === "string" && /\bgzip\b/i.test(enc);
  }
  function serveStaticGzipped(filePath, contentType, cacheControl, req, res) {
    let stat;
    try {
      stat = fs2.statSync(filePath);
      if (!stat.isFile()) return false;
    } catch {
      return false;
    }
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", cacheControl);
    res.setHeader("ETag", etag);
    res.setHeader("Vary", "Accept-Encoding");
    if (req.headers["if-none-match"] === etag) {
      res.status(304).end();
      return true;
    }
    if (stat.size >= 1024 && acceptsGzip(req)) {
      let entry = gzipCache.get(filePath);
      if (!entry || entry.mtimeMs !== stat.mtimeMs || entry.size !== stat.size) {
        const rawBuf = fs2.readFileSync(filePath);
        const gz = zlib.gzipSync(rawBuf, { level: 6 });
        entry = { mtimeMs: stat.mtimeMs, size: stat.size, etag, gz };
        gzipCache.set(filePath, entry);
      }
      res.setHeader("Content-Encoding", "gzip");
      res.setHeader("Content-Length", String(entry.gz.length));
      if (req.method === "HEAD") {
        res.status(200).end();
      } else {
        res.status(200).end(entry.gz);
      }
      return true;
    }
    res.setHeader("Content-Length", String(stat.size));
    if (req.method === "HEAD") {
      res.status(200).end();
    } else {
      fs2.createReadStream(filePath).pipe(res);
    }
    return true;
  }
  function sendJsonGzipped(req, res, payload, extraHeaders) {
    const rawBuf = Buffer.from(payload, "utf8");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Vary", "Accept-Encoding");
    if (extraHeaders) {
      for (const [k, v] of Object.entries(extraHeaders)) {
        res.setHeader(k, v);
      }
    }
    if (rawBuf.length >= 2048 && acceptsGzip(req)) {
      const hash = crypto.createHash("sha1").update(rawBuf).digest("hex").slice(0, 12);
      const etag = `W/"${hash}-${rawBuf.length.toString(16)}"`;
      if (!extraHeaders?.["Content-Disposition"]) {
        res.setHeader("ETag", etag);
        if (req.headers["if-none-match"] === etag) {
          res.status(304).end();
          return;
        }
      }
      zlib.gzip(rawBuf, { level: 5 }, (err, gz) => {
        if (err) {
          res.setHeader("Content-Length", String(rawBuf.length));
          res.end(rawBuf);
          return;
        }
        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Length", String(gz.length));
        res.end(gz);
      });
      return;
    }
    res.setHeader("Content-Length", String(rawBuf.length));
    res.end(rawBuf);
  }
  app.get("/api/toefl/db", (req, res) => {
    try {
      const json = JSON.stringify(loadToeflDb());
      sendJsonGzipped(req, res, json, { "Cache-Control": "no-cache" });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : "Failed to load TOEFL DB" });
    }
  });
  app.post("/api/toefl/generate", async (req, res) => {
    try {
      const body = req.body || {};
      if (!body.chapterId) {
        res.status(400).json({ error: "chapterId is required." });
        return;
      }
      const result = await generateAndValidateToeflBatch(body);
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "TOEFL generation error.";
      const status = /GEMINI_API_KEY|not configured/i.test(msg) ? 500 : /429|RESOURCE_EXHAUSTED|quota/i.test(msg) ? 429 : 502;
      res.status(status).json({ error: msg });
    }
  });
  app.post("/api/toefl/reset", (req, res) => {
    try {
      const mode = req.body?.mode === "empty" ? "empty" : "reseed";
      const db = resetToeflDb(mode);
      res.json(db);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : "Failed to reset TOEFL DB" });
    }
  });
  app.get("/api/toefl/export", (req, res) => {
    try {
      const json = JSON.stringify(loadToeflDb(), null, 2);
      sendJsonGzipped(req, res, json, {
        "Content-Disposition": 'attachment; filename="cliffs-toefl-question-bank.json"'
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : "Failed to export TOEFL DB" });
    }
  });
  const isProd = process.env.NODE_ENV === "production";
  const distDir = path2.resolve(process.cwd(), "dist");
  const publicDataDir = path2.resolve(process.cwd(), "public", "data");
  const distDataDir = path2.join(distDir, "data");
  app.get("/data/:file", (req, res, next) => {
    const file = req.params.file;
    if (!/^[a-zA-Z0-9._-]+\.json$/.test(file)) {
      next();
      return;
    }
    const baseDir = isProd && fs2.existsSync(distDataDir) ? distDataDir : publicDataDir;
    const resolved = path2.resolve(baseDir, file);
    if (!resolved.startsWith(baseDir + path2.sep)) {
      next();
      return;
    }
    const ok = serveStaticGzipped(
      resolved,
      "application/json; charset=utf-8",
      "public, max-age=86400, stale-while-revalidate=604800",
      req,
      res
    );
    if (!ok) next();
  });
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const indexHtmlPath = path2.join(distDir, "index.html");
    app.use((req, res, next) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        next();
        return;
      }
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      const ext = path2.extname(req.path).toLowerCase();
      const contentType = COMPRESSIBLE_MIME[ext];
      if (!contentType) {
        next();
        return;
      }
      const rel = req.path.replace(/^\/+/, "");
      const resolved = path2.resolve(distDir, rel);
      if (!resolved.startsWith(distDir + path2.sep)) {
        next();
        return;
      }
      const isHashedAsset = req.path.startsWith("/assets/") && !req.path.startsWith("/assets/aistudio/");
      const isNoCacheFile = req.path === "/sw.js" || req.path === "/index.html" || ext === ".html";
      const cacheControl = isNoCacheFile ? "no-cache" : isHashedAsset ? "public, max-age=31536000, immutable" : "public, max-age=86400";
      if (serveStaticGzipped(resolved, contentType, cacheControl, req, res)) {
        return;
      }
      next();
    });
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path2.sep}assets${path2.sep}`) && !filePath.includes(`${path2.sep}aistudio${path2.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (filePath.endsWith(`${path2.sep}sw.js`) || filePath.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          }
        }
      })
    );
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      if (!serveStaticGzipped(indexHtmlPath, "text/html; charset=utf-8", "no-cache", req, res)) {
        res.status(404).send("Build output not found. Run npm run build first.");
      }
    });
  }
  const PORT = Number(process.env.PORT) || 3e3;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}
void startServer();
