import {
  instagramBioShayari,
  shayariCategories,
  pageSEO,
  faqs,
} from "@/data/instagram-bio-shayari-hindi";
import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: pageSEO.title,
  description: pageSEO.description,
  keywords: [
    "hindi shayari instagram bio",
    "instagram bio shayari hindi",
    "shayari for instagram bio",
    "hindi instagram bio quotes",
    "shayari bio copy",
  ],
  canonical: pageSEO.url,
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  love: "purple",
  sad: "cyan",
  motivational: "mixed",
  funny: "amber",
  dosti: "emerald",
  bewafa: "purple",
  zindagi: "cyan",
};

const categories: ContentCategory[] = shayariCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: instagramBioShayari
      .filter((s) => s.category === cat.id)
      .map((item) => ({
        id: `shayari-${item.id}`,
        text: item.text,
        category: item.category,
        vibe: item.mood,
        language: "Hindi",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Ready-to-Copy Shayari Bios · Updated 2026",
    titlePrimary: "Instagram Bio Shayari",
    titleSecondary: "in Hindi (हिंदी)",
    subheading:
      "Copy the best Hindi shayari for Instagram bios, captions and profile lines — attitude, love, sad, motivational and friendship.",
    stats: [
      { value: "200+", label: "Shayari Lines" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "📜",
      title: "Keep it 2 lines",
      text: "Two-line Hindi shayaris (दोहा/शेर) fit the Instagram bio character limit cleanly and look poetic.",
    },
    {
      icon: "🔥",
      title: "Match your mood",
      text: "Choose between bold attitude, soulful zindagi, or heartfelt love depending on your aesthetic.",
    },
    {
      icon: "✨",
      title: "Add minimal emojis",
      text: "One or two emojis at the end of the second line complement the shayari without overwhelming the Hindi font.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/quotes-in-hindi-for-instagram-bio",
      title: "Quotes in Hindi for Bio",
      emoji: "✨",
      description: "Inspirational and motivational Hindi quotes.",
    },
    {
      href: "/bios/sad-bio-instagram-in-hindi",
      title: "Sad Bio in Hindi",
      emoji: "🥀",
      description: "Heartbroken and emotional Hindi bios.",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Bio for Boys",
      emoji: "👑",
      description: "Cool and stylish bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Bio for Girls",
      emoji: "👸",
      description: "Cute and attitude bios for girls.",
    },
  ],
  seoIntro: {
    title: "Best Hindi Shayari for Instagram Bios & Profiles",
    paragraphs: [
      "Hindi Shayari adds soul, emotion, and personality to your Instagram profile. Whether you want to project unmatched attitude or express poetic depth, Hindi two-liners leave an unforgettable impression.",
      "Explore 200+ ready-to-copy Hindi shayari bios across Attitude, Love, Sad, Zindagi, and Dosti categories. Tap to copy in one click.",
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
  inLanguage: "hi",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Instagram Bio Shayari in Hindi",
    numberOfItems: instagramBioShayari.length,
    itemListElement: instagramBioShayari.map((item, i) => ({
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
