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

export const captionCategories: CaptionCategory[] = [
  { id: "all", label: "All", emoji: "✨", description: "All self love captions" },
  { id: "short", label: "Short", emoji: "⚡", description: "Short self love captions" },
  { id: "savage", label: "Savage", emoji: "🔥", description: "Savage self love captions" },
  { id: "motivational", label: "Motivational", emoji: "💫", description: "Motivational self love" },
  { id: "aesthetic", label: "Aesthetic", emoji: "🌙", description: "Aesthetic self love captions" },
  { id: "funny", label: "Funny", emoji: "😄", description: "Funny self love captions" },
  { id: "deep", label: "Deep", emoji: "🌊", description: "Deep self love captions" },
  { id: "confidence", label: "Confidence", emoji: "👑", description: "Confidence captions" },
  { id: "healing", label: "Healing", emoji: "🌿", description: "Healing self love captions" },
  { id: "baddie", label: "Baddie", emoji: "💅", description: "Baddie self love captions" },
];

export const selfLoveCaptions: Caption[] = [
  // SHORT
  {
    id: 1,
    text: "I am my own muse.",
    category: "short",
    length: "short",
    emoji: "✨",
    tags: ["short", "aesthetic", "self love captions for instagram"],
  },
  {
    id: 2,
    text: "Whole on my own.",
    category: "short",
    length: "short",
    emoji: "🌕",
    tags: ["short", "complete", "caption for self love"],
  },
  {
    id: 3,
    text: "My vibe, my rules.",
    category: "short",
    length: "short",
    emoji: "⚡",
    tags: ["short", "attitude", "self love caption"],
  },
  {
    id: 4,
    text: "Unapologetically me.",
    category: "short",
    length: "short",
    emoji: "💜",
    tags: ["short", "authentic", "instagram captions for self love"],
  },
  {
    id: 5,
    text: "Self-made. Self-loved.",
    category: "short",
    length: "short",
    emoji: "🏆",
    tags: ["short", "self-made", "caption on self love"],
  },
  {
    id: 6,
    text: "I bloom for me.",
    category: "short",
    length: "short",
    emoji: "🌸",
    tags: ["short", "aesthetic", "self love caption for instagram"],
  },
  {
    id: 7,
    text: "Healing, glowing, growing.",
    category: "short",
    length: "short",
    emoji: "🌿",
    tags: ["short", "healing", "short self love captions for instagram"],
  },
  {
    id: 8,
    text: "My own biggest fan.",
    category: "short",
    length: "short",
    emoji: "👑",
    tags: ["short", "confidence", "short self-love captions"],
  },
  {
    id: 9,
    text: "Soft heart, strong mind.",
    category: "short",
    length: "short",
    emoji: "🦋",
    tags: ["short", "balance", "caption for instagram self love"],
  },
  {
    id: 10,
    text: "Chosen by me, for me.",
    category: "short",
    length: "short",
    emoji: "💫",
    tags: ["short", "choice", "self love short captions"],
  },
  {
    id: 11,
    text: "Still becoming.",
    category: "short",
    length: "short",
    emoji: "🌱",
    tags: ["short", "growth", "instagram captions for self love"],
  },
  {
    id: 12,
    text: "Peace over everything.",
    category: "short",
    length: "short",
    emoji: "🕊️",
    tags: ["short", "peace", "short captions self love"],
  },
  {
    id: 13,
    text: "I am the prize.",
    category: "short",
    length: "short",
    emoji: "🏅",
    tags: ["short", "worth", "savage self love captions"],
  },
  {
    id: 14,
    text: "Radiate and recalibrate.",
    category: "short",
    length: "short",
    emoji: "☀️",
    tags: ["short", "aesthetic", "self love quotes"],
  },
  {
    id: 15,
    text: "Glow different.",
    category: "short",
    length: "short",
    emoji: "✨",
    tags: ["short", "glow", "caption for self love on instagram"],
  },

  // SAVAGE
  {
    id: 16,
    text: "I don't chase. I attract.",
    category: "savage",
    length: "short",
    emoji: "🔥",
    tags: ["savage", "confidence", "savage self love captions for instagram"],
  },
  {
    id: 17,
    text: "Too busy loving myself to notice your opinion.",
    category: "savage",
    length: "medium",
    emoji: "💅",
    tags: ["savage", "petty", "savage self love caption"],
  },
  {
    id: 18,
    text: "Unbothered. Moisturized. Thriving.",
    category: "savage",
    length: "short",
    emoji: "👸",
    tags: ["savage", "unbothered", "instagram captions for self love"],
  },
  {
    id: 19,
    text: "My standards? Sky-high. My patience for BS? Zero.",
    category: "savage",
    length: "medium",
    emoji: "🚫",
    tags: ["savage", "standards", "best instagram captions for self love"],
  },
  {
    id: 20,
    text: "I didn't come this far to only come this far.",
    category: "savage",
    length: "medium",
    emoji: "🔥",
    tags: ["savage", "growth", "self love captions instagram"],
  },
  {
    id: 21,
    text: "I'm not for everyone — and that's fine by me.",
    category: "savage",
    length: "medium",
    emoji: "💁‍♀️",
    tags: ["savage", "unbothered", "captions for instagram for self love"],
  },
  {
    id: 22,
    text: "Rejected by none who mattered. Loved by the one who counts — me.",
    category: "savage",
    length: "medium",
    emoji: "🖤",
    tags: ["savage", "self-love", "caption for instagram for self love"],
  },
  {
    id: 23,
    text: "My energy is not on sale.",
    category: "savage",
    length: "short",
    emoji: "⚡",
    tags: ["savage", "boundaries", "self love caption instagram"],
  },
  {
    id: 24,
    text: "I'm the author, editor, and main character.",
    category: "savage",
    length: "medium",
    emoji: "📖",
    tags: ["savage", "main character", "self love captions for instagram"],
  },
  {
    id: 25,
    text: "I upgraded — no downloads needed.",
    category: "savage",
    length: "short",
    emoji: "🆙",
    tags: ["savage", "glow up", "caption self love"],
  },

  // MOTIVATIONAL
  {
    id: 26,
    text: "Every scar is proof you survived something.",
    category: "motivational",
    length: "medium",
    emoji: "💪",
    tags: ["motivational", "strength", "self love quotes for instagram caption"],
  },
  {
    id: 27,
    text: "Invest in yourself — it's the highest ROI.",
    category: "motivational",
    length: "medium",
    emoji: "📈",
    tags: ["motivational", "growth", "best self love captions"],
  },
  {
    id: 28,
    text: "Be the energy you wish to attract.",
    category: "motivational",
    length: "short",
    emoji: "🌟",
    tags: ["motivational", "energy", "motivation self love captions"],
  },
  {
    id: 29,
    text: "You are not behind. You are on your own timeline.",
    category: "motivational",
    length: "medium",
    emoji: "⏳",
    tags: ["motivational", "timeline", "motivation self love"],
  },
  {
    id: 30,
    text: "The comeback is always stronger than the setback.",
    category: "motivational",
    length: "medium",
    emoji: "🚀",
    tags: ["motivational", "comeback", "best instagram captions for self love"],
  },
  {
    id: 31,
    text: "Becoming her has been the best project I've ever worked on.",
    category: "motivational",
    length: "medium",
    emoji: "👩‍💻",
    tags: ["motivational", "becoming", "captions about self love"],
  },
  {
    id: 32,
    text: "She remembered who she was and the game changed.",
    category: "motivational",
    length: "medium",
    emoji: "🔑",
    tags: ["motivational", "power", "self love quote caption"],
  },
  {
    id: 33,
    text: "Soft enough to feel. Strong enough to heal.",
    category: "motivational",
    length: "short",
    emoji: "🌿",
    tags: ["motivational", "healing", "short self love captions"],
  },
  {
    id: 34,
    text: "I am not a phase — I am the evolution.",
    category: "motivational",
    length: "short",
    emoji: "🦋",
    tags: ["motivational", "growth", "self love captions"],
  },
  {
    id: 35,
    text: "The real glow-up is falling in love with yourself.",
    category: "motivational",
    length: "medium",
    emoji: "✨",
    tags: ["motivational", "glow up", "instagram captions about self love"],
  },

  // AESTHETIC
  {
    id: 36,
    text: "A wildflower in a world of bouquets.",
    category: "aesthetic",
    length: "short",
    emoji: "🌼",
    tags: ["aesthetic", "unique", "self love captions for instagram"],
  },
  {
    id: 37,
    text: "She carries sunsets wherever she goes.",
    category: "aesthetic",
    length: "short",
    emoji: "🌅",
    tags: ["aesthetic", "poetic", "caption on self love for instagram"],
  },
  {
    id: 38,
    text: "Curating a life I actually love.",
    category: "aesthetic",
    length: "short",
    emoji: "🎨",
    tags: ["aesthetic", "intentional", "self love instagram caption"],
  },
  {
    id: 39,
    text: "Moon child energy. Sun in my soul.",
    category: "aesthetic",
    length: "short",
    emoji: "🌙",
    tags: ["aesthetic", "spiritual", "caption for self love"],
  },
  {
    id: 40,
    text: "Dipped in stardust, built from within.",
    category: "aesthetic",
    length: "short",
    emoji: "⭐",
    tags: ["aesthetic", "deep", "instagram self love caption"],
  },
  {
    id: 41,
    text: "Blooming at my own pace — and it's beautiful.",
    category: "aesthetic",
    length: "medium",
    emoji: "🌸",
    tags: ["aesthetic", "growth", "self love captions"],
  },
  {
    id: 42,
    text: "Living in my own universe — population: me.",
    category: "aesthetic",
    length: "short",
    emoji: "🌌",
    tags: ["aesthetic", "solitude", "captions for instagram for self love"],
  },
  {
    id: 43,
    text: "She wore her scars like constellations.",
    category: "aesthetic",
    length: "short",
    emoji: "🌠",
    tags: ["aesthetic", "poetic", "deep self love captions"],
  },

  // FUNNY
  {
    id: 44,
    text: "I woke up like this — fabulous and mildly caffeinated. ☕",
    category: "funny",
    length: "medium",
    emoji: "☕",
    tags: ["funny", "relatable", "self love captions for instagram"],
  },
  {
    id: 45,
    text: "My therapist told me to love myself. Taking it very seriously. 💅",
    category: "funny",
    length: "medium",
    emoji: "💅",
    tags: ["funny", "witty", "caption for instagram for self love"],
  },
  {
    id: 46,
    text: "Dating myself. It's going great. We have a lot in common.",
    category: "funny",
    length: "medium",
    emoji: "💑",
    tags: ["funny", "single", "captions for instagram self love"],
  },
  {
    id: 47,
    text: "Self love era, sponsored by me, for me. No investors needed.",
    category: "funny",
    length: "medium",
    emoji: "📊",
    tags: ["funny", "savage", "instagram captions for self love"],
  },
  {
    id: 48,
    text: "Loving yourself isn't selfish — ignoring you, however, IS. 👋",
    category: "funny",
    length: "medium",
    emoji: "👋",
    tags: ["funny", "boundaries", "funny self love captions"],
  },
  {
    id: 49,
    text: "I'm not a snack. I'm the whole meal. 🍽️",
    category: "funny",
    length: "short",
    emoji: "🍽️",
    tags: ["funny", "baddie", "funny captions self love"],
  },
  {
    id: 50,
    text: "Glowed up. Grew up. Showed up. Can't slow up. 🔥",
    category: "funny",
    length: "short",
    emoji: "🔥",
    tags: ["funny", "glow up", "savage self love caption"],
  },

  // DEEP
  {
    id: 51,
    text: "You were your own rescue — you just didn't know it yet.",
    category: "deep",
    length: "medium",
    emoji: "🌊",
    tags: ["deep", "healing", "self love quotes for instagram caption"],
  },
  {
    id: 52,
    text: "The relationship you have with yourself sets the tone for every other relationship.",
    category: "deep",
    length: "long",
    emoji: "💡",
    tags: ["deep", "wisdom", "self love quote caption"],
  },
  {
    id: 53,
    text: "What if the love you're looking for is already inside you?",
    category: "deep",
    length: "medium",
    emoji: "🔮",
    tags: ["deep", "introspective", "deep self love captions"],
  },
  {
    id: 54,
    text: "You don't need fixing. You need meeting — fully, finally.",
    category: "deep",
    length: "medium",
    emoji: "🫂",
    tags: ["deep", "acceptance", "captions about self love"],
  },
  {
    id: 55,
    text: "Healing is not linear. Neither is self-love.",
    category: "deep",
    length: "short",
    emoji: "🌿",
    tags: ["deep", "healing", "self love captions instagram"],
  },
  {
    id: 56,
    text: "The version of you that survived everything deserves flowers.",
    category: "deep",
    length: "medium",
    emoji: "💐",
    tags: ["deep", "survival", "best self love captions instagram"],
  },
  {
    id: 57,
    text: "You are not too much. The world was just too little.",
    category: "deep",
    length: "medium",
    emoji: "🌌",
    tags: ["deep", "validation", "self love quote instagram"],
  },

  // CONFIDENCE
  {
    id: 58,
    text: "I know my worth. No haggling.",
    category: "confidence",
    length: "short",
    emoji: "👑",
    tags: ["confidence", "worth", "self love caption for instagram"],
  },
  {
    id: 59,
    text: "I am not competing. I am completing.",
    category: "confidence",
    length: "short",
    emoji: "🏆",
    tags: ["confidence", "growth", "best self love captions"],
  },
  {
    id: 60,
    text: "I don't need validation. I AM validation.",
    category: "confidence",
    length: "short",
    emoji: "✅",
    tags: ["confidence", "savage", "caption on self love"],
  },
  {
    id: 61,
    text: "Built different. Loved different. Winning different.",
    category: "confidence",
    length: "short",
    emoji: "💎",
    tags: ["confidence", "unique", "captions for instagram about self love"],
  },
  {
    id: 62,
    text: "I'm not arrogant. I just know what I bring to the table.",
    category: "confidence",
    length: "medium",
    emoji: "🍽️",
    tags: ["confidence", "worth", "instagram captions for self love"],
  },
  {
    id: 63,
    text: "Walking into rooms like I own the air in them.",
    category: "confidence",
    length: "medium",
    emoji: "👸",
    tags: ["confidence", "presence", "best instagram captions self love"],
  },

  // HEALING
  {
    id: 64,
    text: "I am choosing me — loudly, unapologetically, finally.",
    category: "healing",
    length: "medium",
    emoji: "🌿",
    tags: ["healing", "choice", "self love captions for instagram"],
  },
  {
    id: 65,
    text: "Some days self-love is a bath. Some days it's a boundary.",
    category: "healing",
    length: "medium",
    emoji: "🛁",
    tags: ["healing", "boundaries", "caption for instagram on self love"],
  },
  {
    id: 66,
    text: "Unlearning what hurt me. Relearning what I deserve.",
    category: "healing",
    length: "medium",
    emoji: "🦋",
    tags: ["healing", "growth", "self love healing captions"],
  },
  {
    id: 67,
    text: "Rest is not laziness. It is love.",
    category: "healing",
    length: "short",
    emoji: "💤",
    tags: ["healing", "rest", "short self love captions instagram"],
  },
  {
    id: 68,
    text: "I am not who I was — and that is everything.",
    category: "healing",
    length: "short",
    emoji: "🌱",
    tags: ["healing", "growth", "caption for instagram for self love"],
  },
  {
    id: 69,
    text: "Giving myself the grace I always gave to others.",
    category: "healing",
    length: "medium",
    emoji: "🕊️",
    tags: ["healing", "grace", "captions for self love instagram"],
  },
  {
    id: 70,
    text: "My healing is not a performance. It's my peace.",
    category: "healing",
    length: "medium",
    emoji: "🌿",
    tags: ["healing", "peace", "self love captions for instagram"],
  },

  // BADDIE
  {
    id: 71,
    text: "Woke up flawless. Going to bed the same.",
    category: "baddie",
    length: "short",
    emoji: "💅",
    tags: ["baddie", "confidence", "savage self love captions for instagram"],
  },
  {
    id: 72,
    text: "I don't have an attitude problem. I have a low tolerance for mediocrity.",
    category: "baddie",
    length: "medium",
    emoji: "🖤",
    tags: ["baddie", "savage", "baddie self love captions"],
  },
  {
    id: 73,
    text: "Classy. Sassy. Loving myself massively.",
    category: "baddie",
    length: "short",
    emoji: "💋",
    tags: ["baddie", "rhyme", "self love captions instagram"],
  },
  {
    id: 74,
    text: "The only competition I have is who I was yesterday.",
    category: "baddie",
    length: "medium",
    emoji: "📅",
    tags: ["baddie", "growth", "best captions for self love"],
  },
  {
    id: 75,
    text: "Main character. No sidekick application needed.",
    category: "baddie",
    length: "short",
    emoji: "🎬",
    tags: ["baddie", "main character", "caption for self love instagram"],
  },
];

