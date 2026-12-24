import { VocabWord } from '../types';
import {
  GROUP_VERB_BANK,
  PHRASE_IDIOM_BANK,
  PREPOSITION_BANK,
  SPELLING_TRAP_BANK,
} from './enrichmentData';
import { MENTOR_PRACTICE_QUESTIONS } from './mentorQuestionsData';
import { OFFLINE_WORD_DICTIONARY } from './offlineWordDictionary';
import { VERIFIED_QBANK } from './qbankData';

export interface OfflinePrepositionEntry {
  kind: 'preposition';
  term: string;
  meaning: string;
  example: string;
  collocations: string[];
  synonyms: string[];
  antonyms: string[];
}

export interface OfflineGroupVerbEntry {
  kind: 'group_verb';
  term: string;
  isValidPhrasal: boolean;
  meaning: string;
  example?: string;
  relatedPhrasals: Array<{ phrase: string; meaning: string }>;
}

export interface OfflineIdiomEntry {
  kind: 'idiom';
  term: string;
  meaning: string;
  explanation: string;
}

export interface OfflineSpellingTrapEntry {
  kind: 'spelling_trap';
  misspelled: string;
  correctSpelling: string;
  explanation: string;
  matchedWord?: VocabWord;
}

export interface OfflineWordEntry {
  kind: 'extra_word';
  term: string;
  pos: string;
  shortMeaning?: string;
  meaning: string;
  meanings?: string[];
  example: string;
  synonyms: string[];
  antonyms: string[];
  baseTerm?: string;
}

export interface OfflinePairEntry {
  kind: 'pair';
  separator: ':' | '...';
  left: string;
  right: string;
}

export interface OfflinePhraseBreakdownEntry {
  kind: 'phrase_breakdown';
  term: string;
  summary: string;
  tokens: Array<{ token: string; pos: string; shortMeaning: string }>;
}

export type OfflineLookupResult =
  | OfflinePrepositionEntry
  | OfflineGroupVerbEntry
  | OfflineIdiomEntry
  | OfflineSpellingTrapEntry
  | OfflineWordEntry
  | OfflinePairEntry
  | OfflinePhraseBreakdownEntry;

const PREPOSITION_DEFINITIONS: Record<
  string,
  { meaning: string; example: string; sy?: string[]; an?: string[]; extraCollocations?: string[] }
> = {
  aboard: {
    meaning: 'On or into a ship, aircraft, train, or vehicle.',
    example: 'Passengers stepped aboard the ferry before dusk.',
    sy: ['onto', 'on', 'within'],
    an: ['off', 'outside'],
    extraCollocations: ['step aboard', 'all aboard'],
  },
  about: {
    meaning: 'Concerning, on the subject of, or approximately around.',
    example: 'They felt anxious about the upcoming audit.',
    sy: ['regarding', 'concerning', 'around'],
    an: ['apart from'],
  },
  above: {
    meaning: 'At a higher position, rank, amount, or standard than.',
    example: 'Integrity stands above temporary applause.',
    sy: ['over', 'beyond'],
    an: ['below', 'under', 'beneath'],
    extraCollocations: ['above suspicion', 'rise above'],
  },
  across: {
    meaning: 'From one side to the other, or encountered unexpectedly.',
    example: 'She came across an old manuscript in the archive.',
    sy: ['over', 'through'],
    an: ['along'],
  },
  after: {
    meaning: 'Following in time, order, or pursuit; resembling (take after).',
    example: 'He takes after his grandfather in temperament.',
    sy: ['following', 'behind'],
    an: ['before', 'prior to'],
  },
  against: {
    meaning: 'In opposition to, in contrast with, or touching for support.',
    example: 'Citizens protested against the unfair tariff.',
    sy: ['versus', 'unlike'],
    an: ['for', 'with', 'toward'],
  },
  along: {
    meaning: 'Moving in a constant direction on or beside a length.',
    example: 'Cypress trees stood along the canal bank.',
    sy: ['beside', 'around'],
    an: ['across', 'away from'],
  },
  amid: {
    meaning: 'In the middle of or surrounded by things, people, or turbulent events.',
    example: 'He remained calm amid the sudden courtroom noise.',
    sy: ['amidst', 'among', 'amongst', 'within'],
    an: ['outside', 'beyond', 'away from'],
    extraCollocations: ['calm amid', 'amid chaos', 'amid rumors'],
  },
  amidst: {
    meaning: 'Surrounded by or occurring in the middle of an event or crowd (literary form of amid).',
    example: 'Scholars worked quietly amidst stacks of rare journals.',
    sy: ['amid', 'among', 'amongst', 'within'],
    an: ['outside', 'beyond', 'away from'],
    extraCollocations: ['amidst turmoil', 'amidst praise'],
  },
  among: {
    meaning: 'Surrounded by or distributed across a group of three or more.',
    example: 'Funds were divided equally among the five branches.',
    sy: ['amongst', 'amid', 'amidst'],
    an: ['outside', 'apart from', 'away from'],
  },
  amongst: {
    meaning: 'In the middle of or included within a group of three or more (formal variant of among).',
    example: 'She felt completely at ease amongst fellow scholars.',
    sy: ['among', 'amid', 'amidst'],
    an: ['outside', 'apart from', 'away from'],
    extraCollocations: ['amongst peers', 'amongst friends'],
  },
  around: {
    meaning: 'Surrounding, on all sides of, or approximately near in time or number.',
    example: 'Trees framed the courtyard all around the fountain.',
    sy: ['about', 'near'],
    an: ['inside', 'away from'],
  },
  as: {
    meaning: 'In the role, capacity, or function of.',
    example: 'He was regarded as the foremost authority on tax law.',
    sy: ['like'],
    an: ['unlike'],
  },
  at: {
    meaning: 'Indicates a specific point, skill target (adept at), or reaction trigger (astonished at).',
    example: 'She is adept at reconciling complex ledgers.',
    sy: ['near', 'by'],
    an: ['away from', 'beyond'],
  },
  away: {
    meaning: 'At a distance or moving to another place; completely (do away with).',
    example: 'The reform did away with redundant paperwork.',
    sy: ['outside', 'beyond'],
    an: ['near', 'within', 'inside'],
  },
  'away from': {
    meaning: 'At a distance or separated in space, time, or focus from something.',
    example: 'Keep flammable solvents away from open flames.',
    sy: ['outside', 'beyond'],
    an: ['near', 'within', 'amid'],
  },
  before: {
    meaning: 'Earlier in time or in front of an audience/authority.',
    example: 'The witness appeared before the tribunal.',
    sy: ['until', 'till'],
    an: ['after', 'behind'],
  },
  behind: {
    meaning: 'At the back of, late with, or supporting secretly.',
    example: 'Several sponsors stood behind the initiative.',
    sy: ['after'],
    an: ['before', 'above'],
  },
  below: {
    meaning: 'At a lower level, rank, or standard than.',
    example: 'Output fell below seasonal expectations.',
    sy: ['under', 'beneath', 'underneath'],
    an: ['above', 'over'],
  },
  beneath: {
    meaning: 'Directly underneath, covered by, or lower in dignity than.',
    example: 'Ancient mosaics lay beneath the courtyard stones.',
    sy: ['under', 'below', 'underneath'],
    an: ['above', 'over'],
  },
  beside: {
    meaning: 'Next to or at the side of (distinct from "besides", meaning in addition to).',
    example: 'Her desk sits beside the reference shelf.',
    sy: ['near', 'by'],
    an: ['away from', 'beyond'],
  },
  besides: {
    meaning: 'In addition to, as well as, or apart from.',
    example: 'Besides vocabulary drills, read one editorial daily.',
    sy: ['except'],
    an: ['without'],
  },
  between: {
    meaning: 'In the space, interval, or relationship linking two distinct items.',
    example: 'Distinguish carefully between frugality and miserliness.',
    sy: ['among', 'amid'],
    an: ['outside', 'beyond'],
  },
  beyond: {
    meaning: 'Further away than, or outside the limits/reach of.',
    example: 'The artifact was damaged beyond repair.',
    sy: ['outside', 'past', 'above'],
    an: ['within', 'inside', 'near', 'amid'],
  },
  by: {
    meaning: 'Indicates agency, means/method, proximity, deadline, or rule adherence (abide by).',
    example: 'All members must abide by the charter.',
    sy: ['near', 'via', 'beside'],
    an: ['away from'],
  },
  concerning: {
    meaning: 'On the subject of; with reference to.',
    example: 'Memoranda concerning travel allowances arrived Friday.',
    sy: ['about', 'regarding'],
  },
  despite: {
    meaning: 'In spite of; without being prevented by (never followed by "of").',
    example: 'Despite heavy rain, turnout exceeded forecasts.',
    sy: ['notwithstanding'],
    an: ['because of'],
  },
  down: {
    meaning: 'Toward a lower level, rejection (turn down), or recording on paper (write down).',
    example: 'The committee turned down the speculative proposal.',
    sy: ['below'],
    an: ['up', 'above'],
  },
  during: {
    meaning: 'Throughout the entire course or a point within a period of time.',
    example: 'Spending was frozen during the fiscal review.',
    sy: ['throughout', 'within', 'amid'],
    an: ['outside', 'after'],
  },
  except: {
    meaning: 'Not including; other than.',
    example: 'Every branch complied except the coastal office.',
    sy: ['excluding', 'apart from'],
    an: ['among', 'within'],
  },
  for: {
    meaning: 'Indicates purpose, duration, benefit, suitability, or accountability (answer for, compensate for).',
    example: 'The new grant will compensate for earlier losses.',
    sy: ['toward'],
    an: ['against'],
  },
  from: {
    meaning: 'Indicates origin, separation, prevention, or abstention (abstain from, exempt from, refrain from).',
    example: 'Doctors advised him to abstain from caffeine.',
    sy: ['out of'],
    an: ['to', 'into', 'toward'],
  },
  in: {
    meaning: 'Indicates enclosure, state, field of skill (proficient in), or participation (acquiesce in).',
    example: 'Analysts must be proficient in statistical modeling.',
    sy: ['within', 'inside', 'into'],
    an: ['outside', 'out'],
  },
  inside: {
    meaning: 'Situated within the interior bounds, room, or timeframe of.',
    example: 'Original treaties remain locked inside the vault.',
    sy: ['within', 'in', 'amid'],
    an: ['outside', 'beyond'],
    extraCollocations: ['inside the scope', 'inside information'],
  },
  into: {
    meaning: 'Indicates movement inward, transformation, or investigation (look into, pry into).',
    example: 'Auditors will look into the missing invoices.',
    sy: ['inside', 'toward'],
    an: ['from', 'outside', 'out'],
  },
  near: {
    meaning: 'Close to in distance, time, or degree.',
    example: 'The reserve fund is near exhaustion.',
    sy: ['beside', 'by', 'around'],
    an: ['beyond', 'away from', 'outside'],
  },
  of: {
    meaning: 'Indicates possession, composition, awareness, or deprivation (devoid of, bereft of, cognizant of).',
    example: 'The speech was completely devoid of substance.',
    sy: ['from'],
  },
  off: {
    meaning: 'Indicates separation, cancellation (call off), postponement (put off), or warding away (ward off).',
    example: 'Bad weather forced organizers to call off the summit.',
    sy: ['away from', 'outside'],
    an: ['on', 'onto', 'upon'],
  },
  on: {
    meaning: 'Indicates contact/surface, topic, continuation (carry on), or dependence (rely on, bank on).',
    example: 'Rural clinics rely heavily on timely supply chains.',
    sy: ['upon', 'onto'],
    an: ['off', 'below', 'under'],
  },
  onto: {
    meaning: 'Movement to a position on a surface.',
    example: 'Load the archival boxes onto the cart.',
    sy: ['on', 'upon'],
    an: ['off'],
  },
  out: {
    meaning: 'Indicates outward motion, exhaustion (run out of), discovery (ferret out), or execution (carry out).',
    example: 'Inspectors managed to ferret out the accounting error.',
    sy: ['outside', 'away'],
    an: ['in', 'into', 'inside'],
  },
  outside: {
    meaning: 'On or beyond the exterior boundary, limits, or group of something.',
    example: 'Candidates waited quietly outside the examination hall.',
    sy: ['beyond', 'away from', 'out'],
    an: ['inside', 'within', 'amid', 'among'],
    extraCollocations: ['outside the walls', 'outside the scope'],
  },
  over: {
    meaning: 'Indicates movement above, control (preside over), recovery (get over), or review (go over).',
    example: 'Let us go over the contract clauses carefully.',
    sy: ['above', 'across', 'beyond'],
    an: ['under', 'below', 'beneath'],
  },
  past: {
    meaning: 'Beyond a point in time, place, or limit.',
    example: 'He stayed at the office past midnight.',
    sy: ['beyond', 'after'],
    an: ['before', 'within'],
  },
  regarding: {
    meaning: 'Concerning or with respect to a specific topic.',
    example: 'Policies regarding remote exams were clarified.',
    sy: ['about', 'concerning'],
  },
  since: {
    meaning: 'From a definite past point in time up to the present.',
    example: 'Inflation has cooled since January.',
    sy: ['after', 'from'],
    an: ['until', 'before'],
  },
  than: {
    meaning: 'Introduces the second element in a comparison (preferable to takes "to", not "than").',
    example: 'Rather than delay further, the board voted today.',
    sy: ['unlike'],
  },
  through: {
    meaning: 'From one end to the other, or examination/completion (go through, fall through).',
    example: 'Please read through the briefing before voting.',
    sy: ['across', 'via', 'throughout'],
    an: ['around'],
  },
  throughout: {
    meaning: 'In every part of a place or during every moment of a period.',
    example: 'Quiet focus lasted throughout the two-hour test.',
    sy: ['during', 'through', 'across'],
  },
  till: {
    meaning: 'Up to the time of (equivalent to "until").',
    example: 'Wait inside till the storm subsides.',
    sy: ['until', 'before'],
    an: ['since', 'after'],
  },
  to: {
    meaning: 'Indicates direction, recipient, commitment, or comparison (averse to, conducive to, tantamount to).',
    example: 'Strict silence is conducive to deep concentration.',
    sy: ['toward', 'towards', 'until'],
    an: ['from', 'away from'],
  },
  toward: {
    meaning: 'In the direction of, or contributing to a goal.',
    example: 'All savings go toward the endowment.',
    sy: ['towards', 'to', 'into'],
    an: ['away from', 'from'],
  },
  towards: {
    meaning: 'In the direction of (British variant of "toward").',
    example: 'Attitudes towards flexible hours have shifted.',
    sy: ['toward', 'to'],
    an: ['away from', 'from'],
  },
  under: {
    meaning: 'Beneath, subject to authority, or undergoing a process (under review, go under).',
    example: 'Two regional lenders went under during the downturn.',
    sy: ['below', 'beneath', 'underneath'],
    an: ['above', 'over'],
  },
  underneath: {
    meaning: 'Directly below or covered underneath another object or appearance.',
    example: 'A stamped seal sat underneath the wax flap.',
    sy: ['under', 'beneath', 'below'],
    an: ['above', 'over'],
  },
  unlike: {
    meaning: 'Different from; not characteristic of someone or something.',
    example: 'Unlike hurried guesses, reasoned steps raise accuracy.',
    sy: ['against'],
    an: ['like', 'as'],
  },
  until: {
    meaning: 'Up to the point in time or event mentioned.',
    example: 'No verdict was released until noon.',
    sy: ['till', 'before', 'to'],
    an: ['since', 'after'],
  },
  up: {
    meaning: 'Indicates upward direction, completion (use up), or creation/invention (make up, dream up).',
    example: 'She quickly put up with the noisy commute.',
    sy: ['above'],
    an: ['down', 'below'],
  },
  upon: {
    meaning: 'Formal equivalent of "on"; also used in fixed phrases (look down upon, insist upon).',
    example: 'Snobs often look down upon modest crafts.',
    sy: ['on', 'onto'],
    an: ['off'],
  },
  via: {
    meaning: 'Traveling through, or by means of an intermediary tool or route.',
    example: 'Data syncs offline via local storage without Wi-Fi.',
    sy: ['through', 'by'],
  },
  with: {
    meaning: 'Indicates accompaniment, instrument, agreement, or filling (comply with, fraught with, commensurate with).',
    example: 'Every firm must comply with safety standards.',
    sy: ['among', 'beside'],
    an: ['without', 'against'],
  },
  within: {
    meaning: 'Inside the bounds, time limit, or scope of.',
    example: 'Results will be published within two weeks.',
    sy: ['inside', 'amid', 'in'],
    an: ['outside', 'beyond', 'without'],
  },
  without: {
    meaning: 'In the absence of; lacking.',
    example: 'He signed the memo without hesitation.',
    sy: ['lacking'],
    an: ['with', 'within'],
  },
};

