import {
  generalCaptionCategories,
  captionTips,
  mainFaqs,
  subPages,
} from "@/data/instagram-captions-for-girls";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Captions for Girls (2026) – 150+ Cute, Attitude, Classy & Aesthetic",
  description:
    "Find the best Instagram captions for girls. 150+ attitude, self-love, classy, aesthetic, nature, sassy, and smile captions ready to copy in one click.",
  keywords: [
    "instagram captions for girls",
    "captions for girls instagram",
    "attitude captions for instagram for girl",
    "self love captions for instagram for girl",
    "aesthetic captions for girls",
    "classy instagram captions for girls",
  ],
  canonical: "https://www.biosstyle.com/captions/instagram-captions-for-girls",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  "self-love": "purple",
  aesthetic: "cyan",
  happiness: "amber",
  classy: "amber",
  nature: "emerald",
  sassy: "pink",
  single: "purple",
};

const categories: ContentCategory[] = generalCaptionCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.captions.map((caption, index) => ({
    id: `girl-cap-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "150+ Ready-to-Copy Captions · Updated 2026",
    titlePrimary: "Instagram Captions",
    titleSecondary: "for Girls",
    subheading:
      "Find the best captions for your selfies, outfits, aesthetic photos, and reels — attitude, self-love, classy, aesthetic, and sassy lines ready to copy.",
    stats: [
      { value: "150+", label: "Girl Captions" },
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
  faqs: mainFaqs.map((f) => ({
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
    title: "How to Choose the Perfect Instagram Caption for Girls",
    paragraphs: [
      "A caption transforms an ordinary photo into a high-engagement post. Whether you're feeling classy, fiercely independent, or softly aesthetic, the right words resonate with your followers.",
      "Explore 150+ Instagram captions for girls across Attitude, Self Love, Classy, Aesthetic, Sassy, and Nature vibes. Copy any line with one tap.",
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
    name: "Instagram Captions for Girls",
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
  mainEntity: mainFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
