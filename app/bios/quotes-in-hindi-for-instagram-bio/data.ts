import {
  QUOTES,
  CATEGORIES,
} from "@/data/quotes-in-hindi-for-instagram-bio";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Quotes in Hindi for Instagram Bio (2026) – 250+ Best Hindi Bio Quotes",
  description:
    "Find the best quotes in Hindi for Instagram bio. 250+ attitude, motivational, love, sad, and life quotes in Hindi with English translation. Copy in one click.",
  keywords: [
    "quotes in hindi for instagram bio",
    "hindi quotes for instagram bio",
    "instagram bio quotes hindi",
    "attitude quotes in hindi for instagram bio",
    "motivational quotes in hindi for bio",
    "hindi bio lines copy paste",
  ],
  canonical: "https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio",
  lastModified: "2026-05-29",
};

// Extract unique categories from QUOTES
const categoryNames = Array.from(new Set(QUOTES.map((q) => q.category)));

const categoryEmojiMap: Record<string, string> = {
  Attitude: "🔥",
  Love: "💜",
  Sad: "🥀",
  Motivational: "⚡",
  Life: "🌙",
  Success: "🏆",
  Broken: "💔",
  Royal: "👑",
  Simple: "🤍",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Attitude: "pink",
  Love: "purple",
  Sad: "cyan",
  Motivational: "mixed",
  Life: "cyan",
  Success: "amber",
  Broken: "purple",
  Royal: "pink",
  Simple: "emerald",
};

const categories: ContentCategory[] = categoryNames.map((catName) => ({
  id: catName.toLowerCase(),
  title: `${catName} Quotes`,
  emoji: categoryEmojiMap[catName] || "✨",
  accent: categoryAccentMap[catName] || "pink",
  items: QUOTES.filter((q) => q.category === catName).map((item) => ({
    id: `quote-${item.id}`,
    text: item.hindi,
    translation: item.english,
    category: item.category.toLowerCase(),
    tags: item.tags,
    language: "Hindi",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "250+ Ready-to-Copy Hindi Quotes · Updated 2026",
    titlePrimary: "Quotes in Hindi",
    titleSecondary: "for Instagram Bio",
    subheading:
      "Find and copy 250+ powerful Hindi quotes for your Instagram bio — attitude, motivation, love, life lessons, and success with English translations.",
    stats: [
      { value: "250+", label: "Hindi Quotes" },
      { value: `${categoryNames.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💡",
      title: "Choose Meaningful Quotes",
      text: "Hindi quotes carry profound emotional weight. Select a line that genuinely represents your outlook on life.",
    },
    {
      icon: "✍️",
      title: "Include Translation or Emojis",
      text: "Pairing a Hindi line with a relevant emoji creates a visually balanced, aesthetic bio that attracts followers.",
    },
    {
      icon: "⚡",
      title: "Keep it Punchy",
      text: "One to two lines of powerful Hindi phrasing create maximum impact on profile visitors.",
    },
  ],
  faqs: [
    {
      question: "How do I choose the best Hindi quote for my Instagram bio?",
      answer:
        "Select a quote that resonates with your true personality — motivational for ambitious profiles, attitude for bold personas, or philosophical for reflective feeds.",
    },
    {
      question: "Are Hindi quotes good for Instagram reach?",
      answer:
        "Yes, Hindi quotes and shayaris resonate deeply with Indian and South Asian audiences, frequently driving higher profile engagement and follower growth.",
    },
    {
      question: "How do I copy and paste Hindi quotes into Instagram?",
      answer:
        "Tap the Copy button next to any quote on this page, open your Instagram profile, tap 'Edit Profile', paste into the bio field, and tap Save.",
    },
  ],
  relatedPages: CATEGORIES.map((cat) => ({
    href: cat.href,
    title: cat.label,
    emoji: "✨",
  })),
  seoIntro: {
    title: "Why Use Hindi Quotes in Your Instagram Bio?",
    paragraphs: [
      "A Hindi quote connects instantly with emotion, philosophy, and cultural pride. It elevates a standard profile into an inspiring space that stands out.",
      "Browse over 250+ curated quotes in Hindi with full English translations across Attitude, Success, Life, Motivation, and Love. Copy directly with one tap.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageMetadata.title,
  description: pageMetadata.description,
  url: pageMetadata.canonical,
  inLanguage: "hi",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Quotes in Hindi for Instagram Bio",
    numberOfItems: QUOTES.length,
    itemListElement: QUOTES.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.hindi,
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
