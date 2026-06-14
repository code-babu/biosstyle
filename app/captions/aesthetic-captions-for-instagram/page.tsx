"use client";

import Head from "next/head";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
    AESTHETIC_CAPTIONS,
    AESTHETIC_CATEGORIES,
    VIBE_CONFIG,
    RELATED_PAGES,
    AESTHETIC_FAQ,
    AESTHETIC_TIPS,
    type AestheticCategory,
    type AestheticVibe,
} from "@/data/aesthetic-captions";

// ─────────────────────────────────────────────────────────────────────────────
// Constants & helpers
// ─────────────────────────────────────────────────────────────────────────────

const VIBES: (AestheticVibe | "All")[] = [
    "All", "dreamy", "soft", "ethereal", "golden", "dark", "minimal", "melancholy", "bold", "savage", "nostalgic",
];

function getCatConf(key: string) {
    return AESTHETIC_CATEGORIES.find((c) => c.key === key) ?? AESTHETIC_CATEGORIES[0];
}

const LANG_TAG: Record<string, { bg: string; color: string; text: string }> = {
    English: { bg: "rgba(6,182,212,0.1)", color: "#67e8f9", text: "EN" },
    Hindi: { bg: "rgba(251,146,60,0.1)", color: "#fdba74", text: "हि" },
    Hinglish: { bg: "rgba(167,139,250,0.1)", color: "#c4b5fd", text: "HI+EN" },
};

// ─────────────────────────────────────────────────────────────────────────────
// Particle field — generative starfield unique to this page
// ─────────────────────────────────────────────────────────────────────────────

