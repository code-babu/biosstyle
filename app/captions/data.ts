// captionHubData.ts — Caption Hub Page Content & SEO Data

export const captionHubMeta = {
  title: "Instagram Caption Copy (2026) – 6,800+ Cool & Short Captions",
  description:
    "Discover 6,800+ trending Instagram caption copy templates and cool Instagram captions. Copy aesthetic, short, attitude, saree, and vibe captions in 1 click.",
  canonical: "https://www.biosstyle.com/captions",
  ogTitle: "Instagram Caption Copy (2026) – 6,800+ Cool & Short Captions",
  ogDescription:
    "1-click Instagram caption copy & cool Instagram captions across 13 categories. Attitude, aesthetic, saree, self love, boys attitude & comments in Hindi.",
  ogImage: "https://www.biosstyle.com/images/caption-hub-og.jpg",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Instagram Caption Copy – 6,800+ Best Captions & Emoji Comments",
    description:
      "Find trending Instagram caption copy options, emoji comment Instagram sets, attitude lines, and aesthetic quotes for your posts.",
    url: "https://www.biosstyle.com/captions",
    publisher: {
      "@type": "Organization",
      name: "BiosStyle",
      url: "https://www.biosstyle.com",
    },
  },
};

// ─── Caption Sub-Pages ─────────────────────────────────────────────────────────
// Slugs match actual live routes on biosstyle.com

export interface CaptionPage {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  volume: number;
  fastWin: boolean; // KD ≤ 25 AND volume ≥ 1K
  gradient: "pink" | "purple" | "cyan" | "multi";
  emoji: string;
  previewCaptions: string[];
  tags: string[];
}

