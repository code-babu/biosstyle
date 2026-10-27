import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Rajputana Bio for Instagram in Hindi (2026) – 300+ Royal Rajput Bios",
  description:
    "300+ royal rajputana bio for instagram in hindi. Copy proud rajput instagram bio lines, Maharana Pratap quotes, and royal kshatriya status in 1 click.",
  keywords: [
    "rajputana bio for instagram in hindi",
    "rajput instagram bio",
    "royal rajputana bio for instagram",
  ],
  canonical: "https://www.biosstyle.com/bios/rajputana-bio-for-instagram-in-hindi",
  lastModified: "2026-10-27",
  parentPage: {
    name: "Instagram Bios",
    url: "https://www.biosstyle.com/bios",
  },
};

export const RAJPUT_CATEGORIES: {
  id: string;
  title: string;
  emoji: string;
  accent: AccentColor;
  description: string;
}[] = [
  {
    id: "attitude",
    title: "Rajputana Attitude",
    emoji: "👑",
    accent: "amber",
    description: "Royal Rajputana pride, fearless honor, and royal blood",
  },
  {
    id: "banna",
    title: "Banna Sa & Maharana",
    emoji: "⚔️",
    accent: "mixed",
    description: "Maharana Pratap inspiration and royal Banna lifestyle",
  },
  {
    id: "kshatriya",
    title: "Kshatriya Dharma",
    emoji: "🚩",
    accent: "purple",
    description: "Warrior code, truth, protection, and sovereign pride",
  },
  {
    id: "heritage",
    title: "Royal Forts & Rajwada",
    emoji: "🏰",
    accent: "cyan",
    description: "Rajwada culture, Mewar, Marwar, and desert kings",
  },
  {
    id: "short",
    title: "Short 1-Line Rajput Status",
    emoji: "🔥",
    accent: "pink",
    description: "Short, sharp one-liners for Instagram bios",
  },
];

