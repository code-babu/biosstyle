import {
  PAGE_META,
  BIO_CATEGORIES,
  BIO_FOR_GIRLS,
  BIO_TIPS,
  BIO_GIRLS_FAQS,
  RELATED_CATEGORIES,
} from "@/data/bio-for-girls";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Bio for Girls 2026 – 450+ Stylish & Attitude Bios",
  description: PAGE_META.description,
  keywords: [
    "instagram bio for girls",
    "cool instagram bio for girls",
    "instagram bio for girls stylish",
    "bio for instagram for girls attitude",
    "best bio for instagram for girls",
    "aesthetic bio for instagram for girl",
    "instagram vip bio for girls",
  ],
  canonical: PAGE_META.canonical,
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  aesthetic: "purple",
  cute: "cyan",
  vip: "mixed",
  hindi: "pink",
  simple: "cyan",
  stylish: "purple",
  "2-line": "pink",
};

// Filter out 'all' from the source categories and map to ContentCategory
const categories: ContentCategory[] = BIO_CATEGORIES.filter((c) => c.id !== "all").map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.id] || "pink",
  items: BIO_FOR_GIRLS.filter((b) => b.category === cat.id).map((b) => ({
    id: String(b.id),
    text: b.text,
    category: b.category,
    tags: b.tags,
    language: b.category === "hindi" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "450+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Instagram Bio",
    titleSecondary: "for Girls",
    subheading:
      "Find the best Instagram bio for girls — stylish, attitude, aesthetic, cute, VIP & Hindi options, all copy-paste ready for 2026.",
    stats: [
      { value: "450+", label: "Unique Bios" },
      { value: "9", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: BIO_TIPS.map((t) => ({
    icon: t.emoji,
    title: t.title,
    text: t.desc,
  })),
  faqs: BIO_GIRLS_FAQS.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_CATEGORIES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Make Your Instagram Bio Stand Out",
    paragraphs: [
      "Your Instagram bio is your digital signature. It's the first thing visitors notice when they land on your profile.",
      "Browse our curated collection of 450+ Instagram bios for girls across attitude, aesthetic, cute, VIP, Hindi, and 2-line styles. Tap any bio to copy instantly.",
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
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Instagram Bio for Girls",
    numberOfItems: BIO_FOR_GIRLS.length,
    itemListElement: BIO_FOR_GIRLS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BIO_GIRLS_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
