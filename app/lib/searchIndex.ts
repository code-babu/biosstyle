import {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  INSTA_HIJAB_DP,
  AESTHETIC_DP_FOR_INSTAGRAM,
  SAD_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
  INSTA_DP_FOR_BOYS,
} from "@/dp/data";

export interface SearchResultItem {
  id: string;
  type: "bio" | "caption" | "username" | "dp";
  text: string;
  category: string;
  tags?: string[];
  meaning?: string;
  translation?: string;
  href: string;
  imageUrl?: string;
}

// Curated comprehensive cross-pillar search dataset
export const SEARCH_INDEX: SearchResultItem[] = [
  // ── BIO SAMPLES ──
  {
    id: "s-bio-1",
    type: "bio",
    text: "👑 Born to rule · zero competition · silence is my attitude ⚡",
    category: "Attitude Bio for Boys",
    tags: ["attitude", "boy", "king", "savage"],
    href: "/bios/instagram-bio-for-boys-attitude",
  },
  {
    id: "s-bio-2",
    type: "bio",
    text: "✨ Living in my own fairytale · sweet with a pinch of savage 🌸",
    category: "Bio for Girls",
    tags: ["girl", "cute", "aesthetic", "princess"],
    href: "/bios/instagram-bio-for-girls",
  },
  {
    id: "s-bio-3",
    type: "bio",
    text: "🦋 Soft heart · fierce mind · brave spirit · living authentically ✨",
    category: "Girls Attitude",
    tags: ["attitude", "queen", "classy", "girl"],
    href: "/bios/instagram-bio-for-girls-attitude",
  },
  {
    id: "s-bio-4",
    type: "bio",
    text: "🔥 खुद की पहचान खुद बनाते हैं · शेरों का कोई दौर नहीं होता 🦁",
    category: "Hindi Shayari Bio",
    tags: ["hindi", "shayari", "attitude", "sher"],
    href: "/bios/instagram-bio-shayari-hindi",
  },
  {
    id: "s-bio-5",
    type: "bio",
    text: "💎 VIP Official Account · Hustle in silence · Success makes noise 🚀",
    category: "Bio for Boys",
    tags: ["vip", "boy", "king", "hustle"],
    href: "/bios/instagram-bio-for-boys",
  },
  {
    id: "s-bio-6",
    type: "bio",
    text: "🌙 Lost in 2 AM thoughts · poetry in soul · rainy memories 🌧️",
    category: "Sad Bio in Hindi",
    tags: ["sad", "hindi", "broken", "emotional"],
    href: "/bios/sad-bio-instagram-in-hindi",
  },
  {
    id: "s-bio-7",
    type: "bio",
    text: "⚡ 𝓒𝓵𝓪𝓼𝓼𝔂 & 𝓕𝓪𝓫𝓾𝓵𝓸𝓾𝓼 · Aesthetic Mindset · 100% Authentic ✨",
    category: "Stylish Bio",
    tags: ["stylish", "font", "aesthetic", "cool"],
    href: "/bios/instagram-stylish-bio",
  },
  {
    id: "s-bio-8",
    type: "bio",
    text: "🇳🇵 हिमालको काखबाट · स्वाभिमान मेरो पहिचान 🏔️",
    category: "Nepali Bio",
    tags: ["nepali", "swag", "attitude"],
    href: "/bios/nepali-bio-for-instagram",
  },
  {
    id: "s-bio-9",
    type: "bio",
    text: "🌟 जीवन एक यात्रा हो · हाँसो नै सुन्दरता 🌸",
    category: "Nepali Bio",
    tags: ["nepali", "life", "positive"],
    href: "/bios/nepali-bio-for-instagram",
  },
  {
    id: "s-bio-10",
    type: "bio",
    text: "🔥 Attitude is my signature · classy yet savage · don't copy my vibe 💅",
    category: "Swag Girls Bio",
    tags: ["swag", "girl", "attitude", "savage"],
    href: "/bios/instagram-bio-for-girls-attitude",
  },

  // ── CAPTION SAMPLES ──
  {
    id: "s-cap-1",
    type: "caption",
    text: "Chasing golden hour and soft morning dreams 🌅✨",
    category: "Aesthetic Captions",
    tags: ["aesthetic", "sunset", "golden hour", "vibes"],
    href: "/captions/aesthetic-captions-for-instagram",
  },
  {
    id: "s-cap-2",
    type: "caption",
    text: "Six yards of pure grace and endless elegance 🌸🥻",
    category: "Saree & Traditional Captions",
    tags: ["saree", "traditional", "ethnic", "girl"],
    href: "/captions/instagram-captions-for-girls-traditional",
  },
  {
    id: "s-cap-3",
    type: "caption",
    text: "You are my favorite notification and my safest place 💑✨",
    category: "Couple Captions",
    tags: ["couple", "love", "romantic", "cute"],
    href: "/captions/instagram-captions-for-couples",
  },
  {
    id: "s-cap-4",
    type: "caption",
    text: "Throwing sass like confetti · Queen with high standards 👑💅",
    category: "Girls Attitude Captions",
    tags: ["attitude", "girl", "savage", "queen"],
    href: "/captions/instagram-captions-for-girls-attitude",
  },
  {
    id: "s-cap-5",
    type: "caption",
    text: "Falling in love with the woman I am becoming 🌸💖",
    category: "Self Love Captions",
    tags: ["self love", "confidence", "empowerment"],
    href: "/captions/self-love-captions-for-instagram",
  },
  {
    id: "s-cap-6",
    type: "caption",
    text: "खुद से प्यार करना सबसे बड़ी ताक़त है 🌸✨",
    category: "Self Love in Hindi",
    tags: ["self love", "hindi", "motivation"],
    href: "/captions/self-love-captions-in-hindi-for-instagram",
  },
  {
    id: "s-cap-7",
    type: "caption",
    text: "Where the wild things bloom and the soul breathes free 🌿🍃",
    category: "Nature Captions",
    tags: ["nature", "green", "wanderlust", "travel"],
    href: "/captions/nature-captions-for-instagram",
  },
  {
    id: "s-cap-8",
    type: "caption",
    text: "#instagood #photooftheday #aesthetic #explorepage #viral #reels",
    category: "Hashtag Captions",
    tags: ["hashtags", "viral", "explore", "trending"],
    href: "/captions/hashtag-caption-for-instagram",
  },
  {
    id: "s-cap-9",
    type: "caption",
    text: "A king doesn't need to beg for respect; his presence commands it 👑⚡",
    category: "Boys Attitude Captions",
    tags: ["attitude", "boy", "king", "sigma", "swag"],
    href: "/captions/attitude-captions-for-instagram-for-boy",
  },
  {
    id: "s-cap-10",
    type: "caption",
    text: "Six yards of pure grace and timeless Indian heritage 🥻✨",
    category: "Saree Captions",
    tags: ["saree", "traditional", "ethnic", "handloom", "silk"],
    href: "/captions/saree-captions-for-instagram",
  },
  {
    id: "s-cap-11",
    type: "caption",
    text: "कुदरत का सबसे खूबसूरत शाहकार! नज़र न लगे 🧿✨",
    category: "Hindi Comments & Tareef",
    tags: ["comments", "hindi", "tareef", "compliments", "girls"],
    href: "/captions/comments-for-instagram-in-hindi",
  },

  // ── USERNAME SAMPLES ──
  {
    id: "s-user-1",
    type: "username",
    text: "kaleido.note",
    category: "Aesthetic Usernames",
    tags: ["aesthetic", "rare", "clean"],
    meaning: "Shifting colors of emotion written into a journal.",
    href: "/usernames/aesthetic-instagram-usernames",
  },
  {
    id: "s-user-2",
    type: "username",
    text: "venom.monarch",
    category: "Boys Attitude Usernames",
    tags: ["boy", "attitude", "king", "dark"],
    meaning: "Dangerous royalty — lethal energy with natural authority.",
    href: "/usernames/instagram-usernames-for-boys",
  },
  {
    id: "s-user-3",
    type: "username",
    text: "meraki.rose",
    category: "Girls Usernames",
    tags: ["girl", "cute", "aesthetic"],
    meaning: "Greek concept of doing something with soul and creativity.",
    href: "/usernames/instagram-username-for-girls",
  },
  {
    id: "s-user-4",
    type: "username",
    text: "rebel.forth",
    category: "Attitude Usernames",
    tags: ["attitude", "savage", "bold"],
    meaning: "Moving forward without asking for permission.",
    href: "/usernames/attitude-instagram-usernames",
  },
  {
    id: "s-user-5",
    type: "username",
    text: "teardrop.bloom",
    category: "Sad Usernames",
    tags: ["sad", "poetic", "moody"],
    meaning: "A fragile flower grown from gentle sorrow.",
    href: "/usernames/sad-instagram-usernames",
  },
  {
    id: "s-user-6",
    type: "username",
    text: "polished.silk",
    category: "Stylish Usernames",
    tags: ["stylish", "classy", "luxury"],
    meaning: "Smooth luxury that feels effortless and refined.",
    href: "/usernames/stylish-instagram-usernames",
  },
  {
    id: "s-user-7",
    type: "username",
    text: "petrichor.she",
    category: "Unique Usernames",
    tags: ["unique", "rare", "nature"],
    meaning: "Rain-on-dry-earth scent + feminine identity.",
    href: "/usernames/unique-instagram-usernames",
  },
  {
    id: "s-user-8",
    type: "username",
    text: "ghost.protocol.x",
    category: "Fake Account Names",
    tags: ["fake", "burner", "finsta", "ghost", "stalker-proof"],
    meaning: "Zero digital trail with high-tech stealth protocol.",
    href: "/usernames/instagram-fake-account-names",
  },
  {
    id: "s-user-9",
    type: "username",
    text: "rajkumari_attitude",
    category: "Hindi Attitude Girls",
    tags: ["attitude", "hindi", "rajkumari", "desi queen", "royal"],
    meaning: "Royal princess who commands respect with her regal demeanor.",
    href: "/usernames/attitude-names-for-instagram-for-girl-in-hindi",
  },

  // ── PINTEREST TRENDING SEARCH ENTRIES ──
  {
    id: "s-dp-apple-picking",
    type: "dp" as const,
    text: "Apple Picking Outfit Fall Aesthetic",
    category: "Aesthetic DP",
    tags: [
      "apple picking outfit",
      "apple picking",
      "outfit ideas",
      "aesthetic clothes",
      "fall outfit",
      "sweater",
      "autumn",
    ],
    meaning:
      "Cozy fall apple picking outfit ideas with chunky cable knit sweater and pleated skirt.",
    href: "/dp/aesthetic-dp-for-instagram",
    imageUrl:
      "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-apple-picking-fall-outfit.webp",
  },
  {
    id: "s-dp-rainy-day-men",
    type: "dp" as const,
    text: "Rainy Day Outfit Men Streetwear",
    category: "Aesthetic DP",
    tags: [
      "rainy day outfit men",
      "rainy day outfit",
      "men outfit",
      "streetwear",
      "trench coat",
      "outfit ideas",
      "aesthetic clothes",
    ],
    meaning:
      "Editorial rainy day outfit ideas for men with charcoal trench coat, umbrella, and moody city street style.",
    href: "/dp/aesthetic-dp-for-instagram",
    imageUrl: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day-outfit-men.webp",
  },
  {
    id: "s-dp-modest-fashion",
    type: "dp" as const,
    text: "Modest Fashion Outfits Trench Coat Hijab",
    category: "Hijab DP",
    tags: [
      "modest fashion outfits",
      "modest fashion",
      "hijab outfit",
      "trench coat",
      "outfit ideas",
      "aesthetic clothes",
    ],
    meaning:
      "Elegant modest fashion outfit ideas with camel trench coat, wide-leg trousers, and aesthetic chiffon hijab.",
    href: "/dp/instagram-hijab-dp",
    imageUrl: "/instagram-hijab-dp/instagram-hijab-dp-modest-fashion-trench-outfit.webp",
  },
  {
    id: "s-dp-matching-outfits",
    type: "dp" as const,
    text: "Matching Outfits Couple Camel Trench Coats",
    category: "Couple DP",
    tags: [
      "matching outfits",
      "couple matching outfits",
      "outfit ideas",
      "aesthetic clothes",
      "couple goals",
      "fall date",
    ],
    meaning:
      "Trending matching outfits for couples with aesthetic camel trench coats and cozy knit sweaters.",
    href: "/dp/couple-dp-for-instagram",
    imageUrl:
      "/couple-dp-for-instagram/couple-dp-for-instagram-matching-outfits-camel-coat-aesthetic.webp",
  },

  // ── DP SAMPLES ──
  ...AESTHETIC_DP_FOR_INSTAGRAM.map((d, i) => ({
    id: `s-dp-aes-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Aesthetic DP",
    tags: [
      "aesthetic",
      "dp",
      "pastel",
      "profile",
      "outfit ideas",
      "aesthetic clothes",
      ...d.keyword
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2),
    ],
    meaning: d.keyword,
    href: "/dp/aesthetic-dp-for-instagram",
    imageUrl: d.url,
  })),
  ...INSTA_DP_FOR_GIRLS.slice(0, 8).map((d, i) => ({
    id: `s-dp-girl-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Girls DP",
    tags: [
      "girls",
      "dp",
      "cute",
      "golden hour",
      ...d.keyword
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2),
    ],
    meaning: d.keyword,
    href: "/dp/best-dp-for-instagram-for-girls",
    imageUrl: d.url,
  })),
  ...COUPLE_DP.map((d, i) => ({
    id: `s-dp-couple-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Couple DP",
    tags: [
      "couple",
      "dp",
      "romantic",
      "love",
      "matching outfits",
      "outfit ideas",
      ...d.keyword
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2),
    ],
    meaning: d.keyword,
    href: "/dp/couple-dp-for-instagram",
    imageUrl: d.url,
  })),
  ...INSTA_HIJAB_DP.slice(0, 10).map((d, i) => ({
    id: `s-dp-hijab-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Hijab DP",
    tags: [
      "hijab",
      "dp",
      "modest",
      "aesthetic",
      "modest fashion outfits",
      "outfit ideas",
      ...d.keyword
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2),
    ],
    meaning: d.keyword,
    href: "/dp/instagram-hijab-dp",
    imageUrl: d.url,
  })),
  ...INSTAGRAM_CUTE_DP.slice(0, 8).map((d, i) => ({
    id: `s-dp-cute-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Cute DP",
    tags: ["cute", "dp", "sweet", "pastel"],
    href: "/dp/instagram-cute-dp",
    imageUrl: d.url,
  })),
  ...LOVE_DP_FOR_INSTAGRAM.slice(0, 8).map((d, i) => ({
    id: `s-dp-love-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Love DP",
    tags: ["love", "dp", "heart", "rose"],
    href: "/dp/love-dp-for-instagram",
    imageUrl: d.url,
  })),
  ...SAD_DP_FOR_INSTAGRAM.slice(0, 8).map((d, i) => ({
    id: `s-dp-sad-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Sad DP",
    tags: ["sad", "dp", "rainy", "moody"],
    href: "/dp/sad-dp-for-instagram",
    imageUrl: d.url,
  })),
  ...INSTA_DP_FOR_BOYS.slice(0, 10).map((d, i) => ({
    id: `s-dp-boy-${i + 1}`,
    type: "dp" as const,
    text: d.label,
    category: "Boys DP",
    tags: [
      "boys",
      "dp",
      "attitude",
      "gym",
      "cool",
      ...d.keyword
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2),
    ],
    meaning: d.keyword,
    href: "/dp/instagram-dp-for-boys",
    imageUrl: d.url,
  })),
];
