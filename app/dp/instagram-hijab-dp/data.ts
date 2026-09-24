import { INSTA_HIJAB_DP } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Hijab DP for Instagram – 70+ Aesthetic HD (2026)",
    description:
      "Download 70+ aesthetic hijab DPs for Instagram in 1080p HD. Elegant shadow portraits, modest Muslimah & aesthetic styles. Free 1-click download!",
    keywords: [
      "instagram hijab dp",
      "hijab dp for instagram",
      "hijab girl dp aesthetic",
      "aesthetic hijab girl shadow",
      "islamic dp girl hijab for instagram",
      "modest girl dp instagram",
      "beautiful hijab dp",
      "modest fashion outfits",
      "modest fashion",
      "modest outfit ideas",
      "aesthetic clothes",
    ],
    canonical: "https://www.biosstyle.com/dp/instagram-hijab-dp",
    lastModified: "2026-09-05",
  },
  hero: {
    badge: "65+ Beautiful Hijabi Avatars · Updated 2026",
    titlePrimary: "Instagram Hijab DP",
    titleSecondary: "(Modest & Aesthetic Avatars)",
    subheading:
      "Explore beautiful, graceful, and aesthetic hijab profile pictures. Free HD downloads without watermarks for Instagram, WhatsApp & Telegram.",
    stats: [
      { value: "65+", label: "Hijab DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "Modest", label: "Aesthetic" },
    ],
  },
  categories: [
    { id: "all", label: "All Hijab DPs", count: INSTA_HIJAB_DP.length },
    { id: "aesthetic", label: "Aesthetic & Coffee" },
    { id: "shadow", label: "Shadow & Silhouette" },
    { id: "islamic", label: "Islamic Heritage" },
    { id: "floral", label: "White Flowers & Nature" },
    { id: "street", label: "Street Fashion" },
    { id: "moody", label: "Dark Moody" },
  ],
  images: INSTA_HIJAB_DP.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("aesthetic") ||
      lbl.includes("coffee") ||
      lbl.includes("minimal") ||
      lbl.includes("beige")
        ? "aesthetic"
        : "",
      lbl.includes("shadow") ||
      lbl.includes("silhouette") ||
      lbl.includes("sunset") ||
      lbl.includes("window")
        ? "shadow"
        : "",
      lbl.includes("islamic") ||
      lbl.includes("mosque") ||
      lbl.includes("heritage") ||
      lbl.includes("palace")
        ? "islamic"
        : "",
      lbl.includes("flower") ||
      lbl.includes("leaves") ||
      lbl.includes("garden") ||
      lbl.includes("blossom") ||
      lbl.includes("park")
        ? "floral"
        : "",
      lbl.includes("street") ||
      lbl.includes("fashion") ||
      lbl.includes("trench") ||
      lbl.includes("outfit") ||
      lbl.includes("city") ||
      lbl.includes("mall")
        ? "street"
        : "",
      lbl.includes("dark") ||
      lbl.includes("moody") ||
      lbl.includes("night") ||
      lbl.includes("rain") ||
      lbl.includes("black")
        ? "moody"
        : "",
    ].filter(Boolean);

    return {
      id: `hijab-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `${item.label} — Instagram Hijab DP aesthetic modest profile picture`,
      keyword: item.keyword || "Instagram hijab DP aesthetic",
      category: categories.length > 0 ? categories : ["aesthetic"],
      isNew: index < 5,
      isTrending: index === 0 || index === 2 || index === 7,
    };
  }),
  tips: [
    {
      icon: "🧕",
      title: "Embrace Modest Elegance",
      text: "Soft textures, earthy tones, and botanical accents highlight the graceful beauty of modest styling.",
    },
    {
      icon: "☕",
      title: "Warm Earthy Tones",
      text: "Coffee brown, warm beige, and golden light tones create a calm, sophisticated Instagram presence.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Simulator",
      text: "Click any hijab DP on BiosStyle to simulate how it crops inside the Instagram circular profile frame.",
    },
  ],
  faqs: [
    {
      question: "What is an Instagram hijab DP?",
      answer:
        "An Instagram hijab DP is a modest, elegant profile picture featuring Muslim women wearing beautiful hijab styles with creative, aesthetic backdrops.",
    },
    {
      question: "How do I download hijab DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo to instantly save the HD WebP image without watermarks.",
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
      description: "Pastel & minimal profile pictures",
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
      emoji: "🌸",
      description: "Cute & aesthetic usernames",
    },
  ],
  seoIntro: {
    title: "Graceful & Aesthetic Hijab DPs for Instagram",
    paragraphs: [
      "Discover the beauty of modest fashion with our curated gallery of Instagram hijab DPs. From street style fashion to coffee-shop aesthetic portraits and botanical backdrops, find the perfect avatar.",
      "Explore 65+ hijab DPs across Street Fashion, Coffee Aesthetic, White Flowers, and Dark Moody styles. Tap any image to test in our live Instagram Profile Simulator.",
    ],
  },
  accentColor: "amber",
};
