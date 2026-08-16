import { CAPTION_CATEGORIES, FAQ, RELATED_CATEGORIES } from "@/data/couple-captions-data";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "200+ Best Couple Captions for Instagram (2026) – Cute, Funny & Romantic",
  description:
    "Find the perfect couple captions for Instagram — short, funny, romantic, wedding, beach, travel, and Hindi. Updated 2026 collection for every couple photo.",
  keywords: [
    "instagram captions for couples",
    "couple captions for instagram",
    "short couple captions for instagram",
    "love captions for instagram for couples",
    "cute couple captions for instagram",
    "funny couple captions for instagram",
  ],
  canonical: "https://www.biosstyle.com/captions/instagram-captions-for-couples",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "purple",
  love: "pink",
  married: "amber",
  cute: "pink",
  funny: "amber",
  wedding: "pink",
  beach: "cyan",
  travel: "cyan",
  hindi: "pink",
  unique: "purple",
  sassy: "pink",
  classy: "amber",
  goals: "mixed",
};

const categories: ContentCategory[] = CAPTION_CATEGORIES.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.captions.map((caption, index) => ({
    id: `couple-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
    language: cat.id === "hindi" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Couple Captions · Updated 2026",
    titlePrimary: "Couple Captions",
    titleSecondary: "for Instagram",
    subheading:
      "Find the perfect Instagram caption for your partner — cute, romantic, funny, wedding, travel, and anniversary lines ready to copy.",
    stats: [
      { value: "200+", label: "Couple Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💑",
      title: "Match the Mood",
      text: "Cute photos need warm captions, silly photos need humor, and milestones deserve romantic expressions.",
    },
    {
      icon: "✨",
      title: "Keep It Natural",
      text: "Short one-liners like 'Better together' often feel more authentic than overly long paragraphs.",
    },
    {
      icon: "📸",
      title: "Inside Jokes Work Best",
      text: "Adding a personal inside joke or emoji gives your couple post an intimate, relatable feel.",
    },
  ],
  faqs: FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_CATEGORIES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Best Instagram Captions for Couple Photos & Reels",
    paragraphs: [
      "Whether you're posting a candid selfie, an anniversary portrait, a wedding reel, or a vacation sunset, the right couple caption captures the magic of your relationship.",
      "Explore 200+ couple captions across Short, Romantic Love, Funny banter, Wedding, Beach, and Hindi lines. Copy in one click.",
    ],
  },
  contentType: "caption",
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
    name: "Couple Captions for Instagram",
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
  mainEntity: FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