export const captionPages: CaptionPage[] = [
  // ── Tier 1: 22K+ volume ──────────────────────────────────────────────────────

  {
    slug: "instagram-captions-for-girls",
    title: "Instagram Captions for Girls",
    shortTitle: "Captions for Girls",
    description:
      "The biggest collection of Instagram captions for girls — cute, bold, aesthetic, and attitude captions that get you noticed. Whether you need a caption for selfies, reels, or posts, find it here.",
    volume: 165000,
    fastWin: false,
    gradient: "multi",
    emoji: "💫",
    previewCaptions: [
      "💫 She's a storm in a sundress.",
      "🌸 Soft heart. Strong mind. Wild soul.",
      "✨ Not your average girl — never will be.",
    ],
    tags: [
      "instagram captions for girls",
      "caption for instagram for girls",
      "caption for instagram girls",
      "captions for girls on instagram",
      "best captions for instagram for girls",
      "best instagram captions for girls",
      "good instagram captions for girls",
      "post captions for instagram for girls",
    ],
  },

  {
    slug: "instagram-captions-for-girls-attitude",
    title: "Attitude Captions for Instagram for Girls",
    shortTitle: "Attitude Captions",
    description:
      "Bold attitude captions for instagram for girls that command respect. From savage one-liners to fierce Hindi attitude captions — own your vibe and make your profile unforgettable.",
    volume: 9900,
    fastWin: true,
    gradient: "pink",
    emoji: "🔥",
    previewCaptions: [
      "🔥 I'm not rude — I'm honest. Big difference.",
      "😤 Classy with a hint of savage.",
      "💅 My attitude is the result of your actions.",
    ],
    tags: [
      "attitude captions for instagram for girls",
      "attitude caption for instagram for girl",
      "attitude caption for instagram for girl in hindi",
      "caption for instagram for girls attitude",
      "girls attitude caption for instagram",
      "killing captions for instagram for girl",
      "sassy instagram captions for girls",
      "bad girl captions for instagram",
    ],
  },

  {
    slug: "instagram-captions-for-girls-traditional",
    title: "Saree Caption for Instagram & Traditional Look",
    shortTitle: "Saree & Traditional Captions",
    description:
      "Find 520+ saree caption for Instagram and traditional look captions for Instagram for girl — silk sarees, lehengas, kurtis, and ethnic festive wear ready to copy in 1 click.",
    volume: 74000,
    fastWin: true,
    gradient: "purple",
    emoji: "🥻",
    previewCaptions: [
      "🥻 Six yards of pure grace and timeless Indian heritage.",
      "✨ Ethnic at heart · modern by choice.",
      "🌸 She wears her culture like an unbreakable crown.",
    ],
    tags: [
      "saree caption for instagram",
      "saree captions for instagram",
      "traditional look captions for instagram for girl",
      "traditional captions for instagram",
      "saree captions for instagram in hindi",
      "lehenga captions for instagram for girl",
    ],
  },

  // ── Tier 2: 4K–22K ───────────────────────────────────────────────────────────

  {
    slug: "self-love-captions-for-instagram",
    title: "Self Love Captions for Instagram",
    shortTitle: "Self Love Captions",
    description:
      "Self love captions for Instagram — confident, empowering, and real. These captions remind the world (and yourself) of your worth. Perfect for any post where you're showing up fully as yourself.",
    volume: 12100,
    fastWin: false,
    gradient: "pink",
    emoji: "🌟",
    previewCaptions: [
      "🌟 I am my own kind of beautiful.",
      "💖 Self-made · self-loved · self-sufficient.",
      "🌸 She needed a hero — so she became one.",
    ],
    tags: [
      "self love captions for instagram",
      "self love caption for instagram",
      "best self love captions for instagram",
      "short self love captions for instagram",
      "self love quotes for instagram",
      "girl power captions for instagram",
      "confidence captions for instagram",
    ],
  },

  {
    slug: "self-love-captions-for-instagram-for-girl",
    title: "Self Love Captions for Instagram for Girl",
    shortTitle: "Self Love for Girls",
    description:
      "Self love captions for instagram for girl — captions that celebrate self-worth, body positivity, and inner strength. Because loving yourself is the most powerful caption you can write.",
    volume: 12100,
    fastWin: false,
    gradient: "multi",
    emoji: "💖",
    previewCaptions: [
      "💖 She is her own biggest fan — and that's enough.",
      "✨ Loving myself first · always.",
      "🌷 Not perfect · perfectly herself.",
    ],
    tags: [
      "self love captions for instagram for girl",
      "self love caption for instagram for girl",
      "short self love captions for instagram for girl",
      "self captions for instagram for girl",
      "single girl caption for instagram",
      "life captions for instagram for girl",
    ],
  },

  {
    slug: "self-love-captions-in-hindi-for-instagram",
    title: "Self Love Captions in Hindi for Instagram",
    shortTitle: "Self Love Hindi",
    description:
      "Self love captions in Hindi for Instagram — motivational, empowering, and heartfelt Hindi lines about loving yourself. Perfect for girls who feel deeply in their mother tongue.",
    volume: 5400,
    fastWin: true,
    gradient: "purple",
    emoji: "🌹",
    previewCaptions: [
      "🌹 खुद से मोहब्बत करो · दुनिया बाद में।",
      "✨ अपनी कहानी खुद लिखो · किसी का इंतज़ार मत करो।",
      "💪 मैं काफी हूँ · हमेशा थी · हमेशा रहूँगी।",
    ],
    tags: [
      "self love captions in hindi for instagram",
      "self love caption in hindi for instagram",
      "self love quotes in hindi for instagram",
      "instagram captions for girls in hindi",
      "hindi captions for instagram for girl",
      "motivational captions in hindi for instagram",
    ],
  },

  {
    slug: "hashtag-caption-for-instagram",
    title: "Hashtag Captions for Instagram",
    shortTitle: "Hashtag Captions",
    description:
      "Best hashtag captions for Instagram — captions paired with the right hashtags to boost reach, engagement, and discoverability. Stop guessing which hashtags work and start growing.",
    volume: 6600,
    fastWin: true,
    gradient: "cyan",
    emoji: "#️⃣",
    previewCaptions: [
      "#️⃣ Good vibes only · #MoodOfTheDay",
      "✨ Living my best life · #NoFilter #Blessed",
      "💫 She's a vibe · #MainCharacter #GirlThatGlows",
    ],
    tags: [
      "hashtag caption for instagram",
      "hashtag captions for instagram",
      "instagram captions with hashtags",
      "best hashtags for instagram captions",
      "caption and hashtags for instagram",
      "instagram caption hashtags for girls",
    ],
  },

  {
    slug: "aesthetic-captions-for-instagram",
    title: "Aesthetic Captions for Instagram",
    shortTitle: "Aesthetic Captions",
    description:
      "Aesthetic captions for Instagram — dreamy, poetic, and visually perfect. For soft girl aesthetics, golden hour posts, and everyone who sees the world a little more beautifully.",
    volume: 4400,
    fastWin: false,
    gradient: "multi",
    emoji: "🌙",
    previewCaptions: [
      "🌙 Chasing sunsets · collecting memories.",
      "☁️ All poetry · no punctuation.",
      "🌿 Rooted in peace · blooming in chaos.",
    ],
    tags: [
      "aesthetic captions for instagram",
      "aesthetic instagram captions",
      "aesthetic captions for instagram for girls",
      "classy instagram captions for girls",
      "unique captions for instagram",
      "elegant captions for instagram",
      "aesthetic ig captions",
    ],
  },

  {
    slug: "nature-captions-for-instagram",
    title: "Nature Captions for Instagram",
    shortTitle: "Nature Captions",
    description:
      "Nature captions for Instagram — earthy, poetic, and wanderlust-worthy. Perfect for travel photos, mountain selfies, garden snaps, and every golden-hour moment worth framing.",
    volume: 4900,
    fastWin: true,
    gradient: "cyan",
    emoji: "🌿",
    previewCaptions: [
      "🌿 Take me where the mountains are.",
      "🌊 She's made of wildflowers and ocean air.",
      "☀️ Sunsets and souls — both irreplaceable.",
    ],
    tags: [
      "nature captions for instagram",
      "nature instagram captions",
      "nature captions for instagram for girl",
      "travel captions for instagram",
      "outdoor captions for instagram",
      "mountain captions for instagram",
      "sunset captions for instagram",
    ],
  },

  // ── Tier 3: Niche ────────────────────────────────────────────────────────────

  {
    slug: "instagram-captions-for-couples",
    title: "Instagram Captions for Couples",
    shortTitle: "Couple Captions",
    description:
      "Instagram captions for couples — bold, romantic, and full of power couple energy. Show the world you and your partner are unstoppable with these fierce couple captions for Instagram.",
    volume: 2900,
    fastWin: true,
    gradient: "pink",
    emoji: "👫",
    previewCaptions: [
      "👫 Two rebels · one story · zero apologies.",
      "🔥 We don't do ordinary — ever.",
      "💥 Built different · together.",
    ],
    tags: [
      "instagram captions for couples",
      "couple instagram captions",
      "couple captions for instagram",
      "power couple captions for instagram",
      "couple captions for instagram attitude",
      "savage couple captions",
    ],
  },

  {
    slug: "attitude-captions-for-instagram-for-boy",
    title: "Attitude Captions for Instagram for Boy",
    shortTitle: "Boys Attitude Captions",
    description:
      "Discover 525+ attitude captions for Instagram for boy. King energy quotes, savage one-liners, sigma male hustle lines, and royal Instagram captions for boys in Hindi.",
    volume: 22200,
    fastWin: false,
    gradient: "cyan",
    emoji: "👑",
    previewCaptions: [
      "👑 A king doesn't need to beg for respect; his presence commands it.",
      "🐺 Silence is better than unnecessary drama.",
      "⚡ बात उन्हीं की होती है, जिनमें कोई बात होती है।",
    ],
    tags: [
      "attitude captions for instagram for boy",
      "instagram captions for boys in hindi",
      "boy attitude caption",
      "attitude quotes for boys instagram",
      "king attitude quotes for boy",
      "bad boy caption for instagram",
      "sigma male captions instagram",
    ],
  },

  {
    slug: "saree-captions-for-instagram",
    title: "Saree Caption for Instagram",
    shortTitle: "Saree Captions",
    description:
      "Copy 525+ best saree caption for Instagram. Elegant quotes for six yards of grace, royal silk handloom, black & red sarees, and saree captions for Instagram in Hindi in 1 click.",
    volume: 74000,
    fastWin: true,
    gradient: "pink",
    emoji: "🥻",
    previewCaptions: [
      "🥻 Six yards of pure grace and endless elegance.",
      "🖤 A woman in a black saree is poetry wrapped in midnight.",
      "📜 साड़ी में लिपटी सादगी ही असली खूबसूरती है।",
    ],
    tags: [
      "saree caption for instagram",
      "saree captions for instagram in hindi",
      "saree quotes for instagram",
      "black saree captions for instagram",
      "red saree captions",
      "ethnic saree captions",
      "traditional saree quotes",
    ],
  },

  {
    slug: "comments-for-instagram-in-hindi",
    title: "Comments for Instagram in Hindi",
    shortTitle: "Hindi Comments & Tareef",
    description:
      "Explore 525+ comments for Instagram in Hindi. Respectful tareef compliments for girls, funny comments on friends photo Instagram in Hindi, and royal bawal lines for boys.",
    volume: 22200,
    fastWin: true,
    gradient: "purple",
    emoji: "💬",
    previewCaptions: [
      "👸 कुदरत का सबसे खूबसूरत शाहकार! नज़र न लगे। 🧿✨",
      "🤣 भाई तू नहाया भी है या सिर्फ फिल्टर का कमाल है? 🧼",
      "🔥 कड़क भाई! पूरे शहर में एक ही नाम गूंजता है। 👑",
    ],
    tags: [
      "comments for instagram in hindi",
      "instagram comments for girls",
      "funny comments on friends photo instagram in hindi",
      "bawal comment in hindi",
      "best comment for pic in hindi",
      "killer comment in hindi",
    ],
  },
];

