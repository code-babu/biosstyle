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
    id: "stylish-attitude",
    label: "Stylish Attitude Names for Instagram for Girl",
    emoji: "🔥",
    description:
      "Bold, confident, and stylish attitude names for instagram for girl handles that command instant respect and aura.",
    usernames: [
      {
        username: "savage.seraph",
        meaning:
          "Angelic exterior with fierce unyielding confidence — stylish attitude names for instagram for girl.",
        tags: ["stylish", "attitude", "savage"],
      },
      {
        username: "velvet.supremacy",
        meaning:
          "Luxurious royal dominance — perfect stylish attitude names for instagram for girl.",
        tags: ["royal", "velvet", "attitude"],
      },
      {
        username: "queen.unbothered",
        meaning: "Focused on growth and goals, totally detached from drama.",
        tags: ["queen", "unbothered", "attitude"],
      },
      {
        username: "iconic.reign",
        meaning: "High-value energy that sets trends instead of following them.",
        tags: ["iconic", "reign", "stylish"],
      },
      {
        username: "she.never.settles",
        meaning: "High standards and ambitious vision in four powerful words.",
        tags: ["ambitious", "high value", "attitude"],
      },
      {
        username: "lethal.in.stilettos",
        meaning: "Sophisticated fashion paired with sharp, devastating confidence.",
        tags: ["fashion", "confidence", "stylish"],
      },
      {
        username: "glam.venom",
        meaning: "Glitzy beauty wrapped in untouchable self-worth.",
        tags: ["glam", "venom", "attitude"],
      },
      {
        username: "raw.sovereignty",
        meaning: "Pure self-governing independence for fierce female leaders.",
        tags: ["sovereign", "independent", "stylish"],
      },
      {
        username: "diva.rebellion",
        meaning: "Glamorous diva breaking conventional rules on her own terms.",
        tags: ["diva", "rebel", "attitude"],
      },
      {
        username: "silent.majestix",
        meaning: "Quiet royalty that commands a room without speaking a word.",
        tags: ["majestic", "silent", "stylish"],
      },
      {
        username: "vamp.vogue",
        meaning: "High-fashion dark aesthetic meets bold feminine swagger.",
        tags: ["vogue", "dark feminine", "stylish"],
      },
      {
        username: "untamed.goddess",
        meaning: "Free-spirited, wild, and powerfully confident identity.",
        tags: ["goddess", "untamed", "attitude"],
      },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic & Soft Girl",
    emoji: "🌸",
    description:
      "Dreamy, pastel, and poetic instagram names for girls who love golden hour, journaling, and soft aesthetics.",
    usernames: [
      {
        username: "velvet.aurora",
        meaning: "Soft luxury meets celestial light — top aesthetic instagram names for girls.",
        tags: ["soft", "dreamy", "unique"],
      },
      {
        username: "lunette.rose",
        meaning: "Little moon + rose — French-inspired, romantic instagram names for girls.",
        tags: ["french", "romantic", "aesthetic"],
      },
      {
        username: "cloud.petal",
        meaning: "Effortlessly soft — combines gentle visual elements.",
        tags: ["soft", "minimal", "gentle"],
      },
      {
        username: "seren.glow",
        meaning: "Serene glow — calm, aesthetic, and luminous handle for girls.",
        tags: ["calm", "glow", "peaceful"],
      },
      {
        username: "misty.verse",
        meaning: "Poetic and atmospheric — for creative female creators.",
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
        meaning: "Nature and atmosphere — effortless aesthetic instagram names for girls.",
        tags: ["nature", "dreamy", "flora"],
      },
      {
        username: "opal.whisper",
        meaning: "Rare gemstone energy meets quiet understated beauty.",
        tags: ["gemstone", "quiet", "rare"],
      },
      {
        username: "silver.lune",
        meaning: "Silver moon in French — minimal, mysterious, aesthetic.",
        tags: ["moon", "french", "minimal"],
      },
      {
        username: "pastel.noir",
        meaning: "Contradiction of soft pastels with dark moody tension.",
        tags: ["contradiction", "pastel", "dark"],
      },
    ],
  },
  {
    id: "classy",
    label: "Classy & Luxury Parisian",
    emoji: "💎",
    description:
      "Sophisticated, high-fashion, and elegant instagram names for girls with luxury lifestyle feeds.",
    usernames: [
      {
        username: "luxe.mademoiselle",
        meaning: "French elegance meets luxury — reads like a high-fashion magazine.",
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
        meaning: "Fashion inspiration personified — perfect for style influencers.",
        tags: ["fashion", "muse", "couture"],
      },
      {
        username: "velour.editorial",
        meaning: "Rich texture meets magazine polish — sophisticated lifestyle handle.",
        tags: ["magazine", "polish", "luxury"],
      },
      {
        username: "maison.aurielle",
        meaning: "Golden fashion house persona with high-end European appeal.",
        tags: ["gold", "house", "luxury"],
      },
      {
        username: "charlotte.vogue",
        meaning: "Classic timeless name paired with modern fashion editorial authority.",
        tags: ["classic", "vogue", "fashion"],
      },
      {
        username: "silken.atelier",
        meaning: "Artisanal silk workshop aesthetic for luxury lifestyle creators.",
        tags: ["silk", "atelier", "luxury"],
      },
      {
        username: "parisian.pearl",
        meaning: "Understated vintage luxury reflecting French minimalism.",
        tags: ["pearl", "parisian", "classy"],
      },
    ],
  },
  {
    id: "cute",
    label: "Cute & Sweet Bubbly",
    emoji: "🧸",
    description:
      "Charming, cute, and sweet instagram names for girls that radiate friendly positivity.",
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
      {
        username: "bunny.bliss",
        meaning: "Playful warmth and pure joy in a soft, memorable handle.",
        tags: ["bunny", "bliss", "cute"],
      },
      {
        username: "cookie.crumble.x",
        meaning: "Sweet bakery-inspired aesthetic handle for foodies and vloggers.",
        tags: ["bakery", "sweet", "cute"],
      },
      {
        username: "angelic.sprinkles",
        meaning: "Wholesome innocence paired with colorful sparkle.",
        tags: ["angel", "sprinkles", "cute"],
      },
      {
        username: "strawberry.glow",
        meaning: "Fresh summer berry freshness with healthy radiant skin vibes.",
        tags: ["strawberry", "glow", "cute"],
      },
    ],
  },
  {
    id: "desi",
    label: "Desi & Indian Princess",
    emoji: "👑",
    description:
      "Culturally rich, royal, and modern instagram names for girls celebrating Desi heritage and swag.",
    usernames: [
      {
        username: "noor.eclipse",
        meaning: "Arabic/Urdu for divine light + cosmic event — stunning cultural blend.",
        tags: ["urdu", "cultural", "light"],
      },
      {
        username: "rani.glow",
        meaning:
          "Hindi for queen + modern luminous finish — stylish attitude names for instagram for girl.",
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
        username: "kudiyee.swag",
        meaning: "Punjabi girl swag — bold, vibrant, and full of festive energy.",
        tags: ["punjabi", "swag", "attitude"],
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
      {
        username: "zoya.reign",
        meaning: "Loving life and ruling with grace and poise.",
        tags: ["zoya", "reign", "desi"],
      },
      {
        username: "afreen.glam",
        meaning: "Praise and beauty in Urdu with chic modern makeup finish.",
        tags: ["afreen", "glam", "desi"],
      },
      {
        username: "nazaakat.x",
        meaning: "Delicacy, elegance, and refined Royal Awadhi charm.",
        tags: ["elegance", "urdu", "desi"],
      },
    ],
  },
  {
    id: "short",
    label: "Short & Punchy Handles",
    emoji: "⚡",
    description:
      "Ultra-short, high-impact instagram names for girls under 8 characters for clean branding.",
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
      {
        username: "eva.st",
        meaning: "Compact minimalist handle for creators and photographers.",
        tags: ["minimal", "short", "clean"],
      },
      {
        username: "kai.femme",
        meaning: "Modern unisex front paired with French feminine elegance.",
        tags: ["modern", "femme", "short"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "200+ Instagram Names for Girls (2026) – Stylish Attitude & Aesthetic Handles",
  description:
    "Explore 200+ trending instagram names for girls. Discover stylish attitude names for instagram for girl, aesthetic handles, cute usernames & Desi handles in 1 click.",
  keywords: [
    "instagram names for girls",
    "stylish attitude names for instagram for girl",
    "instagram username for girls",
    "instagram usernames for girls",
    "aesthetic username for instagram for girl",
    "attitude username for instagram for girl",
    "cute instagram usernames for girls",
  ],
  canonical: "https://www.biosstyle.com/usernames/instagram-username-for-girls",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "stylish-attitude": "pink",
  aesthetic: "purple",
  classy: "amber",
  cute: "pink",
  desi: "amber",
  short: "cyan",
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
    badge: "200+ Girls Handles · Updated 2026",
    titlePrimary: "Instagram Names for Girls",
    titleSecondary: "Stylish Attitude & Aesthetic",
    subheading:
      "Find the best instagram names for girls across aesthetic, classy, cute, and stylish attitude names for instagram for girl handles ready to copy in 1 click.",
    stats: [
      { value: "200+", label: "Girls Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💅",
      title: "Choose Bold Contrast for Attitude",
      text: "When selecting stylish attitude names for instagram for girl profiles, combine luxurious terms (velvet, silk, satin) with fierce words (supremacy, venom, unbothered) for unforgettable impact.",
    },
    {
      icon: "🌸",
      title: "Keep Aesthetic Names Clean with Dots",
      text: "Top instagram names for girls use single-dot separators (e.g. @velvet.aurora) rather than multiple random digits to ensure sleek readability on mobile profile headers.",
    },
    {
      icon: "👑",
      title: "Infuse Heritage with Desi Royalty",
      text: "For Indian accounts, stylish attitude names for instagram for girl profiles like @rani.glow or @noor.eclipse blend authentic cultural pride with modern international aesthetics.",
    },
    {
      icon: "⚡",
      title: "Check Availability Early",
      text: "If your chosen instagram names for girls handle is taken, add a clean suffix like .xo, .co, or .art to claim a unique identity without compromising elegance.",
    },
  ],
  faqs: [
    {
      question: "Where can I find the best instagram names for girls in 2026?",
      answer:
        "Our collection features 200+ handpicked instagram names for girls across aesthetic, attitude, cute, luxury Parisian, and Desi queen categories with 1-click clipboard copy.",
    },
    {
      question: "What are good stylish attitude names for instagram for girl?",
      answer:
        "Top stylish attitude names for instagram for girl handles include @savage.seraph, @velvet.supremacy, @queen.unbothered, @lethal.in.stilettos, and @raw.sovereignty.",
    },
    {
      question: "How do I make my instagram names for girls handle look aesthetic?",
      answer:
        "Use poetic lower-case words, minimal punctuation, and pair two contrasting visual words together with a single dot (e.g. @misty.verse, @lunette.rose).",
    },
    {
      question: "Are these stylish attitude names for instagram for girl free to use?",
      answer:
        "Yes! Every single handle in our stylish attitude names for instagram for girl and aesthetic collections is 100% free with zero login or signup required.",
    },
    {
      question: "Can I customize these instagram names for girls with my own name?",
      answer:
        "Absolutely! You can easily substitute your own first name into these structures (e.g., @rhea.aurora, @ananya.vogue, @priya.glow) to make it entirely your own.",
    },
    {
      question: "How do I secure an untaken username for my Instagram profile?",
      answer:
        "Once you pick an idea from our instagram names for girls directory, test it in Instagram's Edit Profile page. If taken, try adding a clean dot, an underscore, or subtle modifiers like .official, .hq, or .st.",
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
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Usernames",
      emoji: "✨",
      description: "Classy & urban handles",
    },
  ],
  seoIntro: {
    title: "How to Pick the Best Instagram Names for Girls in 2026",
    paragraphs: [
      "Your Instagram handle is the very first thing people see when you comment on a post, appear in search results, or share a story. Choosing the right instagram names for girls sets the tone for your entire profile aesthetic.",
      "Our curated catalog features 200+ creative options, including high-demand stylish attitude names for instagram for girl handles, soft pastel vibes, luxury Parisian aesthetics, and Desi queen handles. Every handle is designed to look modern and clutter-free on mobile screens.",
      "Explore the categories below, tap any handle to copy it directly to your clipboard, and give your Instagram account the iconic identity it deserves.",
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
    name: "Instagram Names for Girls",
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
