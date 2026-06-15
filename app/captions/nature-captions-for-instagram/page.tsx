"use client";

import { useState } from "react";
import Head from "next/head";
import { PageLayout } from "@/components/captions/PageLayout";
import {
    META,
    CAPTION_CATEGORIES,
    FAQ,
    RELATED_CATEGORIES,
    RELATED_BIOS,
} from "@/data/nature-captions-data";

export default function NatureCaptionsPage() {
    const [activeTab, setActiveTab] = useState<string | null>(null);

    const totalCaptions = CAPTION_CATEGORIES.reduce((a, c) => a + c.captions.length, 0);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: META.title,
        description: META.description,
        url: META.canonical,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.biosstyle.com" },
                { "@type": "ListItem", position: 2, name: "Captions", item: "https://www.biosstyle.com/captions" },
                { "@type": "ListItem", position: 3, name: "Nature Captions", item: META.canonical },
            ],
        },
        mainEntity: {
            "@type": "ItemList",
            name: "Nature Captions for Instagram",
            numberOfItems: totalCaptions,
            itemListElement: CAPTION_CATEGORIES.flatMap((cat, ci) =>
                cat.captions.slice(0, 3).map((caption, i) => ({
                    "@type": "ListItem",
                    position: ci * 3 + i + 1,
                    name: caption,
                }))
            ),
        },
        hasPart: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    return (
        <>
            <Head>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
                <link rel="canonical" href={META.canonical} />
                <meta name="keywords" content={META.keywords.join(", ")} />
                <meta property="og:title" content={META.title} />
                <meta property="og:description" content={META.description} />
                <meta property="og:url" content={META.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={META.title} />
                <meta name="twitter:description" content={META.description} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <PageLayout
                heroTitle="Nature Captions"
                heroSubtitle="for Instagram"
                heroDescription="The most complete collection of nature captions for Instagram — short, one-word, love, beauty, photography, waterfall, river, trekking, for girls, for boys, in Hindi, Marathi & more."
                heroBadge={{ emoji: "🌿", text: `${totalCaptions}+ Nature Captions · Updated 2026` }}
                heroStats={[
                    { number: `${totalCaptions}+`, label: "Unique captions" },
                    { number: `${CAPTION_CATEGORIES.length}`, label: "Categories" },
                    { number: "Free", label: "Copy instantly" },
                ]}
                categories={CAPTION_CATEGORIES.map((cat) => ({
                    id: cat.id,
                    emoji: cat.emoji,
                    title: cat.label,
                    captions: cat.captions,
                }))}
                activeCategory={activeTab}
                onCategoryChange={setActiveTab}
                captionLibraryTitle="Nature Captions for Instagram — All Types"
                captionLibrarySubtitle={`Browse ${CAPTION_CATEGORIES.length} categories · Click any caption to copy instantly`}
                seoSections={[
                    {
                        title: "How to Pick the Best Nature Caption for Instagram",
                        content: "The right nature caption for Instagram amplifies what the image already says. Match the energy — a serene misty forest calls for something quiet, while a dramatic mountain summit deserves something powerful. Short captions win on Reels. For photography posts, add context about what you felt behind the lens. Regional language captions in Hindi and Marathi get significantly more engagement from Indian audiences.",
                    },
                    {
                        title: "Nature Captions by Photo Type",
                        content: "Use waterfall captions for flowing water shots, river captions for serene riverside moments, green nature captions for forest photography, and trekking captions for trail posts. For golden hour and sunset shots, explore the beauty of nature captions section for lyrical options.",
                    },
                    {
                        title: "Nature Captions for Girls vs Boys",
                        content: "Nature captions for girls often lean toward poetic and empowered themes — wildflower metaphors, strength-through-softness. Nature captions for boys tend toward rugged and grounded themes — mountains, trails, rivers, and quiet confidence.",
                    },
                ]}
                faqs={FAQ}
                faqTitle="Frequently Asked Questions"
                faqSubtitle="Everything about nature captions for Instagram — answered."
                relatedCaptions={RELATED_CATEGORIES}
                relatedBios={RELATED_BIOS}
                accentColor="#06b6d4"
                gradientStart="#06b6d4"
                gradientEnd="#8b5cf6"
                bgAccent1="rgba(6,182,212,0.08)"
                bgAccent2="rgba(139,92,246,0.07)"
                bgAccent3="rgba(255,79,216,0.05)"
            />
        </>
    );
}