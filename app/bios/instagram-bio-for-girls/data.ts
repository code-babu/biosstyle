// data/bio-for-girls.ts
// Instagram Bio For Girls — Page Content & SEO Data

export const PAGE_META = {
  title: "Instagram Bio for Girls 2025 – 450+ Stylish & Attitude Bios",
  description:
    "Copy the best Instagram bio for girls – stylish, attitude, aesthetic, cute & VIP bios in English & Hindi. 450+ trending options, no login needed.",
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls",
  keywords:
    "instagram bio for girls, cool instagram bio for girls, instagram bio for girls stylish, bio for instagram for girls attitude, best bio for instagram for girls, aesthetic bio for instagram for girl, instagram vip bio for girls",
};

export const SCHEMA_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Instagram Bio For Girls 2025 – 450+ Stylish & Attitude Bios",
  description:
    "Copy the best Instagram bio for girls – stylish, attitude, aesthetic, cute & VIP bios in English & Hindi.",
  url: "https://www.biosstyle.com/bios/instagram-bio-for-girls",
  inLanguage: "en-IN",
  dateModified: "2025-05-25",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.biosstyle.com" },
      { "@type": "ListItem", position: 2, name: "Bios", item: "https://www.biosstyle.com/bios" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Instagram Bio for Girls",
        item: "https://www.biosstyle.com/bios/instagram-bio-for-girls",
      },
    ],
  },
};

// ─── Category Filter Tabs ────────────────────────────────────────────────────

export type BioCategory =
  "all" | "attitude" | "aesthetic" | "cute" | "vip" | "hindi" | "simple" | "stylish" | "2-line";

export const BIO_CATEGORIES: { id: BioCategory; label: string; emoji: string }[] = [
  { id: "all", label: "All Bios", emoji: "✨" },
  { id: "attitude", label: "Attitude", emoji: "🔥" },
  { id: "aesthetic", label: "Aesthetic", emoji: "🌸" },
  { id: "cute", label: "Cute", emoji: "🦋" },
  { id: "vip", label: "VIP", emoji: "👑" },
  { id: "hindi", label: "Hindi", emoji: "🌙" },
  { id: "simple", label: "Simple", emoji: "🤍" },
  { id: "stylish", label: "Stylish", emoji: "💅" },
  { id: "2-line", label: "2 Line", emoji: "✍️" },
];

// ─── Bio Entries ─────────────────────────────────────────────────────────────

export interface BioEntry {
  id: number;
  text: string;
  category: BioCategory;
  tags: string[];
  keyword: string;
}

