export interface Caption {
  id: number;
  text: string;
  category: string;
  length: "short" | "medium" | "long";
  emoji: string;
  tags: string[];
}

export interface CaptionCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const hindiCategories: CaptionCategory[] = [
  { id: "all", label: "सभी", emoji: "✨", description: "All Hindi captions" },
  { id: "attitude", label: "Attitude", emoji: "🔥", description: "Attitude self love in Hindi" },
  { id: "motivational", label: "Motivational", emoji: "⚡", description: "Motivational in Hindi" },
  { id: "short", label: "Short", emoji: "💫", description: "Short Hindi self love captions" },
  { id: "deep", label: "Deep", emoji: "🌊", description: "Deep Hindi captions" },
  { id: "funny", label: "Funny", emoji: "😄", description: "Funny Hindi captions" },
  { id: "punjabi", label: "Punjabi", emoji: "🌾", description: "Punjabi self love captions" },
  { id: "healing", label: "Healing", emoji: "🌿", description: "Healing Hindi captions" },
];

export const hindiSelfLoveCaptions: Caption[] = [
  // ATTITUDE
  {
    id: 201,
    text: "खुद से मोहब्बत करना सीखो,\nबाकी सब खुद हो जाएगा।",
    category: "attitude",
    length: "short",
    emoji: "🔥",
    tags: ["self love captions in hindi for instagram", "attitude", "hindi"],
  },
  {
    id: 202,
    text: "मैं अपनी favourite हूँ,\nतुम्हारी opinion optional है।",
    category: "attitude",
    length: "short",
    emoji: "💅",
    tags: ["self love captions in hindi", "attitude", "hindi"],
  },
  {
    id: 203,
    text: "अपने आप में खो जाओ,\nवो लम्हे सबसे खूबसूरत होते हैं।",
    category: "attitude",
    length: "short",
    emoji: "✨",
    tags: ["hindi self love caption", "self love captions in hindi for instagram", "deep"],
  },
  {
    id: 204,
    text: "दूसरों की नज़र में अच्छा लगने से बेहतर है,\nखुद की नज़र में सुंदर होना।",
    category: "attitude",
    length: "medium",
    emoji: "👁️",
    tags: ["hindi", "self love", "attitude caption in hindi"],
  },
  {
    id: 205,
    text: "मेरी कीमत वो तय करेंगे जो\nखुद की कीमत जानते हैं।",
    category: "attitude",
    length: "medium",
    emoji: "💎",
    tags: ["hindi", "worth", "self love captions in hindi for instagram"],
  },
  {
    id: 206,
    text: "खुद को प्यार करना कोई luxury नहीं,\nये survival है।",
    category: "attitude",
    length: "medium",
    emoji: "🌿",
    tags: ["hindi", "survival", "self love hindi caption"],
  },

  // MOTIVATIONAL
  {
    id: 207,
    text: "अपनी journey celebrate करो,\nमंज़िल तो आएगी ही।",
    category: "motivational",
    length: "short",
    emoji: "⚡",
    tags: ["motivational", "hindi", "self love captions in hindi for instagram"],
  },
  {
    id: 208,
    text: "रोज़ थोड़ा बेहतर बनो,\nखुद के लिए, सिर्फ खुद के लिए।",
    category: "motivational",
    length: "short",
    emoji: "🌱",
    tags: ["motivational", "hindi", "self love hindi"],
  },
  {
    id: 209,
    text: "तूफ़ान से लड़ी हूँ मैं,\nतो खुद से प्यार करना तो आता ही है।",
    category: "motivational",
    length: "medium",
    emoji: "⛈️",
    tags: ["motivational", "hindi", "self love captions in hindi"],
  },
  {
    id: 210,
    text: "खुद पर invest करना सबसे बड़ी हिम्मत है।",
    category: "motivational",
    length: "short",
    emoji: "📈",
    tags: ["motivational", "hindi short", "self love caption hindi"],
  },
  {
    id: 211,
    text: "जो खुद से प्यार करता है,\nवो दुनिया से नहीं डरता।",
    category: "motivational",
    length: "short",
    emoji: "🦁",
    tags: ["motivational", "hindi", "self love captions in hindi for instagram"],
  },

  // SHORT HINDI
  {
    id: 212,
    text: "मैं काफी हूँ।",
    category: "short",
    length: "short",
    emoji: "✨",
    tags: ["short self love captions in hindi", "enough", "hindi"],
  },
  {
    id: 213,
    text: "अपना खयाल रखो।",
    category: "short",
    length: "short",
    emoji: "🌿",
    tags: ["short", "hindi", "self love caption"],
  },
  {
    id: 214,
    text: "खुद से दोस्ती करो।",
    category: "short",
    length: "short",
    emoji: "🤝",
    tags: ["short hindi self love", "friendship with self", "hindi"],
  },
  {
    id: 215,
    text: "मेरा वक्त, मेरे नियम।",
    category: "short",
    length: "short",
    emoji: "⏰",
    tags: ["short", "hindi", "self love captions in hindi for instagram"],
  },
  {
    id: 216,
    text: "खुद पर गर्व है।",
    category: "short",
    length: "short",
    emoji: "🏆",
    tags: ["short hindi", "proud", "self love hindi caption"],
  },
  {
    id: 217,
    text: "अपनी रोशनी खुद हूँ।",
    category: "short",
    length: "short",
    emoji: "☀️",
    tags: ["short", "hindi", "light"],
  },

  // DEEP
  {
    id: 218,
    text: "ज़ख्मों को छुपाना बंद करो,\nवो निशान तुम्हारी ताकत की कहानी हैं।",
    category: "deep",
    length: "medium",
    emoji: "🌊",
    tags: ["deep", "hindi", "self love captions in hindi for instagram"],
  },
  {
    id: 219,
    text: "खुद से मिलना सबसे बड़ी यात्रा है।",
    category: "deep",
    length: "short",
    emoji: "🔮",
    tags: ["deep", "hindi", "journey"],
  },
  {
    id: 220,
    text: "जब खुद को माफ करना सीख लो,\nतब असली healing शुरू होती है।",
    category: "deep",
    length: "medium",
    emoji: "🕊️",
    tags: ["deep", "healing", "self love hindi captions"],
  },
  {
    id: 221,
    text: "मेरी कमियाँ भी मेरी हैं,\nउन्हें भी उतना ही प्यार मिलेगा।",
    category: "deep",
    length: "medium",
    emoji: "💜",
    tags: ["deep", "acceptance", "hindi self love caption instagram"],
  },
  {
    id: 222,
    text: "रोना भी self love है,\nजब दिल को उसकी ज़रूरत हो।",
    category: "deep",
    length: "medium",
    emoji: "🌧️",
    tags: ["deep", "hindi", "self love captions in hindi"],
  },

  // FUNNY
  {
    id: 223,
    text: "खुद से प्यार है, इसीलिए mirror तोड़ नहीं दिया। 😂",
    category: "funny",
    length: "medium",
    emoji: "😂",
    tags: ["funny", "hindi", "self love captions in hindi for instagram"],
  },
  {
    id: 224,
    text: "Diet पर हूँ — घी और प्यार की diet। 🧈",
    category: "funny",
    length: "short",
    emoji: "🧈",
    tags: ["funny", "hindi", "relatable"],
  },
  {
    id: 225,
    text: "खुद को इतना seriously लेती हूँ कि\ndrama queens को jealousy हो जाए।",
    category: "funny",
    length: "medium",
    emoji: "😄",
    tags: ["funny", "hindi", "drama queen"],
  },
  {
    id: 226,
    text: "मैं expensive taste हूँ,\nसस्ते लोगों को afford नहीं होती।",
    category: "funny",
    length: "medium",
    emoji: "💸",
    tags: ["funny", "savage", "hindi self love captions"],
  },

  // HEALING
  {
    id: 227,
    text: "टूटकर जुड़ना सीखा,\nइसीलिए मज़बूत हूँ।",
    category: "healing",
    length: "short",
    emoji: "🌿",
    tags: ["healing", "hindi", "self love captions in hindi for instagram"],
  },
  {
    id: 228,
    text: "Healing ugly है,\nपर growth beautiful है।",
    category: "healing",
    length: "short",
    emoji: "🦋",
    tags: ["healing", "hindi", "growth"],
  },
  {
    id: 229,
    text: "अपने आप को वो दो\nजो तुमने दूसरों को दिया — attention, care, love।",
    category: "healing",
    length: "medium",
    emoji: "💜",
    tags: ["healing", "hindi", "self love hindi caption instagram"],
  },
  {
    id: 230,
    text: "खुद के साथ gentle रहो,\nतुम अभी भी grow कर रहे हो।",
    category: "healing",
    length: "medium",
    emoji: "🌱",
    tags: ["healing", "gentle", "hindi self love caption"],
  },

  // PUNJABI
  {
    id: 231,
    text: "ਆਪਣੇ ਆਪ ਨਾਲ ਪਿਆਰ ਕਰੋ,\nਬਾਕੀ ਸਭ ਆਪੇ ਹੋ ਜਾਊ।",
    category: "punjabi",
    length: "medium",
    emoji: "🌾",
    tags: ["panjabi self love captions for instagram", "punjabi", "self love"],
  },
  {
    id: 232,
    text: "ਮੈਂ ਆਪਣੀ ਫ਼ੇਵਰੇਟ ਹਾਂ। ✨",
    category: "punjabi",
    length: "short",
    emoji: "✨",
    tags: ["panjabi self love captions for instagram", "punjabi short", "favourite"],
  },
  {
    id: 233,
    text: "ਆਪਣੇ ਆਪ 'ਤੇ ਯਕੀਨ ਰੱਖੋ,\nਦੁਨੀਆ ਆਪੇ ਮੰਨੂ ਜਾਊ।",
    category: "punjabi",
    length: "medium",
    emoji: "⚡",
    tags: ["panjabi self love captions for instagram", "punjabi motivational", "believe"],
  },
  {
    id: 234,
    text: "ਜਿਹੜੀ ਕੁੜੀ ਆਪਣੇ ਆਪ ਨੂੰ ਪਿਆਰ ਕਰਦੀ ਐ,\nਉਹਨੂੰ ਕਿਸੇ ਦੀ ਲੋੜ ਨਹੀਂ।",
    category: "punjabi",
    length: "medium",
    emoji: "👑",
    tags: ["panjabi self love captions for instagram", "punjabi girl", "independent"],
  },
  {
    id: 235,
    text: "ਜ਼ਿੰਦਗੀ ਖੁਦ ਲਈ ਜੀਓ।",
    category: "punjabi",
    length: "short",
    emoji: "🌟",
    tags: ["panjabi self love captions for instagram", "punjabi short", "life"],
  },
  {
    id: 236,
    text: "ਆਪਣੇ ਆਪ ਦਾ ਧਿਆਨ ਰੱਖੋ — ਤੁਸੀਂ ਕੀਮਤੀ ਹੋ।",
    category: "punjabi",
    length: "medium",
    emoji: "💎",
    tags: ["panjabi self love captions for instagram", "punjabi valuable", "self care"],
  },
];

