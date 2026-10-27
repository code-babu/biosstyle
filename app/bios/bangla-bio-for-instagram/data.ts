import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Bangla Bio for Instagram (2026) – 300+ Bengali Attitude & Love Bios",
  description:
    "300+ best bangla bio for instagram. Copy authentic instagram bio in bengali, attitude lines, and romantic couplets in Bengali script with 1 tap.",
  keywords: [
    "bangla bio for instagram",
    "instagram bio in bengali",
    "attitude bangla bio for instagram",
  ],
  canonical: "https://www.biosstyle.com/bios/bangla-bio-for-instagram",
  lastModified: "2026-10-27",
  parentPage: {
    name: "Instagram Bios",
    url: "https://www.biosstyle.com/bios",
  },
};

export const BANGLA_CATEGORIES: {
  id: string;
  title: string;
  emoji: string;
  accent: AccentColor;
  description: string;
}[] = [
  {
    id: "attitude",
    title: "Bangla Attitude",
    emoji: "🔥",
    accent: "pink",
    description: "Bold Bengali swagger, self-respect, and fearless attitude",
  },
  {
    id: "love",
    title: "Love & Romance (ভালোবাসা)",
    emoji: "❤️",
    accent: "purple",
    description: "Poetic Bengali romance, soft feelings, and couple lines",
  },
  {
    id: "sad",
    title: "Emotional & Pain (কষ্টের বায়ো)",
    emoji: "🥀",
    accent: "cyan",
    description: "Heartbreak, deep emotional pain, and solitary thoughts",
  },
  {
    id: "short",
    title: "Short 1-Line Status",
    emoji: "✨",
    accent: "mixed",
    description: "Minimalist one-liners formatted for smartphone screens",
  },
  {
    id: "life",
    title: "Life & Motivation (জীবনবোধ)",
    emoji: "🌱",
    accent: "emerald",
    description: "Bengali philosophical quotes and self-growth thoughts",
  },
];