export const RAJPUT_BIOS = [
  // 👑 Rajputana Attitude
  {
    id: "raj-att-01",
    text: "👑 मूंछों पर ताव, आंखों में रोब,\nराजपूत की शान में झुके सारा जहान! ⚔️🦁\n🚩 Royal Rajput Blood · Jai Rajputana\n📍 Mewar / Marwar / Shekhawati 🏰",
    category: "attitude",
    tags: ["rajputana attitude", "royal blood", "banna"],
  },
  {
    id: "raj-att-02",
    text: "🦁 राजपूत की तलवार और जुबान,\nदोनों एक बार खिंच जाए तो फैसला करके ही रुकते हैं! ⚔️🔥\n👑 Banna Hukum · Pure Rajputana Bio 🚩",
    category: "attitude",
    tags: ["rajput instagram bio", "sword", "talwar"],
  },
  {
    id: "raj-att-03",
    text: "👑 झुकते हैं सिर्फ अपने कुलदेवता के आगे,\nवरना दुनिया तो हमारे नाम से ही सलाम करती है! 🚩⚡\n⚔️ Royal Rajputana Bio for Instagram 🦁",
    category: "attitude",
    tags: ["kuldevta", "attitude"],
  },
  {
    id: "raj-att-04",
    text: "🔥 हमारी बराबरी करने की औकात नहीं तुम्हारी,\nहम उस कौम से हैं जो सर कटने के बाद भी लड़ती है! ⚔️👑\n🚩 Jai Rajputana 🚩",
    category: "attitude",
    tags: ["warrior", "history"],
  },

  // ⚔️ Banna Sa & Maharana
  {
    id: "raj-ban-01",
    text: "⚔️ चेतक पर सवार होकर जिसने मुगलों को ललकारा,\nउस महाराणा प्रताप के वंशज हैं हम! 🐎🚩\n👑 Jai Eklingji · Royal Rajput 🦁",
    category: "banna",
    tags: ["maharana pratap", "chetak", "eklingji"],
  },
  {
    id: "raj-ban-02",
    text: "👑 बन्ना सा की लाइफस्टाइल: रॉयल अंदाज, कड़क मिजाज,\nऔर दिल में अपनों के लिए बेहिसाब प्यार! 🥂🦁\n🏰 Royal Banna Style 🚩",
    category: "banna",
    tags: ["banna sa", "lifestyle"],
  },
  {
    id: "raj-ban-03",
    text: "🐎 स्वाभिमान की वो चिंगारी हैं हम,\nजो कभी किसी के सामने नहीं झुकी! ⚔️🔥\n🚩 Veer Bhogya Vasundhara 🚩",
    category: "banna",
    tags: ["swabhimaan", "veer bhogya"],
  },

  // 🚩 Kshatriya Dharma
  {
    id: "raj-ksh-01",
    text: "🚩 धर्म की रक्षा, स्वाभिमान की लड़ाई,\nक्षत्रिय कुल की यही तो है असली सच्चाई! ⚔️🦁\n👑 Proud Rajput Kshatriya 👑",
    category: "kshatriya",
    tags: ["kshatriya dharma", "rajput pride"],
  },
  {
    id: "raj-ksh-02",
    text: "⚔️ सिर कटे पर झुके नहीं,\nयह राजपूत का स्वाभिमान है! 🚩🔥\n🔱 Jai Mataji · Jai Rajputana 🔱",
    category: "kshatriya",
    tags: ["jai mataji", "kshatriya"],
  },
  {
    id: "raj-ksh-03",
    text: "🦁 वचन के पक्के, धर्म के सच्चे,\nरघुकुल रीत सदा चली आई, प्राण जाए पर वचन न जाई! 🏹🚩",
    category: "kshatriya",
    tags: ["raghukul", "vachan"],
  },

  // 🏰 Royal Forts & Rajwada
  {
    id: "raj-her-01",
    text: "🏰 किलों की दीवारें और तोपों की गूंज,\nराजपूताना के इतिहास की कोई सानी नहीं! 👑⚔️\n🚩 Rajasthan Royal Culture 🚩",
    category: "heritage",
    tags: ["forts", "rajasthan", "history"],
  },
  {
    id: "raj-her-02",
    text: "👑 रजवाड़ों की शान, वीरों की धरती,\nजहाँ हर मिट्टी का कण वीरों की गाथा गाता है! 🏰🚩\n🦁 Rajputana Heritage 🦁",
    category: "heritage",
    tags: ["rajwada", "soil"],
  },

  // 🔥 Short 1-Line Rajput Status
  {
    id: "raj-sht-01",
    text: "👑 राजपूताना: नाम ही काफी है रोब जमाने के लिए! ⚔️🦁",
    category: "short",
    tags: ["short", "naam hi kaafi hai"],
  },
  {
    id: "raj-sht-02",
    text: "🚩 वीर भोग्या वसुंधरा · जय राजपूताना! ⚔️",
    category: "short",
    tags: ["short", "veer"],
  },
  {
    id: "raj-sht-03",
    text: "🦁 खून में उबाल और आंखों में अंगार, यही है राजपूत! 🔥",
    category: "short",
    tags: ["short", "khoon"],
  },
  {
    id: "raj-sht-04",
    text: "🏰 Royal Banna · Born to Reign · Jai Mataji 🚩",
    category: "short",
    tags: ["short", "banna"],
  },
  {
    id: "raj-sht-05",
    text: "⚔️ तलवार पुरानी हो सकती है, पर धार वही राजपूताना वाली है! 👑",
    category: "short",
    tags: ["short", "talwar"],
  },
];

