// ─────────────────────────────────────────────────────────────────────────────
// Data: Swag Attitude Bio for Instagram for Girl
// Page: /bios/swag-attitude-bio-for-instagram-for-girl
// Primary keyword: swag attitude bio for instagram for girl (40500V / 35KD)
// ─────────────────────────────────────────────────────────────────────────────

export interface GirlAttitudeBio {
  id: number;
  text: string;
  translation?: string; // for Hindi/Hinglish bios
  language: "English" | "Hindi" | "Hinglish";
  category: GirlCategory;
  vibe: Vibe;
  tags: string[];
}

export type GirlCategory =
  | "Queen Attitude"
  | "Self Love"
  | "Boss Girl"
  | "Savage"
  | "Classy"
  | "Baddie"
  | "Independent"
  | "Slay";

export type Vibe = "bold" | "fierce" | "classy" | "funny" | "motivational" | "savage";

// ── Categories config ─────────────────────────────────────────────────────────

export const GIRL_CATEGORIES: {
  key: GirlCategory | "All";
  label: string;
  emoji: string;
  accent: string;
}[] = [
  { key: "All", label: "All Vibes", emoji: "✨", accent: "#f472b6" },
  { key: "Queen Attitude", label: "Queen Attitude", emoji: "👑", accent: "#f59e0b" },
  { key: "Self Love", label: "Self Love", emoji: "💗", accent: "#ec4899" },
  { key: "Boss Girl", label: "Boss Girl", emoji: "💼", accent: "#a78bfa" },
  { key: "Savage", label: "Savage", emoji: "🔥", accent: "#f97316" },
  { key: "Classy", label: "Classy", emoji: "🥂", accent: "#e2c97e" },
  { key: "Baddie", label: "Baddie", emoji: "😈", accent: "#f43f5e" },
  { key: "Independent", label: "Independent", emoji: "⚡", accent: "#06b6d4" },
  { key: "Slay", label: "Slay", emoji: "💅", accent: "#d946ef" },
];

// ── Bios data ─────────────────────────────────────────────────────────────────

