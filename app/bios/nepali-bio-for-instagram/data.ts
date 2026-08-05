import { nepaliBios, shayariCategories as sourceCategories, pageSEO, faqs } from "@/data/nepaliBioData";

export const pageMetadata = {
    title: pageSEO.title,
    description: pageSEO.description,
    keywords: pageSEO.keywords,
    canonical: pageSEO.canonical,
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "200+ Nepali Bios · Updated 2026",
    heading: "Nepali Bio for Instagram",
    subheading: "Copy the best Nepali bios — attitude, love, sad, funny and more, ready to paste into your Instagram profile.",
    stats: [
        { value: "200+", label: "Nepali Lines" },
        { value: "9", label: "Categories" },
        { value: "1-Click", label: "Copy" },
    ],
};

export const categories = sourceCategories;
export const nepaliItems = nepaliBios;
export const faqItems = faqs.map((f, i) => ({ id: `faq-${String(i + 1).padStart(2, "0")}`, question: f.q, answer: f.a }));
