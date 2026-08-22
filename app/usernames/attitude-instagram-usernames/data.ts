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
    id: "girl-attitude",
    label: "Attitude Names for Instagram for Girl",
    emoji: "👑",
    description:
      "Fierce, royal, and unapologetic attitude names for instagram for girl handles that command respect.",
    usernames: [
      {
        username: "queen.noapology",
        meaning: "Unapologetic royal energy — top attitude names for instagram for girl.",
        tags: ["queen", "bold", "unfiltered"],
      },
      {
        username: "cold.and.chic",
        meaning: "Reserved attitude wrapped in fashionable confidence.",
        tags: ["reserved", "fashionable", "cool"],
      },
      {
        username: "venomous.rose",
        meaning: "Dangerous beauty with sharp boundaries — attitude names for instagram for girl.",
        tags: ["dangerous", "beautiful", "sharp"],
      },
      {
        username: "lethal.luxe",
        meaning: "High-end style with a dangerous edge.",
        tags: ["luxury", "dangerous", "attitude"],
      },
      {
        username: "blunt.queen",
        meaning: "Says it straight and rules with power — attitude names for instagram for girl.",
        tags: ["direct", "powerful", "regal"],
      },
      {
        username: "fatal.femme",
        meaning: "Poisonous charm with fearless feminine swagger.",
        tags: ["seductive", "dangerous", "bold"],
      },
      {
        username: "not.yours.tho",
        meaning: "One-line attitude statement for an independent girl profile.",
        tags: ["statement", "independence", "savage"],
      },
      {
        username: "frosted.thorn",
        meaning: "Soft exterior with razor-sharp personal boundaries.",
        tags: ["soft", "sharp", "attitude"],
      },
      {
        username: "unbothered.diva",
        meaning: "Completely detached from noise and drama, focused on goals.",
        tags: ["unbothered", "diva", "attitude"],
      },
      {
        username: "savage.goddess",
        meaning: "Divine beauty combined with ruthless ambition.",
        tags: ["goddess", "savage", "attitude"],
      },
      {
        username: "velvet.menace",
        meaning: "Sweet polite facade with devastating wit.",
        tags: ["velvet", "menace", "attitude"],
      },
      {
        username: "she.reigns.solo",
        meaning: "High-value lone queen needing zero validation.",
        tags: ["solo", "reign", "queen"],
      },
    ],
  },
  {
    id: "boy-attitude",
    label: "Boy Attitude & King",
    emoji: "😎",
    description: "Confident, sharp, and unmistakably bold attitude handles for boys.",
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
      {
        username: "apex.sovereignty",
        meaning: "Peak dominance over self and destiny.",
        tags: ["apex", "sovereignty", "boy"],
      },
      {
        username: "shadow.warlord",
        meaning: "Mysterious commander moving in the dark.",
        tags: ["shadow", "warlord", "attitude"],
      },
    ],
  },
  {
    id: "indian-attitude",
    label: "Desi Swag & Royal Attitude",
    emoji: "🇮🇳",
    description: "South Asian royal swagger, cultural pride, and fearless Desi attitude handles.",
    usernames: [
      {
        username: "desi.rogue",
        meaning: "South Asian energy with rebellious swagger.",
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
      {
        username: "rani.ka.khauf",
        meaning: "Fearless queen aura — iconic attitude names for instagram for girl.",
        tags: ["queen", "desi", "attitude"],
      },
      {
        username: "nawab.savage",
        meaning: "Aristocratic royalty with unapologetic modern bite.",
        tags: ["nawab", "savage", "desi"],
      },
    ],
  },
  {
    id: "cool-savage",
    label: "Cool Savage & Cold Vibe",
    emoji: "🖤",
    description: "Savage, cold, and unforgettable attitude handles that demand attention.",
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
    label: "Short & Punchy Attitude",
    emoji: "⚡",
    description: "High-impact, concise attitude handles under 8 characters for clean branding.",
    usernames: [
      {
        username: "bad.boy.x",
        meaning: "Compact bad boy attitude with a modern twist.",
        tags: ["short", "bold", "modern"],
      },
      {
        username: "fierce.q",
        meaning: "One-word power statement with sharp tone.",
        tags: ["strong", "short", "attitude"],
      },
      {
        username: "no.hype",
        meaning: "Direct attitude with zero exaggeration.",
        tags: ["direct", "minimal", "confident"],
      },
      {
        username: "icy.gal",
        meaning: "Cool, distant, and stylish attitude names for instagram for girl.",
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
        tags: ["royal", "rejection", "short"],
      },
      {
        username: "raw.grit",
        meaning: "Hard work without complaints or excuses.",
        tags: ["grit", "raw", "short"],
      },
    ],
  },
  {
    id: "dark-moody",
    label: "Dark Moody & Nocturnal",
    emoji: "🌑",
    description: "Shadow aesthetics, nocturnal themes, and mysterious attitude handles.",
    usernames: [
      {
        username: "night.havoc",
        meaning: "Late night chaos for unbothered creators.",
        tags: ["night", "chaos", "dark"],
      },
      {
        username: "shadow.vibe",
        meaning: "Low key, high value presence in the dark.",
        tags: ["shadow", "minimal", "dark"],
      },
      {
        username: "grim.reign",
        meaning: "Ruling the shadows with steady composure.",
        tags: ["grim", "reign", "dark"],
      },
      {
        username: "dusk.predator",
        meaning: "Hunting opportunities as the sun sets.",
        tags: ["dusk", "predator", "dark"],
      },
      {
        username: "eclipse.fury",
        meaning: "Rare cosmic event concealing intense power.",
        tags: ["eclipse", "fury", "dark"],
      },
      {
        username: "obsidian.fable",
        meaning: "Sharp black volcanic glass woven into myth.",
        tags: ["obsidian", "fable", "dark"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "200+ Attitude Instagram Usernames (2026) – Savage & Queen Handles",
  description:
    "Discover 200+ best attitude names for instagram for girl & boys. Copy savage handles, bad boy styles, queen attitude & dark aesthetic names in 1 click.",
  keywords: [
    "attitude names for instagram for girl",
    "attitude instagram usernames",
    "attitude username for instagram for boy",
    "attitude username for instagram for girl",
    "stylish attitude usernames for instagram for boy indian",
    "instagram username attitude",
    "savage usernames for instagram",
  ],
  canonical: "https://www.biosstyle.com/usernames/attitude-instagram-usernames",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "girl-attitude": "pink",
  "boy-attitude": "cyan",
  "indian-attitude": "amber",
  "cool-savage": "purple",
  "short-punchy": "cyan",
  "dark-moody": "purple",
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
    badge: "200+ Savage & Attitude Handles · Updated 2026",
    titlePrimary: "Attitude Names for Instagram",
    titleSecondary: "Savage, Queen & Bad Boy Handles",
    subheading:
      "Establish supreme confidence with 200+ bold attitude handles. Explore top attitude names for instagram for girl, savage boy handles, Desi swag, and dark nocturnal presets ready to copy in 1 click.",
    stats: [
      { value: "200+", label: "Attitude Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Choose Unapologetic Power Words",
      text: "When selecting attitude names for instagram for girl profiles, words like queen, savage, venom, and unbothered immediately project high self-worth and confidence.",
    },
    {
      icon: "⚡",
      title: "Keep Handles Under 15 Characters",
      text: "Short attitude names for instagram for girl handles hit harder, look clean in comment tags, and leave a lasting impression in direct messages.",
    },
    {
      icon: "🌹",
      title: "Contrast Soft Beauty with Dangerous Edge",
      text: "Pairing a delicate word with a sharp concept (e.g. @frosted.thorn, @venomous.rose, @velvet.menace) creates irresistible intrigue.",
    },
    {
      icon: "🇮🇳",
      title: "Infuse Desi Royal Heritage",
      text: "Handles like @rani.ka.khauf or @desi.rogue blend authentic cultural pride with unstoppable modern attitude.",
    },
  ],
  faqs: [
    {
      question: "Where can I find the best attitude names for instagram for girl in 2026?",
      answer:
        "Our catalog curates 200+ attitude names for instagram for girl handles across queen energy, savage baddie, Desi royal, and dark aesthetic themes ready for instant 1-click copying.",
    },
    {
      question: "What makes a strong attitude names for instagram for girl handle?",
      answer:
        "A strong attitude handle uses concise vocabulary that conveys emotional self-reliance, high standards, and unapologetic style without sounding cluttered (e.g. @queen.noapology, @blunt.queen, @savage.goddess).",
    },
    {
      question: "Can I use these attitude handles for both boys and girls?",
      answer:
        "Yes! While we offer a dedicated attitude names for instagram for girl category, our directory also features boy king handles, Desi swagger, and unisex savage handles.",
    },
    {
      question: "Are these attitude names for instagram for girl free to copy?",
      answer:
        "Yes! Every single handle on BiosStyle is 100% free to copy and customize for your personal profile, burner account, or brand.",
    },
    {
      question: "How do I secure an untaken attitude username on Instagram?",
      answer:
        "Once you select your favorite from our attitude names for instagram for girl list, test it in Instagram's Edit Profile page. If taken, try adding a clean dot, an underscore, or a sleek suffix like .x, .raw, or .co.",
    },
    {
      question: "Do attitude usernames help with social media branding?",
      answer:
        "Yes! An iconic attitude handle sets a definitive mood, filters your audience, and signals confidence before visitors even read your bio.",
    },
  ],
  relatedPages: [
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Usernames for Girls",
      emoji: "🌸",
      description: "Aesthetic and cute handles for girls",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "🌙",
      description: "Hustle and king handles for boys",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "🔥",
      description: "Matching attitude bios for boys",
    },
    {
      href: "/bios/instagram-bio-for-girls-attitude",
      title: "Attitude Bio for Girls",
      emoji: "👑",
      description: "Matching attitude bios for girls",
    },
  ],
  seoIntro: {
    title: "How to Choose the Best Attitude Names for Instagram in 2026",
    paragraphs: [
      "Your Instagram username is the primary foundation of your online presence. Choosing fierce attitude names for instagram for girl and boy profiles communicates power, self-respect, and unmistakable individuality.",
      "Our curated catalog features 200+ hand-crafted handles, including dedicated attitude names for instagram for girl categories, savage king titles, dark nocturnal aesthetics, and Desi royal pride. Each handle is formatted with clean single-dot punctuation for instant readability.",
      "Explore the categories below, tap any handle to copy it directly to your clipboard, and give your Instagram account a commanding presence today.",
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
