export interface BilingualSentence {
  en: string;
  clozeEn: string;
  bn: string;
  whyBn: string;
  sense?: string;
}

/**
 * Curated high-quality natural English + idiomatic Bangla sentences.
 * Specifically guards:
 * - Complement-restricted adjectives (tantamount to, devoid of, fraught with, etc.)
 * - Polysemous words with clear sense disambiguation (sanction, slight, manifest, temper, etc.)
 * - Concrete / role countable nouns (amenity, itinerary, panacea, arbiter, tome, etc.)
 * - Core Days 1-10+ high-frequency words with varied realistic contexts
 */
export const NATURAL_SENTENCE_BANK: Record<string, BilingualSentence[]> = {
  amenity: [
    {
      en: 'The conference center offers several modern amenities, including high-speed Wi-Fi, ergonomic seating, and complimentary refreshments.',
      clozeEn: 'The conference center offers several modern _____, including high-speed Wi-Fi, ergonomic seating, and complimentary refreshments.',
      bn: 'সম্মেলন কেন্দ্রটিতে উচ্চগতির ওয়াই-ফাই, আরামদায়ক আসন এবং বিনামূল্যে নাশতাসহ বেশ কিছু আধুনিক সুযোগ-সুবিধা রয়েছে।',
      whyBn: 'আরাম ও সুবিধা বৃদ্ধিকারী অতিরিক্ত ব্যবস্থা বোঝাতে "amenity" (বহুবচনে amenities) ব্যবহৃত হয়েছে।',
    },
    {
      en: 'Although the coastal cottage was small, its proximity to clean beaches and quiet parks served as a welcome amenity.',
      clozeEn: 'Although the coastal cottage was small, its proximity to clean beaches and quiet parks served as a welcome _____.',
      bn: 'উপকূলীয় কটেজটি ছোট হলেও পরিচ্ছন্ন সৈকত ও শান্ত পার্কের নৈকট্য একটি আনন্দদায়ক সুযোগ-সুবিধা হিসেবে কাজ করেছে।',
      whyBn: 'বসবাস বা অবস্থানের স্বাচ্ছন্দ্য বাড়ায় এমন কার্যকর সুবিধা অর্থে "amenity" সঠিক।',
    },
  ],
  tantamount: [
    {
      en: 'Ignoring repeated safety warnings from the engineering team is tantamount to inviting an avoidable disaster.',
      clozeEn: 'Ignoring repeated safety warnings from the engineering team is _____ to inviting an avoidable disaster.',
      bn: 'প্রকৌশল দলের বারবার দেওয়া নিরাপত্তাজনিত সতর্কতা উপেক্ষা করা যেন একটি এড়ানো যায় এমন বিপর্যয় ডেকে আনারই শামিল।',
      whyBn: 'কোনো কাজের প্রভাব বা গুরুত্বের দিক থেকে "সমতুল্য" বোঝাতে "tantamount to" ব্যবহৃত হয়।',
    },
    {
      en: 'Withdrawing funding right before the final clinical trials was tantamount to canceling the entire research program.',
      clozeEn: 'Withdrawing funding right before the final clinical trials was _____ to canceling the entire research program.',
      bn: 'চূড়ান্ত ক্লিনিক্যাল পরীক্ষার ঠিক আগে তহবিল প্রত্যাহার করা পুরো গবেষণা কর্মসূচি বাতিল করারই সমতুল্য ছিল।',
      whyBn: '"Tantamount to" বোঝায় দুটি কাজের ফলাফল কার্যত একই রকম।',
    },
  ],
  slight: [
    {
      en: 'Doctors noted only a slight improvement in the patient’s fever overnight, so they extended her observation.',
      clozeEn: 'Doctors noted only a _____ improvement in the patient’s fever overnight, so they extended her observation.',
      bn: 'চিকিৎসকেরা রাতারাতি রোগীর জ্বরে সামান্য উন্নতি লক্ষ্য করেছেন, তাই তারা পর্যবেক্ষণের সময় বাড়িয়েছেন।',
      whyBn: 'এখানে "slight" বিশেষণ হিসেবে "সামান্য বা অল্প" পরিমাণ বোঝাচ্ছে।',
      sense: 'adjective: small in degree',
    },
    {
      en: 'She felt deeply slighted when the organizers left her name off the official acknowledgments list.',
      clozeEn: 'Organizers chose to _____ her contribution by leaving her name off the official acknowledgments list.',
      bn: 'আয়োজকেরা আনুষ্ঠানিক কৃতজ্ঞতা-তালিকা থেকে তার নাম বাদ দিয়ে তার অবদানকে তুচ্ছজ্ঞান ও অবজ্ঞা করার পথ বেছে নিলেন।',
      whyBn: 'ক্রিয়া হিসেবে "slight" মানে কাউকে তুচ্ছজ্ঞান বা অবজ্ঞা করা।',
      sense: 'verb: treat with disrespect',
    },
    {
      en: 'Despite careful editing, a slight discrepancy remained between the regional survey and the national census.',
      clozeEn: 'Despite careful editing, only one _____ discrepancy remained between the regional survey and the national census.',
      bn: 'সতর্ক সম্পাদনা সত্ত্বেও আঞ্চলিক জরিপ এবং জাতীয় আদমশুমারির মধ্যে সামান্য একটি অসংগতি রয়েই গিয়েছিল।',
      whyBn: 'খুব ছোট বা নগণ্য মাত্রার পার্থক্য বোঝাতে "slight" যথার্থ।',
    },
  ],
  sanction: [
    {
      en: 'The medical ethics board refused to sanction the trial until independent researchers verified the dosage data.',
      clozeEn: 'The medical ethics board refused to _____ the trial until independent researchers verified the dosage data.',
      bn: 'স্বতন্ত্র গবেষকেরা ডোজের তথ্য যাচাই না করা পর্যন্ত চিকিৎসা নৈতিকতা পর্ষদ পরীক্ষাটির অনুমোদন দিতে অস্বীকৃতি জানায়।',
      whyBn: 'এখানে "sanction" অর্থ আনুষ্ঠানিকভাবে অনুমতি বা অনুমোদন দেওয়া।',
      sense: 'verb: grant official approval',
    },
    {
      en: 'International trade sanctions were imposed after diplomatic negotiations over maritime borders collapsed.',
      clozeEn: 'Each new economic _____ failed to change the neighboring state’s position on maritime borders.',
      bn: 'সমুদ্রসীমা নিয়ে প্রতিবেশী রাষ্ট্রের অবস্থান বদলাতে প্রতিটি নতুন অর্থনৈতিক নিষেধাজ্ঞা ব্যর্থ হয়েছিল।',
      whyBn: 'এখানে "sanction" অর্থ নিয়ম ভঙ্গের কারণে আরোপিত শাস্তিমূলক নিষেধাজ্ঞা বা দণ্ড।',
      sense: 'noun: punitive restriction',
    },
  ],
  manifest: [
    {
      en: 'Chronic stress often manifests itself in disrupted sleep, irritability, and persistent fatigue.',
      clozeEn: 'Chronic stress can slowly _____ itself through disrupted sleep, irritability, and persistent fatigue.',
      bn: 'দীর্ঘস্থায়ী মানসিক চাপ ধীরে ধীরে অনিদ্রা, খিটখিটে মেজাজ এবং অবিরাম ক্লান্তির মাধ্যমে নিজের প্রকাশ ঘটাতে পারে।',
      whyBn: 'অবস্থা বা অনুভূতি স্পষ্টভাবে "প্রকাশ করা" বোঝাতে ক্রিয়া হিসেবে "manifest" ব্যবহৃত হয়।',
    },
    {
      en: 'The auditors uncovered a manifest contradiction between the branch’s reported earnings and its bank deposits.',
      clozeEn: 'The auditors uncovered some _____ contradictions between the branch’s reported earnings and its bank deposits.',
      bn: 'নিরীক্ষকেরা শাখাটির ঘোষিত আয় এবং ব্যাংক জমার মধ্যে সুস্পষ্ট কিছু অসংগতি উদঘাটন করেছেন।',
      whyBn: 'বিশেষণ হিসেবে "manifest" অর্থ চোখে পড়ার মতো স্পষ্ট বা সুস্পষ্ট।',
    },
  ],
  devoid: [
    {
      en: 'Though polished in delivery, the keynote address was completely devoid of concrete policy proposals.',
      clozeEn: 'Though polished in delivery, the keynote address was completely _____ of concrete policy proposals.',
      bn: 'বক্তৃতাটি উপস্থাপনায় চমৎকার হলেও তাতে সুনির্দিষ্ট কোনো নীতি-প্রস্তাব মোটেও ছিল না।',
      whyBn: 'কোনো কিছু থেকে সম্পূর্ণ "শূন্য বা বঞ্চিত" বোঝাতে "devoid of" ব্যবহৃত হয়।',
    },
  ],
  bereft: [
    {
      en: 'After the textile mill closed, the surrounding valley was bereft of steady industrial employment.',
      clozeEn: 'After the textile mill closed, the surrounding valley was _____ of steady industrial employment.',
      bn: 'বস্ত্রকলটি বন্ধ হয়ে যাওয়ার পর আশপাশের উপত্যকা স্থায়ী শিল্প কর্মসংস্থান থেকে বঞ্চিত হয়ে পড়ে।',
      whyBn: 'প্রয়োজনীয় কিছু হারিয়ে শূন্য হয়ে পড়া বোঝাতে "bereft of" সঠিক।',
    },
  ],
  fraught: [
    {
      en: 'Launching an unverified payment platform during peak holiday traffic is fraught with operational hazards.',
      clozeEn: 'Launching an unverified payment platform during peak holiday traffic is _____ with operational hazards.',
      bn: 'ছুটির দিনের সর্বোচ্চ ব্যস্ততার সময় যাচাইবিহীন পেমেন্ট প্ল্যাটফর্ম চালু করা পরিচালনাগত ঝুঁকিতে ভরপুর।',
      whyBn: 'বিপদ বা উদ্বেগে "পরিপূর্ণ" বোঝাতে "fraught with" ব্যবহৃত হয়।',
    },
  ],
  replete: [
    {
      en: 'Her historical biography is replete with previously unpublished letters, cabinet memos, and eyewitness diaries.',
      clozeEn: 'Her historical biography is _____ with previously unpublished letters, cabinet memos, and eyewitness diaries.',
      bn: 'তার লেখা ঐতিহাসিক জীবনীগ্রন্থটি আগে অপ্রকাশিত চিঠিপত্র, মন্ত্রিসভার নথি এবং প্রত্যক্ষদর্শীদের ডায়েরিতে ভরপুর।',
      whyBn: 'প্রচুর পরিমাণে সমৃদ্ধ বা পরিপূর্ণ বোঝাতে "replete with" ব্যবহৃত হয়।',
    },
  ],
  averse: [
    {
      en: 'Small family businesses are often averse to taking on high-interest debt during uncertain markets.',
      clozeEn: 'Small family businesses are often _____ to taking on high-interest debt during uncertain markets.',
      bn: 'অনিশ্চিত বাজার পরিস্থিতিতে ছোট পারিবারিক ব্যবসাগুলো সাধারণত উচ্চসুদে ঋণ নিতে অনাগ্রহী হয়।',
      whyBn: 'তীব্র অনিচ্ছা বা বিমুখতা বোঝাতে "averse to" ব্যবহৃত হয়।',
    },
  ],
  impervious: [
    {
      en: 'Because the outer shell is impervious to moisture, the expedition gear stayed dry through days of monsoon rain.',
      clozeEn: 'Because the outer shell is _____ to moisture, the expedition gear stayed dry through days of monsoon rain.',
      bn: 'বাইরের আবরণটি আর্দ্রতা অভেদ্য হওয়ায় টানা মৌসুমি বৃষ্টির মধ্যেও অভিযানের সরঞ্জাম শুকনো ছিল।',
      whyBn: 'যা ভেদ করা যায় না বা যা দ্বারা প্রভাবিত হয় না অর্থে "impervious to" সঠিক।',
    },
  ],
  conducive: [
    {
      en: 'Consistent lighting and minimal background noise create an atmosphere conducive to sustained reading.',
      clozeEn: 'Consistent lighting and minimal background noise create an atmosphere _____ to sustained reading.',
      bn: 'সুষম আলো এবং ন্যূনতম কোলাহল দীর্ঘক্ষণ মনোযোগ দিয়ে পড়ার জন্য অনুকূল পরিবেশ তৈরি করে।',
      whyBn: 'কোনো ভালো ফলাফলের জন্য "সহায়ক বা অনুকূল" বোঝাতে "conducive to" ব্যবহৃত হয়।',
    },
  ],
  cognizant: [
    {
      en: 'Board members must remain cognizant of shifting regulatory standards before approving overseas expansion.',
      clozeEn: 'Board members must remain _____ of shifting regulatory standards before approving overseas expansion.',
      bn: 'বিদেশি সম্প্রসারণ অনুমোদনের আগে পরিচালনা পর্ষদের সদস্যদের পরিবর্তিত নিয়ন্ত্রক মানদণ্ড সম্পর্কে সচেতন থাকতে হবে।',
      whyBn: 'কোনো বিষয় সম্পর্কে "সচেতন বা অবগত" বোঝাতে "cognizant of" ব্যবহৃত হয়।',
    },
  ],
  amenable: [
    {
      en: 'Seeing the updated budget projections, the committee became amenable to extending the submission deadline.',
      clozeEn: 'Seeing the updated budget projections, the committee became _____ to extending the submission deadline.',
      bn: 'হালনাগাদ বাজেট প্রাক্কলন দেখার পর কমিটি জমা দেওয়ার সময়সীমা বাড়াতে নমনীয় ও সম্মত হলো।',
      whyBn: 'যুক্তি বা পরামর্শে "সম্মত হতে প্রস্তুত বা নমনীয়" অর্থে "amenable to" ব্যবহৃত হয়।',
    },
  ],
  oblivious: [
    {
      en: 'Completely absorbed in debugging the telemetry script, the engineer was oblivious to the thunderstorm outside.',
      clozeEn: 'Completely absorbed in debugging the telemetry script, the engineer was _____ to the thunderstorm outside.',
      bn: 'টেলিমেট্রি স্ক্রিপ্টের ত্রুটি সারাতে সম্পূর্ণ মগ্ন থাকায় প্রকৌশলী বাইরের ঝড়বৃষ্টি সম্পর্কে একদমই বেখবর ছিলেন।',
      whyBn: 'চারপাশের ঘটনা সম্পর্কে "অসচেতন বা উদাসীন" বোঝাতে "oblivious to" ব্যবহৃত হয়।',
    },
  ],
  prone: [
    {
      en: 'Unpaved mountain roads are particularly prone to landslides after heavy summer downpours.',
      clozeEn: 'Unpaved mountain roads are particularly _____ to landslides after heavy summer downpours.',
      bn: 'গ্রীষ্মের প্রবল বর্ষণের পর কাঁচা পাহাড়ি রাস্তাগুলোতে ভূমিধসের প্রবণতা বিশেষভাবে বেশি থাকে।',
      whyBn: 'অপ্রীতিকর কিছু ঘটার "প্রবণতা আছে এমন" অর্থে "prone to" ব্যবহৃত হয়।',
    },
  ],
  redolent: [
    {
      en: 'As dusk settled over the courtyard, the garden air grew redolent of jasmine and damp earth.',
      clozeEn: 'As dusk settled over the courtyard, the garden air grew _____ of jasmine and damp earth.',
      bn: 'উঠোনে সন্ধ্যা নামতেই বাগানের বাতাস জুঁই ফুল এবং ভেজা মাটির সুবাসে ভরে উঠল।',
      whyBn: 'সুগন্ধ বা স্মৃতি জাগানিয়া গন্ধে ভরা বোঝাতে "redolent of" ব্যবহৃত হয়।',
    },
  ],
  privy: [
    {
      en: 'Only three senior legal advisers were privy to the confidential merger terms before the press briefing.',
      clozeEn: 'Only three senior legal advisers were _____ to the confidential merger terms before the press briefing.',
      bn: 'সংবাদ সম্মেলনের আগে কেবল তিনজন জ্যেষ্ঠ আইন উপদেষ্টা গোপন একীভূতকরণ শর্তগুলো জানতেন।',
      whyBn: 'গোপন তথ্য বা পরিকল্পনার অংশীদার হওয়া বোঝাতে "privy to" ব্যবহৃত হয়।',
    },
  ],
  itinerary: [
    {
      en: 'Our updated travel itinerary allocates two full days in Sylhet before the train departs for Chattogram.',
      clozeEn: 'Our updated travel _____ allocates two full days in Sylhet before the train departs for Chattogram.',
      bn: 'আমাদের হালনাগাদ ভ্রমণসূচিতে চট্টগ্রামের ট্রেন ছাড়ার আগে সিলেটে পুরো দুই দিন বরাদ্দ রাখা হয়েছে।',
      whyBn: 'ভ্রমণের বিস্তারিত সময়সূচি ও রুট বোঝাতে "itinerary" ব্যবহৃত হয়।',
    },
  ],
  panacea: [
    {
      en: 'While digital classrooms expand access, technology alone is no panacea for chronic shortages of trained teachers.',
      clozeEn: 'While digital classrooms expand access, technology alone is no _____ for chronic shortages of trained teachers.',
      bn: 'ডিজিটাল শ্রেণিকক্ষ সুযোগ বাড়ালেও প্রশিক্ষিত শিক্ষকের দীর্ঘমেয়াদি সংকটের জন্য প্রযুক্তি একাই সর্বরোগহরা সমাধান নয়।',
      whyBn: 'সব সমস্যার একক মহৌষধ বা সর্বরোগহরা সমাধান বোঝাতে "panacea" ব্যবহৃত হয়।',
    },
  ],
  arbiter: [
    {
      en: 'Both labor representatives and factory owners agreed to accept the retired judge as an impartial arbiter.',
      clozeEn: 'Both labor representatives and factory owners agreed to accept the retired judge as the final _____ of the dispute.',
      bn: 'শ্রমিক প্রতিনিধি এবং কারখানা মালিক উভয়ই অবসরপ্রাপ্ত বিচারপতিকে বিরোধ নিষ্পত্তির নিরপেক্ষ সালিশ হিসেবে মেনে নিতে সম্মত হলেন।',
      whyBn: 'বিবাদ মীমাংসা করার চূড়ান্ত ক্ষমতাধর মধ্যস্থতাকারী বা সালিশ অর্থে "arbiter" সঠিক।',
    },
  ],
  fatalist: [
    {
      en: 'Although he was not ordinarily a fatalist, the repeated crop failures made him feel that outcomes lay beyond his control.',
      clozeEn: 'Although he was not ordinarily a _____, the repeated crop failures made him feel that outcomes lay beyond human control.',
      bn: 'সাধারণত তিনি অদৃষ্টবাদী না হলেও বারবার ফসলহানির কারণে তার মনে হতে লাগল যে ফলাফল মানুষের নিয়ন্ত্রণের বাইরে।',
      whyBn: 'সবকিছু ভাগ্যের পূর্বনির্ধারিত বলে বিশ্বাসকারী মানুষ বোঝাতে "fatalist" ব্যবহৃত হয়।',
    },
  ],
  pedant: [
    {
      en: 'Instead of engaging with the essay’s central thesis, the pedant spent twenty minutes lecturing on minor comma placement.',
      clozeEn: 'Instead of engaging with the essay’s central thesis, the _____ spent twenty minutes lecturing on minor comma placement.',
      bn: 'প্রবন্ধের মূল বক্তব্য নিয়ে আলোচনা না করে সেই পাণ্ডিত্যাভিমানী ব্যক্তি সামান্য কমার অবস্থান নিয়ে বিশ মিনিট ধরে বক্তৃতা দিলেন।',
      whyBn: 'অর্থহীন খুঁটিনাটি নিয়ম নিয়ে বাড়াবাড়ি করা মানুষ বোঝাতে "pedant" সঠিক।',
    },
  ],
  pedestrian: [
    {
      en: 'Critics found the screenplay rather pedestrian, relying on predictable dialogue rather than genuine character tension.',
      clozeEn: 'Critics found the screenplay rather _____, relying on predictable dialogue rather than genuine character tension.',
      bn: 'সমালোচকদের কাছে চিত্রনাট্যটি বেশ গতানুগতিক ও বৈচিত্র্যহীন মনে হয়েছিল, কারণ এতে বাস্তব নাটকীয়তার বদলে চেনা সংলাপই বেশি ছিল।',
      whyBn: 'বিশেষণ হিসেবে "pedestrian" অর্থ কল্পনাশক্তিহীন, সাদামাটা বা গতানুগতিক।',
    },
  ],
  fresco: [
    {
      en: 'Conservators carefully cleaned layers of soot off the sixteenth-century ceiling fresco to restore its original pigments.',
      clozeEn: 'Conservators carefully cleaned layers of soot off the sixteenth-century ceiling _____ to restore its original pigments.',
      bn: 'সংরক্ষকেরা আসল রঙ ফিরিয়ে আনতে ষোড়শ শতাব্দীর ছাদের দেয়ালচিত্র থেকে সাবধানে কালির স্তর পরিষ্কার করলেন।',
      whyBn: 'ভেজা প্লাস্টারের ওপর আঁকা ঐতিহ্যবাহী দেয়ালচিত্র বোঝাতে "fresco" ব্যবহৃত হয়।',
    },
  ],
  lull: [
    {
      en: 'Merchants used the brief afternoon lull between monsoon squalls to secure loose shutters along the market lane.',
      clozeEn: 'Merchants used the brief afternoon _____ between monsoon squalls to secure loose shutters along the market lane.',
      bn: 'মৌসুমি দমকা বাতাসের মাঝের বিকেলের স্বল্পস্থায়ী প্রশান্তির সুযোগে ব্যবসায়ীরা বাজারের গলির আলগা ঝাঁপগুলো বেঁধে নিলেন।',
      whyBn: 'ঝড় বা কোলাহলের মাঝখানে সাময়িক শান্ত বিরতি বোঝাতে "lull" ব্যবহৃত হয়।',
    },
  ],
  polemic: [
    {
      en: 'His latest book reads less like balanced history and more like a fierce polemic against unregulated monopolies.',
      clozeEn: 'His latest book reads less like balanced history and more like a fierce _____ against unregulated monopolies.',
      bn: 'তার সাম্প্রতিক বইটি ভারসাম্যপূর্ণ ইতিহাসের চেয়ে অনিয়ন্ত্রিত একচেটিয়া ব্যবসার বিরুদ্ধে তীব্র আক্রমণাত্মক বিতর্কের মতো শোনায়।',
      whyBn: 'কোনো মত বা ব্যবস্থার বিরুদ্ধে জোরালো লিখিত বা মৌখিক আক্রমণ বোঝাতে "polemic" ব্যবহৃত হয়।',
    },
  ],
  redeem: [
    {
      en: 'After missing two crucial deadlines, the analyst worked tirelessly on the audit to redeem his professional reputation.',
      clozeEn: 'After missing two crucial deadlines, the analyst worked tirelessly on the audit to _____ his professional reputation.',
      bn: 'দুটি গুরুত্বপূর্ণ সময়সীমা মিস করার পর বিশ্লেষক নিজের পেশাগত সুনাম পুনরুদ্ধারের জন্য নিরীক্ষা কাজে অক্লান্ত পরিশ্রম করলেন।',
      whyBn: 'হারানো সম্মান বা ব্যর্থতা পুষিয়ে পুনরায় মর্যাদা ফিরিয়ে আনা অর্থে "redeem" সঠিক।',
    },
  ],
  litany: [
    {
      en: 'Whenever the regional train arrived late, commuters recited a familiar litany of complaints about neglected signaling equipment.',
      clozeEn: 'Whenever the regional train arrived late, commuters recited a familiar _____ of complaints about neglected signaling equipment.',
      bn: 'আঞ্চলিক ট্রেন দেরি করলেই যাত্রীরা অবহেলিত সিগন্যাল ব্যবস্থা নিয়ে পরিচিত এক দীর্ঘ অভিযোগের ফিরিস্তি শোনাতেন।',
      whyBn: 'বিরক্তিকর বা দীর্ঘ পুনরাবৃত্তিমূলক তালিকা/ফিরিস্তি অর্থে "litany" ব্যবহৃত হয়।',
    },
  ],
  vilify: [
    {
      en: 'Rather than debating the tax policy on its merits, rival commentators chose to vilify the economist in personal terms.',
      clozeEn: 'Rather than debating the tax policy on its merits, rival commentators chose to _____ the economist in personal terms.',
      bn: 'কর নীতির গুণাগুণ নিয়ে বিতর্ক করার বদলে প্রতিদ্বন্দ্বী ভাষ্যকারেরা ব্যক্তিগত আক্রমণ করে অর্থনীতিবিদটির চরিত্রহননের পথ বেছে নিলেন।',
      whyBn: 'কাউকে হেয় প্রতিপন্ন করতে বিদ্বেষপূর্ণভাবে নিন্দা বা কুৎসা রটনা করা বোঝাতে "vilify" ব্যবহৃত হয়।',
    },
  ],
  abate: [
    {
      en: 'Emergency crews waited for the floodwaters to abate before inspecting the damaged river embankment.',
      clozeEn: 'Emergency crews waited for the floodwaters to _____ before inspecting the damaged river embankment.',
      bn: 'ক্ষতিগ্রস্ত নদীতীরের বাঁধ পরিদর্শনের আগে জরুরি উদ্ধারকর্মীরা বন্যার পানি কমার জন্য অপেক্ষা করছিলেন।',
      whyBn: 'তীব্রতা বা পরিমাণ ধীরে ধীরে কমে আসা বা প্রশমিত হওয়া বোঝাতে "abate" ব্যবহৃত হয়।',
    },
    {
      en: 'Public anxiety began to abate once the central bank guaranteed that small deposits remained fully protected.',
      clozeEn: 'Public anxiety began to _____ once the central bank guaranteed that small deposits remained fully protected.',
      bn: 'কেন্দ্রীয় ব্যাংক ক্ষুদ্র আমানত সম্পূর্ণ সুরক্ষিত থাকার নিশ্চয়তা দেওয়ার পর জনসাধারণের উদ্বেগ কমতে শুরু করে।',
      whyBn: 'ভয় বা অস্থিরতা প্রশমিত হওয়া বোঝাতে "abate" প্রাকৃতিকভাবে মানানসই।',
    },
  ],
  abdicate: [
    {
      en: 'Facing mounting pressure over the financial scandal, the board chairman chose to abdicate his leadership role rather than prolong the crisis.',
      clozeEn: 'Facing mounting pressure over the financial scandal, the board chairman chose to _____ his leadership role rather than prolong the crisis.',
      bn: 'আর্থিক কেলেঙ্কারি নিয়ে ক্রমবর্ধমান চাপের মুখে পর্ষদ চেয়ারম্যান সংকট দীর্ঘায়িত না করে নেতৃত্বের পদ ত্যাগ করার সিদ্ধান্ত নিলেন।',
      whyBn: 'উচ্চ পদ, ক্ষমতা বা দায়িত্ব আনুষ্ঠানিকভাবে ত্যাগ করা বোঝাতে "abdicate" ব্যবহৃত হয়।',
    },
  ],
  abhor: [
    {
      en: 'Historians who value primary evidence abhor the practice of altering archival quotes to fit a modern narrative.',
      clozeEn: 'Historians who value primary evidence _____ the practice of altering archival quotes to fit a modern narrative.',
      bn: 'প্রাথমিক তথ্য-প্রমাণকে মূল্য দেন এমন ইতিহাসবিদেরা আধুনিক বয়ানের সাথে মেলাতে নথিপত্রের উদ্ধৃতি বিকৃত করার প্রবণতাকে তীব্রভাবে ঘৃণা করেন।',
      whyBn: 'গভীর ঘৃণা বা তীব্র অপছন্দ প্রকাশ করতে "abhor" ব্যবহৃত হয়।',
    },
  ],
  abstain: [
    {
      en: 'Because three board members held shares in the bidding firm, they decided to abstain from voting on the contract.',
      clozeEn: 'Because three board members held shares in the bidding firm, they decided to _____ from voting on the contract.',
      bn: 'দরপত্রদাতা প্রতিষ্ঠানে শেয়ার থাকায় পর্ষদের তিনজন সদস্য চুক্তিটির ওপর ভোট দেওয়া থেকে বিরত থাকার সিদ্ধান্ত নেন।',
      whyBn: 'স্বেচ্ছায় কোনো কাজ বা ভোটদান থেকে নিজেকে বিরত রাখা বোঝাতে "abstain" সঠিক।',
    },
  ],
  accolade: [
    {
      en: 'Despite winning numerous literary accolades, the novelist preferred working quietly in her hometown library.',
      clozeEn: 'Receiving her highest national _____ never tempted the novelist away from her quiet hometown library.',
      bn: 'সর্বোচ্চ জাতীয় সম্মাননা ও পুরস্কার লাভ করার পরও ঔপন্যাসিক নিজের শহরের নীরব গ্রন্থাগার ছেড়ে যাননি।',
      whyBn: 'কৃতিত্বের স্বীকৃতিস্বরূপ প্রাপ্ত সম্মাননা বা পুরস্কার বোঝাতে "accolade" ব্যবহৃত হয়।',
    },
  ],
  acerbic: [
    {
      en: 'Though his acerbic theater reviews made actors wince, readers admired how sharply he pinpointed weak dialogue.',
      clozeEn: 'Though his _____ theater reviews made actors wince, readers admired how sharply he pinpointed weak dialogue.',
      bn: 'তার তীক্ষ্ণ ও কটু নাট্যসমালোচনা অভিনেতাদের অস্বস্তিতে ফেললেও দুর্বল সংলাপ চিহ্নিত করার সূক্ষ্মতা পাঠকেরা প্রশংসা করতেন।',
      whyBn: 'ভাষা বা মন্তব্যে তীব্র শ্লেষ ও ঝাঁঝ বোঝাতে "acerbic" ব্যবহৃত হয়।',
    },
  ],
  acquiesce: [
    {
      en: 'Exhausted by months of stalemate, the regional delegates decided to acquiesce in the revised tariff schedule.',
      clozeEn: 'Exhausted by months of stalemate, the regional delegates decided to _____ in the revised tariff schedule.',
      bn: 'মাসের পর মাস অচলাবস্থায় ক্লান্ত হয়ে আঞ্চলিক প্রতিনিধিরা সংশোধিত শুল্ক তালিকাটি নীরবে মেনে নেওয়ার সিদ্ধান্ত নিলেন।',
      whyBn: 'প্রবল উৎসাহ ছাড়াই অনিচ্ছাসত্ত্বেও মেনে নেওয়া বা সম্মতি দেওয়া বোঝাতে "acquiesce" সঠিক।',
    },
  ],
  acrimony: [
    {
      en: 'Unlike earlier budget hearings marked by bitter acrimony, this year’s session proceeded in calm, constructive tones.',
      clozeEn: 'Unlike earlier budget hearings marked by bitter _____, this year’s session proceeded in calm, constructive tones.',
      bn: 'আগের তিক্ত বিদ্বেষপূর্ণ বাজেট শুনানির বিপরীতে এ বছরের অধিবেশন শান্ত ও গঠনমূলক পরিবেশে পরিচালিত হয়েছে।',
      whyBn: 'কথাবার্তা বা সম্পর্কের তীব্র তিক্ততা ও বিদ্বেষ বোঝাতে "acrimony" ব্যবহৃত হয়।',
    },
  ],
  adamant: [
    {
      en: 'Even after alternative routes were proposed, the safety inspector remained adamant about closing the damaged bridge.',
      clozeEn: 'Even after alternative routes were proposed, the safety inspector remained _____ about closing the damaged bridge.',
      bn: 'বিকল্প পথের প্রস্তাব দেওয়ার পরও নিরাপত্তা পরিদর্শক ক্ষতিগ্রস্ত সেতুটি বন্ধ রাখার ব্যাপারে অনড় ছিলেন।',
      whyBn: 'কোনো সিদ্ধান্তে একচুলও নড়তে না চাওয়া বা দৃঢ়প্রতিজ্ঞ থাকা বোঝাতে "adamant" ব্যবহৃত হয়।',
    },
  ],
  adept: [
    {
      en: 'Having worked on three rescue missions, the coordinator was adept at organizing emergency supplies under tight deadlines.',
      clozeEn: 'Having worked on three rescue missions, the coordinator was _____ at organizing emergency supplies under tight deadlines.',
      bn: 'তিনটি উদ্ধার অভিযানে কাজ করার অভিজ্ঞতা থাকায় সমন্বয়ক স্বল্প সময়ে জরুরি ত্রাণসামগ্রী গুছিয়ে নিতে অত্যন্ত দক্ষ ছিলেন।',
      whyBn: 'কোনো কাজে বিশেষ পারদর্শী বা নিপুণ বোঝাতে "adept at" সঠিক।',
    },
  ],
  admonish: [
    {
      en: 'The senior editor gently admonished the young reporter for citing an unverified rumor without calling a second source.',
      clozeEn: 'The senior editor had to _____ the young reporter for citing an unverified rumor without calling a second source.',
      bn: 'দ্বিতীয় কোনো সূত্র যাচাই না করেই অসমর্থিত গুজব উদ্ধৃত করায় জ্যেষ্ঠ সম্পাদক তরুণ প্রতিবেদককে সতর্ক ও মৃদু তিরস্কার করতে বাধ্য হলেন।',
      whyBn: 'দায়িত্বশীলভাবে ভুল ধরিয়ে দিয়ে সতর্ক বা তিরস্কার করা বোঝাতে "admonish" ব্যবহৃত হয়।',
    },
  ],
  adroit: [
    {
      en: 'With adroit questioning, the mediator guided both feuding departments toward a workable compromise within an hour.',
      clozeEn: 'With _____ questioning, the mediator guided both feuding departments toward a workable compromise within an hour.',
      bn: 'চতুর ও সুনিপুণ প্রশ্নোত্তরের মাধ্যমে মধ্যস্থতাকারী এক ঘণ্টার মধ্যেই বিবাদমান দুই বিভাগকে কার্যকর সমঝোতায় নিয়ে এলেন।',
      whyBn: 'জটিল পরিস্থিতি সামাল দেওয়ায় বুদ্ধিমত্তাপূর্ণ দক্ষতা বোঝাতে "adroit" সঠিক।',
    },
  ],
  adversity: [
    {
      en: 'Growing up in financial adversity taught the siblings how to pool scarce resources and plan ahead.',
      clozeEn: 'Growing up in financial _____ taught the siblings how to pool scarce resources and plan ahead.',
      bn: 'আর্থিক দুর্দশার মধ্যে বেড়ে ওঠা ভাইবোনদের শিখিয়েছিল কীভাবে সীমিত সম্পদ একত্র করে দূরদর্শী পরিকল্পনা করতে হয়।',
      whyBn: 'প্রতিকূল পরিস্থিতি বা দুর্দশা বোঝাতে "adversity" ব্যবহৃত হয়।',
    },
  ],
  advocate: [
    {
      en: 'Urban planners increasingly advocate wider shaded walkways to encourage public transit use in humid cities.',
      clozeEn: 'Urban planners increasingly _____ wider shaded walkways to encourage public transit use in humid cities.',
      bn: 'আর্দ্র শহরগুলোতে গণপরিবহন ব্যবহারে উৎসাহিত করতে নগর পরিকল্পনাবিদেরা ক্রমেই প্রশস্ত ছায়াযুক্ত হাঁটাপথের পক্ষে সওয়াল করছেন।',
      whyBn: 'কোনো নীতি বা প্রস্তাবের পক্ষে প্রকাশ্যে সমর্থন জানানো বোঝাতে "advocate" ব্যবহৃত হয়।',
    },
  ],
  aesthetic: [
    {
      en: 'The museum wing balances structural durability with a minimalist aesthetic inspired by traditional terracotta brickwork.',
      clozeEn: 'The museum wing balances structural durability with clean _____ proportions inspired by traditional terracotta brickwork.',
      bn: 'জাদুঘরের অংশটি ঐতিহ্যবাহী পোড়ামাটির ইটের নকশা থেকে অনুপ্রাণিত পরিচ্ছন্ন নান্দনিক অনুপাতের সাথে কাঠামোগত স্থায়িত্বের সমন্বয় ঘটিয়েছে।',
      whyBn: 'শিল্প ও সৌন্দর্যবোধ সংক্রান্ত গুণ বোঝাতে "aesthetic" ব্যবহৃত হয়।',
    },
  ],
  affable: [
    {
      en: 'Despite holding the institute’s highest post, the director remained affable and chatted easily with first-year fellows.',
      clozeEn: 'Despite holding the institute’s highest post, the director remained _____ and chatted easily with first-year fellows.',
      bn: 'প্রতিষ্ঠানের সর্বোচ্চ পদে আসীন থাকা সত্ত্বেও পরিচালক মিশুক ও অমায়িক ছিলেন এবং প্রথম বর্ষের গবেষকদের সাথে সহজেই গল্প করতেন।',
      whyBn: 'সহজে কথা বলা যায় এমন বন্ধুত্বপূর্ণ ও অমায়িক স্বভাব বোঝাতে "affable" সঠিক।',
    },
  ],
  alleviate: [
    {
      en: 'Installing neighborhood water filtration kiosks helped alleviate seasonal shortages across three densely populated wards.',
      clozeEn: 'Installing neighborhood water filtration kiosks helped _____ seasonal shortages across three densely populated wards.',
      bn: 'পাড়ায় পাড়ায় পানি পরিশোধন বুথ স্থাপন তিনটি ঘনবসতিপূর্ণ ওয়ার্ডে মৌসুমি সংকট লাঘব করতে সাহায্য করেছে।',
      whyBn: 'কষ্ট, ঘাটতি বা যন্ত্রণার তীব্রতা কমানো বোঝাতে "alleviate" ব্যবহৃত হয়।',
    },
  ],
  aloof: [
    {
      en: 'While colleagues mingled around the coffee table, the newly hired auditor stayed aloof in the corner reviewing spreadsheets.',
      clozeEn: 'While colleagues mingled around the coffee table, the newly hired auditor stayed _____ in the corner reviewing spreadsheets.',
      bn: 'সহকর্মীরা কফি টেবিলের চারপাশে গল্পে মেতে উঠলেও নতুন নিযুক্ত নিরীক্ষক কোণায় নির্লিপ্ত ও দূরত্ব বজায় রেখে স্প্রেডশিট দেখছিলেন।',
      whyBn: 'অন্যদের সাথে না মিশে মানসিক বা সামাজিক দূরত্ব বজায় রাখা অর্থে "aloof" ব্যবহৃত হয়।',
    },
  ],
  ambiguous: [
    {
      en: 'Because the delivery clause used ambiguous phrasing, both supplier and buyer interpreted the deadline differently.',
      clozeEn: 'Because the delivery clause used _____ phrasing, both supplier and buyer interpreted the deadline differently.',
      bn: 'সরবরাহ শর্তে দ্ব্যর্থবোধক বাক্য ব্যবহার করায় সরবরাহকারী ও ক্রেতা উভয়েই সময়সীমার ভিন্ন ভিন্ন ব্যাখ্যা করেছিলেন।',
      whyBn: 'একাধিক অর্থ হতে পারে এমন অস্পষ্ট বা দ্ব্যর্থবোধক বক্তব্য বোঝাতে "ambiguous" ব্যবহৃত হয়।',
    },
  ],
  ambivalent: [
    {
      en: 'Many residents felt ambivalent about the new highway: it shortened commutes yet increased traffic noise.',
      clozeEn: 'Many residents felt _____ about the new highway: it shortened commutes yet increased traffic noise.',
      bn: 'নতুন মহাসড়ক নিয়ে অনেক বাসিন্দাই মিশ্র ও দ্বিধাগ্রস্ত অনুভূতিতে ভুগছিলেন—এটি যাতায়াতের সময় কমালেও যানবাহনের শব্দ বাড়িয়েছে।',
      whyBn: 'একই বিষয়ে ভালো ও মন্দ উভয় ধরনের পরস্পরবিরোধী অনুভূতি থাকা অর্থে "ambivalent" সঠিক।',
    },
  ],
  ameliorate: [
    {
      en: 'Expanding rural cold-storage facilities helped ameliorate post-harvest losses for small vegetable growers.',
      clozeEn: 'Expanding rural cold-storage facilities helped _____ post-harvest losses for small vegetable growers.',
      bn: 'গ্রামীণ হিমাগার সুবিধা সম্প্রসারণ ক্ষুদ্র সবজি চাষিদের ফসল তোলার পরের ক্ষতি কমাতে ও পরিস্থিতির উন্নতি ঘটাতে সাহায্য করেছে।',
      whyBn: 'খারাপ বা অসন্তোষজনক পরিস্থিতিকে আরও ভালো অবস্থায় নিয়ে আসা বোঝাতে "ameliorate" ব্যবহৃত হয়।',
    },
  ],
  anachronism: [
    {
      en: 'Seeing a wristwatch on an ancient Roman senator in the film felt like a glaring historical anachronism.',
      clozeEn: 'Seeing a wristwatch on an ancient Roman senator in the film felt like some kind of historical _____.',
      bn: 'চলচ্চিত্রে প্রাচীন রোমান সিনেটরের হাতে হাতঘড়ি দেখতে পাওয়াটা স্পষ্ট একটি কালবিরোধী অসঙ্গতি মনে হয়েছিল।',
      whyBn: 'যে বস্তু বা প্রথা সেই ঐতিহাসিক সময়ের নয় তাকে "anachronism" বলে।',
    },
  ],
  animosity: [
    {
      en: 'Years of fair collaboration gradually dissolved the lingering animosity between the two rival engineering guilds.',
      clozeEn: 'Years of fair collaboration gradually dissolved the lingering _____ between the two rival engineering guilds.',
      bn: 'বছরের পর বছর ন্যায্য সহযোগিতা দুই প্রতিদ্বন্দ্বী প্রকৌশল সংগঠনের মধ্যে জমে থাকা বিদ্বেষ ধীরে ধীরে দূর করে দিয়েছে।',
      whyBn: 'তীব্র শত্রুতা ও বিদ্বেষমূলক মনোভাব বোঝাতে "animosity" ব্যবহৃত হয়।',
    },
  ],
  anomaly: [
    {
      en: 'Astronomers noticed a brief gravitational anomaly in the orbit data that standard models could not yet explain.',
      clozeEn: 'Astronomers noticed one unexpected orbital _____ in the telemetry data that standard models could not yet explain.',
      bn: 'জ্যোতির্বিজ্ঞানীরা টেলিমেট্রি তথ্যে একটি অপ্রত্যাশিত কক্ষপথীয় ব্যতিক্রম লক্ষ্য করেছেন যা প্রচলিত মডেলে এখনো ব্যাখ্যা করা যায়নি।',
      whyBn: 'সাধারণ নিয়ম বা প্রত্যাশিত ধারার বাইরে ব্যতিক্রমী ঘটনা বোঝাতে "anomaly" সঠিক।',
    },
  ],
  apathy: [
    {
      en: 'Low voter turnout reflected widespread civic apathy after repeated promises of municipal reform went unfulfilled.',
      clozeEn: 'Low voter turnout reflected widespread civic _____ after repeated promises of municipal reform went unfulfilled.',
      bn: 'পৌর সংস্কারের বারবার দেওয়া প্রতিশ্রুতি পূরণ না হওয়ায় কম ভোটার উপস্থিতি মানুষের ব্যাপক নাগরিক উদাসীনতাই ফুটিয়ে তুলেছে।',
      whyBn: 'আগ্রহ, উৎসাহ বা উদ্বেগের সম্পূর্ণ অভাব বোঝাতে "apathy" ব্যবহৃত হয়।',
    },
  ],
  appease: [
    {
      en: 'To appease frustrated commuters, the transit authority added six express buses during morning rush hours.',
      clozeEn: 'To _____ frustrated commuters, the transit authority added six express buses during morning rush hours.',
      bn: 'ক্ষুব্ধ যাত্রীদের শান্ত ও সন্তুষ্ট করতে পরিবহন কর্তৃপক্ষ সকালের ব্যস্ত সময়ে ছয়টি এক্সপ্রেস বাস বাড়িয়েছে।',
      whyBn: 'ক্ষুব্ধ পক্ষের দাবি মিটিয়ে বা ছাড় দিয়ে শান্ত করা অর্থে "appease" ব্যবহৃত হয়।',
    },
  ],
  arduous: [
    {
      en: 'Mapping the flood-damaged mountain trails proved an arduous task that required teams to carry gear on foot for miles.',
      clozeEn: 'Mapping the flood-damaged mountain trails proved quite _____ because teams had to carry gear on foot for miles.',
      bn: 'বন্যায় ক্ষতিগ্রস্ত পাহাড়ি পথের মানচিত্র তৈরি করা বেশ শ্রমসাধ্য কাজ প্রমাণিত হয়েছিল, কারণ দলগুলোকে মাইলের পর মাইল হেঁটে সরঞ্জাম বইতে হয়েছিল।',
      whyBn: 'অত্যন্ত কষ্টসাধ্য ও প্রবল পরিশ্রম দাবি করে এমন কাজ বোঝাতে "arduous" ব্যবহৃত হয়।',
    },
  ],
  articulate: [
    {
      en: 'During the televised panel, the young climate researcher proved remarkably articulate, explaining complex sea-level models clearly.',
      clozeEn: 'During the televised panel, the young climate researcher proved remarkably _____, explaining complex sea-level models clearly.',
      bn: 'টেলিভিশনের আলোচনায় তরুণ জলবায়ু গবেষক অসাধারণ স্পষ্টভাষী ছিলেন এবং জটিল সমুদ্রপৃষ্ঠের মডেল পরিষ্কারভাবে ব্যাখ্যা করেছিলেন।',
      whyBn: 'জটিল ভাব স্পষ্ট, প্রাঞ্জল ও সাবলীলভাবে প্রকাশ করতে সক্ষম অর্থে "articulate" সঠিক।',
    },
  ],
  ascetic: [
    {
      en: 'Even after gaining international fame, the philosopher kept his ascetic routine of simple meals, bare rooms, and dawn walks.',
      clozeEn: 'Even after gaining international fame, the philosopher kept his _____ routine of simple meals, bare rooms, and dawn walks.',
      bn: 'আন্তর্জাতিক খ্যাতি পাওয়ার পরও দার্শনিক সাদাসিধে খাবার, অনাড়ম্বর কক্ষ এবং ভোরের হাঁটার সংযমী ও ত্যাগী জীবনযাপন ধরে রেখেছিলেন।',
      whyBn: 'ভোগ-বিলাস বর্জন করে কঠোর আত্মসংযমী জীবনযাপন বোঝাতে "ascetic" ব্যবহৃত হয়।',
    },
  ],
  assiduous: [
    {
      en: 'Through assiduous archival work over five winters, she reconstructed the forgotten trade routes between river ports.',
      clozeEn: 'Through _____ archival work over five winters, she reconstructed the forgotten trade routes between river ports.',
      bn: 'পাঁচটি শীতকাল ধরে অধ্যবসায় ও নিরলস নিষ্ঠায় নথিপত্র ঘেঁটে তিনি নদীবন্দরগুলোর বিস্মৃত বাণিজ্যপথ পুনরুদ্ধার করেন।',
      whyBn: 'নিরবচ্ছিন্ন মনোযোগ ও কঠোর পরিশ্রম বোঝাতে "assiduous" ব্যবহৃত হয়।',
    },
  ],
  assuage: [
    {
      en: 'Clear test schedules and transparent grading rubrics did much to assuage students’ anxiety before finals.',
      clozeEn: 'Clear test schedules and transparent grading rubrics did much to _____ students’ anxiety before finals.',
      bn: 'সুস্পষ্ট পরীক্ষার সময়সূচি এবং স্বচ্ছ মূল্যায়ন নির্দেশিকা চূড়ান্ত পরীক্ষার আগে শিক্ষার্থীদের উদ্বেগ প্রশমিত করতে অনেক সহায়তা করেছে।',
      whyBn: 'মনের উদ্বেগ, ভয় বা তীব্র আবেগ প্রশমিত করা অর্থে "assuage" ব্যবহৃত হয়।',
    },
  ],
  astute: [
    {
      en: 'An astute negotiator notices not only what opponents demand aloud, but also what they quietly avoid mentioning.',
      clozeEn: 'Her _____ questioning uncovered not only what opponents demanded aloud, but also what they quietly avoided mentioning.',
      bn: 'তার তীক্ষ্ণ ও বিচক্ষণ প্রশ্নোত্তর কেবল প্রতিপক্ষের প্রকাশ্য দাবিই নয়, তারা যা নীরবে এড়িয়ে যাচ্ছিল সেটিও উন্মোচন করে দিয়েছিল।',
      whyBn: 'পরিস্থিতি দ্রুত ও গভীরভাবে বুঝে নেওয়ার চতুর বিচক্ষণতা বোঝাতে "astute" সঠিক।',
    },
  ],
  audacious: [
    {
      en: 'Critics initially doubted the audacious plan to power the entire island ferry fleet solely with solar batteries.',
      clozeEn: 'Critics initially doubted the _____ plan to power the entire island ferry fleet solely with solar batteries.',
      bn: 'সমালোচকেরা শুরুতে পুরো দ্বীপের ফেরি বহরকে কেবল সৌর ব্যাটারিতে চালানোর দুঃসাহসী পরিকল্পনাটি নিয়ে সন্দিহান ছিলেন।',
      whyBn: 'প্রচলিত সীমা ছাড়িয়ে যাওয়া সাহসী ও ঝুঁকিপূর্ণ উদ্যোগ বোঝাতে "audacious" ব্যবহৃত হয়।',
    },
  ],
  augment: [
    {
      en: 'Community volunteers planted drought-resistant shrubs to augment existing coastal windbreaks.',
      clozeEn: 'Community volunteers planted drought-resistant shrubs to _____ existing coastal windbreaks.',
      bn: 'বিদ্যমান উপকূলীয় বায়ু-প্রতিরোধ বেষ্টনী আরও সমৃদ্ধ ও শক্তিশালী করতে স্থানীয় স্বেচ্ছাসেবকেরা খরা-সহিষ্ণু গুল্ম রোপণ করেছেন।',
      whyBn: 'বিদ্যমান পরিমাণ বা শক্তি বাড়িয়ে আরও সমৃদ্ধ করা বোঝাতে "augment" ব্যবহৃত হয়।',
    },
  ],
  auspicious: [
    {
      en: 'Strong pre-orders and clear shipping lanes gave the new bookshop an auspicious start in its first quarter.',
      clozeEn: 'Strong pre-orders and clear shipping lanes gave the new bookshop quite _____ conditions in its first quarter.',
      bn: 'ব্যাপক অগ্রিম চাহিদা এবং নির্বিঘ্ন পরিবহন ব্যবস্থা প্রথম প্রান্তিকে নতুন বইয়ের দোকানটিকে শুভ ও আশাপ্রদ সূচনা এনে দিয়েছে।',
      whyBn: 'ভবিষ্যৎ সাফল্যের শুভ ও অনুকূল লক্ষণ বোঝাতে "auspicious" ব্যবহৃত হয়।',
    },
  ],
  austere: [
    {
      en: 'Designed for practical study rather than luxury, the mountain monastery featured austere stone halls and narrow benches.',
      clozeEn: 'Designed for practical study rather than luxury, the mountain monastery featured _____ stone halls and narrow benches.',
      bn: 'বিলাসিতার বদলে বাস্তব অধ্যয়নের জন্য নির্মিত পাহাড়ি মঠটিতে ছিল অনাড়ম্বর ও কঠোর সাদামাটা পাথরের হলঘর এবং সরু বেঞ্চ।',
      whyBn: 'অলংকার ও বিলাসবর্জিত সাদামাটা বা কঠোর গাম্ভীর্যপূর্ণ ভাব বোঝাতে "austere" ব্যবহৃত হয়।',
    },
  ],
  avarice: [
    {
      en: 'Historians argue that unchecked avarice among wartime speculators worsened grain shortages across the province.',
      clozeEn: 'Historians argue that unchecked _____ among wartime speculators worsened grain shortages across the province.',
      bn: 'ইতিহাসবিদদের মতে যুদ্ধকালীন মজুতদারদের অনিয়ন্ত্রিত অর্থলোভ প্রদেশজুড়ে খাদ্যশস্যের সংকট আরও প্রকট করেছিল।',
      whyBn: 'ধন-সম্পদের প্রতি তীব্র ও সীমাহীন লোভ বোঝাতে "avarice" ব্যবহৃত হয়।',
    },
  ],
  banal: [
    {
      en: 'After promising fresh analysis, the documentary disappointed viewers with banal slogans repeated verbatim from brochures.',
      clozeEn: 'After promising fresh analysis, the documentary disappointed viewers with _____ slogans repeated verbatim from brochures.',
      bn: 'নতুন বিশ্লেষণের প্রতিশ্রুতি দেওয়ার পরও প্রামাণ্যচিত্রটি প্রচারপত্র থেকে হুবহু নেওয়া গতানুগতিক ও বৈচিত্র্যহীন স্লোগানে দর্শকদের হতাশ করেছে।',
      whyBn: 'অতিব্যবহৃত, একঘেয়ে ও মৌলিকত্বহীন বোঝাতে "banal" ব্যবহৃত হয়।',
    },
  ],
  belligerent: [
    {
      en: 'Instead of clarifying the billing error, the caller grew belligerent and threatened immediate legal action.',
      clozeEn: 'Instead of clarifying the billing error, the caller grew _____ and threatened immediate legal action.',
      bn: 'বিলের ভুলটি পরিষ্কার করার বদলে ফোনকারী ব্যক্তি আক্রমণাত্মক ও যুদ্ধংদেহী হয়ে উঠে তাৎক্ষণিক মামলার হুমকি দিলেন।',
      whyBn: 'কলহপ্রিয়, আক্রমণাত্মক ও ঝগড়াটে আচরণ বোঝাতে "belligerent" ব্যবহৃত হয়।',
    },
  ],
  benevolent: [
    {
      en: 'Thanks to a benevolent endowment from alumni, rural clinics received modern diagnostic equipment free of charge.',
      clozeEn: 'Thanks to their _____ support from alumni, rural clinics received modern diagnostic equipment free of charge.',
      bn: 'প্রাক্তন শিক্ষার্থীদের উদার ও কল্যাণকামী সহায়তার ফলে গ্রামীণ ক্লিনিকগুলো বিনামূল্যে আধুনিক রোগ নির্ণয়ের যন্ত্রপাতি পেয়েছে।',
      whyBn: 'পরোপকারী, দয়ালু ও মানুষের মঙ্গলকামী মনোভাব বোঝাতে "benevolent" ব্যবহৃত হয়।',
    },
  ],
  bolster: [
    {
      en: 'Independent lab trials helped bolster confidence in the locally manufactured solar inverter.',
      clozeEn: 'Independent lab trials helped _____ confidence in the locally manufactured solar inverter.',
      bn: 'স্বতন্ত্র পরীক্ষাগারের পরীক্ষাগুলো স্থানীয়ভাবে তৈরি সৌর ইনভার্টারের প্রতি আস্থা জোরদার করতে সাহায্য করেছে।',
      whyBn: 'সমর্থন, শক্তি বা আস্থা আরও মজবুত করা অর্থে "bolster" ব্যবহৃত হয়।',
    },
  ],
  bombastic: [
    {
      en: 'Listeners grew tired of the candidate’s bombastic speeches, which substituted dramatic metaphors for measurable plans.',
      clozeEn: 'Listeners grew tired of the candidate’s _____ speeches, which substituted dramatic metaphors for measurable plans.',
      bn: 'বাস্তব পরিকল্পনার বদলে শুধু নাটকীয় শব্দাড়ম্বরে ভরা প্রার্থীর বাগাড়ম্বরপূর্ণ বক্তৃতা শুনতে শুনতে শ্রোতারা ক্লান্ত হয়ে পড়েছিলেন।',
      whyBn: 'গভীরতা ছাড়া বড় বড় শব্দ ও আড়ম্বরপূর্ণ ভাষণ বোঝাতে "bombastic" ব্যবহৃত হয়।',
    },
  ],
  brevity: [
    {
      en: 'In emergency radio dispatches, brevity matters far more than ornate phrasing because every second counts.',
      clozeEn: 'In emergency radio dispatches, _____ matters far more than ornate phrasing because every second counts.',
      bn: 'জরুরি বেতার বার্তায় অলংকারপূর্ণ ভাষার চেয়ে সংক্ষিপ্ততা অনেক বেশি গুরুত্বপূর্ণ, কারণ প্রতিটি সেকেন্ড মূল্যবান।',
      whyBn: 'কম শব্দে সংক্ষিপ্তভাবে ভাব প্রকাশ বোঝাতে "brevity" ব্যবহৃত হয়।',
    },
  ],
  burgeon: [
    {
      en: 'Once fiber broadband reached small towns, remote software consultancies began to burgeon across the district.',
      clozeEn: 'Once fiber broadband reached small towns, remote software consultancies began to _____ across the district.',
      bn: 'ছোট শহরগুলোতে ফাইবার ব্রডব্যান্ড পৌঁছানোর পর থেকেই জেলাজুড়ে রিমোট সফটওয়্যার পরামর্শক প্রতিষ্ঠানগুলো দ্রুত বিকশিত হতে শুরু করে।',
      whyBn: 'দ্রুতগতিতে বৃদ্ধি পাওয়া বা বিকশিত হওয়া বোঝাতে "burgeon" ব্যবহৃত হয়।',
    },
  ],
  cacophony: [
    {
      en: 'During rush hour at the intersection, honking rickshaws, loudspeakers, and sirens blended into a dizzying cacophony.',
      clozeEn: 'During rush hour at the intersection, honking rickshaws, loudspeakers, and sirens blended into endless urban _____.',
      bn: 'ব্যস্ত সময়ে মোড়টিতে রিকশার হর্ন, মাইক আর সাইরেনের আওয়াজ মিলেমিশে অসহনীয় শহুরে কোলাহল তৈরি করত।',
      whyBn: 'বেসুরো ও কর্কশ শব্দের মিশ্রিত কোলাহল বোঝাতে "cacophony" ব্যবহৃত হয়।',
    },
  ],
  cajole: [
    {
      en: 'Although the agent tried to cajole her into signing immediately with flattering compliments, she insisted on reading every clause.',
      clozeEn: 'Although the agent tried to _____ her into signing immediately with flattering compliments, she insisted on reading every clause.',
      bn: 'প্রতিনিধি মিষ্টি কথা ও প্রশংসার মাধ্যমে তাকে সাথে সাথে স্বাক্ষর করাতে প্ররোচিত করার চেষ্টা করলেও তিনি প্রতিটি ধারা পড়ে দেখার ওপর জোর দেন।',
      whyBn: 'মিষ্টি কথা বা তোষামোদ দিয়ে কাউকে রাজি করানো বোঝাতে "cajole" ব্যবহৃত হয়।',
    },
  ],
  callous: [
    {
      en: 'Turning away injured workers without medical notice was widely condemned as a callous administrative decision.',
      clozeEn: 'Turning away injured workers without medical notice was widely condemned as utterly _____ behavior by management.',
      bn: 'চিকিৎসা-সহায়তা বা নোটিশ ছাড়াই আহত শ্রমিকদের ফিরিয়ে দেওয়াটা ব্যবস্থাপনার চরম অনুভূতিহীন ও নিষ্ঠুর আচরণ হিসেবে সর্বত্র নিন্দিত হয়েছিল।',
      whyBn: 'অন্যের কষ্টের প্রতি সংবেদনশীলতার অভাব বা নির্মম হৃদয়হীনতা বোঝাতে "callous" সঠিক।',
    },
  ],
  candor: [
    {
      en: 'Colleagues appreciated her candor during the post-mortem meeting: she admitted forecast errors without shifting blame.',
      clozeEn: 'Colleagues appreciated her _____ during the post-mortem meeting: she admitted forecast errors without shifting blame.',
      bn: 'পর্যালোচনা সভায় সহকর্মীরা তার অকপট স্পষ্টবাদিতার প্রশংসা করেছিলেন—তিনি অন্যের ঘাড়ে দোষ না চাপিয়ে পূর্বাভাসের ভুল স্বীকার করেছিলেন।',
      whyBn: 'রাখঢাকহীন সততা ও স্পষ্টবাদিতা বোঝাতে "candor" ব্যবহৃত হয়।',
    },
  ],
  capricious: [
    {
      en: 'Spring weather along the bay is notoriously capricious, shifting from bright sun to squalls within twenty minutes.',
      clozeEn: 'Spring weather along the bay is notoriously _____, shifting from bright sun to squalls within twenty minutes.',
      bn: 'উপসাগরীয় অঞ্চলের বসন্তের আবহাওয়া ভীষণ খামখেয়ালি—বিশ মিনিটের মধ্যেই ঝলমলে রোদ থেকে ঝোড়ো হাওয়ায় বদলে যায়।',
      whyBn: 'পূর্বাভাস ছাড়াই ঘনঘন ও খামখেয়ালিভাবে পরিবর্তিত হওয়া বোঝাতে "capricious" সঠিক।',
    },
  ],
  castigate: [
    {
      en: 'In a strongly worded ruling, the appellate panel moved to castigate officials who ignored statutory notice rules.',
      clozeEn: 'In a strongly worded ruling, the appellate panel moved to _____ officials who ignored statutory notice rules.',
      bn: 'কঠোর ভাষার রায়ে আপিল বেঞ্চ আইনি নোটিশের নিয়ম উপেক্ষাকারী কর্মকর্তাদের তীব্র তিরস্কার ও ভর্ৎসনা করেছে।',
      whyBn: 'কোনো অন্যায়ের কারণে কঠোর ভাষায় তিরস্কার বা সমালোচনা করা বোঝাতে "castigate" ব্যবহৃত হয়।',
    },
  ],
  censure: [
    {
      en: 'After discovering undisclosed consulting fees, the ethics committee issued a formal censure against the senator.',
      clozeEn: 'After discovering undisclosed consulting fees, the ethics committee voted to _____ the senator publicly.',
      bn: 'অঘোষিত পরামর্শক ফি পাওয়ার পর নৈতিকতা কমিটি প্রকাশ্যে সিনেটরকে আনুষ্ঠানিক নিন্দা ও ভর্ৎসনা করার পক্ষে ভোট দেয়।',
      whyBn: 'আনুষ্ঠানিকভাবে কঠোর নিন্দা বা অননুমোদন প্রকাশ করা বোঝাতে "censure" সঠিক।',
    },
  ],
  chicanery: [
    {
      en: 'Investigative journalists exposed the accounting chicanery that disguised mounting debt as quarterly profit.',
      clozeEn: 'Investigative journalists exposed the accounting _____ that disguised mounting debt as quarterly profit.',
      bn: 'অনুসন্ধানী সাংবাদিকেরা সেই হিসাবরক্ষণ-সংক্রান্ত ছলচাতুরি ফাঁস করেছেন, যা ক্রমবর্ধমান ঋণকে ত্রৈমাসিক মুনাফা হিসেবে দেখিয়েছিল।',
      whyBn: 'আইনি বা দাপ্তরিক মারপ্যাঁচ ব্যবহার করে প্রতারণা ও কূটকৌশল বোঝাতে "chicanery" ব্যবহৃত হয়।',
    },
  ],
  circumspect: [
    {
      en: 'Before commenting on active litigation, experienced counsel remain circumspect and check every cited precedent.',
      clozeEn: 'Before commenting on active litigation, experienced counsel remain _____ and check every cited precedent.',
      bn: 'চলমান মামলা নিয়ে মন্তব্য করার আগে অভিজ্ঞ আইনজীবীরা সতর্ক ও বিচক্ষণ থাকেন এবং প্রতিটি নজির যাচাই করে নেন।',
      whyBn: 'ঝুঁকি বা ভুল এড়াতে চারপাশ ভেবেচিন্তে সতর্ক থাকা বোঝাতে "circumspect" ব্যবহৃত হয়।',
    },
  ],
  clandestine: [
    {
      en: 'Declassified memos revealed clandestine shipments arranged through shell companies during the embargo.',
      clozeEn: 'Declassified memos revealed _____ shipments arranged through shell companies during the embargo.',
      bn: 'অবমুক্ত হওয়া নথিপত্রে অবরোধ চলাকালে ভুয়া কোম্পানির মাধ্যমে পরিচালিত গোপন চালানের তথ্য বেরিয়ে এসেছে।',
      whyBn: 'অবৈধ বা সংবেদনশীল কারণে অত্যন্ত গোপনে পরিচালিত কাজ বোঝাতে "clandestine" সঠিক।',
    },
  ],
  cogent: [
    {
      en: 'Her cogent summary condensed forty pages of court testimony into five indisputable legal points.',
      clozeEn: 'Her _____ summary condensed forty pages of court testimony into five indisputable legal points.',
      bn: 'তার জোরালো ও যুক্তিনির্ভর সারসংক্ষেপ চল্লিশ পৃষ্ঠার আদালতের সাক্ষ্যকে পাঁচটি অকাট্য আইনি যুক্তিতে সংকুচিত করেছে।',
      whyBn: 'সুস্পষ্ট, যুক্তিসংগত ও অকাট্যভাবে বিশ্বাসযোগ্য বোঝাতে "cogent" ব্যবহৃত হয়।',
    },
  ],
  complacent: [
    {
      en: 'Having led market share for a decade, the electronics firm grew complacent and missed the shift toward mobile devices.',
      clozeEn: 'Having led market share for a decade, the electronics firm grew _____ and missed the shift toward mobile devices.',
      bn: 'এক দশক ধরে বাজারের শীর্ষে থেকে ইলেকট্রনিক্স প্রতিষ্ঠানটি আত্মতুষ্ট হয়ে পড়েছিল এবং মোবাইল ডিভাইসের দিকবদল ধরতে ব্যর্থ হয়।',
      whyBn: 'সম্ভাব্য ঝুঁকি না ভেবে নিজের সাফল্যে অতি-আত্মতুষ্ট থাকা বোঝাতে "complacent" সঠিক।',
    },
  ],
  conciliatory: [
    {
      en: 'By opening negotiations with a conciliatory gesture, the envoy cooled tensions that had stalled talks for months.',
      clozeEn: 'By opening negotiations with _____ language, the envoy cooled tensions that had stalled talks for months.',
      bn: 'সমঝোতামূলক ভাষায় আলোচনা শুরু করে দূত মাসের পর মাস ধরে চলা উত্তেজনা প্রশমিত করেন।',
      whyBn: 'বিরোধ মিটিয়ে শান্তি ও সম্প্রীতি ফিরিয়ে আনার মানসিকতা বোঝাতে "conciliatory" ব্যবহৃত হয়।',
    },
  ],
  condone: [
    {
      en: 'Acknowledging that students felt stressed does not mean instructors condone plagiarism on term papers.',
      clozeEn: 'Acknowledging that students felt stressed does not mean instructors _____ plagiarism on term papers.',
      bn: 'শিক্ষার্থীরা চাপে ছিল তা স্বীকার করার অর্থ এই নয় যে শিক্ষকেরা টার্ম পেপারে লেখা চুরি মেনে নেন বা প্রশ্রয় দেন।',
      whyBn: 'ভুল বা অন্যায় আচরণকে উপেক্ষা করে নীরবে মেনে নেওয়া বা প্রশ্রয় দেওয়া অর্থে "condone" ব্যবহৃত হয়।',
    },
  ],
  conspicuous: [
    {
      en: 'Amid rows of gray uniforms, his bright saffron scarf remained conspicuous from across the stadium.',
      clozeEn: 'Amid rows of gray uniforms, his bright saffron scarf remained _____ from across the stadium.',
      bn: 'ধূসর ইউনিফর্মের সারির মাঝে তার উজ্জ্বল গেরুয়া স্কার্ফ স্টেডিয়ামের ওপার থেকেও সহজেই চোখে পড়ছিল।',
      whyBn: 'অনায়াসে সবার দৃষ্টি আকর্ষণ করে এমন সুস্পষ্ট অবস্থা বোঝাতে "conspicuous" ব্যবহৃত হয়।',
    },
  ],
  contrite: [
    {
      en: 'In a contrite letter to affected customers, the founder accepted full responsibility for the billing error.',
      clozeEn: 'Sounding genuinely _____, the founder accepted full responsibility for the billing error in his letter.',
      bn: 'প্রকৃত অনুতপ্ত সুরে প্রতিষ্ঠাতা চিঠিতে বিলিং ত্রুটির পুরো দায়ভার নিজের কাঁধে তুলে নিয়েছেন।',
      whyBn: 'নিজের ভুলের জন্য গভীর অনুশোচনা ও অনুতাপ প্রকাশ করা অর্থে "contrite" ব্যবহৃত হয়।',
    },
  ],
  corroborate: [
    {
      en: 'Weather station logs helped corroborate the captain’s account of sudden crosswinds near the harbor.',
      clozeEn: 'Weather station logs helped _____ the captain’s account of sudden crosswinds near the harbor.',
      bn: 'আবহাওয়া কেন্দ্রের নথি বন্দরের কাছে হঠাৎ দমকা বাতাসের ব্যাপারে ক্যাপ্টেনের বিবরণকে তথ্যপ্রমাণ দিয়ে সমর্থন করেছে।',
      whyBn: 'বাড়তি তথ্য বা সাক্ষ্য দিয়ে কোনো দাবির সত্যতা নিশ্চিত করা অর্থে "corroborate" ব্যবহৃত হয়।',
    },
  ],
  credulous: [
    {
      en: 'Online scams frequently target credulous newcomers who accept guaranteed-return promises without checking credentials.',
      clozeEn: 'Online scams frequently target _____ newcomers who accept guaranteed-return promises without checking credentials.',
      bn: 'অনলাইন প্রতারকেরা প্রায়ই সরলবিশ্বাসী নবাগতদের টার্গেট করে, যারা কোনো যাচাই-বাছাই ছাড়াই নিশ্চিত মুনাফার প্রতিশ্রুতি বিশ্বাস করে।',
      whyBn: 'যথেষ্ট প্রমাণ ছাড়াই সহজে সব কথা বিশ্বাস করে ফেলা স্বভাব বোঝাতে "credulous" সঠিক।',
    },
  ],
  cryptic: [
    {
      en: 'Instead of giving clear instructions, the departing manager left only a cryptic note taped inside the ledger.',
      clozeEn: 'Instead of giving clear instructions, the departing manager left only brief, _____ notes taped inside the ledger.',
      bn: 'স্পষ্ট নির্দেশনা দেওয়ার বদলে বিদায়ী ব্যবস্থাপক হিসাবের খাতার ভেতরে সংক্ষিপ্ত ও রহস্যময় দুর্বোধ্য চিরকুট রেখে গিয়েছিলেন।',
      whyBn: 'গূঢ়, সংক্ষিপ্ত ও সহজে অর্থ উদ্ধার করা যায় না এমন দুর্বোধ্য বক্তব্য বোঝাতে "cryptic" ব্যবহৃত হয়।',
    },
  ],
  culpable: [
    {
      en: 'The tribunal ruled that supervisors who falsified inspection stamps were just as culpable as the contractor.',
      clozeEn: 'The tribunal ruled that supervisors who falsified inspection stamps were equally _____ in the bridge failure.',
      bn: 'ট্রাইব্যুনাল রায় দিয়েছে যে পরিদর্শন সিল জাল করা তত্ত্বাবধায়কেরা সেতু ধসের ঘটনায় ঠিকাদারের মতোই সমানভাবে দোষী।',
      whyBn: 'অন্যায় বা ব্যর্থতার জন্য আইনগত বা নৈতিকভাবে দায়ী বোঝাতে "culpable" ব্যবহৃত হয়।',
    },
  ],
  cursory: [
    {
      en: 'Even a cursory glance at the appendix shows three mismatched currency columns that need recalculating.',
      clozeEn: 'Even this _____ glance at the appendix shows three mismatched currency columns that need recalculating.',
      bn: 'পরিশিষ্টের ওপর এক পলকের ভাসা-ভাসা নজর দিলেও মুদ্রার তিনটি অসামঞ্জস্যপূর্ণ কলাম ধরা পড়ে, যেগুলো পুনরায় হিসাব করা জরুরি।',
      whyBn: 'তাড়াহুড়ো করে করা গভীরতাহীন পরীক্ষা বা দৃষ্টিপাত বোঝাতে "cursory" ব্যবহৃত হয়।',
    },
  ],
  curtail: [
    {
      en: 'To conserve reservoir reserves during the dry season, city officials decided to curtail park irrigation.',
      clozeEn: 'To conserve reservoir reserves during the dry season, city officials decided to _____ park irrigation.',
      bn: 'শুষ্ক মৌসুমে জলাধারের পানি সংরক্ষণের জন্য নগর কর্মকর্তারা পার্কের সেচকাজ কমিয়ে আনার সিদ্ধান্ত নেন।',
      whyBn: 'ব্যয়, সময় বা পরিমাণ কেটে ছোট করা বা সংকুচিত করা বোঝাতে "curtail" ব্যবহৃত হয়।',
    },
  ],
  dearth: [
    {
      en: 'Because there was a severe dearth of certified marine engineers, the shipyard postponed launching two vessels.',
      clozeEn: 'Because there was such _____ of certified marine engineers, the shipyard postponed launching two vessels.',
      bn: 'সনদপ্রাপ্ত মেরিন প্রকৌশলীর তীব্র অভাব থাকায় জাহাজ নির্মাণ কারখানাটি দুটি জাহাজের উদ্বোধন পিছিয়ে দিয়েছে।',
      whyBn: 'কোনো প্রয়োজনীয় জিনিসের চরম ঘাটতি বা অভাব বোঝাতে "dearth" সঠিক।',
    },
  ],
  debilitate: [
    {
      en: 'Prolonged dehydration can quickly debilitate marathon runners even in mild coastal temperatures.',
      clozeEn: 'Prolonged dehydration can quickly _____ marathon runners even in mild coastal temperatures.',
      bn: 'দীর্ঘক্ষণ পানিশূন্যতা মৃদু উপকূলীয় তাপমাত্রাতেও ম্যারাথন দৌড়বিদদের দ্রুত দুর্বল ও নিস্তেজ করে দিতে পারে।',
      whyBn: 'শক্তি ও সামর্থ্য নিঃশেষ করে দুর্বল করে দেওয়া বোঝাতে "debilitate" ব্যবহৃত হয়।',
    },
  ],
  decorum: [
    {
      en: 'Even when cross-examination grew tense, both attorneys maintained courtroom decorum throughout the hearing.',
      clozeEn: 'Even when cross-examination grew tense, both attorneys maintained strict _____ throughout the hearing.',
      bn: 'জেরা যখন উত্তেজনাপূর্ণ হয়ে উঠেছিল তখনও উভয় আইনজীবী শুনানি জুড়ে কঠোর শালীনতা ও শিষ্টাচার বজায় রেখেছিলেন।',
      whyBn: 'ভদ্র, সংযত ও শালীন আচরণবিধি বোঝাতে "decorum" ব্যবহৃত হয়।',
    },
  ],
  deleterious: [
    {
      en: 'Untreated industrial runoff has a deleterious effect on downstream fisheries and drinking-water wells.',
      clozeEn: 'Untreated industrial runoff has deeply _____ consequences for downstream fisheries and drinking-water wells.',
      bn: 'অপরিশোধিত শিল্পবর্জ্য ভাটির মৎস্যসম্পদ ও পানীয় জলের কূপের ওপর অত্যন্ত ক্ষতিকর প্রভাব ফেলে।',
      whyBn: 'স্বাস্থ্য বা পরিবেশের জন্য মারাত্মক ক্ষতিকর বোঝাতে "deleterious" ব্যবহৃত হয়।',
    },
  ],
  denigrate: [
    {
      en: 'True scholarly critique examines methodology rather than attempting to denigrate a researcher’s personal motives.',
      clozeEn: 'True scholarly critique examines methodology rather than attempting to _____ a researcher’s personal reputation.',
      bn: 'প্রকৃত গবেষণামূলক সমালোচনা পদ্ধতি যাচাই করে—গবেষকের ব্যক্তিগত সুনাম ক্ষুণ্ণ বা হেয় করার চেষ্টা করে না।',
      whyBn: 'অন্যায়ভাবে কারো মান-মর্যাদা বা সুনাম ছোট করে দেখানো অর্থে "denigrate" সঠিক।',
    },
  ],
  despondent: [
    {
      en: 'After three grant applications were rejected in one month, the young chemist felt understandably despondent.',
      clozeEn: 'After three grant applications were rejected in one month, the young chemist felt understandably _____.',
      bn: 'এক মাসে তিনটি অনুদানের আবেদন বাতিল হওয়ায় তরুণ রসায়নবিদ স্বাভাবিকভাবেই ভীষণ হতাশ ও মনমরা হয়ে পড়েছিলেন।',
      whyBn: 'আশা হারিয়ে গভীর বিষাদ ও হতাশায় ভেঙে পড়া বোঝাতে "despondent" ব্যবহৃত হয়।',
    },
  ],
  deter: [
    {
      en: 'Bright streetlamps and community patrols helped deter nighttime vandalism along the railway siding.',
      clozeEn: 'Bright streetlamps and community patrols helped _____ nighttime vandalism along the railway siding.',
      bn: 'উজ্জ্বল সড়কবাতি এবং স্থানীয় টহল রেললাইনের পাশে রাতের বেলা ভাঙচুর নিরুৎসাহিত ও প্রতিহত করতে সাহায্য করেছে।',
      whyBn: 'ভয় বা পরিণতির আশঙ্কা দেখিয়ে অন্যায় কাজ থেকে নিবৃত্ত করা অর্থে "deter" ব্যবহৃত হয়।',
    },
  ],
  didactic: [
    {
      en: 'Though the novel starts as a family drama, its final chapters turn heavily didactic, lecturing readers on civic duty.',
      clozeEn: 'Though the novel starts as a family drama, its final chapters turn heavily _____, lecturing readers on civic duty.',
      bn: 'উপন্যাসটি পারিবারিক নাটক হিসেবে শুরু হলেও শেষ অধ্যায়গুলো পাঠককে নাগরিক কর্তব্যের উপদেশ দেওয়ার মতো অতি-নীতিশিক্ষামূলক হয়ে ওঠে।',
      whyBn: 'অতিরিক্ত উপদেশ বা নীতিশিক্ষা দেওয়ার প্রবণতা বোঝাতে "didactic" ব্যবহৃত হয়।',
    },
  ],
  diffident: [
    {
      en: 'Though unusually diffident during large meetings, she wrote the department’s sharpest analytical briefs.',
      clozeEn: 'Though unusually _____ during large meetings, she wrote the department’s sharpest analytical briefs.',
      bn: 'বড় সভাগুলোতে তিনি অস্বাভাবিক রকমের লাজুক ও আত্মপ্রত্যয়হীন থাকলেও বিভাগের সবচেয়ে তীক্ষ্ণ বিশ্লেষণধর্মী নোটগুলো তিনিই লিখতেন।',
      whyBn: 'আত্মবিশ্বাসের অভাবে সংকোচে পিছিয়ে থাকা স্বভাব বোঝাতে "diffident" ব্যবহৃত হয়।',
    },
  ],
  dilatory: [
    {
      en: 'Because of the contractor’s dilatory paperwork, the clinic waited six extra months for electrical inspection.',
      clozeEn: 'Because of the contractor’s _____ paperwork, the clinic waited six extra months for electrical inspection.',
      bn: 'ঠিকাদারের দীর্ঘসূত্রী ও গড়িমসিপূর্ণ কাগজপত্রের কারণে ক্লিনিকটিকে বৈদ্যুতিক পরিদর্শনের জন্য অতিরিক্ত ছয় মাস অপেক্ষা করতে হয়েছিল।',
      whyBn: 'অকারণ সময় নষ্ট করা ও গড়িমসি করার স্বভাব বোঝাতে "dilatory" ব্যবহৃত হয়।',
    },
  ],
  disparage: [
    {
      en: 'Veteran craftsmen never disparage beginners who ask basic questions while learning delicate joinery.',
      clozeEn: 'Veteran craftsmen never _____ beginners who ask basic questions while learning delicate joinery.',
      bn: 'অভিজ্ঞ কারিগরেরা সূক্ষ্ম কাঠের কাজ শেখার সময় মৌলিক প্রশ্ন করা নবীনদের কখনো তাচ্ছিল্য বা অবমূল্যায়ন করেন না।',
      whyBn: 'কাউকে বা কোনো কাজকে তুচ্ছ ও হেয় প্রতিপন্ন করা অর্থে "disparage" ব্যবহৃত হয়।',
    },
  ],
  disseminate: [
    {
      en: 'Agricultural radio broadcasts disseminate storm alerts and soil-testing advice to thousands of remote villages.',
      clozeEn: 'Agricultural radio broadcasts _____ storm alerts and soil-testing advice to thousands of remote villages.',
      bn: 'কৃষিবিষয়ক বেতার সম্প্রচার হাজার হাজার দুর্গম গ্রামে ঝড়ের সতর্কবার্তা ও মাটি পরীক্ষার পরামর্শ ছড়িয়ে দেয়।',
      whyBn: 'তথ্য বা জ্ঞান ব্যাপকভাবে ছড়িয়ে দেওয়া বোঝাতে "disseminate" ব্যবহৃত হয়।',
    },
  ],
  dissuade: [
    {
      en: 'Mountain guides tried to dissuade inexperienced hikers from attempting the ridge before the fog lifted.',
      clozeEn: 'Mountain guides tried to _____ inexperienced hikers from attempting the ridge before the fog lifted.',
      bn: 'কুয়াশা কাটার আগে অনভিজ্ঞ পর্বতারোহীদের গিরিশিখরে ওঠার চেষ্টা থেকে বিরত রাখতে গাইডেরা বুঝিয়ে নিরুৎসাহিত করেছিলেন।',
      whyBn: 'যুক্তি বা পরামর্শ দিয়ে কাউকে কোনো সিদ্ধান্ত থেকে নিবৃত্ত করা অর্থে "dissuade" ব্যবহৃত হয়।',
    },
  ],
  docile: [
    {
      en: 'Trained from calfhood to respond to gentle whistle cues, the draft oxen remained remarkably docile in crowded fairs.',
      clozeEn: 'Trained from calfhood to respond to gentle whistle cues, the draft oxen remained remarkably _____ in crowded fairs.',
      bn: 'শৈশব থেকে মৃদু বাঁশির সংকেতে অভ্যস্ত হওয়ায় কর্মী বলদগুলো ভিড়ভাট্টা মেলাতেও দারুণ বাধ্য ও শান্ত থাকত।',
      whyBn: 'সহজে নিয়ন্ত্রণ করা যায় এমন শান্ত ও অনুগত স্বভাব বোঝাতে "docile" ব্যবহৃত হয়।',
    },
  ],
  dogmatic: [
    {
      en: 'Rather than testing alternative hypotheses, the dogmatic lecturer dismissed every dissenting question out of hand.',
      clozeEn: 'Rather than testing alternative hypotheses, the _____ lecturer dismissed every dissenting question out of hand.',
      bn: 'বিকল্প অনুমানগুলো পরীক্ষা করার বদলে গোঁড়া ও একপেশে প্রভাষক ভিন্নমতের প্রতিটি প্রশ্ন সরাসরি নাকচ করে দেন।',
      whyBn: 'প্রমাণ ছাড়াই নিজের মতবাদকে চরম সত্য ধরে নেওয়া গোঁড়ামি বোঝাতে "dogmatic" সঠিক।',
    },
  ],
  duplicity: [
    {
      en: 'Recorded emails exposed the broker’s duplicity, showing he had promised exclusive rights to two competing buyers.',
      clozeEn: 'Recorded emails exposed the broker’s _____, showing he had promised exclusive rights to two competing buyers.',
      bn: 'সংরক্ষিত ইমেইলগুলো দালালের দ্বিমুখী প্রতারণা ফাঁস করে দিয়েছে—যেখানে দেখা যায় সে দুটি প্রতিদ্বন্দ্বী ক্রেতাকেই একচ্ছত্র অধিকার দেওয়ার প্রতিশ্রুতি দিয়েছিল।',
      whyBn: 'কথায় ও কাজে দুই রকম আচরণ বা কপট প্রতারণা বোঝাতে "duplicity" ব্যবহৃত হয়।',
    },
  ],
  ebullient: [
    {
      en: 'Ebullient after winning the national debate trophy, the college team celebrated with everyone on the train home.',
      clozeEn: 'Feeling genuinely _____ after winning the national debate trophy, the college team celebrated with everyone on the train home.',
      bn: 'জাতীয় বিতর্ক ট্রফি জয়ের পর উচ্ছ্বসিত ও প্রাণবন্ত কলেজ দলটি বাড়ি ফেরার ট্রেনে সবার সাথে আনন্দ ভাগ করে নিয়েছিল।',
      whyBn: 'অদম্য উৎসাহ ও প্রাণোচ্ছল আনন্দ বোঝাতে "ebullient" ব্যবহৃত হয়।',
    },
  ],
  eclectic: [
    {
      en: 'Her reading shelf reflects an eclectic taste ranging from medieval travelogues to quantum computing papers.',
      clozeEn: 'Her reading shelf reflects remarkably _____ tastes ranging from medieval travelogues to quantum computing papers.',
      bn: 'তার বইয়ের তাকটি মধ্যযুগীয় ভ্রমণকাহিনী থেকে শুরু করে কোয়ান্টাম কম্পিউটিংয়ের গবেষণাপত্র পর্যন্ত বৈচিত্র্যময় রুচির পরিচয় দেয়।',
      whyBn: 'নানা উৎস ও ধারা থেকে সেরা বিষয়গুলো বেছে নেওয়ার বৈচিত্র্যময় রুচি বোঝাতে "eclectic" সঠিক।',
    },
  ],
  efficacy: [
    {
      en: 'Public health officials tracked hospitalization rates over two winters to evaluate the vaccine’s long-term efficacy.',
      clozeEn: 'Public health officials tracked hospitalization rates over two winters to evaluate the vaccine’s long-term _____.',
      bn: 'টিকার দীর্ঘমেয়াদি কার্যকারিতা মূল্যায়ন করতে জনস্বাস্থ্য কর্মকর্তারা দুটি শীতকাল জুড়ে হাসপাতালে ভর্তির হার পর্যবেক্ষণ করেছেন।',
      whyBn: 'প্রত্যাশিত ফল দেওয়ার প্রকৃত ক্ষমতা বা কার্যকারিতা বোঝাতে "efficacy" ব্যবহৃত হয়।',
    },
  ],
  egregious: [
    {
      en: 'Releasing raw sewage beside the municipal intake pipe was cited as an egregious violation of environmental law.',
      clozeEn: 'Releasing raw sewage beside the municipal intake pipe was cited as one utterly _____ violation of environmental law.',
      bn: 'পৌরসভার পানি গ্রহণ পাইপের পাশে অপরিশোধিত বর্জ্য ফেলাটা পরিবেশ আইনের এক চরম ও জঘন্য লঙ্ঘন হিসেবে উল্লেখ করা হয়েছিল।',
      whyBn: 'চোখে পড়ার মতো ভয়াবহ বা চরম নিন্দনীয় ভুল বোঝাতে "egregious" ব্যবহৃত হয়।',
    },
  ],
  elicit: [
    {
      en: 'Thoughtful open-ended questions helped the interviewer elicit candid reflections from retired factory mechanics.',
      clozeEn: 'Thoughtful open-ended questions helped the interviewer _____ candid reflections from retired factory mechanics.',
      bn: 'সুচিন্তিত ও মুক্ত প্রশ্নাবলি সাক্ষাৎকার গ্রহণকারীকে অবসরপ্রাপ্ত কারখানা কারিগরদের কাছ থেকে অকপট অভিজ্ঞতা বের করে আনতে সাহায্য করেছিল।',
      whyBn: 'কারো কাছ থেকে তথ্য, মতামত বা প্রতিক্রিয়া বের করে আনা অর্থে "elicit" ব্যবহৃত হয়।',
    },
  ],
  elucidate: [
    {
      en: 'Clear diagrams at the start of chapter two help elucidate how ocean currents distribute heat across hemispheres.',
      clozeEn: 'Clear diagrams at the start of chapter two help _____ how ocean currents distribute heat across hemispheres.',
      bn: 'দ্বিতীয় অধ্যায়ের শুরুতে দেওয়া পরিষ্কার চিত্রগুলো সমুদ্রস্রোত কীভাবে গোলার্ধজুড়ে তাপ ছড়িয়ে দেয় তা সহজ ও স্পষ্টভাবে ব্যাখ্যা করতে সাহায্য করে।',
      whyBn: 'জটিল কোনো বিষয় সহজ করে স্পষ্টভাবে বুঝিয়ে দেওয়া অর্থে "elucidate" ব্যবহৃত হয়।',
    },
  ],
  embellish: [
    {
      en: 'Travel writers sometimes embellish routine border delays to make ordinary journeys sound more dramatic.',
      clozeEn: 'Travel writers sometimes _____ routine border delays to make ordinary journeys sound more dramatic.',
      bn: 'ভ্রমণলেখকেরা কখনো কখনো সাধারণ সীমান্ত বিলম্বকে অতিরঞ্জিত ও রঙচঙ চড়িয়ে বর্ণনা করেন, যাতে সাদামাটা যাত্রাকে আরও নাটকীয় শোনায়।',
      whyBn: 'আকর্ষণীয় করার জন্য সত্যের সাথে বাড়তি রঙচঙ বা অলংকার যোগ করা বোঝাতে "embellish" ব্যবহৃত হয়।',
    },
  ],
  emulate: [
    {
      en: 'Young violinists often try to emulate their mentor’s bow control before developing an individual tone.',
      clozeEn: 'Young violinists often try to _____ their mentor’s bow control before developing an individual tone.',
      bn: 'তরুণ বেহালাবাদকেরা নিজস্ব সুর গড়ে তোলার আগে প্রায়ই তাদের গুরুর ছড় নিয়ন্ত্রণের দক্ষতা অনুসরণ ও অনুকরণ করার চেষ্টা করেন।',
      whyBn: 'শ্রেষ্ঠ কোনো আদর্শের সমকক্ষ হতে বা তাকে ছাড়িয়ে যেতে অনুসরণ করা বোঝাতে "emulate" সঠিক।',
    },
  ],
  enervate: [
    {
      en: 'Week after week of oppressive humidity began to enervate even the most seasoned field surveyors.',
      clozeEn: 'Week after week of oppressive humidity began to _____ even the most seasoned field surveyors.',
      bn: 'সপ্তাহের পর সপ্তাহ ধরে অসহনীয় আর্দ্রতা সবচেয়ে অভিজ্ঞ মাঠ-জরিপকারীদেরও শক্তিহীন ও নিস্তেজ করে তুলতে শুরু করেছিল।',
      whyBn: 'শরীর বা মনের প্রাণশক্তি শুষে নিয়ে ক্লান্ত ও দুর্বল করে দেওয়া বোঝাতে "enervate" ব্যবহৃত হয়।',
    },
  ],
  engender: [
    {
      en: 'Consistent, transparent hiring rules tend to engender stronger trust across every division of an institution.',
      clozeEn: 'Consistent, transparent hiring rules tend to _____ stronger trust across every division of an institution.',
      bn: 'ধারাবাহিক ও স্বচ্ছ নিয়োগ নীতিমালা একটি প্রতিষ্ঠানের প্রতিটি বিভাগে দৃঢ় আস্থা সৃষ্টি করে।',
      whyBn: 'কোনো অনুভূতি, পরিস্থিতি বা প্রতিক্রিয়ার জন্ম দেওয়া অর্থে "engender" ব্যবহৃত হয়।',
    },
  ],
  ephemeral: [
    {
      en: 'Night-blooming jasmine blossoms are famously ephemeral, opening after sunset and wilting before midday heat.',
      clozeEn: 'Night-blooming jasmine blossoms are famously _____, opening after sunset and wilting before midday heat.',
      bn: 'রাতের বেলি ফুল স্বভাবতই ক্ষণস্থায়ী—সূর্যাস্তের পর ফোটে এবং দুপুরের রোদের আগেই ঝরে পড়ে।',
      whyBn: 'খুব অল্প সময় স্থায়ী হয় এমন ক্ষণস্থায়ী বিষয় বোঝাতে "ephemeral" ব্যবহৃত হয়।',
    },
  ],
  equanimity: [
    {
      en: 'Even when two engines failed over open water, the veteran pilot answered tower queries with remarkable equanimity.',
      clozeEn: 'Even when two engines failed over open water, the veteran pilot answered tower queries with remarkable _____.',
      bn: 'খোলা সমুদ্রের ওপর দুটি ইঞ্জিন বিকল হয়ে যাওয়ার পরও অভিজ্ঞ বৈমানিক অসাধারণ মানসিক স্থিরতা ও ধীরস্থিরতার সাথে কন্ট্রোল টাওয়ারের প্রশ্নের জবাব দেন।',
      whyBn: 'চরম সংকট বা চাপেও মনের শান্ত ও ভারসাম্যপূর্ণ স্থিরতা বোঝাতে "equanimity" সঠিক।',
    },
  ],
  equivocal: [
    {
      en: 'The spokesperson gave an equivocal answer that neither confirmed the merger talks nor ruled them out.',
      clozeEn: 'The spokesperson gave deliberately _____ answers that neither confirmed the merger talks nor ruled them out.',
      bn: 'মুখপাত্র ইচ্ছাকৃতভাবে এমন দ্ব্যর্থবোধক উত্তর দিলেন যা একীভূতকরণের আলোচনা নিশ্চিতও করল না, আবার নাকচও করল না।',
      whyBn: 'ইচ্ছাকৃতভাবে অস্পষ্ট ও দুই অর্থবোধক কথা বলা বোঝাতে "equivocal" ব্যবহৃত হয়।',
    },
  ],
  erudite: [
    {
      en: 'Without ever sounding pretentious, the erudite historian wove Sanskrit poetry, tax rolls, and river charts into one lecture.',
      clozeEn: 'Without ever sounding pretentious, the _____ historian wove Sanskrit poetry, tax rolls, and river charts into one lecture.',
      bn: 'কোনো রকম আড়ম্বর ছাড়াই বিদ্বান ও পণ্ডিত ইতিহাসবিদ এক বক্তৃতাতেই সংস্কৃত কাব্য, করের নথি এবং নদীর মানচিত্রকে এক সুতোয় গেঁথেছিলেন।',
      whyBn: 'গভীর পড়াশোনা থেকে অর্জিত বিস্তৃত পাণ্ডিত্য বোঝাতে "erudite" ব্যবহৃত হয়।',
    },
  ],
  esoteric: [
    {
      en: 'While specialists debated esoteric nuances of medieval calligraphy, general visitors preferred the pottery gallery.',
      clozeEn: 'While specialists debated _____ nuances of medieval calligraphy, general visitors preferred the pottery gallery.',
      bn: 'বিশেষজ্ঞরা যখন মধ্যযুগীয় ক্যালিগ্রাফির গূঢ় ও দুর্বোধ্য সূক্ষ্মতা নিয়ে বিতর্ক করছিলেন, সাধারণ দর্শনার্থীরা তখন মৃৎশিল্প গ্যালারিই বেশি পছন্দ করছিলেন।',
      whyBn: 'কেবল অল্পসংখ্যক বিশেষজ্ঞের বোধগম্য গূঢ় বিষয় বোঝাতে "esoteric" ব্যবহৃত হয়।',
    },
  ],
  exacerbate: [
    {
      en: 'Adding new toll booths without widening approach lanes would only exacerbate morning traffic bottlenecks.',
      clozeEn: 'Adding new toll booths without widening approach lanes would only _____ morning traffic bottlenecks.',
      bn: 'সংযোগ সড়ক প্রশস্ত না করে নতুন টোল বুথ বসালে সকালের যানজট সংকট কেবল আরও তীব্রতরই হবে।',
      whyBn: 'আগে থেকেই খারাপ কোনো সমস্যা বা পরিস্থিতিকে আরও গুরুতর করা বোঝাতে "exacerbate" সঠিক।',
    },
  ],
  exonerate: [
    {
      en: 'Timestamped satellite images helped exonerate the shipping crew of any involvement in the coastal spill.',
      clozeEn: 'Timestamped satellite images helped _____ the shipping crew of any involvement in the coastal spill.',
      bn: 'সময়-চিহ্নিত স্যাটেলাইট ছবি উপকূলীয় তেল ছড়িয়ে পড়ার ঘটনায় যেকোনো সম্পৃক্ততা থেকে জাহাজের নাবিকদের নির্দোষ ও দায়মুক্ত প্রমাণ করতে সাহায্য করেছে।',
      whyBn: 'তথ্যপ্রমাণের মাধ্যমে অভিযোগ বা দোষ থেকে সম্পূর্ণ মুক্তি দেওয়া অর্থে "exonerate" ব্যবহৃত হয়।',
    },
  ],
  extol: [
    {
      en: 'Regional newspapers gathered to extol the school’s volunteer nurses for keeping rural clinics open through the floods.',
      clozeEn: 'Regional newspapers gathered to _____ the school’s volunteer nurses for keeping rural clinics open through the floods.',
      bn: 'বন্যার মধ্যেও গ্রামীণ ক্লিনিক খোলা রাখার জন্য আঞ্চলিক সংবাদপত্রগুলো স্কুলের স্বেচ্ছাসেবক নার্সদের ভূয়সী প্রশংসা করেছে।',
      whyBn: 'উচ্ছ্বসিত ভাষায় কারো মহৎ কাজের প্রশংসা করা অর্থে "extol" ব্যবহৃত হয়।',
    },
  ],
  fastidious: [
    {
      en: 'Because the watchmaker was fastidious about dust, he kept every lens sealed inside a pressurized glass cabinet.',
      clozeEn: 'Because the watchmaker was remarkably _____ about dust, he kept every lens sealed inside a pressurized glass cabinet.',
      bn: 'ঘড়ি নির্মাতা ধুলাবালির ব্যাপারে অত্যন্ত খুঁতখুঁতে ও সতর্ক থাকায় তিনি প্রতিটি লেন্স বায়ুরোধী কাঁচের ক্যাবিনেটে আটকে রাখতেন।',
      whyBn: 'ছোটখাটো নিখুঁত বিষয়ে অতিমাত্রায় খুঁতখুঁতে ও যত্নশীল স্বভাব বোঝাতে "fastidious" ব্যবহৃত হয়।',
    },
  ],
  fawn: [
    {
      en: 'Tired of courtiers who would fawn over every whim, the governor promoted advisers willing to offer blunt criticism.',
      clozeEn: 'Tired of courtiers who would _____ over every whim, the governor promoted advisers willing to offer blunt criticism.',
      bn: 'প্রতিটি খেয়ালে চাটুকারিতা ও তোষামোদ করা মোসাহেবদের দেখে বিরক্ত হয়ে গভর্নর এমন উপদেষ্টাদের পদোন্নতি দিলেন যারা স্পষ্ট সমালোচনা করতে দ্বিধা করেন না।',
      whyBn: 'সুবিধা পাওয়ার আশায় অতিরিক্ত তোষামোদ ও নতজানু চাটুকারিতা করা অর্থে "fawn" ব্যবহৃত হয়।',
    },
  ],
  fervor: [
    {
      en: 'Volunteers worked with quiet fervor through the night to sandbag the breached canal before high tide.',
      clozeEn: 'Volunteers worked with quiet _____ through the night to sandbag the breached canal before high tide.',
      bn: 'ভরা জোয়ারের আগেই ভাঙা খালের পাড়ে বালুর বস্তা ফেলতে স্বেচ্ছাসেবকেরা সারারাত ধরে নীরব ও প্রবল উদ্দীপনা নিয়ে কাজ করেছেন।',
      whyBn: 'গভীর আবেগ, নিষ্ঠা ও প্রবল উৎসাহ বোঝাতে "fervor" ব্যবহৃত হয়।',
    },
  ],
  flout: [
    {
      en: 'Factories that repeatedly flout wastewater discharge limits will now face automatic license suspension.',
      clozeEn: 'Factories that repeatedly _____ wastewater discharge limits will now face automatic license suspension.',
      bn: 'যে কারখানাগুলো বারবার বর্জ্যপানি নিষ্কাশনের সীমা প্রকাশ্যে অমান্য করবে, তাদের লাইসেন্স এখন থেকে স্বয়ংক্রিয়ভাবে স্থগিত হবে।',
      whyBn: 'নিয়ম বা আইনকে তাচ্ছিল্য করে প্রকাশ্যে লঙ্ঘন করা অর্থে "flout" ব্যবহৃত হয়।',
    },
  ],
  frugal: [
    {
      en: 'Though their cooperative generated healthy profits, the founders remained frugal, reinvesting nearly every surplus into tools.',
      clozeEn: 'Though their cooperative generated healthy profits, the founders remained _____, reinvesting nearly every surplus into tools.',
      bn: 'তাদের সমবায়টি ভালো মুনাফা করলেও প্রতিষ্ঠাতারা মিতব্যয়ী ছিলেন এবং প্রায় সব উদ্বৃত্ত অর্থই যন্ত্রপাতিতে পুনর্বিনিয়োগ করতেন।',
      whyBn: 'অপচয় না করে বুদ্ধিমত্তার সাথে মিতব্যয়ী হওয়া বোঝাতে "frugal" ব্যবহৃত হয়।',
    },
  ],
  garrulous: [
    {
      en: 'Waiters knew the garrulous regular could turn a two-minute coffee order into a half-hour story about riverboats.',
      clozeEn: 'Waiters knew the _____ regular could turn a two-minute coffee order into a half-hour story about riverboats.',
      bn: 'ওয়েটাররা জানত সেই বাচাল নিয়মিত খদ্দের দুই মিনিটের কফির অর্ডারকেও আধঘণ্টার নদীর নৌকার গল্পে পরিণত করতে পারেন।',
      whyBn: 'তুচ্ছ বিষয় নিয়েও অবিরাম বকবক করা বা বাচাল স্বভাব বোঝাতে "garrulous" সঠিক।',
    },
  ],
  gregarious: [
    {
      en: 'Unlike his quiet laboratory partner, Tariq was naturally gregarious and organized weekly dinners for new fellows.',
      clozeEn: 'Unlike his quiet laboratory partner, Tariq was naturally _____ and organized weekly dinners for new fellows.',
      bn: 'তার নীরব ল্যাব-সঙ্গীর বিপরীতে তারিক স্বভাবতই মিশুক ও সামাজিক ছিলেন এবং নতুন গবেষকদের জন্য সাপ্তাহিক নৈশভোজের আয়োজন করতেন।',
      whyBn: 'মানুষের সঙ্গ পছন্দ করা মিশুক ও আমুদে স্বভাব বোঝাতে "gregarious" ব্যবহৃত হয়।',
    },
  ],
  gullible: [
    {
      en: 'Even cautious readers can sound gullible when sensational headlines confirm what they already wish to believe.',
      clozeEn: 'Even cautious readers can seem unexpectedly _____ when sensational headlines confirm what they already wish to believe.',
      bn: 'চাঞ্চল্যকর শিরোনাম যখন পাঠকের মনের পূর্বধারণাকে সমর্থন করে, তখন সতর্ক পাঠকেরাও অপ্রত্যাশিতভাবে সহজে প্রতারিত বা সরলবিশ্বাসী হয়ে পড়েন।',
      whyBn: 'যাচাই না করেই সহজে ঠকে যাওয়া বা বোকা বনে যাওয়া অর্থে "gullible" সঠিক।',
    },
  ],
  hackneyed: [
    {
      en: 'To make the campaign persuasive, the copywriter cut hackneyed phrases and interviewed real neighborhood bakers.',
      clozeEn: 'To make the campaign persuasive, the copywriter cut _____ phrases and interviewed real neighborhood bakers.',
      bn: 'প্রচারণাটিকে বিশ্বাসযোগ্য করতে কপিরাইটার অতিব্যবহৃত ও বাসি বুলিগুলো বাদ দিয়ে আসল পাড়ার বেকারি কারিগরদের সাক্ষাৎকার নিলেন।',
      whyBn: 'বারবার ব্যবহারে জীর্ণ ও আকর্ষণহীন হয়ে পড়া কথা বোঝাতে "hackneyed" ব্যবহৃত হয়।',
    },
  ],
  harbinger: [
    {
      en: 'Early migratory swallows circling the wetlands are often welcomed by farmers as a harbinger of milder weather.',
      clozeEn: 'Early migratory swallows circling the wetlands are often welcomed by farmers as clear signs and a natural _____ of milder weather.',
      bn: 'জলাভূমির ওপর দিয়ে চক্কর দেওয়া আগাম পরিযায়ী পাখিরা কৃষকদের কাছে মৃদু ও অনুকূল আবহাওয়ার আগাম বার্তাবাহক হিসেবে সমাদৃত হয়।',
      whyBn: 'আসন্ন কোনো পরিবর্তনের আগাম সংকেত বা অগ্রদূত বোঝাতে "harbinger" ব্যবহৃত হয়।',
    },
  ],
  iconoclast: [
    {
      en: 'As an architectural iconoclast, she challenged decades of glass-tower convention by designing shaded courtyard schools.',
      clozeEn: 'Known widely as an architectural _____, she challenged decades of glass-tower convention by designing shaded courtyard schools.',
      bn: 'স্থাপত্যজগতে প্রথাবিরোধী সংস্কারক হিসেবে পরিচিত এই স্থপতি ছায়াযুক্ত উঠোন-বিদ্যালয় নকশা করে দশকের পর দশক চলা কাঁচের টাওয়ারের প্রথাকে চ্যালেঞ্জ জানান।',
      whyBn: 'প্রচলিত গতানুগতিক প্রথা বা বিশ্বাস ভেঙে দেওয়া ব্যক্তি বোঝাতে "iconoclast" ব্যবহৃত হয়।',
    },
  ],
  impecunious: [
    {
      en: 'Despite spending decades as an impecunious poet in rented rooms, he left behind manuscripts treasured by libraries.',
      clozeEn: 'Despite spending decades as an _____ poet in rented rooms, he left behind manuscripts treasured by libraries.',
      bn: 'ভাড়া করা ঘরে নিঃস্ব ও অর্থকষ্টে দশকের পর দশক কাটানোর পরও তিনি এমন পাণ্ডুলিপি রেখে গেছেন যা গ্রন্থাগারগুলো পরম যত্নে সংরক্ষণ করে।',
      whyBn: 'অর্থহীন, দরিদ্র বা অভাবগ্রস্ত অবস্থা বোঝাতে "impecunious" ব্যবহৃত হয়।',
    },
  ],
  implacable: [
    {
      en: 'No amount of personal apology could soften the regulator’s implacable stance against falsified safety logs.',
      clozeEn: 'No amount of personal apology could soften the regulator’s _____ stance against falsified safety logs.',
      bn: 'কোনো ব্যক্তিগত ক্ষমা প্রার্থনাই জাল নিরাপত্তা নথির বিরুদ্ধে নিয়ন্ত্রক সংস্থার অনমনীয় ও আপসহীন অবস্থানকে নরম করতে পারেনি।',
      whyBn: 'যা শান্ত বা নমনীয় করা যায় না এমন কঠোর অনমনীয়তা বোঝাতে "implacable" ব্যবহৃত হয়।',
    },
  ],
  inadvertent: [
    {
      en: 'A single inadvertent transposition of two digits caused the morning spreadsheet to miscalculate customs duties.',
      clozeEn: 'One small, _____ transposition of two digits caused the morning spreadsheet to miscalculate customs duties.',
      bn: 'দুটি অঙ্কের ছোট্ট একটি অনিচ্ছাকৃত অদলবদলের কারণে সকালের স্প্রেডশিটে শুল্কের হিসাবে ভুল হয়ে গিয়েছিল।',
      whyBn: 'অসতর্কতাবশত ও অনিচ্ছাকৃতভাবে ঘটে যাওয়া ভুল বোঝাতে "inadvertent" সঠিক।',
    },
  ],
  incisive: [
    {
      en: 'Rather than rambling through background trivia, her incisive memo went straight to the supply-chain bottleneck.',
      clozeEn: 'Rather than rambling through background trivia, her _____ memo went straight to the supply-chain bottleneck.',
      bn: 'গৌণ প্রসঙ্গে সময় নষ্ট না করে তার তীক্ষ্ণ ও বিশ্লেষণাত্মক স্মারকলিপি সরাসরি সরবরাহ-শৃঙ্খলের মূল জটিলতায় আঘাত হানে।',
      whyBn: 'তীক্ষ্ণ, স্পষ্ট ও সরাসরি মূল বিষয়ে পৌঁছানো বিশ্লেষণ ক্ষমতা বোঝাতে "incisive" ব্যবহৃত হয়।',
    },
  ],
  indigent: [
    {
      en: 'Free legal-aid clinics ensure that indigent defendants receive qualified representation before trial.',
      clozeEn: 'Free legal-aid clinics ensure that _____ defendants receive qualified representation before trial.',
      bn: 'বিনামূল্যে আইনি সহায়তা কেন্দ্রগুলো নিশ্চিত করে যেন দরিদ্র ও অসচ্ছল বিবাদীরাও বিচারের আগে যোগ্য আইনজীবীর সহায়তা পান।',
      whyBn: 'অত্যন্ত দরিদ্র ও মৌলিক চাহিদা পূরণে অক্ষম অবস্থা বোঝাতে "indigent" ব্যবহৃত হয়।',
    },
  ],
  indolent: [
    {
      en: 'Heat waves often turn energetic afternoons into indolent hours spent waiting under ceiling fans.',
      clozeEn: 'Oppressive afternoon heat left the usually brisk workshop crew surprisingly _____ until sundown.',
      bn: 'বিকেলের অসহনীয় গরমে সাধারণত কর্মচঞ্চল কর্মশালা দলটিও সূর্যাস্ত পর্যন্ত অপ্রত্যাশিতভাবে অলস ও নিস্তেজ হয়ে পড়েছিল।',
      whyBn: 'শ্রমবিমুখ অলসতা বা গা-ছাড়া ভাব বোঝাতে "indolent" ব্যবহৃত হয়।',
    },
  ],
  ineffable: [
    {
      en: 'Standing above the clouds at dawn brought an ineffable sense of stillness that no travel journal could capture.',
      clozeEn: 'Standing above the clouds at dawn brought such _____ stillness that no travel journal could adequately capture it.',
      bn: 'ভোরে মেঘের ওপরে দাঁড়িয়ে থাকার অভিজ্ঞতা এমনই অনির্বচনীয় প্রশান্তি এনে দিয়েছিল যা কোনো ভ্রমণকাহিনী যথাযথভাবে প্রকাশ করতে পারেনি।',
      whyBn: 'ভাষায় প্রকাশ করার অতীত গভীর অনুভূতি বোঝাতে "ineffable" ব্যবহৃত হয়।',
    },
  ],
  ingenuous: [
    {
      en: 'In an industry full of rehearsed talking points, the newcomer’s ingenuous honesty won immediate trust.',
      clozeEn: 'In an industry full of rehearsed talking points, the newcomer’s _____ honesty won immediate trust.',
      bn: 'সাজানো বুলিতে ভরা একটি শিল্পক্ষেত্রে নবাগতের সরল ও অকপট সততা তাৎক্ষণিক আস্থা জয় করে নেয়।',
      whyBn: 'শিশুসুলভ সরলতা, অকপটতা ও কপটতাহীনতা বোঝাতে "ingenuous" ব্যবহৃত হয়।',
    },
  ],
  innocuous: [
    {
      en: 'What sounded like an innocuous scheduling remark turned out to mask a major budget cut.',
      clozeEn: 'What sounded like quite _____ scheduling remarks turned out to mask a major budget cut.',
      bn: 'সময়সূচি নিয়ে যে মন্তব্যগুলো আপাতদৃষ্টিতে নির্দোষ ও নিরীহ মনে হয়েছিল, পরে দেখা গেল সেগুলো বড় বাজেট ছাঁটাইকে আড়াল করছিল।',
      whyBn: 'ক্ষতিকর নয় এমন নিরীহ বা নির্দোষ বিষয় বোঝাতে "innocuous" ব্যবহৃত হয়।',
    },
  ],
  insipid: [
    {
      en: 'Without fresh ginger or roasted spices, the broth tasted strangely insipid compared with yesterday’s batch.',
      clozeEn: 'Without fresh ginger or roasted spices, the broth tasted strangely _____ compared with yesterday’s batch.',
      bn: 'তাজা আদা বা ভাজা মসলা ছাড়া ঝোলটি গতকালের ব্যাচের তুলনায় অদ্ভুত রকমের স্বাদহীন ও পানসে লাগছিল।',
      whyBn: 'স্বাদ, আকর্ষণ বা প্রাণের অভাবজনিত নীরসতা বোঝাতে "insipid" সঠিক।',
    },
  ],
  intransigent: [
    {
      en: 'Both committees remained intransigent on zoning boundaries, leaving the riverfront project stalled all winter.',
      clozeEn: 'Both committees remained _____ on zoning boundaries, leaving the riverfront project stalled all winter.',
      bn: 'জোনিং সীমানা নিয়ে উভয় কমিটিই অনমনীয় ও আপসহীন থাকায় নদীতীরের প্রকল্পটি পুরো শীতকাল জুড়ে আটকে ছিল।',
      whyBn: 'কোনোভাবেই আপস বা মত পরিবর্তনে রাজি না হওয়া বোঝাতে "intransigent" ব্যবহৃত হয়।',
    },
  ],
  intrepid: [
    {
      en: 'Equipped only with compasses and waterproof notebooks, the intrepid surveyors mapped the upper gorge before monsoon.',
      clozeEn: 'Equipped only with compasses and waterproof notebooks, the _____ surveyors mapped the upper gorge before monsoon.',
      bn: 'কেবল কম্পাস এবং জলরোধী নোটবুক সাথে নিয়েই নির্ভীক ও অকুতোভয় জরিপকারীরা বর্ষার আগেই ওপরের গিরিখাতের মানচিত্র তৈরি করেন।',
      whyBn: 'বিপদের সামনে ভয়হীন সাহসী মনোভাব বোঝাতে "intrepid" ব্যবহৃত হয়।',
    },
  ],
  laconic: [
    {
      en: 'Known for his laconic style, the veteran engineer answered a ten-minute speech with a three-word diagnosis.',
      clozeEn: 'Known for his _____ style, the veteran engineer answered a ten-minute speech with a three-word diagnosis.',
      bn: 'স্বল্পভাষী রীতির জন্য পরিচিত প্রবীণ প্রকৌশলী দশ মিনিটের বক্তৃতার জবাব মাত্র তিনটি শব্দের নিখুঁত বিশ্লেষণে দিয়েছিলেন।',
      whyBn: 'অল্প কয়েকটি সংক্ষিপ্ত শব্দে গভীর অর্থ প্রকাশ করা বোঝাতে "laconic" ব্যবহৃত হয়।',
    },
  ],
  loquacious: [
    {
      en: 'Normally shy with strangers, he became surprisingly loquacious once the conversation turned to classic rail locomotives.',
      clozeEn: 'Normally shy with strangers, he became surprisingly _____ once the conversation turned to classic rail locomotives.',
      bn: 'অপরিচিতদের সাথে সাধারণত লাজুক হলেও, প্রসঙ্গ পুরোনো রেল ইঞ্জিনের দিকে মোড় নিতেই তিনি অপ্রত্যাশিতভাবে বাচাল হয়ে উঠলেন।',
      whyBn: 'খুব বেশি কথা বলা বা অনর্গল কথা বলার প্রবণতা বোঝাতে "loquacious" ব্যবহৃত হয়।',
    },
  ],
  lucid: [
    {
      en: 'Her lucid explanation turned an intimidating tax regulation into three practical steps any shop owner could follow.',
      clozeEn: 'Her _____ explanation turned an intimidating tax regulation into three practical steps any shop owner could follow.',
      bn: 'তার স্বচ্ছ ও প্রাঞ্জল ব্যাখ্যা জটিল একটি কর বিধিমাকে এমন তিনটি সহজ ধাপে পরিণত করেছে যা যেকোনো দোকানদার অনুসরণ করতে পারেন।',
      whyBn: 'পরিষ্কার, প্রাঞ্জল ও সহজে বোধগম্য উপস্থাপনা বোঝাতে "lucid" ব্যবহৃত হয়।',
    },
  ],
  magnanimous: [
    {
      en: 'In a magnanimous gesture after the championship match, the winner credited her runner-up for pushing the sport forward.',
      clozeEn: 'Showing truly _____ grace after the championship match, the winner credited her runner-up for pushing the sport forward.',
      bn: 'চ্যাম্পিয়নশিপ ম্যাচের পর প্রকৃত উদারতা ও মহানুভবতা দেখিয়ে বিজয়ী খেলোয়াড় খেলাটিকে এগিয়ে নেওয়ার জন্য তার প্রতিদ্বন্দ্বী রানার-আপকে কৃতিত্ব দেন।',
      whyBn: 'প্রতিপক্ষ বা দুর্বলের প্রতি উদার ও মহানুভব হৃদয়ের প্রকাশ বোঝাতে "magnanimous" ব্যবহৃত হয়।',
    },
  ],
  malleable: [
    {
      en: 'Warmed gently over low coals, copper sheets become malleable enough for artisans to hammer into intricate lanterns.',
      clozeEn: 'Warmed gently over low coals, copper sheets become _____ enough for artisans to hammer into intricate lanterns.',
      bn: 'হালকা কয়লার তাপে গরম করলে তামার পাত এতটাই নমনীয় হয় যে কারিগরেরা হাতুড়ি পিটিয়ে সূক্ষ্ম লণ্ঠন তৈরি করতে পারেন।',
      whyBn: 'সহজে বাঁকানো যায় বা নতুন রূপ/প্রভাব দেওয়া যায় এমন নমনীয়তা বোঝাতে "malleable" সঠিক।',
    },
  ],
  mendacious: [
    {
      en: 'Audit receipts proved that the supplier’s delivery timeline had been mendacious from the very first invoice.',
      clozeEn: 'Audit receipts proved that the supplier’s delivery claims had been thoroughly _____ from the very first invoice.',
      bn: 'নিরীক্ষা রসিদ প্রমাণ করেছে যে সরবরাহকারীর ডেলিভারি সংক্রান্ত দাবিগুলো প্রথম চালান থেকেই সম্পূর্ণ মিথ্যা ও অসত্য ছিল।',
      whyBn: 'অভ্যাসগতভাবে মিথ্যাচারী বা অসত্য তথ্যপূর্ণ বোঝাতে "mendacious" ব্যবহৃত হয়।',
    },
  ],
  meticulous: [
    {
      en: 'Meticulous proofreading caught three reversed decimal points before the municipal bond prospectus went to press.',
      clozeEn: 'Her _____ proofreading caught three reversed decimal points before the municipal bond prospectus went to press.',
      bn: 'তার খুঁতখুঁতে ও অতিসূক্ষ্ম প্রুফরিডিংয়ের কারণে পৌর বন্ডের বিবরণী ছাপার আগেই উল্টে যাওয়া তিনটি দশমিক বিন্দু ধরা পড়েছিল।',
      whyBn: 'প্রতিটি ক্ষুদ্র বিবরণে সর্বোচ্চ যত্ন ও নিখুঁত মনোযোগ বোঝাতে "meticulous" ব্যবহৃত হয়।',
    },
  ],
  mitigate: [
    {
      en: 'Planting mangrove belts along estuaries helps mitigate storm surge damage in low-lying fishing villages.',
      clozeEn: 'Planting mangrove belts along estuaries helps _____ storm surge damage in low-lying fishing villages.',
      bn: 'মোহনা বরাবর ম্যানগ্রোভ বনাঞ্চল গড়ে তোলা নিচু জেলে গ্রামগুলোতে জলোচ্ছ্বাসের ক্ষয়ক্ষতি প্রশমিত করতে সাহায্য করে।',
      whyBn: 'কোনো ক্ষতি, কষ্ট বা বিপদের তীব্রতা কমিয়ে সহনীয় করা অর্থে "mitigate" ব্যবহৃত হয়।',
    },
  ],
  mollify: [
    {
      en: 'Offering instant fee refunds did much to mollify angry subscribers after the billing outage.',
      clozeEn: 'Offering instant fee refunds did much to _____ angry subscribers after the billing outage.',
      bn: 'বিলিং বিভ্রাটের পর তাৎক্ষণিক ফি ফেরতের ঘোষণা ক্ষুব্ধ গ্রাহকদের রাগ প্রশমিত করতে অনেকটাই কার্যকর হয়েছিল।',
      whyBn: 'কারো রাগ, ক্ষোভ বা অসন্তোষ শান্ত ও নরম করা অর্থে "mollify" ব্যবহৃত হয়।',
    },
  ],
  munificent: [
    {
      en: 'The alumna’s munificent gift funded full scholarships for forty rural medical students over ten years.',
      clozeEn: 'The alumna’s _____ gift funded full scholarships for forty rural medical students over ten years.',
      bn: 'প্রাক্তন ছাত্রীর অকল্পনীয় দানশীল অনুদান দশ বছর ধরে চল্লিশজন গ্রামীণ মেডিকেল শিক্ষার্থীর সম্পূর্ণ বৃত্তির জোগান দিয়েছে।',
      whyBn: 'অত্যন্ত উদার ও মুক্তহস্ত দানশীলতা বোঝাতে "munificent" সঠিক।',
    },
  ],
  nefarious: [
    {
      en: 'Forensic accountants unraveled a nefarious network of shell charities created to launder municipal relief funds.',
      clozeEn: 'Forensic accountants unraveled deeply _____ schemes designed to siphon off municipal relief funds.',
      bn: 'ফরেনসিক হিসাবরক্ষকেরা পৌর ত্রাণ তহবিল আত্মসাতের জন্য তৈরি অত্যন্ত অসাধু ও ঘৃণ্য ষড়যন্ত্রগুলোর জট খুলে দেন।',
      whyBn: 'অতিশয় দুষ্ট, অনৈতিক ও অপরাধমূলক প্রকৃতি বোঝাতে "nefarious" ব্যবহৃত হয়।',
    },
  ],
  nonchalant: [
    {
      en: 'Although thirty reporters waited outside the hearing room, the witness walked in looking remarkably nonchalant.',
      clozeEn: 'Although thirty reporters waited outside the hearing room, the witness walked in looking remarkably _____.',
      bn: 'শুনানি কক্ষের বাইরে ত্রিশজন সাংবাদিক অপেক্ষা করা সত্ত্বেও সাক্ষী অদ্ভুত রকমের নির্বিকার ও নিশ্চিন্ত ভঙ্গিতে ভেতরে প্রবেশ করলেন।',
      whyBn: 'উদ্বেগ বা চাপের মুহূর্তেও শান্ত, নির্লিপ্ত ও উদাসীন ভাব বোঝাতে "nonchalant" সঠিক।',
    },
  ],
  obdurate: [
    {
      en: 'Appeals from community elders failed to soften the landowner’s obdurate refusal to widen the shared irrigation canal.',
      clozeEn: 'Appeals from community elders failed to soften the landowner’s _____ refusal to widen the shared irrigation canal.',
      bn: 'সামাজিক মুরুব্বিদের আবেদনও যৌথ সেচ খাল প্রশস্ত করতে জমিদারের একগুঁয়ে ও পাষাণ-অনমনীয় অস্বীকৃতিকে টলাতে পারেনি।',
      whyBn: 'সহানুভূতি বা যুক্তির পরও একগুঁয়েভাবে অনড় থাকা অর্থে "obdurate" ব্যবহৃত হয়।',
    },
  ],
  obfuscate: [
    {
      en: 'Using twenty lines of legal jargon to explain a simple late fee seems designed only to obfuscate the real cost.',
      clozeEn: 'Using twenty lines of legal jargon to explain a simple late fee seems designed only to _____ the real cost.',
      bn: 'সামান্য বিলম্ব ফি বোঝাতে বিশ লাইন আইনি পরিভাষা ব্যবহার করা যেন প্রকৃত খরচটা ধোঁয়াশাচ্ছন্ন ও অস্পষ্ট রাখারই কৌশল।',
      whyBn: 'সত্য বা বিষয়বস্তু ইচ্ছাকৃতভাবে জটিল ও অস্পষ্ট করে তোলা বোঝাতে "obfuscate" ব্যবহৃত হয়।',
    },
  ],
  obsequious: [
    {
      en: 'Rather than offering honest risk assessments, his obsequious deputies applauded every flawed forecast.',
      clozeEn: 'Rather than offering honest risk assessments, his _____ deputies applauded every flawed forecast.',
      bn: 'ঝুঁকির সৎ মূল্যায়ন দেওয়ার বদলে তার চাটুকার ও তোষামোদপ্রিয় সহকারীরা প্রতিটি ত্রুটিপূর্ণ পূর্বাভাসে হাততালি দিত।',
      whyBn: 'অতিরিক্ত নতজানু ও তোষামোদপ্রিয় চাটুকারিতা বোঝাতে "obsequious" ব্যবহৃত হয়।',
    },
  ],
  obviate: [
    {
      en: 'Automated barcode scanning at customs docks will obviate the need for duplicate paper manifests.',
      clozeEn: 'Automated barcode scanning at customs docks will _____ the need for duplicate paper manifests.',
      bn: 'কাস্টমস ঘাটে স্বয়ংক্রিয় বারকোড স্ক্যানিং চালু হলে দ্বৈত কাগজের নথির প্রয়োজনীয়তাই পুরোপুরি দূর হয়ে যাবে।',
      whyBn: 'আগেভাগেই ব্যবস্থা নিয়ে কোনো অসুবিধা বা প্রয়োজনীয়তা দূর করা অর্থে "obviate" ব্যবহৃত হয়।',
    },
  ],
  ostentatious: [
    {
      en: 'Gold-plated chandeliers in the lobby seemed ostentatious for a public clinic struggling to fund basic bandages.',
      clozeEn: 'Gold-plated chandeliers in the lobby seemed _____ for a public clinic struggling to fund basic bandages.',
      bn: 'মৌলিক ব্যান্ডেজের খরচ জোগাড় করতে হিমশিম খাওয়া একটি সরকারি ক্লিনিকের লবিতে সোনার প্রলেপ দেওয়া ঝাড়বাতি লোকদেখানো আড়ম্বর মনে হয়েছিল।',
      whyBn: 'অর্থ বা মর্যাদা জাহির করার জন্য অতিরিক্ত জাঁকজমকপূর্ণ প্রদর্শন বোঝাতে "ostentatious" ব্যবহৃত হয়।',
    },
  ],
  ostracize: [
    {
      en: 'Small-town cliques sometimes ostracize newcomers who question long-standing traditions in public meetings.',
      clozeEn: 'Small-town cliques sometimes _____ newcomers who question long-standing traditions in public meetings.',
      bn: 'জনসভায় পুরোনো প্রথা নিয়ে প্রশ্ন তুললে ছোট শহরের সংকীর্ণ গোষ্ঠীগুলো কখনো কখনো নবাগতদের সমাজচ্যুত ও একঘরে করে দেয়।',
      whyBn: 'গোষ্ঠী বা সমাজ থেকে কাউকে ইচ্ছাকৃতভাবে বর্জন বা একঘরে করা অর্থে "ostracize" ব্যবহৃত হয়।',
    },
  ],
  parsimonious: [
    {
      en: 'Though the firm posted record cash reserves, its parsimonious director refused to replace flickering fluorescent tubes.',
      clozeEn: 'Though the firm posted record cash reserves, its _____ director refused to replace flickering fluorescent tubes.',
      bn: 'প্রতিষ্ঠানটি রেকর্ড পরিমাণ নগদ অর্থ মজুত দেখালেও এর অতি-কৃপণ পরিচালক ঝিকমিক করা নষ্ট লাইটগুলো বদলাতে রাজি হননি।',
      whyBn: 'সামর্থ্য থাকা সত্ত্বেও অর্থ ব্যয়ে চরম অনীহা বা কৃপণতা বোঝাতে "parsimonious" সঠিক।',
    },
  ],
  paucity: [
    {
      en: 'Clinics struggled because of a paucity of trained pediatric nurses in the northern hill districts.',
      clozeEn: 'Clinics struggled because of a persistent _____ of trained pediatric nurses in the northern hill districts.',
      bn: 'উত্তরাঞ্চলের পার্বত্য জেলাগুলোতে প্রশিক্ষিত শিশু-নার্সের দীর্ঘস্থায়ী স্বল্পতার কারণে ক্লিনিকগুলোকে হিমশিম খেতে হচ্ছিল।',
      whyBn: 'পরিমাণ বা সংখ্যায় অপ্রতুলতা বা ঘাটতি বোঝাতে "paucity" ব্যবহৃত হয়।',
    },
  ],
  perfunctory: [
    {
      en: 'Instead of reading the whole manuscript, the busy reviewer gave it only a perfunctory skim before signing.',
      clozeEn: 'Instead of reading the whole manuscript, the busy reviewer gave it only brief, _____ attention before signing.',
      bn: 'পুরো পাণ্ডুলিপি পড়ার বদলে ব্যস্ত পর্যালোচক স্বাক্ষর করার আগে কেবল দায়সারা ও আনুষ্ঠানিক মনোযোগ দিয়েছিলেন।',
      whyBn: 'আগ্রহ বা গভীর মনোযোগ ছাড়া কেবল নিয়মরক্ষার দায়সারা কাজ বোঝাতে "perfunctory" ব্যবহৃত হয়।',
    },
  ],
  pernicious: [
    {
      en: 'Spreading unverified medical myths can have a pernicious impact on neighborhood vaccination drives.',
      clozeEn: 'Spreading unverified medical myths can have deeply _____ consequences for neighborhood vaccination drives.',
      bn: 'অসমর্থিত চিকিৎসা-সংক্রান্ত গুজব ছড়ানো পাড়ার টিকাদান কর্মসূচির ওপর মারাত্মক ও গোপন ক্ষতিকর প্রভাব ফেলতে পারে।',
      whyBn: 'ধীরে ধীরে কিন্তু গভীর ও মারাত্মক ক্ষতিসাধনকারী প্রভাব বোঝাতে "pernicious" সঠিক।',
    },
  ],
  perspicacious: [
    {
      en: 'With perspicacious judgment, the editor spotted the subtle flaw in the timeline before anyone else noticed.',
      clozeEn: 'With _____ judgment, the editor spotted the subtle flaw in the timeline before anyone else noticed.',
      bn: 'তীক্ষ্ণ অন্তর্দৃষ্টি ও বিচক্ষণ বিচারবুদ্ধির সাহায্যে সম্পাদক অন্য কেউ টের পাওয়ার আগেই সময়রেখার সূক্ষ্ম ত্রুটিটি ধরে ফেললেন।',
      whyBn: 'জটিল বিষয় দ্রুত ও গভীরভাবে উপলব্ধি করার সূক্ষ্ম দৃষ্টিশক্তি বোঝাতে "perspicacious" ব্যবহৃত হয়।',
    },
  ],
  phlegmatic: [
    {
      en: 'While panicking callers flooded the switchboard, the phlegmatic dispatcher calmly routed ambulances block by block.',
      clozeEn: 'While panicking callers flooded the switchboard, the _____ dispatcher calmly routed ambulances block by block.',
      bn: 'আতঙ্কিত ফোনকারীরা সুইচবোর্ড ভরিয়ে ফেললেও ধীরস্থির ও অবিচল প্রেরণ কর্মকর্তা শান্তভাবে পাড়ায় পাড়ায় অ্যাম্বুলেন্স পাঠালেন।',
      whyBn: 'সহজে উত্তেজিত হয় না এমন শান্ত, ধীরস্থির ও নির্বিকার স্বভাব বোঝাতে "phlegmatic" সঠিক।',
    },
  ],
  placate: [
    {
      en: 'Installing extra shaded benches helped placate residents upset by the temporary bus stop relocation.',
      clozeEn: 'Installing extra shaded benches helped _____ residents upset by the temporary bus stop relocation.',
      bn: 'বাসস্টপ সাময়িকভাবে সরানোয় ক্ষুব্ধ বাসিন্দাদের শান্ত ও সন্তুষ্ট করতে অতিরিক্ত ছায়াযুক্ত বেঞ্চ বসানো সাহায্য করেছে।',
      whyBn: 'অসন্তুষ্ট বা ক্ষুব্ধ কাউকে নরম করে শান্ত করা অর্থে "placate" ব্যবহৃত হয়।',
    },
  ],
  plethora: [
    {
      en: 'Students today face a plethora of online tutorials, yet distinguishing rigorous courses from shallow clips takes skill.',
      clozeEn: 'Students today face such _____ of online tutorials that distinguishing rigorous courses from shallow clips takes skill.',
      bn: 'শিক্ষার্থীরা আজ এত বিপুল প্রাচুর্যে ভরা অনলাইন টিউটোরিয়ালের মুখোমুখি যে গভীর কোর্স আর ভাসা-ভাসা ভিডিও আলাদা করতে দক্ষতার প্রয়োজন হয়।',
      whyBn: 'প্রয়োজনের তুলনায় অতি বিপুল আধিক্য বা প্রাচুর্য বোঝাতে "plethora" ব্যবহৃত হয়।',
    },
  ],
  pragmatic: [
    {
      en: 'Rather than waiting for ideal funding, the principal took a pragmatic approach and repaired three classrooms at a time.',
      clozeEn: 'Rather than waiting for ideal funding, the principal took quite _____ steps and repaired three classrooms at a time.',
      bn: 'পরিপূর্ণ তহবিলের অপেক্ষা না করে অধ্যক্ষ বাস্তববাদী ও কার্যকর পদক্ষেপ নিলেন এবং একসাথে তিনটি করে শ্রেণিকক্ষ মেরামত করলেন।',
      whyBn: 'আদর্শ তত্ত্বের চেয়ে বাস্তবসম্মত ও কার্যকর সমাধানের ওপর গুরুত্ব দেওয়া অর্থে "pragmatic" সঠিক।',
    },
  ],
  precarious: [
    {
      en: 'Balanced along a narrow mud ridge above the swollen river, the bamboo footbridge looked dangerously precarious.',
      clozeEn: 'Balanced along a narrow mud ridge above the swollen river, the bamboo footbridge looked dangerously _____.',
      bn: 'ভরা নদীর ওপর সরু মাটির ঢালের ধারে ভারসাম্য রেখে থাকা বাঁশের সাঁকোটি ভয়ংকরভাবে নড়বড়ে ও বিপজ্জনক দেখাচ্ছিল।',
      whyBn: 'স্থিতিহীন, অনিশ্চিত ও যেকোনো মুহূর্তে ভেঙে পড়ার ঝুঁকিপূর্ণ অবস্থা বোঝাতে "precarious" ব্যবহৃত হয়।',
    },
  ],
  preclude: [
    {
      en: 'Strict privacy legislation should preclude brokers from selling patient diagnostic histories to insurers.',
      clozeEn: 'Strict privacy legislation should _____ brokers from selling patient diagnostic histories to insurers.',
      bn: 'কঠোর গোপনীয়তা আইন দালালদের রোগীর রোগ নির্ণয়ের ইতিহাস বীমা কোম্পানির কাছে বিক্রি করা থেকে পুরোপুরি প্রতিহত করা উচিত।',
      whyBn: 'কোনো ঘটনা ঘটার পথ আগেই রুদ্ধ করে অসম্ভব করে দেওয়া অর্থে "preclude" ব্যবহৃত হয়।',
    },
  ],
  prodigal: [
    {
      en: 'Reckless spending on luxury retreats exhausted the startup’s seed capital within eight prodigal months.',
      clozeEn: 'Reckless spending on luxury retreats exhausted the startup’s seed capital within eight _____ months.',
      bn: 'বিলাসবহুল ভ্রমণে বেহিসেবি ব্যয় মাত্র আটটি অপব্যয়ী মাসের মধ্যেই স্টার্টআপটির প্রাথমিক পুঁজি নিঃশেষ করে দেয়।',
      whyBn: 'অর্থ বা সম্পদ নির্বিচারে অপচয় করার প্রবণতা বোঝাতে "prodigal" ব্যবহৃত হয়।',
    },
  ],
  proliferate: [
    {
      en: 'Once rooftop solar prices dropped, neighborhood micro-grids began to proliferate across southern coastal districts.',
      clozeEn: 'Once rooftop solar prices dropped, neighborhood micro-grids began to _____ across southern coastal districts.',
      bn: 'ছাদের সোলার প্যানেলের দাম কমে আসতেই দক্ষিণ উপকূলীয় জেলাগুলোতে পাড়ার মাইক্রো-গ্রিডগুলো দ্রুত সংখ্যায় বাড়তে শুরু করে।',
      whyBn: 'সংখ্যায় দ্রুত বিস্তার লাভ করা বা ছড়িয়ে পড়া বোঝাতে "proliferate" ব্যবহৃত হয়।',
    },
  ],
  propitious: [
    {
      en: 'Moderate rainfall and steady export demand created propitious conditions for small tea estates this autumn.',
      clozeEn: 'Moderate rainfall and steady export demand created _____ conditions for small tea estates this autumn.',
      bn: 'পরিমিত বৃষ্টিপাত এবং স্থিতিশীল রপ্তানি চাহিদা এ শরতে ক্ষুদ্র চা-বাগানগুলোর জন্য অনুকূল ও শুভ পরিবেশ তৈরি করেছে।',
      whyBn: 'ভবিষ্যৎ সফলতার অনুকূল ও প্রসন্ন পরিস্থিতি বোঝাতে "propitious" ব্যবহৃত হয়।',
    },
  ],
  prudent: [
    {
      en: 'Setting aside six months of operating reserves proved a prudent safeguard when freight costs spiked unexpectedly.',
      clozeEn: 'Setting aside six months of operating reserves proved remarkably _____ when freight costs spiked unexpectedly.',
      bn: 'অপ্রত্যাশিতভাবে পরিবহন খরচ বেড়ে যাওয়ার সময় ছয় মাসের পরিচালন সঞ্চয় আলাদা করে রাখাটা অত্যন্ত দূরদর্শী ও বিচক্ষণ সিদ্ধান্ত প্রমাণিত হলো।',
      whyBn: 'ভবিষ্যৎ ঝুঁকি ভেবে সতর্ক ও বিচক্ষণ সিদ্ধান্ত নেওয়া অর্থে "prudent" ব্যবহৃত হয়।',
    },
  ],
  pugnacious: [
    {
      en: 'Known for a pugnacious courtroom style, the defense lawyer challenged every prosecution exhibit within minutes.',
      clozeEn: 'Known for his _____ courtroom style, the defense lawyer challenged every prosecution exhibit within minutes.',
      bn: 'আক্রমণাত্মক ও লড়াকু আদালত-কৌশলের জন্য পরিচিত আসামিপক্ষের আইনজীবী কয়েক মিনিটের মধ্যেই রাষ্ট্রপক্ষের প্রতিটি প্রমাণকে চ্যালেঞ্জ জানান।',
      whyBn: 'সর্বদা তর্ক বা লড়াইয়ে উদ্যত স্বভাব বোঝাতে "pugnacious" ব্যবহৃত হয়।',
    },
  ],
  quandary: [
    {
      en: 'Receiving two identical interview slots in different cities placed the graduate in a genuine scheduling quandary.',
      clozeEn: 'Receiving two identical interview slots in different cities placed the graduate in quite a scheduling _____.',
      bn: 'ভিন্ন দুটি শহরে একই সময়ে দুটি সাক্ষাৎকারের ডাক পাওয়ায় স্নাতকটি এক বাস্তব উভয়সংকট ও দ্বিধায় পড়ে গিয়েছিলেন।',
      whyBn: 'কঠিন দ্বিধা বা সিদ্ধান্তহীনতার সংকট বোঝাতে "quandary" ব্যবহৃত হয়।',
    },
  ],
  quixotic: [
    {
      en: 'Critics called his plan to restore every ruined wooden windmill by hand admirable yet hopelessly quixotic.',
      clozeEn: 'Critics called his plan to restore every ruined wooden windmill by hand admirable yet hopelessly _____.',
      bn: 'হাতে গড়ে প্রতিটি ধ্বংসপ্রাপ্ত কাঠের বায়ুকল সংস্কার করার তার পরিকল্পনাটিকে সমালোচকেরা প্রশংসনীয় বললেও অবাস্তব কল্পনাবিলাসী বলে অভিহিত করেন।',
      whyBn: 'মহৎ কিন্তু বাস্তবতাবর্জিত ও অবাস্তব আদর্শবাদী প্রচেষ্টা বোঝাতে "quixotic" ব্যবহৃত হয়।',
    },
  ],
  rancor: [
    {
      en: 'Despite a heated primary race, both finalists shook hands without lingering rancor once ballots were certified.',
      clozeEn: 'Despite a heated primary race, both finalists shook hands without lingering _____ once ballots were certified.',
      bn: 'উত্তপ্ত প্রাথমিক নির্বাচন সত্ত্বেও ভোটের ফল অনুমোদিত হওয়ার পর উভয় প্রতিদ্বন্দ্বী কোনো দীর্ঘস্থায়ী বিদ্বেষ ছাড়াই করমর্দন করেন।',
      whyBn: 'হৃদয়ের গভীরে জমে থাকা তিক্ত ক্ষোভ বা দীর্ঘস্থায়ী বিদ্বেষ বোঝাতে "rancor" ব্যবহৃত হয়।',
    },
  ],
  recalcitrant: [
    {
      en: 'While most factories upgraded exhaust filters promptly, two recalcitrant plants ignored repeated inspection notices.',
      clozeEn: 'While most factories upgraded exhaust filters promptly, two _____ plants ignored repeated inspection notices.',
      bn: 'বেশিরভাগ কারখানা দ্রুত ধোঁয়া পরিশোধক যন্ত্র উন্নত করলেও দুটি অবাধ্য ও নাছোড়বান্দা কারখানা বারবার পরিদর্শনের নোটিশ উপেক্ষা করেছে।',
      whyBn: 'কর্তৃপক্ষ বা নিয়মের বিরুদ্ধে একগুঁয়ে অবাধ্যতা বোঝাতে "recalcitrant" ব্যবহৃত হয়।',
    },
  ],
  recant: [
    {
      en: 'Under cross-examination, the eyewitness moved to recant his earlier statement, admitting he had arrived after dark.',
      clozeEn: 'Under cross-examination, the eyewitness moved to _____ his earlier statement, admitting he had arrived after dark.',
      bn: 'জেরার মুখে প্রত্যক্ষদর্শী তার আগের বক্তব্য প্রকাশ্যে প্রত্যাহার করে স্বীকার করেন যে তিনি অন্ধকার নামার পর ঘটনাস্থলে পৌঁছেছিলেন।',
      whyBn: 'আগে দেওয়া কোনো বক্তব্য বা বিশ্বাস প্রকাশ্যে ভুল বলে ফিরিয়ে নেওয়া অর্থে "recant" ব্যবহৃত হয়।',
    },
  ],
  relegate: [
    {
      en: 'Modern GPS instruments did not wholly replace paper nautical charts, though they did relegate them to backup lockers.',
      clozeEn: 'Modern GPS instruments did not wholly replace paper nautical charts, though they did _____ them to backup lockers.',
      bn: 'আধুনিক জিপিএস যন্ত্র কাগজের নৌ-মানচিত্রকে পুরোপুরি বাতিল না করলেও সেগুলোকে বিকল্প লকারের নিম্নতর অবস্থানে সরিয়ে দিয়েছে।',
      whyBn: 'গুরুত্ব কমিয়ে নিচু শ্রেণিতে বা গৌণ অবস্থানে সরিয়ে দেওয়া অর্থে "relegate" ব্যবহৃত হয়।',
    },
  ],
  repudiate: [
    {
      en: 'The scientific society issued a rare statement to repudiate the falsified data cited in the commercial brochure.',
      clozeEn: 'The scientific society issued a rare statement to _____ the falsified data cited in the commercial brochure.',
      bn: 'বাণিজ্যিক প্রচারপত্রে উদ্ধৃত জাল তথ্যগুলোকে আনুষ্ঠানিকভাবে অস্বীকার ও প্রত্যাখ্যান করতে বিজ্ঞান সমিতি একটি বিরল বিবৃতি প্রকাশ করেছে।',
      whyBn: 'কোনো দাবি বা সম্পর্কের সাথে সব সংযোগ প্রকাশ্যে প্রত্যাখ্যান ও অস্বীকার করা অর্থে "repudiate" সঠিক।',
    },
  ],
  rescind: [
    {
      en: 'After public hearings highlighted rural bus cuts, the transport board voted to rescind the fare surcharge.',
      clozeEn: 'After public hearings highlighted rural bus cuts, the transport board voted to _____ the fare surcharge.',
      bn: 'গণশুনানিতে গ্রামীণ বাস কমে যাওয়ার বিষয়টি উঠে আসার পর পরিবহন পর্ষদ বাড়তি ভাড়ার আদেশ বাতিল ও প্রত্যাহার করার পক্ষে ভোট দেয়।',
      whyBn: 'আইন, চুক্তি বা আনুষ্ঠানিক আদেশ সরকারিভাবে বাতিল করা অর্থে "rescind" ব্যবহৃত হয়।',
    },
  ],
  reticent: [
    {
      en: 'Although generous with laboratory advice, the chief chemist remained reticent about his personal awards.',
      clozeEn: 'Although generous with laboratory advice, the chief chemist remained _____ about his personal awards.',
      bn: 'ল্যাবরেটরির পরামর্শ দেওয়ার ক্ষেত্রে উদার হলেও প্রধান রসায়নবিদ নিজের ব্যক্তিগত পুরস্কার নিয়ে স্বল্পভাষী ও চাপা স্বভাবের ছিলেন।',
      whyBn: 'নিজের অনুভূতি বা ব্যক্তিগত কথা বলতে সংকোচবোধ করা ও কম কথা বলা অর্থে "reticent" ব্যবহৃত হয়।',
    },
  ],
  sagacious: [
    {
      en: 'Her sagacious forecast warned shipowners to diversify grain routes three months before canal tariffs rose.',
      clozeEn: 'Her _____ forecast warned shipowners to diversify grain routes three months before canal tariffs rose.',
      bn: 'খালের শুল্ক বাড়ার তিন মাস আগেই তার দূরদর্শী ও বিচক্ষণ পূর্বাভাস জাহাজ মালিকদের শস্য পরিবহনের পথ বহুমুখী করতে সতর্ক করেছিল।',
      whyBn: 'গভীর অভিজ্ঞতা ও সূক্ষ্ম প্রজ্ঞাজাত বিচক্ষণতা বোঝাতে "sagacious" ব্যবহৃত হয়।',
    },
  ],
  sanguine: [
    {
      en: 'Despite slower exports in spring, textile exporters remained sanguine about autumn orders as inventories cleared.',
      clozeEn: 'Despite slower exports in spring, textile exporters remained _____ about autumn orders as inventories cleared.',
      bn: 'বসন্তে রপ্তানি ধীরগতির হলেও মজুত কমে আসায় শরতের ক্রয়াদেশ নিয়ে পোশাক রপ্তানিকারকেরা আশাবাদী ছিলেন।',
      whyBn: 'কঠিন পরিস্থিতিতেও উজ্জ্বল ভবিষ্যৎ নিয়ে আশাবাদী থাকা বোঝাতে "sanguine" ব্যবহৃত হয়।',
    },
  ],
  scrupulous: [
    {
      en: 'Inspectors praised the clinic’s scrupulous sterilization logs, noting not a single missing signature all year.',
      clozeEn: 'Inspectors praised the clinic’s _____ sterilization logs, noting not a single missing signature all year.',
      bn: 'পুরো বছরে একটিও স্বাক্ষর বাদ না পড়ায় পরিদর্শকেরা ক্লিনিকটির অত্যন্ত নিষ্ঠাবান ও নীতিপরায়ণ জীবাণুমুক্তকরণ নথির প্রশংসা করেন।',
      whyBn: 'নৈতিকতা ও নিখুঁত সতর্কতায় সামান্যতম ছাড় না দেওয়া বোঝাতে "scrupulous" ব্যবহৃত হয়।',
    },
  ],
  soporific: [
    {
      en: 'Delivered in a flat monotone inside an overheated hall, the three-hour lecture had a predictably soporific effect.',
      clozeEn: 'Delivered in a flat monotone inside an overheated hall, the three-hour lecture felt decidedly _____ to listeners.',
      bn: 'অতিরিক্ত গরম হলঘরে একঘেয়ে সুরে দেওয়া তিন ঘণ্টার বক্তৃতাটি শ্রোতাদের কাছে অনিবার্যভাবেই ঘুম পাড়ানিয়া ও তন্দ্রাচ্ছন্নকর মনে হয়েছিল।',
      whyBn: 'ঘুম বা তন্দ্রা নিয়ে আসে এমন একঘেয়ে প্রভাব বোঝাতে "soporific" ব্যবহৃত হয়।',
    },
  ],
  spurious: [
    {
      en: 'Art historians immediately identified the signature on the auction canvas as spurious after testing the modern acrylic paint.',
      clozeEn: 'Art historians immediately identified the signature on the auction canvas as _____ after testing the modern acrylic paint.',
      bn: 'আধুনিক অ্যাক্রিলিক রং পরীক্ষা করার পর শিল্প-ইতিহাসবিদেরা নিলামের ক্যানভাসের স্বাক্ষরটিকে সাথে সাথেই ভুয়া ও জাল হিসেবে শনাক্ত করেন।',
      whyBn: 'দেখতে আসল মনে হলেও প্রকৃতপক্ষে মিথ্যা বা জাল বস্তু বোঝাতে "spurious" ব্যবহৃত হয়।',
    },
  ],
  stolid: [
    {
      en: 'While reporters argued loudly in the corridor, the stolid security officer kept checking passes without blinking.',
      clozeEn: 'While reporters argued loudly in the corridor, the _____ security officer kept checking passes without blinking.',
      bn: 'করিডোরে সাংবাদিকেরা উচ্চস্বরে তর্ক করলেও নির্বিকার ও আবেগহীন নিরাপত্তারক্ষী চোখের পলক না ফেলেই পরিচয়পত্র পরীক্ষা করতে থাকলেন।',
      whyBn: 'সহজে আবেগ বা উত্তেজনা প্রকাশ না করা অবিচল স্বভাব বোঝাতে "stolid" ব্যবহৃত হয়।',
    },
  ],
  strident: [
    {
      en: 'Neighbors complained about the strident campaign loudspeakers blasting across residential rooftops after midnight.',
      clozeEn: 'Neighbors complained about the _____ campaign loudspeakers blasting across residential rooftops after midnight.',
      bn: 'মাঝরাতের পরও আবাসিক ছাদের ওপর দিয়ে বাজে প্রচারণা মাইকের কর্কশ ও তীব্র আওয়াজ নিয়ে প্রতিবেশীরা অভিযোগ করেছেন।',
      whyBn: 'কানে লাগার মতো উচ্চ, কর্কশ ও জোরালো শব্দ বা দাবি বোঝাতে "strident" ব্যবহৃত হয়।',
    },
  ],
  stringent: [
    {
      en: 'Following last winter’s bridge incident, engineers introduced stringent load-testing rules for heavy freight trucks.',
      clozeEn: 'Following last winter’s bridge incident, engineers introduced _____ load-testing rules for heavy freight trucks.',
      bn: 'গত শীতের সেতু ঘটনার পর প্রকৌশলীরা ভারী পণ্যবাহী ট্রাকের জন্য কঠোর ও কড়াকড়ি ভার-পরীক্ষা নিয়ম চালু করেছেন।',
      whyBn: 'শিথিলতাহীন অত্যন্ত কঠোর নিয়মকানুন বোঝাতে "stringent" ব্যবহৃত হয়।',
    },
  ],
  substantiate: [
    {
      en: 'Before publishing the investigative feature, editors asked reporters to substantiate every allegation with customs records.',
      clozeEn: 'Before publishing the investigative feature, editors asked reporters to _____ every allegation with customs records.',
      bn: 'অনুসন্ধানী প্রতিবেদন প্রকাশের আগে সম্পাদকেরা কাস্টমস নথিপত্র দিয়ে প্রতিটি অভিযোগের সত্যতা প্রমাণ করতে প্রতিবেদকদের নির্দেশ দেন।',
      whyBn: 'তথ্যপ্রমাণ দিয়ে কোনো দাবি বা বক্তব্যকে প্রতিষ্ঠিত ও প্রমাণিত করা অর্থে "substantiate" ব্যবহৃত হয়।',
    },
  ],
  superfluous: [
    {
      en: 'Removing three pages of superfluous background details made the project brief twice as persuasive.',
      clozeEn: 'Removing three pages of _____ background details made the project brief twice as persuasive.',
      bn: 'তিন পৃষ্ঠার অপ্রয়োজনীয় ও বাড়তি পটভূমি বিবরণ বাদ দেওয়ায় প্রকল্প সারসংক্ষেপটি দ্বিগুণ জোরালো হয়ে উঠেছে।',
      whyBn: 'যা প্রয়োজনের অতিরিক্ত এবং বাদ দিলেও অর্থের ক্ষতি হয় না এমন বাহুল্য বোঝাতে "superfluous" ব্যবহৃত হয়।',
    },
  ],
  surreptitious: [
    {
      en: 'Security logs revealed surreptitious nighttime downloads from the research server using an expired contractor badge.',
      clozeEn: 'Security logs revealed _____ nighttime downloads from the research server using an expired contractor badge.',
      bn: 'নিরাপত্তা নথিতে মেয়াদোত্তীর্ণ ঠিকাদারি ব্যাজ ব্যবহার করে গবেষণা সার্ভার থেকে রাতের বেলা গোপনে ও চুপিচুপি তথ্য নামানোর প্রমাণ পাওয়া গেছে।',
      whyBn: 'ধরা পড়ার ভয়ে লুকিয়ে ও চুপিচুপি করা কাজ বোঝাতে "surreptitious" ব্যবহৃত হয়।',
    },
  ],
  sycophant: [
    {
      en: 'Surrounded by sycophants who praised every flawed proposal, the executive rarely heard honest warnings from the factory floor.',
      clozeEn: 'Listening solely to one flattering _____ who praised every flawed proposal kept the executive blind to factory problems.',
      bn: 'প্রতিটি ত্রুটিপূর্ণ প্রস্তাবের প্রশংসা করা একজন তোষামোদকারী চাটুকারের কথাই শুধু শোনায় নির্বাহী কারখানার সমস্যাগুলো দেখতে পাননি।',
      whyBn: 'স্বার্থসিদ্ধির জন্য ক্ষমতাধর ব্যক্তির অন্ধ তোষামোদকারীকে "sycophant" বলে।',
    },
  ],
  taciturn: [
    {
      en: 'Though taciturn at social banquets, the veteran shipwright explained wooden hull geometry effortlessly to apprentices.',
      clozeEn: 'Though _____ at social banquets, the veteran shipwright explained wooden hull geometry effortlessly to apprentices.',
      bn: 'সামাজিক ভোজসভায় স্বল্পভাষী হলেও প্রবীণ জাহাজ-কারিগর শিক্ষানবিশদের অনায়াসেই কাঠের নৌ-কাঠামোর জ্যামিতি বুঝিয়ে দিতেন।',
      whyBn: 'স্বভাবগতভাবে কম কথা বলা ও চুপচাপ থাকা মানুষ বোঝাতে "taciturn" ব্যবহৃত হয়।',
    },
  ],
  tenacious: [
    {
      en: 'Tenacious defense in the final ten minutes helped the visiting squad protect its narrow lead despite heavy rain.',
      clozeEn: 'Their _____ defense in the final ten minutes helped the visiting squad protect its narrow lead despite heavy rain.',
      bn: 'শেষ দশ মিনিটে তাদের নাছোড়বান্দা ও দৃঢ় রক্ষণ প্রবল বৃষ্টির মধ্যেও সফরকারী দলকে সামান্য ব্যবধানের জয় ধরে রাখতে সাহায্য করেছে।',
      whyBn: 'সহজে হাল না ছেড়ে দৃঢ়ভাবে আঁকড়ে থাকা মনোভাব বোঝাতে "tenacious" সঠিক।',
    },
  ],
  terse: [
    {
      en: 'Her terse two-line reply confirmed only that the shipment had cleared port customs without further detail.',
      clozeEn: 'Her _____ two-line reply confirmed only that the shipment had cleared port customs without further detail.',
      bn: 'তার সংক্ষিপ্ত ও চাঁছাছোলা দুই লাইনের উত্তরে বাড়তি কোনো বিবরণ ছাড়াই কেবল নিশ্চিত করা হয়েছিল যে চালানটি বন্দর শুল্ক ছাড়িয়েছে।',
      whyBn: 'বাহুল্যবর্জিত অত্যন্ত সংক্ষিপ্ত ও সরাসরি বক্তব্য বোঝাতে "terse" ব্যবহৃত হয়।',
    },
  ],
  tirade: [
    {
      en: 'Rather than addressing the missed delivery window, the manager launched into a loud ten-minute tirade about traffic.',
      clozeEn: 'Instead of solving the billing issue, the caller launched into a loud ten-minute _____ against customer service.',
      bn: 'বিলিং সমস্যার সমাধান করার বদলে ফোনকারী ব্যক্তি গ্রাহক সেবার বিরুদ্ধে দশ মিনিট ধরে উচ্চস্বরে তীব্র ভর্ৎসনা ও গালমন্দের ঝড় বইয়ে দিলেন।',
      whyBn: 'দীর্ঘ ও ক্ষুব্ধ আক্রমণাত্মক বক্তৃতা বা নিন্দার ঝড় বোঝাতে "tirade" ব্যবহৃত হয়।',
    },
  ],
  tractable: [
    {
      en: 'Once broken down into weekly milestones, the intimidating software migration proved far more tractable than expected.',
      clozeEn: 'Once broken down into weekly milestones, the intimidating software migration proved far more _____ than expected.',
      bn: 'সাপ্তাহিক মাইলফলকে ভাগ করে নেওয়ার পর জটিল সফটওয়্যার স্থানান্তর কাজটি প্রত্যাশার চেয়ে অনেক বেশি নিয়ন্ত্রণযোগ্য ও সামলানো সহজ প্রমাণিত হয়েছিল।',
      whyBn: 'সহজে পরিচালনা বা নিয়ন্ত্রণ করা যায় এমন অবস্থা বোঝাতে "tractable" ব্যবহৃত হয়।',
    },
  ],
  trenchant: [
    {
      en: 'Her trenchant critique exposed three hidden contradictions inside the ministry’s annual budget summary.',
      clozeEn: 'Her _____ critique exposed three hidden contradictions inside the ministry’s annual budget summary.',
      bn: 'তার তীক্ষ্ণ ও ধারালো সমালোচনা মন্ত্রণালয়ের বার্ষিক বাজেট সারসংক্ষেপের ভেতরের তিনটি গোপন স্ববিরোধিতা উন্মোচন করে দিয়েছে।',
      whyBn: 'যুক্তি বা বিশ্লেষণে অত্যন্ত ধারালো, তীক্ষ্ণ ও স্পষ্ট প্রভাবশালী গুণ বোঝাতে "trenchant" সঠিক।',
    },
  ],
  truculent: [
    {
      en: 'Instead of answering basic audit questions, the witness adopted a truculent tone that alienated the whole panel.',
      clozeEn: 'Instead of answering basic audit questions, the witness adopted a _____ tone that alienated the whole panel.',
      bn: 'সাধারণ নিরীক্ষা প্রশ্নের উত্তর দেওয়ার বদলে সাক্ষী এমন এক কলহপ্রিয় ও আগ্রাসী সুর বেছে নিলেন যা পুরো প্যানেলকে বিরক্ত করে তুলল।',
      whyBn: 'উগ্র, কলহপ্রিয় ও ঝগড়াটে আগ্রাসী মনোভাব বোঝাতে "truculent" ব্যবহৃত হয়।',
    },
  ],
  ubiquitous: [
    {
      en: 'QR payment stickers have become so ubiquitous across street markets that even tea stalls rarely handle loose coins.',
      clozeEn: 'QR payment stickers have become virtually _____ across street markets, even at small neighborhood tea stalls.',
      bn: 'রাস্তার বাজারগুলোতে কিউআর পেমেন্ট স্টিকার প্রায় সর্বব্যাপী হয়ে উঠেছে, এমনকি পাড়ার ছোট চায়ের দোকানেও।',
      whyBn: 'একই সাথে প্রায় সব জায়গায় বিদ্যমান বা সর্বব্যাপী অবস্থা বোঝাতে "ubiquitous" ব্যবহৃত হয়।',
    },
  ],
  unassuming: [
    {
      en: 'For a Nobel laureate, he wore remarkably unassuming clothes and waited patiently in the cafeteria queue.',
      clozeEn: 'For a Nobel laureate, he struck students as remarkably _____ and waited patiently in the cafeteria queue.',
      bn: 'একজন নোবেল বিজয়ী হয়েও শিক্ষার্থীদের কাছে তাকে দারুণ বিনয়ী ও নিরহংকার মনে হয়েছিল, যিনি ক্যান্টিনের লাইনে ধৈর্য ধরে অপেক্ষা করছিলেন।',
      whyBn: 'কৃতিত্ব থাকা সত্ত্বেও বিনয়ী ও জাহির না করা স্বভাব বোঝাতে "unassuming" ব্যবহৃত হয়।',
    },
  ],
  undermine: [
    {
      en: 'Constant rumors of unannounced layoffs quickly undermine morale even inside otherwise productive departments.',
      clozeEn: 'Constant rumors of unannounced layoffs quickly _____ morale even inside otherwise productive departments.',
      bn: 'আকস্মিক ছাঁটাইয়ের অবিরাম গুজব এমনিতে কর্মঠ বিভাগগুলোর ভেতরেও দ্রুত মনোবল দুর্বল ও ক্ষুণ্ণ করে দেয়।',
      whyBn: 'ভেতর থেকে ধীরে ধীরে ভিত্তি, আস্থা বা মনোবল দুর্বল করে দেওয়া অর্থে "undermine" ব্যবহৃত হয়।',
    },
  ],
  unequivocal: [
    {
      en: 'Environmental testers released an unequivocal report confirming that groundwater samples remained safe to drink.',
      clozeEn: 'Environmental testers released completely _____ results confirming that groundwater samples remained safe to drink.',
      bn: 'পরিবেশ পরীক্ষকেরা সম্পূর্ণ দ্ব্যর্থহীন ও সুস্পষ্ট ফলাফল প্রকাশ করে নিশ্চিত করেছেন যে ভূগর্ভস্থ পানির নমুনা পানের জন্য নিরাপদ রয়েছে।',
      whyBn: 'সন্দেহ বা দ্বিধার কোনো অবকাশ রাখে না এমন সুস্পষ্ট ও নিশ্চিত বক্তব্য বোঝাতে "unequivocal" সঠিক।',
    },
  ],
  unwitting: [
    {
      en: 'By forwarding the unverified spreadsheet, the intern became an unwitting accomplice in circulating false quarterly figures.',
      clozeEn: 'By forwarding the unverified spreadsheet, the intern became an _____ accomplice in circulating false quarterly figures.',
      bn: 'যাচাইবিহীন স্প্রেডশিটটি ফরোয়ার্ড করে শিক্ষানবিশ নিজের অজান্তেই ভুয়া ত্রৈমাসিক হিসাব ছড়িয়ে দেওয়ার সঙ্গী হয়ে পড়েছিলেন।',
      whyBn: 'নিজে না জেনে বা অসচেতনভাবে কোনো ঘটনায় জড়িয়ে পড়া বোঝাতে "unwitting" ব্যবহৃত হয়।',
    },
  ],
  urbane: [
    {
      en: 'An urbane host, he guided international guests through heated policy debates with effortless tact and warmth.',
      clozeEn: 'Always polite and genuinely _____, he guided international guests through heated policy debates with effortless tact.',
      bn: 'সর্বদা ভদ্র ও প্রকৃত অর্থেই মার্জিত-রুচিশীল এই সঞ্চালক আন্তর্জাতিক অতিথিদের উত্তপ্ত নীতি-বিতর্কের মধ্য দিয়েও অনায়াস কৌশলে পথ দেখিয়েছেন।',
      whyBn: 'নাগরিক রুচি, শালীনতা ও মার্জিত সামাজিক দক্ষতা বোঝাতে "urbane" ব্যবহৃত হয়।',
    },
  ],
  vacillate: [
    {
      en: 'Committees that vacillate between austerity and sudden expansion confuse local suppliers trying to plan inventories.',
      clozeEn: 'Committees that _____ between austerity and sudden expansion confuse local suppliers trying to plan inventories.',
      bn: 'যে কমিটিগুলো কৃচ্ছ্রসাধন এবং হঠাৎ সম্প্রসারণের মাঝে দোদুল্যমান থাকে, তারা মজুত পরিকল্পনা করতে চাওয়া স্থানীয় সরবরাহকারীদের বিভ্রান্ত করে।',
      whyBn: 'দুটি সিদ্ধান্ত বা মতের মাঝে দোলাচল ও স্থির হতে না পারা বোঝাতে "vacillate" ব্যবহৃত হয়।',
    },
  ],
  venerate: [
    {
      en: 'Generations of coastal sailors continue to venerate the nineteenth-century lighthouse keeper who saved three crews.',
      clozeEn: 'Generations of coastal sailors continue to _____ the nineteenth-century lighthouse keeper who saved three crews.',
      bn: 'উপকূলীয় নাবিকদের প্রজন্মের পর প্রজন্ম উনিশ শতকের সেই বাতিঘর-রক্ষককে গভীর শ্রদ্ধা ও সম্মান করে আসছে যিনি তিনটি জাহাজের নাবিকদের বাঁচিয়েছিলেন।',
      whyBn: 'গভীর ভক্তি ও পরম শ্রদ্ধার সাথে সম্মান করা অর্থে "venerate" ব্যবহৃত হয়।',
    },
  ],
  verbose: [
    {
      en: 'While the draft report contained solid census figures, its verbose paragraphs obscured the core policy recommendation.',
      clozeEn: 'While the draft report contained solid census figures, its _____ paragraphs obscured the core policy recommendation.',
      bn: 'খসড়া প্রতিবেদনে নির্ভরযোগ্য আদমশুমারির তথ্য থাকলেও এর শব্দবহুল ও অনর্থক দীর্ঘ অনুচ্ছেদগুলো মূল নীতি-সুপারিশকে আড়াল করে ফেলেছিল।',
      whyBn: 'প্রয়োজনের চেয়ে বেশি শব্দ ব্যবহার করে অযথা বক্তব্য দীর্ঘ করা বোঝাতে "verbose" ব্যবহৃত হয়।',
    },
  ],
  vindicate: [
    {
      en: 'Independent sonar scans arrived just in time to vindicate the marine geologist’s controversial fault-line theory.',
      clozeEn: 'Independent sonar scans arrived just in time to _____ the marine geologist’s controversial fault-line theory.',
      bn: 'স্বতন্ত্র সোনার স্ক্যান ঠিক সময়েই সামুদ্রিক ভূতত্ত্ববিদের বিতর্কিত চ্যুতি-রেখা তত্ত্বকে সঠিক বলে প্রমাণ ও দায়মুক্ত করেছে।',
      whyBn: 'সন্দেহ বা নিন্দার মুখে প্রমাণের সাহায্যে নির্দোষ বা সঠিক প্রমাণিত করা অর্থে "vindicate" ব্যবহৃত হয়।',
    },
  ],
  virulent: [
    {
      en: 'A virulent strain of rust fungus swept across poorly drained wheat fields within three days of the storm.',
      clozeEn: 'One unusually _____ strain of rust fungus swept across poorly drained wheat fields within three days of the storm.',
      bn: 'ঝড়ের তিন দিনের মধ্যেই মরিচা ছত্রাকের এক অস্বাভাবিক মারাত্মক ও বিষাক্ত ধরন জলাবদ্ধ গমক্ষেতে ছড়িয়ে পড়ে।',
      whyBn: 'রোগ বা বিদ্বেষের অত্যন্ত বিষাক্ত, ক্ষতিকর ও দ্রুত সংক্রামক রূপ বোঝাতে "virulent" ব্যবহৃত হয়।',
    },
  ],
  zeal: [
    {
      en: 'Young volunteers brought infectious zeal to the weekend literacy camp, staying past dusk to prepare reading cards.',
      clozeEn: 'Young volunteers brought infectious _____ to the weekend literacy camp, staying past dusk to prepare reading cards.',
      bn: 'তরুণ স্বেচ্ছাসেবকেরা সাপ্তাহিক সাক্ষরতা শিবিরে সংক্রামক উৎসাহ ও উদ্দীপনা নিয়ে এসেছিলেন এবং সন্ধ্যা পেরিয়েও পড়ার কার্ড তৈরি করেছিলেন।',
      whyBn: 'কোনো মহৎ উদ্দেশ্য বা কাজের প্রতি গভীর আবেগ ও অদম্য উৎসাহ বোঝাতে "zeal" ব্যবহৃত হয়।',
    },
  ],
  zenith: [
    {
      en: 'By its fiftieth anniversary, the regional orchestra reached the zenith of its artistic reputation.',
      clozeEn: 'By its fiftieth anniversary, the regional orchestra reached the very _____ of its artistic reputation.',
      bn: 'পঞ্চাশতম প্রতিষ্ঠাবার্ষিকীতে এসে আঞ্চলিক অর্কেস্ট্রাটি তার শৈল্পিক সুনামের সর্বোচ্চ শিখরে পৌঁছেছিল।',
      whyBn: 'সাফল্য, ক্ষমতা বা খ্যাতির চূড়ান্ত শীর্ষবিন্দু বোঝাতে "zenith" ব্যবহৃত হয়।',
    },
  ],
  tome: [
    {
      en: 'Rather than carrying the heavy three-volume reference tome on field trips, students consulted a pocket field guide.',
      clozeEn: 'Rather than carrying the heavy three-volume reference _____ on field trips, students consulted a pocket field guide.',
      bn: 'মাঠপর্যায়ের সফরে ভারী তিন খণ্ডের বিশাল আকরগ্রন্থ বয়ে নেওয়ার বদলে শিক্ষার্থীরা পকেট ফিল্ড গাইড ব্যবহার করত।',
      whyBn: 'বড়, ভারী এবং পাণ্ডিত্যপূর্ণ বই বোঝাতে "tome" ব্যবহৃত হয়।',
    },
  ],
  elegy: [
    {
      en: 'At the memorial gathering, the poet read a quiet elegy honoring fishermen lost during the autumn cyclone.',
      clozeEn: 'At the memorial gathering, the poet read a quiet _____ honoring fishermen lost during the autumn cyclone.',
      bn: 'স্মরণসভায় কবি শরতের ঘূর্ণিঝড়ে হারিয়ে যাওয়া জেলেদের স্মরণে একটি মর্মস্পর্শী শোকগীতি পাঠ করেন।',
      whyBn: 'মৃত ব্যক্তি বা হারানো কিছুর স্মরণে রচিত শোককবিতা বোঝাতে "elegy" ব্যবহৃত হয়।',
    },
  ],
  pariah: [
    {
      en: 'After exposing improper safety tests, the whistleblower initially felt treated like an office pariah before reforms passed.',
      clozeEn: 'After exposing improper safety tests, the whistleblower initially felt treated like an office _____ before reforms passed.',
      bn: 'ত্রুটিপূর্ণ নিরাপত্তা পরীক্ষা ফাঁস করার পর সংস্কার আইন পাস হওয়ার আগে তথ্যফাঁসকারী নিজেকে অফিসে একঘরে ও পরিত্যক্ত ব্যক্তির মতো বোধ করছিলেন।',
      whyBn: 'সমাজ বা গোষ্ঠী থেকে ঘৃণিত ও বর্জিত ব্যক্তি বোঝাতে "pariah" ব্যবহৃত হয়।',
    },
  ],
  quack: [
    {
      en: 'Health inspectors shut down the clinic after proving the unlicensed practitioner was a quack selling colored water as a cure.',
      clozeEn: 'Health inspectors shut down the clinic after proving the unlicensed practitioner was merely a _____ selling colored water.',
      bn: 'লাইসেন্সবিহীন চিকিৎসক যে রঙিন পানি ওষুধ বলে বিক্রি করা এক হাতুড়ে ভণ্ড, তা প্রমাণ হওয়ার পর স্বাস্থ্য পরিদর্শকেরা ক্লিনিকটি বন্ধ করে দেন।',
      whyBn: 'চিকিৎসা বা অন্য পেশায় ভুয়া জ্ঞান দাবি করা প্রতারক বা হাতুড়ে বোঝাতে "quack" ব্যবহৃত হয়।',
    },
  ],
  charlatan: [
    {
      en: 'Real physicists quickly exposed the charismatic lecturer as a charlatan whose miracle battery violated conservation laws.',
      clozeEn: 'Real physicists quickly exposed the charismatic lecturer as a _____ whose miracle battery violated conservation laws.',
      bn: 'প্রকৃত পদার্থবিজ্ঞানীরা দ্রুতই আকর্ষণীয় বক্তাকে একজন ভণ্ড প্রতারক হিসেবে চিহ্নিত করেন, যার কথিত অলৌকিক ব্যাটারি পদার্থবিজ্ঞানের মৌলিক সূত্র ভঙ্গ করছিল।',
      whyBn: 'বিশেষ দক্ষতা বা জ্ঞানের মিথ্যা দাবি করে মানুষকে ঠকানো ভণ্ড ব্যক্তি বোঝাতে "charlatan" ব্যবহৃত হয়।',
    },
  ],
  neophyte: [
    {
      en: 'Even as a neophyte in coastal navigation, she mastered compass bearings far sooner than older crew members expected.',
      clozeEn: 'Even as a total _____ in coastal navigation, she mastered compass bearings far sooner than older crew members expected.',
      bn: 'উপকূলীয় নৌচালনায় সম্পূর্ণ নবীন ও শিক্ষানবিশ হয়েও তিনি অভিজ্ঞ নাবিকদের প্রত্যাশার চেয়ে অনেক আগেই কম্পাস দিকনির্ণয়ে দক্ষ হয়ে ওঠেন।',
      whyBn: 'কোনো পেশা বা বিষয়ে একেবারে নতুন শিক্ষানবিশ বোঝাতে "neophyte" ব্যবহৃত হয়।',
    },
  ],
  maverick: [
    {
      en: 'Refusing to follow rigid textbook templates, the culinary maverick paired smoked river fish with wild citrus herbs.',
      clozeEn: 'Refusing to follow rigid textbook templates, the culinary _____ paired smoked river fish with wild citrus herbs.',
      bn: 'বাঁধাধরা পাঠ্যবইয়ের ছক মানতে অস্বীকার করে প্রথাবিরোধী ও স্বাধীনচেতা রন্ধনশিল্পী ধোঁয়ায় পোড়া নদীর মাছের সাথে বুনো লেবু পাতার সমন্বয় ঘটালেন।',
      whyBn: 'দলের প্রচলিত নিয়মের বাইরে স্বাধীনভাবে চলা ব্যতিক্রমী ব্যক্তি বোঝাতে "maverick" ব্যবহৃত হয়।',
    },
  ],
  recluse: [
    {
      en: 'Leaving diplomatic circles behind, the former ambassador lived as a quiet recluse on a hillside orchard.',
      clozeEn: 'Leaving diplomatic circles behind, the former ambassador lived as a quiet _____ on a hillside orchard.',
      bn: 'কূটনৈতিক মহল পেছনে ফেলে সাবেক রাষ্ট্রদূত পাহাড়ি ফলের বাগানে এক নীরব নিভৃতচারী নির্জনবাসী হিসেবে জীবনযাপন করতেন।',
      whyBn: 'জনসমাগম এড়িয়ে একাকী নির্জনে বাস করা ব্যক্তি বোঝাতে "recluse" ব্যবহৃত হয়।',
    },
  ],
  demagogue: [
    {
      en: 'Instead of proposing realistic flood defenses, the demagogue inflamed crowd resentments with scapegoating slogans.',
      clozeEn: 'Instead of proposing realistic flood defenses, the _____ inflamed crowd resentments with scapegoating slogans.',
      bn: 'বাস্তবসম্মত বন্যা-প্রতিরোধের প্রস্তাব দেওয়ার বদলে সেই উত্তেজনাসৃষ্টিকারী জননেতা বলির পাঁঠা বানানো স্লোগান দিয়ে জনতার ক্ষোভ উসকে দিয়েছিলেন।',
      whyBn: 'যুক্তির বদলে জনতার আবেগ ও কুসংস্কারকে উসকে দিয়ে ক্ষমতা খোঁজা নেতাকে "demagogue" বলে।',
    },
  ],
  hiatus: [
    {
      en: 'After a three-year construction hiatus caused by supply shortages, engineers resumed tunneling beneath the harbor.',
      clozeEn: 'After a three-year construction _____ caused by supply shortages, engineers resumed tunneling beneath the harbor.',
      bn: 'সরবরাহ সংকটের কারণে তিন বছরের নির্মাণ বিরতির পর প্রকৌশলীরা বন্দরের নিচে সুড়ঙ্গ খননের কাজ পুনরায় শুরু করলেন।',
      whyBn: 'কোনো চলমান কাজ বা ধারাবাহিকতায় সাময়িক বিরতি বা শূন্যতা বোঝাতে "hiatus" ব্যবহৃত হয়।',
    },
  ],
  quorum: [
    {
      en: 'Because snowstorms grounded four directors, the morning board session lacked a quorum to pass binding resolutions.',
      clozeEn: 'Because snowstorms grounded four directors, the morning board session lacked the required _____ to pass binding resolutions.',
      bn: 'তুষারঝড়ে চারজন পরিচালক আটকা পড়ায় সকালের পর্ষদ সভায় বাধ্যতামূলক প্রস্তাব পাসের জন্য প্রয়োজনীয় ন্যূনতম সদস্যসংখ্যা পূর্ণ হয়নি।',
      whyBn: 'সভার কার্যক্রম বৈধভাবে পরিচালনার জন্য ন্যূনতম উপস্থিত সদস্যসংখ্যাকে "quorum" বলে।',
    },
  ],
  daunt: [
    {
      en: 'Even hours of aggressive cross-examination could not daunt the young defense witness.',
      clozeEn: 'Even hours of aggressive cross-examination could not _____ the young defense witness.',
      bn: 'ঘণ্টার পর ঘণ্টা আক্রমণাত্মক জেরাও তরুণ আসামিপক্ষের সাক্ষীকে ভীত ও নিরুৎসাহিত করতে পারেনি।',
      whyBn: 'মানুষ বা দলকে ভয় দেখানো বা মনোবল ভেঙে দেওয়া বোঝাতে "daunt" ক্রিয়াটি কেবল ব্যক্তিবাচক কর্মের সাথে ব্যবহৃত হয়।',
    },
    {
      en: 'Steep climbs and freezing winds failed to daunt the seasoned mountain rescue team.',
      clozeEn: 'Steep climbs and freezing winds failed to _____ the seasoned mountain rescue team.',
      bn: 'খাড়া পাহাড়ি পথ ও হিমশীতল বাতাসও অভিজ্ঞ পর্বত-উদ্ধারকারী দলটির মনোবল দমাতে পারেনি।',
      whyBn: 'কঠিন পরিস্থিতির মাধ্যমে কারো সাহস বা সংকল্প দুর্বল করা অর্থে "daunt" এখানে যথাযথ।',
    },
  ],
  delve: [
    {
      en: 'Independent auditors decided to delve into ten years of municipal procurement ledgers.',
      clozeEn: 'Independent auditors decided to _____ into ten years of municipal procurement ledgers.',
      bn: 'স্বতন্ত্র নিরীক্ষকেরা দশ বছরের পৌর ক্রয় খতিয়ান গভীরভাবে খতিয়ে দেখার সিদ্ধান্ত নিয়েছেন।',
      whyBn: 'অকর্মক ক্রিয়া হিসেবে "delve" সাধারণত "into" প্রিপোজিশনের সাথে বসে গভীর অনুসন্ধান বোঝায়।',
    },
    {
      en: 'Historians rarely get the chance to delve into uncataloged nineteenth-century diplomatic cables.',
      clozeEn: 'Historians rarely get the chance to _____ into uncataloged nineteenth-century diplomatic cables.',
      bn: 'ইতিহাসবিদেরা কদাচিৎ উনিশ শতকের অ-তালিকাভুক্ত কূটনৈতিক তারবার্তার গভীরে অনুসন্ধান করার সুযোগ পান।',
      whyBn: '"Delve into" মানে কোনো বিষয় বা নথির গভীরে অনুসন্ধান ও গবেষণা করা।',
    },
  ],
  secrete: [
    {
      en: 'Before the inspection, corrupt clerks attempted to secrete the stolen bonds inside an unused locker.',
      clozeEn: 'Before the inspection, corrupt clerks attempted to _____ the stolen bonds inside an unused locker.',
      bn: 'পরিদর্শনের আগে দুর্নীতিগ্রস্ত কেরানিরা চুরি হওয়া বন্ডগুলো একটি অব্যবহৃত লকারের ভেতর লুকিয়ে রাখার চেষ্টা করেছিল।',
      whyBn: 'লুকানো বা গোপন স্থানে সরিয়ে রাখা অর্থে "secrete" বস্তুবাচক বা বাস্তব জিনিসের সাথে ব্যবহৃত হয়।',
      sense: 'verb: hide or conceal carefully',
    },
    {
      en: 'Certain desert shrubs secrete a waxy resin that prevents moisture loss under intense heat.',
      clozeEn: 'Certain desert shrubs _____ a waxy resin that prevents moisture loss under intense heat.',
      bn: 'মরুভূমির কিছু গুল্ম তীব্র তাপে আর্দ্রতা ক্ষয় রোধ করতে মোমজাতীয় রজন নিঃসরণ করে।',
      whyBn: 'জৈবিক বা রাসায়নিক অর্থে গ্রন্থি বা উদ্ভিদ থেকে তরল/পদার্থ নিঃসরণ করা বোঝাতেও "secrete" ব্যবহৃত হয়।',
      sense: 'verb: discharge or release liquid',
    },
  ],
  culminate: [
    {
      en: 'Months of back-channel diplomacy are expected to culminate in a binding maritime treaty this Friday.',
      clozeEn: 'Months of back-channel diplomacy are expected to _____ in a binding maritime treaty this Friday.',
      bn: 'কয়েক মাসের নেপথ্য কূটনীতি এই শুক্রবার একটি বাধ্যতামূলক সমুদ্র চুক্তিতে চূড়ান্ত পরিণতি পাবে বলে আশা করা হচ্ছে।',
      whyBn: '"Culminate in" অর্থ ধারাবাহিক প্রচেষ্টার পর চূড়ান্ত শিখরে বা পরিণতিতে পৌঁছানো।',
    },
    {
      en: 'The week-long literary festival will culminate with an evening award ceremony at the town hall.',
      clozeEn: 'The week-long literary festival will _____ with an evening award ceremony at the town hall.',
      bn: 'সপ্তাহব্যাপী সাহিত্য উৎসবটি টাউন হলে সন্ধ্যার পুরস্কার বিতরণী অনুষ্ঠানের মাধ্যমে সমাপ্তি ও চূড়ান্ত পর্যায়ে পৌঁছাবে।',
      whyBn: 'কোনো অনুষ্ঠান বা প্রক্রিয়ার চূড়ান্ত সমাপ্তি বোঝাতে "culminate" সঠিক।',
    },
  ],
  incline: [
    {
      en: 'Based on early survey returns, senior analysts incline toward a cautious revenue forecast.',
      clozeEn: 'Based on early survey returns, senior analysts _____ toward a cautious revenue forecast.',
      bn: 'প্রাথমিক জরিপের ফলাফলের ভিত্তিতে জ্যেষ্ঠ বিশ্লেষকেরা সতর্ক রাজস্ব পূর্বাভাসের দিকেই ঝুঁকছেন।',
      whyBn: 'কোনো মতামত বা সিদ্ধান্তের দিকে ঝুঁকে পড়া বোঝাতে "incline toward" ব্যবহৃত হয়।',
      sense: 'verb: lean toward an opinion',
    },
    {
      en: 'Cyclists dismounted as the gravel trail rose up a steep rocky incline.',
      clozeEn: 'Cyclists dismounted as the gravel trail rose up a steep rocky _____.',
      bn: 'নুড়ি পাথরের পথটি খাড়া ও পাথুরে ঢাল বেয়ে ওপরে উঠে যাওয়ায় সাইকেল চালকেরা নেমে পড়লেন।',
      whyBn: 'বিশেষ্য হিসেবে "incline" অর্থ ঢাল বা চড়াই।',
      sense: 'noun: slope or slant',
    },
  ],
  rein: [
    {
      en: 'Central bank governors moved swiftly to rein in speculative lending before inflation accelerated.',
      clozeEn: 'Central bank governors moved swiftly to _____ in speculative lending before inflation accelerated.',
      bn: 'মুদ্রাস্ফীতি বাড়ার আগেই কেন্দ্রীয় ব্যাংকের গভর্নরেরা ফটকা ঋণ নিয়ন্ত্রণে আনতে দ্রুত পদক্ষেপ নিয়েছেন।',
      whyBn: 'অতিরিক্ত প্রবণতা বা ব্যয় সংযত ও নিয়ন্ত্রিত করা বোঝাতে "rein in" ব্যবহৃত হয়।',
    },
    {
      en: 'The experienced rider kept a steady hand on the horse’s rein along the narrow ridge.',
      clozeEn: 'The experienced rider kept a steady hand on the horse’s _____ along the narrow ridge.',
      bn: 'অভিজ্ঞ অশ্বারোহী সরু পাহাড়ি পথ ধরে চলার সময় ঘোড়ার লাগামের ওপর স্থির হাত রেখেছিলেন।',
      whyBn: 'বিশেষ্য হিসেবে "rein" অর্থ ঘোড়া বা পরিস্থিতি নিয়ন্ত্রণের লাগাম।',
    },
  ],
  brook: [
    {
      en: 'The presiding judge made clear that the court would brook no further procedural delays.',
      clozeEn: 'The presiding judge made clear that the court would _____ no further procedural delays.',
      bn: 'সভাপতি বিচারক স্পষ্ট জানিয়ে দিয়েছেন যে আদালত আর কোনো পদ্ধতিগত বিলম্ব সহ্য করবে না।',
      whyBn: 'ক্রিয়া হিসেবে "brook" (প্রায়শই নেতিবাচক বাক্যে) অর্থ সহ্য করা বা মেনে নেওয়া।',
      sense: 'verb: tolerate or allow',
    },
    {
      en: 'Wildflowers grew thickly along the banks of a clear mountain brook behind the cabin.',
      clozeEn: 'Wildflowers grew thickly along the banks of a clear mountain _____ behind the cabin.',
      bn: 'কুটিরের পেছনে স্বচ্ছ পাহাড়ি ঝরনা বা ছোট নদীর তীর ঘেঁষে ঘন হয়ে বুনোফুল ফুটেছিল।',
      whyBn: 'বিশেষ্য হিসেবে "brook" অর্থ ছোট নদী বা স্রোতস্বিনী।',
      sense: 'noun: small stream',
    },
  ],
  flag: [
    {
      en: 'Runners’ energy began to flag noticeably during the final uphill kilometers under midday heat.',
      clozeEn: 'Runners’ energy began to _____ noticeably during the final uphill kilometers under midday heat.',
      bn: 'দুপুরের রোদে শেষ দিকের চড়াই কিলোমিটারগুলোতে দৌড়বিদদের শক্তি স্পষ্টভাবেই কমে আসতে শুরু করে।',
      whyBn: 'ক্রিয়া হিসেবে "flag" অর্থ দুর্বল হয়ে পড়া বা উৎসাহ-শক্তি হ্রাস পাওয়া।',
      sense: 'verb: weaken or lose vigor',
    },
    {
      en: 'Auditors were instructed to flag any invoice missing an authorized supervisor signature.',
      clozeEn: 'Auditors were instructed to _____ any invoice missing an authorized supervisor signature.',
      bn: 'অনুমোদিত তত্ত্বাবধায়কের স্বাক্ষরবিহীন যেকোনো চালান চিহ্নিত করতে নিরীক্ষকদের নির্দেশ দেওয়া হয়েছিল।',
      whyBn: 'দৃষ্টি আকর্ষণের জন্য চিহ্নিত করা অর্থেও "flag" ব্যবহৃত হয়।',
      sense: 'verb: mark for attention',
    },
  ],
  harbor: [
    {
      en: 'Despite the public handshake, several committee members continued to harbor doubts about the merger.',
      clozeEn: 'Despite the public handshake, several committee members continued to _____ doubts about the merger.',
      bn: 'প্রকাশ্য করমর্দন সত্ত্বেও কমিটির কয়েকজন সদস্য একীভূতকরণ নিয়ে মনের ভেতর সন্দেহ পুষে রেখেছিলেন।',
      whyBn: 'ক্রিয়া হিসেবে "harbor" মানে মনের মধ্যে সন্দেহ, ক্ষোভ বা অনুভূতি লালন/পোষণ করা।',
      sense: 'verb: hold feelings in mind',
    },
    {
      en: 'Fishing trawlers sought shelter inside the deep coastal harbor ahead of the tropical cyclone.',
      clozeEn: 'Fishing trawlers sought shelter inside the deep coastal _____ ahead of the tropical cyclone.',
      bn: 'ঘূর্ণিঝড়ের আগে মাছ ধরার ট্রলারগুলো গভীর উপকূলীয় বন্দরে আশ্রয় নিয়েছিল।',
      whyBn: 'বিশেষ্য হিসেবে "harbor" অর্থ পোতাশ্রয় বা বন্দর।',
      sense: 'noun: sheltered port',
    },
  ],
  husband: [
    {
      en: 'During the prolonged drought, farmers had to husband every liter of stored irrigation water.',
      clozeEn: 'During the prolonged drought, farmers had to _____ every liter of stored irrigation water.',
      bn: 'দীর্ঘ খরার সময় কৃষকদের সংরক্ষিত সেচের পানির প্রতিটি লিটার অত্যন্ত মিতব্যয়িতার সাথে ব্যবহার করতে হয়েছিল।',
      whyBn: 'ক্রিয়া হিসেবে "husband" অর্থ সম্পদ বা রসদ অত্যন্ত হিসাব করে ও মিতব্যয়িতার সাথে পরিচালনা করা।',
      sense: 'verb: manage resources economically',
    },
  ],
  table: [
    {
      en: 'Citing incomplete cost estimates, the finance board voted to table the transit bill until next session.',
      clozeEn: 'Citing incomplete cost estimates, the finance board voted to _____ the transit bill until next session.',
      bn: 'অসম্পূর্ণ ব্যয়ের হিসাব দেখিয়ে অর্থ পর্ষদ পরবর্তী অধিবেশন পর্যন্ত পরিবহন বিলটি স্থগিত রাখার পক্ষে ভোট দেয়।',
      whyBn: 'আনুষ্ঠানিক আলোচনায় কোনো প্রস্তাব বা বিল আপাতত মুলতবি/স্থগিত রাখা বোঝাতে "table" ক্রিয়া ব্যবহৃত হয়।',
      sense: 'verb: postpone discussion of a proposal',
    },
  ],
  tender: [
    {
      en: 'Facing intense scrutiny over procurement irregularities, the director chose to tender his resignation immediately.',
      clozeEn: 'Facing intense scrutiny over procurement irregularities, the director chose to _____ his resignation immediately.',
      bn: 'ক্রয়-সংক্রান্ত অনিয়মের কড়া নজরদারির মুখে পরিচালক অবিলম্বে নিজের পদত্যাগপত্র পেশ করার সিদ্ধান্ত নেন।',
      whyBn: 'ক্রিয়া হিসেবে "tender" অর্থ আনুষ্ঠানিকভাবে পদত্যাগ, প্রস্তাব বা অর্থ পেশ করা।',
      sense: 'verb: offer formally',
    },
    {
      en: 'A skilled nurse cleaned the tender wound gently so the patient felt minimal discomfort.',
      clozeEn: 'A skilled nurse cleaned the _____ wound gently so the patient felt minimal discomfort.',
      bn: 'দক্ষ নার্সটি সংবেদনশীল ও ব্যথাযুক্ত ক্ষতস্থানটি আলতোভাবে পরিষ্কার করলেন যাতে রোগী ন্যূনতম কষ্ট পান।',
      whyBn: 'বিশেষণ হিসেবে "tender" অর্থ কোমল, স্পর্শকাতর বা ব্যথাপ্রবণ।',
      sense: 'adjective: delicate or sensitive',
    },
  ],
  temper: [
    {
      en: 'Veteran diplomats try to temper bold public promises with realistic fiscal timelines.',
      clozeEn: 'Veteran diplomats try to _____ bold public promises with realistic fiscal timelines.',
      bn: 'অভিজ্ঞ কূটনীতিকেরা উচ্চাভিলাষী প্রকাশ্য প্রতিশ্রুতিকে বাস্তবসম্মত আর্থিক সময়সীমার সাথে সামঞ্জস্যপূর্ণ ও প্রশমিত করার চেষ্টা করেন।',
      whyBn: 'ক্রিয়া হিসেবে "temper" অর্থ কোনো কঠোর বা চরম বিষয়কে সংযত, নমনীয় বা ভারসাম্যপূর্ণ করা।',
      sense: 'verb: moderate or soften',
    },
  ],
  weather: [
    {
      en: 'Diversified exports helped the island economy weather the global shipping downturn intact.',
      clozeEn: 'Diversified exports helped the island economy _____ the global shipping downturn intact.',
      bn: 'বৈচিত্র্যময় রপ্তানি দ্বীপটির অর্থনীতিকে বৈশ্বিক নৌপরিবহন মন্দা নিরাপদে কাটিয়ে উঠতে সহায়তা করেছে।',
      whyBn: 'ক্রিয়া হিসেবে "weather" অর্থ কঠিন সংকট বা ঝড় নিরাপদে অতিক্রম করা।',
      sense: 'verb: endure safely through difficulty',
    },
  ],
  champion: [
    {
      en: 'Throughout her career on the bench, the justice continued to champion equal legal representation.',
      clozeEn: 'Throughout her career on the bench, the justice continued to _____ equal legal representation.',
      bn: 'বিচারকের আসনে পুরো কর্মজীবন জুড়ে তিনি সমান আইনি প্রতিনিধিত্বের পক্ষে দৃঢ়ভাবে সমর্থন ও সওয়াল করে গেছেন।',
      whyBn: 'ক্রিয়া হিসেবে "champion" অর্থ কোনো নীতি বা অধিকারকে জোরালোভাবে সমর্থন ও রক্ষা করা।',
      sense: 'verb: vigorously support a cause',
    },
  ],
  discreet: [
    {
      en: 'Senior diplomats are expected to remain discreet when sensitive border negotiations are underway.',
      clozeEn: 'Senior diplomats are expected to remain _____ when sensitive border negotiations are underway.',
      bn: 'সংবেদনশীল সীমান্ত আলোচনা চলাকালে জ্যেষ্ঠ কূটনীতিকদের সতর্ক ও বিচক্ষণভাবে গোপনীয়তা রক্ষা করার কথা।',
      whyBn: '"Discreet" অর্থ কথাবার্তা ও আচরণে বিচক্ষণ, সতর্ক এবং গোপনীয়তা রক্ষাকারী।',
    },
  ],
  discrete: [
    {
      en: 'The curriculum divides advanced reading comprehension into six discrete skill modules.',
      clozeEn: 'The curriculum divides advanced reading comprehension into six _____ skill modules.',
      bn: 'পাঠ্যক্রমটি উচ্চতর পঠন দক্ষতাকে ছয়টি স্বতন্ত্র ও পৃথক দক্ষতা মডিউলে বিভক্ত করেছে।',
      whyBn: '"Discrete" অর্থ পরস্পর থেকে স্পষ্টভাবে পৃথক বা স্বতন্ত্র।',
    },
  ],
  illicit: [
    {
      en: 'Border inspectors intercepted an illicit shipment of antiquities hidden inside timber crates.',
      clozeEn: 'Border inspectors intercepted an _____ shipment of antiquities hidden inside timber crates.',
      bn: 'সীমান্ত পরিদর্শকেরা কাঠের বাক্সের ভেতর লুকানো পুরাকীর্তির একটি অবৈধ চালান আটক করেছেন।',
      whyBn: '"Illicit" অর্থ আইন বা প্রচলিত নিয়মবিরুদ্ধ ও অবৈধ।',
    },
  ],
  apprise: [
    {
      en: 'Emergency coordinators asked field officers to apprise headquarters immediately of any levee breaches.',
      clozeEn: 'Emergency coordinators asked field officers to _____ headquarters immediately of any levee breaches.',
      bn: 'জরুরি সমন্বয়কারীরা মাঠপর্যায়ের কর্মকর্তাদের বাঁধ ভাঙার যেকোনো খবর তাৎক্ষণিকভাবে সদর দপ্তরকে জানাতে বলেছেন।',
      whyBn: '"Apprise" অর্থ কাউকে কোনো গুরুত্বপূর্ণ ঘটনা বা সিদ্ধান্ত সম্পর্কে আনুষ্ঠানিকভাবে অবহিত করা।',
    },
  ],
  appraise: [
    {
      en: 'Independent art specialists were hired to appraise the historic collection before insurance renewal.',
      clozeEn: 'Independent art specialists were hired to _____ the historic collection before insurance renewal.',
      bn: 'বিমা নবায়নের আগে ঐতিহাসিক সংগ্রহটির মূল্য ও মান নির্ধারণ করতে স্বতন্ত্র শিল্প-বিশেষজ্ঞদের নিয়োগ দেওয়া হয়েছিল।',
      whyBn: '"Appraise" অর্থ কোনো সম্পদ, কাজ বা পারফরম্যান্সের মূল্য বা মান মূল্যায়ন করা।',
    },
  ],
  prescribe: [
    {
      en: 'Updated hospital protocols prescribe strict sterilization steps prior to every minor procedure.',
      clozeEn: 'Updated hospital protocols _____ strict sterilization steps prior to every minor procedure.',
      bn: 'হালনাগাদ হাসপাতাল নীতিমালায় প্রতিটি ছোট অস্ত্রোপচারের আগেও কঠোর জীবাণুমুক্তকরণ ধাপ অনুসরণের নির্দেশ দেওয়া হয়েছে।',
      whyBn: '"Prescribe" অর্থ নিয়ম বা চিকিৎসা হিসেবে কোনো কিছু স্পষ্টভাবে নির্ধারণ বা নির্দেশ দেওয়া।',
    },
  ],
  proscribe: [
    {
      en: 'Strict campaign finance statutes proscribe undisclosed cash donations from foreign entities.',
      clozeEn: 'Strict campaign finance statutes _____ undisclosed cash donations from foreign entities.',
      bn: 'কঠোর নির্বাচনী অর্থায়ন আইনে বিদেশি সত্তার কাছ থেকে অপ্রকাশিত নগদ অনুদান সম্পূর্ণ নিষিদ্ধ করা হয়েছে।',
      whyBn: '"Proscribe" অর্থ আনুষ্ঠানিকভাবে নিষিদ্ধ করা বা বেআইনি ঘোষণা করা।',
    },
  ],
  censor: [
    {
      en: 'Wartime press officers routinely censor troop coordinates before dispatches reach newspapers.',
      clozeEn: 'Wartime press officers routinely _____ troop coordinates before dispatches reach newspapers.',
      bn: 'যুদ্ধকালীন সংবাদ কর্মকর্তারা প্রতিবেদন পত্রিকায় পৌঁছানোর আগেই নিয়মিতভাবে সেনা অবস্থানের তথ্য বাদ দেন বা সেন্সর করেন।',
      whyBn: '"Censor" অর্থ আপত্তিকর বা সংবেদনশীল অংশ প্রকাশের আগে বাদ দেওয়া বা নিয়ন্ত্রণ করা।',
    },
  ],
  flaunt: [
    {
      en: 'Wealthy newcomers who flaunt luxury cars rarely win lasting respect inside quiet neighborhoods.',
      clozeEn: 'Wealthy newcomers who _____ luxury cars rarely win lasting respect inside quiet neighborhoods.',
      bn: 'যারা শান্ত পাড়ায় বিলাসবহুল গাড়ির দাম্ভিক প্রদর্শনী করে, সেই বিত্তবান নবাগতেরা কদাচিৎ স্থায়ী শ্রদ্ধা অর্জন করে।',
      whyBn: '"Flaunt" অর্থ লোকদেখানো ভঙ্গিতে অহংকারের সাথে কিছু প্রদর্শন করা।',
    },
  ],
  venal: [
    {
      en: 'Investigative reporters exposed a venal inspector who traded safety permits for covert bribes.',
      clozeEn: 'Investigative reporters exposed a _____ inspector who traded safety permits for covert bribes.',
      bn: 'অনুসন্ধানী সাংবাদিকেরা এমন এক দুর্নীতিগ্রস্ত পরিদর্শককে উন্মোচন করেছেন যিনি গোপন ঘুষের বিনিময়ে নিরাপত্তা ছাড়পত্র দিতেন।',
      whyBn: '"Venal" অর্থ অর্থ বা ঘুষের বিনিময়ে বিক্রি হতে প্রস্তুত, অর্থাৎ দুর্নীতিপরায়ণ।',
    },
  ],
  venial: [
    {
      en: 'Calling the formatting oversight a venial slip, the editor approved the proof after one quick correction.',
      clozeEn: 'Calling the formatting oversight a _____ slip, the editor approved the proof after one quick correction.',
      bn: 'বিন্যাসগত ত্রুটিটিকে সামান্য ও ক্ষমাযোগ্য ভুল বলে অভিহিত করে সম্পাদক দ্রুত সংশোধনের পর প্রুফটি অনুমোদন করেন।',
      whyBn: '"Venial" অর্থ লঘু, সামান্য বা সহজে ক্ষমাযোগ্য ত্রুটি।',
    },
  ],
  disinterested: [
    {
      en: 'A genuinely disinterested mediator must hold no financial stake in either disputing firm.',
      clozeEn: 'A genuinely _____ mediator must hold no financial stake in either disputing firm.',
      bn: 'প্রকৃত অর্থেই নিরপেক্ষ মধ্যস্থতাকারীর বিবাদমান কোনো প্রতিষ্ঠানেই আর্থিক স্বার্থ থাকা উচিত নয়।',
      whyBn: '"Disinterested" অর্থ স্বার্থের ঊর্ধ্বে থাকা নিরপেক্ষ ও পক্ষপাতহীন।',
    },
  ],
  uninterested: [
    {
      en: 'Several guests looked noticeably uninterested once the speaker moved to technical tax tables.',
      clozeEn: 'Several guests looked noticeably _____ once the speaker moved to technical tax tables.',
      bn: 'বক্তা করের জটিল সারণিতে চলে যাওয়ার সাথে সাথে কয়েকজন অতিথিকে স্পষ্টভাবে অনাগ্রহী দেখাচ্ছিল।',
      whyBn: '"Uninterested" অর্থ কোনো বিষয়ে আগ্রহহীন বা উদাসীন।',
    },
  ],
  tortuous: [
    {
      en: 'Pilgrims followed a tortuous mountain footpath that wound sharply around three limestone ridges.',
      clozeEn: 'Pilgrims followed a _____ mountain footpath that wound sharply around three limestone ridges.',
      bn: 'তীর্থযাত্রীরা তিনটি চুনাপাথরের শৈলশিরার চারপাশ ঘুরে যাওয়া আঁকাবাঁকা ও প্যাঁচালো পাহাড়ি পথ অনুসরণ করেছিলেন।',
      whyBn: '"Tortuous" অর্থ আঁকাবাঁকা, প্যাঁচালো বা জটিলভাবে ঘোরানো।',
    },
  ],
  torturous: [
    {
      en: 'Marathon runners endured torturous muscle cramps across the final uphill stretch.',
      clozeEn: 'Marathon runners endured _____ muscle cramps across the final uphill stretch.',
      bn: 'ম্যারাথন দৌড়বিদেরা শেষ চড়াই অংশে তীব্র যন্ত্রণাদায়ক পেশির টান সহ্য করেছেন।',
      whyBn: '"Torturous" অর্থ অত্যন্ত পীড়াদায়ক বা যন্ত্রণাদায়ক।',
    },
  ],
  compliment: [
    {
      en: 'The visiting conductor paid the youth orchestra a sincere compliment on their rhythmic precision.',
      clozeEn: 'The visiting conductor paid the youth orchestra a sincere _____ on their rhythmic precision.',
      bn: 'অতিথি কন্ডাক্টর তরুণ অর্কেস্ট্রা দলটির তাল-লয়ের নিখুঁত পরিবেশনার জন্য আন্তরিক প্রশংসা করেন।',
      whyBn: '"Compliment" অর্থ প্রশংসা বা সৌজন্যমূলক অভিনন্দন।',
    },
  ],
  complement: [
    {
      en: 'Analytical statistics serve as an indispensable complement to historical archival research.',
      clozeEn: 'Analytical statistics serve as an indispensable _____ to historical archival research.',
      bn: 'ঐতিহাসিক নথিপত্র গবেষণার একটি অপরিহার্য পরিপূরক হিসেবে বিশ্লেষণমূলক পরিসংখ্যান কাজ করে।',
      whyBn: '"Complement" অর্থ যা অন্য কিছুকে পরিপূর্ণ করে বা তার মান বাড়ায় (পরিপূরক)।',
    },
  ],
  eminent: [
    {
      en: 'An eminent constitutional scholar delivered the opening lecture at the annual legal symposium.',
      clozeEn: 'An _____ constitutional scholar delivered the opening lecture at the annual legal symposium.',
      bn: 'বার্ষিক আইন আলোচনা সভায় একজন খ্যাতিমান ও বরেণ্য সংবিধান বিশেষজ্ঞ উদ্বোধনী বক্তৃতা দেন।',
      whyBn: '"Eminent" অর্থ সুপ্রতিষ্ঠিত, খ্যাতিমান ও সম্মানিত।',
    },
  ],
  imminent: [
    {
      en: 'Barometers fell steeply all afternoon, signaling that a coastal gale was imminent.',
      clozeEn: 'Barometers fell steeply all afternoon, signaling that a coastal gale was _____.',
      bn: 'বিকেল জুড়ে ব্যারোমিটারের পারদ দ্রুত নেমে যাওয়ায় বোঝা যাচ্ছিল যে উপকূলীয় ঝড় আসন্ন।',
      whyBn: '"Imminent" অর্থ অতি নিকটবর্তী বা এক্ষুনি ঘটতে যাচ্ছে এমন (আসন্ন)।',
    },
  ],
  credible: [
    {
      en: 'Because the lab logs matched timestamps across three clinics, judges found the testimony credible.',
      clozeEn: 'Because the lab logs matched timestamps across three clinics, judges found the testimony _____.',
      bn: 'তিনটি ক্লিনিকের সময়-নথির সাথে ল্যাব রেকর্ড মিলে যাওয়ায় বিচারকেরা সাক্ষ্যটিকে বিশ্বাসযোগ্য মনে করেছেন।',
      whyBn: '"Credible" অর্থ প্রমাণ বা যুক্তির ভিত্তিতে বিশ্বাসযোগ্য ও আস্থাভাজন।',
    },
  ],
  pacify: [
    {
      en: 'Swift restitution and clear communication helped pacify frustrated commuters after the rail strike.',
      clozeEn: 'Swift restitution and clear communication helped _____ frustrated commuters after the rail strike.',
      bn: 'রেল ধর্মঘটের পর দ্রুত ক্ষতিপূরণ ও স্পষ্ট যোগাযোগ হতাশ যাত্রীদের শান্ত করতে সহায়তা করেছে।',
      whyBn: 'ক্ষুব্ধ মানুষ বা জনতাকে শান্ত করা বোঝাতে "pacify" ব্যবহৃত হয়।',
    },
  ],
  aggravate: [
    {
      en: 'Delays in emergency repairs will only aggravate traffic congestion along the northern highway.',
      clozeEn: 'Delays in emergency repairs will only _____ traffic congestion along the northern highway.',
      bn: 'জরুরি মেরামতে বিলম্ব উত্তরের মহাসড়কে যানজটকে কেবল আরও প্রকট ও গুরুতর করে তুলবে।',
      whyBn: 'আগে থেকেই থাকা কোনো সমস্যা বা পরিস্থিতিকে আরও খারাপ করা বোঝাতে "aggravate" সঠিক।',
    },
  ],
  refute: [
    {
      en: 'Independent satellite imagery helped scientists refute claims that coastal erosion had halted.',
      clozeEn: 'Independent satellite imagery helped scientists _____ claims that coastal erosion had halted.',
      bn: 'স্বতন্ত্র স্যাটেলাইট চিত্র বিজ্ঞানীদের উপকূলীয় ভাঙন থেমে যাওয়ার দাবিটি তথ্যপ্রমাণসহ খণ্ডন করতে সহায়তা করেছে।',
      whyBn: 'তথ্য ও যুক্তির মাধ্যমে কোনো দাবি বা বক্তব্য ভুল প্রমাণ করাকে "refute" বলে।',
    },
  ],
};

