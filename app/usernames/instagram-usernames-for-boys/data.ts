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
    id: "attitude",
    label: "Attitude & King",
    emoji: "😈",
    description: "Username for Instagram for boy attitude — bold, king, savage & fearless",
    usernames: [
      {
        username: "venom.monarch",
        meaning: "Dangerous royalty — combines lethal energy with natural authority.",
        tags: ["king", "dangerous", "bold"],
      },
      {
        username: "silent.havoc",
        meaning: "Quiet destruction — intimidating attitude through restraint.",
        tags: ["quiet", "destructive", "intimidating"],
      },
      {
        username: "iron.recoil",
        meaning: "Hard material + kickback force — communicates resistance and power.",
        tags: ["hard", "resistant", "force"],
      },
      {
        username: "zero.remorse",
        meaning: "No apologies, no looking back — pure attitude in two words.",
        tags: ["no regrets", "bold", "fierce"],
      },
      {
        username: "throne.of.one",
        meaning: "Single empire — lone sovereign energy.",
        tags: ["king", "solo", "power"],
      },
      {
        username: "apex.predator.x",
        meaning: "Top of the food chain with modern clean suffix.",
        tags: ["power", "apex", "modern"],
      },
      {
        username: "uncrowned.king",
        meaning: "Needs no title to hold authority.",
        tags: ["king", "authority", "subtle"],
      },
      {
        username: "wolf.without.pack",
        meaning: "Fierce independence — answers to no one.",
        tags: ["wolf", "independent", "lone"],
      },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic & Moody",
    emoji: "🌙",
    description: "Aesthetic usernames for Instagram for boys — dark, atmospheric, and artistic",
    usernames: [
      {
        username: "obsidian.drift",
        meaning: "Volcanic glass and slow movement — dark, sleek aesthetic.",
        tags: ["dark", "sleek", "moody"],
      },
      {
        username: "ashen.reverie",
        meaning: "Cool ash tones + daydreaming — moody and poetic.",
        tags: ["moody", "poetic", "grey"],
      },
      {
        username: "entropy.bloom",
        meaning: "Physics term for decay meets growth — intellectual tension.",
        tags: ["intellectual", "nature", "science"],
      },
      {
        username: "solace.in.smoke",
        meaning: "Peace found in impermanence — cinematic feeling.",
        tags: ["cinematic", "moody", "peace"],
      },
      {
        username: "nocturnal.grit",
        meaning: "Night-dwelling hustle — dark aesthetic with work ethic.",
        tags: ["night", "hustle", "grit"],
      },
      {
        username: "slate.frequency",
        meaning: "Neutral dark tone + invisible wave — minimal and cool.",
        tags: ["minimal", "cool", "neutral"],
      },
    ],
  },
  {
    id: "desi-attitude",
    label: "Desi & Indian Boy",
    emoji: "🇮🇳",
    description:
      "Stylish attitude usernames for Instagram for boy Indian — proud, modern, and cultural",
    usernames: [
      {
        username: "desi.monarch",
        meaning: "South Asian royalty — proud of heritage with supreme confidence.",
        tags: ["desi", "king", "cultural"],
      },
      {
        username: "pind.ka.sher",
        meaning: "Village lion — Punjabi pride and raw strength.",
        tags: ["punjabi", "lion", "strength"],
      },
      {
        username: "arjun.voltage",
        meaning: "Epic warrior name + electric energy — modern Indian attitude.",
        tags: ["warrior", "energy", "modern"],
      },
      {
        username: "jatt.frequency",
        meaning: "Punjabi identity meets modern wave terminology.",
        tags: ["punjabi", "cool", "modern"],
      },
      {
        username: "zinda.dili",
        meaning: "Urdu/Hindi for living with a spirited heart — magnetic energy.",
        tags: ["urdu", "spirited", "heart"],
      },
      {
        username: "kabir.frequency",
        meaning: "Poetic name + modern frequency — deep and stylish.",
        tags: ["poetic", "indian", "stylish"],
      },
    ],
  },
  {
    id: "hustle-sigma",
    label: "Hustle & Sigma",
    emoji: "⚡",
    description: "Sigma and hustle usernames for Instagram boys — ambition, focus, and drive",
    usernames: [
      {
        username: "stealth.wealth",
        meaning: "Quiet success — the sigma philosophy in two rhyming words.",
        tags: ["sigma", "success", "quiet"],
      },
      {
        username: "calm.ambition",
        meaning: "Dangerous focus — not loud, but unstoppable.",
        tags: ["focus", "ambition", "calm"],
      },
      {
        username: "compound.effect",
        meaning: "Financial/growth principle — intellectual hustle identity.",
        tags: ["growth", "finance", "smart"],
      },
      {
        username: "silent.equity",
        meaning: "Quiet ownership — high-value masculine handle.",
        tags: ["value", "ownership", "business"],
      },
      {
        username: "lone.architect",
        meaning: "Building his own world without needing permission.",
        tags: ["builder", "independent", "creator"],
      },
      {
        username: "relentless.x",
        meaning: "Never stopping — single power word with modern suffix.",
        tags: ["perseverance", "hard", "power"],
      },
    ],
  },
  {
    id: "gaming",
    label: "Gaming & Cyber",
    emoji: "🎮",
    description: "Gaming usernames for Instagram for boys — sharp, competitive, and cyber-coded",
    usernames: [
      {
        username: "respawn.god",
        meaning: "Gaming term elevated to divine status — confident and fun.",
        tags: ["gaming", "divine", "bold"],
      },
      {
        username: "ping.zero",
        meaning: "Zero lag — peak gaming performance in two words.",
        tags: ["gaming", "speed", "clean"],
      },
      {
        username: "cyber.wraith",
        meaning: "Digital ghost — stealthy, lethal, futuristic gaming handle.",
        tags: ["cyber", "ghost", "futuristic"],
      },
      {
        username: "glitch.protocol",
        meaning: "Unexpected behavior within a system — edgy tech handle.",
        tags: ["glitch", "tech", "protocol"],
      },
      {
        username: "pixel.havoc",
        meaning: "Retro gaming term + chaos — creative and punchy.",
        tags: ["gaming", "retro", "chaos"],
      },
      {
        username: "aim.unshaken",
        meaning: "Never missing under pressure — pure competitive identity.",
        tags: ["gaming", "precision", "cool"],
      },
    ],
  },
  {
    id: "short-punchy",
    label: "Short & Punchy",
    emoji: "🎯",
    description: "Short usernames for Instagram for boys — under 10 letters, high-impact",
    usernames: [
      {
        username: "kai.raw",
        meaning: "Short name + raw authenticity — 7 characters, artistic edge.",
        tags: ["short", "authentic", "punchy"],
      },
      {
        username: "leo.volt",
        meaning: "Lion name + electrical energy — 8 characters.",
        tags: ["short", "energy", "lion"],
      },
      {
        username: "zen.x",
        meaning: "Peace + rare letter — 5 characters, extremely memorable.",
        tags: ["short", "zen", "clean"],
      },
      {
        username: "rex.co",
        meaning: "King in Latin + company — sounds like a creative brand.",
        tags: ["short", "king", "brand"],
      },
      {
        username: "dax.raw",
        meaning: "Sharp name + raw energy — 7 characters.",
        tags: ["short", "sharp", "clean"],
      },
      {
        username: "jax.xo",
        meaning: "Classic short name with modern clean signoff.",
        tags: ["short", "modern", "cool"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "Instagram Usernames for Boys (2026) — 150+ Attitude, Aesthetic & Cool Ideas",
  description:
    "Find the best Instagram usernames for boys. 150+ attitude, king, aesthetic, cool, Desi Indian, sigma hustle, gaming, and short usernames ready to copy.",
  keywords: [
    "instagram usernames for boys",
    "instagram username for boys",
    "attitude username for instagram for boy",
    "stylish attitude usernames for instagram for boy indian",
    "cool instagram usernames for boys",
    "unique usernames for instagram for boys",
  ],
  canonical: "https://www.biosstyle.com/usernames/instagram-usernames-for-boys",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "cyan",
  aesthetic: "purple",
  "desi-attitude": "amber",
  "hustle-sigma": "cyan",
  gaming: "purple",
  "short-punchy": "cyan",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "cyan",
  items: cat.usernames.map((item, index) => ({
    id: `boy-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "150+ Boys Handles · Updated 2026",
    titlePrimary: "Instagram Usernames",
    titleSecondary: "for Boys (Attitude & Cool)",
    subheading:
      "Level up your Instagram profile with 150+ attitude, king, aesthetic, Desi swag, sigma hustle, and gaming usernames ready to copy.",
    stats: [
      { value: "150+", label: "Boy Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Use Power Words",
      text: "Words like monarch, iron, silent, and apex convey natural authority without trying too hard.",
    },
    {
      icon: "⚡",
      title: "Short Handles Hit Harder",
      text: "Short combinations like 'kai.raw' or 'zen.x' are easily remembered and look cleaner in DMs.",
    },
    {
      icon: "🇮🇳",
      title: "Cultural Pride as a Brand",
      text: "Handles like 'desi.monarch' or 'jatt.frequency' build a strong, authentic identity.",
    },
  ],
  faqs: [
    {
      question: "What are the best Instagram usernames for boys?",
      answer:
        "The best usernames for boys depend on profile type — attitude (venom.monarch), aesthetic (obsidian.drift), cool (neon.protocol), or Desi (desi.monarch).",
    },
    {
      question: "How do I choose an attitude username for boys?",
      answer:
        "Combine an assertive keyword with an authoritative noun: silent.havoc, zero.remorse, throne.of.one.",
    },
    {
      question: "What are stylish Indian usernames for boys?",
      answer:
        "Handles blending cultural roots with modern aesthetics: desi.monarch, pind.ka.sher, arjun.voltage, kabir.frequency.",
    },
  ],
  relatedPages: [
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Instagram Username for Girls",
      emoji: "👸",
      description: "Aesthetic and cute handles for girls",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Usernames",
      emoji: "😎",
      description: "Savage attitude handles",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "👑",
      description: "Matching bios for boys",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "🔥",
      description: "King and hustle bios",
    },
  ],
  seoIntro: {
    title: "How to Pick the Best Instagram Username for Boys",
    paragraphs: [
      "Your Instagram username defines your URL, @mention, and the first impression you make before anyone reads your bio or sees your photos.",
      "Explore 150+ usernames for boys across Attitude, Aesthetic, Desi Indian, Sigma Hustle, Gaming, and Short handles. Tap to copy in one click.",
    ],
  },
  contentType: "username",
  accentColor: "cyan",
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
    name: "Instagram Usernames for Boys",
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
