import { bioCategories, faqs } from "@/data/instagram-stylish-bio-data";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Stylish Bio – 500+ Cool Bios for Boys & Girls (2026)",
  description:
    "Find the best Instagram stylish bio ideas for boys and girls. Browse 500+ bios, copy fancy symbols, and generate cool fonts for your bio instantly.",
  keywords: [
    "instagram stylish bio",
    "stylish instagram bio",
    "cool instagram bio",
    "instagram bio with symbols",
    "instagram font generator",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-stylish-bio",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "boys-attitude": "cyan",
  "girls-aesthetic": "pink",
  "cool-stylish": "purple",
  "vip-attitude": "mixed",
  "short-one-word": "cyan",
  "hindi-stylish": "pink",
  "two-line": "purple",
  "love-stylish": "pink",
};

const categories: ContentCategory[] = bioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "purple",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio,
    category: cat.id,
    language: cat.id === "hindi-stylish" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "500+ Stylish Bios · Updated 2026",
    titlePrimary: "Instagram Stylish Bio",
    titleSecondary: "for Boys & Girls",
    subheading:
      "Discover copy-ready stylish Instagram bios, fancy fonts, and aesthetic symbols to make your profile pop.",
    stats: [
      { value: "500+", label: "Bio Ideas" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "✨",
      title: "Use stylish Unicode fonts",
      text: "Unicode characters and stylish font styles give your bio an exclusive aesthetic look that standard text cannot match.",
    },
    {
      icon: "💎",
      title: "Add VIP symbols",
      text: "Symbols like 👑, ⚡, ✦, and 💎 act as visual anchors and frame your username and bio lines.",
    },
    {
      icon: "🎯",
      title: "Keep it uncluttered",
      text: "Choose 1 to 2 stylish lines rather than cluttering with too many competing fonts and emojis.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "👑",
      description: "Attitude, swag, and VIP bios.",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👸",
      description: "Aesthetic, cute, and sassy bios.",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Usernames",
      emoji: "✨",
      description: "Fancy and aesthetic username ideas.",
    },
    {
      href: "/bios/nepali-bio-for-instagram",
      title: "Nepali Bio for Instagram",
      emoji: "🏔️",
      description: "Authentic Nepali bios and quotes.",
    },
  ],
  seoIntro: {
    title: "How to Create a Stylish Instagram Bio",
    paragraphs: [
      "A stylish Instagram bio instantly elevates your profile, signaling aesthetic taste, creativity, and uniqueness.",
      "Browse our library of 500+ stylish bios designed for boys, girls, VIP profiles, and aesthetic feeds. Tap to copy directly into your Instagram bio.",
    ],
  },
  contentType: "bio",
  accentColor: "purple",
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
    name: "Instagram Stylish Bio",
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
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
