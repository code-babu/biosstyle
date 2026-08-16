import {
  boysAttitudeBioCategories,
  attitudeBioTips,
  boysFaqs,
  relatedPages,
} from "@/data/attitudeBioData";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)",
  description:
    "Find the best attitude bio for Instagram for boy. 96+ savage, king, swag & motivational bios for boys with attitude. Copy in one click.",
  keywords: [
    "attitude bio for instagram",
    "instagram bio for boys attitude",
    "bio for instagram for boy attitude",
    "swag attitude bio for instagram for boy",
    "attitude bio for boys instagram",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "savage-attitude": "pink",
  "king-energy": "mixed",
  "lone-wolf": "purple",
  "swag-attitude": "cyan",
  "silent-killer": "purple",
  "dark-aesthetic": "pink",
  "short-punchy": "cyan",
  "hindi-attitude": "mixed",
};

const categories: ContentCategory[] = boysAttitudeBioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio,
    category: cat.id,
    language: cat.id === "hindi-attitude" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "96+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Attitude Bio",
    titleSecondary: "for Instagram Boy",
    subheading:
      "Pick the best Instagram bio for boys with attitude — savage, king, swag, dark, and motivational phrases that copy instantly.",
    stats: [
      { value: "96+", label: "Attitude Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: attitudeBioTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.desc,
  })),
  faqs: boysFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: relatedPages.map((r) => ({
    href: r.href,
    title: r.title,
    emoji: r.emoji,
    description: r.description,
  })),
  seoIntro: {
    title: "How to Build a High-Attitude Instagram Profile",
    paragraphs: [
      "A strong attitude bio establishes authority, confidence, and uniqueness before someone even scrolls your feed.",
      "Browse 96+ savage, king energy, and lone wolf attitude bios. Tap to copy and stand out instantly.",
    ],
  },
  contentType: "bio",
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
    name: "Attitude Bio for Instagram for Boy",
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
  mainEntity: boysFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