const DISTRACTOR_PHRASAL_DEFINITIONS: Record<string, { meaning: string; example: string }> = {
  'abide in': {
    meaning: 'To live or remain inside a place or state (literary/formal).',
    example: 'Peace abides in a disciplined mind.',
  },
  'abide with': {
    meaning: 'To stay with someone or endure a situation.',
    example: 'He stayed to abide with his elderly parents.',
  },
  'back down': {
    meaning: 'To withdraw a claim, demand, or position under pressure.',
    example: 'The negotiator refused to back down.',
  },
  'back off': {
    meaning: 'To retreat or stop pressuring someone.',
    example: 'Creditors agreed to back off for sixty days.',
  },
  'back out': {
    meaning: 'To withdraw from a promise, deal, or agreement.',
    example: 'One partner backed out just before signing.',
  },
  'back up': {
    meaning: 'To support someone’s statement or make a duplicate copy.',
    example: 'Archival logs back up her testimony.',
  },
  'bear away': {
    meaning: 'To win a prize or carry off in victory.',
    example: 'The young pianist bore away first prize.',
  },
  'bear down': {
    meaning: 'To press heavily upon or move menacingly toward.',
    example: 'Rising rents bore down on small shops.',
  },
  'bear off': {
    meaning: 'To turn away or carry away.',
    example: 'The ship bore off toward open water.',
  },
  'bear up': {
    meaning: 'To remain strong and resilient under hardship.',
    example: 'She bore up bravely despite the setback.',
  },
  'bog down': {
    meaning: 'To get stuck or delayed so progress stalls.',
    example: 'Talks bogged down over minor clauses.',
  },
  'boil away': {
    meaning: 'To evaporate completely through boiling.',
    example: 'Half the broth boiled away while unattended.',
  },
  'boil down': {
    meaning: 'To reduce or summarize to its essential core.',
    example: 'The dispute boils down to funding.',
  },
  'boil over': {
    meaning: 'To overflow when heated, or erupt in anger.',
    example: 'Public frustration boiled over during the hearing.',
  },
  'break in': {
    meaning: 'To enter by force, interrupt, or train someone/something.',
    example: 'New boots take days to break in.',
  },
  'break into': {
    meaning: 'To enter a building illegally by force, or suddenly start (e.g. applause).',
    example: 'Thieves tried to break into the vault.',
  },
  'break off': {
    meaning: 'To end a relationship, negotiation, or speech abruptly.',
    example: 'Envoys broke off talks after midnight.',
  },
  'break out': {
    meaning: 'To start suddenly (war, fire, epidemic) or escape.',
    example: 'A sudden fire broke out in the warehouse.',
  },
  'break up': {
    meaning: 'To disperse a gathering, end a relationship, or separate into pieces.',
    example: 'Police moved in to break up the blockade.',
  },
  'bring down': {
    meaning: 'To reduce (prices/costs) or cause the fall of someone in power.',
    example: 'Lower tariffs helped bring down food costs.',
  },
  'bring in': {
    meaning: 'To introduce a law/measure or earn revenue.',
    example: 'The new tax brought in substantial revenue.',
  },
  'bring off': {
    meaning: 'To succeed in accomplishing something difficult.',
    example: 'Few believed the team could bring off the merger.',
  },
  'bring out': {
    meaning: 'To publish a book/edition or make a quality clearly noticeable.',
    example: 'Good lighting brings out the painting’s detail.',
  },
  'bring round': {
    meaning: 'To persuade someone to change their mind, or restore consciousness.',
    example: 'Her calm logic brought the skeptics round.',
  },
  'bring up': {
    meaning: 'To raise a child or mention a topic for discussion.',
    example: 'Please bring up the audit findings at noon.',
  },
  'call for': {
    meaning: 'To demand, require, or publicly ask for.',
    example: 'This crisis calls for decisive leadership.',
  },
  'call in': {
    meaning: 'To summon an expert or withdraw currency/loans from circulation.',
    example: 'Management called in external auditors.',
  },
  'call off': {
    meaning: 'To cancel a planned event or call away an attack.',
    example: 'They called off the strike after talks resumed.',
  },
  'call on': {
    meaning: 'To pay a short formal visit to, or invite someone to speak.',
    example: 'The chair called on the treasurer to report.',
  },
  'call out': {
    meaning: 'To summon into action or publicly criticize wrongdoing.',
    example: 'Observers called out the flawed methodology.',
  },
  'came across': {
    meaning: 'Past tense of "come across": met or found by chance.',
    example: 'I came across a rare dictionary yesterday.',
  },
  'came off': {
    meaning: 'Past tense of "come off": succeeded as planned, or detached.',
    example: 'The diplomatic summit came off smoothly.',
  },
  'came over': {
    meaning: 'Past tense of "come over": visited casually, or affected emotionally.',
    example: 'A sense of relief came over the hall.',
  },
  'came round': {
    meaning: 'Past tense of "come round": regained consciousness or agreed at last.',
    example: 'After resting, the patient soon came round.',
  },
  'carry away': {
    meaning: 'To excite overly so judgment is lost (usually passive: carried away).',
    example: 'Do not get carried away by early polls.',
  },
  'carry off': {
    meaning: 'To win a prize or handle a difficult role convincingly.',
    example: 'She carried off the keynote effortlessly.',
  },
  'carry on': {
    meaning: 'To continue doing an activity or duty.',
    example: 'Inspectors carried on despite the storm.',
  },
  'carry out': {
    meaning: 'To execute or perform a plan, order, or experiment.',
    example: 'Technicians carried out nightly safety checks.',
  },
  'carry over': {
    meaning: 'To postpone or transfer a balance/unused leave into the next period.',
    example: 'Unused credits carry over into next term.',
  },
  'check out of': {
    meaning: 'To settle your bill and leave a hotel or hospital.',
    example: 'Guests must check out of the hotel by 11 a.m.',
  },
  'come about': {
    meaning: 'To happen or take place.',
    example: 'How did such a sudden policy shift come about?',
  },
  'come across': {
    meaning: 'To encounter someone or find something by chance.',
    example: 'She came across helpful archival notes.',
  },
  'come by': {
    meaning: 'To obtain or acquire something (often with effort).',
    example: 'Reliable primary sources are hard to come by.',
  },
  'come off': {
    meaning: 'To succeed as intended, or become detached.',
    example: 'His bold gamble nearly came off.',
  },
  'crack down on': {
    meaning: 'To take strict enforcement action against.',
    example: 'Regulators cracked down on insider trading.',
  },
  'cut down on': {
    meaning: 'To reduce consumption or spending on something.',
    example: 'The household cut down on luxury imports.',
  },
  'cut in on': {
    meaning: 'To interrupt someone speaking or intrude unfairly.',
    example: 'Sorry to cut in on your conversation.',
  },
  'cut out for': {
    meaning: 'Naturally suited or temperamentally fitted for a role.',
    example: 'He is well cut out for diplomatic service.',
  },
  'do away with': {
    meaning: 'To abolish, eliminate, or end a rule or practice.',
    example: 'The agency did away with paper forms.',
  },
  'do over': {
    meaning: 'To repeat a task from the start or redecorate.',
    example: 'We had to do over the corrupted spreadsheet.',
  },
  'dream up': {
    meaning: 'To invent an imaginative or far-fetched plan.',
    example: 'Marketing dreamed up an ingenious campaign.',
  },
  'fall back': {
    meaning: 'To retreat or move backward under pressure.',
    example: 'Advancing units fell back to higher ground.',
  },
  'fall back on': {
    meaning: 'To rely on a reserve resource when primary plans fail.',
    example: 'They had emergency savings to fall back on.',
  },
  'fall in': {
    meaning: 'To collapse inward, or form military ranks.',
    example: 'The neglected roof threatened to fall in.',
  },
  'fall in with': {
    meaning: 'To agree to a plan or chance upon companions.',
    example: 'Directors fell in with the auditor’s plan.',
  },
  'fall off': {
    meaning: 'To decrease in quantity, quality, or intensity.',
    example: 'Attendance tends to fall off in midwinter.',
  },
  'fall out': {
    meaning: 'To quarrel and cease being friendly, or drop out.',
    example: 'Co-founders fell out over budget priorities.',
  },
  'fall through': {
    meaning: 'To fail to materialize or collapse before completion.',
    example: 'The acquisition fell through at the eleventh hour.',
  },
  'fell apart': {
    meaning: 'Past tense of "fall apart": broke into pieces or collapsed emotionally/structurally.',
    example: 'The coalition fell apart within months.',
  },
  'fell back': {
    meaning: 'Past tense of "fall back": retreated.',
    example: 'The defenders fell back cleanly.',
  },
  'fell in': {
    meaning: 'Past tense of "fall in": collapsed inward or lined up.',
    example: 'Part of the tunnel wall fell in.',
  },
  'fell off': {
    meaning: 'Past tense of "fall off": declined or dropped.',
    example: 'Subscriptions fell off after the rate hike.',
  },
  'fell out': {
    meaning: 'Past tense of "fall out": quarreled.',
    example: 'Two allies fell out over border terms.',
  },
  'fell through': {
    meaning: 'Past tense of "fall through": failed to happen.',
    example: 'Financing fell through before closing.',
  },
  'get along': {
    meaning: 'To have a harmonious relationship or manage adequately.',
    example: 'Despite differences, the clerks get along well.',
  },
  'get by': {
    meaning: 'To manage to survive or pass with minimal resources.',
    example: 'Students can get by on a modest stipend.',
  },
  'get over': {
    meaning: 'To recover from an illness, grief, or disappointment.',
    example: 'It took weeks to get over the flu.',
  },
  'get through': {
    meaning: 'To complete a task, survive an ordeal, or make phone contact.',
    example: 'I finally got through to customer support.',
  },
  'give away': {
    meaning: 'To donate freely or accidentally reveal a secret.',
    example: 'His nervous glance gave away the surprise.',
  },
  'give back': {
    meaning: 'To return something borrowed or stolen.',
    example: 'Please give back the reference books tomorrow.',
  },
  'give in': {
    meaning: 'To surrender or yield to pressure after resisting.',
    example: 'Management refused to give in to intimidation.',
  },
  'give off': {
    meaning: 'To emit odor, heat, gas, or light.',
    example: 'Wet leaves give off pungent smoke.',
  },
  'give out': {
    meaning: 'To distribute items or become completely exhausted.',
    example: 'Supplies gave out near the summit.',
  },
  'give up': {
    meaning: 'To quit trying or abandon a habit.',
    example: 'Never give up halfway through revision.',
  },
  'give up on': {
    meaning: 'To lose hope in someone or stop trying to succeed.',
    example: 'Good teachers never give up on struggling learners.',
  },
  'give way': {
    meaning: 'To collapse under weight/pressure or yield precedence.',
    example: 'The old bridge gave way during floods.',
  },
  'gloss over': {
    meaning: 'To treat a serious fault lightly or conceal it quickly.',
    example: 'The report glossed over major compliance gaps.',
  },
  'go after': {
    meaning: 'To pursue someone or try to obtain something.',
    example: 'Regulators went after shell companies.',
  },
  'go back': {
    meaning: 'To return to a place, topic, or break a promise (go back on).',
    example: 'He never goes back on his word.',
  },
  'go down': {
    meaning: 'To decrease, sink, or be remembered in history.',
    example: 'The reform went down as a landmark victory.',
  },
  'go off': {
    meaning: 'To explode, ring loudly (alarm), or spoil (food).',
    example: 'The alarm went off at 5 a.m.',
  },
  'go out': {
    meaning: 'To leave home socially, or be extinguished (fire/light).',
    example: 'Lights went out across the district.',
  },
  'go over': {
    meaning: 'To examine, review, or rehearse carefully.',
    example: 'Go over your mock exam errors tonight.',
  },
  'go through': {
    meaning: 'To endure a hardship or examine documents in detail.',
    example: 'Lawyers went through every clause.',
  },
  'go under': {
    meaning: 'To fail financially or sink beneath water.',
    example: 'Several small banks went under in the panic.',
  },
  'hammer out': {
    meaning: 'To work out an agreement or solution through hard effort.',
    example: 'Delegates hammered out a trade pact.',
  },
  'hand down': {
    meaning: 'To pass traditions/property to younger generations, or announce a verdict.',
    example: 'The court handed down its ruling at noon.',
  },
  'hand in': {
    meaning: 'To submit homework, a resignation, or an application.',
    example: 'Candidates must hand in scripts promptly.',
  },
  'hand out': {
    meaning: 'To distribute printed sheets or aid.',
    example: 'Volunteers handed out relief packets.',
  },
  'hand over': {
    meaning: 'To transfer possession, control, or authority to another.',
    example: 'The outgoing director handed over the keys.',
  },
  'handed down': {
    meaning: 'Past tense of "hand down": passed down or pronounced formally.',
    example: 'An ancestral ring was handed down to her.',
  },
  'handed in': {
    meaning: 'Past tense of "hand in": submitted.',
    example: 'He handed in his resignation on Friday.',
  },
  'handed out': {
    meaning: 'Past tense of "hand out": distributed.',
    example: 'Pamphlets were handed out at the gate.',
  },
  'handed over': {
    meaning: 'Past tense of "hand over": surrendered control or transferred.',
    example: 'Guard duties were handed over at dawn.',
  },
  'hold back': {
    meaning: 'To restrain emotion, withhold information, or hinder progress.',
    example: 'Fear of criticism held him back.',
  },
  'hold down': {
    meaning: 'To keep prices/numbers low or keep a steady job.',
    example: 'Strict budgets held down inflation.',
  },
  'hold off': {
    meaning: 'To delay doing something or keep an attacker at a distance.',
    example: 'Buyers held off until prices stabilized.',
  },
  'hold on': {
    meaning: 'To wait briefly or grip tightly.',
    example: 'Hold on while I verify the ledger.',
  },
  'hold out': {
    meaning: 'To resist pressure or continue lasting until rescue arrives.',
    example: 'Garrison rations could hold out for weeks.',
  },
  'hold up': {
    meaning: 'To delay traffic/work, rob with force, or support as an example.',
    example: 'Heavy fog held up flights all morning.',
  },
  'iron out': {
    meaning: 'To resolve minor disagreements or smooth out problems.',
    example: 'Officials met to iron out logistical snags.',
  },
  'keep from': {
    meaning: 'To restrain oneself or prevent someone from doing something.',
    example: 'She could hardly keep from smiling.',
  },
  'keep off': {
    meaning: 'To stay away from or avoid touching/eating.',
    example: 'Signs warned visitors to keep off the grass.',
  },
  'keep on': {
    meaning: 'To continue doing something persistently.',
    example: 'Keep on practicing ten words daily.',
  },
  'keep out of': {
    meaning: 'To stay uninvolved in a dispute or outside an area.',
    example: 'Prudent envoys kept out of domestic feuds.',
  },
  'keep up': {
    meaning: 'To maintain the same pace or level.',
    example: 'Keep up your daily revision streak.',
  },
  'keep up with': {
    meaning: 'To stay informed about or move as fast as someone else.',
    example: 'It takes effort to keep up with regulatory changes.',
  },
  'lay aside': {
    meaning: 'To save money or temporarily abandon an objection/task.',
    example: 'Rivals laid aside petty disputes.',
  },
  'lay down': {
    meaning: 'To establish an official rule, or surrender weapons.',
    example: 'The charter lays down strict ethics guidelines.',
  },
  'lay into': {
    meaning: 'To criticize or attack someone fiercely.',
    example: 'Editorialists laid into the wasteful project.',
  },
  'lay off': {
    meaning: 'To dismiss workers temporarily/permanently due to lack of work.',
    example: 'Slow orders forced the mill to lay off staff.',
  },
  'lay out': {
    meaning: 'To arrange systematically, spend money, or explain clearly.',
    example: 'The memo lays out three clear options.',
  },
  'lay over': {
    meaning: 'To stop briefly during a journey before continuing.',
    example: 'The flight laid over in Doha.',
  },
  'look after': {
    meaning: 'To take care of or guard someone/something.',
    example: 'Curators look after rare manuscripts.',
  },
  'look down upon': {
    meaning: 'To regard someone with contempt or superiority.',
    example: 'Never look down upon honest labor.',
  },
  'look for': {
    meaning: 'To search for or try to find.',
    example: 'Recruiters look for integrity and clarity.',
  },
  'look into': {
    meaning: 'To investigate or examine closely.',
    example: 'An independent panel will look into the breach.',
  },
  'look out': {
    meaning: 'To be watchful and alert for danger.',
    example: 'Look out for misleading distractor options.',
  },
  'look out for': {
    meaning: 'To watch carefully to spot danger or protect someone.',
    example: 'Look out for double-letter traps in spelling.',
  },
  'look over': {
    meaning: 'To inspect or review quickly.',
    example: 'Always look over your answers before submitting.',
  },
  'look through': {
    meaning: 'To examine pages/files quickly or ignore someone deliberately.',
    example: 'She looked through the archive in an hour.',
  },
  'look up': {
    meaning: 'To search for information in a reference book, or improve.',
    example: 'Look up unfamiliar words right in the app.',
  },
  'look up to': {
    meaning: 'To admire and deeply respect someone.',
    example: 'Juniors look up to mentors who lead fairly.',
  },
  'make off with': {
    meaning: 'To steal and escape quickly with something.',
    example: 'Burglars made off with archival silver.',
  },
  'make out': {
    meaning: 'To understand or read something with difficulty.',
    example: 'I could barely make out the faded ink.',
  },
  'make over': {
    meaning: 'To transfer legal ownership or renovate completely.',
    example: 'He made over the estate to a foundation.',
  },
  'make up': {
    meaning: 'To invent a story, reconcile after a quarrel, or constitute a whole.',
    example: 'Five departments make up the ministry.',
  },
  'make up for': {
    meaning: 'To compensate for a loss, delay, or mistake.',
    example: 'Diligence can make up for an early setback.',
  },
  'open up': {
    meaning: 'To become accessible, speak candidly, or create opportunities.',
    example: 'Trade reforms opened up regional exports.',
  },
  'pass away': {
    meaning: 'A polite idiom meaning to die.',
    example: 'The respected poet passed away peacefully.',
  },
  'pass down': {
    meaning: 'To transmit knowledge, customs, or heirlooms across generations.',
    example: 'Folk ballads were passed down orally.',
  },
  'pass off': {
    meaning: 'To falsely present someone/something as genuine, or happen smoothly.',
    example: 'They tried to pass off brass as gold.',
  },
  'pass out': {
    meaning: 'To lose consciousness (faint), or graduate/distribute.',
    example: 'Two runners nearly passed out in the heat.',
  },
  'pass over': {
    meaning: 'To overlook someone for promotion or ignore a topic.',
    example: 'Management passed over him twice for promotion.',
  },
  'passed away': {
    meaning: 'Past tense of "pass away": died.',
    example: 'Her mentor passed away last winter.',
  },
  'passed off': {
    meaning: 'Past tense of "pass off": disguised as genuine or took place without incident.',
    example: 'The ceremony passed off without incident.',
  },
  'passed out': {
    meaning: 'Past tense of "pass out": fainted or graduated.',
    example: 'Dehydration meant several hikers passed out.',
  },
  'passed over': {
    meaning: 'Past tense of "pass over": overlooked or skipped.',
    example: 'The committee passed over minor errors.',
  },
  'play back': {
    meaning: 'To replay recorded audio or video.',
    example: 'Play back the word pronunciation to check stress.',
  },
  'play down': {
    meaning: 'To minimize the importance or severity of something.',
    example: 'Spokesmen tried to play down the budget deficit.',
  },
  'play out': {
    meaning: 'To unfold or run until completion.',
    example: 'Let us watch how events play out.',
  },
  'play up': {
    meaning: 'To emphasize or exaggerate something, or misbehave/ache.',
    example: 'The brochure played up the resort’s quiet charm.',
  },
  'pry into': {
    meaning: 'To inquire too curiously into someone else’s private affairs.',
    example: 'Respectful journalists avoid prying into private grief.',
  },
  'pull down': {
    meaning: 'To demolish a building or bring down salaries/scores.',
    example: 'Crews will pull down the unsafe warehouse.',
  },
  'pull in': {
    meaning: 'To arrive at a station, earn income, or restrain.',
    example: 'The express train pulled in right on time.',
  },
  'pull off': {
    meaning: 'To succeed in achieving something difficult.',
    example: 'Few expected them to pull off such a turnaround.',
  },
  'pull over': {
    meaning: 'To steer a vehicle to the side of the road and stop.',
    example: 'Police signaled the speeding van to pull over.',
  },
  'put away': {
    meaning: 'To tidy up, save money, or imprison.',
    example: 'She put away ten percent of every paycheck.',
  },
  'put by': {
    meaning: 'To save money or supplies for future need.',
    example: 'Frugal families put by grain before winter.',
  },
  'put down': {
    meaning: 'To suppress a rebellion, belittle someone, or write notes.',
    example: 'Soldiers swiftly put down the mutiny.',
  },
  'put in': {
    meaning: 'To submit an application or devote time/effort.',
    example: 'He put in three hours of study daily.',
  },
  'put off': {
    meaning: 'To postpone something, or repel/discourage someone.',
    example: 'Never put off today’s revision until tomorrow.',
  },
  'put on': {
    meaning: 'To wear clothes, gain weight, or pretend an attitude.',
    example: 'He put on a calm expression during the audit.',
  },
  'put out': {
    meaning: 'To extinguish a fire/light, issue a statement, or inconvenience someone.',
    example: 'Firefighters put out the blaze within an hour.',
  },
  'put up': {
    meaning: 'To erect a structure, nominate, or provide lodging.',
    example: 'Friends offered to put us up overnight.',
  },
  'put up with': {
    meaning: 'To tolerate something unpleasant patiently.',
    example: 'Commuters put up with delays all week.',
  },
  'run across': {
    meaning: 'To meet or discover unexpectedly by chance.',
    example: 'I ran across an old colleague at the library.',
  },
  'run away with': {
    meaning: 'To steal and escape with, or dominate a contest easily.',
    example: 'Emotions must not run away with reason.',
  },
  'run down': {
    meaning: 'To lose power/energy, criticize unfairly, or knock over.',
    example: 'The battery ran down before midnight.',
  },
  'run into': {
    meaning: 'To collide with, encounter unexpectedly, or face trouble.',
    example: 'The bridge project ran into legal hurdles.',
  },
  'run out of': {
    meaning: 'To exhaust the supply of something completely.',
    example: 'Do not run out of time on early questions.',
  },
  'run over': {
    meaning: 'To overflow, exceed allotted time, or knock down with a vehicle.',
    example: 'The speaker ran over his twenty-minute limit.',
  },
  'run short of': {
    meaning: 'To have nearly exhausted one’s supply of something.',
    example: 'The outpost began to run short of medicine.',
  },
  'run up against': {
    meaning: 'To encounter an unexpected obstacle or opposition.',
    example: 'Reformers ran up against entrenched interests.',
  },
  'scale back': {
    meaning: 'To reduce the size, scope, or budget of an operation.',
    example: 'Firms scaled back hiring during the slowdown.',
  },
  'scale up': {
    meaning: 'To increase the size, output, or capacity of something.',
    example: 'Clinics scaled up testing within days.',
  },
  'seek out': {
    meaning: 'To search actively until you find a person or thing.',
    example: 'Wise leaders seek out candid advice.',
  },
  'set apart': {
    meaning: 'To distinguish someone/something as unique, or reserve.',
    example: 'Precision sets top essays apart from average ones.',
  },
  'set aside': {
    meaning: 'To reserve time/money or annul a legal judgment.',
    example: 'The appellate bench set aside the prior ruling.',
  },
  'set back': {
    meaning: 'To delay progress or cost someone a large sum.',
    example: 'Heavy rains set back harvest by two weeks.',
  },
  'set down': {
    meaning: 'To record rules/facts in writing or let passengers alight.',
    example: 'The constitution sets down citizens’ rights.',
  },
  'set in': {
    meaning: 'For weather, decay, or a season to begin and persist.',
    example: 'Bitter winter set in earlier than usual.',
  },
  'set off': {
    meaning: 'To begin a journey, trigger an alarm/bomb, or contrast attractively.',
    example: 'Envoys set off at daybreak.',
  },
  'set out': {
    meaning: 'To start a journey, aim to achieve a goal, or arrange clearly.',
    example: 'The preface sets out the book’s main thesis.',
  },
  'set up': {
    meaning: 'To establish an organization, assemble gear, or frame someone.',
    example: 'Alumni set up a rural scholarship fund.',
  },
  'shy away from': {
    meaning: 'To avoid something out of nervousness, caution, or distaste.',
    example: 'Candid witnesses never shy away from tough facts.',
  },
  'stamp out': {
    meaning: 'To suppress or eradicate a bad practice or disease completely.',
    example: 'New audits aim to stamp out payroll fraud.',
  },
  'stand by': {
    meaning: 'To support someone loyally, or remain ready for action.',
    example: 'True friends stand by you in adversity.',
  },
  'stand down': {
    meaning: 'To resign or withdraw from a post, candidacy, or alert.',
    example: 'The veteran chair chose to stand down.',
  },
  'stand for': {
    meaning: 'To represent (an abbreviation/ideal), or tolerate.',
    example: 'The emblem stands for transparency.',
  },
  'stand off': {
    meaning: 'To keep at a distance or remain aloof.',
    example: 'Navies agreed to stand off outside the strait.',
  },
  'stand out': {
    meaning: 'To be noticeably superior or visually distinct.',
    example: 'Her lucid prose stood out among fifty essays.',
  },
  'take after': {
    meaning: 'To resemble an older relative in looks or character.',
    example: 'She takes after her mother in composure.',
  },
  'take away': {
    meaning: 'To remove, subtract, or derive a key lesson.',
    example: 'Inspectors took away the defective scales.',
  },
  'take down': {
    meaning: 'To write down notes, dismantle a structure, or humble someone.',
    example: 'Secretaries took down every motion verbatim.',
  },
  'take in': {
    meaning: 'To absorb information, deceive someone, or narrow a garment.',
    example: 'Never be taken in by flattery.',
  },
  'take off': {
    meaning: 'To leave the ground (plane), remove clothing, or suddenly prosper.',
    example: 'Local software exports took off last year.',
  },
  'take out': {
    meaning: 'To remove, obtain a loan/policy, or escort someone.',
    example: 'They took out a comprehensive fire policy.',
  },
  'take over': {
    meaning: 'To assume control or responsibility from someone else.',
    example: 'The deputy will take over during leave.',
  },
  'take up': {
    meaning: 'To begin a hobby/post, occupy space/time, or accept an offer.',
    example: 'She took up calligraphy in retirement.',
  },
  'turn away': {
    meaning: 'To refuse entry to someone or avert one’s gaze.',
    example: 'Security turned away unaccredited visitors.',
  },
  'turn down': {
    meaning: 'To reject an offer/request, or lower volume/heat.',
    example: 'He turned down the lucrative transfer.',
  },
  'turn in': {
    meaning: 'To submit work, report someone, or go to sleep.',
    example: 'Submitters must turn in forms before noon.',
  },
  'turn off': {
    meaning: 'To switch off power, leave a road, or repel someone’s interest.',
    example: 'Turn off idle lights before locking up.',
  },
  'turn out': {
    meaning: 'To prove to be the case, attend an event, or produce.',
    example: 'The rumor turned out to be baseless.',
  },
  'turn over': {
    meaning: 'To hand control, flip a page, or generate total sales.',
    example: 'Turn over the page only when told.',
  },
  'turn up': {
    meaning: 'To arrive unexpectedly or be found after being lost.',
    example: 'Missing keys eventually turned up under books.',
  },
  'ward off': {
    meaning: 'To fend off or avert danger, illness, or attack.',
    example: 'Vaccines help ward off seasonal outbreaks.',
  },
  'watch out for': {
    meaning: 'To stay alert and cautious regarding a risk or person.',
    example: 'Watch out for subtle tense shifts in error questions.',
  },
  'weed out': {
    meaning: 'To remove unwanted or inferior items from a group.',
    example: 'Automated checks help weed out duplicate records.',
  },
};

