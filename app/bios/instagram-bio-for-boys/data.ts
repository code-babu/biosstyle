export const heroContent = {
  badge: "300+ Bios · Updated 2026",
  heading: "Instagram Bio for Boys",
  subheading:
    "The most complete collection of stylish, attitude-packed, and impressive Instagram bios for boys — copy, paste, dominate.",
  stats: [
    { value: "300+", label: "Unique Bios" },
    { value: "15+", label: "Categories" },
    { value: "2026", label: "Fresh & Updated" },
  ],
};

export type BioCategory = {
  id: string;
  title: string; // used in H2/H3      — keyword-rich
  description: string; // 1-2 lines for intro text — keyword placement
  emoji: string;
  accent: "pink" | "purple" | "cyan" | "mixed";
  bios: BioEntry[];
};

export type BioEntry = {
  id: string;
  text: string;
  tags: string[];
  lang?: "en" | "hi" | "pa" | "mr" | "gu";
  emoji?: boolean;
};

export const attitudeBios: BioCategory = {
  id: "attitude",
  title: "Attitude Bio for Instagram Boys",
  description:
    "These attitude Instagram bios for boys say exactly what you are — no apologies, no filters. Pick one that matches your energy.",
  emoji: "🔥",
  accent: "pink",
  bios: [
    {
      id: "att-01",
      text: "I don't follow trends. I set them. 👑",
      tags: ["attitude", "cool", "short"],
    },
    {
      id: "att-02",
      text: "Born to express, not to impress. 🖤",
      tags: ["attitude", "savage"],
    },
    {
      id: "att-03",
      text: "My silence is my attitude. Deal with it.",
      tags: ["attitude", "savage"],
    },
    {
      id: "att-04",
      text: "I'm not anti-social. I'm selectively social. 😏",
      tags: ["attitude", "cool"],
    },
    {
      id: "att-05",
      text: "Lions don't lose sleep over the opinions of sheep. 🦁",
      tags: ["attitude", "motivational"],
    },
    {
      id: "att-06",
      text: "Too busy levelling up to look back. ⚡",
      tags: ["attitude", "motivational"],
    },
    {
      id: "att-07",
      text: "I hustle in silence. Let success make the noise. 💰",
      tags: ["attitude", "swag"],
    },
    {
      id: "att-08",
      text: "Underestimate me. That'll be fun. 😈",
      tags: ["attitude", "savage"],
    },
    {
      id: "att-09",
      text: "My vibe is too exclusive for everyone to understand. ✨",
      tags: ["attitude", "vip"],
    },
    {
      id: "att-10",
      text: "I know my worth. No discount. 💎",
      tags: ["attitude", "vip"],
    },
    {
      id: "att-11",
      text: "Rare breed. Limited edition. Not for everyone. 🔒",
      tags: ["attitude", "vip"],
    },
    {
      id: "att-12",
      text: "Walking like I own the place — because I do. 👟",
      tags: ["attitude", "swag"],
    },
  ],
};

export const stylishBios: BioCategory = {
  id: "stylish",
  title: "Instagram Bio for Boys Stylish Font",
  description:
    "Level up your profile with an instagram bio for boys stylish font that stands out in every font and every mood.",
  emoji: "✨",
  accent: "purple",
  bios: [
    {
      id: "sty-01",
      text: "𝓗𝓾𝓼𝓽𝓵𝓮 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮 💜",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-02",
      text: "ᴠɪᴘ ᴍɪɴᴅꜱᴇᴛ ᴏɴʟʏ 👑",
      tags: ["stylish", "font", "vip"],
    },
    {
      id: "sty-03",
      text: "𝕯𝖗𝖊𝖆𝖒𝖊𝖗 | 𝕯𝖔𝖊𝖗 | 𝕯𝖔𝖒𝖎𝖓𝖆𝖙𝖔𝖗 ⚡",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-04",
      text: "ꜱᴛᴀʀꜱ ᴄᴀɴ'ᴛ ꜱʜɪɴᴇ ᴡɪᴛʜᴏᴜᴛ ᴅᴀʀᴋɴᴇꜱꜱ 🌌",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-05",
      text: "𝐅𝐞𝐚𝐫 𝐧𝐨𝐭𝐡𝐢𝐧𝐠. 𝐂𝐫𝐞𝐚𝐭𝐞 𝐞𝐯𝐞𝐫𝐲𝐭𝐡𝐢𝐧𝐠. 🎯",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-06",
      text: "𝘊𝘩𝘢𝘴𝘪𝘯𝘨 𝘨𝘳𝘦𝘢𝘵𝘯𝘦𝘴𝘴 𝘸𝘩𝘪𝘭𝘦 𝘵𝘩𝘦𝘺 𝘴𝘭𝘦𝘦𝘱 💤",
      tags: ["stylish", "font", "motivational"],
    },
    {
      id: "sty-07",
      text: "𝓜𝓪𝓭𝓮 𝓯𝓻𝓸𝓶 𝓼𝓽𝓪𝓻𝓭𝓾𝓼𝓽 ✨",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-08",
      text: "ʙʀᴏᴋᴇɴ ᴄʀᴀʏᴏɴs ꜱᴛɪʟʟ ᴄᴏʟᴏᴜʀ 🎨",
      tags: ["stylish", "font", "broken"],
    },
    {
      id: "sty-09",
      text: "𝕷𝖎𝖛𝖎𝖓𝖌 𝖒𝖞 𝖘𝖙𝖔𝖗𝖞 𝖔𝖓 𝖒𝖞 𝖙𝖊𝖗𝖒𝖘 🖤",
      tags: ["stylish", "font"],
    },
    {
      id: "sty-10",
      text: "𝐁𝐨𝐫𝐧 𝐭𝐨 𝐬𝐭𝐚𝐧𝐝 𝐨𝐮𝐭 👁️",
      tags: ["stylish", "font", "short"],
    },
    {
      id: "sty-11",
      text: "Instagram VIP ✅ | Not for sale 💎 | Original since birth",
      tags: ["stylish", "vip"],
    },
    {
      id: "sty-12",
      text: "𝓡𝓮𝓪𝓵 𝓸𝓷𝓮𝓼 𝓭𝓸𝓷'𝓽 𝓷𝓮𝓮𝓭 𝓪𝓹𝓹𝓻𝓸𝓿𝓪𝓵. 🔥",
      tags: ["stylish", "font", "attitude"],
    },
  ],
};