// ─── Hub Stats ─────────────────────────────────────────────────────────────────
export const captionHubStats = [
  { value: "13", label: "Dedicated Silos" },
  { value: "6,800+", label: "Ready-to-Copy Captions" },
  { value: "Weekly", label: "Fresh Updates" },
  { value: "0", label: "Logins Required" },
];

// ─── Related Links (all 13 real routes — used for quicknav + internal linking) ──
export const captionRelatedLinks = [
  { label: "Captions for Girls", href: "/captions/instagram-captions-for-girls/" },
  { label: "Attitude Captions", href: "/captions/instagram-captions-for-girls-attitude" },
  { label: "Boys Attitude Captions", href: "/captions/attitude-captions-for-instagram-for-boy/" },
  { label: "Saree Captions", href: "/captions/saree-captions-for-instagram/" },
  { label: "Traditional Captions", href: "/captions/instagram-captions-for-girls-traditional/" },
  { label: "Comments in Hindi", href: "/captions/comments-for-instagram-in-hindi/" },
  { label: "Self Love Captions", href: "/captions/self-love-captions-for-instagram/" },
  { label: "Self Love for Girls", href: "/captions/self-love-captions-for-instagram-for-girl/" },
  { label: "Self Love in Hindi", href: "/captions/self-love-captions-in-hindi-for-instagram/" },
  { label: "Hashtag Captions", href: "/captions/hashtag-caption-for-instagram/" },
  { label: "Aesthetic Captions", href: "/captions/aesthetic-captions-for-instagram/" },
  { label: "Nature Captions", href: "/captions/nature-captions-for-instagram/" },
  { label: "Couple Captions", href: "/captions/instagram-captions-for-couples/" },
];

