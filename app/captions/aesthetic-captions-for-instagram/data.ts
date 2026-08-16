export type AestheticCategory =
  | "Boys"
  | "Girls"
  | "Flower"
  | "Short"
  | "One Word"
  | "Friends"
  | "Happy"
  | "Sun"
  | "Bubble"
  | "Savage Flower"
  | "Hindi Songs";

export type AestheticVibe =
  | "dreamy"
  | "bold"
  | "soft"
  | "dark"
  | "golden"
  | "melancholy"
  | "ethereal"
  | "minimal"
  | "savage"
  | "nostalgic";

export interface AestheticCaption {
  id: number;
  text: string;
  translation?: string;
  category: AestheticCategory;
  vibe: AestheticVibe;
  language: "English" | "Hindi" | "Hinglish";
  isOneWord?: boolean;
  isShort?: boolean; // under 6 words
}

// ── Category config ───────────────────────────────────────────────────────────

export const AESTHETIC_CATEGORIES: {
  key: AestheticCategory | "All";
  label: string;
  emoji: string;
  accent: string;
  gradient: string;
  seoLabel: string;
  description: string;
}[] = [
  {
    key: "All",
    label: "All",
    emoji: "🌌",
    accent: "#8b5cf6",
    gradient: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
    seoLabel: "Aesthetic Captions for Instagram",
    description:
      "The full collection of aesthetic Instagram captions across every vibe and category.",
  },
  {
    key: "Boys",
    label: "Boys",
    emoji: "🌑",
    accent: "#6366f1",
    gradient: "linear-gradient(135deg,#6366f1,#1e1b4b)",
    seoLabel: "Aesthetic Captions for Instagram for Boys",
    description:
      "Dark, bold, minimal aesthetic captions for Instagram for boys — moody, cinematic & brooding.",
  },
  {
    key: "Girls",
    label: "Girls",
    emoji: "🌸",
    accent: "#f472b6",
    gradient: "linear-gradient(135deg,#f472b6,#fda4af)",
    seoLabel: "Aesthetic Captions for Instagram for Girls",
    description:
      "Soft, dreamy, ethereal aesthetic captions for Instagram for girls — blooming & beautiful.",
  },
  {
    key: "Flower",
    label: "Flower",
    emoji: "🌺",
    accent: "#f43f5e",
    gradient: "linear-gradient(135deg,#f43f5e,#fb923c)",
    seoLabel: "Aesthetic Flower Captions for Instagram",
    description:
      "Aesthetic flower captions for Instagram — petal-soft poetry and wild bloom energy.",
  },
  {
    key: "Savage Flower",
    label: "Savage Flower",
    emoji: "🥀",
    accent: "#e11d48",
    gradient: "linear-gradient(135deg,#e11d48,#7c3aed)",
    seoLabel: "Aesthetic Savage Flower Captions for Instagram",
    description: "Aesthetic savage flower captions — beauty with thorns, delicate but dangerous.",
  },
  {
    key: "Short",
    label: "Short",
    emoji: "⚡",
    accent: "#a78bfa",
    gradient: "linear-gradient(135deg,#a78bfa,#38bdf8)",
    seoLabel: "Short Aesthetic Captions for Instagram",
    description:
      "Short aesthetic captions for Instagram — punchy, poetic, powerful in under 6 words.",
  },
  {
    key: "One Word",
    label: "One Word",
    emoji: "✦",
    accent: "#e2c97e",
    gradient: "linear-gradient(135deg,#e2c97e,#fbbf24)",
    seoLabel: "One Word Aesthetic Captions for Instagram",
    description: "One word aesthetic captions for Instagram — minimal, magnetic, unforgettable.",
  },
  {
    key: "Friends",
    label: "Friends",
    emoji: "🫧",
    accent: "#34d399",
    gradient: "linear-gradient(135deg,#34d399,#06b6d4)",
    seoLabel: "Aesthetic Instagram Captions for Friends",
    description:
      "Aesthetic Instagram captions for friends — the kind of captions your whole squad wants.",
  },
  {
    key: "Happy",
    label: "Happy",
    emoji: "☀️",
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg,#fbbf24,#f472b6)",
    seoLabel: "Happy Aesthetic Captions for Instagram",
    description: "Happy aesthetic captions for Instagram — warm, golden, full of light and life.",
  },
  {
    key: "Sun",
    label: "Sun",
    emoji: "🌅",
    accent: "#f97316",
    gradient: "linear-gradient(135deg,#f97316,#fbbf24)",
    seoLabel: "Aesthetic Sun Caption for Instagram",
    description:
      "Aesthetic sun captions for Instagram — golden hour magic and sunrise soul energy.",
  },
  {
    key: "Bubble",
    label: "Bubble",
    emoji: "🫧",
    accent: "#38bdf8",
    gradient: "linear-gradient(135deg,#38bdf8,#a78bfa)",
    seoLabel: "Instagram Caption for Aesthetic Bubble",
    description:
      "Instagram caption for aesthetic bubble — light, iridescent, floaty and whimsical.",
  },
  {
    key: "Hindi Songs",
    label: "Hindi Songs",
    emoji: "🎵",
    accent: "#c084fc",
    gradient: "linear-gradient(135deg,#c084fc,#f472b6)",
    seoLabel: "Aesthetic Hindi Songs Captions for Instagram",
    description:
      "Aesthetic Hindi songs captions for Instagram — poetic Bollywood lines that hit different.",
  },
];

