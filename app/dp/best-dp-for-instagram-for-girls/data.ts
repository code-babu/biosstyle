import { INSTA_DP_FOR_GIRLS } from "@/data/dpallery";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Best DP for Instagram for Girls (2026) – Top Curated Cute & Stylish Avatars",
    description:
      "Explore 50+ best DP for Instagram for girls. Hand-picked cute girl profile pictures, hidden face aesthetics, golden glow portraits, and stylish fashion avatars for Instagram & WhatsApp.",
    keywords: [
      "best dp for instagram for girls",
      "best dp for girls",
      "instagram dp for girls best",
      "cute best dp for girls",
      "stylish dp for instagram for girls",
      "girls profile picture best",
    ],
    canonical: "https://www.biosstyle.com/dp/best-dp-for-instagram-for-girls",
  },
  hero: {
    badge: "50+ Best Girls Avatars · Updated 2026",
    titlePrimary: "Best DP for Girls",
    titleSecondary: "on Instagram (HD Quality)",
    subheading:
      "Curated top-performing Instagram profile pictures for girls — cute, aesthetic, golden hour, and hidden face styles. 100% free HD downloads.",
    stats: [
      { value: "50+", label: "Best DPs" },
      { value: "HD", label: "Resolution" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Best DPs", count: INSTA_DP_FOR_GIRLS.length },
    { id: "golden", label: "Golden Hour & Sunset" },
    { id: "floral", label: "Floral & Nature" },
    { id: "chic", label: "Minimal & Chic" },
    { id: "glam", label: "Pink & Glam" },
  ],
  images: INSTA_DP_FOR_GIRLS.map((item, index) => ({
    id: `best-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Best DP for Instagram for Girls — ${item.label} HD avatar`,
    keyword: item.keyword,
    category: [
      item.label.toLowerCase().includes("golden") || item.label.toLowerCase().includes("sunset")
        ? "golden"
        : "",
      item.label.toLowerCase().includes("bloom") || item.label.toLowerCase().includes("flower")
        ? "floral"
        : "",
      item.label.toLowerCase().includes("minimal") || item.label.toLowerCase().includes("chic")
        ? "chic"
        : "",
      item.label.toLowerCase().includes("pink") || item.label.toLowerCase().includes("glam")
        ? "glam"
        : "",
    ].filter(Boolean),
    isNew: index < 4,
    isTrending: index === 0 || index === 1,
  })),
  tips: [
    {
      icon: "✨",
      title: "Lighting is Everything",
      text: "Natural diffused sunlight or warm golden hour glow creates soft skin tones and a glowing Instagram circular avatar.",
    },
    {
      icon: "🪞",
      title: "Clean Background Focus",
      text: "Blurred bokeh backgrounds (portrait mode) keep the focus directly on your face and prevent clutter.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Simulator",
      text: "Click any image on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What makes a good DP for Instagram for girls?",
      answer:
        "The best DP for Instagram should be high-resolution, well-lit, authentic, and represent your personality. It should have clear composition and match your profile aesthetic.",
    },
    {
      question: "How do I download these best girl DPs?",
      answer:
        "Click the 'Download' button on any photo. The high-definition WebP file will save directly to your device ready to upload.",
    },
    {
      question: "How often should I change my Instagram DP?",
      answer:
        "Changing your DP every 2-4 months keeps your profile looking active while ensuring your followers still easily recognize your avatar in stories.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "🌸",
      description: "Complete girls DP collection",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Pastel and minimal DPs",
    },
    {
      href: "/dp/instagram-cute-dp",
      title: "Cute Instagram DP",
      emoji: "🧸",
      description: "Cute & sweet profile pictures",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👑",
      description: "Matching bios for girls",
    },
  ],
  seoIntro: {
    title: "How to Choose the Best Instagram DP for Girls",
    paragraphs: [
      "Your Instagram profile picture represents your digital identity across comments, reels, direct messages, and explore feeds. Choosing a best-in-class avatar boosts your profile visits and engagement.",
      "Explore 50+ hand-picked best DPs for girls across Golden Glow, Bloom Beauty, Sunset Queen, and Minimal Chic aesthetics. Tap any image to test in our live Instagram Profile Simulator.",
    ],
  },
  accentColor: "pink",
};