export const twoLineBios: BioCategory = {
  id: "two-line",
  title: "2 Line Bio for Instagram for Boy",
  description:
    "Short on space, big on impact. These 2 line bio for instagram for boy options pack a powerful punch in just two lines.",
  emoji: "⚡",
  accent: "cyan",
  bios: [
    {
      id: "2l-01",
      text: "Chasing dreams, not people.\nFuture belongs to those who believe. 🌠",
      tags: ["2line", "motivational"],
    },
    {
      id: "2l-02",
      text: "Not perfect but original.\nJust a boy with big dreams. 🎯",
      tags: ["2line", "simple"],
    },
    {
      id: "2l-03",
      text: "Silent moves, loud results.\nWatch me. 👀",
      tags: ["2line", "attitude"],
    },
    {
      id: "2l-04",
      text: "Too real for fake people.\nToo rare for ordinary life. 💫",
      tags: ["2line", "attitude"],
    },
    {
      id: "2l-05",
      text: "Creating the life I used to dream about.\nOne day at a time. 🌅",
      tags: ["2line", "motivational"],
    },
    {
      id: "2l-06",
      text: "Single and not looking.\nBusy building an empire. 👑",
      tags: ["2line", "single", "attitude"],
    },
    {
      id: "2l-07",
      text: "Work hard, stay humble, glow different.\nBorn to win. 🏆",
      tags: ["2line", "motivational"],
    },
    {
      id: "2l-08",
      text: "They called it a phase.\nI called it a lifestyle. 🖤",
      tags: ["2line", "attitude", "swag"],
    },
    {
      id: "2l-09",
      text: "Self-made. Self-paid. Self-motivated.\nNo cap. 💪",
      tags: ["2line", "swag"],
    },
    {
      id: "2l-10",
      text: "Less talking, more doing.\nThe grind never stops. ⚙️",
      tags: ["2line", "motivational"],
    },
  ],
};

export const swagBios: BioCategory = {
  id: "swag",
  title: "Swag & Cool Bio for Instagram Boys",
  description:
    "Turn heads with a swag bio for Instagram that reflects your cool, no-filter personality.",
  emoji: "😎",
  accent: "mixed",
  bios: [
    {
      id: "swg-01",
      text: "Drip or drown. 💧 Zero regrets.",
      tags: ["swag", "cool"],
    },
    {
      id: "swg-02",
      text: "Ice in my veins, fire in my soul. 🧊🔥",
      tags: ["swag", "cool"],
    },
    {
      id: "swg-03",
      text: "Paid, made and unbothered. 💸",
      tags: ["swag"],
    },
    {
      id: "swg-04",
      text: "Fresh cut. Fresh fit. Fresh mindset. ✂️",
      tags: ["swag", "cool"],
    },
    {
      id: "swg-05",
      text: "On my worst day I still look good. 😤",
      tags: ["swag", "attitude"],
    },
    {
      id: "swg-06",
      text: "Living my story, not your expectation. 🎬",
      tags: ["swag", "cool"],
    },
    {
      id: "swg-07",
      text: "Savage by nature. Gentleman by choice. 🎩",
      tags: ["swag", "savage"],
    },
    {
      id: "swg-08",
      text: "Main character energy. Always. 🎯",
      tags: ["swag", "cool"],
    },
    {
      id: "swg-09",
      text: "Not a player, I just crush a lot. 😏",
      tags: ["swag", "love"],
    },
    {
      id: "swg-10",
      text: "Dangerous when bored. 😈",
      tags: ["swag", "attitude"],
    },
    {
      id: "swg-11",
      text: "Smells like hustle, looks like success. 💼",
      tags: ["swag", "motivational"],
    },
    {
      id: "swg-12",
      text: "Built different. Wired different. It shows. ⚡",
      tags: ["swag", "cool"],
    },
  ],
};

export const motivationalBios: BioCategory = {
  id: "motivational",
  title: "Motivational Bio for Instagram Boys",
  description:
    "Let your profile speak your ambition. These motivational bios for Instagram for boys inspire at first glance.",
  emoji: "💪",
  accent: "purple",
  bios: [
    {
      id: "mot-01",
      text: "Every day is a second chance. Use it. 🌅",
      tags: ["motivational"],
    },
    {
      id: "mot-02",
      text: "Small progress is still progress. Keep going. 🚀",
      tags: ["motivational"],
    },
    {
      id: "mot-03",
      text: "Dream bigger than your fears. 🌌",
      tags: ["motivational"],
    },
    {
      id: "mot-04",
      text: "The grind is the glory. 🏋️",
      tags: ["motivational"],
    },
    {
      id: "mot-05",
      text: "Work until your bank account looks like a phone number. 📱",
      tags: ["motivational", "swag"],
    },
    {
      id: "mot-06",
      text: "One life. One shot. No regrets. 🎯",
      tags: ["motivational"],
    },
    {
      id: "mot-07",
      text: "Built on setbacks. Powered by comebacks. 💪",
      tags: ["motivational"],
    },
    {
      id: "mot-08",
      text: "Success is the only revenge. 💰",
      tags: ["motivational", "attitude"],
    },
  ],
};