/**
 * Words that require prepositional complements or should never appear as bare predicate adjectives
 * in generic fallback templates.
 */
export const COMPLEMENT_ADJECTIVES = new Set([
  'tantamount',
  'devoid',
  'bereft',
  'fraught',
  'replete',
  'averse',
  'impervious',
  'immune',
  'conducive',
  'cognizant',
  'amenable',
  'akin',
  'prone',
  'oblivious',
  'redolent',
  'privy',
  'susceptible',
  'commensurate',
  'indifferent',
  'liable',
]);

/**
 * Words that are concrete objects, roles, or countable events (must not go into uncountable mood/atmosphere frames).
 */
export const CONCRETE_OR_ROLE_NOUNS = new Set([
  'amenity',
  'itinerary',
  'tome',
  'elegy',
  'panacea',
  'talisman',
  'fresco',
  'chronicle',
  'mandate',
  'subpoena',
  'warrant',
  'affidavit',
  'plebiscite',
  'brochure',
  'sextant',
  'levee',
  'cul-de-sac',
  'berth',
  'shard',
  'arabesque',
  'petrichor',
  'cacography',
  'arbiter',
  'miscreant',
  'quack',
  'charlatan',
  'plagiarist',
  'yeoman',
  'pariah',
  'malingerer',
  'pedant',
  'reprobate',
  'neophyte',
  'libertine',
  'fatalist',
  'sycophant',
  'miser',
  'cynic',
  'demagogue',
  'despot',
  'clique',
  'junta',
  'maverick',
  'zealot',
  'ruffian',
  'savant',
  'stoic',
  'recluse',
  'bastion',
  'citadel',
  'bulwark',
  'anachronism',
  'eulogy',
  'panegyric',
  'diatribe',
  'harangue',
  'tirade',
  'parable',
  'dirge',
  'bard',
  'homily',
  'tryst',
  'odyssey',
  'quorum',
  'nexus',
  'hiatus',
  'litany',
  'dross',
  'nostrum',
  'enigma',
  'conundrum',
  'paradox',
  'boon',
  'bane',
  'catalyst',
  'pinnacle',
  'zenith',
  'nadir',
  'epilogue',
  'prologue',
  'prelude',
  'monograph',
  'compendium',
  'archive',
  'beacon',
  'vestige',
  'artifact',
  'edict',
  'treatise',
  'manifesto',
  'anthology',
  'glossary',
  'caricature',
  'satire',
  'parody',
  'allegory',
  'aphorism',
  'epigram',
  'axiom',
  'maxim',
  'euphemism',
  'palindrome',
  'anagram',
  'acronym',
  'homonym',
  'curmudgeon',
  'dilettante',
  'polymath',
  'prodigy',
  'martinet',
  'hedonist',
  'epicure',
  'sybarite',
  'altruist',
  'philanthropist',
  'pragmatist',
  'iconoclast',
  'heretic',
  'anarchist',
  'autocrat',
  'tyrant',
  'mentor',
  'novice',
  'acolyte',
  'protege',
  'harbinger',
  'forerunner',
  'precursor',
  'nemesis',
  'adversary',
  'protagonist',
  'antagonist',
  'foil',
  'cohort',
  'faction',
  'cadre',
  'coterie',
  'conclave',
  'syndicate',
  'consortium',
  'monopoly',
  'cartel',
  'embargo',
  'armistice',
  'ceasefire',
  'impasse',
  'quagmire',
  'labyrinth',
  'sanctuary',
  'asylum',
  'oasis',
  'chasm',
  'precipice',
  'abyss',
  'vortex',
  'mausoleum',
  'catacomb',
  'facade',
  'edifice',
  'turret',
  'portico',
  'alcove',
  'vestibule',
  'atelier',
  'foundry',
  'conservatory',
  'menagerie',
  'aqueduct',
  'conduit',
  'catalyst',
  'elixer',
  'elixir',
  'placebo',
  'antidote',
  'vaccine',
  'amulet',
  'artifact',
  'heirloom',
  'relic',
  'memento',
  'keepsake',
  'ledger',
  'dossier',
  'scroll',
  'parchment',
  'manuscript',
  'folio',
  'epistle',
  'missive',
  'dispatch',
  'bulletin',
  'gazette',
  'almanac',
  'annals',
  'census',
  'roster',
  'schedule',
  'agenda',
  'docket',
  'verdict',
  'decree',
  'statute',
  'ordinance',
  'injunction',
  'indictment',
  'penalty',
  'fine',
  'tariff',
  'stipend',
  'bounty',
  'dowry',
  'pittance',
  'windfall',
  'surplus',
  'deficit',
  'embezzlement',
]);

