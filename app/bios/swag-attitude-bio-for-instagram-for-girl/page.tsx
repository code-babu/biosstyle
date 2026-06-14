"use client";

import Head from "next/head";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import {
    GIRL_ATTITUDE_BIOS,
    GIRL_CATEGORIES,
    RELATED_PAGES,
    GIRL_ATTITUDE_FAQ,
    GIRL_ATTITUDE_TIPS,
    type GirlCategory,
} from "@/data/swag-attitude-bio-for-instagram-for-girl";

// ─────────────────────────────────────────────────────────────────────────────
// Accent map per category
// ─────────────────────────────────────────────────────────────────────────────

const ACCENT: Record<
    string,
    { primary: string; glow: string; border: string; bg: string; badge: string }
> = {
    "Queen Attitude": {
        primary: "#f59e0b",
        glow: "rgba(245,158,11,0.22)",
        border: "rgba(245,158,11,0.4)",
        bg: "rgba(245,158,11,0.08)",
        badge: "#fde68a",
    },
    "Self Love": {
        primary: "#ec4899",
        glow: "rgba(236,72,153,0.22)",
        border: "rgba(236,72,153,0.4)",
        bg: "rgba(236,72,153,0.08)",
        badge: "#fbcfe8",
    },
    "Boss Girl": {
        primary: "#a78bfa",
        glow: "rgba(167,139,250,0.22)",
        border: "rgba(167,139,250,0.4)",
        bg: "rgba(167,139,250,0.08)",
        badge: "#ddd6fe",
    },
    Savage: {
        primary: "#f97316",
        glow: "rgba(249,115,22,0.22)",
        border: "rgba(249,115,22,0.4)",
        bg: "rgba(249,115,22,0.08)",
        badge: "#fed7aa",
    },
    Classy: {
        primary: "#e2c97e",
        glow: "rgba(226,201,126,0.22)",
        border: "rgba(226,201,126,0.4)",
        bg: "rgba(226,201,126,0.08)",
        badge: "#fef3c7",
    },
    Baddie: {
        primary: "#f43f5e",
        glow: "rgba(244,63,94,0.22)",
        border: "rgba(244,63,94,0.4)",
        bg: "rgba(244,63,94,0.08)",
        badge: "#fecdd3",
    },
    Independent: {
        primary: "#06b6d4",
        glow: "rgba(6,182,212,0.22)",
        border: "rgba(6,182,212,0.4)",
        bg: "rgba(6,182,212,0.08)",
        badge: "#a5f3fc",
    },
    Slay: {
        primary: "#d946ef",
        glow: "rgba(217,70,239,0.22)",
        border: "rgba(217,70,239,0.4)",
        bg: "rgba(217,70,239,0.08)",
        badge: "#f5d0fe",
    },
};