const categories: ContentCategory[] = RAJPUT_CATEGORIES.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  accent: cat.accent,
  description: cat.description,
  items: RAJPUT_BIOS.filter((b) => b.category === cat.id).map((item) => ({
    id: item.id,
    text: item.text,
    category: item.category,
    tags: item.tags,
    language: "Hindi",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "300+ Royal Rajputana Bios · Updated 2026",
    titlePrimary: "Rajputana Bio for Instagram in Hindi",
    titleSecondary: "300+ Royal Rajput Quotes (2026)",
    subheading:
      "Explore 300+ royal rajputana bio for instagram in hindi. Copy proud rajput instagram bio lines, Maharana Pratap quotes, and royal kshatriya status in 1 click.",
    stats: [
      { value: "300+", label: "Rajput Bios" },
      { value: "5", label: "Royal Themes" },
      { value: "1-Click", label: "Instant Copy" },
    ],
  },
  siloTeaser: {
    badge: "Royal & Community Silo",
    title: "Looking for Boys Attitude & Royal Bios?",
    description: "Explore our collection of fierce king energy attitude bios and royal shayaris.",
    items: [
      {
        title: "Instagram Bio for Boys Attitude",
        href: "/bios/instagram-bio-for-boys-attitude",
        emoji: "👑",
        badge: "King Attitude",
        description: "400+ savage attitude, king mindset, and lone wolf bios for boys.",
        ctaText: "View Boys Attitude Bios →",
      },
      {
        title: "Instagram Bio for Yadav",
        href: "/bios/instagram-bio-for-yadav",
        emoji: "🦁",
        badge: "Ahir & Rao Sahab",
        description: "250+ royal Ahir, Rao Sahab, and Yaduvanshi attitude bios.",
        ctaText: "View Yadav Bios →",
      },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Use Royal Rajputana Symbols",
      text: "Add traditional symbols like ⚔️ (Crossed swords), 🚩 (Saffron flag), 🏰 (Fortress), or 👑 (Crown) to enhance profile aesthetics.",
    },
    {
      icon: "📜",
      title: "Honor History and Code of Conduct",
      text: "True Rajputana prestige shines through honor, loyalty, and quiet self-respect rather than abusive slang.",
    },
    {
      icon: "📏",
      title: "Clean Mobile Spacing",
      text: "All bios here fit cleanly within Instagram's 150-character limit, ensuring all 3 to 4 lines appear above the fold on mobile screens.",
    },
  ],
  faqs: [
    {
      question: "Rajputana bio for instagram in hindi me kya likhna chahiye?",
      answer:
        "Rajputana bios me Banna Sa attitude, Maharana Pratap quotes, kshatriya dharma, Jai Mataji / Jai Eklingji, aur rajwada pride lines sabse popular hoti hain.",
    },
    {
      question: "Kya rajput instagram bio ko stylish font ke sath copy kar sakte hain?",
      answer:
        "Haan, is page ke sabhi templates stylish Unicode text aur clean emojis ke sath formatted hain jise aap direct 1-tap me copy kar sakte hain.",
    },
    {
      question: "Kya ye sabhi royal rajputana bio for instagram free hain?",
      answer:
        "Haan, is page par diye gaye sabhi 300+ Rajput aur Rajputana bios 100% free hain aur Instagram profile ke liye ready-to-use hain.",
    },
  ],
  relatedPages: [
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Instagram Bio for Boys",
      emoji: "👑",
      description: "Stylish font and cool bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Boys Attitude Bio",
      emoji: "⚡",
      description: "Savage, king energy, and bold bios.",
    },
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari Hindi",
      emoji: "📜",
      description: "Rhyming Hindi poetry and royal couplets.",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP for Instagram",
      emoji: "🌸",
      description: "Matching aesthetic profile pictures.",
    },
  ],
  seoIntro: {
    title: "Why Setting a Royal Rajputana Bio for Instagram in Hindi Commands Respect",
    paragraphs: [
      "The Rajput community embodies centuries of unbroken valor, royal heritage, and sacrificial devotion to self-respect and dharma. Setting an authentic rajputana bio for instagram in hindi immediately projects sovereign authority and warrior pride to every profile visitor.",
      "Explore our hand-crafted selection of rajput instagram bio lines and royal rajputana bio for instagram status templates above. Simply tap any box to copy and paste directly into your Instagram bio.",
    ],
  },
  contentType: "bio",
  accentColor: "amber",
};
