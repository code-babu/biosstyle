import {
  selfLoveCaptions,
  captionCategories,
  mainPageSEO,
  mainFAQs,
  internalLinks,
} from "@/data/Selflovedata";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Self Love Captions for Instagram (2026) – 500+ Short, Savage & Aesthetic",
  description:
    "Best self love captions for Instagram — 500+ short, savage, aesthetic, funny & motivational captions. Copy in one click.",
  keywords: [
    "self love captions for instagram",
    "short self love captions for instagram",
    "savage self love captions for instagram",
    "instagram captions for self love",
    "caption for self love on instagram",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "purple",
  savage: "pink",
  motivational: "cyan",
  aesthetic: "purple",
  funny: "amber",
  deep: "cyan",
  confidence: "amber",
  healing: "emerald",
  baddie: "pink",
};

const categories: ContentCategory[] = captionCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "purple",
    items: selfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "500+ Self Love Captions · Updated 2026",
    titlePrimary: "Self Love Captions",
    titleSecondary: "for Instagram",
    subheading:
      "Celebrate your journey, confidence, and inner glow with 500+ short, savage, aesthetic, and healing self love captions.",
    stats: [
      { value: "500+", label: "Captions" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Affirm Yourself",
      text: "A self love caption reminds you and your followers that confidence comes from within.",
    },
    {
      icon: "🌿",
      title: "Short & Punchy",
      text: "Short 2 to 4 word affirmations like 'I am the prize' create an instant high-impact message.",
    },
    {
      icon: "💎",
      title: "Own Your Story",
      text: "Healing and growth captions show authenticity, vulnerability, and quiet strength.",
    },
  ],
  faqs: mainFAQs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: internalLinks.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
    description: r.desc,
  })),
  seoIntro: {
    title: "Why Self Love Captions Elevate Your Instagram Presence",
    paragraphs: [
      "In a social media landscape filled with comparison, posting with genuine self love and confidence is the ultimate flex.",
      "Explore 500+ self love captions for Instagram across Short, Savage, Motivational, Aesthetic, Deep, Confidence, and Healing themes.",
    ],
  },
  contentType: "caption",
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
    name: "Self Love Captions for Instagram",
    numberOfItems: selfLoveCaptions.length,
    itemListElement: selfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: mainFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
