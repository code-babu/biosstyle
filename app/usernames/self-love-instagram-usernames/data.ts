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
    id: "aesthetic-self-love",
    label: "Aesthetic Self-Love",
    emoji: "✨",
    description: "Dreamy and aesthetic self-love usernames for Instagram with calming vibes.",
    usernames: [
      {
        username: "glow.within",
        meaning: "Focusing on internal radiance and self-worth.",
        tags: ["aesthetic", "glow", "radiance"],
      },
      {
        username: "selflove.aura",
        meaning: "An atmosphere filled with genuine self-acceptance.",
        tags: ["aura", "peace", "vibe"],
      },
      {
        username: "radiant.mindset",
        meaning: "Positive thinking and confidence from inside out.",
        tags: ["mindset", "positive"],
      },
      {
        username: "healing.bloom",
        meaning: "Growing through what you go through.",
        tags: ["healing", "bloom", "soft"],
      },
      {
        username: "peaceful.solace",
        meaning: "Finding peace and comfort within oneself.",
        tags: ["peace", "calm"],
      },
      {
        username: "golden.soul.era",
        meaning: "A warm and golden season of personal happiness.",
        tags: ["golden", "era"],
      },
      {
        username: "serene.self",
        meaning: "Calm, tranquil, and centered in self-love.",
        tags: ["serene", "calm"],
      },
      {
        username: "velvet.healing",
        meaning: "Soft, gentle approach to personal growth.",
        tags: ["soft", "healing"],
      },
      {
        username: "lunar.solitude",
        meaning: "Embracing peaceful alone time and self-reflection.",
        tags: ["lunar", "solitude"],
      },
      {
        username: "sunlit.affirmations",
        meaning: "Bright, daily positive self-talk.",
        tags: ["affirmations", "sunlit"],
      },
      {
        username: "purely.blooming",
        meaning: "Unapologetically growing at your own pace.",
        tags: ["pure", "blooming"],
      },
      {
        username: "gentle.frequency",
        meaning: "Living on a high-vibe, low-stress wavelength.",
        tags: ["gentle", "frequency"],
      },
    ],
  },
  {
    id: "for-girls",
    label: "Self-Love for Girls",
    emoji: "👸",
    description: "Self love usernames for Instagram for girls with queen energy and glow-up vibes.",
    usernames: [
      {
        username: "her.own.muse",
        meaning: "Finding creative inspiration in oneself.",
        tags: ["girls", "muse", "queen"],
      },
      {
        username: "queen.unbothered",
        meaning: "Royalty that doesn't waste energy on drama.",
        tags: ["queen", "unbothered"],
      },
      {
        username: "glowing.goddess",
        meaning: "Confident, radiant feminine power.",
        tags: ["goddess", "glow", "radiant"],
      },
      {
        username: "divine.femme",
        meaning: "Sacred feminine energy grounded in self-respect.",
        tags: ["femme", "divine"],
      },
      {
        username: "iam.untouchable",
        meaning: "Unshakeable standards and self-worth.",
        tags: ["standards", "confidence"],
      },
      {
        username: "radiant.babe",
        meaning: "Naturally glowing and self-assured.",
        tags: ["radiant", "babe"],
      },
      {
        username: "soft.girl.glow",
        meaning: "Feminine grace paired with strong boundaries.",
        tags: ["soft girl", "glow"],
      },
      {
        username: "she.is.the.prize",
        meaning: "Never chasing, always valuing herself.",
        tags: ["prize", "confidence"],
      },
      {
        username: "blushing.mindset",
        meaning: "Sweet, optimistic, and self-loving attitude.",
        tags: ["sweet", "blushing"],
      },
      {
        username: "honeyed.grace",
        meaning: "Warm, sweet self-compassion.",
        tags: ["grace", "honey"],
      },
      {
        username: "unfiltered.queen",
        meaning: "100% genuine and proud of who she is.",
        tags: ["queen", "unfiltered"],
      },
      {
        username: "selfcare.princess",
        meaning: "Prioritizing wellness, skincare, and peace.",
        tags: ["selfcare", "princess"],
      },
    ],
  },
  {
    id: "short-minimalist",
    label: "Short & Minimalist",
    emoji: "⚡",
    description: "Clean, short, and punchy self-love handles that are easy to remember.",
    usernames: [
      {
        username: "self.luv",
        meaning: "Classic, short affirmation handle.",
        tags: ["short", "minimal"],
      },
      {
        username: "iam.glow",
        meaning: "Direct declaration of radiant energy.",
        tags: ["short", "glow"],
      },
      {
        username: "just.peace",
        meaning: "Prioritizing mental calm above all else.",
        tags: ["minimal", "peace"],
      },
      {
        username: "pure.aura",
        meaning: "Clean, untouched positive energy.",
        tags: ["aura", "clean"],
      },
      {
        username: "bloom.co",
        meaning: "Growing and thriving every day.",
        tags: ["bloom", "short"],
      },
      {
        username: "soul.zen",
        meaning: "Meditative, balanced inner harmony.",
        tags: ["zen", "soul"],
      },
      {
        username: "luv.myself",
        meaning: "Clear statement of self-appreciation.",
        tags: ["luv", "self"],
      },
      {
        username: "mind.ease",
        meaning: "Living free from overthinking and stress.",
        tags: ["mind", "ease"],
      },
      {
        username: "raw.grace",
        meaning: "Authentic, unpretentious elegance.",
        tags: ["raw", "grace"],
      },
      {
        username: "glow.era",
        meaning: "Stepping into your best season of life.",
        tags: ["era", "glow"],
      },
      {
        username: "self.first",
        meaning: "Setting healthy priorities without guilt.",
        tags: ["priority", "first"],
      },
      {
        username: "iam.enough",
        meaning: "The ultimate reminder of completeness.",
        tags: ["enough", "affirmation"],
      },
    ],
  },
  {
    id: "healing-growth",
    label: "Healing & Inner Peace",
    emoji: "🌿",
    description: "Usernames celebrating emotional healing, mental wellness, and personal recovery.",
    usernames: [
      {
        username: "healing.era",
        meaning: "Living in a chapter of restoration and peace.",
        tags: ["healing", "recovery"],
      },
      {
        username: "unbreakable.soul",
        meaning: "Stronger after every storm.",
        tags: ["strong", "resilient"],
      },
      {
        username: "mindset.shift",
        meaning: "Transforming thoughts from doubt to love.",
        tags: ["mindset", "shift"],
      },
      {
        username: "grace.and.growth",
        meaning: "Being patient with your own evolution.",
        tags: ["grace", "growth"],
      },
      {
        username: "still.rising",
        meaning: "Overcoming challenges and standing tall.",
        tags: ["rising", "hope"],
      },
      {
        username: "peaceful.rewire",
        meaning: "Rebuilding your life with calm mindfulness.",
        tags: ["peace", "mindfulness"],
      },
      {
        username: "healing.notes",
        meaning: "Journaling your path to emotional wholeness.",
        tags: ["healing", "journal"],
      },
      {
        username: "calm.after.storm",
        meaning: "Emerging into tranquility after difficult times.",
        tags: ["calm", "storm"],
      },
      {
        username: "sacred.healing",
        meaning: "Treating self-care as a vital daily ritual.",
        tags: ["sacred", "healing"],
      },
      {
        username: "gentle.with.myself",
        meaning: "Practicing deep self-forgiveness.",
        tags: ["gentle", "forgiveness"],
      },
      {
        username: "inner.sunshine",
        meaning: "Cultivating happiness from deep within.",
        tags: ["sunshine", "happiness"],
      },
      {
        username: "bloom.unapologetic",
        meaning: "Flourishing without needing approval.",
        tags: ["bloom", "unapologetic"],
      },
    ],
  },
  {
    id: "savage-confident",
    label: "Savage & Bold Self-Love",
    emoji: "🔥",
    description: "Bold, confident self-love handles for those with unapologetic high standards.",
    usernames: [
      {
        username: "the.prize.itself",
        meaning: "Knowing you are the highest value.",
        tags: ["savage", "prize"],
      },
      {
        username: "unapologetic.me",
        meaning: "Zero regrets about being true to yourself.",
        tags: ["bold", "attitude"],
      },
      {
        username: "cant.break.her",
        meaning: "Total immunity to negativity and criticism.",
        tags: ["unbreakable", "fierce"],
      },
      {
        username: "top.tier.energy",
        meaning: "Exclusive, elite mindset and vibe.",
        tags: ["top tier", "energy"],
      },
      {
        username: "rare.species",
        meaning: "One of one — completely irreplaceable.",
        tags: ["rare", "unique"],
      },
      {
        username: "my.own.boss",
        meaning: "In complete control of destiny and happiness.",
        tags: ["boss", "independent"],
      },
      {
        username: "too.rare.to.care",
        meaning: "Unbothered by opinions of average minds.",
        tags: ["unbothered", "rare"],
      },
      {
        username: "standards.untouched",
        meaning: "Never lowering expectations for anyone.",
        tags: ["standards", "bold"],
      },
      {
        username: "main.character.self",
        meaning: "The star of your own life's screenplay.",
        tags: ["main character", "star"],
      },
      {
        username: "not.your.average",
        meaning: "Standing out with effortless confidence.",
        tags: ["confidence", "unique"],
      },
      {
        username: "built.different.vibe",
        meaning: "Stronger foundation, higher ambitions.",
        tags: ["strong", "ambition"],
      },
      {
        username: "certified.unbothered",
        meaning: "Peace protected by ironclad boundaries.",
        tags: ["peace", "boundaries"],
      },
    ],
  },
  {
    id: "cute-soft",
    label: "Cute & Sweet Self-Care",
    emoji: "🌸",
    description: "Cute, sweet, and pastel-inspired self-care and self-love Instagram usernames.",
    usernames: [
      {
        username: "honey.selfcare",
        meaning: "Sweet, nourishing routines for body and mind.",
        tags: ["honey", "selfcare"],
      },
      {
        username: "peachy.peace",
        meaning: "Warm, fruity colors paired with tranquility.",
        tags: ["peachy", "peace"],
      },
      {
        username: "cloud.of.grace",
        meaning: "Light, airy kindness towards oneself.",
        tags: ["cloud", "grace"],
      },
      {
        username: "sweetly.loved",
        meaning: "Cherishing yourself with gentle tenderness.",
        tags: ["sweet", "loved"],
      },
      {
        username: "lavender.mind",
        meaning: "Calming purple floral thoughts.",
        tags: ["lavender", "calm"],
      },
      {
        username: "cookie.crumbs.cozy",
        meaning: "Comfortable, cozy love for simple moments.",
        tags: ["cozy", "cute"],
      },
      {
        username: "petal.whispers",
        meaning: "Soft affirmations as gentle as flower petals.",
        tags: ["petal", "whisper"],
      },
      {
        username: "cozy.self.hug",
        meaning: "Giving yourself the emotional comfort you deserve.",
        tags: ["cozy", "comfort"],
      },
      {
        username: "buttercup.glow",
        meaning: "Cheerful yellow bloom full of optimistic energy.",
        tags: ["buttercup", "glow"],
      },
      {
        username: "cotton.cloud.soul",
        meaning: "Pure, fluffy softness and calm thoughts.",
        tags: ["cotton", "cloud"],
      },
      {
        username: "strawberry.affirm",
        meaning: "Bright and joyful daily self-love reminders.",
        tags: ["strawberry", "affirm"],
      },
      {
        username: "marshmallow.peace",
        meaning: "Soft, sweet mental peace and ease.",
        tags: ["sweet", "peace"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "Self-Love Instagram Usernames – 100+ Ideas (2026)",
  description:
    "Explore 100+ best self-love Instagram usernames for girls and boys. Aesthetic, queen vibes, healing, short & savage self-care handles ready to copy.",
  keywords: [
    "self love username for instagram for girl",
    "self love username for instagram",
    "self love username",
    "self love instagram usernames",
    "aesthetic self love usernames",
    "instagram username for girls self love",
  ],
  canonical: "https://www.biosstyle.com/usernames/self-love-instagram-usernames",
  lastModified: "2026-08-31",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "aesthetic-self-love": "purple",
  "for-girls": "pink",
  "short-minimalist": "cyan",
  "healing-growth": "emerald",
  "savage-confident": "amber",
  "cute-soft": "pink",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.usernames.map((item, index) => ({
    id: `selflove-un-${cat.id}-${index + 1}`,
    text: item.username,
    category: cat.id,
    translation: item.meaning,
    tags: item.tags,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Self-Love Usernames · Updated 2026",
    titlePrimary: "Self-Love",
    titleSecondary: "Instagram Usernames (2026)",
    subheading:
      "Find the perfect handle that radiates confidence, healing, and queen energy. 100+ aesthetic, cute, and savage self-love Instagram usernames with 1-click copy.",
    stats: [
      { value: "100+", label: "Self-Love Names" },
      { value: `${categories.length}`, label: "Aesthetic Vibes" },
      { value: "1-Click", label: "Copy & Use" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Use Positive Affirmation Words",
      text: "Words like glow, radiant, muse, peace, and aura immediately declare healthy self-worth on your profile.",
    },
    {
      icon: "🌸",
      title: "Keep It Aesthetic with Punctuation",
      text: "Separating words with periods or underscores (e.g., glow.within or selflove_aura) looks clean, readable, and modern.",
    },
    {
      icon: "👑",
      title: "Pair with Self-Love Captions & Bio",
      text: "A matching self-love username, empowering bio, and confidence captions creates a cohesive personal brand.",
    },
  ],
  faqs: [
    {
      question: "What is a good self-love username for Instagram?",
      answer:
        "A great self-love handle reflects confidence and inner peace. Top examples include glow.within, her.own.muse, selflove.aura, and the.prize.itself.",
    },
    {
      question: "How do I make a self-love username for Instagram for girl?",
      answer:
        "Combine feminine aesthetic words with empowering terms: queen.unbothered, glowing.goddess, soft.girl.glow, or blushing.mindset.",
    },
    {
      question: "Can I add numbers or special characters to my handle?",
      answer:
        "Yes! If your preferred handle is taken, add subtle aesthetic suffixes like .era, .co, .official, or angel numbers like 444 or 777.",
    },
    {
      question: "How do I change my Instagram username?",
      answer:
        "Open Instagram → Tap 'Edit Profile' → Tap the 'Username' field → Paste your new handle → Tap Done/Save to confirm.",
    },
  ],
  relatedPages: [
    {
      href: "/captions/self-love-captions-for-instagram",
      title: "Self-Love Captions",
      emoji: "💖",
      description: "Universal self-love and growth captions",
    },
    {
      href: "/captions/self-love-captions-for-instagram-for-girl",
      title: "Self-Love for Girls",
      emoji: "👸",
      description: "Queen & baddie self-love captions",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "🎨",
      description: "Soft & poetic username ideas",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Usernames for Girls",
      emoji: "🌸",
      description: "Stylish & cute girls username handles",
    },
    {
      href: "/bios/instagram-bio-for-girls-attitude",
      title: "Attitude Bio for Girls",
      emoji: "👑",
      description: "Savage & queen energy bio lines",
    },
  ],
  seoIntro: {
    title: "Why Choosing a Self-Love Instagram Username Transforms Your Vibe",
    paragraphs: [
      "Your Instagram handle is your first digital introduction. Choosing a self-love username shows your audience that you value inner peace, personal growth, and authentic self-respect.",
      "Browse over 100+ curated self-love usernames across Aesthetic, Queen Energy, Minimalist, Healing, Savage, and Cute themes. Tap any handle to copy in 1 click.",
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
    name: "Self-Love Instagram Usernames",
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
