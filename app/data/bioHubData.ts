// bioHubData.ts — Bio Hub Page Content & SEO Data

export const bioHubMeta = {
    title: "Instagram Bio – 1000+ Stylish Bios for Boys & Girls | BiosStyle",
    description:
        "Find the best Instagram bio for boys, girls, attitude, aesthetic, shayari & Hindi. 1000+ stylish bios — copy & paste instantly. No login needed. Updated weekly.",
    canonical: "https://www.biosstyle.com/bios/",
    ogTitle: "Instagram Bio Collection – Copy & Paste 1000+ Stylish Bios",
    ogDescription:
        "Explore 1000+ Instagram bios for boys, girls, attitude, aesthetic, shayari, Nepali & more. Fresh, stylish, and ready to copy. No login required.",
    ogImage: "https://www.biosstyle.com/images/bio-hub-og.jpg",
    jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Instagram Bio Hub – Stylish Bios for Boys & Girls",
        description:
            "Explore the largest collection of Instagram bios for boys, girls, attitude, aesthetic, shayari, Nepali, and more. 1000+ bios, free to copy-paste.",
        url: "https://www.biosstyle.com/bios/",
        publisher: {
            "@type": "Organization",
            name: "BiosStyle",
            url: "https://www.biosstyle.com",
        },
    },
};

// ─── Bio Sub-Pages ─────────────────────────────────────────────────────────────
// Slugs match actual live routes on biosstyle.com

export interface BioPage {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    badge: string;
    volume: number;         // monthly search volume (used for tier sorting)
    gradient: "pink" | "purple" | "cyan" | "multi";
    emoji: string;
    previewBios: string[];  // 2–3 sample bios shown on hub
    tags: string[];
}

