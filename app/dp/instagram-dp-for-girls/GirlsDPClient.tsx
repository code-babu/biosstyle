"use client";

import { useState, useMemo } from "react";
import MasonryGallery from "@/components/dp/MasonryGallery";
import type { DPItem } from "@/data/dp-data";
import { INSTA_DP_FOR_GIRLS } from "@/data/dpallery";

// ─── Download helper ──────────────────────────────────────────────────────
async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-girls-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

// ─── Girls DP specific FAQs ────────────────────────────────────────────────
const GIRLS_DP_FAQS = [
    {
        q: "What is the best Instagram girls DP?",
        a: "The best Instagram girls DP depends on your personal style and personality. Our collection includes beautiful portraits, stylish girl DPs, confident expressions, and elegant profile pictures. Choose one that makes you feel confident and represents your best self!",
    },
    {
        q: "How do I download a girls DP for my Instagram profile?",
        a: "Simply click the 'Download' button under any girl DP image. The high-resolution image will save to your device. You can then upload it directly to your Instagram profile by going to Settings > Edit Profile > Profile Picture.",
    },
    {
        q: "Can I use these girls DPs for WhatsApp and other social apps?",
        a: "Absolutely! All our girls DP images are free and can be used on Instagram, WhatsApp, Facebook, Telegram, or any other social media platform. The HD quality works perfectly as a profile picture on any app.",
    },
    {
        q: "Why should I use a stylish girls DP?",
        a: "A stylish and beautiful girls DP helps you create a strong first impression on social media. It showcases your personality, confidence, and style. Studies show that profiles with great DPs get more followers and positive engagement.",
    },
    {
        q: "Are these girls DPs copyright-free?",
        a: "Yes! All images in our girls DP collection are royalty-free and can be downloaded and used without any restrictions. They're perfect for personal use on your Instagram, WhatsApp, and other social profiles.",
    },
    {
        q: "How often are new girls DPs added?",
        a: "We update our collection with new Instagram girls DPs every week. Follow BioStyle to never miss fresh, beautiful, and stylish girl DP options that match current trends.",
    },
];

