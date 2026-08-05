"use client";

import { useState, useRef, useEffect } from "react";
import Head from "next/head";
import {
    instagramBioShayari,
    shayariCategories,
    pageSEO,
    faqs,
    ShayariItem,
} from "@/data/instagram-bio-shayari-hindi"; // adjust path as needed

// ─── Utility ────────────────────────────────────────────────────────────────
const cx = (...classes: (string | boolean | undefined)[]) =>
    classes.filter(Boolean).join(" ");

// ─── Copy hook ───────────────────────────────────────────────────────────────
function useCopy() {
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const copy = async (text: string, id: number) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2000);
        } catch {
            /* fallback */
        }
    };
    return { copiedId, copy };
}

// ─── Floating orbs background ────────────────────────────────────────────────
function BackgroundOrbs() {
    return (
        <div
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    top: "-20%",
                    left: "-10%",
                    width: "600px",
                    height: "600px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    animation: "orbFloat1 20s ease-in-out infinite",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    top: "40%",
                    right: "-15%",
                    width: "500px",
                    height: "500px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(255,79,216,0.12) 0%, transparent 70%)",
                    filter: "blur(50px)",
                    animation: "orbFloat2 25s ease-in-out infinite",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: "-10%",
                    left: "30%",
                    width: "400px",
                    height: "400px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    animation: "orbFloat3 30s ease-in-out infinite",
                }}
            />
            <style>{`
        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, 60px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.95); }
        }
        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-50px, -40px) scale(1.05); }
          66% { transform: translate(30px, 20px) scale(0.9); }
        }
        @keyframes orbFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, -30px) scale(1.15); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(139,92,246,0.3); }
          50% { box-shadow: 0 0 40px rgba(255,79,216,0.5), 0 0 80px rgba(139,92,246,0.2); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes checkPop {
          0% { transform: scale(0); }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}</style>
        </div>
    );
}

// ─── Shayari Card ────────────────────────────────────────────────────────────
function ShayariCard({
    item,
    index,
    copiedId,
    onCopy,
}: {
    item: ShayariItem;
    index: number;
    copiedId: number | null;
    onCopy: (text: string, id: number) => void;
}) {
    const isCopied = copiedId === item.id;

    return (
        <div
            style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "20px",
                padding: "24px",
                marginBottom: "16px",
                display: "inline-block",
                width: "100%",
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden",
                animation: `cardIn 0.5s ease forwards`,
                animationDelay: `${Math.min(index * 0.06, 0.5)}s`,
                opacity: 0,
                transition: "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
                cursor: "default",
            }}
            onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(139,92,246,0.4)";
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = "0 20px 60px rgba(139,92,246,0.15)";
            }}
            onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,255,255,0.07)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
            }}
        >
            {/* Top glow line */}
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    top: 0,
                    left: "20%",
                    right: "20%",
                    height: "1px",
                    background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
                    borderRadius: "50%",
                }}
            />

            {/* Emoji + Category */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "14px",
                }}
            >
                <span style={{ fontSize: "18px" }}>{item.emoji}</span>
                <span
                    style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "rgba(139,92,246,0.9)",
                        background: "rgba(139,92,246,0.1)",
                        padding: "3px 10px",
                        borderRadius: "20px",
                        border: "1px solid rgba(139,92,246,0.2)",
                    }}
                >
                    {item.category}
                </span>
            </div>

            {/* Shayari text */}
            <p
                lang="hi"
                style={{
                    fontFamily: "'Noto Sans Devanagari', 'Hind', sans-serif",
                    fontSize: "15px",
                    lineHeight: "1.85",
                    color: "rgba(255,255,255,0.92)",
                    whiteSpace: "pre-line",
                    margin: "0 0 18px 0",
                    fontWeight: 400,
                    letterSpacing: "0.01em",
                }}
            >
                {item.text}
            </p>

            {/* Copy button */}
            <button
                onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy shayari: ${item.text.slice(0, 30)}`}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "9px 18px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.03em",
                    transition: "all 0.25s ease",
                    background: isCopied
                        ? "linear-gradient(135deg, #10b981, #059669)"
                        : "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(255,79,216,0.15))",
                    color: isCopied ? "#ffffff" : "rgba(255,255,255,0.85)",
                    boxShadow: isCopied
                        ? "0 4px 15px rgba(16,185,129,0.3)"
                        : "0 4px 15px rgba(139,92,246,0.1)",
                    outline: "none",
                }}
                onMouseEnter={(e) => {
                    if (!isCopied) {
                        const el = e.currentTarget;
                        el.style.background =
                            "linear-gradient(135deg, rgba(139,92,246,0.5), rgba(255,79,216,0.4))";
                        el.style.boxShadow = "0 6px 20px rgba(139,92,246,0.3)";
                        el.style.color = "#fff";
                    }
                }}
                onMouseLeave={(e) => {
                    if (!isCopied) {
                        const el = e.currentTarget;
                        el.style.background =
                            "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(255,79,216,0.15))";
                        el.style.boxShadow = "0 4px 15px rgba(139,92,246,0.1)";
                        el.style.color = "rgba(255,255,255,0.85)";
                    }
                }}
            >
                {isCopied ? (
                    <>
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            style={{ animation: "checkPop 0.3s ease" }}
                        >
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Copied!
                    </>
                ) : (
                    <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        Copy करें
                    </>
                )}
            </button>
        </div>
    );
}

