import {
    girlsAttitudeBioCategories as sourceCategories,
    attitudeBioTips,
    girlsFaqs,
    relatedPages as globalRelatedPages,
} from "@/data/attitudeBioData";

export const pageMetadata = {
    title: "Attitude Bio for Instagram for Girl – 96+ Queen, Swag & Savage Bios (2026)",
    description:
        "Find the best attitude bio for Instagram for girl. 96+ queen energy, swag, savage, independent, and stylish bios for girls — copy in one click.",
    keywords:
        "attitude bio for instagram for girl, bio for instagram for girls attitude, instagram bio for girls attitude, swag bio for girls instagram, queen energy bio for girls",
    canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "96+ Ready-to-Copy Bios · Updated 2026",
    heading: "Attitude Bio for Instagram for Girl",
    subheading:
        "Find the best Instagram bio for girls with attitude — queen energy, swag, savage, independent and dark bios that are ready to copy.",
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
    "queen-energy": "pink",
    "swag-girls": "mixed",
    "savage-girls": "purple",
    "independent-girls": "cyan",
    "short-attitude": "pink",
    "dark-mysterious": "purple",
    "boss-mode": "mixed",
};

export const bioCategories: BioCategory[] = sourceCategories.map((category) => ({
    id: category.id,
    title: category.title,
    description: category.description,
    emoji: category.emoji,
    accent: accentMap[category.id] ?? "mixed",
    bios: category.bios.map((text, index) => ({
        id: `${category.id}-${String(index + 1).padStart(2, "0")}`,
        text,
        tags: [category.id],
    })),
}));

export const bioTips = attitudeBioTips;

export const faqItems = girlsFaqs.map((faq, index) => ({
    id: `faq-${String(index + 1).padStart(2, "0")}`,
    question: faq.q,
    answer: faq.a,
}));

export const relatedPages = globalRelatedPages.map((page) => ({
    href: page.href,
    label: page.title,
    emoji: page.emoji,
}));