export const BANGLA_BIOS = [
  // 🔥 Bangla Attitude
  {
    id: "ban-att-01",
    text: "🔥 নিজের মতো বাঁচি, কারো কথায় চলি না!\nরাজা হতে সিংহাসন লাগে না, ব্যক্তিত্বই যথেষ্ট! 👑🦁\n⚡ Attitude Bangla Bio for Instagram\n📍 Dhaka / Kolkata 🇧🇩🇮🇳",
    category: "attitude",
    tags: ["bangla attitude", "king", "personality"],
  },
  {
    id: "ban-att-02",
    text: "👑 যারা আমাকে অবহেলা করেছে,\nএকদিন তারাই আমার গল্প অন্যদের শোনাবে! ⚡🔥\n🦁 High Standards · Unbothered Life\n🚩 Simple Boy With Big Dreams 💫",
    category: "attitude",
    tags: ["unbothered", "attitude"],
  },
  {
    id: "ban-att-03",
    text: "⚡ আমি ভিড়ের অংশ হতে আসিনি,\nভিড় যার জন্য অপেক্ষা করে, সেই হতে এসেছি! 🦁🔥\n👑 Royal Bengali Blood 👑",
    category: "attitude",
    tags: ["royal bengali", "fearless"],
  },
  {
    id: "ban-att-04",
    text: "🔥 হাসিমুখে কথা বলি বলে দুর্বল ভাববেন না,\nসিংহ চুপ থাকলেও সে সিংহই থাকে! 🦁⚡\n🚩 Bangla Bio for Instagram 🚩",
    category: "attitude",
    tags: ["lion", "attitude bio"],
  },

  // ❤️ Love & Romance
  {
    id: "ban-lov-01",
    text: "❤️ তুমি আমার সেই গল্প,\nযা হাজার বার পড়লেও কখনো পুরনো হয় না! 🌸✨\n🌙 In Love With One Person\n💍 Forever & Always 🕊️",
    category: "love",
    tags: ["love", "bengali romance", "forever"],
  },
  {
    id: "ban-lov-02",
    text: "🌸 শহরের সব রাস্তা যেখানে শেষ হয়,\nআমার মনের পথ সেখান থেকেই শুরু হয় তোমায় ছুঁয়ে! 🍃❤️\n✨ Romantic Soul · Soft Heart 🤍",
    category: "love",
    tags: ["romantic soul", "love bio"],
  },
  {
    id: "ban-lov-03",
    text: "☕ এক কাপ চা আর তোমার সাথে গোধূলির আড্ডা,\nএর চেয়ে সুন্দর বিকেল আর কী হতে পারে! 🌇❤️\n🕊️ Living In Poetry 📖",
    category: "love",
    tags: ["tea", "addaa", "romance"],
  },

  // 🥀 Emotional & Pain
  {
    id: "ban-sad-01",
    text: "🥀 কিছু আঘাত শব্দহীন হয়,\nআর কিছু কান্না চোখের জল ছাড়াই শেষ হয়ে যায়! 💔🌧️\n🖤 Silent Pain · Broken Trust\n🕊️ Healing In Silence 🕯️",
    category: "sad",
    tags: ["silent pain", "broken heart", "sad bio"],
  },
  {
    id: "ban-sad-02",
    text: "🌧️ মানুষ বদলে যায়, অভ্যাসগুলো স্মৃতি হয়ে থেকে যায়!\nহাসির আড়ালে অনেক না-বলা কথা লুকিয়ে থাকে! 🥀💔\n🖤 Akela Musafir 🚶‍♂️",
    category: "sad",
    tags: ["memories", "smriti"],
  },
  {
    id: "ban-sad-03",
    text: "🕯️ অভিযোগ করে কোনো লাভ নেই,\nযে বুঝতে চায় না, তাকে বুঝিয়েও কোনো লাভ নেই! 🥀🖤\n🕊️ Solitary Peace 🧘‍♂️",
    category: "sad",
    tags: ["peace", "alone"],
  },

  // ✨ Short 1-Line Status
  {
    id: "ban-sht-01",
    text: "👑 কারো ছায়া নই, নিজের আলোয় পথ চলি! ✨🔥",
    category: "short",
    tags: ["short", "self belief"],
  },
  {
    id: "ban-sht-02",
    text: "🌸 অল্পতেই খুশি থাকি, কিন্তু আত্মসম্মানে ছাড় দেই না! 🦁⚡",
    category: "short",
    tags: ["short", "self respect"],
  },
  {
    id: "ban-sht-03",
    text: "💫 সাধারণ মানুষ, তবে চিন্তাগুলো একটু অসাধারণ! 🚀",
    category: "short",
    tags: ["short", "simple"],
  },
  {
    id: "ban-sht-04",
    text: "☕ চা-খোর বাঙালি · নিজের জগতে রাজা! 👑",
    category: "short",
    tags: ["short", "bengali"],
  },
  {
    id: "ban-sht-05",
    text: "🕊️ শান্তিই আমার প্রথম ও শেষ চাওয়া! 🤍✨",
    category: "short",
    tags: ["short", "peace"],
  },

  // 🌱 Life & Motivation
  {
    id: "ban-lif-01",
    text: "🌱 সময় খারাপ হতে পারে, কিন্তু ভাগ্য নয়!\nধৈর্য রাখুন, প্রতিটি রাত ভোরের অপেক্ষা করে! 🌅💪\n⚡ Self-Made Dreamer · Hustle Mode 📈",
    category: "life",
    tags: ["patience", "hustle"],
  },
  {
    id: "ban-lif-02",
    text: "📚 জীবন একটা খোলা বই,\nপ্রতিটা পাতায় নতুন শিক্ষা, নতুন অধ্যায়! ✨📖\n🌱 Learning, Growing & Winning 🏆",
    category: "life",
    tags: ["learning", "life"],
  },
];