const ROLE_NOUN_HINTS =
  /\b(person|someone|who|writer|poet|speaker|leader|critic|worker|student|teacher|judge|ruler|follower|believer|scholar|artist|doctor|liar|thief|beginner|expert|advocate|opponent|reformer|collector|wanderer)\b/i;

const ABSTRACT_STATE_NOUN_HINTS =
  /\b(quality|state|feeling|attitude|quality of|tendency|lack|shortage|abundance|hostility|anger|harmony|clarity|confusion|wisdom|courage|fear|grief|joy|calm|honesty|deceit|generosity|greed|pride|humility|energy|laziness)\b/i;

const PERSON_ADJ_HINTS =
  /\b(person|character|behavior|manner|speaker|talk|friendly|rude|generous|stingy|honest|dishonest|brave|cowardly|lazy|hardworking|stubborn|humble|arrogant|wise|foolish|talkative|silent|calm|irritable|naive|cunning|bold|shy|kind|cruel|loyal)\b/i;

function conjugateThirdPerson(verb: string): string {
  const clean = verb.trim();
  if (/(s|sh|ch|x|z|o)$/i.test(clean)) return `${clean}es`;
  if (/[^aeiou]y$/i.test(clean)) return `${clean.slice(0, -1)}ies`;
  return `${clean}s`;
}

