// ─── Types ────────────────────────────────────────────────────────────────────

export interface Quote {
  id: number;
  hindi: string;
  english: string;
  category: string;
  tags: string[];
}

export interface Category {
  href: string;
  label: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Tip {
  icon: string;
  title: string;
  text: string;
}

// ─── Categories ────────────────────────────────────────────────────────────────

export const CATEGORIES: Category[] = [
  { href: "/bios/instagram-bio-for-girls", label: "Girls Bio" },
  { href: "/bios/instagram-bio-for-boys", label: "Boys Bio" },
  { href: "/bios/instagram-bio-for-boys-attitude", label: "Boys Attitude" },
  { href: "/bios/instagram-bio-for-girls-attitude", label: "Girls Attitude" },
  { href: "/bios/instagram-bio-shayari-hindi", label: "Shayari Bio" },
  { href: "/bios/nepali-bio-for-instagram", label: "Nepali Bio" },
  { href: "/bios/instagram-stylish-bio", label: "Stylish Bio" },
];

// ─── Quotes ────────────────────────────────────────────────────────────────────

export const QUOTES: Quote[] = [
  // Attitude
  {
    id: 1,
    hindi: "मैं वो आग हूँ जो खुद जलती है और दूसरों को रोशनी देती है।",
    english: "I am the fire that burns itself and gives light to others.",
    category: "Attitude",
    tags: ["attitude", "fire", "self"],
  },
  {
    id: 2,
    hindi: "जो मुझे समझ नहीं सका, उसकी औकात नहीं थी।",
    english: "Those who couldn't understand me, weren't worth it.",
    category: "Attitude",
    tags: ["attitude", "self-worth"],
  },
  {
    id: 3,
    hindi: "अपनी तरह का हूँ मैं, किसी की copy नहीं।",
    english: "I am one of a kind, not a copy of anyone.",
    category: "Attitude",
    tags: ["attitude", "original", "unique"],
  },
  {
    id: 4,
    hindi: "शेर कभी परवाह नहीं करता कि भेड़ें क्या सोचती हैं।",
    english: "A lion never cares what the sheep think.",
    category: "Attitude",
    tags: ["attitude", "confidence", "bold"],
  },
  {
    id: 5,
    hindi: "मेरी ज़िन्दगी मेरे नियमों पर चलती है।",
    english: "My life runs by my own rules.",
    category: "Attitude",
    tags: ["attitude", "life", "rules"],
  },
  // Love
  {
    id: 6,
    hindi: "मोहब्बत वो नहीं जो दिखती है, वो है जो महसूस होती है।",
    english: "Love is not what is seen, it is what is felt.",
    category: "Love",
    tags: ["love", "feelings", "romance"],
  },
  {
    id: 7,
    hindi: "तुझे चाहना मेरी सबसे खूबसूरत गलती है।",
    english: "Loving you is my most beautiful mistake.",
    category: "Love",
    tags: ["love", "romance", "beautiful"],
  },
  {
    id: 8,
    hindi: "दिल दे दिया है, जान भी दे देंगे।",
    english: "I've given my heart, I'll give my life too.",
    category: "Love",
    tags: ["love", "dedication", "heart"],
  },
  {
    id: 9,
    hindi: "इश्क़ वो दरिया है जिसमें डूबकर भी सुकून मिलता है।",
    english: "Love is a river in which you find peace even while drowning.",
    category: "Love",
    tags: ["love", "peace", "deep"],
  },
  // Motivational
  {
    id: 10,
    hindi: "सपने वो नहीं जो नींद में आएं, सपने वो हैं जो सोने न दें।",
    english: "Dreams are not those that come in sleep, but those that don't let you sleep.",
    category: "Motivational",
    tags: ["motivation", "dreams", "success"],
  },
  {
    id: 11,
    hindi: "हार मत मान, शुरुआत हमेशा कठिन होती है।",
    english: "Don't give up, beginnings are always tough.",
    category: "Motivational",
    tags: ["motivation", "persistence", "success"],
  },
  {
    id: 12,
    hindi: "खुद पर भरोसा रख, बाकी सब बाद में।",
    english: "Trust yourself, everything else comes later.",
    category: "Motivational",
    tags: ["motivation", "self-trust", "confidence"],
  },
  {
    id: 13,
    hindi: "मंज़िल उन्हीं को मिलती है जो रास्ते की परवाह नहीं करते।",
    english: "The destination is found only by those who don't fear the journey.",
    category: "Motivational",
    tags: ["motivation", "journey", "goal"],
  },
  // Sad
  {
    id: 14,
    hindi: "कुछ ज़ख्म इतने गहरे होते हैं कि आँसू भी नहीं निकलते।",
    english: "Some wounds are so deep that even tears don't flow.",
    category: "Sad",
    tags: ["sad", "pain", "deep"],
  },
  {
    id: 15,
    hindi: "तन्हाई भी अब साथ है, कोई और क्या साथ देगा।",
    english: "Even loneliness is my companion now, what else would be.",
    category: "Sad",
    tags: ["sad", "loneliness", "alone"],
  },
  {
    id: 16,
    hindi: "मुस्कुराता हूँ इसलिए नहीं कि खुश हूँ, बल्कि इसलिए कि थक गया हूँ समझाते-समझाते।",
    english: "I smile not because I'm happy, but because I'm tired of explaining.",
    category: "Sad",
    tags: ["sad", "smile", "tired"],
  },
  // Funny / Swag
  {
    id: 17,
    hindi: "मैं वो नहीं जो तुम सोचते हो, मैं उससे भी बेहतर हूँ।",
    english: "I'm not who you think I am, I'm even better.",
    category: "Swag",
    tags: ["swag", "funny", "cool"],
  },
  {
    id: 18,
    hindi: "पैसे नहीं हैं पर attitude फ्री है।",
    english: "No money but attitude is free.",
    category: "Swag",
    tags: ["swag", "funny", "attitude"],
  },
  {
    id: 19,
    hindi: "जिनसे जलन होती है उन्हें देखकर और मुस्कुरा दो।",
    english: "Just smile more at those who are jealous of you.",
    category: "Swag",
    tags: ["swag", "confidence", "cool"],
  },
  // Deep / Philosophical
  {
    id: 20,
    hindi: "ज़िन्दगी एक किताब है — हर दिन एक नया पन्ना।",
    english: "Life is a book — every day a new page.",
    category: "Deep",
    tags: ["deep", "life", "philosophy"],
  },
  {
    id: 21,
    hindi: "वक्त बदलता है, लोग बदलते हैं — खुद को मत बदलो।",
    english: "Time changes, people change — don't change yourself.",
    category: "Deep",
    tags: ["deep", "identity", "philosophy"],
  },
  {
    id: 22,
    hindi: "जो बीत गया सो बीत गया, अब आगे की सोचो।",
    english: "What has passed has passed, now think ahead.",
    category: "Deep",
    tags: ["deep", "moving-on", "future"],
  },
  // Girls
  {
    id: 23,
    hindi: "मैं परी नहीं हूँ, पर जो हूँ वो काफ़ी है।",
    english: "I'm not a fairy, but what I am is enough.",
    category: "Girls",
    tags: ["girls", "self-love", "confidence"],
  },
  {
    id: 24,
    hindi: "नाज़ुक हूँ पर कमज़ोर नहीं।",
    english: "I'm delicate but not weak.",
    category: "Girls",
    tags: ["girls", "strong", "attitude"],
  },
  {
    id: 25,
    hindi: "मेरी मुस्कान ही मेरा सबसे बड़ा हथियार है।",
    english: "My smile is my greatest weapon.",
    category: "Girls",
    tags: ["girls", "smile", "power"],
  },
  // Boys
  {
    id: 26,
    hindi: "बाप का नाम रोशन करूँगा — यही मेरा वादा है।",
    english: "I will make my father's name shine — that is my promise.",
    category: "Boys",
    tags: ["boys", "family", "promise"],
  },
  {
    id: 27,
    hindi: "मेहनत इतनी करो कि किस्मत भी शर्माए।",
    english: "Work so hard that even luck feels shy.",
    category: "Boys",
    tags: ["boys", "hustle", "hardwork"],
  },
  {
    id: 28,
    hindi: "ज़माना देखेगा एक दिन — बस वक्त दो।",
    english: "The world will see one day — just give it time.",
    category: "Boys",
    tags: ["boys", "patience", "ambition"],
  },
];

// ─── Filter Tabs ────────────────────────────────────────────────────────────────

export const FILTER_TABS = [
  "All",
  "Attitude",
  "Love",
  "Motivational",
  "Sad",
  "Swag",
  "Deep",
  "Girls",
  "Boys",
];

// ─── FAQ ────────────────────────────────────────────────────────────────────

export const FAQ_DATA: FAQ[] = [
  {
    q: "Instagram bio के लिए हिंदी quotes क्यों use करें?",
    a: "हिंदी में quotes for Instagram bio आपकी personality को authentically express करते हैं। Hindi bio quotes Instagram पर ज़्यादा relatable और emotional impact डालते हैं क्योंकि ये आपकी मातृभाषा में होते हैं।",
  },
  {
    q: "Best quotes for Instagram bio in Hindi कौन से हैं?",
    a: "Best quotes वो होते हैं जो आपकी personality से match करें — attitude, love, motivational या deep quotes। ऊपर दिए गए सभी bio quotes for Instagram in Hindi carefully curated किए गए हैं।",
  },
  {
    q: "Instagram bio में Hindi font कैसे add करें?",
    a: "आप directly अपनी device के Hindi keyboard से type कर सकते हैं, या ऊपर दिए किसी भी quote को copy करके Instagram bio में paste कर सकते हैं।",
  },
  {
    q: "क्या ये quotes copyright free हैं?",
    a: "हाँ, इस page पर दिए सभी quotes for Instagram bio in Hindi original हैं और आप इन्हें freely use कर सकते हैं।",
  },
];

// ─── Tips ────────────────────────────────────────────────────────────────────

export const TIPS: Tip[] = [
  {
    icon: "✨",
    title: "Personality से Match करें",
    text: "सबसे अच्छा quote वो होता है जो आपकी real personality को reflect करे। Attitude quotes, love quotes या motivational — जो आप हैं, वही लिखें।",
  },
  {
    icon: "📏",
    title: "Short & Punchy रखें",
    text: "Instagram bio में limit होती है (150 characters)। एक powerful short Hindi quote जादा impact डालता है बजाय लंबे paragraph के।",
  },
  {
    icon: "🎨",
    title: "Emoji Add करें",
    text: "Hindi bio quote के साथ एक relevant emoji add करने से bio visually attractive बनती है और personality भी झलकती है।",
  },
  {
    icon: "🔄",
    title: "Regular Update करें",
    text: "अपनी bio को हर few months में update करते रहें। नए mood के साथ नया best quote for Instagram bio in Hindi लगाएं।",
  },
];

// ─── Helper Functions ────────────────────────────────────────────────────────────

export function catColor(cat: string): { bg: string; text: string } {
  const map: Record<string, { bg: string; text: string }> = {
    Attitude: { bg: "rgba(255,79,216,0.15)", text: "#f9a8d4" },
    Love: { bg: "rgba(239,68,68,0.15)", text: "#fca5a5" },
    Motivational: { bg: "rgba(6,182,212,0.15)", text: "#67e8f9" },
    Sad: { bg: "rgba(99,102,241,0.15)", text: "#c7d2fe" },
    Swag: { bg: "rgba(245,158,11,0.15)", text: "#fde68a" },
    Deep: { bg: "rgba(139,92,246,0.15)", text: "#ddd6fe" },
    Girls: { bg: "rgba(236,72,153,0.15)", text: "#fbcfe8" },
    Boys: { bg: "rgba(59,130,246,0.15)", text: "#bfdbfe" },
  };
  return map[cat] ?? { bg: "rgba(255,255,255,0.08)", text: "rgba(255,255,255,0.6)" };
}

export function buildStyles() {
  return {
    page: {
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#fff",
      fontFamily: "'Manrope', system-ui, sans-serif",
      overflowX: "hidden" as const,
    },
    // Hero
    hero: {
      position: "relative" as const,
      padding: "80px 20px 60px",
      textAlign: "center" as const,
      overflow: "hidden" as const,
    },
    heroBg: {
      position: "absolute" as const,
      inset: 0,
      background:
        "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.22) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255,79,216,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 10% 60%, rgba(6,182,212,0.10) 0%, transparent 60%)",
      pointerEvents: "none" as const,
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: "rgba(139,92,246,0.15)",
      border: "1px solid rgba(139,92,246,0.35)",
      borderRadius: 999,
      padding: "6px 18px",
      fontSize: 13,
      color: "#c4b5fd",
      marginBottom: 24,
      fontWeight: 600,
      letterSpacing: "0.04em",
    },
    h1: {
      fontFamily: "'Outfit', system-ui, sans-serif",
      fontSize: "clamp(2rem, 6vw, 4rem)",
      fontWeight: 800,
      lineHeight: 1.1,
      margin: "0 auto 20px",
      maxWidth: 820,
      background: "linear-gradient(135deg, #ff4fd8 0%, #8b5cf6 50%, #06b6d4 100%)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    heroSub: {
      fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
      color: "rgba(255,255,255,0.55)",
      maxWidth: 620,
      margin: "0 auto 40px",
      lineHeight: 1.7,
    },
    statRow: {
      display: "flex",
      justifyContent: "center",
      gap: 32,
      flexWrap: "wrap" as const,
      marginTop: 8,
    },
    statItem: {
      textAlign: "center" as const,
    },
    statNum: {
      fontFamily: "'Outfit', system-ui, sans-serif",
      fontSize: "1.8rem",
      fontWeight: 800,
      background: "linear-gradient(135deg, #ff4fd8, #8b5cf6)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    statLabel: {
      fontSize: 12,
      color: "rgba(255,255,255,0.4)",
      textTransform: "uppercase" as const,
      letterSpacing: "0.08em",
      marginTop: 2,
    },
    // Section wrapper
    section: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 20px 72px",
    },
    sectionTitle: {
      fontFamily: "'Outfit', system-ui, sans-serif",
      fontSize: "clamp(1.4rem, 3vw, 2rem)",
      fontWeight: 700,
      marginBottom: 8,
      color: "#fff",
    },
    sectionSub: {
      color: "rgba(255,255,255,0.4)",
      fontSize: 14,
      marginBottom: 32,
    },
    // Filter tabs
    filterWrap: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap" as const,
      marginBottom: 36,
    },
    filterBtn: (active: boolean) => ({
      padding: "8px 20px",
      borderRadius: 999,
      border: active ? "1px solid rgba(139,92,246,0.7)" : "1px solid rgba(255,255,255,0.1)",
      background: active
        ? "linear-gradient(135deg, rgba(255,79,216,0.2), rgba(139,92,246,0.2))"
        : "rgba(255,255,255,0.04)",
      color: active ? "#e9d5ff" : "rgba(255,255,255,0.5)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s ease",
      letterSpacing: "0.02em",
    }),
    // Quote grid
    grid: {
      columns: "2",
      columnGap: "1rem",
      width: "100%",
    },
    quoteCard: {
      breakInside: "avoid" as const,
      marginBottom: "1rem",
      background: "rgba(255,255,255,0.03)",
      backdropFilter: "blur(18px)",
      WebkitBackdropFilter: "blur(18px)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 20,
      padding: "24px 22px 20px",
      position: "relative" as const,
      transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
      cursor: "pointer",
      overflow: "hidden" as const,
    },
    quoteMark: {
      position: "absolute" as const,
      top: 14,
      left: 18,
      fontSize: 48,
      lineHeight: 1,
      background: "linear-gradient(135deg, #ff4fd8, #8b5cf6)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      opacity: 0.35,
      fontFamily: "Georgia, serif",
      userSelect: "none" as const,
      pointerEvents: "none" as const,
    },
    quoteHindi: {
      fontSize: "clamp(1rem, 2vw, 1.15rem)",
      fontWeight: 600,
      lineHeight: 1.7,
      color: "#f3f0ff",
      marginBottom: 10,
      paddingTop: 20,
    },
    quoteEnglish: {
      fontSize: 13,
      color: "rgba(255,255,255,0.35)",
      fontStyle: "italic",
      marginBottom: 16,
      lineHeight: 1.5,
    },
    quoteFooter: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap" as const,
      gap: 8,
    },
    catBadge: (cat: string) => ({
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.06em",
      textTransform: "uppercase" as const,
      padding: "3px 12px",
      borderRadius: 999,
      background: catColor(cat).bg,
      color: catColor(cat).text,
    }),
    copyBtn: (copied: boolean) => ({
      display: "flex",
      alignItems: "center",
      gap: 5,
      padding: "6px 14px",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.1)",
      background: copied ? "rgba(6,182,212,0.15)" : "rgba(255,255,255,0.05)",
      color: copied ? "#06b6d4" : "rgba(255,255,255,0.5)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s",
    }),
    // Internal links / related
    relatedGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: 14,
    },
    relatedCard: {
      display: "block",
      padding: "18px 20px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16,
      color: "rgba(255,255,255,0.75)",
      textDecoration: "none",
      fontSize: 14,
      fontWeight: 600,
      transition: "border-color 0.2s, background 0.2s, color 0.2s",
      lineHeight: 1.4,
    },
    // Intro text
    introBox: {
      background: "rgba(139,92,246,0.07)",
      border: "1px solid rgba(139,92,246,0.2)",
      borderRadius: 20,
      padding: "32px 28px",
      marginBottom: 56,
    },
    introText: {
      fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
      lineHeight: 1.85,
      color: "rgba(255,255,255,0.65)",
    },
    // Tips
    tipsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: 16,
      marginTop: 28,
    },
    tipCard: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16,
      padding: "22px 20px",
    },
    tipTitle: {
      fontFamily: "'Outfit', system-ui, sans-serif",
      fontWeight: 700,
      fontSize: 15,
      color: "#e9d5ff",
      marginBottom: 8,
    },
    tipText: {
      fontSize: 13,
      color: "rgba(255,255,255,0.45)",
      lineHeight: 1.65,
    },
    // FAQ
    faqItem: {
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      paddingBottom: 0,
    },
    faqQ: {
      width: "100%",
      background: "none",
      border: "none",
      color: "#fff",
      fontSize: "clamp(0.9rem, 1.8vw, 1rem)",
      fontWeight: 600,
      textAlign: "left" as const,
      padding: "20px 0",
      cursor: "pointer",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 12,
    },
    faqA: (open: boolean) => ({
      overflow: "hidden",
      maxHeight: open ? "300px" : "0",
      transition: "max-height 0.35s ease",
      fontSize: 14,
      color: "rgba(255,255,255,0.5)",
      lineHeight: 1.75,
      paddingBottom: open ? 20 : 0,
    }),
    // Divider
    divider: {
      height: 1,
      background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)",
      margin: "0 20px 64px",
    },
    // Footer note
    footerNote: {
      textAlign: "center" as const,
      padding: "48px 20px",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    },
    footerText: {
      color: "rgba(255,255,255,0.3)",
      fontSize: 13,
    },
  };
}

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Quotes in Hindi for Instagram Bio (2026) – 250+ Best Hindi Bio Quotes",
  description:
    "Find the best quotes in Hindi for Instagram bio. 250+ attitude, motivational, love, sad, and life quotes in Hindi with English translation. Copy in one click.",
  keywords: [
    "quotes in hindi for instagram bio",
    "hindi quotes for instagram bio",
    "instagram bio quotes hindi",
    "attitude quotes in hindi for instagram bio",
    "motivational quotes in hindi for bio",
    "hindi bio lines copy paste",
  ],
  canonical: "https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio",
  lastModified: "2026-05-29",
};

