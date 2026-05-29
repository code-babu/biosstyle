"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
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
    const [copied, setCopied] = useState<string | null>(null);

    const filtered = useMemo(
        () =>
            activeCategory === "all"
                ? DP_GALLERY
                : DP_GALLERY.filter((dp) => dp.category.includes(activeCategory)),
        [activeCategory]
    );

    const copyQuote = (quote: string, id: string) => {
        navigator.clipboard.writeText(quote);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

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
                <section
                    className="dp-container dp-gallery-section"
                    aria-labelledby="dp-gallery-heading"
                >
                    <h2 id="dp-gallery-heading" className="dp-section-title">
                        {activeCategory === "all"
                            ? "Best DP for Instagram for Girls"
                            : `${DP_CATEGORIES.find((c) => c.value === activeCategory)?.label} — Instagram DP for Girls`}
                    </h2>

                    <div
                        id="dp-gallery-grid"
                        className="dp-masonry"
                        role="list"
                        aria-label="DP image gallery"
                    >
                        {filtered.map((dp) => (
                            <article
                                key={dp.id}
                                className="dp-card"
                                role="listitem"
                                aria-label={dp.label}
                            >
                                <div className={`dp-card__img-wrap ${dp.h}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={dp.url}
                                        alt={dp.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="dp-card__img"
                                        width={600}
                                        height={800}
                                    />

                                    {/* Quote overlay */}
                                    {dp.quote && (
                                        <div className="dp-card__quote-overlay" aria-hidden>
                                            <p className="dp-card__quote-text">"{dp.quote}"</p>
                                        </div>
                                    )}

                                    {/* New badge */}
                                    {dp.isNew && (
                                        <span className="dp-card__new-badge" aria-label="New">
                                            NEW
                                        </span>
                                    )}

                                    {/* Hover actions */}
                                    <div
                                        className="dp-card__actions"
                                        role="group"
                                        aria-label={`Actions for ${dp.label}`}
                                    >
                                        <button
                                            className="dp-card__btn dp-card__btn--download"
                                            onClick={() => handleDownload(dp.url, dp.label)}
                                            aria-label={`Download ${dp.label} dp for instagram`}
                                            title="Download DP"
                                        >
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                aria-hidden
                                            >
                                                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                                                <polyline points="7 10 12 15 17 10" />
                                                <line x1="12" y1="15" x2="12" y2="3" />
                                            </svg>
                                            Download
                                        </button>

                                        {dp.quote && (
                                            <button
                                                className="dp-card__btn dp-card__btn--copy"
                                                onClick={() => copyQuote(dp.quote!, dp.id)}
                                                aria-label={`Copy quote: ${dp.quote}`}
                                                title="Copy quote"
                                            >
                                                {copied === dp.id ? "✓ Copied" : "Copy Quote"}
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="dp-card__footer">
                                    <span className="dp-card__label">{dp.label}</span>
                                    <span className="dp-card__keyword">{dp.keyword}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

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
                        <a href="/instagram-bio-for-girls" className="dp-cta__btn" aria-label="Explore Instagram bio for girls">
                            Explore Instagram Bio for Girls →
                        </a>
                    </div>
                </section>
            </main>

            {/* ══════════════════════ PAGE-SCOPED STYLES ══════════════════════ */}
            <style>{`
        /* ── Reset / scope ────────────────────────────────────────── */
        .dp-page {
          --dp-pink:   #ff4fd8;
          --dp-purple: #8b5cf6;
          --dp-cyan:   #06b6d4;
          --dp-bg:     #0a0a0a;
          --dp-surface:#111111;
          --dp-border: rgba(255,255,255,0.07);
          --dp-text:   #ffffff;
          --dp-muted:  rgba(255,255,255,0.5);
          --dp-radius: 1rem;
          --dp-grad:   linear-gradient(135deg, var(--dp-pink) 0%, var(--dp-purple) 50%, var(--dp-cyan) 100%);
          width: 100%;
          min-height: 100vh;
          background: var(--dp-bg);
          color: var(--dp-text);
          font-family: 'Manrope', system-ui, sans-serif;
          overflow-x: hidden;
        }
        .dp-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.25rem;
        }

        /* ── Hero ─────────────────────────────────────────────────── */
        .dp-hero {
          position: relative;
          overflow: hidden;
          padding: 5rem 1.25rem 4rem;
          text-align: center;
        }
        .dp-hero__glow {
          position: absolute;
          width: 520px;
          height: 520px;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
        }
        .dp-hero__glow--left {
          background: rgba(255,79,216,0.14);
          top: -120px; left: -120px;
        }
        .dp-hero__glow--right {
          background: rgba(6,182,212,0.12);
          bottom: -80px; right: -80px;
        }
        .dp-hero__content {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 0 auto;
        }
        .dp-hero__badge {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          padding: .35rem 1rem;
          border-radius: 100px;
          background: rgba(255,79,216,0.1);
          border: 1px solid rgba(255,79,216,0.25);
          font-size: .78rem;
          font-weight: 600;
          letter-spacing: .05em;
          text-transform: uppercase;
          color: var(--dp-pink);
          margin-bottom: 1.5rem;
        }
        .dp-hero__badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--dp-pink);
          animation: dp-pulse 2s ease-in-out infinite;
        }
        .dp-hero__title {
          font-family: 'Outfit', system-ui, sans-serif;
          font-size: clamp(2.2rem, 6vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -.02em;
          background: var(--dp-grad);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          margin: 0 0 1.25rem;
        }
        .dp-hero__subtitle {
          font-size: clamp(.95rem, 2.2vw, 1.15rem);
          line-height: 1.75;
          color: rgba(255,255,255,0.65);
          margin: 0 0 2rem;
        }
        .dp-hero__subtitle strong {
          color: rgba(255,255,255,0.9);
          font-weight: 600;
        }
        .dp-hero__chips {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: .5rem;
        }
        .dp-chip {
          padding: .3rem .85rem;
          border-radius: 100px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          font-size: .78rem;
          font-weight: 500;
          color: rgba(255,255,255,0.6);
          transition: all .2s;
        }
        .dp-chip:hover {
          border-color: rgba(139,92,246,0.4);
          color: rgba(255,255,255,0.9);
        }

        /* ── Filters ──────────────────────────────────────────────── */
        .dp-filters {
          position: sticky;
          top: 0;
          z-index: 40;
          padding: .85rem 0;
          background: rgba(10,10,10,0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--dp-border);
        }
        .dp-filters__tabs {
          display: flex;
          gap: .5rem;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 2px;
        }
        .dp-filters__tabs::-webkit-scrollbar { display: none; }
        .dp-tab {
          flex-shrink: 0;
          padding: .45rem 1.1rem;
          border-radius: 100px;
          border: 1px solid var(--dp-border);
          background: transparent;
          color: rgba(255,255,255,0.55);
          font-size: .82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all .2s ease;
          white-space: nowrap;
        }
        .dp-tab:hover {
          border-color: rgba(139,92,246,0.4);
          color: #fff;
        }
        .dp-tab--active {
          background: var(--dp-grad);
          border-color: transparent;
          color: #fff;
        }
        .dp-filters__count {
          margin: .6rem 0 0;
          font-size: .8rem;
          color: var(--dp-muted);
        }
        .dp-filters__count strong { color: #fff; }

        /* ── Gallery ──────────────────────────────────────────────── */
        .dp-gallery-section { padding: 2.5rem 1.25rem 1rem; }
        .dp-section-title {
          font-family: 'Outfit', system-ui, sans-serif;
          font-size: clamp(1.3rem, 3vw, 1.75rem);
          font-weight: 700;
          margin: 0 0 1.75rem;
          color: #fff;
        }
        .dp-masonry {
          columns: 2;
          column-gap: .85rem;
        }
        @media (min-width: 640px)  { .dp-masonry { columns: 3; } }
        @media (min-width: 1024px) { .dp-masonry { columns: 4; } }

        /* ── Card ─────────────────────────────────────────────────── */
        .dp-card {
          break-inside: avoid;
          margin-bottom: .85rem;
          border-radius: var(--dp-radius);
          overflow: hidden;
          background: var(--dp-surface);
          border: 1px solid var(--dp-border);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .dp-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(139,92,246,0.22);
        }
        .dp-card__img-wrap {
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }
        .dp-card__img-wrap.h-60  { height: 15rem; }
        .dp-card__img-wrap.h-64  { height: 16rem; }
        .dp-card__img-wrap.h-72  { height: 18rem; }
        .dp-card__img-wrap.h-80  { height: 20rem; }
        .dp-card__img-wrap.h-96  { height: 24rem; }
        .dp-card__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .4s ease;
        }
        .dp-card:hover .dp-card__img { transform: scale(1.04); }

        /* Quote overlay */
        .dp-card__quote-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 1.25rem 1rem .85rem;
          background: linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%);
        }
        .dp-card__quote-text {
          font-size: .8rem;
          font-style: italic;
          color: rgba(255,255,255,0.9);
          margin: 0;
          line-height: 1.5;
        }

        /* New badge */
        .dp-card__new-badge {
          position: absolute;
          top: .6rem; right: .6rem;
          padding: .2rem .55rem;
          border-radius: 100px;
          background: var(--dp-grad);
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .06em;
          color: #fff;
        }

        /* Hover actions */
        .dp-card__actions {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          display: flex;
          gap: .5rem;
          padding: .75rem;
          transform: translateY(100%);
          transition: transform .25s ease;
          justify-content: center;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%);
        }
        .dp-card:hover .dp-card__actions { transform: translateY(0); }
        .dp-card__btn {
          flex: 1;
          padding: .5rem .6rem;
          border-radius: .6rem;
          border: none;
          font-size: .75rem;
          font-weight: 700;
          cursor: pointer;
          transition: all .18s;
          display: flex; align-items: center; justify-content: center; gap: .3rem;
        }
        .dp-card__btn--download {
          background: var(--dp-grad);
          color: #fff;
        }
        .dp-card__btn--download:hover { opacity: .85; }
        .dp-card__btn--copy {
          background: rgba(255,255,255,0.12);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .dp-card__btn--copy:hover { background: rgba(255,255,255,0.2); }

        .dp-card__footer {
          padding: .6rem .85rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: .5rem;
        }
        .dp-card__label {
          font-size: .8rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dp-card__keyword {
          font-size: .68rem;
          color: var(--dp-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex-shrink: 0;
        }

        /* ── SEO Section ──────────────────────────────────────────── */
        .dp-seo-section { padding: 3rem 1.25rem; }
        .dp-seo-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--dp-border);
          border-radius: 1.25rem;
          padding: 2.5rem;
        }
        .dp-seo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
          margin-top: 1.5rem;
        }
        @media (max-width: 640px) { .dp-seo-grid { grid-template-columns: 1fr; } }
        .dp-seo-block h3 {
          font-family: 'Outfit', system-ui, sans-serif;
          font-size: 1rem;
          font-weight: 700;
          margin: 0 0 .6rem;
          background: var(--dp-grad);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .dp-seo-block p {
          font-size: .88rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.58);
          margin: 0;
        }
        .dp-seo-block p strong {
          color: rgba(255,255,255,0.8);
          font-weight: 600;
        }

        /* ── Stats ────────────────────────────────────────────────── */
        .dp-stats {
          padding: 2.5rem 1.25rem;
          border-top: 1px solid var(--dp-border);
          border-bottom: 1px solid var(--dp-border);
        }
        .dp-stats__inner {
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .dp-stat {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: .25rem;
        }
        .dp-stat__num {
          font-family: 'Outfit', system-ui, sans-serif;
          font-size: 2rem;
          font-weight: 800;
          background: var(--dp-grad);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .dp-stat__label {
          font-size: .8rem;
          color: var(--dp-muted);
          font-weight: 500;
        }

        /* ── FAQ ──────────────────────────────────────────────────── */
        .dp-faq-section { padding: 3rem 1.25rem; }
        .dp-faq-list { display: flex; flex-direction: column; gap: .75rem; margin-top: 1.5rem; }
        .dp-faq-item {
          border-radius: var(--dp-radius);
          border: 1px solid var(--dp-border);
          background: rgba(255,255,255,0.03);
          overflow: hidden;
          transition: border-color .2s;
        }
        .dp-faq-item--open { border-color: rgba(139,92,246,0.35); }
        .dp-faq-q {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.1rem 1.25rem;
          background: none;
          border: none;
          color: #fff;
          font-size: .93rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: color .2s;
        }
        .dp-faq-q:hover { color: var(--dp-purple); }
        .dp-faq-chevron {
          flex-shrink: 0;
          transition: transform .25s ease;
          color: var(--dp-muted);
        }
        .dp-faq-item--open .dp-faq-chevron { transform: rotate(180deg); }
        .dp-faq-a {
          max-height: 0;
          overflow: hidden;
          transition: max-height .3s ease;
        }
        .dp-faq-item--open .dp-faq-a { max-height: 300px; }
        .dp-faq-a p {
          padding: 0 1.25rem 1.1rem;
          font-size: .87rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.58);
          margin: 0;
        }

        /* ── CTA ──────────────────────────────────────────────────── */
        .dp-cta {
          position: relative;
          overflow: hidden;
          padding: 5rem 1.25rem;
          text-align: center;
        }
        .dp-cta__glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.14), transparent 70%);
          pointer-events: none;
        }
        .dp-cta__content { position: relative; z-index: 1; max-width: 600px; margin: 0 auto; }
        .dp-cta__title {
          font-family: 'Outfit', system-ui, sans-serif;
          font-size: clamp(1.6rem, 4vw, 2.5rem);
          font-weight: 800;
          margin: 0 0 1rem;
          background: var(--dp-grad);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .dp-cta__desc {
          font-size: 1rem;
          line-height: 1.7;
          color: rgba(255,255,255,0.58);
          margin: 0 0 2rem;
        }
        .dp-cta__btn {
          display: inline-block;
          padding: .85rem 2.2rem;
          border-radius: 100px;
          background: var(--dp-grad);
          color: #fff;
          font-weight: 700;
          font-size: .95rem;
          text-decoration: none;
          transition: opacity .2s, transform .2s;
          box-shadow: 0 0 32px rgba(139,92,246,0.35);
        }
        .dp-cta__btn:hover { opacity: .88; transform: translateY(-2px); }

        /* ── Animations ───────────────────────────────────────────── */
        @keyframes dp-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: .5; transform: scale(.8); }
        }

        /* ── Mobile tweaks ────────────────────────────────────────── */
        @media (max-width: 480px) {
          .dp-hero { padding: 3.5rem 1rem 2.5rem; }
          .dp-seo-card { padding: 1.5rem; }
          .dp-card__footer { flex-direction: column; align-items: flex-start; gap: .2rem; }
        }
      `}</style>
        </>
    );
}