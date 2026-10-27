export interface ShayariItem {
  id: number;
  text: string;
  category: string;
  mood: string;
  emoji: string;
}

export interface ShayariCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const shayariCategories: ShayariCategory[] = [
  {
    id: "all",
    label: "सभी शायरी",
    emoji: "✨",
    description: "Explore all instagram bio shayari hindi collections",
  },
  {
    id: "attitude",
    label: "Attitude Shayari",
    emoji: "🔥",
    description: "Royal attitude instagram bio shayari with bold swag",
  },
  {
    id: "love",
    label: "Love Shayari",
    emoji: "💜",
    description: "Heartfelt romantic instagram bio quotes in hindi",
  },
  {
    id: "sad",
    label: "Sad Shayari",
    emoji: "🥀",
    description: "Emotional heartbreak instagram bio shayari lines",
  },
  {
    id: "motivational",
    label: "Motivation",
    emoji: "⚡",
    description: "High energy motivation bio for instagram in hindi",
  },
  {
    id: "funny",
    label: "Funny Shayari",
    emoji: "😄",
    description: "Witty, humorous instagram bio quotes in hindi",
  },
  {
    id: "dosti",
    label: "Dosti Shayari",
    emoji: "🤝",
    description: "Friendship instagram bio shayari hindi for best friends",
  },
  {
    id: "bewafa",
    label: "Bewafa Shayari",
    emoji: "💔",
    description: "Deep pain and broken trust instagram bio shayari",
  },
  {
    id: "zindagi",
    label: "Zindagi Shayari",
    emoji: "🌙",
    description: "Soulful life lessons and motivation bio for instagram in hindi",
  },
];

