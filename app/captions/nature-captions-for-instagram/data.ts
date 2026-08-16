import { CAPTION_CATEGORIES, FAQ, RELATED_CATEGORIES } from "@/data/nature-captions-data";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "200+ Best Nature Captions for Instagram (2026) – Short, Beautiful & Unique",
  description:
    "Find the perfect caption for Instagram nature posts — short nature captions, photography, waterfall, river, travel, Hindi, and Marathi lines. Updated 2026.",
  keywords: [
    "caption for instagram nature",
    "nature captions for instagram",
    "short nature captions for instagram",
    "nature love caption for instagram",
    "nature beauty captions for instagram",
    "nature photography captions for instagram",
  ],
  canonical: "https://www.biosstyle.com/captions/nature-captions-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  short: "emerald",
  love: "pink",
  girls: "pink",
  boys: "cyan",
  photography: "purple",
  travel: "cyan",
  waterfall: "cyan",
  hindi: "amber",
  marathi: "amber",
  "one-word": "emerald",
};

const categories: ContentCategory[] = CAPTION_CATEGORIES.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "emerald",
  items: cat.captions.map((caption, index) => ({
    id: `nature-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
    language: cat.id === "hindi" ? "Hindi" : cat.id === "marathi" ? "Marathi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Nature Captions · Updated 2026",
    titlePrimary: "Nature Captions",
    titleSecondary: "for Instagram (Green & Wild)",
    subheading:
      "Find the perfect nature caption for your landscape photos, hiking reels, sunsets, waterfalls, and outdoor adventures.",
    stats: [
      { value: "200+", label: "Nature Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🌿",
      title: "Match the Scenery",
      text: "Mountains need grand perspective, waterfalls need energetic flow, and forest walks need quiet, mindful words.",
    },
    {
      icon: "📸",
      title: "Short & Scenic",
      text: "Short nature one-liners like 'Go where it's green' let the photography take center stage.",
    },
    {
      icon: "🌍",
      title: "Add Location Tags",
      text: "Pairing your nature caption with a location tag dramatically increases Explore page discovery.",
    },
  ],
  faqs: FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_CATEGORIES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "How to Caption Your Nature Photos on Instagram",
    paragraphs: [
      "Whether it's a serene mountain vista, a rushing waterfall, or a quiet forest trail, nature photography deserves poetic, evocative words.",
      "Explore 200+ nature captions across Short, Nature Love, Photography, Waterfalls, Trekking, Hindi, and Marathi quotes. Tap to copy instantly.",
    ],
  },
  contentType: "caption",
  accentColor: "emerald",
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
    name: "Nature Captions for Instagram",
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
  mainEntity: FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