function conjugatePast(verb: string): string {
  const clean = verb.trim();
  const irregular: Record<string, string> = {
    abide: 'abode',
    arise: 'arose',
    bear: 'bore',
    beat: 'beat',
    become: 'became',
    begin: 'began',
    bend: 'bent',
    bind: 'bound',
    bite: 'bit',
    blow: 'blew',
    break: 'broke',
    bring: 'brought',
    build: 'built',
    burn: 'burned',
    burst: 'burst',
    buy: 'bought',
    cast: 'cast',
    catch: 'caught',
    choose: 'chose',
    cling: 'clung',
    come: 'came',
    cost: 'cost',
    creep: 'crept',
    cut: 'cut',
    deal: 'dealt',
    dig: 'dug',
    do: 'did',
    draw: 'drew',
    dream: 'dreamed',
    drink: 'drank',
    drive: 'drove',
    dwell: 'dwelt',
    eat: 'ate',
    fall: 'fell',
    feed: 'fed',
    feel: 'felt',
    fight: 'fought',
    find: 'found',
    flee: 'fled',
    fling: 'flung',
    fly: 'flew',
    forbid: 'forbade',
    forget: 'forgot',
    forgive: 'forgave',
    forsake: 'forsook',
    freeze: 'froze',
    get: 'got',
    give: 'gave',
    go: 'went',
    grind: 'ground',
    grow: 'grew',
    hang: 'hung',
    have: 'had',
    hear: 'heard',
    hide: 'hid',
    hit: 'hit',
    hold: 'held',
    hurt: 'hurt',
    keep: 'kept',
    kneel: 'knelt',
    know: 'knew',
    lay: 'laid',
    lead: 'led',
    leap: 'leapt',
    learn: 'learned',
    leave: 'left',
    lend: 'lent',
    let: 'let',
    lie: 'lay',
    light: 'lit',
    lose: 'lost',
    make: 'made',
    mean: 'meant',
    meet: 'met',
    pay: 'paid',
    put: 'put',
    quit: 'quit',
    read: 'read',
    rend: 'rent',
    rid: 'rid',
    ride: 'rode',
    ring: 'rang',
    rise: 'rose',
    run: 'ran',
    say: 'said',
    see: 'saw',
    seek: 'sought',
    sell: 'sold',
    send: 'sent',
    set: 'set',
    shake: 'shook',
    shed: 'shed',
    shine: 'shone',
    shoot: 'shot',
    show: 'showed',
    shrink: 'shrank',
    shut: 'shut',
    sing: 'sang',
    sink: 'sank',
    sit: 'sat',
    slay: 'slew',
    sleep: 'slept',
    slide: 'slid',
    sling: 'slung',
    speak: 'spoke',
    speed: 'sped',
    spend: 'spent',
    spill: 'spilled',
    spin: 'spun',
    spit: 'spat',
    split: 'split',
    spread: 'spread',
    spring: 'sprang',
    stand: 'stood',
    steal: 'stole',
    stick: 'stuck',
    sting: 'stung',
    stink: 'stank',
    stride: 'strode',
    strike: 'struck',
    string: 'strung',
    strive: 'strove',
    swear: 'swore',
    sweep: 'swept',
    swim: 'swam',
    swing: 'swung',
    take: 'took',
    teach: 'taught',
    tear: 'tore',
    tell: 'told',
    think: 'thought',
    thrive: 'throve',
    throw: 'threw',
    thrust: 'thrust',
    tread: 'trod',
    understand: 'understood',
    undertake: 'undertook',
    uphold: 'upheld',
    upset: 'upset',
    wake: 'woke',
    wear: 'wore',
    weave: 'wove',
    weep: 'wept',
    win: 'won',
    wind: 'wound',
    withdraw: 'withdrew',
    withhold: 'withheld',
    withstand: 'withstood',
    wring: 'wrung',
    write: 'wrote',
  };
  const lower = clean.toLowerCase();
  if (irregular[lower]) return irregular[lower];
  if (clean.endsWith('e')) return `${clean}d`;
  if (/[^aeiou]y$/i.test(clean)) return `${clean.slice(0, -1)}ied`;
  return `${clean}ed`;
}

