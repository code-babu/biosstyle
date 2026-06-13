// dp-data.ts
// Data source for /dp page — Instagram DP for Girls gallery

export type DPCategory =
    | "all"
    | "cute"
    | "aesthetic"
    | "hidden-face"
    | "simple"
    | "beautiful"
    | "girls"
    | "sad"
    | "with-quotes"
    | "hijab"
    | "love"
    ;

export interface DPItem {
    id: string;
    url: string;
    alt: string; // SEO-rich alt text
    label: string;
    category: DPCategory[];
    keyword: string; // primary target keyword
    h: string; // masonry height class
    isNew?: boolean;
    quote?: string; // optional overlay quote
}

export const DP_CATEGORIES: { value: DPCategory; label: string }[] = [
    { value: "all", label: "All DPs" },
    { value: "cute", label: "Cute Girl DP" },
    { value: "aesthetic", label: "Aesthetic" },
    { value: "hidden-face", label: "Hidden Face" },
    { value: "simple", label: "Simple" },
    { value: "beautiful", label: "Beautiful" },
    { value: "sad", label: "Sad" },
    { value: "hijab", label: "Hijab" },
    { value: "with-quotes", label: "With Quotes" },
];

export const DP_GALLERY: DPItem[] = [
    // ── Cute ──────────────────────────────────────────────────────────────────
    {
        id: "dp-001",
        url: "https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Cute girl dp for instagram – soft pastel portrait with warm bokeh lighting",
        label: "Soft Pastels",
        category: ["cute", "aesthetic"],
        keyword: "cute girl pic for dp instagram",
        h: "h-96",
        isNew: true,
    },
    {
        id: "dp-002",
        url: "https://images.unsplash.com/photo-1527203561188-dae1bc1a417f?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Instagram dp for girls – aesthetic portrait with natural light and floral tones",
        label: "Floral Aesthetic",
        category: ["cute", "beautiful"],
        keyword: "instagram dp for girls",
        h: "h-72",
    },
    {
        id: "dp-003",
        url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Cute instagram whatsapp dp for girls – smiling close-up with golden hour glow",
        label: "Golden Hour Smile",
        category: ["cute"],
        keyword: "cute instagram whatsapp dp for girls",
        h: "h-80",
        isNew: true,
    },
    {
        id: "dp-004",
        url: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Best dp for instagram for girls – elegant side profile with dreamy blur background",
        label: "Dreamy Side Profile",
        category: ["cute", "beautiful"],
        keyword: "best dp for instagram for girls",
        h: "h-64",
    },

    // ── Aesthetic ─────────────────────────────────────────────────────────────
    {
        id: "dp-005",
        url: "https://images.unsplash.com/photo-1674932668403-33398b81c92f?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Girl dp for instagram – moody aesthetic portrait with purple and blue tones",
        label: "Moody Purple",
        category: ["aesthetic"],
        keyword: "girl dp for instagram",
        h: "h-60",
    },
    {
        id: "dp-006",
        url: "https://images.pexels.com/photos/9067815/pexels-photo-9067815.jpeg?auto=compress&cs=tinysrgb&w=700",
        alt: "Dp for girls instagram – neon aesthetic portrait with vibrant city light background",
        label: "Neon City Vibes",
        category: ["aesthetic"],
        keyword: "dp for girls instagram",
        h: "h-80",
        isNew: true,
    },
    {
        id: "dp-007",
        url: "https://images.unsplash.com/photo-1530651788726-1dbf58eeef1f?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Dp for instagram for girls – dark moody neon girl portrait aesthetic dp",
        label: "Dark Neon",
        category: ["aesthetic"],
        keyword: "dp for instagram for girls",
        h: "h-64",
    },
    {
        id: "dp-008",
        url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Beautiful girl dp for instagram – cinematic aesthetic portrait soft warm tones",
        label: "Cinematic Warm",
        category: ["aesthetic", "beautiful"],
        keyword: "beautiful girl dp for instagram",
        h: "h-72",
    },

    // ── Hidden Face ───────────────────────────────────────────────────────────
    {
        id: "dp-009",
        url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Instagram dp for girls hidden face – girl looking away with hair covering face, mystery aesthetic",
        label: "Mystery Look",
        category: ["hidden-face"],
        keyword: "instagram dp for girls hidden face",
        h: "h-96",
        isNew: true,
    },
    {
        id: "dp-010",
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Instagram dp for girls hidden face – silhouette portrait of girl against sunset sky",
        label: "Sunset Silhouette",
        category: ["hidden-face"],
        keyword: "instagram dp for girls hidden face",
        h: "h-72",
    },
    {
        id: "dp-011",
        url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Girl dp for instagram hidden face – girl with hat from behind, aesthetic travel dp",
        label: "Hat & Horizon",
        category: ["hidden-face"],
        keyword: "girl dp for instagram",
        h: "h-64",
    },
    {
        id: "dp-021",
        url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Sad DP for Instagram – moody portrait of a thoughtful girl with rainy window light",
        label: "Rainy Reflection",
        category: ["sad", "aesthetic"],
        keyword: "sad dp for instagram",
        h: "h-96",
    },
    {
        id: "dp-022",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Sad Instagram DP – emotional portrait with muted blue tones and introspective gaze",
        label: "Muted Blue",
        category: ["sad", "beautiful"],
        keyword: "sad instagram dp",
        h: "h-80",
    },
    {
        id: "dp-023",
        url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Sad DP for Instagram – quiet, soft-focus portrait expressing longing and emotion",
        label: "Quiet Longing",
        category: ["sad", "hidden-face"],
        keyword: "sad dp for instagram",
        h: "h-72",
    },

    // ── Simple ────────────────────────────────────────────────────────────────
    {
        id: "dp-012",
        url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Simple girl dp for instagram – minimal clean portrait with neutral white background",
        label: "Clean Minimal",
        category: ["simple"],
        keyword: "simple girl dp for instagram",
        h: "h-80",
    },
    {
        id: "dp-013",
        url: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Simple dp for girls for instagram – natural everyday look girl portrait, simple and elegant",
        label: "Natural Everyday",
        category: ["simple"],
        keyword: "dp for girls for instagram",
        h: "h-60",
    },
    {
        id: "dp-014",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Instagram dp images for girl – simple minimalist portrait with soft lighting",
        label: "Soft Minimal",
        category: ["simple"],
        keyword: "instagram dp images for girl",
        h: "h-72",
        isNew: true,
    },

    // ── Beautiful ─────────────────────────────────────────────────────────────
    {
        id: "dp-015",
        url: "https://images.pexels.com/photos/10307461/pexels-photo-10307461.jpeg?auto=compress&cs=tinysrgb&w=700",
        alt: "Beautiful girl dp for instagram – stunning glam portrait with bold makeup and glitter",
        label: "Glam & Bold",
        category: ["beautiful"],
        keyword: "beautiful girl dp for instagram",
        h: "h-96",
    },
    {
        id: "dp-016",
        url: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Best dp for instagram for girls – beautiful elegant portrait with floral crown",
        label: "Floral Crown",
        category: ["beautiful", "cute"],
        keyword: "best dp for instagram for girls",
        h: "h-80",
    },
    {
        id: "dp-017",
        url: "https://images.pexels.com/photos/14340459/pexels-photo-14340459.jpeg?auto=compress&cs=tinysrgb&w=700",
        alt: "Cute girls dp for instagram – beautiful girl portrait with pastel pink aesthetic background",
        label: "Pastel Pink Dream",
        category: ["beautiful", "cute"],
        keyword: "cute girls dp for instagram",
        h: "h-64",
        isNew: true,
    },

    // ── With Quotes ───────────────────────────────────────────────────────────
    {
        id: "dp-018",
        url: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Dp for instagram for girl with quotes – aesthetic portrait with motivational quote overlay",
        label: "She Believed",
        category: ["with-quotes"],
        keyword: "dp for instagram for girl with quotes",
        quote: "She believed she could, so she did.",
        h: "h-80",
    },
    {
        id: "dp-019",
        url: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Instagram dp for girls with quotes – girl portrait with attitude quote, stylish dp for girls",
        label: "Attitude Vibes",
        category: ["with-quotes"],
        keyword: "dp for instagram for girl with quotes",
        quote: "Too glam to give a damn.",
        h: "h-72",
        isNew: true,
    },
    {
        id: "dp-020",
        url: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
        alt: "Dp for instagram for girls with inspirational quote – strong independent girl aesthetic portrait",
        label: "Independent Queen",
        category: ["with-quotes"],
        keyword: "dp for instagram for girl with quotes",
        quote: "My vibe, my rules.",
        h: "h-64",
    },
];