export const bioPages: BioPage[] = [
    // ── Tier 1: 100k+ ────────────────────────────────────────────────────────
    {
        slug: "instagram-bio-for-girls",
        title: "Instagram Bio for Girls",
        shortTitle: "Bio for Girls",
        description:
            "Best Instagram bio for girls — cute, classy, attitude, aesthetic, and stylish bios in English & Hindi. 300+ cool instagram bios for girls curated fresh every week.",
        badge: "450K searches",
        volume: 450000,
        gradient: "pink",
        emoji: "💅",
        previewBios: [
            "💅 Boss of my own life · classy never trashy",
            "🦋 Soft girl era · main character energy · 444",
            "🌸 She's a storm with a soft touch",
        ],
        tags: [
            "instagram bio for girls",
            "bio for instagram for girls",
            "cool instagram bio for girls",
            "instagram bio for girls attitude",
            "instagram bio for girls simple",
            "best bio for instagram for girls",
            "best instagram bio for girl",
            "aesthetic bio for instagram for girl",
            "simple instagram bio for girls",
            "english bio for instagram for girl",
            "2 line bio for instagram for girl",
            "swag attitude bio for instagram for girl",
            "instagram bio style girl",
            "instagram girls bio",
            "bio for instagram girls",
        ],
    },
    {
        slug: "instagram-bio-for-boys",
        title: "Instagram Bio for Boys",
        shortTitle: "Bio for Boys",
        description:
            "Find the best Instagram bio for boys — attitude, stylish, VIP, cool, and impressive bios in stylish fonts. The go-to collection for bio for instagram for boys.",
        badge: "301K searches",
        volume: 301000,
        gradient: "purple",
        emoji: "👑",
        previewBios: [
            "👑 King of my own kingdom · grind in silence",
            "🔥 Born savage · raised legendary · staying royal",
            "🚀 Self-made · gym 🏋️ · code 💻 · dreams 🌙",
        ],
        tags: [
            "instagram bio for boys",
            "bio for instagram for boys",
            "best bio for instagram for boys",
            "bio for instagram for boy attitude",
            "instagram bio for boys stylish",
            "instagram bio for boys stylish font",
            "impressive instagram bio for boys",
            "instagram vip bio for boy",
            "bio for instagram boys",
            "boys instagram bio",
            "2 line bio for instagram for boy",
            "bio for instagram for boy attitude in hindi",
            "instagram bio for school boy",
        ],
    },

    // ── Tier 2: 22k–100k ─────────────────────────────────────────────────────
    {
        slug: "instagram-bio-for-boys-attitude",
        title: "Attitude Bio for Boys",
        shortTitle: "Boys Attitude Bio",
        description:
            "Bold, savage, and unapologetically alpha — the best attitude Instagram bio for boys. VIP vibes, swag lines, and king-energy bios that make your profile unforgettable.",
        badge: "74K searches",
        volume: 74000,
        gradient: "purple",
        emoji: "🔥",
        previewBios: [
            "🔥 My silence is my attitude · read it",
            "😤 Kings don't explain themselves to peasants",
            "💥 Born to win · trained to fight · built different",
        ],
        tags: [
            "attitude bio for instagram for boys",
            "instagram bio for boys attitude",
            "bio for instagram for boy attitude",
            "swag attitude bio for instagram for boy",
            "instagram vip bio for boy",
            "attitude instagram bio boys",
        ],
    },
    {
        slug: "instagram-bio-for-girls-attitude",
        title: "Attitude Bio for Girls",
        shortTitle: "Girls Attitude Bio",
        description:
            "Swag attitude bio for instagram for girl — fierce, fabulous, and full of personality. Bold bios that scream queen energy and unapologetic confidence.",
        badge: "74K searches",
        volume: 74000,
        gradient: "pink",
        emoji: "👸",
        previewBios: [
            "👸 Too glam to give a damn · swag is my religion",
            "💄 Fierce by nature · classy by choice",
            "🖤 Not here to impress · here to express",
        ],
        tags: [
            "attitude bio for instagram for girl",
            "instagram bio for girls attitude",
            "swag attitude bio for instagram for girl",
            "cool instagram bio for girls",
            "bio for instagram for girls attitude",
        ],
    },
    {
        slug: "instagram-bio-shayari-hindi",
        title: "Instagram Bio Shayari in Hindi",
        shortTitle: "Hindi Shayari Bio",
        description:
            "Best Instagram bio shayari in Hindi — romantic, sad, motivational, and attitude shayari lines. Quotes in Hindi for instagram bio that touch the soul.",
        badge: "40K+ searches",
        volume: 40500,
        gradient: "pink",
        emoji: "🌹",
        previewBios: [
            "🌹 दिल से दिल्ली · चाय + किताबें · ज़िन्दगी मेरी मर्ज़ी",
            "✨ खामोशी में भी बात होती है · बस सुनना आना चाहिए",
            "🔥 शेर हूँ मैं · पिंजरे में नहीं · खुले आसमान में",
        ],
        tags: [
            "instagram bio shayari hindi",
            "instagram bio shayari",
            "sad bio for instagram in hindi",
            "quotes in hindi for instagram bio",
            "instagram bio quotes in hindi",
            "bio quotes for instagram in hindi",
            "motivation bio for instagram in hindi",
            "rajputana bio for instagram in hindi",
            "instagram bio hindi",
            "mahadev bio for instagram in hindi",
            "bio for instagram for boy attitude in hindi",
            "best hindi lines for instagram bio",
            "best quotes for instagram bio in hindi",
        ],
    },
    {
        slug: "nepali-bio-for-instagram",
        title: "Nepali Bio for Instagram",
        shortTitle: "Nepali Bio",
        description:
            "Best Nepali bio for Instagram — attitude, love, sad, and stylish bios in Nepali language. Represent your culture with pride on your Instagram profile.",
        badge: "33K searches",
        volume: 33100,
        gradient: "cyan",
        emoji: "🏔️",
        previewBios: [
            "🏔️ नेपाली हुँ · गर्व छ · सधैं शान्त",
            "🌄 हिमालय को छोरो · मन पहाड जस्तो",
            "🇳🇵 Simple Nepali · big dreams · proud heart",
        ],
        tags: [
            "nepali bio for instagram",
            "instagram bio in nepali",
            "nepali instagram bio",
            "nepali attitude bio for instagram",
            "best nepali bio for instagram",
        ],
    },
    {
        slug: "instagram-stylish-bio",
        title: "Instagram Stylish Bio",
        shortTitle: "Stylish Bio",
        description:
            "Stand out with a stylish Instagram bio — unique fonts, cool symbols, and creative layouts. The best stylish bio for instagram boys and girls who want to make an impression.",
        badge: "33K searches",
        volume: 33100,
        gradient: "multi",
        emoji: "𝔽",
        previewBios: [
            "𝓢𝓽𝔂𝓵𝓲𝓼𝓱 · 𝓑𝓸𝓵𝓭 · 𝓤𝓷𝓲𝓺𝓾𝓮",
            "ᴄᴏᴏʟ ғᴏɴᴛ · sᴛʏʟɪsʜ ᴠɪʙᴇ · ᴄᴏᴘʏ ʀᴇᴀᴅʏ",
            "【Ｎｅｏｎ　Ｓｔｙｌｅ】· ｆｏｒ ｙｏｕｒ ＩＧ ｂｉｏ",
        ],
        tags: [
            "instagram stylish bio",
            "instagram bio font",
            "instagram bio font style",
            "instagram bio style",
            "instagram bio font style for boy",
            "instagram bio for boys stylish font",
            "instagram bio for girls stylish font",
            "instagram bio for girls stylish",
            "bio for instagram for girl in stylish font",
            "instagram bio stylish",
            "instagram style bio",
        ],
    },
    {
        slug: "quotes-in-hindi-for-instagram-bio",
        title: "Quotes in Hindi for Instagram Bio",
        shortTitle: "Hindi Quotes Bio",
        description:
            "Best quotes in Hindi for Instagram bio — motivational, love, attitude, and life quotes in Hindi. Copy-paste Hindi quotes that make your bio meaningful and powerful.",
        badge: "22K+ searches",
        volume: 22200,
        gradient: "purple",
        emoji: "📿",
        previewBios: [
            "📿 जो मिला है उसे खो मत · जो है उसे भुला मत",
            "🌟 मंज़िल मिलेगी · भटके हुए हैं हम · राही नहीं",
            "🔥 ज़िन्दगी एक जंग है · लड़ना सीखो",
        ],
        tags: [
            "quotes in hindi for instagram bio",
            "instagram bio quotes in hindi",
            "bio quotes for instagram in hindi",
            "best quotes for instagram bio in hindi",
            "motivational quotes for instagram bio in hindi",
            "love quotes in hindi for instagram bio",
            "attitude quotes in hindi for instagram bio",
        ],
    },

    // ── Tier 3: Under 22k ─────────────────────────────────────────────────────
    {
        slug: "sad-bio-instagram-in-hindi",
        title: "Sad Bio for Instagram in Hindi",
        shortTitle: "Sad Hindi Bio",
        description:
            "Heartfelt sad bio for Instagram in Hindi — emotional shayari, broken heart lines, and painful quotes. Express your feelings in the most moving way.",
        badge: "18K+ searches",
        volume: 18100,
        gradient: "purple",
        emoji: "🥀",
        previewBios: [
            "🥀 मुस्कुराता हूँ · रोता भी हूँ · अकेले में",
            "💔 दर्द को समझने वाले कम होते हैं · बात करने वाले बहुत",
            "🌧️ टूटा हूँ · बिखरा नहीं · अभी बाकी है",
        ],
        tags: [
            "sad bio for instagram in hindi",
            "sad instagram bio in hindi",
            "dard bhari bio for instagram in hindi",
            "broken heart bio in hindi for instagram",
            "emotional bio for instagram in hindi",
        ],
    },
    {
        slug: "swag-attitude-bio-for-instagram-for-girl",
        title: "Swag Attitude Bio for Instagram for Girl",
        shortTitle: "Swag Girl Bio",
        description:
            "Swag attitude bio for instagram for girl — the ultimate collection of savage, fierce, and fabulous bios. Queen energy bios that announce your presence before you even enter.",
        badge: "40K searches",
        volume: 40500,
        gradient: "pink",
        emoji: "💋",
        previewBios: [
            "💋 Too hot to handle · too cold to hold",
            "🖤 My vibe speaks louder than my words",
            "👑 She's not sugar · she's fire with a crown",
        ],
        tags: [
            "swag attitude bio for instagram for girl",
            "attitude bio for instagram for girl",
            "instagram bio for girls attitude",
            "cool instagram bio for girls",
            "queen attitude bio for instagram",
            "savage bio for instagram for girl",
        ],
    },
];

