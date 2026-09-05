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
    label: "Sad Girl",
    emoji: "🌧️",
    description: "Sad username for Instagram for girl ideas with soft, poetic flair.",
    usernames: [
      {
        username: "teardrop.bloom",
        meaning: "A fragile flower made from gentle sorrow.",
        tags: ["girl", "soft", "sad"],
      },
      {
        username: "midnight.sigh",
        meaning: "Quiet late-night emotion with a wistful tone.",
        tags: ["midnight", "wistful", "girl"],
      },
      {
        username: "velvet.rain",
        meaning: "Soft mood washed in rainy nostalgia.",
        tags: ["rain", "nostalgic", "girl"],
      },
      {
        username: "lily.ache",
        meaning: "Delicate floral pain with poetic meaning.",
        tags: ["floral", "poetic", "sad"],
      },
      {
        username: "solace.shade",
        meaning: "A calm place inside the shadows.",
        tags: ["calm", "shadow", "girl"],
      },
      {
        username: "fading.note",
        meaning: "A quiet memory that slowly disappears.",
        tags: ["memory", "quiet", "sad"],
      },
      {
        username: "soft.echoes",
        meaning: "Gentle echoes of a feeling that lingers.",
        tags: ["gentle", "echo", "girl"],
      },
      {
        username: "whispered.hope",
        meaning: "A tiny hope carried in a hush.",
        tags: ["hope", "whisper", "sad"],
      },
    ],
  },
  {
    id: "boys",
    label: "Sad Boy",
    emoji: "🌙",
    description: "Sad usernames for Instagram for boys with moody, introspective energy.",
    usernames: [
      {
        username: "broken.sky",
        meaning: "A vast mood fractured by quiet sadness.",
        tags: ["sky", "moody", "boy"],
      },
      {
        username: "hollow.echo",
        meaning: "An empty sound with a lingering edge.",
        tags: ["echo", "empty", "sad"],
      },
      {
        username: "distant.fault",
        meaning: "A remote regret that still feels near.",
        tags: ["regret", "moody", "boy"],
      },
      {
        username: "frosted.vein",
        meaning: "Cold emotion moving through quiet intensity.",
        tags: ["cold", "intense", "sad"],
      },
      {
        username: "embers.void",
        meaning: "Fading warmth in a hollow space.",
        tags: ["void", "fading", "boy"],
      },
      {
        username: "shadowed.chord",
        meaning: "A dark melody that keeps playing.",
        tags: ["music", "dark", "sad"],
      },
      {
        username: "lonely.compass",
        meaning: "Direction felt alone beneath the stars.",
        tags: ["lonely", "navigation", "boy"],
      },
      {
        username: "rusted.heart",
        meaning: "A heart worn quietly by time.",
        tags: ["rust", "time", "sad"],
      },
    ],
  },
  {
    id: "poetic",
    label: "Poetic Sad",
    emoji: "🖋️",
    description: "Sad username for Instagram names that feel poetic, literary, and emotional.",
    usernames: [
      {
        username: "sapphire.adieu",
        meaning: "A blue farewell with graceful sadness.",
        tags: ["blue", "farewell", "poetic"],
      },
      {
        username: "quiver.lullaby",
        meaning: "A trembling song meant for quiet nights.",
        tags: ["song", "quiet", "sad"],
      },
      {
        username: "paper.tide",
        meaning: "Fading words carried by an incoming wave.",
        tags: ["paper", "wave", "poetic"],
      },
      {
        username: "last.december",
        meaning: "A memory wrapped in winter stillness.",
        tags: ["winter", "memory", "sad"],
      },
      {
        username: "wistful.sonnet",
        meaning: "A short poem that never reached its listener.",
        tags: ["poem", "wistful", "poetic"],
      },
      {
        username: "chrysalis.mourn",
        meaning: "Grief before transformation begins.",
        tags: ["grief", "transformation", "sad"],
      },
      {
        username: "absent.waltz",
        meaning: "Dancing with a presence that is no longer there.",
        tags: ["dance", "absence", "poetic"],
      },
      {
        username: "fable.in.ruin",
        meaning: "A fairy tale that ended in quiet fragments.",
        tags: ["fairytale", "ruin", "sad"],
      },
    ],
  },
  {
    id: "short",
    label: "Short Sad",
    emoji: "⚡",
    description: "Short sad usernames for Instagram that are compact, clean, and poignant.",
    usernames: [
      {
        username: "pale.x",
        meaning: "Minimal mood in six characters.",
        tags: ["short", "pale", "sad"],
      },
      {
        username: "gloom.i",
        meaning: "Direct sorrow with a soft ending.",
        tags: ["gloom", "short", "sad"],
      },
      {
        username: "dim.mo",
        meaning: "Faint light fading into the dark.",
        tags: ["dim", "faint", "short"],
      },
      {
        username: "hollow.q",
        meaning: "Short emptiness that feels modern.",
        tags: ["empty", "modern", "short"],
      },
      {
        username: "ache.xo",
        meaning: "A deep pang wrapped in a signoff.",
        tags: ["ache", "signoff", "sad"],
      },
      {
        username: "numb.z",
        meaning: "Quiet detachment in five letters.",
        tags: ["numb", "short", "quiet"],
      },
    ],
  },
  {
    id: "grunge",
    label: "Sad Grunge",
    emoji: "🖤",
    description: "Sad grunge usernames for Instagram with raw, alternative, and moody textures.",
    usernames: [
      {
        username: "static.ache",
        meaning: "TV fuzz mixed with raw emotional pain.",
        tags: ["static", "grunge", "raw"],
      },
      {
        username: "rust.and.ash",
        meaning: "Decay and remnants of what used to be.",
        tags: ["decay", "ash", "grunge"],
      },
      {
        username: "broken.needle",
        meaning: "A record that skips on the same sad moment.",
        tags: ["record", "music", "grunge"],
      },
      {
        username: "acid.tears",
        meaning: "Sharp sorrow that burns quietly.",
        tags: ["sharp", "sorrow", "dark"],
      },
      {
        username: "faded.denim.x",
        meaning: "Worn out with time and emotional wear.",
        tags: ["worn", "vintage", "grunge"],
      },
      {
        username: "decayed.halo",
        meaning: "Innocence broken into dark alternative style.",
        tags: ["halo", "dark", "alternative"],
      },
    ],
  },
  {
    id: "melancholy",
    label: "Melancholy & Rainy",
    emoji: "🌧️",
    description: "Melancholic and rainy usernames for quiet, introspective Instagram profiles.",
    usernames: [
      {
        username: "pluviophile.sigh",
        meaning: "A lover of rain quietly breathing in the storm.",
        tags: ["rain", "storm", "poetic"],
      },
      {
        username: "petrichor.grief",
        meaning: "The scent of rain mixed with sorrow.",
        tags: ["petrichor", "rain", "sad"],
      },
      {
        username: "cloudburst.haze",
        meaning: "Sudden rain turning the world foggy.",
        tags: ["rain", "fog", "melancholy"],
      },
      {
        username: "drizzle.memory",
        meaning: "Gentle rain carrying quiet thoughts.",
        tags: ["drizzle", "memory", "peaceful"],
      },
      {
        username: "grey.horizon.x",
        meaning: "A vast sky without sunshine.",
        tags: ["grey", "horizon", "quiet"],
      },
      {
        username: "november.rain.co",
        meaning: "Late autumn chill in a classic handle.",
        tags: ["autumn", "rain", "chill"],
      },
    ],
  },
];

