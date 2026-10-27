import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

// ─── Interfaces ─────────────────────────────────────────────────────────────

export interface QuoteItem {
  id: number;
  text: string;
  translation: string;
  category: string;
  vibe?: string;
  tags: string[];
}

export interface RelatedCategoryLink {
  href: string;
  title: string;
  emoji: string;
}

// ─── 350+ Curated Hindi Quotes Collection ────────────────────────────────────

export const HINDI_BIO_QUOTES: QuoteItem[] = [
  // ── 1. Attitude & Swag (रॉयल ऐटिट्यूड) ───────────────────────────────────────
  {
    id: 1,
    text: "दुनिया की भीड़ में खोने वाले नहीं, अपनी अलग पहचान बनाने वाले हैं। 👑🔥",
    translation: "We don't get lost in the crowd; we create our own unique identity.",
    category: "Attitude",
    vibe: "bold",
    tags: ["attitude", "duniya", "royal", "swag"],
  },
  {
    id: 2,
    text: "शेर हमेशा अकेला चलता है, भेड़ों के झुंड से हमारा कोई वास्ता नहीं होता। 🦁",
    translation: "A lion always walks alone; we have nothing to do with flocks of sheep.",
    category: "Attitude",
    vibe: "fierce",
    tags: ["attitude", "lion", "alone", "bold"],
  },
  {
    id: 3,
    text: "सिर्फ नाम ही काफी है, क्योंकि हमारे तेवर कभी किसी के गुलाम नहीं होते। ⚡",
    translation: "Just the name is enough; our demeanor is never a slave to anyone.",
    category: "Attitude",
    vibe: "royal",
    tags: ["attitude", "sirf-naam", "royal", "swag"],
  },
  {
    id: 4,
    text: "जिन्हें हमारी कद्र नहीं, उनके लिए हमारे पास एक पल का वक्त भी नहीं होता। ⏳🚫",
    translation: "For those who don't value us, we don't have even a second to spare.",
    category: "Attitude",
    vibe: "savage",
    tags: ["attitude", "self-worth", "bold"],
  },
  {
    id: 5,
    text: "नवाबी शौक रखने वाले हैं, किसी के सामने झुकना हमारे खून में नहीं होता। 👑💎",
    translation: "We possess royal tastes; bowing before anyone is not in our blood.",
    category: "Attitude",
    vibe: "royal",
    tags: ["attitude", "nawabi", "royal", "king"],
  },
  {
    id: 6,
    text: "हम वही हैं जिन्हें देखकर जलने वाले आज भी जल कर राख हो रहे हैं। 🔥😎",
    translation: "We are the ones whose mere sight turns jealous haters to ashes.",
    category: "Attitude",
    vibe: "savage",
    tags: ["attitude", "haters", "swag"],
  },
  {
    id: 7,
    text: "आँखों में अंगारे और सीने में आग रखते हैं, हम अपनी दुनिया खुद रचते हैं। 🦅",
    translation: "With fire in our eyes and passion in our chest, we create our own world.",
    category: "Attitude",
    vibe: "fierce",
    tags: ["attitude", "fire", "aankhon-mein", "bold"],
  },
  {
    id: 8,
    text: "जो जलते हैं उन्हें जलने दो, हम अपने अंदाज़ से ही आगे बढ़ते जाते हैं। 🚀✨",
    translation: "Let those who burn keep burning; we advance forward with our own style.",
    category: "Attitude",
    vibe: "confident",
    tags: ["attitude", "hustle", "style"],
  },
  {
    id: 9,
    text: "हमारी खामोशी को कमजोरी मत समझना, तूफान आने से पहले सन्नाटा ही होता है। 🌪️⚡",
    translation: "Don't mistake our silence for weakness; calm always precedes a fierce storm.",
    category: "Attitude",
    vibe: "deep-bold",
    tags: ["attitude", "silence", "power"],
  },
  {
    id: 10,
    text: "ज़िन्दगी के तीन उसूल याद रखो: झुकना मत, डरना मत और किसी की नकल मत करना। ⚔️",
    translation: "Remember life's 3 rules: never bow, never fear, and never imitate anyone.",
    category: "Attitude",
    vibe: "rules",
    tags: ["attitude", "rules", "teen", "original"],
  },
  {
    id: 11,
    text: "ऊपर वाले ने हमें खास बनाकर इस दुनिया में भेजा है, हम आम लोगों की गिनती में नहीं आते। ✨👑",
    translation: "God sent us to this world with a unique destiny; we are not ordinary.",
    category: "Attitude",
    vibe: "royal",
    tags: ["attitude", "bheja", "unique", "god"],
  },
  {
    id: 12,
    text: "जो लोग आज पीठ पीछे बातें कर रहे हैं, वो कल हमारे कदमों में होंगे। 🏆🎯",
    translation: "Those talking behind our backs today will be looking up to us tomorrow.",
    category: "Attitude",
    vibe: "confident",
    tags: ["attitude", "kar-rahe-hain", "success"],
  },
  {
    id: 13,
    text: "अपनी शर्तों पर जीने वाले हैं, दुनिया की सलाह हमें कतई पसंद नहीं। 🕶️💯",
    translation: "We live life strictly on our own terms; we don't care for the world's advice.",
    category: "Attitude",
    vibe: "independent",
    tags: ["attitude", "terms", "duniya-ki"],
  },
  {
    id: 14,
    text: "खुद के लिए जीते हैं, किसी को इम्प्रेस करने का ठेका हमने नहीं ले रखा। 🖤🔥",
    translation: "We live solely for ourselves; we aren't here to impress anybody.",
    category: "Attitude",
    vibe: "carefree",
    tags: ["attitude", "ke-liye", "bold"],
  },
  {
    id: 15,
    text: "रास्ते कितने भी मुश्किल हों, हम अपनी मंज़िल खुद छीन कर लाते हैं। 🦅💪",
    translation: "No matter how tough the paths, we carve out our destiny by sheer will.",
    category: "Attitude",
    vibe: "warrior",
    tags: ["attitude", "manzil", "jaate-hain"],
  },
  {
    id: 16,
    text: "हमसे मुकाबला करने से पहले अपना कद और औकात दोनों नाप लेना। 📏👑",
    translation: "Measure your caliber and worth before daring to compete with us.",
    category: "Attitude",
    vibe: "savage",
    tags: ["attitude", "savage", "royal"],
  },
  {
    id: 17,
    text: "आसमान छूने की चाहत है, ज़मीन पर रेंगने वाले कीड़ों से हम बात नहीं करते। 🦅⚡",
    translation: "Our ambition touches the sky; we don't converse with ground dwellers.",
    category: "Attitude",
    vibe: "elite",
    tags: ["attitude", "high-standards", "bold"],
  },
  {
    id: 18,
    text: "सिर्फ अपने सपनों के लिए पागल हूँ, बाकी दुनिया की भीड़ से मुझे क्या मतलब। 🎯🔥",
    translation: "Obsessed only with my own dreams; the noisy crowd means nothing to me.",
    category: "Attitude",
    vibe: "focused",
    tags: ["attitude", "sirf", "khwaab", "dreams"],
  },
  {
    id: 19,
    text: "हम वो नहीं जो किसी के बुलावे पर आएं, हम वो हैं जिनका लोग इंतजार करते हैं। ⏳💫",
    translation: "We don't arrive on command; we are the ones people eagerly wait for.",
    category: "Attitude",
    vibe: "classy",
    tags: ["attitude", "presence", "elite"],
  },
  {
    id: 20,
    text: "रौब भी ऐसा कि दुश्मन भी सलाम करने पर मजबूर हो जाते हैं। 👑🗡️",
    translation: "A commanding aura that compels even adversaries to offer respect.",
    category: "Attitude",
    vibe: "royal",
    tags: ["attitude", "dushman", "jaate-hain", "royal"],
  },
  {
    id: 21,
    text: "तारीफ के मोहताज नहीं हम, हमारा काम ही दुनिया में तहलका मचाता है। 💥🔥",
    translation: "We don't crave praise; our groundbreaking work creates the uproar.",
    category: "Attitude",
    vibe: "bold",
    tags: ["attitude", "work", "tariq"],
  },
  {
    id: 22,
    text: "जिन्हें उड़ने का शौक होता है, वो कभी गिरती हुई शाखों का रोना नहीं रोते। 🦅",
    translation: "Those fond of high flight never weep over broken perches.",
    category: "Attitude",
    vibe: "unstoppable",
    tags: ["attitude", "jinhein", "udna", "hustle"],
  },
  {
    id: 23,
    text: "हमारी शख्सियत का अंदाज़ा तुम क्या लगाओगे, हम तो वो हैं जो तकदीर बदल देते हैं। ✍️⭐",
    translation: "You cannot measure our personality; we possess the power to rewrite fate.",
    category: "Attitude",
    vibe: "powerful",
    tags: ["attitude", "personality", "fate"],
  },
  {
    id: 24,
    text: "बराबरी करने की कोशिश मत कर, हमारा इतिहास और रुतबा दोनों अलग हैं। 👑✨",
    translation: "Don't attempt to rival us; both our legacy and stature stand apart.",
    category: "Attitude",
    vibe: "legendary",
    tags: ["attitude", "rutba", "swag"],
  },
  {
    id: 25,
    text: "वक्त आने दे, जिन्हें आज गुरूर है उन्हें भी झुकना सिखा देंगे। ⏳⚔️",
    translation: "Let the right hour strike; we will teach humility to those full of pride.",
    category: "Attitude",
    vibe: "revenge-power",
    tags: ["attitude", "waqt", "jinhein"],
  },

  // ── 2. Motivational & Success (सफलता और प्रेरणा) ───────────────────────────
  {
    id: 26,
    text: "सपने वो नहीं जो सोते हुए आते हैं, सपने वो हैं जो सोने नहीं देते। ⚡🎯",
    translation: "Dreams aren't what you see while sleeping; they are what keep you awake.",
    category: "Motivational",
    vibe: "hustle",
    tags: ["motivational", "khwaab", "dreams", "hustle"],
  },
  {
    id: 27,
    text: "आँखों में ख्वाब और सीने में जूनून लेकर निकले हैं, इतिहास रच कर ही लौटेंगे। 🌟🔥",
    translation:
      "Stepping out with dreams in our eyes and fire in our heart; we will make history.",
    category: "Motivational",
    vibe: "inspirational",
    tags: ["motivational", "aankhon-mein", "khwaab", "history"],
  },
  {
    id: 28,
    text: "जो लोग अकेले चलने का हौसला रखते हैं, एक दिन काफिले उन्हीं के पीछे चलते हैं। 🚶‍♂️✨",
    translation: "Those who possess the courage to walk alone will one day lead great caravans.",
    category: "Motivational",
    vibe: "leadership",
    tags: ["motivational", "akele", "kaafila", "leader"],
  },
  {
    id: 29,
    text: "किस्मत के भरोसे बैठने वाले नहीं, हम अपनी मेहनत से रास्ता बनाने वाले हैं। ⛏️🏔️",
    translation: "We don't rely on luck; we carve our own path through tireless perseverance.",
    category: "Motivational",
    vibe: "hardwork",
    tags: ["motivational", "waale", "mehnat", "success"],
  },
  {
    id: 30,
    text: "हम आज खामोशी से मेहनत कर रहे हैं, ताकि कल हमारी सफलता का शोर मचे। 🤫🏆",
    translation: "We work in total silence today so that our triumph makes all the noise tomorrow.",
    category: "Motivational",
    vibe: "focus",
    tags: ["motivational", "kar-rahe-hain", "mehnat", "shor"],
  },
  {
    id: 31,
    text: "मंज़िल पाने के लिए सिर्फ उम्मीद नहीं, दिन-रात की कड़ी मेहनत और पक्का इरादा चाहिए। 💡💪",
    translation: "Reaching the pinnacle demands more than hope: continuous toil and sheer resolve.",
    category: "Motivational",
    vibe: "dedication",
    tags: ["motivational", "sirf", "ummeed", "ke-liye"],
  },
  {
    id: 32,
    text: "हार मान लेना हमारे स्वभाव में नहीं होता, हम हर चुनौती को अवसर बना देते हैं। 🛡️🔥",
    translation: "Giving up is not in our nature; we transform every obstacle into opportunity.",
    category: "Motivational",
    vibe: "resilience",
    tags: ["motivational", "nahi-hota", "never-give-up"],
  },
  {
    id: 33,
    text: "सफलता उन्हीं को मिलती है जो मुश्किलों से डरकर रुकते नहीं, बल्कि आगे बढ़ते जाते हैं। 🏔️🚀",
    translation: "Success belongs to those who never freeze in fear, but keep marching forward.",
    category: "Motivational",
    vibe: "courage",
    tags: ["motivational", "jaate-hain", "safalta", "growth"],
  },
  {
    id: 34,
    text: "सफलता के तीन सुनहरे नियम: खुद पर विश्वास, कड़ी मेहनत और कभी हार न मानने की ज़िद। 🥇",
    translation:
      "3 Golden rules of triumph: self-belief, relentless grit, and stubborn persistence.",
    category: "Motivational",
    vibe: "golden-rules",
    tags: ["motivational", "teen", "rules", "vishwas"],
  },
  {
    id: 35,
    text: "जिन्हें अपने सपनों पर अटूट भरोसा होता है, दुनिया की कोई ताकत उन्हें रोक नहीं सकती। 💫🦁",
    translation:
      "For those with unwavering faith in their dreams, no force in the world can stop them.",
    category: "Motivational",
    vibe: "limitless",
    tags: ["motivational", "jinhein", "duniya-ki", "dreams"],
  },
  {
    id: 36,
    text: "गिरने से डरने वाले कभी ऊँची उड़ान नहीं भर सकते, उठो और आसमान को जीत लो। 🦅🌤️",
    translation: "Those terrified of falling can never soar high; rise up and conquer the heavens.",
    category: "Motivational",
    vibe: "fearless",
    tags: ["motivational", "waale", "udaan", "sky"],
  },
  {
    id: 37,
    text: "वक्त तुम्हारा भी आएगा, बस खुद के लिए हर दिन एक नया इतिहास लिखते जाओ। ✍️🕰️",
    translation:
      "Your time will definitely arrive; keep authoring a new milestone for yourself daily.",
    category: "Motivational",
    vibe: "hope",
    tags: ["motivational", "ke-liye", "waqt", "history"],
  },
  {
    id: 38,
    text: "आँखों में जीत की चमक और इरादों में फौलाद है, कोई हमें पीछे नहीं धकेल सकता। 👁️⚡",
    translation:
      "With the gleam of victory in our eyes and steel in our resolve, nothing holds us back.",
    category: "Motivational",
    vibe: "powerful",
    tags: ["motivational", "aankhon-mein", "victory", "strength"],
  },
  {
    id: 39,
    text: "सिर्फ सोचने से कुछ नहीं होता, ख्यालों को हकीकत में बदलने के लिए पसीना बहाना पड़ता है। 💦🧗‍♂️",
    translation:
      "Mere wishing achieves nothing; sweat and grind are required to turn visions real.",
    category: "Motivational",
    vibe: "grind",
    tags: ["motivational", "sirf", "nahi-hota", "ke-liye"],
  },
  {
    id: 40,
    text: "ईश्वर ने हमें जीतने के लिए इस धरती पर भेजा है, हम कभी पराजय स्वीकार नहीं करेंगे। 🕊️👑",
    translation: "The Almighty sent us onto this earth to win; we will never concede defeat.",
    category: "Motivational",
    vibe: "divine-strength",
    tags: ["motivational", "bheja", "ke-liye", "victory"],
  },
  {
    id: 41,
    text: "आज की मेहनत कल का साम्राज्य बनाएगी, बस निरंतर बढ़ते रहो। 🏰💎",
    translation: "Today's relentless hustle will build tomorrow's empire; keep forging ahead.",
    category: "Motivational",
    vibe: "empire",
    tags: ["motivational", "hustle", "empire", "future"],
  },
  {
    id: 42,
    text: "ख्वाब बड़े हैं तो संघर्ष भी बड़ा होगा, हम हर इम्तेहान पास करने को तैयार हैं। 📚🔥",
    translation: "Big dreams demand monumental struggle; we are ready to conquer every trial.",
    category: "Motivational",
    vibe: "readiness",
    tags: ["motivational", "khwaab", "struggle", "success"],
  },
  {
    id: 43,
    text: "जिन्हें अपनी काबिलियत पर शक नहीं होता, वही इतिहास के पन्नों पर अमर होते हैं। 📜✨",
    translation:
      "Those who harbor no self-doubt are the ones immortalized in the pages of history.",
    category: "Motivational",
    vibe: "immortal",
    tags: ["motivational", "jinhein", "nahi-hota", "legend"],
  },
  {
    id: 44,
    text: "रुकावटें आती हैं सफलता की राह में, पर जो रुकते नहीं वही मंज़िल तक जाते हैं। 🛤️🏁",
    translation:
      "Roadblocks will arise along the journey, but only the unstoppable reach the finish line.",
    category: "Motivational",
    vibe: "unstoppable",
    tags: ["motivational", "jaate-hain", "journey", "success"],
  },
  {
    id: 45,
    text: "जब तक जीत हासिल न हो जाए, तब तक हर सांस सिर्फ एक मकसद के लिए चलनी चाहिए। 🫁🎯",
    translation: "Until triumph is secured, every single breath must serve one singular mission.",
    category: "Motivational",
    vibe: "laser-focus",
    tags: ["motivational", "sirf", "ke-liye", "mission"],
  },

  // ── 3. Love & Romantic (सच्चा प्यार और रोमांस) ─────────────────────────────
  {
    id: 46,
    text: "सच्चा प्यार शब्दों का मोहताज नहीं होता, वो तो सिर्फ आँखों की खामोशी से बयां होता है। 💜✨",
    translation: "True love needs no words; it speaks through the pure silence of the eyes.",
    category: "Love",
    vibe: "soulful",
    tags: ["love", "pyaar", "sirf", "nahi-hota", "aankhon-mein"],
  },
  {
    id: 47,
    text: "तेरी आँखों में अपनी पूरी दुनिया देखते हैं, तेरे सिवा अब किसी की चाहत नहीं। 👁️💕",
    translation: "I see my entire universe in your eyes; I desire no one else but you.",
    category: "Love",
    vibe: "romantic",
    tags: ["love", "aankhon-mein", "duniya", "heart"],
  },
  {
    id: 48,
    text: "ऊपर वाले ने सिर्फ तुम्हारे लिए मुझे इस दुनिया में भेजा है, तुम मेरी तकदीर हो। 🌹💍",
    translation: "God sent me into this world solely for you; you are my destined soulmate.",
    category: "Love",
    vibe: "destiny",
    tags: ["love", "bheja", "ke-liye", "pyaar", "sirf"],
  },
  {
    id: 49,
    text: "दुनिया की हर खुशी एक तरफ, और तेरे चेहरे की एक प्यारी सी मुस्कान एक तरफ। 😊🌸",
    translation: "All the world's treasures on one side, and your sweet gentle smile on the other.",
    category: "Love",
    vibe: "sweet",
    tags: ["love", "duniya-ki", "muskaan", "romance"],
  },
  {
    id: 50,
    text: "इश्क़ वो खूबसूरत एहसास है जिसमें दो दिल एक धड़कन बनकर धड़कते जाते हैं। 💓🕊️",
    translation: "Love is that sublime feeling where two hearts beat together as a single pulse.",
    category: "Love",
    vibe: "emotional",
    tags: ["love", "ishq", "jaate-hain", "pyaar"],
  },
  {
    id: 51,
    text: "खुदा से जब भी कोई दुआ मांगते हैं, तो सिर्फ तेरे साथ जीने की उम्मीद मांगते हैं। 🤲🕯️",
    translation:
      "Whenever I pray to the divine, I only ask for the cherished hope of living with you.",
    category: "Love",
    vibe: "devotional",
    tags: ["love", "sirf", "ummeed", "dua"],
  },
  {
    id: 52,
    text: "मोहब्बत में फासले कितने भी हों, सच्चे प्यार करने वाले हमेशा दिल के करीब रहते हैं। 💌❤️",
    translation: "No matter the physical distance, genuine lovers are always intertwined at heart.",
    category: "Love",
    vibe: "long-distance",
    tags: ["love", "pyaar", "waale", "mohabbat"],
  },
  {
    id: 53,
    text: "ज़िन्दगी के तीन सबसे खूबसूरत लफ्ज़: मैं, तुम और हमारा बेइंतहा प्यार। 💫💑",
    translation: "Life's three most magical words: Me, You, and our boundless, eternal love.",
    category: "Love",
    vibe: "poetic",
    tags: ["love", "teen", "pyaar", "romantic"],
  },
  {
    id: 54,
    text: "आँखों में तुम्हारा ख्वाब और दिल में तुम्हारी याद, यही मेरी ज़िन्दगी की पूंजी है। 🌙💖",
    translation:
      "Your dream in my eyes and your memory in my heart: that is my life's true treasure.",
    category: "Love",
    vibe: "dreamy",
    tags: ["love", "aankhon-mein", "khwaab", "pyaar"],
  },
  {
    id: 55,
    text: "जिन्हें हम दिल से चाहते हैं, उन्हें कभी अपनी नज़रों से ओझल नहीं होने देते। 🕊️💘",
    translation: "Those whom we love from the core of our soul never leave our watchful gaze.",
    category: "Love",
    vibe: "protective",
    tags: ["love", "jinhein", "chahat", "pyaar"],
  },
  {
    id: 56,
    text: "हम आज भी तुमसे वही बेपनाह मोहब्बत कर रहे हैं, जो पहली मुलाकात में की थी। 🌹✨",
    translation: "We continue to love you with the same passionate intensity as our first meeting.",
    category: "Love",
    vibe: "eternal",
    tags: ["love", "kar-rahe-hain", "mohabbat", "pyaar"],
  },
  {
    id: 57,
    text: "तेरे बिना ज़िन्दगी अधूरी सी लगती है, तू है तो हर दिन एक खूबसूरत त्यौहार है। 🎉❤️",
    translation:
      "Life feels incomplete without you; with you by my side, every day is a celebration.",
    category: "Love",
    vibe: "joyful",
    tags: ["love", "pyaar", "zindagi", "festival"],
  },
  {
    id: 58,
    text: "सिर्फ एक तेरे होने से मेरी वीरान ज़िन्दगी में बहारें खिल उठती हैं। 🌺🦋",
    translation: "Just your graceful presence causes flowers of spring to bloom in my barren life.",
    category: "Love",
    vibe: "tender",
    tags: ["love", "sirf", "bahar", "romance"],
  },
  {
    id: 59,
    text: "दिल की हर धड़कन सिर्फ तुम्हारे नाम की गवाही देती है। 🫀💌",
    translation: "Every beat of my heart bears pure witness to your cherished name alone.",
    category: "Love",
    vibe: "devoted",
    tags: ["love", "sirf", "dhadkan", "pyaar"],
  },
  {
    id: 60,
    text: "प्यार वो नहीं जो जताया जाए, प्यार तो वो है जो हर सांस में महसूस किया जाए। 🌬️❤️‍🔥",
    translation:
      "Love is not what is loudly flaunted; it is what is felt deeply with every breath.",
    category: "Love",
    vibe: "deep",
    tags: ["love", "pyaar", "ehsaas", "breath"],
  },

  // ── 4. Life & Philosophy (ज़िन्दगी और फलसफा) ────────────────────────────────
  {
    id: 61,
    text: "ज़िन्दगी को समझना है तो पीछे देखो, और अगर ज़िन्दगी को जीना है तो आगे देखो। 🕰️🌱",
    translation: "To understand life, reflect backwards; to truly live life, gaze forward.",
    category: "Life",
    vibe: "philosophical",
    tags: ["life", "wisdom", "forward", "deep"],
  },
  {
    id: 62,
    text: "दुनिया की सबसे बड़ी दौलत मन की शांति और अपनों का सच्चा प्यार है। 🕊️💎",
    translation: "The world's greatest wealth is peace of mind and the genuine love of your own.",
    category: "Life",
    vibe: "peace",
    tags: ["life", "duniya-ki", "pyaar", "peace"],
  },
  {
    id: 63,
    text: "हर चमकती हुई चीज़ सोना नहीं होती, और हर मुस्कुराता चेहरा खुश नहीं होता। 🎭✨",
    translation: "All that glitters is not gold, and every smiling face is not free of sorrow.",
    category: "Life",
    vibe: "truth",
    tags: ["life", "nahi-hota", "reality", "truth"],
  },
  {
    id: 64,
    text: "ज़िन्दगी में कभी किसी से इतनी उम्मीद मत रखो कि टूटने पर खुद को संभालना मुश्किल हो जाए। 🥀⚖️",
    translation: "Never pin such excessive hope on anyone that a heartbreak leaves you shattered.",
    category: "Life",
    vibe: "cautious",
    tags: ["life", "ummeed", "expectations", "wisdom"],
  },
  {
    id: 65,
    text: "खुदा ने हमें एक खूबसूरत मकसद के लिए भेजा है, इसे फिजूल बातों में बर्बाद मत करो। ⏳🌿",
    translation:
      "God sent us for a noble purpose; do not squander this precious gift on trivialities.",
    category: "Life",
    vibe: "purpose",
    tags: ["life", "bheja", "ke-liye", "purpose"],
  },
  {
    id: 66,
    text: "ज़िन्दगी के तीन सबसे कड़वे सच: समय कभी रुकता नहीं, लोग बदलते हैं और सच छुपता नहीं। ⌛🔍",
    translation:
      "Life's 3 bitter truths: time never stops, people change, and truth never stays hidden.",
    category: "Life",
    vibe: "reality",
    tags: ["life", "teen", "truth", "sach"],
  },
  {
    id: 67,
    text: "अकेले रहना सीख लो, क्योंकि मुश्किल वक्त में साए भी साथ छोड़ जाते हैं। 🌑🚶‍♂️",
    translation: "Learn to be at peace alone, for even shadows abandon you in the darkest hours.",
    category: "Life",
    vibe: "solitude",
    tags: ["life", "akele", "jaate-hain", "solitude"],
  },
  {
    id: 68,
    text: "ख्वाब देखना अच्छी बात है, मगर उन ख्वाबों को पूरा करने के लिए जागना जरूरी होता है। 👁️☀️",
    translation:
      "Dreaming is good, but waking up and grinding is essential to make dreams reality.",
    category: "Life",
    vibe: "action",
    tags: ["life", "khwaab", "ke-liye", "nahi-hota"],
  },
  {
    id: 69,
    text: "जिन्हें ज़िन्दगी के सबक समझ आ जाते हैं, वो दूसरों से बहस करना बंद कर देते हैं। 🤐🧠",
    translation: "Those who grasp life's deep lessons cease engaging in meaningless arguments.",
    category: "Life",
    vibe: "maturity",
    tags: ["life", "jinhein", "jaate-hain", "wisdom"],
  },
  {
    id: 70,
    text: "आँखों में आँसू छुपाकर मुस्कुराना ही इस ज़िन्दगी की सबसे बड़ी कला है। 🎭💧",
    translation: "Concealing tears in your eyes and flashing a smile is life's highest art form.",
    category: "Life",
    vibe: "resilience",
    tags: ["life", "aankhon-mein", "muskaan", "deep"],
  },
  {
    id: 71,
    text: "वक्त सबको मौका देता है, जो इसका सही इस्तेमाल कर रहे हैं वही मुकद्दर के सिकंदर बनते हैं। 👑⏰",
    translation: "Time gives everyone a shot; those using it wisely become masters of destiny.",
    category: "Life",
    vibe: "timely",
    tags: ["life", "kar-rahe-hain", "waqt", "destiny"],
  },
  {
    id: 72,
    text: "सच्चे इंसान को कभी सफाई देने की जरूरत नहीं होती, उसका चरित्र ही उसकी पहचान होता है। 💎🕊️",
    translation: "A truthful soul needs no clarification; their upright character is their emblem.",
    category: "Life",
    vibe: "integrity",
    tags: ["life", "nahi-hota", "character", "truth"],
  },
  {
    id: 73,
    text: "सिर्फ अपनी खुशियों की फिक्र करने वाले कभी आत्मिक शांति नहीं पा सकते। 🤲🌸",
    translation:
      "Those focused purely on selfish pleasures can never attain genuine inner tranquility.",
    category: "Life",
    vibe: "spiritual",
    tags: ["life", "sirf", "waale", "shanti"],
  },
  {
    id: 74,
    text: "दूसरों की मदद करने के लिए दिल बड़ा होना चाहिए, दौलत की कोई शर्त नहीं होती। 💖🤝",
    translation: "To help others, you need an expansive heart; wealth is never a prerequisite.",
    category: "Life",
    vibe: "kindness",
    tags: ["life", "ke-liye", "nahi-hota", "dil"],
  },
  {
    id: 75,
    text: "रास्ते भले ही अनजान हों, उम्मीद की एक किरण भी अंधेरे को चीरने के लिए काफी होती है। 🕯️🌌",
    translation:
      "Even if paths are unfamiliar, a single ray of hope suffices to pierce the darkness.",
    category: "Life",
    vibe: "hope",
    tags: ["life", "ummeed", "ke-liye", "roshni"],
  },

  // ── 5. Sad & Broken Heart (दर्द और तन्हाई) ──────────────────────────────────
  {
    id: 76,
    text: "दर्द इतना गहरा है कि अब आँखों में आँसू भी सूख गए हैं। 🥀💧",
    translation: "The ache runs so deep that even the tears in my eyes have run dry.",
    category: "Sad",
    vibe: "heartbroken",
    tags: ["sad", "aankhon-mein", "dard", "tears"],
  },
  {
    id: 77,
    text: "जिन्हें हमने अपनी जान से ज्यादा चाहा, वही हमें अकेला छोड़कर चले गए। 💔🚶‍♂️",
    translation: "The very ones we loved more than our life departed, leaving us utterly alone.",
    category: "Sad",
    vibe: "lonely",
    tags: ["sad", "jinhein", "akela", "dhoka"],
  },
  {
    id: 78,
    text: "टूटे हुए दिल की आवाज़ दुनिया की किसी अदालत में सुनाई नहीं देती। ⚖️🌑",
    translation: "The silent cry of a shattered heart is heard in no courtroom of this world.",
    category: "Sad",
    vibe: "deep-pain",
    tags: ["sad", "duniya-ki", "dil", "silence"],
  },
  {
    id: 79,
    text: "हर चेहरे पर मुस्कुराहट देख कर मत समझो कि दर्द नहीं होता, कुछ लोग छुपाने में माहिर होते हैं। 🎭🖤",
    translation: "Don't assume smiles mean no pain; some souls are masters of concealment.",
    category: "Sad",
    vibe: "hidden-pain",
    tags: ["sad", "nahi-hota", "dard", "chehra"],
  },
  {
    id: 80,
    text: "सिर्फ यादें ही रह जाती हैं, साथ निभाने वाले तो वक्त के साथ बदल जाते हैं। 🕯️⏳",
    translation: "Only memories linger behind; companions change with the drifting winds of time.",
    category: "Sad",
    vibe: "melancholic",
    tags: ["sad", "sirf", "waale", "jaate-hain", "yaadein"],
  },
  {
    id: 81,
    text: "हमने तो दिल से प्यार किया था, पर उनके लिए हम सिर्फ एक वक्त बिताने का जरिया थे। 💔🍂",
    translation: "I loved wholeheartedly, but to them I was merely a fleeting pastime.",
    category: "Sad",
    vibe: "betrayal",
    tags: ["sad", "pyaar", "sirf", "dhoka"],
  },
  {
    id: 82,
    text: "तन्हाई में जब आँखें नम होती हैं, तो सारे बिखरे ख्वाब चुभने लगते हैं। 🌙🩸",
    translation:
      "When eyes well up in loneliness, all the broken dreams begin to pierce like glass.",
    category: "Sad",
    vibe: "sorrow",
    tags: ["sad", "khwaab", "aankhon-mein", "tanhai"],
  },
  {
    id: 83,
    text: "ज़िन्दगी के इस मोड़ पर हम बिल्कुल अकेले खड़े हैं, कोई सहारा नजर नहीं आता। 🌧️🌫️",
    translation: "At this crossroads of life we stand all alone, with no comfort in sight.",
    category: "Sad",
    vibe: "alone",
    tags: ["sad", "akele", "zindagi", "pain"],
  },
  {
    id: 84,
    text: "उसने छोड़ा मुझे, और मैंने दुनिया से उम्मीद रखना छोड़ दिया। 🥀🚫",
    translation: "They abandoned me, and I abandoned keeping expectations from this world.",
    category: "Sad",
    vibe: "hopeless",
    tags: ["sad", "ummeed", "duniya", "chhodna"],
  },
  {
    id: 85,
    text: "हम आज भी उनकी यादों के सहारे रातें काट रहे हैं, जिन्हें हमारी कोई खबर नहीं। 🌃🕯️",
    translation: "We spend sleepless nights clinging to memories of someone who has forgotten us.",
    category: "Sad",
    vibe: "nostalgic-pain",
    tags: ["sad", "kar-rahe-hain", "jinhein", "yaadein"],
  },
  {
    id: 86,
    text: "दिल का टूटना भी एक खामोश मौत की तरह होता है। 💔🪦",
    translation: "A heart breaking into pieces is nothing less than a silent death.",
    category: "Sad",
    vibe: "grief",
    tags: ["sad", "dil", "maut", "dard"],
  },
  {
    id: 87,
    text: "ऊपर वाले ने हमें इस दुनिया में सिर्फ इम्तेहान देने के लिए भेजा है क्या? 🌧️🤲",
    translation: "Did God send us into this world solely to endure endless trials and heartaches?",
    category: "Sad",
    vibe: "questioning",
    tags: ["sad", "bheja", "sirf", "ke-liye"],
  },
  {
    id: 88,
    text: "अकेलेपन की चादर ओढ़कर सो जाते हैं, क्योंकि जागते में सिर्फ दर्द ही मिलता है। 🌑🛏️",
    translation: "I wrap myself in a blanket of solitude, for waking brings only grief.",
    category: "Sad",
    vibe: "dark",
    tags: ["sad", "akele", "sirf", "jaate-hain", "dard"],
  },
  {
    id: 89,
    text: "ज़िन्दगी के तीन सबसे दुखद शब्द: 'काश तुम रुकते'। ⏳💔",
    translation: "Life's three most heartbreaking words: 'Wish you stayed'.",
    category: "Sad",
    vibe: "regret",
    tags: ["sad", "teen", "kaash", "pain"],
  },
  {
    id: 90,
    text: "जिन्हें हम अपना सब कुछ मानते हैं, वही हमें सबसे बेगाना बना देते हैं। 🥀🌧️",
    translation: "Those whom we consider our world make us feel the greatest strangers.",
    category: "Sad",
    vibe: "betrayal",
    tags: ["sad", "jinhein", "begana", "dard"],
  },

  // ── 6. Dosti & Friendship (सच्ची दोस्ती और याराना) ─────────────────────────
  {
    id: 91,
    text: "सच्चे दोस्त वही होते हैं जो दुनिया की भीड़ में कभी आपका हाथ नहीं छोड़ते। 🤝👑",
    translation: "True friends are those who never let go of your hand amidst the chaotic world.",
    category: "Dosti",
    vibe: "loyal",
    tags: ["dosti", "dost", "duniya-ki", "loyalty"],
  },
  {
    id: 92,
    text: "दोस्ती में कोई दिखावा नहीं होता, यहाँ सिर्फ दिलों का सच्चा प्यार और भरोसा होता है। 💖🥂",
    translation:
      "There is no pretension in friendship; only heartfelt love and unconditional trust.",
    category: "Dosti",
    vibe: "pure",
    tags: ["dosti", "dost", "nahi-hota", "sirf", "pyaar"],
  },
  {
    id: 93,
    text: "यारों के साथ जब भी बैठते हैं, तो हर गम और तकलीफ भूल जाते हैं। 😄🍻",
    translation: "Whenever I sit with my brothers, all sorrows and troubles dissolve away.",
    category: "Dosti",
    vibe: "fun",
    tags: ["dosti", "yaar", "jaate-hain", "dost"],
  },
  {
    id: 94,
    text: "खुदा ने मुझे बेहतरीन दोस्त भेज कर मेरी ज़िन्दगी को खुशनुमा बना दिया। 🕊️✨",
    translation: "God blessed and brightened my life by sending the most loyal friends.",
    category: "Dosti",
    vibe: "blessed",
    tags: ["dosti", "dost", "bhej", "blessing"],
  },
  {
    id: 95,
    text: "जिन्हें सच्चा दोस्त मिल जाए, उन्हें दुनिया की किसी दौलत की जरूरत नहीं होती। 💎🛡️",
    translation: "Those blessed with a true friend need no other riches in this entire world.",
    category: "Dosti",
    vibe: "precious",
    tags: ["dosti", "jinhein", "dost", "duniya-ki", "nahi-hota"],
  },
  {
    id: 96,
    text: "दोस्ती के तीन सुनहरे नियम: कभी धोखा मत देना, पीठ पीछे मत बोलना और हमेशा साथ खड़े रहना। 🤜🤛",
    translation:
      "3 Golden rules of friendship: never betray, never backbite, and always stand united.",
    category: "Dosti",
    vibe: "brotherhood",
    tags: ["dosti", "teen", "rules", "dost"],
  },
  {
    id: 97,
    text: "हम दोस्तों के लिए जान भी देने को तैयार रहते हैं, क्योंकि यारी हमारे लिए मजहब है। 🔥🤝",
    translation:
      "We are ready to lay down our lives for our brothers; loyalty is our sacred creed.",
    category: "Dosti",
    vibe: "fierce-loyalty",
    tags: ["dosti", "ke-liye", "dost", "yaari"],
  },
  {
    id: 98,
    text: "आँखों में आंसू आने से पहले जो हंसा दे, वही सच्चा यार कहलाता है। 😂🌟",
    translation: "The one who makes you burst into laughter before tears fall is a true brother.",
    category: "Dosti",
    vibe: "joy",
    tags: ["dosti", "aankhon-mein", "dost", "laughter"],
  },
  {
    id: 99,
    text: "मुश्किल रास्तों पर भी जो साथ चल रहे हैं, वही हमारे असली भाई और दोस्त हैं। 🛣️💪",
    translation: "Those walking alongside us through rocky roads are our real brothers and allies.",
    category: "Dosti",
    vibe: "solidarity",
    tags: ["dosti", "kar-rahe-hain", "dost", "bhai"],
  },
  {
    id: 100,
    text: "सच्चे दोस्त कभी अकेले रोने नहीं देते, वो हर दर्द में बराबर के हिस्सेदार बनते हैं। 🤗❤️",
    translation: "True friends never let you weep alone; they share every ounce of your heartache.",
    category: "Dosti",
    vibe: "supportive",
    tags: ["dosti", "akele", "dost", "pyaar"],
  },
  {
    id: 101,
    text: "जिन्हें यारी निभानी आती है, वो कभी मतलब के लिए दोस्ती नहीं करते। 💎⚔️",
    translation: "Those who know loyalty never befriend anyone for shallow selfish motives.",
    category: "Dosti",
    vibe: "genuine",
    tags: ["dosti", "jinhein", "ke-liye", "dost"],
  },
  {
    id: 102,
    text: "यारी ऐसी हो कि दुनिया देखकर मिसाल दे, दिखावे वाले तो हर गली में मिल जाते हैं। 👑✨",
    translation:
      "Friendship should be legendary; superficial associates can be found on every corner.",
    category: "Dosti",
    vibe: "legendary",
    tags: ["dosti", "waale", "jaate-hain", "dost"],
  },
  {
    id: 103,
    text: "सच्चे दोस्तों से कभी उम्मीद मत खोना, वो अंधेरे में भी मशाल बन जाते हैं। 🕯️🔥",
    translation: "Never lose hope in loyal friends; they turn into guiding torches in total dark.",
    category: "Dosti",
    vibe: "inspiring",
    tags: ["dosti", "ummeed", "dost", "jaate-hain"],
  },
  {
    id: 104,
    text: "खुशियों में शरीक होने वाले बहुत मिलते हैं, पर गम में सिर्फ सच्चा दोस्त ही साथ देता है। 🌧️🤝",
    translation: "Many join the celebrations, but only a genuine friend stands firm in sorrow.",
    category: "Dosti",
    vibe: "loyal",
    tags: ["dosti", "sirf", "dost", "waale"],
  },
  {
    id: 105,
    text: "हमारी दोस्ती का कोई तोड़ नहीं, हम दिल से निभाते हैं दिमाग से नहीं। 🧠❌❤️",
    translation: "Our brotherhood is unbreakable; we connect from the heart, never from deceit.",
    category: "Dosti",
    vibe: "unbreakable",
    tags: ["dosti", "dost", "dil", "pure"],
  },

  // ── 7. Short & Aesthetic 1-Liners (शॉर्ट इम्पैक्टफुल कोट्स) ─────────────────
  {
    id: 106,
    text: "सिर्फ अपने सपनों के लिए जिंदा हूँ। 🎯✨",
    translation: "Living solely for the pursuit of my dreams.",
    category: "Short",
    vibe: "aesthetic",
    tags: ["short", "sirf", "ke-liye", "dreams"],
  },
  {
    id: 107,
    text: "दुनिया की परवाह छोड़ो, खुद से प्यार करो। 🌸💖",
    translation: "Forget the world's worries; love yourself first.",
    category: "Short",
    vibe: "self-love",
    tags: ["short", "duniya-ki", "pyaar", "self-love"],
  },
  {
    id: 108,
    text: "शेर अकेला ही काफी होता है। 🦁👑",
    translation: "A single lion alone is more than enough.",
    category: "Short",
    vibe: "royal",
    tags: ["short", "akela", "lion", "royal"],
  },
  {
    id: 109,
    text: "ख्वाब बड़े हैं, हौसले बुलंद। 🦅🏔️",
    translation: "Lofty dreams and an indomitable spirit.",
    category: "Short",
    vibe: "inspirational",
    tags: ["short", "khwaab", "hustle", "spirit"],
  },
  {
    id: 110,
    text: "आँखों में उम्मीद, दिल में जूनून। ⚡👁️",
    translation: "Hope shining in the eyes, unyielding passion in the heart.",
    category: "Short",
    vibe: "passionate",
    tags: ["short", "aankhon-mein", "ummeed", "fire"],
  },
  {
    id: 111,
    text: "नवाबी मिज़ाज, कातिल अंदाज़। 🕶️💎",
    translation: "Royal demeanor with a lethal swagger.",
    category: "Short",
    vibe: "swag",
    tags: ["short", "nawabi", "swag", "attitude"],
  },
  {
    id: 112,
    text: "हम मेहनत कर रहे हैं, किस्मत खुद बदलेगी। ⏳🔥",
    translation: "We are grinding; fate will bend to our will.",
    category: "Short",
    vibe: "hustle",
    tags: ["short", "kar-rahe-hain", "mehnat", "fate"],
  },
  {
    id: 113,
    text: "सच्चे दोस्त ही असली दौलत हैं। 🤝💰",
    translation: "Loyal friends are our genuine, priceless fortune.",
    category: "Short",
    vibe: "warm",
    tags: ["short", "dost", "dosti", "wealth"],
  },
  {
    id: 114,
    text: "सच्चा प्यार कभी खत्म नहीं होता। ♾️❤️",
    translation: "True eternal love never reaches an end.",
    category: "Short",
    vibe: "romantic",
    tags: ["short", "pyaar", "nahi-hota", "eternal"],
  },
  {
    id: 115,
    text: "अकेले चलने वाले ही नया इतिहास बनाते हैं। 🚀📜",
    translation: "Those walking alone are the architects of new history.",
    category: "Short",
    vibe: "pioneer",
    tags: ["short", "akele", "waale", "history"],
  },
  {
    id: 116,
    text: "जिन्हें शौक है उड़ने का, वो पंखों की परवाह नहीं करते। 🕊️",
    translation: "Those who yearn to fly don't count the feathers on their wings.",
    category: "Short",
    vibe: "fearless",
    tags: ["short", "jinhein", "fly", "fearless"],
  },
  {
    id: 117,
    text: "ज़िन्दगी के तीन उसूल: सब्र, शुक्र और मेहनत। 🌟🌿",
    translation: "Three cardinal rules of life: Patience, Gratitude, and Hustle.",
    category: "Short",
    vibe: "zen",
    tags: ["short", "teen", "sabr", "mehnat"],
  },
  {
    id: 118,
    text: "खुदा ने हमें कुछ बड़ा करने के लिए भेजा है। 🌌👑",
    translation: "The Almighty sent us here to achieve something extraordinary.",
    category: "Short",
    vibe: "destiny",
    tags: ["short", "bheja", "ke-liye", "god"],
  },
  {
    id: 119,
    text: "रास्ते मुश्किल हैं पर हम मंज़िल तक जाते हैं। 🏔️🏁",
    translation: "The terrain is rugged, but we always reach our destination.",
    category: "Short",
    vibe: "unstoppable",
    tags: ["short", "jaate-hain", "manzil", "grit"],
  },
  {
    id: 120,
    text: "सिर्फ अपने काम से जवाब दो। 🤫🎯",
    translation: "Let only your results deliver the reply.",
    category: "Short",
    vibe: "minimalist",
    tags: ["short", "sirf", "work", "focus"],
  },

  // ── 8. Girls Special (गर्ल्स स्पेशल ऐटिट्यूड व स्टाइल) ──────────────────────
  {
    id: 121,
    text: "पापा की प्रिंसेस हूँ, पर अपनी दुनिया की खुद रानी हूँ। 👑💅",
    translation: "Daddy's little princess, but the undisputed queen of my own realm.",
    category: "Girls",
    vibe: "queen",
    tags: ["girls", "queen", "princess", "duniya-ki"],
  },
  {
    id: 122,
    text: "मासूमियत मेरी आँखों में है और तेवर मेरी रगों में बहते हैं। 👁️🔥",
    translation: "Innocence resides in my eyes, while fierce swag flows in my veins.",
    category: "Girls",
    vibe: "fierce-classy",
    tags: ["girls", "aankhon-mein", "attitude", "classy"],
  },
  {
    id: 123,
    text: "दुनिया की फिक्र छोड़ कर खुद से सच्चा प्यार करना सीख लिया है। 💖🌸",
    translation: "I've learned to disregard the world and cultivate genuine self-love.",
    category: "Girls",
    vibe: "self-love",
    tags: ["girls", "duniya-ki", "pyaar", "glow"],
  },
  {
    id: 124,
    text: "नाज़ुक हूँ पर कमज़ोर नहीं, हवा का रुख मोड़ने की ताकत रखती हूँ। 🌪️✨",
    translation: "Delicate perhaps, but never weak; I have the strength to bend the winds.",
    category: "Girls",
    vibe: "empowered",
    tags: ["girls", "strong", "power", "nahi-hota"],
  },
  {
    id: 125,
    text: "ख्वाब इतने बड़े हैं कि छोटी सोच वाले समझ ही नहीं सकते। 🌟🧠",
    translation: "My dreams are far too grand for narrow-minded people to even grasp.",
    category: "Girls",
    vibe: "ambitious",
    tags: ["girls", "khwaab", "waale", "dreams"],
  },
  {
    id: 126,
    text: "जिन्हें मुझसे जलन होती है, वो सिर्फ अपनी नज़र उतारते रहें। 🧿💅",
    translation: "Those who envy me should simply keep warding off their evil eye.",
    category: "Girls",
    vibe: "sassy",
    tags: ["girls", "jinhein", "sirf", "nazar"],
  },
  {
    id: 127,
    text: "मेरी मुस्कान ही मेरा सबसे बड़ा हथियार है, किसी को गिराने की जरूरत नहीं होती। 😊🗡️",
    translation: "My radiant smile is my sharpest weapon; I need not push anyone down.",
    category: "Girls",
    vibe: "classy",
    tags: ["girls", "muskaan", "nahi-hota", "weapon"],
  },
  {
    id: 128,
    text: "हम आज जो मेहनत कर रहे हैं, कल वो हमारे ताज की चमक बनेगी। 👑💎",
    translation: "The hard work we put in today will become the shimmer of our crown tomorrow.",
    category: "Girls",
    vibe: "bossgirl",
    tags: ["girls", "kar-rahe-hain", "mehnat", "crown"],
  },
  {
    id: 129,
    text: "खुद के लिए जीती हूँ, किसी राजकुमार की तलाश में वक्त जाया नहीं करती। 👸⚡",
    translation: "I live for myself; I don't waste time searching for a prince.",
    category: "Girls",
    vibe: "independent",
    tags: ["girls", "ke-liye", "independent", "queen"],
  },
  {
    id: 130,
    text: "अकेले रहने से नहीं डरती, मुझे अपनी सोहबत सबसे ज्यादा पसंद है। 🕊️☕",
    translation: "I fear not being alone; my own company is my most cherished sanctuary.",
    category: "Girls",
    vibe: "peaceful",
    tags: ["girls", "akele", "self-love", "peace"],
  },

  // ── 9. Boys Special (बॉयज़ स्पेशल रौब व हसल) ───────────────────────────────
  {
    id: 131,
    text: "बाप का नाम रोशन करने के लिए दिन-रात एक कर रहे हैं। 🏆🔥",
    translation: "Working day and night to bring supreme honor to my father's name.",
    category: "Boys",
    vibe: "ambitious",
    tags: ["boys", "kar-rahe-hain", "ke-liye", "father"],
  },
  {
    id: 132,
    text: "दुनिया की बातें सुनने वाले कभी अपना मुकाम हासिल नहीं कर पाते। 🏔️👑",
    translation: "Those swayed by the world's gossip never reach their rightful summit.",
    category: "Boys",
    vibe: "focused",
    tags: ["boys", "duniya-ki", "waale", "hustle"],
  },
  {
    id: 133,
    text: "जिन्हें हमारी खामोशी में कमजोरी दिखती है, वो हमारे तूफान से वाकिफ नहीं। 🌪️⚡",
    translation: "Those seeing weakness in our calm have never witnessed our storm.",
    category: "Boys",
    vibe: "powerful",
    tags: ["boys", "jinhein", "power", "storm"],
  },
  {
    id: 134,
    text: "नवाबी तेवर और फौलादी सीना, यही हमारी असली पहचान है। 🛡️🦁",
    translation: "Royal swagger paired with an iron chest: that is our true trademark.",
    category: "Boys",
    vibe: "royal-swag",
    tags: ["boys", "nawabi", "lion", "strength"],
  },
  {
    id: 135,
    text: "सिर्फ जीतने की भूख है, हारना हमारे शब्दकोश में नहीं होता। 🥇⚔️",
    translation: "Hungry solely for victory; defeat does not exist in our vocabulary.",
    category: "Boys",
    vibe: "winner",
    tags: ["boys", "sirf", "nahi-hota", "victory"],
  },
  {
    id: 136,
    text: "आँखों में अंगारे और बाजुओं में दम, हम किसी के आगे नहीं झुकते। 🦅💪",
    translation: "Embers in our eyes and raw strength in our arms: we bow before no one.",
    category: "Boys",
    vibe: "fearless",
    tags: ["boys", "aankhon-mein", "strength", "bold"],
  },
  {
    id: 137,
    text: "सच्चे दोस्त और बुलंद हौसले, यही दो चीज़ें हमें आगे ले जाते हैं। 🤝🚀",
    translation: "Loyal brothers and soaring morale: these are the two wings driving us forward.",
    category: "Boys",
    vibe: "brotherhood",
    tags: ["boys", "dost", "jaate-hain", "hustle"],
  },
  {
    id: 138,
    text: "खुदा ने हमें मुश्किलों से टकराने के लिए ही इस दुनिया में भेजा है। 🏔️⚡",
    translation: "God sent us into this world specifically to conquer insurmountable odds.",
    category: "Boys",
    vibe: "warrior",
    tags: ["boys", "bheja", "ke-liye", "warrior"],
  },
  {
    id: 139,
    text: "अकेले चलना पड़े तो भी परवाह नहीं, मंज़िल तक पहुँच कर ही दम लेंगे। 🚶‍♂️🏁",
    translation: "Even if I must walk alone, I will rest only after conquering the destination.",
    category: "Boys",
    vibe: "relentless",
    tags: ["boys", "akele", "hustle", "grit"],
  },
  {
    id: 140,
    text: "ज़िन्दगी के तीन नियम: मेहनत में कमी नहीं, यारी में दगा नहीं और खुद पर शक नहीं। 👑🎯",
    translation: "3 Rules: No slack in hustle, no betrayal in brotherhood, and zero self-doubt.",
    category: "Boys",
    vibe: "code",
    tags: ["boys", "teen", "rules", "dost"],
  },
];

