import {
    instagramBioShayari,
    shayariCategories,
    pageSEO,
    faqs,
} from "@/data/instagram-bio-shayari-hindi";

export const pageMetadata = {
    title: pageSEO.title,
    description: pageSEO.description,
    keywords:
        "hindi shayari instagram bio, instagram bio shayari hindi, shayari for instagram bio, hindi instagram bio quotes, shayari bio copy",
    canonical: pageSEO.url,
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "200+ Ready-to-Copy Shayari Bios · Updated 2026",
    heading: "Instagram Bio Shayari in Hindi",
    subheading:
        "Copy the best Hindi shayari for Instagram bios, captions and bio lines — attitude, love, sad, motivational and more.",
    stats: [
        { value: "200+", label: "Shayari Lines" },
        { value: "9", label: "Categories" },
        { value: "1-Click", label: "Copy" },
    ],
};

export const categories = shayariCategories;
export const shayariItems = instagramBioShayari;

export const faqItems = faqs.map((faq, index) => ({
    id: `faq-${String(index + 1).padStart(2, "0")}`,
    question: faq.q,
    answer: faq.a,
}));