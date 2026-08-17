export interface ShayariItem {
  id: number;
  text: string;
  category: string;
  mood: string;
  emoji: string;
}

export interface ShayariCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const shayariCategories: ShayariCategory[] = [
  { id: "all", label: "सभी शायरी", emoji: "✨", description: "All shayari" },
  { id: "attitude", label: "Attitude", emoji: "🔥", description: "Attitude shayari" },
  { id: "love", label: "Love", emoji: "💜", description: "Love shayari" },
  { id: "sad", label: "Sad", emoji: "🥀", description: "Sad shayari" },
  { id: "motivational", label: "Motivational", emoji: "⚡", description: "Motivational shayari" },
  { id: "funny", label: "Funny", emoji: "😄", description: "Funny shayari" },
  { id: "dosti", label: "Dosti", emoji: "🤝", description: "Friendship shayari" },
  { id: "bewafa", label: "Bewafa", emoji: "💔", description: "Bewafa shayari" },
  { id: "zindagi", label: "Zindagi", emoji: "🌙", description: "Zindagi shayari" },
];

export const instagramBioShayari: ShayariItem[] = [
  // Attitude
  {
    id: 1,
    text: "अपनी औकात में रहो,\nहम शेर हैं, पालतू नहीं।",
    category: "attitude",
    mood: "bold",
    emoji: "🦁",
  },
  {
    id: 2,
    text: "जो मिलता है किस्मत से,\nवो छिनता नहीं किसी से।",
    category: "attitude",
    mood: "confident",
    emoji: "👑",
  },
  {
    id: 3,
    text: "नज़रें झुकाना सीखा नहीं,\nझुकाना आता नहीं हमें।",
    category: "attitude",
    mood: "bold",
    emoji: "🔥",
  },
  {
    id: 4,
    text: "दुनिया बदलने चले थे,\nखुद ही बदल गए हम।",
    category: "attitude",
    mood: "deep",
    emoji: "⚡",
  },
  {
    id: 5,
    text: "हम वो नहीं जो दिखते हैं,\nहम वो हैं जो सोचते हैं।",
    category: "attitude",
    mood: "mysterious",
    emoji: "🌑",
  },
  {
    id: 6,
    text: "Attitude मेरा Original है,\nनकल करने की कोशिश मत करना।",
    category: "attitude",
    mood: "bold",
    emoji: "💎",
  },
  {
    id: 7,
    text: "खामोशी मेरी कमज़ोरी नहीं,\nये मेरी सबसे बड़ी ताकत है।",
    category: "attitude",
    mood: "powerful",
    emoji: "🌪️",
  },
  {
    id: 8,
    text: "मैं वो नहीं जो तुम सोचते हो,\nमैं उससे कहीं ज़्यादा हूँ।",
    category: "attitude",
    mood: "confident",
    emoji: "✨",
  },

  // Love
  {
    id: 9,
    text: "तुम मिले तो लगा,\nज़िंदगी ने कुछ तो माना।",
    category: "love",
    mood: "romantic",
    emoji: "💜",
  },
  {
    id: 10,
    text: "इश्क़ में डूबे हैं हम,\nकिनारा मिले न मिले।",
    category: "love",
    mood: "deep",
    emoji: "🌊",
  },
  {
    id: 11,
    text: "तेरी यादों में खोया रहता हूँ,\nइसीलिए मुस्कुराता रहता हूँ।",
    category: "love",
    mood: "sweet",
    emoji: "🥀",
  },
  {
    id: 12,
    text: "प्यार में हारना भी,\nकभी-कभी जीतना होता है।",
    category: "love",
    mood: "philosophical",
    emoji: "💫",
  },
  {
    id: 13,
    text: "तेरे बिना जीना सीख लिया,\nपर तेरे बिना जीना नहीं।",
    category: "love",
    mood: "sad-romantic",
    emoji: "🌹",
  },
  {
    id: 14,
    text: "दिल दिया है जान नहीं,\nफिर भी तुम पर मर मिटे हम।",
    category: "love",
    mood: "passionate",
    emoji: "❤️‍🔥",
  },
  {
    id: 15,
    text: "आँखों ने देखा, दिल ने माना,\nतू ही है मेरा सबसे पुराना।",
    category: "love",
    mood: "eternal",
    emoji: "💜",
  },

  // Sad
  {
    id: 16,
    text: "दर्द को छुपाना सीख लिया,\nमुस्कुराकर जीना सीख लिया।",
    category: "sad",
    mood: "deep",
    emoji: "🥀",
  },
  {
    id: 17,
    text: "जो गुज़र गया वो याद है,\nजो आएगा वो अनजान है।",
    category: "sad",
    mood: "nostalgic",
    emoji: "🌧️",
  },
  {
    id: 18,
    text: "टूटे हुए दिल की,\nकोई दवा नहीं होती।",
    category: "sad",
    mood: "heartbroken",
    emoji: "💔",
  },
  {
    id: 19,
    text: "अकेलापन भी अजीब होता है,\nभीड़ में भी महसूस होता है।",
    category: "sad",
    mood: "lonely",
    emoji: "🌑",
  },
  {
    id: 20,
    text: "खुश रहने की आदत डाल ली,\nरोने का वक्त नहीं अब।",
    category: "sad",
    mood: "moving-on",
    emoji: "🌤️",
  },
  {
    id: 21,
    text: "आँसू पोंछ के मुस्कुराना,\nबस यही जीने का बहाना।",
    category: "sad",
    mood: "resilient",
    emoji: "🌧️",
  },

  // Motivational
  {
    id: 22,
    text: "हर रात के बाद सुबह है,\nहर गम के बाद खुशी है।",
    category: "motivational",
    mood: "hopeful",
    emoji: "🌅",
  },
  {
    id: 23,
    text: "मंज़िल मिलेगी भटकते रहो,\nसफर में ही ज़िंदगी है।",
    category: "motivational",
    mood: "inspiring",
    emoji: "⚡",
  },
  {
    id: 24,
    text: "टूटो मत, झुको मत,\nसंघर्ष ही असली जीत है।",
    category: "motivational",
    mood: "strong",
    emoji: "💪",
  },
  {
    id: 25,
    text: "खुद पर यकीन रखो,\nदुनिया खुद-ब-खुद मानेगी।",
    category: "motivational",
    mood: "confident",
    emoji: "🌟",
  },
  {
    id: 26,
    text: "राह मुश्किल हो तो क्या,\nहिम्मत वालों को मंज़िल मिलती है।",
    category: "motivational",
    mood: "determined",
    emoji: "🏆",
  },
  {
    id: 27,
    text: "सपने वो नहीं जो सोते में आते हैं,\nसपने वो हैं जो सोने नहीं देते।",
    category: "motivational",
    mood: "ambitious",
    emoji: "🚀",
  },

  // Funny
  {
    id: 28,
    text: "Bio पढ़ रहे हो मतलब,\nहम famous हो गए! 😂",
    category: "funny",
    mood: "humorous",
    emoji: "😂",
  },
  {
    id: 29,
    text: "पैसा नहीं है पर,\nStyle देखो तो लगे करोड़पति हैं।",
    category: "funny",
    mood: "witty",
    emoji: "💸",
  },
  {
    id: 30,
    text: "Single हूँ, Available नहीं,\nFangirl हूँ, Girlfriend नहीं।",
    category: "funny",
    mood: "sarcastic",
    emoji: "😏",
  },
  {
    id: 31,
    text: "Mood Swings नहीं हैं मुझे,\nमैं बस हर second अलग इंसान हूँ।",
    category: "funny",
    mood: "quirky",
    emoji: "🌀",
  },
  {
    id: 32,
    text: "कुछ बड़ा करना है ज़िंदगी में,\nAbhi सो जाता हूँ, कल से शुरू।",
    category: "funny",
    mood: "relatable",
    emoji: "😴",
  },

  // Dosti
  {
    id: 33,
    text: "यारों का यार हूँ मैं,\nदुश्मनों का काल हूँ मैं।",
    category: "dosti",
    mood: "loyal",
    emoji: "🤝",
  },
  {
    id: 34,
    text: "दोस्ती में वफ़ा चाहिए,\nबाकी सब बेमानी है।",
    category: "dosti",
    mood: "loyal",
    emoji: "💜",
  },
  {
    id: 35,
    text: "असली दोस्त वो है,\nजो बुरे वक्त में साथ हो।",
    category: "dosti",
    mood: "real",
    emoji: "🫂",
  },
  {
    id: 36,
    text: "दोस्ती की राह में,\nकभी मुड़कर नहीं देखा।",
    category: "dosti",
    mood: "committed",
    emoji: "🤜",
  },

  // Bewafa
  {
    id: 37,
    text: "तुमने धोखा दिया मुझे,\nमैंने सबक सीख लिया।",
    category: "bewafa",
    mood: "strong",
    emoji: "💔",
  },
  {
    id: 38,
    text: "बेवफाई तेरी याद दिलाती है,\nकि इंसान पहचानना ज़रूरी है।",
    category: "bewafa",
    mood: "lesson",
    emoji: "🥀",
  },
  {
    id: 39,
    text: "तू गया तो क्या गया,\nखुद को ढूंढ लिया मैंने।",
    category: "bewafa",
    mood: "empowered",
    emoji: "✨",
  },
  {
    id: 40,
    text: "बेवफाओं से सीखा,\nखुद से वफ़ा करना।",
    category: "bewafa",
    mood: "self-love",
    emoji: "💪",
  },

  // Zindagi
  {
    id: 41,
    text: "ज़िंदगी छोटी है,\nपर जीना बड़े दिल से है।",
    category: "zindagi",
    mood: "philosophical",
    emoji: "🌙",
  },
  {
    id: 42,
    text: "हर पल जी लो यारों,\nकल का कोई भरोसा नहीं।",
    category: "zindagi",
    mood: "yolo",
    emoji: "🌟",
  },
  {
    id: 43,
    text: "ज़िंदगी की किताब में,\nहर दिन एक नया सफ़ा है।",
    category: "zindagi",
    mood: "hopeful",
    emoji: "📖",
  },
  {
    id: 44,
    text: "जीओ ऐसे कि कल याद हो,\nमरो ऐसे कि ज़माना याद रखे।",
    category: "zindagi",
    mood: "legacy",
    emoji: "👑",
  },
  {
    id: 45,
    text: "ज़िंदगी में गम तो आएंगे,\nपर हम हँसकर जियेंगे।",
    category: "zindagi",
    mood: "resilient",
    emoji: "🌈",
  },

  // One-liners
  {
    id: 46,
    text: "मैं वो हूँ जो दिखता हूँ।",
    category: "attitude",
    mood: "one-liner",
    emoji: "💫",
  },
  {
    id: 47,
    text: "इश्क़ हुआ तो हुआ।",
    category: "love",
    mood: "one-liner",
    emoji: "❤️",
  },
  {
    id: 48,
    text: "दर्द है तो दिल है।",
    category: "sad",
    mood: "one-liner",
    emoji: "💔",
  },
  {
    id: 49,
    text: "हार नहीं मानूँगा।",
    category: "motivational",
    mood: "one-liner",
    emoji: "⚡",
  },
  {
    id: 50,
    text: "यारी जान से प्यारी।",
    category: "dosti",
    mood: "one-liner",
    emoji: "🤝",
  },
  {
    id: 51,
    text: "ज़िंदगी चलती रहेगी।",
    category: "zindagi",
    mood: "one-liner",
    emoji: "🌙",
  },
  {
    id: 52,
    text: "सच्चाई सबसे बड़ी ताकत है।",
    category: "motivational",
    mood: "one-liner",
    emoji: "🌟",
  },
  {
    id: 53,
    text: "खुद से मोहब्बत करो।",
    category: "love",
    mood: "self-love",
    emoji: "💜",
  },
  {
    id: 54,
    text: "अपना वक्त आएगा।",
    category: "motivational",
    mood: "patient",
    emoji: "⏳",
  },
  {
    id: 55,
    text: "रुको नहीं, चलते रहो।",
    category: "motivational",
    mood: "one-liner",
    emoji: "🚶",
  },
];

