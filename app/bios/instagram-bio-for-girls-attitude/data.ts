import {
  girlsAttitudeBioCategories,
  attitudeBioTips,
  girlsFaqs,
  relatedPages,
} from "@/data/attitudeBioData";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Attitude Bio for Instagram for Girl – 96+ Queen, Swag & Savage Bios (2026)",
  description:
    "Find the best attitude bio for Instagram for girl. 96+ queen energy, swag, savage, independent, and stylish bios for girls — copy in one click.",
  keywords: [
    "attitude bio for instagram for girl",
    "bio for instagram for girls attitude",
    "instagram bio for girls attitude",
    "swag bio for girls instagram",
    "queen energy bio for girls",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "queen-energy": "pink",
  "swag-girls": "mixed",
  "savage-girls": "purple",
  "independent-girls": "cyan",
  "short-attitude": "pink",
  "dark-mysterious": "purple",
  "boss-mode": "mixed",
  "hindi-attitude-girls": "pink",
};

const categories: ContentCategory[] = girlsAttitudeBioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio,
    category: cat.id,
    language: cat.id === "hindi-attitude-girls" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "96+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Attitude Bio",
    titleSecondary: "for Instagram Girl",
    subheading:
      "Find the best Instagram bio for girls with attitude — queen energy, swag, savage, independent, and dark bios that are ready to copy.",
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
  faqs: girlsFaqs.map((f) => ({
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
    title: "Queen Energy & Attitude for Your Instagram Bio",
    paragraphs: [
      "Your Instagram bio sets the tone for your whole profile. A bold, unapologetic attitude bio shows you know your worth.",
      "Explore 96+ attitude bios for girls including queen energy, savage one-liners, independent vibes, and Hindi attitude shayaris.",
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
    name: "Attitude Bio for Instagram for Girl",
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
  mainEntity: girlsFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
