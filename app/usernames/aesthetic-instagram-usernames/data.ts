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
    id: "classic",
    label: "Classic Aesthetic",
    emoji: "🎨",
    description: "Classic aesthetic usernames for Instagram with soft, poetic word pairings.",
    usernames: [
      {
        username: "velvet.dawn",
        meaning: "Luxury texture meets morning light — a classic aesthetic username.",
        tags: ["soft", "classic", "poetic"],
      },
      {
        username: "moonlit.petal",
        meaning: "Nighttime glow + floral softness — elegant and floating.",
        tags: ["night", "floral", "soft"],
      },
      {
        username: "pastel.noir",
        meaning: "Light palette with dark contrast — instantly memorable aesthetic energy.",
        tags: ["contrast", "pastel", "moody"],
      },
      {
        username: "cloud.silk",
        meaning: "Soft clouds and smooth fabric — minimal and dreamy.",
        tags: ["dreamy", "clean", "soft"],
      },
      {
        username: "haze.rose",
        meaning: "Foggy atmosphere paired with a rose — hazy beauty in two words.",
        tags: ["hazy", "floral", "mood"],
      },
      {
        username: "aura.fawn",
        meaning: "Warm glow with gentle animal color — soft, cozy, and aesthetic.",
        tags: ["warm", "gentle", "cozy"],
      },
      {
        username: "silk.moon",
        meaning: "Luxurious texture + celestial mood — graceful and elegant.",
        tags: ["luxury", "celestial", "elegant"],
      },
      {
        username: "luna.pearl",
        meaning: "Moon and gemstone together for soft, feminine aesthetic.",
        tags: ["moon", "gemstone", "soft"],
      },
    ],
  },
  {
    id: "soft",
    label: "Soft Aesthetic",
    emoji: "☁️",
    description: "Soft aesthetic usernames for Instagram with cozy, pastel, and delicate vibes.",
    usernames: [
      {
        username: "cotton.muse",
        meaning: "Fluffy softness + creativity — gentle and approachable.",
        tags: ["soft", "creative", "gentle"],
      },
      {
        username: "lavender.glow",
        meaning: "Calming purple hue + light — tranquil and aesthetic.",
        tags: ["calming", "purple", "tranquil"],
      },
      {
        username: "peachy.dream",
        meaning: "Warm fruit color + dreamlike quality — sweet and aesthetic.",
        tags: ["sweet", "dreamy", "aesthetic"],
      },
      {
        username: "hush.bloom",
        meaning: "Quiet growth — understated and pretty.",
        tags: ["quiet", "floral", "understated"],
      },
      {
        username: "cream.cloud",
        meaning: "Soft neutral tone paired with airy sky imagery.",
        tags: ["neutral", "airy", "cozy"],
      },
      {
        username: "satin.tea",
        meaning: "Smooth texture + warm comfort — cozy but polished.",
        tags: ["smooth", "warm", "polished"],
      },
      {
        username: "whisper.snow",
        meaning: "Quiet flakes in winter — soft, clean, and still.",
        tags: ["quiet", "winter", "clean"],
      },
      {
        username: "softy.rose",
        meaning: "A gentle nickname with romantic flower imagery.",
        tags: ["gentle", "romantic", "cute"],
      },
    ],
  },
  {
    id: "short",
    label: "Short Aesthetic",
    emoji: "⚡",
    description:
      "Short aesthetic usernames for Instagram that are punchy, memorable, and easy to tag.",
    usernames: [
      {
        username: "lila.x",
        meaning: "Short and modern with a spunky aesthetic twist.",
        tags: ["short", "modern", "aesthetic"],
      },
      {
        username: "muse.b",
        meaning: "Minimal, artistic, and easy to remember.",
        tags: ["short", "artistic", "memorable"],
      },
      {
        username: "sky.mo",
        meaning: "Open-air feeling in a simple handle.",
        tags: ["simple", "open", "short"],
      },
      {
        username: "soft.zi",
        meaning: "Cute and concise with a soft tone.",
        tags: ["cute", "short", "soft"],
      },
      {
        username: "pi.al",
        meaning: "Playfully short and aesthetic with a unique letter pair.",
        tags: ["unique", "short", "playful"],
      },
      {
        username: "rose.q",
        meaning: "Minimal floral power in one compact name.",
        tags: ["floral", "compact", "simple"],
      },
      {
        username: "luna.v",
        meaning: "Moon-inspired, small, and elegant.",
        tags: ["moon", "elegant", "short"],
      },
      {
        username: "belle.y",
        meaning: "Pretty, brief, and always aesthetic.",
        tags: ["pretty", "brief", "aesthetic"],
      },
    ],
  },
  {
    id: "girls",
    label: "Girl Aesthetic",
    emoji: "🌸",
    description:
      "Aesthetic usernames for Instagram for girls with pretty, feminine, and creative combinations.",
    usernames: [
      {
        username: "pastel.noir",
        meaning: "Soft and chic contrast — perfect for girls loving minimal aesthetics.",
        tags: ["girl", "chic", "contrast"],
      },
      {
        username: "lotus.bloom",
        meaning: "Elegant floral growth — gentle, radiant, and graceful.",
        tags: ["floral", "girl", "radiant"],
      },
      {
        username: "pearl.whisper",
        meaning: "Classy gemstone paired with soft sound — elegant and gentle.",
        tags: ["pearl", "classy", "whisper"],
      },
      {
        username: "blush.talk",
        meaning: "Playful, friendly, and soft — charming username for girls.",
        tags: ["blush", "cute", "playful"],
      },
      {
        username: "daisy.glow",
        meaning: "Sunny flower + luminous light — warm and approachable.",
        tags: ["daisy", "sunny", "girl"],
      },
      {
        username: "amber.petal",
        meaning: "Warm gemstone color with a floral finish — cozy and lovely.",
        tags: ["warm", "amber", "floral"],
      },
      {
        username: "silk.fable",
        meaning: "Smooth texture with a storybook touch — poetic aesthetic.",
        tags: ["storybook", "poetic", "silk"],
      },
      {
        username: "honey.muse",
        meaning: "Sweet golden tone combined with creative inspiration.",
        tags: ["sweet", "creative", "golden"],
      },
    ],
  },
  {
    id: "boys",
    label: "Boy Aesthetic",
    emoji: "🌙",
    description: "Aesthetic usernames for Instagram for boys with moody, sleek, and modern tones.",
    usernames: [
      {
        username: "noir.drift",
        meaning: "Dark aesthetic combined with effortless motion — cool and modern.",
        tags: ["boy", "dark", "sleek"],
      },
      {
        username: "ember.silk",
        meaning: "Warm firelight texture with soft finish — balanced and stylish.",
        tags: ["ember", "stylish", "warm"],
      },
      {
        username: "sage.dusk",
        meaning: "Earthy calm paired with evening shadows — masculine aesthetic.",
        tags: ["earthy", "calm", "dusk"],
      },
      {
        username: "tide.oxide",
        meaning: "Ocean motion meets industrial edge — unique and moody.",
        tags: ["ocean", "edge", "unique"],
      },
      {
        username: "frost.iron",
        meaning: "Cold stillness + solid strength — clean and memorable.",
        tags: ["cold", "strong", "frost"],
      },
      {
        username: "slate.moon",
        meaning: "Neutral gray stone with celestial glow — subtle and handsome.",
        tags: ["neutral", "slate", "moon"],
      },
      {
        username: "echo.smoke",
        meaning: "Fading sound and drifting mist — moody and poetic for boys.",
        tags: ["mist", "fading", "boy"],
      },
      {
        username: "cinder.sky",
        meaning: "Warm ash floating into open air — artistic and cool.",
        tags: ["ash", "artistic", "open"],
      },
    ],
  },
  {
    id: "kpop",
    label: "K-Pop Aesthetic",
    emoji: "💖",
    description:
      "Aesthetic K-pop usernames for Instagram with soft, cute, and fandom-inspired charm.",
    usernames: [
      {
        username: "mochi.kpop",
        meaning: "Soft dessert imagery + K-pop culture — adorable and sweet.",
        tags: ["cute", "kpop", "sweet"],
      },
      {
        username: "cherry.boba",
        meaning: "Bright fruit + trendy drink — playful and aesthetic.",
        tags: ["trendy", "playful", "boba"],
      },
      {
        username: "seoul.haze",
        meaning: "Urban Korean style with a misty, dreamy feel.",
        tags: ["seoul", "urban", "korea"],
      },
      {
        username: "neon.petal",
        meaning: "Vibrant city lights meet floral softness — modern aesthetic.",
        tags: ["neon", "floral", "modern"],
      },
      {
        username: "tokki.dream",
        meaning: "Korean bunny nickname + dreaminess — super cute handle.",
        tags: ["bunny", "cute", "korean"],
      },
      {
        username: "sugar.orbit",
        meaning: "Sweet energy floating through space — playful and aesthetic.",
        tags: ["playful", "space", "sweet"],
      },
      {
        username: "yuki.glow",
        meaning: "Snow-inspired nickname with soft radiant light.",
        tags: ["snow", "radiant", "cute"],
      },
      {
        username: "chuu.blush",
        meaning: "Cute sound + rosy cheeks — idol-inspired sweet handle.",
        tags: ["idol", "rosy", "cute"],
      },
    ],
  },
  {
    id: "grunge",
    label: "Grunge Aesthetic",
    emoji: "🖤",
    description: "Grunge aesthetic usernames for Instagram with dark, moody, and vintage edge.",
    usernames: [
      {
        username: "rusty.halo",
        meaning: "Weathered innocence — iconic grunge aesthetic symbol.",
        tags: ["grunge", "dark", "vintage"],
      },
      {
        username: "broken.petal",
        meaning: "Fallen floral beauty — melancholic and striking.",
        tags: ["moody", "floral", "dark"],
      },
      {
        username: "velvet.void",
        meaning: "Rich texture meets empty space — deep, moody contrast.",
        tags: ["contrast", "void", "deep"],
      },
      {
        username: "acid.bloom",
        meaning: "Harsh edge paired with growth — bold alternative aesthetic.",
        tags: ["bold", "alternative", "edge"],
      },
      {
        username: "static.haze",
        meaning: "Retro TV distortion + misty fog — 90s grunge vibe.",
        tags: ["90s", "retro", "static"],
      },
      {
        username: "bleach.rose",
        meaning: "Faded flower imagery — raw and iconic alternative style.",
        tags: ["raw", "faded", "alternative"],
      },
      {
        username: "toxic.silk",
        meaning: "Danger meets elegance — edgy, unforgettable username.",
        tags: ["edgy", "luxury", "danger"],
      },
      {
        username: "ash.memory",
        meaning: "Remnants of the past — introspective, dark, and poetic.",
        tags: ["poetic", "dark", "memory"],
      },
    ],
  },
  {
    id: "rare",
    label: "Rare Aesthetic",
    emoji: "✨",
    description: "Rare and unique aesthetic usernames using unusual words and poetic combinations.",
    usernames: [
      {
        username: "petrichor.sky",
        meaning: "The scent of rain on dry earth + open sky — deeply poetic.",
        tags: ["rain", "earth", "poetic"],
      },
      {
        username: "hiraeth.glow",
        meaning: "Welsh homesickness for a place you can't return to + light.",
        tags: ["rare word", "homesick", "glow"],
      },
      {
        username: "solace.haze",
        meaning: "Comfort in the mist — aesthetic and introspective.",
        tags: ["comfort", "mist", "aesthetic"],
      },
      {
        username: "opal.nocturne",
        meaning: "Sparkling gem plus night music imagery.",
        tags: ["gemstone", "night", "artsy"],
      },
      {
        username: "tessera.dawn",
        meaning: "A mosaic tile at sunrise — beautifully unusual.",
        tags: ["mosaic", "sunrise", "rare"],
      },
      {
        username: "vellichor.rose",
        meaning: "The longing of used bookshops paired with romance.",
        tags: ["books", "romantic", "unique"],
      },
      {
        username: "solastalgia.bloom",
        meaning: "Longing for a changed place with floral growth.",
        tags: ["emotional", "rare word", "poetic"],
      },
    ],
  },
  {
    id: "urdu-shayari",
    label: "Urdu & Shayari",
    emoji: "📜",
    description: "Aesthetic Urdu and Shayari usernames for Instagram with soulful, poetic meaning.",
    usernames: [
      {
        username: "nazm.aurora",
        meaning: "Poetic Urdu verse combined with glowing dawn light.",
        tags: ["shayari", "urdu", "poetry"],
      },
      {
        username: "khayaal.e.shab",
        meaning: "Late-night thoughts and romantic reflection.",
        tags: ["urdu", "aesthetic", "shayari"],
      },
      {
        username: "afsaana.noir",
        meaning: "A story or romance wrapped in moody tones.",
        tags: ["urdu", "aesthetic", "poetic"],
      },
      {
        username: "sukoon.drift",
        meaning: "Deep inner peace and serene aesthetic energy.",
        tags: ["urdu", "peace", "aesthetic"],
      },
      {
        username: "shayari.e.dil",
        meaning: "Heartfelt poetry in a classic Urdu handle.",
        tags: ["shayari", "urdu", "romantic"],
      },
      {
        username: "mehfil.e.noor",
        meaning: "A gathering of divine light and poetic elegance.",
        tags: ["urdu", "light", "shayari"],
      },
      {
        username: "rubaiyat.rose",
        meaning: "Poetic verse paired with delicate beauty.",
        tags: ["shayari", "poetry", "urdu"],
      },
      {
        username: "alvida.bloom",
        meaning: "A bittersweet poetic farewell blooming with grace.",
        tags: ["urdu", "emotional", "aesthetic"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "150+ Aesthetic Instagram Usernames for Girls & Boys",
  description:
    "150+ aesthetic Instagram usernames for girls, boys, short handles, soft vibes, Urdu shayari & grunge styles. Copy ready in 1 click.",
  keywords: [
    "aesthetic username for instagram",
    "shayari usernames for instagram",
    "urdu aesthetic usernames",
    "aesthetic username for instagram for boy",
    "aesthetic usernames for instagram for girl",
    "instagram username for girls aesthetic",
    "short aesthetic usernames for instagram",
    "soft aesthetic usernames for instagram",
  ],
  canonical: "https://www.biosstyle.com/usernames/aesthetic-instagram-usernames",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  classic: "purple",
  soft: "pink",
  short: "cyan",
  girls: "pink",
  boys: "cyan",
  kpop: "pink",
  grunge: "purple",
  rare: "amber",
  "urdu-shayari": "amber",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "purple",
  items: cat.usernames.map((item, index) => ({
    id: `aes-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "72+ Aesthetic Handles · Updated 2026",
    titlePrimary: "Aesthetic Instagram",
    titleSecondary: "Usernames & Ideas",
    subheading:
      "Find the perfect aesthetic username for your Instagram account — soft, cute, K-pop, grunge, boys, and girls handles ready to copy.",
    stats: [
      { value: "72+", label: "Aesthetic Handles" },
      { value: `${categories.length}`, label: "Vibes" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🎨",
      title: "Lean into aesthetic word pairs",
      text: "Combine one evocative noun with one gentle adjective or image. Formulas like soft.noun or moonlit.word feel effortless.",
    },
    {
      icon: "⚡",
      title: "Keep it memorable but readable",
      text: "Short aesthetic usernames are easier to type and tag. Avoid excessive underscores or hard-to-read numbers.",
    },
    {
      icon: "🌸",
      title: "Use rare poetic words",
      text: "Words like 'vellichor', 'hiraeth', or 'petrichor' create instant intrigue and artistic depth.",
    },
  ],
  faqs: [
    {
      question: "What is an aesthetic username for Instagram?",
      answer:
        "An aesthetic username for Instagram is a handle that feels soft, visual, and mood-driven. It often uses words like velvet, moonlit, rose, haze, or pearl to create a poetic mood.",
    },
    {
      question: "How do I make aesthetic usernames for Instagram for girls?",
      answer:
        "Start with a feminine, evocative word like blush, petal, or whisper. Pair it with a texture: blush.rose, petal.cloud, whisper.sweet.",
    },
    {
      question: "How do I make aesthetic usernames for Instagram for boys?",
      answer:
        "Use moody words like noir, ember, dusk, sage, or stone: noir.drift, ember.silk, sage.dusk. The result is masculine, modern, and aesthetic.",
    },
    {
      question: "Are short aesthetic usernames better?",
      answer:
        "Short aesthetic usernames are easier to remember and tag in comments. Handles like luna.v, rose.q, or soft.zi are clean and compact.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP for Instagram",
      emoji: "📸",
      description: "HD aesthetic profile pictures",
    },
    {
      href: "/captions/aesthetic-captions-for-instagram",
      title: "Aesthetic Captions",
      emoji: "🎨",
      description: "Dreamy & poetic captions",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "🌸",
      description: "Girls username collection",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "🌙",
      description: "Boys username collection",
    },
    {
      href: "/bios/instagram-stylish-bio",
      title: "Instagram Stylish Bio",
      emoji: "✨",
      description: "Stylish bios & fonts",
    },
  ],
  seoIntro: {
    title: "How to Build the Best Aesthetic Instagram Username",
    paragraphs: [
      "An aesthetic username for Instagram acts like a tiny mood board in two words. Choosing tactile, visual words like velvet, rose, cloud, or moonlit creates instant recognition.",
      "Explore 72+ aesthetic handles across Classic, Soft, Short, Girls, Boys, K-pop, and Grunge categories. Tap any handle to copy instantly.",
    ],
  },
  contentType: "username",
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
    name: "Aesthetic Instagram Usernames",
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