// ─── Hub Page Static Sections ──────────────────────────────────────────────────

export const hubStats = [
    { value: "10+", label: "Bio Categories" },
    { value: "1000+", label: "Ready-to-Copy Bios" },
    { value: "Weekly", label: "Fresh Updates" },
    { value: "0", label: "Logins Required" },
];

export const hubFaqs = [
    {
        question: "What is the best Instagram bio for boys?",
        answer:
            "The best Instagram bio for boys balances attitude with personality. Popular choices include VIP bios, stylish font bios, and attitude lines that show confidence. Browse our Instagram bio for boys and attitude bio for boys pages for 300+ curated options.",
    },
    {
        question: "How do I write a cool Instagram bio for girls?",
        answer:
            "A cool Instagram bio for girls should reflect your personality — whether you're going for aesthetic, attitude, cute, or classy vibes. Use emojis sparingly, keep it under 150 characters, and pick a style from our bio for girls or swag attitude bio for girls collection.",
    },
    {
        question: "Can I copy and paste these Instagram bios?",
        answer:
            "Yes! Every bio in our collection is completely free to copy and paste. No login, no sign-up required. Just tap the copy button and paste it directly into your Instagram profile.",
    },
    {
        question: "Are there Instagram bios available in Hindi?",
        answer:
            "Absolutely. We have dedicated pages for Instagram bio shayari in Hindi, quotes in Hindi for Instagram bio, and sad bio in Hindi. We also cover attitude shayari, motivational lines, and regional language bios.",
    },
    {
        question: "Is there a Nepali bio for Instagram?",
        answer:
            "Yes! Our Nepali bio for Instagram page has attitude, love, sad, and stylish bios written in the Nepali language — perfect for users who want to express their culture and identity on their profile.",
    },
    {
        question: "What is a swag attitude bio for girls?",
        answer:
            "A swag attitude bio for girls is a fierce, confident, and bold bio that expresses queen energy. These bios are popular with girls who want their Instagram profile to make a strong first impression. Check our dedicated swag attitude bio for girls page for 100+ options.",
    },
    {
        question: "How do I add a stylish font to my Instagram bio?",
        answer:
            "Visit our Instagram stylish bio page to browse bios with unique fonts and symbols that render inside Instagram. Simply copy the stylish text and paste it into your Instagram profile bio field.",
    },
    {
        question: "What are attitude bios for Instagram boys?",
        answer:
            "Attitude bios for Instagram boys are bold, savage lines that project confidence and personality. They're great for boys who want their profile to command respect. Our attitude bio for boys page has 200+ options ranging from VIP bios to king-energy lines.",
    },
];