// Compact "pos|meaning|example" dictionary for all vocabulary words in curated banks / QBank / Mentor not in allWords106
const EXTRA_VOCAB_COMPACT: Record<string, string> = {
  abiding: 'adjective|Lasting a long time; enduring and steadfast.|She held an abiding respect for honest scholarship.',
  abolish: 'verb|To formally put an end to a system, law, or institution.|Parliament voted to abolish outdated trade tariffs.',
  abstract: 'adjective|Existing in thought or as an idea rather than concrete reality.|Theoretical physics often relies on abstract models.',
  abusive: 'adjective|Using harsh, insulting, or violent treatment toward others.|Workplace rules strictly forbid abusive language.',
  accessible: 'adjective|Easy to reach, enter, or understand.|The handbook keeps complex tax rules accessible.',
  accommodate: 'verb|To provide lodging or adjust smoothly to meet someone’s needs.|The hall can accommodate four hundred guests.',
  acolyte: 'noun|A devoted follower, assistant, or attendant.|Young acolytes carefully observed the master’s technique.',
  acquiescent: 'adjective|Ready to accept something without protest; overly submissive.|An acquiescent board rarely questions executive spending.',
  acquit: 'verb|To declare someone not guilty of a criminal charge.|Jurors voted unanimously to acquit the accused.',
  acronym: 'noun|A pronounceable word formed from the initial letters of other words.|NATO is a widely recognized acronym.',
  activity: 'noun|The condition in which things are happening or being done.|Economic activity picked up after the harvest.',
  admiration: 'noun|Warm respect and approval for someone’s talent or character.|Her composure earned universal admiration.',
  agitation: 'noun|A state of nervous excitement, anxiety, or public protest.|Labor agitation slowed port operations.',
  alertness: 'noun|The quality of being watchful, quick to notice, and attentive.|Driver alertness reduces nighttime collisions.',
  altruist: 'noun|A person who selflessly cares for the welfare of others.|An altruist gives credit away and shares burdens.',
  amble: 'verb|To walk at a slow, relaxed, unhurried pace.|Visitors ambled along the shaded river path.',
  amphibious: 'adjective|Able to live or operate both on land and in water.|Frogs and salamanders are amphibious.',
  anachronistic: 'adjective|Belonging to a period other than the one being portrayed.|A wristwatch in an ancient drama looks anachronistic.',
  anagram: 'noun|A word or phrase formed by rearranging the letters of another.|"Silent" is an anagram of "listen."',
  anarchist: 'noun|A person who advocates abolishing all formal government authority.|The pamphlet was traced to a nineteenth-century anarchist.',
  anesthetic: 'noun|A substance that induces insensitivity to pain.|The dentist applied a local anesthetic.',
  anger: 'noun|A strong feeling of displeasure, hostility, or annoyance.|He checked his anger before replying.',
  anthem: 'noun|A rousing official song symbolizing a nation or institution.|Spectators stood for the national anthem.',
  anthology: 'noun|A published collection of poems, essays, or short stories.|The anthology gathers classic Bengali short fiction.',
  antidote: 'noun|A medicine taken to counteract a poison or remedy a bad influence.|Transparency is the best antidote to rumor.',
  antisocial: 'adjective|Contrary to laws and customs of society, or avoiding company.|Defacing public monuments is antisocial behavior.',
  apathetic: 'adjective|Showing little or no interest, enthusiasm, or concern.|Voters stayed apathetic after repeated delays.',
  appetite: 'noun|A natural desire to satisfy hunger or an eager craving.|Markets showed healthy appetite for green bonds.',
  archive: 'noun|A collection of historical documents or public records.|Tax ledgers from 1950 survive in the city archive.',
  argument: 'noun|A structured exchange of diverging reasons or a heated quarrel.|Her legal argument rested on clear precedent.',
  arrogance: 'noun|An offensive display of superiority or self-importance.|Quiet competence outlasts loud arrogance.',
  articulation: 'noun|Clear, distinct pronunciation or expression of an idea.|Precise articulation helps every debater.',
  artisan: 'noun|A skilled craftsperson who makes items by hand.|Local artisans weave fine muslin scarves.',
  assertive: 'adjective|Confident and direct without being aggressive.|Stay polite yet assertive during negotiations.',
  attest: 'verb|To provide clear proof or bear formal witness to truth.|Signed receipts attest to the transfer.',
  authentic: 'adjective|Genuine, original, and not counterfeit.|Experts verified the painting’s authentic signature.',
  authority: 'noun|The legal power to enforce rules, or recognized expertise.|Central banks hold authority over reserve ratios.',
  autocracy: 'noun|A system of government by one ruler with absolute power.|Checks and balances prevent drift toward autocracy.',
  biography: 'noun|A detailed written account of someone’s life by another person.|Her biography traces forty years of diplomacy.',
  blame: 'noun|Responsibility assigned for a fault or wrong.|Both sides shared blame for the impasse.',
  blameless: 'adjective|Innocent of wrongdoing; free from fault.|Even rivals conceded his blameless conduct.',
  boastful: 'adjective|Showing excessive pride and bragging about achievements.|Modest winners avoid boastful speeches.',
  bold: 'adjective|Showing willingness to take risks; courageous and vivid.|The budget introduced bold tax reforms.',
  brief: 'adjective|Lasting a short time or expressed in very few words.|Keep opening remarks brief and factual.',
  brilliance: 'noun|Intense brightness of light or exceptional intelligence.|The symphony showcased the violinist’s brilliance.',
  brittle: 'adjective|Hard but liable to break or shatter easily.|Cold weather turns old plastic brittle.',
  buoyant: 'adjective|Able to float easily, or cheerful and optimistic.|Buoyant consumer confidence lifted retail sales.',
  bureaucracy: 'noun|A system of administration staffed by non-elected officials and complex procedures.|Cutting red tape streamlined the local bureaucracy.',
  calendar: 'noun|A chart or system showing days, weeks, and months of a year.|Mark mock exam dates on your calendar.',
  calligraphy: 'noun|Decorative, artistic handwriting or lettering.|Mughal manuscripts showcase exquisite calligraphy.',
  calm: 'adjective|Free from agitation, turbulence, or strong emotion.|Remain calm when reading dense passages.',
  canonical: 'adjective|Accepted as authentic, authoritative, or standard.|Chaucer occupies a canonical place in English verse.',
  care: 'noun|Serious attention, caution, or protection.|Handle archival parchment with extreme care.',
  careful: 'adjective|Making sure to avoid potential danger, error, or harm.|Careful proofreading caught every typo.',
  careless: 'adjective|Not giving sufficient attention or thought; negligent.|Careless arithmetic cost avoidable marks.',
  casual: 'adjective|Relaxed, unconcerned, or happening by chance.|Even a casual reader can spot the irony.',
  categorical: 'adjective|Unambiguously explicit and absolute, without conditions.|The minister issued a categorical denial.',
  catholic: 'adjective|All-embracing, broad-minded, and diverse in tastes or sympathies.|Her library reflects catholic literary tastes.',
  caution: 'noun|Care taken to avoid danger or mistakes.|Auditors urged caution before expanding credit.',
  certainty: 'noun|Firm conviction that something is undeniably true.|Forecasts rarely offer absolute certainty.',
  chaotic: 'adjective|In a state of complete confusion and disorder.|Sudden flooding left transit chaotic.',
  charitable: 'adjective|Generous in giving to those in need, or lenient in judging.|Make a charitable allowance for honest errors.',
  charity: 'noun|Voluntary giving of help or money to those in need.|The clinic survives largely on private charity.',
  chatter: 'noun|Rapid, trivial talk or rattling noise.|Idle chatter distracted candidates outside.',
  cherish: 'verb|To protect, care for, and hold dear affectionately.|Citizens cherish hard-won civil liberties.',
  chronology: 'noun|The arrangement of events in the exact order of their occurrence.|Verify the chronology before citing precedents.',
  circumlocution: 'noun|The use of unnecessarily many roundabout words instead of speaking directly.|Plain prose cuts through bureaucratic circumlocution.',
  claim: 'noun|An assertion that something is true, or a formal demand for right/property.|Evidence failed to back up the claim.',
  clarity: 'noun|The quality of being coherent, transparent, and easy to understand.|Clarity outweighs ornament in legal drafting.',
  clear: 'adjective|Easy to perceive, transparent, or free from doubt.|Give clear instructions to every examiner.',
  coast: 'noun|The part of land adjoining or near the sea.|Cyclone shelters line the southern coast.',
  command: 'noun|An authoritative order, or mastery over a subject.|She has a formidable command of syntax.',
  committee: 'noun|A group appointed for a specific task or oversight role.|The oversight committee meets every Tuesday.',
  commonplace: 'adjective|Ordinary, unremarkable, and not unusual.|Digital banking has become commonplace.',
  company: 'noun|Companionship, or a commercial business organization.|Good company shortens a long journey.',
  compassionate: 'adjective|Feeling or showing sympathy and concern for others.|Compassionate judges weigh human context carefully.',
  compliance: 'noun|The state of meeting rules, standards, or requests.|Strict compliance prevents regulatory fines.',
  composure: 'noun|Calmness and self-control, especially under stress.|He answered sharp questions with rare composure.',
  comprehension: 'noun|The ability to understand written or spoken ideas completely.|Timed passages test reading comprehension.',
  confide: 'verb|To tell someone a secret or private matter in trust.|She confided her career plans to her mentor.',
  conformist: 'noun|A person who uncritically follows accepted behavior and customs.|Rigid conformists seldom challenge stale routines.',
  conformity: 'noun|Compliance with established standards, rules, or conventions.|Uniformity should not stifle creative thinking.',
  consistency: 'noun|Steadfast adherence to the same principles or quality over time.|Consistency beats cramming in language learning.',
  contemporaneous: 'adjective|Existing or occurring in the exact same period of time.|Letters contemporaneous with the treaty confirm the date.',
  contradict: 'verb|To assert the opposite of a statement or conflict with it.|New lab logs contradict the early report.',
  contradictory: 'adjective|Containing elements that oppose or negate one another.|Two witnesses gave contradictory timelines.',
  convention: 'noun|An accepted custom, practice, or formal assembly of delegates.|Shaking hands remains a polite convention.',
  conversation: 'noun|An informal spoken exchange of ideas between two or more people.|Polite conversation builds rapport quickly.',
  conviction: 'noun|A firmly held belief, or a formal finding of guilt in court.|She spoke with quiet moral conviction.',
  courage: 'noun|The ability to face danger, fear, or difficulty bravely.|Speaking truth to power demands courage.',
  courageous: 'adjective|Not deterred by danger or pain; brave.|Whistleblowers took a courageous stand.',
  court: 'verb|To seek to win favor/support, or risk an unwanted result.|Aggressive rhetoric risked courting backlash.',
  craft: 'noun|An activity involving skill in making things, or cleverness.|Journalism is both a discipline and a craft.',
  crisis: 'noun|A time of intense difficulty, danger, or decisive turning point.|Reserve buffers stabilize banks during a crisis.',
  criticism: 'noun|The expression of disapproval, or reasoned literary/art evaluation.|Constructive criticism sharpens every draft.',
  crowds: 'noun|Large numbers of people gathered closely together.|Huge crowds filled the book fair.',
  cruel: 'adjective|Willfully causing pain or suffering to others.|Cruel mockery undermines team morale.',
  cryptic: 'adjective|Having a meaning that is mysterious, obscure, or coded.|The spy left a cryptic note on the desk.',
  cuisine: 'noun|A characteristic style or method of cooking.|Sylheti cuisine features citrus-infused curries.',
  culture: 'noun|The arts, beliefs, customs, and institutions of a society.|Shared reading sustains civic culture.',
  curator: 'noun|A keeper or custodian in charge of a museum or collection.|The museum curator cataloged two hundred coins.',
  curmudgeon: 'noun|A bad-tempered, stubbornly grumpy person.|Beneath his crust, the old curmudgeon was kind.',
  custodian: 'noun|A person who has responsibility for protecting or caring for property.|A librarian acts as custodian of knowledge.',
  dampen: 'verb|To make slightly wet, or reduce enthusiasm and force.|Higher interest rates may dampen borrowing.',
  daring: 'adjective|Adventurous and audaciously bold.|Her daring rescue saved the expedition.',
  darkness: 'noun|The partial or total absence of light, or ignorance.|Streetlamps pushed back the winter darkness.',
  dart: 'verb|To move or run suddenly and rapidly.|Swallows darted across the courtyard.',
  dauntless: 'adjective|Showing fearlessness and determination; impossible to intimidate.|Dauntless explorers crossed the frozen pass.',
  deceit: 'noun|The practice of concealing truth to mislead others.|Fraud collapses once deceit is exposed.',
  deception: 'noun|The act of causing someone to accept falsehood as truth.|Careful verification exposes financial deception.',
  deceptive: 'adjective|Giving a misleading appearance or false impression.|Gentle currents near reefs can be deceptive.',
  deferential: 'adjective|Showing polite submission and deep respect.|Deferential silence greeted the chief justice.',
  definite: 'adjective|Clearly stated, fixed, and free from ambiguity.|Give a definite answer by noon.',
  definitely: 'adverb|Without doubt; certainly.|Consistent review definitely improves recall.',
  democracy: 'noun|A system of government by the whole population, typically through elected representatives.|An informed press strengthens democracy.',
  depart: 'verb|To leave a place or deviate from an established course.|Rarely did the essay depart from its thesis.',
  desecrate: 'verb|To treat a sacred place or cherished symbol with violent disrespect.|Vandals tried to desecrate the war memorial.',
  destructive: 'adjective|Causing great and irreparable harm or damage.|Unchecked rumors are socially destructive.',
  detail: 'noun|An individual fact, small feature, or minor item.|Every footnote checked out down to the last detail.',
  devotion: 'noun|Profound love, loyalty, or dedication to a person or cause.|Her lifelong devotion to literacy inspired thousands.',
  diagnosis: 'noun|The identification of the nature of an illness or problem by examination.|Early diagnosis speeds recovery dramatically.',
  dialogue: 'noun|A conversation between two or more characters or parties.|Open dialogue resolved the labor dispute.',
  diction: 'noun|The choice and use of words and phrases in speech or writing.|Formal essays require precise, restrained diction.',
  difficulty: 'noun|The state of being hard to accomplish or understand.|He solved the puzzle without difficulty.',
  digress: 'verb|To leave the main subject temporarily in speech or writing.|Please stay focused and do not digress.',
  dilettante: 'noun|A person who dabbles in an art or subject casually without serious knowledge.|Critics dismissed him as a shallow dilettante.',
  diligence: 'noun|Careful, persistent work and steady effort.|Quiet diligence wins competitive exams.',
  diminish: 'verb|To make or become smaller, weaker, or less significant.|Distance could not diminish their friendship.',
  discernment: 'noun|The ability to judge well and perceive subtle distinctions.|Selecting true synonyms calls for discernment.',
  discipline: 'noun|Controlled behavior trained to obey rules, or a branch of study.|Daily discipline beats sporadic intensity.',
  discord: 'noun|Disagreement or harsh lack of harmony between people or notes.|Petty ego clashes sowed discord.',
  discrepant: 'adjective|Not matching or consistent with another fact or account.|Investigators questioned the discrepant timestamps.',
  discursive: 'adjective|Digressing from subject to subject rather than staying concise.|Discursive footnotes obscured his main point.',
  dissolute: 'adjective|Lax in morals; indulging excessively in sensual pleasures.|Reckless habits led to a dissolute youth.',
  doctrinaire: 'adjective|Seeking to impose rigid doctrine without regard to practical reality.|A doctrinaire approach ignored local needs.',
  dogma: 'noun|A principle or set of beliefs laid down as incontrovertibly true.|Science tests hypotheses rather than worshipping dogma.',
  dogmatist: 'noun|A person who asserts opinions in an arrogant, unquestioning manner.|A rigid dogmatist rejects contrary evidence.',
  dotage: 'noun|The period of life when old age causes decline in mental alertness.|In his dotage, he forgot recent names.',
  doubtful: 'adjective|Feeling uncertain or unlikely to happen.|Without rain, a full harvest looks doubtful.',
  durable: 'adjective|Able to withstand wear, pressure, or damage over long use.|Stitched bindings make dictionaries more durable.',
  dutiful: 'adjective|Conscientiously or obediently fulfilling one’s duty.|Dutiful clerks archived every receipt.',
  eagerness: 'noun|Enthusiasm to do or have something.|Her eagerness to learn stood out immediately.',
  ease: 'noun|Absence of difficulty or effort; relaxed comfort.|Practice turns hard grammar into ease.',
  effort: 'noun|A vigorous or determined attempt.|Steady effort always compounds.',
  effortless: 'adjective|Requiring no visible strain or difficulty.|Mastery made the translation look effortless.',
  effusive: 'adjective|Expressing feelings of gratitude or approval in an unrestrained, heartfelt way.|Fans greeted the champion with effusive praise.',
  elegance: 'noun|Graceful simplicity and stylish precision.|Mathematical proofs are prized for their elegance.',
  elixir: 'noun|A magical or medicinal potion believed to cure ills or prolong life.|Exercise comes closest to a real elixir of health.',
  eloquent: 'adjective|Fluent, persuasive, and vividly expressive in speaking or writing.|An eloquent plea swayed undecided voters.',
  embarrass: 'verb|To cause someone to feel awkward, self-conscious, or ashamed.|A public misstatement embarrassed the spokesperson.',
  embezzle: 'verb|To steal or misappropriate money placed in one’s trust.|Auditors caught a cashier trying to embezzle funds.',
  encouragement: 'noun|The action of giving someone support, confidence, or hope.|Timely encouragement sustains weary learners.',
  ending: 'noun|The final part of a story, event, or period.|Readers praised the novel’s restrained ending.',
  energy: 'noun|The strength and vitality required for sustained activity.|Morning study suits high mental energy.',
  entrepreneur: 'noun|A person who organizes and operates a business, taking financial risk.|Young entrepreneurs launched rural logistics firms.',
  enunciate: 'verb|To pronounce words clearly and distinctly.|Actors train to enunciate every consonant.',
  epicure: 'noun|A person who takes refined pleasure in fine food and drink.|The epicure sampled artisanal cheeses.',
  epigram: 'noun|A pithy, witty, or paradoxical remark or short poem.|Oscar Wilde excelled at memorable epigrams.',
  epigraphy: 'noun|The study and interpretation of ancient inscriptions carved on stone or metal.|Epigraphy unlocked forgotten royal decrees.',
  epilogue: 'noun|A concluding section at the end of a book or play.|The epilogue reveals what happened ten years later.',
  epistle: 'noun|A formal or literary letter.|St. Paul’s writings include famous epistles.',
  ersatz: 'adjective|Made or used as a substitute, typically inferior to the original.|Ersatz leather cracked within months.',
  esteem: 'noun|High respect and admiration.|Colleagues held the retiring judge in deep esteem.',
  ethics: 'noun|Moral principles governing a person’s conduct or profession.|Medical ethics forbid breaching patient confidentiality.',
  eulogize: 'verb|To praise someone or something highly, especially after death.|Speakers eulogized the late educator.',
  evidence: 'noun|Available facts or information indicating whether a belief is true.|Physical evidence settled the timeline.',
  exactness: 'noun|The quality of being precise and accurate in every detail.|Watchmakers work with extreme exactness.',
  exaggerate: 'verb|To represent something as larger, better, or worse than it truly is.|Do not exaggerate minor fluctuations.',
  exaggeration: 'noun|A statement that magnifies truth beyond reasonable bounds.|Calling the delay a catastrophe is an exaggeration.',
  exhaustive: 'adjective|Examining or including all elements; completely thorough.|An exhaustive audit checked every ledger.',
  exhilarate: 'verb|To make someone feel very happy, animated, or elated.|Cool mountain air exhilarated the hikers.',
  extinct: 'adjective|No longer in existence; having died out completely.|The passenger pigeon became extinct in 1914.',
  extravagance: 'noun|Lack of restraint in spending money or using resources.|Wartime austerity curbed royal extravagance.',
  extrovert: 'noun|An outgoing, socially expressive person energized by others.|An extrovert thrives at lively conferences.',
  fabricate: 'verb|To invent false information or manufacture parts.|Witnesses must never fabricate details.',
  fact: 'noun|A thing known or proved to be true.|Separate verified fact from speculation.',
  faithful: 'adjective|Loyal, steadfast, and accurate to an original.|A faithful translation preserves tone and sense.',
  fall: 'verb|To drop downward, decline, or occur.|Temperatures fall sharply after sunset.',
  fallible: 'adjective|Capable of making mistakes or being erroneous.|Every human witness remains fallible.',
  familiarity: 'noun|Close acquaintance with or knowledge of something.|Familiarity with roots speeds vocabulary growth.',
  fear: 'noun|An unpleasant emotion caused by the threat of danger or failure.|Preparation dissolves exam fear.',
  fearless: 'adjective|Lacking fear; bold and intrepid.|Fearless reporters uncovered the scandal.',
  fever: 'noun|Abnormally high body temperature or intense excitement.|Gold fever drew thousands westward.',
  firm: 'adjective|Resolute, solid, and not yielding easily.|Hold a firm schedule during final prep.',
  flagrant: 'adjective|Conspicuously or outrageously offensive or wrong.|Plagiarism is a flagrant breach of honor.',
  flattery: 'noun|Excessive and often insincere praise used to gain favor.|Leaders must look past courtly flattery.',
  fleeting: 'adjective|Lasting for only a very short time; transitory.|Autumn twilight offers fleeting colors.',
  flexible: 'adjective|Capable of bending easily or adapting to new conditions.|Keep a flexible study routine.',
  fluorescent: 'adjective|Vividly bright or emitting light after absorbing radiation.|Fluorescent vests improve highway safety.',
  forthright: 'adjective|Direct, outspoken, and candid without evasion.|Voters welcomed her forthright answers.',
  fortified: 'adjective|Strengthened defensively or enriched with nutrients.|Fortified levees held back the river.',
  fortify: 'verb|To strengthen physically, mentally, or structurally.|Vitamins and iron fortify staple flour.',
  fortune: 'noun|Chance, luck, or a large amount of wealth.|His fortune grew through prudent shipping.',
  fragrant: 'adjective|Having a pleasant, sweet smell.|Night-blooming jasmine turns the garden fragrant.',
  frankness: 'noun|Open, honest, and direct communication.|Thank you for your candor and frankness.',
  fratricide: 'noun|The killing of one’s own brother or sister.|Civil strife tore families apart in tragic fratricide.',
  friendship: 'noun|A relationship of mutual trust and affection.|Shared trials forged a lasting friendship.',
  frivolous: 'adjective|Lacking any serious purpose or value; trivial.|Judges swiftly dismissed the frivolous lawsuit.',
  future: 'noun|The period of time still to come.|Long-term savings safeguard the future.',
  galvanize: 'verb|To shock or excite someone into taking sudden action.|The coach’s speech galvanized the team.',
  galvanized: 'adjective|Spurred into energetic action, or zinc-coated against rust.|Galvanized citizens organized neighborhood relief.',
  generosity: 'noun|Willingness to give freely without expecting return.|Private generosity funded the clinic.',
  glide: 'verb|To move smoothly, quietly, and effortlessly.|Swans glided across the misty lake.',
  global: 'adjective|Relating to the whole world; worldwide.|Supply chains depend on global shipping lanes.',
  glossary: 'noun|An alphabetical list of specialized terms with definitions at the end of a text.|Check the glossary for technical terms.',
  government: 'noun|The governing body of a nation, state, or community.|Local government maintains rural roads.',
  grammar: 'noun|The whole system and structure of a language’s syntax and morphology.|Clean grammar prevents ambiguity.',
  gratitude: 'noun|The quality of being thankful and appreciative.|Students sent letters of gratitude.',
  greedy: 'adjective|Having an excessive desire for wealth, food, or power.|Greedy speculators inflated grain prices.',
  guarantee: 'noun|A formal promise or assurance that conditions will be met.|The policy carries a written guarantee.',
  guarded: 'adjective|Cautious and reluctant to share feelings or commit fully.|His guarded reply revealed little.',
  guilt: 'noun|The fact of having committed a specified offense or feeling remorse.|Forensic records established guilt.',
  gush: 'verb|To flow out rapidly in a strong stream or speak overly enthusiastically.|Water gushed from the cracked main.',
  handwriting: 'noun|A person’s particular style of writing with a pen or pencil.|Legible handwriting helps in written exams.',
  hardworking: 'adjective|Tending to work with energy, commitment, and diligence.|Hardworking candidates master fundamentals early.',
  hazardous: 'adjective|Risky and dangerous to health or safety.|Wear masks around hazardous solvents.',
  healthy: 'adjective|In good physical/mental condition or indicating strong performance.|Healthy exports narrowed the trade gap.',
  hedonist: 'noun|A person who believes pleasure is the highest good in life.|A carefree hedonist chases immediate delight.',
  heinous: 'adjective|Utterly odious, wicked, and shockingly evil.|The court condemned the heinous crime.',
  hemorrhage: 'noun|A profuse escape of blood from a ruptured vessel, or rapid loss of funds/talent.|Cost cuts stopped the financial hemorrhage.',
  heretic: 'noun|A person holding beliefs contrary to orthodox religious or official doctrine.|Medieval courts persecuted any suspected heretic.',
  heritage: 'noun|Valued traditions, monuments, and culture inherited from past generations.|Historic mosques are precious national heritage.',
  hermit: 'noun|A person living in solitude away from society.|The scholar lived like a hermit among books.',
  hesitation: 'noun|The action of pausing before saying or doing something due to uncertainty.|He accepted the challenge without hesitation.',
  hierarchy: 'noun|A system ranking people or groups one above another by status or authority.|Orders flow down the command hierarchy.',
  hoard: 'verb|To accumulate and hide away a large supply of money or goods.|Panic buying leads people to hoard grain.',
  homicide: 'noun|The unlawful killing of one human being by another.|Detectives investigated the late-night homicide.',
  homonym: 'noun|Each of two words having the same spelling or sound but different meanings.|"Bank" (river) and "bank" (money) are homonyms.',
  homophone: 'noun|Each of two words having the same pronunciation but different spellings/meanings.|"Bear" and "bare" are homophones.',
  honesty: 'noun|Truthfulness, sincerity, and refusal to cheat.|Academic honesty is non-negotiable.',
  hopeful: 'adjective|Feeling or inspiring optimism about a future event.|Early rain left farmers hopeful.',
  hover: 'verb|To remain poised in the air or linger uncertainly near a place.|A helicopter hovered above the flood.',
  hubris: 'noun|Excessive pride or overconfidence leading to downfall.|Overreaching hubris blinded the conqueror.',
  humble: 'adjective|Modest, unpretentious, and free from arrogance.|Even famous mentors stayed humble.',
  humor: 'noun|The quality of being amusing or comic, or mood/temperament.|Dry humor lightened a tense debate.',
  idealistic: 'adjective|Unrealistically aiming for perfection or guided by noble ideals.|Her idealistic blueprint inspired younger staff.',
  idle: 'adjective|Avoiding work, lazy, or not currently in use.|Do not leave spare funds idle.',
  illegible: 'adjective|Not clear enough to be read.|Smudged ink made the signature illegible.',
  illness: 'noun|A disease or period of poor health affecting mind or body.|A brief illness kept him home.',
  immunity: 'noun|Resistance to infection, or legal exemption from prosecution/obligation.|Diplomats hold limited legal immunity.',
  incoherent: 'adjective|Expressed in an unclear, confusing, or disjointed way.|Exhaustion made his explanation incoherent.',
  incorrigible: 'adjective|Unable to be corrected, improved, or reformed.|Even fines failed to cure the incorrigible gambler.',
  incriminate: 'verb|To make someone appear guilty of a crime or wrongdoing.|Leaked emails seemed to incriminate the clerk.',
  independent: 'adjective|Free from outside control and self-reliant.|An independent audit verified the figures.',
  indictment: 'noun|A formal accusation charging someone with a serious crime.|The grand jury returned a five-count indictment.',
  indigenous: 'adjective|Originating or occurring naturally in a particular region.|Royal Bengal tigers are indigenous to the Sundarbans.',
  indisputable: 'adjective|Unable to be challenged or denied; unquestionably true.|Timestamped logs provided indisputable proof.',
  indulge: 'verb|To allow oneself to enjoy a pleasure or satisfy a wish.|Occasionally indulge in light fiction after drills.',
  industrious: 'adjective|Diligent, persistent, and hardworking.|An industrious student revises weak words twice.',
  inflame: 'verb|To provoke intense anger, conflict, or bodily swelling.|Rumors threatened to inflame tensions.',
  inflexible: 'adjective|Unwilling to change or compromise; rigid.|An inflexible schedule breaks under surprises.',
  innocent: 'adjective|Not guilty of a crime or offense, or naive.|Presumed innocent until proven guilty.',
  invigorate: 'verb|To give new strength, freshness, and energy to.|A brisk morning walk invigorates the mind.',
  invigorated: 'adjective|Refreshed and filled with renewed energy.|Auditors returned invigorated after lunch.',
  irrefutable: 'adjective|Impossible to deny or disprove.|DNA evidence proved irrefutable.',
  irreverent: 'adjective|Showing lack of due respect for serious or sacred subjects.|Critics enjoyed his witty, irreverent satire.',
  isolated: 'adjective|Far away from other places or people; solitary.|Floods cut off several isolated villages.',
  itinerant: 'adjective|Traveling from place to place, especially for work.|Itinerant judges rode rural circuits.',
  jejune: 'adjective|Naive, simplistic, and dull or lacking intellectual substance.|Reviewers panned the play’s jejune dialogue.',
  laconicism: 'noun|The use of very few words; terse conciseness.|Military dispatches prize laconicism.',
  lampoon: 'verb|To publicly criticize someone using sharp ridicule or satire.|Cartoons mercilessly lampooned the pompous mayor.',
  laudable: 'adjective|Deserving praise and commendation.|Expanding rural clinics is a laudable effort.',
  laudatory: 'adjective|Expressing strong praise and admiration.|The review offered a laudatory tribute.',
  law: 'noun|A system of binding rules enforced by a community or state.|Equal protection stands at the heart of law.',
  lazy: 'adjective|Unwilling to work or exert effort.|Lazy shortcuts leave gaps in fundamentals.',
  learning: 'noun|Knowledge acquired through study, instruction, or experience.|Lifelong learning keeps skills sharp.',
  lessen: 'verb|To make or become smaller, weaker, or less severe.|Tree belts lessen coastal storm damage.',
  liaison: 'noun|Communication or a person who coordinates cooperation between groups.|She served as liaison between ministries.',
  lieutenant: 'noun|A deputy or commissioned military officer below captain.|The general trusted his senior lieutenant.',
  light: 'noun|Natural brightness making sight possible, or insight.|New archives shed light on the treaty.',
  longevity: 'noun|Long life or lasting durability of an institution.|Clean water dramatically boosted longevity.',
  loyalty: 'noun|Strong feeling of faithful support or allegiance.|Integrity ranks above blind loyalty.',
  luxury: 'noun|Great comfort and extravagance, especially at high cost.|Silence felt like a luxury downtown.',
  maintenance: 'noun|The process of keeping equipment or buildings in good condition.|Regular maintenance prevents costly breakdowns.',
  malady: 'noun|A disease, ailment, or deep-seated social problem.|Corruption proved a stubborn civic malady.',
  malapropism: 'noun|The humorous misuse of a word by confusion with a similar-sounding one.|Saying "electrical votes" instead of "electoral votes" is a malapropism.',
  malice: 'noun|The deliberate intention to do evil or cause harm.|She acted out of duty, not malice.',
  maneuver: 'noun|A skillful or carefully planned movement or tactical trick.|Fleet commanders practiced night maneuvers.',
  manifesto: 'noun|A public declaration of policy and aims, especially by a party or group.|The party published its economic manifesto.',
  martinet: 'noun|A strict disciplinarian who demands rigid obedience to rules.|The drill sergeant was an unbending martinet.',
  mastery: 'noun|Comprehensive knowledge or complete skill in a subject.|Practice turns familiarity into mastery.',
  meditate: 'verb|To focus one’s mind calmly in deep thought or contemplation.|Spend five quiet minutes to meditate before exams.',
  meek: 'adjective|Quiet, gentle, and easily imposed upon; submissive.|Mistaking meek manners for weakness is foolish.',
  meekness: 'noun|Gentle patience and quiet humility.|His quiet meekness masked steely resolve.',
  memory: 'noun|The faculty by which the mind stores and recalls information.|Spaced repetition strengthens long-term memory.',
  mercy: 'noun|Compassion or forgiveness shown toward someone in one’s power.|Judges weighed justice alongside mercy.',
  methodical: 'adjective|Done according to a systematic, orderly procedure.|Methodical revision prevents last-minute panic.',
  mild: 'adjective|Gentle, moderate, and not severe or harsh.|Wait for mild weather before painting.',
  millennium: 'noun|A period of one thousand years.|Records span nearly a millennium.',
  mischievous: 'adjective|Causing playful trouble or mild harm.|A mischievous puppy hid the slippers.',
  miserly: 'adjective|Excessively reluctant to spend money; stingy.|The miserly landlord refused basic repairs.',
  modesty: 'noun|The quality of being unassuming about one’s abilities or achievements.|True scholars wear brilliance with modesty.',
  money: 'noun|A current medium of exchange in coins, banknotes, or deposits.|Budgeting allocates money wisely.',
  monologue: 'noun|A long speech delivered by one speaker alone.|Hamlet’s soliloquy is a famous monologue.',
  monotonous: 'adjective|Dull, tedious, and repetitious without variation.|Mix question categories to avoid monotonous drills.',
  monumental: 'adjective|Great in importance, scale, or lasting historical significance.|Compiling the dictionary was a monumental feat.',
  munificent: 'adjective|Larger or more generous than usual or necessary.|Her munificent endowment built three libraries.',
  music: 'noun|Vocal or instrumental sounds combined for harmony and beauty.|Soft instrumental music calmed the studio.',
  myopic: 'adjective|Nearsighted, or lacking foresight and broad perspective.|Cutting research to save pennies is myopic.',
  naive: 'adjective|Showing a lack of experience, wisdom, or judgment.|It is naive to ignore negative marking.',
  narrow: 'adjective|Of small width or limited in scope.|A narrow reading missed the metaphor.',
  necessary: 'adjective|Required to be done or essential.|Consistent practice is necessary for retention.',
  negligent: 'adjective|Failing to take proper care or attention over something.|Negligent maintenance caused the leak.',
  novice: 'noun|A person new to and inexperienced in a job or skill.|Even a novice can navigate the grouped deck.',
  nuanced: 'adjective|Characterized by subtle shades of meaning or expression.|Good exams test nuanced vocabulary differences.',
  obstinate: 'adjective|Stubbornly refusing to change one’s opinion or chosen course.|Obstinate denial delayed settlement.',
  occasionally: 'adverb|At infrequent or irregular intervals; now and then.|Review mastered words occasionally to keep them fresh.',
  occurrence: 'noun|An incident, event, or the fact of something happening.|Frost is a rare occurrence in April.',
  offense: 'noun|A breach of law or rule, or feeling of hurt/resentment.|No offense was intended by the critique.',
  oligarchy: 'noun|A small group of people having control of a country or institution.|Power shifted from monarchy to an oligarchy.',
  omnipresent: 'adjective|Present everywhere at the same time.|Smartphones have become virtually omnipresent.',
  onomatopoeia: 'noun|The formation of a word imitating the sound associated with it.|"Buzz," "hiss," and "clang" are examples of onomatopoeia.',
  openness: 'noun|Lack of secrecy or receptiveness to new ideas.|Audit openness builds investor trust.',
  optimistic: 'adjective|Hopeful and confident about the future.|Holders stayed optimistic about recovery.',
  oration: 'noun|A formal speech, especially one given on a ceremonial occasion.|Lincoln’s Gettysburg Address is a classic oration.',
  organization: 'noun|An organized group of people, or the quality of being structured.|Clear organization elevates every essay.',
  originality: 'noun|The ability to think independently and create fresh ideas.|Judges rewarded the essay’s originality.',
  orthography: 'noun|The conventional spelling system of a language.|English orthography reflects centuries of borrowing.',
  pain: 'noun|Physical suffering or emotional distress.|Short-term discipline spares long-term pain.',
  palindrome: 'noun|A word, phrase, or number reading the same backward and forward.|"Level" and "radar" are palindromes.',
  panic: 'noun|Sudden uncontrollable fear or anxiety.|Steady pacing prevents exam-hall panic.',
  paradigm: 'noun|A typical example, model, or established framework.|Mobile banking reshaped the payment paradigm.',
  pardon: 'noun|The action of forgiving or legally remitting punishment.|The governor signed a formal pardon.',
  parody: 'noun|An exaggerated imitation of a writer or genre for comic effect.|The sketch was a sharp parody of pompous ads.',
  parties: 'noun|People or sides taking part in a contract, lawsuit, or gathering.|Both parties signed the revised agreement.',
  passion: 'noun|Strong, barely controllable emotion or deep enthusiasm.|Teach with clarity and quiet passion.',
  patricide: 'noun|The killing of one’s own father.|Tragic myths often revolve around patricide.',
  peaceful: 'adjective|Free from disturbance; tranquil and nonviolent.|Early mornings offer peaceful focus.',
  pedantry: 'noun|Excessive concern with minor rules and formal details.|Rigid pedantry obscures genuine meaning.',
  penalty: 'noun|A punishment imposed for breaking a rule or contract.|Mind the −0.25 penalty on wrong answers.',
  penurious: 'adjective|Extremely poor, or excessively stingy and parsimonious.|A penurious grant left labs under-equipped.',
  permanent: 'adjective|Lasting or intended to last indefinitely without change.|Local storage keeps study logs permanent.',
  persistence: 'noun|Firm continuance in a course of action despite difficulty.|Persistence conquers difficult word groups.',
  personnel: 'noun|People employed in an organization or engaged in an organized task.|All field personnel received safety briefings.',
  pessimist: 'noun|A person who tends to expect the worst possible outcome.|A pessimist spots every risk before any opportunity.',
  pessimistic: 'adjective|Expecting unfavorable or gloomy outcomes.|Pessimistic forecasts slowed capital spending.',
  pharaoh: 'noun|A ruler in ancient Egypt.|Tombs of the pharaohs line the Nile valley.',
  philanthropist: 'noun|A person who promotes human welfare, especially by generous donations.|A local philanthropist endowed five scholarships.',
  philippic: 'noun|A bitter verbal attack or fiercely critical speech.|Demosthenes delivered fiery philippics.',
  philistine: 'noun|A person indifferent or hostile to culture and the arts.|True critics refused to bow to philistine tastes.',
  pithy: 'adjective|Concise and forcefully expressive.|Proverbs pack wisdom into pithy lines.',
  placable: 'adjective|Easily calmed, appeased, or pacified.|Fortunately, the irritated client proved placable.',
  placebo: 'noun|A harmless inactive pill or treatment given for psychological effect or control testing.|Half the trial group received a placebo.',
  plausible: 'adjective|Seeming reasonable, believable, or probable.|She offered a plausible explanation for the gap.',
  play: 'noun|Activity engaged in for enjoyment, or a theatrical drama.|Word games turn revision into smart play.',
  poetry: 'noun|Literary work expressing feelings and ideas through rhythm and imagery.|Poetry sharpens sensitivity to nuance.',
  poison: 'noun|A substance capable of causing illness or death.|Secrecy acted like poison inside the firm.',
  polymath: 'noun|A person of wide-ranging learning across many subjects.|Leonardo da Vinci remains history’s classic polymath.',
  pompous: 'adjective|Affectedly grand, self-important, and solemn.|Readers disliked the speaker’s pompous tone.',
  postscript: 'noun|An additional remark added at the end of a letter after the signature (P.S.).|She added a helpful postscript below.',
  potable: 'adjective|Safe and clean enough to drink.|Boiling makes questionable stream water potable.',
  poverty: 'noun|The state of being extremely poor.|Rural literacy lifts families out of poverty.',
  practical: 'adjective|Focused on actual use and effective action rather than pure theory.|Flashcards give practical recall training.',
  praise: 'noun|Expression of approval and admiration.|Earnest praise motivates steady learners.',
  praiseworthy: 'adjective|Deserving approval and admiration.|Her punctual submission was praiseworthy.',
  precision: 'noun|The quality of being exact and accurate.|Legal drafting demands verbal precision.',
  predictable: 'adjective|Able to be foreseen or anticipated.|Without variety, drills feel predictable.',
  prejudice: 'noun|Preconceived opinion not based on reason or actual evidence.|Fair trials require setting aside prejudice.',
  prejudiced: 'adjective|Having an unfair dislike or bias formed without facts.|Prejudiced verdicts corrode public trust.',
  prelude: 'noun|An introductory event or musical piece serving as preparation.|Brief frost was a prelude to the blizzard.',
  prescient: 'adjective|Having or showing foresight of future events before they occur.|Her prescient warning saved the reserve fund.',
  pride: 'noun|Dignified self-respect, or excessive arrogance.|Take quiet pride in steady progress.',
  privilege: 'noun|A special right or advantage granted only to a particular group.|Education should be a right, not a privilege.',
  prodigy: 'noun|A young person endowed with extraordinary talent or ability.|The chess prodigy beat two grandmasters.',
  prolix: 'adjective|Using too many words; tediously lengthy.|Edit prolix paragraphs down to crisp prose.',
  prolixity: 'noun|Tedious wordiness in speech or writing.|Strict word limits cured his prolixity.',
  prologue: 'noun|An introductory section of a literary or musical work.|A short prologue sets the historical scene.',
  promptness: 'noun|The quality of acting quickly and arriving on time.|Promptness signals professional reliability.',
  pronunciation: 'noun|The way in which a word is spoken.|Tap listen to verify US or UK pronunciation.',
  proof: 'noun|Evidence establishing truth or validity.|Auditors require documentary proof.',
  prophecy: 'noun|A prediction of what will happen in the future.|Time fulfilled the economist’s prophecy.',
  prophetic: 'adjective|Accurately predicting what will happen in the future.|His caution proved eerily prophetic.',
  prosperous: 'adjective|Successful and flourishing financially.|Prosperous trade ports drew artisans.',
  provincial: 'adjective|Relating to an outer province, or narrow-minded and unsophisticated.|Travel cured his provincial outlook.',
  punctual: 'adjective|Happening or doing something at the exact appointed time.|Be punctual on exam morning.',
  pusillanimous: 'adjective|Showing a lack of courage or determination; timid and cowardly.|Voters rejected such pusillanimous leadership.',
  quench: 'verb|To satisfy thirst, or extinguish fire/desire.|Cold water quickly quenched their thirst.',
  questionnaire: 'noun|A set of printed or digital questions used for a survey.|Keep every survey questionnaire brief.',
  quiet: 'adjective|Making little or no noise; calm and peaceful.|Choose a quiet corner for timed mocks.',
  rambling: 'adjective|Lengthy and confused or wandering without structure.|Trim rambling answers into two sharp points.',
  rare: 'adjective|Not occurring very often; scarce and valuable.|Rare manuscripts stay locked in climate vaults.',
  ratify: 'verb|To sign or give formal consent to make a treaty or agreement valid.|Both houses voted to ratify the accord.',
  reading: 'noun|The action or skill of interpreting written text.|Wide reading strengthens intuition.',
  realistic: 'adjective|Having a sensible and practical idea of what can be achieved.|Set a realistic daily word goal.',
  rebellion: 'noun|An act of violent or open resistance to established authority.|Tax hikes sparked widespread rebellion.',
  rebellious: 'adjective|Showing a desire to resist authority or convention.|Rebellious apprentices rejected rigid rules.',
  receive: 'verb|To be given, presented with, or accept something.|Note "i before e except after c" in receive.',
  reclusive: 'adjective|Avoiding the company of other people; solitary.|The reclusive novelist rarely grants interviews.',
  recommend: 'verb|To put forward someone or something as suitable or good.|Teachers recommend spaced repetition.',
  reconnaissance: 'noun|Preliminary military or field surveying to gather information.|Scouts carried out dawn reconnaissance.',
  rectitude: 'noun|Morally upright behavior and scrupulous righteousness.|Judges admired his unblemished rectitude.',
  reduce: 'verb|To make smaller or less in amount, degree, or size.|Eliminating distractors reduces guesswork.',
  redundancy: 'noun|Needless repetition of words, or state of having spare backup.|Avoid verbal redundancy in essays.',
  refutable: 'adjective|Capable of being proved false or erroneous.|His claim proved easily refutable.',
  regicide: 'noun|The action of killing a king, or one who kills a monarch.|English history records the trial of Charles I for regicide.',
  relief: 'noun|Reassurance and relaxation after stress, or aid given to those in need.|Flood relief reached remote islands.',
  relieve: 'verb|To ease pain, distress, or take over someone’s duty.|Rest helps relieve exam fatigue.',
  reluctance: 'noun|Unwillingness or hesitation to do something.|He signed the compromise with obvious reluctance.',
  reminiscence: 'noun|A story told about a past event remembered by the narrator.|Memoirs blend history with reminiscence.',
  remission: 'noun|Cancellation of a debt/penalty, or temporary recovery from disease.|Taxes saw partial remission after floods.',
  reserved: 'adjective|Slow to reveal emotion or opinions; restrained.|Quiet and reserved, she spoke only when ready.',
  restaurant: 'noun|A place where meals are prepared and served to customers.|Notice the "au" spelling in restaurant.',
  restrain: 'verb|To prevent someone from doing something; keep under control.|Calm rules restrain impulsive spending.',
  reverence: 'noun|Deep, respectful awe toward someone or something.|Scholars handled old folios with reverence.',
  rhythm: 'noun|A strong, regular repeated pattern of movement or sound.|Notice "rhythm" has no standard vowels except y.',
  ridicule: 'noun|Subjection of someone to contemptuous mockery.|Constructive debate avoids petty ridicule.',
  riot: 'noun|A violent public disturbance by a crowd.|Curfews quelled the night riot.',
  sacrilegious: 'adjective|Involving violation or misuse of what is regarded as sacred.|Note the "i" before "e" in sacrilegious.',
  sap: 'verb|To gradually weaken or destroy someone’s strength or vitality.|Chronic worry can sap concentration.',
  satire: 'noun|The use of humor, irony, or exaggeration to expose folly or vice.|Swift’s essays remain models of satire.',
  satirize: 'verb|To mock and criticize folly through satire.|Playwrights satirize pompous officials.',
  scarce: 'adjective|Insufficient for demand; hard to find.|Potable water turned scarce during drought.',
  scarcity: 'noun|The state of being scarce or in short supply.|Grain scarcity pushed up market prices.',
  scholar: 'noun|A specialist in a particular academic branch of study.|A dedicated scholar verifies every source.',
  scholarship: 'noun|Academic study at a high level, or financial aid for a student.|Merit scholarships reward top applicants.',
  scorn: 'noun|The feeling that someone or something is worthless or contemptible.|Honest toil deserves respect, not scorn.',
  secluded: 'adjective|Sheltered and screened from public view; quiet and private.|They studied in a secluded courtyard.',
  seclusion: 'noun|The state of being private and away from other people.|Months of quiet seclusion produced his finest book.',
  senescence: 'noun|The condition or process of biological deterioration with age.|Healthy habits slow visible senescence.',
  sensible: 'adjective|Chosen in accordance with wisdom or prudence; practical.|Pacing yourself is a sensible strategy.',
  sermon: 'noun|A talk on a religious or moral subject.|Keep advice practical rather than a sermon.',
  servility: 'noun|An excessive willingness to serve or please others submissively.|True respect never demands servility.',
  shadow: 'noun|A dark shape cast by blocking light, or faint trace.|Not a shadow of doubt remained.',
  short: 'adjective|Small in length, height, or duration.|Practice prompts stay short and exam-ready.',
  showiness: 'noun|Ostentatious display meant to impress others.|Plain style outlasts flashy showiness.',
  shrink: 'verb|To become or make smaller in size or value.|Wool garments shrink in hot water.',
  shy: 'adjective|Nervous or timid in the company of others.|A shy learner still excels in written drills.',
  signature: 'noun|A person’s name written in a distinctive way as authorization.|Verify the signature on every check.',
  silence: 'noun|Complete absence of sound.|Quiet silence aids deep memory encoding.',
  silent: 'adjective|Not making or accompanied by any sound.|Phones must stay silent during exams.',
  silhouette: 'noun|The dark shape and outline visible against a lighter background.|Note "sil-hou-ette" spelling.',
  sincere: 'adjective|Free from pretense or deceit; genuine.|Offer sincere feedback to teammates.',
  sincerity: 'noun|The quality of being honest and heartfelt.|Sincerity carries more weight than jargon.',
  skeptical: 'adjective|Not easily convinced; having doubts or reservations.|Stay skeptical of unverified rumors.',
  skill: 'noun|The ability to do something well through training.|Elimination is a valuable exam skill.',
  solecism: 'noun|A grammatical mistake or breach of good manners.|Saying "between you and I" is a common solecism.',
  solicit: 'verb|To ask for or try to obtain something formally from someone.|Charities solicit donations for flood shelters.',
  soliloquy: 'noun|An act of speaking one’s thoughts aloud when alone in a play.|Shakespeare’s plays feature famous soliloquies.',
  soothe: 'verb|To gently calm pain, anger, or anxiety.|Soft rain soothed the parched fields.',
  sound: 'adjective|In good condition, solid, and logically valid.|Build decisions on sound evidence.',
  space: 'noun|A continuous area available, or distance between objects.|Leave breathing space between study blocks.',
  spelling: 'noun|The process or activity of forming words correctly from letters.|Spelling traps often swap double letters.',
  spending: 'noun|Money paid out for goods or services.|Track monthly spending against budget.',
  spendthrift: 'noun|A person who spends money extravagantly and wastefully.|A spendthrift quickly drains an inheritance.',
  spice: 'noun|An aromatic vegetable substance used to flavor food.|Variety adds spice to daily revision.',
  spite: 'noun|A desire to hurt, annoy, or offend someone.|Never make choices out of spite.',
  sprint: 'verb|To run at full speed over a short distance.|Vocabulary prep is a marathon, not a sprint.',
  statesman: 'noun|A skilled, experienced, and respected political leader.|The elder statesman mediated the truce.',
  steadfast: 'adjective|Resolutely or dutifully firm and unwavering.|Stay steadfast despite one hard mock score.',
  stealthy: 'adjective|Behaving or done cautiously to avoid notice.|Stealthy audits caught missing inventory.',
  stenography: 'noun|The action or process of writing in shorthand.|Court reporters use stenography.',
  sterling: 'adjective|Of exceptional value, integrity, or quality.|Colleagues praised her sterling service.',
  stern: 'adjective|Serious, strict, and unrelenting in manner.|Inspectors issued a stern warning.',
  stinginess: 'noun|Unwillingness to spend or share money; meanness.|Stinginess harmed workplace morale.',
  stingy: 'adjective|Unwilling to give or spend; ungenerous.|Do not confuse "stingy" with "thrifty."',
  stormy: 'adjective|Characterized by strong winds/rain, or fierce arguments.|A stormy meeting ended in compromise.',
  strain: 'verb|To exert beyond safe limits or pull tightly.|Heavy borrowing strained municipal finances.',
  strength: 'noun|The quality of being physically or mentally strong.|Consistent recall builds verbal strength.',
  strengthen: 'verb|To make or become stronger.|Repeated exposure strengthens weak links.',
  stubborn: 'adjective|Doggedly determined not to change one’s attitude or position.|Stubborn habits take patience to revise.',
  support: 'verb|To bear the weight of, assist, or corroborate.|Facts support the researcher’s conclusion.',
  suppress: 'verb|To forcibly put an end to or restrain an impulse/fact.|Censors failed to suppress the pamphlet.',
  surveillance: 'noun|Close observation, especially of a suspected person or site.|Port cameras provide continuous surveillance.',
  survival: 'noun|The state or fact of continuing to live or exist.|Clean water is vital for survival.',
  suspend: 'verb|To temporarily stop from continuing or hang from above.|Courts suspended the disputed directive.',
  swerve: 'verb|To change direction abruptly.|The driver swerved to avoid debris.',
  sybarite: 'noun|A person devoted to luxury and sensual pleasure.|A pampered sybarite shuns Spartan quarters.',
  symptom: 'noun|A physical or mental sign indicating a condition or problem.|High turnover was a symptom of poor management.',
  synonym: 'noun|A word or phrase meaning nearly the same as another.|"Frugal" is a close synonym of "thrifty."',
  tautology: 'noun|Saying the same thing twice in different words needlessly.|"Free gift" and "past history" are tautologies.',
  technocrat: 'noun|An exponent of technical experts holding managerial/policy authority.|A seasoned technocrat drafted the grid plan.',
  tenable: 'adjective|Able to be maintained or defended against attack or objection.|Without receipts, that excuse is not tenable.',
  theocracy: 'noun|A system of government in which priests or religious authorities rule in God’s name.|Ancient scribes served within a theocracy.',
  thirst: 'noun|A feeling of needing water, or strong desire.|Curiosity fuels a lasting thirst for learning.',
  thoroughness: 'noun|Careful attention to every single detail.|Thoroughness eliminates silly mistakes.',
  thrift: 'noun|The quality of using money and resources carefully and not wastefully.|Household thrift built emergency savings.',
  time: 'noun|Indefinite continued progress of existence and events.|Manage mock exam time evenly.',
  timid: 'adjective|Showing a lack of courage or confidence; easily frightened.|Timid investors stayed on the sidelines.',
  timidity: 'noun|Lack of courage or self-assurance.|Practice cures speaking timidity.',
  timorous: 'adjective|Showing or suffering from nervousness or lack of confidence.|A timorous reply failed to convince skeptics.',
  torpid: 'adjective|Mentally or physically inactive; lethargic and sluggish.|Heavy heat left the afternoon crowd torpid.',
  tradition: 'noun|Transmission of customs or beliefs from generation to generation.|Oral storytelling remains a rich tradition.',
  treacherous: 'adjective|Guilty of betrayal, or dangerously unpredictable.|Ice made the mountain trail treacherous.',
  treatise: 'noun|A written work dealing formally and systematically with a subject.|Adam Smith wrote a landmark economic treatise.',
  trickle: 'verb|To flow in a small, thin stream.|Details began to trickle out slowly.',
  truculent: 'adjective|Eager or quick to argue or fight; aggressively defiant.|A truculent tone derailed negotiations.',
  trusting: 'adjective|Showing a belief in others’ honesty and good faith.|Overly trusting buyers skipped inspection.',
  truth: 'noun|The quality or state of being in accordance with fact.|Verify citations before claiming truth.',
  truthfulness: 'noun|The quality of telling the truth honestly.|Witnesses swore to uphold truthfulness.',
  turmoil: 'noun|A state of great disturbance, confusion, or uncertainty.|Market turmoil stabilized by Friday.',
  turn: 'verb|To move in a circular direction or transform into.|Hard work can turn weakness into strength.',
  tyranny: 'noun|Cruel and oppressive government or absolute rule.|Independent courts guard against tyranny.',
  unambiguous: 'adjective|Not open to more than one interpretation; crystal clear.|Contracts require unambiguous language.',
  undermine: 'verb|To erode the base or gradually weaken authority/confidence.|Inconsistent enforcement undermines rules.',
  unequivocal: 'adjective|Leaving no doubt; completely clear and decisive.|The board gave an unequivocal endorsement.',
  unflappable: 'adjective|Having calmness and composure in a crisis.|An unflappable air controller guided the landing.',
  unrest: 'noun|A state of dissatisfaction, disturbance, and agitation.|Prompt talks calmed industrial unrest.',
  untruthful: 'adjective|Not honest; giving false statements.|Untruthful affidavits incur penalties.',
  unyielding: 'adjective|Not giving way to pressure; resolute or rigid.|Unyielding standards safeguarded quality.',
  upright: 'adjective|Strictly honorable and honest, or vertical in posture.|Jurors trusted the upright magistrate.',
  urban: 'adjective|Relating to a city or town.|Urban transit expanded this decade.',
  usurp: 'verb|To take a position of power or importance illegally or by force.|No official may usurp judicial authority.',
  utopian: 'adjective|Modeled on an ideally perfect yet practically impossible social state.|Critics called the plan charmingly utopian.',
  vaccine: 'noun|A biological preparation providing active immunity against a disease.|Early vaccines eradicated smallpox.',
  vacuum: 'noun|A space entirely devoid of matter, or an absence of leadership.|Quick elections prevented a power vacuum.',
  valiant: 'adjective|Possessing or showing courage and determination.|Valiant firefighters rescued trapped families.',
  valor: 'noun|Great courage in the face of danger, especially in battle.|Medals honored their quiet valor.',
  variety: 'noun|The quality of being diverse or having varied forms.|A broad question variety prevents boredom.',
  venerable: 'adjective|Accorded great respect because of age, wisdom, or character.|Scholars honored the venerable historian.',
  venial: 'adjective|Denoting a minor fault or offense that is easily forgiven.|A tiny formatting slip is a venial error.',
  veracity: 'noun|Conformity to facts; habitual accuracy and truthfulness.|Reporters double-checked the quote’s veracity.',
  verbosity: 'noun|The fact or quality of using more words than needed.|Crisp editing eliminates verbosity.',
  verified: 'adjective|Demonstrated or confirmed to be true and accurate.|Practice exclusively on verified past papers.',
  verisimilitude: 'noun|The appearance of being true or real.|Period costumes lent the film rich verisimilitude.',
  veritable: 'adjective|Used for emphasis to qualify something genuine and striking.|The archive was a veritable treasure trove.',
  vernal: 'adjective|Relating to or occurring in spring.|Vernal breezes warmed the valley.',
  vibrant: 'adjective|Full of energy, brightness, and enthusiasm.|A vibrant book market drew thousands.',
  vigilant: 'adjective|Keeping careful watch for possible danger or difficulties.|Stay vigilant against look-alike distractors.',
  vindictive: 'adjective|Having or showing a strong, unreasoning desire for revenge.|Vindictive memos poisoned the office.',
  violent: 'adjective|Using physical force intended to hurt or damage.|Sudden violent squalls halted ferries.',
  visionary: 'adjective|Thinking about the future with wisdom and imagination.|Visionary planners planted green belts early.',
  volume: 'noun|Quantity/loudness or a single book in a series.|Trade volume surged last quarter.',
  voracious: 'adjective|Wanting or devouring great quantities of food or knowledge.|She is a voracious reader of history.',
  waft: 'verb|To pass or drift gently through the air.|Spiced tea aromas wafted from the stall.',
  water: 'noun|Transparent odorless liquid essential for life.|Clean drinking water anchors public health.',
  weaken: 'verb|To make or become weaker in force or resolve.|Skipped revision weakens recall speed.',
  wealth: 'noun|An abundance of valuable possessions or money.|True wealth includes health and peace.',
  wealthy: 'adjective|Having a great deal of money, resources, or assets.|Wealthy donors funded free clinics.',
  whisper: 'verb|To speak very softly using breath rather than vocal cords.|Candidates whispered before entering.',
  wholesome: 'adjective|Conducive to good physical or moral health.|Whole grains form a wholesome breakfast.',
  wisdom: 'noun|The quality of having experience, knowledge, and sound judgment.|Time distills information into wisdom.',
  words: 'noun|Units of language carrying meaning.|Collect precise words in context.',
  wordy: 'adjective|Using or expressed in rather too many words.|Tighten wordy sentences into brief claims.',
  worldly: 'adjective|Experienced and sophisticated in material affairs.|Worldly envoys read subtext instantly.',
  worry: 'noun|A state of anxiety and uncertainty over potential problems.|Preparation steadily replaces worry.',
  worsen: 'verb|To make or become worse in quality or condition.|Delaying treatment can worsen symptoms.',
  'deceptively plausible': 'phrase|Appearing true or reasonable on the surface while actually misleading (synonym of "specious").|Beware of deceptively plausible distractor arguments.',
  'rebellious toward established rules': 'definition|Refusing to obey accepted norms or authority (matches "recalcitrant / defiant").|A defiant faction stayed rebellious toward established rules.',
  'obedient or attentive to an excessive, servile degree': 'definition|Excessively eager to please or obey (matches "obsequious").|Critics mocked his obsequious, servile flattery.',
  'hard to grasp due to technical obscurity': 'definition|Understood by only a small specialized group (matches "abstruse / esoteric").|Philosophical treatises can be hard to grasp due to technical obscurity.',
  'careless and unconcerned about detail': 'definition|Showing lack of care or thoroughness (matches "perfunctory / negligent").|A hurried review feels careless and unconcerned about detail.',
  'moving rapidly without caution': 'definition|Acting hastily without thought for consequences (matches "impetuous / rash").|Impetuous decisions often backfire.',
  'very attentive to accuracy, cleanliness, and detail; hard to please': 'definition|Very concerned about precision and details (matches "fastidious / meticulous").|Watchmakers must remain fastidious about every gear.',
  'given to loud, boastful speeches': 'definition|Pompously noisy or overly rhetorical (matches "bombastic / grandiloquent").|Voters tired of loud, boastful campaign speeches.',
  'completely indifferent to social norms': 'definition|Showing disregard for convention or manners (matches "unconventional / nonchalant").|Bohemian artists often stay indifferent to rigid norms.',
  'easily fooled by flattery': 'definition|Too willing to believe insincere praise (matches "gullible / credulous").|Credulous investors were fooled by flattery.',
  'having keen mental discernment and quick understanding': 'definition|Sharp in judgment and insight (matches "perspicacious / astute").|A perspicacious judge spots flaws immediately.',
  'habitually silent in public': 'definition|Reserved or uncommunicative in speech (matches "taciturn / reticent").|A taciturn witness offered only brief replies.',
  'given to reckless spending': 'definition|Spending money extravagantly and wastefully (matches "profligate / spendthrift").|Profligate heirs soon drained the estate.',
  'quietly modest and unassuming': 'definition|Humble and avoiding attention (matches "diffident / unpretentious").|Her quietly modest manner won lasting respect.',
  'vulgarly showy and designed to attract admiration': 'definition|Attracting attention superficially without real worth (matches "meretricious / ostentatious").|Tawdry gilded frames looked vulgarly showy.',
  'scientifically verified beyond doubt': 'definition|Tested and confirmed empirically through evidence (contrast with "anecdotal").|Trials left the vaccine efficacy verified beyond doubt.',
  'temporary and easily forgotten': 'definition|Lasting for only a brief time (matches "ephemeral / transient").|Internet fame is often temporary and easily forgotten.',
};

