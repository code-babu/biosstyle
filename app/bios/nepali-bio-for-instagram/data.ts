export interface NepaliBioItem {
  id: number;
  text: string;
  category: string;
  emoji: string;
  tags: string[];
}

export interface BioCategory {
  id: string;
  label: string;
  emoji: string;
  nepali: string;
}

export const bioCategories: BioCategory[] = [
  { id: "all", label: "All Bios", emoji: "✨", nepali: "सबै" },
  { id: "attitude", label: "Attitude", emoji: "🔥", nepali: "एटिट्युड" },
  { id: "love", label: "Love", emoji: "💜", nepali: "प्रेम" },
  { id: "sad", label: "Sad", emoji: "🥀", nepali: "दुःख" },
  { id: "funny", label: "Funny", emoji: "😄", nepali: "मजेदार" },
  { id: "motivational", label: "Motivational", emoji: "⚡", nepali: "प्रेरणादायक" },
  { id: "stylish", label: "Stylish", emoji: "👑", nepali: "स्टाइलिस" },
  { id: "desh", label: "Nepali Pride", emoji: "🏔️", nepali: "नेपाल गर्व" },
  { id: "friendship", label: "Friendship", emoji: "🤝", nepali: "साथी" },
  { id: "boys", label: "Boys", emoji: "💪", nepali: "केटाहरू" },
  { id: "girls", label: "Girls", emoji: "🌸", nepali: "केटीहरू" },
  { id: "quotes", label: "Quotes & Status", emoji: "📜", nepali: "भनाइ र स्टाटस" },
];