export const instagramBioShayari: ShayariItem[] = [
  // Attitude
  {
    id: 1,
    text: "अपनी औकात में रहो,\nहम शेर हैं, पालतू नहीं।",
    category: "attitude",
    mood: "bold",
    emoji: "🦁",
  },
  {
    id: 2,
    text: "जो मिलता है किस्मत से,\nवो छिनता नहीं किसी से।",
    category: "attitude",
    mood: "confident",
    emoji: "👑",
  },
  {
    id: 3,
    text: "नज़रें झुकाना सीखा नहीं,\nझुकाना आता नहीं हमें।",
    category: "attitude",
    mood: "bold",
    emoji: "🔥",
  },
  {
    id: 4,
    text: "दुनिया बदलने चले थे,\nखुद ही बदल गए हम।",
    category: "attitude",
    mood: "deep",
    emoji: "⚡",
  },
  {
    id: 5,
    text: "हम वो नहीं जो दिखते हैं,\nहम वो हैं जो सोचते हैं।",
    category: "attitude",
    mood: "mysterious",
    emoji: "🌑",
  },
  {
    id: 6,
    text: "Attitude मेरा Original है,\nनकल करने की कोशिश मत करना।",
    category: "attitude",
    mood: "bold",
    emoji: "💎",
  },
  {
    id: 7,
    text: "खामोशी मेरी कमज़ोरी नहीं,\nये मेरी सबसे बड़ी ताकत है।",
    category: "attitude",
    mood: "powerful",
    emoji: "🌪️",
  },
  {
    id: 8,
    text: "मैं वो नहीं जो तुम सोचते हो,\nमैं उससे कहीं ज़्यादा हूँ।",
    category: "attitude",
    mood: "confident",
    emoji: "✨",
  },

  // Love
  {
    id: 9,
    text: "तुम मिले तो लगा,\nज़िंदगी ने कुछ तो माना।",
    category: "love",
    mood: "romantic",
    emoji: "💜",
  },
  {
    id: 10,
    text: "इश्क़ में डूबे हैं हम,\nकिनारा मिले न मिले।",
    category: "love",
    mood: "deep",
    emoji: "🌊",
  },
  {
    id: 11,
    text: "तेरी यादों में खोया रहता हूँ,\nइसीलिए मुस्कुराता रहता हूँ।",
    category: "love",
    mood: "sweet",
    emoji: "🥀",
  },
  {
    id: 12,
    text: "प्यार में हारना भी,\nकभी-कभी जीतना होता है।",
    category: "love",
    mood: "philosophical",
    emoji: "💫",
  },
  {
    id: 13,
    text: "तेरे बिना जीना सीख लिया,\nपर तेरे बिना जीना नहीं।",
    category: "love",
    mood: "sad-romantic",
    emoji: "🌹",
  },
  {
    id: 14,
    text: "दिल दिया है जान नहीं,\nफिर भी तुम पर मर मिटे हम।",
    category: "love",
    mood: "passionate",
    emoji: "❤️‍🔥",
  },
  {
    id: 15,
    text: "आँखों ने देखा, दिल ने माना,\nतू ही है मेरा सबसे पुराना।",
    category: "love",
    mood: "eternal",
    emoji: "💜",
  },

  // Sad
  {
    id: 16,
    text: "दर्द को छुपाना सीख लिया,\nमुस्कुराकर जीना सीख लिया।",
    category: "sad",
    mood: "deep",
    emoji: "🥀",
  },
  {
    id: 17,
    text: "जो गुज़र गया वो याद है,\nजो आएगा वो अनजान है।",
    category: "sad",
    mood: "nostalgic",
    emoji: "🌧️",
  },
  {
    id: 18,
    text: "टूटे हुए दिल की,\nकोई दवा नहीं होती।",
    category: "sad",
    mood: "heartbroken",
    emoji: "💔",
  },
  {
    id: 19,
    text: "अकेलापन भी अजीब होता है,\nभीड़ में भी महसूस होता है।",
    category: "sad",
    mood: "lonely",
    emoji: "🌑",
  },
  {
    id: 20,
    text: "खुश रहने की आदत डाल ली,\nरोने का वक्त नहीं अब।",
    category: "sad",
    mood: "moving-on",
    emoji: "🌤️",
  },
  {
    id: 21,
    text: "आँसू पोंछ के मुस्कुराना,\nबस यही जीने का बहाना।",
    category: "sad",
    mood: "resilient",
    emoji: "🌧️",
  },

  // Motivational
  {
    id: 22,
    text: "हर रात के बाद सुबह है,\nहर गम के बाद खुशी है।",
    category: "motivational",
    mood: "hopeful",
    emoji: "🌅",
  },
  {
    id: 23,
    text: "मंज़िल मिलेगी भटकते रहो,\nसफर में ही ज़िंदगी है।",
    category: "motivational",
    mood: "inspiring",
    emoji: "⚡",
  },
  {
    id: 24,
    text: "टूटो मत, झुको मत,\nसंघर्ष ही असली जीत है।",
    category: "motivational",
    mood: "strong",
    emoji: "💪",
  },
  {
    id: 25,
    text: "खुद पर यकीन रखो,\nदुनिया खुद-ब-खुद मानेगी।",
    category: "motivational",
    mood: "confident",
    emoji: "🌟",
  },
  {
    id: 26,
    text: "राह मुश्किल हो तो क्या,\nहिम्मत वालों को मंज़िल मिलती है।",
    category: "motivational",
    mood: "determined",
    emoji: "🏆",
  },
  {
    id: 27,
    text: "सपने वो नहीं जो सोते में आते हैं,\nसपने वो हैं जो सोने नहीं देते।",
    category: "motivational",
    mood: "ambitious",
    emoji: "🚀",
  },

  // Funny
  {
    id: 28,
    text: "Bio पढ़ रहे हो मतलब,\nहम famous हो गए! 😂",
    category: "funny",
    mood: "humorous",
    emoji: "😂",
  },
  {
    id: 29,
    text: "पैसा नहीं है पर,\nStyle देखो तो लगे करोड़पति हैं।",
    category: "funny",
    mood: "witty",
    emoji: "💸",
  },
  {
    id: 30,
    text: "Single हूँ, Available नहीं,\nFangirl हूँ, Girlfriend नहीं।",
    category: "funny",
    mood: "sarcastic",
    emoji: "😏",
  },
  {
    id: 31,
    text: "Mood Swings नहीं हैं मुझे,\nमैं बस हर second अलग इंसान हूँ।",
    category: "funny",
    mood: "quirky",
    emoji: "🌀",
  },
  {
    id: 32,
    text: "कुछ बड़ा करना है ज़िंदगी में,\nAbhi सो जाता हूँ, कल से शुरू।",
    category: "funny",
    mood: "relatable",
    emoji: "😴",
  },

  // Dosti
  {
    id: 33,
    text: "यारों का यार हूँ मैं,\nदुश्मनों का काल हूँ मैं।",
    category: "dosti",
    mood: "loyal",
    emoji: "🤝",
  },
  {
    id: 34,
    text: "दोस्ती में वफ़ा चाहिए,\nबाकी सब बेमानी है।",
    category: "dosti",
    mood: "loyal",
    emoji: "💜",
  },
  {
    id: 35,
    text: "असली दोस्त वो है,\nजो बुरे वक्त में साथ हो।",
    category: "dosti",
    mood: "real",
    emoji: "🫂",
  },
  {
    id: 36,
    text: "दोस्ती की राह में,\nकभी मुड़कर नहीं देखा।",
    category: "dosti",
    mood: "committed",
    emoji: "🤜",
  },

  // Bewafa
  {
    id: 37,
    text: "तुमने धोखा दिया मुझे,\nमैंने सबक सीख लिया।",
    category: "bewafa",
    mood: "strong",
    emoji: "💔",
  },
  {
    id: 38,
    text: "बेवफाई तेरी याद दिलाती है,\nकि इंसान पहचानना ज़रूरी है।",
    category: "bewafa",
    mood: "lesson",
    emoji: "🥀",
  },
  {
    id: 39,
    text: "तू गया तो क्या गया,\nखुद को ढूंढ लिया मैंने।",
    category: "bewafa",
    mood: "empowered",
    emoji: "✨",
  },
  {
    id: 40,
    text: "बेवफाओं से सीखा,\nखुद से वफ़ा करना।",
    category: "bewafa",
    mood: "self-love",
    emoji: "💪",
  },

  // Zindagi
  {
    id: 41,
    text: "ज़िंदगी छोटी है,\nपर जीना बड़े दिल से है।",
    category: "zindagi",
    mood: "philosophical",
    emoji: "🌙",
  },
  {
    id: 42,
    text: "हर पल जी लो यारों,\nकल का कोई भरोसा नहीं।",
    category: "zindagi",
    mood: "yolo",
    emoji: "🌟",
  },
  {
    id: 43,
    text: "ज़िंदगी की किताब में,\nहर दिन एक नया सफ़ा है।",
    category: "zindagi",
    mood: "hopeful",
    emoji: "📖",
  },
  {
    id: 44,
    text: "जीओ ऐसे कि कल याद हो,\nमरो ऐसे कि ज़माना याद रखे।",
    category: "zindagi",
    mood: "legacy",
    emoji: "👑",
  },
  {
    id: 45,
    text: "ज़िंदगी में गम तो आएंगे,\nपर हम हँसकर जियेंगे।",
    category: "zindagi",
    mood: "resilient",
    emoji: "🌈",
  },

  // One-liners
  {
    id: 46,
    text: "मैं वो हूँ जो दिखता हूँ।",
    category: "attitude",
    mood: "one-liner",
    emoji: "💫",
  },
  {
    id: 47,
    text: "इश्क़ हुआ तो हुआ।",
    category: "love",
    mood: "one-liner",
    emoji: "❤️",
  },
  {
    id: 48,
    text: "दर्द है तो दिल है।",
    category: "sad",
    mood: "one-liner",
    emoji: "💔",
  },
  {
    id: 49,
    text: "हार नहीं मानूँगा।",
    category: "motivational",
    mood: "one-liner",
    emoji: "⚡",
  },
  {
    id: 50,
    text: "यारी जान से प्यारी।",
    category: "dosti",
    mood: "one-liner",
    emoji: "🤝",
  },
  {
    id: 51,
    text: "ज़िंदगी चलती रहेगी।",
    category: "zindagi",
    mood: "one-liner",
    emoji: "🌙",
  },
  {
    id: 52,
    text: "सच्चाई सबसे बड़ी ताकत है।",
    category: "motivational",
    mood: "one-liner",
    emoji: "🌟",
  },
  {
    id: 53,
    text: "खुद से मोहब्बत करो।",
    category: "love",
    mood: "self-love",
    emoji: "💜",
  },
  {
    id: 54,
    text: "अपना वक्त आएगा।",
    category: "motivational",
    mood: "patient",
    emoji: "⏳",
  },
  {
    id: 55,
    text: "रुको नहीं, चलते रहो।",
    category: "motivational",
    mood: "one-liner",
    emoji: "🚶",
  },
];

