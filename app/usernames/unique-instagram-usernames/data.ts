import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export interface Username {
  username: string;
  meaning?: string;
  tags?: string[];
}

export interface UsernameCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
  usernames: Username[];
}

export const rawCategories: UsernameCategory[] = [
  {
    id: "girls",
    label: "Unique Girl",
    emoji: "🌸",
    description:
      "Unique username ideas for Instagram for girl accounts with feminine, memorable flair.",
    usernames: [
      {
        username: "petrichor.she",
        meaning: "Rain-on-dry-earth scent + feminine identity — rare and poetic.",
        tags: ["rare", "poetic", "girl"],
      },
      {
        username: "lune.ember",
        meaning: "Moonlight glow with a warm edge — unique and dreamy.",
        tags: ["dreamy", "warm", "unique"],
      },
      {
        username: "silk.noir",
        meaning: "Soft luxury meets dark mystery — elegant yet uncommon.",
        tags: ["luxury", "mystery", "girl"],
      },
      {
        username: "daisy.myth",
        meaning: "Everyday flower paired with legend — memorable and distinctive.",
        tags: ["floral", "mythic", "unique"],
      },
      {
        username: "meraki.rose",
        meaning: "Doing something with soul, creativity, and love — a unique feminine handle.",
        tags: ["soulful", "creative", "girl"],
      },
      {
        username: "ever.afterglow",
        meaning: "Fairytale finish with a luminous twist — charming and rare.",
        tags: ["fairytale", "glow", "unique"],
      },
      {
        username: "serene.splinter",
        meaning: "Calm energy with unexpected edge — soft yet strong.",
        tags: ["calm", "edge", "distinct"],
      },
      {
        username: "velvet.dreams",
        meaning: "Luxurious texture with a hazy imagination — uncommon and beautiful.",
        tags: ["luxury", "dreamy", "girl"],
      },
    ],
  },
  {
    id: "boys",
    label: "Unique Boy",
    emoji: "🌙",
    description: "Instagram unique username for boy ideas with modern, memorable energy.",
    usernames: [
      {
        username: "neon.warden",
        meaning: "Bright protector energy — strong and unusual.",
        tags: ["bright", "protective", "unique"],
      },
      {
        username: "echo.carve",
        meaning: "A lasting sound that leaves a mark — bold and distinctive.",
        tags: ["lasting", "bold", "boy"],
      },
      {
        username: "atlas.flicker",
        meaning: "World-bearing strength with a fleeting spark — memorable and layered.",
        tags: ["strong", "spark", "unique"],
      },
      {
        username: "rune.vault",
        meaning: "Hidden symbols with secure style — mysterious and uncommon.",
        tags: ["mysterious", "secure", "boy"],
      },
      {
        username: "cinder.sonnet",
        meaning: "Burned remains with poetic structure — edgy and creative.",
        tags: ["poetic", "edgy", "unique"],
      },
      {
        username: "tide.ledger",
        meaning: "Flowing motion with thoughtful notation — unusual and modern.",
        tags: ["flow", "thoughtful", "distinct"],
      },
      {
        username: "steel.dusk",
        meaning: "Hard metal paired with twilight — masculine and memorable.",
        tags: ["strong", "moody", "boy"],
      },
      {
        username: "observant.void",
        meaning: "A quiet watcher in the emptiness — unique and intriguing.",
        tags: ["watchful", "intriguing", "unique"],
      },
    ],
  },
  {
    id: "best",
    label: "Best Handles",
    emoji: "🏆",
    description: "Best Instagram username ideas that feel polished, premium, and highly memorable.",
    usernames: [
      {
        username: "modern.crest",
        meaning: "Contemporary shape with the authority of a crest.",
        tags: ["premium", "modern", "best"],
      },
      {
        username: "echo.affair",
        meaning: "A resonant, unforgettable presence with a refined edge.",
        tags: ["unforgettable", "refined", "best"],
      },
      {
        username: "solar.mint",
        meaning: "Warm bright energy with fresh style.",
        tags: ["fresh", "bright", "memorable"],
      },
      {
        username: "night.archive",
        meaning: "Dark mood with thoughtful depth — unusual and strong.",
        tags: ["dark", "depth", "best"],
      },
      {
        username: "quiet.orbit",
        meaning: "Smooth circular path that doesn't need to shout.",
        tags: ["smooth", "quiet", "memorable"],
      },
      {
        username: "tempo.glow",
        meaning: "Rhythm of life bathed in warm light.",
        tags: ["rhythm", "glow", "best"],
      },
    ],
  },
  {
    id: "short",
    label: "Short Unique",
    emoji: "⚡",
    description: "Short unique Instagram usernames that are punchy, rare, and easy to remember.",
    usernames: [
      {
        username: "lune.x",
        meaning: "Moon imagery in a compact six-character handle.",
        tags: ["moon", "short", "unique"],
      },
      {
        username: "kairo.z",
        meaning: "Uncommon name with a modern letter suffix.",
        tags: ["modern", "rare", "short"],
      },
      {
        username: "echo.b",
        meaning: "Resonant sound in a tiny, clean package.",
        tags: ["sound", "clean", "short"],
      },
      {
        username: "nori.v",
        meaning: "Short, modern, and distinct handle.",
        tags: ["distinct", "modern", "short"],
      },
      {
        username: "zane.q",
        meaning: "Bold name paired with an uncommon letter.",
        tags: ["bold", "uncommon", "short"],
      },
      {
        username: "soleil.x",
        meaning: "Sun in French with a stylish ending.",
        tags: ["french", "sun", "unique"],
      },
    ],
  },
  {
    id: "nature",
    label: "Nature Unique",
    emoji: "🌿",
    description:
      "Nature-inspired unique usernames that blend organic elements with creative wordplay.",
    usernames: [
      {
        username: "moss.fable",
        meaning: "Soft forest growth wrapped in a story.",
        tags: ["moss", "forest", "nature"],
      },
      {
        username: "fern.echo",
        meaning: "Ancient green leaves echoing in stillness.",
        tags: ["green", "ancient", "nature"],
      },
      {
        username: "canyon.drift",
        meaning: "Vast desert depths meeting gentle breeze.",
        tags: ["canyon", "desert", "nature"],
      },
      {
        username: "glacier.mist",
        meaning: "Frozen stillness melting into mist.",
        tags: ["glacier", "cold", "nature"],
      },
      {
        username: "willow.whisper",
        meaning: "Graceful tree with soft breeze sounds.",
        tags: ["willow", "gentle", "nature"],
      },
      {
        username: "bramble.glow",
        meaning: "Wild thorn bushes with radiant light.",
        tags: ["wild", "glow", "nature"],
      },
    ],
  },
  {
    id: "rare",
    label: "Rare Words",
    emoji: "✨",
    description: "Rare and untranslatable word pairings for unforgettable Instagram usernames.",
    usernames: [
      {
        username: "komorebi.haze",
        meaning: "Japanese: sunlight filtering through trees + mist.",
        tags: ["japanese", "nature", "rare"],
      },
      {
        username: "ikigai.glow",
        meaning: "Japanese: reason for being + luminous warmth.",
        tags: ["japanese", "purpose", "rare"],
      },
      {
        username: "hygge.muse",
        meaning: "Danish: cozy contentment paired with inspiration.",
        tags: ["danish", "cozy", "rare"],
      },
      {
        username: "waldeinsamkeit.x",
        meaning: "German: feeling of being alone in the forest.",
        tags: ["german", "forest", "rare"],
      },
      {
        username: "solivagant.soul",
        meaning: "Wandering alone through the world.",
        tags: ["wanderer", "solitude", "rare"],
      },
      {
        username: "tarab.mode",
        meaning: "Arabic: enchantment induced by music.",
        tags: ["arabic", "music", "rare"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "Unique Instagram Usernames (2026) — 50+ Rare, Creative & Unclaimed Ideas",
  description:
    "Find unique Instagram usernames for girls, boys, short handles, nature vibes, and rare untranslatable words. 50+ creative ideas ready to copy.",
  keywords: [
    "unique instagram usernames",
    "unique username for instagram",
    "unique usernames for instagram for girls",
    "unique username for instagram for boy",
    "rare usernames for instagram",
    "creative instagram handles",
  ],
  canonical: "https://www.biosstyle.com/usernames/unique-instagram-usernames",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  girls: "pink",
  boys: "cyan",
  best: "amber",
  short: "cyan",
  nature: "emerald",
  rare: "purple",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "emerald",
  items: cat.usernames.map((item, index) => ({
    id: `uniq-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "50+ Rare & Creative Handles · Updated 2026",
    titlePrimary: "Unique Instagram",
    titleSecondary: "Usernames & Rare Ideas",
    subheading:
      "Stand out from millions with 50+ rare, untranslatable, nature-inspired, and creative Instagram usernames ready to copy.",
    stats: [
      { value: "50+", label: "Unique Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Explore Untranslatable Words",
      text: "Words like komorebi, ikigai, or hygge carry profound meaning and are rarely used as usernames.",
    },
    {
      icon: "🌿",
      title: "Combine Nature with Concept",
      text: "Pairing a natural element (willow, moss, glacier) with a mental concept (whisper, fable, drift) creates rare handles.",
    },
    {
      icon: "⚡",
      title: "Use Minimal Punctuation",
      text: "A single dot connector creates clean, readable handles that look intentional on mobile.",
    },
  ],
  faqs: [
    {
      question: "What makes an Instagram username unique?",
      answer:
        "A unique username uses uncommon vocabulary, untranslatable words from other languages, or fresh two-word combinations rather than generic trends.",
    },
    {
      question: "How do I find an untaken unique username?",
      answer:
        "Explore rare words (komorebi, petrichor, meraki) and pair them with a personal second word or a rare single-letter suffix.",
    },
    {
      question: "Are rare word usernames better for personal branding?",
      answer:
        "Yes, rare word usernames signal intelligence, creativity, and uniqueness, helping you stand out from generic accounts.",
    },
  ],
  relatedPages: [
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "🌸",
      description: "Soft and moody handles",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Usernames",
      emoji: "✨",
      description: "Classy and urban handles",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "👸",
      description: "Girls username collection",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Username for Boys",
      emoji: "🌙",
      description: "Boys username collection",
    },
  ],
  seoIntro: {
    title: "How to Create a Truly Unique Instagram Username",
    paragraphs: [
      "With over a billion active users on Instagram, finding a unique handle that isn't clunky or full of random numbers takes creativity.",
      "Explore 50+ unique Instagram usernames across Unique Girl, Unique Boy, Best Handles, Short, Nature, and Rare Words categories. Copy in one tap.",
    ],
  },
  contentType: "username",
  accentColor: "emerald",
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
    name: "Unique Instagram Usernames",
    numberOfItems: categories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: categories
      .flatMap((c) => c.items)
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.text,
      })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
