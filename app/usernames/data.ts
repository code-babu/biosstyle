// app/usernames/data.ts — Usernames Hub SEO & Content Data

export const usernameHubMeta = {
  title: "5000+ Instagram Names & Usernames (2026) – Style & Ideas",
  description:
    "Discover 5,000+ trending instagram names for girls, instagram names for boys, and instagram style name ideas. Copy aesthetic, stylish & cool usernames instantly in 1 click.",
  canonical: "https://www.biosstyle.com/usernames",
  ogTitle: "5000+ Instagram Names & Usernames (2026) – Style & Ideas",
  ogDescription:
    "Browse 5,000+ curated instagram names for girls, boys & stylish name instagram handles. 100% free 1-click copy.",
  ogImage: "https://www.biosstyle.com/og-image/biosstyle-og-image.webp",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Instagram Names for Girls, Boys & Stylish Usernames Hub",
    description:
      "Explore the ultimate collection of instagram names for girls, instagram names for boys, and instagram style name handles for social profiles.",
    url: "https://www.biosstyle.com/usernames",
    publisher: {
      "@type": "Organization",
      name: "BiosStyle",
      url: "https://www.biosstyle.com",
    },
  },
};

export interface UsernameSubPage {
  slug: string;
  shortTitle: string;
  title: string;
  emoji: string;
  gradient: "pink" | "purple" | "cyan" | "multi";
  volume: number;
  fastWin?: boolean;
  preview: string[];
}

export const usernamePages: UsernameSubPage[] = [
  {
    slug: "instagram-username-for-girls",
    shortTitle: "Names for Girls",
    title: "Instagram Names for Girls",
    emoji: "🌸",
    gradient: "multi",
    volume: 330000,
    fastWin: true,
    preview: ["rose.glow", "meraki.rose", "velvet.dreams", "pearl.styl"],
  },
  {
    slug: "instagram-usernames-for-boys",
    shortTitle: "Names for Boys",
    title: "Instagram Names for Boys",
    emoji: "🌙",
    gradient: "multi",
    volume: 210000,
    fastWin: true,
    preview: ["neon.warden", "echo.carve", "steel.dusk", "tide.ledger"],
  },
  {
    slug: "attitude-instagram-usernames",
    shortTitle: "Attitude Usernames",
    title: "Attitude Instagram Usernames",
    emoji: "🔥",
    gradient: "pink",
    volume: 60500,
    fastWin: true,
    preview: ["rebel.forth", "edge.tyson", "viper.gaze", "raw.venom"],
  },
  {
    slug: "unique-instagram-usernames",
    shortTitle: "Unique Usernames",
    title: "Unique Instagram Usernames",
    emoji: "🌟",
    gradient: "purple",
    volume: 40500,
    fastWin: true,
    preview: ["petrichor.she", "mirror.rune", "opal.shift", "modern.crest"],
  },
  {
    slug: "aesthetic-instagram-usernames",
    shortTitle: "Aesthetic Usernames",
    title: "Aesthetic Instagram Usernames",
    emoji: "✨",
    gradient: "purple",
    volume: 33100,
    fastWin: true,
    preview: ["kaleido.note", "studio.wisp", "paper.sunset", "orbit.dream"],
  },
  {
    slug: "stylish-instagram-usernames",
    shortTitle: "Instagram Style Name",
    title: "Stylish Instagram Usernames",
    emoji: "🎩",
    gradient: "cyan",
    volume: 22200,
    preview: ["velvet.expert", "neon.chic", "metro.rose", "mode.house"],
  },
  {
    slug: "sad-instagram-usernames",
    shortTitle: "Sad Usernames",
    title: "Sad Instagram Usernames",
    emoji: "💧",
    gradient: "pink",
    volume: 14800,
    preview: ["teardrop.bloom", "broken.sky", "midnight.sigh", "velvet.rain"],
  },
  {
    slug: "self-love-instagram-usernames",
    shortTitle: "Self-Love Usernames",
    title: "Self-Love Instagram Usernames",
    emoji: "💖",
    gradient: "pink",
    volume: 12100,
    preview: ["glow.within", "her.own.muse", "selflove.aura", "radiant.mindset"],
  },
  {
    slug: "instagram-fake-account-names",
    shortTitle: "Fake Account Names",
    title: "Instagram Fake Account Names",
    emoji: "👻",
    gradient: "purple",
    volume: 49500,
    preview: [
      "ghost.protocol.x",
      "stealth.frequency",
      "blurry.mornings",
      "definitely_not_stalking_u",
    ],
  },
  {
    slug: "attitude-names-for-instagram-for-girl-in-hindi",
    shortTitle: "Hindi Attitude (Girls)",
    title: "Attitude Names for Instagram for Girl in Hindi",
    emoji: "👑",
    gradient: "pink",
    volume: 4400,
    fastWin: true,
    preview: [
      "rajkumari_attitude",
      "desi_queen_hukumat",
      "badmash_chhori_99",
      "masoom_face_kadak_mind",
    ],
  },
];

