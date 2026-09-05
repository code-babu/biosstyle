import { INSTA_DP_FOR_GIRLS } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Best DP for Instagram for Girls [100+ HD Avatars]",
    description:
      "Download 100+ best girls DPs for Instagram in HD. Cute hidden face, stylish fashion & glow avatars with 1-click download.",
    keywords: [
      "girls dp for instagram",
      "best dp for instagram for girls",
      "best dp for girls",
      "instagram dp for girls best",
      "best dp for instagram for girl",
      "cute best dp for girls",
      "stylish dp for instagram for girls",
      "girls profile picture best",
    ],
    canonical: "https://www.biosstyle.com/dp/best-dp-for-instagram-for-girls",
    lastModified: "2026-09-05",
  },
  hero: {
    badge: "100+ Best Girls Avatars · Updated 2026",
    titlePrimary: "Best DP for Girls",
    titleSecondary: "on Instagram (Top HD Avatars)",
    subheading:
      "Curated top-performing girls dp for instagram profile pictures — cute, aesthetic, golden hour, and hidden face styles. 100% free HD downloads without watermarks.",
    stats: [
      { value: "100+", label: "Best Girls DPs" },
      { value: "1080p", label: "Ultra Crisp HD" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Best Girls DPs", count: INSTA_DP_FOR_GIRLS.length },
    { id: "golden", label: "Golden Hour & Sunset Glow" },
    { id: "floral", label: "Floral Bloom & Nature" },
    { id: "chic", label: "Minimal & Parisian Chic" },
    { id: "glam", label: "Pink Glam & Urban Swagger" },
  ],
  images: INSTA_DP_FOR_GIRLS.map((item, index) => ({
    id: `best-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Best girls DP for Instagram — ${item.label} HD avatar`,
    keyword: item.keyword || "Best girls DP for Instagram HD avatar",
    category: [
      item.label.toLowerCase().includes("golden") || item.label.toLowerCase().includes("sunset")
        ? "golden"
        : "",
      item.label.toLowerCase().includes("bloom") ||
      item.label.toLowerCase().includes("flower") ||
      item.label.toLowerCase().includes("lavender")
        ? "floral"
        : "",
      item.label.toLowerCase().includes("minimal") ||
      item.label.toLowerCase().includes("chic") ||
      item.label.toLowerCase().includes("muse")
        ? "chic"
        : "",
      item.label.toLowerCase().includes("pink") ||
      item.label.toLowerCase().includes("glam") ||
      item.label.toLowerCase().includes("queen") ||
      item.label.toLowerCase().includes("street")
        ? "glam"
        : "",
    ].filter(Boolean),
    isNew: index < 4,
    isTrending: index === 0 || index === 1 || index === 2,
  })),
  tips: [
    {
      icon: "✨",
      title: "Lighting is the Foundation of Great Avatars",
      text: "Natural diffused sunlight or warm golden hour glow creates soft skin tones and ensures your girls dp for instagram looks vibrant even in tiny comment thumbnails.",
    },
    {
      icon: "🪞",
      title: "Clean Background Focus and Depth of Field",
      text: "Blurred bokeh backgrounds keep the focus directly on your face and prevent background clutter from distracting from your girls dp for instagram.",
    },
    {
      icon: "📱",
      title: "Preview Live in Circular Profile Mockup",
      text: "Click any image on BiosStyle to simulate how your chosen girls dp for instagram crops inside the circular Instagram profile frame before saving.",
    },
    {
      icon: "👑",
      title: "Curate Aesthetic Consistency",
      text: "Coordinate your girls dp for instagram with your bio font and story highlight covers to create a seamless, influencer-grade profile layout.",
    },
  ],
  faqs: [
    {
      question: "What makes a high-ranking girls DP for Instagram?",
      answer:
        "The best girls dp for instagram features high resolution, centered composition, soft flattering lighting (such as golden hour or portrait bokeh), and an aesthetic vibe that matches your feed.",
    },
    {
      question: "How do I download these best girls DP for Instagram?",
      answer:
        "Click the 'Download' button on any photo in our gallery. The high-definition 1080p WebP file will instantly save to your device with zero compression artifacts or watermarks.",
    },
    {
      question: "How often should I change my girls DP for Instagram?",
      answer:
        "Changing your girls dp for instagram every 2 to 4 months keeps your profile looking fresh and active while ensuring your mutual followers continue to recognize your avatar easily.",
    },
    {
      question: "Can I use these photos for WhatsApp and TikTok profile pictures?",
      answer:
        "Yes! Every girls dp for instagram in this collection is cropped in standard 1:1 square ratio, making it fully compatible with WhatsApp, TikTok, Discord, and Telegram avatars.",
    },
    {
      question: "Are these girls DP for Instagram pictures completely free?",
      answer:
        "Yes, all images in our curated collection are 100% free for personal social media use with zero signup or subscription fees.",
    },
    {
      question: "How does this collection connect to the main Instagram DP for Girls gallery?",
      answer:
        "This collection showcases our top-ranked, editorially curated selections, whereas our main Instagram DP for Girls hub contains our comprehensive, multi-category library.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls Hub",
      emoji: "🌸",
      description: "Complete 150+ girls DP collection",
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
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "👸",
      description: "Cute & attitude usernames",
    },
  ],
  seoIntro: {
    title: "How to Pick the Best Girls DP for Instagram in 2026",
    paragraphs: [
      "Your Instagram profile picture represents your digital identity across comments, reels, direct messages, and explore feeds. Choosing an exceptional girls dp for instagram boosts your profile visits, followers, and engagement.",
      "Our curated collection highlights 100+ hand-picked best girls dp for instagram options across Golden Glow, Bloom Beauty, Sunset Queen, and Minimal Chic aesthetics. Looking for broader aesthetics or modest styles? Explore our [Aesthetic DP for Instagram](/dp/aesthetic-dp-for-instagram), discover [Cute DP for Instagram](/dp/instagram-cute-dp), or browse [Instagram Hijab DP](/dp/instagram-hijab-dp). Each avatar is formatted for maximum clarity in circular mobile frames.",
      "Explore the gallery below, pair your profile with an [Instagram Bio for Girls](/bios/instagram-bio-for-girls), and download your chosen girls dp for instagram in full HD with a single tap.",
    ],
  },
  accentColor: "pink",
};
