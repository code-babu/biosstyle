"use client";

import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
    CATEGORIES,
    QUOTES,
    FILTER_TABS,
    FAQ_DATA,
    TIPS,
    catColor,
    buildStyles,
    type Quote,
} from "@/data/quotes-in-hindi-for-instagram-bio";

// ─── Component ────────────────────────────────────────────────────────────────

export default function QuotesInHindiForInstagramBio() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const filtered = activeFilter === "All" ? QUOTES : QUOTES.filter((q) => q.category === activeFilter);

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2000);
        });
    };

    // ── Styles ──
    const s = buildStyles();

    return (
        <>
            <Head>
                <title>Quotes in Hindi for Instagram Bio – 100+ Best Hindi Bio Quotes (2026)</title>
                <meta
                    name="description"
                    content="Discover 100+ best quotes in Hindi for Instagram bio. Copy-ready bio quotes for Instagram in Hindi — attitude, love, motivational & deep. Top picks for quotes for Instagram bio in Hindi 2026."
                />
                <meta
                    name="keywords"
                    content="quotes in hindi for instagram bio, best quotes for instagram bio in hindi, bio quotes for instagram in hindi, quotes for instagram bio in hindi"
                />
                <meta property="og:title" content="Quotes in Hindi for Instagram Bio – 100+ Best Hindi Bio Quotes" />
                <meta
                    property="og:description"
                    content="Copy-ready quotes in Hindi for Instagram bio. Attitude, love, deep & motivational — all the best quotes for your Instagram bio in Hindi."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio" />
                <link rel="canonical" href="https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "ItemList",
                            name: "Quotes in Hindi for Instagram Bio",
                            description: "Best Hindi quotes for Instagram bio — attitude, love, motivational and deep.",
                            numberOfItems: QUOTES.length,
                            itemListElement: QUOTES.slice(0, 10).map((q, i) => ({
                                "@type": "ListItem",
                                position: i + 1,
                                name: q.hindi,
                            })),
                        }),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: FAQ_DATA.map((f) => ({
                                "@type": "Question",
                                name: f.q,
                                acceptedAnswer: { "@type": "Answer", text: f.a },
                            })),
                        }),
                    }}
                />
            </Head>

            <div style={s.page}>

                {/* ── Hero ── */}
                <header style={s.hero}>
                    <div style={s.heroBg} aria-hidden />
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div style={s.badge}>
                            <span>✦</span>
                            <span>2026 Collection</span>
                        </div>
                        <h1 style={s.h1}>
                            Quotes in Hindi for Instagram Bio
                        </h1>
                        <p style={s.heroSub}>
                            खुद को express करो अपनी भाषा में। यहाँ मिलेंगे सबसे बेहतरीन{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>bio quotes for Instagram in Hindi</strong> —
                            attitude, love, motivational और deep — सब एक जगह।
                        </p>
                        <div style={s.statRow}>
                            {[
                                { num: `${QUOTES.length}+`, label: "Hindi Quotes" },
                                { num: "9", label: "Categories" },
                                { num: "1-Click", label: "Copy" },
                                { num: "100%", label: "Free" },
                            ].map((stat) => (
                                <div key={stat.label} style={s.statItem}>
                                    <div style={s.statNum}>{stat.num}</div>
                                    <div style={s.statLabel}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>

                <div style={s.divider} aria-hidden />

                {/* ── Intro ── */}
                <section style={s.section}>
                    <div style={s.introBox}>
                        <p style={s.introText}>
                            Instagram bio आपका पहला impression होता है — और जब वो हिंदी में हो, तो वो और भी दिल को छू जाता है।
                            अगर आप{" "}
                            <strong style={{ color: "#e9d5ff" }}>best quotes for Instagram bio in Hindi</strong> ढूंढ रहे हैं,
                            तो आप सही जगह आए हैं। चाहे आप attitude दिखाना चाहते हों, love express करना हो, खुद को motivate
                            करना हो, या बस कुछ deep और meaningful लिखना हो — हमारा{" "}
                            <strong style={{ color: "#e9d5ff" }}>quotes for Instagram bio in Hindi</strong> का यह collection
                            हर mood के लिए तैयार है। सभी quotes copy-ready हैं — बस click करो और paste करो।
                        </p>
                    </div>

                    {/* Filter tabs */}
                    <div style={s.filterWrap} role="tablist" aria-label="Quote categories">
                        {FILTER_TABS.map((tab) => (
                            <button
                                key={tab}
                                role="tab"
                                aria-selected={activeFilter === tab}
                                onClick={() => setActiveFilter(tab)}
                                style={s.filterBtn(activeFilter === tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <h2 style={{ ...s.sectionTitle, marginBottom: 4 }}>
                        {activeFilter === "All"
                            ? "सभी Hindi Instagram Bio Quotes"
                            : `${activeFilter} — Quotes in Hindi for Instagram Bio`}
                    </h2>
                    <p style={s.sectionSub}>
                        {filtered.length} quotes मिले — copy करें और अपनी Instagram bio में लगाएं।
                    </p>

                    {/* Masonry grid */}
                    <div
                        style={{
                            columnCount: 2,
                            columnGap: "1rem",
                        }}
                    >
                        {/* Media query workaround via CSS-in-JS not possible; we simulate with responsive column hint */}
                        {filtered.map((quote) => (
                            <QuoteCard
                                key={quote.id}
                                quote={quote}
                                copied={copiedId === quote.id}
                                onCopy={() => handleCopy(quote.hindi, quote.id)}
                                styles={s}
                            />
                        ))}
                    </div>
                </section>

                <div style={s.divider} aria-hidden />

                {/* ── Tips ── */}
                <section style={s.section}>
                    <h2 style={s.sectionTitle}>Instagram Bio Hindi Quotes: Pro Tips</h2>
                    <p style={s.sectionSub}>
                        सही quote चुनें और अपनी bio को unforgettable बनाएं।
                    </p>
                    <div style={s.tipsGrid}>
                        {TIPS.map((tip) => (
                            <div key={tip.title} style={s.tipCard}>
                                <div style={{ fontSize: 24, marginBottom: 10 }}>{tip.icon}</div>
                                <div style={s.tipTitle}>{tip.title}</div>
                                <p style={s.tipText}>{tip.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div style={s.divider} aria-hidden />

                {/* ── Related categories ── */}
                <section style={s.section}>
                    <h2 style={s.sectionTitle}>और Bio Collections देखें</h2>
                    <p style={s.sectionSub}>
                        Hindi quotes के अलावा इन popular Instagram bio categories को भी explore करें।
                    </p>
                    <div style={s.relatedGrid}>
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat.href}
                                href={cat.href}
                                style={s.relatedCard}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(139,92,246,0.4)";
                                    (e.currentTarget as HTMLAnchorElement).style.color = "#e9d5ff";
                                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(139,92,246,0.08)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.07)";
                                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)";
                                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)";
                                }}
                            >
                                <span style={{ marginRight: 8, opacity: 0.6 }}>→</span>
                                {cat.label}
                            </Link>
                        ))}
                    </div>
                </section>

                <div style={s.divider} aria-hidden />

                {/* ── FAQ ── */}
                <section style={s.section}>
                    <h2 style={s.sectionTitle}>अक्सर पूछे जाने वाले सवाल</h2>
                    <p style={s.sectionSub}>Hindi Instagram bio quotes के बारे में सब कुछ।</p>
                    <div>
                        {FAQ_DATA.map((item, i) => (
                            <div key={i} style={s.faqItem}>
                                <button
                                    style={s.faqQ}
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    aria-expanded={openFaq === i}
                                >
                                    <span>{item.q}</span>
                                    <span
                                        style={{
                                            fontSize: 18,
                                            transition: "transform 0.3s",
                                            transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                                            color: "#8b5cf6",
                                            flexShrink: 0,
                                        }}
                                    >
                                        +
                                    </span>
                                </button>
                                <div style={s.faqA(openFaq === i)}>
                                    <p style={{ margin: "0 0 0 0" }}>{item.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


            </div>

            {/* Responsive column fix */}
            <style>{`
        @media (min-width: 768px) {
          .masonry-quotes { column-count: 3 !important; }
        }
        @media (min-width: 1024px) {
          .masonry-quotes { column-count: 4 !important; }
        }
        .quote-card:hover {
          border-color: rgba(139,92,246,0.4) !important;
          box-shadow: 0 0 32px rgba(139,92,246,0.12) !important;
          transform: translateY(-2px);
        }
        .copy-btn:hover {
          background: rgba(139,92,246,0.15) !important;
          border-color: rgba(139,92,246,0.4) !important;
          color: #c4b5fd !important;
        }
      `}</style>
        </>
    );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function QuoteCard({
    quote,
    copied,
    onCopy,
    styles: s,
}: {
    quote: Quote;
    copied: boolean;
    onCopy: () => void;
    styles: ReturnType<typeof buildStyles>;
}) {
    return (
        <article
            className="quote-card"
            style={s.quoteCard}
            itemScope
            itemType="https://schema.org/Quotation"
        >
            <span style={s.quoteMark} aria-hidden>"</span>
            <p style={s.quoteHindi} itemProp="text" lang="hi">
                {quote.hindi}
            </p>
            <p style={s.quoteEnglish}>{quote.english}</p>
            <div style={s.quoteFooter}>
                <span style={s.catBadge(quote.category)}>{quote.category}</span>
                <button
                    className="copy-btn"
                    style={s.copyBtn(copied)}
                    onClick={onCopy}
                    aria-label={`Copy quote: ${quote.hindi}`}
                >
                    {copied ? (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            Copy
                        </>
                    )}
                </button>
            </div>
        </article>
    );
}