// Build lookup indices once at module load (100% offline, instant O(1) lookup)
const COLLOCATIONS_BY_PREP = new Map<string, string[]>();
const GROUP_VERB_MAP = new Map<string, { meaning: string; example?: string }>();
const IDIOM_MAP = new Map<string, { term: string; meaning: string; explanation: string }>();
const IDIOM_MEANING_MAP = new Map<string, { term: string; meaning: string; explanation: string }>();
const SPELLING_MAP = new Map<string, { correct: string; explanation: string }>();

function addCollocation(prep: string, phrase: string) {
  const key = prep.trim().toLowerCase();
  const list = COLLOCATIONS_BY_PREP.get(key) || [];
  if (!list.includes(phrase) && list.length < 18) {
    list.push(phrase);
    COLLOCATIONS_BY_PREP.set(key, list);
  }
}

(function initIndexes() {
  for (const q of PREPOSITION_BANK) {
    const ans = q.options[q.correctIndex]?.trim().toLowerCase();
    if (ans && q.targetWord) {
      addCollocation(ans, `${q.targetWord} ${ans}`);
    }
  }
  for (const q of [...VERIFIED_QBANK, ...MENTOR_PRACTICE_QUESTIONS]) {
    if (q.category === 'prepositions') {
      const ans = q.options[q.correctIndex]?.trim().toLowerCase();
      if (ans && q.linkedWord) {
        addCollocation(ans, `${q.linkedWord} ${ans}`);
      }
    }
  }

  for (const [phrase, info] of Object.entries(DISTRACTOR_PHRASAL_DEFINITIONS)) {
    GROUP_VERB_MAP.set(phrase.toLowerCase(), info);
  }
  for (const q of [...GROUP_VERB_BANK, ...VERIFIED_QBANK, ...MENTOR_PRACTICE_QUESTIONS]) {
    const category = 'category' in q ? q.category : 'group_verbs';
    if (category !== 'group_verbs') continue;
    const ans = q.options[q.correctIndex]?.trim().toLowerCase();
    const prompt = 'prompt' in q ? q.prompt : q.question;
    if (ans && ans.includes(' ')) {
      GROUP_VERB_MAP.set(ans, {
        meaning: q.explanation,
        example: prompt.replace('_____', ans),
      });
    }
  }

  for (const q of PHRASE_IDIOM_BANK) {
    const m = q.prompt.match(/"([^"]+)"/);
    if (m && m[1]) {
      const entry = {
        term: m[1].trim(),
        meaning: q.options[q.correctIndex],
        explanation: q.explanation,
      };
      IDIOM_MAP.set(m[1].trim().toLowerCase(), entry);
      IDIOM_MEANING_MAP.set(entry.meaning.trim().toLowerCase(), entry);
    }
  }
  for (const q of [...VERIFIED_QBANK, ...MENTOR_PRACTICE_QUESTIONS]) {
    if (q.category !== 'phrases_idioms') continue;
    const m = q.question.match(/"([^"]+)"/);
    if (m && m[1]) {
      const entry = {
        term: m[1].trim(),
        meaning: q.options[q.correctIndex],
        explanation: q.explanation,
      };
      IDIOM_MAP.set(m[1].trim().toLowerCase(), entry);
      IDIOM_MEANING_MAP.set(entry.meaning.trim().toLowerCase(), entry);
    }
  }

  for (const q of SPELLING_TRAP_BANK) {
    const isIncorrectPrompt = /INCORRECTLY|misspelled/i.test(q.prompt);
    const correctWord = (q.targetWord || (isIncorrectPrompt ? '' : q.options[q.correctIndex])).trim();
    if (!correctWord) continue;
    for (const opt of q.options) {
      const lowerOpt = opt.trim().toLowerCase();
      if (lowerOpt !== correctWord.toLowerCase()) {
        SPELLING_MAP.set(lowerOpt, {
          correct: correctWord,
          explanation: q.explanation,
        });
      }
    }
  }
  for (const q of [...VERIFIED_QBANK, ...MENTOR_PRACTICE_QUESTIONS]) {
    if (q.category !== 'correct_spelling') continue;
    const correctOpt = q.options[q.correctIndex]?.trim();
    const isIncorrectPrompt = /INCORRECTLY|misspelled/i.test(q.question);
    const targetCorrect = q.linkedWord || (!isIncorrectPrompt ? correctOpt : '');
    if (!targetCorrect) continue;
    for (const opt of q.options) {
      const lowerOpt = opt.trim().toLowerCase();
      if (lowerOpt !== targetCorrect.toLowerCase()) {
        SPELLING_MAP.set(lowerOpt, {
          correct: targetCorrect,
          explanation: q.explanation,
        });
      }
    }
  }
})();

