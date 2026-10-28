import { LOVE_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Love DP for Instagram (2026) – 100+ Romantic, Rose & Heart HD",
    description:
      "Download 100+ romantic love DP for Instagram in 1080p HD. Red roses, sunset silhouettes, fairy lights & neon heart avatars with free 1-click download.",
    keywords: [
      "love dp for instagram",
      "romantic love dp",
      "love dp",
      "instagram love dp",
      "dp for love",
      "rose love dp",
      "romantic profile picture",
      "cute love dp for instagram",
      "aesthetic love dp",
    ],
    canonical: "https://www.biosstyle.com/dp/love-dp-for-instagram",
    lastModified: "2026-10-28",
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
        "A love DP for Instagram is a romantic profile picture featuring hearts, roses, sunset couple silhouettes, neon love lights, or emotional artistic imagery celebrating romantic affection.",
    },
    {
      question: "How do I download love DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the uncompressed 1080×1080 WebP image to your phone or desktop with zero watermarks.",
    },
    {
      question: "Can I preview how a love DP looks inside the circular Instagram ring?",
      answer:
        "Yes! BiosStyle features a built-in live Instagram Profile Simulator. Click 'Preview in Profile Mockup' on any photo to check circular crop margins and ring visibility in real time.",
    },
    {
      question: "How can I upload a love DP without losing image clarity?",
      answer:
        "Always download our native 1080×1080 pixel square files, and in your Instagram mobile app settings under Cellular Data Usage, make sure 'Upload at highest quality' is enabled.",
    },
    {
      question: "Can I use these romantic love DPs on WhatsApp, Discord, or Facebook?",
      answer:
        "Yes! Every love DP in our catalog is created in standard 1:1 square aspect ratio, making it fully compatible with WhatsApp, Facebook, TikTok, Discord, and Telegram avatars.",
    },
    {
      question: "What are the most popular love DP themes in 2026?",
      answer:
        "The most popular themes include velvet red roses, sunset beach silhouettes, neon heart cityscapes, glowing fairy light candids, and vintage handwritten love letter aesthetics.",
    },
    {
      question: "Are these love DPs free to use for personal social profiles?",
      answer:
        "Yes, every display picture in our love DP gallery is 100% free to download for personal use with zero signups or subscription fees.",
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
      href: "/dp/instagram-dp-for-boys",
      title: "Instagram DP for Boys",
      emoji: "🕶️",
      description: "Attitude & aesthetic boys DPs",
    },
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "👸",
      description: "150+ curated girls profile pictures",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "🌸",
      description: "Pastel & aesthetic profile pictures",
    },
    {
      href: "/captions/instagram-captions-for-couples",
      title: "Couple Captions",
      emoji: "✨",
      description: "Romantic love captions",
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
