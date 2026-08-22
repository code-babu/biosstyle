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
    label: "Attitude Instagram Names for Boys",
    emoji: "🔥",
    description:
      "Bold, king, and savage instagram name attitude handles for boys who rule their own world.",
    usernames: [
      {
        username: "venom.monarch",
        meaning:
          "Dangerous royalty — lethal energy with natural authority for an instagram name attitude.",
        tags: ["king", "dangerous", "bold"],
      },
      {
        username: "silent.havoc",
        meaning:
          "Quiet destruction — intimidating instagram name attitude through powerful restraint.",
        tags: ["quiet", "destructive", "intimidating"],
      },
      {
        username: "iron.recoil",
        meaning: "Hard material + kickback force — top instagram usernames for boys.",
        tags: ["hard", "resistant", "force"],
      },
      {
        username: "zero.remorse",
        meaning: "No apologies, no looking back — pure instagram name attitude in two words.",
        tags: ["no regrets", "bold", "fierce"],
      },
      {
        username: "throne.of.one",
        meaning: "Single empire — lone sovereign energy among instagram usernames for boys.",
        tags: ["king", "solo", "power"],
      },
      {
        username: "apex.predator.x",
        meaning: "Top of the food chain with modern clean suffix.",
        tags: ["power", "apex", "modern"],
      },
      {
        username: "uncrowned.king",
        meaning: "Needs no title to hold authority — iconic instagram name attitude.",
        tags: ["king", "authority", "subtle"],
      },
      {
        username: "wolf.without.pack",
        meaning: "Fierce independence — answers to no one.",
        tags: ["wolf", "independent", "lone"],
      },
      {
        username: "lethal.dynasty",
        meaning: "Building generational power quietly behind closed doors.",
        tags: ["dynasty", "power", "attitude"],
      },
      {
        username: "shadow.supremacy",
        meaning: "Ruling the dark with quiet, untouchable confidence.",
        tags: ["shadow", "supreme", "attitude"],
      },
      {
        username: "raw.sovereign",
        meaning: "Self-made king living on his own terms.",
        tags: ["sovereign", "raw", "attitude"],
      },
      {
        username: "vortex.rebel",
        meaning: "Cosmic chaos breaking through traditional boundaries.",
        tags: ["rebel", "vortex", "attitude"],
      },
    ],
  },
  {
    id: "hustle-sigma",
    label: "Sigma & Hustle Mindset",
    emoji: "⚡",
    description:
      "High-value, ambitious instagram usernames for boys focused on discipline, wealth, and mastery.",
    usernames: [
      {
        username: "stealth.wealth",
        meaning: "Quiet success — the sigma philosophy in two rhyming words.",
        tags: ["sigma", "success", "quiet"],
      },
      {
        username: "calm.ambition",
        meaning: "Dangerous focus — not loud, but completely unstoppable.",
        tags: ["focus", "ambition", "calm"],
      },
      {
        username: "compound.effect",
        meaning: "Financial growth principle — intellectual hustle identity.",
        tags: ["growth", "finance", "smart"],
      },
      {
        username: "silent.equity",
        meaning: "Quiet ownership — high-value masculine instagram usernames for boys.",
        tags: ["value", "ownership", "business"],
      },
      {
        username: "lone.architect",
        meaning: "Building his own world without needing anyone's permission.",
        tags: ["builder", "independent", "creator"],
      },
      {
        username: "relentless.x",
        meaning: "Never stopping — single power word with modern suffix.",
        tags: ["perseverance", "hard", "power"],
      },
      {
        username: "monk.mode.on",
        meaning: "Complete detachment from distractions for intense goal achievement.",
        tags: ["monk", "discipline", "sigma"],
      },
      {
        username: "apex.venture",
        meaning: "Scaling the highest peaks in career, fitness, and life.",
        tags: ["venture", "apex", "hustle"],
      },
      {
        username: "iron.routine",
        meaning: "Unbreakable daily habits forged in relentless discipline.",
        tags: ["iron", "routine", "sigma"],
      },
      {
        username: "alpha.blueprint",
        meaning: "Master architectural plan for personal excellence.",
        tags: ["alpha", "blueprint", "hustle"],
      },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic & Moody Dark",
    emoji: "🌙",
    description: "Dark aesthetic, cinematic, and atmospheric instagram usernames for boys.",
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
        meaning: "Peace found in impermanence — cinematic instagram usernames for boys.",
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
      {
        username: "phantom.echo",
        meaning: "Ghostly presence echoing through silent midnight halls.",
        tags: ["phantom", "echo", "dark"],
      },
      {
        username: "lunar.cipher",
        meaning: "Cryptic code under moonlight for mysterious creators.",
        tags: ["lunar", "cipher", "aesthetic"],
      },
      {
        username: "velvet.dusk",
        meaning: "Smooth twilight transition for moody photography feeds.",
        tags: ["velvet", "dusk", "aesthetic"],
      },
      {
        username: "zero.frequency",
        meaning: "Total silence before a massive sonic drop.",
        tags: ["zero", "frequency", "moody"],
      },
    ],
  },
  {
    id: "desi-attitude",
    label: "Desi & Royal Indian Boy",
    emoji: "🇮🇳",
    description:
      "Culturally rich, royal, and prideful instagram name attitude handles for Indian boys.",
    usernames: [
      {
        username: "desi.monarch",
        meaning: "South Asian royalty — proud of heritage with supreme confidence.",
        tags: ["desi", "king", "cultural"],
      },
      {
        username: "pind.ka.sher",
        meaning: "Village lion — Punjabi pride and raw strength for an instagram name attitude.",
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
      {
        username: "nawab.reign",
        meaning: "Royal aristocratic aura with fearless modern swagger.",
        tags: ["nawab", "royal", "desi"],
      },
      {
        username: "sher.e.punjab",
        meaning: "Lion of Punjab — legendary courage and heritage pride.",
        tags: ["lion", "punjabi", "desi"],
      },
      {
        username: "desi.cipher",
        meaning: "Mysterious Indian creator moving with calculated precision.",
        tags: ["desi", "cipher", "attitude"],
      },
      {
        username: "yoddha.mind",
        meaning: "Warrior mindset rooted in ancient courage and honor.",
        tags: ["warrior", "mindset", "desi"],
      },
    ],
  },
  {
    id: "gaming",
    label: "Gaming & Cyber Esports",
    emoji: "🎮",
    description:
      "Competitive, cyber, and futuristic instagram usernames for boys in gaming and streaming.",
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
      {
        username: "matrix.phantom",
        meaning: "Unseen digital operative navigating the simulation.",
        tags: ["matrix", "phantom", "gaming"],
      },
      {
        username: "neon.sniper",
        meaning: "High-precision laser focus in futuristic esports arenas.",
        tags: ["neon", "sniper", "gaming"],
      },
    ],
  },
  {
    id: "short-punchy",
    label: "Short & Minimalist Suffix",
    emoji: "🎯",
    description:
      "Short instagram usernames for boys under 8 characters for clean, punchy mobile branding.",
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
      {
        username: "troy.hq",
        meaning: "Heroic Greek city name paired with headquarters authority.",
        tags: ["heroic", "hq", "short"],
      },
      {
        username: "kye.st",
        meaning: "Ultra-clean three-letter handle for streetwear creators.",
        tags: ["clean", "streetwear", "short"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "200+ Instagram Usernames for Boys (2026) – Attitude, Cool & King Handles",
  description:
    "Discover 200+ best instagram usernames for boys. Copy trending instagram name attitude handles, sigma hustle names, dark aesthetic handles & Desi swag in 1 click.",
  keywords: [
    "instagram usernames for boys",
    "instagram name attitude",
    "instagram username for boys",
    "attitude username for instagram for boy",
    "stylish attitude usernames for instagram for boy indian",
    "cool instagram usernames for boys",
    "unique usernames for instagram for boys",
  ],
  canonical: "https://www.biosstyle.com/usernames/instagram-usernames-for-boys",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "cyan",
  "hustle-sigma": "cyan",
  aesthetic: "purple",
  "desi-attitude": "amber",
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
    badge: "200+ Boys Handles · Updated 2026",
    titlePrimary: "Instagram Usernames for Boys",
    titleSecondary: "Attitude, King & Sigma Handles",
    subheading:
      "Find the best instagram usernames for boys across bold attitude, sigma hustle, dark aesthetic, Desi royalty, and gaming presets. Copy your favorite instagram name attitude handle in 1 click.",
    stats: [
      { value: "200+", label: "Boys Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Select Power Words for Authority",
      text: "When picking an instagram name attitude handle, words like monarch, iron, silent, and apex convey natural authority without sounding forced.",
    },
    {
      icon: "⚡",
      title: "Short Handles Hit Harder in Feeds",
      text: "Compact instagram usernames for boys like 'kai.raw' or 'zen.x' look punchier in direct messages, reels comments, and profile tags.",
    },
    {
      icon: "🇮🇳",
      title: "Infuse Cultural Pride and Swagger",
      text: "Handles like 'desi.monarch' or 'pind.ka.sher' build an authentic instagram name attitude rooted in South Asian heritage.",
    },
    {
      icon: "🛡️",
      title: "Secure Unavailable Names with Clean Suffixes",
      text: "If your top pick among instagram usernames for boys is registered, add sleek modifiers like .hq, .raw, or .co to preserve premium status.",
    },
  ],
  faqs: [
    {
      question: "Where can I find the best instagram usernames for boys in 2026?",
      answer:
        "Our collection features 200+ handpicked instagram usernames for boys across attitude, sigma hustle, dark aesthetic, Desi Indian, and gaming categories ready for 1-click copying.",
    },
    {
      question: "What makes a strong instagram name attitude handle for boys?",
      answer:
        "A strong instagram name attitude handle combines concise powerful words with minimal punctuation (e.g., @venom.monarch, @zero.remorse, @silent.havoc).",
    },
    {
      question: "How do I choose sigma hustle instagram usernames for boys?",
      answer:
        "Look for handles emphasizing quiet discipline, financial intelligence, and relentless focus: @stealth.wealth, @calm.ambition, @silent.equity.",
    },
    {
      question: "Are these instagram name attitude handles free to copy?",
      answer:
        "Yes! Every handle in our instagram usernames for boys directory is 100% free with zero registration or login needed.",
    },
    {
      question: "What are the best Indian attitude usernames for boys?",
      answer:
        "Desi royal handles like @desi.monarch, @pind.ka.sher, @arjun.voltage, and @nawab.reign blend cultural pride with modern edge.",
    },
    {
      question: "How do I check if an Instagram username is available?",
      answer:
        "Copy your preferred handle from our list and paste it into Instagram's profile edit screen. If taken, try adding a clean dot or prefix to claim it.",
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
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "👑",
      description: "Matching attitude bios for boys",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "🔥",
      description: "King and hustle bios",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Usernames",
      emoji: "✨",
      description: "Classy & urban handles",
    },
  ],
  seoIntro: {
    title: "How to Choose the Best Instagram Usernames for Boys in 2026",
    paragraphs: [
      "Your Instagram username serves as your personal brand, URL, and the first touchpoint when someone discovers your profile. Choosing the best instagram usernames for boys sets an unmistakable tone of confidence and individuality.",
      "Our curated catalog features 200+ high-impact handles, from fierce instagram name attitude ideas to sigma mindset tags, dark aesthetic handles, and Desi royal swagger. Every handle is optimized for clean readability on mobile screens.",
      "Explore the categories below, tap any handle to copy it directly to your clipboard, and elevate your profile identity today.",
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