/**
 * Generates clean, grammatically sound, realistic fallback bilingual sentences
 * matched tightly to POS, animacy, and transitivity.
 * Never places bare a/an directly before the blank, and never drops complement-restricted
 * adjectives or concrete countable nouns into ungrammatical abstract frames.
 */
export function buildNaturalFallbackSentence(
  word: string,
  pos: string,
  meaning: string,
  banglaMeaning: string,
  isTransitive: boolean,
  variantIndex = 0
): BilingualSentence {
  const lower = word.toLowerCase();
  const posLower = pos.toLowerCase();
  const bnLabel = banglaMeaning || word;

  if (COMPLEMENT_ADJECTIVES.has(lower)) {
    const prep = ['devoid', 'bereft', 'cognizant', 'redolent'].includes(lower)
      ? 'of'
      : ['fraught', 'replete', 'commensurate'].includes(lower)
      ? 'with'
      : 'to';
    const objMap: Record<string, { en: string; bn: string }> = {
      of: { en: 'practical detail', bn: 'বাস্তবসম্মত বিবরণ' },
      with: { en: 'unforeseen complications', bn: 'অপ্রত্যাশিত জটিলতা' },
      to: { en: 'careful oversight', bn: 'সতর্ক তদারকি' },
    };
    const obj = objMap[prep];
    return {
      en: `Reviewers noted that the proposed plan was ${word} ${prep} ${obj.en}.`,
      clozeEn: `Reviewers noted that the proposed plan was _____ ${prep} ${obj.en}.`,
      bn: `পর্যালোচকেরা লক্ষ্য করেছেন যে প্রস্তাবিত পরিকল্পনাটি ${obj.bn}-এর সাথে "${word}" (${bnLabel}) অবস্থায় ছিল।`,
      whyBn: `এখানে "${prep}" প্রিপোজিশনের সাথে সামঞ্জস্য রেখে "${word}" (${bnLabel}) সঠিক অর্থ ও ব্যাকরণগত কাঠামো তৈরি করেছে।`,
    };
  }

  if (posLower.includes('adverb')) {
    const variants: BilingualSentence[] = [
      {
        en: `Throughout the inquiry, the engineering team responded ${word} to every technical question.`,
        clozeEn: `Throughout the inquiry, the engineering team responded _____ to every technical question.`,
        bn: `পুরো তদন্ত জুড়ে প্রকৌশল দলটি প্রতিটি কারিগরি প্রশ্নের উত্তর ${bnLabel} ভঙ্গিতে দিয়েছে।`,
        whyBn: `কাজ বা প্রতিক্রিয়ার ধরন বোঝাতে ক্রিয়া-বিশেষণ (Adverb) হিসেবে "${word}" (${bnLabel}) বাক্যে মানানসই।`,
      },
      {
        en: `Even under tight inspection deadlines, she organized the laboratory archives ${word}.`,
        clozeEn: `Even under tight inspection deadlines, she organized the laboratory archives _____.`,
        bn: `কঠোর পরিদর্শনের সময়সীমার মধ্যেও তিনি পরীক্ষাগারের নথিপত্র ${bnLabel}ভাবে গুছিয়ে রেখেছিলেন।`,
        whyBn: `কাজ সম্পন্ন করার ধরন বর্ণনা করতে "${word}" (${bnLabel}) যথাযথ অ্যাডভার্ব।`,
      },
    ];
    return variants[Math.abs(variantIndex) % variants.length];
  }

  if (posLower.includes('verb')) {
    if (isTransitive) {
      const variants: BilingualSentence[] = [
        {
          en: `Independent committee members met to ${word} the disputed terms before Friday’s vote.`,
          clozeEn: `Independent committee members met to _____ the disputed terms before Friday’s vote.`,
          bn: `শুক্রবারের ভোটের আগে বিতর্কিত শর্তগুলো ${bnLabel} করতে স্বতন্ত্র কমিটির সদস্যরা বৈঠকে বসেছিলেন।`,
          whyBn: `সকর্মক ক্রিয়া (Transitive Verb) হিসেবে এখানে কর্মের ("the disputed terms") ওপর "${word}" (${bnLabel}) সরাসরি অর্থপূর্ণ প্রভাব ফেলছে।`,
        },
        {
          en: `Careful planning helped the regional director ${word} delays across two port terminals.`,
          clozeEn: `Careful planning helped the regional director _____ delays across two port terminals.`,
          bn: 'সুচিন্তিত পরিকল্পনা আঞ্চলিক পরিচালককে দুটি বন্দর টার্মিনালে বিলম্ব সংক্রান্ত পরিস্থিতি ${word} করতে সহায়তা করেছে।'
            .replace('${word}', bnLabel),
          whyBn: `পরিকল্পিত পদক্ষেপের ফলাফল বোঝাতে "${word}" (${bnLabel}) এখানে সঠিক ক্রিয়া।`,
        },
        {
          en: `Rather than ignoring customer feedback, management chose to ${word} the updated guidelines promptly.`,
          clozeEn: `Rather than ignoring customer feedback, management chose to _____ the updated guidelines promptly.`,
          bn: `গ্রাহকের মতামত উপেক্ষা না করে কর্তৃপক্ষ দ্রুত হালনাগাদ নির্দেশনাটি ${bnLabel} করার সিদ্ধান্ত নেয়।`,
          whyBn: `কর্তৃপক্ষের সুনির্দিষ্ট পদক্ষেপ বোঝাতে "${word}" (${bnLabel}) এখানে যথার্থ।`,
        },
      ];
      return variants[Math.abs(variantIndex) % variants.length];
    } else {
      const past = conjugatePast(word);
      const third = conjugateThirdPerson(word);
      const variants: BilingualSentence[] = [
        {
          en: `Over the next several weeks, conditions across the valley continued to ${word} steadily.`,
          clozeEn: `Over the next several weeks, conditions across the valley continued to _____ steadily.`,
          bn: `পরবর্তী কয়েক সপ্তাহ জুড়ে উপত্যকার পরিস্থিতি ক্রমাগত ${bnLabel} অবস্থায় চলতে থাকে।`,
          whyBn: `অকর্মক ক্রিয়া (Intransitive Verb) হিসেবে অবস্থার পরিবর্তন বোঝাতে "${word}" (${bnLabel}) মানানসই।`,
        },
        {
          en: `Whenever coastal winds shift abruptly, regional weather patterns tend to ${word}.`,
          clozeEn: `Whenever coastal winds shift abruptly, regional weather patterns tend to _____.`,
          bn: `উপকূলীয় বাতাস হঠাৎ দিক বদলালেই আঞ্চলিক আবহাওয়ার ধরন সাধারণত ${bnLabel} হয়ে ওঠে বা তেমন প্রক্রিয়ায় চলে।`,
          whyBn: `স্বাভাবিক প্রক্রিয়া বা প্রবণতা বোঝাতে অকর্মক ক্রিয়া "${word}" (${bnLabel}) এখানে ঠিকভাবে বসেছে।`,
        },
        {
          en: `After new regulations took effect, older bottlenecks gradually ${past}.`,
          clozeEn: `After new regulations took effect, the older bottlenecks continued to _____.`,
          bn: `নতুন বিধিমালা কার্যকর হওয়ার পর পুরোনো জটিলতাগুলো ধীরে ধীরে ${bnLabel} হয়েছিল।`,
          whyBn: `পরিস্থিতির ধারাবাহিক গতি বোঝাতে "${word}" (${third}) ব্যবহৃত হয়েছে।`,
        },
      ];
      return variants[Math.abs(variantIndex) % variants.length];
    }
  }

  if (posLower.includes('adjective')) {
    const isPersonAdj = PERSON_ADJ_HINTS.test(meaning);
    if (isPersonAdj) {
      const variants: BilingualSentence[] = [
        {
          en: `During complex negotiations, the senior mediator struck everyone as remarkably ${word}.`,
          clozeEn: `During complex negotiations, the senior mediator struck everyone as remarkably _____.`,
          bn: `জটিল আলোচনার সময় জ্যেষ্ঠ মধ্যস্থতাকারীকে সবার কাছে অসাধারণভাবে ${bnLabel} মনে হয়েছিল।`,
          whyBn: `ব্যক্তির আচরণ বা চারিত্রিক বৈশিষ্ট্য বোঝাতে "${word}" (${bnLabel}) বিশেষণ হিসেবে যথাযথ।`,
        },
        {
          en: `Even after years in public life, the visiting professor remained genuinely ${word} with young researchers.`,
          clozeEn: `Even after years in public life, the visiting professor remained genuinely _____ with young researchers.`,
          bn: `জনজীবনে বহু বছর থাকার পরও অতিথি অধ্যাপক তরুণ গবেষকদের সাথে প্রকৃত অর্থেই ${bnLabel} ছিলেন।`,
          whyBn: `মানুষের স্বভাবগত গুণ বোঝাতে "${word}" (${bnLabel}) বাক্যের প্রেক্ষাপটে পুরোপুরি খাপ খায়।`,
        },
      ];
      return variants[Math.abs(variantIndex) % variants.length];
    }
    const variants: BilingualSentence[] = [
      {
        en: `Reviewers described the newly released policy brief as unexpectedly ${word}.`,
        clozeEn: `Reviewers described the newly released policy brief as unexpectedly _____.`,
        bn: `পর্যালোচকেরা সদ্য প্রকাশিত নীতি-সারসংক্ষেপটিকে অপ্রত্যাশিতভাবে ${bnLabel} বলে বর্ণনা করেছেন।`,
        whyBn: `কোনো রচনা, প্রস্তাব বা বিষয়ের গুণাগুণ বর্ণনা করতে "${word}" (${bnLabel}) বিশেষণটি এখানে উপযুক্ত।`,
      },
      {
        en: `Compared with earlier reports, this quarter’s engineering assessment appeared far more ${word}.`,
        clozeEn: `Compared with earlier reports, this quarter’s engineering assessment appeared far more _____.`,
        bn: 'আগের প্রতিবেদনগুলোর তুলনায় এ প্রান্তিকের প্রকৌশল মূল্যায়নটি অনেক বেশি ${bn} মনে হয়েছিল।'.replace(
          '${bn}',
          bnLabel
        ),
        whyBn: `তুলনামূলক মূল্যায়নে "${word}" (${bnLabel}) স্পষ্ট ও প্রাকৃতিকভাবে মানানসই।`,
      },
    ];
    return variants[Math.abs(variantIndex) % variants.length];
  }

  // Noun branches
  if (ROLE_NOUN_HINTS.test(meaning)) {
    const variants: BilingualSentence[] = [
      {
        en: `Experienced observers noted how effectively this ${word} shaped the direction of the community project.`,
        clozeEn: `Experienced observers noted how effectively that respected _____ shaped the direction of the community project.`,
        bn: `অভিজ্ঞ পর্যবেক্ষকেরা লক্ষ্য করেছেন কীভাবে সেই ব্যক্তি (${bnLabel}) স্থানীয় প্রকল্পটির দিকনির্দেশনা প্রভাবিত করেছিলেন।`,
        whyBn: `কোনো ব্যক্তি বা ভূমিকায় থাকা মানুষকে বোঝাতে "${word}" (${bnLabel}) এখানে সঠিকভাবে ব্যবহৃত হয়েছে।`,
      },
      {
        en: `Even detractors acknowledged the ${word} for speaking consistently during the public hearing.`,
        clozeEn: `Observers closely watched every move the well-known _____ made during the public hearing.`,
        bn: `পর্যবেক্ষকেরা গণশুনানির সময় পরিচিত সেই ব্যক্তি (${bnLabel})-এর প্রতিটি পদক্ষেপ মনোযোগ দিয়ে লক্ষ্য করছিলেন।`,
        whyBn: `ব্যক্তিবাচক বিশেষ্য হিসেবে "${word}" (${bnLabel}) বাক্যে প্রাকৃতিকভাবে বসেছে।`,
      },
    ];
    return variants[Math.abs(variantIndex) % variants.length];
  }

  if (CONCRETE_OR_ROLE_NOUNS.has(lower) || !ABSTRACT_STATE_NOUN_HINTS.test(meaning)) {
    const variants: BilingualSentence[] = [
      {
        en: `Archivists carefully cataloged the rare ${word} before placing it inside the climate-controlled display room.`,
        clozeEn: `Archivists carefully cataloged that specific _____ before placing it inside the climate-controlled display room.`,
        bn: `সংরক্ষণাগার কর্মীরা তাপ-নিয়ন্ত্রিত প্রদর্শনী কক্ষে রাখার আগে সেই বিশেষ "${word}" (${bnLabel}) সতর্কতার সাথে তালিকাভুক্ত করেছেন।`,
        whyBn: `নির্দিষ্ট বস্তু, নথি বা ধারণা হিসেবে "${word}" (${bnLabel}) বাক্যে ব্যাকরণগতভাবে সঠিকভাবে বসেছে।`,
      },
      {
        en: `Planners highlighted each ${word} in the briefing packet so regional teams could prepare accurately.`,
        clozeEn: `Planners highlighted each key _____ in the briefing packet so regional teams could prepare accurately.`,
        bn: `পরিকল্পনাবিদেরা ব্রিফিং নথিতে প্রতিটি প্রধান "${word}" (${bnLabel}) চিহ্নিত করেছেন যাতে আঞ্চলিক দলগুলো সঠিকভাবে প্রস্তুতি নিতে পারে।`,
        whyBn: `গণনাযোগ্য বা স্বতন্ত্র ধারণা হিসেবে "${word}" (${bnLabel}) এখানে যথার্থ।`,
      },
    ];
    return variants[Math.abs(variantIndex) % variants.length];
  }

  const abstractVariants: BilingualSentence[] = [
    {
      en: `Observers noticed unmistakable ${word} throughout the committee’s handling of the dispute.`,
      clozeEn: `Observers noticed unmistakable _____ throughout the committee’s handling of the dispute.`,
      bn: `বিরোধ নিষ্পত্তিতে কমিটির আচরণ জুড়ে পর্যবেক্ষকেরা সুস্পষ্ট ${bnLabel} লক্ষ্য করেছেন।`,
      whyBn: `গুণ বা ভাবগত অবস্থা বোঝাতে অগণন বিশেষ্য হিসেবে "${word}" (${bnLabel}) এখানে সম্পূর্ণ প্রাকৃতিক।`,
    },
    {
      en: `Years of steady leadership gradually replaced early hesitation with genuine ${word}.`,
      clozeEn: `Years of steady leadership gradually replaced early hesitation with genuine _____.`,
      bn: `বছরের পর বছর স্থির নেতৃত্ব ধীরে ধীরে শুরুর দ্বিধাকে প্রকৃত ${bnLabel} দিয়ে প্রতিস্থাপিত করেছে।`,
      whyBn: `পরিস্থিতি বা মনোভাবের পরিবর্তন বোঝাতে "${word}" (${bnLabel}) এখানে সঠিকভাবে বসেছে।`,
    },
  ];
  return abstractVariants[Math.abs(variantIndex) % abstractVariants.length];
}