function parseCompactDictRaw(
  raw: string
): { pos: string; shortMeaning: string; meaning: string; meanings: string[]; example: string } {
  const parts = raw.split('|');
  if (parts.length >= 4) {
    const pos = parts[0]?.trim() || 'Word';
    const shortMeaning = parts[1]?.trim() || '';
    const detail = parts[2]?.trim() || shortMeaning;
    const example = parts[3]?.trim() || '';
    const meanings = detail
      .split(/[;/]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return {
      pos,
      shortMeaning,
      meaning: detail,
      meanings: meanings.length > 0 ? meanings : [shortMeaning],
      example,
    };
  }
  const pos = parts[0]?.trim() || 'Word';
  const detail = parts[1]?.trim() || '';
  const example = parts[2]?.trim() || '';
  const shortMeaning = detail.split(/[.;]/)[0].trim();
  const meanings = detail
    .split(/[;/]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return {
    pos,
    shortMeaning,
    meaning: detail,
    meanings: meanings.length > 0 ? meanings : [detail],
    example,
  };
}

function getDirectDictRaw(lower: string): string | undefined {
  return OFFLINE_WORD_DICTIONARY[lower] || EXTRA_VOCAB_COMPACT[lower];
}

export function getCompactDictEntry(
  rawTerm: string
): { pos: string; shortMeaning: string; meaning: string } | null {
  const raw = getDirectDictRaw(rawTerm.trim().toLowerCase());
  if (!raw) return null;
  const parsed = parseCompactDictRaw(raw);
  return { pos: parsed.pos, shortMeaning: parsed.shortMeaning, meaning: parsed.meaning };
}

function inferPosFromWordShape(word: string, fallbackPos: string): string {
  const lower = word.toLowerCase();
  if (/ly$/.test(lower) && !/(only|early|likely|friendly|lively|lonely|orderly|lovely)$/.test(lower)) {
    return 'Adverb';
  }
  if (/(tion|sion|ness|ity|ment|ance|ence|ship|hood|dom|ism|ist)$/.test(lower)) {
    return 'Noun';
  }
  if (/(ous|ive|able|ible|ful|less|ic|ical|ish|ary|ory)$/.test(lower)) {
    return 'Adjective';
  }
  if (/(ize|ise|ify|ate)$/.test(lower) && fallbackPos.toLowerCase().includes('verb')) {
    return 'Verb';
  }
  return fallbackPos || 'Word';
}

function buildGraphRelations(
  lower: string,
  words: VocabWord[]
): {
  asSyn: VocabWord[];
  asAnt: VocabWord[];
  synonyms: string[];
  antonyms: string[];
} {
  const asSyn: VocabWord[] = [];
  const asAnt: VocabWord[] = [];
  const synPool: string[] = [];
  const antPool: string[] = [];
  const synSeen = new Set<string>([lower]);
  const antSeen = new Set<string>([lower]);

  const pushSyn = (val: string) => {
    const clean = val.trim();
    const kl = clean.toLowerCase();
    if (clean && !synSeen.has(kl)) {
      synSeen.add(kl);
      synPool.push(clean);
    }
  };
  const pushAnt = (val: string) => {
    const clean = val.trim();
    const kl = clean.toLowerCase();
    if (clean && !antSeen.has(kl)) {
      antSeen.add(kl);
      antPool.push(clean);
    }
  };

  for (const w of words) {
    const isSynMatch = w.sy.some((s) => s.trim().toLowerCase() === lower);
    const isAntMatch = w.an.some((a) => a.trim().toLowerCase() === lower);
    if (isSynMatch) {
      asSyn.push(w);
      pushSyn(w.w);
      for (const s of w.sy) pushSyn(s);
      for (const a of w.an) pushAnt(a);
    }
    if (isAntMatch) {
      asAnt.push(w);
      pushAnt(w.w);
      for (const s of w.sy) pushAnt(s);
    }
  }

  return {
    asSyn,
    asAnt,
    synonyms: synPool.slice(0, 6),
    antonyms: antPool.slice(0, 6),
  };
}

function buildNaturalExample(word: string, pos: string, shortMeaning: string): string {
  const cleanSense = shortMeaning.replace(/\.$/, '').trim();
  const lowerPos = pos.toLowerCase();
  const seed = Array.from(word.toLowerCase()).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const idx = seed % 3;

  if (lowerPos.includes('adverb')) {
    const templates = [
      `She responded ${word} during the panel review, leaving no doubt about her stance.`,
      `The team addressed every objection ${word} before submitting the final brief.`,
      `Even under tight time limits, he spoke ${word} and stayed composed.`,
    ];
    return templates[idx];
  }
  if (lowerPos.includes('verb')) {
    if (/\b(hide|conceal|store|stash|bury|hoard)\b/i.test(cleanSense)) {
      return `Archivists arranged to ${word} sensitive historical records inside a secure vault.`;
    }
    if (/\b(scare|frighten|intimidate|discourage|dishearten)\b/i.test(cleanSense)) {
      return `Complex cross-examination did little to ${word} the experienced defense witness.`;
    }
    if (/\b(encourage|hearten|embolden|soothe|calm|pacify|mollify|appease)\b/i.test(cleanSense)) {
      return `Measured assurances from the board helped ${word} anxious stakeholders.`;
    }
    if (/\b(lessen|reduce|subside|diminish|decrease|decline|dwindle)\b/i.test(cleanSense)) {
      return `Over the next several days, coastal storms slowly began to ${word}.`;
    }
    return `In standard English, the verb "${word}" means "${cleanSense.toLowerCase()}".`;
  }
  if (lowerPos.includes('noun')) {
    return `In formal English, "${word}" refers to ${cleanSense.toLowerCase()}.`;
  }
  const templates = [
    `The reviewer noted her ${word} approach (${cleanSense.toLowerCase()}) during the hearing.`,
    `In formal English, "${word}" describes something ${cleanSense.toLowerCase()}.`,
    `In formal English, "${word}" describes something ${cleanSense.toLowerCase()}.`,
  ];
  return templates[idx];
}

const FALSE_NEGATIVE_PREFIX_WORDS = new Set([
  'union', 'unit', 'unite', 'united', 'unity', 'universal', 'universe', 'university', 'under', 'unique', 'until', 'unless', 'uncle',
  'disaster', 'disciple', 'discover', 'discuss', 'disease', 'display', 'dispose', 'distance', 'distinct', 'distribute', 'district', 'disturb',
  'income', 'index', 'indicate', 'industry', 'infant', 'infer', 'inform', 'inherit', 'initial', 'inject', 'injure', 'inner', 'input', 'inquire',
  'insert', 'inside', 'insist', 'inspect', 'inspire', 'install', 'instance', 'instant', 'instead', 'instinct', 'institute', 'instruct', 'instrument',
  'insult', 'insure', 'intact', 'intake', 'intend', 'intense', 'intent', 'interact', 'interest', 'interior', 'internal', 'interpret', 'interrupt',
  'interval', 'intervene', 'intimate', 'into', 'intricate', 'intrigue', 'introduce', 'invade', 'invent', 'invest', 'investigate', 'invite', 'involve',
  'impact', 'impair', 'impart', 'implement', 'imply', 'import', 'impose', 'impress', 'improve', 'impulse',
  'nonsense', 'normal', 'north',
]);

export function findInflectedWordMatch(
  cleanLower: string,
  wordByLower: Map<string, VocabWord>,
  words: VocabWord[] = []
): { matchedWord?: VocabWord; extra?: OfflineWordEntry } {
  const candidates = [
    cleanLower,
    cleanLower.replace(/s$/, ''),
    cleanLower.replace(/es$/, ''),
    cleanLower.replace(/ies$/, 'y'),
    cleanLower.replace(/ed$/, ''),
    cleanLower.replace(/ed$/, 'e'),
    cleanLower.replace(/ied$/, 'y'),
    cleanLower.replace(/ing$/, ''),
    cleanLower.replace(/ing$/, 'e'),
    cleanLower.replace(/([a-z])\1ing$/, '$1'),
    cleanLower.replace(/([a-z])\1ed$/, '$1'),
    cleanLower.replace(/ly$/, ''),
    cleanLower.replace(/ily$/, 'y'),
    cleanLower.replace(/ness$/, ''),
    cleanLower.replace(/iness$/, 'y'),
    cleanLower.replace(/ment$/, ''),
    cleanLower.replace(/ity$/, ''),
    cleanLower.replace(/ability$/, 'able'),
  ];

  for (const cand of candidates) {
    if (cand.length < 3) continue;
    const w = wordByLower.get(cand);
    if (w) return { matchedWord: w };
    const dictRaw = getDirectDictRaw(cand);
    if (dictRaw) {
      const parsed = parseCompactDictRaw(dictRaw);
      const rel = words.length > 0 ? buildGraphRelations(cleanLower, words) : { synonyms: [], antonyms: [] };
      const baseRel = words.length > 0 && cand !== cleanLower ? buildGraphRelations(cand, words) : { synonyms: [], antonyms: [] };
      const mergedSyn = Array.from(new Set([...rel.synonyms, ...baseRel.synonyms])).slice(0, 6);
      const mergedAnt = Array.from(new Set([...rel.antonyms, ...baseRel.antonyms])).slice(0, 6);
      const inferredPos = inferPosFromWordShape(cleanLower, parsed.pos);
      const isAdverbFromAdj = cleanLower !== cand && cleanLower.endsWith('ly') && !parsed.pos.toLowerCase().includes('adverb');
      return {
        extra: {
          kind: 'extra_word',
          term: cleanLower,
          pos: inferredPos,
          shortMeaning: isAdverbFromAdj
            ? `In a ${cand} manner (${parsed.shortMeaning.toLowerCase()})`
            : parsed.shortMeaning,
          meaning: isAdverbFromAdj
            ? `Adverbial form of "${cand}": in a ${parsed.shortMeaning.toLowerCase()} way`
            : parsed.meaning,
          meanings: isAdverbFromAdj
            ? [`In a ${cand} or ${parsed.shortMeaning.toLowerCase()} manner.`, `Related to adjective "${cand}": ${parsed.meaning}`]
            : parsed.meanings,
          example:
            cleanLower === cand && parsed.example
              ? parsed.example
              : buildNaturalExample(cleanLower, inferredPos, parsed.shortMeaning),
          synonyms: mergedSyn,
          antonyms: mergedAnt,
          baseTerm: cand !== cleanLower ? cand : undefined,
        },
      };
    }
  }

  // Negative prefix lookup (e.g., un + friendly, non + violent, dis + courteous, im + polite, ir + regular)
  if (!FALSE_NEGATIVE_PREFIX_WORDS.has(cleanLower) && cleanLower.length >= 6) {
    const negPrefixes = ['un', 'non', 'dis', 'in', 'im', 'ir', 'il'];
    for (const pref of negPrefixes) {
      if (cleanLower.startsWith(pref)) {
        const root = cleanLower.slice(pref.length);
        if (root.length >= 4) {
          const rootWord = wordByLower.get(root);
          const rootRaw = getDirectDictRaw(root);
          if (rootWord || rootRaw) {
            const rootPos = rootWord ? rootWord.p : parseCompactDictRaw(rootRaw!).pos;
            const rootShort = rootWord ? rootWord.s : parseCompactDictRaw(rootRaw!).shortMeaning;
            const rootSy = rootWord ? rootWord.sy : [];
            const rootAn = rootWord ? rootWord.an : [];
            const rel = words.length > 0 ? buildGraphRelations(cleanLower, words) : { synonyms: [], antonyms: [] };
            const synonyms = Array.from(new Set([...rel.synonyms, ...rootAn])).slice(0, 6);
            const antonyms = Array.from(new Set([root, ...rel.antonyms, ...rootSy])).slice(0, 6);
            const shortMeaning = `Not ${root}; opposite of ${root} (${rootShort.toLowerCase()})`;
            return {
              extra: {
                kind: 'extra_word',
                term: cleanLower,
                pos: rootPos,
                shortMeaning,
                meaning: `Negative form of "${root}": showing the opposite or absence of being ${rootShort.toLowerCase()}.`,
                meanings: [
                  `Opposite of "${root}" (${rootShort})`,
                  `Formed with the negative prefix "${pref}-" + "${root}"`,
                ],
                example: buildNaturalExample(cleanLower, rootPos, `not ${root}`),
                synonyms,
                antonyms,
                baseTerm: root,
              },
            };
          }
        }
      }
    }
  }

  return {};
}

function editDistanceAtMost(a: string, b: string, maxDist: number = 2): boolean {
  if (Math.abs(a.length - b.length) > maxDist) return false;
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[m][n] <= maxDist;
}

const PHRASE_STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'or', 'and',
  'is', 'are', 'was', 'were', 'be', 'been', 'being', 'has', 'have', 'had', 'do', 'does', 'did',
  'not', 'no', 'than', 'that', 'this', 'which', 'who', 'whom', 'something', 'someone', 'person',
  'thing', 'very', 'more', 'most', 'way', 'state', 'quality', 'act', 'make', 'making',
]);

