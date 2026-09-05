import { SAD_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "50+ Sad DP for Instagram [Moody & Broken Heart HD]",
    description:
      "Download 50+ sad DP for Instagram in 1080p HD. Rainy night portraits, lonely shadows & dark aesthetic avatars with 1-click save.",
    keywords: [
      "sad dp for instagram",
      "sad dp",
      "instagram sad dp",
      "sad profile picture",
      "insta sad dp",
      "rainy sad dp",
      "heartbreak dp instagram",
    ],
    canonical: "https://www.biosstyle.com/dp/sad-dp-for-instagram",
    lastModified: "2026-09-05",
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
        "A sad DP for Instagram is a moody, melancholic profile picture featuring rainy scenes, dark shadows, solitary silhouettes, or subtle artistic representations of heartbreak.",
    },
    {
      question: "How do I download sad DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the HD WebP image without watermarks.",
    },
  ],
  relatedPages: [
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
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Aesthetic profile pictures",
    },
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "🌸",
      description: "Girls DP collection",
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