export const hindiBios: BioCategory = {
  id: "hindi",
  title: "Instagram Bio for Boys in Hindi",
  description:
    "अपने Instagram profile को एक अलग पहचान दो। ये Instagram bio for boys in Hindi हैं एकदम desi attitude के साथ।",
  emoji: "🇮🇳",
  accent: "pink",
  bios: [
    {
      id: "hi-01",
      text: "जो दिखता है वो बिकता है, जो होता है वो टिकता है। 🔥",
      tags: ["hindi", "attitude"],
      lang: "hi",
    },
    {
      id: "hi-02",
      text: "मेरे बारे में राय मत दो, औकात नहीं है तुम्हारी। 😎",
      tags: ["hindi", "attitude"],
      lang: "hi",
    },
    {
      id: "hi-03",
      text: "खामोश रहना भी एक जवाब है। 🤫",
      tags: ["hindi", "attitude", "2line"],
      lang: "hi",
    },
    {
      id: "hi-04",
      text: "सपने बड़े हैं, नींद छोटी है। ⚡",
      tags: ["hindi", "motivational"],
      lang: "hi",
    },
    {
      id: "hi-05",
      text: "पर्दे के पीछे मेहनत होती है, स्टेज पर शोहरत। 🎯",
      tags: ["hindi", "motivational"],
      lang: "hi",
    },
    {
      id: "hi-06",
      text: "अपनी औकात याद रखना — वो मैं तय करता हूँ। 👑",
      tags: ["hindi", "attitude"],
      lang: "hi",
    },
    {
      id: "hi-07",
      text: "जिसने खुद को पहचान लिया, उसे दुनिया पहचानती है। 💎",
      tags: ["hindi", "motivational"],
      lang: "hi",
    },
    {
      id: "hi-08",
      text: "Attitude मेरा जन्मजात है, सीखा नहीं। 🖤",
      tags: ["hindi", "attitude"],
      lang: "hi",
    },
  ],
};

export const simpleBios: BioCategory = {
  id: "simple",
  title: "Simple & Short Bio for Instagram Boys",
  description:
    "Sometimes less is more. These simple bios for Instagram for boys are clean, crisp, and unforgettable.",
  emoji: "🎯",
  accent: "cyan",
  bios: [
    {
      id: "sim-01",
      text: "Just vibing. 🎵",
      tags: ["simple", "short"],
    },
    {
      id: "sim-02",
      text: "Be yourself — everyone else is taken. ✌️",
      tags: ["simple"],
    },
    {
      id: "sim-03",
      text: "Explorer. Creator. Dreamer. 🌍",
      tags: ["simple", "short"],
    },
    {
      id: "sim-04",
      text: "Living my best life. 🌴",
      tags: ["simple"],
    },
    {
      id: "sim-05",
      text: "Coffee + goals = me. ☕",
      tags: ["simple", "short"],
    },
    {
      id: "sim-06",
      text: "Good vibes only. No negativity allowed. 🌊",
      tags: ["simple"],
    },
    {
      id: "sim-07",
      text: "Dad's pride. Mom's world. 🤍",
      tags: ["simple", "love"],
    },
    {
      id: "sim-08",
      text: "Student by day. Dreamer by night. 🌙",
      tags: ["simple", "school"],
    },
    {
      id: "sim-09",
      text: "Foodie | Traveller | Human 🌏",
      tags: ["simple"],
    },
    {
      id: "sim-10",
      text: "Work hard, stay humble. 🙏",
      tags: ["simple", "motivational"],
    },
  ],
};

export const savageBios: BioCategory = {
  id: "savage",
  title: "Savage & Bad Boy Bio for Instagram",
  description:
    "Dark, raw, unbothered. The best savage bio for Instagram for boys who don't play by the rules.",
  emoji: "😈",
  accent: "pink",
  bios: [
    {
      id: "sav-01",
      text: "I don't have haters. I have fans who don't know it yet. 😈",
      tags: ["savage", "attitude"],
    },
    {
      id: "sav-02",
      text: "Delete negativity. Block fake love. Upgrade yourself. 🔒",
      tags: ["savage"],
    },
    {
      id: "sav-03",
      text: "I'm the villain in somebody's story and I'm okay with that. 🖤",
      tags: ["savage", "badboy"],
    },
    {
      id: "sav-04",
      text: "Your opinion of me doesn't pay my bills. 💸",
      tags: ["savage", "attitude"],
    },
    {
      id: "sav-05",
      text: "Not heartless. Just using my heart less. ❄️",
      tags: ["savage", "broken"],
    },
    {
      id: "sav-06",
      text: "Ice cold. Stone cold. Can't be bought. 🧊",
      tags: ["savage", "badboy"],
    },
    {
      id: "sav-07",
      text: "Plot twist: I was the main character all along. 🎬",
      tags: ["savage", "cool"],
    },
    {
      id: "sav-08",
      text: "Catch flights, not feelings. ✈️",
      tags: ["savage"],
    },
  ],
};

