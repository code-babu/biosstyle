import {
    PAGE_META,
    BIO_CATEGORIES as SOURCE_BIO_CATEGORIES,
    BIO_FOR_GIRLS as SOURCE_BIO_FOR_GIRLS,
    BIO_TIPS,
    BIO_GIRLS_FAQS,
    RELATED_CATEGORIES,
    type BioCategory as SourceBioCategory,
    type BioEntry as SourceBioEntry,
} from "@/data/bio-for-girls";

export const pageMetadata = PAGE_META;

export const heroContent = {
    badge: "450+ Ready-to-Copy Bios · Updated May 2026",
    heading: "Instagram Bio for Girls",
    subheading:
        "Find the best Instagram bio for girls — stylish, attitude, aesthetic, cute, VIP & Hindi options, all copy-paste ready.",
    stats: [
        { value: "450+", label: "Unique Bios" },
        { value: "9", label: "Categories" },
        { value: "1-Click", label: "Copy" },
    ],
};

export type BioEntry = {
    id: string;
    text: string;
    category: SourceBioCategory;
    tags: string[];
};

export type BioCategory = (typeof SOURCE_BIO_CATEGORIES)[number] & { accent: "pink" | "purple" | "cyan" | "mixed" };

const accentMap: Record<SourceBioCategory, BioCategory["accent"]> = {
    all: "mixed",
    attitude: "pink",
    aesthetic: "purple",
    cute: "cyan",
    vip: "mixed",
    hindi: "pink",
    simple: "cyan",
    stylish: "purple",
    "2-line": "pink",
};

export const bioCategories: BioCategory[] = SOURCE_BIO_CATEGORIES.map((category) => ({
    ...category,
    accent: accentMap[category.id],
}));

export const bioEntries: BioEntry[] = SOURCE_BIO_FOR_GIRLS.map((entry) => ({
    id: String(entry.id),
    text: entry.text,
    category: entry.category,
    tags: entry.tags,
}));

export const bioTips = BIO_TIPS;
export const faqItems = BIO_GIRLS_FAQS.map((faq, index) => ({
    id: `faq-${String(index + 1).padStart(2, "0")}`,
    question: faq.q,
    answer: faq.a,
}));
export const relatedPages = RELATED_CATEGORIES;