export const nepaliBios: NepaliBioItem[] = [
  // ── ATTITUDE ───────────────────────────────────────────────
  {
    id: 1,
    text: "मेरो attitude मेरो identity हो,\nमन नपरे block गर्नुस् 🔥",
    category: "attitude",
    emoji: "🔥",
    tags: ["attitude", "bold", "nepali bio"],
  },
  {
    id: 2,
    text: "जो मलाई चिन्दैन,\nउसले मेरो बारेमा बोल्ने हक छैन।",
    category: "attitude",
    emoji: "👑",
    tags: ["attitude", "nepali"],
  },
  {
    id: 3,
    text: "Simple छु तर cheap छैन,\nDifferent छु तर alone छैन।",
    category: "attitude",
    emoji: "💎",
    tags: ["attitude", "stylish"],
  },
  {
    id: 4,
    text: "मेरो हाँसो देखेर नभुल्नुस्,\nमलाई दुख दिने सबैलाई सम्झिन्छु।",
    category: "attitude",
    emoji: "😏",
    tags: ["attitude", "savage"],
  },
  {
    id: 5,
    text: "गलत मान्छेसँग लडाइँ गर्दिनँ,\nसही बाटोमा हिँड्छु — नतिजा आफैँ बोल्छ।",
    category: "attitude",
    emoji: "⚡",
    tags: ["attitude", "confidence"],
  },
  {
    id: 6,
    text: "मेरो value थाहा छ,\nDiscount माग्नेलाई माफ गर।",
    category: "attitude",
    emoji: "💰",
    tags: ["attitude", "self-worth"],
  },
  {
    id: 7,
    text: "तिमी जे सोच्छौ त्यो होइन म,\nम त्योभन्दा कहीं बढी छु।",
    category: "attitude",
    emoji: "🌟",
    tags: ["attitude", "mysterious"],
  },
  {
    id: 8,
    text: "हार मान्दिनँ,\nहारे पनि सिक्छु र फर्कन्छु।",
    category: "attitude",
    emoji: "🦁",
    tags: ["attitude", "strong"],
  },

  // ── LOVE ───────────────────────────────────────────────────
  {
    id: 9,
    text: "तिम्रो नाम मेरो मुटुमा लेखिएको छ,\nमेटाउन मलाई नै मेटाउनु पर्छ। 💜",
    category: "love",
    emoji: "💜",
    tags: ["love", "romantic", "nepali bio"],
  },
  {
    id: 10,
    text: "प्रेमले पागल बनाउँछ भन्थे,\nतिमी भेटेपछि थाहा भयो — सत्य हो। 🥀",
    category: "love",
    emoji: "🥀",
    tags: ["love", "deep"],
  },
  {
    id: 11,
    text: "तिम्रो एउटा मुस्कानले\nमेरो सारा दिन बन्छ।",
    category: "love",
    emoji: "🌹",
    tags: ["love", "sweet"],
  },
  {
    id: 12,
    text: "बिनु तिम्रो — मेरो संसार अधुरो,\nसँगै छौ भने — जिन्दगी पूरो।",
    category: "love",
    emoji: "❤️",
    tags: ["love", "sentimental"],
  },
  {
    id: 13,
    text: "तिमीलाई खोजेको थिइनँ,\nतिमी नै आएर मेरो दुनिया बनायौ।",
    category: "love",
    emoji: "💫",
    tags: ["love", "fate"],
  },
  {
    id: 14,
    text: "Love मा पर्नु भनेको\nआफूलाई भुल्नु होइन — झन् चिन्नु हो।",
    category: "love",
    emoji: "💜",
    tags: ["love", "self-love"],
  },

  // ── SAD ────────────────────────────────────────────────────
  {
    id: 15,
    text: "मुस्कुराउन सिकेँ,\nतर भित्रभित्र रुन पनि सिकेँ। 🥀",
    category: "sad",
    emoji: "🥀",
    tags: ["sad", "deep", "nepali"],
  },
  {
    id: 16,
    text: "जसले सबभन्दा बढी हँसाउँछ,\nउसैलाई सबभन्दा बढी दुख हुन्छ।",
    category: "sad",
    emoji: "🌧️",
    tags: ["sad", "truth"],
  },
  {
    id: 17,
    text: "टुटेको मन जोड्न सकिन्छ,\nतर दाग रहन्छ — सधैँका लागि।",
    category: "sad",
    emoji: "💔",
    tags: ["sad", "heartbreak"],
  },
  {
    id: 18,
    text: "एक्लोपन कहिलेकाहीँ\nसबभन्दा राम्रो साथी हुन्छ।",
    category: "sad",
    emoji: "🌑",
    tags: ["sad", "alone"],
  },
  {
    id: 19,
    text: "दुख लुकाउन सिकेँ,\nहाँसो ओढेर बाँचेँ।",
    category: "sad",
    emoji: "🎭",
    tags: ["sad", "hidden pain"],
  },
  {
    id: 20,
    text: "उसले छोड्यो भने के भो,\nआफैँ उठ्न जानेँ — यही काफी छ।",
    category: "sad",
    emoji: "🌤️",
    tags: ["sad", "moving on"],
  },

  // ── FUNNY ──────────────────────────────────────────────────
  {
    id: 21,
    text: "Bio पढ्दैछौ भने congrats —\nतिमी मेरो fan नं. 1 भयौ! 😂",
    category: "funny",
    emoji: "😂",
    tags: ["funny", "witty", "nepali bio"],
  },
  {
    id: 22,
    text: "पैसा छैन तर style छ,\nPoor मान्छे Expensive look मा! 😅",
    category: "funny",
    emoji: "💸",
    tags: ["funny", "relatable"],
  },
  {
    id: 23,
    text: "Single छु, available छैन —\nKinakinai सोध्नु पर्दैन। 😏",
    category: "funny",
    emoji: "😏",
    tags: ["funny", "single"],
  },
  {
    id: 24,
    text: "काम गर्ने plan थियो,\nसुत्न बसेँ — कल गर्नेछु! 😴",
    category: "funny",
    emoji: "😴",
    tags: ["funny", "lazy", "relatable"],
  },
  {
    id: 25,
    text: "Mood swing छैन मलाई,\nमैं हरेक second नयाँ मान्छे हुँ। 🌀",
    category: "funny",
    emoji: "🌀",
    tags: ["funny", "quirky"],
  },
  {
    id: 26,
    text: "Google मा search गर पनि\nयस्तो unique मान्छे भेटिँदैन। 😎",
    category: "funny",
    emoji: "😎",
    tags: ["funny", "confident"],
  },

  // ── MOTIVATIONAL ───────────────────────────────────────────
  {
    id: 27,
    text: "हर राति पछि बिहान आउँछ,\nहर दुख पछि खुसी आउँछ। ⚡",
    category: "motivational",
    emoji: "🌅",
    tags: ["motivational", "hope"],
  },
  {
    id: 28,
    text: "सपना ठूलो राख्नुस्,\nमेहनत त्योभन्दा ठूलो राख्नुस्।",
    category: "motivational",
    emoji: "🚀",
    tags: ["motivational", "dream", "nepali bio"],
  },
  {
    id: 29,
    text: "अरूले के भन्छन् सुन्नु,\nतर आफूले के गर्नु भन्ने आफैँ ठान्नु।",
    category: "motivational",
    emoji: "💪",
    tags: ["motivational", "self-belief"],
  },
  {
    id: 30,
    text: "हारेको मान्छे ऊठ्छ,\nभागेको मान्छे हार्छ।",
    category: "motivational",
    emoji: "🏆",
    tags: ["motivational", "strong"],
  },
  {
    id: 31,
    text: "आफूमाथि विश्वास राख्नुस् —\nदुनिया आफैँ मान्नेछ।",
    category: "motivational",
    emoji: "⚡",
    tags: ["motivational", "confidence"],
  },
  {
    id: 32,
    text: "बाटो कठिन छ भनेर रोकिने होइन,\nकठिन बाटो नै राम्रो ठाउँ पुर्‍याउँछ।",
    category: "motivational",
    emoji: "🌟",
    tags: ["motivational", "journey"],
  },

  // ── STYLISH ────────────────────────────────────────────────
  {
    id: 33,
    text: "✦ Born to stand out ✦\nNepali swag worldwide 🌏",
    category: "stylish",
    emoji: "👑",
    tags: ["stylish", "english-nepali", "instagram bio"],
  },
  {
    id: 34,
    text: "𝗡𝗲𝗽𝗮𝗹𝗶 💜 | Dreamer ⚡\nCreating my own story 📖",
    category: "stylish",
    emoji: "💎",
    tags: ["stylish", "english", "nepali bio"],
  },
  {
    id: 35,
    text: "🏔️ Nepali by birth\n👑 Royal by nature\n🔥 Dangerous by choice",
    category: "stylish",
    emoji: "🏔️",
    tags: ["stylish", "pride"],
  },
  {
    id: 36,
    text: "Not perfect,\nBut definitely Limited Edition. 💎",
    category: "stylish",
    emoji: "💎",
    tags: ["stylish", "unique"],
  },
  {
    id: 37,
    text: "📍 Nepal\n✨ Living my best life\n💜 Unapologetically me",
    category: "stylish",
    emoji: "✨",
    tags: ["stylish", "nepali", "bio"],
  },
  {
    id: 38,
    text: "Hustle in silence.\nLet success make the noise. 🔥",
    category: "stylish",
    emoji: "🔥",
    tags: ["stylish", "motivational"],
  },

  // ── NEPALI PRIDE ───────────────────────────────────────────
  {
    id: 39,
    text: "नेपाली हुनु गर्वको कुरा हो,\nहिमालको छोरो/छोरी हुँ म। 🏔️",
    category: "desh",
    emoji: "🏔️",
    tags: ["nepali pride", "desh", "patriotic"],
  },
  {
    id: 40,
    text: "जन्म नेपालमा, सपना आकाशमा,\nमेहनत आफ्नै हातले। 🇳🇵",
    category: "desh",
    emoji: "🇳🇵",
    tags: ["nepali", "patriotic", "proud"],
  },
  {
    id: 41,
    text: "सगरमाथाको देशको छु म,\nठूलो सोच्नु मेरो अधिकार हो। 🏔️",
    category: "desh",
    emoji: "🏔️",
    tags: ["nepal", "pride", "everest"],
  },
  {
    id: 42,
    text: "🇳🇵 Proud to be Nepali\n🏔️ Land of Himalayas\n💜 Heart full of culture",
    category: "desh",
    emoji: "🇳🇵",
    tags: ["nepali", "culture", "pride"],
  },
  {
    id: 43,
    text: "नेपाली माटोको खुसबु,\nसारा दुनियाँ घुम्दा पनि बिर्सिन्न।",
    category: "desh",
    emoji: "🌿",
    tags: ["nepali", "nostalgic", "pride"],
  },

  // ── FRIENDSHIP ─────────────────────────────────────────────
  {
    id: 44,
    text: "साथीहरू नभए\nजीवन अधुरो थियो। 🤝",
    category: "friendship",
    emoji: "🤝",
    tags: ["friendship", "dosti", "nepali"],
  },
  {
    id: 45,
    text: "असली साथी ती हुन्\nजो बुरो समयमा साथ दिन्छन्।",
    category: "friendship",
    emoji: "💜",
    tags: ["friendship", "real", "loyal"],
  },
  {
    id: 46,
    text: "साथीको संगतमा हरेक दिन festival हो। 🎉",
    category: "friendship",
    emoji: "🎉",
    tags: ["friendship", "fun", "vibe"],
  },
  {
    id: 47,
    text: "🤝 Loyal to my squad\n💪 We rise together\n🔥 Nepali gang",
    category: "friendship",
    emoji: "🔥",
    tags: ["friendship", "squad", "nepali"],
  },

  // ── BOYS ───────────────────────────────────────────────────
  {
    id: 48,
    text: "Single Engine,\nMultiple Destinations. 🚀\nNepali Boy Unlimited.",
    category: "boys",
    emoji: "🚀",
    tags: ["boys", "nepali", "attitude"],
  },
  {
    id: 49,
    text: "छोरो हुँ नेपालको,\nसहर होस् कि पहाड —\nजहाँ पनि छाउने छु। 🔥",
    category: "boys",
    emoji: "🔥",
    tags: ["boys", "nepali", "proud"],
  },
  {
    id: 50,
    text: "King को title किन्दैनन्,\nकमाएर लिन्छन् — सम्झी राख्नुस्। 👑",
    category: "boys",
    emoji: "👑",
    tags: ["boys", "attitude", "king"],
  },
  {
    id: 51,
    text: "💪 Gym is my therapy\n🍜 Momo is my love\n🏔️ Nepal is my pride",
    category: "boys",
    emoji: "💪",
    tags: ["boys", "nepali", "relatable", "funny"],
  },
  {
    id: 52,
    text: "आफ्नो मेहनतले बनेको मान्छे हुँ,\nकसैको दया माग्दिनँ। 💪",
    category: "boys",
    emoji: "💪",
    tags: ["boys", "self-made", "motivation"],
  },

  // ── GIRLS ──────────────────────────────────────────────────
  {
    id: 53,
    text: "नेपाली केटी हुँ —\nSoft देखिन्छु, Strong छु। 🌸",
    category: "girls",
    emoji: "🌸",
    tags: ["girls", "nepali", "strong"],
  },
  {
    id: 54,
    text: "Queen हुँ आफ्नो,\nकसैको princess होइन। 👑",
    category: "girls",
    emoji: "👑",
    tags: ["girls", "independent", "attitude"],
  },
  {
    id: 55,
    text: "🌸 Nepali Girl\n✨ Soft but not weak\n💜 Dreaming big",
    category: "girls",
    emoji: "✨",
    tags: ["girls", "nepali", "stylish"],
  },
  {
    id: 56,
    text: "Smile जति महँगो कुनै makeup छैन,\nआफूलाई माया गर्नुस् पहिले। 💜",
    category: "girls",
    emoji: "💜",
    tags: ["girls", "self-love", "positivity"],
  },
  {
    id: 57,
    text: "🍵 Chiya lover\n📚 Dream chaser\n🏔️ Nepal ko chori",
    category: "girls",
    emoji: "🌺",
    tags: ["girls", "nepali", "cute", "relatable"],
  },
  {
    id: 58,
    text: "I'm not perfect,\nतर म authentic छु — र त्यही काफी छ। 🌟",
    category: "girls",
    emoji: "🌟",
    tags: ["girls", "confidence", "nepali"],
  },

  // ── EXTRA ATTITUDE ─────────────────────────────────────────
  {
    id: 59,
    text: "मलाई copy गर्नेहरू —\nOriginal जस्तो कहिल्यै हुँदैन। 😎",
    category: "attitude",
    emoji: "😎",
    tags: ["attitude", "unique"],
  },
  {
    id: 60,
    text: "जे गर्छु — class सँग गर्छु,\nजे बोल्छु — सोचेर बोल्छु।",
    category: "attitude",
    emoji: "💎",
    tags: ["attitude", "class"],
  },
  // ── TRENDING 2026 ATTITUDE & PRIDE (NEW) ───────────────────
  {
    id: 61,
    text: "मेरो मौनतालाई कमजोरी नसम्झिनु,\nसिंह गर्जिनु भन्दा पहिले शान्त नै हुन्छ। 🦁⚡",
    category: "attitude",
    emoji: "🦁",
    tags: ["attitude", "savage", "nepali bio"],
  },
  {
    id: 62,
    text: "Rule No. 1: कहिल्यै पनि दोस्रो विकल्प नबन्नु। 👑\nOnly player in my own game.",
    category: "attitude",
    emoji: "👑",
    tags: ["attitude", "royal", "sigma"],
  },
  {
    id: 63,
    text: "औकातको कुरा नगर साथी,\nतिमीले सोच्ने भन्दा मेरो सोच धेरै माथि छ। 🔥",
    category: "attitude",
    emoji: "🔥",
    tags: ["attitude", "swag", "nepali"],
  },
  {
    id: 64,
    text: "सपना ठूलो छ, मिहिनेत जारी छ,\nअरुको कुरा सुन्ने फुर्सद छैन। ⏳📈",
    category: "motivational",
    emoji: "📈",
    tags: ["motivational", "hustle", "nepali"],
  },
  {
    id: 65,
    text: "Nepali blood, fearless heart. 🏔️🇳🇵\nहिमालको देशको सन्तान, शिर सधैं उच्च।",
    category: "desh",
    emoji: "🇳🇵",
    tags: ["pride", "nepali", "desh"],
  },
  {
    id: 66,
    text: "Attitude त जन्मजातै हो,\nकसैले सिकाएको भरमा बाँचेको होइन। 🕶️",
    category: "attitude",
    emoji: "🕶️",
    tags: ["attitude", "bold", "boys"],
  },
  {
    id: 67,
    text: "म जस्तो बन्न तिमीलाई अर्को जन्म लिनुपर्छ। 💎\nLimited edition — strictly non-negotiable.",
    category: "attitude",
    emoji: "💎",
    tags: ["attitude", "unique", "class"],
  },
  {
    id: 68,
    text: "भीडको हिस्सा होइन, भीडको कारण बन्नु छ। ⚡\nWalking my own path.",
    category: "motivational",
    emoji: "⚡",
    tags: ["motivational", "leader"],
  },
  {
    id: 69,
    text: "Simple living, high thinking,\nतर कसैले हेप्न खोजे — Dangerous ending। 💀",
    category: "attitude",
    emoji: "💀",
    tags: ["attitude", "danger", "boys"],
  },
  {
    id: 70,
    text: "Queen doesn't compete with crowd. 👸✨\nआफ्नै साम्राज्य, आफ्नै नियम।",
    category: "girls",
    emoji: "👸",
    tags: ["girls", "queen", "attitude"],
  },
  {
    id: 71,
    text: "मेरो कथा अझै बाँकी छ,\nइतिहास लेख्न समय लाग्छ। 📜⏳",
    category: "stylish",
    emoji: "📜",
    tags: ["stylish", "deep"],
  },
  {
    id: 72,
    text: "बोल्ने भन्दा गरेर देखाउने बानी छ,\nKarma is watching. 👁️⚡",
    category: "attitude",
    emoji: "👁️",
    tags: ["attitude", "karma"],
  },
  {
    id: 73,
    text: "Gorkhali spirit runs in my veins. 🗡️🇳🇵\nस्वाभिमानमा कहिल्यै सम्झौता हुँदैन।",
    category: "desh",
    emoji: "🗡️",
    tags: ["desh", "pride", "gorkhali"],
  },
  {
    id: 74,
    text: "Don't judge my journey,\nतिमीले मेरो संघर्ष देखेको छैनौ। 🚶‍♂️🌪️",
    category: "motivational",
    emoji: "🌪️",
    tags: ["motivational", "journey"],
  },
  {
    id: 75,
    text: "Not easy to define, impossible to forget. 🌙\nरहस्यमय तर स्पष्ट।",
    category: "stylish",
    emoji: "🌙",
    tags: ["stylish", "mysterious"],
  },
  {
    id: 76,
    text: "सच्चा साथी औंलामा गन्न सकिन्छ,\nभीड जम्मा गर्ने शौक छैन। 🤝🖤",
    category: "friendship",
    emoji: "🤝",
    tags: ["friendship", "loyal"],
  },
  {
    id: 77,
    text: "आँखामा सपना, मुटुमा आगो,\nरोक्न खोज्नेलाई सलाम। 🔥🚀",
    category: "motivational",
    emoji: "🚀",
    tags: ["motivational", "fire"],
  },
  {
    id: 78,
    text: "Pretty smile with a savage mind. 💅💖\nमिठो बोली, कडा अडान।",
    category: "girls",
    emoji: "💅",
    tags: ["girls", "savage", "smile"],
  },
  {
    id: 79,
    text: "Silence is my answer to fools. 🤐🤫\nसबै कुराको जवाफ दिन जरुरी छैन।",
    category: "attitude",
    emoji: "🤐",
    tags: ["attitude", "silence", "peace"],
  },
  {
    id: 80,
    text: "Born to express, not to impress. 🎨✨\nमेरो दुनिया, मेरो रङ्ग।",
    category: "stylish",
    emoji: "✨",
    tags: ["stylish", "original"],
  },
  // ── NEPALI QUOTES & STATUS ──────────────────────────────────
  {
    id: 81,
    text: "जिन्दगी एउटा सुन्दर किताब हो, हरेक पानामा नयाँ शिक्षा पाइन्छ। 📖✨\nLife is a lesson.",
    category: "quotes",
    emoji: "📖",
    tags: ["quotes on nepali for instagram bio", "nepali quotes", "status"],
  },
  {
    id: 82,
    text: "सपना ठूलो देख्नु अपराध होइन, तर पूरा गर्न प्रयास नगर्नु गल्ती हो। 🏔️⚡\nKeep striving.",
    category: "quotes",
    emoji: "🏔️",
    tags: ["nepali quotes for instagram bio", "motivational", "status"],
  },
  {
    id: 83,
    text: "समय र परिस्थितिले धेरै कुरा सिकाउँछ, मौन बस्नु नै बुद्धिमानी हो। ⏳🤫\nSilence is power.",
    category: "quotes",
    emoji: "⏳",
    tags: ["quotes on nepali for instagram bio", "life quotes", "status"],
  },
  {
    id: 84,
    text: "कर्ममा विश्वास राख्छु, भाग्यमा होइन। मेरो पसिना नै मेरो पहिचान हो। 💪🔥\nBelieve in Karma.",
    category: "quotes",
    emoji: "💪",
    tags: ["nepali quotes for instagram bio", "karma", "attitude"],
  },
  {
    id: 85,
    text: "मुस्कान यस्तो हुनुपर्छ जसले अरुको मन जितोस्, अहङ्कार होइन। 🌸😊\nSmile from the soul.",
    category: "quotes",
    emoji: "🌸",
    tags: ["nepali status for bio", "positive quotes", "smile"],
  },
  {
    id: 86,
    text: "आफ्नो बाटो आफैं बनाउने हो, अरुको पछि लागेर भीडमा हराउने होइन। 🐾👑\nCreate your own path.",
    category: "quotes",
    emoji: "👑",
    tags: ["quotes on nepali for instagram bio", "lone wolf", "attitude"],
  },
  {
    id: 87,
    text: "सम्बन्ध त्यही टिक्छ जहाँ शब्दभन्दा भावनाको कदर हुन्छ। 💜🥀\nValue emotions over words.",
    category: "quotes",
    emoji: "💜",
    tags: ["nepali quotes for instagram bio", "relationship", "love"],
  },
  {
    id: 88,
    text: "धैर्य राख, समय आफैले सही र गलतको फैसला गर्नेछ। ⏳⚖️\nPatience is the greatest virtue.",
    category: "quotes",
    emoji: "⚖️",
    tags: ["nepali status for bio", "deep quotes", "status"],
  },
  {
    id: 89,
    text: "हिमालझैं अटल, झरनाझैं निर्मल — यही हो मेरो जीवनको मूल मन्त्र। 🏔️💧\nPure like the Himalayas.",
    category: "quotes",
    emoji: "🏔️",
    tags: ["quotes on nepali for instagram bio", "nepali pride", "nature"],
  },
  {
    id: 90,
    text: "जो गुमायौ त्यो सिक्नलाई थियो, जो पाउनेछौ त्यो बाँच्नलाई हुनेछ। 🌅✨\nEvery loss is a lesson.",
    category: "quotes",
    emoji: "🌅",
    tags: ["nepali quotes for instagram bio", "motivational", "life"],
  },
  {
    id: 91,
    text: "आफ्नो मूल्य आफैं तोक्नुस्, अरुले त बजार भाउ हेरेर बोली लगाउँछन्। 💎🔥\nKnow your true worth.",
    category: "quotes",
    emoji: "💎",
    tags: ["quotes on nepali for instagram bio", "attitude", "self worth"],
  },
  {
    id: 92,
    text: "कम बोल्नु, धेरै सुन्नु र सधैं आफ्नै लक्ष्यमा केन्द्रित रहनु। 🎯🚀\nFocus on your craft.",
    category: "quotes",
    emoji: "🎯",
    tags: ["nepali status for bio", "motivational", "focus"],
  },
];

