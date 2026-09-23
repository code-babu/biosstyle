import { INSTAGRAM_CUTE_DP } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "50+ Cute DP for Instagram [Sweet Aesthetic in HD]",
    description:
      "Download 50+ cute DP for Instagram in 1080p HD. Pastel pink, sweet cartoon & aesthetic girl avatars with 1-click save.",
    keywords: [
      "instagram cute dp",
      "cute dp for instagram",
      "cute dp",
      "cute profile picture instagram",
      "cute girl pic for dp instagram",
      "cute insta dp",
      "pastel cute dp",
      "cute friend photos",
      "best friend poses",
      "friend poses",
      "best friend pictures",
      "besties cute dp",
    ],
    canonical: "https://www.biosstyle.com/dp/instagram-cute-dp",
    lastModified: "2026-09-23",
  },
  hero: {
    badge: "50+ Cute Sweet Avatars · Updated 2026",
    titlePrimary: "Instagram Cute DP",
    titleSecondary: "(Sweet & Pastel Avatars)",
    subheading:
      "Explore cute, playful, floral, and soft pastel profile pictures. Free HD downloads without watermarks for Instagram, WhatsApp & TikTok.",
    stats: [
      { value: "50+", label: "Cute DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Cute DPs", count: INSTAGRAM_CUTE_DP.length },
    { id: "pastel", label: "Pastel & Pink" },
    { id: "blossom", label: "Blossom & Floral" },
    { id: "sunflower", label: "Sunflower & Sunshine" },
    { id: "retro", label: "Retro & Vintage" },
  ],
  images: INSTAGRAM_CUTE_DP.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const matchedCategories = [
      lbl.includes("pastel") ||
      lbl.includes("pink") ||
      lbl.includes("boba") ||
      lbl.includes("sweet")
        ? "pastel"
        : "",
      lbl.includes("blossom") ||
      lbl.includes("garden") ||
      lbl.includes("lavender") ||
      lbl.includes("butterfly") ||
      lbl.includes("cloud")
        ? "blossom"
        : "",
      lbl.includes("sunflower") ||
      lbl.includes("smile") ||
      lbl.includes("sunshine") ||
      lbl.includes("puppy")
        ? "sunflower"
        : "",
      lbl.includes("retro") || lbl.includes("charm") || lbl.includes("vintage") ? "retro" : "",
    ].filter(Boolean);

    return {
      id: `cute-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `Instagram Cute DP — ${item.label} sweet profile picture`,
      keyword: item.keyword,
      category: matchedCategories.length > 0 ? matchedCategories : ["pastel"],
      isNew: index < 4,
      isTrending: index === 0 || index === 1 || index === 2,
    };
  }),
  tips: [
    {
      icon: "🌸",
      title: "Pastel Palettes",
      text: "Soft pinks, baby blues, and lavender tones create a gentle, approachable vibe for lifestyle and creator accounts.",
    },
    {
      icon: "☀️",
      title: "Radiant Smiles",
      text: "Candid smiles and outdoor natural light make your cute DP feel authentic, warm, and inviting.",
    },
    {
      icon: "📱",
      title: "Preview with Insta Simulator",
      text: "Click any cute DP on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What is an Instagram cute DP?",
      answer:
        "A cute DP for Instagram is a sweet, cheerful, or pastel-themed profile picture featuring warm smiles, floral backdrops, or cozy lifestyle aesthetics.",
    },
    {
      question: "How do I download cute DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the HD WebP image without watermarks.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "👑",
      description: "Complete girls DP collection",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Aesthetic profile pictures",
    },
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "🌟",
      description: "Top curated girl avatars",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "🌸",
      description: "Cute usernames for girls",
    },
  ],
  seoIntro: {
    title: "Sweet & Cheerful Cute DPs for Instagram",
    paragraphs: [
      "A cute Instagram DP makes your profile instantly friendly, approachable, and delightful to visit. Whether you love pastel aesthetics, sunflowers, or vintage warmth, our collection has the perfect avatar for you.",
      "Explore 50+ cute DPs across Pastel Sweet, Blossom Dreams, Sunflower Smiles, and Retro Charm. Test in our live Instagram Profile Simulator before downloading.",
    ],
  },
  accentColor: "pink",
};
