import { INSTA_DP_FOR_BOYS } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Instagram DP for Boys (2026) – 150+ Attitude, Gym & Cool HD",
    description:
      "Download 150+ Instagram DP for boys in 1080p HD. King attitude, gym fitness, dark shadow silhouettes, superbike racers & cool anime aesthetic profile pictures in 1 click.",
    keywords: [
      "instagram dp for boys",
      "boys dp for instagram",
      "attitude dp for boys",
      "best dp for instagram for boys",
      "cool dp for boys",
      "boy dp instagram",
      "alone dp for boys",
      "gym dp for boys",
      "dark dp for boys",
      "superbike dp for boys",
      "anime dp for boys",
      "stylish dp for boys instagram",
      "hidden face dp for boys",
      "sad dp for boys",
    ],
    canonical: "https://www.biosstyle.com/dp/instagram-dp-for-boys",
    lastModified: "2026-10-28",
  },
  hero: {
    badge: "150+ HD Boys Avatars · Updated 2026",
    titlePrimary: "Instagram DP for Boys",
    titleSecondary: "(Attitude, Gym & Cool HD Avatars)",
    subheading:
      "Level up your Instagram profile with the ultimate collection of boys DPs. Download 150+ king attitude, gym fitness, dark shadow silhouettes, superbike racers, and cool aesthetic hoodies in 1080p HD with free 1-click downloads.",
    stats: [
      { value: "150+", label: "Boys DPs" },
      { value: "1080p", label: "Ultra Crisp HD" },
      { value: "100%", label: "Free Download" },
      { value: "0", label: "Watermarks" },
    ],
  },
  categories: [
    { id: "all", label: "All Boys DPs", count: INSTA_DP_FOR_BOYS.length },
    { id: "attitude", label: "King Attitude & Suits" },
    { id: "gym", label: "Gym & Fitness Physique" },
    { id: "shadow", label: "Dark Moody & Shadow Silhouettes" },
    { id: "biker", label: "Superbikes & Street Racers" },
    { id: "hoodie", label: "Streetwear & Oversized Hoodies" },
    { id: "cyber", label: "Cyber Neon & Cool Anime" },
  ],
  images: INSTA_DP_FOR_BOYS.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("attitude") ||
      lbl.includes("king") ||
      lbl.includes("suit") ||
      lbl.includes("blazer")
        ? "attitude"
        : "",
      lbl.includes("gym") || lbl.includes("fitness") || lbl.includes("muscle") ? "gym" : "",
      lbl.includes("shadow") ||
      lbl.includes("silhouette") ||
      lbl.includes("alone") ||
      lbl.includes("solitude") ||
      lbl.includes("dark")
        ? "shadow"
        : "",
      lbl.includes("superbike") ||
      lbl.includes("biker") ||
      lbl.includes("rider") ||
      lbl.includes("motorcycle")
        ? "biker"
        : "",
      lbl.includes("hoodie") ||
      lbl.includes("streetwear") ||
      lbl.includes("street") ||
      lbl.includes("denim") ||
      lbl.includes("jeans")
        ? "hoodie"
        : "",
      lbl.includes("cyber") ||
      lbl.includes("neon") ||
      lbl.includes("anime") ||
      lbl.includes("future")
        ? "cyber"
        : "",
    ].filter(Boolean);

    return {
      id: `boy-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `Instagram DP for boys — ${item.label} HD profile picture`,
      keyword: item.keyword || "Instagram DP for boys HD avatar",
      category: categories.length > 0 ? categories : ["attitude"],
      isNew: index < 6,
      isTrending: index === 0 || index === 1 || index === 2 || index === 3,
    };
  }),
  tips: [
    {
      icon: "⚡",
      title: "Strong High-Contrast Lighting",
      text: "Chiseled jawlines and athletic posture pop dramatically in circular mobile feeds when rim lighting or angular window shadows create separation from the background.",
    },
    {
      icon: "🕶️",
      title: "Attitude & Hidden Eyes Mystery",
      text: "Wearing sleek sunglasses, a baseball cap rim, or an oversized hoodie creates an effortlessly confident, enigmatic presence without having to pose unnaturally.",
    },
    {
      icon: "📱",
      title: "Live Circular Preview Simulator",
      text: "Tap 'Preview in Profile Mockup' on any boys DP to check how your avatar centers inside Instagram's circular story ring before uploading.",
    },
    {
      icon: "🔥",
      title: "Pair with an Attitude Bio",
      text: "Match your bold boy DP with a punchy VIP attitude bio and cool custom username to project an authentic high-status social presence.",
    },
  ],
  faqs: [
    {
      question: "What makes a high-impact Instagram DP for boys in 2026?",
      answer:
        "The best Instagram DP for boys combines crisp 1080p resolution, high subject-to-background contrast, and a confident focal aesthetic—such as sharp tailored attitude, aesthetic gym lighting, or dark moody streetwear silhouettes that pop in comment circles.",
    },
    {
      question: "How do I download an Instagram DP for boys in full HD?",
      answer:
        "Tap the 'Download' button on any profile picture in our gallery. The uncompressed 1080×1080 WebP photo will immediately save to your phone's camera roll or computer with zero watermarks.",
    },
    {
      question: "Can I simulate how my boy DP will look inside the Instagram profile circle?",
      answer:
        "Yes! BiosStyle features a built-in interactive Instagram profile simulator. Click 'Preview in Profile Mockup' on any photo to inspect circular crop margins and story ring gradients in real time.",
    },
    {
      question: "Why are dark shadow and hoodie DPs so popular among boys on Instagram?",
      answer:
        "Dark shadow and streetwear hoodie DPs offer the perfect blend of digital privacy and effortless cool. They communicate a mysterious, confident vibe without requiring complex portrait poses.",
    },
    {
      question: "How can I avoid blurry profile pictures when uploading to Instagram?",
      answer:
        "Always upload native 1080×1080 pixel square images and enable 'Upload at highest quality' in your Instagram mobile settings (Settings > Account > Cellular Data Usage).",
    },
    {
      question: "Can I use these boys DPs for WhatsApp, Discord, and gaming profiles?",
      answer:
        "Yes! All our boys profile pictures are formatted in a universal 1:1 square aspect ratio, making them fully compatible with WhatsApp, Discord, Steam, TikTok, and Telegram avatars.",
    },
    {
      question: "How frequently should boys update their Instagram profile picture?",
      answer:
        "Updating your profile picture every 3 to 6 months keeps your account feeling fresh and dynamic, signaling an active lifestyle without confusing your followers.",
    },
    {
      question: "Are all the boys DPs on BiosStyle 100% free?",
      answer:
        "Yes, every photo in our boys DP catalog is completely free to download for personal social media use with zero subscriptions or signups required.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/best-dp-for-instagram-for-girls",
      title: "Best DP for Girls",
      emoji: "👸",
      description: "150+ cute, stylish & aesthetic girls DPs",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP for Instagram",
      emoji: "✨",
      description: "Moody shadows, beige & golden hour DPs",
    },
    {
      href: "/dp/couple-dp-for-instagram",
      title: "Couple DP for Instagram",
      emoji: "💑",
      description: "Romantic matching couple avatars",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "🔥",
      description: "Attitude, VIP & cool bios for boys",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "⚡",
      description: "Cool & attitude handles for boys",
    },
  ],
  seoIntro: {
    title: "How the Right Boys DP for Instagram Defines Your Digital Presence",
    paragraphs: [
      "Your Instagram DP is your primary digital calling card. Before anyone reads your bio or scrolls your feed, your profile picture establishes your personal brand, vibe, and social status. Choosing a standout boys dp for instagram immediately grabs attention in explore tabs, story rings, and direct messages.",
      "Our curated catalog brings together 150+ high-definition options spanning King Attitude (sharp tailored suits and intense gazes), Gym & Fitness (dramatic vascularity and athletic training aesthetics), Dark Moody Silhouettes (understated mystery and privacy), Superbikes & Sports Cars, and Cyber Neon Streetwear Hoodies. Looking for couples or aesthetic vibes? Explore our [Matching Couple DP for Instagram](/dp/couple-dp-for-instagram) or browse the [Aesthetic DP for Instagram](/dp/aesthetic-dp-for-instagram).",
      "Browse the styles below, test your avatar in our live circular Instagram profile simulator, pair your look with an [Instagram Bio for Boys](/bios/instagram-bio-for-boys), and download your favorite 1080p HD boy DP in one tap.",
    ],
  },
  comparisonTable: {
    badge: "2026 Boys Profile Picture Guide",
    title: "Boys Instagram DP Styles & Lighting Breakdown",
    subtitle:
      "Explore trending profile aesthetics for boys, recommended lighting setups, and circular crop visibility.",
    columns: [
      { key: "aesthetic", label: "Boy DP Aesthetic" },
      { key: "style", label: "Visual Style" },
      { key: "lighting", label: "Lighting Environment" },
      { key: "vibe", label: "Profile Vibe" },
      { key: "framing", label: "Circular Framing" },
    ],
    rows: [
      {
        aesthetic: "King Attitude & Suit",
        style: "Tailored black blazer, watch accent, sharp gaze",
        lighting: "Warm dramatic studio rim lighting",
        vibe: "High status, VIP, ambitious & professional",
        framing: "Bust portrait (1:1)",
      },
      {
        aesthetic: "Gym & Fitness",
        style: "Athletic physique, sleeveless hoodie, intense focus",
        lighting: "Overhead high-contrast gym lighting",
        vibe: "Discipline, fitness lifestyle, grind mindset",
        framing: "Torso & arm close-up (1:1)",
      },
      {
        aesthetic: "Dark Shadow Silhouette",
        style: "Hoodie up, back to camera, moody cityscape",
        lighting: "Low-key backlighting, neon spill",
        vibe: "Mysterious, introverted, solitary & calm",
        framing: "Centered silhouette (1:1)",
      },
      {
        aesthetic: "Superbike & Racer",
        style: "Motorcycle helmet, leather jacket, night city street",
        lighting: "Tokyo/NYC neon reflections, street lamps",
        vibe: "Adrenaline, speed, thrill-seeker & bold",
        framing: "Rider with bike angle (1:1)",
      },
    ],
  },
  featuredSnippets: [
    {
      question: "What is the best resolution for an Instagram DP for boys?",
      directAnswer:
        "The best resolution for an Instagram DP for boys is 1080×1080 pixels with a 1:1 square aspect ratio. Uploading at full 1080p ensures that your profile picture maintains sharp edges and vivid contrast when scaled down to 110px mobile headers and 32px comment thumbnails.",
      keyPoints: [
        "Optimal dimensions: 1080 × 1080 pixels (Full HD)",
        "Format: Uncompressed WebP or high-bitrate JPG",
        "Safe zone: Keep shoulders and head strictly inside the central 80% circular perimeter",
      ],
    },
    {
      question: "Why should boys use attitude DPs on Instagram?",
      directAnswer:
        "Attitude DPs project self-confidence, ambition, and independence. By incorporating cinematic lighting, sharp attire, or mysterious shadow framing, an attitude profile picture immediately communicates individuality and commands respect across social platforms.",
      keyPoints: [
        "Establishes a distinct, self-assured personal brand identity",
        "Higher thumb-stopping power in Reels comments and Direct Messages",
        "Works seamlessly across professional and lifestyle creator feeds",
      ],
    },
  ],
  accentColor: "cyan",
};
