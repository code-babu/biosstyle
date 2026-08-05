"use client";

import { useState } from "react";
import {
    pageMetadata,
    heroContent,
    allCategories,
    faqItems,
    seoIntro,
    seoTips,
    relatedPages,
    type BioCategory,
    type BioEntry,
} from "./data";
import {
    CategorySection,
    FilterTabs,
    FAQSection,
    StatBadge,
    RelatedLinks,
    useCopy,
} from "@/components/BioPageComponents";

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageMetadata.title,
    description: pageMetadata.description,
    url: pageMetadata.canonical,
    inLanguage: "en",
    dateModified: pageMetadata.lastModified,
    publisher: {
        "@type": "Organization",
        name: "BiosStyle",
        url: "https://www.biosstyle.com",
    },
    mainEntity: {
        "@type": "ItemList",
        name: "Instagram Bio for Boys",
        numberOfItems: 300,
        itemListElement: allCategories.map((cat, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: cat.title,
        })),
    },
};

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
};

export default function BioPageClient() {
    const [activeFilter, setActiveFilter] = useState("all");
    const { copiedId, copy } = useCopy(1800);

    const filteredCategories =
        activeFilter === "all"
            ? allCategories
            : allCategories.filter((category) => category.id === activeFilter);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <main id="main-content">
                <div className="mx-auto max-w-5xl px-4">
                    <header className="relative pt-12 pb-10 text-center">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff4fd8]/25 bg-[#ff4fd8]/8 px-4 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4fd8] animate-pulse" />
                            <span className="text-xs font-semibold text-[#ff4fd8] tracking-wide uppercase">
                                {heroContent.badge}
                            </span>
                        </div>

                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-4">
                            <span className="text-gradient-neon">Instagram Bio</span>
                            <br />
                            <span className="text-white">for Boys</span>
                        </h1>

                        <p className="mx-auto max-w-xl text-base text-white/55 leading-relaxed mb-8">
                            {heroContent.subheading}
                        </p>

                        <div className="mx-auto mb-8 flex max-w-xs items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.04] px-6 py-4 backdrop-blur-sm">
                            {heroContent.stats.map((stat) => (
                                <StatBadge key={stat.label} value={stat.value} label={stat.label} />
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <a
                                href="#bios"
                                className="rounded-2xl bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(255,79,216,0.35)] hover:shadow-[0_0_40px_rgba(255,79,216,0.5)] hover:scale-[1.02] transition-all duration-200"
                            >
                                Browse All Bios →
                            </a>
                            <a
                                href="#attitude"
                                className="rounded-2xl border border-white/[0.12] bg-white/[0.05] px-6 py-3 text-sm font-bold text-white/80 hover:bg-white/[0.09] hover:text-white transition-all duration-200"
                            >
                                🔥 Attitude Bios
                            </a>
                        </div>
                    </header>

                    <section className="mb-12 rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-8">
                        <h2 className="font-display text-xl font-bold text-white mb-3">
                            {seoIntro.heading}
                        </h2>
                        {seoIntro.paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className={`text-sm text-white/55 leading-relaxed ${index < seoIntro.paragraphs.length - 1 ? "mb-3" : ""
                                    }`}
                            >
                                {paragraph}
                            </p>
                        ))}
                    </section>

                    <section id="bios" aria-label="Bio collection" className="scroll-mt-20">
                        <div className="sticky top-[57px] z-30 -mx-4 px-4 py-3 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/[0.05] mb-8">
                            <FilterTabs active={activeFilter} onChange={setActiveFilter} />
                        </div>

                        <div className="flex flex-col gap-12">
                            {filteredCategories.map((category) => (
                                <CategorySection
                                    key={category.id}
                                    category={category}
                                    copiedId={copiedId}
                                    onCopy={copy}
                                />
                            ))}
                        </div>
                    </section>

                    <section aria-labelledby="tips-heading" className="mt-16">
                        <h2 id="tips-heading" className="font-display text-2xl font-bold text-white mb-2">
                            {seoTips.heading}
                        </h2>
                        <p className="text-sm text-white/45 mb-6">
                            Not sure which bio for Instagram for boys fits you? Use these tips to narrow it down fast.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {seoTips.tips.map((tip) => (
                                <div
                                    key={tip.title}
                                    className="group rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.07]"
                                >
                                    <div className="mb-2 text-2xl">{tip.icon}</div>
                                    <h3 className="font-semibold text-white mb-1.5 text-sm">{tip.title}</h3>
                                    <p className="text-xs text-white/50 leading-relaxed">{tip.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <FAQSection faqItems={faqItems} />
                    <RelatedLinks relatedPages={relatedPages} />
                </div>
            </main>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
    );
}
