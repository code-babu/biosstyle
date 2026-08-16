import {
  SAD_BIOS,
  SAD_CATEGORIES,
  SAD_BIO_FAQ,
  SAD_BIO_TIPS,
  RELATED_PAGES,
} from "@/data/sad-bio-hindi.data";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Sad Bio for Instagram in Hindi (2026) – 180+ Emotional & Broken Heart Bios",
  description:
    "Sad bio for Instagram in Hindi — 180+ emotional, broken heart, alone, dard, and breakup bios in Hindi with English translations. Copy-paste ready for 2026.",
  keywords: [
    "sad bio for instagram in hindi",
    "sad bio instagram in hindi",
    "sad bio in hindi for instagram",
    "broken heart bio in hindi",
    "alone bio for instagram in hindi",
    "dard bio hindi",
  ],
  canonical: "https://www.biosstyle.com/bios/sad-bio-instagram-in-hindi",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Dard: "pink",
  Akela: "cyan",
  "Toota Dil": "purple",
  Zindagi: "cyan",
  Bewafa: "pink",
  Yaadein: "amber",
  Aansu: "cyan",
  Khamoshi: "purple",
};

const categories: ContentCategory[] = SAD_CATEGORIES.filter((c) => c.key !== "All").map((cat) => ({
  id: cat.key.toLowerCase().replace(/\s+/g, "-"),
  title: `${cat.label} (${cat.key})`,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.key] || "cyan",
  items: SAD_BIOS.filter((b) => b.category === cat.key).map((item) => ({
    id: `sad-${item.id}`,
    text: item.hindi,
    translation: item.english,
    category: item.category.toLowerCase(),
    vibe: item.mood,
    tags: item.tags,
    language: "Hindi",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "180+ Ready-to-Copy Sad Hindi Bios · Updated 2026",
    titlePrimary: "Sad Bio for Instagram",
    titleSecondary: "in Hindi (दर्द भरी बायो)",
    subheading:
      "Express deep emotions, heartbreak, loneliness, and life lessons with 180+ soulful Hindi sad bios and English meanings.",
    stats: [
      { value: "180+", label: "Sad Hindi Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: SAD_BIO_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: SAD_BIO_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Express Your Real Feelings with Hindi Sad Bios",
    paragraphs: [
      "Sometimes silence isn't enough, and only the right words can capture the depth of pain, heartbreak, or solitude.",
      "Browse our extensive collection of 180+ sad bios for Instagram in Hindi covering Dard, Akela, Toota Dil, Bewafa, and Khamoshi. Every line is copy-paste ready.",
    ],
  },
  contentType: "bio",
  accentColor: "cyan",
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
    name: "Sad Bio for Instagram in Hindi",
    numberOfItems: SAD_BIOS.length,
    itemListElement: SAD_BIOS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.hindi,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SAD_BIO_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