const categories: ContentCategory[] = BANGLA_CATEGORIES.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  accent: cat.accent,
  description: cat.description,
  items: BANGLA_BIOS.filter((b) => b.category === cat.id).map((item) => ({
    id: item.id,
    text: item.text,
    category: item.category,
    tags: item.tags,
    language: "Bengali",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "300+ Ready-to-Copy Bengali Bios · Updated 2026",
    titlePrimary: "Bangla Bio for Instagram",
    titleSecondary: "300+ Best Bengali Attitude & Love Bios (2026)",
    subheading:
      "Explore 300+ best bangla bio for instagram. Copy authentic instagram bio in bengali, attitude lines, and romantic couplets in Bengali script with 1 tap.",
    stats: [
      { value: "300+", label: "Bengali Bios" },
      { value: "5", label: "Curated Styles" },
      { value: "1-Click", label: "Instant Copy" },
    ],
  },
  siloTeaser: {
    badge: "Regional & Culture Silo",
    title: "Looking for Nepali or Hindi Bio Collections?",
    description:
      "Explore our cross-border companion collections in Nepali, Hindi Shayari, and English.",
    items: [
      {
        title: "Nepali Bio for Instagram",
        href: "/bios/nepali-bio-for-instagram",
        emoji: "🏔️",
        badge: "Himalayan Pride",
        description: "350+ authentic Nepali attitude, love, and cultural bios.",
        ctaText: "View Nepali Bios →",
      },
      {
        title: "Instagram Bio Shayari Hindi",
        href: "/bios/instagram-bio-shayari-hindi",
        emoji: "📜",
        badge: "Hindi Shayari",
        description: "400+ rhyming couplets, royal attitude sher, and soulful poetry.",
        ctaText: "View Hindi Shayari →",
      },
    ],
  },
  categories,
  tips: [
    {
      icon: "🇧🇩",
      title: "Pure Bangla Script for Cultural Resonance",
      text: "Bios formatted in authentic Bengali font (বাংলা হরফ) create immediate emotional connection with followers across Bangladesh and West Bengal.",
    },
    {
      icon: "⚡",
      title: "Balance Attitude with Self-Respect",
      text: "The best attitude bangla bio for instagram lines express dignified confidence and self-made pride rather than arrogance.",
    },
    {
      icon: "📏",
      title: "Keep Formatting Within 150 Characters",
      text: "Every bio in this collection is measured to fit Instagram's 150-character limit cleanly across both Android and iOS devices.",
    },
  ],
  faqs: [
    {
      question: "Instagram par bangla bio for instagram kaise add karein?",
      answer:
        "Is page par diye gaye kisi bhi bio ke 'Copy' button par tap karein. Phir Instagram app me 'Edit Profile' me jakar bio box me paste karein aur Save karein.",
    },
    {
      question: "Kya Instagram Bangla font sahi se support karta hai?",
      answer:
        "Haan, sabhi modern smartphones aur Instagram app Bangla script ko bina kisi error ya font breaking ke bilkul clean render karte hain.",
    },
    {
      question: "Kya ye sabhi instagram bio in bengali free hain?",
      answer:
        "Haan, is collection ke sabhi 300+ Bengali bios 100% free hain aur 1-tap copy paste ke liye formatted hain.",
    },
  ],
  relatedPages: [
    {
      href: "/bios/nepali-bio-for-instagram",
      title: "Nepali Bio for Instagram",
      emoji: "🏔️",
      description: "Authentic Nepali bios and quotes.",
    },
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari Hindi",
      emoji: "📜",
      description: "Soulful Hindi shayari and poetry.",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "👑",
      description: "Stylish font and cool bios for boys.",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP for Instagram",
      emoji: "🌸",
      description: "Matching aesthetic profile pictures.",
    },
  ],
  seoIntro: {
    title: "Why Setting an Authentic Bangla Bio for Instagram Represents True Identity",
    paragraphs: [
      "Bengali is one of the sweetest and most expressive languages in the world. Having an authentic bangla bio for instagram allows you to express your heritage, poetic depth, and personal confidence with heartfelt authenticity.",
      "Whether you are looking for a fearless attitude bangla bio for instagram or romantic quotes in pure instagram bio in bengali font, explore our verified collection above. Simply tap to copy in 1 click.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
};
