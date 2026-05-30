"use client";

import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import {
    nepaliBios,
    bioCategories,
    pageSEO,
    howToSteps,
    tips,
    faqs,
    NepaliBioItem,
} from "@/data/nepaliBioData"; // adjust import path as needed

// ─── Helpers ─────────────────────────────────────────────────────────────────
function useCopy() {
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const copy = async (text: string, id: number) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2200);
        } catch { }
    };
    return { copiedId, copy };
}

// ─── Global keyframes injected once ──────────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Noto+Sans+Devanagari:wght@400;500;600&family=DM+Sans:wght@400;500;600&display=swap');

  @keyframes fadeUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatA   { 0%,100%{transform:translate(0,0)scale(1)} 40%{transform:translate(50px,70px)scale(1.08)} 70%{transform:translate(-30px,20px)scale(.93)} }
  @keyframes floatB   { 0%,100%{transform:translate(0,0)scale(1)} 35%{transform:translate(-60px,-50px)scale(1.1)} 70%{transform:translate(40px,30px)scale(.88)} }
  @keyframes floatC   { 0%,100%{transform:translate(0,0)scale(1)} 50%{transform:translate(30px,-40px)scale(1.12)} }
  @keyframes cardIn   { from{opacity:0;transform:translateY(22px)scale(.97)} to{opacity:1;transform:translateY(0)scale(1)} }
  @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes glowPulse{ 0%,100%{box-shadow:0 0 24px rgba(255,79,216,.25)} 50%{box-shadow:0 0 48px rgba(255,79,216,.5),0 0 80px rgba(139,92,246,.2)} }
  @keyframes rotateSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
  @keyframes checkPop { 0%{transform:scale(0)}70%{transform:scale(1.25)}100%{transform:scale(1)} }
  @keyframes scanline { 0%{top:-10%} 100%{top:110%} }

  * { box-sizing: border-box; }
  ::selection { background:#ff4fd8; color:#0a0a0a; }
  ::-webkit-scrollbar { width:6px; }
  ::-webkit-scrollbar-track { background:#0a0a0a; }
  ::-webkit-scrollbar-thumb { background:rgba(139,92,246,.4); border-radius:3px; }

  .hide-scroll::-webkit-scrollbar { display:none; }
  .hide-scroll { -ms-overflow-style:none; scrollbar-width:none; }

  .card-hover { transition: border-color .3s, transform .3s, box-shadow .3s; }
  .card-hover:hover {
    border-color: rgba(255,79,216,.4) !important;
    transform: translateY(-4px);
    box-shadow: 0 24px 60px rgba(139,92,246,.18);
  }
  .cat-btn { transition: all .22s ease; }
  .btn-copy { transition: all .25s ease; }
  .btn-copy:hover:not(.copied) {
    background: linear-gradient(135deg,rgba(255,79,216,.55),rgba(139,92,246,.5)) !important;
    box-shadow: 0 6px 22px rgba(139,92,246,.35) !important;
    color: #fff !important;
  }

  @media(min-width:640px)  { .masonry { column-count:2 !important; } }
  @media(min-width:900px)  { .masonry { column-count:3 !important; } }
  @media(min-width:1200px) { .masonry { column-count:4 !important; } }
`;

// ─── Mountain SVG decoration ──────────────────────────────────────────────────
function MountainDeco() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1200 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "100%", display: "block", opacity: 0.07, pointerEvents: "none" }}
        >
            <path d="M0 220L200 80L350 160L500 40L650 130L800 20L950 110L1100 50L1200 90V220H0Z"
                fill="url(#mtnGrad)" />
            <defs>
                <linearGradient id="mtnGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ff4fd8" />
                    <stop offset=".5" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
            </defs>
        </svg>
    );
}

// ─── Background ───────────────────────────────────────────────────────────────
function Background() {
    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
            {/* Orbs */}
            <div style={{
                position: "absolute", top: "-15%", left: "-8%", width: 650, height: 650, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(139,92,246,.14) 0%,transparent 70%)",
                filter: "blur(50px)", animation: "floatA 22s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", top: "45%", right: "-12%", width: 520, height: 520, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(255,79,216,.11) 0%,transparent 70%)",
                filter: "blur(55px)", animation: "floatB 28s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-8%", left: "35%", width: 420, height: 420, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(6,182,212,.09) 0%,transparent 70%)",
                filter: "blur(65px)", animation: "floatC 34s ease-in-out infinite"
            }} />

            {/* Grid lines */}
            <div style={{
                position: "absolute", inset: 0, opacity: .025,
                backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
                backgroundSize: "60px 60px",
            }} />

            {/* Scanline shimmer */}
            <div style={{
                position: "absolute", left: 0, right: 0, height: "4px",
                background: "linear-gradient(90deg,transparent,rgba(255,79,216,.3),transparent)",
                animation: "scanline 8s linear infinite",
            }} />
        </div>
    );
}

// ─── Bio Card ─────────────────────────────────────────────────────────────────
function BioCard({ item, index, copiedId, onCopy }: {
    item: NepaliBioItem; index: number; copiedId: number | null;
    onCopy: (t: string, id: number) => void;
}) {
    const copied = copiedId === item.id;
    return (
        <div
            className="card-hover"
            style={{
                display: "inline-block", width: "100%", marginBottom: 16,
                background: "rgba(255,255,255,0.033)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, padding: 24, position: "relative", overflow: "hidden",
                animation: "cardIn .5s ease both",
                animationDelay: `${Math.min(index * .055, .55)}s`,
                opacity: 0,
            }}
        >
            {/* Top shimmer line */}
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
                background: "linear-gradient(90deg,transparent,rgba(255,79,216,.55),rgba(139,92,246,.55),transparent)",
            }} />

            {/* Emoji + category pill */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 20 }}>{item.emoji}</span>
                <span style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase",
                    color: "rgba(255,79,216,.9)",
                    background: "rgba(255,79,216,.08)", border: "1px solid rgba(255,79,216,.18)",
                    padding: "3px 10px", borderRadius: 20,
                }}>
                    {item.category}
                </span>
            </div>

            {/* Bio text */}
            <p lang="ne" style={{
                fontFamily: "'Noto Sans Devanagari','DM Sans',sans-serif",
                fontSize: 14.5, lineHeight: 1.85, color: "rgba(255,255,255,.9)",
                whiteSpace: "pre-line", margin: "0 0 18px",
                fontWeight: 400, letterSpacing: ".01em",
            }}>
                {item.text}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                {item.tags.slice(0, 3).map(tag => (
                    <span key={tag} style={{
                        fontSize: 10, fontWeight: 600, letterSpacing: ".04em",
                        color: "rgba(6,182,212,.7)",
                        background: "rgba(6,182,212,.07)", border: "1px solid rgba(6,182,212,.15)",
                        padding: "2px 8px", borderRadius: 12,
                    }}>
                        #{tag}
                    </span>
                ))}
            </div>

            {/* Copy button */}
            <button
                className={`btn-copy${copied ? " copied" : ""}`}
                onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy bio: ${item.text.slice(0, 40)}`}
                style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "9px 18px", borderRadius: 12, border: "none", cursor: "pointer",
                    fontSize: 13, fontWeight: 700, letterSpacing: ".03em",
                    background: copied
                        ? "linear-gradient(135deg,#10b981,#059669)"
                        : "linear-gradient(135deg,rgba(255,79,216,.18),rgba(139,92,246,.15))",
                    color: copied ? "#fff" : "rgba(255,255,255,.82)",
                    boxShadow: copied ? "0 4px 16px rgba(16,185,129,.3)" : "0 4px 16px rgba(139,92,246,.08)",
                    outline: "none",
                }}
            >
                {copied ? (
                    <>
                        <svg width={14} height={14} viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth={3}
                            style={{ animation: "checkPop .3s ease" }}>
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Copied!
                    </>
                ) : (
                    <>
                        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <rect x={9} y={9} width={13} height={13} rx={2} />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        Copy Bio
                    </>
                )}
            </button>
        </div>
    );
}

