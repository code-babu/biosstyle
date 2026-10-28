import { COUPLE_DP, LOVE_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

// Combine couple & romantic couple images for an expanded high-resolution gallery
const ALL_COUPLE_ITEMS = [
  ...COUPLE_DP,
  ...LOVE_DP_FOR_INSTAGRAM.map((item) => ({
    url: item.url,
    label: item.label,
    keyword: item.keyword,
    h: item.h,
  })),
];

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Couple DP for Instagram (2026) – 100+ Matching Pairs & Romantic HD",
    description:
      "Download 100+ matching couple DP for Instagram in 1080p HD. Romantic pairs, sunset silhouettes, cute anime split & aesthetic partner avatars in 1 click.",
    keywords: [
      "couple dp for instagram",
      "couple same dp for instagram",
      "matching couple dp instagram",
      "romantic couple matching dp",
      "cute couple dp for instagram",
      "aesthetic couple dp for instagram",
      "matching profile pictures instagram",
      "couple avatar hd instagram",
      "matching outfits",
      "couple matching outfits",
      "matching couple outfits",
      "matching outfits aesthetic",
    ],
    canonical: "https://www.biosstyle.com/dp/couple-dp-for-instagram",
    lastModified: "2026-10-28",
  },
  hero: {
    badge: "100+ HD Romantic Couple Avatars · Updated 2026",
    titlePrimary: "Couple DP for Instagram",
    titleSecondary: "(Romantic & Matching Profile Pictures)",
    subheading:
      "Celebrate your relationship with the ultimate collection of couple dp for instagram. Download 100+ matching pairs, romantic sunset silhouettes, and cute partner profile pictures in full HD.",
    stats: [
      { value: "100+", label: "Couple DPs" },
      { value: "1080p", label: "Ultra Crisp HD" },
      { value: "100%", label: "Free Download" },
      { value: "Matching", label: "Pairs & Silhouettes" },
    ],
  },
  categories: [
    { id: "all", label: "All Couple DPs", count: ALL_COUPLE_ITEMS.length },
    { id: "matching", label: "Matching Pairs & Same DP" },
    { id: "sunset", label: "Sunset & Silhouette Romance" },
    { id: "neon", label: "Neon City & Rooftop Love" },
    { id: "floral", label: "Floral Bloom & Nature" },
    { id: "moonlit", label: "Moonlit & Night Aesthetics" },
  ],
  images: ALL_COUPLE_ITEMS.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("sunset") ||
      lbl.includes("silhouette") ||
      lbl.includes("sunrise") ||
      lbl.includes("golden") ||
      lbl.includes("beach")
        ? "sunset"
        : "",
      lbl.includes("neon") ||
      lbl.includes("rooftop") ||
      lbl.includes("city") ||
      lbl.includes("cafe") ||
      lbl.includes("cozy") ||
      lbl.includes("urban")
        ? "neon"
        : "",
      lbl.includes("bloom") ||
      lbl.includes("flower") ||
      lbl.includes("floral") ||
      lbl.includes("rose") ||
      lbl.includes("lavender")
        ? "floral"
        : "",
      lbl.includes("moon") ||
      lbl.includes("night") ||
      lbl.includes("rainy") ||
      lbl.includes("stargazing") ||
      lbl.includes("starry")
        ? "moonlit"
        : "",
      lbl.includes("classic") ||
      lbl.includes("love") ||
      lbl.includes("heart") ||
      lbl.includes("sunset") ||
      lbl.includes("romance") ||
      lbl.includes("date") ||
      lbl.includes("matching")
        ? "matching"
        : "",
    ].filter(Boolean);

    return {
      id: `couple-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `${item.label} — HD couple DP for Instagram romantic matching profile picture`,
      keyword: item.keyword || "Romantic couple DP for Instagram matching pair",
      category: categories.length > 0 ? categories : ["matching"],
      isNew: index < 4,
      isTrending: index === 0 || index === 1 || index === 2,
    };
  }),
  tips: [
    {
      icon: "💑",
      title: "Coordinating Matching Half-and-Half Avatars",
      text: "When setting a matching couple dp for instagram with your partner, ensure the background lighting and color tones complement each other so both circular profile rings look harmonious when viewing direct messages or mutual tags.",
    },
    {
      icon: "🌅",
      title: "The Subtle Charm of Sunset Silhouettes",
      text: "Choosing a sunset silhouette couple dp for instagram conveys deep emotional intimacy and romance while protecting your personal privacy from public profile scraping.",
    },
    {
      icon: "📱",
      title: "1:1 Square Framing for Circular Mobile Viewports",
      text: "Instagram automatically crops every display picture into a circle. Keep the central connection point (holding hands, looking into each other's eyes) within the center 60% of the frame.",
    },
    {
      icon: "✨",
      title: "Maintain Grid Aesthetic Cohesion",
      text: "Pair your couple dp for instagram with matching couple bios, shared milestone highlights, and soft romantic captions to build a cohesive shared social identity.",
    },
  ],
  faqs: [
    {
      question: "What is a couple DP for Instagram and why is it popular?",
      answer:
        "A couple DP for Instagram is a shared or matching profile picture that couples use to celebrate their bond. Whether featuring matching split halves, romantic silhouettes, or cozy candid moments, using a couple dp for instagram is a fun way to display affection on social media.",
    },
    {
      question: "How do matching split couple DPs work on Instagram?",
      answer:
        "Matching split DPs consist of two complementary images (e.g. boy on the left looking right, girl on the right looking left) that form a complete romantic picture when your profiles appear next to each other in DMs or comment sections.",
    },
    {
      question: "Can we test how our couple DP looks in the Instagram circle before uploading?",
      answer:
        "Yes! BiosStyle features a live interactive Instagram Profile Simulator. Click 'Preview in Profile Mockup' on any couple photo to ensure both partners' silhouettes or faces sit perfectly inside the circular margin without cutting off.",
    },
    {
      question: "How can we prevent our couple DP from getting blurry after upload?",
      answer:
        "Always upload native 1080×1080 pixel square images and enable 'Upload at highest quality' in Instagram Settings > Account > Cellular Data Usage on both phones.",
    },
    {
      question: "Are these couple DP for Instagram photos free to download in HD?",
      answer:
        "Yes! All couple dp for instagram pictures on BiosStyle are 100% free to download in high definition (1080p WebP format) with zero watermarks or subscription requirements.",
    },
    {
      question: "What are the most popular styles of couple DP for Instagram in 2026?",
      answer:
        "Top trending styles include sunset beach silhouettes, cozy coffee date candids, neon cyberpunk aesthetics, minimalist ring/holding hands portraits, and anime matching avatars.",
    },
    {
      question: "How do I set a couple DP for Instagram on my profile?",
      answer:
        "Tap the download button under your favorite couple dp for instagram image, open Instagram, go to 'Edit Profile', tap 'Change profile photo', and select the downloaded HD photo.",
    },
    {
      question: "Can I use these couple DPs on WhatsApp, Telegram, or Discord too?",
      answer:
        "Absolutely! All couple dp for instagram images in our gallery are formatted in universal high-resolution square aspect ratio, making them perfect for WhatsApp, Discord, Telegram, and TikTok avatars.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/love-dp-for-instagram",
      title: "Love DP for Instagram",
      emoji: "💖",
      description: "Romantic love profile pictures",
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
      description: "Aesthetic profile pictures",
    },
    {
      href: "/captions/instagram-captions-for-couples",
      title: "Couple Captions",
      emoji: "✨",
      description: "Cute & romantic couple captions",
    },
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "👸",
      description: "Matching girl profile pictures",
    },
  ],
  seoIntro: {
    title: "The Ultimate Guide to Selecting the Best Couple DP for Instagram in 2026",
    paragraphs: [
      "Showcasing your relationship on social media begins with finding the perfect couple dp for instagram. Whether you want subtle romantic silhouettes, matching half-and-half avatars, or playful candid shots, your profile picture serves as the universal symbol of your partnership. Want to test your compatibility before setting matching avatars? Try the classic [FLAMES Calculator](https://www.flamecalculator.in) — a nostalgic relationship game that predicts your destiny using your names.",
      "Our curated catalog features 100+ high-definition couple dp for instagram options organized into popular aesthetic categories including Sunset Romance, Neon Nightlife, Moonlit Solitude, and Blooming Florals. Every image is optimized for crisp circular rendering on Retina displays and AMOLED screens.",
      "Explore the gallery below, tap any image to preview it in our live Instagram Profile Mockup simulator, and download your favorite couple dp for instagram in full HD with a single tap.",
    ],
  },
  siloTeaser: {
    badge: "Matching Couple Duo Kit",
    title: "Matching Couple Captions & Love Bios",
    description:
      "Complete your matching relationship aesthetic with romantic couple captions and cute half-and-half bios.",
    items: [
      {
        title: "Instagram Captions for Couples",
        href: "/captions/instagram-captions-for-couples",
        emoji: "💑",
        badge: "150+ Captions",
        description:
          "Cute, romantic, funny, and aesthetic couple captions to tag your partner on your feed and stories.",
        ctaText: "Explore Couple Captions",
      },
      {
        title: "Love DP for Instagram",
        href: "/dp/love-dp-for-instagram",
        emoji: "💖",
        badge: "HD Avatars",
        description:
          "Romantic hearts, holding hands, and sweet silhouette profile pictures for lovers.",
        ctaText: "View Love DPs",
      },
    ],
  },
  accentColor: "pink",
};