// ─── Popular Instagram Caption Copy List ─────────────────────────────────────
export const popularCaptionCopy = [
  {
    id: "cap-1",
    category: "Attitude",
    text: "Too glam to give a damn. 💅👑",
    emoji: "💅",
  },
  {
    id: "cap-2",
    category: "Self Love",
    text: "Learning to love the girl in the mirror first. 🪞💕",
    emoji: "💖",
  },
  {
    id: "cap-3",
    category: "Short Vibe",
    text: "Main character energy. Always. 🎬✨",
    emoji: "✨",
  },
  {
    id: "cap-4",
    category: "Aesthetic",
    text: "Quietly electric. Softly unstoppable. ⚡🌸",
    emoji: "⚡",
  },
  {
    id: "cap-5",
    category: "Nature",
    text: "Go where you feel most alive. 🌲🏔️",
    emoji: "🌿",
  },
  {
    id: "cap-6",
    category: "Desi Swag",
    text: "मेरी personality copy नहीं होती। 👑🔥",
    emoji: "🔥",
  },
];

// ─── Emoji Comment Instagram Combos ──────────────────────────────────────────
export const emojiCommentInstagram = [
  {
    id: "emoji-1",
    label: "Fire & Hype",
    combo: "🔥🔥🔥 Sheesh!",
    desc: "Perfect for bold selfies & workout flexes",
  },
  {
    id: "emoji-2",
    label: "Queen Energy",
    combo: "👑✨ Queen behavior only!",
    desc: "Ideal for glamorous & royalty outfit posts",
  },
  {
    id: "emoji-3",
    label: "Soft Aesthetic",
    combo: "🌸🕊️🤍 Pure angel vibes",
    desc: "Best for pastel, golden hour & soft aesthetic snaps",
  },
  {
    id: "emoji-4",
    label: "Stunning / Pretty",
    combo: "😍😍 Gorgeous as always!!",
    desc: "Top pick for bestie selfies & smile photos",
  },
  {
    id: "emoji-5",
    label: "Savage / Baddie",
    combo: "⚡🖤 Unbothered & iconic",
    desc: "Great for attitude reels & streetwear looks",
  },
  {
    id: "emoji-6",
    label: "Heart & Love",
    combo: "💖✨ Manifesting this glow!",
    desc: "Wholesome love for friends & creator friends",
  },
];