export const pageMetadata = {
  title: "100+ Sad Instagram Usernames for Girls & Boys [2026]",
  description:
    "Copy 100+ sad Instagram usernames for girls & boys. Poetic handles, grunge aesthetic & melancholy names ready to copy in 1 click.",
  keywords: [
    "sad instagram usernames",
    "sad username for instagram",
    "sad username for instagram for girl",
    "sad names for instagram for girl",
    "sad usernames for instagram for boys",
    "poetic sad usernames",
    "grunge sad usernames instagram",
  ],
  canonical: "https://www.biosstyle.com/usernames/sad-instagram-usernames",
  lastModified: "2026-09-05",
};

const categoryAccentMap: Record<string, AccentColor> = {
  girls: "pink",
  boys: "cyan",
  poetic: "purple",
  short: "purple",
  grunge: "purple",
  melancholy: "cyan",
};

const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "purple",
  items: cat.usernames.map((item, index) => ({
    id: `sad-user-${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "50+ Poetic & Moody Handles · Updated 2026",
    titlePrimary: "Sad Instagram",
    titleSecondary: "Usernames & Moody Handles",
    subheading:
      "Express quiet emotion, rainy nostalgia, and introspective depth with 50+ sad and poetic Instagram handles ready to copy.",
    stats: [
      { value: "50+", label: "Sad Handles" },
      { value: `${categories.length}`, label: "Vibes" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🌧️",
      title: "Use Poetic Imagery",
      text: "Imagery like 'midnight.sigh' or 'velvet.rain' communicates depth without being overly literal.",
    },
    {
      icon: "🌙",
      title: "Contrast Light and Shadow",
      text: "Pairing a soft word with a melancholy word (e.g. teardrop.bloom) creates poignant emotional beauty.",
    },
    {
      icon: "⚡",
      title: "Keep It Subtle",
      text: "Subtle usernames feel authentic, artistic, and deeply resonant on quiet profile themes.",
    },
  ],
  faqs: [
    {
      question: "What is a good sad username for Instagram?",
      answer:
        "A great sad username uses evocative imagery: teardrop.bloom, broken.sky, sapphire.adieu, velvet.rain. These communicate mood through poetry.",
    },
    {
      question: "What are sad usernames for girls?",
      answer:
        "Soft, delicate sad handles for girls: teardrop.bloom, midnight.sigh, velvet.rain, lily.ache.",
    },
    {
      question: "What are sad usernames for boys?",
      answer:
        "Moody, introspective handles for boys: broken.sky, hollow.echo, distant.fault, rusted.heart.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/sad-dp-for-instagram",
      title: "Sad DP for Instagram",
      emoji: "🥀",
      description: "Moody & emotional profile pictures",
    },
    {
      href: "/bios/sad-bio-instagram-in-hindi",
      title: "Sad Bio in Hindi",
      emoji: "🌧️",
      description: "Emotional Hindi bios",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Usernames",
      emoji: "✨",
      description: "Soft aesthetic handles",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "🌸",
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
    title: "Poetic & Melancholy Instagram Usernames",
    paragraphs: [
      "A sad or melancholy username creates an immediate atmosphere of emotional depth, vulnerability, and quiet introspection.",
      "Browse 50+ sad Instagram usernames across Sad Girl, Sad Boy, Poetic, Short, Grunge, and Melancholy categories. Tap to copy in one click.",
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
    name: "Sad Instagram Usernames",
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
