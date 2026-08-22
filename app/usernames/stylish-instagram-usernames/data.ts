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
    label: "Classy & Luxury Parisian",
    emoji: "💼",
    description:
      "Polished, luxury, and timeless stylish instagram usernames for creators who want an expensive aesthetic.",
    usernames: [
      {
        username: "polished.silk",
        meaning:
          "Smooth luxury that feels effortless and refined — stylish username for instagram.",
        tags: ["luxury", "refined", "stylish"],
      },
      {
        username: "velvet.expert",
        meaning: "Softness paired with mastery — premium stylish instagram usernames.",
        tags: ["soft", "expert", "premium"],
      },
      {
        username: "urban.vern",
        meaning: "City sophistication with a quietly stylish presence.",
        tags: ["urban", "sophisticated", "modern"],
      },
      {
        username: "minted.muse",
        meaning: "Fresh inspiration with a premium brand tone — stylish username for instagram.",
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
        meaning: "Strong, graceful, and unmistakably stylish username for instagram.",
        tags: ["graceful", "strong", "stylish"],
      },
      {
        username: "city.royal",
        meaning: "Modern city life with a regal stylish twist.",
        tags: ["royal", "modern", "city"],
      },
      {
        username: "maison.aurielle",
        meaning: "European golden fashion house persona.",
        tags: ["gold", "fashion", "luxury"],
      },
      {
        username: "silken.silhouette",
        meaning: "Smooth visual grace designed for fashion and beauty feeds.",
        tags: ["silk", "grace", "stylish"],
      },
      {
        username: "haute.reverie",
        meaning: "High fashion French daydream with timeless charm.",
        tags: ["french", "fashion", "dreamy"],
      },
      {
        username: "couture.seraph",
        meaning: "Heavenly luxury with artisanal bespoke precision.",
        tags: ["couture", "angel", "luxury"],
      },
    ],
  },
  {
    id: "vip-fonts",
    label: "VIP Fancy Font Handles",
    emoji: "👑",
    description:
      "Exclusive unicode styling and fancy font stylish username for instagram options ready to copy.",
    usernames: [
      {
        username: "𝓥𝓮𝓵𝓿𝓮𝓽_𝓚𝓲𝓷𝓰",
        meaning: "Royal cursive script — standout stylish instagram usernames for VIP accounts.",
        tags: ["vip", "cursive", "fancy"],
      },
      {
        username: "⚡ 𝕯𝖆𝖗𝖐_𝕹𝖎𝖌𝖍𝖙 ⚡",
        meaning: "Gothic bold with electric lightning bolts — stylish username for instagram.",
        tags: ["gothic", "bold", "vip"],
      },
      {
        username: "✧ ᴍᴏᴏɴʟɪɢʜᴛ_ꜱᴏᴜʟ ✧",
        meaning: "Small caps minimal with sparkling celestial stars.",
        tags: ["minimal", "stars", "vip"],
      },
      {
        username: "♛ ᏒᎾᎽᎪᏞ_ᏦᎥᏁᎶ ♛",
        meaning: "Royal crowns and stylized typography for authority profiles.",
        tags: ["royal", "crown", "vip"],
      },
      {
        username: "『ꜱᴛʏʟɪꜱʜ_ʙᴀᴅᴅɪᴇ』",
        meaning: "Sleek brackets framing modern feminine attitude.",
        tags: ["brackets", "baddie", "stylish"],
      },
      {
        username: "★_ƤƦƖƝƇЄ_★",
        meaning: "Star symbols with distinctive decorative glyphs.",
        tags: ["star", "prince", "vip"],
      },
      {
        username: "✦ ᴠɪᴘ_sᴛʏʟᴇ ✦",
        meaning: "Clean small-caps lettering for influencer accounts.",
        tags: ["smallcaps", "vip", "clean"],
      },
      {
        username: "༺ŁØŘĐ_ĴØЌÉŘ༻",
        meaning: "Intricate ornate framing for gaming and attitude accounts.",
        tags: ["ornate", "lord", "vip"],
      },
    ],
  },
  {
    id: "urban",
    label: "Urban Streetwear & City Vibe",
    emoji: "🚦",
    description:
      "Streetwear culture, neon cityscapes, and modern urban stylish instagram usernames.",
    usernames: [
      {
        username: "metro.rose",
        meaning: "City floral mixed with modern street polish — stylish username for instagram.",
        tags: ["city", "floral", "modern"],
      },
      {
        username: "neon.chic",
        meaning: "Bright city lights with polished style — stylish instagram usernames.",
        tags: ["neon", "city", "stylish"],
      },
      {
        username: "pavement.glow",
        meaning: "Street-level mood with a subtle night glow.",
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
        meaning: "Resilient growth in unexpected urban places.",
        tags: ["resilient", "bloom", "urban"],
      },
      {
        username: "downtown.muse",
        meaning: "Inspiration pulled straight from metropolitan fashion.",
        tags: ["downtown", "muse", "style"],
      },
      {
        username: "highline.silk",
        meaning: "Elevated urban living with smooth texture.",
        tags: ["elevated", "smooth", "chic"],
      },
      {
        username: "uptown.cipher",
        meaning: "Exclusive metropolitan insider with calculated style.",
        tags: ["uptown", "cipher", "urban"],
      },
      {
        username: "soho.aesthetic",
        meaning: "Artistic downtown district known for fashion and gallery vibes.",
        tags: ["soho", "artistic", "urban"],
      },
    ],
  },
  {
    id: "editorial",
    label: "Editorial & High Fashion Vogue",
    emoji: "📸",
    description:
      "High fashion editorial stylish username for instagram handles for chic photography feeds.",
    usernames: [
      {
        username: "vogue.drifter",
        meaning: "Fashion magazine mood with easy movement — stylish instagram usernames.",
        tags: ["fashion", "vogue", "chic"],
      },
      {
        username: "haute.cadence",
        meaning: "High rhythm and Parisian-inspired style — stylish username for instagram.",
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
      {
        username: "charlotte.atelier",
        meaning: "Bespoke studio persona for luxury creators.",
        tags: ["atelier", "bespoke", "luxury"],
      },
      {
        username: "luxe.silhouette",
        meaning: "Sharp high-fashion silhouette against bright runway lights.",
        tags: ["runway", "silhouette", "fashion"],
      },
    ],
  },
  {
    id: "artsy",
    label: "Artsy & Creative Atelier",
    emoji: "🎨",
    description: "Creative, bohemian, and studio-inspired stylish instagram usernames for artists.",
    usernames: [
      {
        username: "palette.muse",
        meaning:
          "Creative color palette meets personal inspiration — stylish username for instagram.",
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
      {
        username: "prism.verse",
        meaning: "Refracting creative poetry into multicolored art.",
        tags: ["prism", "verse", "art"],
      },
      {
        username: "mosaic.dream",
        meaning: "Assembling intricate colorful fragments into a grand vision.",
        tags: ["mosaic", "dream", "creative"],
      },
    ],
  },
  {
    id: "short",
    label: "Short & Minimalist Handles",
    emoji: "⚡",
    description:
      "Punchy, short stylish username for instagram handles under 8 characters for clean branding.",
    usernames: [
      {
        username: "muse.x",
        meaning: "Minimal and stylish with an artistic touch — stylish instagram usernames.",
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
        meaning: "Gem-inspired stylish username for instagram with an easy edge.",
        tags: ["gemstone", "edge", "short"],
      },
      {
        username: "luna.b",
        meaning: "Moonlit style that stays small and strong.",
        tags: ["lunar", "strong", "concise"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "200+ Stylish Instagram Usernames (2026) – Classy & VIP Font Ideas",
  description:
    "Discover 200+ stylish instagram usernames for girls and boys. Copy luxury classy handles, VIP fancy font styles & urban streetwear stylish username for instagram ideas in 1 click.",
  keywords: [
    "stylish instagram usernames",
    "stylish username for instagram",
    "classy instagram usernames",
    "vip stylish usernames",
    "urban style usernames",
    "editorial instagram usernames",
    "aesthetic stylish usernames",
  ],
  canonical: "https://www.biosstyle.com/usernames/stylish-instagram-usernames",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  classy: "amber",
  "vip-fonts": "pink",
  urban: "purple",
  editorial: "amber",
  artsy: "pink",
  short: "cyan",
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
    badge: "200+ Classy & VIP Handles · Updated 2026",
    titlePrimary: "Stylish Instagram",
    titleSecondary: "Usernames & VIP Font Ideas",
    subheading:
      "Elevate your social presence with 200+ stylish instagram usernames. Discover luxury Parisian handles, VIP font styles, urban streetwear aesthetics, and creative stylish username for instagram ideas ready to copy.",
    stats: [
      { value: "200+", label: "Stylish Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💼",
      title: "Incorporate High-Fashion Vocabulary",
      text: "When creating stylish instagram usernames, words like silk, cashmere, velvet, atelier, and haute add instant editorial prestige to your profile header.",
    },
    {
      icon: "⚡",
      title: "Clean Dot Separators Enhance Class",
      text: "Single dots (e.g. @polished.silk) look significantly sleeker than multiple random numbers when building a stylish username for instagram.",
    },
    {
      icon: "👑",
      title: "Use VIP Fonts Tastefully",
      text: "Decorative unicode font styles like cursive or small caps give your stylish instagram usernames an exclusive, verified VIP look in comment threads.",
    },
    {
      icon: "🎨",
      title: "Harmonize with Your Profile Aesthetic",
      text: "Ensure your stylish username for instagram matches the color palette and mood of your photography, fashion reels, and grid content.",
    },
  ],
  faqs: [
    {
      question: "Where can I find the best stylish instagram usernames in 2026?",
      answer:
        "Our curated catalog offers 200+ stylish instagram usernames across classy luxury, VIP fancy fonts, urban streetwear, high-fashion editorial, and minimalist categories.",
    },
    {
      question: "How do I choose a stylish username for instagram?",
      answer:
        "To pick a stylish username for instagram, combine luxury texture nouns (velvet, silk) or French fashion terms (atelier, haute, chic) with clean punctuation.",
    },
    {
      question: "Can I use VIP fancy fonts in my stylish instagram usernames?",
      answer:
        "Yes! Our VIP fancy font section provides copy-paste ready unicode styles (cursive, gothic, small caps) that work seamlessly in Instagram bio headers and name fields.",
    },
    {
      question: "Are these stylish username for instagram presets free to copy?",
      answer:
        "Yes! Every stylish username for instagram handle on BiosStyle is 100% free to copy and customize with zero signup or account creation required.",
    },
    {
      question: "What are good urban stylish instagram usernames for streetwear feeds?",
      answer:
        "Street-smart handles like @metro.rose, @neon.chic, @avenue.luxe, and @uptown.cipher blend city nightlife with polished aesthetic appeal.",
    },
    {
      question: "How do I check if a stylish username for instagram is available?",
      answer:
        "Copy your favorite handle from our directory and test it in Instagram's profile edit page. If taken, add a sleek suffix like .x, .co, or .hq.",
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
      title: "Usernames for Girls",
      emoji: "👸",
      description: "Girls username collection",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "🌙",
      description: "Boys username collection",
    },
  ],
  seoIntro: {
    title: "How to Build a Classy & Stylish Instagram Username in 2026",
    paragraphs: [
      "A stylish username creates an unmistakable aura of luxury and elegance from the moment someone visits your profile. Whether you're a lifestyle creator, fashion enthusiast, or digital artist, your handle is the anchor of your personal brand.",
      "Our comprehensive catalog features 200+ stylish instagram usernames spanning Parisian luxury, VIP decorative fonts, urban streetwear moods, and sleek minimalist suffixes. Each stylish username for instagram is formatted for clean mobile viewing and 1-click copying.",
      "Browse our categories below, tap your favorite handle to copy it instantly, and transform your Instagram profile into a premium digital identity.",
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
