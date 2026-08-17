export type CaptionCategory = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  captions: string[];
};

export type SubPage = {
  href: string;
  title: string;
  emoji: string;
  description: string;
  gradient?: string;
};

export const traditionalCaptionCategories: CaptionCategory[] = [
  {
    id: "traditional-look",
    title: "Traditional Look Captions",
    emoji: "🌸",
    description: "Captions for traditional look for girl — ethnic, cultural & Desi vibes",
    captions: [
      "Rooted in tradition. Reaching for the sky. 🌸🌿",
      "Ethnicity is my aesthetic — traditional look on point. 🪔✨",
      "She wears her culture like a crown. 👑",
      "Traditional look, modern mindset, timeless grace. 🌺",
      "Where heritage meets pure elegance and Desi pride. 🏛️",
      "Old world charm. New world dreams. 🌍",
      "Desi look, jhumka beats, and a million-dollar smile. ✨",
      "She's a living piece of art in ethnic attire. 🎨",
      "Draped in legacy and effortless cultural beauty. 🪔",
      "The richness of tradition in every single thread. 🧵",
      "Culture is never just clothing. It's identity. 🌸",
      "She carries history beautifully with festive grace. 📜",
      "Born with roots. Growing with wings. 🌿🦋",
      "When in doubt, wear traditional and let grace speak. 💫",
    ],
  },
  {
    id: "saree-captions",
    title: "Saree Captions",
    emoji: "🥻",
    description: "Saree captions for Instagram for girl — elegant, royal & cultural",
    captions: [
      "Six yards of grace and a thousand yards of confidence. 🥻✨",
      "A saree is not just a garment. It's a feeling. 🌸",
      "Draped in six yards of pure magic and elegance. 🪄",
      "She wore a saree and the world paid attention. 👁️",
      "Tradition wrapped in silk, jhumkas, and starlight. ✨",
      "Nothing quite matches the unmatched power of a saree drape. 🥻",
      "She's every bit as grand as her saree. 👸",
      "The saree never goes out of style — it is eternal beauty. 🌺",
      "Old soul. Silk saree. Timeless elegance. ♾️",
      "She twirled in six yards and the whole world paused. 🌀",
      "Grace in six yards and a whole lot of royal attitude. 💅",
      "Saree, not sorry. 🥻😏",
      "Saree vibes: subtle, sophisticated, and striking. 🥻💖",
    ],
  },
  {
    id: "lehenga-captions",
    title: "Lehenga Captions",
    emoji: "🌺",
    description: "Lehenga captions for Instagram for girl",
    captions: [
      "Feeling like royalty one flare at a time. 👸🌺",
      "She twirled and forgot every problem she had. 🌀",
      "The lehenga or the girl — you choose where to look. 😏",
      "Draped in tradition. Drenched in confidence. ✨",
      "Every thread tells a story. 🧵📖",
      "Festive mood: activated. 🎊",
      "She's a celebration dressed as a person. 🎉",
      "Embroidered dreams and golden hems. ✨🌸",
      "When the lehenga matches the energy. 💫",
      "Colors as bright as her future. 🎨",
      "She's not at the wedding. She is the event. 💃",
      "Twirl like nobody's watching. Dance like everyone is. 🌀💃",
    ],
  },
  {
    id: "suit-captions",
    title: "Suit & Salwar Captions",
    emoji: "🪔",
    description: "Caption for suit girl for Instagram — suits and salwar kameez",
    captions: [
      "Desi at heart. Diva by choice. 🪔💅",
      "She's a salwar kameez kind of girl in the best way. 🌸",
      "Simplicity is her superpower. ✦",
      "Elegance doesn't need embellishment. 🌿",
      "Ethnic wear, royal flair. 👑",
      "She wears her culture like it's couture. 🎨",
      "Traditional roots. Modern moves. 🌿🚀",
      "The dupatta does the talking. 💬",
      "Dressed in comfort. Draped in charm. 🌺",
      "Simple outfit. Complicated girl. 😏",
      "When the kurta matches the vibe perfectly. ✨",
      "She never needs sequins to shine. ⭐",
    ],
  },
  {
    id: "navratri-garba",
    title: "Navratri & Garba Captions",
    emoji: "🎉",
    description: "Navratri captions for Instagram for girl — garba and festival",
    captions: [
      "Garba nights and goddess vibes. 🌸🎉",
      "She dances like the Goddess herself is watching. 💃",
      "Nine nights. Infinite memories. 🌙✨",
      "Chaniya choli and a whole lot of energy. 🎊",
      "Navratri is not just a festival. It's a feeling. 🙏",
      "She twirled and the stars rearranged. 🌟",
      "Dancing for joy. Dressing for the divine. 🪔",
      "Garba queen reporting for duty. 👸💃",
      "The dandiya did the talking. 🥢✨",
      "Festival mode. Fully activated. 🎉🎊",
      "When you dress for Navratri and you feel like Durga. 🙏",
      "Nine nights of magic. One lifetime of memories. 🌙",
    ],
  },
  {
    id: "diwali-captions",
    title: "Diwali Captions",
    emoji: "🪔",
    description: "Diwali captions for Instagram for girl — festival of lights",
    captions: [
      "She's the light this Diwali. 🪔✨",
      "Dressed in festive dreams and firelight. 🪔",
      "Diwali: because the world needed more light. 💡🌟",
      "She sparkles brighter than the diyas. ✨🪔",
      "Festival of lights. Festival of her. 🪔💛",
      "Mithai, diyas, and main character energy. 🎊",
      "May your Diwali be as bright as her smile. 😊🪔",
      "Light > darkness. Always. 🪔",
      "This Diwali she chose joy. Loudly. 🎉",
      "Diya lit. Heart full. Outfit immaculate. 🪔💅",
      "She shines year-round but Diwali hits different. ✨",
      "Lakshmi energy this Diwali. 🙏✨",
    ],
  },
  {
    id: "eid-captions",
    title: "Eid Captions",
    emoji: "🌙",
    description: "Eid captions for Instagram for girl",
    captions: [
      "Eid Mubarak from her to yours. 🌙✨",
      "New outfit. Full heart. Eid blessings. 🎊",
      "She shines every day. Eid just makes it official. 💫",
      "Dressed in gratitude and good fabric. 🌸",
      "May this Eid bring you everything you prayed for. 🙏🌙",
      "Eid girl era. Living it fully. ✨",
      "Festive heart. Designer look. Pure joy. 💎",
      "The crescent moon saw her and smiled. 🌙",
      "Blessings and good outfits — the Eid combo. 🎊💅",
      "She makes every occasion feel sacred. 🙏",
      "Eid light looks good on everyone. Looks best on her. 🌙✨",
      "Grateful, glowing, and dressed for the occasion. 🌸",
    ],
  },
  {
    id: "outfit-captions",
    title: "Outfit Captions for Girls",
    emoji: "👗",
    description: "Outfit captions for Instagram for girl — all outfits",
    captions: [
      "Outfit check: passed with honors. 👗✅",
      "She dresses the way she wants to feel. 💫",
      "When the outfit does the talking. 👗💬",
      "Styled by mood. Approved by mirror. 🪞",
      "This isn't just an outfit. It's a statement. 📣",
      "She spent 20 minutes on this outfit and it shows. 💅",
      "Dressed to impress exactly one person: herself. 🪞",
      "Every outfit is a costume for the character she's becoming. 🎭",
      "She doesn't follow fashion. She leads it. 👗📐",
      "Today's forecast: 100% that outfit. 🌤️",
      "Getting dressed is her first creative act of the day. 🎨",
      "The look was giving what it was supposed to give. ✅",
    ],
  },
  {
    id: "black-dress",
    title: "Black Dress Captions",
    emoji: "🖤",
    description: "Black dress caption for Instagram for girl",
    captions: [
      "Black is not a color. It's an attitude. 🖤",
      "She wore black and the whole world went quiet. 🌑",
      "All black everything. All confidence always. 🖤💅",
      "LBD: the answer to every question. 👗🖤",
      "Black dress. Red lips. Game over. 💋",
      "Darkness suits her in the most beautiful way. 🌑✨",
      "Simple. Powerful. Black. ✦",
      "In her little black dress and absolutely that girl. 🖤",
      "She's the girl your mother warned you about. Black dress and all. 😏",
      "Monochrome queen. Always. 👑🖤",
      "Black never goes out of style. Neither does she. ♾️",
      "Everything clicked when she wore black. 📸🖤",
    ],
  },
];