// ─── Curated Names for Girls (Targeting "instagram names for girls") ─────────
export const curatedGirlsNames = [
  { id: "g1", handle: "@aurora.muse", style: "Aesthetic & Soft" },
  { id: "g2", handle: "@velvet.seraph", style: "Classy Vibe" },
  { id: "g3", handle: "@celestial.doll", style: "Cute & Dreamy" },
  { id: "g4", handle: "@savage_angelica", style: "Bold Attitude" },
  { id: "g5", handle: "@lunar_ophelia", style: "Poetic Mystery" },
  { id: "g6", handle: "@cherry.blossom.x", style: "Sweet & Viral" },
];

// ─── Curated Names for Boys (Targeting "instagram names for boys") ───────────
export const curatedBoysNames = [
  { id: "b1", handle: "@shadow.rebel", style: "Dark Attitude" },
  { id: "b2", handle: "@alpha.vortex", style: "Sigma & Bold" },
  { id: "b3", handle: "@zenith.pulse", style: "Modern Aesthetic" },
  { id: "b4", handle: "@iron.phantom", style: "Fierce & Strong" },
  { id: "b5", handle: "@hyper.velocity", style: "Gamer / Tech" },
  { id: "b6", handle: "@apex.wanderer", style: "Travel & Nomad" },
];

// ─── Curated Stylish Names (Targeting "instagram style name" & "style name instagram") ──
export const curatedStyleNames = [
  { id: "s1", handle: "𝓥𝓮𝓵𝓿𝓮𝓽_𝓚𝓲𝓷𝓰", fontStyle: "Cursive Script" },
  { id: "s2", handle: "⚡ 𝕯𝖆𝖗𝖐_𝕹𝖎𝖌𝖍𝖙 ⚡", fontStyle: "Gothic Bold" },
  { id: "s3", handle: "✧ ᴍᴏᴏɴʟɪɢʜᴛ_ꜱᴏᴜʟ ✧", fontStyle: "Small Caps Minimal" },
  { id: "s4", handle: "♛ ᏒᎾᎽᎪᏞ_ᏦᎥᏁᎶ ♛", fontStyle: "Royal Symbols" },
  { id: "s5", handle: "『ꜱᴛʏʟɪꜱʜ_ʙᴀᴅᴅɪᴇ』", fontStyle: "Bracket Aesthetic" },
  { id: "s6", handle: "★_ƤƦƖƝƇЄ_★", fontStyle: "Special Fancy" },
];

// ─── FAQs targeting keywords ──────────────────────────────────────────────────
export const usernameHubFaqs = [
  {
    question: "Where can I find the best instagram names for girls in 2026?",
    answer:
      "Our dedicated collection includes hundreds of top-rated instagram names for girls across cute, aesthetic, attitude, and classy styles. You can browse our dedicated girls category for 1-click copy-ready handles.",
  },
  {
    question: "What are the most popular instagram names for boys?",
    answer:
      "Popular instagram names for boys feature bold sigma vibes, aesthetic minimal handles, dark attitude handles, and gamer tags. Explore our curated boys section for high-impact username ideas.",
  },
  {
    question: "How do I create an instagram style name for my profile?",
    answer:
      "To create an instagram style name, you can combine unique prefixes, clean underscores, aesthetic symbols (like ✧, ⚡, ♛), or fancy unicode font styles. Pick any style name instagram handle from our list and customize it with your own name.",
  },
  {
    question: "Why should I pick a unique style name instagram handle?",
    answer:
      "A catchy style name instagram handle makes your profile memorable, recognizable across Explore feeds, and helps establish your personal brand or creator identity instantly.",
  },
  {
    question: "Are these Instagram usernames free to copy and use?",
    answer:
      "Yes! Every instagram style name, boys handle, and girls name on BiosStyle is 100% free to copy and customize with zero login or signup required.",
  },
  {
    question: "How can I check if an Instagram username is available?",
    answer:
      "Copy your favorite handle from our collection and paste it into Instagram's Edit Profile page. If your preferred handle is taken, add subtle dots (.), underscores (_), or small suffix letters (e.g. .official, .hq) to secure it.",
  },
];
