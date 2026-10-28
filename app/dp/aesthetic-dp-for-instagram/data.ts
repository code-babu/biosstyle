import { AESTHETIC_DP_FOR_INSTAGRAM } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Aesthetic DP for Instagram (2026) – 150+ HD Aesthetic Avatars",
    description:
      "Download 150+ aesthetic DP for Instagram in 1080p HD. Dark moody shadows, golden hour glow, minimalist beige & aesthetic insta DPs with free 1-click download.",
    keywords: [
      "aesthetic dp",
      "aesthetic dp for instagram",
      "asthetic dp",
      "aesthetic insta dp",
      "aesthetic photos for instagram dp",
      "aesthetic photo for instagram dp",
      "dp aesthetic",
      "insta dp aesthetic",
      "cute insta dp",
      "aesthetic dp for instagram for girl",
      "aesthetic dp for instagram for boy",
      "dark dp aesthetic",
      "aesthetic dp black",
      "best aesthetic dp for instagram",
      "cute aesthetic dp for instagram",
      "aesthetic profile picture for instagram",
      "minimalist aesthetic dp",
      "golden hour aesthetic dp",
      "vintage aesthetic dp",
      "aesthetic shadow dp",
      "aesthetic clothes instagram dp",
      "winter outfits aesthetic dp",
      "jeans outfit aesthetic dp",
    ],
    canonical: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
    lastModified: "2026-10-28",
  },
  hero: {
    badge: "150+ HD Aesthetic Avatars · Updated 2026",
    titlePrimary: "Aesthetic DP for Instagram",
    titleSecondary: "(Curated HD Profile Pictures)",
    subheading:
      "Transform your profile with the ultimate collection of aesthetic dp for instagram. Download 150+ trending dark aesthetic shadows, minimalist beige, golden hour glow, hidden face, and vintage aesthetic profile pictures in 1080p HD.",
    stats: [
      { value: "150+", label: "Aesthetic DPs" },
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
      lbl.includes("coffee") ||
      lbl.includes("shacket") ||
      lbl.includes("thanksgiving") ||
      lbl.includes("matching") ||
      lbl.includes("apple") ||
      lbl.includes("jeans") ||
      lbl.includes("denim") ||
      lbl.includes("winter") ||
      lbl.includes("wool") ||
      lbl.includes("puffer") ||
      lbl.includes("shearling")
        ? "minimal"
        : "",
      lbl.includes("sunset") ||
      lbl.includes("golden") ||
      lbl.includes("glow") ||
      lbl.includes("nature") ||
      lbl.includes("autumn") ||
      lbl.includes("thanksgiving") ||
      lbl.includes("apple")
        ? "sunset"
        : "",
      lbl.includes("luxury") || lbl.includes("gold") || lbl.includes("emerald") ? "luxury" : "",
      lbl.includes("vintage") ||
      lbl.includes("retro") ||
      lbl.includes("rose") ||
      lbl.includes("mirror") ||
      lbl.includes("houndstooth") ||
      lbl.includes("rainy") ||
      lbl.includes("jeans") ||
      lbl.includes("denim") ||
      lbl.includes("winter") ||
      lbl.includes("wool") ||
      lbl.includes("shearling")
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
      question:
        "Can I test how an aesthetic DP looks inside Instagram's circular ring before uploading?",
      answer:
        "Yes! BiosStyle features a built-in live Instagram Profile Simulator. Simply click 'Preview in Profile Mockup' on any aesthetic DP card to test exact circular crop boundaries, ring visibility, and avatar clarity in real time.",
    },
    {
      question: "What should I do if my aesthetic DP looks blurry after uploading to Instagram?",
      answer:
        "Instagram automatically compresses large files. To preserve crisp clarity, always download our native 1080×1080 WebP files, and in your Instagram app go to Settings > Account > Data Usage and enable 'Upload at highest quality'.",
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
      href: "/dp/instagram-dp-for-boys",
      title: "Instagram DP for Boys",
      emoji: "🕶️",
      description: "Attitude, gym & aesthetic boys DPs",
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
      "Our curated catalog features 100+ high-definition aesthetic dp for instagram options designed for creators, aesthetic accounts, and personal brands. Spanning trending winter outfits (cozy cream wool coats, chic cropped puffers, and vintage shearling aviator jackets), trending jeans outfit ideas (baggy denim, chic wide-leg trousers, and casual straight-leg fits), Minimalist Beige, Golden Hour Warmth, Luxury Gold City Lights, Vintage 35mm Film Grain, and Moody Cyber Neon, each image is cropped and color-graded to shine in circular mobile viewports. Looking for partner avatars or feminine styles? Explore our [Matching Couple DP for Instagram](/dp/couple-dp-for-instagram), discover the [Best DP for Instagram for Girls](/dp/best-dp-for-instagram-for-girls), or browse [Instagram Hijab DP](/dp/instagram-hijab-dp).",
      "Explore the categories below, preview your favorite image in our live Instagram Profile Mockup simulator, pair your profile with an [Instagram Stylish Bio](/bios/instagram-stylish-bio), and download your chosen aesthetic dp for instagram in ultra-sharp 1080p HD with a single tap.",
    ],
  },
  comparisonTable: {
    badge: "2026 DP Style & Resolution Guide",
    title: "Aesthetic DP Theme, Resolution & Contrast Matrix",
    subtitle:
      "Compare trending Instagram profile picture styles, recommended color palettes, and circular viewport recognition.",
    columns: [
      { key: "theme", label: "Aesthetic Theme" },
      { key: "palette", label: "Primary Palette" },
      { key: "dimensions", label: "Resolution & Ratio" },
      { key: "contrast", label: "Circular Contrast" },
      { key: "bestFor", label: "Best Profile Type" },
    ],
    rows: [
      {
        theme: "Minimalist Beige",
        palette: "Warm Cream, Oat, Soft White",
        dimensions: "1080 × 1080 (1:1)",
        contrast: "High",
        bestFor: "Clean aesthetic & lifestyle creators",
      },
      {
        theme: "Golden Hour Glow",
        palette: "Honey Amber, Sunset Orange",
        dimensions: "1080 × 1080 (1:1)",
        contrast: "Medium-High",
        bestFor: "Travel influencers & candid accounts",
      },
      {
        theme: "Dark Moody Silhouette",
        palette: "Jet Black, Charcoal, Shadow",
        dimensions: "1080 × 1080 (1:1)",
        contrast: "Maximum",
        bestFor: "Attitude & mysterious profiles",
      },
      {
        theme: "Vintage 35mm Film",
        palette: "Muted Teal, Olive, Film Grain",
        dimensions: "1080 × 1080 (1:1)",
        contrast: "Balanced",
        bestFor: "Retro feeds & indie artists",
      },
      {
        theme: "Cyber Neon Night",
        palette: "Electric Purple, Cyan, Cobalt",
        dimensions: "1080 × 1080 (1:1)",
        contrast: "High",
        bestFor: "Gamers & nightlife profiles",
      },
    ],
  },
  featuredSnippets: [
    {
      question: "What is the ideal size and aspect ratio for an aesthetic DP on Instagram?",
      directAnswer:
        "The ideal size for an aesthetic DP for Instagram is 1080×1080 pixels with a 1:1 square aspect ratio. Although Instagram compresses avatar icons to 110×110 pixels on mobile headers and 32×32 pixels in comments, uploading at full 1080p WebP or JPG preserves maximum sharpness across high-DPI smartphone displays.",
      keyPoints: [
        "Upload dimensions: 1080 × 1080 pixels (Full HD)",
        "Aspect ratio: Exactly 1:1 square format",
        "Safe zone: Keep eyes and faces centered within the circular 80% boundary",
        "Recommended format: Compressed WebP or high-bitrate JPG under 10MB",
      ],
    },
    {
      question: "How do you set an aesthetic DP on Instagram without losing quality?",
      directAnswer:
        "To set an aesthetic DP without quality loss, download the uncompressed 1080p image from BiosStyle to your device camera roll, open Instagram, tap 'Edit Profile', select 'Change profile photo', center your image within the circular preview guide, and save without applying in-app filters.",
      keyPoints: [
        "Download original 1080p WebP with zero watermark compression",
        "Avoid screenshotting which reduces PPI and induces blurry edges",
        "Ensure crisp foreground-to-background contrast for comment ring visibility",
      ],
    },
  ],
  siloTeaser: {
    badge: "Complete Your Aesthetic Profile",
    title: "Matching Aesthetic Usernames & Captions",
    description:
      "Pair your aesthetic DP with curated matching usernames and aesthetic Instagram captions to build an authentic cohesive feed.",
    items: [
      {
        title: "Aesthetic Instagram Usernames",
        href: "/usernames/aesthetic-instagram-usernames",
        emoji: "✨",
        badge: "300+ Handles",
        description:
          "Soft girl, dark moody, indie, and minimalist aesthetic handles with zero numbers or random letters.",
        ctaText: "Browse Aesthetic Usernames",
      },
      {
        title: "Aesthetic Captions for Instagram",
        href: "/captions/aesthetic-captions-for-instagram",
        emoji: "🕊️",
        badge: "250+ Quotes",
        description:
          "Short, poetic, and golden-hour 1-line captions that perfectly match your aesthetic profile picture.",
        ctaText: "Browse Aesthetic Captions",
      },
    ],
  },
  accentColor: "purple",
};
