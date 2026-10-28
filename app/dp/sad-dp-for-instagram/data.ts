import { SAD_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Sad DP for Instagram (2026) – 100+ Moody, Broken Heart & Alone HD",
    description:
      "Download 100+ sad DP for Instagram in 1080p HD. Rainy nights, lonely shadows, broken heart melancholy & dark aesthetic avatars with free 1-click download.",
    keywords: [
      "sad dp for instagram",
      "sad dp",
      "instagram sad dp",
      "sad profile picture",
      "insta sad dp",
      "rainy sad dp",
      "heartbreak dp instagram",
      "alone dp for instagram",
      "sad dp for boys",
      "sad dp for girls",
    ],
    canonical: "https://www.biosstyle.com/dp/sad-dp-for-instagram",
    lastModified: "2026-10-28",
  },
  hero: {
    badge: "50+ Moody & Rainy Avatars · Updated 2026",
    titlePrimary: "Sad DP",
    titleSecondary: "for Instagram (Moody & Rainy HD)",
    subheading:
      "Express quiet emotions, heartbreak, and rainy melancholy with poignant profile pictures. Free HD download without watermarks.",
    stats: [
      { value: "50+", label: "Sad DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "Moody", label: "Aesthetic" },
    ],
  },
  categories: [
    { id: "all", label: "All Sad DPs", count: SAD_DP_FOR_INSTAGRAM.length },
    { id: "rainy", label: "Rainy & Night" },
    { id: "neon", label: "Neon & Cyber Heartbreak" },
    { id: "shadow", label: "Shadow & Rose" },
    { id: "winter", label: "Winter Silence" },
  ],
  images: SAD_DP_FOR_INSTAGRAM.map((item, index) => ({
    id: `sad-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Sad DP for Instagram — ${item.label} moody profile picture`,
    keyword: item.keyword,
    category: [
      item.label.toLowerCase().includes("rain") ||
      item.label.toLowerCase().includes("night") ||
      item.label.toLowerCase().includes("twilight")
        ? "rainy"
        : "",
      item.label.toLowerCase().includes("neon") || item.label.toLowerCase().includes("heartbreak")
        ? "neon"
        : "",
      item.label.toLowerCase().includes("shadow") ||
      item.label.toLowerCase().includes("rose") ||
      item.label.toLowerCase().includes("chiaroscuro") ||
      item.label.toLowerCase().includes("solitude")
        ? "shadow"
        : "",
      item.label.toLowerCase().includes("winter") || item.label.toLowerCase().includes("silence")
        ? "winter"
        : "",
    ].filter(Boolean),
    isNew: index < 3 || index >= SAD_DP_FOR_INSTAGRAM.length - 3,
    isTrending: index === 0 || index === 1 || index === SAD_DP_FOR_INSTAGRAM.length - 1,
  })),
  tips: [
    {
      icon: "🌧️",
      title: "Atmospheric Rain & Shadows",
      text: "Rain drops on windows and muted shadow tones evoke deep contemplation without needing words.",
    },
    {
      icon: "🌑",
      title: "Dark Minimalist Palette",
      text: "Low-light and monochrome palettes create an intimate, introspective mood for quiet accounts.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Simulator",
      text: "Click any sad DP on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What is a sad DP for Instagram?",
      answer:
        "A sad DP for Instagram is a moody, melancholic profile picture featuring rainy scenes, dark shadows, solitary silhouettes, or subtle artistic representations of heartbreak that quietly express deep emotional states.",
    },
    {
      question: "How do I download sad DPs from BiosStyle in HD?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the uncompressed 1080×1080 WebP image to your phone or desktop with zero watermarks.",
    },
    {
      question: "Can I simulate how a sad DP will look inside the Instagram profile circle?",
      answer:
        "Yes! BiosStyle features a built-in live Instagram Profile Simulator. Click 'Preview in Profile Mockup' on any sad DP to verify that the moody silhouette and rain effects sit inside the circular safe area before uploading.",
    },
    {
      question: "Why are alone and silhouette sad DPs popular for boys and girls?",
      answer:
        "Solitude and silhouette DPs communicate vulnerability or quiet resilience without exposing facial identity, offering privacy while retaining powerful artistic emotion.",
    },
    {
      question: "How do I upload a sad DP to Instagram without quality degradation?",
      answer:
        "Always download our native 1080×1080 pixel square files, and ensure 'Upload at highest quality' is turned on in your Instagram mobile settings (Settings > Account > Cellular Data Usage).",
    },
    {
      question: "Can I use these sad DPs for WhatsApp and TikTok profile pictures?",
      answer:
        "Yes! All our sad profile pictures are created in universal 1:1 square ratio, making them fully compatible with WhatsApp, TikTok, Discord, and Telegram avatars.",
    },
    {
      question: "Are all the sad DPs on BiosStyle completely free?",
      answer:
        "Yes, every image in our sad DP collection is 100% free for personal social media use with no fees, subscriptions, or watermarks.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-boys",
      title: "Instagram DP for Boys",
      emoji: "🕶️",
      description: "Attitude & alone boys DPs",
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
      emoji: "✨",
      description: "Aesthetic profile pictures",
    },
    {
      href: "/bios/sad-bio-instagram-in-hindi",
      title: "Sad Bio in Hindi",
      emoji: "🌧️",
      description: "Emotional Hindi bios",
    },
    {
      href: "/usernames/sad-instagram-usernames",
      title: "Sad Usernames",
      emoji: "💧",
      description: "Poetic sad handles",
    },
  ],
  seoIntro: {
    title: "Poetic & Moody Sad DPs for Instagram",
    paragraphs: [
      "Everyone experiences moments of heartbreak, deep introspection, and quiet solitude. Our sad DP gallery offers high-definition, respectful, and aesthetically poignant profile pictures.",
      "Explore 50+ sad DPs across Rainy Nights, Neon Heartbreak, Rose Shadows, Winter Silence, and Cosmic Emotions. Test in our live Instagram Profile Simulator before downloading.",
    ],
  },
  accentColor: "purple",
};