// ── Page SEO metadata ──────────────────────────────────────────────────────
export const DP_PAGE_META = {
    title:
        "Instagram DP for Girls 2025 – Cute, Aesthetic & Beautiful Girl DP Photos",
    description:
        "Browse 200+ best Instagram DP for girls – cute girl dp, hidden face dp, aesthetic dp, simple dp and dp with quotes. Download free HD girl dp for Instagram & WhatsApp.",
    keywords: [
        "instagram dp for girls",
        "girls dp for instagram",
        "best dp for instagram for girls",
        "girl dp for instagram",
        "dp for girls instagram",
        "dp for instagram for girls",
        "instagram dp for girls hidden face",
        "cute girl pic for dp instagram",
        "beautiful girl dp for instagram",
        "simple girl dp for instagram",
        "cute instagram whatsapp dp for girls",
        "dp for instagram for girl with quotes",
        "instagram dp images for girl",
        "dp for girls for instagram",
        "cute girls dp for instagram",
    ],
};

// ── FAQ content (SEO rich snippets) ───────────────────────────────────────
export const DP_FAQS = [
    {
        q: "What is the best dp for Instagram for girls in 2025?",
        a: "The best DP for Instagram for girls in 2025 include aesthetic portraits, hidden face silhouettes, cute close-ups with bokeh backgrounds, and motivational quote overlays. Pastel tones, neon aesthetics, and golden-hour lighting are trending this year.",
    },
    {
        q: "How do I choose a cute girl pic for dp on Instagram?",
        a: "Pick a photo with good lighting, a clean or blurred background, and a pose that feels natural. Soft-smile portraits, side profiles, and hidden-face shots are popular choices for a cute girl DP on Instagram.",
    },
    {
        q: "Are hidden face DPs popular for girls on Instagram?",
        a: "Yes! Instagram DP for girls with hidden face is extremely popular because it adds mystery and an aesthetic appeal. Silhouettes, hair-covering-face shots, and looking-away portraits are the most-used hidden face dp styles.",
    },
    {
        q: "Can I use these DPs on WhatsApp too?",
        a: "Absolutely. All cute Instagram WhatsApp DP for girls in this collection are square-crop friendly and look great on both Instagram profile pictures and WhatsApp display pictures.",
    },
    {
        q: "Which dp style is best for Instagram for girls with quotes?",
        a: "Portrait photos with soft or dark backgrounds work best for DP for Instagram for girls with quotes. Minimal text, bold attitude captions, or short motivational lines layered on a moody portrait create a striking DP.",
    },
];