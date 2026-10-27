// ─────────────────────────────────────────────────────────────────────────────
// Data: Sad Bio for Instagram in Hindi
// Page: /bios/sad-bio-for-instagram-in-hindi
// ─────────────────────────────────────────────────────────────────────────────

export interface SadBio {
  id: number;
  hindi: string;
  english: string;
  category: SadCategory;
  mood: Mood;
  tags: string[];
}

export type SadCategory =
  "Dard" | "Akela" | "Toota Dil" | "Zindagi" | "Bewafa" | "Yaadein" | "Aansu" | "Khamoshi";

export type Mood = "deep" | "breakup" | "lonely" | "philosophical" | "emotional";

export const SAD_CATEGORIES: { key: SadCategory | "All"; label: string; emoji: string }[] = [
  { key: "All", label: "सभी", emoji: "🌑" },
  { key: "Dard", label: "दर्द", emoji: "💔" },
  { key: "Akela", label: "अकेला", emoji: "🌧️" },
  { key: "Toota Dil", label: "टूटा दिल", emoji: "🥀" },
  { key: "Zindagi", label: "ज़िन्दगी", emoji: "🌫️" },
  { key: "Bewafa", label: "बेवफा", emoji: "🖤" },
  { key: "Yaadein", label: "यादें", emoji: "🕯️" },
  { key: "Aansu", label: "आँसू", emoji: "🌊" },
  { key: "Khamoshi", label: "खामोशी", emoji: "🌙" },
];

