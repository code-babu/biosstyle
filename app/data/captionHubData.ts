// captionHubData.ts — Caption Hub Page Content & SEO Data
// Route: /captions/
// Primary target: "instagram captions for girls" (165K/mo)

export const captionHubMeta = {
    title: "Instagram Captions for Girls – Copy & Paste",
    description:
        "Best Instagram captions for girls — attitude, short, self love, cute, traditional & Hindi. 500+ captions, free to copy. No login needed.",
    canonical: "https://biosstyle.com/captions/",
    ogTitle: "Instagram Captions for Girls – 500+ Stylish Captions",
    ogDescription:
        "Short captions, attitude captions, self love captions, traditional & Hindi captions for Instagram girls. Tap to copy instantly.",
    ogImage: "https://biosstyle.com/images/caption-hub-og.jpg",
    jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Instagram Captions for Girls – Caption Hub",
        description:
            "The largest collection of Instagram captions for girls — attitude, aesthetic, short, cute, traditional, Hindi shayari and more.",
        url: "https://biosstyle.com/captions/",
        publisher: {
            "@type": "Organization",
            name: "YourSite",
            url: "https://biosstyle.com",
        },
    },
};

// ─── Caption Sub-Pages ─────────────────────────────────────────────────────────
// Ranked by: volume + low KD = fastest ranking opportunity
// KD ≤ 25 + volume ≥ 5K = priority fast-win

export interface CaptionPage {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    volume: number;
    fastWin: boolean;     // KD ≤ 25 AND volume ≥ 5K
    gradient: "pink" | "purple" | "cyan" | "multi";
    emoji: string;
    previewCaptions: string[];
    tags: string[];
}

