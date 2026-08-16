import {
  GIRL_ATTITUDE_BIOS,
  GIRL_CATEGORIES,
  GIRL_ATTITUDE_FAQ,
  GIRL_ATTITUDE_TIPS,
  RELATED_PAGES,
} from "@/data/swag-attitude-bio-for-instagram-for-girl";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Swag Attitude Bio for Instagram for Girl (2026) – 50+ Savage & Queen Bios",
  description:
    "Find the best swag attitude bio for Instagram for girl. 50+ savage, queen attitude, baddie, classy, and boss girl bios in English, Hindi & Hinglish. Copy in one click.",
  keywords: [
    "swag attitude bio for instagram for girl",
    "swag bio for girls instagram",
    "attitude bio for girls instagram",
    "baddie bio for instagram for girl",
    "queen attitude bio for girls",
  ],
  canonical: "https://www.biosstyle.com/bios/swag-attitude-bio-for-instagram-for-girl",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "Queen Attitude": "amber",
  "Self Love": "pink",
  "Boss Girl": "purple",
  Savage: "pink",
  Classy: "amber",
  Baddie: "pink",
  Independent: "cyan",
  Slay: "purple",
};

const categories: ContentCategory[] = GIRL_CATEGORIES.filter((c) => c.key !== "All").map((cat) => ({
  id: cat.key.toLowerCase().replace(/\s+/g, "-"),
  title: cat.label,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.key] || "pink",
  items: GIRL_ATTITUDE_BIOS.filter((b) => b.category === cat.key).map((item) => ({
    id: `swag-girl-${item.id}`,
    text: item.text,
    translation: item.translation,
    category: item.category.toLowerCase(),
    vibe: item.vibe,
    tags: item.tags,
    language: item.language,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "50+ Ready-to-Copy Swag Bios · Updated 2026",
    titlePrimary: "Swag Attitude Bio",
    titleSecondary: "for Instagram Girl",
    subheading:
      "Claim your crown with 50+ fierce, classy, baddie, and boss girl swag attitude bios in English, Hindi, and Hinglish.",
    stats: [
      { value: "50+", label: "Swag Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: GIRL_ATTITUDE_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: GIRL_ATTITUDE_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Slay Your Profile with Swag & Queen Energy",
    paragraphs: [
      "A girl with swag and attitude doesn't need to compete — she sets the standard. Your bio should reflect that effortless confidence.",
      "Explore 50+ copy-paste swag attitude bios for girls across Queen Attitude, Self Love, Boss Girl, Savage, and Baddie vibes.",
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
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Swag Attitude Bio for Instagram for Girl",
    numberOfItems: GIRL_ATTITUDE_BIOS.length,
    itemListElement: GIRL_ATTITUDE_BIOS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GIRL_ATTITUDE_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
