import { nepaliBios, bioCategories as sourceCategories, pageSEO, faqs } from "@/data/nepaliBioData";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: pageSEO.title,
  description: pageSEO.description,
  keywords: [
    "nepali bio for instagram",
    "nepali attitude bio",
    "nepali quotes for instagram bio",
    "nepali shayari for instagram",
    "best nepali bio",
  ],
  canonical: pageSEO.canonical,
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  love: "purple",
  sad: "cyan",
  funny: "amber",
  motivational: "mixed",
  stylish: "purple",
  desh: "emerald",
  friendship: "cyan",
  boys: "cyan",
  girls: "pink",
};

const categories: ContentCategory[] = sourceCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    accent: categoryAccentMap[cat.id] || "pink",
    items: nepaliBios
      .filter((b) => b.category === cat.id)
      .map((item) => ({
        id: `nepali-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
        language: "Nepali",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Nepali Bios · Updated 2026",
    titlePrimary: "Nepali Bio",
    titleSecondary: "for Instagram (नेपाली)",
    subheading:
      "Copy the best Nepali bios — attitude, love, sad, funny, and national pride, ready to paste into your Instagram profile.",
    stats: [
      { value: "200+", label: "Nepali Lines" },
      { value: "10", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🏔️",
      title: "Express Nepali Identity",
      text: "Nepali language and Devanagari script give your bio a distinct, authentic cultural identity.",
    },
    {
      icon: "✍️",
      title: "Use 2-line formatting",
      text: "Two short Nepali lines with a rhyme or attitude punchline look best on Instagram profiles.",
    },
    {
      icon: "🔥",
      title: "Add bold attitude",
      text: "Nepali attitude bios are among the most popular and memorable bio formats on Instagram.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari",
      emoji: "📜",
      description: "Hindi shayari and poetic bio lines.",
    },
    {
      href: "/bios/quotes-in-hindi-for-instagram-bio",
      title: "Quotes in Hindi for Bio",
      emoji: "✨",
      description: "Inspirational Hindi bio quotes.",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "👑",
      description: "Cool and stylish bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👸",
      description: "Cute and attitude bios for girls.",
    },
  ],
  seoIntro: {
    title: "Best Nepali Bio Ideas for Instagram Profiles",
    paragraphs: [
      "Whether you are looking for fiery attitude lines, sweet love quotes, or patriotic pride in Nepali, our curated collection has everything you need.",
      "Explore 200+ Nepali bios across Attitude, Love, Sad, Funny, Motivational, Boys, and Girls categories. Copy any bio in one tap.",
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
  inLanguage: "ne",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Nepali Bio for Instagram",
    numberOfItems: nepaliBios.length,
    itemListElement: nepaliBios.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