// ── Caption data ──────────────────────────────────────────────────────────────

export const AESTHETIC_CAPTIONS: AestheticCaption[] = [
  // ── BOYS ─────────────────────────────────────────────────────────────────

  {
    id: 1,
    text: "Dark skies taught me to be my own light.",
    category: "Boys",
    vibe: "dark",
    language: "English",
  },
  {
    id: 2,
    text: "Chaos wears a calm face here.",
    category: "Boys",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 3,
    text: "Built from silence. Fuelled by purpose.",
    category: "Boys",
    vibe: "bold",
    language: "English",
    isShort: true,
  },
  {
    id: 4,
    text: "Eyes forward. World behind. 🌑",
    category: "Boys",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 5,
    text: "Less noise. More depth.",
    category: "Boys",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 6,
    text: "They watched. I moved.",
    category: "Boys",
    vibe: "bold",
    language: "English",
    isShort: true,
  },
  {
    id: 7,
    text: "I've got too much soul to fit into a caption.",
    category: "Boys",
    vibe: "dark",
    language: "English",
  },
  {
    id: 8,
    text: "Aesthetic by accident. Intentional by nature.",
    category: "Boys",
    vibe: "bold",
    language: "English",
  },
  {
    id: 9,
    text: "Apni duniya mein kho jaata hoon — wahi mera ghar hai. 🌑",
    translation: "I get lost in my own world — that is my home.",
    category: "Boys",
    vibe: "melancholy",
    language: "Hindi",
  },
  {
    id: 10,
    text: "Not cold. Just conserving energy for the right things.",
    category: "Boys",
    vibe: "dark",
    language: "English",
  },

  // ── GIRLS ────────────────────────────────────────────────────────────────

  {
    id: 11,
    text: "She blooms quietly — and that makes her rare. 🌸",
    category: "Girls",
    vibe: "soft",
    language: "English",
  },
  {
    id: 12,
    text: "Soft on the surface. Storm underneath.",
    category: "Girls",
    vibe: "ethereal",
    language: "English",
    isShort: true,
  },
  {
    id: 13,
    text: "Made of moonlight and morning coffee. ☕🌙",
    category: "Girls",
    vibe: "dreamy",
    language: "English",
  },
  {
    id: 14,
    text: "There is a universe inside her that the world never sees. ✨",
    category: "Girls",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 15,
    text: "Wildflower in a world of roses. 🌿",
    category: "Girls",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 16,
    text: "Gentle. Fierce. Blooming. All at once.",
    category: "Girls",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 17,
    text: "I am the art I was always trying to find.",
    category: "Girls",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 18,
    text: "Teri aankhon mein ik jhilmil si duniya hai. 🌸",
    translation: "In your eyes lives a shimmering world.",
    category: "Girls",
    vibe: "dreamy",
    language: "Hindi",
  },
  {
    id: 19,
    text: "She carries galaxies in her silence.",
    category: "Girls",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 20,
    text: "Delicate like lace. Strong like steel.",
    category: "Girls",
    vibe: "soft",
    language: "English",
    isShort: true,
  },

  // ── FLOWER ───────────────────────────────────────────────────────────────

  {
    id: 21,
    text: "Even in concrete she finds a way to bloom. 🌺",
    category: "Flower",
    vibe: "soft",
    language: "English",
  },
  {
    id: 22,
    text: "Petals falling like thoughts I couldn't hold. 🌸",
    category: "Flower",
    vibe: "melancholy",
    language: "English",
  },
  {
    id: 23,
    text: "She grew from the cracks in the ground. 🌼",
    category: "Flower",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 24,
    text: "Blooming is not a destination — it's a daily practice. 🌷",
    category: "Flower",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 25,
    text: "Flowers don't compete — they just bloom. 🌻",
    category: "Flower",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 26,
    text: "Phool ki tarah khilti hoon, roz naye rang mein. 🌺",
    translation: "I bloom like a flower, in new colours every day.",
    category: "Flower",
    vibe: "soft",
    language: "Hindi",
  },
  {
    id: 27,
    text: "A field of wildflowers asked me how I grew so wild. I said — nobody tried to tame me.",
    category: "Flower",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 28,
    text: "Gardens don't apologise for growing. 🌿",
    category: "Flower",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 29,
    text: "Rooted in stillness. Reaching for sky. 🌸",
    category: "Flower",
    vibe: "dreamy",
    language: "English",
    isShort: true,
  },

  // ── SAVAGE FLOWER ────────────────────────────────────────────────────────

  {
    id: 30,
    text: "Pretty enough to stop you. Sharp enough to cut you. 🥀",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
  },
  {
    id: 31,
    text: "She's a rose — beautiful, and she'll draw blood if you grab wrong. 🥀",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
  },
  {
    id: 32,
    text: "Thorns exist for a reason. So do I. 🥀",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
    isShort: true,
  },
  {
    id: 33,
    text: "I bloom for myself. Not for your garden. 🌹",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
    isShort: true,
  },
  {
    id: 34,
    text: "Delicate to look at. Dangerous to underestimate. 🥀",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
    isShort: true,
  },
  {
    id: 35,
    text: "Wildflower with wolf energy. 🌿🐺",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
    isShort: true,
  },
  {
    id: 36,
    text: "They wanted a garden. I gave them a forest they couldn't control. 🌲",
    category: "Savage Flower",
    vibe: "savage",
    language: "English",
  },
  {
    id: 37,
    text: "Kaante hote hain phoolon mein — mujhe bhi chhu ke dekho. 🥀",
    translation: "Flowers have thorns — try touching me and find out.",
    category: "Savage Flower",
    vibe: "savage",
    language: "Hindi",
  },

  // ── SHORT ────────────────────────────────────────────────────────────────

  {
    id: 38,
    text: "Still becoming.",
    category: "Short",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 39,
    text: "Soft chaos.",
    category: "Short",
    vibe: "ethereal",
    language: "English",
    isShort: true,
  },
  {
    id: 40,
    text: "Quietly electric. ⚡",
    category: "Short",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 41,
    text: "Not lost. Exploring.",
    category: "Short",
    vibe: "dreamy",
    language: "English",
    isShort: true,
  },
  {
    id: 42,
    text: "Too deep for shallow waters.",
    category: "Short",
    vibe: "dark",
    language: "English",
    isShort: true,
  },
  {
    id: 43,
    text: "Light chaser. Darkness lover.",
    category: "Short",
    vibe: "dreamy",
    language: "English",
    isShort: true,
  },
  {
    id: 44,
    text: "Running on vibes and starlight. ✨",
    category: "Short",
    vibe: "ethereal",
    language: "English",
    isShort: true,
  },
  {
    id: 45,
    text: "Main woh hoon jo dikh nahi sakta. 🌑",
    translation: "I am what cannot be seen.",
    category: "Short",
    vibe: "dark",
    language: "Hindi",
    isShort: true,
  },
  {
    id: 46,
    text: "Here. Present. Unfolding.",
    category: "Short",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },
  {
    id: 47,
    text: "Alive in the most aesthetic way.",
    category: "Short",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 48,
    text: "All feeling. No explaining.",
    category: "Short",
    vibe: "minimal",
    language: "English",
    isShort: true,
  },

  // ── ONE WORD ─────────────────────────────────────────────────────────────

  {
    id: 49,
    text: "Ethereal.",
    category: "One Word",
    vibe: "ethereal",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 50,
    text: "Bloom.",
    category: "One Word",
    vibe: "soft",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 51,
    text: "Unfolding.",
    category: "One Word",
    vibe: "dreamy",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 52,
    text: "Wanderlust.",
    category: "One Word",
    vibe: "dreamy",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 53,
    text: "Luminous.",
    category: "One Word",
    vibe: "golden",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 54,
    text: "Untamed.",
    category: "One Word",
    vibe: "bold",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 55,
    text: "Reverie.",
    category: "One Word",
    vibe: "melancholy",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 56,
    text: "Solstice.",
    category: "One Word",
    vibe: "ethereal",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 57,
    text: "Phosphorescence.",
    category: "One Word",
    vibe: "dreamy",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 58,
    text: "Fleeting.",
    category: "One Word",
    vibe: "melancholy",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 59,
    text: "Vellichor.",
    category: "One Word",
    vibe: "nostalgic",
    language: "English",
    isOneWord: true,
    isShort: true,
  },
  {
    id: 60,
    text: "Hiraeth.",
    category: "One Word",
    vibe: "nostalgic",
    language: "English",
    isOneWord: true,
    isShort: true,
  },

  // ── FRIENDS ──────────────────────────────────────────────────────────────

  {
    id: 61,
    text: "We're the kind of chaotic that looks good in photos. 🫧",
    category: "Friends",
    vibe: "soft",
    language: "English",
  },
  {
    id: 62,
    text: "Parallel universes — all the timelines where we're still laughing. ✨",
    category: "Friends",
    vibe: "dreamy",
    language: "English",
  },
  {
    id: 63,
    text: "Some friendships are just old souls recognising each other. 🌿",
    category: "Friends",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 64,
    text: "Woh log nahi milte jab milte hain toh lage ghar aa gaye. 🫧",
    translation: "They're not just people — when they're around, it feels like home.",
    category: "Friends",
    vibe: "nostalgic",
    language: "Hindi",
  },
  {
    id: 65,
    text: "Collective main character energy — activated. 🌌",
    category: "Friends",
    vibe: "dreamy",
    language: "English",
  },
  {
    id: 66,
    text: "We didn't find each other. We recognised each other. ✨",
    category: "Friends",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 67,
    text: "The kind of friends who make ordinary Tuesday nights cinematic. 🎞️",
    category: "Friends",
    vibe: "nostalgic",
    language: "English",
  },
  {
    id: 68,
    text: "Together we're a whole aesthetic. 🌸",
    category: "Friends",
    vibe: "soft",
    language: "English",
    isShort: true,
  },

  // ── HAPPY ────────────────────────────────────────────────────────────────

  {
    id: 69,
    text: "Collecting moments like sunlight in a mason jar. ☀️",
    category: "Happy",
    vibe: "golden",
    language: "English",
  },
  {
    id: 70,
    text: "Joy doesn't always announce itself — sometimes it just settles in quietly. 🌼",
    category: "Happy",
    vibe: "soft",
    language: "English",
  },
  {
    id: 71,
    text: "I choose this. Every single day. 🌤️",
    category: "Happy",
    vibe: "golden",
    language: "English",
    isShort: true,
  },
  {
    id: 72,
    text: "Happiness looks good on everyone — especially me. ✨",
    category: "Happy",
    vibe: "soft",
    language: "English",
  },
  {
    id: 73,
    text: "Khushi koi pal nahi hoti — woh ek nazar hoti hai. ☀️",
    translation: "Happiness isn't a moment — it's a gaze.",
    category: "Happy",
    vibe: "golden",
    language: "Hindi",
  },
  {
    id: 74,
    text: "Golden hours were made for golden people. 🌅",
    category: "Happy",
    vibe: "golden",
    language: "English",
    isShort: true,
  },
  {
    id: 75,
    text: "Thriving in my own gentle way. 🌿",
    category: "Happy",
    vibe: "soft",
    language: "English",
    isShort: true,
  },
  {
    id: 76,
    text: "Main theek hoon — aur yeh kaafi hai. 🌸",
    translation: "I am okay — and that is enough.",
    category: "Happy",
    vibe: "soft",
    language: "Hindi",
    isShort: true,
  },

  // ── SUN ──────────────────────────────────────────────────────────────────

  {
    id: 77,
    text: "She rises every morning and burns for no one. 🌅",
    category: "Sun",
    vibe: "golden",
    language: "English",
  },
  {
    id: 78,
    text: "Golden hour hits different when your soul is finally quiet. ☀️",
    category: "Sun",
    vibe: "golden",
    language: "English",
  },
  {
    id: 79,
    text: "Chasing light like it owes me something. 🌄",
    category: "Sun",
    vibe: "dreamy",
    language: "English",
    isShort: true,
  },
  {
    id: 80,
    text: "The sun sets every day — so do I. And I always rise again. 🌅",
    category: "Sun",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 81,
    text: "Sunlit days and a mind full of gold. ☀️",
    category: "Sun",
    vibe: "golden",
    language: "English",
    isShort: true,
  },
  {
    id: 82,
    text: "Dhoop mein woh sab dikh jaata hai jo andheron mein chhupta hai. 🌅",
    translation: "In sunlight, everything hidden in darkness becomes visible.",
    category: "Sun",
    vibe: "golden",
    language: "Hindi",
  },
  {
    id: 83,
    text: "Every sunset is the world whispering — you made it. 🌄",
    category: "Sun",
    vibe: "soft",
    language: "English",
  },
  {
    id: 84,
    text: "Solar-powered soul. 🌞",
    category: "Sun",
    vibe: "golden",
    language: "English",
    isShort: true,
    isOneWord: false,
  },

  // ── BUBBLE ───────────────────────────────────────────────────────────────

  {
    id: 85,
    text: "Iridescent. Fleeting. Entirely worth catching. 🫧",
    category: "Bubble",
    vibe: "ethereal",
    language: "English",
    isShort: true,
  },
  {
    id: 86,
    text: "Living in my own little bubble and it's actually perfect in here. 🫧✨",
    category: "Bubble",
    vibe: "dreamy",
    language: "English",
  },
  {
    id: 87,
    text: "Translucent thoughts floating through a quiet afternoon. 🫧",
    category: "Bubble",
    vibe: "ethereal",
    language: "English",
  },
  {
    id: 88,
    text: "Some moments are bubbles — fragile, luminous, gone before you understand them. 🫧",
    category: "Bubble",
    vibe: "melancholy",
    language: "English",
  },
  {
    id: 89,
    text: "Pop my bubble and all my daydreams spill out. 🌈🫧",
    category: "Bubble",
    vibe: "dreamy",
    language: "English",
  },
  {
    id: 90,
    text: "Light bending through me. Making rainbows where I go. 🫧",
    category: "Bubble",
    vibe: "ethereal",
    language: "English",
  },

  // ── HINDI SONGS ──────────────────────────────────────────────────────────

  {
    id: 91,
    text: "Tujhe dekha toh yeh jaana sanam — pyaar hota hai deewana sanam. 🎵",
    translation: "When I saw you, I understood — love is madness.",
    category: "Hindi Songs",
    vibe: "nostalgic",
    language: "Hindi",
  },
  {
    id: 92,
    text: "Channa mereya — kabhi alvida na kehna. 🎶",
    translation: "My pearl — never say goodbye.",
    category: "Hindi Songs",
    vibe: "melancholy",
    language: "Hindi",
  },
  {
    id: 93,
    text: "Ik vaari aa — mil ja gale laga ja. 🌙🎵",
    translation: "Come once more — embrace me.",
    category: "Hindi Songs",
    vibe: "melancholy",
    language: "Hindi",
  },
  {
    id: 94,
    text: "Khaabon ke parinday — uraan bhari hawa mein. ✨🎶",
    translation: "Birds of dreams — soaring in the breeze.",
    category: "Hindi Songs",
    vibe: "dreamy",
    language: "Hindi",
  },
  {
    id: 95,
    text: "Tum hi ho — ab tum hi ho. 🎵",
    translation: "You are everything — now only you.",
    category: "Hindi Songs",
    vibe: "soft",
    language: "Hindi",
  },
  {
    id: 96,
    text: "Agar tum saath ho — toh kya hai phir darr. 🌙✨",
    translation: "If you are with me — what is there to fear.",
    category: "Hindi Songs",
    vibe: "ethereal",
    language: "Hindi",
  },
  {
    id: 97,
    text: "Ae dil hai mushkil — jeena yahan. 🎶🌑",
    translation: "Oh heart, it is difficult — living here.",
    category: "Hindi Songs",
    vibe: "melancholy",
    language: "Hindi",
  },
  {
    id: 98,
    text: "Kabira — man jaa re. 🎵🌿",
    translation: "O Kabira — listen to the heart.",
    category: "Hindi Songs",
    vibe: "nostalgic",
    language: "Hindi",
  },
  {
    id: 99,
    text: "Ilahi — teri raza mein rehna. ✨🎵",
    translation: "Divine — to live in your will.",
    category: "Hindi Songs",
    vibe: "ethereal",
    language: "Hindi",
  },
  {
    id: 100,
    text: "Tu jaane na — tu jaane na. 🌑🎶",
    translation: "You don't know — you still don't know.",
    category: "Hindi Songs",
    vibe: "melancholy",
    language: "Hindi",
  },
];