function StarField() {
    const STARS = Array.from({ length: 55 }, (_, i) => ({
        left: `${(i * 1.82 + 0.5) % 100}%`,
        top: `${(i * 3.14 + 1.7) % 100}%`,
        size: 0.5 + (i % 4) * 0.4,
        delay: `${(i * 0.19) % 6}s`,
        dur: `${3 + (i % 7) * 0.8}s`,
        opacity: 0.15 + (i % 5) * 0.06,
        color: ["#c4b5fd", "#f9a8d4", "#7dd3fc", "#fde68a", "#a7f3d0"][i % 5],
    }));

    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
            {STARS.map((s, i) => (
                <div key={i} style={{
                    position: "absolute", left: s.left, top: s.top,
                    width: s.size, height: s.size,
                    borderRadius: "50%", background: s.color,
                    boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
                    opacity: s.opacity,
                    animation: `twinkle ${s.dur} ease-in-out ${s.delay} infinite`,
                }} />
            ))}
            {/* Nebula blobs */}
            <div style={{ position: "absolute", top: "-15%", left: "60%", width: "45%", height: "45%", borderRadius: "50%", background: "radial-gradient(circle,rgba(139,92,246,0.08) 0%,transparent 70%)", filter: "blur(60px)" }} />
            <div style={{ position: "absolute", bottom: "5%", left: "-5%", width: "40%", height: "40%", borderRadius: "50%", background: "radial-gradient(circle,rgba(236,72,153,0.06) 0%,transparent 70%)", filter: "blur(80px)" }} />
            <div style={{ position: "absolute", top: "40%", right: "5%", width: "30%", height: "30%", borderRadius: "50%", background: "radial-gradient(circle,rgba(6,182,212,0.06) 0%,transparent 70%)", filter: "blur(60px)" }} />
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Caption Card
// ─────────────────────────────────────────────────────────────────────────────

function AestheticCard({
    item,
    visible,
    delay,
    isCopied,
    onCopy,
}: {
    item: (typeof AESTHETIC_CAPTIONS)[0];
    visible: boolean;
    delay: number;
    isCopied: boolean;
    onCopy: () => void;
}) {
    const cat = getCatConf(item.category);
    const vibe = VIBE_CONFIG[item.vibe];
    const lang = LANG_TAG[item.language] ?? LANG_TAG.English;
    const [hov, setHov] = useState(false);

    return (
        <article
            className={visible ? "card-in" : "card-out"}
            data-id={item.id}
            itemScope
            itemType="https://schema.org/Quotation"
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                breakInside: "avoid",
                marginBottom: "1rem",
                background: hov
                    ? `linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))`
                    : "rgba(255,255,255,0.025)",
                backdropFilter: "blur(22px)",
                WebkitBackdropFilter: "blur(22px)",
                border: `1px solid ${hov ? cat.accent + "55" : "rgba(255,255,255,0.07)"}`,
                borderRadius: item.isOneWord ? 28 : 22,
                padding: item.isOneWord ? "36px 24px 28px" : "24px 20px 18px",
                position: "relative", overflow: "hidden",
                transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                transform: hov ? "translateY(-3px)" : "none",
                boxShadow: hov ? `0 10px 40px ${cat.accent}22, 0 0 0 1px ${cat.accent}22` : "none",
                animationDelay: `${delay}s`,
                textAlign: item.isOneWord ? "center" : "left",
            }}
        >
            {/* Gradient top shimmer */}
            <div aria-hidden style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: `linear-gradient(90deg, transparent 0%, ${cat.accent}88 50%, transparent 100%)`,
                opacity: hov ? 1 : 0.3,
                transition: "opacity 0.3s",
            }} />

            {/* Glow orb top-right */}
            <div aria-hidden style={{
                position: "absolute", top: -24, right: -24, width: 72, height: 72,
                borderRadius: "50%", background: cat.accent,
                opacity: hov ? 0.08 : 0.03, filter: "blur(18px)",
                transition: "opacity 0.3s", pointerEvents: "none",
            }} />

            {/* One-word badge */}
            {item.isOneWord && (
                <div style={{
                    display: "inline-block", marginBottom: 12,
                    fontSize: 9, fontWeight: 900, letterSpacing: "0.15em",
                    textTransform: "uppercase", color: cat.accent,
                    background: `${cat.accent}18`, border: `1px solid ${cat.accent}44`,
                    padding: "3px 12px", borderRadius: 999,
                }}>
                    One Word
                </div>
            )}

            {/* Main text */}
            <p
                itemProp="text"
                lang={item.language === "Hindi" ? "hi" : "en"}
                style={{
                    fontSize: item.isOneWord
                        ? "clamp(1.8rem, 4vw, 2.8rem)"
                        : "clamp(0.95rem, 1.75vw, 1.1rem)",
                    fontFamily: "'Outfit', system-ui, sans-serif",
                    fontWeight: item.isOneWord ? 900 : 700,
                    lineHeight: item.isOneWord ? 1.1 : 1.65,
                    color: "#f2f0ff",
                    marginBottom: item.translation ? 8 : 16,
                    paddingTop: item.isOneWord ? 0 : 4,
                    letterSpacing: item.isOneWord ? "-0.02em" : "normal",
                    background: item.isOneWord
                        ? cat.gradient
                        : "none",
                    WebkitBackgroundClip: item.isOneWord ? "text" : undefined,
                    backgroundClip: item.isOneWord ? "text" : undefined,
                    WebkitTextFillColor: item.isOneWord ? "transparent" : undefined,
                }}
            >
                {item.text}
            </p>

            {/* Translation */}
            {item.translation && (
                <p style={{
                    fontSize: 12, color: "rgba(255,255,255,0.28)",
                    fontStyle: "italic", marginBottom: 14, lineHeight: 1.5,
                    textAlign: item.isOneWord ? "center" : "left",
                }}>
                    — {item.translation}
                </p>
            )}

            {/* Footer */}
            <div style={{
                display: "flex", alignItems: "center",
                justifyContent: item.isOneWord ? "center" : "space-between",
                flexWrap: "wrap", gap: 7, marginTop: item.isOneWord ? 16 : 4,
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    {/* Vibe badge */}
                    <span style={{
                        fontSize: 10, fontWeight: 800, letterSpacing: "0.07em",
                        textTransform: "uppercase", padding: "3px 10px",
                        borderRadius: 999, background: vibe.bg,
                        color: vibe.color, border: `1px solid ${vibe.border}`,
                    }}>
                        {vibe.label}
                    </span>
                    {/* Lang */}
                    <span style={{
                        fontSize: 10, fontWeight: 800, letterSpacing: "0.07em",
                        padding: "3px 9px", borderRadius: 999,
                        background: lang.bg, color: lang.color,
                        border: `1px solid ${lang.color}33`,
                    }}>
                        {lang.text}
                    </span>
                    {/* Short badge */}
                    {item.isShort && !item.isOneWord && (
                        <span style={{
                            fontSize: 10, fontWeight: 800, letterSpacing: "0.06em",
                            textTransform: "uppercase", padding: "3px 9px",
                            borderRadius: 999,
                            background: "rgba(255,255,255,0.05)",
                            color: "rgba(255,255,255,0.35)",
                            border: "1px solid rgba(255,255,255,0.12)",
                        }}>
                            Short
                        </span>
                    )}
                </div>
                <button
                    onClick={onCopy}
                    aria-label={`Copy: ${item.text}`}
                    style={{
                        display: "flex", alignItems: "center", gap: 5,
                        padding: "6px 14px", borderRadius: 11,
                        border: isCopied ? `1px solid ${cat.accent}66` : "1px solid rgba(255,255,255,0.1)",
                        background: isCopied ? `${cat.accent}18` : "rgba(255,255,255,0.04)",
                        color: isCopied ? cat.accent : "rgba(255,255,255,0.4)",
                        fontSize: 11, fontWeight: 800, cursor: "pointer",
                        transition: "all 0.2s",
                        boxShadow: isCopied ? `0 0 12px ${cat.accent}33` : "none",
                    }}
                >
                    {isCopied ? (
                        <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>Copied!</>
                    ) : (
                        <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>Copy</>
                    )}
                </button>
            </div>
        </article>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared UI
// ─────────────────────────────────────────────────────────────────────────────

function Divider() {
    return (
        <div aria-hidden style={{
            height: 1, margin: "0 0 64px",
            background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.3),rgba(236,72,153,0.2),transparent)",
        }} />
    );
}