export const GIRL_ATTITUDE_BIOS: GirlAttitudeBio[] = [
  // ── Queen Attitude ────────────────────────────────────────────────────────

  {
    id: 1,
    text: "Not your queen? Then bow down anyway. 👑",
    language: "English",
    category: "Queen Attitude",
    vibe: "bold",
    tags: ["queen", "attitude", "crown"],
  },
  {
    id: 2,
    text: "Crown doesn't slip. Neither does my attitude. 💅",
    language: "English",
    category: "Queen Attitude",
    vibe: "fierce",
    tags: ["crown", "queen", "attitude"],
  },
  {
    id: 3,
    text: "रानी हूँ — किसी की permission नहीं चाहिए।",
    translation: "I am a queen — I don't need anyone's permission.",
    language: "Hindi",
    category: "Queen Attitude",
    vibe: "bold",
    tags: ["queen", "hindi", "attitude"],
  },
  {
    id: 4,
    text: "Queens don't compete. We reign. 👑✨",
    language: "English",
    category: "Queen Attitude",
    vibe: "classy",
    tags: ["queen", "reign", "compete"],
  },
  {
    id: 5,
    text: "Main apni favourite hoon. 💕 Queen energy only.",
    translation: "I am my own favourite. Queen energy only.",
    language: "Hinglish",
    category: "Queen Attitude",
    vibe: "fierce",
    tags: ["queen", "hinglish", "favourite"],
  },
  {
    id: 6,
    text: "Built like a queen. Sharp like a sword. 🗡️",
    language: "English",
    category: "Queen Attitude",
    vibe: "bold",
    tags: ["queen", "sharp", "built"],
  },

  // ── Self Love ─────────────────────────────────────────────────────────────

  {
    id: 7,
    text: "Self-love isn't selfish. It's survival. 💗",
    language: "English",
    category: "Self Love",
    vibe: "motivational",
    tags: ["self-love", "survival", "love"],
  },
  {
    id: 8,
    text: "खुद से प्यार करो — दुनिया की परवाह छोड़ो।",
    translation: "Love yourself — stop worrying about the world.",
    language: "Hindi",
    category: "Self Love",
    vibe: "bold",
    tags: ["self-love", "hindi", "dunya"],
  },
  {
    id: 9,
    text: "I am my own muse, my own magic. ✨",
    language: "English",
    category: "Self Love",
    vibe: "classy",
    tags: ["self-love", "muse", "magic"],
  },
  {
    id: 10,
    text: "Healing, glowing, growing. 🌸",
    language: "English",
    category: "Self Love",
    vibe: "motivational",
    tags: ["self-love", "healing", "glow"],
  },
  {
    id: 11,
    text: "Jo hoon woh kaafi hoon. Aur thoda aur hoti jaa rahi hoon. 💕",
    translation: "What I am is enough. And I'm becoming even more.",
    language: "Hinglish",
    category: "Self Love",
    vibe: "motivational",
    tags: ["self-love", "hinglish", "enough"],
  },
  {
    id: 12,
    text: "Unapologetically, irrevocably, magnificently me. 🌟",
    language: "English",
    category: "Self Love",
    vibe: "fierce",
    tags: ["self-love", "unapologetic", "me"],
  },
  {
    id: 13,
    text: "I fell in love with taking care of myself. 💆‍♀️✨",
    language: "English",
    category: "Self Love",
    vibe: "classy",
    tags: ["self-love", "care", "fell"],
  },

  // ── Boss Girl ─────────────────────────────────────────────────────────────

  {
    id: 14,
    text: "CEO of my own life. No co-founders needed. 💼",
    language: "English",
    category: "Boss Girl",
    vibe: "bold",
    tags: ["boss", "ceo", "independent"],
  },
  {
    id: 15,
    text: "Apna khud ka boss hoon. Orders nahi leti. ⚡",
    translation: "I am my own boss. I don't take orders.",
    language: "Hinglish",
    category: "Boss Girl",
    vibe: "fierce",
    tags: ["boss", "hinglish", "orders"],
  },
  {
    id: 16,
    text: "She built her empire in heels and silence. 👠",
    language: "English",
    category: "Boss Girl",
    vibe: "classy",
    tags: ["boss", "empire", "heels"],
  },
  {
    id: 17,
    text: "Making moves, breaking rules, taking names. 💼🔥",
    language: "English",
    category: "Boss Girl",
    vibe: "bold",
    tags: ["boss", "moves", "rules"],
  },
  {
    id: 18,
    text: "महिला हूँ पर कमज़ोर नहीं — मेरी मेहनत मेरी पहचान है।",
    translation: "I'm a woman but not weak — my hard work is my identity.",
    language: "Hindi",
    category: "Boss Girl",
    vibe: "motivational",
    tags: ["boss", "hindi", "mehnat"],
  },
  {
    id: 19,
    text: "Hustle, heels & a whole lot of attitude. 💅",
    language: "English",
    category: "Boss Girl",
    vibe: "fierce",
    tags: ["boss", "hustle", "heels"],
  },
  {
    id: 20,
    text: "Behind every successful girl is herself. 💪✨",
    language: "English",
    category: "Boss Girl",
    vibe: "motivational",
    tags: ["boss", "success", "herself"],
  },

  // ── Savage ────────────────────────────────────────────────────────────────

  {
    id: 21,
    text: "Too glam to give a damn. 💁‍♀️🔥",
    language: "English",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "glam", "attitude"],
  },
  {
    id: 22,
    text: "Jalne waale jala karo — hum toh roz naya shine karte hain. 😎",
    translation: "Let the jealous ones burn — I shine brighter every day.",
    language: "Hinglish",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "hinglish", "shine"],
  },
  {
    id: 23,
    text: "My vibe is too expensive for your drama. 💸",
    language: "English",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "vibe", "drama"],
  },
  {
    id: 24,
    text: "Sweet as sugar, cold as ice. Hurt me once? Think twice. 🧊🔥",
    language: "English",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "cold", "hurt"],
  },
  {
    id: 25,
    text: "मुझे ignore करने की कोशिश मत करना — मैं याद रहती हूँ। 😏",
    translation: "Don't try to ignore me — I tend to be remembered.",
    language: "Hindi",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "hindi", "ignore"],
  },
  {
    id: 26,
    text: "I don't chase. I attract. What's mine will find me. ✨",
    language: "English",
    category: "Savage",
    vibe: "fierce",
    tags: ["savage", "attract", "chase"],
  },
  {
    id: 27,
    text: "Catch flights, not feelings. 🛫💅",
    language: "English",
    category: "Savage",
    vibe: "savage",
    tags: ["savage", "flights", "feelings"],
  },

  // ── Classy ────────────────────────────────────────────────────────────────

  {
    id: 28,
    text: "Elegance is the only beauty that never fades. 🥂",
    language: "English",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "elegance", "beauty"],
  },
  {
    id: 29,
    text: "Sophisticated mind. Rebellious spirit. Dangerous combination. 💋",
    language: "English",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "sophisticated", "rebel"],
  },
  {
    id: 30,
    text: "Classy is the new sexy. And I wear it well. 👄✨",
    language: "English",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "sexy", "style"],
  },
  {
    id: 31,
    text: "शरीफ़ दिखती हूँ — पर खामोशी में भी attitude है। 🌹",
    translation: "I look gentle — but even my silence has attitude.",
    language: "Hindi",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "hindi", "khamoshi"],
  },
  {
    id: 32,
    text: "Less drama. More luxury. 🥂💎",
    language: "English",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "luxury", "drama"],
  },
  {
    id: 33,
    text: "Pearls, poise, and a pinch of chaos. 💎",
    language: "English",
    category: "Classy",
    vibe: "classy",
    tags: ["classy", "pearls", "chaos"],
  },

  // ── Baddie ────────────────────────────────────────────────────────────────

  {
    id: 34,
    text: "Baddie by nature. Soft by choice. 😈💗",
    language: "English",
    category: "Baddie",
    vibe: "fierce",
    tags: ["baddie", "soft", "nature"],
  },
  {
    id: 35,
    text: "Main baddie nahi — main original hoon. 💅🔥",
    translation: "I'm not a baddie — I'm an original.",
    language: "Hinglish",
    category: "Baddie",
    vibe: "savage",
    tags: ["baddie", "hinglish", "original"],
  },
  {
    id: 36,
    text: "Villain era loading... ✨😈",
    language: "English",
    category: "Baddie",
    vibe: "bold",
    tags: ["baddie", "villain", "era"],
  },
  {
    id: 37,
    text: "She's not mean — she just has standards. 🖤",
    language: "English",
    category: "Baddie",
    vibe: "savage",
    tags: ["baddie", "standards", "mean"],
  },
  {
    id: 38,
    text: "Pretty face. Wild soul. Don't test either. 💋🔥",
    language: "English",
    category: "Baddie",
    vibe: "fierce",
    tags: ["baddie", "wild", "pretty"],
  },
  {
    id: 39,
    text: "आँखें तेज़, नज़रें तेज़, attitude उससे भी तेज़। 😏",
    translation: "Sharp eyes, sharp gaze, sharper attitude.",
    language: "Hindi",
    category: "Baddie",
    vibe: "bold",
    tags: ["baddie", "hindi", "sharp"],
  },

  // ── Independent ───────────────────────────────────────────────────────────

  {
    id: 40,
    text: "Independent woman. Unpredictable wildflower. ⚡🌸",
    language: "English",
    category: "Independent",
    vibe: "motivational",
    tags: ["independent", "wildflower", "woman"],
  },
  {
    id: 41,
    text: "Apne paon par khadi hoon — kisi ke kandhe ki zaroorat nahi. ⚡",
    translation: "Standing on my own feet — don't need anyone's shoulder.",
    language: "Hinglish",
    category: "Independent",
    vibe: "bold",
    tags: ["independent", "hinglish", "khud"],
  },
  {
    id: 42,
    text: "She needed a hero, so she became one. ⚡",
    language: "English",
    category: "Independent",
    vibe: "motivational",
    tags: ["independent", "hero", "became"],
  },
  {
    id: 43,
    text: "Akeli hoon, tanha nahi. Fark samajh lo. 🌙",
    translation: "I'm alone, not lonely. Know the difference.",
    language: "Hinglish",
    category: "Independent",
    vibe: "bold",
    tags: ["independent", "hinglish", "alone"],
  },
  {
    id: 44,
    text: "My independence is not a phase — it's my personality. 💪",
    language: "English",
    category: "Independent",
    vibe: "fierce",
    tags: ["independent", "phase", "personality"],
  },

  // ── Slay ──────────────────────────────────────────────────────────────────

  {
    id: 45,
    text: "Slaying since birth. Glow-up never stops. 💅✨",
    language: "English",
    category: "Slay",
    vibe: "fierce",
    tags: ["slay", "glow-up", "birth"],
  },
  {
    id: 46,
    text: "Roz slay karti hoon. Days off nahi hote. 💅🔥",
    translation: "I slay every day. No days off.",
    language: "Hinglish",
    category: "Slay",
    vibe: "savage",
    tags: ["slay", "hinglish", "roz"],
  },
  {
    id: 47,
    text: "I don't wake up flawless — I wake up and MAKE it flawless. ✨",
    language: "English",
    category: "Slay",
    vibe: "bold",
    tags: ["slay", "flawless", "wake-up"],
  },
  {
    id: 48,
    text: "Slay mode: ON. Chill mode: also ON. Because balance. 💅😎",
    language: "English",
    category: "Slay",
    vibe: "funny",
    tags: ["slay", "balance", "chill"],
  },
  {
    id: 49,
    text: "खुद को इतना निखारो कि आईना भी शर्मा जाए। ✨",
    translation: "Polish yourself so much that even the mirror feels shy.",
    language: "Hindi",
    category: "Slay",
    vibe: "fierce",
    tags: ["slay", "hindi", "nikharo"],
  },
  {
    id: 50,
    text: "She slays in silence. The loudest ones are never the strongest. 💎",
    language: "English",
    category: "Slay",
    vibe: "classy",
    tags: ["slay", "silence", "strong"],
  },
];

