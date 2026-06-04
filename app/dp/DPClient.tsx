"use client";

import { useState, useMemo } from "react";
    import MasonryGallery from "@/components/dp/MasonryGallery";
import {
    DP_GALLERY,
    DP_CATEGORIES,
    DP_FAQS,
    type DPCategory,
} from "@/data/dp-data";




// ─── Download helper ──────────────────────────────────────────────────────
async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

export default function DPClient() {
    const [activeCategory, setActiveCategory] = useState<DPCategory>("all");
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const filtered = useMemo(
        () =>
            activeCategory === "all"
                ? DP_GALLERY
                : DP_GALLERY.filter((dp) => dp.category.includes(activeCategory)),
        [activeCategory]
    );

    return (
        <>
            {/* ── JSON-LD Structured Data ── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        name: "Instagram DP for Girls",
                        description:
                            "Best Instagram DP for girls – cute, aesthetic, hidden face, simple and quote DPs.",
                        url: "https://www.biostyle.com/dp",
                        publisher: {
                            "@type": "Organization",
                            name: "BioStyle",
                            url: "https://www.biostyle.com",
                        },
                        mainEntity: {
                            "@type": "ImageGallery",
                            name: "Girl DP Gallery for Instagram",
                        },
                    }),
                }}
            />

            <main className="dp-page" aria-label="Instagram DP for Girls gallery">
                {/* ══════════════════════ HERO ══════════════════════ */}
                <section className="dp-hero" aria-labelledby="dp-hero-title">
                    <div className="dp-hero__glow dp-hero__glow--left" aria-hidden />
                    <div className="dp-hero__glow dp-hero__glow--right" aria-hidden />

                    <div className="dp-hero__content">
                        <div className="dp-hero__badge">
                            <span className="dp-hero__badge-dot" aria-hidden />
                            <span>200+ Free HD DPs Updated Weekly</span>
                        </div>

                        <h1 id="dp-hero-title" className="dp-hero__title">
                            Instagram DP&nbsp;for Girls
                        </h1>

                        <p className="dp-hero__subtitle">
                            Discover the best{" "}
                            <strong>girls DP for Instagram</strong> — cute girl DPs,{" "}
                            <strong>hidden face dp for instagram</strong>, aesthetic portraits,
                            simple looks, beautiful close-ups and DPs with quotes. All
                            images are free to download and perfect for your Instagram &amp;
                            WhatsApp profile picture.
                        </p>

                        {/* Keyword chips (SEO + UX) */}
                        <div className="dp-hero__chips" aria-label="Popular DP categories">
                            {[
                                "Cute Girl DP",
                                "Aesthetic DP",
                                "Hidden Face DP",
                                "Simple DP",
                                "Beautiful DP",
                                "DP with Quotes",
                            ].map((chip) => (
                                <span key={chip} className="dp-chip">
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ FILTER TABS ══════════════════════ */}
                <section
                    className="dp-filters"
                    aria-label="Filter DP by category"
                >
                    <div className="dp-container">
                        <div
                            className="dp-filters__tabs"
                            role="tablist"
                            aria-label="DP categories"
                        >
                            {DP_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.value}
                                    role="tab"
                                    aria-selected={activeCategory === cat.value}
                                    aria-controls="dp-gallery-grid"
                                    className={`dp-tab ${activeCategory === cat.value ? "dp-tab--active" : ""}`}
                                    onClick={() => setActiveCategory(cat.value)}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>

                        <p className="dp-filters__count" aria-live="polite">
                            Showing <strong>{filtered.length}</strong>{" "}
                            {activeCategory === "all"
                                ? "Instagram DPs for girls"
                                : `${DP_CATEGORIES.find((c) => c.value === activeCategory)?.label} DPs`}
                        </p>
                    </div>
                </section>

                {/* ══════════════════════ MASONRY GALLERY ══════════════════════ */}
                <MasonryGallery
                    items={filtered}
                    title={
                        activeCategory === "all"
                            ? "Best DP for Instagram for Girls"
                            : `${DP_CATEGORIES.find((c) => c.value === activeCategory)?.label} — Instagram DP for Girls`
                    }
                    headingId="dp-gallery-heading"
                    galleryLabel="DP image gallery"
                    countText={
                        <>
                            Showing <strong>{filtered.length}</strong>{" "}
                            {activeCategory === "all"
                                ? "Instagram DPs for girls"
                                : `${DP_CATEGORIES.find((c) => c.value === activeCategory)?.label} DPs`}
                        </>
                    }
                    onDownload={handleDownload}
                />

                {/* ══════════════════════ SEO TEXT SECTION ══════════════════════ */}
                <section
                    className="dp-container dp-seo-section"
                    aria-labelledby="dp-seo-heading"
                >
                    <div className="dp-seo-card">
                        <h2 id="dp-seo-heading" className="dp-section-title">
                            Why Choose BioStyle for Girl DP for Instagram?
                        </h2>

                        <div className="dp-seo-grid">
                            <div className="dp-seo-block">
                                <h3>Best DP for Instagram for Girls</h3>
                                <p>
                                    Finding the perfect <strong>instagram dp for girls</strong> is
                                    more than just picking a photo — it's about expressing your
                                    personality. Our curated collection features over 200 HD
                                    images covering every mood: from cute and playful to moody and
                                    aesthetic. Whether you want a{" "}
                                    <strong>beautiful girl dp for instagram</strong> or a soft
                                    minimal look, you'll find it here.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>Hidden Face DP for Instagram Girls</h3>
                                <p>
                                    <strong>Instagram dp for girls hidden face</strong> styles are
                                    among the most searched dp categories. Silhouettes, looking-away
                                    portraits, hair-covering-face shots — all add a layer of
                                    mystery and artistry to your profile. These DPs look equally
                                    stunning as a <strong>dp for girls instagram</strong> and on
                                    WhatsApp.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>Cute Girl Pic for DP Instagram</h3>
                                <p>
                                    A great <strong>cute girl pic for dp instagram</strong> should
                                    have good lighting, a clean composition, and a genuine emotion.
                                    Our cute category includes golden-hour portraits, pastel-toned
                                    close-ups, and candid everyday shots that work perfectly as a{" "}
                                    <strong>cute instagram whatsapp dp for girls</strong>.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>DP for Instagram for Girl with Quotes</h3>
                                <p>
                                    Pair your portrait with the right words using our{" "}
                                    <strong>dp for instagram for girl with quotes</strong>{" "}
                                    collection. From bold attitude lines to motivational phrases,
                                    each image has a carefully chosen quote that adds personality
                                    to your profile. Just tap "Copy Quote" to use it in your
                                    Instagram bio.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ STATS STRIP ══════════════════════ */}
                <section className="dp-stats" aria-label="BioStyle DP statistics">
                    <div className="dp-container dp-stats__inner">
                        {[
                            { num: "200+", label: "Girl DPs for Instagram" },
                            { num: "6", label: "DP Categories" },
                            { num: "Free", label: "HD Downloads" },
                            { num: "Weekly", label: "New DPs Added" },
                        ].map((s) => (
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
                    aria-labelledby="dp-faq-heading"
                >
                    <h2 id="dp-faq-heading" className="dp-section-title">
                        Frequently Asked Questions — Instagram DP for Girls
                    </h2>

                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: DP_FAQS.map((f) => ({
                                    "@type": "Question",
                                    name: f.q,
                                    acceptedAnswer: { "@type": "Answer", text: f.a },
                                })),
                            }),
                        }}
                    />

                    <div className="dp-faq-list" role="list">
                        {DP_FAQS.map((faq, i) => (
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
                <section className="dp-cta" aria-labelledby="dp-cta-heading">
                    <div className="dp-cta__glow" aria-hidden />
                    <div className="dp-container dp-cta__content">
                        <h2 id="dp-cta-heading" className="dp-cta__title">
                            More than just a DP?
                        </h2>
                        <p className="dp-cta__desc">
                            Craft the perfect Instagram bio to match your new girl DP — stylish
                            fonts, attitude bios, aesthetic quotes and more.
                        </p>
                        <a href="/bios/instagram-bio-for-girls" className="dp-cta__btn" aria-label="Explore Instagram bio for girls">
                            Explore Instagram Bio for Girls →
                        </a>
                    </div>
                </section>
            </main>
        </>
    );

}