function resolveSingleTokenSummary(
  tokenLower: string,
  wordByLower: Map<string, VocabWord>,
  words: VocabWord[]
): { pos: string; shortMeaning: string } | null {
  const hw = wordByLower.get(tokenLower);
  if (hw) return { pos: hw.p, shortMeaning: hw.s };

  const prep = PREPOSITION_DEFINITIONS[tokenLower];
  if (prep) return { pos: 'Preposition', shortMeaning: prep.meaning.split(/[.;]/)[0].trim() };

  const dictRaw = getDirectDictRaw(tokenLower);
  if (dictRaw) {
    const p = parseCompactDictRaw(dictRaw);
    return { pos: p.pos, shortMeaning: p.shortMeaning };
  }

  const inf = findInflectedWordMatch(tokenLower, wordByLower, words);
  if (inf.matchedWord) return { pos: inf.matchedWord.p, shortMeaning: inf.matchedWord.s };
  if (inf.extra) return { pos: inf.extra.pos, shortMeaning: inf.extra.shortMeaning || inf.extra.meaning };

  const rel = buildGraphRelations(tokenLower, words);
  if (rel.asSyn[0] || rel.asAnt[0]) {
    const refSyn = rel.asSyn[0];
    const refAnt = rel.asAnt[0];
    const pos = inferPosFromWordShape(tokenLower, refSyn?.p || refAnt?.p || 'Word');
    const shortMeaning = refSyn
      ? `${refSyn.s} (similar to ${refSyn.w})`
      : `Opposite of ${refAnt!.w} (${refAnt!.s.toLowerCase()})`;
    return { pos, shortMeaning };
  }
  return null;
}

