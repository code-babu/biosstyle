import { LOVE_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "50+ Love DP for Instagram [Romantic Hearts in HD]",
    description:
      "Download 50+ romantic love DPs for Instagram in 1080p HD. Rose romance, sunset silhouettes & fairy lights with 1-click download.",
    keywords: [
      "love dp for instagram",
      "romantic love dp",
      "love dp",
      "instagram love dp",
      "dp for love",
      "rose love dp",
      "romantic profile picture",
    ],
    canonical: "https://www.biosstyle.com/dp/love-dp-for-instagram",
    lastModified: "2026-09-05",
  },
  hero: {
    badge: "50+ Romantic Heart Avatars · Updated 2026",
    titlePrimary: "Love DP",
    titleSecondary: "for Instagram (Romantic HD)",
    subheading:
      "Express deep love, romance, and heartfelt emotions with curated love profile pictures. Free HD download without watermarks.",
    stats: [
      { value: "50+", label: "Love DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "Romantic", label: "Aesthetic" },
    ],
  },
  categories: [
    { id: "all", label: "All Love DPs", count: LOVE_DP_FOR_INSTAGRAM.length },
    { id: "rose", label: "Rose & Red Romance" },
    { id: "sunset", label: "Sunset & Silhouette" },
    { id: "neon", label: "Neon & Modern Heart" },
    { id: "vintage", label: "Vintage & Letters" },
  ],
  images: LOVE_DP_FOR_INSTAGRAM.map((item, index) => ({
    id: `love-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Love DP for Instagram — ${item.label} romantic profile picture`,
    keyword: item.keyword,
    category: [
      item.label.toLowerCase().includes("rose") || item.label.toLowerCase().includes("blossom")
        ? "rose"
        : "",
      item.label.toLowerCase().includes("sunset") || item.label.toLowerCase().includes("sunrise")
        ? "sunset"
        : "",
      item.label.toLowerCase().includes("neon") || item.label.toLowerCase().includes("heart")
        ? "neon"
        : "",
      item.label.toLowerCase().includes("vintage") || item.label.toLowerCase().includes("notes")
        ? "vintage"
        : "",
    ].filter(Boolean),
    isNew: index < 3,
    isTrending: index === 0 || index === 1,
  })),
  tips: [
    {
      icon: "🌹",
      title: "Symbolic Visuals",
      text: "Roses, glowing fairy lights, and sunsets communicate love effortlessly without needing text.",
    },
    {
      icon: "💖",
      title: "Soft Emotional Glow",
      text: "Warm ambient bokeh and soft lighting create an intimate, heartfelt mood.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Simulator",
      text: "Click any love DP on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What is a love DP for Instagram?",
      answer:
        "A love DP for Instagram is a romantic profile picture featuring hearts, roses, sunset silhouettes, or emotional artistic imagery.",
    },
    {
      question: "How do I download love DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the HD WebP image without watermarks.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/couple-dp-for-instagram",
      title: "Couple DP for Instagram",
      emoji: "💑",
      description: "Matching couple profile pictures",
    },
    {
      href: "/captions/instagram-captions-for-couples",
      title: "Couple Captions",
      emoji: "✨",
      description: "Romantic love captions",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "🌸",
      description: "Pastel & aesthetic profile pictures",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👑",
      description: "Matching bios",
    },
  ],
  seoIntro: {
    title: "Express Romance with Beautiful Love DPs for Instagram",
    paragraphs: [
      "Whether you're celebrating a relationship, expressing deep affection, or looking for a heart-themed avatar, our love DP gallery offers HD romantic visuals. Curious about your love compatibility? Test your bond with the [FLAMES Calculator](https://www.flamecalculator.in) to discover your relationship destiny with the classic love name game.",
      "Explore 50+ love DPs across Rose Romance, Sunset Love Silhouettes, Fairy Lights, Neon Hearts, and Vintage Love Letters. Test in our live Instagram Profile Simulator.",
    ],
  },
  accentColor: "pink",
};