// ─── FAQ Item ────────────────────────────────────────────────────────────────
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
    const [open, setOpen] = useState(false);
    return (
        <div
            style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${open ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "16px",
                overflow: "hidden",
                marginBottom: "12px",
                transition: "border-color 0.3s ease",
                animation: `fadeInUp 0.5s ease both`,
                animationDelay: `${index * 0.1}s`,
            }}
        >
            <button
                onClick={() => setOpen(!open)}
                style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "16px",
                }}
            >
                <span
                    style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.9)",
                        lineHeight: 1.5,
                    }}
                >
                    {q}
                </span>
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(139,92,246,0.9)"
                    strokeWidth="2.5"
                    style={{
                        flexShrink: 0,
                        transition: "transform 0.3s ease",
                        transform: open ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
                style={{ padding: "0 24px 20px", display: open ? "block" : "none" }}
            >
                <p itemProp="text" style={{ margin: 0, fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.65)" }}>
                    {a}
                </p>
            </div>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function InstagramBioShayariPage() {
    const { copiedId, copy } = useCopy();
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [visibleCount, setVisibleCount] = useState(20);
    const filterRef = useRef<HTMLDivElement>(null);

    const filtered = instagramBioShayari.filter((item) => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchSearch =
            searchQuery.trim() === "" ||
            item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    const visible = filtered.slice(0, visibleCount);

    useEffect(() => {
        setVisibleCount(20);
    }, [activeCategory, searchQuery]);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pageSEO.title,
        description: pageSEO.description,
        inLanguage: "hi-IN",
        url: pageSEO.url,
        mainEntity: {
            "@type": "ItemList",
            name: "Instagram Bio Shayari Hindi Collection",
            numberOfItems: instagramBioShayari.length,
            itemListElement: instagramBioShayari.slice(0, 10).map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: s.text.slice(0, 60),
            })),
        },
    };

    return (
        <>
            <Head>
                <title>{pageSEO.title}</title>
                <meta name="description" content={pageSEO.description} />
                <meta
                    name="keywords"
                    content="hindi shayari instagram bio, instagram bio shayari hindi, shayari for instagram bio, hindi instagram bio shayari, best shayari for instagram bio"
                />
                <link rel="canonical" href={pageSEO.url} />
                <meta name="url" content={pageSEO.url} />
                <meta property="og:title" content={pageSEO.title} />
                <meta property="og:description" content={pageSEO.description} />
                <meta property="og:url" content={pageSEO.url} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageSEO.title} />
                <meta name="twitter:description" content={pageSEO.description} />
                <meta name="robots" content="index, follow" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600&family=Hind:wght@400;500;600&display=swap"
                    rel="stylesheet"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>

            <div style={{ position: "relative", minHeight: "100vh", background: "#0a0a0a" }}>
                <BackgroundOrbs />

                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* ── HERO ── */}
                    <section
                        style={{
                            padding: "80px 20px 60px",
                            textAlign: "center",
                            maxWidth: "860px",
                            margin: "0 auto",
                            animation: "fadeInUp 0.7s ease both",
                        }}
                    >
                        {/* Badge */}
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "8px 20px",
                                borderRadius: "50px",
                                background: "rgba(139,92,246,0.12)",
                                border: "1px solid rgba(139,92,246,0.25)",
                                fontSize: "13px",
                                fontWeight: 600,
                                color: "rgba(255,79,216,0.9)",
                                letterSpacing: "0.05em",
                                marginBottom: "28px",
                                animation: "pulse-glow 3s ease-in-out infinite",
                            }}
                        >
                            <span>✨</span>
                            <span>500+ Best शायरी — Free Copy</span>
                        </div>

                        {/* H1 */}
                        <h1
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(32px, 7vw, 64px)",
                                fontWeight: 800,
                                lineHeight: 1.1,
                                margin: "0 0 20px",
                                letterSpacing: "-0.02em",
                            }}
                        >
                            <span
                                style={{
                                    background: "linear-gradient(135deg, #ff4fd8 0%, #8b5cf6 50%, #06b6d4 100%)",
                                    WebkitBackgroundClip: "text",
                                    backgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    color: "transparent",
                                }}
                            >
                                Instagram Bio
                            </span>
                            <br />
                            <span style={{ color: "#ffffff" }}>Shayari Hindi</span>
                        </h1>

                        {/* Subtitle – naturally embeds keywords */}
                        <p
                            style={{
                                fontSize: "clamp(15px, 2.5vw, 18px)",
                                lineHeight: 1.7,
                                color: "rgba(255,255,255,0.6)",
                                margin: "0 0 12px",
                                maxWidth: "620px",
                                marginLeft: "auto",
                                marginRight: "auto",
                            }}
                        >
                            Instagram bio के लिए सबसे बेहतरीन Hindi shayari collection — Attitude, Love, Sad,
                            Motivational और एक line की shayari। अपने shayari page के लिए best bio एक click में
                            copy करें।
                        </p>
                        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", margin: "0 0 40px" }}>
                            {instagramBioShayari.length}+ शायरी • रोज़ नई update • बिल्कुल Free
                        </p>

                        {/* Stats row */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                gap: "16px",
                                marginBottom: "0",
                            }}
                        >
                            {[
                                { val: "500+", label: "शायरी" },
                                { val: "9", label: "Categories" },
                                { val: "1 Click", label: "Copy करें" },
                                { val: "Free", label: "100%" },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    style={{
                                        background: "rgba(255,255,255,0.04)",
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        borderRadius: "14px",
                                        padding: "14px 24px",
                                        minWidth: "90px",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: "22px",
                                            fontWeight: 700,
                                            background: "linear-gradient(135deg, #ff4fd8, #8b5cf6)",
                                            WebkitBackgroundClip: "text",
                                            backgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }}
                                    >
                                        {s.val}
                                    </div>
                                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>
                                        {s.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── INTRO CONTENT BLOCK (SEO) ── */}
                    <section
                        style={{
                            maxWidth: "800px",
                            margin: "0 auto 60px",
                            padding: "0 20px",
                            animation: "fadeInUp 0.8s ease both",
                            animationDelay: "0.1s",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "20px",
                                padding: "32px",
                            }}
                        >
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: "22px",
                                    fontWeight: 700,
                                    color: "#fff",
                                    margin: "0 0 14px",
                                }}
                            >
                                Instagram Bio के लिए Hindi Shayari क्यों?
                            </h2>
                            <p
                                style={{
                                    fontSize: "15px",
                                    lineHeight: 1.75,
                                    color: "rgba(255,255,255,0.6)",
                                    margin: "0 0 12px",
                                }}
                            >
                                आपका Instagram bio आपकी पहली छाप है। एक अच्छी <strong style={{ color: "rgba(255,255,255,0.85)" }}>hindi shayari for instagram bio</strong> आपके
                                profile को memorable बनाती है और followers बढ़ाने में मदद करती है। चाहे आपका
                                attitude bio हो, love shayari हो, या motivational lines — सही words सब कुछ बदल
                                देते हैं।
                            </p>
                            <p
                                style={{
                                    fontSize: "15px",
                                    lineHeight: 1.75,
                                    color: "rgba(255,255,255,0.6)",
                                    margin: 0,
                                }}
                            >
                                अगर आप एक <strong style={{ color: "rgba(255,255,255,0.85)" }}>instagram bio for shayari page in hindi</strong> बना रहे हैं, तो ऐसी
                                shayari चुनें जो आपकी poetry niche को represent करे। नीचे दी गई collection में
                                हर mood और style के लिए <strong style={{ color: "rgba(255,255,255,0.85)" }}>best shayari for instagram bio in hindi</strong> मौजूद है।
                            </p>
                        </div>
                    </section>

                    {/* ── SEARCH ── */}
                    {/* <div
                        style={{
                            maxWidth: "520px",
                            margin: "0 auto 32px",
                            padding: "0 20px",
                            animation: "fadeInUp 0.7s ease both",
                            animationDelay: "0.15s",
                        }}
                    >
                        <div style={{ position: "relative" }}>
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="rgba(139,92,246,0.7)"
                                strokeWidth="2"
                                style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }}
                            >
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="search"
                                placeholder="Shayari खोजें..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search shayari"
                                style={{
                                    width: "100%",
                                    padding: "14px 20px 14px 46px",
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    borderRadius: "14px",
                                    color: "#fff",
                                    fontSize: "15px",
                                    outline: "none",
                                    boxSizing: "border-box",
                                    transition: "border-color 0.3s",
                                    fontFamily: "inherit",
                                }}
                                onFocus={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                            />
                        </div>
                    </div> */}

                    {/* ── CATEGORY FILTER ── */}
                    <div
                        ref={filterRef}
                        style={{
                            maxWidth: "1200px",
                            margin: "0 auto 44px",
                            padding: "0 20px",
                            overflowX: "auto",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "nowrap",
                                justifyContent: "flex-start",
                            }}
                        >
                            {shayariCategories.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveCategory(cat.id)}
                                        aria-pressed={isActive}
                                        style={{
                                            flexShrink: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px",
                                            padding: "10px 18px",
                                            borderRadius: "50px",
                                            border: `1px solid ${isActive ? "transparent" : "rgba(255,255,255,0.1)"}`,
                                            background: isActive
                                                ? "linear-gradient(135deg, #ff4fd8, #8b5cf6)"
                                                : "rgba(255,255,255,0.04)",
                                            color: isActive ? "#fff" : "rgba(255,255,255,0.6)",
                                            fontSize: "13px",
                                            fontWeight: 600,
                                            cursor: "pointer",
                                            transition: "all 0.25s ease",
                                            boxShadow: isActive ? "0 4px 20px rgba(139,92,246,0.4)" : "none",
                                            outline: "none",
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.borderColor = "rgba(139,92,246,0.4)";
                                                e.currentTarget.style.color = "#fff";
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                                e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                                            }
                                        }}
                                    >
                                        <span>{cat.emoji}</span>
                                        <span>{cat.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── MASONRY GRID ── */}
                    <main
                        id="shayari-collection"
                        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px 60px" }}
                    >
                        <div
                            style={{
                                columnCount: 1,
                                columnGap: "16px",
                            }}
                            className="masonry-3"
                        >
                            {visible.length > 0 ? (
                                visible.map((item, i) => (
                                    <ShayariCard
                                        key={item.id}
                                        item={item}
                                        index={i}
                                        copiedId={copiedId}
                                        onCopy={copy}
                                    />
                                ))
                            ) : (
                                <div style={{ textAlign: "center", padding: "60px 20px", color: "rgba(255,255,255,0.4)" }}>
                                    <p style={{ fontSize: "40px", margin: "0 0 12px" }}>🔍</p>
                                    <p style={{ fontSize: "16px" }}>कोई शायरी नहीं मिली। दूसरे keywords try करें।</p>
                                </div>
                            )}
                        </div>

                        {/* Load More */}
                        {visibleCount < filtered.length && (
                            <div style={{ textAlign: "center", marginTop: "40px" }}>
                                <button
                                    onClick={() => setVisibleCount((n) => n + 20)}
                                    style={{
                                        padding: "14px 40px",
                                        borderRadius: "50px",
                                        background: "linear-gradient(135deg, rgba(255,79,216,0.2), rgba(139,92,246,0.2))",
                                        border: "1px solid rgba(139,92,246,0.35)",
                                        color: "#fff",
                                        fontSize: "15px",
                                        fontWeight: 600,
                                        cursor: "pointer",
                                        transition: "all 0.3s ease",
                                        outline: "none",
                                        letterSpacing: "0.03em",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background =
                                            "linear-gradient(135deg, #ff4fd8, #8b5cf6)";
                                        e.currentTarget.style.boxShadow = "0 8px 30px rgba(139,92,246,0.4)";
                                        e.currentTarget.style.borderColor = "transparent";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background =
                                            "linear-gradient(135deg, rgba(255,79,216,0.2), rgba(139,92,246,0.2))";
                                        e.currentTarget.style.boxShadow = "none";
                                        e.currentTarget.style.borderColor = "rgba(139,92,246,0.35)";
                                    }}
                                >
                                    और शायरी देखें ({filtered.length - visibleCount} बाकी)
                                </button>
                            </div>
                        )}
                    </main>

                    {/* ── HOW TO USE (SEO section) ── */}
                    <section
                        style={{
                            maxWidth: "800px",
                            margin: "0 auto 60px",
                            padding: "0 20px",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: "clamp(22px, 4vw, 32px)",
                                fontWeight: 700,
                                color: "#fff",
                                textAlign: "center",
                                margin: "0 0 32px",
                            }}
                        >
                            Instagram Bio में Shayari कैसे लगाएं?
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                            {[
                                {
                                    step: "01",
                                    title: "शायरी चुनें",
                                    desc: "अपने mood के हिसाब से category filter करें — Attitude, Love, Sad, Motivational आदि।",
                                },
                                {
                                    step: "02",
                                    title: "Copy करें",
                                    desc: "पसंदीदा shayari पर 'Copy करें' button दबाएं। Text clipboard में आ जाएगा।",
                                },
                                {
                                    step: "03",
                                    title: "Instagram खोलें",
                                    desc: "Instagram app → अपना Profile → 'Edit Profile' tap करें।",
                                },
                                {
                                    step: "04",
                                    title: "Bio में Paste करें",
                                    desc: "Bio field में tap करें और copied shayari paste करें। Save करें और enjoy करें! 🎉",
                                },
                            ].map((s) => (
                                <div
                                    key={s.step}
                                    style={{
                                        display: "flex",
                                        gap: "20px",
                                        alignItems: "flex-start",
                                        background: "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: "16px",
                                        padding: "20px 24px",
                                    }}
                                >
                                    <div
                                        style={{
                                            flexShrink: 0,
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "12px",
                                            background: "linear-gradient(135deg, #ff4fd8, #8b5cf6)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: "13px",
                                            fontWeight: 800,
                                            color: "#fff",
                                        }}
                                    >
                                        {s.step}
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                fontSize: "15px",
                                                fontWeight: 700,
                                                color: "#fff",
                                                marginBottom: "4px",
                                            }}
                                        >
                                            {s.title}
                                        </div>
                                        <div
                                            style={{
                                                fontSize: "14px",
                                                color: "rgba(255,255,255,0.55)",
                                                lineHeight: 1.6,
                                            }}
                                        >
                                            {s.desc}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── TIPS SECTION (SEO) ── */}
                    <section
                        style={{
                            maxWidth: "800px",
                            margin: "0 auto 60px",
                            padding: "0 20px",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(139,92,246,0.07)",
                                border: "1px solid rgba(139,92,246,0.2)",
                                borderRadius: "20px",
                                padding: "32px",
                            }}
                        >
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    color: "#fff",
                                    margin: "0 0 16px",
                                }}
                            >
                                💡 Instagram Shayari Page के लिए Best Bio Tips
                            </h2>
                            <ul style={{ margin: 0, padding: "0 0 0 4px", listStyle: "none" }}>
                                {[
                                    "Bio में अपनी shayari niche clearly mention करें (e.g., 'Sad Shayari | Hindi Poetry')",
                                    "एक catchy one-liner Hindi shayari for instagram bio ज़रूर add करें",
                                    "Emojis का सही use करें — ये bio को visually attractive बनाते हैं",
                                    "Contact या collab के लिए email या link add करें",
                                    "Bio को 150 characters में रखें — Instagram की limit है",
                                    "Best shayari for instagram bio in hindi वो है जो आपकी personality reflect करे",
                                ].map((tip, i) => (
                                    <li
                                        key={i}
                                        style={{
                                            display: "flex",
                                            gap: "10px",
                                            alignItems: "flex-start",
                                            marginBottom: "10px",
                                            fontSize: "14px",
                                            color: "rgba(255,255,255,0.65)",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: "#ff4fd8",
                                                fontWeight: 700,
                                                flexShrink: 0,
                                                marginTop: "1px",
                                            }}
                                        >
                                            →
                                        </span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* ── FAQ ── */}
                    <section
                        style={{
                            maxWidth: "800px",
                            margin: "0 auto 80px",
                            padding: "0 20px",
                        }}
                        itemScope
                        itemType="https://schema.org/FAQPage"
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: "clamp(22px, 4vw, 32px)",
                                fontWeight: 700,
                                color: "#fff",
                                textAlign: "center",
                                margin: "0 0 32px",
                            }}
                        >
                            अक्सर पूछे जाने वाले सवाल
                        </h2>
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                itemScope
                                itemProp="mainEntity"
                                itemType="https://schema.org/Question"
                            >
                                <meta itemProp="name" content={faq.q} />
                                <div
                                    itemScope
                                    itemProp="acceptedAnswer"
                                    itemType="https://schema.org/Answer"
                                >
                                    <meta itemProp="text" content={faq.a} />
                                </div>
                                <FaqItem q={faq.q} a={faq.a} index={i} />
                            </div>
                        ))}
                    </section>

                    {/* ── FOOTER SEO BLOCK ── */}
                    <footer
                        style={{
                            borderTop: "1px solid rgba(255,255,255,0.06)",
                            padding: "40px 20px",
                            textAlign: "center",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "14px",
                                color: "rgba(255,255,255,0.3)",
                                lineHeight: 1.7,
                                maxWidth: "600px",
                                margin: "0 auto 8px",
                            }}
                        >
                            हमारी <strong style={{ color: "rgba(255,255,255,0.5)" }}>Instagram bio shayari hindi</strong> collection रोज़ update होती है। Best hindi shayari for
                            instagram bio, shayari bio for instagram in hindi, और one hindi line shayari for
                            instagram bio — सब कुछ यहाँ मिलेगा, बिल्कुल free।
                        </p>
                    </footer>
                </div>
            </div>
        </>
    );
}