export const mainFAQs = [
  {
    q: "What are the best self love captions for Instagram?",
    a: "The best self love captions for instagram depend on your mood — short captions like 'Unapologetically me' work great for selfies, while savage captions like 'I don't chase. I attract.' make a bold statement. Browse our 11 categories to find the perfect match.",
  },
  {
    q: "What are good short self love captions for Instagram?",
    a: "Short self love captions for instagram include: 'I am my own muse.', 'Whole on my own.', 'Healing, glowing, growing.' and 'Glow different.' — all under 5 words and perfect for any photo.",
  },
  {
    q: "What are savage self love captions for Instagram?",
    a: "Savage self love captions for instagram include: 'I don't chase. I attract.', 'My energy is not on sale.', 'Unbothered. Moisturized. Thriving.' — confident, bold captions that make a statement.",
  },
  {
    q: "How do I write a self love caption for Instagram?",
    a: "Start with how you feel — confident, healing, playful, or deep. Then pick the tone: short & punchy for selfies, long & meaningful for milestones. Use our categories to find the exact vibe.",
  },
  {
    q: "What Instagram captions show self love?",
    a: "Instagram captions for self love range from short affirmations ('I am the prize.') to deep reflections ('You were your own rescue — you just didn't know it yet.'). Choose what resonates with your personal journey.",
  },
  {
    q: "Are these captions free to use?",
    a: "Yes! All captions on BiosStyle are completely free to copy and use on Instagram, no account needed.",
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
    href: "/captions/self-love-captions-for-instagram-for-girl",
    label: "Self-Love Captions for Girls",
    emoji: "👸",
    desc: "Empowering queen & glow-up captions",
  },
  {
    href: "/captions/self-love-captions-in-hindi-for-instagram",
    label: "Self-Love Captions in Hindi",
    emoji: "💖",
    desc: "Hindi self-love and self-care lines",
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
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Self-Love Captions for Instagram (For Everyone) – Mindset & Healing",
  description:
    "200+ uplifting self-love and self-care captions for Instagram for everyone — inspiring reminders, inner peace, and growth quotes.",
  keywords: [
    "self love captions for instagram",
    "short self love captions for instagram",
    "self love quotes for instagram",
    "instagram captions for self love",
    "self care captions for instagram",
    "healing captions for instagram",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram",
  lastModified: "2026-08-31",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "purple",
  savage: "pink",
  motivational: "cyan",
  aesthetic: "purple",
  funny: "amber",
  deep: "cyan",
  confidence: "amber",
  healing: "emerald",
  baddie: "pink",
};

const categories: ContentCategory[] = captionCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "purple",
    items: selfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "500+ Self-Love Captions · Updated 2026",
    titlePrimary: "Self-Love Captions",
    titleSecondary: "for Instagram (For Everyone)",
    subheading:
      "Celebrate your personal growth, peace, and inner glow with universal self-love captions. Looking for girls queen vibes or Hindi lines? Browse our specialized editions.",
    stats: [
      { value: "500+", label: "Captions" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Affirm Yourself",
      text: "A self love caption reminds you and your followers that confidence comes from within.",
    },
    {
      icon: "🌿",
      title: "Short & Punchy",
      text: "Short 2 to 4 word affirmations like 'I am the prize' create an instant high-impact message.",
    },
    {
      icon: "💎",
      title: "Own Your Story",
      text: "Healing and growth captions show authenticity, vulnerability, and quiet strength.",
    },
  ],
  faqs: mainFAQs.map((f) => ({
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
    title: "Why Self Love Captions Elevate Your Instagram Presence",
    paragraphs: [
      "In a social media landscape filled with comparison, posting with genuine self love and confidence is the ultimate flex.",
      "Explore 500+ self love captions for Instagram across Short, Savage, Motivational, Aesthetic, Deep, Confidence, and Healing themes.",
    ],
  },
  contentType: "caption",
  accentColor: "purple",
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
    name: "Self Love Captions for Instagram",
    numberOfItems: selfLoveCaptions.length,
    itemListElement: selfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: mainFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
