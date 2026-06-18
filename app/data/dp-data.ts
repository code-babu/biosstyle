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