function SectionHead({ title, sub }: { title: string; sub: string }) {
    return (
        <>
            <h2 style={{ fontFamily: "'Outfit',system-ui,sans-serif", fontSize: "clamp(1.3rem,2.8vw,1.95rem)", fontWeight: 700, marginBottom: 6, color: "#fff" }}>{title}</h2>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, margin: "0 0 28px" }}>{sub}</p>
        </>
    );
}

export default function AestheticCaptionsForInstagramPage() {
    const [activeCategory, setActiveCategory] = useState<AestheticCategory | "All">("All");
    const [activeVibe, setActiveVibe] = useState<typeof VIBES[number]>("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const filteredCaptions = AESTHETIC_CAPTIONS.filter((item) => {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const matchesVibe = activeVibe === "All" || item.vibe === activeVibe;
        return matchesCategory && matchesVibe;
    });

    const activeCategoryConf = getCatConf(activeCategory);
    const pageTitle = "Aesthetic Captions for Instagram — Boys, Girls, Flower, Short, One Word, Hindi Songs (2026)";
    const pageDesc = "Aesthetic captions for Instagram for boys, girls, flower, friends, Hindi songs, short, one word, sun, bubble and savage flower posts. 100+ original captions ready to copy for your Instagram post.";
    const canonical = "https://www.biosstyle.com/captions/aesthetic-captions-for-instagram";

    const copyCaption = async (text: string, id: number) => {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1800);
    };

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <meta
                    name="keywords"
                    content="aesthetic captions for instagram, aesthetic instagram captions, aesthetic captions for girls, aesthetic captions for boys, aesthetic hindi captions instagram, one word aesthetic captions, short aesthetic captions"
                />
                <link rel="canonical" href={canonical} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonical} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: AESTHETIC_FAQ.map((faq) => ({
                                "@type": "Question",
                                name: faq.q,
                                acceptedAnswer: { "@type": "Answer", text: faq.a },
                            })),
                        }),
                    }}
                />
            </Head>

            <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.12; transform: scale(1) translateY(0); }
          50% { opacity: 0.24; transform: scale(1.12) translateY(-4px); }
        }
        .card-in { animation: fadeSlideUp 0.45s cubic-bezier(.22,1,.36,1) forwards; }
        .card-out { opacity: 0; transform: translateY(26px); }
        .filter-btn, .cat-btn { transition: all 0.22s ease; }
        .filter-btn:hover, .cat-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
      `}</style>

            <main style={{ minHeight: "100vh", background: "#09090f", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden", position: "relative" }}>
                <StarField />

                <section style={{ position: "relative", padding: "4.5rem 1.25rem 3rem", maxWidth: "980px", margin: "0 auto" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem", background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.28)", borderRadius: "999px", padding: "8px 18px", fontSize: "0.72rem", fontWeight: 700, color: "#c4b5fd", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
                        <span>🌌</span> {AESTHETIC_CAPTIONS.length}+ Aesthetic Captions · 2026
                    </div>

                    <h1 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(2rem, 5.5vw, 3.8rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.035em", margin: "0 0 1rem" }}>
                        <span style={{ background: "linear-gradient(135deg,#8b5cf6 0%,#06b6d4 50%,#f472b6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Aesthetic Captions</span>
                        <br /> for Instagram
                    </h1>

                    <p style={{ color: "#a7a6bf", fontSize: "clamp(0.94rem, 2.2vw, 1.05rem)", lineHeight: 1.8, maxWidth: "690px", margin: "0 auto" }}>
                        Rounded-up aesthetic captions for Instagram across every vibe — boys, girls, flowers, Hindi songs, one word, short lines, sun, bubble, and savage flowers. Pick a category, filter by mood, then copy the caption with one click.
                    </p>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <div style={{ display: "grid", gap: "1.2rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "1.5rem 1.4rem" }}>
                            <SectionHead title="Explore by category" sub="Find the right aesthetic caption for your photo or mood." />
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", marginTop: "0.5rem" }}>
                                {AESTHETIC_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.key}
                                        onClick={() => setActiveCategory(cat.key)}
                                        className="cat-btn"
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.35rem",
                                            borderRadius: 999,
                                            border: activeCategory === cat.key ? "1px solid transparent" : "1px solid rgba(255,255,255,0.08)",
                                            background: activeCategory === cat.key ? cat.gradient : "rgba(255,255,255,0.05)",
                                            color: activeCategory === cat.key ? "#fff" : "#c8c8dc",
                                            fontSize: "0.82rem",
                                            fontWeight: 700,
                                            padding: "0.55rem 1rem",
                                            cursor: "pointer",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <span>{cat.emoji}</span>
                                        <span>{cat.label}</span>
                                    </button>
                                ))}
                            </div>
                            <p style={{ color: "#8b88a8", fontSize: "0.9rem", margin: "1rem 0 0" }}>{activeCategoryConf.description}</p>
                        </div>

                        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "1.5rem 1.4rem" }}>
                            <SectionHead title="Filter by vibe" sub="Dial in dreamy, dark, gold, soft, savage and more." />
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                                {VIBES.map((vibe) => (
                                    <button
                                        key={vibe}
                                        onClick={() => setActiveVibe(vibe)}
                                        className="filter-btn"
                                        style={{
                                            borderRadius: 999,
                                            border: "1px solid rgba(255,255,255,0.08)",
                                            background: activeVibe === vibe ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)",
                                            color: activeVibe === vibe ? "#fff" : "#c8c8dc",
                                            fontSize: "0.78rem",
                                            fontWeight: 700,
                                            padding: "0.5rem 0.95rem",
                                            cursor: "pointer",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {vibe === "All" ? "All vibes" : VIBE_CONFIG[vibe].label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
                        <div>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.55rem,2.5vw,2.15rem)", fontWeight: 800, margin: 0, color: "#fff" }}>Captions</h2>
                            <p style={{ color: "#8b88a8", margin: "0.35rem 0 0", fontSize: "0.92rem" }}>
                                {filteredCaptions.length} captions {activeCategory !== "All" ? `· ${activeCategoryConf.label}` : ""} {activeVibe !== "All" ? `· ${VIBE_CONFIG[activeVibe].label}` : ""}
                            </p>
                        </div>
                        <div style={{ color: "#8b88a8", fontSize: "0.85rem" }}>Click any caption to copy.</div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
                        {filteredCaptions.map((item, index) => (
                            <AestheticCard
                                key={item.id}
                                item={item}
                                visible={mounted}
                                delay={0.03 * index}
                                isCopied={copiedId === item.id}
                                onCopy={() => copyCaption(item.text, item.id)}
                            />
                        ))}
                    </div>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "2rem 2rem" }}>
                        <SectionHead title="Aesthetic caption tips" sub="Make every caption feel polished, poetic and scroll-stopping." />
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1rem" }}>
                            {AESTHETIC_TIPS.map((tip) => (
                                <div key={tip.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1rem", padding: "1.2rem" }}>
                                    <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>{tip.icon}</div>
                                    <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.5rem", color: "#f8f7ff" }}>{tip.title}</h3>
                                    <p style={{ color: "#a7a6bf", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{tip.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <SectionHead title="Aesthetic captions for Instagram — all top searches" sub="This one page covers every important aesthetic caption search for Instagram in 2026." />
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "1.75rem", color: "#c8c8dc", lineHeight: 1.8, fontSize: "0.95rem" }}>
                        <p>Use this page for the best aesthetic captions for instagram and exact phrases like aesthetic captions for instagram for boys, aesthetic captions for instagram for girls, aesthetic flower captions for instagram, and short aesthetic captions for instagram. We also include one word aesthetic captions for instagram, aesthetic captions for instagram post, and the singular search aesthetic captions for instagram for boy.</p>
                        <p>This is the complete topical guide for aesthetic hindi songs captions for instagram, instagram caption for aesthetic bubble, aesthetic instagram captions for friends, happy aesthetic captions for instagram, aesthetic savage flower captions for instagram, and aesthetic sun caption for instagram. Every category is written with unique caption examples and page copy designed for a new domain's topical authority.</p>
                        <p>Whether you want a dreamy girls caption, a brooding boys caption, a floral caption, a friend caption, or a Hindi songs caption, this page is built to rank on the first page for the full set of aesthetic Instagram caption searches.</p>
                    </div>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <SectionHead title="Frequently asked questions" sub="Quick answers for aesthetic captions and how to use them." />
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                        {AESTHETIC_FAQ.map((faq, index) => (
                            <div key={index} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.1rem", padding: "1.2rem" }}>
                                <p style={{ margin: 0, fontWeight: 700, color: "#fff" }}>{faq.q}</p>
                                <p style={{ margin: "0.65rem 0 0", color: "#a7a6bf", lineHeight: 1.75 }}>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section style={{ maxWidth: "980px", margin: "0 auto 6rem", padding: "0 1.25rem" }}>
                    <SectionHead title="More related Instagram collections" sub="Explore nearby caption and bio pages for your next post." />
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
                        {RELATED_PAGES.map((page) => (
                            <Link key={page.href} href={page.href} style={{ display: "block", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.1rem", padding: "1.2rem 1.3rem", textDecoration: "none", color: "#f8f7ff" }}>
                                <div style={{ fontSize: "1.4rem", marginBottom: "0.65rem" }}>{page.emoji}</div>
                                <div style={{ fontWeight: 700, marginBottom: "0.35rem" }}>{page.label}</div>
                                <div style={{ color: "#a7a6bf", fontSize: "0.88rem" }}>Open collection →</div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}
