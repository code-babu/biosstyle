import { AESTHETIC_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "50+ Aesthetic DP for Instagram [Free HD Download]",
    description:
      "Download 50+ aesthetic DP for Instagram in HD. Minimalist beige, dark aesthetic, sunset silhouettes, luxury gold, neon city & vintage profile pictures.",
    keywords: [
      "aesthetic dp for instagram",
      "aesthetic dp",
      "instagram aesthetic dp",
      "aesthetic insta dp",
      "aesthetic dp black",
      "dark dp aesthetic",
      "best aesthetic dp for instagram",
    ],
    canonical: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
  },
  hero: {
    badge: "50+ HD Aesthetic Photos · Updated 2026",
    titlePrimary: "Aesthetic DP",
    titleSecondary: "for Instagram (HD Avatars)",
    subheading:
      "Find trendy, soft pastel, luxury golden glow, vintage, and neon aesthetic profile pictures. Free HD download without watermarks.",
    stats: [
      { value: "50+", label: "Aesthetic DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Aesthetic DPs", count: AESTHETIC_DP_FOR_INSTAGRAM.length },
    { id: "black", label: "Black & Dark Aesthetic" },
    { id: "minimal", label: "Minimalist & Beige" },
    { id: "sunset", label: "Sunset & Silhouette" },
    { id: "luxury", label: "Luxury & Gold" },
    { id: "vintage", label: "Vintage & Retro" },
    { id: "neon", label: "Neon & City" },
  ],
  images: AESTHETIC_DP_FOR_INSTAGRAM.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("black") ||
      lbl.includes("dark") ||
      lbl.includes("moody") ||
      lbl.includes("shadow")
        ? "black"
        : "",
      lbl.includes("minimal") ||
      lbl.includes("beige") ||
      lbl.includes("white") ||
      lbl.includes("clean")
        ? "minimal"
        : "",
      lbl.includes("sunset") || lbl.includes("golden") || lbl.includes("glow") ? "sunset" : "",
      lbl.includes("luxury") || lbl.includes("gold") || lbl.includes("emerald") ? "luxury" : "",
      lbl.includes("vintage") || lbl.includes("retro") || lbl.includes("rose") ? "vintage" : "",
      lbl.includes("neon") || lbl.includes("city") || lbl.includes("lights") ? "neon" : "",
    ].filter(Boolean);

    return {
      id: `aes-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `${item.label} — Aesthetic DP for Instagram HD profile picture`,
      keyword: item.keyword || "Aesthetic DP for Instagram HD",
      category: categories.length > 0 ? categories : ["minimal"],
      isNew: index < 3,
      isTrending: index === 0 || index === 2 || index === 4,
    };
  }),
  tips: [
    {
      icon: "🎨",
      title: "Harmonize Colors with Your Feed",
      text: "Choose a DP that shares the same color temperature and mood as your top 9 posts (e.g. warm beige, pastel pink, or moody dark).",
    },
    {
      icon: "🔍",
      title: "Focus on High Contrast",
      text: "Instagram circular avatars are small on mobile feeds (32px to 150px). High contrast and clean lighting ensure your face is recognizable.",
    },
    {
      icon: "📱",
      title: "Test with Live Profile Simulator",
      text: "Click any image on BiosStyle to simulate how it crops inside the Instagram circular story ring before uploading.",
    },
  ],
  faqs: [
    {
      question: "What is an aesthetic DP for Instagram?",
      answer:
        "An aesthetic DP for Instagram is a profile picture that emphasizes color harmony, moody lighting, artistic composition, and subtle elegance.",
    },
    {
      question: "How do I download an aesthetic DP from BiosStyle?",
      answer:
        "Hover over or tap any aesthetic DP and click the 'Download' button. The full-resolution HD WebP image will instantly save to your device with zero watermarks.",
    },
    {
      question: "Can I use these aesthetic DPs for WhatsApp and TikTok?",
      answer:
        "Yes! All profile pictures on BiosStyle are square-cropped and optimized for Instagram, WhatsApp, TikTok, Discord, Telegram, and Facebook.",
    },
    {
      question: "Are these aesthetic DPs free to use?",
      answer:
        "Yes, all images in our aesthetic DP gallery are 100% free for personal use with no login or subscription required.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "🌸",
      description: "Cute and stylish girls DPs",
    },
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "✨",
      description: "Top curated girl profile pictures",
    },
    {
      href: "/dp/instagram-cute-dp",
      title: "Cute Instagram DP",
      emoji: "🧸",
      description: "Pastel and sweet cute DPs",
    },
    {
      href: "/bios/instagram-stylish-bio",
      title: "Stylish Bio for Instagram",
      emoji: "💎",
      description: "Matching stylish bios",
    },
  ],
  seoIntro: {
    title: "Why an Aesthetic DP Transforms Your Instagram Profile",
    paragraphs: [
      "Your Instagram profile picture is the first visual element visitors see in search results, story rings, comment sections, and DMs. An aesthetic DP immediately signals high quality, curated style, and personal taste.",
      "Browse 50+ aesthetic Instagram DPs covering Minimalist Beige, Golden Hour Sunsets, Luxury City Lights, Vintage Film, and Moody Pastels. Use our live Instagram Profile Simulator to preview any avatar before downloading.",
    ],
  },
  accentColor: "purple",
};
