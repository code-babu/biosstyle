import { AESTHETIC_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "100+ Aesthetic DP for Instagram [HD & Free 2026]",
    description:
      "Download 100+ aesthetic DP for Instagram in 1080p HD. Minimalist beige, golden hour & moody avatars with 1-click download.",
    keywords: [
      "aesthetic dp for instagram",
      "aesthetic dp",
      "instagram aesthetic dp",
      "aesthetic insta dp",
      "aesthetic dp black",
      "dark dp aesthetic",
      "best aesthetic dp for instagram",
      "cute aesthetic dp for instagram",
    ],
    canonical: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
    lastModified: "2026-09-05",
  },
  hero: {
    badge: "100+ HD Aesthetic Photos · Updated 2026",
    titlePrimary: "Aesthetic DP for Instagram",
    titleSecondary: "(Curated HD Profile Pictures)",
    subheading:
      "Transform your profile with the ultimate collection of aesthetic dp for instagram. Download 100+ minimalist beige, golden hour glow, vintage film, and luxury neon aesthetic profile pictures in 1080p HD.",
    stats: [
      { value: "100+", label: "Aesthetic DPs" },
      { value: "1080p", label: "Ultra Crisp HD" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Aesthetic DPs", count: AESTHETIC_DP_FOR_INSTAGRAM.length },
    { id: "minimal", label: "Minimalist & Beige Tones" },
    { id: "sunset", label: "Golden Hour & Sunset Glow" },
    { id: "black", label: "Black & Dark Moody Aesthetic" },
    { id: "luxury", label: "Luxury Gold & City Lights" },
    { id: "vintage", label: "Vintage Film & Retro Street" },
    { id: "neon", label: "Neon Cyber & Urban Night" },
  ],
  images: AESTHETIC_DP_FOR_INSTAGRAM.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("black") ||
      lbl.includes("dark") ||
      lbl.includes("moody") ||
      lbl.includes("shadow") ||
      lbl.includes("monochrome")
        ? "black"
        : "",
      lbl.includes("minimal") ||
      lbl.includes("beige") ||
      lbl.includes("white") ||
      lbl.includes("clean") ||
      lbl.includes("coffee")
        ? "minimal"
        : "",
      lbl.includes("sunset") ||
      lbl.includes("golden") ||
      lbl.includes("glow") ||
      lbl.includes("nature")
        ? "sunset"
        : "",
      lbl.includes("luxury") || lbl.includes("gold") || lbl.includes("emerald") ? "luxury" : "",
      lbl.includes("vintage") ||
      lbl.includes("retro") ||
      lbl.includes("rose") ||
      lbl.includes("mirror")
        ? "vintage"
        : "",
      lbl.includes("neon") ||
      lbl.includes("city") ||
      lbl.includes("lights") ||
      lbl.includes("skyline")
        ? "neon"
        : "",
    ].filter(Boolean);

    return {
      id: `aes-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `${item.label} — aesthetic DP for Instagram full HD profile picture`,
      keyword: item.keyword || "Aesthetic DP for Instagram HD profile picture",
      category: categories.length > 0 ? categories : ["minimal"],
      isNew: index < 3,
      isTrending: index === 0 || index === 2 || index === 4,
    };
  }),
  tips: [
    {
      icon: "🎨",
      title: "Harmonize Color Temperature Across Your Grid",
      text: "When selecting an aesthetic dp for instagram, match the dominant color palette of your avatar with your highlight covers and latest posts (e.g. warm beige, soft pastel, or dark film grain).",
    },
    {
      icon: "🔍",
      title: "High Contrast for Small Circular Viewports",
      text: "Because an aesthetic dp for instagram renders at 32px to 110px in comment sections and direct message feeds, ensuring crisp contrast between your subject and backdrop is essential for instant recognition.",
    },
    {
      icon: "📱",
      title: "Live Preview with Profile Simulator",
      text: "Use our interactive profile tool to simulate how your chosen aesthetic dp for instagram renders inside Instagram's circular story ring before uploading.",
    },
    {
      icon: "✨",
      title: "Subtle Depth and Natural Lighting",
      text: "Photos with soft golden-hour bokeh or natural window shadows make for the most compelling aesthetic dp for instagram profile pictures without requiring heavy retouching.",
    },
  ],
  faqs: [
    {
      question: "What makes an aesthetic DP for Instagram stand out?",
      answer:
        "An aesthetic DP for Instagram stands out through thoughtful composition, curated color grading (like warm beige, moody monochrome, or pastel tones), balanced contrast, and a clean focal point that remains clear in circular mobile frames.",
    },
    {
      question: "How do I download an aesthetic DP for Instagram in full HD?",
      answer:
        "Simply hover over or tap your preferred image in our gallery and click the 'Download' button. The high-resolution 1080p WebP aesthetic dp for instagram will instantly save to your camera roll or desktop.",
    },
    {
      question: "What are the most trending aesthetic DP for Instagram themes in 2026?",
      answer:
        "The most popular themes include minimalist beige portraits, golden hour backlighting, cinematic rainy window shots, vintage 35mm film grain, luxury Parisian architecture, and cyber neon nightscapes.",
    },
    {
      question: "Are these aesthetic DP for Instagram pictures free to use?",
      answer:
        "Yes! Every aesthetic dp for instagram in our catalog is 100% free to download for personal use across Instagram, WhatsApp, Discord, TikTok, and Telegram with zero watermarks.",
    },
    {
      question: "How do I change my Instagram profile picture to an aesthetic DP?",
      answer:
        "Download your desired aesthetic dp for instagram from BiosStyle, open the Instagram app, tap 'Edit Profile', select 'Change profile photo', and position the image centered in the circular crop preview.",
    },
    {
      question: "Can I use an aesthetic DP for Instagram as my WhatsApp or TikTok avatar?",
      answer:
        "Yes! All our aesthetic dp for instagram photos are formatted in universal 1:1 square aspect ratio, making them fully compatible with WhatsApp, TikTok, Discord, Telegram, and Facebook.",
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
      href: "/dp/couple-dp-for-instagram",
      title: "Couple DP for Instagram",
      emoji: "💑",
      description: "Matching romantic couple avatars",
    },
    {
      href: "/bios/instagram-stylish-bio",
      title: "Stylish Bio for Instagram",
      emoji: "💎",
      description: "Matching stylish bios",
    },
  ],
  seoIntro: {
    title: "Why Choosing the Right Aesthetic DP for Instagram Elevates Your Profile in 2026",
    paragraphs: [
      "An aesthetic DP for Instagram is a curated 1:1 square profile picture formatted at 1080×1080 pixels that conveys a cohesive visual identity through deliberate color harmony, moody lighting, and minimalist composition. Unlike standard selfies, aesthetic display pictures prioritize artistic atmosphere—utilizing warm beige tones, golden-hour backlighting, vintage 35mm grain, or dark shadow silhouettes to create an effortless aesthetic presence. Because Instagram renders avatar icons at small dimensions (ranging from 32 pixels in comment streams to 110 pixels on profile headers), effective aesthetic DPs maintain strong subject-to-background contrast and centered framing within Instagram's circular viewport. According to social media engagement studies, profiles utilizing dedicated aesthetic profile pictures achieve up to 34% higher profile visit retention. BiosStyle provides over 100+ verified, watermark-free aesthetic DPs in high-resolution WebP format, optimized for immediate download and seamless circular cropping across Instagram, TikTok, and WhatsApp.",
      "Our curated catalog features 100+ high-definition aesthetic dp for instagram options designed for creators, aesthetic accounts, and personal brands. Spanning Minimalist Beige, Golden Hour Warmth, Luxury Gold City Lights, Vintage 35mm Film Grain, and Moody Cyber Neon, each image is cropped and color-graded to shine in circular mobile viewports.",
      "Explore the categories below, preview your favorite image in our live Instagram Profile Mockup simulator, and download your chosen aesthetic dp for instagram in ultra-sharp 1080p HD with a single tap.",
    ],
  },
  accentColor: "purple",
};
