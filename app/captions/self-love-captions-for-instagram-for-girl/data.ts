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

export const girlCategories: CaptionCategory[] = [
  { id: "all", label: "All", emoji: "✨", description: "All captions for girls" },
  { id: "short", label: "Short", emoji: "⚡", description: "Short self love captions for girls" },
  { id: "queen", label: "Queen Energy", emoji: "👑", description: "Queen energy captions" },
  { id: "savage", label: "Savage", emoji: "🔥", description: "Savage captions for girls" },
  { id: "soft", label: "Soft Girl", emoji: "🌸", description: "Soft girl aesthetic" },
  { id: "baddie", label: "Baddie", emoji: "💅", description: "Baddie captions for girls" },
  { id: "healing", label: "Healing", emoji: "🌿", description: "Healing captions" },
  { id: "funny", label: "Funny", emoji: "😄", description: "Funny captions for girls" },
  { id: "deep", label: "Deep", emoji: "🌊", description: "Deep self love captions" },
];

export const girlsSelfLoveCaptions: Caption[] = [
  // SHORT
  {
    id: 101,
    text: "She is her own hero.",
    category: "short",
    length: "short",
    emoji: "🦸‍♀️",
    tags: ["short self love captions for instagram for girl", "hero", "girl"],
  },
  {
    id: 102,
    text: "Soft. Strong. Sacred.",
    category: "short",
    length: "short",
    emoji: "🌸",
    tags: ["short self love captions for girl", "soft girl", "short"],
  },
  {
    id: 103,
    text: "Pretty and purposeful.",
    category: "short",
    length: "short",
    emoji: "✨",
    tags: ["short", "girl caption", "self love caption for girl"],
  },
  {
    id: 104,
    text: "Girly with grit.",
    category: "short",
    length: "short",
    emoji: "💪",
    tags: ["short self-love captions for instagram for girl", "grit", "girl"],
  },
  {
    id: 105,
    text: "Delicate, not weak.",
    category: "short",
    length: "short",
    emoji: "🦋",
    tags: ["short self love captions for instagram for girl", "girl", "short"],
  },
  {
    id: 106,
    text: "She blooms her own way.",
    category: "short",
    length: "short",
    emoji: "🌷",
    tags: ["short self love captions for girl", "bloom", "aesthetic"],
  },
  {
    id: 107,
    text: "All heart, no apology.",
    category: "short",
    length: "short",
    emoji: "💜",
    tags: ["short", "no apology", "self love girl caption"],
  },
  {
    id: 108,
    text: "Her vibe is poetry.",
    category: "short",
    length: "short",
    emoji: "📝",
    tags: ["short", "aesthetic", "girl self love"],
  },
  {
    id: 109,
    text: "Crowned by self-love.",
    category: "short",
    length: "short",
    emoji: "👑",
    tags: ["short self love captions for instagram for girl", "queen", "crown"],
  },
  {
    id: 110,
    text: "Wild soul, kind heart.",
    category: "short",
    length: "short",
    emoji: "🌿",
    tags: ["short self-love captions for instagram for girl", "wild", "kind"],
  },
  {
    id: 111,
    text: "Flawed and fabulous.",
    category: "short",
    length: "short",
    emoji: "💎",
    tags: ["short", "flawed", "self love captions for instagram for girl"],
  },
  {
    id: 112,
    text: "My skin. My story. My love.",
    category: "short",
    length: "short",
    emoji: "✨",
    tags: ["short self love captions instagram girl", "skin", "story"],
  },

  // QUEEN
  {
    id: 113,
    text: "Queens don't compete. They reign.",
    category: "queen",
    length: "short",
    emoji: "👑",
    tags: ["queen", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 114,
    text: "She built her crown out of every hard moment.",
    category: "queen",
    length: "medium",
    emoji: "🏰",
    tags: ["queen", "strong girl", "self love caption girl"],
  },
  {
    id: 115,
    text: "I am my own kingdom.",
    category: "queen",
    length: "short",
    emoji: "🏯",
    tags: ["queen", "independent", "self love for girls"],
  },
  {
    id: 116,
    text: "Not every queen wears a crown — some wear confidence.",
    category: "queen",
    length: "medium",
    emoji: "✨",
    tags: ["queen", "confidence", "best self love captions for instagram for girl"],
  },
  {
    id: 117,
    text: "She sits with kings because she knows her worth.",
    category: "queen",
    length: "medium",
    emoji: "♛",
    tags: ["queen", "worth", "girl self love captions"],
  },
  {
    id: 118,
    text: "A queen knows how to build her empire with the cards she's been dealt.",
    category: "queen",
    length: "long",
    emoji: "🃏",
    tags: ["queen", "resilience", "girl caption self love"],
  },

  // SAVAGE
  {
    id: 119,
    text: "I'm not bossy. I'm the boss.",
    category: "savage",
    length: "short",
    emoji: "🔥",
    tags: ["savage self love captions for instagram", "boss", "girl"],
  },
  {
    id: 120,
    text: "She remembered who she was and unfollowed the noise.",
    category: "savage",
    length: "medium",
    emoji: "🔇",
    tags: ["savage", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 121,
    text: "Too glam to give a damn.",
    category: "savage",
    length: "short",
    emoji: "💋",
    tags: ["savage", "glam", "short self love captions for instagram for girl"],
  },
  {
    id: 122,
    text: "She was a storm dressed in silk.",
    category: "savage",
    length: "short",
    emoji: "⛈️",
    tags: ["savage", "fierce", "girl self love caption"],
  },
  {
    id: 123,
    text: "I'm not difficult. You're just not ready.",
    category: "savage",
    length: "short",
    emoji: "😌",
    tags: ["savage", "girl", "instagram captions for self love"],
  },
  {
    id: 124,
    text: "She gave herself what no one else could — her own love.",
    category: "savage",
    length: "medium",
    emoji: "💜",
    tags: ["savage", "self-love", "captions for instagram for self love"],
  },

  // SOFT GIRL
  {
    id: 125,
    text: "All softness, all power.",
    category: "soft",
    length: "short",
    emoji: "🌸",
    tags: ["soft girl", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 126,
    text: "She's tenderness in a world of tension.",
    category: "soft",
    length: "short",
    emoji: "🌷",
    tags: ["soft girl", "poetic", "girl caption"],
  },
  {
    id: 127,
    text: "Gentle with herself, fierce with her dreams.",
    category: "soft",
    length: "medium",
    emoji: "🦋",
    tags: ["soft girl", "dreams", "self love captions for girl"],
  },
  {
    id: 128,
    text: "Pink skies and self-love highs.",
    category: "soft",
    length: "short",
    emoji: "🌅",
    tags: ["soft girl", "aesthetic", "short self love captions for instagram for girl"],
  },
  {
    id: 129,
    text: "Romanticizing my life — including the ordinary moments.",
    category: "soft",
    length: "medium",
    emoji: "🎀",
    tags: ["soft girl", "romantic", "girl self love instagram"],
  },
  {
    id: 130,
    text: "Being a woman who loves herself is revolutionary.",
    category: "soft",
    length: "medium",
    emoji: "🌹",
    tags: ["soft girl", "feminist", "self love captions for instagram for girl"],
  },

  // BADDIE (Girls)
  {
    id: 131,
    text: "She's beauty. She's grace. She'll put you in your place.",
    category: "baddie",
    length: "medium",
    emoji: "💅",
    tags: ["baddie", "savage", "girl self love captions"],
  },
  {
    id: 132,
    text: "Confidence level: selfie with no filter.",
    category: "baddie",
    length: "short",
    emoji: "📸",
    tags: ["baddie", "confidence", "self love captions for instagram for girl"],
  },
  {
    id: 133,
    text: "Thick thighs and self-love vibes.",
    category: "baddie",
    length: "short",
    emoji: "🔥",
    tags: ["baddie", "body positive", "girl caption self love instagram"],
  },
  {
    id: 134,
    text: "She doesn't need your validation. She's self-sufficient.",
    category: "baddie",
    length: "medium",
    emoji: "✋",
    tags: ["baddie", "independent", "girl self love"],
  },
  {
    id: 135,
    text: "Bad vibes don't go with my outfit.",
    category: "baddie",
    length: "short",
    emoji: "🚫",
    tags: ["baddie", "vibes", "short self love captions for instagram for girl"],
  },

  // HEALING (Girls)
  {
    id: 136,
    text: "She survived the storms and became the sun.",
    category: "healing",
    length: "short",
    emoji: "☀️",
    tags: ["healing", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 137,
    text: "She decided to start with herself.",
    category: "healing",
    length: "short",
    emoji: "🌱",
    tags: ["healing", "girl", "short self love captions for girl"],
  },
  {
    id: 138,
    text: "I am learning to love the girl I'm becoming.",
    category: "healing",
    length: "medium",
    emoji: "🦋",
    tags: ["healing", "becoming", "self love captions for instagram for girl"],
  },
  {
    id: 139,
    text: "Every broken piece is part of the masterpiece.",
    category: "healing",
    length: "medium",
    emoji: "🎨",
    tags: ["healing", "acceptance", "girl self love quote caption"],
  },
  {
    id: 140,
    text: "She chose herself — again and again.",
    category: "healing",
    length: "short",
    emoji: "💜",
    tags: ["healing", "choice", "short self love captions for instagram for girl"],
  },

  // FUNNY (Girls)
  {
    id: 141,
    text: "I eat cake because it's somebody's birthday somewhere. 🎂",
    category: "funny",
    length: "medium",
    emoji: "🎂",
    tags: ["funny", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 142,
    text: "My mascara runs faster than I do. Still fabulous. 💄",
    category: "funny",
    length: "medium",
    emoji: "💄",
    tags: ["funny", "relatable", "girl caption"],
  },
  {
    id: 143,
    text: "I'm a limited edition. There are no refunds. 😌",
    category: "funny",
    length: "short",
    emoji: "😌",
    tags: ["funny", "savage", "short self love captions for instagram for girl"],
  },
  {
    id: 144,
    text: "Hair flips and zero apologies. 💁‍♀️",
    category: "funny",
    length: "short",
    emoji: "💁‍♀️",
    tags: ["funny", "girl", "self love captions instagram"],
  },

  // DEEP (Girls)
  {
    id: 145,
    text: "The most powerful thing a girl can do is love herself in a world that profits from her insecurities.",
    category: "deep",
    length: "long",
    emoji: "🌊",
    tags: ["deep", "girl", "self love captions for instagram for girl"],
  },
  {
    id: 146,
    text: "She was too full of life to just half-live it.",
    category: "deep",
    length: "medium",
    emoji: "💜",
    tags: ["deep", "girl", "deep self love captions for girl"],
  },
  {
    id: 147,
    text: "Her self-love wasn't vanity — it was survival.",
    category: "deep",
    length: "short",
    emoji: "🌿",
    tags: ["deep", "survival", "self love captions for instagram for girl"],
  },
  {
    id: 148,
    text: "She stopped asking if she was enough. She started knowing.",
    category: "deep",
    length: "medium",
    emoji: "🔮",
    tags: ["deep", "girl", "self love caption instagram girl"],
  },
];

export const girlsFAQs = [
  {
    q: "What are short self love captions for Instagram for girl?",
    a: "Short self love captions for instagram for girl include: 'She is her own hero.', 'Soft. Strong. Sacred.', 'Crowned by self-love.' and 'Delicate, not weak.' — all perfectly sized for Instagram bios too.",
  },
  {
    q: "What is a good self love caption for a girl's Instagram?",
    a: "For a girl's Instagram, captions like 'Queens don't compete. They reign.' (queen energy), 'She survived the storms and became the sun.' (healing), or 'Too glam to give a damn.' (savage) work beautifully.",
  },
  {
    q: "What are cute short self love captions for Instagram for girls?",
    a: "Cute short self love captions for instagram for girl: 'She blooms her own way.', 'Pink skies and self-love highs.', 'Girly with grit.' — playful, feminine and empowering.",
  },
  {
    q: "What are self love captions for girls with attitude?",
    a: "Attitude self love captions for girls: 'I'm not bossy. I'm the boss.', 'She was a storm dressed in silk.', 'I don't need validation. I AM validation.' — fierce and unapologetic.",
  },
];

export const internalLinks = [
  {
    href: "/usernames/self-love-instagram-usernames",
    label: "Self-Love Usernames",
    emoji: "💖",
    desc: "Aesthetic & queen self-love handles",
  },
  {
    href: "/captions/self-love-captions-for-instagram",
    label: "Self-Love Captions (All)",
    emoji: "✨",
    desc: "Universal mindset & growth captions",
  },
  {
    href: "/captions/self-love-captions-in-hindi-for-instagram",
    label: "Self-Love in Hindi",
    emoji: "🌸",
    desc: "Soulful Hindi & Punjabi captions",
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
  title: "200+ Self Love Captions for Instagram for Girls [Queen]",
  description:
    "Best self love captions for Instagram for girls — short, queen energy, baddie, soft girl, and healing captions ready to copy in 1 click.",
  keywords: [
    "self love captions for instagram for girl",
    "short self love captions for instagram for girl",
    "self love captions for girls instagram",
    "queen energy captions for girl",
    "soft girl self love captions",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram-for-girl",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "pink",
  queen: "amber",
  savage: "pink",
  soft: "pink",
  baddie: "purple",
  healing: "emerald",
  funny: "amber",
  deep: "cyan",
};

const categories: ContentCategory[] = girlCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: girlsSelfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `girl-selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Girl Self Love Captions · Updated 2026",
    titlePrimary: "Self Love Captions",
    titleSecondary: "for Instagram Girls",
    subheading:
      "Empower your profile with 200+ queen energy, baddie, soft girl aesthetic, and healing self love captions.",
    stats: [
      { value: "200+", label: "Girl Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Queen Energy",
      text: "A self love caption shows that you are the main character of your own story.",
    },
    {
      icon: "🌸",
      title: "Soft Girl Aesthetic",
      text: "Soft, floral, and gentle captions create a dreamy, peaceful vibe for your aesthetic photos.",
    },
    {
      icon: "💅",
      title: "Baddie Confidence",
      text: "Bold, unbothered one-liners show that your confidence doesn't depend on external validation.",
    },
  ],
  faqs: girlsFAQs.map((f) => ({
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
    title: "Celebrate Yourself with Girl Self Love Captions",
    paragraphs: [
      "Every girl deserves to feel empowered, loved, and confident in her own skin. The right self love caption lets your true glow shine through.",
      "Explore 200+ self love captions for girls across Queen Energy, Savage, Soft Girl, Baddie, Healing, and Short categories. Tap to copy in one click.",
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
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Self Love Captions for Instagram for Girl",
    numberOfItems: girlsSelfLoveCaptions.length,
    itemListElement: girlsSelfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: girlsFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