export function lookupOfflineTerm(
  rawTerm: string,
  wordByLower: Map<string, VocabWord>,
  words: VocabWord[],
  options?: {
    questionCategory?: string;
    questionTargetWord?: string;
    isCorrectOption?: boolean;
  }
): OfflineLookupResult | null {
  const clean = rawTerm.trim();
  const lower = clean.toLowerCase();
  if (!lower) return null;

  // 1. Analogy pair ("wordA : wordB") or double blank ("wordA ... wordB")
  if (clean.includes(' : ')) {
    const [left, right] = clean.split(/\s*:\s*/);
    if (left && right) {
      return { kind: 'pair', separator: ':', left: left.trim(), right: right.trim() };
    }
  }
  if (clean.includes(' ... ')) {
    const [left, right] = clean.split(/\s+\.\.\.\s+/);
    if (left && right) {
      return { kind: 'pair', separator: '...', left: left.trim(), right: right.trim() };
    }
  }

  // 2. Idioms & Phrases (exact idiom OR correct idiom meaning choice)
  const idiom = IDIOM_MAP.get(lower);
  if (idiom) {
    return {
      kind: 'idiom',
      term: idiom.term,
      meaning: idiom.meaning,
      explanation: idiom.explanation,
    };
  }
  const idiomByMeaning = IDIOM_MEANING_MAP.get(lower);
  if (idiomByMeaning) {
    return {
      kind: 'idiom',
      term: idiomByMeaning.term,
      meaning: idiomByMeaning.meaning,
      explanation: idiomByMeaning.explanation,
    };
  }

  // 3. Prepositions (now with full synonyms, antonyms, and collocations!)
  const prep = PREPOSITION_DEFINITIONS[lower];
  if (prep) {
    const cols = Array.from(
      new Set([...(COLLOCATIONS_BY_PREP.get(lower) || []), ...(prep.extraCollocations || [])])
    ).slice(0, 12);
    return {
      kind: 'preposition',
      term: lower,
      meaning: prep.meaning,
      example: prep.example,
      collocations: cols,
      synonyms: prep.sy || [],
      antonyms: prep.an || [],
    };
  }

  // 4. Multi-word Group / Phrasal Verbs (up to 4 tokens with a verb/particle structure)
  if (lower.includes(' ') && lower.split(/\s+/).length <= 4) {
    const gv = GROUP_VERB_MAP.get(lower);
    const firstWord = lower.split(/\s+/)[0];
    const baseStem =
      firstWord === 'came'
        ? 'come'
        : firstWord === 'fell'
        ? 'fall'
        : firstWord === 'handed'
        ? 'hand'
        : firstWord === 'passed'
        ? 'pass'
        : firstWord;

    const relatedPhrasals: Array<{ phrase: string; meaning: string }> = [];
    for (const [phrase, data] of GROUP_VERB_MAP.entries()) {
      if (
        phrase !== lower &&
        (phrase.startsWith(`${firstWord} `) || phrase.startsWith(`${baseStem} `))
      ) {
        relatedPhrasals.push({ phrase, meaning: data.meaning });
      }
    }

    if (gv) {
      return {
        kind: 'group_verb',
        term: clean,
        isValidPhrasal: true,
        meaning: gv.meaning,
        example: gv.example,
        relatedPhrasals: relatedPhrasals.slice(0, 6),
      };
    }

    if (relatedPhrasals.length > 0 || options?.questionCategory === 'group_verbs') {
      return {
        kind: 'group_verb',
        term: clean,
        isValidPhrasal: false,
        meaning: `"${clean}" is a preposition/particle distractor trap rather than the standard phrasal verb form used in exams.`,
        relatedPhrasals: relatedPhrasals.slice(0, 8),
      };
    }
  }

  // 5. Known spelling traps or misspelled variants of targetWord / headwords
  //    Never treat real dictionary/vocabulary words (e.g. "personal") as spelling traps outside spelling-error options
  const isRealVocabTerm = Boolean(
    wordByLower.has(lower) || getDirectDictRaw(lower) || PREPOSITION_DEFINITIONS[lower]
  );
  const mappedTrap = SPELLING_MAP.get(lower);
  if (
    mappedTrap &&
    ((options?.questionCategory === 'correct_spelling' && options?.isCorrectOption === false) ||
      !isRealVocabTerm)
  ) {
    return {
      kind: 'spelling_trap',
      misspelled: clean,
      correctSpelling: mappedTrap.correct,
      explanation: mappedTrap.explanation,
      matchedWord: wordByLower.get(mappedTrap.correct.toLowerCase()),
    };
  }
  if (
    options?.questionCategory === 'correct_spelling' &&
    options.isCorrectOption === false &&
    options.questionTargetWord &&
    lower !== options.questionTargetWord.toLowerCase()
  ) {
    const targetLower = options.questionTargetWord.toLowerCase();
    const maxSpellingDist = targetLower.length >= 7 ? 3 : 2;
    if (editDistanceAtMost(lower, targetLower, maxSpellingDist)) {
      return {
        kind: 'spelling_trap',
        misspelled: clean,
        correctSpelling: options.questionTargetWord,
        explanation: `"${clean}" is a deliberate misspelling trap. The standard spelling is "${options.questionTargetWord}".`,
        matchedWord: wordByLower.get(targetLower),
      };
    }
  }

  // 6. Curated offline dictionary entries (OFFLINE_WORD_DICTIONARY + EXTRA_VOCAB_COMPACT)
  //    Always enriched with full synonyms & antonyms from the 1,583-word graph!
  const dictRaw = getDirectDictRaw(lower);
  if (dictRaw) {
    const parsed = parseCompactDictRaw(dictRaw);
    const rel = buildGraphRelations(lower, words);
    return {
      kind: 'extra_word',
      term: clean,
      pos: parsed.pos,
      shortMeaning: parsed.shortMeaning,
      meaning: parsed.meaning,
      meanings: parsed.meanings,
      example: parsed.example || buildNaturalExample(clean, parsed.pos, parsed.shortMeaning),
      synonyms: rel.synonyms,
      antonyms: rel.antonyms,
    };
  }

  // 7. Inflections & Negative Prefixes (enriched with synonyms/antonyms)
  const inflected = findInflectedWordMatch(lower, wordByLower, words);
  if (inflected.extra) {
    return inflected.extra;
  }

  // 8. Dynamic misspelled check against headwords if nothing matched and category was spelling
  if (options?.questionCategory === 'correct_spelling' && !wordByLower.has(lower)) {
    const nearHeadword = words.find((w) => editDistanceAtMost(lower, w.w.toLowerCase(), 2));
    if (nearHeadword) {
      return {
        kind: 'spelling_trap',
        misspelled: clean,
        correctSpelling: nearHeadword.w,
        explanation: `"${clean}" appears to be a misspelled variant of "${nearHeadword.w}" (${nearHeadword.s}).`,
        matchedWord: nearHeadword,
      };
    }
  }

  // 9. Universal Graph Synthesizer for ALL remaining single-word / hyphenated tokens
  //    in the 1,583-word synonym/antonym graph so every option elaborates like the headwords!
  if (!lower.includes(' ') || lower.split(/\s+/).length <= 2) {
    const rel = buildGraphRelations(lower, words);
    if (rel.asSyn.length > 0 || rel.asAnt.length > 0) {
      const primaryRef = rel.asSyn[0] || rel.asAnt[0];
      const pos = inferPosFromWordShape(clean, primaryRef.p);

      let shortMeaning = '';
      const meanings: string[] = [];

      if (rel.asSyn.length > 0) {
        const cleanPrimaryShort = rel.asSyn[0].s.replace(/\.$/, '').trim();
        shortMeaning =
          rel.asSyn[1] && rel.asSyn[1].s.toLowerCase() !== rel.asSyn[0].s.toLowerCase()
            ? `${cleanPrimaryShort}; ${rel.asSyn[1].s.replace(/\.$/, '').toLowerCase()}`
            : cleanPrimaryShort;

        const seenBullets = new Set<string>();
        for (const rw of rel.asSyn.slice(0, 3)) {
          const senses = rw.m
            .split('/')
            .map((p) => p.trim())
            .filter(Boolean);
          for (const s of senses) {
            if (!seenBullets.has(s.toLowerCase()) && meanings.length < 3) {
              seenBullets.add(s.toLowerCase());
              meanings.push(s);
            }
          }
        }
        if (rel.asAnt.length > 0 && meanings.length < 3) {
          meanings.push(
            `Contrasts with "${rel.asAnt[0].w}" (${rel.asAnt[0].s.toLowerCase().replace(/\.$/, '')})`
          );
        }
      } else if (rel.asAnt.length > 0) {
        const antRef = rel.asAnt[0];
        shortMeaning = `Opposite of ${antRef.w} (${antRef.s.toLowerCase().replace(/\.$/, '')})`;
        meanings.push(`Conveys the opposite meaning of "${antRef.w}" (${antRef.m})`);
        if (rel.asAnt[1]) {
          meanings.push(`Also contrasts directly with "${rel.asAnt[1].w}" (${rel.asAnt[1].s})`);
        }
        if (rel.synonyms.length > 0) {
          meanings.push(`Related in sense to ${rel.synonyms.slice(0, 3).join(', ')}`);
        }
      }

      return {
        kind: 'extra_word',
        term: clean,
        pos,
        shortMeaning,
        meaning: meanings[0] || shortMeaning,
        meanings: meanings.length > 0 ? meanings : [shortMeaning],
        example: buildNaturalExample(clean, pos, shortMeaning),
        synonyms: rel.synonyms,
        antonyms: rel.antonyms,
      };
    }

    // Morphological standalone fallback for rare single words
    const guessedPos = inferPosFromWordShape(clean, 'Word');
    const shortMeaning = `English ${guessedPos.toLowerCase()} meaning related to the concept "${clean}"`;
    return {
      kind: 'extra_word',
      term: clean,
      pos: guessedPos,
      shortMeaning,
      meaning: `Standalone English ${guessedPos.toLowerCase()} "${clean}".`,
      meanings: [`Used as ${/^[aeiou]/i.test(guessedPos) ? 'an' : 'a'} ${guessedPos.toLowerCase()} in formal English usage.`],
      example: buildNaturalExample(clean, guessedPos, clean),
      synonyms: [],
      antonyms: [],
    };
  }

  // 10. Multi-word Phrase / Definition Option Breakdown (e.g., idiom distractor phrases)
  const rawTokens = clean
    .replace(/[^a-zA-Z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  const contentTokens = Array.from(
    new Set(rawTokens.map((t) => t.toLowerCase()).filter((t) => !PHRASE_STOP_WORDS.has(t)))
  );
  const inspectedTokens: Array<{ token: string; pos: string; shortMeaning: string }> = [];
  for (const tok of contentTokens.slice(0, 6)) {
    const info = resolveSingleTokenSummary(tok, wordByLower, words);
    if (info) {
      inspectedTokens.push({ token: tok, pos: info.pos, shortMeaning: info.shortMeaning });
    }
  }

  return {
    kind: 'phrase_breakdown',
    term: clean,
    summary:
      options?.isCorrectOption === false
        ? `Literally describes: "${clean}". In this question, it acts as a contrasting distractor rather than the exact tested sense.`
        : `Means: "${clean}".`,
    tokens: inspectedTokens,
  };
}
