"use client";

import { useState, ReactNode } from "react";
import MasonryGallery from "@/components/dp/MasonryGallery";
import type { DPItem } from "@/data/dp-data";

export interface DPPageTemplateProps {
    // Page content
    pageTitle: string;
    pageSubtitle: ReactNode;
    pageDescription: string;
    chips: string[];

    // Gallery
    items: DPItem[];
    countText: ReactNode;
    onDownload: (url: string, label: string) => Promise<void>;

    // SEO blocks (4 blocks)
    seoBlocks: Array<{
        title: string;
        content: ReactNode;
    }>;

    // Stats (4 stats)
    stats: Array<{
        num: string;
        label: string;
    }>;

    // FAQs
    faqs: Array<{
        q: string;
        a: string;
    }>;

    // CTA
    ctaTitle: string;
    ctaDesc: ReactNode;
    ctaLink: string;
    ctaLinkText: string;

    // Accessibility & metadata
    headingId?: string;
    galleryLabel?: string;
    seoHeadingId?: string;
    faqHeadingId?: string;
    ctaHeadingId?: string;

    // JSON-LD data
    jsonLdCollectionData: {
        name: string;
        description: string;
        url: string;
    };
}

export default function DPPageTemplate({
    pageTitle,
    pageSubtitle,
    pageDescription,
    chips,
    items,
    countText,
    onDownload,
    seoBlocks,
    stats,
    faqs,
    ctaTitle,
    ctaDesc,
    ctaLink,
    ctaLinkText,
    headingId = "dp-gallery-heading",
    galleryLabel = "DP image gallery",
    seoHeadingId = "dp-seo-heading",
    faqHeadingId = "dp-faq-heading",
    ctaHeadingId = "dp-cta-heading",
    jsonLdCollectionData,
}: DPPageTemplateProps) {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <>
            {/* ── JSON-LD Structured Data ── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        name: jsonLdCollectionData.name,
                        description: jsonLdCollectionData.description,
                        url: jsonLdCollectionData.url,
                        publisher: {
                            "@type": "Organization",
                            name: "BioStyle",
                            url: "https://www.biosstyle.com",
                        },
                        mainEntity: {
                            "@type": "ImageGallery",
                            name: jsonLdCollectionData.name,
                        },
                    }),
                }}
            />

            <main className="dp-page" aria-label={`${jsonLdCollectionData.name} gallery`}>
                {/* ══════════════════════ HERO ══════════════════════ */}
                <section className="dp-hero" aria-labelledby={headingId}>
                    <div className="dp-hero__glow dp-hero__glow--left" aria-hidden />
                    <div className="dp-hero__glow dp-hero__glow--right" aria-hidden />

                    <div className="dp-hero__content">
                        <div className="dp-hero__badge">
                            <span className="dp-hero__badge-dot" aria-hidden />
                            <span>50+ Free HD DPs Updated Weekly</span>
                        </div>

                        <h1 id={headingId} className="dp-hero__title">
                            {pageTitle}
                        </h1>

                        <p className="dp-hero__subtitle">{pageSubtitle}</p>

                        {/* Keyword chips (SEO + UX) */}
                        <div className="dp-hero__chips" aria-label="Popular DP styles">
                            {chips.map((chip) => (
                                <span key={chip} className="dp-chip">
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ MASONRY GALLERY ══════════════════════ */}
                <MasonryGallery
                    items={items}
                    title={pageTitle}
                    headingId={headingId}
                    galleryLabel={galleryLabel}
                    countText={countText}
                    onDownload={onDownload}
                />

                {/* ══════════════════════ SEO TEXT SECTION ══════════════════════ */}
                <section
                    className="dp-container dp-seo-section"
                    aria-labelledby={seoHeadingId}
                >
                    <div className="dp-seo-card">
                        <h2 id={seoHeadingId} className="dp-section-title">
                            Why Choose BioStyle for {pageTitle}?
                        </h2>

                        <div className="dp-seo-grid">
                            {seoBlocks.map((block, i) => (
                                <div key={i} className="dp-seo-block">
                                    <h3>{block.title}</h3>
                                    <p>{block.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ STATS STRIP ══════════════════════ */}
                <section className="dp-stats" aria-label="BioStyle DP statistics">
                    <div className="dp-container dp-stats__inner">
                        {stats.map((s) => (
                            <div key={s.label} className="dp-stat">
                                <span className="dp-stat__num">{s.num}</span>
                                <span className="dp-stat__label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ══════════════════════ FAQ ══════════════════════ */}
                <section
                    className="dp-container dp-faq-section"
                    aria-labelledby={faqHeadingId}
                >
                    <h2 id={faqHeadingId} className="dp-section-title">
                        Frequently Asked Questions — {pageTitle}
                    </h2>

                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: faqs.map((f) => ({
                                    "@type": "Question",
                                    name: f.q,
                                    acceptedAnswer: { "@type": "Answer", text: f.a },
                                })),
                            }),
                        }}
                    />

                    <div className="dp-faq-list" role="list">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`dp-faq-item ${openFaq === i ? "dp-faq-item--open" : ""}`}
                                role="listitem"
                            >
                                <button
                                    className="dp-faq-q"
                                    aria-expanded={openFaq === i}
                                    aria-controls={`faq-answer-${i}`}
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    <span>{faq.q}</span>
                                    <svg
                                        className="dp-faq-chevron"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div
                                    id={`faq-answer-${i}`}
                                    className="dp-faq-a"
                                    role="region"
                                    aria-labelledby={`faq-q-${i}`}
                                >
                                    <p>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ══════════════════════ BOTTOM CTA ══════════════════════ */}
                <section className="dp-cta" aria-labelledby={ctaHeadingId}>
                    <div className="dp-cta__glow" aria-hidden />
                    <div className="dp-container dp-cta__content">
                        <h2 id={ctaHeadingId} className="dp-cta__title">
                            {ctaTitle}
                        </h2>
                        <p className="dp-cta__desc">{ctaDesc}</p>
                        <a
                            href={ctaLink}
                            className="dp-cta__btn"
                            aria-label={ctaLinkText}
                        >
                            {ctaLinkText}
                        </a>
                    </div>
                </section>
            </main>
        </>
    );
}