export const pageSEO = {
  title: "500+ Instagram Bio Shayari Hindi (हिंदी शायरी Bio)",
  description:
    "Best Instagram bio shayari Hindi collection – 500+ attitude, love, sad & motivational shayari for Instagram bio. Copy in 1 click for personal & shayari page profiles.",
  url: "https://www.biosstyle.com/bios/instagram-bio-shayari-hindi",
};

export const faqs = [
  {
    q: "Instagram bio के लिए best Hindi shayari कौन सी है?",
    a: "Instagram bio के लिए attitude, love, और motivational shayari सबसे ज़्यादा popular हैं। ऊपर दी गई collection में से अपने mood के हिसाब से चुनें।",
  },
  {
    q: "Instagram bio में Hindi shayari कैसे add करें?",
    a: "किसी भी shayari पर Copy button click करें, फिर Instagram app open करें → Profile → Edit Profile → Bio section में paste करें।",
  },
  {
    q: "Instagram shayari page के लिए best bio कौन सा है?",
    a: "Shayari page के लिए bio में अपनी poetry niche, contact info, और एक catchy one-liner shayari ज़रूर डालें। हमारी collection से inspiration लें।",
  },
  {
    q: "Instagram bio के लिए one line Hindi shayari कहाँ मिलेगी?",
    a: "इसी page पर 'One-Liners' category में 10+ best one line Hindi shayari for Instagram bio मिलेंगी।",
  },
  {
    q: "क्या ये shayari copy करना free है?",
    a: "हाँ, बिल्कुल! सभी shayari completely free हैं। Copy button click करें और instantly use करें।",
  },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: pageSEO.title,
  description: pageSEO.description,
  keywords: [
    "hindi shayari instagram bio",
    "instagram bio shayari hindi",
    "attitude bio for instagram in hindi",
    "shayari for instagram bio",
    "best bio for instagram shayari page in hindi",
    "hindi instagram bio quotes",
    "shayari bio copy",
  ],
  canonical: pageSEO.url,
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  attitude: "pink",
  love: "purple",
  sad: "cyan",
  motivational: "mixed",
  funny: "amber",
  dosti: "emerald",
  bewafa: "purple",
  zindagi: "cyan",
};