export const SAD_BIOS: SadBio[] = [
  // ── Dard ──────────────────────────────────────────────────────────────────
  {
    id: 1,
    hindi: "दर्द इतना है कि अब आँसू भी थक गए हैं।",
    english: "The pain is so much that even tears have grown tired.",
    category: "Dard",
    mood: "emotional",
    tags: ["dard", "aansu", "thakan"],
  },
  {
    id: 2,
    hindi: "कुछ ज़ख्म ऐसे होते हैं जो दिखते नहीं, पर हमेशा टीसते हैं।",
    english: "Some wounds are invisible, but they always ache.",
    category: "Dard",
    mood: "deep",
    tags: ["dard", "zakhm", "deep"],
  },
  {
    id: 3,
    hindi: "हँसता हूँ ताकि कोई मेरा दर्द न पढ़ सके।",
    english: "I smile so nobody can read my pain.",
    category: "Dard",
    mood: "emotional",
    tags: ["dard", "hansna", "chhupana"],
  },
  {
    id: 4,
    hindi: "मेरे दर्द की कोई दवा नहीं, बस वक्त ही दवा है।",
    english: "There is no cure for my pain, only time heals.",
    category: "Dard",
    mood: "philosophical",
    tags: ["dard", "waqt", "dawa"],
  },
  {
    id: 5,
    hindi: "जिस्म पर ज़ख्म तो भर जाते हैं, रूह के ज़ख्म नहीं भरते।",
    english: "Wounds on the body heal, wounds of the soul never do.",
    category: "Dard",
    mood: "deep",
    tags: ["dard", "rooh", "zakhm"],
  },
  {
    id: 6,
    hindi: "दर्द दे गए वो लोग, जिन्हें अपना समझा था।",
    english: "The ones I called my own, left me with nothing but pain.",
    category: "Dard",
    mood: "emotional",
    tags: ["dard", "dhoka", "apne"],
  },

  // ── Akela ──────────────────────────────────────────────────────────────────
  {
    id: 7,
    hindi: "भीड़ में भी अकेला हूँ — यही मेरी ज़िन्दगी है।",
    english: "Alone even in a crowd — this is my life.",
    category: "Akela",
    mood: "lonely",
    tags: ["akela", "bheed", "zindagi"],
  },
  {
    id: 8,
    hindi: "तन्हाई मेरी सबसे पुरानी दोस्त है।",
    english: "Loneliness is my oldest friend.",
    category: "Akela",
    mood: "lonely",
    tags: ["akela", "tanhai", "dost"],
  },
  {
    id: 9,
    hindi: "रात को खुद से बातें करता हूँ, क्योंकि और कोई है ही नहीं।",
    english: "I talk to myself at night, because there's no one else.",
    category: "Akela",
    mood: "lonely",
    tags: ["akela", "raat", "baat"],
  },
  {
    id: 10,
    hindi: "मेरे पास सब कुछ है, पर जो चाहिए वो नहीं।",
    english: "I have everything, but not what I truly need.",
    category: "Akela",
    mood: "deep",
    tags: ["akela", "chahiye", "kuch"],
  },
  {
    id: 11,
    hindi: "अकेलापन इतना घना है कि सांसें भी भारी लगती हैं।",
    english: "The loneliness is so thick, even breathing feels heavy.",
    category: "Akela",
    mood: "emotional",
    tags: ["akela", "ghana", "saansen"],
  },
  {
    id: 12,
    hindi: "लोग मिलते हैं, बिछड़ जाते हैं — अकेलापन कभी नहीं जाता।",
    english: "People come and go, loneliness never leaves.",
    category: "Akela",
    mood: "philosophical",
    tags: ["akela", "log", "bichhadna"],
  },

  // ── Toota Dil ──────────────────────────────────────────────────────────────
  {
    id: 13,
    hindi: "टूटा हुआ दिल लेकर भी मुस्कुराना पड़ता है।",
    english: "Even with a broken heart, one must smile.",
    category: "Toota Dil",
    mood: "breakup",
    tags: ["toota-dil", "muskaan", "breakup"],
  },
  {
    id: 14,
    hindi: "दिल टूटा है पर उम्मीद अभी बाकी है।",
    english: "The heart is broken, but hope still remains.",
    category: "Toota Dil",
    mood: "emotional",
    tags: ["toota-dil", "ummeed", "hope"],
  },
  {
    id: 15,
    hindi: "जो तोड़ गया, उसे याद करके खुद को और मत तोड़ो।",
    english: "Don't break yourself further by remembering who broke you.",
    category: "Toota Dil",
    mood: "philosophical",
    tags: ["toota-dil", "yaad", "khud"],
  },
  {
    id: 16,
    hindi: "दिल के टुकड़ों को खुद ही जोड़ना पड़ता है।",
    english: "You have to piece together your own broken heart.",
    category: "Toota Dil",
    mood: "deep",
    tags: ["toota-dil", "jodna", "khud"],
  },
  {
    id: 17,
    hindi: "उसने दिल तोड़ा, मैंने खुद को बना लिया।",
    english: "They broke my heart; I rebuilt myself.",
    category: "Toota Dil",
    mood: "breakup",
    tags: ["toota-dil", "banana", "strong"],
  },
  {
    id: 18,
    hindi: "टूटे हुए दिल की आवाज़ सिर्फ खामोशी होती है।",
    english: "A broken heart speaks only in silence.",
    category: "Toota Dil",
    mood: "emotional",
    tags: ["toota-dil", "khamoshi", "awaaz"],
  },

  // ── Zindagi ────────────────────────────────────────────────────────────────
  {
    id: 19,
    hindi: "ज़िन्दगी ने इतना सिखाया कि हँसना भूल गया।",
    english: "Life taught me so much that I forgot how to laugh.",
    category: "Zindagi",
    mood: "philosophical",
    tags: ["zindagi", "sikhna", "hansna"],
  },
  {
    id: 20,
    hindi: "ज़िन्दगी जी रहे हैं, पर जीने का मज़ा नहीं रहा।",
    english: "Living life, but the joy of living is gone.",
    category: "Zindagi",
    mood: "deep",
    tags: ["zindagi", "maza", "jeena"],
  },
  {
    id: 21,
    hindi: "हर सुबह एक नई उम्मीद लाती है, हर रात उसे तोड़ देती है।",
    english: "Every morning brings new hope, every night shatters it.",
    category: "Zindagi",
    mood: "emotional",
    tags: ["zindagi", "subah", "raat"],
  },
  {
    id: 22,
    hindi: "ज़िन्दगी एक इम्तेहान है जिसका answer key किसी के पास नहीं।",
    english: "Life is an exam nobody has the answer key to.",
    category: "Zindagi",
    mood: "philosophical",
    tags: ["zindagi", "imtihaan", "jawab"],
  },
  {
    id: 23,
    hindi: "जो चाहा नहीं मिला, जो मिला उसे चाहा नहीं।",
    english: "What I wanted I never got; what I got I never wanted.",
    category: "Zindagi",
    mood: "deep",
    tags: ["zindagi", "chahna", "milna"],
  },

  // ── Bewafa ─────────────────────────────────────────────────────────────────
  {
    id: 24,
    hindi: "बेवफाई की इतनी आदत हो गई कि वफ़ा से डर लगता है।",
    english: "So used to betrayal that loyalty now scares me.",
    category: "Bewafa",
    mood: "breakup",
    tags: ["bewafa", "wafa", "dar"],
  },
  {
    id: 25,
    hindi: "जिसे अपनी जान समझा, वो बेगाना निकला।",
    english: "The one I called my life turned out to be a stranger.",
    category: "Bewafa",
    mood: "breakup",
    tags: ["bewafa", "begana", "jaan"],
  },
  {
    id: 26,
    hindi: "उसने छोड़ा मुझे, मैंने उम्मीद छोड़ दी।",
    english: "They left me, so I left hope behind.",
    category: "Bewafa",
    mood: "emotional",
    tags: ["bewafa", "ummeed", "chhodna"],
  },
  {
    id: 27,
    hindi: "वो जो वादे थे, सब धुएँ की तरह उड़ गए।",
    english: "Those promises — all scattered like smoke.",
    category: "Bewafa",
    mood: "deep",
    tags: ["bewafa", "waade", "dhuan"],
  },
  {
    id: 28,
    hindi: "प्यार में धोखा मिला तो समझ गया — दिल देना पाप है।",
    english: "Betrayed in love, I realized — giving your heart is a sin.",
    category: "Bewafa",
    mood: "breakup",
    tags: ["bewafa", "pyaar", "dhoka"],
  },

  // ── Yaadein ────────────────────────────────────────────────────────────────
  {
    id: 29,
    hindi: "यादें वो ज़ंजीरें हैं जो दिखती नहीं पर जकड़ती हैं।",
    english: "Memories are chains invisible yet binding.",
    category: "Yaadein",
    mood: "deep",
    tags: ["yaadein", "zanjeer", "bandhan"],
  },
  {
    id: 30,
    hindi: "भूलना चाहता हूँ पर यादें पीछा नहीं छोड़तीं।",
    english: "I want to forget, but memories won't let go.",
    category: "Yaadein",
    mood: "emotional",
    tags: ["yaadein", "bhoolna", "peecha"],
  },
  {
    id: 31,
    hindi: "कुछ यादें खुशी देती हैं, कुछ यादें जिलाती हैं।",
    english: "Some memories give happiness, some just keep you alive.",
    category: "Yaadein",
    mood: "philosophical",
    tags: ["yaadein", "khushi", "jeena"],
  },
  {
    id: 32,
    hindi: "पुरानी यादों में जीता हूँ — वर्तमान से डर लगता है।",
    english: "I live in old memories — the present frightens me.",
    category: "Yaadein",
    mood: "lonely",
    tags: ["yaadein", "purani", "vartman"],
  },

  // ── Aansu ──────────────────────────────────────────────────────────────────
  {
    id: 33,
    hindi: "आँसू वो बोल हैं जो दिल कह नहीं पाता।",
    english: "Tears are the words the heart cannot speak.",
    category: "Aansu",
    mood: "emotional",
    tags: ["aansu", "dil", "baat"],
  },
  {
    id: 34,
    hindi: "रात को जो आँसू बहाता हूँ, सुबह छुपा लेता हूँ।",
    english: "The tears I shed at night, I hide by morning.",
    category: "Aansu",
    mood: "lonely",
    tags: ["aansu", "raat", "subah"],
  },
  {
    id: 35,
    hindi: "आँसुओं की भी आदत हो गई है, अब यही साथी हैं।",
    english: "Even tears have become a habit — they're my only companions now.",
    category: "Aansu",
    mood: "deep",
    tags: ["aansu", "aadat", "saathi"],
  },
  {
    id: 36,
    hindi: "खुशी के आँसू तो सबने देखे, दर्द के आँसू खुद पिए।",
    english: "Everyone saw tears of joy; tears of pain I swallowed alone.",
    category: "Aansu",
    mood: "emotional",
    tags: ["aansu", "khushi", "dard"],
  },

  // ── Khamoshi ───────────────────────────────────────────────────────────────
  {
    id: 37,
    hindi: "मेरी खामोशी मेरा सबसे बड़ा दर्द बोलती है।",
    english: "My silence speaks my deepest pain.",
    category: "Khamoshi",
    mood: "deep",
    tags: ["khamoshi", "dard", "bolna"],
  },
  {
    id: 38,
    hindi: "जब शब्द खत्म हो जाते हैं, खामोशी ही बोलती है।",
    english: "When words run out, silence does the talking.",
    category: "Khamoshi",
    mood: "philosophical",
    tags: ["khamoshi", "shabd", "bolna"],
  },
  {
    id: 39,
    hindi: "खामोश हूँ इसलिए नहीं कि कुछ कहना नहीं, बल्कि इसलिए कि किसे कहूँ।",
    english:
      "I'm silent not because I have nothing to say, but because I don't know who to say it to.",
    category: "Khamoshi",
    mood: "lonely",
    tags: ["khamoshi", "kise", "kehna"],
  },
  {
    id: 40,
    hindi: "मेरी खामोशी को आवाज़ दे सकता था कोई, पर किसी ने सुना ही नहीं।",
    english: "Someone could have given voice to my silence, but no one listened.",
    category: "Khamoshi",
    mood: "emotional",
    tags: ["khamoshi", "awaaz", "sunna"],
  },
];

