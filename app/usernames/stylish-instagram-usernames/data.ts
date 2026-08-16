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
    id: "classy",
    label: "Classy Stylish",
    emoji: "💼",
    description: "Stylish username for Instagram with polished, premium, and timeless energy.",
    usernames: [
      {
        username: "polished.silk",
        meaning: "Smooth luxury that feels effortless and refined.",
        tags: ["luxury", "refined", "stylish"],
      },
      {
        username: "velvet.expert",
        meaning: "Softness paired with mastery and confident style.",
        tags: ["soft", "expert", "premium"],
      },
      {
        username: "urban.vern",
        meaning: "City sophistication with a quietly stylish presence.",
        tags: ["urban", "sophisticated", "modern"],
      },
      {
        username: "minted.muse",
        meaning: "Fresh inspiration with a premium fresh brand tone.",
        tags: ["fresh", "inspired", "stylish"],
      },
      {
        username: "luxe.moment",
        meaning: "A single instant that feels expensive and stylish.",
        tags: ["luxury", "moment", "elegant"],
      },
      {
        username: "cashmere.mode",
        meaning: "Comfortable yet expensive style energy.",
        tags: ["comfortable", "expensive", "fashion"],
      },
      {
        username: "statuesque.x",
        meaning: "Strong, graceful, and unmistakably stylish.",
        tags: ["graceful", "strong", "stylish"],
      },
      {
        username: "city.royal",
        meaning: "Modern city life with a regal stylish twist.",
        tags: ["royal", "modern", "city"],
      },
    ],
  },
  {
    id: "short",
    label: "Short Stylish",
    emoji: "⚡",
    description: "Instagram style username ideas that are short, sleek, and easy to remember.",
    usernames: [
      {
        username: "muse.x",
        meaning: "Minimal and stylish with an artistic touch.",
        tags: ["minimal", "artsy", "short"],
      },
      {
        username: "belle.v",
        meaning: "Pretty, short, and elegant with a strong signature.",
        tags: ["pretty", "compact", "elegant"],
      },
      {
        username: "haze.q",
        meaning: "Soft mystery in a concise, stylish package.",
        tags: ["mysterious", "short", "soft"],
      },
      {
        username: "noir.z",
        meaning: "Dark, stylish, and memorable in one short handle.",
        tags: ["dark", "stylish", "memorable"],
      },
      {
        username: "rue.l",
        meaning: "French mood with a sleek aesthetic finish.",
        tags: ["french", "sleek", "short"],
      },
      {
        username: "sky.d",
        meaning: "Open, airy style made tiny and powerful.",
        tags: ["open", "airy", "concise"],
      },
      {
        username: "jade.k",
        meaning: "Gem-inspired stylish username with an easy edge.",
        tags: ["gemstone", "edge", "short"],
      },
      {
        username: "luna.b",
        meaning: "Moonlit style that stays small and strong.",
        tags: ["lunar", "strong", "concise"],
      },
    ],
  },
  {
    id: "urban",
    label: "Urban Style",
    emoji: "🚦",
    description: "Instagram username style ideas with streetwear, city, and modern vibe energy.",
    usernames: [
      {
        username: "metro.rose",
        meaning: "City floral mixed with modern street polish.",
        tags: ["city", "floral", "modern"],
      },
      {
        username: "neon.chic",
        meaning: "Bright city lights with polished style.",
        tags: ["neon", "city", "stylish"],
      },
      {
        username: "pavement.glow",
        meaning: "Street-level mood with a subtle glow.",
        tags: ["street", "glow", "moody"],
      },
      {
        username: "avenue.luxe",
        meaning: "Avenue confidence with premium sophistication.",
        tags: ["premium", "city", "bold"],
      },
      {
        username: "district.fable",
        meaning: "Urban life wrapped in modern storytelling.",
        tags: ["urban", "story", "fresh"],
      },
      {
        username: "concrete.bloom",
        meaning: "Growth in unexpected city places.",
        tags: ["resilient", "bloom", "urban"],
      },
      {
        username: "downtown.muse",
        meaning: "Inspiration pulled straight from street style.",
        tags: ["downtown", "muse", "style"],
      },
      {
        username: "highline.silk",
        meaning: "Elevated urban living with smooth texture.",
        tags: ["elevated", "smooth", "chic"],
      },
    ],
  },
  {
    id: "artsy",
    label: "Artsy Style",
    emoji: "🎨",
    description: "Stylish Instagram usernames with artistic, creative, and bohemian charm.",
    usernames: [
      {
        username: "palette.muse",
        meaning: "Creative color palette meets personal inspiration.",
        tags: ["palette", "art", "muse"],
      },
      {
        username: "canvas.whisper",
        meaning: "Soft creative energy painted into two words.",
        tags: ["canvas", "soft", "art"],
      },
      {
        username: "studio.noir",
        meaning: "Dark, moody atelier vibes for creative profiles.",
        tags: ["studio", "dark", "creative"],
      },
      {
        username: "ink.and.silk",
        meaning: "Writer's depth combined with tactile luxury.",
        tags: ["writer", "luxury", "poetic"],
      },
      {
        username: "atelier.glow",
        meaning: "Workshop warmth with luminous polish.",
        tags: ["french", "creative", "glow"],
      },
      {
        username: "sculpt.fable",
        meaning: "Form and narrative carved with style.",
        tags: ["sculpture", "story", "creative"],
      },
    ],
  },
  {
    id: "editorial",
    label: "Editorial & High Fashion",
    emoji: "📸",
    description: "High fashion editorial usernames for chic and curated Instagram feeds.",
    usernames: [
      {
        username: "vogue.drifter",
        meaning: "Fashion magazine mood with easy movement.",
        tags: ["fashion", "vogue", "chic"],
      },
      {
        username: "haute.cadence",
        meaning: "High rhythm and Parisian-inspired style.",
        tags: ["french", "fashion", "rhythm"],
      },
      {
        username: "couture.silence",
        meaning: "High fashion that speaks without noise.",
        tags: ["couture", "quiet", "fashion"],
      },
      {
        username: "editorial.haze",
        meaning: "Magazine polish bathed in soft lighting.",
        tags: ["magazine", "soft", "chic"],
      },
      {
        username: "monochrome.belle",
        meaning: "Black and white beauty with timeless grace.",
        tags: ["minimal", "beauty", "classic"],
      },
      {
        username: "parisian.dusk",
        meaning: "French evening elegance in two words.",
        tags: ["french", "evening", "style"],
      },
    ],
  },
  {
    id: "bold",
    label: "Bold & Iconic",
    emoji: "⚡",
    description: "Bold, iconic usernames that command attention and define personal brand.",
    usernames: [
      {
        username: "iconic.stride",
        meaning: "Walking with undeniable confidence and poise.",
        tags: ["iconic", "confidence", "bold"],
      },
      {
        username: "sterling.aura",
        meaning: "Silver-grade brilliance with magnetic presence.",
        tags: ["silver", "aura", "magnetic"],
      },
      {
        username: "apex.elegance",
        meaning: "Peak refinement that stands above the crowd.",
        tags: ["peak", "refinement", "stylish"],
      },
      {
        username: "majestic.tone",
        meaning: "Royal sound and presence in every interaction.",
        tags: ["royal", "presence", "bold"],
      },
      {
        username: "vanguard.chic",
        meaning: "Leading the trend with modern elegance.",
        tags: ["leader", "chic", "modern"],
      },
      {
        username: "luminary.style",
        meaning: "A guiding light of fashion and creativity.",
        tags: ["luminary", "fashion", "creative"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "Stylish Instagram Usernames (2026) — 50+ Classy, Urban & Editorial Ideas",
  description:
    "Stylish Instagram usernames for classy profiles, urban streetwear, artsy handles, and editorial high-fashion aesthetics. 50+ ideas ready to copy.",
  keywords: [
    "stylish instagram usernames",
    "stylish username for instagram",
    "classy instagram usernames",
    "urban style usernames",
    "editorial instagram usernames",
    "aesthetic stylish usernames",
  ],
  canonical: "https://www.biosstyle.com/usernames/stylish-instagram-usernames",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  classy: "amber",
  short: "cyan",
  urban: "purple",
  artsy: "pink",
  editorial: "amber",
  bold: "cyan",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "amber",
  items: cat.usernames.map((item, index) => ({
    id: `sty-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "50+ Classy & Stylish Handles · Updated 2026",
    titlePrimary: "Stylish Instagram",
    titleSecondary: "Usernames & Classy Ideas",
    subheading:
      "Curate your digital brand with 50+ classy, urban streetwear, artsy, and high-fashion editorial usernames ready to copy.",
    stats: [
      { value: "50+", label: "Stylish Handles" },
      { value: `${categories.length}`, label: "Styles" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💼",
      title: "Use Luxury Vocabulary",
      text: "Words like silk, cashmere, velvet, and luxe add instant editorial polish to your handle.",
    },
    {
      icon: "⚡",
      title: "Clean Dot Separators",
      text: "Dots (polished.silk) look significantly sleeker and more editorial than underscores or numbers.",
    },
    {
      icon: "🎨",
      title: "Match Feed Aesthetics",
      text: "Ensure your stylish handle matches the color palette and mood of your Instagram feed.",
    },
  ],
  faqs: [
    {
      question: "What is a stylish username for Instagram?",
      answer:
        "A stylish username for Instagram blends luxury, fashion, or modern urban vocabulary to create a sleek and polished personal brand.",
    },
    {
      question: "How do I make my username look high-fashion?",
      answer:
        "Use French terms (atelier, haute, reverie), luxury fabrics (cashmere, silk), or minimal letter pairs (muse.x, noir.z).",
    },
    {
      question: "Are short stylish usernames better?",
      answer:
        "Yes, short handles under 10 characters are memorable, easy to tag in comments, and look clean across mobile screens.",
    },
  ],
  relatedPages: [
    {
      href: "/bios/instagram-stylish-bio",
      title: "Instagram Stylish Bio",
      emoji: "✨",
      description: "Matching stylish bios",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "🌸",
      description: "Soft aesthetic handles",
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
    title: "How to Build a Classy & Stylish Instagram Username",
    paragraphs: [
      "A stylish username creates an aura of elegance and luxury from the very first glance, making your account feel like a curated brand.",
      "Explore 50+ stylish usernames across Classy, Short, Urban, Artsy, Editorial, and Bold categories. Copy with one tap.",
    ],
  },
  contentType: "username",
  accentColor: "amber",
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
    name: "Stylish Instagram Usernames",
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
