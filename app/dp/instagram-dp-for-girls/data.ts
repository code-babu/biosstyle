import { INSTA_DP_FOR_GIRLS } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Girls DP for Instagram (2026) – Cute HD Profile Pics",
    description:
      "Download 150+ cute and simple girls DP for Instagram in full HD. Hidden face aesthetics, golden glow portraits, sweet avatars & minimal profile pictures.",
    keywords: [
      "cute girls dp for instagram",
      "simple girls dp for instagram",
      "instagram dp for girls hidden face",
      "cute girl pic for dp instagram",
      "girls dp for instagram",
      "aesthetic dp for girls",
      "hairstyles for hoco",
      "hairstyles for hoco girls dp",
      "hoco hairstyles aesthetic",
      "homecoming hairstyles for girls",
      "trendy hair colors",
      "trendy hair colors girls dp",
      "vivid red hair balayage",
      "sun kissed balayage hair",
      "pastel blue hair aesthetic",
    ],
    canonical: "https://www.biosstyle.com/dp/instagram-dp-for-girls",
  },
  hero: {
    badge: "150+ HD Girls Avatars · Updated 2026",
    titlePrimary: "Girls DP for Instagram",
    titleSecondary: "(Cute, Hidden Face & Aesthetic)",
    subheading:
      "Find the most stylish and popular girls dp for instagram. Download 150+ cute girl avatars, hidden face aesthetics, golden hour portraits, and stylish profile pictures in full 1080p HD.",
    stats: [
      { value: "150+", label: "Girls DPs" },
      { value: "1080p", label: "Ultra Crisp HD" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Girls DPs", count: INSTA_DP_FOR_GIRLS.length },
    { id: "golden", label: "Golden Hour & Sunset Glow" },
    { id: "hidden", label: "Hidden Face & Mystery" },
    { id: "bloom", label: "Floral Bloom & Garden" },
    { id: "minimal", label: "Minimal & Chic Aesthetic" },
    { id: "glam", label: "Pink Glam & Baddie Attitude" },
  ],
  images: INSTA_DP_FOR_GIRLS.map((item, index) => ({
    id: `girl-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `${item.label} — trending girls DP for Instagram HD profile picture`,
    keyword: item.keyword || "Girls DP for Instagram HD profile picture",
    category: [
      item.label.toLowerCase().includes("golden") ||
      item.label.toLowerCase().includes("sunset") ||
      item.label.toLowerCase().includes("sun-kissed")
        ? "golden"
        : "",
      item.label.toLowerCase().includes("silhouette") ||
      item.label.toLowerCase().includes("minimal") ||
      item.label.toLowerCase().includes("shadow")
        ? "hidden"
        : "",
      item.label.toLowerCase().includes("bloom") ||
      item.label.toLowerCase().includes("flower") ||
      item.label.toLowerCase().includes("lavender") ||
      item.label.toLowerCase().includes("waves") ||
      item.label.toLowerCase().includes("blue")
        ? "bloom"
        : "",
      item.label.toLowerCase().includes("minimal") ||
      item.label.toLowerCase().includes("chic") ||
      item.label.toLowerCase().includes("muse") ||
      item.label.toLowerCase().includes("updo")
        ? "minimal"
        : "",
      item.label.toLowerCase().includes("glam") ||
      item.label.toLowerCase().includes("pink") ||
      item.label.toLowerCase().includes("queen") ||
      item.label.toLowerCase().includes("street") ||
      item.label.toLowerCase().includes("ponytail") ||
      item.label.toLowerCase().includes("hoco") ||
      item.label.toLowerCase().includes("balayage") ||
      item.label.toLowerCase().includes("red")
        ? "glam"
        : "",
    ].filter(Boolean),
    isNew: index < 4,
    isTrending: index === 0 || index === 2 || index === 4,
  })),
  tips: [
    {
      icon: "👑",
      title: "Why Hidden Face DPs Create Instant Mystery",
      text: "Choosing a hidden face girls dp for instagram conveys artistic intrigue and feminine elegance while keeping your personal identity private on public feeds.",
    },
    {
      icon: "🌸",
      title: "Harmonize Floral Tones with Your Feed",
      text: "Soft cherry blossoms, lavender fields, and pastel roses create an effortlessly dreamy girls dp for instagram that aligns with lifestyle and fashion aesthetics.",
    },
    {
      icon: "✨",
      title: "Golden Hour Glow for Radiance",
      text: "Warm backlight during golden hour makes every girls dp for instagram pop in small circular story rings and comment feeds without harsh artificial filters.",
    },
    {
      icon: "📱",
      title: "Preview with Avatar Mockup Simulator",
      text: "Always test how your chosen girls dp for instagram crops into a circle using our live simulator before uploading to your Instagram settings.",
    },
  ],
  faqs: [
    {
      question: "Where can I download the best girls DP for Instagram in 2026?",
      answer:
        "You can download 150+ best girls dp for instagram directly from BiosStyle in high-definition (1080p WebP format) across aesthetic, cute, hidden face, and golden glow themes.",
    },
    {
      question: "What are the most popular styles of girls DP for Instagram?",
      answer:
        "Trending styles of girls dp for instagram include golden hour sunlight portraits, aesthetic hidden face silhouettes, pastel floral garden shots, and high-fashion urban baddie aesthetics.",
    },
    {
      question: "Are hidden face girls DP for Instagram good for privacy?",
      answer:
        "Yes! A hidden face girls dp for instagram gives your account a stylish, moody persona while completely protecting your personal facial privacy from public scraping and unwanted DMs.",
    },
    {
      question: "Can I use these girls DPs on WhatsApp, TikTok, and Discord?",
      answer:
        "Yes! Every girls dp for instagram on our site is formatted in high-resolution 1:1 square ratio, making it perfectly compatible with WhatsApp, TikTok, Discord, and Telegram avatars.",
    },
    {
      question: "How do I update my profile picture to a new girls DP for Instagram?",
      answer:
        "Download your favorite girls dp for instagram, open Instagram, go to 'Edit Profile', tap 'Change profile photo', and center the image inside the circular crop preview.",
    },
    {
      question: "What is the difference between this page and the Best DP for Girls collection?",
      answer:
        "Our main girls dp for instagram page features the complete versatile catalog, while our dedicated 'Best DP for Instagram for Girls' subpage highlights curated top-ranked editorial portraits.",
    },
    {
      question: "What are the most trending hairstyles for hoco to use as an Instagram DP?",
      answer:
        "Top trending hairstyles for hoco (homecoming) include romantic half-up half-down waves with pearl pins, textured messy low bun updos with floral crystal barrettes, and sleek voluminous high ponytails with Hollywood waves. Our HD collection features Pinterest-viral homecoming hairstyles perfectly formatted for circular profile pictures.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "🌟",
      description: "Curated top-ranked girls avatars",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "✨",
      description: "Pastel & minimal profile pictures",
    },
    {
      href: "/dp/instagram-cute-dp",
      title: "Cute Instagram DP",
      emoji: "🧸",
      description: "Bubbly & sweet cute avatars",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "🌸",
      description: "Matching bio quotes for girls",
    },
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Username for Girls",
      emoji: "👸",
      description: "Cute & attitude usernames",
    },
  ],
  seoIntro: {
    title: "How to Choose the Best Girls DP for Instagram in 2026",
    paragraphs: [
      "Your Instagram profile picture is the core visual identifier of your digital brand. Finding the perfect girls dp for instagram sets the exact aesthetic vibe for your profile before anyone scrolls your posts or views your reels.",
      "Our curated collection features 150+ hand-selected girls dp for instagram ideas spanning golden hour glow, hidden face mystery, blooming florals, luxury chic, and playful pastel smiles. Each photo is cropped and enhanced for ultra-crisp display in circular mobile story rings.",
      "Explore our categories below, test your favorites in our interactive profile mockup simulator, and download your preferred girls dp for instagram in full 1080p HD for free.",
    ],
  },
  accentColor: "pink",
};