export const BIO_FOR_GIRLS: BioEntry[] = [
  // ── ATTITUDE ──
  {
    id: 1,
    text: "🔥 I am not rude — I just speak facts\n💄 Lipstick & attitude — always on point\n🖤 Born savage · refined by life",
    category: "attitude",
    tags: ["attitude", "savage", "bold"],
    keyword: "attitude bio for instagram for girl",
  },
  {
    id: 2,
    text: "👑 Queen who doesn't need a king\n🐺 Loyal to few, unbothered by rest\n🔥 Zero tolerance for fake energy",
    category: "attitude",
    tags: ["attitude", "queen", "savage"],
    keyword: "swag attitude bio for instagram for girl",
  },
  {
    id: 3,
    text: "💎 Classy is my forever vibe\n🖤 Too real for fake people\n🌪️ Hurricane disguised as a human",
    category: "attitude",
    tags: ["attitude", "classy", "real"],
    keyword: "bio for instagram for girls attitude",
  },
  {
    id: 4,
    text: "🐍 Silent but dangerous\n💅 Unbothered · Moisturised · Thriving\n🔥 My silence is my power",
    category: "attitude",
    tags: ["attitude", "silent", "power"],
    keyword: "dangerous bio for instagram for girl",
  },
  {
    id: 5,
    text: "🖤 Born to rule · raised to slay\n💄 Not for everyone — and that's okay\n🌪️ Don't mistake my kindness for weakness",
    category: "attitude",
    tags: ["attitude", "slay", "rule"],
    keyword: "girl attitude bio for instagram",
  },
  {
    id: 6,
    text: "🔥 She wore her scars like armor\n👑 Too glam to give a damn\n💋 Softness is not weakness — watch me",
    category: "attitude",
    tags: ["attitude", "glam", "strong"],
    keyword: "attitude instagram bio for girls",
  },
  {
    id: 7,
    text: "🐺 Dangerous mind · golden heart\n⚡ I don't compete — I dominate\n🖤 Your loss, not mine",
    category: "attitude",
    tags: ["attitude", "dominant", "confident"],
    keyword: "instagram attitude bio for girls",
  },
  {
    id: 8,
    text: "💅 My vibe is too expensive for your budget\n🔥 Not everyone deserves access\n👑 Select circle · premium life",
    category: "attitude",
    tags: ["attitude", "vibe", "premium"],
    keyword: "sassy bio for instagram for girl",
  },

  // ── AESTHETIC ──
  {
    id: 9,
    text: "🌸 Sun-kissed soul · Pinterest hearted\n☁️ Main character energy · always\n✨ Soft life is the only life",
    category: "aesthetic",
    tags: ["aesthetic", "soft", "main character"],
    keyword: "aesthetic bio for instagram for girl",
  },
  {
    id: 10,
    text: "🌙 Moonchild with a golden mind\n🌿 Plant mom · poetry lover · tea drinker\n✨ Growing slowly & glowing daily",
    category: "aesthetic",
    tags: ["aesthetic", "moonchild", "growth"],
    keyword: "aesthetic instagram bio for girls",
  },
  {
    id: 11,
    text: "🦋 Lost in galaxies · found in art\n☁️ Vanilla lattes & midnight playlists\n🌸 Somewhere between a dream & reality",
    category: "aesthetic",
    tags: ["aesthetic", "dreamy", "art"],
    keyword: "instagram bio for girls aesthetic",
  },
  {
    id: 12,
    text: "🌿 Romanticising every ordinary moment\n📚 Books · sunsets · overthinking\n🌙 444 · soft but unbreakable",
    category: "aesthetic",
    tags: ["aesthetic", "romanticise", "soft"],
    keyword: "trendy instagram bio for girls",
  },
  {
    id: 13,
    text: "✨ Chasing light, not people\n🌸 Wildflower in a world of roses\n🎧 Healing through music & silence",
    category: "aesthetic",
    tags: ["aesthetic", "wildflower", "healing"],
    keyword: "instagram bio for girls aesthetic",
  },

  // ── CUTE ──
  {
    id: 14,
    text: "🍒 Cherry chapstick & warm hugs\n🌷 Made of sunshine & bad decisions\n🐣 Cute but could wreck you 😇",
    category: "cute",
    tags: ["cute", "fun", "sweet"],
    keyword: "cute bio for instagram for girl",
  },
  {
    id: 15,
    text: "🧁 Sugar, spice & a little extra nice\n🎀 Baby in the streets · baby boss at work\n🌈 Spreading joy like confetti ✨",
    category: "cute",
    tags: ["cute", "sweet", "joy"],
    keyword: "cute bio for instagram for girl",
  },
  {
    id: 16,
    text: "🌸 Soft girl era — officially activated\n🧸 Teddy bears & big dreams\n🍓 Sweet as strawberry, stubborn as anything",
    category: "cute",
    tags: ["cute", "soft girl", "sweet"],
    keyword: "instagram bio for girls simple",
  },
  {
    id: 17,
    text: "🐱 Feline energy · cat eye liner always sharp\n🌷 Cute until provoked — then chaos 🔥\n💕 Lover of dogs, naps & good vibes",
    category: "cute",
    tags: ["cute", "fun", "animal lover"],
    keyword: "funny instagram bio for girls",
  },

  // ── VIP ──
  {
    id: 18,
    text: "👑 VIP account — entry by vibe only\n💎 Self-made · self-paid · self-slayed\n🌟 Royalty needs no crown",
    category: "vip",
    tags: ["vip", "luxury", "royal"],
    keyword: "instagram vip bio for girls",
  },
  {
    id: 19,
    text: "💎 Premium mind · luxury goals\n👑 Born a queen · no coronation needed\n✨ Level up — always, forever",
    category: "vip",
    tags: ["vip", "premium", "queen"],
    keyword: "instagram vip bio for girls",
  },
  {
    id: 20,
    text: "🏆 Not competing — I'm the standard\n💅 Exclusive energy only\n👑 Rare breed · private playlist",
    category: "vip",
    tags: ["vip", "exclusive", "rare"],
    keyword: "best instagram bio for girl",
  },
  {
    id: 21,
    text: "💎 Diamonds don't apologise for shining\n👸 Daughter of the universe · heir to everything\n🌟 Chosen. Lit. Unbothered.",
    category: "vip",
    tags: ["vip", "diamond", "chosen"],
    keyword: "best bio for instagram for girls",
  },

  // ── HINDI ──
  {
    id: 22,
    text: "🌙 दिल से दिल्ली · चाय + किताबें\n🌸 ज़िन्दगी मेरी मर्ज़ी · rules मेरी\n✨ नज़र उठाकर चलती हूँ — हमेशा",
    category: "hindi",
    tags: ["hindi", "desi", "shayari"],
    keyword: "instagram bio in hindi for girl",
  },
  {
    id: 23,
    text: "🔥 अकड़ नहीं, आत्मविश्वास है मेरा\n👑 राजकुमारी — किसी की मोहताज नहीं\n💄 Style मेरा, rules मेरे",
    category: "hindi",
    tags: ["hindi", "attitude", "confidence"],
    keyword: "attitude bio for instagram in hindi for girl",
  },
  {
    id: 24,
    text: "🌸 नाज़ुक हूँ — कमज़ोर नहीं\n🌙 चाँद की तरह चमकती हूँ अकेले भी\n✨ मेरी दुनिया — मेरी शर्तें",
    category: "hindi",
    tags: ["hindi", "poetic", "strong"],
    keyword: "instagram bio shayari hindi",
  },
  {
    id: 25,
    text: "💕 इश्क़ में नहीं — खुद से मोहब्बत में हूँ\n🎀 अपनी धुन में मस्त · अपनी राह पर\n🌟 सब कुछ बनना है — बस real रहकर",
    category: "hindi",
    tags: ["hindi", "self-love", "real"],
    keyword: "instagram bio for girls in hindi",
  },

  // ── SIMPLE ──
  {
    id: 26,
    text: "🌿 Just a girl building her dreams\n☕ Coffee lover · occasional overthinker\n🤍 Work in progress — and that's beautiful",
    category: "simple",
    tags: ["simple", "relatable", "honest"],
    keyword: "simple instagram bio for girls",
  },
  {
    id: 27,
    text: "📚 Reading · Writing · Daydreaming\n🌷 Simple joys · quiet life\n🤍 Grateful, growing, glowing",
    category: "simple",
    tags: ["simple", "quiet", "growth"],
    keyword: "instagram bio for girls simple",
  },
  {
    id: 28,
    text: "🌻 Dog mom · nature lover · good vibes\n☕ Early mornings & golden hours\n🤍 Just here being happily myself",
    category: "simple",
    tags: ["simple", "nature", "happy"],
    keyword: "simple bio for instagram for girl",
  },
  {
    id: 29,
    text: "🌸 Kind heart · fierce mind\n📷 Capturing moments · collecting memories\n🤍 Student of life · forever curious",
    category: "simple",
    tags: ["simple", "kind", "curious"],
    keyword: "one line bio for instagram for girl",
  },
  {
    id: 30,
    text: "🕊️ Peace lover · bookworm · chai addict\n🌿 Living slow on purpose\n🤍 Less noise · more soul",
    category: "simple",
    tags: ["simple", "peace", "minimalist"],
    keyword: "short bio for instagram for girl",
  },

  // ── STYLISH ──
  {
    id: 31,
    text: "💫 ᴜɴᴅᴇʀᴇꜱᴛɪᴍᴀᴛᴇᴅ — ᴀʟᴡᴀʏꜱ\n🖤 ɢʟᴏᴡɪɴɢ ɪɴ ꜱɪʟᴇɴᴄᴇ\n✨ ᴍᴀɪɴ ᴄʜᴀʀᴀᴄᴛᴇʀ. ɴᴏ ᴀᴜᴅɪᴛɪᴏɴ ɴᴇᴇᴅᴇᴅ.",
    category: "stylish",
    tags: ["stylish", "fonts", "aesthetic"],
    keyword: "instagram bio for girl in stylish font",
  },
  {
    id: 32,
    text: "🌸 𝓈𝑜𝒻𝓉 𝑔𝒾𝓇𝓁 𝑒𝓇𝒶 ✨\n💕 𝓁𝒾𝓋𝒾𝓃𝑔 𝓂𝓎 𝒷𝑒𝓈𝓉 𝒻𝒶𝒾𝓇𝓎𝓉𝒶𝓁𝑒\n🦋 𝒷𝑜𝓇𝓃 𝓉𝑜 𝓈𝒽𝒾𝓃𝑒, 𝓃𝑜𝓉 𝓈𝒽𝒶𝒹𝑒",
    category: "stylish",
    tags: ["stylish", "cursive", "soft"],
    keyword: "bio for instagram for girl in stylish font",
  },
  {
    id: 33,
    text: "👑 🅶🅻🅾🆆🅸🅽🅶 🅸🅽 🆂🅸🅻🅴🅽🅲🅴\n💎 𝗦𝗘𝗟𝗙-𝗠𝗔𝗗𝗘 · 𝗦𝗘𝗟𝗙-𝗣𝗔𝗜𝗗\n🔥 𝗟𝗘𝗩𝗘𝗟 𝗨𝗣 𝗡𝗘𝗩𝗘𝗥 𝗦𝗧𝗢𝗣𝗦",
    category: "stylish",
    tags: ["stylish", "bold", "vip"],
    keyword: "instagram bio for girls stylish font",
  },
  {
    id: 34,
    text: "✦ ᴛʜᴇ ᴍᴏᴏɴ ɪꜱ ᴍʏ ᴡɪᴛɴᴇꜱꜱ ✦\n🌙 ᴅʀᴇᴀᴍɪɴɢ ɪɴ ꜱᴛᴀʀʟɪɢʜᴛ\n💫 ꜱʜᴇ ɪꜱ ʙᴏᴛʜ ɢᴇɴᴛʟᴇ ᴀɴᴅ ꜱᴛᴏʀᴍ",
    category: "stylish",
    tags: ["stylish", "moon", "dreamy"],
    keyword: "instagram bio for girls stylish",
  },

  // ── 2-LINE ──
  {
    id: 35,
    text: "🌸 Soft heart · sharp mind\n✨ Still glowing — still growing",
    category: "2-line",
    tags: ["2-line", "short", "aesthetic"],
    keyword: "2 line bio for instagram for girl",
  },
  {
    id: 36,
    text: "🔥 Too wild to be tamed\n👑 Too real to be replaced",
    category: "2-line",
    tags: ["2-line", "attitude", "savage"],
    keyword: "2 line bio for instagram for girl attitude",
  },
  {
    id: 37,
    text: "💕 She who dares, wins\n🌙 She who dreams, glows",
    category: "2-line",
    tags: ["2-line", "inspirational", "feminine"],
    keyword: "inspirational bio for instagram for girl",
  },
  {
    id: 38,
    text: "🌷 Born in April · built in chaos\n🌟 Chaos and sunshine in equal parts",
    category: "2-line",
    tags: ["2-line", "birthday", "fun"],
    keyword: "birthday bio for instagram for girl",
  },
  {
    id: 39,
    text: "🦋 Not fragile like a flower\n🌪️ Fragile like a bomb — handle with care",
    category: "2-line",
    tags: ["2-line", "attitude", "strong"],
    keyword: "2 line bio for instagram for girl stylish",
  },
  {
    id: 40,
    text: "✨ Living for sunsets & second chances\n🌸 Finding magic in the mundane",
    category: "2-line",
    tags: ["2-line", "aesthetic", "hopeful"],
    keyword: "instagram bio ideas for girls",
  },
  {
    id: 41,
    text: "💄 Classy. Sassy. A little bad-assy.\n🖤 Not your average girl — never was",
    category: "2-line",
    tags: ["2-line", "sassy", "classy"],
    keyword: "classy bio for instagram for girl",
  },
  {
    id: 42,
    text: "🍃 Rooted in faith · reaching for stars\n🌙 Gentle chaos with a golden heart",
    category: "2-line",
    tags: ["2-line", "faith", "soft"],
    keyword: "motivational bio for instagram for girl",
  },
];

