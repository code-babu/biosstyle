// captionHubData.ts — Caption Hub Page Content & SEO Data

export const captionHubMeta = {
    title: "Instagram Captions for Girls – 500+ Copy & Paste Captions | BiosStyle",
    description:
        "Best Instagram captions for girls — attitude, self love, aesthetic, traditional, Hindi & more. 500+ captions free to copy-paste. No login needed. Updated weekly.",
    canonical: "https://www.biosstyle.com/captions/",
    ogTitle: "Instagram Captions for Girls – 500+ Stylish Captions",
    ogDescription:
        "Attitude captions, self love captions, aesthetic captions, traditional captions, nature captions & more. Tap to copy instantly. No login required.",
    ogImage: "https://www.biosstyle.com/images/caption-hub-og.jpg",
    jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Instagram Captions for Girls – Caption Hub",
        description:
            "The largest collection of Instagram captions for girls — attitude, aesthetic, self love, traditional, nature, Hindi, and couples captions.",
        url: "https://www.biosstyle.com/captions/",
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
    fastWin: boolean;     // KD ≤ 25 AND volume ≥ 1K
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
        title: "Traditional Captions for Instagram for Girls",
        shortTitle: "Traditional Captions",
        description:
            "Traditional look captions for instagram for girl — saree, lehenga, suit, garba, and ethnic wear captions that celebrate your roots. Perfect for every traditional outfit post.",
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
            "traditional outfit captions for instagram for girl",
            "caption for instagram post for girls in traditional",
            "caption for suit girl for instagram",
            "lehenga captions for instagram for girl",
            "saree captions for instagram for girl",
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
];

// ─── Hub Stats ─────────────────────────────────────────────────────────────────
export const captionHubStats = [
    { value: "10+", label: "Caption Categories" },
    { value: "500+", label: "Ready-to-Copy Captions" },
    { value: "Weekly", label: "Fresh Updates" },
    { value: "0", label: "Logins Required" },
];

// ─── Related Links (all 10 real routes — used for quicknav + internal linking) ──
export const captionRelatedLinks = [
    { label: "Captions for Girls", href: "/captions/instagram-captions-for-girls/" },
    { label: "Attitude Captions", href: "/captions/instagram-captions-for-girls-attitude/" },
    { label: "Traditional Captions", href: "/captions/instagram-captions-for-girls-traditional/" },
    { label: "Self Love Captions", href: "/captions/self-love-captions-for-instagram/" },
    { label: "Self Love for Girls", href: "/captions/self-love-captions-for-instagram-for-girl/" },
    { label: "Self Love in Hindi", href: "/captions/self-love-captions-in-hindi-for-instagram/" },
    { label: "Hashtag Captions", href: "/captions/hashtag-caption-for-instagram/" },
    { label: "Aesthetic Captions", href: "/captions/aesthetic-captions-for-instagram/" },
    { label: "Nature Captions", href: "/captions/nature-captions-for-instagram/" },
    { label: "Couple Captions", href: "/captions/instagram-captions-for-couples/" },
];

// ─── FAQs ──────────────────────────────────────────────────────────────────────
export const captionHubFaqs = [
    {
        question: "What are the best Instagram captions for girls?",
        answer:
            "The best Instagram captions for girls match your personality and post energy — whether that's attitude, self love, aesthetic, or traditional. Short captions under 125 characters with one emoji consistently perform best. Browse our main captions for girls page for 200+ options sorted by mood.",
    },
    {
        question: "What are good attitude captions for Instagram for girls?",
        answer:
            "Attitude captions balance confidence with personality. Lines like 'Classy with a hint of savage' or 'My attitude is the result of your actions' work across selfies and reels. Our dedicated attitude captions page has 150+ options in both English and Hindi.",
    },
    {
        question: "What captions work best for traditional outfit photos?",
        answer:
            "For saree, lehenga, or ethnic wear posts, traditional captions that celebrate culture resonate the most. Lines like 'Six yards of pure grace' or 'Ethnic at heart · modern by choice' are crowd favourites on our traditional captions for girls page.",
    },
    {
        question: "Are there self love captions for Instagram in Hindi?",
        answer:
            "Yes — our dedicated self love captions in Hindi for Instagram page has empowering Hindi lines about self-worth, confidence, and growth. All captions are copy-paste ready with no login required.",
    },
    {
        question: "What are the best aesthetic captions for Instagram?",
        answer:
            "Aesthetic captions are dreamy and poetic — think 'Chasing sunsets · collecting memories' or 'Rooted in peace · blooming in chaos.' Our aesthetic captions for Instagram page covers soft girl aesthetics, golden hour vibes, and minimalist styles.",
    },
    {
        question: "What are good nature captions for Instagram?",
        answer:
            "Nature captions work best for travel, outdoor, or golden-hour posts. Short poetic lines like 'Take me where the mountains are' or 'She's made of wildflowers and ocean air' get strong engagement. Find 100+ options on our nature captions page.",
    },
    {
        question: "Are there couple attitude captions for Instagram?",
        answer:
            "Yes! Our attitude captions for couples page is packed with power couple captions, savage duo lines, and bold romantic captions that make couple posts stand out. Great for both selfies and reels.",
    },
    {
        question: "How do I use hashtags with Instagram captions?",
        answer:
            "Post your caption clean, then add hashtags in the first comment to keep things looking polished. Our hashtag captions for Instagram page pairs ready-to-copy captions with the right hashtags for maximum reach and discoverability.",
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