// ─────────────────────────────────────────────
//  CATEGORY 9 — LOVE / ROMANTIC  (1K KW)
// ─────────────────────────────────────────────
export const loveBios: BioCategory = {
  id: "love",
  title: "Instagram Bio for Boys Love",
  description:
    "Because real boys feel deeply. These love Instagram bios for boys are honest, romantic, and real.",
  emoji: "❤️",
  accent: "pink",
  bios: [
    {
      id: "lov-01",
      text: "Her smile is my favourite notification. 🔔❤️",
      tags: ["love", "romantic"],
    },
    {
      id: "lov-02",
      text: "In a world full of trends, I want to remain a classic. 🌹",
      tags: ["love", "stylish"],
    },
    {
      id: "lov-03",
      text: "My heart speaks in poetry. 📜",
      tags: ["love", "romantic"],
    },
    {
      id: "lov-04",
      text: "Single but not available for drama. 🙅",
      tags: ["love", "single"],
    },
    {
      id: "lov-05",
      text: "Falling in love with the life I'm building. 🏗️❤️",
      tags: ["love", "motivational"],
    },
    {
      id: "lov-06",
      text: "You can find me where the music meets the heart. 🎶",
      tags: ["love", "cool"],
    },
  ],
};

// ─────────────────────────────────────────────
//  ALL CATEGORIES EXPORT
// ─────────────────────────────────────────────
export const allCategories: BioCategory[] = [
  attitudeBios,
  stylishBios,
  twoLineBios,
  swagBios,
  motivationalBios,
  hindiBios,
  simpleBios,
  savageBios,
  loveBios,
];

// ─────────────────────────────────────────────
//  FAQ — Targets "People also ask" SERP feature
// ─────────────────────────────────────────────
export const faqItems = [
  {
    id: "faq-01",
    question: "What is the best Instagram bio for boys in 2025?",
    answer:
      "The best Instagram bio for boys in 2025 combines attitude, originality, and a bit of swag. Short lines like 'Born to stand out' or stylish font bios like '𝓗𝓾𝓼𝓽𝓵𝓮 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮 💜' perform best. Choose one that reflects your real personality.",
  },
  {
    id: "faq-02",
    question: "How do I write an attitude bio for Instagram for boys?",
    answer:
      "An impressive attitude bio for Instagram for boys should be brief (1–3 lines), confident, and memorable. Avoid clichés. Use power words, neon emojis, and stylish fonts. Examples: 'I don't follow trends. I set them. 👑' or 'My silence is my attitude.'",
  },
  {
    id: "faq-03",
    question: "What are some cool 2 line bios for Instagram for boys?",
    answer:
      "Cool 2 line bios pair a bold first line with a punchy second. Try: 'Silent moves, loud results. / Watch me. 👀' or 'Chasing dreams, not people. / Future belongs to those who believe. 🌠'",
  },
  {
    id: "faq-04",
    question: "How to use stylish fonts in Instagram bio for boys?",
    answer:
      "Copy the stylish bio text directly from our list — the special Unicode characters are Instagram-compatible. Just paste them straight into your Instagram bio editor and they'll display with the custom font style.",
  },
  {
    id: "faq-05",
    question: "Are Hindi bios good for Instagram profiles?",
    answer:
      "Absolutely. Instagram bio for boys in Hindi connects deeply with Indian audiences and shows cultural authenticity. Lines like 'खामोश रहना भी एक जवाब है' carry powerful attitude that English sometimes can't match.",
  },
];

// ─────────────────────────────────────────────
//  SEO CONTENT BLOCKS  (for body copy — keyword density)
// ─────────────────────────────────────────────
export const seoIntro = {
  heading: "Why Finding the Best Bio for Instagram for Boys Matters",
  paragraphs: [
    "Your Instagram bio is the first thing anyone sees when they visit your profile — and for boys, it's the single line between a follow and a pass. A strong bio for instagram for boys communicates your personality, attitude, and vibe in under 150 characters. Whether you want to craft an impressive instagram bio for boys or use an instagram bio for boys stylish font, the right words make all the difference.",
    "We've curated over 300 of the best bio for instagram for boys across every style — from attitude-packed one-liners to an impressive instagram bio for boys, from swag-heavy quotes to a 2 line bio for instagram for boy. Every bio here is copy-paste ready, fresh for 2026, and built to make your profile impossible to scroll past.",
  ],
};

export const seoTips = {
  heading: "Tips to Pick an Impressive Instagram Bio for Boys",
  tips: [
    {
      icon: "🎯",
      title: "Match Your Vibe",
      body: "An impressive instagram bio for boys works only when it feels authentic. If you're chill, pick a cool or simple bio. If you're competitive, go for motivational or attitude bios.",
    },
    {
      icon: "✏️",
      title: "Try a 2 Line Bio for Instagram for Boy",
      body: "Instagram shows only 150 characters in your bio. A 2 line bio for instagram for boy is punchy, clear, and doesn't get cut off on mobile screens.",
    },
    {
      icon: "😎",
      title: "Add 1–2 Emojis",
      body: "Emojis act as visual anchors. The best bio for instagram for boys uses the right emojis to look polished and stand out in search results and suggested profiles.",
    },
    {
      icon: "🔠",
      title: "Use an Instagram Bio for Boys Stylish Font",
      body: "An instagram bio for boys stylish font using Unicode text immediately signals that you put effort into your profile. Copy from our stylish font section and paste directly.",
    },
    {
      icon: "🔄",
      title: "Keep It Fresh",
      body: "The best bio for instagram for boys in 2026 is timely. Update your bio every few months to reflect your new achievements, goals, and attitude.",
    },
  ],
};