export const captionPages: CaptionPage[] = [

    // ── Tier 1: 22K+ volume ─────────────────────────────────────────────────────

    {
        slug: "instagram-captions-for-girls",
        title: "Instagram Captions for Girls",
        shortTitle: "Captions for Girls",
        description:
            "The biggest collection of Instagram captions for girls — cute, bold, aesthetic, and attitude captions that get you noticed. Whether you need a caption for instagram for girls on your selfie or a post, find it here.",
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
            "captions for girls for instagram",
            "caption for girls instagram",
            "girls captions for instagram post",
            "caption for girls in instagram",
            "post captions for instagram for girls",
            "best captions for instagram for girls",
            "best captions for instagram post for girls",
            "best instagram captions for girls",
            "best caption for girls on instagram",
            "best caption for girls for instagram",
            "best caption for instagram girls",
            "good instagram captions for girls",
            "instagram captions for girls 2021",
            "instagram captions 2020 for girls",
        ],
    },

    {
        slug: "short-captions-for-instagram-for-girls",
        title: "Short Captions for Instagram for Girls",
        shortTitle: "Short Captions",
        description:
            "Short captions for instagram for girl that say everything in just a few words. Punchy, powerful one-liners and two-line captions — perfect for selfies, reels, and stories.",
        volume: 22200,
        fastWin: false,
        gradient: "cyan",
        emoji: "✍️",
        previewCaptions: [
            "✍️ Unbothered.",
            "🌙 Just vibes.",
            "⚡ She believed she could — so she did.",
        ],
        tags: [
            "short captions for instagram for girl",
            "short instagram captions for girls",
            "short captions for instagram for girl attitude",
            "short captions for instagram for girl smile",
            "simple instagram captions for girls",
            "one word captions for instagram for girl",
            "short self love captions for instagram for girl",
            "short self-love captions for instagram for girl",
            "short diwali captions for instagram for girl",
        ],
    },

    // ── Tier 2: 9.9K–14.8K · priority fast-wins (KD ≤ 25) ──────────────────────

    {
        slug: "attitude-captions-for-instagram-for-girls",
        title: "Attitude Captions for Instagram for Girls",
        shortTitle: "Attitude Captions",
        description:
            "Bold attitude captions for instagram for girl that command respect. From savage one-liners to fierce Hindi attitude caption for instagram for girl — own your vibe.",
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
            "attitude captions for instagram for girl",
            "attitude caption for instagram for girl",
            "attitude caption for instagram for girl in hindi",
            "short captions for instagram for girl attitude",
            "caption for instagram for girls attitude",
            "captions for instagram for girls attitude",
            "girls attitude caption for instagram",
            "killing captions for instagram for girl",
            "bad girl captions for instagram",
            "sassy instagram captions for girls",
            "hot girl captions for instagram",
        ],
    },

    {
        slug: "traditional-captions-for-instagram-for-girls",
        title: "Traditional Captions for Instagram for Girls",
        shortTitle: "Traditional Captions",
        description:
            "Traditional look captions for instagram for girl — saree, lehenga, suit, garba, and ethnic wear captions that celebrate your roots. Perfect for traditional outfit captions for instagram.",
        volume: 8100,
        fastWin: true,
        gradient: "purple",
        emoji: "🥻",
        previewCaptions: [
            "🥻 Six yards of pure grace.",
            "✨ Ethnic at heart · modern by choice.",
            "🌸 She wears her culture like a crown.",
        ],
        tags: [
            "traditional look captions for instagram for girl",
            "traditional captions for instagram pinterest for girl",
            "traditional outfit captions for instagram for girl",
            "caption for instagram post for girls in traditional",
            "caption for suit girl for instagram",
            "suits captions for instagram for girl",
            "outfit captions for instagram for girl",
            "lehenga captions for instagram for girl",
            "saree captions",
            "marathi caption for instagram for girl in saree",
        ],
    },

    {
        slug: "self-captions-for-instagram-for-girls",
        title: "Self Captions for Instagram for Girls",
        shortTitle: "Self Captions",
        description:
            "Self captions for instagram for girl — confident, self-aware, and empowering. These self love captions for instagram for girl remind the world (and yourself) of your worth.",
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
            "self captions for instagram for girl",
            "self love captions for instagram for girl",
            "short self love captions for instagram for girl",
            "short self-love captions for instagram for girl",
            "girl power captions for instagram",
            "life captions for instagram for girl",
            "story captions for instagram for girl",
            "single girl caption for instagram",
        ],
    },

    {
        slug: "caption-for-instagram-post-for-girls",
        title: "Caption for Instagram Post for Girls",
        shortTitle: "Post Captions",
        description:
            "Best caption for instagram post for girls — for selfies, reels, outfit pics, and mirror photos. Find the perfect caption for every kind of post.",
        volume: 12100,
        fastWin: false,
        gradient: "cyan",
        emoji: "📸",
        previewCaptions: [
            "📸 Living for the moments cameras can't capture.",
            "🌸 Main character energy · always.",
            "✨ Good vibes only · and good lighting.",
        ],
        tags: [
            "caption for instagram post for girls",
            "caption for girls pic on instagram",
            "caption for reels on instagram for girl",
            "mirror selfie captions for instagram for girl",
            "instagram captions for girls selfie",
            "caption for pic on instagram for girl",
            "caption for instagram girl pic",
            "instagram captions for baby girl",
            "baby girl caption for instagram",
        ],
    },

    // ── Tier 3: Niche fast-wins (KD ≤ 20, volume 1.3K–6.6K) ────────────────────

    {
        slug: "cute-captions-for-instagram-for-girls",
        title: "Cute Captions for Instagram for Girls",
        shortTitle: "Cute Captions",
        description:
            "Cute instagram captions for girls that are sweet, soft, and totally adorable. Perfect for soft girl aesthetics, OOTD posts, and feel-good selfies.",
        volume: 2900,
        fastWin: false,
        gradient: "pink",
        emoji: "🎀",
        previewCaptions: [
            "🎀 Sweet, but not simple.",
            "🍓 Made of sunshine and stubbornness.",
            "🌷 Pretty mind · kind heart · fierce soul.",
        ],
        tags: [
            "cute instagram captions for girls",
            "cute captions for girls instagram",
            "cute captions for instagram for girls",
            "cute girl captions for instagram",
            "pretty girl captions for instagram",
            "beautiful girl caption for instagram",
            "instagram captions for beautiful girl",
        ],
    },

    {
        slug: "aesthetic-captions-for-instagram-for-girls",
        title: "Aesthetic Captions for Instagram for Girls",
        shortTitle: "Aesthetic Captions",
        description:
            "Aesthetic captions for instagram for girls — dreamy, poetic, and visually perfect. Classy instagram captions for girls who live in their own soft, beautiful world.",
        volume: 1000,
        fastWin: false,
        gradient: "multi",
        emoji: "🌙",
        previewCaptions: [
            "🌙 Chasing sunsets · collecting memories.",
            "☁️ She's all poetry and no punctuation.",
            "🌿 Rooted in peace · blooming in chaos.",
        ],
        tags: [
            "aesthetic captions for instagram for girls",
            "classy instagram captions for girls",
            "elegant captions for instagram for girl",
            "unique captions for instagram for girl",
            "english captions for instagram for girl",
        ],
    },

    {
        slug: "instagram-captions-for-girls-in-hindi",
        title: "Instagram Captions for Girls in Hindi",
        shortTitle: "Hindi Captions",
        description:
            "Instagram captions for girls in Hindi — attitude shayari, love lines, sad captions, and desi girl energy. Hindi shayari captions for instagram for girl that hit the feels.",
        volume: 2900,
        fastWin: false,
        gradient: "purple",
        emoji: "🌹",
        previewCaptions: [
            "🌹 हम वो हैं जो दिल से जीते हैं।",
            "✨ शान से जियो · अंदाज़ से हँसो।",
            "🔥 लड़की हूँ · कमज़ोर नहीं।",
        ],
        tags: [
            "instagram captions for girls in hindi",
            "captions for instagram for girls in hindi",
            "caption for instagram in hindi for girl",
            "hindi shayari captions for instagram for girl",
            "shayari captions for instagram for girl",
            "unique two line hindi songs captions for instagram for girl",
            "instagram captions for girls hindi",
        ],
    },

    {
        slug: "outfit-captions-for-instagram-for-girls",
        title: "Outfit Captions for Instagram for Girls",
        shortTitle: "Outfit Captions",
        description:
            "Outfit captions for instagram for girl — from black dress captions to suit girl captions and lehenga lines. Your OOTD post deserves a killer caption.",
        volume: 4400,
        fastWin: true,
        gradient: "cyan",
        emoji: "👗",
        previewCaptions: [
            "👗 Dress like you're already famous.",
            "🖤 All black everything · no explanation needed.",
            "✨ Style is a way to say who you are without speaking.",
        ],
        tags: [
            "outfit captions for instagram for girl",
            "black dress caption for instagram for girl",
            "caption for suit girl for instagram",
            "suits captions for instagram for girl",
            "beauty instagram captions for girls",
        ],
    },

    {
        slug: "smile-captions-for-instagram-for-girls",
        title: "Smile Captions for Instagram for Girls",
        shortTitle: "Smile Captions",
        description:
            "Instagram captions for girls smile — happy, joyful, and feel-good captions that match your brightest photos. Happiness captions for instagram for girl done right.",
        volume: 5400,
        fastWin: true,
        gradient: "pink",
        emoji: "😊",
        previewCaptions: [
            "😊 Smile — it confuses people.",
            "☀️ Happiness looks gorgeous on me.",
            "🌸 She smiled and the whole room lit up.",
        ],
        tags: [
            "instagram captions for girls smile",
            "short captions for instagram for girl smile",
            "happiness captions for instagram for girl",
            "life captions for instagram for girl",
        ],
    },

    {
        slug: "nature-captions-for-instagram-for-girls",
        title: "Nature Captions for Instagram for Girls",
        shortTitle: "Nature Captions",
        description:
            "Nature captions for instagram for girl — earthy, poetic, and wanderlust-worthy. Perfect for travel photos, garden snaps, and golden-hour selfies.",
        volume: 2900,
        fastWin: true,
        gradient: "cyan",
        emoji: "🌿",
        previewCaptions: [
            "🌿 Take me where the mountains are.",
            "🌊 She's made of wildflowers and ocean air.",
            "☀️ Sunsets and souls — both irreplaceable.",
        ],
        tags: [
            "nature captions for instagram for girl",
            "life captions for instagram for girl",
        ],
    },

    {
        slug: "festival-captions-for-instagram-for-girls",
        title: "Festival Captions for Instagram for Girls",
        shortTitle: "Festival Captions",
        description:
            "Festival captions for instagram for girl — Diwali, Navratri, Garba, Eid, and more. Celebrate every occasion with the perfect festive caption.",
        volume: 4900,
        fastWin: true,
        gradient: "multi",
        emoji: "🪔",
        previewCaptions: [
            "🪔 Lit from within · Diwali edition.",
            "🌙 Chand mubarak · and good vibes.",
            "💃 Garba night · full glam · zero limits.",
        ],
        tags: [
            "diwali captions for instagram for girl",
            "short diwali captions for instagram for girl",
            "navratri captions for instagram for girl",
            "garba captions for instagram for girl",
            "eid captions for instagram for girl",
        ],
    },

    {
        slug: "funny-captions-for-instagram-for-girls",
        title: "Funny Captions for Instagram for Girls",
        shortTitle: "Funny Captions",
        description:
            "Funny instagram captions for girls that make your followers actually LOL. Witty, sarcastic, and relatable — because serious is overrated.",
        volume: 480,
        fastWin: true,
        gradient: "purple",
        emoji: "😂",
        previewCaptions: [
            "😂 Currently pretending I have my life together.",
            "🤡 I came. I saw. I made it awkward.",
            "🍕 My therapist told me to embrace my wild side — so here's my salad.",
        ],
        tags: [
            "funny instagram captions for girls",
            "cool instagram captions for girls",
        ],
    },

    {
        slug: "love-captions-for-instagram-for-girls",
        title: "Love Captions for Instagram for Girls",
        shortTitle: "Love Captions",
        description:
            "Love captions for instagram for girl — romantic, heartfelt, and sweet. For couple posts, best friend photos, and pure love-filled moments.",
        volume: 1900,
        fastWin: false,
        gradient: "pink",
        emoji: "💕",
        previewCaptions: [
            "💕 Found my person · keeping them forever.",
            "🌹 Love is not a feeling — it's a decision.",
            "❤️ My best friend is also my greatest adventure.",
        ],
        tags: [
            "love captions for instagram for girl",
            "instagram captions for girls love",
            "instagram captions for girl best friends",
            "sexy captions for instagram for girl",
            "sexy caption for instagram girls",
            "sexy captions for instagram for girls",
            "hot girl captions for instagram",
        ],
    },

    {
        slug: "punjabi-captions-for-instagram-for-girls",
        title: "Punjabi Captions for Instagram for Girls",
        shortTitle: "Punjabi Captions",
        description:
            "Best Punjabi captions for instagram for girl — bold, fun, and desi to the core. From Punjabi attitude lines to sweet shayari — your feed just got more dhamakedar.",
        volume: 1300,
        fastWin: true,
        gradient: "multi",
        emoji: "🌾",
        previewCaptions: [
            "🌾 Punjabi by birth · savage by choice.",
            "💛 Sarson de khet · te dil de sukoon.",
            "🔥 Jatt di presence — always felt, never forgotten.",
        ],
        tags: [
            "best punjabi captions for instagram for girl",
        ],
    },
];

