"use client";

import Head from "next/head";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { PageLayout } from "@/components/captions/PageLayout";
import {
    INSTAGRAM_CAPTIONS,
    CAPTION_CATEGORIES,
    RELATED_PAGES,
    CAPTION_FAQ,
    CAPTION_TIPS,
    type CaptionCategory,
    type InstagramCaption,
} from "@/data/hashtag-captions-data";

const CAT_STYLE: Record<string, { primary: string; glow: string; border: string; bg: string; tag: string }> = {
    Travel: { primary: "#06b6d4", glow: "rgba(6,182,212,0.2)", border: "rgba(6,182,212,0.38)", bg: "rgba(6,182,212,0.07)", tag: "#a5f3fc" },
    Wedding: { primary: "#f472b6", glow: "rgba(244,114,182,0.2)", border: "rgba(244,114,182,0.38)", bg: "rgba(244,114,182,0.07)", tag: "#fbcfe8" },
    "Indian Wedding": { primary: "#f59e0b", glow: "rgba(245,158,11,0.2)", border: "rgba(245,158,11,0.38)", bg: "rgba(245,158,11,0.07)", tag: "#fde68a" },
    Gym: { primary: "#ef4444", glow: "rgba(239,68,68,0.2)", border: "rgba(239,68,68,0.38)", bg: "rgba(239,68,68,0.07)", tag: "#fca5a5" },
    Friends: { primary: "#10b981", glow: "rgba(16,185,129,0.2)", border: "rgba(16,185,129,0.38)", bg: "rgba(16,185,129,0.07)", tag: "#6ee7b7" },
    Couples: { primary: "#f43f5e", glow: "rgba(244,63,94,0.2)", border: "rgba(244,63,94,0.38)", bg: "rgba(244,63,94,0.07)", tag: "#fda4af" },
    Sad: { primary: "#6366f1", glow: "rgba(99,102,241,0.2)", border: "rgba(99,102,241,0.38)", bg: "rgba(99,102,241,0.07)", tag: "#c7d2fe" },
    Boy: { primary: "#f97316", glow: "rgba(249,115,22,0.2)", border: "rgba(249,115,22,0.38)", bg: "rgba(249,115,22,0.07)", tag: "#fed7aa" },
    Girl: { primary: "#ec4899", glow: "rgba(236,72,153,0.2)", border: "rgba(236,72,153,0.38)", bg: "rgba(236,72,153,0.07)", tag: "#fbcfe8" },
    "Royal Enfield": { primary: "#d97706", glow: "rgba(217,119,6,0.2)", border: "rgba(217,119,6,0.38)", bg: "rgba(217,119,6,0.07)", tag: "#fde68a" },
};

function getStyle(category: string) {
    return CAT_STYLE[category] ?? {
        primary: "#8b5cf6",
        glow: "rgba(139,92,246,0.2)",
        border: "rgba(139,92,246,0.38)",
        bg: "rgba(139,92,246,0.07)",
        tag: "#ddd6fe",
    };
}

function GridBg() {
    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
            {[10, 25, 40, 55, 70, 85].map((pct) => (
                <div
                    key={pct}
                    style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: `${pct}%`,
                        width: 1,
                        background: "linear-gradient(180deg, transparent, rgba(139,92,246,0.06) 30%, rgba(139,92,246,0.06) 70%, transparent)",
                    }}
                />
            ))}
            <div
                style={{
                    position: "absolute",
                    top: "-10%",
                    left: "-5%",
                    width: "40%",
                    height: "40%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
                    filter: "blur(40px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    top: "30%",
                    right: "-8%",
                    width: "35%",
                    height: "35%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255,79,216,0.06) 0%, transparent 70%)",
                    filter: "blur(50px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: "10%",
                    left: "30%",
                    width: "40%",
                    height: "30%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
                    filter: "blur(60px)",
                }}
            />
        </div>
    );
}

function HashtagPill({ tag, accent }: { tag: string; accent: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button
            onClick={() => {
                navigator.clipboard.writeText(tag);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
            }}
            title={`Copy ${tag}`}
            style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: 999,
                background: copied ? `${accent}28` : "rgba(255,255,255,0.05)",
                border: `1px solid ${copied ? accent + "60" : "rgba(255,255,255,0.08)"}`,
                color: copied ? accent : "rgba(255,255,255,0.38)",
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.18s",
                whiteSpace: "nowrap",
                lineHeight: 1.6,
            }}
        >
            {copied ? "✓" : tag}
        </button>
    );
}

