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
    label: "Unique Girls Handles",
    emoji: "🌸",
    description:
      "Aesthetic and rare unique instagram username ideas for girls with poetic, memorable flair.",
    usernames: [
      {
        username: "petrichor.she",
        meaning:
          "Rain-on-dry-earth scent + feminine identity — rare and poetic unique username for instagram.",
        tags: ["rare", "poetic", "girl"],
      },
      {
        username: "lune.ember",
        meaning: "Moonlight glow with a warm edge — dreamy unique instagram username.",
        tags: ["dreamy", "warm", "unique"],
      },
      {
        username: "silk.noir",
        meaning: "Soft luxury meets dark mystery — elegant yet uncommon handle.",
        tags: ["luxury", "mystery", "girl"],
      },
      {
        username: "daisy.myth",
        meaning: "Everyday flower paired with legend — memorable and distinctive.",
        tags: ["floral", "mythic", "unique"],
      },
      {
        username: "meraki.rose",
        meaning: "Doing something with soul, creativity, and love — unique username for instagram.",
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
      {
        username: "aurora.solace",
        meaning: "Northern lights warmth meeting peaceful stillness.",
        tags: ["aurora", "peace", "girl"],
      },
      {
        username: "ophelia.dusk",
        meaning: "Literary classic paired with twilight shades.",
        tags: ["literary", "twilight", "girl"],
      },
      {
        username: "celeste.muse",
        meaning: "Heavenly inspiration for creative creators.",
        tags: ["celestial", "muse", "girl"],
      },
      {
        username: "mariposa.glow",
        meaning: "Spanish butterfly symbolism with vibrant radiance.",
        tags: ["butterfly", "spanish", "girl"],
      },
    ],
  },
  {
    id: "boys",
    label: "Unique Boys Handles",
    emoji: "🌙",
    description:
      "Bold, sigma, and modern unique instagram username ideas for boys seeking distinctive identity.",
    usernames: [
      {
        username: "neon.warden",
        meaning: "Bright protector energy — strong and unusual unique instagram username.",
        tags: ["bright", "protective", "unique"],
      },
      {
        username: "echo.carve",
        meaning: "A lasting sound that leaves a mark — bold unique username for instagram.",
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
      {
        username: "valiant.vortex",
        meaning: "Courageous power spinning through cosmic turbulence.",
        tags: ["courage", "vortex", "boy"],
      },
      {
        username: "zenith.drift",
        meaning: "Highest peak of achievement drifting smoothly.",
        tags: ["peak", "zenith", "boy"],
      },
      {
        username: "iron.phantom",
        meaning: "Unbreakable endurance with untouchable presence.",
        tags: ["iron", "phantom", "boy"],
      },
      {
        username: "apex.wanderer",
        meaning: "Top tier traveler charting uncharted paths.",
        tags: ["apex", "wanderer", "boy"],
      },
    ],
  },
  {
    id: "rare",
    label: "Untranslatable & Rare Words",
    emoji: "✨",
    description:
      "World language concepts and rare untranslatable word pairings for a truly unique username for instagram.",
    usernames: [
      {
        username: "komorebi.haze",
        meaning: "Japanese: sunlight filtering through trees + morning haze.",
        tags: ["japanese", "nature", "rare"],
      },
      {
        username: "ikigai.glow",
        meaning: "Japanese: reason for being + luminous warmth — unique instagram username.",
        tags: ["japanese", "purpose", "rare"],
      },
      {
        username: "hygge.muse",
        meaning: "Danish: cozy contentment paired with artistic inspiration.",
        tags: ["danish", "cozy", "rare"],
      },
      {
        username: "waldeinsamkeit.x",
        meaning: "German: the peaceful feeling of being alone in the woods.",
        tags: ["german", "forest", "rare"],
      },
      {
        username: "solivagant.soul",
        meaning: "Latin: wandering alone through the world with wonder.",
        tags: ["wanderer", "solitude", "rare"],
      },
      {
        username: "tarab.mode",
        meaning: "Arabic: enchantment and emotional ecstasy induced by music.",
        tags: ["arabic", "music", "rare"],
      },
      {
        username: "sonder.lens",
        meaning: "Realizing everyone around you has a story as deep as yours.",
        tags: ["sonder", "philosophical", "rare"],
      },
      {
        username: "hiraeth.echo",
        meaning: "Welsh: homesickness for a place that no longer exists.",
        tags: ["welsh", "nostalgia", "rare"],
      },
      {
        username: "kintsugi.heart",
        meaning: "Japanese: art of repairing broken pottery with gold.",
        tags: ["gold", "resilience", "rare"],
      },
      {
        username: "selcouth.vibe",
        meaning: "Archaic English: unfamiliar, rare, strange yet marvelous.",
        tags: ["archaic", "marvelous", "rare"],
      },
      {
        username: "yugen.subtle",
        meaning: "Japanese: profound grace and subtle beauty of the universe.",
        tags: ["grace", "universe", "rare"],
      },
      {
        username: "novaturient.mind",
        meaning: "Latin: desiring powerful change in one's life and situation.",
        tags: ["change", "mindset", "rare"],
      },
    ],
  },
  {
    id: "minimalist",
    label: "Clean & Minimalist",
    emoji: "⚡",
    description:
      "Minimalist, lowercase, single-dot unique instagram username ideas that look aesthetic on mobile.",
    usernames: [
      {
        username: "lune.x",
        meaning: "Moon imagery in a compact five-character clean handle.",
        tags: ["moon", "short", "unique"],
      },
      {
        username: "kairo.z",
        meaning: "Uncommon modern name with a sharp letter suffix.",
        tags: ["modern", "rare", "short"],
      },
      {
        username: "echo.b",
        meaning: "Resonant sound in a tiny, clean package.",
        tags: ["sound", "clean", "short"],
      },
      {
        username: "nori.v",
        meaning: "Short, modern, and distinct unique username for instagram.",
        tags: ["distinct", "modern", "short"],
      },
      {
        username: "zane.q",
        meaning: "Bold name paired with an uncommon ending letter.",
        tags: ["bold", "uncommon", "short"],
      },
      {
        username: "soleil.x",
        meaning: "Sun in French with a clean modern finish.",
        tags: ["french", "sun", "unique"],
      },
      {
        username: "pure.aura",
        meaning: "Clean unbothered presence with crystal clarity.",
        tags: ["aura", "clean", "minimal"],
      },
      {
        username: "zero.drift",
        meaning: "Effortless motion with no friction or noise.",
        tags: ["drift", "minimal", "clean"],
      },
      {
        username: "mono.shade",
        meaning: "Single-tone aesthetic for moody monochrome feeds.",
        tags: ["monochrome", "minimal", "clean"],
      },
      {
        username: "raw.vibe",
        meaning: "Authentic, unfiltered, and honest personal branding.",
        tags: ["authentic", "raw", "clean"],
      },
      {
        username: "vivid.ink",
        meaning: "Sharp expressive art and creative writing handle.",
        tags: ["ink", "art", "clean"],
      },
      {
        username: "halo.noir",
        meaning: "Luminous crown framed in sleek midnight black.",
        tags: ["halo", "noir", "clean"],
      },
    ],
  },
  {
    id: "nature",
    label: "Nature & Celestial",
    emoji: "🌿",
    description:
      "Earth, cosmic space, and flora-inspired unique instagram username options for wanderers.",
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
        meaning: "Frozen stillness melting into mist — unique username for instagram.",
        tags: ["glacier", "cold", "nature"],
      },
      {
        username: "willow.whisper",
        meaning: "Graceful tree with soft breeze sounds.",
        tags: ["willow", "gentle", "nature"],
      },
      {
        username: "bramble.glow",
        meaning: "Wild thorn bushes illuminated with radiant light.",
        tags: ["wild", "glow", "nature"],
      },
      {
        username: "stellar.meadow",
        meaning: "Cosmic galaxy meeting wildflower fields.",
        tags: ["stars", "meadow", "nature"],
      },
      {
        username: "ocean.solstice",
        meaning: "Deep sea tides aligned with the longest daylight.",
        tags: ["ocean", "solstice", "nature"],
      },
      {
        username: "nebula.pine",
        meaning: "Stardust blending with earthy mountain evergreen.",
        tags: ["nebula", "pine", "nature"],
      },
      {
        username: "sage.zenith",
        meaning: "Wise botanical grounding reaching highest skies.",
        tags: ["sage", "zenith", "nature"],
      },
      {
        username: "lunar.petal",
        meaning: "Delicate nocturnal flower blooming under moonlight.",
        tags: ["lunar", "petal", "nature"],
      },
      {
        username: "valley.reverie",
        meaning: "Peaceful daydreams tucked into lush green valleys.",
        tags: ["valley", "reverie", "nature"],
      },
    ],
  },
  {
    id: "mythic",
    label: "Mythic & Latin Roots",
    emoji: "🏛️",
    description:
      "Classical mythology, Latin origins, and timeless philosophical unique instagram username handles.",
    usernames: [
      {
        username: "veritas.lume",
        meaning: "Latin for truth and light — dignified unique instagram username.",
        tags: ["latin", "truth", "mythic"],
      },
      {
        username: "aeterna.vow",
        meaning: "Eternal commitment to art, discipline, and purpose.",
        tags: ["eternal", "latin", "mythic"],
      },
      {
        username: "elysian.tides",
        meaning: "Greek paradise where heroes find eternal peace.",
        tags: ["elysian", "greek", "mythic"],
      },
      {
        username: "orion.stride",
        meaning: "The cosmic hunter constellation moving forward.",
        tags: ["orion", "constellation", "mythic"],
      },
      {
        username: "chronos.echo",
        meaning: "Personification of time leaving unforgettable ripples.",
        tags: ["time", "greek", "mythic"],
      },
      {
        username: "astraea.star",
        meaning: "Goddess of innocence and starlight in Greek mythology.",
        tags: ["goddess", "stars", "mythic"],
      },
      {
        username: "solis.arch",
        meaning: "Sun gateway representing dawn and vitality.",
        tags: ["sun", "latin", "mythic"],
      },
      {
        username: "arcadia.whisper",
        meaning: "Utopian vision of pristine, untouched wilderness.",
        tags: ["arcadia", "wilderness", "mythic"],
      },
      {
        username: "nyx.illusion",
        meaning: "Goddess of night holding mystery and wonder.",
        tags: ["night", "nyx", "mythic"],
      },
      {
        username: "phoenix.cadence",
        meaning: "Reborn rhythm from the ashes of past chapters.",
        tags: ["phoenix", "rebirth", "mythic"],
      },
    ],
  },
  {
    id: "attitude",
    label: "Attitude & High-Value",
    emoji: "🔥",
    description:
      "Unapologetic, fierce, and high-value unique username for instagram handles that command authority.",
    usernames: [
      {
        username: "rebel.sovereign",
        meaning: "Ruling your own life with unyielding freedom.",
        tags: ["rebel", "ruler", "attitude"],
      },
      {
        username: "raw.supremacy",
        meaning: "Unfiltered confidence that needs zero external validation.",
        tags: ["confidence", "raw", "attitude"],
      },
      {
        username: "unbothered.reign",
        meaning: "Peacefully detached from drama, focused on goals.",
        tags: ["unbothered", "reign", "attitude"],
      },
      {
        username: "iron.temper",
        meaning: "Forged under pressure into unbreakable composure.",
        tags: ["iron", "composure", "attitude"],
      },
      {
        username: "velvet.savagery",
        meaning: "Polite demeanor with sharp, devastating wit.",
        tags: ["velvet", "savage", "attitude"],
      },
      {
        username: "apex.hustle",
        meaning: "Dominating your craft quietly without noise.",
        tags: ["apex", "hustle", "attitude"],
      },
      {
        username: "lethal.elegance",
        meaning: "Graceful exterior packed with unstoppable power.",
        tags: ["lethal", "elegance", "attitude"],
      },
      {
        username: "silent.dynasty",
        meaning: "Building generational success behind closed doors.",
        tags: ["silent", "dynasty", "attitude"],
      },
      {
        username: "iconic.menace",
        meaning: "Unforgettable aura that leaves competition behind.",
        tags: ["iconic", "menace", "attitude"],
      },
      {
        username: "boss.cipher",
        meaning: "High-value strategist moving with calculated precision.",
        tags: ["boss", "cipher", "attitude"],
      },
    ],
  },
  {
    id: "creative",
    label: "Creator & Brandable",
    emoji: "🎨",
    description:
      "Catchy, brandable unique instagram username handles designed for artists, designers, and influencers.",
    usernames: [
      {
        username: "studio.wisp",
        meaning: "Delicate creative studio with ethereal energy.",
        tags: ["studio", "creative", "brand"],
      },
      {
        username: "paper.sunset",
        meaning: "Warm stationery and visual storytelling brand.",
        tags: ["paper", "sunset", "brand"],
      },
      {
        username: "kaleido.note",
        meaning: "Shifting colorful perspectives in music or writing.",
        tags: ["kaleidoscope", "note", "brand"],
      },
      {
        username: "orbit.dream",
        meaning: "Visionary concept handle for dreamers and builders.",
        tags: ["orbit", "dream", "brand"],
      },
      {
        username: "prism.crafted",
        meaning: "Refracting creative ideas into vibrant realities.",
        tags: ["prism", "crafted", "brand"],
      },
      {
        username: "canvas.verse",
        meaning: "The poetic intersection of visual art and literature.",
        tags: ["canvas", "verse", "brand"],
      },
      {
        username: "muse.collective",
        meaning: "Curated community of artistic inspiration.",
        tags: ["muse", "collective", "brand"],
      },
      {
        username: "lumen.atelier",
        meaning: "Illuminated French workshop for bespoke creators.",
        tags: ["light", "workshop", "brand"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "150+ Unique Instagram Usernames (2026) – Rare & Untaken Handle Ideas",
  description:
    "Discover 150+ best unique instagram username ideas for girls and boys. Copy rare, aesthetic, short & creative unique username for instagram handles in 1 click.",
  keywords: [
    "unique instagram username",
    "unique username for instagram",
    "unique usernames for instagram for girls",
    "unique username for instagram for boy",
    "rare instagram usernames",
    "aesthetic unique usernames",
    "creative instagram handles",
  ],
  canonical: "https://www.biosstyle.com/usernames/unique-instagram-usernames",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  girls: "pink",
  boys: "cyan",
  rare: "purple",
  minimalist: "cyan",
  nature: "emerald",
  mythic: "amber",
  attitude: "pink",
  creative: "purple",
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
    badge: "150+ Rare & Creative Handles · Updated 2026",
    titlePrimary: "Unique Instagram",
    titleSecondary: "Usernames & Rare Ideas",
    subheading:
      "Find the perfect unique instagram username that stands out from millions. Copy rare word pairings, aesthetic handles, and creative unique username for instagram presets in 1 click.",
    stats: [
      { value: "150+", label: "Unique Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Explore Untranslatable Global Words",
      text: "When building a unique instagram username, using untranslatable words like komorebi, selcouth, ikigai, or hygge adds deep meaning and makes your handle instantly memorable.",
    },
    {
      icon: "🌿",
      title: "Combine Tangible Nature with Abstract Concepts",
      text: "Pairing an earthy element (willow, moss, glacier) with a conceptual word (whisper, fable, drift) is the proven formula to create an untaken unique username for instagram.",
    },
    {
      icon: "⚡",
      title: "Use Clean Single-Dot Formatting",
      text: "Avoid excessive numbers or random symbols. A clean single dot (e.g. @silk.noir) gives your unique instagram username a professional, brand-ready appearance on mobile feeds.",
    },
    {
      icon: "🛡️",
      title: "Secure Availability with Subtle Tweaks",
      text: "If your dream unique username for instagram is taken, add subtle letters like .x, .hq, or an underscore prefix rather than long numbers to preserve elegance.",
    },
  ],
  faqs: [
    {
      question: "How do I choose the best unique instagram username in 2026?",
      answer:
        "To select the best unique instagram username, combine rare untranslatable words, poetic nature pairings, or minimalist two-word structures under 15 characters that reflect your true persona.",
    },
    {
      question: "What makes a unique username for instagram stand out?",
      answer:
        "A truly unique username for instagram avoids overused buzzwords and random numbers. It relies on thoughtful vocabulary, balanced syllables, clean punctuation, and emotional resonance.",
    },
    {
      question: "How can I secure an untaken unique instagram username?",
      answer:
        "Browse our curated list of 150+ unique instagram username ideas. If an exact handle is already registered, try adding a clean dot, an underscore, or subtle modifiers like .co, .st, or .art.",
    },
    {
      question: "Are these unique username for instagram presets free to use?",
      answer:
        "Yes! Every unique username for instagram handle on BiosStyle is 100% free to copy, modify, and claim for your personal profile, creator page, or brand with zero signup required.",
    },
    {
      question: "Can I use these unique instagram usernames for girls and boys?",
      answer:
        "Yes, our directory contains dedicated sections for girls, boys, aesthetic vibes, dark attitude, Greek mythology, and minimalist handles to match any identity.",
    },
    {
      question: "Does having a unique instagram username help with discovery?",
      answer:
        "Yes, a memorable unique instagram username increases word-of-mouth recommendations, improves search recall, and makes your profile look professional in Explore comments.",
    },
  ],
  relatedPages: [
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Usernames for Girls",
      emoji: "🌸",
      description: "Feminine & aesthetic handles",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "🌙",
      description: "Sigma & attitude handles",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Usernames",
      emoji: "✨",
      description: "Classy & urban handles",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "🎨",
      description: "Soft & dreamy handles",
    },
  ],
  seoIntro: {
    title: "How to Craft a Memorable Unique Instagram Username in 2026",
    paragraphs: [
      "With over a billion active users on Instagram, finding a unique instagram username that isn't cluttered with random digits requires creativity and strategic word selection. Your handle serves as your digital signature, greeting every visitor who taps on your profile.",
      "Our curated collection features 150+ hand-tested unique username for instagram ideas spanning rare foreign words, celestial aesthetics, dark sigma vibes, and sleek minimalist pairs. Each unique instagram username is formatted for instant 1-click clipboard copying so you can claim your new identity immediately.",
      "Whether you're refreshing an established creator brand or launching a new aesthetic page, choosing a distinct unique username for instagram gives you a timeless foundation across the platform.",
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