// ── Vibe config ───────────────────────────────────────────────────────────────

export const VIBE_CONFIG: Record<
  AestheticVibe,
  { label: string; color: string; bg: string; border: string }
> = {
  dreamy: {
    label: "Dreamy",
    color: "#c4b5fd",
    bg: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.3)",
  },
  bold: {
    label: "Bold",
    color: "#fb923c",
    bg: "rgba(249,115,22,0.1)",
    border: "rgba(249,115,22,0.3)",
  },
  soft: {
    label: "Soft",
    color: "#fda4af",
    bg: "rgba(253,164,175,0.1)",
    border: "rgba(253,164,175,0.3)",
  },
  dark: {
    label: "Dark",
    color: "#a1a1aa",
    bg: "rgba(161,161,170,0.1)",
    border: "rgba(161,161,170,0.3)",
  },
  golden: {
    label: "Golden",
    color: "#fde68a",
    bg: "rgba(253,230,138,0.1)",
    border: "rgba(253,230,138,0.3)",
  },
  melancholy: {
    label: "Melancholy",
    color: "#93c5fd",
    bg: "rgba(147,197,253,0.1)",
    border: "rgba(147,197,253,0.3)",
  },
  ethereal: {
    label: "Ethereal",
    color: "#e879f9",
    bg: "rgba(232,121,249,0.1)",
    border: "rgba(232,121,249,0.3)",
  },
  minimal: {
    label: "Minimal",
    color: "#d4d4d8",
    bg: "rgba(212,212,216,0.08)",
    border: "rgba(212,212,216,0.25)",
  },
  savage: {
    label: "Savage",
    color: "#fb7185",
    bg: "rgba(251,113,133,0.1)",
    border: "rgba(251,113,133,0.3)",
  },
  nostalgic: {
    label: "Nostalgic",
    color: "#86efac",
    bg: "rgba(134,239,172,0.1)",
    border: "rgba(134,239,172,0.3)",
  },
};