// ─── Tips Section ─────────────────────────────────────────────────────────────

export const BIO_TIPS = [
  {
    emoji: "✍️",
    title: "Keep it under 150 characters",
    desc: "Instagram bio has a 150-character limit. Short, punchy lines beat long paragraphs every time.",
  },
  {
    emoji: "💡",
    title: "Use line breaks strategically",
    desc: "Three short lines read better than one long sentence. Use · or | to separate thoughts on the same line.",
  },
  {
    emoji: "🎯",
    title: "Pick a mood and stick to it",
    desc: "Attitude, aesthetic, cute or VIP — mix too many moods and the bio feels scattered. Own one vibe.",
  },
  {
    emoji: "✨",
    title: "Add 2–3 relevant emojis",
    desc: "Emojis break text and draw the eye but more than 4–5 looks cluttered. Place them at line starts.",
  },
  {
    emoji: "🔗",
    title: "End with a CTA or link",
    desc: 'A link in bio drives traffic. Pair it with a short call-to-action like "DMs open 💌" or "✨ New post ↓".',
  },
];

// ─── FAQ Data ─────────────────────────────────────────────────────────────────

export const BIO_GIRLS_FAQS = [
  {
    q: "What is the best Instagram bio for girls in 2025?",
    a: "The best Instagram bio for girls in 2025 blends personality with a clear vibe — attitude, aesthetic, cute or VIP. Lines like \"Queen who doesn't need a king 👑 · loyal but savage · zero tolerance for fake\" consistently trend across categories. Browse our attitude and VIP sections for 2025's top-performing bios.",
  },
  {
    q: "How do I write a cool Instagram bio for girls?",
    a: "Pick one mood (aesthetic, attitude, cute), write 2–3 short punchy lines, add 2–3 emojis, and optionally use a stylish font. Our Bio Generator at the top of the page creates a personalised cool Instagram bio for girls in under 10 seconds.",
  },
  {
    q: "What are the best 2-line bios for Instagram for girls?",
    a: 'Two-line bios are the most-copied format in 2025 because they\'re scannable and punchy. Examples: "🔥 Too wild to be tamed / 👑 Too real to be replaced" or "🌸 Soft heart · sharp mind / ✨ Still glowing — still growing". Filter our collection by the 2-Line tab above.',
  },
  {
    q: "What is a simple Instagram bio for girls?",
    a: 'A simple bio is honest and relatable — no heavy fonts or slang. Try "🌿 Just a girl building her dreams ☕ Coffee lover · occasional overthinker 🤍 Work in progress — and that\'s beautiful". Simple bios often get the most engagement because they feel genuine.',
  },
  {
    q: "Are there Instagram bio ideas for girls in Hindi?",
    a: 'Yes! We have an entire Hindi section with attitude shayaris, poetic lines, and desi-flavoured bios. Try "🌙 दिल से दिल्ली · चाय + किताबें · ज़िन्दगी मेरी मर्ज़ी" — one of our most-copied lines. Filter by the Hindi tab above.',
  },
  {
    q: "Can I use stylish fonts in my Instagram bio for girls?",
    a: 'Absolutely. Instagram supports Unicode-based stylish fonts. Use our Font Generator tool to convert any text into 100+ copy-paste styles like cursive, bold, glitch, or small-caps. Just tap "Copy" and paste straight into your Instagram bio.',
  },
];

