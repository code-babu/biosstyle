import {
    bioCategories as sourceCategories,
    bioSymbols,
    bioFonts,
    faqs,
} from "@/data/instagram-stylish-bio-data";

export const pageMetadata = {
    title: "Instagram Stylish Bio – 500+ Cool Bios for Boys & Girls (2026)",
    description:
        "Find the best Instagram stylish bio ideas for boys and girls. Browse 500+ bios, copy fancy symbols, and generate cool fonts for your bio instantly.",
    keywords:
        "instagram stylish bio, stylish instagram bio, cool instagram bio, instagram bio with symbols, instagram font generator",
    canonical: "https://www.biosstyle.com/bios/instagram-stylish-bio",
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "500+ Stylish Bios · Updated 2026",
    heading: "Instagram Stylish Bio",
    subheading:
        "Discover copy-ready stylish Instagram bios, fancy fonts, and decorative symbols to make your profile pop.",
    stats: [
        { value: "500+", label: "Bio Ideas" },
        { value: "8", label: "Categories" },
        { value: "Font", label: "Generator" },
    ],
};

export const categories = sourceCategories;
export const symbols = bioSymbols;
export const fonts = bioFonts;
export const faqItems = faqs.map((faq, index) => ({
    id: `faq-${String(index + 1).padStart(2, "0")}`,
    question: faq.q,
    answer: faq.a,
}));