// ── FAQ ───────────────────────────────────────────────────────────────────────

export const AESTHETIC_FAQ = [
  {
    q: "What are aesthetic captions for Instagram?",
    a: "Aesthetic captions for Instagram are poetic, visually evocative captions that match the mood and visual style of a photo. Unlike generic captions, aesthetic captions use imagery-rich language, metaphors, or minimal punchy phrases to create an emotional atmosphere. Our collection covers every aesthetic — from dark and moody to soft and dreamy.",
  },
  {
    q: "What are the best aesthetic captions for Instagram for boys?",
    a: "The best aesthetic captions for Instagram for boys tend to be dark, minimal, or cinematic — lines like 'Chaos wears a calm face here' or 'Built from silence. Fuelled by purpose.' They're understated but deep. Our Boys section has 10 aesthetic captions across dark, bold, minimal and melancholy vibes.",
  },
  {
    q: "What are good aesthetic captions for Instagram for girls?",
    a: "Aesthetic captions for Instagram for girls are typically soft, ethereal, dreamy or empowering — think 'She blooms quietly — and that makes her rare' or 'I am the art I was always trying to find.' Our Girls section has 10 captions across soft, ethereal and dreamy vibes.",
  },
  {
    q: "What are the best one word aesthetic captions for Instagram?",
    a: "The best one word aesthetic captions for Instagram are rare, beautiful words that carry enormous emotional weight. Words like 'Ethereal', 'Vellichor', 'Hiraeth', 'Luminous' or 'Reverie' create maximum impact with minimum text. Our One Word section has 12 curated options — many are rare dictionary words that feel deeply aesthetic.",
  },
  {
    q: "What are good short aesthetic captions for Instagram?",
    a: "Short aesthetic captions for Instagram work best when they're under 6 words but feel complete — like 'Still becoming.' or 'Quietly electric.' or 'Soft chaos.' The best short aesthetic captions feel like poetry compressed into a breath. Our Short section has 11 options plus dozens of short captions scattered across other categories.",
  },
  {
    q: "What are aesthetic flower captions for Instagram?",
    a: "Aesthetic flower captions for Instagram blend nature imagery with deeper emotional meaning. They're not just 'stop and smell the roses' — they're lines like 'Even in concrete she finds a way to bloom' or 'Petals falling like thoughts I couldn't hold.' Our Flower and Savage Flower sections together give you 17 flower-themed aesthetic captions.",
  },
  {
    q: "What are aesthetic Hindi songs captions for Instagram?",
    a: "Aesthetic Hindi songs captions for Instagram are iconic Bollywood lyric lines used as Instagram captions. Lines from songs like Tum Hi Ho, Channa Mereya, Ae Dil Hai Mushkil, and Kabira are especially popular. Our Hindi Songs section has 10 iconic lines with translations — perfect for pairing with aesthetic photos.",
  },
];

