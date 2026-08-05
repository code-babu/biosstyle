"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    boysAttitudeBioCategories,
    attitudeBioTips,
    boysFaqs,
    relatedPages,
} from "@/data/attitudeBioData";

// ─── Shared mini components ──────────────────────────────────────────────────
function CopyButton({ text, small }: { text: string; small?: boolean }) {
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
                fontSize: small ? "0.68rem" : "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: small ? "3px 10px" : "4px 13px",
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
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,79,216,0.3)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,79,216,0.05)";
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

// ─── Page ────────────────────────────────────────────────────────────────────
export default function BoysAttitudeBioPage() {
    const [activeTab, setActiveTab] = useState(boysAttitudeBioCategories[0].id);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const activeCategory =
        boysAttitudeBioCategories.find((c) => c.id === activeTab) ??
        boysAttitudeBioCategories[0];

    const totalBios = boysAttitudeBioCategories.reduce(
        (acc, c) => acc + c.bios.length,
        0
    );

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)",
        description:
            "Best attitude bio for Instagram for boy. 96+ savage, king, swag & motivational Instagram bio for boys with attitude. Copy in one click.",
        url: "https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: boysFaqs.map((f) => ({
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
                    Attitude Bio for Instagram for Boy – 96+ Best Bios (2026) | Copy Now
                </title>
                <meta
                    name="description"
                    content="Find the best attitude bio for Instagram for boy. 96+ savage, king, swag & motivational Instagram bio for boys with attitude. One-click copy — no login needed."
                />
                <meta
                    name="keywords"
                    content="attitude bio for instagram, instagram bio for boys attitude, bio for instagram for boy attitude, swag attitude bio for instagram for boy, attitude bio for boys instagram"
                />
                <link
                    rel="canonical"
                    href="https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude"
                />
                <meta property="og:url" content="https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude" />
                <meta property="og:title" content="Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)" />
                <meta
                    property="og:description"
                    content="96+ savage, king, swag & motivational attitude bios for boys on Instagram. Copy in one click."
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Attitude Bio for Instagram for Boy – 96+ Best Bios (2026)" />
                <meta
                    name="twitter:description"
                    content="96+ savage, king, swag & motivational attitude bios for boys on Instagram. Copy in one click."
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
                {/* ambient glow */}
                <div
                    aria-hidden
                    style={{
                        position: "fixed",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: 0,
                        background:
                            "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(255,79,216,0.11) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 90% 10%, rgba(139,92,246,0.09) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 50% 98%, rgba(6,182,212,0.08) 0%, transparent 60%)",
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
                                background: "rgba(255,79,216,0.10)",
                                border: "1px solid rgba(255,79,216,0.25)",
                                borderRadius: "999px",
                                padding: "5px 18px",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                color: "#f9a8d4",
                                letterSpacing: "0.07em",
                                marginBottom: "1.5rem",
                                textTransform: "uppercase",
                            }}
                        >
                            <span>🔥</span> {totalBios}+ Bios · Boys Edition · Updated 2026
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
                                        "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Attitude Bio for Instagram
                            </span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>for Boys (2026)</span>
                        </h1>

                        <p
                            style={{
                                color: "#8888a8",
                                fontSize: "clamp(0.92rem, 2.3vw, 1.07rem)",
                                lineHeight: 1.72,
                                maxWidth: "580px",
                                margin: "0 auto 2rem",
                            }}
                        >
                            The biggest collection of{" "}
                            <strong style={{ color: "#c4b5fd" }}>
                                Instagram bio for boys attitude
                            </strong>{" "}
                            — savage, king, lone wolf, swag, boss, and dark. Every{" "}
                            <strong style={{ color: "#c4b5fd" }}>
                                bio for Instagram for boy attitude
                            </strong>{" "}
                            is ready to copy. No filler. No fluff. Just results.
                        </p>

                        {/* stats */}
                        <div
                            style={{
                                display: "flex",
                                gap: "2rem",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                marginBottom: "0.5rem",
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
                                                "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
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
                                What Makes a Great Attitude Bio for Instagram?
                            </h2>
                            <p
                                style={{
                                    color: "#80809a",
                                    lineHeight: 1.78,
                                    fontSize: "0.93rem",
                                    margin: "0 0 0.8rem",
                                }}
                            >
                                A powerful{" "}
                                <strong style={{ color: "#c4b5fd" }}>
                                    attitude bio for Instagram
                                </strong>{" "}
                                doesn't try to please everyone — it filters them. The boys who get
                                the most profile visits aren't the ones with the longest bios.
                                They're the ones with the most honest, self-assured lines. An{" "}
                                <strong style={{ color: "#c4b5fd" }}>
                                    Instagram bio for boys with attitude
                                </strong>{" "}
                                should feel like a handshake — firm, confident, and immediately
                                telling you what kind of person you're dealing with.
                            </p>
                            <p
                                style={{
                                    color: "#80809a",
                                    lineHeight: 1.78,
                                    fontSize: "0.93rem",
                                    margin: 0,
                                }}
                            >
                                Whether you want a savage one-liner, a king-energy statement, a
                                lone-wolf ethos, or a swag-dripped caption — our collection of{" "}
                                <strong style={{ color: "#c4b5fd" }}>
                                    bio for Instagram for boy attitude
                                </strong>{" "}
                                has {totalBios}+ options across 8 styles. Every bio is
                                hand-crafted for maximum impact in minimum characters.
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
                        {/* section header */}
                        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                            <span
                                style={{
                                    display: "inline-block",
                                    background: "rgba(139,92,246,0.12)",
                                    border: "1px solid rgba(139,92,246,0.28)",
                                    borderRadius: "999px",
                                    padding: "4px 16px",
                                    fontSize: "0.73rem",
                                    fontWeight: 700,
                                    color: "#c4b5fd",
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
                                {totalBios}+ Instagram Bio for Boys Attitude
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
                            {boysAttitudeBioCategories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id)}
                                    style={{
                                        background:
                                            activeTab === cat.id
                                                ? "linear-gradient(135deg,#ff4fd8,#8b5cf6)"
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
                                Browse All Attitude Bio Categories for Boys
                            </h3>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                                    gap: "0.75rem",
                                }}
                            >
                                {boysAttitudeBioCategories.map((cat) => (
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
                                                "rgba(255,79,216,0.3)";
                                            (e.currentTarget as HTMLButtonElement).style.background =
                                                "rgba(255,79,216,0.06)";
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
                            How to Write the Perfect Attitude Bio for Instagram Boys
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
                                    Attitude Bio for Instagram vs Regular Bio — What's the Difference?
                                </h2>
                                <p
                                    style={{
                                        color: "#80809a",
                                        lineHeight: 1.78,
                                        margin: 0,
                                        fontSize: "0.91rem",
                                    }}
                                >
                                    A regular Instagram bio tells you what someone does — "Student |
                                    Gamer | Delhi 🇮🇳". An{" "}
                                    <strong style={{ color: "#c4b5fd" }}>
                                        attitude bio for Instagram
                                    </strong>{" "}
                                    tells you who someone is. It creates an energy before anyone
                                    reads a single post. The right attitude bio stops the scroll,
                                    builds intrigue, and makes people want to follow — not because
                                    you asked them to, but because they feel like they should.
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
                                    Best Attitude Bio for Instagram for Boy — Categories Explained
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
                                        <strong style={{ color: "#c4b5fd" }}>Savage Attitude</strong>{" "}
                                        — raw, unfiltered confidence. Ideal for boys who don't
                                        explain themselves.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#c4b5fd" }}>King Energy</strong> —
                                        regal self-worth without arrogance. Great for leadership
                                        personas.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#c4b5fd" }}>Lone Wolf</strong> —
                                        quiet power and independence. For introverts with big results.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#c4b5fd" }}>Boss Mode</strong> —
                                        ambition-forward, grind mentality. Ideal for entrepreneurs and
                                        hustlers.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#c4b5fd" }}>Swag Attitude</strong> —
                                        stylish confidence and effortless cool. Best for fashion and
                                        lifestyle profiles.
                                    </li>
                                    <li>
                                        <strong style={{ color: "#c4b5fd" }}>Dark &amp; Mysterious</strong>{" "}
                                        — deep, layered, and intriguing. Perfect for artistic or
                                        edgy personalities.
                                    </li>
                                </ul>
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
                            FAQs — Attitude Bio for Instagram Boys
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                            {boysFaqs.map((faq, i) => (
                                <div
                                    key={i}
                                    style={{
                                        background: "rgba(255,255,255,0.025)",
                                        border: `1px solid ${openFaq === i
                                            ? "rgba(255,79,216,0.28)"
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
                                                color: "#ff4fd8",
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
                                .filter((p) => p.href !== "/bios/instagram-bio-for-boys-attitude")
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
                                                "rgba(139,92,246,0.35)";
                                            (e.currentTarget as HTMLAnchorElement).style.background =
                                                "rgba(139,92,246,0.07)";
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
                                                color: "#c4b5fd",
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