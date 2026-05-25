// bioHubData.ts — Bio Hub Page Content & SEO Data

export const bioHubMeta = {
    title: "Instagram Bio – Stylish Bios for Boys & Girls",
    description:
        "Find the best Instagram bio for boys, girls, attitude, aesthetic & Hindi. 1000+ stylish bios — copy & paste instantly. No login needed.",
    canonical: "https://biosstyle.com/bios/",
    ogTitle: "Instagram Bio Collection – Copy & Paste Stylish Bios",
    ogDescription:
        "Explore 1000+ Instagram bios for boys, girls, attitude, aesthetic, shayari & more. Fresh, stylish, and ready to copy.",
    ogImage: "https://biosstyle.com/images/bio-hub-og.jpg",
    jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Instagram Bio Hub – Stylish Bios for Boys & Girls",
        description:
            "Explore the largest collection of Instagram bios for boys, girls, attitude, aesthetic, shayari, and more.",
        url: "https://biosstyle.com/bios/",
        publisher: {
            "@type": "Organization",
            name: "BiosStyle",
            url: "https://biosstyle.com",
        },
    },
};

// ─── 20 Bio Sub-Pages (filtered from keyword data) ────────────────────────────
// Priority: Volume ≥ 22,200+ gets top placement

export interface BioPage {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    badge: string;          // e.g. "1M+ searches"
    volume: number;         // monthly search volume
    gradient: "pink" | "purple" | "cyan" | "multi";
    emoji: string;
    previewBios: string[];  // 2–3 sample bios shown on hub
    tags: string[];
}

