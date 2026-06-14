"use client";

import { useState, useRef } from "react";
import Head from "next/head";
import { bioCategories, bioFonts, bioSymbols, faqs } from "@/data/instagram-stylish-bio-data";

// ─── tiny helpers ────────────────────────────────────────────────────────────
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
                borderRadius: "0.6rem",
                color: copied ? "#fff" : "#a0a0b0",
                cursor: "pointer",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "4px 12px",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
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
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1rem",
                padding: "1rem 1.1rem",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "0.75rem",
                transition: "border-color 0.2s,background 0.2s",
                marginBottom: "0.65rem",
                lineHeight: 1.55,
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(139,92,246,0.35)";
                (e.currentTarget as HTMLDivElement).style.background =
                    "rgba(139,92,246,0.06)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLDivElement).style.background =
                    "rgba(255,255,255,0.03)";
            }}
        >
            <span style={{ color: "#e8e8f0", fontSize: "0.93rem", flex: 1 }}>
                {bio}
            </span>
            <CopyButton text={bio} />
        </div>
    );
}

// ─── main page ───────────────────────────────────────────────────────────────
export default function InstagramStylishBioPage() {
    const [activeTab, setActiveTab] = useState(bioCategories[0].id);
    const [fontInput, setFontInput] = useState("Your Name");
    const [convertedFonts, setConvertedFonts] = useState<Record<string, string>>(
        {}
    );
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const generatorRef = useRef<HTMLDivElement>(null);

    const activeCategory =
        bioCategories.find((c) => c.id === activeTab) ?? bioCategories[0];

    const handleFontConvert = () => {
        const result: Record<string, string> = {};
        bioFonts.forEach((f) => {
            result[f.name] = f.convert(fontInput);
        });
        setConvertedFonts(result);
    };

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Instagram Stylish Bio – 500+ Cool Bios for Boys & Girls (2026)",
        description:
            "Copy 500+ Instagram stylish bio ideas for boys and girls. Attitude, aesthetic, funny, motivational & luxury bios with fancy font generator.",
        url: "https://www.biosstyle.com/bios/instagram-stylish-bio",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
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
                    Instagram Stylish Bio – 500+ Cool Bios for Boys & Girls (2026)
                </title>
                <meta
                    name="description"
                    content="Find the best Instagram stylish bio for boys and girls. 500+ unique, cool, attitude & aesthetic Instagram bio ideas with fancy font generator. Copy in one click!"
                />
                <meta
                    name="keywords"
                    content="instagram stylish bio, instagram bio for boys stylish, instagram bio stylish, stylish bio for instagram, cool instagram bio"
                />
                <link rel="canonical" href="https://www.biosstyle.com/bios/instagram-stylish-bio" />
                <meta property="og:title" content="Instagram Stylish Bio – 500+ Cool Ideas (2026)" />
                <meta property="og:description" content="500+ stylish Instagram bio ideas for boys and girls. Copy attitude, aesthetic, funny & luxury bios instantly." />
                <meta property="og:type" content="website" />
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
                {/* ── ambient background ── */}
                <div
                    aria-hidden
                    style={{
                        position: "fixed",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: 0,
                        background:
                            "radial-gradient(ellipse 70% 50% at 15% 10%, rgba(255,79,216,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 85% 5%, rgba(6,182,212,0.09) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 95%, rgba(139,92,246,0.10) 0%, transparent 60%)",
                    }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* ══ HERO ══ */}
                    <section
                        style={{
                            textAlign: "center",
                            padding: "5rem 1.25rem 3.5rem",
                            maxWidth: "860px",
                            margin: "0 auto",
                        }}
                    >
                        {/* pill badge */}
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                background: "rgba(139,92,246,0.12)",
                                border: "1px solid rgba(139,92,246,0.28)",
                                borderRadius: "999px",
                                padding: "5px 18px",
                                fontSize: "0.78rem",
                                fontWeight: 600,
                                color: "#c4b5fd",
                                letterSpacing: "0.06em",
                                marginBottom: "1.6rem",
                                textTransform: "uppercase",
                            }}
                        >
                            <span>✦</span> 500+ Bios · Updated 2026 · One-Click Copy
                        </div>

                        <h1
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(2.2rem, 6vw, 4rem)",
                                fontWeight: 800,
                                lineHeight: 1.12,
                                letterSpacing: "-0.02em",
                                margin: "0 0 1.2rem",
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
                                Instagram Stylish Bio
                            </span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>For Boys & Girls 2026</span>
                        </h1>

                        <p
                            style={{
                                color: "#9090a8",
                                fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)",
                                lineHeight: 1.7,
                                maxWidth: "600px",
                                margin: "0 auto 2rem",
                            }}
                        >
                            The ultimate collection of{" "}
                            <strong style={{ color: "#c4b5fd" }}>stylish Instagram bios</strong>{" "}
                            — attitude bios for boys, aesthetic bios for girls, funny, luxury
                            &amp; motivational. Copy any bio in one click and make your profile
                            unforgettable.
                        </p>

                        {/* CTA */}
                        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                            <button
                                onClick={() =>
                                    generatorRef.current?.scrollIntoView({ behavior: "smooth" })
                                }
                                style={{
                                    background:
                                        "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                    border: "none",
                                    borderRadius: "0.9rem",
                                    color: "#fff",
                                    cursor: "pointer",
                                    fontSize: "0.95rem",
                                    fontWeight: 700,
                                    padding: "0.85rem 2.2rem",
                                    letterSpacing: "0.02em",
                                }}
                            >
                                🎨 Try Font Generator
                            </button>
                            <button
                                onClick={() => {
                                    document
                                        .getElementById("bio-library")
                                        ?.scrollIntoView({ behavior: "smooth" });
                                }}
                                style={{
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                    borderRadius: "0.9rem",
                                    color: "#e0e0f0",
                                    cursor: "pointer",
                                    fontSize: "0.95rem",
                                    fontWeight: 600,
                                    padding: "0.85rem 2.2rem",
                                }}
                            >
                                Browse Bios ↓
                            </button>
                        </div>

                        {/* stats row */}
                        <div
                            style={{
                                display: "flex",
                                gap: "2rem",
                                justifyContent: "center",
                                marginTop: "3rem",
                                flexWrap: "wrap",
                            }}
                        >
                            {[
                                { n: "500+", l: "Stylish Bios" },
                                { n: "8", l: "Categories" },
                                { n: "4", l: "Fancy Fonts" },
                                { n: "1-Click", l: "Copy" },
                            ].map(({ n, l }) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div
                                        style={{
                                            fontFamily: "'Outfit', system-ui, sans-serif",
                                            fontSize: "1.6rem",
                                            fontWeight: 800,
                                            background:
                                                "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                        }}
                                    >
                                        {n}
                                    </div>
                                    <div style={{ color: "#70708a", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.04em" }}>
                                        {l}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ INTRO TEXT (SEO) ══ */}
                    <section
                        style={{
                            maxWidth: "780px",
                            margin: "0 auto 4rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(255,255,255,0.025)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.25rem",
                                padding: "2rem 2.25rem",
                            }}
                        >
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1.35rem",
                                    fontWeight: 700,
                                    margin: "0 0 0.9rem",
                                    color: "#e8e8f8",
                                }}
                            >
                                What Makes a Stylish Instagram Bio?
                            </h2>
                            <p style={{ color: "#8888a0", lineHeight: 1.75, margin: "0 0 0.85rem", fontSize: "0.95rem" }}>
                                Your <strong style={{ color: "#c4b5fd" }}>Instagram stylish bio</strong> is your digital
                                first impression — it's the 150-character window that decides whether someone hits Follow
                                or scrolls past. A great stylish bio for Instagram combines personality, clarity, and
                                visual appeal through smart use of emojis, line breaks, and unique text styles.
                            </p>
                            <p style={{ color: "#8888a0", lineHeight: 1.75, margin: 0, fontSize: "0.95rem" }}>
                                Whether you want a bold <strong style={{ color: "#c4b5fd" }}>Instagram bio for boys with
                                    attitude</strong>, a soft aesthetic vibe for girls, a motivational punch, or a witty
                                one-liner — this page has every stylish Instagram bio style you need. Browse 500+ hand-crafted
                                bios, convert your name into fancy fonts, and grab decorative symbols — all for free.
                            </p>
                        </div>
                    </section>

                    {/* ══ FONT GENERATOR ══ */}
                    <section
                        id="font-generator"
                        ref={generatorRef}
                        style={{
                            maxWidth: "860px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                            <span
                                style={{
                                    display: "inline-block",
                                    background: "rgba(6,182,212,0.12)",
                                    border: "1px solid rgba(6,182,212,0.25)",
                                    borderRadius: "999px",
                                    padding: "4px 16px",
                                    fontSize: "0.74rem",
                                    fontWeight: 700,
                                    color: "#67e8f9",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    marginBottom: "0.75rem",
                                }}
                            >
                                Free Tool
                            </span>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                                    fontWeight: 800,
                                    margin: "0 0 0.6rem",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                Stylish Font Generator for Instagram Bio
                            </h2>
                            <p style={{ color: "#70708a", fontSize: "0.93rem", margin: 0 }}>
                                Type your name or text — get it converted into Instagram-ready fancy fonts instantly
                            </p>
                        </div>

                        <div
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                borderRadius: "1.4rem",
                                padding: "2rem",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    gap: "0.75rem",
                                    marginBottom: "1.75rem",
                                    flexWrap: "wrap",
                                }}
                            >
                                <input
                                    type="text"
                                    value={fontInput}
                                    onChange={(e) => setFontInput(e.target.value)}
                                    placeholder="Type your name or text..."
                                    maxLength={40}
                                    style={{
                                        flex: 1,
                                        minWidth: "200px",
                                        background: "rgba(255,255,255,0.05)",
                                        border: "1px solid rgba(255,255,255,0.12)",
                                        borderRadius: "0.85rem",
                                        color: "#fff",
                                        fontSize: "1rem",
                                        outline: "none",
                                        padding: "0.8rem 1.1rem",
                                    }}
                                />
                                <button
                                    onClick={handleFontConvert}
                                    style={{
                                        background:
                                            "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                        border: "none",
                                        borderRadius: "0.85rem",
                                        color: "#fff",
                                        cursor: "pointer",
                                        fontSize: "0.95rem",
                                        fontWeight: 700,
                                        padding: "0.8rem 1.8rem",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    Convert ✨
                                </button>
                            </div>

                            {/* font results */}
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                                    gap: "0.85rem",
                                }}
                            >
                                {bioFonts.map((f) => (
                                    <div
                                        key={f.name}
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                            borderRadius: "1rem",
                                            padding: "1rem 1.2rem",
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            <span
                                                style={{
                                                    color: "#7070a0",
                                                    fontSize: "0.74rem",
                                                    fontWeight: 700,
                                                    letterSpacing: "0.06em",
                                                    textTransform: "uppercase",
                                                }}
                                            >
                                                {f.name}
                                            </span>
                                            <CopyButton
                                                text={
                                                    convertedFonts[f.name] ??
                                                    f.convert(fontInput)
                                                }
                                            />
                                        </div>
                                        <div style={{ fontSize: "1.15rem", color: "#e0e0f8", wordBreak: "break-all" }}>
                                            {convertedFonts[f.name] ?? f.convert(fontInput)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Symbols */}
                        <div
                            style={{
                                marginTop: "1.5rem",
                                background: "rgba(255,255,255,0.025)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.2rem",
                                padding: "1.5rem 1.75rem",
                            }}
                        >
                            <h3
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1rem",
                                    fontWeight: 700,
                                    margin: "0 0 1rem",
                                    color: "#c4b5fd",
                                }}
                            >
                                ✦ Symbols & Decorations for Your Instagram Stylish Bio
                            </h3>
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.55rem",
                                }}
                            >
                                {bioSymbols.map((sym) => (
                                    <div
                                        key={sym}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: "1rem",
                                            background: "rgba(255,255,255,0.03)",
                                            border: "1px solid rgba(255,255,255,0.06)",
                                            borderRadius: "0.75rem",
                                            padding: "0.65rem 1rem",
                                        }}
                                    >
                                        <span style={{ color: "#d8d8f0", fontSize: "0.95rem", fontFamily: "sans-serif" }}>
                                            {sym}
                                        </span>
                                        <CopyButton text={sym} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ══ BIO LIBRARY ══ */}
                    <section
                        id="bio-library"
                        style={{
                            maxWidth: "980px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                            <span
                                style={{
                                    display: "inline-block",
                                    background: "rgba(255,79,216,0.10)",
                                    border: "1px solid rgba(255,79,216,0.25)",
                                    borderRadius: "999px",
                                    padding: "4px 16px",
                                    fontSize: "0.74rem",
                                    fontWeight: 700,
                                    color: "#f9a8d4",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    marginBottom: "0.75rem",
                                }}
                            >
                                Bio Library
                            </span>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                                    fontWeight: 800,
                                    margin: "0 0 0.6rem",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                500+ Stylish Instagram Bios — All Categories
                            </h2>
                            <p style={{ color: "#70708a", fontSize: "0.93rem", margin: 0 }}>
                                Browse by category · Click any bio to copy it instantly
                            </p>
                        </div>

                        {/* category tabs */}
                        <div
                            style={{
                                display: "flex",
                                gap: "0.5rem",
                                overflowX: "auto",
                                paddingBottom: "0.5rem",
                                marginBottom: "1.75rem",
                                scrollbarWidth: "none",
                            }}
                        >
                            {bioCategories.map((cat) => (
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
                                        color: activeTab === cat.id ? "#fff" : "#8888a0",
                                        cursor: "pointer",
                                        fontSize: "0.82rem",
                                        fontWeight: 600,
                                        padding: "0.5rem 1.15rem",
                                        whiteSpace: "nowrap",
                                        transition: "all 0.18s",
                                    }}
                                >
                                    {cat.emoji} {cat.title}
                                </button>
                            ))}
                        </div>

                        {/* active category bios */}
                        <div
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.4rem",
                                padding: "1.75rem",
                            }}
                        >
                            <div style={{ marginBottom: "1.25rem" }}>
                                <h3
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.2rem",
                                        fontWeight: 700,
                                        margin: "0 0 0.3rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    {activeCategory.emoji} {activeCategory.title}
                                </h3>
                                <p style={{ color: "#60608a", fontSize: "0.82rem", margin: 0 }}>
                                    {activeCategory.description} — {activeCategory.bios.length} bios
                                </p>
                            </div>

                            <div>
                                {activeCategory.bios.map((bio) => (
                                    <BioCard key={bio} bio={bio} />
                                ))}
                            </div>
                        </div>

                        {/* all categories grid (SEO) */}
                        <div style={{ marginTop: "3rem" }}>
                            <h3
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1.35rem",
                                    fontWeight: 700,
                                    marginBottom: "1.25rem",
                                    color: "#e0e0f8",
                                }}
                            >
                                All Categories at a Glance
                            </h3>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                                    gap: "0.85rem",
                                }}
                            >
                                {bioCategories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => {
                                            setActiveTab(cat.id);
                                            document
                                                .getElementById("bio-library")
                                                ?.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        style={{
                                            background: "rgba(255,255,255,0.03)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                            borderRadius: "1rem",
                                            cursor: "pointer",
                                            padding: "1.1rem 1.25rem",
                                            textAlign: "left",
                                            transition: "border-color 0.2s, background 0.2s",
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(139,92,246,0.35)";
                                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.07)";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)";
                                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.03)";
                                        }}
                                    >
                                        <div style={{ fontSize: "1.4rem", marginBottom: "0.35rem" }}>
                                            {cat.emoji}
                                        </div>
                                        <div
                                            style={{
                                                color: "#d8d8f0",
                                                fontSize: "0.88rem",
                                                fontWeight: 700,
                                                marginBottom: "0.2rem",
                                            }}
                                        >
                                            {cat.title}
                                        </div>
                                        <div style={{ color: "#60608a", fontSize: "0.76rem" }}>
                                            {cat.bios.length} bios →
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ══ HOW TO USE ══ */}
                    <section
                        style={{
                            maxWidth: "860px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
                                fontWeight: 800,
                                margin: "0 0 1.75rem",
                                letterSpacing: "-0.01em",
                                textAlign: "center",
                            }}
                        >
                            How to Add a Stylish Bio on Instagram
                        </h2>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                                gap: "1rem",
                            }}
                        >
                            {[
                                {
                                    step: "01",
                                    title: "Pick Your Bio",
                                    desc: "Browse our 500+ stylish Instagram bio collection. Choose one that matches your personality — attitude, aesthetic, funny, or luxury.",
                                },
                                {
                                    step: "02",
                                    title: "Copy in One Click",
                                    desc: "Hit the Copy button next to any bio. It's instantly saved to your clipboard — no login or account required.",
                                },
                                {
                                    step: "03",
                                    title: "Style Your Name",
                                    desc: "Use our fancy font generator to convert your name into bold, italic, cursive, or gothic Instagram fonts for extra flair.",
                                },
                                {
                                    step: "04",
                                    title: "Paste & Publish",
                                    desc: "Open Instagram → Edit Profile → Bio. Paste your stylish bio and tap Done. Your new impressive profile is live instantly.",
                                },
                            ].map(({ step, title, desc }) => (
                                <div
                                    key={step}
                                    style={{
                                        background: "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: "1.1rem",
                                        padding: "1.4rem",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontFamily: "'Outfit', system-ui, sans-serif",
                                            fontSize: "2rem",
                                            fontWeight: 900,
                                            background:
                                                "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                            lineHeight: 1,
                                            marginBottom: "0.65rem",
                                        }}
                                    >
                                        {step}
                                    </div>
                                    <h3
                                        style={{
                                            color: "#e0e0f8",
                                            fontSize: "1rem",
                                            fontWeight: 700,
                                            margin: "0 0 0.45rem",
                                        }}
                                    >
                                        {title}
                                    </h3>
                                    <p style={{ color: "#70708a", fontSize: "0.85rem", lineHeight: 1.65, margin: 0 }}>
                                        {desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO CONTENT ══ */}
                    <section
                        style={{
                            maxWidth: "860px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <div
                            style={{
                                background: "rgba(255,255,255,0.025)",
                                border: "1px solid rgba(255,255,255,0.07)",
                                borderRadius: "1.4rem",
                                padding: "2.25rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "1.4rem",
                            }}
                        >
                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.4rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.7rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Best Stylish Instagram Bio for Boys (2026)
                                </h2>
                                <p style={{ color: "#8080a0", lineHeight: 1.75, margin: 0, fontSize: "0.92rem" }}>
                                    Finding the perfect <strong style={{ color: "#c4b5fd" }}>Instagram bio for boys
                                        stylish</strong>  is all about expressing confidence without overthinking it. The best
                                    attitude bios for boys are short, punchy, and drip with personality. Lines like
                                    &ldquo;Born to express, not to impress 🔥&rdquo; or &ldquo;Kings don&apos;t explain
                                    themselves to pawns ♟️&rdquo; hit hard because they&apos;re honest, bold, and instantly
                                    memorable. Our collection covers everything from dark attitude bios to luxury vibes for
                                    the boy who knows his worth.
                                </p>
                            </div>

                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.4rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.7rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Unique Stylish Bio for Instagram Girls
                                </h2>
                                <p style={{ color: "#8080a0", lineHeight: 1.75, margin: 0, fontSize: "0.92rem" }}>
                                    A great <strong style={{ color: "#c4b5fd" }}>stylish bio for Instagram girls</strong>{" "}
                                    balances softness with strength. Whether you&apos;re in your aesthetic era with
                                    &ldquo;soft chaos. bright mind. gentle riot. 🌿&rdquo; or channeling power-girl energy
                                    with &ldquo;She believed she could, so she did ✨&rdquo; — the best girl bios feel
                                    personal, not generic. Mix emojis, line breaks, and a touch of your actual personality
                                    for a bio that feels truly yours.
                                </p>
                            </div>

                            <div>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', system-ui, sans-serif",
                                        fontSize: "1.4rem",
                                        fontWeight: 800,
                                        margin: "0 0 0.7rem",
                                        color: "#e0e0f8",
                                    }}
                                >
                                    Tips to Make Your Instagram Bio More Stylish
                                </h2>
                                <ul
                                    style={{
                                        color: "#8080a0",
                                        lineHeight: 1.85,
                                        margin: 0,
                                        paddingLeft: "1.2rem",
                                        fontSize: "0.92rem",
                                    }}
                                >
                                    <li>Use <strong style={{ color: "#c4b5fd" }}>line breaks</strong> — a bio with breathing room looks 10× better than a wall of text.</li>
                                    <li>Start with a <strong style={{ color: "#c4b5fd" }}>hook</strong> — your most powerful line, emoji, or symbol goes first.</li>
                                    <li>Use <strong style={{ color: "#c4b5fd" }}>fancy fonts</strong> for your name using our generator above — it instantly elevates your profile.</li>
                                    <li>Add <strong style={{ color: "#c4b5fd" }}>1–3 emojis</strong> max per bio — more than that looks cluttered.</li>
                                    <li>End with a <strong style={{ color: "#c4b5fd" }}>call to action</strong> — a link, a DM invite, or your content niche.</li>
                                    <li>Keep it under <strong style={{ color: "#c4b5fd" }}>150 characters</strong> — every character counts on Instagram.</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* ══ FAQ ══ */}
                    <section
                        style={{
                            maxWidth: "780px",
                            margin: "0 auto 5rem",
                            padding: "0 1.25rem",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "'Outfit', system-ui, sans-serif",
                                fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
                                fontWeight: 800,
                                margin: "0 0 1.75rem",
                                textAlign: "center",
                                letterSpacing: "-0.01em",
                            }}
                        >
                            Frequently Asked Questions
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                            {faqs.map((faq, i) => (
                                <div
                                    key={i}
                                    style={{
                                        background: "rgba(255,255,255,0.03)",
                                        border: `1px solid ${openFaq === i ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.07)"}`,
                                        borderRadius: "1rem",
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
                                            fontSize: "0.93rem",
                                            fontWeight: 700,
                                            justifyContent: "space-between",
                                            padding: "1.1rem 1.4rem",
                                            textAlign: "left",
                                            width: "100%",
                                            alignItems: "center",
                                            gap: "1rem",
                                        }}
                                    >
                                        <span>{faq.q}</span>
                                        <span
                                            style={{
                                                color: "#8b5cf6",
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
                                                fontSize: "0.88rem",
                                                lineHeight: 1.75,
                                                padding: "1rem 1.4rem 1.2rem",
                                            }}
                                        >
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ FOOTER CTA ══ */}
                    <section
                        style={{
                            textAlign: "center",
                            padding: "3rem 1.25rem 5rem",
                            maxWidth: "600px",
                            margin: "0 auto",
                        }}
                    >
                        <div
                            style={{
                                background:
                                    "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(139,92,246,0.14) 0%, transparent 70%)",
                                borderRadius: "1.5rem",
                                padding: "2.5rem 2rem",
                            }}
                        >
                            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>✦</div>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', system-ui, sans-serif",
                                    fontSize: "1.6rem",
                                    fontWeight: 800,
                                    margin: "0 0 0.75rem",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                Found Your Perfect{" "}
                                <span
                                    style={{
                                        background: "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                    }}
                                >
                                    Stylish Bio?
                                </span>
                            </h2>
                            <p style={{ color: "#70708a", fontSize: "0.9rem", lineHeight: 1.7, margin: "0 0 1.5rem" }}>
                                Bookmark this page — we update our stylish Instagram bio collection every month with
                                fresh, trending bios for all moods and personalities.
                            </p>
                            <button
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                style={{
                                    background: "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)",
                                    border: "none",
                                    borderRadius: "0.9rem",
                                    color: "#fff",
                                    cursor: "pointer",
                                    fontSize: "0.93rem",
                                    fontWeight: 700,
                                    padding: "0.85rem 2rem",
                                    letterSpacing: "0.02em",
                                }}
                            >
                                ↑ Back to Top
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}