// ─── FAQs ──────────────────────────────────────────────────────────────────────
export const captionHubFaqs = [
  {
    question: "Where can I find instant Instagram caption copy ready to use?",
    answer:
      "Our Instagram caption copy collection features 1000+ trending lines across attitude, self love, aesthetic, nature, and traditional styles. Click on any line to copy it directly to your clipboard in 1 tap.",
  },
  {
    question: "What are the best emoji comment Instagram combinations?",
    answer:
      "Viral emoji comment Instagram sets like '🔥🔥🔥 Sheesh!', '👑✨ Queen behavior only!', and '🌸🕊️🤍 Pure angel vibes' drive massive comment visibility and creator engagement on feed posts and Reels.",
  },
  {
    question: "How do I choose the best Instagram caption copy for my post?",
    answer:
      "To select the best Instagram caption copy, align the tone with your visual content. Pair selfies with short attitude punchlines, and landscape travel photos with poetic nature or aesthetic captions.",
  },
  {
    question: "Are these Instagram caption copy templates free to use?",
    answer:
      "Yes! Every Instagram caption copy and emoji comment Instagram preset on BiosStyle is 100% free with zero login or signup required.",
  },
  {
    question: "How do emoji comment Instagram combos boost profile reach?",
    answer:
      "Using eye-catching emoji comment Instagram combinations increases the likelihood of pinned comments and profile visits from other users browsing popular threads.",
  },
];

// ─── Tips Section ──────────────────────────────────────────────────────────────
export const captionTips = [
  {
    step: "01",
    heading: "Match Caption to Your Post's Energy",
    body: "A nature photo needs a different caption than a fierce attitude selfie. Use our category pages to instantly find captions that match your photo's vibe — outfit, smile, aesthetic, or traditional.",
  },
  {
    step: "02",
    heading: "Keep It Under 125 Characters",
    body: "Instagram shows only 2 lines before the 'more' cut-off on mobile. Captions that land the punchline before that cut-off get more engagement — every time.",
  },
  {
    step: "03",
    heading: "Use One Power Emoji",
    body: "Captions with one well-placed emoji get 15% more interaction than no-emoji captions. Use it at the start or end — never mid-sentence where it breaks the flow.",
  },
  {
    step: "04",
    heading: "Add Hashtags as a Comment",
    body: "Post your caption clean, then add hashtags in the first comment. This keeps your caption looking polished while still boosting reach. See our hashtag captions page for ready-made pairs.",
  },
  {
    step: "05",
    heading: "Test Attitude vs. Self Love",
    body: "Your audience will tell you what works. Try an attitude caption one week and a self love caption the next — then check which post's engagement is higher and double down.",
  },
];