// ── Tips ─────────────────────────────────────────────────────────────────────

export const AESTHETIC_TIPS = [
  {
    icon: "🌌",
    title: "Match Caption Vibe to Photo Mood",
    text: "A dark moody photo with a golden happy caption breaks the aesthetic. Filter by vibe — dreamy, dark, golden, ethereal — to find captions that feel like they were written for your specific photo.",
  },
  {
    icon: "✦",
    title: "One Word Can Say Everything",
    text: "One word aesthetic captions for Instagram are surprisingly powerful. A single word like 'Ethereal' or 'Vellichor' does more atmospheric work than a paragraph. They also leave room for the image to breathe.",
  },
  {
    icon: "🌸",
    title: "Use Rare Words Intentionally",
    text: "Words like 'Vellichor' (the strange wistfulness of used bookshops) or 'Hiraeth' (a Welsh longing for home) create instant intrigue. People pause and look them up — which means they spend more time on your post.",
  },
  {
    icon: "🎵",
    title: "Hindi Song Lines Hit Differently",
    text: "Aesthetic Hindi song captions for Instagram instantly evoke nostalgia for anyone who grew up with Bollywood. A single line from Tum Hi Ho or Channa Mereya can carry an entire emotional universe for your audience.",
  },
  {
    icon: "⚡",
    title: "Short Captions Perform Better",
    text: "Short aesthetic captions for Instagram get higher engagement because they're fully readable in the feed preview without tapping 'more'. 3-6 words is the sweet spot for aesthetic posts.",
  },
  {
    icon: "🥀",
    title: "Contrast Creates Impact",
    text: "Aesthetic savage flower captions work because of contrast — pretty words, sharp meaning. That tension makes people stop. The unexpected is always more memorable than the predictable.",
  },
];