export const pageSEO = {
  title: "Instagram Bio Shayari in Hindi [500+ 2-Line 2026]",
  description:
    "Copy 500+ best Instagram bio shayari in Hindi. 2-line attitude, love, sad & motivational Hindi shayari ready to copy in 1 click.",
  url: "https://www.biosstyle.com/bios/instagram-bio-shayari-hindi",
};

export const faqs = [
  {
    q: "Instagram bio shayari hindi कैसे copy और paste करें?",
    a: "हमारी collection में से किसी भी instagram bio shayari hindi के सामने दिए गए 'Copy' button पर click करें, फिर Instagram app खोलकर Edit Profile > Bio section में paste कर दें।",
  },
  {
    q: "Instagram bio shayari और Hindi quotes में क्या अंतर है?",
    a: "Shayari (शायरी) एक पारंपरिक काव्यात्मक 2-लाइन शेर होता है जिसमें तुकबंदी और गहरा भाव होता है, जबकि Quotes सीधे विचार या प्रेरक वाक्य होते हैं।",
  },
  {
    q: "Instagram bio shayari in hindi के लिए best categories कौन सी हैं?",
    a: "Attitude, Love, Dosti, और Zindagi shayari सबसे ज़्यादा पसंद की जाती हैं। ये 2-line शेर प्रोफाइल को एक गहरा और अट्रैक्टिव लुक देते हैं।",
  },
  {
    q: "Motivation bio shayari for instagram in hindi कहाँ मिलेगा?",
    a: "हमारे 'Motivation' section में 30+ best motivational shayari लाइन्स मौजूद हैं जो आपके प्रोफाइल में हार्डवर्क, फोकस और जीत का जज़्बा दिखाती हैं।",
  },
  {
    q: "क्या Instagram bio shayari lines 150 characters की limit में fit होती हैं?",
    a: "हाँ! हमारी सभी instagram bio shayari 2-line फॉर्मेट में तैयार की गई हैं जो Instagram के 150-character limit में बिल्कुल सही फिट बैठती हैं।",
  },
  {
    q: "क्या ये सभी Hindi shayari bios copy करने के लिए free हैं?",
    a: "हाँ, हमारी पूरी instagram bio shayari hindi collection 100% free है। किसी भी login या signup की ज़रूरत नहीं है।",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Bio Shayari Hindi (2026) – 400+ Best 2-Line Shayaris",
  description:
    "400+ best instagram bio shayari hindi. Copy royal attitude, romantic, and emotional 2 line shayari for instagram bio in hindi with 1 click.",
  keywords: [
    "instagram bio shayari hindi",
    "instagram bio shayari",
    "2 line shayari for instagram bio in hindi",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-shayari-hindi",
  lastModified: "2026-10-27",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  love: "purple",
  sad: "cyan",
  motivational: "mixed",
  funny: "amber",
  dosti: "emerald",
  bewafa: "purple",
  zindagi: "cyan",
};

const categories: ContentCategory[] = shayariCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: instagramBioShayari
      .filter((s) => s.category === cat.id)
      .map((item) => ({
        id: `shayari-${item.id}`,
        text: item.text,
        category: item.category,
        vibe: item.mood,
        language: "Hindi",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "400+ Ready-to-Copy Shayari Bios · Updated 2026",
    titlePrimary: "Instagram Bio Shayari Hindi",
    titleSecondary: "400+ Best 2-Line Rhymes (2026)",
    subheading:
      "Express your soul through heartfelt instagram bio shayari. Beautiful 2-line couplets in Hindi and Hinglish crafted for genuine profile distinction.",
    stats: [
      { value: "400+", label: "Shayari Lines" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  siloTeaser: {
    badge: "Hindi Bio Silo",
    title: "Looking for Philosophical Quotes or Sad Lines?",
    description: "Explore our non-rhyming life suvichar and emotional broken-heart collections.",
    items: [
      {
        title: "Quotes in Hindi for Instagram Bio",
        href: "/bios/quotes-in-hindi-for-instagram-bio",
        emoji: "✨",
        badge: "Life Suvichar",
        description: "450+ inspirational life thoughts, motivation, and positive karma quotes.",
        ctaText: "View Hindi Quotes →",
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
      icon: "📜",
      title: "Choose 2-Line Poetic Shayari for Bio",
      text: "Two-line rhyming shayari verses fit cleanly into Instagram's 150-character bio limit and give your profile a literary, emotional touch.",
    },
    {
      icon: "🔥",
      title: "Add Attitude & Motivation Shayari",
      text: "Use royal attitude shayari to project unapologetic confidence and king/queen vibes to your profile visitors.",
    },
    {
      icon: "✨",
      title: "Shayari vs Plain Quotes",
      text: "Shayari offers rhythmic poetic beauty. If you prefer direct thoughts or motivational lines without rhyme, explore our Hindi Bio Quotes.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/quotes-in-hindi-for-instagram-bio",
      title: "Hindi Quotes for Bio",
      emoji: "✨",
      description: "Inspirational thoughts and motivational Hindi quotes.",
    },
    {
      href: "/bios/sad-bio-instagram-in-hindi",
      title: "Sad Bio in Hindi",
      emoji: "🥀",
      description: "Heartbroken and emotional Hindi bios.",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Boys Attitude Bio",
      emoji: "👑",
      description: "Savage and royal bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-girls-attitude",
      title: "Girls Attitude Bio",
      emoji: "👸",
      description: "Queen energy and swag attitude bios for girls.",
    },
  ],
  seoIntro: {
    title: "Why Instagram Bio Shayari Hindi Defines Your Profile",
    paragraphs: [
      "Hindi poetry possesses a depth that standard English bios cannot match. Setting an authentic instagram bio shayari hindi gives your profile emotional resonance, cultural pride, and poetic elegance.",
      "Explore over 400 curated couplets, including royal attitude sher and touching 2 line shayari for instagram bio in hindi ready for direct copy-paste.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageMetadata.title,
  description: pageMetadata.description,
  url: pageMetadata.canonical,
  inLanguage: "hi",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Instagram Bio Shayari in Hindi",
    numberOfItems: instagramBioShayari.length,
    itemListElement: instagramBioShayari.map((item, i) => ({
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
