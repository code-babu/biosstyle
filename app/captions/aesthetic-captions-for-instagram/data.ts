import {
  AESTHETIC_CAPTIONS,
  AESTHETIC_CATEGORIES,
  AESTHETIC_FAQ,
  AESTHETIC_TIPS,
  RELATED_PAGES,
} from "@/data/aesthetic-captions";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Aesthetic Captions for Instagram (2026) – 100+ Boys, Girls, Short & One Word",
  description:
    "Aesthetic captions for Instagram for boys, girls, flower, friends, Hindi songs, short, one word, sun, and savage vibes. 100+ original captions ready to copy.",
  keywords: [
    "aesthetic captions for instagram",
    "aesthetic instagram captions",
    "aesthetic captions for girls",
    "aesthetic captions for boys",
    "aesthetic hindi captions instagram",
    "one word aesthetic captions",
    "short aesthetic captions",
  ],
  canonical: "https://www.biosstyle.com/captions/aesthetic-captions-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Boys: "cyan",
  Girls: "pink",
  Flower: "emerald",
  Short: "purple",
  "One Word": "cyan",
  Friends: "amber",
  Happy: "amber",
  Sun: "amber",
  Bubble: "pink",
  "Savage Flower": "purple",
  "Hindi Songs": "pink",
};

const categories: ContentCategory[] = AESTHETIC_CATEGORIES.filter((c) => c.key !== "All").map(
  (cat) => ({
    id: cat.key.toLowerCase().replace(/\s+/g, "-"),
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.key] || "purple",
    items: AESTHETIC_CAPTIONS.filter((c) => c.category === cat.key).map((item) => ({
      id: `aes-${item.id}`,
      text: item.text,
      translation: item.translation,
      category: item.category.toLowerCase(),
      vibe: item.vibe,
      isOneWord: item.isOneWord,
      isShort: item.isShort,
      language: item.language,
    })),
  })
);

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Aesthetic Captions · Updated 2026",
    titlePrimary: "Aesthetic Captions",
    titleSecondary: "for Instagram",
    subheading:
      "Browse aesthetic captions for boys, girls, flowers, Hindi songs, short one-word lines, sun, and savage vibes. Copy with one tap.",
    stats: [
      { value: `${AESTHETIC_CAPTIONS.length}+`, label: "Captions" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "10", label: "Vibes" },
    ],
  },
  categories,
  tips: AESTHETIC_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: AESTHETIC_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "How to Pick Aesthetic Captions for Instagram Posts",
    paragraphs: [
      "An aesthetic caption completes your photo by adding emotional mood, tone, and poetic intrigue that keeps followers engaged.",
      "Browse over 100+ original aesthetic captions across Dreamy, Golden, Melancholy, Savage Flower, One Word, and Hindi song lyrics.",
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
    name: "Aesthetic Captions for Instagram",
    numberOfItems: AESTHETIC_CAPTIONS.length,
    itemListElement: AESTHETIC_CAPTIONS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: AESTHETIC_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