// ─── Accordion FAQ ────────────────────────────────────────────────────────────
function FaqItem({ q, a, idx }: { q: string; a: string; idx: number }) {
    const [open, setOpen] = useState(false);
    return (
        <div
            style={{
                background: "rgba(255,255,255,.03)",
                border: `1px solid ${open ? "rgba(255,79,216,.35)" : "rgba(255,255,255,.07)"}`,
                borderRadius: 16, overflow: "hidden", marginBottom: 12,
                animation: "fadeUp .5s ease both", animationDelay: `${idx * .09}s`,
                transition: "border-color .3s",
            }}
            itemScope itemProp="mainEntity" itemType="https://schema.org/Question"
        >
            <meta itemProp="name" content={q} />
            <button
                onClick={() => setOpen(!open)}
                style={{
                    width: "100%", background: "none", border: "none", padding: "18px 22px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer", textAlign: "left", gap: 14,
                    fontFamily: "'DM Sans',sans-serif",
                }}
                aria-expanded={open}
            >
                <span style={{ fontSize: 14.5, fontWeight: 600, color: "rgba(255,255,255,.9)", lineHeight: 1.5 }}>
                    {q}
                </span>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none"
                    stroke="rgba(255,79,216,.85)" strokeWidth={2.5}
                    style={{ flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            {open && (
                <div
                    itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer"
                    style={{ padding: "0 22px 18px" }}
                >
                    <p itemProp="text" style={{ margin: 0, fontSize: 14, lineHeight: 1.72, color: "rgba(255,255,255,.58)" }}>
                        {a}
                    </p>
                </div>
            )}
        </div>
    );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────
function Stat({ val, label }: { val: string; label: string }) {
    return (
        <div style={{
            background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)",
            borderRadius: 14, padding: "14px 22px", textAlign: "center", minWidth: 88,
        }}>
            <div style={{
                fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800,
                background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
                WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>{val}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.38)", marginTop: 3, fontWeight: 500 }}>{label}</div>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function NepaliBioForInstagramPage() {
    const { copiedId, copy } = useCopy();
    const [activeCategory, setActiveCategory] = useState("all");
    const [search, setSearch] = useState("");
    const [visible, setVisible] = useState(24);

    const filtered = nepaliBios.filter(b => {
        const catOk = activeCategory === "all" || b.category === activeCategory;
        const q = search.trim().toLowerCase();
        const searchOk = !q || b.text.toLowerCase().includes(q) || b.tags.some(t => t.includes(q)) || b.category.includes(q);
        return catOk && searchOk;
    });

    useEffect(() => { setVisible(24); }, [activeCategory, search]);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pageSEO.title,
        description: pageSEO.description,
        url: pageSEO.canonical,
        inLanguage: ["ne", "en"],
        keywords: pageSEO.keywords,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        mainEntity: {
            "@type": "ItemList",
            name: "Nepali Bio for Instagram Collection",
            numberOfItems: nepaliBios.length,
            itemListElement: nepaliBios.slice(0, 10).map((b, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: b.text.slice(0, 60).replace(/\n/g, " "),
            })),
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
            "@type": "Question", name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    return (
        <>
            <Head>
                <title>{pageSEO.title}</title>
                <meta name="description" content={pageSEO.description} />
                <meta name="keywords" content={pageSEO.keywords} />
                <link rel="canonical" href={pageSEO.canonical} />
                <meta property="og:title" content={pageSEO.title} />
                <meta property="og:description" content={pageSEO.description} />
                <meta property="og:url" content={pageSEO.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={pageSEO.ogImage} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageSEO.title} />
                <meta name="twitter:description" content={pageSEO.description} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            </Head>

            <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLES }} />

            <div style={{
                position: "relative", minHeight: "100vh", background: "#0a0a0a",
                fontFamily: "'DM Sans',system-ui,sans-serif"
            }}>
                <Background />

                <div style={{ position: "relative", zIndex: 1 }}>

                    {/* ══ HERO ══════════════════════════════════════════════════════════ */}
                    <section style={{
                        padding: "88px 20px 0", textAlign: "center",
                        animation: "fadeUp .75s ease both",
                    }}>
                        {/* Rotating ring decoration */}
                        <div style={{
                            position: "absolute", top: 24, left: "50%", transform: "translateX(-50%)",
                            width: 320, height: 320, borderRadius: "50%",
                            border: "1px solid rgba(139,92,246,.08)",
                            animation: "rotateSlow 40s linear infinite",
                            pointerEvents: "none",
                        }}>
                            <div style={{
                                position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)",
                                width: 8, height: 8, borderRadius: "50%",
                                background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
                            }} />
                        </div>

                        <div style={{ position: "relative", maxWidth: 860, margin: "0 auto" }}>

                            {/* Flag badge */}
                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: 10,
                                padding: "8px 20px", borderRadius: 50,
                                background: "rgba(255,79,216,.08)", border: "1px solid rgba(255,79,216,.2)",
                                fontSize: 13, fontWeight: 700, color: "rgba(255,79,216,.95)",
                                letterSpacing: ".05em", marginBottom: 30,
                                animation: "glowPulse 3.5s ease-in-out infinite",
                            }}>
                                <span style={{ fontSize: 16 }}>🇳🇵</span>
                                <span>Best Nepali Instagram Bios — Free Copy</span>
                                <span style={{ fontSize: 16 }}>🏔️</span>
                            </div>

                            {/* H1 */}
                            <h1 style={{
                                fontFamily: "'Syne',system-ui,sans-serif",
                                fontSize: "clamp(36px,7.5vw,72px)",
                                fontWeight: 800, lineHeight: 1.05,
                                margin: "0 0 22px", letterSpacing: "-.03em",
                            }}>
                                <span style={{
                                    background: "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 45%,#06b6d4 100%)",
                                    WebkitBackgroundClip: "text", backgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundSize: "200% auto",
                                    animation: "shimmer 4s linear infinite",
                                }}>
                                    Nepali Bio
                                </span>
                                <br />
                                <span style={{ color: "#ffffff" }}>for Instagram</span>
                            </h1>

                            {/* Subhead — keyword-rich, natural */}
                            <p style={{
                                fontSize: "clamp(15px,2.4vw,18px)", lineHeight: 1.72,
                                color: "rgba(255,255,255,.58)", margin: "0 0 10px",
                                maxWidth: 600, marginLeft: "auto", marginRight: "auto",
                            }}>
                                Instagram bio को लागि सबैभन्दा राम्रो Nepali collection — Attitude, Love, Sad,
                                Funny, Stylish, Boys, Girls र Nepali Pride bios एकै ठाउँमा। One click मा copy गर्नुस्।
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 44px" }}>
                                {nepaliBios.length}+ Bios • 11 Categories • Updated 2026 • 100% Free
                            </p>

                            {/* Stats */}
                            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginBottom: 60 }}>
                                <Stat val={`${nepaliBios.length}+`} label="Nepali Bios" />
                                <Stat val="11" label="Categories" />
                                <Stat val="1 Click" label="Copy गर्नुस्" />
                                <Stat val="Free" label="100%" />
                            </div>
                        </div>

                        {/* Mountain decoration */}
                        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                            <MountainDeco />
                        </div>
                    </section>

                    {/* ══ SEO INTRO ═════════════════════════════════════════════════════ */}
                    <section style={{
                        maxWidth: 820, margin: "0 auto 56px", padding: "0 20px",
                        animation: "fadeUp .8s ease both", animationDelay: ".1s"
                    }}>
                        <div style={{
                            background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)",
                            borderRadius: 22, padding: "28px 32px",
                        }}>
                            <h2 style={{
                                fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800,
                                color: "#fff", margin: "0 0 14px",
                            }}>
                                Instagram Bio मा Nepali किन राख्ने?
                            </h2>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: "rgba(255,255,255,.58)", margin: "0 0 12px" }}>
                                तपाईँको <strong style={{ color: "rgba(255,255,255,.84)" }}>Instagram bio</strong> पहिलो छाप हो। एउटा राम्रो{" "}
                                <strong style={{ color: "rgba(255,255,255,.84)" }}>nepali bio for instagram</strong> ले
                                profile लाई unique बनाउँछ, followers बढाउँछ र तपाईँको identity देखाउँछ। चाहे{" "}
                                <strong style={{ color: "rgba(255,255,255,.84)" }}>attitude bio</strong> होस्, love bio होस् वा funny bio —
                                सही words ले सबै फरक पार्छ।
                            </p>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: "rgba(255,255,255,.58)", margin: 0 }}>
                                Nepali language मा bio राख्दा authenticity देखिन्छ। यहाँ{" "}
                                <strong style={{ color: "rgba(255,255,255,.84)" }}>best nepali bio for instagram for boy</strong> र{" "}
                                <strong style={{ color: "rgba(255,255,255,.84)" }}>nepali bio for instagram for girl</strong> दुवैको
                                collection छ — attitude, love, sad, funny, stylish, र Nepali pride सहित।
                            </p>
                        </div>
                    </section>

                    {/* ══ CATEGORY FILTER ═══════════════════════════════════════════════ */}
                    <div className="hide-scroll" style={{
                        maxWidth: 1200, margin: "0 auto 40px", padding: "0 20px",
                        overflowX: "auto",
                    }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "nowrap" }}>
                            {bioCategories.map(cat => {
                                const active = activeCategory === cat.id;
                                return (
                                    <button key={cat.id} className="cat-btn"
                                        onClick={() => setActiveCategory(cat.id)}
                                        aria-pressed={active}
                                        style={{
                                            flexShrink: 0, display: "flex", alignItems: "center", gap: 6,
                                            padding: "10px 18px", borderRadius: 50,
                                            border: `1px solid ${active ? "transparent" : "rgba(255,255,255,.1)"}`,
                                            background: active
                                                ? "linear-gradient(135deg,#ff4fd8,#8b5cf6)"
                                                : "rgba(255,255,255,.04)",
                                            color: active ? "#fff" : "rgba(255,255,255,.58)",
                                            fontSize: 13, fontWeight: 700, cursor: "pointer", outline: "none",
                                            boxShadow: active ? "0 4px 22px rgba(255,79,216,.35)" : "none",
                                        }}
                                        onMouseEnter={e => {
                                            if (!active) {
                                                e.currentTarget.style.borderColor = "rgba(255,79,216,.4)";
                                                e.currentTarget.style.color = "#fff";
                                            }
                                        }}
                                        onMouseLeave={e => {
                                            if (!active) {
                                                e.currentTarget.style.borderColor = "rgba(255,255,255,.1)";
                                                e.currentTarget.style.color = "rgba(255,255,255,.58)";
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

                    {/* ══ MASONRY GRID ══════════════════════════════════════════════════ */}
                    <main id="bio-collection" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 64px" }}>

                        {filtered.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "64px 20px", color: "rgba(255,255,255,.38)" }}>
                                <p style={{ fontSize: 40, margin: "0 0 12px" }}>🏔️</p>
                                <p style={{ fontSize: 16 }}>कुनै bio भेटिएन। अर्को keyword try गर्नुस्।</p>
                            </div>
                        ) : (
                            <div className="masonry" style={{ columnCount: 1, columnGap: 16 }}>
                                {filtered.slice(0, visible).map((item, i) => (
                                    <BioCard key={item.id} item={item} index={i}
                                        copiedId={copiedId} onCopy={copy} />
                                ))}
                            </div>
                        )}

                        {/* Load more */}
                        {visible < filtered.length && (
                            <div style={{ textAlign: "center", marginTop: 44 }}>
                                <button
                                    onClick={() => setVisible(n => n + 24)}
                                    style={{
                                        padding: "14px 44px", borderRadius: 50,
                                        background: "linear-gradient(135deg,rgba(255,79,216,.18),rgba(139,92,246,.18))",
                                        border: "1px solid rgba(255,79,216,.3)",
                                        color: "#fff", fontSize: 15, fontWeight: 700,
                                        cursor: "pointer", outline: "none", letterSpacing: ".03em",
                                        transition: "all .3s ease",
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = "linear-gradient(135deg,#ff4fd8,#8b5cf6)";
                                        e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,79,216,.4)";
                                        e.currentTarget.style.borderColor = "transparent";
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = "linear-gradient(135deg,rgba(255,79,216,.18),rgba(139,92,246,.18))";
                                        e.currentTarget.style.boxShadow = "none";
                                        e.currentTarget.style.borderColor = "rgba(255,79,216,.3)";
                                    }}
                                >
                                    थप Bios हेर्नुस् ({filtered.length - visible} बाँकी)
                                </button>
                            </div>
                        )}
                    </main>

                    {/* ══ HOW TO USE ════════════════════════════════════════════════════ */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Syne',sans-serif", fontSize: "clamp(22px,4vw,34px)",
                            fontWeight: 800, color: "#fff", textAlign: "center", margin: "0 0 34px",
                        }}>
                            Instagram Bio कसरी राख्ने? (4 Simple Steps)
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                            {howToSteps.map(s => (
                                <div key={s.step} style={{
                                    display: "flex", gap: 20, alignItems: "flex-start",
                                    background: "rgba(255,255,255,.03)",
                                    border: "1px solid rgba(255,255,255,.07)",
                                    borderRadius: 18, padding: "20px 24px",
                                }}>
                                    <div style={{
                                        flexShrink: 0, width: 44, height: 44, borderRadius: 13,
                                        background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 800, color: "#fff",
                                    }}>
                                        {s.step}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{s.title}</div>
                                        <div style={{ fontSize: 14, color: "rgba(255,255,255,.52)", lineHeight: 1.65 }}>{s.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ TIPS ══════════════════════════════════════════════════════════ */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <div style={{
                            background: "rgba(255,79,216,.06)", border: "1px solid rgba(255,79,216,.18)",
                            borderRadius: 22, padding: "30px 32px",
                        }}>
                            <h2 style={{
                                fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800,
                                color: "#fff", margin: "0 0 18px",
                            }}>
                                💡 Perfect Nepali Instagram Bio बनाउने Tips
                            </h2>
                            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                                {tips.map((tip, i) => (
                                    <li key={i} style={{
                                        display: "flex", gap: 10, alignItems: "flex-start",
                                        marginBottom: i < tips.length - 1 ? 11 : 0,
                                        fontSize: 14, color: "rgba(255,255,255,.62)", lineHeight: 1.65,
                                    }}>
                                        <span style={{ color: "#ff4fd8", fontWeight: 800, flexShrink: 0 }}>→</span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* ══ CATEGORY SPOTLIGHT ════════════════════════════════════════════ */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Syne',sans-serif", fontSize: "clamp(20px,3.5vw,30px)",
                            fontWeight: 800, color: "#fff", textAlign: "center", margin: "0 0 12px",
                        }}>
                            Nepali Bio for Instagram — Category Guide
                        </h2>
                        <p style={{ textAlign: "center", fontSize: 14, color: "rgba(255,255,255,.42)", margin: "0 0 30px" }}>
                            हर mood को लागि perfect bio — Boys, Girls, Attitude, Love सब यहाँ छ।
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14 }}>
                            {[
                                { emoji: "💪", title: "Boys Bio", sub: "King, Attitude, Self-made Nepali boys", cat: "boys" },
                                { emoji: "🌸", title: "Girls Bio", sub: "Queen, Independent, Soft but Strong", cat: "girls" },
                                { emoji: "🔥", title: "Attitude Bio", sub: "Bold, Confident, Savage lines", cat: "attitude" },
                                { emoji: "💜", title: "Love Bio", sub: "Romantic, Deep, Sentimental", cat: "love" },
                                { emoji: "😄", title: "Funny Bio", sub: "Witty, Relatable, Humorous", cat: "funny" },
                                { emoji: "🏔️", title: "Nepali Pride", sub: "Patriotic, Desh prem, Culture", cat: "desh" },
                            ].map(c => (
                                <button
                                    key={c.cat}
                                    onClick={() => { setActiveCategory(c.cat); document.getElementById("bio-collection")?.scrollIntoView({ behavior: "smooth" }); }}
                                    style={{
                                        background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)",
                                        borderRadius: 16, padding: "18px 20px", textAlign: "left",
                                        cursor: "pointer", transition: "all .28s ease", outline: "none",
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.borderColor = "rgba(255,79,216,.35)";
                                        e.currentTarget.style.background = "rgba(255,79,216,.06)";
                                        e.currentTarget.style.transform = "translateY(-3px)";
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.borderColor = "rgba(255,255,255,.07)";
                                        e.currentTarget.style.background = "rgba(255,255,255,.03)";
                                        e.currentTarget.style.transform = "translateY(0)";
                                    }}
                                >
                                    <div style={{ fontSize: 22, marginBottom: 8 }}>{c.emoji}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{c.title}</div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.42)", lineHeight: 1.5 }}>{c.sub}</div>
                                    <div style={{
                                        marginTop: 12, fontSize: 11, fontWeight: 700, letterSpacing: ".05em",
                                        color: "rgba(255,79,216,.8)",
                                    }}>
                                        View Bios →
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* ══ FAQ ═══════════════════════════════════════════════════════════ */}
                    <section
                        style={{ maxWidth: 820, margin: "0 auto 80px", padding: "0 20px" }}
                        itemScope itemType="https://schema.org/FAQPage"
                    >
                        <h2 style={{
                            fontFamily: "'Syne',sans-serif", fontSize: "clamp(22px,4vw,34px)",
                            fontWeight: 800, color: "#fff", textAlign: "center", margin: "0 0 32px",
                        }}>
                            अक्सर सोधिने प्रश्नहरू (FAQ)
                        </h2>
                        {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} idx={i} />)}
                    </section>

                    {/* ══ FOOTER SEO BLOCK ══════════════════════════════════════════════ */}
                    <footer style={{
                        borderTop: "1px solid rgba(255,255,255,.055)",
                        padding: "44px 20px",
                        textAlign: "center",
                    }}>
                        {/* Logo / Brand */}
                        <div style={{
                            fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800,
                            background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
                            WebkitBackgroundClip: "text", backgroundClip: "text",
                            WebkitTextFillColor: "transparent", marginBottom: 16,
                        }}>
                            BiosStyle 🏔️
                        </div>

                        <p style={{
                            fontSize: 13.5, color: "rgba(255,255,255,.3)", lineHeight: 1.75,
                            maxWidth: 580, margin: "0 auto 12px",
                        }}>
                            हाम्रो <strong style={{ color: "rgba(255,255,255,.45)" }}>nepali bio for instagram</strong> collection regular update हुन्छ।{" "}
                            Best nepali bio for instagram for boy, nepali bio for instagram for girl,{" "}
                            attitude bio for instagram in nepali — सब कुरा{" "}
                            <strong style={{ color: "rgba(255,255,255,.45)" }}>BiosStyle.com</strong> मा free मा पाइन्छ।
                        </p>

                    </footer>

                </div>
            </div>
        </>
    );
}