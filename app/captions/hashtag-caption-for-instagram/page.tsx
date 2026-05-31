"use client";

import Head from "next/head";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import {
    INSTAGRAM_CAPTIONS,
    CAPTION_CATEGORIES,
    RELATED_PAGES,
    CAPTION_FAQ,
    CAPTION_TIPS,
    type CaptionCategory,
} from "@/data/hashtag-captions-data";

// ─────────────────────────────────────────────────────────────────────────────
// Accent palette per category
// ─────────────────────────────────────────────────────────────────────────────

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

function getStyle(cat: string) {
    return CAT_STYLE[cat] ?? { primary: "#8b5cf6", glow: "rgba(139,92,246,0.2)", border: "rgba(139,92,246,0.38)", bg: "rgba(139,92,246,0.07)", tag: "#ddd6fe" };
}

const LANG_COLORS: Record<string, { bg: string; color: string; label: string }> = {
    English: { bg: "rgba(6,182,212,0.1)", color: "#67e8f9", label: "EN" },
    Hindi: { bg: "rgba(251,146,60,0.1)", color: "#fdba74", label: "हि" },
    Hinglish: { bg: "rgba(167,139,250,0.1)", color: "#c4b5fd", label: "HI+EN" },
};

// ─────────────────────────────────────────────────────────────────────────────
// Floating grid lines background
// ─────────────────────────────────────────────────────────────────────────────