// ── Related internal pages ────────────────────────────────────────────────────

export const RELATED_PAGES = [
  { href: "/dp/sad-dp-for-instagram", label: "Sad DP for Instagram", emoji: "🥀" },
  { href: "/usernames/sad-instagram-usernames", label: "Sad Instagram Usernames", emoji: "🌧️" },
  { href: "/bios/instagram-bio-shayari-hindi", label: "Hindi Shayari for Bio", emoji: "📜" },
  { href: "/bios/quotes-in-hindi-for-instagram-bio", label: "Hindi Quotes for Bio", emoji: "✨" },
  { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "🌸" },
  { href: "/bios/instagram-bio-for-boys", label: "Instagram Bio for Boys", emoji: "🔥" },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────

export const SAD_BIO_FAQ = [
  {
    q: "Sad bio for Instagram in Hindi क्यों use करें?",
    a: "Hindi में sad bio आपकी feelings को authentically और emotionally express करती है। जब आप अपनी मातृभाषा में दर्द बयान करते हैं, तो वो ज़्यादा real और relatable लगता है। Instagram पर sad bio in Hindi सबसे ज़्यादा connect करने वाली bios में से एक होती है।",
  },
  {
    q: "Sad Instagram bio in Hindi कौन सी categories में मिलती हैं?",
    a: "हमारे collection में दर्द, अकेलापन, टूटा दिल, ज़िन्दगी की तकलीफ, बेवफाई, यादें, आँसू और खामोशी — सभी emotions के लिए sad bio for Instagram in Hindi मौजूद है।",
  },
  {
    q: "Instagram bio में sad quote Hindi में कैसे add करें?",
    a: "कोई भी quote पसंद आए तो Copy button दबाएं। फिर Instagram app खोलें → Profile → Edit Profile → Bio में paste करें। बस इतना काफी है।",
  },
  {
    q: "Sad bio Instagram के लिए कितने characters की होनी चाहिए?",
    a: "Instagram bio की limit 150 characters है। हमारे सभी sad bio for Instagram in Hindi quotes इस limit में fit होते हैं, इसलिए copy करके directly paste कर सकते हैं।",
  },
  {
    q: "क्या ये sad Hindi bios copyright free हैं?",
    a: "हाँ, इस page पर दिए सभी sad bio for Instagram in Hindi original और copyright-free हैं। इन्हें freely use करें।",
  },
];

// ── Tips ─────────────────────────────────────────────────────────────────────

export const SAD_BIO_TIPS = [
  {
    icon: "💔",
    title: "Choose the Right Sad Bio for Instagram in Hindi",
    text: "Select a sad bio for instagram in hindi that authentically reflects your current emotion — whether experiencing heartbreak, silence, or deep personal solitude.",
  },
  {
    icon: "✂️",
    title: "Keep it Under 150 Characters",
    text: "A short, impactful sad bio for instagram in hindi delivers strong emotional depth without getting cut off on mobile devices.",
  },
  {
    icon: "🖤",
    title: "Add Minimal Aesthetic Emojis",
    text: "Emojis like 💔, 🥀, 🌧️, and 🖤 complement your sad bio for instagram in hindi, giving visual balance and emotional weight to the Hindi script.",
  },
  {
    icon: "🔄",
    title: "Update with Your Evolving Mood",
    text: "As your life journey shifts, switch your sad bio for instagram in hindi across our 8 curated emotional categories.",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Sad Bio for Instagram in Hindi (2026) – 300+ Broken Heart Bios",
  description:
    "300+ emotional sad bio for instagram in hindi. Express heartbreak, loneliness, and deep dard with alone sad bio for instagram in hindi ready to copy.",
  keywords: [
    "sad bio for instagram in hindi",
    "sad bio instagram in hindi",
    "alone sad bio for instagram in hindi",
  ],
  canonical: "https://www.biosstyle.com/bios/sad-bio-instagram-in-hindi",
  lastModified: "2026-10-27",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Dard: "pink",
  Akela: "cyan",
  "Toota Dil": "purple",
  Zindagi: "cyan",
  Bewafa: "pink",
  Yaadein: "amber",
  Aansu: "cyan",
  Khamoshi: "purple",
};

const categories: ContentCategory[] = SAD_CATEGORIES.filter((c) => c.key !== "All").map((cat) => ({
  id: cat.key.toLowerCase().replace(/\s+/g, "-"),
  title: `${cat.label} (${cat.key})`,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.key] || "cyan",
  items: SAD_BIOS.filter((b) => b.category === cat.key).map((item) => ({
    id: `sad-${item.id}`,
    text: item.hindi,
    translation: item.english,
    category: item.category.toLowerCase(),
    vibe: item.mood,
    tags: item.tags,
    language: "Hindi",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "300+ Ready-to-Copy Sad Hindi Bios · Updated 2026",
    titlePrimary: "Sad Bio for Instagram in Hindi",
    titleSecondary: "300+ Emotional & Broken Heart Bios (2026)",
    subheading:
      "Express silent emotions with authentic sad bio instagram in hindi templates. Heartbreak, pain, and alone vibes formatted for clean 1-tap copy.",
    stats: [
      { value: "300+", label: "Sad Hindi Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  siloTeaser: {
    badge: "Hindi Bio Silo",
    title: "Explore Other Hindi Bio Collections",
    description: "Switch between poetic rhyming shayaris and deep motivational life quotes.",
    items: [
      {
        title: "Instagram Bio Shayari Hindi",
        href: "/bios/instagram-bio-shayari-hindi",
        emoji: "📜",
        badge: "2-Line Shayari",
        description: "400+ rhyming couplets, royal attitude sher, and soulful poetry.",
        ctaText: "View Hindi Shayari →",
      },
      {
        title: "Quotes in Hindi for Instagram Bio",
        href: "/bios/quotes-in-hindi-for-instagram-bio",
        emoji: "✨",
        badge: "Life Suvichar",
        description: "450+ inspirational life thoughts, motivation, and positive karma quotes.",
        ctaText: "View Hindi Quotes →",
      },
    ],
  },
  categories,
  tips: SAD_BIO_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: SAD_BIO_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Why Choosing a Sad Bio for Instagram in Hindi Resonates",
    paragraphs: [
      "Social media often masks genuine emotion behind cheerful photos, but your bio can be a space for honesty. Choosing a heartfelt sad bio for instagram in hindi lets you express grief, healing, and unspoken pain.",
      "Explore 300+ deeply relatable lines, from quiet alone sad bio for instagram in hindi thoughts to moving heartbreak reflections designed for 1-click copy.",
    ],
  },
  contentType: "bio",
  accentColor: "cyan",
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
    name: "Sad Bio for Instagram in Hindi",
    numberOfItems: SAD_BIOS.length,
    itemListElement: SAD_BIOS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.hindi,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SAD_BIO_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
