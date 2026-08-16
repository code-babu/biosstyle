// ─── Types ────────────────────────────────────────────────────────────────────
export interface AttitudeBioCategory {
  id: string;
  title: string;
  emoji: string;
  description: string;
  bios: string[];
}

export interface RelatedPage {
  href: string;
  title: string;
  emoji: string;
  description: string;
}

// ─── Boys Attitude Bio Data ───────────────────────────────────────────────────
export const boysAttitudeBioCategories: AttitudeBioCategory[] = [
  {
    id: "savage-attitude",
    title: "Savage Attitude Bios",
    emoji: "🔥",
    description: "Hard-hitting savage attitude bio for Instagram for boys",
    bios: [
      "I don't chase. I attract. What's mine finds me. 🔥",
      "Silence is my loudest statement. 🤫",
      "Not everyone's cup of tea? Good. I'm a whole bar. 🥃",
      "I'm the villain in someone's story and I'm okay with that. 😈",
      "Born to conquer, not to fit in. 👑",
      "My level? You can't afford the elevator. 📈",
      "I walk alone. The road belongs to me anyway. 🛤️",
      "Underestimate me. I dare you. 😏",
      "Too real for fake people. Too rare for average minds.",
      "Don't confuse my silence for weakness. I'm plotting. 🧠",
      "I don't lose. I either win or I learn. 💯",
      "My vibe is a limited edition. Not available for everyone. 🔐",
    ],
  },
  {
    id: "king-energy",
    title: "King Energy Bios",
    emoji: "👑",
    description: "Royal king attitude Instagram bio for boys",
    bios: [
      "Kings don't explain themselves to pawns. ♟️",
      "Crown on my head. Fire in my soul. 👑🔥",
      "Self-made. No silver spoon. No apologies. 💎",
      "Royalty isn't born. It's built. 🏗️",
      "I don't beg for attention. I command it. 🎯",
      "My circle is small. My standards are tall. 🗼",
      "Built different. Think different. Win different. ⚡",
      "The throne wasn't given. I took it. 👑",
      "Real kings don't ask for permission. 🔑",
      "Power moves only. No weak links. 💪",
      "I don't hustle for clout. I hustle for legacy. 🏆",
      "A lion doesn't lose sleep over the opinion of sheep. 🦁",
    ],
  },
  {
    id: "lone-wolf",
    title: "Lone Wolf Bios",
    emoji: "🐺",
    description: "Lone wolf attitude bio for Instagram boy",
    bios: [
      "Lone wolf. No pack needed. Full moon optional. 🐺🌕",
      "I move in silence. Results do the talking. 📊",
      "Single player mode. 🎮 No co-op needed.",
      "Built in the dark. Ready for the light. 🌑➡️🌟",
      "My energy is selective. My peace is non-negotiable. ☮️",
      "Introvert with extrovert results. 🏆",
      "Distance yourself from the noise. Align with your purpose. 🎯",
      "They sleep. I grind. They wake up to results. 💤➡️📈",
      "Not antisocial. Just selectively social. 🔐",
      "Peace over popularity. Always. 🕊️",
      "I outgrew you. That's not a tragedy. 🦋",
      "Learning to be comfortable being misunderstood. 🌊",
    ],
  },
  {
    id: "attitude-boss",
    title: "Boss Mode Bios",
    emoji: "💼",
    description: "Boss attitude bio for Instagram for boy",
    bios: [
      "CEO of my own story. Chapter in progress. ✍️",
      "Making moves in silence. Letting results scream. 📣",
      "I don't follow trends. I set them. 📐",
      "My work ethic is my attitude. 🔨",
      "No shortcuts. Just sharp moves. ⚡",
      "Focused. Unbothered. Dangerous. 🎯",
      "I talk to myself because I need expert advice. 😎",
      "Ambition on full volume. Distractions on mute. 🔕",
      "Building an empire while they're building excuses. 🏛️",
      "Grind now. Flex later. 💪",
      "Too busy leveling up to look back. 📈",
      "I'm not the backup plan. I'm the only plan. 🃏",
    ],
  },
  {
    id: "dark-mysterious",
    title: "Dark & Mysterious Bios",
    emoji: "🌑",
    description: "Dark attitude Instagram bio for boys",
    bios: [
      "Dark soul. Bright ambition. ☀️🌑",
      "Chaos with direction. 🌪️🎯",
      "They tried to bury me. Didn't know I was a seed. 🌱",
      "My demons and I have an agreement. 🤝😈",
      "Villain arc activated. 🎬",
      "I'm not heartless. I just learned how to use my heart less. 🖤",
      "Broken crayons still color. 🖍️",
      "Storm with a calm eye. ⛈️",
      "Made of shadows and stubbornness. 🌑💪",
      "Quiet rage. Loud results. 💥",
      "I've been through the fire. I don't fear the heat. 🔥",
      "They said I wouldn't make it. The story continues. 📖",
    ],
  },
  {
    id: "swag-boys",
    title: "Swag Attitude Bios",
    emoji: "😎",
    description: "Swag attitude bio for Instagram for boys",
    bios: [
      "Drip so hard, even the clouds get jealous. 💧😎",
      "Born with swag. Can't be taught. 🎓❌",
      "Outfit on point. Mind on purpose. 👕🧠",
      "Style is a language I speak fluently. 👑",
      "Rare breed. Limited stock. No restock. 🔖",
      "Too cool to care. Too smart to stop. 🧊",
      "Swag isn't what you wear. It's how you wear yourself. ✨",
      "Effortlessly outstanding. 💫",
      "Living proof that cool has no formula. 🧪❌",
      "Different breed. Same planet. Different results. 🌍",
      "Dripped in confidence. 💧👑",
      "Main character. No auditions held. 🎭",
    ],
  },
  {
    id: "motivational-boys",
    title: "Attitude + Motivation Bios",
    emoji: "⚡",
    description: "Motivational attitude bio for Instagram boy",
    bios: [
      "Fell seven times. Rose eight. That's attitude. 💪",
      "Pain is temporary. Results are permanent. ⏳➡️🏆",
      "I'm not a product of my circumstances. I'm a product of my choices. 🔑",
      "Turning obstacles into opportunities since day one. ♻️",
      "The comeback is always greater than the setback. 📈",
      "Hard times created a harder version of me. 💎",
      "I wear my scars like a crown. 👑",
      "Success is my revenge. 🏆",
      "Do it scared. Do it tired. Just do it. 🎯",
      "My story isn't over. The best chapter is loading. ⏳",
      "Trust the grind. Fear the comfort zone. 🛠️",
      "They called it impossible. I called it Tuesday. 📅",
    ],
  },
  {
    id: "short-attitude-boys",
    title: "Short Attitude Bios (Boys)",
    emoji: "⚡",
    description: "Short one-line attitude bio for Instagram boy",
    bios: [
      "Born savage. Staying that way. 🔥",
      "I am what I am. No edits. 📵",
      "Not yours to understand. 🔐",
      "Walking red flag. Proudly. 🚩",
      "Rare is an understatement. 💎",
      "Plot twist: I won. 🎯",
      "Try again. Or don't. I'm fine either way. 😌",
      "No explanation required. 🤐",
      "Still standing. Still dangerous. 🐺",
      "God mode: activated. ☑️",
      "Bro code: mind your business. 🤝",
      "Exit stage: never. 🎭",
    ],
  },
];