export const hindiFAQs = [
  {
    q: "Instagram के लिए self love captions in Hindi कौन से हैं?",
    a: "Hindi में best self love captions: 'खुद से मोहब्बत करना सीखो', 'मैं काफी हूँ', 'खुद पर गर्व है' — ये short और powerful captions Instagram bio और photos दोनों के लिए perfect हैं।",
  },
  {
    q: "Punjabi में self love captions for Instagram कहाँ मिलेंगे?",
    a: "इसी page पर Punjabi section में 6+ Punjabi (Panjabi) self love captions मिलेंगे जैसे 'ਆਪਣੇ ਆਪ ਨਾਲ ਪਿਆਰ ਕਰੋ' और 'ਮੈਂ ਆਪਣੀ ਫ਼ੇਵਰੇਟ ਹਾਂ।'",
  },
  {
    q: "Hindi में short self love caption for Instagram क्या हो?",
    a: "Short Hindi self love captions: 'मैं काफी हूँ।', 'खुद पर गर्व है।', 'मेरा वक्त, मेरे नियम।' — 5 शब्दों में powerful captions।",
  },
];

export const internalLinks = [
  {
    href: "/bios/instagram-bio-for-girls",
    label: "Instagram Bio for Girls",
    emoji: "🌸",
    desc: "Cute, bold & stylish bios for girls",
  },
  {
    href: "/bios/instagram-bio-for-boys",
    label: "Instagram Bio for Boys",
    emoji: "💪",
    desc: "King & hustle bios for boys",
  },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    label: "Attitude Bio for Boys",
    emoji: "🔥",
    desc: "Savage attitude bios",
  },
  {
    href: "/captions/self-love-captions-for-instagram",
    label: "Self-Love Captions (English)",
    emoji: "✨",
    desc: "Universal self-love and growth captions",
  },
  {
    href: "/captions/self-love-captions-for-instagram-for-girl",
    label: "Self-Love Captions for Girls",
    emoji: "👸",
    desc: "Empowering queen & glow-up captions",
  },
  {
    href: "/bios/instagram-bio-for-girls-attitude",
    label: "Attitude Bio for Girls",
    emoji: "👑",
    desc: "Queen-level attitude bios",
  },
  {
    href: "/bios/instagram-bio-shayari-hindi",
    label: "Instagram Bio Shayari Hindi",
    emoji: "✍️",
    desc: "Beautiful Hindi shayari for bio",
  },
  {
    href: "/bios/nepali-bio-for-instagram",
    label: "Nepali Bio for Instagram",
    emoji: "🏔️",
    desc: "Best Nepali Instagram bios",
  },
  {
    href: "/bios/instagram-stylish-bio",
    label: "Instagram Stylish Bio",
    emoji: "💎",
    desc: "Stylish & aesthetic bios",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "100+ Self Love Captions in Hindi for Instagram (हिंदी)",
  description:
    "Best self love captions in Hindi & Punjabi for Instagram — attitude, motivational, deep & healing quotes ready to copy in 1 click.",
  keywords: [
    "self love captions in hindi for instagram",
    "panjabi self love captions for instagram",
    "self love caption hindi",
    "hindi self love captions for instagram",
    "hindi caption for self love",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-in-hindi-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  motivational: "cyan",
  short: "purple",
  deep: "cyan",
  funny: "amber",
  punjabi: "amber",
  healing: "emerald",
};

const categories: ContentCategory[] = hindiCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: hindiSelfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `hindi-selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
        language: item.category === "punjabi" ? "Punjabi" : "Hindi",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Hindi & Punjabi Captions · Updated 2026",
    titlePrimary: "Self Love Captions",
    titleSecondary: "in Hindi (खुद से प्यार)",
    subheading:
      "Express deep self-respect, confidence, healing, and Punjabi swag with 100+ soulful Hindi self love captions.",
    stats: [
      { value: "100+", label: "Hindi Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Express Authentic Emotion",
      text: "Hindi and Punjabi self love captions connect with cultural depth and emotional truth.",
    },
    {
      icon: "🔥",
      title: "Bold Desi Attitude",
      text: "Lines like 'मैं अपनी favourite हूँ' bring instant charm and humor to your Instagram selfies.",
    },
    {
      icon: "🌿",
      title: "Healing & Self Care",
      text: "Soulful Devanagari lines encourage mindfulness, peace of mind, and inner growth.",
    },
  ],
  faqs: hindiFAQs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: internalLinks.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
    description: r.desc,
  })),
  seoIntro: {
    title: "Best Hindi & Punjabi Self Love Captions for Instagram",
    paragraphs: [
      "जब आप खुद से प्यार करते हैं, तो दुनिया की राय बेअसर हो जाती है। हमारी हिंदी और पंजाबी सेल्फ़ लव कैप्शन्स आपकी असली पहचान को शब्दों में पिरोती हैं।",
      "100+ Hindi self love captions covering Attitude, Motivational, Short, Deep, Healing, and Punjabi categories. Copy with one tap.",
    ],
  },
  contentType: "caption",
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
    name: "Self Love Captions in Hindi for Instagram",
    numberOfItems: hindiSelfLoveCaptions.length,
    itemListElement: hindiSelfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: hindiFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