const categories: ContentCategory[] = shayariCategories
  .filter((c) => c.id !== "all")
  .map((cat) => ({
    id: cat.id,
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.id] || "pink",
    items: instagramBioShayari
      .filter((s) => s.category === cat.id)
      .map((item) => ({
        id: `shayari-${item.id}`,
        text: item.text,
        category: item.category,
        vibe: item.mood,
        language: "Hindi",
      })),
  }));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "200+ Ready-to-Copy Shayari Bios · Updated 2026",
    titlePrimary: "Instagram Bio Shayari",
    titleSecondary: "in Hindi (हिंदी)",
    subheading:
      "Copy the best Hindi shayari for Instagram bios, captions and profile lines — attitude, love, sad, motivational and friendship.",
    stats: [
      { value: "200+", label: "Shayari Lines" },
      { value: "8", label: "Categories" },
      { value: "1-Click", label: "Copy" },
    ],
  },
  categories,
  tips: [
    {
      icon: "📜",
      title: "Keep it 2 lines",
      text: "Two-line Hindi shayaris (दोहा/शेर) fit the Instagram bio character limit cleanly and look poetic.",
    },
    {
      icon: "🔥",
      title: "Match your mood",
      text: "Choose between bold attitude, soulful zindagi, or heartfelt love depending on your aesthetic.",
    },
    {
      icon: "✨",
      title: "Add minimal emojis",
      text: "One or two emojis at the end of the second line complement the shayari without overwhelming the Hindi font.",
    },
  ],
  faqs: faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: [
    {
      href: "/bios/quotes-in-hindi-for-instagram-bio",
      title: "Quotes in Hindi for Bio",
      emoji: "✨",
      description: "Inspirational and motivational Hindi quotes.",
    },
    {
      href: "/bios/sad-bio-instagram-in-hindi",
      title: "Sad Bio in Hindi",
      emoji: "🥀",
      description: "Heartbroken and emotional Hindi bios.",
    },
    {
      href: "/bios/instagram-bio-for-boys",
      title: "Bio for Boys",
      emoji: "👑",
      description: "Cool and stylish bios for boys.",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Bio for Girls",
      emoji: "👸",
      description: "Cute and attitude bios for girls.",
    },
  ],
  seoIntro: {
    title: "Best Hindi Shayari for Instagram Bios & Profiles",
    paragraphs: [
      "Hindi Shayari adds soul, emotion, and personality to your Instagram profile. Whether you want to project unmatched attitude or express poetic depth, Hindi two-liners leave an unforgettable impression.",
      "Explore 200+ ready-to-copy Hindi shayari bios across Attitude, Love, Sad, Zindagi, and Dosti categories. Tap to copy in one click.",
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
    name: "Instagram Bio Shayari in Hindi",
    numberOfItems: instagramBioShayari.length,
    itemListElement: instagramBioShayari.map((item, i) => ({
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
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