// ─── Girls Attitude Bio Data ──────────────────────────────────────────────────
export const girlsAttitudeBioCategories: AttitudeBioCategory[] = [
  {
    id: "queen-energy",
    title: "Queen Energy Bios",
    emoji: "👸",
    description: "Queen attitude bio for Instagram for girls",
    bios: [
      "Queens don't compete. They elevate. 👸✨",
      "I'm not bossy. I have boss energy. 💼",
      "She is a tornado with pretty eyes. 🌪️💙",
      "Soft heart. Iron will. Unbreakable queen. 💎",
      "I didn't come this far to only come this far. 🚀",
      "Not a princess. I don't need saving. I'm the queen. 👑",
      "She remembered who she was and the game changed. 🎮",
      "Born to stand out. Built to lead. 🌟",
      "Her standards are high because she knows her worth. 📏",
      "I'm not difficult. I'm just not easy to fool. 🧠",
      "She's the storm they never saw coming. ⛈️",
      "Behind this smile is everything you couldn't break. 💪",
    ],
  },
  {
    id: "swag-girls",
    title: "Swag Attitude Bios for Girls",
    emoji: "💅",
    description: "Swag attitude bio for Instagram for girl",
    bios: [
      "Drip check: immaculate. 💧👑",
      "Too glam to give a damn. 💅✨",
      "My vibe is designer. My attitude is priceless. 💎",
      "Wearing confidence like it never goes out of style. 😎",
      "Swag level: unmatched. Comparison level: pointless. ❌",
      "I serve looks and lessons. 📚💅",
      "I dress the way I think — sharp. 🔪",
      "She walks like she owns the place. (She does.) 👠",
      "Not your average girl. Not even close. ✦",
      "Rare + unbothered is a dangerous combo. ⚡",
      "Outfit: fire. Mind: sharper. Standards: non-negotiable. 🔥",
      "Style is automatic when you know who you are. 🪞",
    ],
  },
  {
    id: "savage-girls",
    title: "Savage Girl Bios",
    emoji: "😈",
    description: "Savage attitude bio for Instagram girl",
    bios: [
      "Sweet as sugar. Savage as needed. 🍬😈",
      "I don't hold grudges. I hold lessons. 📖",
      "Not heartless. Just hearts-less-easily-broken. 🖤",
      "She smiled and it terrified them. 😊💀",
      "Too evolved for explanations. 🦋",
      "She's the chapter they don't tell you about. 📖",
      "I'm the plot twist. 🎬",
      "Mess with me? Sure. Mess with my peace? Never. ☮️🔥",
      "I'm not rude. I'm just fluent in honesty. 🗣️",
      "Gentle until pushed. Powerful when necessary. ⚡",
      "She's not cold. She's selective. ❄️",
      "Underestimate her. Watch what happens. 👀",
    ],
  },
  {
    id: "independent-girls",
    title: "Independent & Unbothered Bios",
    emoji: "🦋",
    description: "Independent attitude bio for Instagram for girls",
    bios: [
      "Self-made. Self-motivated. Self-sufficient. 🔑",
      "I don't need a knight. I am the whole castle. 🏰",
      "She who is independent is impossible to dim. 💡",
      "Her own biggest fan. 📣",
      "Chasing goals, not people. 🏃‍♀️🎯",
      "Unbothered is a lifestyle, not just a mood. 😌",
      "Standing alone takes more strength than blending in. 🌻",
      "She outgrew rooms that were too small for her dreams. 🚪✨",
      "I don't follow paths. I create them. 🗺️",
      "Not waiting for validation. Already validated. ✅",
      "Healing, growing, glowing — simultaneously. 🌿✨",
      "She found herself and it was beautiful. 🦋",
    ],
  },
  {
    id: "classy-girls",
    title: "Classy Attitude Bios",
    emoji: "🥂",
    description: "Classy and elegant attitude bio for Instagram girl",
    bios: [
      "Classy is the only beautiful that never fades. 🕊️",
      "She's priceless in a world obsessed with price tags. 💰❌",
      "Elegance is her attitude. Silence is her power. 🤫✨",
      "Sophisticated, strategic, and slightly dangerous. 😏",
      "She doesn't chase. She attracts by being rare. 💎",
      "Luxury mindset. Humble heart. 🙏💎",
      "Not flashy. Just undeniable. ✦",
      "Old soul. New goals. Timeless energy. ♾️",
      "She's the kind of woman they write about. ✍️",
      "Too much of a woman to shrink herself for anyone. 🌊",
      "She's not for everyone. That's the point. 🔐",
      "A rare vintage in a world of copies. 🍷",
    ],
  },
  {
    id: "motivational-girls",
    title: "Attitude + Motivation Bios (Girls)",
    emoji: "🚀",
    description: "Motivational attitude bio for Instagram girl",
    bios: [
      "She turned her pain into power and her wounds into wisdom. 🌟",
      "Not what happened to me. What I decided to become. 🦋",
      "Blooming even when no one is watching. 🌸",
      "She built herself from scratch and the blueprint was fire. 🔥",
      "Rising slowly is still rising. ⬆️",
      "Every version of her was preparing for this version. 📈",
      "She made broken look beautiful and strong look invincible. 💪",
      "Progress is her personality. 📊",
      "Creating the life she used to dream about. 🌙➡️🌟",
      "Hard chapter. Great story. Still going. 📖",
      "She ran toward hard things because she knew easy wasn't growing her. 🏃‍♀️",
      "Becoming someone my younger self would be proud of. 🎀",
    ],
  },
  {
    id: "dark-girls",
    title: "Dark Aesthetic Attitude Bios",
    emoji: "🌑",
    description: "Dark attitude Instagram bio for girls",
    bios: [
      "She's sunshine mixed with a little hurricane. 🌞🌀",
      "Dark energy. Good intentions. Lethal combination. ⚡",
      "She's the villain of her own story and loving it. 😈📖",
      "Flower with thorns. Don't touch unless you're ready. 🌹",
      "Moon child with a storm inside. 🌙⛈️",
      "She lives in the shadows but her goals are in the light. 💡🌑",
      "Chaos is her comfort zone. Control is her weapon. 🌪️🎯",
      "She's the type of darkness that helps you see stars. ✨",
      "Beautiful and terrible, all at once. 🌹💀",
      "She carries wars nobody sees and still shows up. 🛡️",
      "Her softness is a choice. Her strength is not. 💪",
      "Made of fire. Mistaken for smoke. 🔥",
    ],
  },
  {
    id: "short-attitude-girls",
    title: "Short Attitude Bios (Girls)",
    emoji: "⚡",
    description: "Short one-line attitude bio for Instagram girl",
    bios: [
      "She's a lot. You're not ready. 😌",
      "Too rare. Handle with care. 💎",
      "Soft girl. Hard lessons. 🌸",
      "Not your type. Thank God. 💅",
      "Miss understood. And thriving. ✨",
      "Plot twist: she was always enough. 🎬",
      "Her vibe? Non-reproducible. 🔐",
      "She said no and meant it. 🚫",
      "Chaos in heels. 👠🌪️",
      "Feral but make it cute. 🦋😈",
      "Her energy? Unmatched. 🔥",
      "She woke up like this. Intentionally. 🌅",
    ],
  },
];