// ── Related internal pages ────────────────────────────────────────────────────

export const RELATED_PAGES = [
  { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "🌸" },
  { href: "/bios/instagram-bio-for-girls-attitude", label: "Girls Attitude Bio", emoji: "👑" },
  {
    href: "/bios/quotes-in-hindi-for-instagram-bio",
    label: "Quotes in Hindi for Instagram",
    emoji: "✨",
  },
  {
    href: "/bios/sad-bio-instagram-in-hindi",
    label: "Sad Bio for Instagram in Hindi",
    emoji: "🌧️",
  },
  { href: "/bios/instagram-bio-for-boys-attitude", label: "Boys Attitude Bio", emoji: "⚡" },
  { href: "/bios/instagram-bio-shayari-hindi", label: "Instagram Bio Shayari", emoji: "📜" },
  { href: "/bios/instagram-stylish-bio", label: "Stylish Instagram Bio", emoji: "💫" },
  { href: "/bios/nepali-bio-for-instagram", label: "Nepali Bio for Instagram", emoji: "🏔️" },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────

export const GIRL_ATTITUDE_FAQ = [
  {
    q: "What is the best swag attitude bio for instagram for girl?",
    a: "The best swag attitude bio for instagram for girl reflects authentic confidence and sovereign self-worth. Whether it's a queen attitude bio for instagram, a savage bio for instagram for girl, or a classy self-love quote, the right bio speaks volumes without over-explaining.",
  },
  {
    q: "How do I choose a queen attitude bio for instagram?",
    a: "A queen attitude bio for instagram should emphasize royal standards, self-sufficiency, and elegance. Quotes like 'Queens don't compete — we reign 👑' or 'Crown fixed, standards untouchable' command instant respect.",
  },
  {
    q: "What makes a savage bio for instagram for girl stand out?",
    a: "A savage bio for instagram for girl stands out by delivering razor-sharp boundaries with minimal words. Lines like 'My silence speaks louder than your rumors 🔥' or 'Too real for fake circles' leave an unforgettable impression.",
  },
  {
    q: "How do I add a swag attitude bio for instagram for girl to my profile?",
    a: "Copy any swag attitude bio for instagram for girl by clicking the Copy button. Open Instagram → Profile → Edit Profile → paste into the Bio field → tap Save. Your new queen attitude bio for instagram is instantly live!",
  },
  {
    q: "Are these savage bio for instagram for girl quotes copyright-free?",
    a: "Yes! Every swag attitude bio for instagram for girl and savage bio for instagram for girl in our collection is 100% free to copy and use.",
  },
];

// ── Tips ─────────────────────────────────────────────────────────────────────

export const GIRL_ATTITUDE_TIPS = [
  {
    icon: "👑",
    title: "Choose a Queen Attitude Bio for Instagram",
    text: "A queen attitude bio for instagram communicates elegance, sovereign boundaries, and royal poise that commands respect from every profile visitor.",
  },
  {
    icon: "🔥",
    title: "Express Fire with a Savage Bio for Instagram for Girl",
    text: "If you prefer unyielding confidence, a savage bio for instagram for girl delivers sharp one-liners that keep haters and fake energy at bay.",
  },
  {
    icon: "✨",
    title: "Keep Swag Attitude Bio for Instagram for Girl Concise",
    text: "Instagram limits bios to 150 characters. Every swag attitude bio for instagram for girl in our collection is formatted to fit cleanly on all screens.",
  },
  {
    icon: "🔄",
    title: "Update with Your Era",
    text: "Switch your swag attitude bio for instagram for girl between boss mode, queen vibes, and savage energy to match your personal evolution.",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Swag Attitude Bio for Instagram for Girl – 300+ Stylish Bios (2026)",
  description:
    "300+ swag attitude bio for instagram for girl. Get trendy baddie quotes, modern drip status, and instagram bio for girls stylish fonts ready to copy paste.",
  keywords: [
    "swag attitude bio for instagram for girl",
    "instagram bio for girls stylish",
    "stylish attitude bio for instagram for girl",
  ],
  canonical: "https://www.biosstyle.com/bios/swag-attitude-bio-for-instagram-for-girl",
  lastModified: "2026-10-27",
  parentPage: {
    name: "Instagram Bio for Girls",
    url: "https://www.biosstyle.com/bios/instagram-bio-for-girls",
  },
};

const categoryAccentMap: Record<string, AccentColor> = {
  "Queen Attitude": "amber",
  "Self Love": "pink",
  "Boss Girl": "purple",
  Savage: "pink",
  Classy: "amber",
  Baddie: "pink",
  Independent: "cyan",
  Slay: "purple",
};

const categories: ContentCategory[] = GIRL_CATEGORIES.filter((c) => c.key !== "All").map((cat) => ({
  id: cat.key.toLowerCase().replace(/\s+/g, "-"),
  title: cat.label,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.key] || "pink",
  items: GIRL_ATTITUDE_BIOS.filter((b) => b.category === cat.key).map((item) => ({
    id: `swag-girl-${item.id}`,
    text: item.text,
    translation: item.translation,
    category: item.category.toLowerCase(),
    vibe: item.vibe,
    tags: item.tags,
    language: item.language,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "300+ Ready-to-Copy Swag Bios · Updated 2026",
    titlePrimary: "Swag Attitude Bio",
    titleSecondary: "for Instagram Girl: 300+ Stylish Ideas",
    subheading:
      "Upgrade your profile drip with an authentic swag attitude bio for instagram for girl. Fresh, stylish fonts and trendy baddie captions for 2026.",
    stats: [
      { value: "300+", label: "Swag Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  siloTeaser: {
    badge: "Girls Bios Silo",
    title: "Explore More Girls Bio Collections",
    description: "Switch between cute aesthetic profiles and fierce royal queen energy.",
    items: [
      {
        title: "All Instagram Bios for Girls",
        href: "/bios/instagram-bio-for-girls",
        emoji: "🌸",
        badge: "Master Hub",
        description: "500+ cute, aesthetic, VIP, and simple bio ideas for girls.",
        ctaText: "← Back to Master Girls Bios",
      },
      {
        title: "Girls Attitude & Queen Bios",
        href: "/bios/instagram-bio-for-girls-attitude",
        emoji: "👑",
        badge: "Queen Energy",
        description: "Savage comebacks, unbothered attitude, and royal authority.",
        ctaText: "View Attitude Bios →",
      },
    ],
  },
  categories,
  tips: GIRL_ATTITUDE_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: GIRL_ATTITUDE_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Why a Swag Attitude Bio for Instagram for Girl Sets the Standard",
    paragraphs: [
      "Swag isn't just about what you wear—it is the confident energy you project across your social media. Finding an authentic swag attitude bio for instagram for girl gives your profile that effortless modern drip.",
      "Whether you need punchy street-style one-liners or an instagram bio for girls stylish font aesthetic, browse our curated collection below. Tap any bio to copy instantly.",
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
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Swag Attitude Bio for Instagram for Girl",
    numberOfItems: GIRL_ATTITUDE_BIOS.length,
    itemListElement: GIRL_ATTITUDE_BIOS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GIRL_ATTITUDE_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
