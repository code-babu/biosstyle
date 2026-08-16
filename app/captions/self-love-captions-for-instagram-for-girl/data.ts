import {
  girlsSelfLoveCaptions,
  girlCategories,
  girlsFAQs,
  internalLinks,
} from "@/data/Selflovedata";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Self Love Captions for Instagram for Girl (2026) – 200+ Queen, Baddie & Soft Lines",
  description:
    "Best self love captions for Instagram for girls — short, queen energy, baddie, soft girl, and healing captions ready to copy in one click.",
  keywords: [
    "self love captions for instagram for girl",
    "short self love captions for instagram for girl",
    "self love captions for girls instagram",
    "queen energy captions for girl",
    "soft girl self love captions",
  ],
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram-for-girl",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "pink",
  queen: "amber",
  savage: "pink",
  soft: "pink",
  baddie: "purple",
  healing: "emerald",
  funny: "amber",
  deep: "cyan",
};

const categories: ContentCategory[] = girlCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: girlsSelfLoveCaptions
      .filter((c) => c.category === cat.id)
      .map((item) => ({
        id: `girl-selflove-${item.id}`,
        text: item.text,
        category: item.category,
        tags: item.tags,
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Girl Self Love Captions · Updated 2026",
    titlePrimary: "Self Love Captions",
    titleSecondary: "for Instagram Girls",
    subheading:
      "Empower your profile with 200+ queen energy, baddie, soft girl aesthetic, and healing self love captions.",
    stats: [
      { value: "200+", label: "Girl Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Queen Energy",
      text: "A self love caption shows that you are the main character of your own story.",
    },
    {
      icon: "🌸",
      title: "Soft Girl Aesthetic",
      text: "Soft, floral, and gentle captions create a dreamy, peaceful vibe for your aesthetic photos.",
    },
    {
      icon: "💅",
      title: "Baddie Confidence",
      text: "Bold, unbothered one-liners show that your confidence doesn't depend on external validation.",
    },
  ],
  faqs: girlsFAQs.map((f) => ({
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
    title: "Celebrate Yourself with Girl Self Love Captions",
    paragraphs: [
      "Every girl deserves to feel empowered, loved, and confident in her own skin. The right self love caption lets your true glow shine through.",
      "Explore 200+ self love captions for girls across Queen Energy, Savage, Soft Girl, Baddie, Healing, and Short categories. Tap to copy in one click.",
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
    name: "Self Love Captions for Instagram for Girl",
    numberOfItems: girlsSelfLoveCaptions.length,
    itemListElement: girlsSelfLoveCaptions.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: girlsFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
