import { INSTA_HIJAB_DP } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Instagram Hijab DP (2026) – 100+ Aesthetic Modest Profile Pictures",
    description:
      "Download 100+ aesthetic hijab DP for Instagram in 1080p HD. Elegant shadow silhouettes, modest Muslimah, beige coffee & floral avatars with free 1-click download.",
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
    lastModified: "2026-10-28",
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
        "An Instagram hijab DP is a modest, elegant profile picture featuring Muslim women wearing graceful hijab styles paired with creative, aesthetic backdrops such as warm coffee cafes, botanical gardens, or golden sunset silhouettes.",
    },
    {
      question: "How do I download hijab DPs from BiosStyle?",
      answer:
        "Tap the 'Download' button on any photo in our gallery to instantly save the uncompressed 1080p WebP image to your smartphone or desktop with zero watermarks.",
    },
    {
      question: "Can I preview how a hijab DP looks inside the circular Instagram frame?",
      answer:
        "Yes! BiosStyle features a built-in interactive Instagram profile simulator. Click 'Preview in Profile Mockup' on any photo to inspect exact circular crop boundaries and highlight ring margins.",
    },
    {
      question: "Why are shadow and silhouette hijab DPs popular for Muslim girls?",
      answer:
        "Shadow, sunset, and hidden-face hijab DPs offer complete digital privacy (Haya) while expressing sophisticated aesthetic taste, artistic modesty, and elegance across public social accounts.",
    },
    {
      question: "How do I ensure my hijab DP uploads in clear HD quality without blur?",
      answer:
        "Download our high-resolution 1080×1080 WebP files and ensure 'Upload at highest quality' is enabled in Instagram Settings > Account > Cellular Data Usage.",
    },
    {
      question: "Can I use these hijab DPs for WhatsApp and Telegram?",
      answer:
        "Yes! All our hijab display pictures are created in universal 1:1 square ratio, making them fully compatible with WhatsApp, Telegram, TikTok, Pinterest, and Discord avatars.",
    },
    {
      question: "Are these aesthetic hijab DPs free to use?",
      answer:
        "Yes, every image in our curated hijab DP gallery is 100% free for personal social media use with no fees or registrations required.",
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