function getAccent(cat: string) {
    return (
        ACCENT[cat] ?? {
            primary: "#f472b6",
            glow: "rgba(244,114,182,0.22)",
            border: "rgba(244,114,182,0.4)",
            bg: "rgba(244,114,182,0.08)",
            badge: "#fbcfe8",
        }
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Lang badge
// ─────────────────────────────────────────────────────────────────────────────

function LangBadge({ lang }: { lang: string }) {
    const map: Record<string, { bg: string; color: string; label: string }> = {
        English: { bg: "rgba(6,182,212,0.1)", color: "#67e8f9", label: "EN" },
        Hindi: { bg: "rgba(251,146,60,0.1)", color: "#fdba74", label: "हि" },
        Hinglish: { bg: "rgba(167,139,250,0.1)", color: "#c4b5fd", label: "HI+EN" },
    };
    const s = map[lang] ?? map.English;
    return (
        <span
            style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.08em",
                padding: "2px 9px",
                borderRadius: 999,
                background: s.bg,
                color: s.color,
                border: `1px solid ${s.color}33`,
            }}
        >
            {s.label}
        </span>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sparks animation component
// ─────────────────────────────────────────────────────────────────────────────

function SparkField() {
    const sparks = Array.from({ length: 22 }, (_, i) => ({
        left: `${(i * 4.7 + 2) % 98}%`,
        top: `${(i * 7.3 + 5) % 95}%`,
        delay: `${(i * 0.31) % 4}s`,
        dur: `${3 + (i % 5) * 0.6}s`,
        size: 1 + (i % 3),
        color: ["#f472b6", "#f59e0b", "#a78bfa", "#f43f5e", "#d946ef"][i % 5],
    }));

    return (
        <div
            aria-hidden
            style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}
        >
            {sparks.map((sp, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        left: sp.left,
                        top: sp.top,
                        width: sp.size,
                        height: sp.size,
                        borderRadius: "50%",
                        background: sp.color,
                        boxShadow: `0 0 ${sp.size * 3}px ${sp.color}`,
                        animation: `sparkPulse ${sp.dur} ease-in-out ${sp.delay} infinite`,
                        opacity: 0,
                    }}
                />
            ))}
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────

export default function SwagAttitudeBioForInstagramGirl() {
    const [activeCategory, setActiveCategory] = useState<GirlCategory | "All">("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set());
    const [langFilter, setLangFilter] = useState<"All" | "English" | "Hindi" | "Hinglish">("All");
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered = GIRL_ATTITUDE_BIOS.filter((b) => {
        const catOk = activeCategory === "All" || b.category === activeCategory;
        const langOk = langFilter === "All" || b.language === langFilter;
        return catOk && langOk;
    });

    const handleCopy = useCallback((text: string, id: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2400);
        });
    }, []);

    useEffect(() => {
        setVisibleIds(new Set());
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        setVisibleIds((prev) => new Set([...prev, Number((e.target as HTMLElement).dataset.id)]));
                    }
                });
            },
            { threshold: 0.07, rootMargin: "0px 0px -30px 0px" }
        );
        cardRefs.current.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [filtered.length, activeCategory, langFilter]);

    const pageTitle = "Swag Attitude Bio for Instagram for Girl – 50+ Best Bios (2026)";
    const pageDesc = "50+ swag attitude bio for Instagram for girl — queen, savage, baddie, boss girl, classy & self love. English, Hindi & Hinglish bios. Copy in 1 click. Best girl attitude bio 2026.";
    const canonical = "https://www.biosstyle.com/bios/swag-attitude-bio-for-instagram-for-girl";

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <meta
                    name="keywords"
                    content="swag attitude bio for instagram for girl, attitude bio for instagram for girl, girl attitude bio instagram, swag bio for girls instagram, baddie bio for instagram girl, queen attitude bio instagram, savage bio for girls"
                />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonical} />
                <link rel="canonical" href={canonical} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ItemList",
                        name: "Swag Attitude Bio for Instagram for Girl",
                        description: "Best swag attitude Instagram bios for girls — queen, savage, baddie, boss, classy, self love.",
                        numberOfItems: GIRL_ATTITUDE_BIOS.length,
                        itemListElement: GIRL_ATTITUDE_BIOS.slice(0, 10).map((b, i) => ({
                            "@type": "ListItem",
                            position: i + 1,
                            name: b.text,
                        })),
                    })
                }} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: GIRL_ATTITUDE_FAQ.map((f) => ({
                            "@type": "Question",
                            name: f.q,
                            acceptedAnswer: { "@type": "Answer", text: f.a },
                        })),
                    })
                }} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        itemListElement: [
                            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.biosstyle.com" },
                            { "@type": "ListItem", position: 2, name: "Bios", item: "https://www.biosstyle.com/bios" },
                            { "@type": "ListItem", position: 3, name: "Swag Attitude Bio for Instagram for Girl", item: canonical },
                        ],
                    })
                }} />
            </Head>

            {/* ── Global styles ── */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&family=Manrope:wght@400;500;600;700&display=swap');

        @keyframes sparkPulse {
          0%,100% { opacity: 0; transform: scale(0.5); }
          50%      { opacity: 0.7; transform: scale(1.4); }
        }
        @keyframes heroBadgePop {
          from { opacity: 0; transform: scale(0.85) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes crownFloat {
          0%,100% { transform: translateY(0) rotate(-4deg); }
          50%      { transform: translateY(-16px) rotate(4deg); }
        }
        @keyframes gradientFlow {
          0%,100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        @keyframes borderGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(244,114,182,0); }
          50%      { box-shadow: 0 0 20px 2px rgba(244,114,182,0.3); }
        }
        @keyframes shimmerText {
          from { background-position: -200% center; }
          to   { background-position: 200% center; }
        }

        .card-anim { animation: slideUp 0.48s cubic-bezier(.22,1,.36,1) forwards; }
        .card-hidden { opacity: 0; transform: translateY(28px); }

        .bio-card {
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
        }
        .bio-card:hover {
          transform: translateY(-4px) !important;
        }

        .copy-btn:hover {
          opacity: 1 !important;
        }
        .cat-chip:hover {
          filter: brightness(1.15);
          transform: translateY(-1px);
        }
        .related-link:hover {
          transform: translateX(5px);
        }
        .tip-card:hover {
          border-color: rgba(244,114,182,0.3) !important;
        }
        .lang-btn:hover {
          filter: brightness(1.2);
        }

        @media (min-width: 540px)  { .masonry { column-count: 2 !important; } }
        @media (min-width: 860px)  { .masonry { column-count: 3 !important; } }
        @media (min-width: 1150px) { .masonry { column-count: 4 !important; } }
      `}</style>

            <div style={{
                minHeight: "100vh",
                background: "#0a0a0a",
                color: "#fff",
                fontFamily: "'Manrope', system-ui, sans-serif",
                overflowX: "hidden",
                position: "relative",
            }}>

                <SparkField />

                {/* ── HERO ──────────────────────────────────────────────────────────── */}
                <header style={{ position: "relative", padding: "90px 20px 72px", textAlign: "center", overflow: "hidden" }}>

                    {/* Layered mesh background */}
                    <div aria-hidden style={{
                        position: "absolute", inset: 0, pointerEvents: "none",
                        background: [
                            "radial-gradient(ellipse 80% 50% at 20% -5%, rgba(244,114,182,0.18) 0%, transparent 60%)",
                            "radial-gradient(ellipse 60% 45% at 85% 15%, rgba(245,158,11,0.14) 0%, transparent 55%)",
                            "radial-gradient(ellipse 50% 40% at 50% 110%, rgba(167,139,250,0.12) 0%, transparent 55%)",
                            "radial-gradient(ellipse 40% 30% at 5% 80%, rgba(217,70,239,0.08) 0%, transparent 50%)",
                        ].join(", "),
                    }} />

                    {/* Diagonal shimmer line */}
                    <div aria-hidden style={{
                        position: "absolute", top: 0, left: "-10%", right: "-10%", height: 1,
                        background: "linear-gradient(90deg, transparent 0%, rgba(244,114,182,0.4) 30%, rgba(245,158,11,0.4) 60%, transparent 100%)",
                        transform: "rotate(-0.5deg)",
                    }} />

                    <div style={{ position: "relative", zIndex: 2 }}>

                        {/* Crown */}
                        <div aria-hidden style={{
                            fontSize: "clamp(2.8rem, 7vw, 5rem)",
                            marginBottom: 18,
                            display: "inline-block",
                            animation: "crownFloat 4.5s ease-in-out infinite",
                            filter: "drop-shadow(0 0 24px rgba(245,158,11,0.55))",
                        }}>
                            👑
                        </div>

                        {/* Badge pill */}
                        <div style={{
                            display: "inline-flex", alignItems: "center", gap: 8,
                            background: "linear-gradient(135deg, rgba(244,114,182,0.15), rgba(245,158,11,0.12))",
                            border: "1px solid rgba(244,114,182,0.35)",
                            borderRadius: 999,
                            padding: "7px 22px",
                            fontSize: 12, fontWeight: 800,
                            letterSpacing: "0.07em", textTransform: "uppercase" as const,
                            color: "#fbcfe8",
                            marginBottom: 24,
                            animation: "heroBadgePop 0.5s ease 0.1s both",
                        }}>
                            <span>💅</span>
                            <span>2026 · {GIRL_ATTITUDE_BIOS.length}+ Bios · All Vibes</span>
                        </div>

                        {/* H1 */}
                        <h1 style={{
                            fontFamily: "'Outfit', system-ui, sans-serif",
                            fontSize: "clamp(2.1rem, 6.5vw, 4.4rem)",
                            fontWeight: 900,
                            lineHeight: 1.07,
                            margin: "0 auto 10px",
                            maxWidth: 900,
                            background: "linear-gradient(135deg, #f472b6 0%, #f59e0b 30%, #f472b6 60%, #d946ef 100%)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            animation: "shimmerText 4s linear infinite",
                        }}>
                            Swag Attitude Bio for<br />Instagram for Girl
                        </h1>

                        {/* Tagline */}
                        <p style={{
                            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
                            color: "rgba(255,255,255,0.42)",
                            maxWidth: 580,
                            margin: "16px auto 44px",
                            lineHeight: 1.75,
                        }}>
                            Because your{" "}
                            <strong style={{ color: "rgba(255,255,255,0.7)" }}>Instagram bio</strong> should
                            walk in the room before you do. 50+ copy-ready{" "}
                            <strong style={{ color: "rgba(255,255,255,0.7)" }}>
                                swag attitude bios for girls
                            </strong>{" "}
                            — queen, savage, baddie, classy & more.
                        </p>

                        {/* Stat pills */}
                        <div style={{ display: "flex", justifyContent: "center", gap: "clamp(12px,4vw,40px)", flexWrap: "wrap" }}>
                            {[
                                { num: `${GIRL_ATTITUDE_BIOS.length}+`, label: "Girl Bios" },
                                { num: "8", label: "Categories" },
                                { num: "3", label: "Languages" },
                                { num: "1-Click", label: "Copy" },
                            ].map((s) => (
                                <div key={s.label} style={{ textAlign: "center" }}>
                                    <div style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "clamp(1.5rem, 4vw, 2.1rem)", fontWeight: 900,
                                        background: "linear-gradient(135deg, #f472b6, #f59e0b)",
                                        WebkitBackgroundClip: "text", backgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}>{s.num}</div>
                                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>

                {/* ── INTRO + FILTERS ───────────────────────────────────────────────── */}
                <main style={{ maxWidth: 1240, margin: "0 auto", padding: "0 20px" }}>

                    {/* Intro text */}
                    <div style={{
                        background: "linear-gradient(135deg, rgba(244,114,182,0.06), rgba(245,158,11,0.05))",
                        border: "1px solid rgba(244,114,182,0.15)",
                        borderRadius: 22,
                        padding: "28px 26px",
                        marginBottom: 52,
                    }}>
                        <p style={{ fontSize: "clamp(0.9rem, 1.6vw, 1rem)", lineHeight: 1.9, color: "rgba(255,255,255,0.52)", margin: 0 }}>
                            A girl's Instagram bio is her first statement to the world — make it count. Whether you want a{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>queen attitude bio for Instagram</strong>, a
                            savage one-liner that shuts down the haters, a{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>baddie bio for girls</strong>, or a classy
                            self-love quote — our collection of{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>swag attitude bios for Instagram for girls</strong>{" "}
                            has every energy covered. Available in English, Hindi, and Hinglish — because attitude has no language barrier.
                        </p>
                    </div>

                    {/* Category filter */}
                    <div style={{ marginBottom: 20 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 12 }}>
                            Filter by vibe
                        </p>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }} role="tablist" aria-label="Bio vibe categories">
                            {GIRL_CATEGORIES.map((cat) => {
                                const isActive = activeCategory === cat.key;
                                return (
                                    <button
                                        key={cat.key}
                                        className="cat-chip"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => { setActiveCategory(cat.key as GirlCategory | "All"); setVisibleIds(new Set()); }}
                                        style={{
                                            display: "flex", alignItems: "center", gap: 6,
                                            padding: "9px 20px",
                                            borderRadius: 999,
                                            border: isActive ? `1px solid ${cat.accent}77` : "1px solid rgba(255,255,255,0.08)",
                                            background: isActive ? `${cat.accent}18` : "rgba(255,255,255,0.03)",
                                            color: isActive ? cat.accent : "rgba(255,255,255,0.4)",
                                            fontSize: 13, fontWeight: 700,
                                            cursor: "pointer",
                                            transition: "all 0.22s ease",
                                            boxShadow: isActive ? `0 0 16px ${cat.accent}30` : "none",
                                        }}
                                    >
                                        <span>{cat.emoji}</span>
                                        <span>{cat.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Language filter */}
                    <div style={{ marginBottom: 38 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 12 }}>
                            Filter by language
                        </p>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                            {(["All", "English", "Hindi", "Hinglish"] as const).map((l) => {
                                const isActive = langFilter === l;
                                return (
                                    <button
                                        key={l}
                                        className="lang-btn"
                                        onClick={() => { setLangFilter(l); setVisibleIds(new Set()); }}
                                        style={{
                                            padding: "7px 18px",
                                            borderRadius: 10,
                                            border: isActive ? "1px solid rgba(167,139,250,0.5)" : "1px solid rgba(255,255,255,0.07)",
                                            background: isActive ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.03)",
                                            color: isActive ? "#c4b5fd" : "rgba(255,255,255,0.4)",
                                            fontSize: 12, fontWeight: 700,
                                            cursor: "pointer",
                                            transition: "all 0.2s",
                                        }}
                                    >
                                        {l}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Result header */}
                    <h2 style={{
                        fontFamily: "'Outfit', system-ui, sans-serif",
                        fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)",
                        fontWeight: 700,
                        marginBottom: 4,
                        color: "#fff",
                    }}>
                        {activeCategory === "All"
                            ? "All Swag Attitude Bios for Instagram Girls"
                            : `${activeCategory} — Girl Attitude Bio for Instagram`}
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.28)", fontSize: 13, marginBottom: 32 }}>
                        {filtered.length} bios found — click Copy and paste directly into Instagram.
                    </p>

                    {/* ── MASONRY GRID ── */}
                    <div className="masonry" style={{ columnCount: 1, columnGap: "1rem", marginBottom: 80 }}>
                        {filtered.map((bio, idx) => {
                            const acc = getAccent(bio.category);
                            const isCopy = copiedId === bio.id;
                            const visible = visibleIds.has(bio.id);

                            return (
                                <article
                                    key={bio.id}
                                    className={`bio-card ${visible ? "card-anim" : "card-hidden"}`}
                                    data-id={bio.id}
                                    ref={(el) => { if (el) cardRefs.current.set(bio.id, el as HTMLElement); }}
                                    itemScope
                                    itemType="https://schema.org/Quotation"
                                    style={{
                                        breakInside: "avoid",
                                        marginBottom: "1rem",
                                        position: "relative",
                                        background: "rgba(255,255,255,0.025)",
                                        backdropFilter: "blur(20px)",
                                        WebkitBackdropFilter: "blur(20px)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: 22,
                                        padding: "26px 22px 20px",
                                        overflow: "hidden",
                                        animationDelay: `${(idx % 8) * 0.055}s`,
                                        ["--hover-border" as string]: acc.border,
                                        ["--hover-glow" as string]: acc.glow,
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = acc.border;
                                        el.style.boxShadow = `0 8px 40px ${acc.glow}, 0 0 0 1px ${acc.border}22`;
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = "rgba(255,255,255,0.07)";
                                        el.style.boxShadow = "none";
                                    }}
                                >
                                    {/* Top accent bar */}
                                    <div aria-hidden style={{
                                        position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
                                        background: `linear-gradient(90deg, transparent, ${acc.primary}, transparent)`,
                                        opacity: 0.5,
                                    }} />

                                    {/* Corner glow */}
                                    <div aria-hidden style={{
                                        position: "absolute", top: -30, right: -30, width: 80, height: 80,
                                        borderRadius: "50%",
                                        background: acc.primary,
                                        opacity: 0.04,
                                        filter: "blur(20px)",
                                        pointerEvents: "none",
                                    }} />

                                    {/* Quote mark decoration */}
                                    <span aria-hidden style={{
                                        position: "absolute", top: 10, left: 14,
                                        fontSize: 56, lineHeight: 1,
                                        color: acc.primary, opacity: 0.12,
                                        fontFamily: "Georgia, serif",
                                        userSelect: "none", pointerEvents: "none",
                                        transition: "opacity 0.25s",
                                    }}>
                                        "
                                    </span>

                                    {/* Main bio text */}
                                    <p
                                        itemProp="text"
                                        lang={bio.language === "Hindi" ? "hi" : "en"}
                                        style={{
                                            fontSize: "clamp(0.97rem, 1.8vw, 1.12rem)",
                                            fontWeight: 700,
                                            lineHeight: 1.65,
                                            color: "#f8f6ff",
                                            marginBottom: bio.translation ? 8 : 18,
                                            paddingTop: 20,
                                        }}
                                    >
                                        {bio.text}
                                    </p>

                                    {/* Translation */}
                                    {bio.translation && (
                                        <p style={{
                                            fontSize: 12,
                                            color: "rgba(255,255,255,0.28)",
                                            fontStyle: "italic",
                                            marginBottom: 18,
                                            lineHeight: 1.5,
                                        }}>
                                            {bio.translation}
                                        </p>
                                    )}

                                    {/* Footer */}
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                                            {/* Category badge */}
                                            <span style={{
                                                fontSize: 11, fontWeight: 800, letterSpacing: "0.06em",
                                                textTransform: "uppercase",
                                                padding: "3px 12px", borderRadius: 999,
                                                background: acc.bg, color: acc.badge,
                                                border: `1px solid ${acc.border}`,
                                            }}>
                                                {GIRL_CATEGORIES.find((c) => c.key === bio.category)?.emoji} {bio.category}
                                            </span>
                                            {/* Language badge */}
                                            <LangBadge lang={bio.language} />
                                        </div>

                                        {/* Copy button */}
                                        <button
                                            className="copy-btn"
                                            onClick={() => handleCopy(bio.text, bio.id)}
                                            aria-label={`Copy bio: ${bio.text}`}
                                            style={{
                                                display: "flex", alignItems: "center", gap: 5,
                                                padding: "7px 16px", borderRadius: 12,
                                                border: isCopy ? `1px solid ${acc.border}` : "1px solid rgba(255,255,255,0.1)",
                                                background: isCopy ? acc.bg : "rgba(255,255,255,0.04)",
                                                color: isCopy ? acc.badge : "rgba(255,255,255,0.4)",
                                                fontSize: 12, fontWeight: 800,
                                                cursor: "pointer", transition: "all 0.2s",
                                                boxShadow: isCopy ? `0 0 12px ${acc.glow}` : "none",
                                            }}
                                        >
                                            {isCopy ? (
                                                <>
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                                    Copied!
                                                </>
                                            ) : (
                                                <>
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                                                    Copy
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    {/* ── DIVIDER ── */}
                    <GradientDivider />

                    {/* ── TIPS ── */}
                    <section style={{ paddingBottom: 72 }}>
                        <SectionHeader
                            title="How to Pick the Perfect Swag Bio for Instagram Girl"
                            sub="Tips to make your attitude bio work hard for you."
                        />
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(248px, 1fr))",
                            gap: 16, marginTop: 28,
                        }}>
                            {GIRL_ATTITUDE_TIPS.map((tip) => (
                                <div
                                    key={tip.title}
                                    className="tip-card"
                                    style={{
                                        background: "rgba(255,255,255,0.025)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: 20, padding: "24px 20px",
                                        transition: "border-color 0.22s",
                                    }}
                                >
                                    <div style={{ fontSize: 28, marginBottom: 12 }}>{tip.icon}</div>
                                    <div style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontWeight: 700, fontSize: 15,
                                        color: "#fce7f3", marginBottom: 8,
                                    }}>
                                        {tip.title}
                                    </div>
                                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.68, margin: 0 }}>
                                        {tip.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <GradientDivider />

                    {/* ── RELATED PAGES ── */}
                    <section style={{ paddingBottom: 72 }}>
                        <SectionHeader
                            title="More Instagram Bio Collections"
                            sub="Explore more vibe-matching bio pages."
                        />
                        <nav
                            aria-label="Related bio pages"
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(215px, 1fr))",
                                gap: 12, marginTop: 24,
                            }}
                        >
                            {RELATED_PAGES.map((p) => (
                                <Link
                                    key={p.href}
                                    href={p.href}
                                    className="related-link"
                                    style={{
                                        display: "flex", alignItems: "center", gap: 10,
                                        padding: "16px 18px",
                                        background: "rgba(255,255,255,0.025)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: 14,
                                        color: "rgba(255,255,255,0.55)",
                                        textDecoration: "none",
                                        fontSize: 13, fontWeight: 600,
                                        transition: "all 0.22s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget as HTMLAnchorElement;
                                        el.style.borderColor = "rgba(244,114,182,0.4)";
                                        el.style.color = "#fbcfe8";
                                        el.style.background = "rgba(244,114,182,0.07)";
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget as HTMLAnchorElement;
                                        el.style.borderColor = "rgba(255,255,255,0.07)";
                                        el.style.color = "rgba(255,255,255,0.55)";
                                        el.style.background = "rgba(255,255,255,0.025)";
                                    }}
                                >
                                    <span style={{ fontSize: 18, flexShrink: 0 }}>{p.emoji}</span>
                                    <span>{p.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </section>

                    <GradientDivider />

                    {/* ── FAQ ── */}
                    <section style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 80 }}>
                        <SectionHeader
                            title="Frequently Asked Questions"
                            sub="Everything about swag attitude bio for Instagram for girls."
                        />
                        <div style={{ marginTop: 28 }}>
                            {GIRL_ATTITUDE_FAQ.map((item, i) => (
                                <div
                                    key={i}
                                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                                    itemScope itemType="https://schema.org/Question"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        aria-expanded={openFaq === i}
                                        style={{
                                            width: "100%", background: "none", border: "none",
                                            color: "#fff",
                                            fontSize: "clamp(0.88rem, 1.8vw, 1rem)",
                                            fontWeight: 600, textAlign: "left",
                                            padding: "20px 0",
                                            cursor: "pointer",
                                            display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                                        }}
                                    >
                                        <span itemProp="name">{item.q}</span>
                                        <span style={{
                                            fontSize: 20,
                                            color: "#f472b6",
                                            transition: "transform 0.3s",
                                            transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                                            flexShrink: 0,
                                        }}>+</span>
                                    </button>
                                    <div
                                        itemScope itemType="https://schema.org/Answer"
                                        style={{
                                            overflow: "hidden",
                                            maxHeight: openFaq === i ? "400px" : "0",
                                            transition: "max-height 0.38s ease",
                                            fontSize: 14,
                                            color: "rgba(255,255,255,0.42)",
                                            lineHeight: 1.8,
                                            paddingBottom: openFaq === i ? 22 : 0,
                                        }}
                                    >
                                        <p itemProp="text" style={{ margin: 0 }}>{item.a}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                {/* ── FOOTER ── */}
                <footer style={{
                    textAlign: "center",
                    padding: "44px 20px",
                    borderTop: "1px solid rgba(255,255,255,0.05)",
                }}>

                    <p style={{ color: "rgba(255,255,255,0.18)", fontSize: 12, margin: 0 }}>
                        Also see:{" "}
                        <Link href="/bios/sad-bio-instagram-in-hindi" style={{ color: "#f472b6", textDecoration: "underline" }}>
                            Sad Bio for Instagram in Hindi
                        </Link>
                        {" · "}
                        <Link href="/bios/quotes-in-hindi-for-instagram-bio" style={{ color: "#f472b6", textDecoration: "underline" }}>
                            Hindi Quotes for Instagram Bio
                        </Link>
                    </p>
                </footer>
            </div>
        </>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tiny shared components
// ─────────────────────────────────────────────────────────────────────────────

function GradientDivider() {
    return (
        <div aria-hidden style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(244,114,182,0.3), rgba(245,158,11,0.25), transparent)",
            margin: "0 0 64px",
        }} />
    );
}

function SectionHeader({ title, sub }: { title: string; sub: string }) {
    return (
        <>
            <h2 style={{
                fontFamily: "'Outfit', system-ui, sans-serif",
                fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)",
                fontWeight: 700, marginBottom: 6, color: "#fff",
            }}>
                {title}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.32)", fontSize: 14, margin: 0 }}>{sub}</p>
        </>
    );
}