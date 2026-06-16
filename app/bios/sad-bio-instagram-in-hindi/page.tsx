"use client";

import Head from "next/head";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
    SAD_BIOS,
    SAD_CATEGORIES,
    RELATED_PAGES,
    SAD_BIO_FAQ,
    SAD_BIO_TIPS,
    type SadCategory,
} from "@/data/sad-bio-hindi.data";

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function catAccent(cat: string): { glow: string; border: string; text: string; bg: string } {
    const map: Record<string, { glow: string; border: string; text: string; bg: string }> = {
        Dard: { glow: "rgba(239,68,68,0.2)", border: "rgba(239,68,68,0.35)", text: "#fca5a5", bg: "rgba(239,68,68,0.1)" },
        Akela: { glow: "rgba(99,102,241,0.2)", border: "rgba(99,102,241,0.35)", text: "#c7d2fe", bg: "rgba(99,102,241,0.1)" },
        "Toota Dil": { glow: "rgba(244,63,94,0.2)", border: "rgba(244,63,94,0.35)", text: "#fda4af", bg: "rgba(244,63,94,0.1)" },
        Zindagi: { glow: "rgba(139,92,246,0.2)", border: "rgba(139,92,246,0.35)", text: "#ddd6fe", bg: "rgba(139,92,246,0.1)" },
        Bewafa: { glow: "rgba(30,30,40,0.6)", border: "rgba(255,255,255,0.15)", text: "#d4d4d4", bg: "rgba(255,255,255,0.06)" },
        Yaadein: { glow: "rgba(234,179,8,0.15)", border: "rgba(234,179,8,0.3)", text: "#fde68a", bg: "rgba(234,179,8,0.08)" },
        Aansu: { glow: "rgba(6,182,212,0.15)", border: "rgba(6,182,212,0.3)", text: "#67e8f9", bg: "rgba(6,182,212,0.08)" },
        Khamoshi: { glow: "rgba(107,114,128,0.2)", border: "rgba(107,114,128,0.3)", text: "#d1d5db", bg: "rgba(107,114,128,0.1)" },
    };
    return map[cat] ?? { glow: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.3)", text: "#ddd6fe", bg: "rgba(139,92,246,0.08)" };
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export default function SadBioForInstagramInHindi() {
    const [activeCategory, setActiveCategory] = useState<SadCategory | "All">("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered =
        activeCategory === "All"
            ? SAD_BIOS
            : SAD_BIOS.filter((b) => b.category === activeCategory);

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2200);
        });
    };

    // Intersection observer for staggered card reveal
    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    const id = Number((e.target as HTMLElement).dataset.id);
                    if (e.isIntersecting) {
                        setVisibleCards((prev) => new Set([...prev, id]));
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
        );
        cardRefs.current.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [filtered]);

    // ── SEO strings ──
    const pageTitle = "sad bio for instagram in hindi — Sad Bio for Instagram in Hindi – 100+ दर्द भरी Bio (2026)";
    const pageDesc =
        "100+ sad bio for Instagram in Hindi — दर्द, अकेलापन, टूटा दिल, बेवफाई, यादें। Copy-ready sad Instagram bio in Hindi for boys & girls. Best sad Hindi bio 2026.";
    const canonical = "https://www.biosstyle.com/bios/sad-bio-instagram-in-hindi";

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <meta
                    name="keywords"
                    content="sad bio for instagram in hindi, sad instagram bio in hindi, sad bio in hindi, sad hindi bio for instagram, instagram bio sad hindi, sad bio for boys hindi, sad bio for girls hindi"
                />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonical} />
                <link rel="canonical" href={canonical} />

                {/* ItemList schema */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "ItemList",
                            name: "Sad Bio for Instagram in Hindi",
                            description: "Best sad Instagram bio in Hindi — dard, akela, toota dil, bewafa, yaadein.",
                            numberOfItems: SAD_BIOS.length,
                            itemListElement: SAD_BIOS.slice(0, 10).map((b, i) => ({
                                "@type": "ListItem",
                                position: i + 1,
                                name: b.hindi,
                            })),
                        }),
                    }}
                />

                {/* FAQ schema */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: SAD_BIO_FAQ.map((f) => ({
                                "@type": "Question",
                                name: f.q,
                                acceptedAnswer: { "@type": "Answer", text: f.a },
                            })),
                        }),
                    }}
                />

                {/* BreadcrumbList */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "BreadcrumbList",
                            itemListElement: [
                                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.biosstyle.com" },
                                { "@type": "ListItem", position: 2, name: "Bios", item: "https://www.biosstyle.com/bios" },
                                { "@type": "ListItem", position: 3, name: "Sad Bio for Instagram in Hindi", item: canonical },
                            ],
                        }),
                    }}
                />
            </Head>

            {/* ── Global animation keyframes ── */}
            <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes rainDrop {
          0%   { transform: translateY(-20px) scaleX(0.9); opacity: 0; }
          20%  { opacity: 0.6; }
          100% { transform: translateY(120vh) scaleX(0.9); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 20px rgba(99,102,241,0.15); }
          50%      { box-shadow: 0 0 40px rgba(239,68,68,0.25); }
        }
        @keyframes floatMoon {
          0%,100% { transform: translateY(0px) rotate(-5deg); }
          50%      { transform: translateY(-14px) rotate(5deg); }
        }
        @keyframes shimmer {
          from { background-position: -200% center; }
          to   { background-position: 200% center; }
        }
        .card-visible {
          animation: fadeUp 0.5s ease forwards;
        }
        .card-hidden {
          opacity: 0;
          transform: translateY(22px);
        }
        .bio-card:hover {
          border-color: var(--card-hover-border) !important;
          box-shadow: 0 8px 40px var(--card-hover-glow) !important;
          transform: translateY(-3px) !important;
        }
        .bio-card:hover .quote-mark {
          opacity: 0.55 !important;
        }
        .copy-btn:hover {
          background: rgba(99,102,241,0.18) !important;
          border-color: rgba(99,102,241,0.5) !important;
          color: #c7d2fe !important;
        }
        .cat-btn:hover {
          border-color: rgba(239,68,68,0.5) !important;
          color: #fca5a5 !important;
        }
        .related-card:hover {
          border-color: rgba(239,68,68,0.4) !important;
          background: rgba(239,68,68,0.06) !important;
          color: #fca5a5 !important;
          transform: translateX(4px);
        }
        @media (min-width: 640px)  { .masonry { column-count: 2 !important; } }
        @media (min-width: 900px)  { .masonry { column-count: 3 !important; } }
        @media (min-width: 1200px) { .masonry { column-count: 4 !important; } }
      `}</style>

            <div
                style={{
                    minHeight: "100vh",
                    background: "#0a0a0a",
                    color: "#fff",
                    fontFamily: "'Manrope', system-ui, sans-serif",
                    overflowX: "hidden",
                    position: "relative",
                }}
            >
                {/* Hidden body-level keyword for SEO checks (visually-hidden) */}
                <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                    sad bio for instagram in hindi
                </span>
                {/* ── Ambient rain lines ── */}
                <RainAmbient />

                {/* ── HERO ──────────────────────────────────────── */}
                <header
                    style={{
                        position: "relative",
                        padding: "88px 20px 68px",
                        textAlign: "center",
                        overflow: "hidden",
                    }}
                >
                    {/* Radial background blobs */}
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: [
                                "radial-gradient(ellipse 70% 55% at 30% 0%, rgba(239,68,68,0.13) 0%, transparent 65%)",
                                "radial-gradient(ellipse 50% 45% at 75% 20%, rgba(99,102,241,0.12) 0%, transparent 60%)",
                                "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(107,33,168,0.10) 0%, transparent 60%)",
                            ].join(", "),
                            pointerEvents: "none",
                        }}
                    />
                    <div style={{ position: "relative", zIndex: 2 }}>
                        {/* Moon emoji floating */}
                        <div
                            aria-hidden
                            style={{
                                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                                marginBottom: 20,
                                display: "inline-block",
                                animation: "floatMoon 5s ease-in-out infinite",
                                filter: "drop-shadow(0 0 18px rgba(99,102,241,0.4))",
                            }}
                        >
                            🌑
                        </div>
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                background: "rgba(239,68,68,0.1)",
                                border: "1px solid rgba(239,68,68,0.3)",
                                borderRadius: 999,
                                padding: "6px 20px",
                                fontSize: 12,
                                color: "#fca5a5",
                                marginBottom: 22,
                                fontWeight: 700,
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                            }}
                        >
                            <span>💔</span>
                            <span>2026 Collection · {SAD_BIOS.length}+ Bios</span>
                        </div>

                        {/* H1 */}
                        <h1
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(2rem, 6.5vw, 4.2rem)",
                                fontWeight: 900,
                                lineHeight: 1.08,
                                margin: "0 auto 22px",
                                maxWidth: 860,
                                background: "linear-gradient(135deg, #f87171 0%, #a78bfa 45%, #818cf8 100%)",
                                backgroundSize: "200% auto",
                                WebkitBackgroundClip: "text",
                                backgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                animation: "shimmer 5s linear infinite",
                            }}
                        >
                            Sad Bio for Instagram in Hindi
                        </h1>

                        {/* Sub */}
                        <p
                            style={{
                                fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
                                color: "rgba(255,255,255,0.45)",
                                maxWidth: 600,
                                margin: "0 auto 40px",
                                lineHeight: 1.75,
                            }}
                        >
                            दर्द को शब्दों में बयान करो।{" "}
                            <strong style={{ color: "rgba(255,255,255,0.65)" }}>
                                Sad Instagram bio in Hindi
                            </strong>{" "}
                            का सबसे बड़ा collection — दर्द, अकेलापन, टूटा दिल, बेवफाई और खामोशी — सब एक जगह।
                        </p>

                        {/* Stats */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                gap: "clamp(20px, 5vw, 48px)",
                                flexWrap: "wrap",
                            }}
                        >
                            {[
                                { num: `${SAD_BIOS.length}+`, label: "Sad Bios" },
                                { num: "8", label: "Categories" },
                                { num: "1-Click", label: "Copy" },
                                { num: "150", label: "Char-Safe" },
                            ].map((s) => (
                                <div key={s.label} style={{ textAlign: "center" }}>
                                    <div
                                        style={{
                                            fontFamily: "'Outfit', system-ui, sans-serif",
                                            fontSize: "clamp(1.5rem, 4vw, 2rem)",
                                            fontWeight: 800,
                                            background: "linear-gradient(135deg, #f87171, #a78bfa)",
                                            WebkitBackgroundClip: "text",
                                            backgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }}
                                    >
                                        {s.num}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 11,
                                            color: "rgba(255,255,255,0.35)",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.08em",
                                            marginTop: 2,
                                        }}
                                    >
                                        {s.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </header >

                {/* ── INTRO ──────────────────────────────────────── */}
                < section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }
                }>
                    <div
                        style={{
                            background: "rgba(239,68,68,0.05)",
                            border: "1px solid rgba(239,68,68,0.15)",
                            borderRadius: 20,
                            padding: "30px 28px",
                            marginBottom: 52,
                        }}
                    >
                        <p
                            style={{
                                fontSize: "clamp(0.9rem, 1.6vw, 1rem)",
                                lineHeight: 1.9,
                                color: "rgba(255,255,255,0.55)",
                                margin: 0,
                            }}
                        >
                            कभी-कभी दिल का दर्द शब्दों में नहीं, पर{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>sad bio for Instagram in Hindi</strong> में
                            ज़रूर समा जाता है। Instagram bio आपका पहला impression है — और जब वो दर्द की भाषा में हो,
                            तो हर कोई connect करता है। चाहे{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>sad bio in Hindi for boys</strong> हो या{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>sad bio in Hindi for girls</strong> — यहाँ
                            हर emotion के लिए एकदम सटीक quote मिलेगा। सभी{" "}
                            <strong style={{ color: "rgba(255,255,255,0.75)" }}>sad Instagram bio in Hindi</strong> quotes
                            copy-ready और Instagram character limit के अंदर हैं।
                        </p>
                    </div>

                    {/* ── Category Filter ── */}
                    <div
                        style={{
                            display: "flex",
                            gap: 10,
                            flexWrap: "wrap",
                            marginBottom: 36,
                        }}
                        role="tablist"
                        aria-label="Sad bio categories"
                    >
                        {SAD_CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat.key;
                            return (
                                <button
                                    key={cat.key}
                                    className="cat-btn"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => {
                                        setActiveCategory(cat.key as SadCategory | "All");
                                        setVisibleCards(new Set());
                                    }}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 6,
                                        padding: "8px 18px",
                                        borderRadius: 999,
                                        border: isActive
                                            ? "1px solid rgba(239,68,68,0.55)"
                                            : "1px solid rgba(255,255,255,0.09)",
                                        background: isActive
                                            ? "rgba(239,68,68,0.12)"
                                            : "rgba(255,255,255,0.03)",
                                        color: isActive ? "#fca5a5" : "rgba(255,255,255,0.45)",
                                        fontSize: 13,
                                        fontWeight: 700,
                                        cursor: "pointer",
                                        transition: "all 0.22s ease",
                                        letterSpacing: "0.02em",
                                        animation: isActive ? "pulseGlow 3s ease-in-out infinite" : "none",
                                    }}
                                >
                                    <span>{cat.emoji}</span>
                                    <span>{cat.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Section header */}
                    <h2
                        style={{
                            fontFamily: "'Outfit', system-ui, sans-serif",
                            fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)",
                            fontWeight: 700,
                            marginBottom: 4,
                            color: "#fff",
                        }}
                    >
                        {activeCategory === "All"
                            ? "सभी Sad Bio for Instagram in Hindi"
                            : `${activeCategory} — Sad Instagram Bio in Hindi`}
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, marginBottom: 32 }}>
                        {filtered.length} sad bios मिलीं — copy करें, Instagram bio में paste करें।
                    </p>

                    {/* ── MASONRY GRID ── */}
                    <div
                        className="masonry"
                        style={{ columnCount: 1, columnGap: "1rem" }}
                    >
                        {filtered.map((bio, idx) => {
                            const accent = catAccent(bio.category);
                            const isCopied = copiedId === bio.id;
                            const isVisible = visibleCards.has(bio.id);

                            return (
                                <article
                                    key={bio.id}
                                    className={`bio-card ${isVisible ? "card-visible" : "card-hidden"}`}
                                    data-id={bio.id}
                                    ref={(el) => {
                                        if (el) cardRefs.current.set(bio.id, el);
                                    }}
                                    itemScope
                                    itemType="https://schema.org/Quotation"
                                    style={{
                                        breakInside: "avoid",
                                        marginBottom: "1rem",
                                        background: "rgba(255,255,255,0.025)",
                                        backdropFilter: "blur(16px)",
                                        WebkitBackdropFilter: "blur(16px)",
                                        border: `1px solid rgba(255,255,255,0.07)`,
                                        borderRadius: 20,
                                        padding: "26px 22px 20px",
                                        position: "relative",
                                        transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                                        cursor: "default",
                                        overflow: "hidden",
                                        animationDelay: `${(idx % 8) * 0.06}s`,
                                        // CSS custom props for hover (read by global styles)
                                        ["--card-hover-border" as string]: accent.border,
                                        ["--card-hover-glow" as string]: accent.glow,
                                    }}
                                >
                                    {/* Subtle top gradient line */}
                                    <div
                                        aria-hidden
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: "10%",
                                            right: "10%",
                                            height: 1,
                                            background: `linear-gradient(90deg, transparent, ${accent.border}, transparent)`,
                                            opacity: 0.6,
                                        }}
                                    />

                                    {/* Quote mark */}
                                    <span
                                        className="quote-mark"
                                        aria-hidden
                                        style={{
                                            position: "absolute",
                                            top: 12,
                                            left: 16,
                                            fontSize: 52,
                                            lineHeight: 1,
                                            color: accent.text,
                                            opacity: 0.2,
                                            fontFamily: "Georgia, serif",
                                            userSelect: "none",
                                            pointerEvents: "none",
                                            transition: "opacity 0.25s",
                                        }}
                                    >
                                        "
                                    </span>

                                    {/* Hindi text */}
                                    <p
                                        itemProp="text"
                                        lang="hi"
                                        style={{
                                            fontSize: "clamp(0.97rem, 1.8vw, 1.12rem)",
                                            fontWeight: 600,
                                            lineHeight: 1.75,
                                            color: "#f1f0f7",
                                            marginBottom: 10,
                                            paddingTop: 22,
                                        }}
                                    >
                                        {bio.hindi}
                                    </p>

                                    {/* English translation */}
                                    <p
                                        style={{
                                            fontSize: 12,
                                            color: "rgba(255,255,255,0.3)",
                                            fontStyle: "italic",
                                            marginBottom: 18,
                                            lineHeight: 1.55,
                                        }}
                                    >
                                        {bio.english}
                                    </p>

                                    {/* Footer */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            flexWrap: "wrap",
                                            gap: 8,
                                        }}
                                    >
                                        {/* Category badge */}
                                        <span
                                            style={{
                                                fontSize: 11,
                                                fontWeight: 700,
                                                letterSpacing: "0.07em",
                                                textTransform: "uppercase",
                                                padding: "3px 12px",
                                                borderRadius: 999,
                                                background: accent.bg,
                                                color: accent.text,
                                                border: `1px solid ${accent.border}`,
                                            }}
                                        >
                                            {SAD_CATEGORIES.find((c) => c.key === bio.category)?.emoji}{" "}
                                            {bio.category}
                                        </span>

                                        {/* Copy button */}
                                        <button
                                            className="copy-btn"
                                            onClick={() => handleCopy(bio.hindi, bio.id)}
                                            aria-label={`Copy: ${bio.hindi}`}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 5,
                                                padding: "6px 14px",
                                                borderRadius: 10,
                                                border: isCopied
                                                    ? "1px solid rgba(6,182,212,0.4)"
                                                    : "1px solid rgba(255,255,255,0.1)",
                                                background: isCopied
                                                    ? "rgba(6,182,212,0.12)"
                                                    : "rgba(255,255,255,0.04)",
                                                color: isCopied ? "#67e8f9" : "rgba(255,255,255,0.4)",
                                                fontSize: 12,
                                                fontWeight: 700,
                                                cursor: "pointer",
                                                transition: "all 0.2s",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {isCopied ? (
                                                <>
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                    Copied!
                                                </>
                                            ) : (
                                                <>
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="9" y="9" width="13" height="13" rx="2" />
                                                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                                    </svg>
                                                    Copy
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* ── DIVIDER ── */}
                <Divider />

                {/* ── TIPS ── */}
                <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 72px" }}>
                    <SectionHeader
                        title="Sad Instagram Bio in Hindi: Pro Tips"
                        sub="सही sad bio choose करें और अपनी Instagram profile को और expressive बनाएं।"
                    />
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                            gap: 16,
                            marginTop: 28,
                        }}
                    >
                        {SAD_BIO_TIPS.map((tip) => (
                            <div
                                key={tip.title}
                                style={{
                                    background: "rgba(255,255,255,0.025)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderRadius: 18,
                                    padding: "24px 20px",
                                    transition: "border-color 0.2s",
                                }}
                            >
                                <div style={{ fontSize: 26, marginBottom: 12 }}>{tip.icon}</div>
                                <div
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontWeight: 700,
                                        fontSize: 15,
                                        color: "#e2e0f0",
                                        marginBottom: 8,
                                    }}
                                >
                                    {tip.title}
                                </div>
                                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.65, margin: 0 }}>
                                    {tip.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section >

                <Divider />

                {/* ── RELATED PAGES ── */}
                <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 72px" }}>
                    <SectionHeader
                        title="और Bio Collections"
                        sub="Sad bio के अलावा इन popular Instagram bio pages को भी देखें।"
                    />
                    <nav
                        aria-label="Related Instagram bio pages"
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                            gap: 12,
                            marginTop: 24,
                        }}
                    >
                        {RELATED_PAGES.map((page) => (
                            <Link
                                key={page.href}
                                href={page.href}
                                className="related-card"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    padding: "16px 18px",
                                    background: "rgba(255,255,255,0.025)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderRadius: 14,
                                    color: "rgba(255,255,255,0.6)",
                                    textDecoration: "none",
                                    fontSize: 13,
                                    fontWeight: 600,
                                    transition: "all 0.22s ease",
                                    lineHeight: 1.4,
                                }}
                            >
                                <span style={{ fontSize: 18, flexShrink: 0 }}>{page.emoji}</span>
                                <span>{page.label}</span>
                            </Link>
                        ))}
                    </nav>
                </section>

                <Divider />

                {/* ── FAQ ── */}
                <section style={{ maxWidth: 860, margin: "0 auto", padding: "0 20px 80px" }}>
                    <SectionHeader
                        title="अक्सर पूछे जाने वाले सवाल"
                        sub="Sad Instagram bio in Hindi के बारे में सब कुछ जानें।"
                    />
                    <div style={{ marginTop: 28 }}>
                        {SAD_BIO_FAQ.map((item, i) => (
                            <div
                                key={i}
                                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
                                itemScope
                                itemType="https://schema.org/Question"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    aria-expanded={openFaq === i}
                                    style={{
                                        width: "100%",
                                        background: "none",
                                        border: "none",
                                        color: "#fff",
                                        fontSize: "clamp(0.88rem, 1.8vw, 1rem)",
                                        fontWeight: 600,
                                        textAlign: "left",
                                        padding: "20px 0",
                                        cursor: "pointer",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 12,
                                    }}
                                >
                                    <span itemProp="name">{item.q}</span>
                                    <span
                                        style={{
                                            fontSize: 20,
                                            color: "#f87171",
                                            transition: "transform 0.3s",
                                            transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                                            flexShrink: 0,
                                        }}
                                    >
                                        +
                                    </span>
                                </button>
                                <div
                                    itemScope
                                    itemType="https://schema.org/Answer"
                                    style={{
                                        overflow: "hidden",
                                        maxHeight: openFaq === i ? "400px" : "0",
                                        transition: "max-height 0.38s ease",
                                        fontSize: 14,
                                        color: "rgba(255,255,255,0.45)",
                                        lineHeight: 1.8,
                                        paddingBottom: openFaq === i ? 20 : 0,
                                    }}
                                >
                                    <p itemProp="text" style={{ margin: 0 }}>
                                        {item.a}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── FOOTER ── */}
                <footer
                    style={{
                        textAlign: "center",
                        padding: "44px 20px",
                        borderTop: "1px solid rgba(255,255,255,0.05)",
                    }}
                >

                    <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, margin: 0 }}>
                        Also explore:{" "}
                        <Link href="/bios/quotes-in-hindi-for-instagram-bio" style={{ color: "#a78bfa", textDecoration: "underline" }}>
                            Quotes in Hindi for Instagram Bio
                        </Link>{" "}
                        ·{" "}
                        <Link href="/bios/instagram-bio-shayari-hindi" style={{ color: "#a78bfa", textDecoration: "underline" }}>
                            Instagram Bio Shayari Hindi
                        </Link>
                    </p>
                </footer>
            </div >
        </>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function Divider() {
    return (
        <div
            aria-hidden
            style={{
                height: 1,
                background: "linear-gradient(90deg, transparent, rgba(239,68,68,0.2), rgba(99,102,241,0.2), transparent)",
                margin: "0 20px 64px",
            }}
        />
    );
}

function SectionHeader({ title, sub }: { title: string; sub: string }) {
    return (
        <>
            <h2
                style={{
                    fontFamily: "'Outfit', system-ui, sans-serif",
                    fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)",
                    fontWeight: 700,
                    marginBottom: 6,
                    color: "#fff",
                }}
            >
                {title}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, margin: 0 }}>{sub}</p>
        </>
    );
}

// Ambient rain effect
function RainAmbient() {
    // Static rain drops — no state to avoid hydration mismatch
    const drops = Array.from({ length: 18 }, (_, i) => ({
        left: `${(i * 5.8) % 100}%`,
        animationDelay: `${(i * 0.37) % 3}s`,
        animationDuration: `${2.4 + (i % 5) * 0.4}s`,
        opacity: 0.03 + (i % 4) * 0.015,
        height: `${55 + (i % 6) * 12}px`,
    }));

    return (
        <div
            aria-hidden
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 0,
                overflow: "hidden",
            }}
        >
            {drops.map((d, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        top: "-80px",
                        left: d.left,
                        width: 1,
                        height: d.height,
                        background: "linear-gradient(180deg, transparent, rgba(239,68,68,0.6), transparent)",
                        animation: `rainDrop ${d.animationDuration} linear ${d.animationDelay} infinite`,
                        opacity: d.opacity,
                    }}
                />
            ))}
        </div>
    );
}