// ── Related pages ─────────────────────────────────────────────────────────────

export const RELATED_PAGES = [
  {
    href: "/captions/hashtag-caption-for-instagram",
    label: "Hashtag Captions for Instagram",
    emoji: "#",
  },
  {
    href: "/bios/quotes-in-hindi-for-instagram-bio",
    label: "Hindi Quotes for Instagram Bio",
    emoji: "✨",
  },
  {
    href: "/bios/sad-bio-instagram-in-hindi",
    label: "Sad Bio for Instagram in Hindi",
    emoji: "🌧️",
  },
  {
    href: "/bios/swag-attitude-bio-for-instagram-for-girl",
    label: "Swag Attitude Bio for Girls",
    emoji: "👑",
  },
  { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "🌸" },
  { href: "/bios/instagram-bio-for-boys", label: "Instagram Bio for Boys", emoji: "🔥" },
  { href: "/bios/instagram-bio-shayari-hindi", label: "Instagram Bio Shayari Hindi", emoji: "📜" },
  { href: "/bios/instagram-stylish-bio", label: "Stylish Instagram Bio", emoji: "💫" },
];

import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export const pageMetadata = {
  title: "Aesthetic Captions for Instagram (2026) – 100+ Boys, Girls, Short & One Word",
  description:
    "Aesthetic captions for Instagram for boys, girls, flower, friends, Hindi songs, short, one word, sun, and savage vibes. 100+ original captions ready to copy.",
  keywords: [
    "aesthetic captions for instagram",
    "aesthetic instagram captions",
    "aesthetic captions for girls",
    "aesthetic captions for boys",
    "aesthetic hindi captions instagram",
    "one word aesthetic captions",
    "short aesthetic captions",
  ],
  canonical: "https://www.biosstyle.com/captions/aesthetic-captions-for-instagram",
  lastModified: "2026-05-29",
};

