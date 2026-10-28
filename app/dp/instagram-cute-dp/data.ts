import { INSTAGRAM_CUTE_DP } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Instagram Cute DP (2026) – 100+ Sweet & Aesthetic Profile Pictures",
    description:
      "Download 100+ cute DP for Instagram in 1080p HD. Sweet pastel pink, smiling portraits, floral blossoms & cute aesthetic avatars with free 1-click download.",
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
    lastModified: "2026-10-28",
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
        "A cute DP for Instagram is a sweet, cheerful, or pastel-themed profile picture featuring warm smiles, floral backdrops, gentle candid moments, or cozy lifestyle aesthetics designed to make your account look friendly and inviting.",
    },
    {
      question: "How do I download cute DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the original high-resolution 1080p WebP image to your camera roll or desktop with zero watermarks.",
    },
    {
      question: "Can I preview how a cute DP looks inside the circular Instagram profile ring?",
      answer:
        "Yes! BiosStyle features a built-in interactive Instagram profile simulator. Click 'Preview in Profile Mockup' on any card to test the circular crop perimeter, margin alignment, and thumbnail clarity before uploading.",
    },
    {
      question: "How do I prevent my cute DP from losing sharpness on Instagram?",
      answer:
        "Always download our native 1080×1080 pixel square files, and in your Instagram app mobile settings under Cellular Data Usage, make sure 'Upload at highest quality' is toggled on.",
    },
    {
      question: "Are cute hidden face DPs available for privacy?",
      answer:
        "Yes, our collection features aesthetic hidden face options including soft sweater paws, coffee cup mugs, sun hats, and playful flower cover poses that preserve personal privacy.",
    },
    {
      question: "Can I use these cute DPs for WhatsApp and TikTok profile pictures?",
      answer:
        "Yes! All our cute profile pictures are created in universal 1:1 square ratio, making them fully compatible with WhatsApp, TikTok, Discord, Pinterest, and Telegram avatars.",
    },
    {
      question: "Are all cute DPs on BiosStyle completely free?",
      answer:
        "Yes, every cute display picture is 100% free for personal social media use with no signups, subscriptions, or hidden fees.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "👸",
      description: "150+ top curated girl profile pictures",
    },
    {
      href: "/dp/instagram-dp-for-boys",
      title: "Instagram DP for Boys",
      emoji: "🕶️",
      description: "Attitude & aesthetic boys DPs",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Moody & minimalist profile pictures",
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
