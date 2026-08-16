import {
  hindiSelfLoveCaptions,
  hindiCategories,
  hindiFAQs,
  internalLinks,
} from "@/data/Selflovedata";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Self Love Captions in Hindi for Instagram (2026) – 100+ Hindi & Punjabi Lines",
  description:
    "Best self love captions in Hindi for Instagram — attitude, motivational, deep, funny & Punjabi self love captions ready to copy in one click.",
  keywords: [
    "self love captions in hindi for instagram",
    "panjabi self love captions for instagram",
    "self love caption hindi",
    "hindi self love captions for instagram",
    "hindi caption for self love",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-in-hindi-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  motivational: "cyan",
  short: "purple",
  deep: "cyan",
  funny: "amber",
  punjabi: "amber",
  healing: "emerald",
};

const categories: ContentCategory[] = hindiCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: hindiSelfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `hindi-selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
        language: item.category === "punjabi" ? "Punjabi" : "Hindi",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Hindi & Punjabi Captions · Updated 2026",
    titlePrimary: "Self Love Captions",
    titleSecondary: "in Hindi (खुद से प्यार)",
    subheading:
      "Express deep self-respect, confidence, healing, and Punjabi swag with 100+ soulful Hindi self love captions.",
    stats: [
      { value: "100+", label: "Hindi Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Express Authentic Emotion",
      text: "Hindi and Punjabi self love captions connect with cultural depth and emotional truth.",
    },
    {
      icon: "🔥",
      title: "Bold Desi Attitude",
      text: "Lines like 'मैं अपनी favourite हूँ' bring instant charm and humor to your Instagram selfies.",
    },
    {
      icon: "🌿",
      title: "Healing & Self Care",
      text: "Soulful Devanagari lines encourage mindfulness, peace of mind, and inner growth.",
    },
  ],
  faqs: hindiFAQs.map((f) => ({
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
    title: "Best Hindi & Punjabi Self Love Captions for Instagram",
    paragraphs: [
      "जब आप खुद से प्यार करते हैं, तो दुनिया की राय बेअसर हो जाती है। हमारी हिंदी और पंजाबी सेल्फ़ लव कैप्शन्स आपकी असली पहचान को शब्दों में पिरोती हैं।",
      "100+ Hindi self love captions covering Attitude, Motivational, Short, Deep, Healing, and Punjabi categories. Copy with one tap.",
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
  inLanguage: "hi",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Self Love Captions in Hindi for Instagram",
    numberOfItems: hindiSelfLoveCaptions.length,
    itemListElement: hindiSelfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: hindiFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