export const bioPages: BioPage[] = [
    // ── Tier 1: 100k+ ────────────────────────────────────────────────────
    {
        slug: "instagram-bio",
        title: "Instagram Bio",
        shortTitle: "Instagram Bio",
        description:
            "The ultimate Instagram bio collection — stylish, cool, and ready to copy-paste. Whether you want an attitude bio, aesthetic bio, or a simple Instagram bio, find the perfect one here.",
        badge: "1M+ searches",
        volume: 1000000,
        gradient: "multi",
        emoji: "✨",
        previewBios: [
            "✨ Living my story · one frame at a time",
            "👑 Born to stand out · not to fit in",
            "🌙 Soft soul · sharp mind · loud dreams",
        ],
        tags: ["instagram bio", "instagram style bio", "instagram bio style", "instagram stylish bio"],
    },
    {
        slug: "instagram-bio-for-girls",
        title: "Instagram Bio for Girls",
        shortTitle: "Bio for Girls",
        description:
            "Best Instagram bio for girls — cute, classy, attitude, aesthetic, and stylish bios in English & Hindi. Cool instagram bio for girls curated fresh every week.",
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
    {
        slug: "attitude-bio-for-instagram",
        title: "Attitude Bio for Instagram",
        shortTitle: "Attitude Bio",
        description:
            "Attitude bio for instagram that hits different. Bold, savage, and unapologetically you — swag attitude bios for boys and girls.",
        badge: "74K × 4 searches",
        volume: 296000,
        gradient: "pink",
        emoji: "🔥",
        previewBios: [
            "🔥 Zero tolerance for fake · vibes only",
            "😤 Attitude is everything · rest is secondary",
            "💥 Don't follow me · I'm lost too — but make it iconic",
        ],
        tags: [
            "attitude bio for instagram",
            "attitude instagram bio",
            "instagram attitude bio",
            "instagram bio attitude",
            "attitude bio for instagram for girl",
            "bio for instagram for boy attitude",
            "bio for instagram for girls attitude",
        ],
    },
    {
        slug: "cool-bio-for-instagram",
        title: "Cool Bio for Instagram",
        shortTitle: "Cool Bio",
        description:
            "Cool bio for instagram — stand out with calm confidence. Aesthetic, chill, and effortlessly cool bios for boys and girls.",
        badge: "74K searches",
        volume: 74000,
        gradient: "cyan",
        emoji: "😎",
        previewBios: [
            "😎 Unbothered · moisturized · in my lane",
            "🌊 Ocean soul · city lights · good vibes only",
            "✌️ Living slow · thinking fast · laughing loud",
        ],
        tags: ["cool bio for instagram", "cool instagram bio for girls", "interesting bio for instagram", "attractive instagram bio"],
    },
    {
        slug: "instagram-bio-generator",
        title: "Instagram Bio Generator",
        shortTitle: "Bio Generator",
        description:
            "Generate the perfect Instagram bio in seconds. Our Instagram bio generator creates stylish, personalized bios based on your vibe, mood, and style.",
        badge: "74K searches",
        volume: 74000,
        gradient: "multi",
        emoji: "⚡",
        previewBios: [
            "⚡ Type your vibe · get your bio instantly",
            "🤖 AI-powered · human-approved bios",
            "🎨 Custom aesthetic bios in 10 seconds",
        ],
        tags: ["instagram bio generator"],
    },
    {
        slug: "instagram-bio-ideas",
        title: "Instagram Bio Ideas",
        shortTitle: "Bio Ideas",
        description:
            "Fresh Instagram bio ideas for every mood and personality. Explore bio ideas for instagram that are creative, aesthetic, and totally unique.",
        badge: "49K searches",
        volume: 49500,
        gradient: "purple",
        emoji: "💡",
        previewBios: [
            "💡 Still deciding who to be · watch this space",
            "🌈 Plot twist · the sequel is better",
            "📖 Writing my own story · chapter by chapter",
        ],
        tags: [
            "instagram bio ideas",
            "bio ideas for instagram",
            "instagram bio ideas aesthetic",
            "instagram bio captions",
        ],
    },
    {
        slug: "instagram-bio-shayari-hindi",
        title: "Instagram Bio Shayari in Hindi",
        shortTitle: "Hindi Shayari Bio",
        description:
            "Best Instagram bio shayari in Hindi — romantic, sad, motivational, and attitude shayari lines for your Instagram bio. Quotes in Hindi for instagram bio that touch the soul.",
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
        slug: "swag-attitude-bio-for-girls",
        title: "Swag Attitude Bio for Instagram Girls",
        shortTitle: "Swag Girl Bio",
        description:
            "Swag attitude bio for instagram for girl — fierce, fabulous, and full of personality. Bold bios that scream queen energy.",
        badge: "40K searches",
        volume: 40500,
        gradient: "pink",
        emoji: "👸",
        previewBios: [
            "👸 Too glam to give a damn · swag is my religion",
            "💄 Fierce by nature · classy by choice",
            "🖤 Not here to impress · here to express",
        ],
        tags: [
            "swag attitude bio for instagram for girl",
            "cool instagram bio for girls",
            "attitude bio for instagram for girl",
            "instagram bio for girls attitude",
        ],
    },
    {
        slug: "aesthetic-bio-for-instagram",
        title: "Aesthetic Bio for Instagram",
        shortTitle: "Aesthetic Bio",
        description:
            "Aesthetic bio for instagram — dreamy, poetic, and visually pleasing bios. Aesthetic instagram bios for girls and boys who live in their own beautiful world.",
        badge: "33K searches",
        volume: 33100,
        gradient: "multi",
        emoji: "🌙",
        previewBios: [
            "🌙 Lost in galaxies · poetry in my pocket",
            "🌸 Soft, wild, and deeply alive",
            "☁️ Chasing clouds · collecting moments · hoarding sunsets",
        ],
        tags: [
            "aesthetic bio for instagram",
            "aesthetic instagram bios",
            "aesthetic bio for instagram for girl",
            "instagram bio ideas aesthetic",
            "classy instagram bio",
        ],
    },
    {
        slug: "instagram-bio-copy-paste",
        title: "Instagram Bio Copy and Paste",
        shortTitle: "Copy-Paste Bio",
        description:
            "Ready-to-use Instagram bio copy and paste collection. No editing needed — just tap, copy, and paste your perfect bio instantly.",
        badge: "33K searches",
        volume: 33100,
        gradient: "cyan",
        emoji: "📋",
        previewBios: [
            "📋 Tap · copy · paste · done ✅",
            "⚡ 500+ bios ready to go — no login, no fluff",
            "🎯 Find your vibe · copy it · own it",
        ],
        tags: [
            "instagram bio copy and paste",
            "instagram bio copy paste",
            "instagram bio copy",
            "instagram vip bio",
            "instagram vip bio stylish",
        ],
    },
    {
        slug: "instagram-bio-for-yadav",
        title: "Instagram Bio for Yadav",
        shortTitle: "Yadav Bio",
        description:
            "Instagram bio for Yadav — proud, powerful, and royally swag. Best Yadav attitude bios in Hindi and English for Instagram.",
        badge: "33K searches",
        volume: 33100,
        gradient: "purple",
        emoji: "⚔️",
        previewBios: [
            "⚔️ Yadav pride · royal blood · no apologies",
            "🏹 Ahir by birth · legend by choice",
            "🔱 यदुवंशी हूँ मैं · शान से जीता हूँ",
        ],
        tags: ["instagram bio for yadav"],
    },
    {
        slug: "instagram-bio-font-style",
        title: "Instagram Bio Font Style",
        shortTitle: "Bio Font Style",
        description:
            "Stylish Instagram bio font style — copy unique fonts for boys and girls bios. Make your Instagram bio stand out with cool font styles.",
        badge: "22K+ searches",
        volume: 22200,
        gradient: "multi",
        emoji: "𝔽",
        previewBios: [
            "𝓢𝓽𝔂𝓵𝓲𝓼𝓱 · 𝓑𝓸𝓵𝓭 · 𝓤𝓷𝓲𝓺𝓾𝓮",
            "ᴄᴏᴏʟ ғᴏɴᴛ · sᴛʏʟɪsʜ ᴠɪʙᴇ · ᴄᴏᴘʏ ʀᴇᴀᴅʏ",
            "【Ｎｅｏｎ　Ｓｔｙｌｅ】· ｆｏｒ ｙｏｕｒ ＩＧ ｂｉｏ",
        ],
        tags: [
            "instagram bio font",
            "instagram bio font style",
            "instagram bio style",
            "instagram bio font style for boy",
            "instagram bio for boys stylish font",
            "instagram bio for girls stylish font",
            "instagram bio for girls stylish",
            "bio for instagram for girl in stylish font",
            "bio for instagram for boy attitude 2020 stylish",
            "instagram bio stylish",
            "instagram style bio",
        ],
    },
    {
        slug: "shiv-bhakt-bio-for-instagram",
        title: "Shiv Bhakt Bio for Instagram",
        shortTitle: "Shiv Bhakt Bio",
        description:
            "Shiv bhakt bio for instagram — powerful Mahadev devotee bios in Hindi and English. Show your devotion with pride.",
        badge: "22K searches",
        volume: 22200,
        gradient: "purple",
        emoji: "🔱",
        previewBios: [
            "🔱 हर हर महादेव · शिव का भक्त · Mahadev ki jai",
            "🕉️ Shiva devotee · simple life · powerful soul",
            "🌿 Mahadev · gratitude · faith over fear",
        ],
        tags: [
            "shiv bhakt bio for instagram",
            "mahadev bio for instagram in hindi",
        ],
    },
    {
        slug: "love-bio-for-instagram",
        title: "Love Bio for Instagram",
        shortTitle: "Love Bio",
        description:
            "Sweet and romantic love bio for instagram — express your heart in style. Couple bios, romantic lines, and love quotes for your Instagram profile.",
        badge: "22K searches",
        volume: 22200,
        gradient: "pink",
        emoji: "💕",
        previewBios: [
            "💕 Taken · totally obsessed · happily yours",
            "🌹 Love is my religion · you are my temple",
            "❤️ Two souls · one heartbeat · infinite story",
        ],
        tags: ["love bio for instagram"],
    },
    {
        slug: "sad-bio-for-instagram",
        title: "Sad Bio for Instagram",
        shortTitle: "Sad Bio",
        description:
            "Sad bio for instagram — heartfelt, emotional, and real. Express your feelings with the most moving sad bios in Hindi and English.",
        badge: "18K+ searches",
        volume: 18100,
        gradient: "purple",
        emoji: "🥀",
        previewBios: [
            "🥀 Smiling outside · breaking inside",
            "💔 Not all storms come to destroy · some come to clear the path",
            "🌧️ दर्द को समझने वाले कम होते हैं · बात करने वाले बहुत",
        ],
        tags: [
            "sad bio for instagram",
            "sad bio for instagram in hindi",
        ],
    },
    {
        slug: "short-bio-for-instagram",
        title: "Short Bio for Instagram",
        shortTitle: "Short Bio",
        description:
            "Short bio for instagram that says it all in a few words. Simple, clean, and powerful — less is more with these short Instagram bios.",
        badge: "18K searches",
        volume: 18100,
        gradient: "cyan",
        emoji: "✍️",
        previewBios: [
            "✍️ Simple. Real. Unfiltered.",
            "🌿 Just vibes.",
            "☀️ Grateful · Present · Alive",
        ],
        tags: [
            "short bio for instagram",
            "simple bio instagram",
            "simple instagram bio",
            "simple instagram bio for girls",
            "instagram bio for girls simple",
        ],
    },
    {
        slug: "funny-instagram-bios",
        title: "Funny Instagram Bios",
        shortTitle: "Funny Bios",
        description:
            "Funny instagram bios that make people stop scrolling and start laughing. Witty, sarcastic, and genuinely hilarious bios for your profile.",
        badge: "9.9K searches",
        volume: 9900,
        gradient: "multi",
        emoji: "😂",
        previewBios: [
            "😂 Currently pretending to have my life together",
            "🍕 Professional overthinker · amateur human",
            "🤡 My hobbies include breakfast, second breakfast, and judging people",
        ],
        tags: ["funny instagram bios", "cute instagram bios", "good instagram bios"],
    },
    {
        slug: "rajputana-bio-for-instagram",
        title: "Rajputana Bio for Instagram",
        shortTitle: "Rajputana Bio",
        description:
            "Rajputana bio for instagram — proud, brave, and royal. Rajput attitude bios in Hindi and English for warriors who carry their heritage with pride.",
        badge: "9.9K searches",
        volume: 9900,
        gradient: "purple",
        emoji: "🏹",
        previewBios: [
            "🏹 राजपूत हूँ · खून में शौर्य है · झुकना नहीं आता",
            "⚔️ Rajput by blood · king by nature",
            "👑 Royal roots · warrior heart · humble soul",
        ],
        tags: [
            "rajputana bio for instagram in hindi",
            "rajput instagram bio",
            "rajputana instagram bio",
        ],
    },
    {
        slug: "sanskrit-bio-for-instagram",
        title: "Sanskrit Bio for Instagram",
        shortTitle: "Sanskrit Bio",
        description:
            "Sanskrit bio for instagram — ancient wisdom for modern profiles. Sanskrit shlokas and quotes for a powerful, meaningful Instagram bio.",
        badge: "8.1K searches",
        volume: 8100,
        gradient: "cyan",
        emoji: "🕉️",
        previewBios: [
            "🕉️ सर्वे भवन्तु सुखिनः · May all beings be happy",
            "🌿 कर्म करो · फल की चिंता मत करो",
            "✨ यतो धर्मस्ततो जयः",
        ],
        tags: [
            "sanskrit bio for instagram",
            "sanskrit shlok for instagram bio",
        ],
    },
];

// ─── Hub Page Static Sections ──────────────────────────────────────────────

export const hubStats = [
    { value: "20+", label: "Bio Categories" },
    { value: "1000+", label: "Ready-to-Copy Bios" },
    // { value: "1M+", label: "Monthly Searches" },
    { value: "0", label: "Logins Required" },
];

export const hubFaqs = [
    {
        question: "What is the best Instagram bio for boys?",
        answer:
            "The best Instagram bio for boys balances attitude with personality. Popular choices include VIP bios, stylish font bios, and attitude lines that show confidence. Browse our Instagram bio for boys page for 300+ curated options.",
    },
    {
        question: "How do I write a cool Instagram bio for girls?",
        answer:
            "A cool Instagram bio for girls should reflect your personality — whether you're going for aesthetic, attitude, cute, or classy vibes. Use emojis sparingly, keep it under 150 characters, and pick a style from our bio for girls collection.",
    },
    {
        question: "Can I copy and paste these Instagram bios?",
        answer:
            "Yes! Every bio in our collection is completely free to copy and paste. No login, no sign-up required. Just tap the copy button and paste it directly into your Instagram profile.",
    },
    {
        question: "What are attitude bios for Instagram?",
        answer:
            "Attitude bios for Instagram are bold, confident lines that express your personality without apology. They're popular with boys and girls who want their profile to make a statement. Check our attitude bio for instagram page for top picks.",
    },
    {
        question: "How do I add a stylish font to my Instagram bio?",
        answer:
            "You can use our Instagram bio font style page to generate stylish fonts that work directly in Instagram bios. Simply type your bio, choose a font, and copy-paste into your Instagram profile.",
    },
    {
        question: "Are there Instagram bios available in Hindi?",
        answer:
            "Absolutely. We have a dedicated Instagram bio shayari in Hindi section with romantic, sad, motivational, and attitude shayari lines. We also cover Rajputana, Yadav, Mahadev, and regional language bios.",
    },
];

export const howToWriteBio = {
    title: "How to Write the Perfect Instagram Bio",
    steps: [
        {
            step: "01",
            heading: "Pick Your Vibe",
            body: "Decide what your Instagram bio should say about you — attitude, aesthetic, funny, or inspirational. Your bio is the first impression every visitor gets.",
        },
        {
            step: "02",
            heading: "Keep It Under 150 Characters",
            body: "Instagram limits bios to 150 characters. A concise, punchy bio with emojis performs better than a long, cluttered one. Short bio for Instagram options work especially well.",
        },
        {
            step: "03",
            heading: "Use Emojis Strategically",
            body: "One or two relevant emojis make your Instagram bio more visual and scannable. Don't overdo it — the best stylish bios use emojis to accent, not decorate.",
        },
        {
            step: "04",
            heading: "Add a Call to Action",
            body: "If you have a link in bio, point people toward it. 'DMs open', 'Check the link 👇', or 'Collabs welcome' all boost engagement.",
        },
        {
            step: "05",
            heading: "Match Your Font to Your Vibe",
            body: "Use stylish font styles from our Instagram bio font style page to add visual flair. Works great for VIP bios, boys' bios, and aesthetic bios.",
        },
    ],
};