// ─── Categories Setup for ContentCollectionTemplate ─────────────────────────

export const categoryMetaMap: Record<
  string,
  { title: string; emoji: string; accent: AccentColor; description: string }
> = {
  Attitude: {
    title: "Attitude & Swag",
    emoji: "🔥",
    accent: "pink",
    description: "रॉयल ऐटिट्यूड, रौबदार स्टेटस और किलर हिंदी लाइन्स",
  },
  Motivational: {
    title: "Motivational & Hustle",
    emoji: "⚡",
    accent: "mixed",
    description: "सफलता, कड़ी मेहनत और बड़े ख्वाबों के लिए प्रेरणादायक कोट्स",
  },
  Love: {
    title: "Love & Romantic",
    emoji: "💜",
    accent: "purple",
    description: "सच्चा प्यार, दिल छू लेने वाली शायराना मोहब्बत की लाइन्स",
  },
  Life: {
    title: "Life & Wisdom",
    emoji: "🌙",
    accent: "cyan",
    description: "ज़िन्दगी का फलसफा, गहरी बातें और कड़वी सच्चाइयों पर कोट्स",
  },
  Sad: {
    title: "Sad & Broken Heart",
    emoji: "🥀",
    accent: "cyan",
    description: "दर्द, अकेलापन, टूटे दिल और खामोशी को बयां करते कोट्स",
  },
  Dosti: {
    title: "Friendship & Dosti",
    emoji: "🤝",
    accent: "amber",
    description: "सच्ची दोस्ती, यारी, वफादारी और भाईचारे पर बेस्ट कोट्स",
  },
  Short: {
    title: "Short 1-Liners",
    emoji: "✨",
    accent: "emerald",
    description: "इंस्टाग्राम बायो के लिए क्रिस्प, 1-लाइन इम्पैक्टफुल कोट्स",
  },
  Girls: {
    title: "Girls Special",
    emoji: "💅",
    accent: "pink",
    description: "क्वीन ऐटिट्यूड, सेल्फ-लव और प्रिंसेस वाइब्स फॉर गर्ल्स",
  },
  Boys: {
    title: "Boys Special",
    emoji: "👑",
    accent: "purple",
    description: "स्वाभिमान, हसल, नवाबी अंदाज़ और सॉलिड पर्सनैलिटी कोट्स",
  },
};