export const captionTips = [
  {
    icon: "🪝",
    title: "Hook First, Always",
    desc: "The first line of your caption is what Instagram shows before 'more'. Make it impossible to ignore — a question, a bold statement, or an emoji that stops the scroll.",
  },
  {
    icon: "↵",
    title: "Use Line Breaks",
    desc: "Space is your best friend. Breaking captions into short lines makes them feel intentional, readable, and visual — especially on mobile.",
  },
  {
    icon: "😤",
    title: "Match Your Mood",
    desc: "Don't use a cute caption on an attitude photo or vice versa. The best Instagram captions for girls feel like a natural extension of the image — not an afterthought.",
  },
  {
    icon: "#️⃣",
    title: "Hashtags at the End",
    desc: "Keep hashtags at the very end or in the first comment. Mix 3–5 niche hashtags with 2–3 broader ones for maximum reach without looking spammy.",
  },
  {
    icon: "📏",
    title: "Short vs Long",
    desc: "Short captions work brilliantly for selfies and fashion posts. Longer captions outperform for storytelling, travel, and emotional posts. Know which type of post you're writing for.",
  },
  {
    icon: "✦",
    title: "Emojis as Punctuation",
    desc: "Treat emojis like visual punctuation — one or two at the end of a line, not scattered randomly. This keeps captions looking polished instead of chaotic.",
  },
];

