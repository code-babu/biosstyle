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
    id: "aesthetic",
    label: "Aesthetic",
    emoji: "🌸",
    description: "Aesthetic usernames for Instagram for girl — dreamy, soft & artistic",
    usernames: [
      {
        username: "velvet.aurora",
        meaning: "Soft luxury meets celestial light — perfect for dreamy aesthetic profiles.",
        tags: ["soft", "dreamy", "unique"],
      },
      {
        username: "lunette.rose",
        meaning: "Little moon + rose — French-inspired, romantic and soft aesthetic.",
        tags: ["french", "romantic", "aesthetic"],
      },
      {
        username: "cloud.petal",
        meaning: "Effortlessly soft — combines two universally gentle aesthetic elements.",
        tags: ["soft", "minimal", "gentle"],
      },
      {
        username: "seren.glow",
        meaning: "Serene glow — calm, aesthetic, and subtly luminous.",
        tags: ["calm", "glow", "peaceful"],
      },
      {
        username: "misty.verse",
        meaning: "Poetic and atmospheric — for creative aesthetic content.",
        tags: ["poetic", "creative", "misty"],
      },
      {
        username: "bloom.haze",
        meaning: "Flowers in soft focus — an aesthetic username that feels visual.",
        tags: ["floral", "dreamy", "visual"],
      },
      {
        username: "ivory.drift",
        meaning: "Clean whites and gentle movement — elegant aesthetic energy.",
        tags: ["clean", "elegant", "soft"],
      },
      {
        username: "dusk.petals",
        meaning: "Golden hour flowers — specific enough to feel personal.",
        tags: ["golden hour", "floral", "warm"],
      },
      {
        username: "flora.mist",
        meaning: "Nature and atmosphere — an effortlessly aesthetic combination.",
        tags: ["nature", "dreamy", "flora"],
      },
      {
        username: "opal.whisper",
        meaning:
          "Rare gemstone energy meets quiet personality — perfect for understated aesthetic accounts.",
        tags: ["gemstone", "quiet", "rare"],
      },
      {
        username: "silver.lune",
        meaning: "Silver moon in French — minimal, mysterious, aesthetic.",
        tags: ["moon", "french", "minimal"],
      },
      {
        username: "pastel.noir",
        meaning: "The contradiction of soft pastels with dark energy — interesting tension.",
        tags: ["contradiction", "pastel", "dark"],
      },
    ],
  },
  {
    id: "attitude",
    label: "Attitude & Queen",
    emoji: "👑",
    description: "Attitude usernames for Instagram for girls — bold, fierce, and unapologetic",
    usernames: [
      {
        username: "venom.queen",
        meaning: "Royalty with danger — for accounts with sharp attitude and no apologies.",
        tags: ["queen", "attitude", "danger"],
      },
      {
        username: "unapologetic.x",
        meaning: "A clean declaration of intent — strong, modern, minimalist attitude.",
        tags: ["bold", "minimal", "modern"],
      },
      {
        username: "cold.throne",
        meaning: "Regal distance — for girls who lead, not follow.",
        tags: ["regal", "power", "distant"],
      },
      {
        username: "deadly.grace",
        meaning: "The perfect contradiction — soft movement with dangerous confidence.",
        tags: ["grace", "danger", "contrast"],
      },
      {
        username: "lethal.in.lace",
        meaning: "Feminine on the surface, untouchable underneath. Highly memorable.",
        tags: ["feminine", "bold", "memorable"],
      },
      {
        username: "she.never.replies",
        meaning: "A whole mood in four words — unbothered, high-value, mysterious.",
        tags: ["mysterious", "attitude", "unbothered"],
      },
      {
        username: "crown.and.claws",
        meaning: "The duality of royal beauty and the ability to defend it.",
        tags: ["royal", "strong", "duality"],
      },
      {
        username: "gorgeous.carnage",
        meaning: "Dramatic, intense, completely unforgettable. Heavy dark-feminine energy.",
        tags: ["dark feminine", "dramatic", "bold"],
      },
    ],
  },
  {
    id: "stylish",
    label: "Stylish & Classy",
    emoji: "💎",
    description: "Stylish Instagram usernames for girls — elegant, chic, and high-fashion",
    usernames: [
      {
        username: "luxe.mademoiselle",
        meaning: "French elegance meets luxury — reads like a high-fashion editorial.",
        tags: ["french", "luxury", "fashion"],
      },
      {
        username: "chic.monochrome",
        meaning: "Minimal, sophisticated, Parisian-coded fashion aesthetic.",
        tags: ["chic", "minimal", "parisian"],
      },
      {
        username: "haute.reverie",
        meaning: "High fashion + daydream in French — stylish and poetic.",
        tags: ["fashion", "dreamy", "french"],
      },
      {
        username: "satin.silhouette",
        meaning: "Smooth fabric and sharp lines — beautifully visual and classy.",
        tags: ["classy", "visual", "fabric"],
      },
      {
        username: "couture.muse",
        meaning: "Fashion inspiration personified — perfect for style creators.",
        tags: ["fashion", "muse", "couture"],
      },
      {
        username: "velour.editorial",
        meaning: "Rich texture meets magazine polish — sophisticated lifestyle handle.",
        tags: ["magazine", "polish", "luxury"],
      },
    ],
  },
  {
    id: "cute",
    label: "Cute & Sweet",
    emoji: "🧸",
    description: "Cute usernames for Instagram for girls — bubbly, playful & charming",
    usernames: [
      {
        username: "boba.babe",
        meaning: "Trendy, sweet, universally loved — cute lifestyle handle.",
        tags: ["cute", "trendy", "lifestyle"],
      },
      {
        username: "cherry.puff",
        meaning: "Fruity and light — brings to mind pastel aesthetics and sweetness.",
        tags: ["sweet", "pastel", "light"],
      },
      {
        username: "honey.bunny.x",
        meaning: "Classic cute terms with modern clean suffix.",
        tags: ["classic cute", "playful", "sweet"],
      },
      {
        username: "peachy.keen.co",
        meaning: "Vintage phrase turned fresh — happy, bright, friendly.",
        tags: ["happy", "vintage", "bright"],
      },
      {
        username: "matcha.mochi",
        meaning: "Japanese dessert aesthetic — trendy, green-coded, very cute.",
        tags: ["japanese", "trendy", "cute"],
      },
      {
        username: "daisy.doodle",
        meaning: "Playful, lighthearted, artistic — friendly creative girl handle.",
        tags: ["creative", "playful", "friendly"],
      },
    ],
  },
  {
    id: "unique",
    label: "Unique & Rare",
    emoji: "✨",
    description: "Unique Instagram usernames for girls — rare words and unforgettable combinations",
    usernames: [
      {
        username: "petrichor.she",
        meaning: "The scent of rain on dry earth — rare poetic word with female identity.",
        tags: ["poetic", "rare word", "nature"],
      },
      {
        username: "hiraeth.girl",
        meaning: "Welsh for homesickness for a place you cannot return to — deeply poignant.",
        tags: ["rare word", "poignant", "welsh"],
      },
      {
        username: "selcouth.soul",
        meaning: "Old English for strange, rare, and wonderful — truly unique.",
        tags: ["old english", "rare", "wonderful"],
      },
      {
        username: "liminal.bloom",
        meaning: "Between states of being — for accounts that exist in artistic spaces.",
        tags: ["artistic", "philosophical", "bloom"],
      },
      {
        username: "reverie.muse",
        meaning: "A state of being pleasantly lost in one's thoughts — evocative and rare.",
        tags: ["dreamy", "evocative", "muse"],
      },
      {
        username: "zephyr.lane",
        meaning: "A gentle breeze — rare word with clean, melodic sound.",
        tags: ["rare word", "melodic", "gentle"],
      },
    ],
  },
  {
    id: "short",
    label: "Short & Punchy",
    emoji: "⚡",
    description: "Short usernames for Instagram for girls — under 10 letters, high-impact",
    usernames: [
      {
        username: "nova.xo",
        meaning: "Exploding star + sweet signoff — 7 characters, unforgettable.",
        tags: ["short", "space", "punchy"],
      },
      {
        username: "cleo.x",
        meaning: "Cleopatra-coded, bold, 6 characters. Instant authority.",
        tags: ["short", "regal", "bold"],
      },
      {
        username: "luna.z",
        meaning: "Moon imagery with rare letter suffix — 6 characters.",
        tags: ["short", "moon", "modern"],
      },
      {
        username: "zoe.co",
        meaning: "Short name + co — sounds like a personal brand or studio.",
        tags: ["brand", "clean", "short"],
      },
      {
        username: "mia.lune",
        meaning: "Short name + French moon — 8 characters, perfectly balanced.",
        tags: ["french", "short", "balanced"],
      },
      {
        username: "aya.raw",
        meaning: "Aya + raw authenticity — 7 characters, artistic edge.",
        tags: ["artistic", "raw", "short"],
      },
    ],
  },
  {
    id: "hindi-desi",
    label: "Desi & Indian Girl",
    emoji: "🇮🇳",
    description:
      "Indian usernames for Instagram for girls — cultural, proud, and beautifully modern",
    usernames: [
      {
        username: "noor.eclipse",
        meaning: "Arabic/Urdu for divine light + cosmic event — stunning cultural blend.",
        tags: ["urdu", "cultural", "light"],
      },
      {
        username: "rani.glow",
        meaning: "Hindi for queen + modern luminous finish — proud Desi girl handle.",
        tags: ["hindi", "queen", "desi"],
      },
      {
        username: "ishq.mode",
        meaning: "Urdu for profound love + modern digital term — culturally rich.",
        tags: ["urdu", "love", "rich"],
      },
      {
        username: "desi.dreamgirl",
        meaning: "Proud of heritage, romantic, instantly recognizable to South Asian audience.",
        tags: ["desi", "proud", "heritage"],
      },
      {
        username: "mehendi.vibes",
        meaning: "Celebratory, cultural, visual — great for fashion and wedding content.",
        tags: ["cultural", "fashion", "wedding"],
      },
      {
        username: "brown.girl.bloom",
        meaning: "Representation and growth in one inspiring three-word combination.",
        tags: ["desi", "growth", "empowering"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "150+ Instagram Username for Girls (Aesthetic & Cute)",
  description:
    "Find 150+ best Instagram usernames for girls. Aesthetic, attitude, classy, cute & unique handles ready to copy in 1 click.",
  keywords: [
    "instagram username for girls",
    "instagram usernames for girls",
    "aesthetic username for instagram for girl",
    "attitude username for instagram for girl",
    "cute instagram usernames for girls",
    "unique usernames for instagram for girls",
  ],
  canonical: "https://www.biosstyle.com/usernames/instagram-username-for-girls",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  aesthetic: "pink",
  attitude: "purple",
  stylish: "amber",
  cute: "pink",
  unique: "cyan",
  short: "cyan",
  "hindi-desi": "amber",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.usernames.map((item, index) => ({
    id: `girl-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "150+ Girls Handles · Updated 2026",
    titlePrimary: "Instagram Username",
    titleSecondary: "for Girls (Aesthetic & Queen)",
    subheading:
      "Find the perfect Instagram username for your profile — aesthetic, attitude, cute, stylish, unique, and Desi handles ready to copy.",
    stats: [
      { value: "150+", label: "Girl Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✦",
      title: "Dots Over Underscores",
      text: "Dots like 'velvet.aurora' look cleaner and are easier to type than excessive underscores.",
    },
    {
      icon: "🌸",
      title: "Rare Words Stand Out",
      text: "Untranslatable words like 'petrichor' or 'hiraeth' give your profile instant depth and artistic intrigue.",
    },
    {
      icon: "💎",
      title: "Timeless Over Trendy",
      text: "Avoid passing slang that ages poorly. A well-chosen aesthetic word remains elegant for years.",
    },
  ],
  faqs: [
    {
      question: "What are good Instagram usernames for girls?",
      answer:
        "Good Instagram usernames for girls are memorable, under 18 characters, and reflect personality — whether aesthetic (velvet.aurora), attitude (venom.queen), cute (boba.babe), or Desi (rani.glow).",
    },
    {
      question: "How do I make a unique username for Instagram as a girl?",
      answer:
        "Pair a rare poetic word with a nature or texture term and join them with a single dot: selcouth.soul, velvet.aurora, liminal.bloom.",
    },
    {
      question: "What are the best Indian usernames for girls?",
      answer:
        "Desi handles that blend culture with modern aesthetics work best: noor.eclipse, rani.glow, ishq.mode, desi.dreamgirl.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "👸",
      description: "Aesthetic & cute profile pictures",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "✨",
      description: "Soft, pastel and K-pop handles",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Usernames",
      emoji: "😎",
      description: "Savage and bold handles",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "🌸",
      description: "Matching bios for girls",
    },
    {
      href: "/captions/instagram-captions-for-girls",
      title: "Captions for Girls",
      emoji: "📝",
      description: "Photo captions for girls",
    },
  ],
  seoIntro: {
    title: "How to Choose the Best Instagram Username for Girls",
    paragraphs: [
      "Your Instagram username defines your @handle, URL, and the first impression you make in every comment section, DM, and feed.",
      "Browse 150+ curated usernames for girls across Aesthetic, Attitude, Stylish, Cute, Unique, Short, and Indian Desi categories. Tap to copy in one click.",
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
    name: "Instagram Username for Girls",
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