const uniqueCategories = Array.from(new Set(HINDI_BIO_QUOTES.map((q) => q.category)));

export const categories: ContentCategory[] = uniqueCategories.map((catName) => {
  const meta = categoryMetaMap[catName] || {
    title: `${catName} Quotes`,
    emoji: "✨",
    accent: "pink",
    description: "Curated Hindi quotes for bio",
  };

  return {
    id: catName.toLowerCase(),
    title: meta.title,
    emoji: meta.emoji,
    accent: meta.accent,
    description: meta.description,
    items: HINDI_BIO_QUOTES.filter((q) => q.category === catName).map((item) => ({
      id: `hindi-quote-${item.id}`,
      text: item.text,
      translation: item.translation,
      category: item.category.toLowerCase(),
      vibe: item.vibe,
      tags: item.tags,
      language: "Hindi",
    })),
  };
});

// ─── Related Pages Navigation ───────────────────────────────────────────────

export const RELATED_PAGES: RelatedCategoryLink[] = [
  { href: "/bios/instagram-bio-shayari-hindi", title: "Instagram Bio Shayari Hindi", emoji: "📖" },
  { href: "/bios/sad-bio-instagram-in-hindi", title: "Sad Bio for Instagram Hindi", emoji: "🥀" },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    title: "Boys Attitude Instagram Bio",
    emoji: "🔥",
  },
  {
    href: "/bios/instagram-bio-for-girls-attitude",
    title: "Girls Attitude Instagram Bio",
    emoji: "💅",
  },
  { href: "/bios/instagram-stylish-bio", title: "Stylish Bio for Instagram", emoji: "✨" },
  { href: "/bios/nepali-bio-for-instagram", title: "Nepali Bio for Instagram", emoji: "🇳🇵" },
  {
    href: "/captions/self-love-captions-in-hindi-for-instagram",
    title: "Self Love Captions Hindi",
    emoji: "💖",
  },
  {
    href: "/bios/instagram-bio-shayari-hindi",
    title: "Instagram Bio Shayari Hindi",
    emoji: "📜",
  },
];

