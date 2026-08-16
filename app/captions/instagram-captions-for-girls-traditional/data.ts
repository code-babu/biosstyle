import {
  traditionalCaptionCategories,
  captionTips,
  traditionalFaqs,
  subPages,
} from "@/data/instagram-captions-for-girls";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Traditional Captions for Instagram for Girl (2026) – Saree, Kurti, Lehenga & Festive",
  description:
    "100+ traditional captions for Instagram for girls. Saree, kurti, lehenga, suit, Navratri, Diwali, Eid, and ethnic outfit captions ready to copy in one click.",
  keywords: [
    "traditional captions for instagram for girl",
    "saree captions for instagram",
    "kurti captions for instagram for girl",
    "lehenga captions for instagram for girl",
    "traditional look captions for instagram",
    "ethnic captions for instagram",
  ],
  canonical: "https://www.biosstyle.com/captions/instagram-captions-for-girls-traditional",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "traditional-look": "pink",
  "saree-captions": "pink",
  "kurti-captions": "amber",
  "suit-captions": "purple",
  "lehenga-captions": "pink",
  "navratri-captions": "amber",
  "diwali-captions": "amber",
  "eid-captions": "emerald",
  "outfit-captions": "purple",
  "black-dress": "purple",
};

const categories: ContentCategory[] = traditionalCaptionCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.captions.map((caption, index) => ({
    id: `trad-cap-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Traditional & Ethnic Captions · Updated 2026",
    titlePrimary: "Traditional Captions",
    titleSecondary: "for Instagram Girls",
    subheading:
      "Find the perfect traditional look caption for your saree, kurti, lehenga, Diwali, and festive photos — copy in one click.",
    stats: [
      { value: "100+", label: "Traditional Lines" },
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
  faqs: traditionalFaqs.map((f) => ({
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
    title: "Celebrate Ethnic Elegance with Traditional Captions",
    paragraphs: [
      "There is unmatched grace in wearing traditional attire — whether it's a six-yard saree, a vibrant Navratri chaniya choli, or an elegant Diwali suit.",
      "Explore 100+ traditional and ethnic look captions across Saree, Kurti, Lehenga, Diwali, Eid, and festive celebrations. Copy in one tap.",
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
    name: "Traditional Captions for Instagram for Girl",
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
  mainEntity: traditionalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
