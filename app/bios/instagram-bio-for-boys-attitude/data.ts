import {
    boysAttitudeBioCategories as rawCategories,
    attitudeBioTips,
    boysFaqs,
    relatedPages as globalRelatedPages,
} from "@/data/attitudeBioData";

export const pageMetadata = {
    title: "Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)",
    description:
        "Find the best attitude bio for Instagram for boy. 96+ savage, king, swag & motivational bios for boys with attitude. Copy in one click.",
    keywords:
        "attitude bio for instagram, instagram bio for boys attitude, bio for instagram for boy attitude, swag attitude bio for instagram for boy, attitude bio for boys instagram",
    canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude",
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "96+ Ready-to-Copy Bios · Updated 2026",
    heading: "Attitude Bio for Instagram for Boy",
    subheading:
        "Pick the best Instagram bio for boys with attitude — savage, king, swag, dark, and motivational phrases that copy instantly.",
    stats: [
        { value: "96+", label: "Attitude Bios" },
        { value: "8", label: "Categories" },
        { value: "1-Click", label: "Copy" },
    ],
};

export type BioEntry = {
    id: string;
    text: string;
    tags: string[];
};

export type BioCategory = {
    id: string;
    title: string;
    description: string;
    emoji: string;
    accent: "pink" | "purple" | "cyan" | "mixed";
    bios: BioEntry[];
};

const accentMap: Record<string, BioCategory["accent"]> = {
    attitude: "pink",
    stylish: "purple",
    "two-line": "cyan",
    swag: "mixed",
    motivational: "purple",
    hindi: "pink",
    simple: "cyan",
    savage: "pink",
    love: "mixed",
};

export const allCategories: BioCategory[] = rawCategories.map((category) => ({
    id: category.id,
    title: category.title,
    description: category.description,
    emoji: category.emoji,
    accent: accentMap[category.id] ?? "pink",
    bios: category.bios.map((text, index) => ({
        id: `${category.id}-${String(index + 1).padStart(2, "0")}`,
        text,
        tags: [category.id],
    })),
}));

export const seoIntro = {
    heading: "What Makes a Great Attitude Bio for Instagram?",
    paragraphs: [
        "A powerful attitude bio for Instagram doesn't try to please everyone — it filters them. The boys who get the most profile visits aren't the ones with the longest bios. They're the ones with the most honest, self-assured lines.",
        "An Instagram bio for boys with attitude should feel like a handshake — firm, confident, and immediately telling you what kind of person you're dealing with.",
        "Whether you want a savage one-liner, a king-energy statement, a lone-wolf ethos, or a swag-dripped caption — our collection has 96+ options across 8 styles.",
    ],
};

export const seoTips = {
    heading: "How to Write the Perfect Attitude Bio for Instagram Boys",
    tips: [
        {
            title: "Keep it short and sharp",
            body: "Short bios get noticed faster. Choose a strong opener, then stop. One bold line often beats a long explanation.",
            icon: "⚡",
        },
        {
            title: "Show confidence, not arrogance",
            body: "Use bold words, but keep the tone grounded. Confident lines feel powerful; arrogant lines feel try-hard.",
            icon: "👑",
        },
        {
            title: "Pick one strong mood",
            body: "Savage, swag, dark, or motivational — choose one attitude and stick with it. Mixing too many moods can dilute the impact.",
            icon: "🔥",
        },
    ],
};

export const faqItems = boysFaqs.map((faq, index) => ({
    id: `faq-${String(index + 1).padStart(2, "0")}`,
    question: faq.q,
    answer: faq.a,
}));

export const relatedPages = globalRelatedPages.map((page) => ({
    href: page.href,
    label: page.title,
    emoji: page.emoji,
}));