function GridBg() {
    return (
        <div aria-hidden style={{
            position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden",
        }}>
            {/* Vertical grid lines */}
            {[10, 25, 40, 55, 70, 85].map((pct) => (
                <div key={pct} style={{
                    position: "absolute", top: 0, bottom: 0, left: `${pct}%`, width: 1,
                    background: "linear-gradient(180deg, transparent, rgba(139,92,246,0.06) 30%, rgba(139,92,246,0.06) 70%, transparent)",
                }} />
            ))}
            {/* Soft ambient blobs */}
            <div style={{ position: "absolute", top: "-10%", left: "-5%", width: "40%", height: "40%", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />
            <div style={{ position: "absolute", top: "30%", right: "-8%", width: "35%", height: "35%", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,79,216,0.06) 0%, transparent 70%)", filter: "blur(50px)" }} />
            <div style={{ position: "absolute", bottom: "10%", left: "30%", width: "40%", height: "30%", borderRadius: "50%", background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)", filter: "blur(60px)" }} />
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// HashtagPill
// ─────────────────────────────────────────────────────────────────────────────

function HashtagPill({ tag, accent }: { tag: string; accent: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button
            onClick={() => { navigator.clipboard.writeText(tag); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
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
                whiteSpace: "nowrap" as const,
                lineHeight: 1.6,
            }}
        >
            {copied ? "✓" : tag}
        </button>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// CaptionCard
// ─────────────────────────────────────────────────────────────────────────────

function CaptionCard({
    caption,
    visible,
    delay,
    onCopyAll,
    isCopied,
}: {
    caption: (typeof INSTAGRAM_CAPTIONS)[0];
    visible: boolean;
    delay: number;
    onCopyAll: () => void;
    isCopied: boolean;
}) {
    const s = getStyle(caption.category);
    const lang = LANG_COLORS[caption.language] ?? LANG_COLORS.English;
    const catConf = CAPTION_CATEGORIES.find((c) => c.key === caption.category);
    const [hovered, setHovered] = useState(false);

    return (
        <article
            className={visible ? "card-in" : "card-out"}
            data-id={caption.id}
            itemScope
            itemType="https://schema.org/SocialMediaPosting"
            style={{
                breakInside: "avoid",
                marginBottom: "1.1rem",
                background: "rgba(255,255,255,0.028)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: `1px solid ${hovered ? s.border : "rgba(255,255,255,0.07)"}`,
                borderRadius: 22,
                padding: "22px 20px 18px",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                boxShadow: hovered ? `0 8px 36px ${s.glow}` : "none",
                animationDelay: `${delay}s`,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Top accent line */}
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "12%", right: "12%", height: 1,
                background: `linear-gradient(90deg, transparent, ${s.primary}88, transparent)`,
                opacity: hovered ? 0.9 : 0.35,
                transition: "opacity 0.25s",
            }} />

            {/* Corner glow */}
            <div aria-hidden style={{
                position: "absolute", top: -20, right: -20, width: 60, height: 60,
                borderRadius: "50%", background: s.primary, opacity: hovered ? 0.07 : 0.03,
                filter: "blur(16px)", transition: "opacity 0.25s", pointerEvents: "none",
            }} />

            {/* Caption text */}
            <p
                itemProp="text"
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

            {/* Hashtag pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                {caption.hashtags.map((tag) => (
                    <HashtagPill key={tag} tag={tag} accent={s.primary} />
                ))}
            </div>

            {/* Footer */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    {/* Category badge */}
                    <span style={{
                        fontSize: 10, fontWeight: 800, letterSpacing: "0.07em", textTransform: "uppercase",
                        padding: "3px 10px", borderRadius: 999,
                        background: s.bg, color: s.tag, border: `1px solid ${s.border}`,
                    }}>
                        {catConf?.emoji} {caption.category}
                    </span>
                    {/* Language badge */}
                    <span style={{
                        fontSize: 10, fontWeight: 800, letterSpacing: "0.07em",
                        padding: "3px 9px", borderRadius: 999,
                        background: lang.bg, color: lang.color, border: `1px solid ${lang.color}33`,
                    }}>
                        {lang.label}
                    </span>
                </div>

                {/* Copy all button */}
                <button
                    onClick={onCopyAll}
                    aria-label={`Copy caption and hashtags for ${caption.category}`}
                    style={{
                        display: "flex", alignItems: "center", gap: 5,
                        padding: "7px 14px", borderRadius: 12,
                        border: isCopied ? `1px solid ${s.border}` : "1px solid rgba(255,255,255,0.1)",
                        background: isCopied ? s.bg : "rgba(255,255,255,0.04)",
                        color: isCopied ? s.tag : "rgba(255,255,255,0.4)",
                        fontSize: 11, fontWeight: 800, cursor: "pointer", transition: "all 0.2s",
                        boxShadow: isCopied ? `0 0 10px ${s.glow}` : "none",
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

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function HashtagCaptionForInstagram() {
    const [activeCategory, setActiveCategory] = useState<CaptionCategory | "All">("All");
    const [langFilter, setLangFilter] = useState<"All" | "English" | "Hindi" | "Hinglish">("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set());
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered = INSTAGRAM_CAPTIONS.filter((c) => {
        const catOk = activeCategory === "All" || c.category === activeCategory;
        // const langOk = langFilter === "All" || c.language === langFilter;
        return catOk;
    });

    const handleCopyAll = useCallback((caption: (typeof INSTAGRAM_CAPTIONS)[0]) => {
        const text = `${caption.caption}\n\n${caption.hashtags.join(" ")}`;
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(caption.id);
            setTimeout(() => setCopiedId(null), 2400);
        });
    }, []);

    useEffect(() => {
        setVisibleIds(new Set());
        const timeout = setTimeout(() => {
            const obs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((e) => {
                        if (e.isIntersecting)
                            setVisibleIds((prev) => new Set([...prev, Number((e.target as HTMLElement).dataset.id)]));
                    });
                },
                { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
            );
            cardRefs.current.forEach((el) => obs.observe(el));
            return () => obs.disconnect();
        }, 80);
        return () => clearTimeout(timeout);
    }, [filtered.length, activeCategory, langFilter]);

    const activeCatConf = CAPTION_CATEGORIES.find((c) => c.key === activeCategory);
    const pageTitle = "Hashtag Caption for Instagram – 61 Ready-to-Copy Captions + Hashtags (2026)";
    const pageDesc = "61 ready-to-copy hashtag captions for Instagram — travel, wedding, Indian wedding, gym, friends, couples, sad, boy, girl & Royal Enfield. Best caption and hashtag for Instagram 2026.";
    const canonical = "https://biosstyle.com/captions/hashtag-caption-for-instagram";

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <meta name="keywords" content="hashtag caption for instagram, hashtags captions for instagram, caption and hashtag for instagram, travel captions for instagram hashtags, wedding captions for instagram with hashtags, instagram captions for gym and hashtags, instagram captions for friends going out hashtags, instagram hashtag captions for couples, sad hashtag captions for instagram, cool hashtag caption for instagram boy, hashtage caption for girls pic on instagram, royal enfield hashtag caption for instagram, indian wedding captions for instagram with hashtags, caption hashtag for instagram" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonical} />
                <link rel="canonical" href={canonical} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ItemList",
                        name: "Hashtag Caption for Instagram",
                        description: "Ready-to-copy Instagram captions with hashtags for travel, wedding, gym, friends, couples and more.",
                        numberOfItems: INSTAGRAM_CAPTIONS.length,
                        itemListElement: INSTAGRAM_CAPTIONS.slice(0, 10).map((c, i) => ({
                            "@type": "ListItem", position: i + 1, name: c.caption,
                        })),
                    })
                }} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: CAPTION_FAQ.map((f) => ({
                            "@type": "Question", name: f.q,
                            acceptedAnswer: { "@type": "Answer", text: f.a },
                        })),
                    })
                }} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        itemListElement: [
                            { "@type": "ListItem", position: 1, name: "Home", item: "https://biosstyle.com" },
                            { "@type": "ListItem", position: 2, name: "Captions", item: "https://biosstyle.com/captions" },
                            { "@type": "ListItem", position: 3, name: "Hashtag Caption for Instagram", item: canonical },
                        ],
                    })
                }} />
            </Head>

            <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroTitleIn {
          from { opacity: 0; transform: translateY(32px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes hashFloat {
          0%,100% { transform: translateY(0) rotate(-6deg);  opacity: 0.12; }
          50%      { transform: translateY(-18px) rotate(6deg); opacity: 0.2; }
        }
        @keyframes gradientShift {
          0%,100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        @keyframes borderPulse {
          0%,100% { box-shadow: 0 0 0 0 transparent; }
          50%      { box-shadow: 0 0 18px 2px rgba(139,92,246,0.2); }
        }

        .card-in  { animation: fadeSlideUp 0.45s cubic-bezier(.22,1,.36,1) forwards; }
        .card-out { opacity: 0; transform: translateY(26px); }

        .cat-btn { transition: all 0.22s ease; }
        .cat-btn:hover { filter: brightness(1.12); transform: translateY(-1px); }

        .copy-all-btn:hover { opacity: 1 !important; }
        .related-link { transition: all 0.22s ease; }
        .related-link:hover {
          border-color: rgba(139,92,246,0.45) !important;
          color: #ddd6fe !important;
          background: rgba(139,92,246,0.07) !important;
          transform: translateX(4px);
        }

        @media (min-width: 600px)  { .masonry { column-count: 2 !important; } }
        @media (min-width: 900px)  { .masonry { column-count: 3 !important; } }
        @media (min-width: 1200px) { .masonry { column-count: 4 !important; } }

        /* floating hash symbols */
        .hash-deco {
          position: absolute; font-family: 'Outfit', sans-serif;
          font-weight: 900; pointer-events: none; user-select: none;
          animation: hashFloat linear infinite;
        }
      `}</style>

            <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden", position: "relative" }}>
                <GridBg />

                {/* ── HERO ──────────────────────────────────────────────────────────── */}
                <header style={{ position: "relative", padding: "88px 20px 72px", textAlign: "center", overflow: "hidden" }}>

                    {/* Decorative floating # symbols */}
                    {[
                        { left: "4%", top: "18%", size: 80, dur: "7s", delay: "0s" },
                        { left: "88%", top: "12%", size: 60, dur: "9s", delay: "1s" },
                        { left: "15%", top: "65%", size: 44, dur: "11s", delay: "2s" },
                        { left: "78%", top: "70%", size: 52, dur: "8s", delay: "0.5s" },
                        { left: "50%", top: "5%", size: 36, dur: "12s", delay: "3s" },
                    ].map((d, i) => (
                        <div key={i} className="hash-deco" style={{
                            left: d.left, top: d.top,
                            fontSize: d.size,
                            color: ["#8b5cf6", "#ff4fd8", "#06b6d4", "#f59e0b", "#f472b6"][i],
                            animationDuration: d.dur,
                            animationDelay: d.delay,
                            lineHeight: 1,
                        }}>
                            #
                        </div>
                    ))}

                    {/* Mesh radials */}
                    <div aria-hidden style={{
                        position: "absolute", inset: 0, pointerEvents: "none",
                        background: [
                            "radial-gradient(ellipse 70% 50% at 15% 0%,   rgba(139,92,246,0.16) 0%, transparent 60%)",
                            "radial-gradient(ellipse 55% 45% at 85% 10%,  rgba(255,79,216,0.12) 0%, transparent 55%)",
                            "radial-gradient(ellipse 60% 40% at 50% 110%, rgba(6,182,212,0.10)  0%, transparent 55%)",
                        ].join(", "),
                    }} />

                    <div style={{ position: "relative", zIndex: 2 }}>
                        {/* Badge */}
                        <div style={{
                            display: "inline-flex", alignItems: "center", gap: 8,
                            background: "rgba(139,92,246,0.12)",
                            border: "1px solid rgba(139,92,246,0.35)",
                            borderRadius: 999, padding: "7px 22px",
                            fontSize: 12, fontWeight: 800, letterSpacing: "0.08em",
                            textTransform: "uppercase", color: "#c4b5fd",
                            marginBottom: 24,
                            animation: "heroTitleIn 0.5s ease 0.05s both",
                        }}>
                            <span>#</span>
                            <span>2026 · {INSTAGRAM_CAPTIONS.length} Captions · 10 Categories</span>
                        </div>

                        {/* H1 */}
                        <h1 style={{
                            fontFamily: "'Outfit', system-ui, sans-serif",
                            fontSize: "clamp(2.1rem, 6.5vw, 4.6rem)",
                            fontWeight: 900, lineHeight: 1.06,
                            margin: "0 auto 8px", maxWidth: 920,
                            background: "linear-gradient(135deg, #ff4fd8 0%, #8b5cf6 40%, #06b6d4 80%, #8b5cf6 100%)",
                            backgroundSize: "250% auto",
                            WebkitBackgroundClip: "text", backgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            animation: "gradientShift 6s ease infinite, heroTitleIn 0.6s ease 0.1s both",
                        }}>
                            Hashtag Caption for Instagram
                        </h1>

                        <p style={{
                            fontFamily: "'Outfit', system-ui, sans-serif",
                            fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
                            color: "rgba(255,255,255,0.38)", fontWeight: 600, margin: "4px 0 0",
                            animation: "heroTitleIn 0.6s ease 0.15s both",
                        }}>
                            Caption + hashtags, ready to copy. Zero effort. Maximum reach.
                        </p>

                        <p style={{
                            fontSize: "clamp(0.88rem, 1.6vw, 1rem)",
                            color: "rgba(255,255,255,0.35)",
                            maxWidth: 640, margin: "14px auto 44px", lineHeight: 1.75,
                            animation: "heroTitleIn 0.6s ease 0.2s both",
                        }}>
                            The most complete collection of{" "}
                            <strong style={{ color: "rgba(255,255,255,0.65)" }}>hashtags captions for Instagram</strong>{" "}
                            — travel, wedding, Indian wedding, gym, friends, couples, sad, boy, girl & Royal Enfield.
                            Click any hashtag to copy it individually, or hit{" "}
                            <strong style={{ color: "rgba(255,255,255,0.65)" }}>Copy </strong> to grab caption + hashtags together.
                        </p>

                        {/* Stats */}
                        <div style={{ display: "flex", justifyContent: "center", gap: "clamp(16px,5vw,52px)", flexWrap: "wrap", animation: "heroTitleIn 0.6s ease 0.25s both" }}>
                            {[
                                { num: `${INSTAGRAM_CAPTIONS.length}`, label: "Captions" },
                                { num: "10", label: "Categories" },
                                { num: "3", label: "Languages" },
                                { num: "600+", label: "Hashtags" },
                            ].map((s) => (
                                <div key={s.label} style={{ textAlign: "center" }}>
                                    <div style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 900,
                                        background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                                        backgroundSize: "200% auto", animation: "gradientShift 5s ease infinite",
                                        WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                                    }}>{s.num}</div>
                                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.09em", marginTop: 2 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>

                <main style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px" }}>

                    {/* ── INTRO ── */}
                    <div style={{
                        background: "rgba(139,92,246,0.05)", border: "1px solid rgba(139,92,246,0.15)",
                        borderRadius: 22, padding: "28px 26px", marginBottom: 52,
                    }}>
                        <p style={{ fontSize: "clamp(0.9rem, 1.6vw, 1rem)", lineHeight: 1.9, color: "rgba(255,255,255,0.52)", margin: 0 }}>
                            Every great Instagram post needs two things: a{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>caption</strong> that makes people stop scrolling
                            and <strong style={{ color: "rgba(255,255,255,0.75)" }}>hashtags</strong> that get you discovered.
                            Our collection of{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>caption and hashtag for Instagram</strong> covers
                            every mood and moment — from{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>travel captions for Instagram with hashtags</strong>
                            {" "}to Indian wedding shaadi vibes, gym motivation, friends going out, couple goals, sad feelings, daring boy swag, girl power, and Royal Enfield biker life.
                            Each{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>Instagram captions with hashtags</strong>{" "}
                            set is copy-ready — paste directly into your post or story.
                        </p>
                    </div>

                    {/* ── CATEGORY FILTER ── */}
                    <div style={{ marginBottom: 16 }}>
                        <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 12 }}>
                            Filter by category
                        </p>
                        <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }} role="tablist" aria-label="Caption categories">
                            {CAPTION_CATEGORIES.map((cat) => {
                                const isActive = activeCategory === cat.key;
                                return (
                                    <button
                                        key={cat.key}
                                        className="cat-btn"
                                        role="tab"
                                        aria-selected={isActive}
                                        title={cat.description}
                                        onClick={() => { setActiveCategory(cat.key as CaptionCategory | "All"); setVisibleIds(new Set()); }}
                                        style={{
                                            display: "flex", alignItems: "center", gap: 6,
                                            padding: "8px 16px", borderRadius: 999,
                                            border: isActive ? `1px solid ${cat.accent}66` : "1px solid rgba(255,255,255,0.08)",
                                            background: isActive ? `${cat.accent}15` : "rgba(255,255,255,0.03)",
                                            color: isActive ? cat.accent : "rgba(255,255,255,0.38)",
                                            fontSize: 12, fontWeight: 700, cursor: "pointer",
                                            boxShadow: isActive ? `0 0 14px ${cat.accent}25` : "none",
                                        }}
                                    >
                                        <span style={{ fontSize: 13 }}>{cat.emoji}</span>
                                        <span>{cat.label}</span>
                                        {isActive && (
                                            <span style={{ fontSize: 10, background: cat.accent, color: "#000", borderRadius: 999, padding: "1px 6px", fontWeight: 800 }}>
                                                {filtered.length}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>


                    {/* ── Section h2 ── */}
                    <h2 style={{
                        fontFamily: "'Outfit', system-ui, sans-serif",
                        fontSize: "clamp(1.3rem, 2.8vw, 1.95rem)", fontWeight: 700,
                        marginBottom: 4, color: "#fff",
                    }}>
                        {activeCategory === "All"
                            ? "All Hashtag Captions for Instagram"
                            : `${activeCatConf?.seoLabel ?? activeCategory}`}
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.28)", fontSize: 13, marginBottom: 30 }}>
                        {filtered.length} caption{filtered.length !== 1 ? "s" : ""} with hashtags — click any hashtag to copy it, or hit <strong style={{ color: "rgba(255,255,255,0.5)" }}>Copy</strong> for the full set.
                    </p>

                    {/* ── MASONRY GRID ── */}
                    <div className="masonry" style={{ columnCount: 1, columnGap: "1.1rem", marginBottom: 80 }}>
                        {filtered.map((caption, idx) => (
                            <div
                                key={caption.id}
                                data-id={caption.id}
                                ref={(el) => { if (el) cardRefs.current.set(caption.id, el as HTMLElement); }}
                                style={{ breakInside: "avoid" }}
                            >
                                <CaptionCard
                                    caption={caption}
                                    visible={visibleIds.has(caption.id)}
                                    delay={(idx % 8) * 0.055}
                                    onCopyAll={() => handleCopyAll(caption)}
                                    isCopied={copiedId === caption.id}
                                />
                            </div>
                        ))}
                    </div>

                    {/* ── DIVIDER ── */}
                    <Divider />

                    {/* ── HOW-TO TIPS ── */}
                    <section style={{ paddingBottom: 72 }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)", fontWeight: 700, marginBottom: 6 }}>
                            How to Use Hashtags Captions for Instagram Effectively
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.32)", fontSize: 14, marginBottom: 28 }}>
                            Pro tips to maximise reach with the right caption and hashtag for Instagram.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(244px, 1fr))", gap: 14 }}>
                            {CAPTION_TIPS.map((tip) => (
                                <div key={tip.title} style={{
                                    background: "rgba(255,255,255,0.025)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderRadius: 18, padding: "22px 18px",
                                    transition: "border-color 0.2s",
                                }}>
                                    <div style={{ fontSize: 26, marginBottom: 10 }}>{tip.icon}</div>
                                    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontWeight: 700, fontSize: 14, color: "#ede9fe", marginBottom: 7 }}>{tip.title}</div>
                                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.68, margin: 0 }}>{tip.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <Divider />

                    {/* ── KEYWORD-RICH CATEGORY DEEP-DIVES (topical authority) ── */}
                    <section style={{ paddingBottom: 72 }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)", fontWeight: 700, marginBottom: 6 }}>
                            Caption &amp; Hashtag for Instagram — Every Category Explained
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.32)", fontSize: 14, marginBottom: 32 }}>
                            Deep-dive into each hashtag caption category for maximum topical coverage.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                            {CAPTION_CATEGORIES.filter((c) => c.key !== "All").map((cat) => {
                                const count = INSTAGRAM_CAPTIONS.filter((c) => c.category === cat.key).length;
                                const s = getStyle(cat.key as string);
                                return (
                                    <div key={cat.key} style={{
                                        background: "rgba(255,255,255,0.025)",
                                        border: `1px solid rgba(255,255,255,0.07)`,
                                        borderRadius: 18, padding: "22px 20px",
                                        transition: "all 0.22s",
                                        cursor: "pointer",
                                    }}
                                        onClick={() => { setActiveCategory(cat.key as CaptionCategory); setVisibleIds(new Set()); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = s.border; (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 24px ${s.glow}`; }}
                                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                                    >
                                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                                            <span style={{ fontSize: 24 }}>{cat.emoji}</span>
                                            <span style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontWeight: 700, fontSize: 15, color: s.tag }}>{cat.seoLabel}</span>
                                        </div>
                                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.6, margin: "0 0 12px" }}>{cat.description}</p>
                                        <span style={{ fontSize: 11, fontWeight: 700, color: s.primary }}>
                                            {count} captions →
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <Divider />

                    {/* ── RELATED PAGES ── */}
                    <section style={{ paddingBottom: 72 }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)", fontWeight: 700, marginBottom: 6 }}>
                            More Instagram Bio &amp; Caption Collections
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.32)", fontSize: 14, marginBottom: 24 }}>Explore related pages for bio quotes, shayari, and more.</p>
                        <nav aria-label="Related pages" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 12 }}>
                            {RELATED_PAGES.map((p) => (
                                <Link key={p.href} href={p.href} className="related-link" style={{
                                    display: "flex", alignItems: "center", gap: 10,
                                    padding: "15px 18px",
                                    background: "rgba(255,255,255,0.025)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderRadius: 14, color: "rgba(255,255,255,0.55)",
                                    textDecoration: "none", fontSize: 13, fontWeight: 600,
                                }}>
                                    <span style={{ fontSize: 17, flexShrink: 0 }}>{p.emoji}</span>
                                    <span>{p.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </section>

                    <Divider />

                    {/* ── FAQ ── */}
                    <section style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 80 }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)", fontWeight: 700, marginBottom: 6 }}>
                            Frequently Asked Questions
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.32)", fontSize: 14, marginBottom: 28 }}>
                            Everything about hashtag captions for Instagram — answered.
                        </p>
                        <div>
                            {CAPTION_FAQ.map((item, i) => (
                                <div key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }} itemScope itemType="https://schema.org/Question">
                                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} style={{
                                        width: "100%", background: "none", border: "none", color: "#fff",
                                        fontSize: "clamp(0.88rem, 1.8vw, 1rem)", fontWeight: 600, textAlign: "left",
                                        padding: "20px 0", cursor: "pointer",
                                        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                                    }}>
                                        <span itemProp="name">{item.q}</span>
                                        <span style={{ fontSize: 20, color: "#8b5cf6", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "none", flexShrink: 0 }}>+</span>
                                    </button>
                                    <div itemScope itemType="https://schema.org/Answer" style={{
                                        overflow: "hidden", maxHeight: openFaq === i ? "500px" : "0",
                                        transition: "max-height 0.4s ease",
                                        fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.8,
                                        paddingBottom: openFaq === i ? 22 : 0,
                                    }}>
                                        <p itemProp="text" style={{ margin: 0 }}>{item.a}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </main>

                {/* ── FOOTER ── */}
                <footer style={{ textAlign: "center", padding: "44px 20px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 13, margin: "0 0 10px" }}>
                        © 2026 · Hashtag Caption for Instagram · All captions original &amp; free to use.
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.18)", fontSize: 12, margin: 0 }}>
                        Also explore:{" "}
                        <Link href="/bios/quotes-in-hindi-for-instagram-bio" style={{ color: "#8b5cf6", textDecoration: "underline" }}>Hindi Quotes for Instagram Bio</Link>
                        {" · "}
                        <Link href="/bios/sad-bio-for-instagram-in-hindi" style={{ color: "#8b5cf6", textDecoration: "underline" }}>Sad Bio for Instagram in Hindi</Link>
                        {" · "}
                        <Link href="/bios/swag-attitude-bio-for-instagram-for-girl" style={{ color: "#8b5cf6", textDecoration: "underline" }}>Girl Attitude Bio</Link>
                    </p>
                </footer>
            </div>
        </>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────────────────────────────────────

function Divider() {
    return (
        <div aria-hidden style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), rgba(255,79,216,0.2), transparent)",
            margin: "0 0 64px",
        }} />
    );
}