const categoryAccentMap: Record<string, AccentColor> = {
  Boys: "cyan",
  Girls: "pink",
  Flower: "emerald",
  Short: "purple",
  "One Word": "cyan",
  Friends: "amber",
  Happy: "amber",
  Sun: "amber",
  Bubble: "pink",
  "Savage Flower": "purple",
  "Hindi Songs": "pink",
};

const categories: ContentCategory[] = AESTHETIC_CATEGORIES.filter((c) => c.key !== "All").map(
  (cat) => ({
    id: cat.key.toLowerCase().replace(/\s+/g, "-"),
    title: cat.label,
    emoji: cat.emoji,
    description: cat.description,
    accent: categoryAccentMap[cat.key] || "purple",
    items: AESTHETIC_CAPTIONS.filter((c) => c.category === cat.key).map((item) => ({
      id: `aes-${item.id}`,
      text: item.text,
      translation: item.translation,
      category: item.category.toLowerCase(),
      vibe: item.vibe,
      isOneWord: item.isOneWord,
      isShort: item.isShort,
      language: item.language,
    })),
  })
);

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "100+ Aesthetic Captions · Updated 2026",
    titlePrimary: "Aesthetic Captions",
    titleSecondary: "for Instagram",
    subheading:
      "Browse aesthetic captions for boys, girls, flowers, Hindi songs, short one-word lines, sun, and savage vibes. Copy with one tap.",
    stats: [
      { value: `${AESTHETIC_CAPTIONS.length}+`, label: "Captions" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "10", label: "Vibes" },
    ],
  },
  categories,
  tips: AESTHETIC_TIPS.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: AESTHETIC_FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: RELATED_PAGES.map((r) => ({
    href: r.href,
    title: r.label,
    emoji: r.emoji,
  })),
  seoIntro: {
    title: "How to Pick Aesthetic Captions for Instagram Posts",
    paragraphs: [
      "An aesthetic caption completes your photo by adding emotional mood, tone, and poetic intrigue that keeps followers engaged.",
      "Browse over 100+ original aesthetic captions across Dreamy, Golden, Melancholy, Savage Flower, One Word, and Hindi song lyrics.",
    ],
  },
  contentType: "caption",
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
    name: "Aesthetic Captions for Instagram",
    numberOfItems: AESTHETIC_CAPTIONS.length,
    itemListElement: AESTHETIC_CAPTIONS.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.text,
    })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: AESTHETIC_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
