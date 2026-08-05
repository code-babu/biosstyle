"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    girlsAttitudeBioCategories,
    attitudeBioTips,
    girlsFaqs,
    relatedPages,
} from "@/data/attitudeBioData";

// ─── Shared mini components ──────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button
            onClick={copy}
            aria-label="Copy bio"
            style={{
                background: copied
                    ? "linear-gradient(135deg,#06b6d4,#8b5cf6)"
                    : "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "0.55rem",
                color: copied ? "#fff" : "#9090b0",
                cursor: "pointer",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "4px 13px",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                flexShrink: 0,
            }}
        >
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}

function BioCard({ bio }: { bio: string }) {
    return (
        <div
            style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "0.9rem",
                padding: "0.9rem 1.1rem",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "0.75rem",
                transition: "border-color 0.2s, background 0.2s",
                marginBottom: "0.6rem",
                lineHeight: 1.55,
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(6,182,212,0.3)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(6,182,212,0.05)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.025)";
            }}
        >
            <span style={{ color: "#e8e8f0", fontSize: "0.92rem", flex: 1 }}>{bio}</span>
            <CopyButton text={bio} />
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function GirlsAttitudeBioPage() {
    const [activeTab, setActiveTab] = useState(girlsAttitudeBioCategories[0].id);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const activeCategory =
        girlsAttitudeBioCategories.find((c) => c.id === activeTab) ??
        girlsAttitudeBioCategories[0];

    const totalBios = girlsAttitudeBioCategories.reduce(
        (acc, c) => acc + c.bios.length,
        0
    );

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Attitude Bio for Instagram for Girl – 96+ Queen, Swag & Savage Bios (2026)",
        description:
            "Best attitude bio for Instagram for girl. 96+ swag, queen, savage & independent Instagram bio for girls with attitude. One-click copy.",
        url: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: girlsFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    };

    return (
        <>
            <Head>
                <title>
                    Attitude Bio for Instagram for Girl – 96+ Bios (2026) | Swag & Queen Energy
                </title>
                <meta
                    name="description"
                    content="Best attitude bio for Instagram for girl. Swag, queen, savage & independent Instagram bio for girls with attitude. 96+ bios — one-click copy, no login needed."
                />
                <meta
                    name="keywords"
                    content="swag attitude bio for instagram for girl, bio for instagram for girls attitude, instagram bio for girls attitude, attitude bio for instagram for girl, attitude bio for girls instagram"
                />
                <link
                    rel="canonical"
                    href="https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude"
                />
                <meta property="og:url" content="https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude" />
                <meta
                    property="og:title"
                    content="Attitude Bio for Instagram for Girl – 96+ Swag & Queen Bios (2026)"
                />
                <meta
                    property="og:description"
                    content="96+ attitude bios for girls — queen energy, swag, savage, independent, classy & dark aesthetic. Copy in one click."
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Attitude Bio for Instagram for Girl – 96+ Swag & Queen Bios (2026)" />
                <meta
                    name="twitter:description"
                    content="96+ attitude bios for girls — queen energy, swag, savage, independent, classy & dark aesthetic. Copy in one click."
                />
                <meta name="robots" content="index, follow" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <main
                style={{
                    minHeight: "100vh",
                    background: "#0a0a0a",
                    color: "#fff",
                    fontFamily: "'Manrope', system-ui, sans-serif",
                    overflowX: "hidden",
                }}
            >
                {/* ambient glow — warm cyan/purple for girls page */}
                <div
                    aria-hidden
                    style={{
                        position: "fixed",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: 0,
                        background:
                            "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(6,182,212,0.10) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 90% 10%, rgba(255,79,216,0.10) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 50% 98%, rgba(139,92,246,0.09) 0%, transparent 60%)",
                    }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>


                    {/* ══ HERO ══ */}
                    <section
                        style={{
                            textAlign: "center",
                            padding: "3.5rem 1.25rem 3rem",
                            maxWidth: "820px",
                            margin: "0 auto",
                        }}
                    >
                        {/* badge */}
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.45rem",
                                background: "rgba(6,182,212,0.10)",
                                border: "1px solid rgba(6,182,212,0.25)",
                                borderRadius: "999px",
                                padding: "5px 18px",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                color: "#67e8f9",
                                letterSpacing: "0.07em",
                                marginBottom: "1.5rem",
                                textTransform: "uppercase",
                            }}
                        >
                            <span>👸</span> {totalBios}+ Bios · Girls Edition · Updated 2026
                        </div>

                        <h1
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(2rem, 5.5vw, 3.6rem)",
                                fontWeight: 900,
                                lineHeight: 1.1,
                                letterSpacing: "-0.025em",
                                margin: "0 0 1.1rem",
                            }}
                        >
                            <span
                                style={{
                                    background:
                                        "linear-gradient(135deg,#06b6d4 0%,#8b5cf6 50%,#ff4fd8 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Attitude Bio for Instagram
                            </span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>for Girls (2026)</span>
                        </h1>

                        <p
                            style={{
                                color: "#8888a8",
                                fontSize: "clamp(0.92rem, 2.3vw, 1.07rem)",
                                lineHeight: 1.72,
                                maxWidth: "590px",
                                margin: "0 auto 2rem",
                            }}
                        >
                            The ultimate{" "}
                            <strong style={{ color: "#67e8f9" }}>
                                swag attitude bio for Instagram for girl
                            </strong>{" "}
                            collection — queen energy, savage, independent, classy, dark
                            aesthetic, and more. Every{" "}
                            <strong style={{ color: "#67e8f9" }}>
                                bio for Instagram for girls attitude
                            </strong>{" "}
                            is copy-ready. No fluff. Just power.
                        </p>

                        {/* stats */}
                        <div
                            style={{
                                display: "flex",
                                gap: "2rem",
                                justifyContent: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            {[
                                { n: `${totalBios}+`, l: "Attitude Bios" },
                                { n: "8", l: "Categories" },
                                { n: "1-Click", l: "Copy" },
                            ].map(({ n, l }) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div
                                        style={{
                                            fontFamily: "'Outfit', system-ui, sans-serif",
                                            fontSize: "1.55rem",
                                            fontWeight: 900,
                                            background:
                                                "linear-gradient(135deg,#06b6d4,#8b5cf6,#ff4fd8)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                        }}
                                    >
                                        {n}
                                    </div>
                                    <div
                                        style={{
                                            color: "#60608a",
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                            letterSpacing: "0.04em",
                                        }}
                                    >
                                        {l}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO INTRO ══ */}
                    <section
                        style={{
                            maxWidth: "820px",
                            margin: "0 auto 3.5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(255,255,255,0.025)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.25rem",
                                padding: "1.85rem 2rem",
                            }}
                        >
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1.25rem",
                                    fontWeight: 800,
                                    margin: "0 0 0.8rem",
                                    color: "#e0e0f8",
                                }}
                            >
                                Why Your Instagram Bio Should Carry Attitude
                            </h2>
                            <p
                                style={{
                                    color: "#80809a",
                                    lineHeight: 1.78,
                                    fontSize: "0.93rem",
                                    margin: "0 0 0.8rem",
                                }}
                            >
                                The right{" "}
                                <strong style={{ color: "#67e8f9" }}>
                                    attitude bio for Instagram for girl
                                </strong>{" "}
                                does two things at once: it attracts the right people and
                                filters the wrong ones. A girl's Instagram bio with attitude
                                isn't about being aggressive — it's about being undeniable.
                                Whether you channel queen energy, savage wit, or quiet
                                independence, your{" "}
                                <strong style={{ color: "#67e8f9" }}>
                                    Instagram bio for girls attitude
                                </strong>{" "}
                                sets the tone for everything on your profile.
                            </p>
                            <p
                                style={{
                                    color: "#80809a",
                                    lineHeight: 1.78,
                                    fontSize: "0.93rem",
                                    margin: 0,
                                }}
                            >
                                Our collection covers every flavor of attitude — from the bold{" "}
                                <strong style={{ color: "#67e8f9" }}>
                                    swag attitude bio for Instagram for girl
                                </strong>{" "}
                                to soft-but-deadly classy bios and dark aesthetic energy. {totalBios}+
                                hand-crafted bios, all one click away.
                            </p>
                        </div>
                    </section>

                    {/* ══ BIO LIBRARY ══ */}
                    <section
                        id="bio-library"
                        style={{
                            maxWidth: "960px",
                            margin: "0 auto 4.5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                            <span
                                style={{
                                    display: "inline-block",
                                    background: "rgba(6,182,212,0.10)",
                                    border: "1px solid rgba(6,182,212,0.25)",
                                    borderRadius: "999px",
                                    padding: "4px 16px",
                                    fontSize: "0.73rem",
                                    fontWeight: 700,
                                    color: "#67e8f9",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    marginBottom: "0.65rem",
                                }}
                            >
                                Bio Library
                            </span>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
                                    fontWeight: 800,
                                    margin: "0 0 0.5rem",
                                    letterSpacing: "-0.015em",
                                }}
                            >
                                {totalBios}+ Instagram Bio for Girls with Attitude
                            </h2>
                            <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>
                                8 categories · Click any bio to copy instantly
                            </p>
                        </div>

                        {/* tabs */}
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: "0.45rem",
                                overflowX: "auto",
                                paddingBottom: "0.5rem",
                                marginBottom: "1.5rem",
                            }}
                        >
                            {girlsAttitudeBioCategories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id)}
                                    style={{
                                        background:
                                            activeTab === cat.id
                                                ? "linear-gradient(135deg,#06b6d4,#8b5cf6)"
                                                : "rgba(255,255,255,0.05)",
                                        border:
                                            activeTab === cat.id
                                                ? "1px solid transparent"
                                                : "1px solid rgba(255,255,255,0.09)",
                                        borderRadius: "999px",
                                        color: activeTab === cat.id ? "#fff" : "#80809a",
                                        cursor: "pointer",
                                        fontSize: "0.8rem",
                                        fontWeight: 600,
                                        padding: "0.48rem 1.1rem",
                                        whiteSpace: "nowrap",
                                        transition: "all 0.18s",
                                    }}
                                >
                                    {cat.emoji} {cat.title}
                                </button>
                            ))}
                        </div>

                        {/* active category */}
                        <div
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.35rem",
                                padding: "1.65rem",
                            }}
                        >
                            <div style={{ marginBottom: "1.1rem" }}>
                                <h3
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.15rem",
                                        fontWeight: 700,
                                        margin: "0 0 0.25rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    {activeCategory.emoji} {activeCategory.title}
                                </h3>
                                <p style={{ color: "#505070", fontSize: "0.8rem", margin: 0 }}>
                                    {activeCategory.description} · {activeCategory.bios.length}{" "}
                                    bios
                                </p>
                            </div>
                            {activeCategory.bios.map((bio) => (
                                <BioCard key={bio} bio={bio} />
                            ))}
                        </div>

                        {/* all categories grid */}
                        <div style={{ marginTop: "2.5rem" }}>
                            <h3
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1.15rem",
                                    fontWeight: 700,
                                    marginBottom: "1rem",
                                    color: "#d8d8f0",
                                }}
                            >
                                Browse All Attitude Bio Categories for Girls
                            </h3>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                                    gap: "0.75rem",
                                }}
                            >
                                {girlsAttitudeBioCategories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => {
                                            setActiveTab(cat.id);
                                            document
                                                .getElementById("bio-library")
                                                ?.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        style={{
                                            background: "rgba(255,255,255,0.025)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            borderRadius: "0.9rem",
                                            cursor: "pointer",
                                            padding: "1rem 1.1rem",
                                            textAlign: "left",
                                            transition: "border-color 0.2s, background 0.2s",
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLButtonElement).style.borderColor =
                                                "rgba(6,182,212,0.3)";
                                            (e.currentTarget as HTMLButtonElement).style.background =
                                                "rgba(6,182,212,0.06)";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLButtonElement).style.borderColor =
                                                "rgba(255,255,255,0.07)";
                                            (e.currentTarget as HTMLButtonElement).style.background =
                                                "rgba(255,255,255,0.025)";
                                        }}
                                    >
                                        <div style={{ fontSize: "1.3rem", marginBottom: "0.3rem" }}>
                                            {cat.emoji}
                                        </div>
                                        <div
                                            style={{
                                                color: "#d0d0f0",
                                                fontSize: "0.84rem",
                                                fontWeight: 700,
                                                marginBottom: "0.15rem",
                                            }}
                                        >
                                            {cat.title}
                                        </div>
                                        <div style={{ color: "#505070", fontSize: "0.73rem" }}>
                                            {cat.bios.length} bios →
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ══ TIPS ══ */}
                    <section
                        style={{
                            maxWidth: "960px",
                            margin: "0 auto 4.5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                                fontWeight: 800,
                                margin: "0 0 1.5rem",
                                textAlign: "center",
                                letterSpacing: "-0.01em",
                            }}
                        >
                            How to Write the Perfect Attitude Bio for Instagram for Girl
                        </h2>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                                gap: "0.85rem",
                            }}
                        >
                            {attitudeBioTips.map((tip) => (
                                <div
                                    key={tip.title}
                                    style={{
                                        background: "rgba(255,255,255,0.025)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: "1rem",
                                        padding: "1.3rem 1.4rem",
                                    }}
                                >
                                    <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                                        {tip.icon}
                                    </div>
                                    <h3
                                        style={{
                                            color: "#e0e0f8",
                                            fontSize: "0.95rem",
                                            fontWeight: 700,
                                            margin: "0 0 0.4rem",
                                        }}
                                    >
                                        {tip.title}
                                    </h3>
                                    <p
                                        style={{
                                            color: "#70708a",
                                            fontSize: "0.84rem",
                                            lineHeight: 1.65,
                                            margin: 0,
                                        }}
                                    >
                                        {tip.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO CONTENT BLOCK ══ */}
                    <section
                        style={{
                            maxWidth: "820px",
                            margin: "0 auto 4.5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(255,255,255,0.025)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.35rem",
                                padding: "2rem 2.2rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "1.5rem",
                            }}
                        >
                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.3rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.65rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Swag Attitude Bio for Instagram for Girl — What It Really Means
                                </h2>
                                <p
                                    style={{
                                        color: "#80809a",
                                        lineHeight: 1.78,
                                        margin: 0,
                                        fontSize: "0.91rem",
                                    }}
                                >
                                    A{" "}
                                    <strong style={{ color: "#67e8f9" }}>
                                        swag attitude bio for Instagram for girl
                                    </strong>{" "}
                                    isn't about being rude — it's about being unashamed.
                                    Swag is confidence made visible. It's &ldquo;Drip check:
                                    immaculate 💧👑&rdquo; and &ldquo;Her vibe? Non-reproducible 🔐&rdquo;
                                    — lines that make someone stop and think: who is she? That
                                    reaction is the entire point. A great swag bio makes people
                                    curious, and curiosity drives follows.
                                </p>
                            </div>
                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.3rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.65rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Attitude Bio Categories for Girls — Which One Fits You?
                                </h2>
                                <ul
                                    style={{
                                        color: "#80809a",
                                        lineHeight: 1.85,
                                        margin: 0,
                                        paddingLeft: "1.15rem",
                                        fontSize: "0.91rem",
                                    }}
                                >
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Queen Energy</strong>{" "}
                                        — for girls who lead naturally and don't ask for
                                        permission.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Swag Attitude</strong>{" "}
                                        — stylish confidence, effortless, fashion-forward vibes.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Savage</strong> —
                                        unfiltered, sharp, honest. For girls who don't soften their
                                        truth.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Independent</strong> —
                                        self-sufficient energy for girls who built their own path.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Classy</strong> —
                                        timeless elegance that hits harder than aggression.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#67e8f9" }}>Dark Aesthetic</strong>{" "}
                                        — poetic power for girls whose strength lives in depth.
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.3rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.65rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Instagram Bio for Girls Attitude — Dos and Don'ts
                                </h2>
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "1fr 1fr",
                                        gap: "1rem",
                                    }}
                                >
                                    <div>
                                        <div
                                            style={{
                                                color: "#67e8f9",
                                                fontWeight: 700,
                                                fontSize: "0.85rem",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            ✅ Do
                                        </div>
                                        <ul
                                            style={{
                                                color: "#70708a",
                                                fontSize: "0.84rem",
                                                lineHeight: 1.8,
                                                margin: 0,
                                                paddingLeft: "1rem",
                                            }}
                                        >
                                            <li>Be specific about your energy</li>
                                            <li>Use line breaks for clarity</li>
                                            <li>Lead with your strongest line</li>
                                            <li>Match the bio to your content</li>
                                            <li>Keep it under 150 characters</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                color: "#ff4fd8",
                                                fontWeight: 700,
                                                fontSize: "0.85rem",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            ❌ Don't
                                        </div>
                                        <ul
                                            style={{
                                                color: "#70708a",
                                                fontSize: "0.84rem",
                                                lineHeight: 1.8,
                                                margin: 0,
                                                paddingLeft: "1rem",
                                            }}
                                        >
                                            <li>Copy word-for-word without personalizing</li>
                                            <li>Use more than 3 emojis per line</li>
                                            <li>Start with your name</li>
                                            <li>Use hashtags in your bio</li>
                                            <li>Make it sound forced or try-hard</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ══ FAQ ══ */}
                    <section
                        style={{
                            maxWidth: "780px",
                            margin: "0 auto 4.5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                                fontWeight: 800,
                                margin: "0 0 1.5rem",
                                textAlign: "center",
                                letterSpacing: "-0.01em",
                            }}
                        >
                            FAQs — Attitude Bio for Instagram Girls
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                            {girlsFaqs.map((faq, i) => (
                                <div
                                    key={i}
                                    style={{
                                        background: "rgba(255,255,255,0.025)",
                                        border: `1px solid ${openFaq === i
                                            ? "rgba(6,182,212,0.28)"
                                            : "rgba(255,255,255,0.07)"
                                            }`,
                                        borderRadius: "0.95rem",
                                        overflow: "hidden",
                                        transition: "border-color 0.2s",
                                    }}
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        style={{
                                            background: "transparent",
                                            border: "none",
                                            color: "#d8d8f0",
                                            cursor: "pointer",
                                            display: "flex",
                                            fontSize: "0.9rem",
                                            fontWeight: 700,
                                            justifyContent: "space-between",
                                            padding: "1.05rem 1.3rem",
                                            textAlign: "left",
                                            width: "100%",
                                            alignItems: "center",
                                            gap: "0.75rem",
                                        }}
                                    >
                                        <span>{faq.q}</span>
                                        <span
                                            style={{
                                                color: "#06b6d4",
                                                fontSize: "1.1rem",
                                                flexShrink: 0,
                                                transform: openFaq === i ? "rotate(45deg)" : "none",
                                                transition: "transform 0.2s",
                                            }}
                                        >
                                            +
                                        </span>
                                    </button>
                                    {openFaq === i && (
                                        <div
                                            style={{
                                                borderTop: "1px solid rgba(255,255,255,0.06)",
                                                color: "#70708a",
                                                fontSize: "0.86rem",
                                                lineHeight: 1.78,
                                                padding: "0.95rem 1.3rem 1.1rem",
                                            }}
                                        >
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ INTERNAL LINKS ══ */}
                    <section
                        style={{
                            maxWidth: "820px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "1.2rem",
                                fontWeight: 800,
                                margin: "0 0 1rem",
                                color: "#d0d0f0",
                            }}
                        >
                            Explore More Instagram Bio Collections
                        </h2>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                                gap: "0.75rem",
                            }}
                        >
                            {relatedPages
                                .filter((p) => p.href !== "/bios/instagram-bio-for-girls-attitude")
                                .map((page) => (
                                    <Link
                                        key={page.href}
                                        href={page.href}
                                        style={{
                                            background: "rgba(255,255,255,0.025)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            borderRadius: "1rem",
                                            display: "block",
                                            padding: "1.1rem 1.2rem",
                                            textDecoration: "none",
                                            transition: "border-color 0.2s, background 0.2s",
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                                "rgba(6,182,212,0.35)";
                                            (e.currentTarget as HTMLAnchorElement).style.background =
                                                "rgba(6,182,212,0.07)";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                                "rgba(255,255,255,0.07)";
                                            (e.currentTarget as HTMLAnchorElement).style.background =
                                                "rgba(255,255,255,0.025)";
                                        }}
                                    >
                                        <div style={{ fontSize: "1.4rem", marginBottom: "0.3rem" }}>
                                            {page.emoji}
                                        </div>
                                        <div
                                            style={{
                                                color: "#d0d0f0",
                                                fontSize: "0.88rem",
                                                fontWeight: 700,
                                                marginBottom: "0.2rem",
                                            }}
                                        >
                                            {page.title}
                                        </div>
                                        <div
                                            style={{
                                                color: "#70708a",
                                                fontSize: "0.77rem",
                                                marginBottom: "0.35rem",
                                            }}
                                        >
                                            {page.description}
                                        </div>
                                        <div
                                            style={{
                                                color: "#67e8f9",
                                                fontSize: "0.72rem",
                                                fontWeight: 600,
                                            }}
                                        >
                                            →
                                        </div>
                                    </Link>
                                ))}
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}