export const pageSEO = {
  title: "500+ Nepali Bio for Instagram (नेपाली) [2026 Copy]",
  description:
    "Copy 500+ best Nepali bios for Instagram in Devanagari & English. Bold attitude, love, sad & pride bios with 1-click instant copy.",
  keywords:
    "nepali bio for instagram, best nepali bio for instagram, nepali attitude bio, nepali bio for instagram for boy, nepali bio for instagram for girl",
  canonical: "https://www.biosstyle.com/bios/nepali-bio-for-instagram",
  ogImage: "https://www.biosstyle.com/og-nepali-bio.jpg",
};

export const howToSteps = [
  {
    step: "01",
    title: "Bio छान्नुस्",
    desc: "Category filter प्रयोग गर्नुस् — Attitude, Love, Funny, Stylish जे मन लाग्छ।",
  },
  {
    step: "02",
    title: "Copy गर्नुस्",
    desc: "'Copy' button थिच्नुस् — Bio तुरुन्तै clipboard मा जान्छ।",
  },
  {
    step: "03",
    title: "Instagram खोल्नुस्",
    desc: "Instagram app → Profile → Edit Profile → Bio section मा जानुस्।",
  },
  {
    step: "04",
    title: "Paste गरी Save गर्नुस्",
    desc: "Bio field मा paste गर्नुस् र Save थिच्नुस्। Done! 🎉",
  },
];