// ─── Hub Stats ────────────────────────────────────────────────────────────────
export const captionHubStats = [
    { value: "15+", label: "Caption Categories" },
    { value: "500+", label: "Ready-to-Copy Captions" },
    // { value: "165K+", label: "Monthly Searches" },
    { value: "0", label: "Logins Required" },
];

// ─── Fast Win Keywords (surface prominently) ──────────────────────────────────
// KD ≤ 25 + volume ≥ 1K = fastest ranking pages
export const fastWinPages = [
    { label: "Attitude Captions", href: "/captions/attitude-captions-for-instagram-for-girls/", kd: 23 },
    { label: "Traditional Captions", href: "/captions/traditional-captions-for-instagram-for-girls/", kd: 10 },
    { label: "Outfit Captions", href: "/captions/outfit-captions-for-instagram-for-girls/", kd: 11 },
    { label: "Smile Captions", href: "/captions/smile-captions-for-instagram-for-girls/", kd: 14 },
    { label: "Nature Captions", href: "/captions/nature-captions-for-instagram-for-girls/", kd: 23 },
    { label: "Festival Captions", href: "/captions/festival-captions-for-instagram-for-girls/", kd: 16 },
    { label: "Funny Captions", href: "/captions/funny-captions-for-instagram-for-girls/", kd: 17 },
    { label: "Punjabi Captions", href: "/captions/punjabi-captions-for-instagram-for-girls/", kd: 25 },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const captionHubFaqs = [
    {
        question: "What are the best Instagram captions for girls?",
        answer:
            "The best Instagram captions for girls match your personality — whether that's attitude, cute, aesthetic, or funny. High-performing captions are short (under 150 characters), use 1–2 emojis, and feel authentic. Our collection covers every vibe, from short self love captions for instagram for girl to bold attitude captions.",
    },
    {
        question: "What are good short captions for Instagram for girls?",
        answer:
            "Short captions like 'Unbothered.' or 'She believed she could.' perform well because they're memorable and easy to read. Browse our short captions for instagram for girl page for 100+ copy-paste options sorted by mood.",
    },
    {
        question: "What are cute attitude captions for Instagram for girls?",
        answer:
            "Cute attitude captions balance confidence with charm — think 'Classy with a hint of savage.' or 'My vibe speaks louder than my words.' Our attitude captions for instagram for girl page has 150+ options in both English and Hindi.",
    },
    {
        question: "What captions work best for traditional outfit photos?",
        answer:
            "For saree, lehenga, or ethnic wear posts, traditional captions that celebrate culture resonate the most. Lines like 'Six yards of pure grace' or 'Ethnic at heart · modern by choice' are crowd favourites on our traditional look captions for instagram for girl page.",
    },
    {
        question: "Are there Instagram captions for girls in Hindi?",
        answer:
            "Yes — we have a dedicated section for instagram captions for girls in Hindi, including attitude shayari, love captions, and festival lines for Diwali, Navratri, Eid, and more. All captions are copy-paste ready.",
    },
    {
        question: "What are the best captions for selfies for girls on Instagram?",
        answer:
            "Selfie captions work best when they're short and confident. Our caption for instagram post for girls page includes selfie captions, mirror selfie captions, and reel captions sorted by mood — cute, attitude, aesthetic, and funny.",
    },
];

// ─── Tips Section ─────────────────────────────────────────────────────────────
export const captionTips = [
    {
        step: "01",
        heading: "Match Caption to Your Post's Energy",
        body: "A nature photo needs a different caption than a fierce attitude selfie. Use our category pages to instantly find captions that match your photo's vibe — outfit, smile, aesthetic, or traditional.",
    },
    {
        step: "02",
        heading: "Keep It Under 125 Characters",
        body: "Instagram shows only 2 lines before the 'more' cut-off on mobile. Short captions for instagram for girl that land the punchline before that cut-off get more engagement.",
    },
    {
        step: "03",
        heading: "Use One Power Emoji",
        body: "Captions with one well-placed emoji get 15% more interaction than no-emoji captions. Use it at the start or end — never mid-sentence where it interrupts the flow.",
    },
    {
        step: "04",
        heading: "Add Hashtags as a Comment",
        body: "Post your caption clean, then add hashtags in the first comment. This keeps your caption looking polished while still boosting reach.",
    },
    {
        step: "05",
        heading: "Test Attitude vs. Cute",
        body: "Your audience will tell you what works. Try an attitude caption for instagram for girl one week and a cute aesthetic one the next — then check which post's engagement is higher.",
    },
];