// ─── Tips shared across both pages ───────────────────────────────────────────
export const attitudeBioTips = [
  {
    icon: "🎯",
    title: "Start with a Hook",
    desc: "Your opening line is everything. Lead with your most powerful attitude statement — not your name, not your job. Punch first.",
  },
  {
    icon: "📏",
    title: "Keep it Under 150 Characters",
    desc: "Instagram's bio limit is 150 characters. A great attitude bio doesn't need more — it needs to say more with less.",
  },
  {
    icon: "↵",
    title: "Use Line Breaks",
    desc: "Break your bio into 2–3 punchy lines. It's far more readable than a wall of text and creates visual rhythm that feels intentional.",
  },
  {
    icon: "😤",
    title: "Own Your Attitude",
    desc: "The worst thing you can do is copy someone else's energy. Pick a bio that actually sounds like you — raw, real, and unapologetic.",
  },
  {
    icon: "✦",
    title: "Symbols & Emojis Add Character",
    desc: "1–2 emojis per line max. Symbols like ✦ ♟️ 🔐 add visual texture without making it look cluttered or try-hard.",
  },
  {
    icon: "🔗",
    title: "End with Intent",
    desc: "Great attitude bios close with purpose — a link, a tagline, a niche marker, or simply a powerful last line that leaves an impression.",
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const boysFaqs = [
  {
    q: "What is the best attitude bio for Instagram for boys?",
    a: "The best attitude bio for Instagram for boys is one that reflects genuine confidence without trying too hard. Short, punchy lines like 'Kings don't explain themselves to pawns ♟️' or 'I don't lose — I either win or learn 💯' rank among the most popular because they're specific, memorable, and don't sound generic.",
  },
  {
    q: "How to write an attitude bio for Instagram for boys?",
    a: "To write a great attitude bio for Instagram for boy: (1) Choose your attitude angle — savage, king, lone wolf, swag, or motivational. (2) Write 2–3 lines, each punchy and standalone. (3) Add 1–2 emojis max per line. (4) Use line breaks for visual clarity. (5) Stay under 150 characters total. Avoid clichés — originality is the real attitude.",
  },
  {
    q: "What are some swag attitude bios for Instagram for boys?",
    a: "Some top swag attitude bios for Instagram boys: 'Drip so hard, even the clouds get jealous 💧😎' / 'Born with swag. Can't be taught. 🎓❌' / 'Too cool to care. Too smart to stop. 🧊' / 'Effortlessly outstanding. 💫' — all from our Swag Attitude category above.",
  },
  {
    q: "Can I use attitude bios for Instagram without emojis?",
    a: "Absolutely. Some of the cleanest attitude bios work without emojis: 'Not everyone's cup of tea? Good. I'm a whole bar.' or 'Too real for fake people. Too rare for average minds.' — the words carry the attitude on their own. Emojis are styling, not substance.",
  },
  {
    q: "What makes an Instagram bio look stylish for boys?",
    a: "A stylish Instagram bio for boys combines: a strong attitude opener, clean line breaks, selective use of emojis or symbols, and a consistent 'character' — whether that's savage, intellectual, minimalist, or royal. Avoid overloading with hashtags or putting your name first.",
  },
];

export const girlsFaqs = [
  {
    q: "What is the best attitude bio for Instagram for girls?",
    a: "The best attitude bio for Instagram for girls balances confidence with character. Lines like 'She's the storm they never saw coming ⛈️' or 'Queens don't compete. They elevate. 👸✨' are consistently popular because they're powerful without being aggressive — they project self-worth effortlessly.",
  },
  {
    q: "How to write a swag attitude bio for Instagram for a girl?",
    a: "To write a swag attitude bio for Instagram for girl: Pick your vibe (queen, savage, independent, classy, or dark aesthetic). Write 2–3 lines that describe your energy, not just your hobby. Layer a swag line with a deeper line — contrast creates impact. Examples: 'Too glam to give a damn 💅✨' paired with 'But my standards are non-negotiable 🔐'.",
  },
  {
    q: "What are some one-line attitude bios for Instagram girls?",
    a: "Best one-line attitude bios for Instagram girls: 'She's a lot. You're not ready. 😌' / 'Chaos in heels. 👠🌪️' / 'Plot twist: she was always enough. 🎬' / 'Not your type. Thank God. 💅' — all from our Short Attitude Bios section above.",
  },
  {
    q: "What's the difference between swag and attitude bio for Instagram for girls?",
    a: "A swag bio for Instagram girl focuses on style, confidence in appearance, and effortless coolness — e.g. 'Drip check: immaculate 💧👑'. An attitude bio for Instagram girl is more about inner strength, self-worth, and not tolerating nonsense — e.g. 'She's not cold. She's selective. ❄️'. The best profiles often blend both.",
  },
  {
    q: "How long should an Instagram attitude bio for girls be?",
    a: "Instagram caps bios at 150 characters, but the best attitude bios for girls land between 60–120 characters. That's 2–3 short, impactful lines with line breaks. Shorter bios often feel more confident — you're not over-explaining. One powerful line can outperform a paragraph.",
  },
];

// ─── Related pages for internal linking ──────────────────────────────────────
export const relatedPages: RelatedPage[] = [
  {
    href: "/bios/instagram-stylish-bio",
    title: "Instagram Stylish Bio",
    emoji: "✨",
    description: "500+ stylish bios for all moods with font generator",
    // volume: "110K searches/mo",
  },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    title: "Attitude Bio for Boys",
    emoji: "👑",
    description: "Best attitude & swag bios for boys",
    // volume: "150K+ searches/mo",
  },
  {
    href: "/bios/instagram-bio-for-girls-attitude",
    title: "Attitude Bio for Girls",
    emoji: "👸",
    description: "Queen, swag & savage bios for girls",
    // volume: "100K+ searches/mo",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)",
  description:
    "Find the best attitude bio for Instagram for boy. 96+ savage, king, swag & motivational bios for boys with attitude. Copy in one click.",
  keywords: [
    "attitude bio for instagram",
    "instagram bio for boys attitude",
    "bio for instagram for boy attitude",
    "swag attitude bio for instagram for boy",
    "attitude bio for boys instagram",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "savage-attitude": "pink",
  "king-energy": "mixed",
  "lone-wolf": "purple",
  "swag-attitude": "cyan",
  "silent-killer": "purple",
  "dark-aesthetic": "pink",
  "short-punchy": "cyan",
  "hindi-attitude": "mixed",
};

const categories: ContentCategory[] = boysAttitudeBioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio,
    category: cat.id,
    language: cat.id === "hindi-attitude" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "96+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Attitude Bio",
    titleSecondary: "for Instagram Boy",
    subheading:
      "Pick the best Instagram bio for boys with attitude — savage, king, swag, dark, and motivational phrases that copy instantly.",
    stats: [
      { value: "96+", label: "Attitude Bios" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: attitudeBioTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.desc,
  })),
  faqs: boysFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: relatedPages.map((r) => ({
    href: r.href,
    title: r.title,
    emoji: r.emoji,
    description: r.description,
  })),
  seoIntro: {
    title: "How to Build a High-Attitude Instagram Profile",
    paragraphs: [
      "A strong attitude bio establishes authority, confidence, and uniqueness before someone even scrolls your feed.",
      "Browse 96+ savage, king energy, and lone wolf attitude bios. Tap to copy and stand out instantly.",
    ],
  },
  contentType: "bio",
  accentColor: "purple",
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
    name: "Attitude Bio for Instagram for Boy",
    numberOfItems: categories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: categories
      .flatMap((c) => c.items)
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
  mainEntity: boysFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