import type { CollectionPageData, ContentCategory } from "@/types/content";

export const pageMetadata = {
  title: "300+ Instagram Bio for Boys [Cool & Attitude 2026]",
  description:
    "Discover 300+ cool, attitude, wolf & stylish Instagram bios for boys. Simple, savage & 2-line bio ideas with 1-click copy paste.",
  keywords: [
    "instagram bio for boys",
    "cool instagram bio for boys",
    "wolf instagram bio for boy",
    "wolf bio for instagram for boy",
    "attitude wolf bio for instagram",
    "lone wolf bio for instagram",
    "simple instagram bio for boys",
    "aesthetic bio for boys",
    "2 line bio for instagram for boy",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys",
  lastModified: "2026-09-05",
};

const rawCategories: ContentCategory[] = [
  {
    id: "cool-vibes",
    title: "Cool & Aesthetic Bios for Boys",
    description:
      "Chill, confident, and aesthetic Instagram bios for boys that sound effortless and relatable.",
    emoji: "😎",
    accent: "cyan",
    items: [
      {
        id: "att-01",
        text: "I don't follow trends. I set them. 👑",
        tags: ["attitude", "cool", "short"],
      },
      { id: "att-02", text: "Born to express, not to impress. 🖤", tags: ["attitude", "savage"] },
      {
        id: "att-03",
        text: "My silence is my attitude. Deal with it.",
        tags: ["attitude", "savage"],
      },
      {
        id: "att-04",
        text: "I'm not anti-social. I'm selectively social. 😏",
        tags: ["attitude", "cool"],
      },
      {
        id: "att-05",
        text: "Lions don't lose sleep over the opinions of sheep. 🦁",
        tags: ["attitude", "motivational"],
      },
      {
        id: "att-06",
        text: "Too busy levelling up to look back. ⚡",
        tags: ["attitude", "motivational"],
      },
      {
        id: "att-07",
        text: "I hustle in silence. Let success make the noise. 💰",
        tags: ["attitude", "swag"],
      },
      { id: "att-08", text: "Underestimate me. That'll be fun. 😈", tags: ["attitude", "savage"] },
      {
        id: "att-09",
        text: "My vibe is too exclusive for everyone to understand. ✨",
        tags: ["attitude", "vip"],
      },
      { id: "att-10", text: "I know my worth. No discount. 💎", tags: ["attitude", "vip"] },
      {
        id: "att-11",
        text: "Rare breed. Limited edition. Not for everyone. 🔒",
        tags: ["attitude", "vip"],
      },
      {
        id: "att-12",
        text: "Walking like I own the place — because I do. 👟",
        tags: ["attitude", "swag"],
      },
    ],
  },
  {
    id: "stylish",
    title: "Instagram Bio for Boys Stylish Font",
    description:
      "Find an instagram bio for boys stylish font that uses premium fonts, bold phrasing, and attention-grabbing Unicode characters.",
    emoji: "✨",
    accent: "purple",
    items: [
      { id: "sty-01", text: "𝓗𝓾𝓼𝓽𝓵𝓮 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮 💜", tags: ["stylish", "font"] },
      { id: "sty-02", text: "ᴠɪᴘ ᴍɪɴᴅꜱᴇᴛ ᴏɴʟʏ 👑", tags: ["stylish", "font", "vip"] },
      { id: "sty-03", text: "𝕯𝖗𝖊𝖆𝖒𝖊𝖗 | 𝕯𝖔𝖊𝖗 | 𝕯𝖔𝖒𝖎𝖓𝖆𝖙𝖔𝖗 ⚡", tags: ["stylish", "font"] },
      { id: "sty-04", text: "ꜱᴛᴀʀꜱ ᴄᴀɴ'ᴛ ꜱʜɪɴᴇ ᴡɪᴛʜᴏᴜᴛ ᴅᴀʀᴋɴᴇꜱꜱ 🌌", tags: ["stylish", "font"] },
      { id: "sty-05", text: "𝐅𝐞𝐚𝐫 𝐧𝐨𝐭𝐡𝐢𝐧𝐠. 𝐂𝐫𝐞𝐚𝐭𝐞 𝐞𝐯𝐞𝐫𝐲𝐭𝐡𝐢𝐧𝐠. 🎯", tags: ["stylish", "font"] },
      {
        id: "sty-06",
        text: "𝘊𝘩𝘢𝘴𝘪𝘯𝘨 𝘨𝘳𝘦𝘢𝘵𝘯𝘦𝘴𝘴 𝘸𝘩𝘪𝘭𝘦 𝘵𝘩𝘦𝘺 𝘴𝘭𝘦𝘦𝘱 💤",
        tags: ["stylish", "font", "motivational"],
      },
      { id: "sty-07", text: "𝓜𝓪𝓭𝓮 𝓯𝓻𝓸𝓶 𝓼𝓽𝓪𝓻𝓭𝓾𝓼𝓽 ✨", tags: ["stylish", "font"] },
      { id: "sty-08", text: "ʙʀᴏᴋᴇɴ ᴄʀᴀʏᴏɴs ꜱᴛɪʟʟ ᴄᴏʟᴏᴜʀ 🎨", tags: ["stylish", "font", "broken"] },
      { id: "sty-09", text: "𝕷𝖎𝖛𝖎𝖓𝖌 𝖒𝖞 𝖘𝖙𝖔𝖗𝖞 𝖔𝖓 𝖒𝖞 𝖙𝖊𝖗𝖒𝖘 🖤", tags: ["stylish", "font"] },
      { id: "sty-10", text: "𝐁𝐨𝐫𝐧 𝐭𝐨 𝐬𝐭𝐚𝐧𝐝 𝐨𝐮𝐭 👁️", tags: ["stylish", "vip", "short"] },
      {
        id: "sty-11",
        text: "Instagram VIP ✅ | Not for sale 💎 | Original since birth",
        tags: ["stylish", "vip"],
      },
      {
        id: "sty-12",
        text: "𝓡𝓮𝓪𝓵 𝓸𝓷𝓮𝓼 𝓭𝓸𝓷'𝓽 𝓷𝓮𝓮𝓭 𝓪𝓹𝓹𝓻𝓸𝓿𝓪𝓵. 🔥",
        tags: ["stylish", "font", "attitude"],
      },
    ],
  },
  {
    id: "two-line",
    title: "2 Line Bio for Instagram for Boy",
    description:
      "Explore punchy 2 line bio for instagram for boy templates designed for maximum impact within Instagram's 150-character bio limit.",
    emoji: "⚡",
    accent: "cyan",
    items: [
      {
        id: "2l-01",
        text: "Chasing dreams, not people.\nFuture belongs to those who believe. 🌠",
        tags: ["2line", "motivational"],
      },
      {
        id: "2l-02",
        text: "Not perfect but original.\nJust a boy with big dreams. 🎯",
        tags: ["2line", "simple"],
      },
      {
        id: "2l-03",
        text: "Silent moves, loud results.\nWatch me. 👀",
        tags: ["2line", "attitude"],
      },
      {
        id: "2l-04",
        text: "Too real for fake people.\nToo rare for ordinary life. 💫",
        tags: ["2line", "attitude"],
      },
      {
        id: "2l-05",
        text: "Creating the life I used to dream about.\nOne day at a time. 🌅",
        tags: ["2line", "motivational"],
      },
      {
        id: "2l-06",
        text: "Single and not looking.\nBusy building an empire. 👑",
        tags: ["2line", "single", "attitude"],
      },
      {
        id: "2l-07",
        text: "Work hard, stay humble, glow different.\nBorn to win. 🏆",
        tags: ["2line", "motivational"],
      },
      {
        id: "2l-08",
        text: "My story is still being written.\nChapter 1: The Grind. 📖",
        tags: ["2line", "motivational"],
      },
      {
        id: "2l-09",
        text: "Keep it simple. Keep it real.\nNo cap, just facts. 💯",
        tags: ["2line", "swag"],
      },
      {
        id: "2l-10",
        text: "Sunsets and big ambitions.\nLiving for the moments words can't describe. ✨",
        tags: ["2line", "aesthetic"],
      },
      {
        id: "2l-11",
        text: "I don't need luck.\nI have hustle. 🚀",
        tags: ["2line", "short", "motivational"],
      },
      {
        id: "2l-12",
        text: "Quiet confidence beats loud arrogance.\nEvery single time. 🦅",
        tags: ["2line", "attitude"],
      },
    ],
  },
  {
    id: "swag",
    title: "Swag Bio for Boys",
    description:
      "High-energy swag bios for boys who bring unmatched presence and street-style aesthetic.",
    emoji: "🕶️",
    accent: "mixed",
    items: [
      {
        id: "swag-01",
        text: "Dripping in confidence. Seasoned with success. 💧",
        tags: ["swag", "vip"],
      },
      {
        id: "swag-02",
        text: "Out of your league. Enter at your own risk. 🚧",
        tags: ["swag", "attitude"],
      },
      { id: "swag-03", text: "Born a king. Crown not required. 👑", tags: ["swag", "attitude"] },
      {
        id: "swag-04",
        text: "Street smart with executive ambition. 🏙️",
        tags: ["swag", "motivational"],
      },
      { id: "swag-05", text: "Level 100 confidence. Zero filter. 💯", tags: ["swag", "cool"] },
      { id: "swag-06", text: "Cold as ice. Hot like fire. ❄️🔥", tags: ["swag", "savage"] },
      { id: "swag-07", text: "They watch, they copy, they fail. 😏", tags: ["swag", "savage"] },
      {
        id: "swag-08",
        text: "Style is a way to say who you are without speaking. 👟",
        tags: ["swag", "stylish"],
      },
    ],
  },
  {
    id: "hindi",
    title: "Hindi Bio for Instagram Boys",
    description:
      "Authentic Hindi attitude and shayari lines for boys that hit with emotion and power.",
    emoji: "📜",
    accent: "pink",
    items: [
      {
        id: "hi-01",
        text: "हमारी शख्सियत का अंदाज़ा तुम क्या लगाओगे,\nहम तो वो हैं जो महफ़िल में चुप रहकर भी छा जाते हैं। 🔥",
        tags: ["hindi", "attitude", "shayari"],
        language: "Hindi",
      },
      {
        id: "hi-02",
        text: "पहचान अपनी ऐसी है कि दुश्मन भी सलाम करते हैं। 👑",
        tags: ["hindi", "attitude"],
        language: "Hindi",
      },
      {
        id: "hi-03",
        text: "वक़्त आने दो, जवाब भी देंगे और हिसाब भी लेंगे। ⏳",
        tags: ["hindi", "savage"],
        language: "Hindi",
      },
      {
        id: "hi-04",
        text: "खुद पर भरोसा है, किस्मत पर नहीं। ⚡",
        tags: ["hindi", "motivational"],
        language: "Hindi",
      },
      {
        id: "hi-05",
        text: "हमसे मुकाबला करने की सोच भी मत, हम वहां खड़े होते हैं जहां नियम खत्म होते हैं। 😈",
        tags: ["hindi", "attitude"],
        language: "Hindi",
      },
      {
        id: "hi-06",
        text: "जिंदगी अपनी शर्तों पर जीते हैं, किसी की सिफारिश पर नहीं। 🦁",
        tags: ["hindi", "swag"],
        language: "Hindi",
      },
      {
        id: "hi-07",
        text: "खामोशी हमारी ताकत है, कमजोरी नहीं। 🖤",
        tags: ["hindi", "short"],
        language: "Hindi",
      },
      {
        id: "hi-08",
        text: "नाम एक दिन ऐसा बनाएंगे कि गूगल भी सर्च करेगा। 🚀",
        tags: ["hindi", "motivational"],
        language: "Hindi",
      },
    ],
  },
  {
    id: "lone-wolf",
    title: "Wolf & Lone Wolf Bios",
    description:
      "Wolf bio for Instagram & lone wolf attitude bio lines for boys who walk alone with fearless king energy.",
    emoji: "🐺",
    accent: "purple",
    items: [
      {
        id: "wolf-01",
        text: "Lone wolf. No pack needed. Full moon optional. 🐺🌕",
        tags: ["wolf", "lone wolf", "attitude"],
      },
      {
        id: "wolf-02",
        text: "The wolf on the hill is never as hungry as the wolf climbing the hill. 🏔️🐺",
        tags: ["wolf", "motivational", "hustle"],
      },
      {
        id: "wolf-03",
        text: "Better to walk alone as a wolf than follow the sheep. 🦁🐺",
        tags: ["lone wolf", "attitude", "savage"],
      },
      {
        id: "wolf-04",
        text: "Silent steps. Deadly focus. True lone wolf energy. 🐾⚡",
        tags: ["wolf", "attitude", "cool"],
      },
      {
        id: "wolf-05",
        text: "A wolf doesn't lose sleep over the opinion of sheep. 🐺🔥",
        tags: ["wolf", "attitude", "savage"],
      },
      {
        id: "wolf-06",
        text: "Hunt in silence. Feast in private. 🐺🥩",
        tags: ["lone wolf", "hustle", "motivational"],
      },
      {
        id: "wolf-07",
        text: "Loyal to my goals, ruthless to my doubts. 🐺🎯",
        tags: ["wolf", "motivational"],
      },
      {
        id: "wolf-08",
        text: "Not lost in the forest. I am the ruler of the woods. 🌲🐺",
        tags: ["wolf", "vip", "attitude"],
      },
      {
        id: "wolf-09",
        text: "The lone wolf doesn't fear the path; the path fears the wolf. 🐺⚡",
        tags: ["wolf bio for instagram for boy", "lone wolf", "attitude"],
      },
      {
        id: "wolf-10",
        text: "No herd. No flock. No pack. Just pure alpha mindset. 🐺👑",
        tags: ["wolf instagram bio for boy", "attitude wolf", "alpha"],
      },
      {
        id: "wolf-11",
        text: "Wolf spirit: Calm in the storm, savage in the hunt. 🐾🔥",
        tags: ["wolf bio", "attitude", "savage"],
      },
      {
        id: "wolf-12",
        text: "I don't need a pack to feel powerful. The moon is my witness. 🌕🐺",
        tags: ["lone wolf bio for instagram", "attitude", "aesthetic"],
      },
      {
        id: "wolf-13",
        text: "Wolf instincts, king ambition, untouchable silence. 🐺🖤",
        tags: ["wolf instagram bio for boy", "attitude wolf bio", "royal"],
      },
      {
        id: "wolf-14",
        text: "Born with the spirit of a lone wolf — loyal, lethal, legendary. 🐺💎",
        tags: ["lone wolf", "attitude", "vip"],
      },
      {
        id: "wolf-15",
        text: "A wounded wolf is more dangerous than a full pack. Watch your step. ⚠️🐺",
        tags: ["wolf bio for instagram", "attitude wolf", "savage"],
      },
      {
        id: "wolf-16",
        text: "Walk with wolves, hunt with shadows, conquer in silence. 🐺⚔️",
        tags: ["lone wolf bio", "motivational", "hustle"],
      },
      {
        id: "wolf-17",
        text: "Lone wolf walking through the storm, building an empire alone. 🐺🌪️",
        tags: ["wolf instagram bio for boy", "hustle", "motivational"],
      },
      {
        id: "wolf-18",
        text: "Wolf rules: Trust few, fear none, respect all, bow to no one. 🐺🦁",
        tags: ["attitude wolf bio for instagram", "rules", "king"],
      },
      {
        id: "wolf-19",
        text: "The lion and tiger may be stronger, but a wolf never performs in the circus. 🐺🎪",
        tags: ["wolf bio for instagram for boy", "attitude", "savage"],
      },
      {
        id: "wolf-20",
        text: "Wolf attitude: Silent eyes, sharp fangs, unstoppable ambition. 🐺🎯",
        tags: ["wolf attitude", "motivational", "alpha"],
      },
      {
        id: "wolf-21",
        text: "Not arrogant. Just a lone wolf comfortable in my own solitude. 🐺🧘‍♂️",
        tags: ["lone wolf bio for instagram", "cool", "aesthetic"],
      },
      {
        id: "wolf-22",
        text: "Hunting my dreams like a predator in the dark. 🐺🌌",
        tags: ["wolf bio for boys", "attitude", "hustle"],
      },
      {
        id: "wolf-23",
        text: "Lone wolf energy: Peace in my soul, fire in my blood. 🐺🔥",
        tags: ["wolf instagram bio for boy", "attitude wolf bio", "fire"],
      },
    ],
  },
];

const faqs = [
  {
    question: "How do I choose the best bio for instagram for boys?",
    answer:
      "To pick the best bio for instagram for boys, match your real personality. If you want a bold profile, pick an attitude or swag bio. For a minimal look, go with an impressive instagram bio for boys or a 2 line bio for instagram for boy. Copy directly and paste into your Instagram profile editor.",
  },
  {
    question: "How do I add a bio on Instagram?",
    answer:
      "Tap your profile icon → Edit profile → Bio field → Paste your chosen bio → Tap Done/Save. You can also add links and action buttons in the same screen.",
  },
  {
    question: "What are some good 2 line bio for instagram for boy ideas?",
    answer:
      "A 2 line bio for instagram for boy works best when the first line hits hard and the second line explains your mindset. Try pairing confidence with ambition for maximum impact.",
  },
  {
    question: "Can I use an instagram bio for boys stylish font?",
    answer:
      "Yes! An instagram bio for boys stylish font uses special Unicode characters that render cleanly in the Instagram app. Simply copy any stylish font bio from our collection and paste it directly.",
  },
  {
    question: "What makes an impressive instagram bio for boys?",
    answer:
      "An impressive instagram bio for boys combines confidence, clarity, and subtle styling. Avoiding clichés and using punchy lines like 'King of my own kingdom' or 'Grind in silence' creates a memorable profile impression.",
  },
];

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "300+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Funny & Cool",
    titleSecondary: "Instagram Bio for Boys (2026)",
    subheading:
      "Browse 300+ funny, cool, aesthetic, and motivational Instagram bios for boys. Easy 1-click copy for clean and impressive profile bios. Looking for savage king energy? Check our Boys Attitude Bio edition.",
    stats: [
      { value: "300+", label: "Unique Bios" },
      { value: "15+", label: "Genres" },
      { value: "2026", label: "Fresh Collection" },
    ],
  },
  categories: rawCategories,
  tips: [
    {
      icon: "🎯",
      title: "Choose the Best Bio for Instagram for Boys",
      text: "Pick the best bio for instagram for boys that reflects your energy. If you're calm, choose a simple line. If you're bold, choose attitude or swag.",
    },
    {
      icon: "✏️",
      title: "Try a 2 Line Bio for Instagram for Boy",
      text: "A 2 line bio for instagram for boy is easy to scan and memorable. Short bios fit cleanly on every smartphone screen.",
    },
    {
      icon: "😎",
      title: "Impressive Instagram Bio for Boys",
      text: "To build an impressive instagram bio for boys, use one strong emoji that anchors your text without cluttering your profile.",
    },
    {
      icon: "🔠",
      title: "Instagram Bio for Boys Stylish Font",
      text: "Use an instagram bio for boys stylish font from our collection to give your VIP account a unique aesthetic presence.",
    },
    {
      icon: "🔄",
      title: "Update it often",
      text: "Switch your bio for instagram for boys with your goals or seasonal milestones to keep your profile active.",
    },
  ],
  faqs,
  relatedPages: [
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👸",
      description: "Aesthetic, cute, and attitude bios for girls.",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "⚡",
      description: "Savage, king energy, and bold bios.",
    },
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari Hindi",
      emoji: "📜",
      description: "Soulful Hindi shayari and poetry for bios.",
    },
    {
      href: "/bios/instagram-stylish-bio",
      title: "Instagram Stylish Bio",
      emoji: "✨",
      description: "Fancy fonts, symbols, and VIP aesthetics.",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "👑",
      description: "Cool and unique Instagram handles for boys.",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Usernames",
      emoji: "⚡",
      description: "Savage, boss, and stylish attitude handles for boys.",
    },
  ],
  siloTeaser: {
    badge: "Level Up Your Profile",
    title: "Attitude Usernames to Match Your Bio",
    description:
      "A savage, lone wolf, or VIP bio deserves an equally untouchable Instagram handle. Claim a standout username before it's taken.",
    items: [
      {
        title: "Attitude Instagram Usernames",
        href: "/usernames/attitude-instagram-usernames",
        emoji: "👑",
        badge: "VIP & Savage",
        description:
          "Alpha, royal, gangster, and stylish attitude handles curated specifically for boys.",
        ctaText: "Find Attitude Usernames",
      },
      {
        title: "Attitude Bio for Boys",
        href: "/bios/instagram-bio-for-boys-attitude",
        emoji: "⚡",
        badge: "High Energy",
        description:
          "Savage one-liners, boss energy, and unapologetic attitude bios to level up your bio section.",
        ctaText: "Explore Attitude Bios",
      },
    ],
  },
  seoIntro: {
    title: "Why Finding the Best Bio for Instagram for Boys Matters",
    paragraphs: [
      "Your bio for instagram for boys is the first impression visitors receive. An impressive instagram bio for boys helps you look confident and unique.",
      "This collection features 300+ instagram bio for boys options including instagram bio for boys stylish font, attitude lines, and 2 line bio for instagram for boy templates.",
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
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Instagram Bio for Boys",
    numberOfItems: rawCategories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: rawCategories
      .flatMap((cat) => cat.items)
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.text,
      })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