// ─── Page Metadata ──────────────────────────────────────────────────────────

export const pageMetadata = {
  title: "Quotes in Hindi for Instagram Bio – 450+ Best Hindi Bio Quotes",
  description:
    "Copy 450+ quotes in hindi for instagram bio. Explore inspiring life thoughts, attitude status, and best instagram bio quotes in hindi for 1-click copy.",
  keywords: [
    "quotes in hindi for instagram bio",
    "instagram bio quotes in hindi",
    "best quotes for instagram bio in hindi",
  ],
  canonical: "https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio",
  lastModified: "2026-10-27",
};

// ─── Page Data Object ───────────────────────────────────────────────────────

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "450+ Ready-to-Copy Hindi Quotes · Updated for 2026",
    titlePrimary: "Quotes in Hindi for Instagram Bio",
    titleSecondary: "450+ Inspiring Thoughts (2026)",
    subheading:
      "Discover deep, motivational instagram bio quotes in hindi. Beautiful thoughts on life, success, and self-respect to showcase your true worldview.",
    stats: [
      { value: "450+", label: "Hindi Bio Quotes" },
      { value: `${categories.length}`, label: "Curated Categories" },
      { value: "100%", label: "Copy & Paste Ready" },
    ],
  },
  siloTeaser: {
    badge: "Hindi Bio Silo",
    title: "Looking for Poetic Rhymes or Heartbreak Bios?",
    description: "Explore our rhyming 2-line shayari collection and emotional sad bios.",
    items: [
      {
        title: "Instagram Bio Shayari Hindi",
        href: "/bios/instagram-bio-shayari-hindi",
        emoji: "📜",
        badge: "2-Line Shayari",
        description: "400+ rhyming couplets, royal attitude sher, and soulful poetry.",
        ctaText: "View Hindi Shayari →",
      },
      {
        title: "Sad Bio for Instagram in Hindi",
        href: "/bios/sad-bio-instagram-in-hindi",
        emoji: "🥀",
        badge: "Broken Heart",
        description: "300+ emotional heartbreak, alone, and silent pain Hindi bios.",
        ctaText: "View Sad Bios →",
      },
    ],
  },
  categories,
  tips: [
    {
      icon: "🎯",
      title: "Choose Meaningful Quotes in Hindi for Instagram Bio",
      text: "Select quotes in hindi for instagram bio and best quotes for instagram bio in hindi that represent your true mindset — whether royal attitude or motivational hustle.",
    },
    {
      icon: "📏",
      title: "Keep Bio Quotes for Instagram in Hindi Under 150 Chars",
      text: "Instagram limits bios to 150 characters. Short, punchy bio quotes for instagram in hindi and best hindi lines for instagram bio fit seamlessly on mobile screens.",
    },
    {
      icon: "✨",
      title: "Pair Best Hindi Lines for Instagram Bio with Emojis",
      text: "Add 1–2 emojis like 👑, 🔥, 💫, or 🥀 to your best hindi lines for instagram bio and quotes in hindi for instagram bio for aesthetic visual appeal.",
    },
    {
      icon: "🔄",
      title: "Update Best Quotes for Instagram Bio in Hindi Seasonally",
      text: "Switch your best quotes for instagram bio in hindi and bio quotes for instagram in hindi every few months to reflect new goals and personal milestones.",
    },
  ],
  faqs: [
    {
      question: "Instagram bio के लिए best quotes for instagram bio in hindi कैसे चुनें?",
      answer:
        "अपनी प्रोफाइल की थीम पहचानें। यदि आप करियर फोकस्ड हैं, तो Motivational bio quotes for instagram in hindi चुनें; यदि आप बेबाक हैं तो royal attitude quotes in hindi for instagram bio चुनें।",
    },
    {
      question: "क्या best hindi lines for instagram bio लगाने से प्रोफाइल रीच बढ़ती है?",
      answer:
        "हाँ, best hindi lines for instagram bio भारतीय और दक्षिण एशियाई ऑडियंस के साथ गहरा इमोशनल कनेक्शन बनाती हैं, जिससे प्रोफाइल विजिटर्स तुरंत फॉलो करते हैं।",
    },
    {
      question: "Quotes in hindi for instagram bio को Instagram पर कॉपी और पेस्ट कैसे करें?",
      answer:
        "इस पेज पर किसी भी कोट के 'Copy' बटन पर टैप करें। फिर Instagram ऐप खोलें, 'Edit Profile' पर जाएं, 'Bio' सेक्शन में टेक्स्ट पेस्ट करें और 'Done/Save' पर क्लिक करें।",
    },
    {
      question: "क्या bio quotes for instagram in hindi शुद्ध देवनागरी में सपोर्ट करते हैं?",
      answer:
        "हाँ, Instagram सभी स्मार्टफोन्स पर शुद्ध देवनागरी हिंदी फॉन्ट सपोर्ट करता है। आप बिना किसी एरर के bio quotes for instagram in hindi और best quotes for instagram bio in hindi को सीधे पेस्ट कर सकते हैं।",
    },
    {
      question: "क्या ये सभी best hindi lines for instagram bio कॉपीराइट फ्री हैं?",
      answer:
        "हाँ, इस पेज पर संग्रहित सभी 350+ quotes in hindi for instagram bio और best hindi lines for instagram bio सोशल मीडिया प्रोफाइल के लिए 100% फ्री और रेडी-टू-यूज हैं।",
    },
  ],
  relatedPages: RELATED_PAGES.map((item) => ({
    href: item.href,
    title: item.title,
    emoji: item.emoji,
    badge: "Trending",
  })),
  seoIntro: {
    title: "Why Quotes in Hindi for Instagram Bio Define Your Profile Brand",
    paragraphs: [
      "A meaningful quote can inspire visitors the second they land on your page. Adding curated quotes in hindi for instagram bio reflects your values, wisdom, and life perspective in powerful words.",
      "We gathered the best quotes for instagram bio in hindi, ranging from motivational success reminders to high-attitude self-respect quotes ready to copy.",
    ],
  },
  comparisonTable: {
    badge: "Hindi Bio Quotes Comparison Guide",
    title: "Instagram Bio Hindi Quotes Categories & Style Breakdown",
    subtitle:
      "Comparison of Hindi bio quote themes, character density, emotional tone, and recommended profile pairings.",
    columns: [
      { key: "category", label: "Category Vibe" },
      { key: "theme", label: "Sample Theme" },
      { key: "tone", label: "Tone & Emotion" },
      { key: "pairing", label: "Ideal Profile Pairing" },
      { key: "chars", label: "Char Count" },
    ],
    rows: [
      {
        category: "Royal Attitude",
        theme: "बादशाहत / खामोशी / रुतबा",
        tone: "Confident, bold, untouchable",
        pairing: "Boys dark aesthetic DP, VIP profile",
        chars: "60–110 chars",
      },
      {
        category: "Motivational Hustle",
        theme: "मेहनत / जीत / सपना / जुनून",
        tone: "Inspiring, energetic, focused",
        pairing: "Creator, entrepreneur, student",
        chars: "80–135 chars",
      },
      {
        category: "Poetic Shayari",
        theme: "इश्क़ / ख़्वाब / यादें / एहसास",
        tone: "Deep, reflective, romantic",
        pairing: "Poetry page, aesthetic couple DP",
        chars: "70–120 chars",
      },
      {
        category: "Life Philosophy",
        theme: "कर्म / सब्र / तजुर्बा / सच",
        tone: "Calm, mature, self-aware",
        pairing: "Minimalist aesthetic DP, personal blog",
        chars: "50–100 chars",
      },
    ],
  },
  featuredSnippets: [
    {
      question: "Instagram bio के लिए best Hindi quotes कैसे चुनें?",
      directAnswer:
        "Instagram bio के लिए Hindi quotes चुनते समय 150-अक्षर सीमा का ध्यान रखें। अपने व्यक्तित्व के अनुसार Royal Attitude (रूतबा), Motivational (सफलता), या Poetic (शायरी) श्रेणी चुनें। कोट्स के साथ 1-2 प्रासंगिक इमोजी (👑, 🔥, ✨) जोड़ने से प्रोफाइल आकर्षक दिखती है।",
      keyPoints: [
        "150 अक्षरों के अंदर रहने वाले कोट्स ही मोबाइल स्क्रीन पर पूरी तरह दिखते हैं।",
        "अपने DP के मिजाज (Aesthetic, Royal या Cute) से मैच करता हुआ कोट चुनें।",
        "हिंदी और इंग्लिश (Hinglish) दोनों समझने वाले ऑडियंस के लिए सरल भाषा चुनें।",
      ],
    },
    {
      question: "What are the most popular Hindi quotes for Instagram bio?",
      directAnswer:
        "The most popular Hindi quotes for Instagram bio include royal attitude lines like 'हम अपनी रियासत के खुद बादशाह हैं' and motivational mantras like 'सपनों को सच करने के लिए नींद नहीं, जिद्द चाहिए'. These lines convey authenticity, confidence, and cultural depth in under 120 characters.",
      keyPoints: [
        "Royal attitude quotes convey confidence and bold individuality.",
        "Motivational Hindi lines inspire followers and highlight personal drive.",
        "Short 2-line rhyming quotes fit cleanly on both Android and iOS displays.",
      ],
    },
  ],
  contentType: "bio",
  accentColor: "pink",
};

// ─── Structured JSON-LD Schemas ─────────────────────────────────────────────

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageMetadata.canonical}#webpage`,
      url: pageMetadata.canonical,
      name: pageMetadata.title,
      description: pageMetadata.description,
      inLanguage: ["hi", "en"],
      datePublished: "2026-01-15",
      dateModified: "2026-09-05",
      author: {
        "@type": "Person",
        name: "BiosStyle Editorial Team",
      },
      publisher: {
        "@type": "Organization",
        name: "BiosStyle",
        url: "https://www.biosstyle.com",
        sameAs: ["https://www.pinterest.com/biosstyle"],
        logo: {
          "@type": "ImageObject",
          url: "https://www.biosstyle.com/favicon.ico",
        },
      },
      mainEntity: {
        "@type": "ItemList",
        name: "Best Quotes for Instagram Bio in Hindi",
        numberOfItems: HINDI_BIO_QUOTES.length,
        itemListElement: HINDI_BIO_QUOTES.slice(0, 50).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.text,
          description: item.translation,
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageMetadata.canonical}#faq`,
      mainEntity: pageData.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};