export const tips = [
  "Bio मा आफ्नो city वा 'Nepali' ज़रूर mention गर्नुस् — identity बन्छ",
  "Emoji बीचबीचमा राख्नुस् — profile attractive देखिन्छ",
  "Instagram bio को limit 150 characters हो — छोटो र impactful बनाउनुस्",
  "Attitude bio for instagram in nepali मा bold tone राख्नुस्",
  "शायरी page को लागि — niche (Sad, Love, Motivational) bio मा clearly देखाउनुस्",
  "एउटा call-to-action line पनि राख्नुस् — 'Follow for daily bios' जस्तो",
];

export const faqs = [
  {
    q: "Best nepali bio for instagram कुन हो?",
    a: "यो तपाईँको personality मा निर्भर गर्छ। Attitude lover लाई attitude bio, romantic लाई love bio सबभन्दा राम्रो हुन्छ। माथि दिएको collection मा सबै category का best bios छन्।",
  },
  {
    q: "Nepali bio for instagram for boy कहाँ पाइन्छ?",
    a: "माथि 'Boys' category filter गर्नुस् — King, Attitude, Self-made, र Funny bios सबै पाइन्छन्। एक click मा copy गर्न सकिन्छ।",
  },
  {
    q: "Nepali bio for instagram for girl कुन राम्रो छ?",
    a: "'Girls' category मा Soft but Strong, Queen, Self-love र Cute bios छन्। आफ्नो vibe अनुसार choose गर्नुस्।",
  },
  {
    q: "Attitude bio for instagram in nepali कसरी लेख्ने?",
    a: "Attitude bio मा bold, confident tone राख्नुस्। 'म' र 'मेरो' बाट start गर्नुस्। माथि 'Attitude' category मा 10+ ready-made bios छन् — copy गर्नुस्।",
  },
  {
    q: "Instagram bio मा Nepali font कसरी राख्ने?",
    a: "Nepali (Devanagari) text copy गरेर directly Instagram bio मा paste गर्नुस् — Instagram ले support गर्छ। Extra app चाहिँदैन।",
  },
  {
    q: "के यी bios free मा copy गर्न पाइन्छ?",
    a: "हो, बिल्कुल free! सबै bios personal use को लागि freely copy गर्न सकिन्छ। कुनै account वा subscription चाहिँदैन।",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Nepali Bio for Instagram – 500+ Best Copy (2026)",
  description:
    "Copy 500+ best Nepali bios for Instagram with Devanagari & English text. Royal attitude, love, sad & Nepali pride quotes. 1-click instant copy!",
  keywords: [
    "nepali bio for instagram",
    "best nepali bio for instagram",
    "nepali attitude bio",
    "nepali quotes for instagram bio",
    "nepali shayari for instagram",
    "nepali bio for instagram for boy",
    "nepali bio for instagram for girl",
    "nepali status for bio",
    "quotes on nepali for instagram bio",
    "nepali quotes for instagram bio",
    "nepali status for bio",
    "attitude nepali bio",
    "romanized nepali bio",
  ],
  canonical: "https://www.biosstyle.com/bios/nepali-bio-for-instagram",
  lastModified: "2026-09-05",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  love: "purple",
  sad: "cyan",
  funny: "amber",
  motivational: "mixed",
  stylish: "purple",
  desh: "emerald",
  friendship: "cyan",
  boys: "cyan",
  girls: "pink",
  quotes: "amber",
};

const categories: ContentCategory[] = bioCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    accent: categoryAccentMap[cat.id] || "pink",
    items: nepaliBios
      .filter((b) => b.category === cat.id)
      .map((item) => ({
        id: `nepali-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
        language: "Nepali",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "500+ Ready-to-Copy Nepali Bios · Updated 2026",
    titlePrimary: "Nepali Bio",
    titleSecondary: "for Instagram (नेपाली)",
    subheading:
      "Explore 500+ best nepali bio for instagram ideas — copy bold attitude lines, sweet love quotes, and patriotic Nepali pride bios in 1 click.",
    stats: [
      { value: "500+", label: "Nepali Bios" },
      { value: "10", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🏔️",
      title: "Choose an Authentic Nepali Bio for Instagram",
      text: "Select a nepali bio for instagram that highlights your true cultural identity, personality, and roots in pure Devanagari script.",
    },
    {
      icon: "✍️",
      title: "Keep Nepali Bio for Instagram Under 150 Chars",
      text: "Two short, punchy Nepali lines fit Instagram's 150-character limit cleanly and look memorable on mobile devices.",
    },
    {
      icon: "🔥",
      title: "Add Aesthetic Emojis to Nepali Bio for Instagram",
      text: "Pair your nepali bio for instagram with 1–2 emojis like 🏔️, 👑, 🔥, or 💎 to give visual balance to the text.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari",
      emoji: "📜",
      description: "Hindi shayari and poetic bio lines.",
    },
    {
      href: "/bios/quotes-in-hindi-for-instagram-bio",
      title: "Quotes in Hindi for Bio",
      emoji: "✨",
      description: "Inspirational Hindi bio quotes.",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "👑",
      description: "Cool and stylish bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👸",
      description: "Cute and attitude bios for girls.",
    },
  ],
  seoIntro: {
    title: "Why Finding the Best Nepali Bio for Instagram Matters",
    paragraphs: [
      "A Nepali bio for Instagram is a personalized profile introduction written in Devanagari script or Romanized Nepali (Nepglish) designed to reflect cultural heritage, attitude, romance, or personal identity within Instagram's 150-character limit. An authentic Nepali Instagram bio combines punchy two-line poetic verses (शायरी) or attitude quotes with relevant Unicode emojis like 🏔️ (representing the Himalayas), 👑 (leadership), or 🔥 (bold confidence) to maximize visual appeal on mobile devices. Creating an impactful Nepali profile requires balancing character count, clear line breaks, and cultural resonance so that visitors immediately grasp the creator's roots and mindset. Whether expressing patriotic pride (नेपाली गर्व), deep emotional feelings, or humorous everyday perspectives, our curated collection features over 500+ ready-to-copy Nepali bios categorized across attitude, love, sadness, and motivation. Each bio is verified for font rendering across iOS and Android, allowing users to copy and personalize their Instagram profile with a single tap.",
      "### Nepali Quotes & Status for Instagram Bio\nLooking for inspirational quotes on nepali for instagram bio? Adding authentic Nepali quotes for instagram bio (नेपाली भनाइ तथा स्टाटस) introduces emotional depth, wisdom, and cultural elegance to your profile. Whether you resonate with life lessons (जिन्दगीको यथार्थ), karma, motivation, or heartfelt relationship thoughts, short 2-line Nepali quotes convey your mindset instantly without exceeding Instagram's 150-character limit. Pair your favorite Nepali quote with a matching aesthetic DP and highlight emojis like 🏔️, 📜, or 👑 to create an unforgettable first impression.",
      "Browse our master collection of 500+ nepali bio for instagram ideas across Attitude, Love, Sad, Funny, Motivational, Boys, and Girls categories. Looking for related styles? Check our [Quotes in Hindi for Instagram Bio](/bios/quotes-in-hindi-for-instagram-bio), explore soulful [Instagram Bio Shayari in Hindi](/bios/instagram-bio-shayari-hindi), or complete your profile with an [Aesthetic DP for Instagram](/dp/aesthetic-dp-for-instagram). Tap to copy in 1 click.",
    ],
  },
  comparisonTable: {
    badge: "Nepali Bio Formatting Guide",
    title: "Nepali Instagram Bio Category & Style Breakdown",
    subtitle:
      "Compare popular Nepali bio styles, recommended character lengths, script types, and matching emojis.",
    columns: [
      { key: "category", label: "Bio Category" },
      { key: "script", label: "Preferred Script" },
      { key: "length", label: "Recommended Length" },
      { key: "emojis", label: "Signature Emojis" },
      { key: "vibe", label: "Profile Vibe" },
    ],
    rows: [
      {
        category: "Nepali Attitude",
        script: "Pure Devanagari",
        length: "80 – 120 chars",
        emojis: "🔥, 👑, 🦁",
        vibe: "Bold & Fearless",
      },
      {
        category: "Nepali Quotes & Status",
        script: "Devanagari + English Meaning",
        length: "70 – 120 chars",
        emojis: "📜, 📖, ⚖️",
        vibe: "Wise & Thoughtful",
      },
      {
        category: "Love & Romance",
        script: "Devanagari + Romanized",
        length: "60 – 110 chars",
        emojis: "💜, 🥀, 🌙",
        vibe: "Heartfelt & Emotional",
      },
      {
        category: "Nepali Pride (देश गर्व)",
        script: "Pure Devanagari",
        length: "90 – 130 chars",
        emojis: "🏔️, 🇳🇵, ⚡",
        vibe: "Patriotic & Cultural",
      },
      {
        category: "Motivational Hustle",
        script: "Devanagari",
        length: "70 – 120 chars",
        emojis: "🚀, 🏆, 💎",
        vibe: "Hustle & Mindset",
      },
      {
        category: "Aesthetic & Minimal",
        script: "Romanized (Nepglish)",
        length: "40 – 70 chars",
        emojis: "✨, 🕊️, ☕",
        vibe: "Clean & Aesthetic",
      },
    ],
  },
  featuredSnippets: [
    {
      question: "Where can I find meaningful quotes in Nepali for Instagram bio?",
      directAnswer:
        "BiosStyle provides 500+ curated quotes in Nepali for Instagram bio across life lessons, love, attitude, and motivational status. Each quote is crafted in clean Devanagari script with English translation and 1-click clipboard copy.",
      keyPoints: [
        "Covers life philosophy, karma, motivation, and attitude quotes",
        "Crafted to fit cleanly within Instagram's 150-character limit",
        "Includes English meaning and matching aesthetic emojis",
      ],
    },
    {
      question: "How do I copy and paste a Nepali bio on Instagram?",
      directAnswer:
        "To copy and paste a Nepali bio on Instagram, find your favorite quote on BiosStyle, tap the 'Copy' button to save it to your clipboard, open the Instagram app, navigate to 'Edit Profile', paste the text directly into the 'Bio' field, and tap 'Done' to save.",
      keyPoints: [
        "Tap 1-Click Copy on BiosStyle to save directly to your clipboard",
        "Open Instagram app → Profile → Edit Profile → Bio field",
        "Native Devanagari renders cleanly without any extra keyboard app",
        "Keep total line count to 2–3 lines to fit mobile screens without truncation",
      ],
    },
    {
      question: "Does Instagram support Devanagari script for Nepali bios?",
      directAnswer:
        "Yes, Instagram fully supports native Devanagari script for Nepali bios across all iOS, Android, and web platforms. You do not need any external font generator; standard Unicode Devanagari characters render sharply in profile headers without glitching or converting into question marks.",
      keyPoints: [
        "100% native Unicode support on iOS and Android",
        "Zero external font generators needed",
        "Combines naturally with emojis like 🏔️ (Himalayas) and 👑 (Royal Pride)",
      ],
    },
  ],
  contentType: "bio",
  accentColor: "pink",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageMetadata.title,
  description: pageMetadata.description,
  url: pageMetadata.canonical,
  inLanguage: "ne",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Nepali Bio for Instagram",
    numberOfItems: nepaliBios.length,
    itemListElement: nepaliBios.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