function CaptionCard({
    caption,
    visible,
    delay,
    onCopyAll,
    isCopied,
}: {
    caption: InstagramCaption;
    visible: boolean;
    delay: number;
    onCopyAll: () => void;
    isCopied: boolean;
}) {
    const style = getStyle(caption.category);
    const lang = {
        English: { bg: "rgba(6,182,212,0.1)", color: "#67e8f9", label: "EN" },
        Hindi: { bg: "rgba(251,146,60,0.1)", color: "#fdba74", label: "हि" },
        Hinglish: { bg: "rgba(167,139,250,0.1)", color: "#c4b5fd", label: "HI+EN" },
    }[caption.language] ?? { bg: "rgba(6,182,212,0.1)", color: "#67e8f9", label: "EN" };
    const catConf = CAPTION_CATEGORIES.find((c) => c.key === caption.category);
    const [hovered, setHovered] = useState(false);

    return (
        <article
            className={visible ? "card-in" : "card-out"}
            data-id={caption.id}
            style={{
                breakInside: "avoid",
                marginBottom: "1.1rem",
                background: "rgba(255,255,255,0.028)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: `1px solid ${hovered ? style.border : "rgba(255,255,255,0.07)"}`,
                borderRadius: 22,
                padding: "22px 20px 18px",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                boxShadow: hovered ? `0 8px 36px ${style.glow}` : "none",
                animationDelay: `${delay}s`,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    top: 0,
                    left: "12%",
                    right: "12%",
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${style.primary}88, transparent)`,
                    opacity: hovered ? 0.9 : 0.35,
                    transition: "opacity 0.25s",
                }}
            />
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    top: -20,
                    right: -20,
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: style.primary,
                    opacity: hovered ? 0.07 : 0.03,
                    filter: "blur(16px)",
                    transition: "opacity 0.25s",
                    pointerEvents: "none",
                }}
            />

            <p
                lang={caption.language === "Hindi" ? "hi" : "en"}
                style={{
                    fontSize: "clamp(0.95rem, 1.7vw, 1.08rem)",
                    fontWeight: 700,
                    lineHeight: 1.65,
                    color: "#f2f0ff",
                    marginBottom: 14,
                }}
            >
                {caption.caption}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                {caption.hashtags.map((tag) => (
                    <HashtagPill key={tag} tag={tag} accent={style.primary} />
                ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <span
                        style={{
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: "0.07em",
                            textTransform: "uppercase",
                            padding: "3px 10px",
                            borderRadius: 999,
                            background: style.bg,
                            color: style.tag,
                            border: `1px solid ${style.border}`,
                        }}
                    >
                        {catConf?.emoji} {caption.category}
                    </span>
                    <span
                        style={{
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: "0.07em",
                            padding: "3px 9px",
                            borderRadius: 999,
                            background: lang.bg,
                            color: lang.color,
                            border: `1px solid ${lang.color}33`,
                        }}
                    >
                        {lang.label}
                    </span>
                </div>

                <button
                    onClick={onCopyAll}
                    aria-label={`Copy caption and hashtags for ${caption.category}`}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "7px 14px",
                        borderRadius: 12,
                        border: isCopied ? `1px solid ${style.border}` : "1px solid rgba(255,255,255,0.1)",
                        background: isCopied ? style.bg : "rgba(255,255,255,0.04)",
                        color: isCopied ? style.tag : "rgba(255,255,255,0.4)",
                        fontSize: 11,
                        fontWeight: 800,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        boxShadow: isCopied ? `0 0 10px ${style.glow}` : "none",
                    }}
                >
                    {isCopied ? (
                        <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Copied!</>
                    ) : (
                        <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg> Copy</>
                    )}
                </button>
            </div>
        </article>
    );
}

export default function HashtagCaptionForInstagram() {
    const [activeCategory, setActiveCategory] = useState<string | "All" | "all" | null>("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set());
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered = useMemo(
        () => INSTAGRAM_CAPTIONS.filter((caption) => activeCategory === "all" || activeCategory === "All" || activeCategory === null || caption.category === activeCategory),
        [activeCategory]
    );

    const handleCategoryChange = (id: string | "all" | null) => {
        setActiveCategory(id === null ? null : id === "all" ? "all" : id);
    };

    const handleCopyAll = useCallback((caption: InstagramCaption) => {
        const text = `${caption.caption}\n\n${caption.hashtags.join(" ")}`;
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(caption.id);
            setTimeout(() => setCopiedId(null), 2400);
        });
    }, []);

    useEffect(() => {
        setVisibleIds(new Set());
        const timeout = setTimeout(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setVisibleIds((prev) => new Set([...prev, Number((entry.target as HTMLElement).dataset.id)]));
                        }
                    });
                },
                { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
            );
            cardRefs.current.forEach((el) => observer.observe(el));
            return () => observer.disconnect();
        }, 80);
        return () => clearTimeout(timeout);
    }, [filtered.length, activeCategory]);

    const activeCatConf = CAPTION_CATEGORIES.find((c) => c.key === activeCategory) ?? CAPTION_CATEGORIES[0];
    const pageTitle = "Hashtag Caption for Instagram – 61 Ready-to-Copy Captions + Hashtags (2026)";
    const pageDesc = "61 ready-to-copy hashtag captions for Instagram — travel, wedding, Indian wedding, gym, friends, couples, sad, boy, girl & Royal Enfield. Best caption and hashtag for Instagram 2026.";
    const canonical = "https://www.biosstyle.com/captions/hashtag-caption-for-instagram";

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <meta
                    name="keywords"
                    content="hashtag caption for instagram, hashtags captions for instagram, caption and hashtag for instagram, travel captions for instagram hashtags, wedding captions for instagram with hashtags, instagram captions for gym and hashtags, instagram captions for friends going out hashtags, instagram hashtag captions for couples, sad hashtag captions for instagram, cool hashtag caption for instagram boy, hashtage caption for girls pic on instagram, royal enfield hashtag caption for instagram, indian wedding captions for instagram with hashtags, caption hashtag for instagram"
                />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonical} />
                <link rel="canonical" href={canonical} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "ItemList",
                            name: "Hashtag Caption for Instagram",
                            description: "Ready-to-copy Instagram captions with hashtags for travel, wedding, gym, friends, couples and more.",
                            numberOfItems: INSTAGRAM_CAPTIONS.length,
                            itemListElement: INSTAGRAM_CAPTIONS.slice(0, 10).map((item, index) => ({
                                "@type": "ListItem",
                                position: index + 1,
                                name: item.caption,
                            })),
                        })
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: CAPTION_FAQ.map((faq) => ({
                                "@type": "Question",
                                name: faq.q,
                                acceptedAnswer: { "@type": "Answer", text: faq.a },
                            })),
                        })
                    }}
                />
            </Head>

            <PageLayout
                heroTitle="Hashtag Caption for Instagram"
                heroSubtitle="Caption + hashtag combos ready to copy"
                heroDescription="61 caption and hashtag sets for travel, wedding, gym, friends, couples, sad, boy, girl and Royal Enfield. Every set is copy-ready for Instagram posts and reels."
                heroBadge={{ emoji: "#", text: `${INSTAGRAM_CAPTIONS.length} caption + hashtag sets · 10 categories` }}
                heroStats={[
                    { number: `${INSTAGRAM_CAPTIONS.length}`, label: "Caption sets" },
                    { number: "10", label: "Categories" },
                    { number: "3", label: "Languages" },
                ]}
                categories={CAPTION_CATEGORIES.map((cat) => ({
                    id: cat.key,
                    emoji: cat.emoji,
                    title: cat.label,
                    captions: cat.key === "All"
                        ? INSTAGRAM_CAPTIONS.map((item) => item.caption)
                        : INSTAGRAM_CAPTIONS.filter((item) => item.category === cat.key).map((item) => item.caption),
                }))}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
                captionLibraryTitle="Hashtag Captions for Instagram"
                captionLibrarySubtitle={`Browse ${filtered.length} captions in ${activeCatConf.label}.`}
                showDefaultLibrary={false}
                showSEO={true}
                showFAQ={true}
                showRelated={true}
                seoSections={[
                    {
                        title: "How to Use Instagram Caption + Hashtag Combos",
                        content:
                            "Choose the category that matches your post, then click any hashtag to copy it individually. Use the Copy button to copy the caption and all hashtags together, so you can paste a ready-made post instantly.",
                    },
                    {
                        title: "Best Hashtag Caption Strategy",
                        content:
                            "Keep captions emotional, funny, or motivational depending on the mood. Add 5–10 focused hashtags from the same category. This page separates captions by travel, wedding, gym, friends, couples, sad, boy, girl and Royal Enfield for easy discovery.",
                    },
                    {
                        title: "Why These Hashtags Work",
                        content:
                            "Each hashtag set is curated for relevance and variety. Use a mix of broad and niche tags to improve reach without looking spammy, and rotate your sets between posts. These combos are designed for Instagram captions with hashtags that feel natural and discoverable.",
                    },
                ]}
                faqs={CAPTION_FAQ}
                faqTitle="Hashtag Caption FAQ"
                faqSubtitle="Answers for captioning Instagram posts with hashtags."
                relatedCaptions={RELATED_PAGES}
                accentColor="#8b5cf6"
                gradientStart="#8b5cf6"
                gradientEnd="#06b6d4"
                bgAccent1="rgba(139,92,246,0.08)"
                bgAccent2="rgba(255,79,216,0.08)"
                bgAccent3="rgba(6,182,212,0.04)"
                backgroundExtras={<GridBg />}
                topContent={
                    <div style={{ display: "grid", gap: "1rem", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "1.85rem" }}>
                        <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.8, margin: 0 }}>
                            Every caption on this page comes with hashtags already grouped by category. Use the category tabs to narrow results, click a hashtag pill to copy it immediately, or tap Copy to take the caption plus full hashtag set together.
                        </p>
                        <div style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                            <div style={{ padding: "1rem", borderRadius: 18, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                <strong style={{ display: "block", color: "#eef2ff", marginBottom: 6 }}>Focus your reach</strong>
                                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                                    Use category-specific hashtags like travel, wedding, gym or Royal Enfield to reach the right audience.
                                </span>
                            </div>
                            <div style={{ padding: "1rem", borderRadius: 18, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                <strong style={{ display: "block", color: "#eef2ff", marginBottom: 6 }}>Copy with one tap</strong>
                                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                                    Clicking the button copies both the caption and the full hashtag set so your post is ready to paste.
                                </span>
                            </div>
                        </div>
                    </div>
                }
            >
                <section style={{ maxWidth: 980, margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
                        <div>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.55rem, 2.5vw, 2.15rem)", fontWeight: 800, margin: 0, color: "#fff" }}>
                                Captions
                            </h2>
                            <p style={{ color: "#8b88a8", margin: "0.35rem 0 0", fontSize: "0.92rem" }}>
                                {filtered.length} caption{filtered.length !== 1 ? "s" : ""} {activeCategory !== "All" && activeCategory !== "all" ? `· ${activeCatConf.label}` : ""}
                            </p>
                        </div>
                        <div style={{ color: "#8b88a8", fontSize: "0.85rem" }}>
                            Click any hashtag to copy it directly, or use Copy to grab the full caption with hashtags.
                        </div>
                    </div>

                    <div className="masonry" style={{ columnCount: 1, columnGap: "1.1rem" }}>
                        {filtered.map((caption, index) => (
                            <div
                                key={caption.id}
                                data-id={caption.id}
                                ref={(el) => {
                                    if (el) cardRefs.current.set(caption.id, el as HTMLElement);
                                }}
                                style={{ breakInside: "avoid" }}
                            >
                                <CaptionCard
                                    caption={caption}
                                    visible={visibleIds.has(caption.id)}
                                    delay={(index % 8) * 0.055}
                                    onCopyAll={() => handleCopyAll(caption)}
                                    isCopied={copiedId === caption.id}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                <section style={{ maxWidth: 980, margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.35rem", padding: "1.75rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.55rem, 2.5vw, 2.15rem)", fontWeight: 800, margin: "0 0 1rem", color: "#fff" }}>
                            How to Use Hashtag Captions for Instagram
                        </h2>
                        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
                            {CAPTION_TIPS.map((tip) => (
                                <div key={tip.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1rem", padding: "1.2rem" }}>
                                    <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>{tip.icon}</div>
                                    <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.5rem", color: "#f8f7ff" }}>{tip.title}</h3>
                                    <p style={{ color: "#a7a6bf", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{tip.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </PageLayout>
        </>
    );
}