// Extract unique categories from QUOTES
const categoryNames = Array.from(new Set(QUOTES.map((q) => q.category)));

const categoryEmojiMap: Record<string, string> = {
  Attitude: "🔥",
  Love: "💜",
  Sad: "🥀",
  Motivational: "⚡",
  Life: "🌙",
  Success: "🏆",
  Broken: "💔",
  Royal: "👑",
  Simple: "🤍",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Attitude: "pink",
  Love: "purple",
  Sad: "cyan",
  Motivational: "mixed",
  Life: "cyan",
  Success: "amber",
  Broken: "purple",
  Royal: "pink",
  Simple: "emerald",
};

const categories: ContentCategory[] = categoryNames.map((catName) => ({
  id: catName.toLowerCase(),
  title: `${catName} Quotes`,
  emoji: categoryEmojiMap[catName] || "✨",
  accent: categoryAccentMap[catName] || "pink",
  items: QUOTES.filter((q) => q.category === catName).map((item) => ({
    id: `quote-${item.id}`,
    text: item.hindi,
    translation: item.english,
    category: item.category.toLowerCase(),
    tags: item.tags,
    language: "Hindi",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "250+ Ready-to-Copy Hindi Quotes · Updated 2026",
    titlePrimary: "Quotes in Hindi",
    titleSecondary: "for Instagram Bio",
    subheading:
      "Find and copy 250+ powerful Hindi quotes for your Instagram bio — attitude, motivation, love, life lessons, and success with English translations.",
    stats: [
      { value: "250+", label: "Hindi Quotes" },
      { value: `${categoryNames.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💡",
      title: "Choose Meaningful Quotes",
      text: "Hindi quotes carry profound emotional weight. Select a line that genuinely represents your outlook on life.",
    },
    {
      icon: "✍️",
      title: "Include Translation or Emojis",
      text: "Pairing a Hindi line with a relevant emoji creates a visually balanced, aesthetic bio that attracts followers.",
    },
    {
      icon: "⚡",
      title: "Keep it Punchy",
      text: "One to two lines of powerful Hindi phrasing create maximum impact on profile visitors.",
    },
  ],
  faqs: [
    {
      question: "How do I choose the best Hindi quote for my Instagram bio?",
      answer:
        "Select a quote that resonates with your true personality — motivational for ambitious profiles, attitude for bold personas, or philosophical for reflective feeds.",
    },
    {
      question: "Are Hindi quotes good for Instagram reach?",
      answer:
        "Yes, Hindi quotes and shayaris resonate deeply with Indian and South Asian audiences, frequently driving higher profile engagement and follower growth.",
    },
    {
      question: "How do I copy and paste Hindi quotes into Instagram?",
      answer:
        "Tap the Copy button next to any quote on this page, open your Instagram profile, tap 'Edit Profile', paste into the bio field, and tap Save.",
    },
  ],
  relatedPages: CATEGORIES.map((cat) => ({
    href: cat.href,
    title: cat.label,
    emoji: "✨",
  })),
  seoIntro: {
    title: "Why Use Hindi Quotes in Your Instagram Bio?",
    paragraphs: [
      "A Hindi quote connects instantly with emotion, philosophy, and cultural pride. It elevates a standard profile into an inspiring space that stands out.",
      "Browse over 250+ curated quotes in Hindi with full English translations across Attitude, Success, Life, Motivation, and Love. Copy directly with one tap.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageMetadata.title,
  description: pageMetadata.description,
  url: pageMetadata.canonical,
  inLanguage: "hi",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Quotes in Hindi for Instagram Bio",
    numberOfItems: QUOTES.length,
    itemListElement: QUOTES.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.hindi,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
