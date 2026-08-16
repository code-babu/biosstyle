import { INSTA_DP_FOR_GIRLS } from "@/data/dpallery";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Instagram DP for Girls (2026) – Cute, Hidden Face, Aesthetic & Beautiful Photos",
    description:
      "Browse 100+ best Instagram DP for girls in HD. Cute girl DP, hidden face aesthetic, simple DP, golden glow portraits, and stylish avatars for Instagram & WhatsApp.",
    keywords: [
      "instagram dp for girls",
      "girls dp for instagram",
      "best dp for instagram for girls",
      "girl dp for instagram",
      "instagram dp for girls hidden face",
      "cute girl pic for dp instagram",
      "beautiful girl dp for instagram",
    ],
    canonical: "https://www.biosstyle.com/dp/instagram-dp-for-girls",
  },
  hero: {
    badge: "100+ HD Girls Avatars · Updated 2026",
    titlePrimary: "Instagram DP for Girls",
    titleSecondary: "(Cute & Aesthetic Avatars)",
    subheading:
      "Find the best profile pictures for girls — cute, hidden face, aesthetic, golden glow, and stylish portraits. Free HD download without watermarks.",
    stats: [
      { value: "100+", label: "Girls DPs" },
      { value: "HD", label: "Resolution" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Girls DPs", count: INSTA_DP_FOR_GIRLS.length },
    { id: "golden", label: "Golden Hour & Sunset" },
    { id: "bloom", label: "Floral & Garden" },
    { id: "minimal", label: "Minimal & Chic" },
    { id: "glam", label: "Glam & Attitude" },
  ],
  images: INSTA_DP_FOR_GIRLS.map((item, index) => ({
    id: `girl-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Instagram DP for Girls — ${item.label} HD profile picture`,
    keyword: item.keyword,
    category: [
      item.label.toLowerCase().includes("golden") || item.label.toLowerCase().includes("sunset")
        ? "golden"
        : "",
      item.label.toLowerCase().includes("bloom") || item.label.toLowerCase().includes("flower")
        ? "bloom"
        : "",
      item.label.toLowerCase().includes("minimal") || item.label.toLowerCase().includes("chic")
        ? "minimal"
        : "",
      item.label.toLowerCase().includes("glam") || item.label.toLowerCase().includes("pink")
        ? "glam"
        : "",
    ].filter(Boolean),
    isNew: index < 4,
    isTrending: index === 0 || index === 2,
  })),
  tips: [
    {
      icon: "👑",
      title: "Hidden Face Allure",
      text: "Hidden face and silhouette photos create an aesthetic mystery while protecting personal privacy on public profiles.",
    },
    {
      icon: "🌸",
      title: "Floral & Soft Tones",
      text: "Soft pinks, cherry blossoms, and natural botanicals complement aesthetic and lifestyle feeds.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Simulator",
      text: "Click any image on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What is the best DP for Instagram for girls?",
      answer:
        "Trending DPs for girls in 2026 include golden-hour silhouettes, hidden-face aesthetic portraits, minimal soft-focus shots, and pastel floral backgrounds.",
    },
    {
      question: "Are hidden face DPs popular for girls on Instagram?",
      answer:
        "Yes! Hidden face DPs add aesthetic charm, mystery, and elegance while ensuring privacy.",
    },
    {
      question: "Can I use these girl DPs for WhatsApp too?",
      answer:
        "Yes, all images in our gallery are square-cropped and high-resolution, making them ideal for both Instagram and WhatsApp.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "🌟",
      description: "Top curated girl avatars",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Pastel & minimal profile pictures",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "🌸",
      description: "Matching bios for girls",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "👸",
      description: "Cute & attitude usernames",
    },
  ],
  seoIntro: {
    title: "The Ultimate Collection of Instagram DPs for Girls",
    paragraphs: [
      "Whether you're looking for an aesthetic portrait, a hidden face silhouette, or a sweet floral avatar, our Instagram DP collection gives you high-definition, royalty-free options.",
      "Explore 100+ Instagram DPs for girls across Golden Glow, Bloom Beauty, Urban Trendsetter, and Minimal Chic themes. Tap any image to test in our live Instagram Profile Simulator.",
    ],
  },
  accentColor: "pink",
};