// ─── Related Categories ───────────────────────────────────────────────────────

export const RELATED_CATEGORIES = [
  { label: "Bio for Boys", href: "/bios/instagram-bio-for-boys", emoji: "👑" },
  { label: "Boys Attitude Bio", href: "/bios/instagram-bio-for-boys-attitude", emoji: "⚡" },
  { label: "Girls Attitude Bio", href: "/bios/instagram-bio-for-girls-attitude", emoji: "👸" },
  {
    label: "Swag Attitude Bio for Girls",
    href: "/bios/swag-attitude-bio-for-instagram-for-girl",
    emoji: "👑",
  },
  { label: "Instagram Stylish Bio", href: "/bios/instagram-stylish-bio", emoji: "💫" },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Bio for Girls 2026 – 450+ Stylish & Attitude Bios",
  description: PAGE_META.description,
  keywords: [
    "instagram bio for girls",
    "cool instagram bio for girls",
    "instagram bio for girls stylish",
    "bio for instagram for girls attitude",
    "best bio for instagram for girls",
    "aesthetic bio for instagram for girl",
    "instagram vip bio for girls",
  ],
  canonical: PAGE_META.canonical,
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  aesthetic: "purple",
  cute: "cyan",
  vip: "mixed",
  hindi: "pink",
  simple: "cyan",
  stylish: "purple",
  "2-line": "pink",
};

