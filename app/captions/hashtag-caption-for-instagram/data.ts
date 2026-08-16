import {
  INSTAGRAM_CAPTIONS,
  CAPTION_CATEGORIES,
  CAPTION_FAQ,
  CAPTION_TIPS,
  RELATED_PAGES,
} from "@/data/hashtag-captions-data";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Hashtag Caption for Instagram (2026) – Travel, Wedding, Gym & Aesthetic",
  description:
    "120+ hashtag captions for Instagram with viral hashtags. Travel, wedding, gym, friends, couples, sad, boy, and girl captions ready to copy.",
  keywords: [
    "hashtag caption for instagram",
    "hashtags captions for instagram",
    "caption and hashtag for instagram",
    "travel captions for instagram with hashtags",
    "wedding captions for instagram with hashtags",
    "gym captions for instagram with hashtags",
  ],
  canonical: "https://www.biosstyle.com/captions/hashtag-caption-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Travel: "cyan",
  Wedding: "pink",
  Gym: "amber",
  Friends: "emerald",
  Couples: "purple",
  Sad: "cyan",
  Boy: "cyan",
  Girl: "pink",
  "Royal Enfield": "amber",
  "Indian Wedding": "pink",
};

const categories: ContentCategory[] = CAPTION_CATEGORIES.filter((c) => c.key !== "All").map(
  (cat) => ({
    id: cat.key.toLowerCase().replace(/\s+/g, "-"),
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.key] || "pink",
    items: INSTAGRAM_CAPTIONS.filter((c) => c.category === cat.key).map((item) => ({
      id: `tag-${item.id}`,
      text: `${item.caption}\n\n${item.hashtags.join(" ")}`,
      category: item.category.toLowerCase(),
      vibe: item.vibe,
      tags: item.hashtags,
      language: item.language,
    })),
  })
);

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "120+ Hashtag Captions · Updated 2026",
    titlePrimary: "Hashtag Captions",
    titleSecondary: "for Instagram",
    subheading:
      "Level up your reach with 120+ trending captions and viral hashtags for travel, weddings, gym, friends, couples, and reels.",
    stats: [
      { value: `${INSTAGRAM_CAPTIONS.length}+`, label: "Captions" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "Viral", label: "Hashtags" },
    ],
  },
  categories,
  tips: CAPTION_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: CAPTION_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "How to Use Hashtags and Captions Together for Maximum Reach",
    paragraphs: [
      "Pairing a compelling caption with high-volume, relevant hashtags gives Instagram's algorithm the exact signals it needs to recommend your post on the Explore page.",
      "Explore 120+ caption and hashtag pairings across Travel, Weddings, Gym workouts, Friends, and Royal Enfield posts. Copy both caption and hashtags with a single tap.",
    ],
  },
  contentType: "caption",
  accentColor: "cyan",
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
    name: "Hashtag Caption for Instagram",
    numberOfItems: INSTAGRAM_CAPTIONS.length,
    itemListElement: INSTAGRAM_CAPTIONS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.caption,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CAPTION_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