export const traditionalFaqs = [
  {
    q: "What are the best traditional look captions for Instagram for girls?",
    a: "Best traditional look captions for Instagram for girl: 'She wears her culture like a crown 👑', 'Six yards of grace and a thousand yards of confidence 🥻✨', 'Rooted in tradition. Reaching for the sky 🌸'. These captions resonate because they honor the outfit while celebrating the person wearing it.",
  },
  {
    q: "What should I caption my saree photo on Instagram?",
    a: "For a saree Instagram caption: 'Saree, not sorry 🥻😏' (playful), 'Draped in six yards of pure magic 🪄' (elegant), 'She wore a saree and the world paid attention 👁️' (powerful). Choose based on your photo's energy — playful, elegant, or commanding.",
  },
  {
    q: "What are good Diwali captions for Instagram for girls?",
    a: "Top Diwali captions for Instagram for girl: 'She's the light this Diwali 🪔✨', 'Diya lit. Heart full. Outfit immaculate 🪔💅', 'She shines year-round but Diwali hits different ✨'. These captions work because they weave the festival's spirit into a personal, confident caption.",
  },
  {
    q: "What are captions for Navratri garba photos?",
    a: "Best Navratri captions for Instagram for girl: 'Garba nights and goddess vibes 🌸🎉', 'She dances like the Goddess herself is watching 💃', 'Nine nights. Infinite memories 🌙✨'. These are high-performing captions because Navratri content already has built-in emotional resonance.",
  },
];

export const subPages: SubPage[] = [
  {
    href: "/captions/instagram-captions-for-girls-attitude",
    title: "Attitude Captions for Girls",
    emoji: "😤",
    description: "Savage, queen energy, killing & dark aesthetic captions",
    gradient: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
  },
  {
    href: "/captions/instagram-captions-for-girls-traditional",
    title: "Traditional Captions for Girls",
    emoji: "🥻",
    description: "Saree, lehenga, Navratri, Diwali & outfit captions",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "150+ Traditional Look Captions for Instagram (Girls)",
  description:
    "150+ best traditional look captions for Instagram for girls. Saree, kurti, lehenga, Diwali, Navratri & ethnic outfit captions ready to copy in 1 click.",
  keywords: [
    "traditional captions for instagram for girl",
    "captions for traditional look for girl",
    "traditional look captions for instagram for girl",
    "saree captions for instagram",
    "caption for traditional look for girl",
    "kurti captions for instagram for girl",
    "lehenga captions for instagram for girl",
  ],
  canonical: "https://www.biosstyle.com/captions/instagram-captions-for-girls-traditional",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "traditional-look": "pink",
  "saree-captions": "pink",
  "kurti-captions": "amber",
  "suit-captions": "purple",
  "lehenga-captions": "pink",
  "navratri-captions": "amber",
  "diwali-captions": "amber",
  "eid-captions": "emerald",
  "outfit-captions": "purple",
  "black-dress": "purple",
};

const categories: ContentCategory[] = traditionalCaptionCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.captions.map((caption, index) => ({
    id: `trad-cap-${cat.id}-${index + 1}`,
    text: caption,
    category: cat.id,
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Traditional & Ethnic Captions · Updated 2026",
    titlePrimary: "Traditional Captions",
    titleSecondary: "for Instagram Girls",
    subheading:
      "Find the perfect traditional look caption for your saree, kurti, lehenga, Diwali, and festive photos — copy in one click.",
    stats: [
      { value: "100+", label: "Traditional Lines" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: captionTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.desc,
  })),
  faqs: traditionalFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: subPages.map((s) => ({
    href: s.href,
    title: s.title,
    emoji: s.emoji,
    description: s.description,
  })),
  seoIntro: {
    title: "Celebrate Ethnic Elegance with Traditional Captions",
    paragraphs: [
      "There is unmatched grace in wearing traditional attire — whether it's a six-yard saree, a vibrant Navratri chaniya choli, or an elegant Diwali suit.",
      "Explore 100+ traditional and ethnic look captions across Saree, Kurti, Lehenga, Diwali, Eid, and festive celebrations. Copy in one tap.",
    ],
  },
  contentType: "caption",
  accentColor: "pink",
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
    name: "Traditional Captions for Instagram for Girl",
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
  mainEntity: traditionalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