export function translateDirectQuestionStemBn(
  category: string,
  targetWord: string,
  targetBn: string,
  extras?: { givenTerm?: string; givenBn?: string }
): string {
  const formatTerm = (term: string, bn?: string): string => {
    const cleanBn = (bn || '').trim();
    if (!cleanBn || cleanBn.toLowerCase() === term.trim().toLowerCase()) {
      return `"${term}"`;
    }
    return `"${term}" (${cleanBn})`;
  };
  const label = formatTerm(targetWord, targetBn);

  switch (category) {
    case 'synonym':
      return `${label} শব্দটির সবচেয়ে কাছাকাছি সমার্থক শব্দ (Synonym) কোনটি?`;
    case 'antonym':
      return `${label} শব্দটির সঠিক বিপরীত শব্দ (Antonym) কোনটি?`;
    case 'english_definition':
      return extras?.givenTerm
        ? `"${extras.givenTerm}" বলতে কোন ইংরেজি শব্দটিকে বোঝানো হয়?`
        : `${label} শব্দটির প্রকৃত অর্থ নিচের কোনটি?`;
    case 'find_correct_word':
      return `প্রদত্ত অর্থ বা পরিস্থিতির জন্য সবচেয়ে উপযুক্ত শব্দটি (${targetWord}${targetBn && targetBn.toLowerCase() !== targetWord.toLowerCase() ? ` — ${targetBn}` : ''}) শনাক্ত করুন।`;
    case 'one_word_sub':
      return `নিচের সংক্ষিপ্ত বিবরণটির জন্য এক কথায় সঠিক শব্দ (${targetWord}${targetBn && targetBn.toLowerCase() !== targetWord.toLowerCase() ? ` — ${targetBn}` : ''}) কোনটি?`;
    case 'correct_spelling':
      return `নিচের বিকল্পগুলোর মধ্যে শুদ্ধ বানানের শব্দটি (${targetWord}${targetBn && targetBn.toLowerCase() !== targetWord.toLowerCase() ? ` — ${targetBn}` : ''}) বেছে নিন।`;
    case 'find_odd_word':
      return `অন্য তিনটি শব্দের চেয়ে ভিন্ন বা বিপরীত অর্থের শব্দটি (${targetWord}${targetBn && targetBn.toLowerCase() !== targetWord.toLowerCase() ? ` — ${targetBn}` : ''}) চিহ্নিত করুন।`;
    case 'analogy': {
      const left = extras?.givenTerm || targetWord;
      const leftBn = extras?.givenBn ?? targetBn;
      return `প্রদত্ত শব্দজোড় (${left}${leftBn && leftBn.toLowerCase() !== left.toLowerCase() ? ` — ${leftBn}` : ''}) যে সম্পর্কে আবদ্ধ, ঠিক একই সম্পর্কযুক্ত জোড়াটি বেছে নিন।`;
    }
    default:
      return `${label} সম্পর্কিত প্রশ্নটির সঠিক উত্তর নির্বাচন করুন।`;
  }
}