// Filter out 'all' from the source categories and map to ContentCategory
const categories: ContentCategory[] = BIO_CATEGORIES.filter((c) => c.id !== "all").map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  accent: categoryAccentMap[cat.id] || "pink",
  items: BIO_FOR_GIRLS.filter((b) => b.category === cat.id).map((b) => ({
    id: String(b.id),
    text: b.text,
    category: b.category,
    tags: b.tags,
    language: b.category === "hindi" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "450+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Instagram Bio",
    titleSecondary: "for Girls",
    subheading:
      "Find the best Instagram bio for girls — stylish, attitude, aesthetic, cute, VIP & Hindi options, all copy-paste ready for 2026.",
    stats: [
      { value: "450+", label: "Unique Bios" },
      { value: "9", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: BIO_TIPS.map((t) => ({
    icon: t.emoji,
    title: t.title,
    text: t.desc,
  })),
  faqs: BIO_GIRLS_FAQS.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_CATEGORIES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "Make Your Instagram Bio Stand Out",
    paragraphs: [
      "Your Instagram bio is your digital signature. It's the first thing visitors notice when they land on your profile.",
      "Browse our curated collection of 450+ Instagram bios for girls across attitude, aesthetic, cute, VIP, Hindi, and 2-line styles. Tap any bio to copy instantly.",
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
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Instagram Bio for Girls",
    numberOfItems: BIO_FOR_GIRLS.length,
    itemListElement: BIO_FOR_GIRLS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BIO_GIRLS_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
