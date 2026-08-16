import {
  attitudeCaptionCategories,
  captionTips,
  attitudeFaqs,
  subPages,
} from "@/data/instagram-captions-for-girls";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Attitude Captions for Instagram for Girl (2026) – 96+ Savage & Queen Lines",
  description:
    "Find the best attitude captions for Instagram for girls. 96+ savage, queen energy, boss girl, unbothered, and sassy lines ready to copy in one click.",
  keywords: [
    "attitude captions for instagram for girl",
    "attitude captions for girls",
    "savage captions for girls",
    "queen attitude captions",
    "boss girl captions",
    "unbothered captions for girls",
  ],
  canonical: "https://www.biosstyle.com/captions/instagram-captions-for-girls-attitude",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "savage-attitude": "pink",
  "queen-energy": "amber",
  "boss-mode": "purple",
  unbothered: "cyan",
  "short-attitude": "pink",
  "hindi-attitude": "pink",
};

const categories: ContentCategory[] = attitudeCaptionCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.captions.map((caption, index) => ({
    id: `girl-att-cap-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
    language: cat.id === "hindi-attitude" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "96+ Savage & Queen Captions · Updated 2026",
    titlePrimary: "Attitude Captions",
    titleSecondary: "for Instagram Girls",
    subheading:
      "Showcase your queen energy with 96+ savage, boss girl, unbothered, and bold captions that demand attention.",
    stats: [
      { value: "96+", label: "Attitude Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: captionTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.desc,
  })),
  faqs: attitudeFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: subPages.map((s) => ({
    href: s.href,
    title: s.title,
    emoji: s.emoji,
    description: s.description,
  })),
  seoIntro: {
    title: "Unapologetic Attitude Captions for Bold Profiles",
    paragraphs: [
      "When your outfit is on point and your energy is untouchable, a sweet caption simply won't cut it. You need a line that matches your fierce presence.",
      "Explore 96+ attitude captions for girls across Savage, Queen Energy, Boss Mode, and Unbothered categories. Copy in one click.",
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
    name: "Attitude Captions for Instagram for Girl",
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
  mainEntity: attitudeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
