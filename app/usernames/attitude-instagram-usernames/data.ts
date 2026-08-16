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
    id: "boy-attitude",
    label: "Boy Attitude",
    emoji: "😎",
    description:
      "Username for Instagram for boy attitude — confident, sharp, and unmistakably bold.",
    usernames: [
      {
        username: "king.of.havoc",
        meaning: "Owns the chaos and rules it with attitude.",
        tags: ["king", "chaos", "bold"],
      },
      {
        username: "iron.savage",
        meaning: "A tough, relentless energy with a savage edge.",
        tags: ["tough", "savage", "relentless"],
      },
      {
        username: "no.mercy.mode",
        meaning: "Attitude that never softens — always on mission.",
        tags: ["ruthless", "mode", "focused"],
      },
      {
        username: "venom.reign",
        meaning: "Deadly confidence with the power of a ruler.",
        tags: ["deadly", "royal", "confidence"],
      },
      {
        username: "swagger.iron",
        meaning: "Cool style fused with hard strength.",
        tags: ["swagger", "strength", "cool"],
      },
      {
        username: "bulletproof.x",
        meaning: "Nothing gets through — attitude built to last.",
        tags: ["protected", "strong", "resilient"],
      },
      {
        username: "maverick.riot",
        meaning: "A rebel with wild energy and fearless attitude.",
        tags: ["rebel", "wild", "fearless"],
      },
      {
        username: "solo.throne",
        meaning: "Sits alone at the top — powerful independent attitude.",
        tags: ["independent", "royal", "alone"],
      },
    ],
  },
  {
    id: "girl-attitude",
    label: "Girl Attitude",
    emoji: "👑",
    description: "Username for Instagram for girl attitude — fierce, stylish, and unapologetic.",
    usernames: [
      {
        username: "queen.noapology",
        meaning: "Unapologetic energy with royal self-respect.",
        tags: ["royal", "bold", "unfiltered"],
      },
      {
        username: "cold.and.chic",
        meaning: "Reserved attitude wrapped in fashionable confidence.",
        tags: ["reserved", "fashionable", "cool"],
      },
      {
        username: "venomous.rose",
        meaning: "Dangerous beauty that still looks stunning.",
        tags: ["dangerous", "beautiful", "sharp"],
      },
      {
        username: "lethal.luxe",
        meaning: "High-end style with a dangerous edge.",
        tags: ["luxury", "dangerous", "attitude"],
      },
      {
        username: "blunt.queen",
        meaning: "Says it straight and does it with power.",
        tags: ["direct", "powerful", "regal"],
      },
      {
        username: "fatal.femme",
        meaning: "Poisonous charm with attitude to match.",
        tags: ["seductive", "dangerous", "bold"],
      },
      {
        username: "not.yours.tho",
        meaning: "A one-line attitude statement for a strong girl handle.",
        tags: ["statement", "independence", "savage"],
      },
      {
        username: "frosted.thorn",
        meaning: "Soft beauty with a sharp boundary.",
        tags: ["soft", "sharp", "attitude"],
      },
    ],
  },
  {
    id: "indian-boy",
    label: "Indian Boy Attitude",
    emoji: "🇮🇳",
    description:
      "Stylish attitude usernames for Instagram for boy Indian — proud, modern, and bold.",
    usernames: [
      {
        username: "desi.rogue",
        meaning: "South Asian energy with rebellious style.",
        tags: ["desi", "rebel", "bold"],
      },
      {
        username: "shershah.mode",
        meaning: "Lion-heart attitude with warrior pride.",
        tags: ["punjabi", "warrior", "proud"],
      },
      {
        username: "punjab.untamed",
        meaning: "Cultural roots meet wild confidence.",
        tags: ["punjabi", "wild", "confident"],
      },
      {
        username: "mumbai.maverick",
        meaning: "City grit plus independent attitude.",
        tags: ["city", "independent", "attitude"],
      },
      {
        username: "royal.ka.bhai",
        meaning: "Royal brother — attitude with cultural pride.",
        tags: ["royal", "cultural", "pride"],
      },
      {
        username: "badnaam.badhan",
        meaning: "Known for attitude, not apologies.",
        tags: ["famous", "attitude", "bold"],
      },
      {
        username: "kali.ka.raftaar",
        meaning: "Dark speed — fast, powerful, and intense.",
        tags: ["fast", "intense", "dark"],
      },
      {
        username: "street.sher",
        meaning: "Lion of the street with fearless swagger.",
        tags: ["street", "lion", "fearless"],
      },
    ],
  },
  {
    id: "cool-savage",
    label: "Cool Savage",
    emoji: "🖤",
    description: "Attitude Instagram username ideas that are savage, cold, and unforgettable.",
    usernames: [
      {
        username: "broken.promise",
        meaning: "A warning handle that sounds dangerous and unapologetic.",
        tags: ["dangerous", "warning", "cold"],
      },
      {
        username: "ghosted.king",
        meaning: "Haunting presence with royal distance.",
        tags: ["ghost", "royal", "distant"],
      },
      {
        username: "muted.havoc",
        meaning: "Quiet chaos — dangerous without shouting.",
        tags: ["quiet", "dangerous", "bold"],
      },
      {
        username: "vexed.victor",
        meaning: "A victor who is still irritated — strong and stylish.",
        tags: ["victorious", "bold"],
      },
      {
        username: "toxic.glow",
        meaning: "Attractive danger with luminous energy.",
        tags: ["toxic", "attractive", "distinct"],
      },
      {
        username: "binary.rebel",
        meaning: "Two-state attitude with no middle ground.",
        tags: ["rebel", "extreme", "modern"],
      },
      {
        username: "frozen.fury",
        meaning: "Cold rage tempered into controlled force.",
        tags: ["cold", "furious", "controlled"],
      },
      {
        username: "royal.rage",
        meaning: "Noble anger with an unbeatable edge.",
        tags: ["regal", "angry", "strong"],
      },
    ],
  },
  {
    id: "short-punchy",
    label: "Short & Punchy",
    emoji: "⚡",
    description: "Short attitude Instagram usernames that are easy to tag and instantly memorable.",
    usernames: [
      {
        username: "bad.boy.x",
        meaning: "Compact bad boy attitude with a modern twist.",
        tags: ["short", "bold", "modern"],
      },
      {
        username: "fierce.q",
        meaning: "A one-word power statement with sharp tone.",
        tags: ["strong", "short", "attitude"],
      },
      {
        username: "no.hype",
        meaning: "Direct attitude with zero exaggeration.",
        tags: ["direct", "minimal", "confident"],
      },
      {
        username: "icy.gal",
        meaning: "Cool, distant, and absolutely stylish.",
        tags: ["cool", "short", "fashion"],
      },
      {
        username: "void.x",
        meaning: "Mysterious attitude in two characters.",
        tags: ["mysterious", "short", "edgy"],
      },
      {
        username: "she.burns",
        meaning: "Brief, fierce, and impossible to ignore.",
        tags: ["brief", "fierce", "bold"],
      },
      {
        username: "royal.no",
        meaning: "A commanding rejection that still feels luxe.",
        tags: ["luxury", "direct", "stylish"],
      },
      {
        username: "wild.bae",
        meaning: "Short, playful, and full of attitude.",
        tags: ["short", "playful", "wild"],
      },
    ],
  },
  {
    id: "dark-moody",
    label: "Dark Moody",
    emoji: "🌑",
    description: "Instagram username attitude ideas with dark, moody, and mysterious energy.",
    usernames: [
      {
        username: "nocturnal.saint",
        meaning: "A rebel who lives after dark with a twisted purity.",
        tags: ["dark", "mysterious", "rebel"],
      },
      {
        username: "rascal.shadow",
        meaning: "Playful troublemaker with a dark edge.",
        tags: ["playful", "dark", "edge"],
      },
      {
        username: "midnight.lash",
        meaning: "Sharp attitude born from late night intensity.",
        tags: ["night", "sharp", "intense"],
      },
      {
        username: "void.queen",
        meaning: "Royal mystery with infinite depth.",
        tags: ["royal", "mysterious", "depth"],
      },
      {
        username: "ashen.vengeance",
        meaning: "Cool revenge energy with a calm surface.",
        tags: ["vengeance", "cool", "dark"],
      },
      {
        username: "sable.fury",
        meaning: "Black elegance combined with burning anger.",
        tags: ["elegant", "angry", "dark"],
      },
      {
        username: "cryptic.luxe",
        meaning: "High-end mystery that feels expensive and closed-off.",
        tags: ["luxury", "mystery", "closed"],
      },
      {
        username: "oblivion.bite",
        meaning: "Dark disappearance with a sharp aftertaste.",
        tags: ["dark", "sharp", "moody"],
      },
    ],
  },
  {
    id: "stylish-attitude",
    label: "Stylish Attitude",
    emoji: "💎",
    description: "Stylish attitude Instagram usernames with premium, polished, and confident tone.",
    usernames: [
      {
        username: "velvet.hate",
        meaning: "Soft material meets hard rejection — high-fashion attitude.",
        tags: ["luxury", "bold", "attitude"],
      },
      {
        username: "golden.grit",
        meaning: "Refined edge with unmistakable strength.",
        tags: ["luxury", "strength", "polished"],
      },
      {
        username: "crown.savage",
        meaning: "Royalty that is also ruthless.",
        tags: ["royal", "ruthless", "stylish"],
      },
      {
        username: "graphite.ego",
        meaning: "Sleek metallic mood with self-assured energy.",
        tags: ["sleek", "ego", "modern"],
      },
      {
        username: "chrome.fury",
        meaning: "Shiny surface hiding intense fire.",
        tags: ["metallic", "intense", "cool"],
      },
      {
        username: "jet.noir",
        meaning: "Deep black tone with cinematic attitude.",
        tags: ["cinematic", "black", "moody"],
      },
      {
        username: "diamond.dread",
        meaning: "Expensive danger that still feels polished.",
        tags: ["expensive", "danger", "polished"],
      },
      {
        username: "silk.rebel",
        meaning: "Soft luxury with without compromise rebellion.",
        tags: ["soft", "rebel", "luxury"],
      },
    ],
  },
  {
    id: "unique-attitude",
    label: "Unique Attitude",
    emoji: "✦",
    description: "Attitude Instagram username ideas with fresh word pairings and uncommon energy.",
    usernames: [
      {
        username: "feral.lit",
        meaning: "Untamed energy with a modern spark.",
        tags: ["untamed", "modern", "fresh"],
      },
      {
        username: "thorned.silk",
        meaning: "Danger wrapped in smooth elegance.",
        tags: ["danger", "elegant", "unique"],
      },
      {
        username: "neon.misfit",
        meaning: "Bright outsider energy for bold personalities.",
        tags: ["bright", "outsider", "bold"],
      },
      {
        username: "glitched.god",
        meaning: "Digital attitude with powerful confidence.",
        tags: ["digital", "strong", "unique"],
      },
      {
        username: "acid.lux",
        meaning: "Harsh edge softened by luxury intent.",
        tags: ["edge", "luxury", "attitude"],
      },
      {
        username: "specter.swag",
        meaning: "Ghostly cool with effortless presence.",
        tags: ["ghostly", "cool", "swag"],
      },
      {
        username: "ruthless.fable",
        meaning: "A story of power told without compromise.",
        tags: ["story", "power", "attitude"],
      },
      {
        username: "fury.rose",
        meaning: "Soft image with sharp, emotional intensity.",
        tags: ["soft", "intense", "floral"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "Attitude Instagram Usernames (2026) — 72+ Savage, Bad Boy & Queen Ideas",
  description:
    "Attitude Instagram usernames for boys, girls, Indian boys, savage styles, and dark aesthetic handles. 72+ curated attitude username ideas ready to copy.",
  keywords: [
    "attitude instagram usernames",
    "attitude username for instagram for boy",
    "attitude username for instagram for girl",
    "stylish attitude usernames for instagram for boy indian",
    "instagram username attitude",
    "savage usernames for instagram",
  ],
  canonical: "https://www.biosstyle.com/usernames/attitude-instagram-usernames",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "boy-attitude": "cyan",
  "girl-attitude": "pink",
  "indian-boy": "amber",
  "cool-savage": "purple",
  "short-punchy": "cyan",
  "dark-moody": "purple",
  "stylish-attitude": "pink",
  "unique-attitude": "amber",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.usernames.map((item, index) => ({
    id: `att-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "72+ Savage & Bold Handles · Updated 2026",
    titlePrimary: "Attitude Instagram",
    titleSecondary: "Usernames & Savage Handles",
    subheading:
      "Stand out with 72+ savage, bold, bad boy, queen energy, and Desi attitude usernames ready to copy with one tap.",
    stats: [
      { value: "72+", label: "Attitude Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🔥",
      title: "Make the first word punchy",
      text: "Start with strong language like venom, savage, frost, or king to immediately establish your attitude.",
    },
    {
      icon: "⚡",
      title: "Keep it under 15 characters",
      text: "Shorter attitude handles hit harder and are easier for people to tag in comments and stories.",
    },
    {
      icon: "👑",
      title: "Pair contrast words",
      text: "Pairing a soft word with a hard word (e.g. frosted.thorn or lethal.luxe) creates powerful tension.",
    },
  ],
  faqs: [
    {
      question: "What is an attitude username for Instagram?",
      answer:
        "An attitude username for Instagram is a handle that expresses confidence, power, and an unapologetic persona using bold words like king, savage, venom, or rogue.",
    },
    {
      question: "How do I choose an attitude username for boys?",
      answer:
        "Choose strong words related to power, grit, and independence: iron.savage, solo.throne, shershah.mode. These handles convey masculine self-respect.",
    },
    {
      question: "How do I make an attitude username for girls?",
      answer:
        "Combine fierce confidence with stylish elegance: queen.noapology, lethal.luxe, blunt.queen. These names express queen energy without being overly aggressive.",
    },
  ],
  relatedPages: [
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Instagram Usernames for Boys",
      emoji: "🌙",
      description: "Hustle and king handles for boys",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Instagram Username for Girls",
      emoji: "🌸",
      description: "Cute and attitude handles for girls",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "✨",
      description: "Soft and moody handles",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "🔥",
      description: "Matching attitude bios for boys",
    },
  ],
  seoIntro: {
    title: "How to Pick the Ultimate Attitude Username for Instagram",
    paragraphs: [
      "Your Instagram username is the first impression followers get before they ever read your bio or see your posts. A bold attitude username asserts confidence from day one.",
      "Explore 72+ attitude handles across Boy Attitude, Girl Attitude, Indian Boy Desi swag, Cool Savage, and Dark Moody themes. Tap to copy instantly.",
    ],
  },
  contentType: "username",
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
    name: "Attitude Instagram Usernames",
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