export const howToWriteBio = {
    title: "How to Write the Perfect Instagram Bio",
    steps: [
        {
            step: "01",
            heading: "Pick Your Vibe",
            body: "Decide what your Instagram bio should say about you — attitude, aesthetic, funny, sad, or inspirational. Your bio is the first impression every visitor gets, so make it count.",
        },
        {
            step: "02",
            heading: "Keep It Under 150 Characters",
            body: "Instagram limits bios to 150 characters. A concise, punchy bio with emojis performs better than a long, cluttered one. Short bios that say everything in one line work especially well.",
        },
        {
            step: "03",
            heading: "Use Emojis Strategically",
            body: "One or two relevant emojis make your Instagram bio more visual and scannable. Don't overdo it — the best stylish bios use emojis to accent, not decorate every word.",
        },
        {
            step: "04",
            heading: "Add a Call to Action",
            body: "If you have a link in bio, point people toward it. 'DMs open', 'Check the link 👇', or 'Collabs welcome' all boost engagement and give visitors a reason to act.",
        },
        {
            step: "05",
            heading: "Use Stylish Fonts for Flair",
            body: "Use stylish text from our Instagram stylish bio page to add visual flair. Unique fonts work great for VIP bios, boys' attitude bios, and aesthetic bios for girls.",
        },
    ],
};

// ─── Internal Link Hub (for SEO interlinking) ─────────────────────────────────
export const relatedLinks = [
    { label: "Bio for Girls", href: "/bios/instagram-bio-for-girls/" },
    { label: "Bio for Boys", href: "/bios/instagram-bio-for-boys/" },
    { label: "Boys Attitude Bio", href: "/bios/instagram-bio-for-boys-attitude/" },
    { label: "Girls Attitude Bio", href: "/bios/instagram-bio-for-girls-attitude/" },
    { label: "Swag Girl Bio", href: "/bios/swag-attitude-bio-for-instagram-for-girl/" },
    { label: "Hindi Shayari Bio", href: "/bios/instagram-bio-shayari-hindi/" },
    { label: "Quotes in Hindi", href: "/bios/quotes-in-hindi-for-instagram-bio/" },
    { label: "Sad Hindi Bio", href: "/bios/sad-bio-instagram-in-hindi/" },
    { label: "Nepali Bio", href: "/bios/nepali-bio-for-instagram/" },
    { label: "Stylish Bio", href: "/bios/instagram-stylish-bio/" },
];