export default function GirlsDPClient() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const girlsDPs = useMemo<DPItem[]>(
        () => INSTA_DP_FOR_GIRLS.map((dp, index) => ({
            id: `girls-dp-${index + 1}`,
            url: dp.url,
            label: dp.label,
            keyword: dp.keyword,
            h: dp.h,
            alt: `${dp.label} — ${dp.keyword}`,
            category: ["girls"],
        })),
        []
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
                        name: "Instagram Girls DP",
                        description:
                            "Best Instagram girls DP – beautiful, stylish, confident and elegant girls profile pictures.",
                        url: "https://www.biosstyle.com/dp/instagram-girls-dp",
                        publisher: {
                            "@type": "Organization",
                            name: "BioStyle",
                            url: "https://www.biosstyle.com",
                        },
                        mainEntity: {
                            "@type": "ImageGallery",
                            name: "Girls DP Gallery for Instagram",
                        },
                    }),
                }}
            />

            <main className="dp-page" aria-label="Instagram Girls DP gallery">
                {/* ══════════════════════ HERO ══════════════════════ */}
                <section className="dp-hero" aria-labelledby="dp-hero-title">
                    <div className="dp-hero__glow dp-hero__glow--left" aria-hidden />
                    <div className="dp-hero__glow dp-hero__glow--right" aria-hidden />

                    <div className="dp-hero__content">
                        <div className="dp-hero__badge">
                            <span className="dp-hero__badge-dot" aria-hidden />
                            <span>50+ Free HD Girls DPs Updated Weekly</span>
                        </div>

                        <h1 id="dp-hero-title" className="dp-hero__title">
                            Instagram Girls DP
                        </h1>

                        <p className="dp-hero__subtitle">
                            Discover the best <strong>Instagram girls DP</strong> — beautiful girl profile
                            pictures, stylish girls DPs, confident girl portraits, elegant female avatars,
                            and fashionable girl photos. All images are free to download in HD and perfect
                            for your Instagram &amp; WhatsApp profile picture.
                        </p>

                        {/* Keyword chips (SEO + UX) */}
                        <div className="dp-hero__chips" aria-label="Popular girls DP styles">
                            {[
                                "Beautiful Girl DP",
                                "Stylish Girl DP",
                                "Confident Portrait",
                                "Elegant Girl DP",
                                "Fashionable DP",
                                "Girl Profile Picture",
                            ].map((chip) => (
                                <span key={chip} className="dp-chip">
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ MASONRY GALLERY ══════════════════════ */}
                <MasonryGallery
                    items={girlsDPs}
                    title="Best Girls DP for Instagram"
                    headingId="dp-gallery-heading"
                    galleryLabel="Girls DP image gallery"
                    countText={
                        <>
                            Showing <strong>{girlsDPs.length}</strong> beautiful girls profile pictures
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
                            Why Choose BioStyle for Instagram Girls DP?
                        </h2>

                        <div className="dp-seo-grid">
                            <div className="dp-seo-block">
                                <h3>Best Instagram Girls DP Collection</h3>
                                <p>
                                    A perfect <strong>Instagram girls DP</strong> is more than just a
                                    picture — it's your digital first impression. Our curated collection
                                    features beautiful girl profile pictures with natural lighting, stylish
                                    composition, and confident expressions. Whether you want a close-up
                                    headshot, a full-body pose, or an artistic portrait, BioStyle has the
                                    perfect <strong>girls DP</strong> to showcase your personality and style.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>Stylish & Confident Girls Profile Pictures</h3>
                                <p>
                                    What makes a great <strong>girls DP for Instagram</strong> is the
                                    confidence it radiates. Our collection showcases stylish girl DPs with
                                    authentic expressions, fashionable outfits, and professional poses. Each
                                    <strong> beautiful girl profile picture</strong> is carefully curated to
                                    help you present the best, most confident version of yourself to your
                                    followers and potential connections.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>Elegant & Fashionable Girl DPs</h3>
                                <p>
                                    From trendy urban styles to classic elegant portraits, our{" "}
                                    <strong>girls DP</strong> selection offers variety for every personality.
                                    Whether you prefer modern, artistic aesthetics or timeless, sophisticated
                                    looks, you'll find the perfect <strong>fashionable girl profile picture</strong>
                                    that stands out and makes your Instagram profile unforgettable.
                                </p>
                            </div>

                            <div className="dp-seo-block">
                                <h3>Free HD Girls DPs for Instagram & WhatsApp</h3>
                                <p>
                                    All our <strong>girls DP images</strong> are completely free to download
                                    in HD quality. Use them on Instagram, WhatsApp, Facebook, or any other
                                    social platform. No watermarks, no restrictions — just beautiful, stylish
                                    girls profile pictures ready to elevate your social media presence.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════ STATS STRIP ══════════════════════ */}
                <section className="dp-stats" aria-label="BioStyle Girls DP statistics">
                    <div className="dp-container dp-stats__inner">
                        {[
                            { num: "50+", label: "Girls Profile Pictures" },
                            { num: "HD", label: "Quality Downloads" },
                            { num: "Free", label: "No Watermarks" },
                            { num: "Weekly", label: "New Girls DPs" },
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
                        Frequently Asked Questions — Instagram Girls DP
                    </h2>

                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: GIRLS_DP_FAQS.map((f) => ({
                                    "@type": "Question",
                                    name: f.q,
                                    acceptedAnswer: { "@type": "Answer", text: f.a },
                                })),
                            }),
                        }}
                    />

                    <div className="dp-faq-list" role="list">
                        {GIRLS_DP_FAQS.map((faq, i) => (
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
                            Pair Your Girls DP with the Perfect Bio
                        </h2>
                        <p className="dp-cta__desc">
                            Now that you have a beautiful girls DP, create an equally stylish and elegant
                            Instagram bio to match. Explore aesthetic quotes, confident bios, and fashionable
                            fonts that complement your new profile picture.
                        </p>
                        <a
                            href="/bios/instagram-bio-for-girls"
                            className="dp-cta__btn"
                            aria-label="Explore Instagram bio for girls"
                        >
                            Find the Perfect Bio for Your Girls DP →
                        </a>
                    </div>
                </section>
            </main>
        </>
    );
}
