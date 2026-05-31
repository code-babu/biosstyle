"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    hindiSelfLoveCaptions,
    hindiCategories,
    hindiPageSEO,
    hindiFAQs,
    internalLinks,
    Caption,
} from "@/data/Selflovedata";

// ─── Styles ───────────────────────────────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&family=Noto+Sans+Gurmukhi:wght@400;500;600&display=swap');
  *{box-sizing:border-box}
  ::selection{background:#fbbf24;color:#1a0a00}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:#080808}
  ::-webkit-scrollbar-thumb{background:rgba(251,191,36,.3);border-radius:4px}
  .hide-scroll::-webkit-scrollbar{display:none}
  .hide-scroll{-ms-overflow-style:none;scrollbar-width:none}

  @keyframes fadeUp   {from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  @keyframes floatA   {0%,100%{transform:translate(0,0)}45%{transform:translate(55px,70px)}75%{transform:translate(-28px,22px)}}
  @keyframes floatB   {0%,100%{transform:translate(0,0)}38%{transform:translate(-65px,-48px)}72%{transform:translate(42px,32px)}}
  @keyframes floatC   {0%,100%{transform:translate(0,0)}55%{transform:translate(32px,-42px)}}
  @keyframes cardIn   {from{opacity:0;transform:translateY(22px)scale(.97)}to{opacity:1;transform:translateY(0)scale(1)}}
  @keyframes shimmerX {0%{background-position:-300% center}100%{background-position:300% center}}
  @keyframes checkPop {0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
  @keyframes scanY    {0%{top:-10%}100%{top:110%}}
  @keyframes marquee  {0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
  @keyframes pulse    {0%,100%{opacity:.65}50%{opacity:1}}
  @keyframes mandala  {from{transform:rotate(0)scale(1)}50%{transform:rotate(180deg)scale(1.1)}to{transform:rotate(360deg)scale(1)}}

  .card{transition:border-color .3s,transform .3s,box-shadow .3s}
  .card:hover{border-color:rgba(251,191,36,.45)!important;transform:translateY(-4px);box-shadow:0 28px 60px rgba(251,191,36,.1)}
  .cat-pill{transition:all .22s}
  .copy-btn{transition:all .25s}
  .copy-btn:hover:not(.done){background:linear-gradient(135deg,rgba(251,191,36,.55),rgba(251,146,60,.45))!important;color:#080808!important;box-shadow:0 6px 22px rgba(251,191,36,.3)!important}
  .link-card{transition:all .28s;text-decoration:none!important}
  .link-card:hover{border-color:rgba(251,191,36,.45)!important;background:rgba(251,191,36,.06)!important;transform:translateY(-3px)}

  @media(min-width:640px){.masonry{column-count:2!important}}
  @media(min-width:900px){.masonry{column-count:3!important}}
  @media(min-width:1200px){.masonry{column-count:4!important}}
`;

const P = {
    bg: "#080808",
    card: "rgba(255,255,255,0.033)",
    border: "rgba(255,255,255,0.07)",
    acc1: "#fbbf24",   // amber/gold
    acc2: "#fb923c",   // orange
    acc3: "#34d399",   // emerald
    acc4: "#a78bfa",   // purple (for Punjabi)
    text: "rgba(255,255,255,0.92)",
    muted: "rgba(255,255,255,0.52)",
    faint: "rgba(255,255,255,0.22)",
};

function useCopy() {
    const [id, setId] = useState<number | null>(null);
    const copy = async (t: string, n: number) => { try { await navigator.clipboard.writeText(t); setId(n); setTimeout(() => setId(null), 2200); } catch { } };
    return { copiedId: id, copy };
}

// ─── Background ───────────────────────────────────────────────────────────────
function Bg() {
    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden", background: P.bg }}>
            <div style={{
                position: "absolute", top: "-15%", left: "-8%", width: 680, height: 680, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(251,191,36,.11) 0%,transparent 68%)", filter: "blur(55px)", animation: "floatA 24s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", top: "45%", right: "-12%", width: 520, height: 520, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(251,146,60,.09) 0%,transparent 68%)", filter: "blur(60px)", animation: "floatB 30s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-8%", left: "36%", width: 420, height: 420, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(167,139,250,.08) 0%,transparent 68%)", filter: "blur(70px)", animation: "floatC 36s ease-in-out infinite"
            }} />
            {/* geometric pattern */}
            <div style={{
                position: "absolute", inset: 0, opacity: .015,
                backgroundImage: "repeating-linear-gradient(45deg,rgba(251,191,36,.8) 0,rgba(251,191,36,.8) 1px,transparent 0,transparent 50%)",
                backgroundSize: "28px 28px"
            }} />
            <div style={{
                position: "absolute", left: 0, right: 0, height: 3,
                background: "linear-gradient(90deg,transparent,rgba(251,191,36,.45),transparent)", animation: "scanY 11s linear infinite"
            }} />
        </div>
    );
}

// ─── Mandala SVG ─────────────────────────────────────────────────────────────
function Mandala({ size = 80, opacity = 0.05 }: { size?: number; opacity?: number }) {
    return (
        <svg aria-hidden viewBox="0 0 100 100" width={size} height={size}
            style={{ opacity, pointerEvents: "none", animation: "mandala 40s linear infinite", position: "absolute", top: -size / 3, right: -size / 3 }}>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
                <line key={i} x1="50" y1="5" x2="50" y2="50" stroke="#fbbf24" strokeWidth=".8"
                    transform={`rotate(${deg} 50 50)`} />
            ))}
            <circle cx="50" cy="50" r="20" stroke="#fbbf24" strokeWidth=".8" fill="none" />
            <circle cx="50" cy="50" r="35" stroke="#fb923c" strokeWidth=".6" fill="none" />
        </svg>
    );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
function Ticker() {
    const items = ["खुद से प्यार", "✨", "ਆਪਣੇ ਆਪ ਨਾਲ ਪਿਆਰ", "🌿", "Self Love", "💛", "खुद पर गर्व", "⚡", "Healing Era", "🌾", "अपनी रोशनी", "☀️"];
    const doubled = [...items, ...items];
    return (
        <div style={{ overflow: "hidden", borderTop: `1px solid ${P.border}`, borderBottom: `1px solid ${P.border}`, padding: "10px 0" }}>
            <div style={{ display: "flex", gap: 28, whiteSpace: "nowrap", animation: "marquee 20s linear infinite", width: "max-content" }}>
                {doubled.map((t, i) => (
                    <span key={i} style={{
                        fontSize: 12, fontWeight: 600, letterSpacing: ".06em",
                        fontFamily: i % 2 === 0 ? "'Noto Sans Devanagari',sans-serif" : "monospace",
                        color: i % 2 === 0 ? P.acc1 : P.muted
                    }}>
                        {t}
                    </span>
                ))}
            </div>
        </div>
    );
}

// ─── Caption Card ─────────────────────────────────────────────────────────────
function CaptionCard({ item, index, copiedId, onCopy }: { item: Caption; index: number; copiedId: number | null; onCopy: (t: string, id: number) => void }) {
    const done = copiedId === item.id;
    const isPunjabi = item.category === "punjabi";
    const fontFam = isPunjabi ? "'Noto Sans Gurmukhi',sans-serif" : "'Noto Sans Devanagari','Plus Jakarta Sans',sans-serif";
    const cardAcc = isPunjabi ? P.acc4 : P.acc1;

    return (
        <div className="card" style={{
            display: "inline-block", width: "100%", marginBottom: 14,
            background: P.card, border: `1px solid ${P.border}`, borderRadius: 20, padding: 22,
            position: "relative", overflow: "hidden",
            animation: "cardIn .48s ease both", animationDelay: `${Math.min(index * .05, .5)}s`, opacity: 0,
        }}>
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
                background: `linear-gradient(90deg,transparent,rgba(${isPunjabi ? "167,139,250" : "251,191,36"},.6),transparent)`
            }} />
            <Mandala size={60} opacity={.04} />

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>{item.emoji}</span>
                <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                    color: cardAcc, background: `rgba(${isPunjabi ? "167,139,250" : "251,191,36"},.09)`,
                    border: `1px solid rgba(${isPunjabi ? "167,139,250" : "251,191,36"},.22)`,
                    padding: "2px 9px", borderRadius: 20
                }}>
                    {isPunjabi ? "punjabi" : item.category}
                </span>
                {item.length === "short" && (
                    <span style={{
                        fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                        color: P.acc3, background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.2)",
                        padding: "2px 9px", borderRadius: 20, letterSpacing: ".06em"
                    }}>short</span>
                )}
            </div>

            <p lang={isPunjabi ? "pa" : "hi"} style={{
                fontFamily: fontFam, fontSize: 15, lineHeight: 1.9,
                color: P.text, whiteSpace: "pre-line", margin: "0 0 16px", fontWeight: isPunjabi ? 500 : 400,
            }}>
                {item.text}
            </p>

            <button className={`copy-btn${done ? " done" : ""}`} onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy: ${item.text.slice(0, 40)}`}
                style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 12, border: "none",
                    cursor: "pointer", fontSize: 13, fontWeight: 700, letterSpacing: ".03em",
                    background: done ? "linear-gradient(135deg,#10b981,#059669)" : `linear-gradient(135deg,rgba(${isPunjabi ? "167,139,250" : "251,191,36"},.18),rgba(251,146,60,.14))`,
                    color: done ? "#fff" : P.muted,
                    boxShadow: done ? "0 4px 16px rgba(16,185,129,.28)" : "none", outline: "none"
                }}>
                {done ? (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}
                        style={{ animation: "checkPop .3s ease" }}><polyline points="20 6 9 17 4 12" /></svg>Copied!</>
                ) : (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <rect x={9} y={9} width={13} height={13} rx={2} /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>Copy करें</>
                )}
            </button>
        </div>
    );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function Faq({ q, a, i }: { q: string; a: string; i: number }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{
            background: P.card, border: `1px solid ${open ? "rgba(251,191,36,.4)" : P.border}`,
            borderRadius: 16, overflow: "hidden", marginBottom: 10, transition: "border-color .3s",
            animation: "fadeUp .5s ease both", animationDelay: `${i * .08}s`
        }}
            itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
            <meta itemProp="name" content={q} />
            <button onClick={() => setOpen(!open)} style={{
                width: "100%", background: "none", border: "none",
                padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between",
                cursor: "pointer", textAlign: "left", gap: 14, fontFamily: "'Plus Jakarta Sans',sans-serif"
            }}>
                <span lang="hi" style={{
                    fontSize: 14.5, fontWeight: 600, color: P.text, lineHeight: 1.5,
                    fontFamily: "'Noto Sans Devanagari','Plus Jakarta Sans',sans-serif"
                }}>{q}</span>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={P.acc1} strokeWidth={2.5}
                    style={{ flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(180deg)" : "rotate(0)" }}>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            {open && <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer" style={{ padding: "0 22px 18px" }}>
                <p itemProp="text" lang="hi" style={{
                    margin: 0, fontSize: 14, lineHeight: 1.72, color: P.muted,
                    fontFamily: "'Noto Sans Devanagari','Plus Jakarta Sans',sans-serif"
                }}>{a}</p>
            </div>}
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SelfLoveHindiPage() {
    const { copiedId, copy } = useCopy();
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [vis, setVis] = useState(24);

    const filtered = hindiSelfLoveCaptions.filter(c => {
        const catOk = cat === "all" || (cat === "short" ? c.length === "short" : c.category === cat);
        const sq = q.trim().toLowerCase();
        const qOk = !sq || c.text.toLowerCase().includes(sq) || c.category.includes(sq) || c.tags.some(t => t.includes(sq));
        return catOk && qOk;
    });
    useEffect(() => { setVis(24); }, [cat, q]);

    const jsonLd = {
        "@context": "https://schema.org", "@type": "WebPage",
        name: hindiPageSEO.title, description: hindiPageSEO.description,
        url: hindiPageSEO.canonical, keywords: hindiPageSEO.keywords,
        inLanguage: ["hi", "pa"],
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        mainEntity: {
            "@type": "ItemList", name: "Self Love Captions in Hindi for Instagram",
            numberOfItems: hindiSelfLoveCaptions.length,
            itemListElement: hindiSelfLoveCaptions.slice(0, 8).map((c, i) => ({
                "@type": "ListItem", position: i + 1, name: c.text.slice(0, 60).replace(/\n/g, " ")
            }))
        },
    };
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: hindiFAQs.map(f => ({
            "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a }
        })),
    };

    const punjabiBios = hindiSelfLoveCaptions.filter(c => c.category === "punjabi");

    return (
        <>
            <Head>
                <title>{hindiPageSEO.title}</title>
                <meta name="description" content={hindiPageSEO.description} />
                <meta name="keywords" content={hindiPageSEO.keywords} />
                <link rel="canonical" href={hindiPageSEO.canonical} />
                <meta property="og:title" content={hindiPageSEO.title} />
                <meta property="og:description" content={hindiPageSEO.description} />
                <meta property="og:url" content={hindiPageSEO.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={hindiPageSEO.ogImage} />
                <meta name="twitter:card" content="summary_large_image" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            </Head>
            <style dangerouslySetInnerHTML={{ __html: G }} />

            <div style={{ position: "relative", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif" }}>
                <Bg />
                <div style={{ position: "relative", zIndex: 1 }}>

                    {/* ── HERO ── */}
                    <section style={{ padding: "90px 20px 0", textAlign: "center", animation: "fadeUp .7s ease both" }}>
                        <div style={{ maxWidth: 840, margin: "0 auto" }}>

                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 50,
                                background: "rgba(251,191,36,.09)", border: "1px solid rgba(251,191,36,.22)",
                                fontSize: 13, fontWeight: 700, color: P.acc1, letterSpacing: ".05em", marginBottom: 28,
                                animation: "pulse 3s ease-in-out infinite"
                            }}>
                                <span>💛</span><span>Hindi &amp; Punjabi Self Love Captions — Free</span><span>🌾</span>
                            </div>

                            <h1 style={{
                                fontFamily: "'Yeseva One',serif", fontSize: "clamp(34px,6.5vw,68px)",
                                fontWeight: 400, lineHeight: 1.08, margin: "0 0 22px", letterSpacing: "-.01em"
                            }}>
                                <span style={{
                                    background: `linear-gradient(135deg,${P.acc1} 0%,${P.acc2} 50%,${P.acc4} 100%)`,
                                    WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                                    backgroundSize: "200% auto", animation: "shimmerX 4s linear infinite"
                                }}>
                                    Self Love Captions
                                </span>
                                <br />
                                <span style={{ color: "#fff", fontFamily: "'Noto Sans Devanagari',sans-serif", fontWeight: 600, fontSize: ".72em" }}>
                                    Hindi &amp; Punjabi में
                                </span>
                            </h1>

                            <p style={{
                                fontSize: "clamp(15px,2.4vw,18px)", lineHeight: 1.72, color: P.muted,
                                margin: "0 0 10px", maxWidth: 600, marginLeft: "auto", marginRight: "auto"
                            }}>
                                Best <strong style={{ color: P.faint }}>self love captions in hindi for instagram</strong> — attitude, motivational, deep, funny और Punjabi (ਪੰਜਾਬੀ) captions एक जगह।
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 14px" }}>
                                Also see: <Link href="/captions/self-love-captions-for-instagram" style={{ color: P.acc1, textDecoration: "none", fontWeight: 600 }}>Main Collection</Link> &amp;{" "}
                                <Link href="/captions/self-love-captions-for-instagram-for-girl" style={{ color: "#f9a8d4", textDecoration: "none", fontWeight: 600 }}>Girls Collection</Link>
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 44px" }}>
                                {hindiSelfLoveCaptions.length}+ captions • Hindi + Punjabi • 8 categories • Free
                            </p>

                            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginBottom: 56 }}>
                                {[{ v: `${hindiSelfLoveCaptions.length - punjabiBios.length}+`, l: "Hindi Captions" },
                                { v: `${punjabiBios.length}`, l: "Punjabi Captions" },
                                { v: "8", l: "Categories" }, { v: "Free", l: "Copy करें" }].map(s => (
                                    <div key={s.l} style={{
                                        background: "rgba(255,255,255,.04)", border: `1px solid ${P.border}`,
                                        borderRadius: 14, padding: "14px 22px", textAlign: "center", minWidth: 100
                                    }}>
                                        <div style={{
                                            fontFamily: "'Yeseva One',serif", fontSize: 22, fontWeight: 400,
                                            background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent"
                                        }}>{s.v}</div>
                                        <div style={{ fontSize: 11, color: "rgba(255,255,255,.36)", marginTop: 3 }}>{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <Ticker />

                    {/* ── SEO INTRO ── */}
                    <section style={{ maxWidth: 820, margin: "48px auto 0", padding: "0 20px", animation: "fadeUp .8s ease both", animationDelay: ".1s" }}>
                        <div style={{ background: P.card, border: `1px solid ${P.border}`, borderRadius: 22, padding: "28px 32px" }}>
                            <h2 style={{ fontFamily: "'Yeseva One',serif", fontSize: 22, fontWeight: 400, color: "#fff", margin: "0 0 14px" }}>
                                Instagram के लिए Hindi Self Love Captions क्यों?
                            </h2>
                            <p lang="hi" style={{ fontFamily: "'Noto Sans Devanagari',sans-serif", fontSize: 15, lineHeight: 1.8, color: P.muted, margin: "0 0 12px" }}>
                                <strong style={{ color: P.faint }}>Self love captions in hindi for instagram</strong> आपकी post को ज़्यादा relatable और emotional बनाते हैं। Hindi में caption देना authenticity दिखाता है और Indian audience से deeper connection बनाता है।
                            </p>
                            <p lang="hi" style={{ fontFamily: "'Noto Sans Devanagari',sans-serif", fontSize: 15, lineHeight: 1.8, color: P.muted, margin: "0 0 12px" }}>
                                इस page पर <strong style={{ color: P.faint }}>self love captions in hindi</strong> — attitude, motivational, short, deep, funny और healing — सभी categories मिलेंगी। साथ में <strong style={{ color: P.faint }}>panjabi self love captions for instagram</strong> भी।
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.35)", margin: 0, borderTop: `1px solid ${P.border}`, paddingTop: 12 }}>
                                🌾 Punjabi section below uses Gurmukhi script — copy करें और directly paste करें।
                            </p>
                        </div>
                    </section>

                    {/* ── SEARCH ── */}
                    {/* <div style={{ maxWidth: 520, margin: "32px auto 0", padding: "0 20px" }}>
                        <div style={{ position: "relative" }}>
                            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="rgba(251,191,36,.65)" strokeWidth={2}
                                style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }}>
                                <circle cx={11} cy={11} r={8} /><path d="m21 21-4.35-4.35" />
                            </svg>
                            <input type="search" placeholder="खोजें... (Search in Hindi/Punjabi)" value={q} onChange={e => setQ(e.target.value)}
                                style={{
                                    width: "100%", padding: "14px 20px 14px 46px", background: "rgba(255,255,255,.05)",
                                    border: `1px solid ${P.border}`, borderRadius: 14, color: "#fff", fontSize: 15, outline: "none",
                                    fontFamily: "'Plus Jakarta Sans',sans-serif", transition: "border-color .3s"
                                }}
                                onFocus={e => e.target.style.borderColor = "rgba(251,191,36,.45)"}
                                onBlur={e => e.target.style.borderColor = P.border} />
                        </div>
                    </div> */}

                    {/* ── FILTER ── */}
                    <div className="hide-scroll" style={{ maxWidth: 1200, margin: "24px auto 0", padding: "0 20px", overflowX: "auto" }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "nowrap" }}>
                            {hindiCategories.map(c => {
                                const active = cat === c.id;
                                const isPun = c.id === "punjabi";
                                return (
                                    <button key={c.id} className="cat-pill" onClick={() => setCat(c.id)} aria-pressed={active}
                                        style={{
                                            flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                                            borderRadius: 50, border: `1px solid ${active ? "transparent" : P.border}`,
                                            background: active ? (isPun ? `linear-gradient(135deg,${P.acc4},${P.acc2})` : `linear-gradient(135deg,${P.acc1},${P.acc2})`) : "rgba(255,255,255,.04)",
                                            color: active ? "#fff" : P.muted, fontSize: 13, fontWeight: 700, cursor: "pointer", outline: "none",
                                            boxShadow: active ? `0 4px 22px rgba(${isPun ? "167,139,250" : "251,191,36"},.35)` : "none",
                                            fontFamily: c.label === "सभी" ? "'Noto Sans Devanagari',sans-serif" : "'Plus Jakarta Sans',sans-serif"
                                        }}
                                        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = `rgba(${isPun ? "167,139,250" : "251,191,36"},.4)`; e.currentTarget.style.color = "#fff" } }}
                                        onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = P.border; e.currentTarget.style.color = P.muted } }}>
                                        <span>{c.emoji}</span><span>{c.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── GRID ── */}
                    <main id="captions" style={{ maxWidth: 1200, margin: "32px auto 0", padding: "0 20px 64px" }}>
                        {filtered.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "64px 20px", color: P.muted }}>
                                <p style={{ fontSize: 40, margin: "0 0 12px" }}>💛</p>
                                <p lang="hi" style={{ fontSize: 16, fontFamily: "'Noto Sans Devanagari',sans-serif" }}>
                                    कोई caption नहीं मिला। दूसरा keyword try करें।
                                </p>
                            </div>
                        ) : (
                            <div className="masonry" style={{ columnCount: 1, columnGap: 14 }}>
                                {filtered.slice(0, vis).map((c, i) => (
                                    <CaptionCard key={c.id} item={c} index={i} copiedId={copiedId} onCopy={copy} />
                                ))}
                            </div>
                        )}
                        {vis < filtered.length && (
                            <div style={{ textAlign: "center", marginTop: 44 }}>
                                <button onClick={() => setVis(n => n + 24)}
                                    style={{
                                        padding: "14px 44px", borderRadius: 50,
                                        background: `linear-gradient(135deg,rgba(251,191,36,.18),rgba(251,146,60,.15))`,
                                        border: `1px solid rgba(251,191,36,.32)`, color: "#fff", fontSize: 15, fontWeight: 700,
                                        cursor: "pointer", outline: "none", transition: "all .3s",
                                        fontFamily: "'Noto Sans Devanagari',sans-serif"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${P.acc1},${P.acc2})`; e.currentTarget.style.boxShadow = `0 8px 32px rgba(251,191,36,.4)`; e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.color = "#000" }}
                                    onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg,rgba(251,191,36,.18),rgba(251,146,60,.15))"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "rgba(251,191,36,.32)"; e.currentTarget.style.color = "#fff" }}>
                                    और Captions देखें ({filtered.length - vis} बाकी)
                                </button>
                            </div>
                        )}
                    </main>

                    {/* ── PUNJABI SPOTLIGHT ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <div style={{ background: "rgba(167,139,250,.06)", border: "1px solid rgba(167,139,250,.2)", borderRadius: 22, padding: "28px 32px" }}>
                            <h2 style={{ fontFamily: "'Yeseva One',serif", fontSize: 20, fontWeight: 400, color: "#fff", margin: "0 0 8px" }}>
                                🌾 Punjabi Self Love Captions for Instagram
                            </h2>
                            <p lang="pa" style={{ fontFamily: "'Noto Sans Gurmukhi',sans-serif", fontSize: 14, color: P.muted, lineHeight: 1.7, margin: "0 0 16px" }}>
                                ਪੰਜਾਬੀ ਵਿੱਚ self love captions — Instagram ਲਈ। Copy ਕਰੋ ਅਤੇ directly paste ਕਰੋ।
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.35)", margin: "0 0 20px" }}>
                                <strong style={{ color: P.acc4 }}>Panjabi self love captions for instagram</strong> — {punjabiBios.length} captions in Gurmukhi script.{" "}
                                <button onClick={() => { setCat("punjabi"); document.getElementById("captions")?.scrollIntoView({ behavior: "smooth" }) }}
                                    style={{ background: "none", border: "none", color: P.acc4, cursor: "pointer", fontWeight: 700, fontSize: 13, padding: 0, textDecoration: "underline" }}>
                                    View all →
                                </button>
                            </p>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 10 }}>
                                {punjabiBios.slice(0, 3).map(c => (
                                    <div key={c.id} style={{
                                        background: "rgba(167,139,250,.08)", border: "1px solid rgba(167,139,250,.18)",
                                        borderRadius: 14, padding: "14px 18px"
                                    }}>
                                        <p lang="pa" style={{
                                            fontFamily: "'Noto Sans Gurmukhi',sans-serif", fontSize: 14, lineHeight: 1.8,
                                            color: P.text, margin: "0 0 10px", whiteSpace: "pre-line"
                                        }}>
                                            {c.text}
                                        </p>
                                        <button onClick={() => copy(c.text, c.id)}
                                            style={{
                                                fontSize: 12, fontWeight: 700, color: copiedId === c.id ? "#10b981" : P.acc4,
                                                background: "none", border: "none", cursor: "pointer", padding: 0
                                            }}>
                                            {copiedId === c.id ? "✓ Copied!" : "Copy ਕਰੋ →"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ── TIPS ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <div style={{ background: P.card, border: `1px solid ${P.border}`, borderRadius: 22, padding: "28px 32px" }}>
                            <h2 style={{ fontFamily: "'Yeseva One',serif", fontSize: 20, fontWeight: 400, color: "#fff", margin: "0 0 16px" }}>
                                💡 Hindi Caption Instagram पर कैसे Use करें
                            </h2>
                            {[
                                { t: "Caption select करें", d: "ऊपर category filter करें — attitude, motivational, short, deep, funny, या Punjabi।" },
                                { t: "Copy button दबाएं", d: "'Copy करें' button click करने पर text clipboard में आ जाता है।" },
                                { t: "Instagram post करें", d: "Instagram पर post create करें → caption field में paste करें।" },
                                { t: "Hashtags add करें", d: "#selflove #खुदसेप्यार #selflovequotes #hindiquotes जैसे hashtags add करें।" },
                            ].map((s, i) => (
                                <div key={i} style={{
                                    display: "flex", gap: 16, alignItems: "flex-start",
                                    marginBottom: i < 3 ? 12 : 0, padding: "14px 0",
                                    borderBottom: i < 3 ? `1px solid ${P.border}` : "none"
                                }}>
                                    <div style={{
                                        flexShrink: 0, width: 30, height: 30, borderRadius: 8,
                                        background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 12, fontWeight: 700, color: "#000"
                                    }}>{i + 1}</div>
                                    <div>
                                        <div style={{
                                            fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 3,
                                            fontFamily: "'Noto Sans Devanagari',sans-serif"
                                        }}>{s.t}</div>
                                        <div style={{
                                            fontSize: 13, color: P.muted, lineHeight: 1.6,
                                            fontFamily: "'Noto Sans Devanagari',sans-serif"
                                        }}>{s.d}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── INTERNAL LINKS ── */}
                    <section style={{ maxWidth: 1200, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Yeseva One',serif", fontSize: "clamp(20px,3.5vw,28px)", fontWeight: 400,
                            color: "#fff", textAlign: "center", margin: "0 0 10px"
                        }}>
                            More Instagram Collections
                        </h2>
                        <p style={{ textAlign: "center", fontSize: 14, color: P.muted, margin: "0 0 26px" }}>
                            Complete your Instagram profile with our full collection of bios and captions.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
                            {internalLinks.map(l => (
                                <Link key={l.href} href={l.href} className="link-card"
                                    style={{ display: "block", background: P.card, border: `1px solid ${P.border}`, borderRadius: 16, padding: "18px 20px" }}>
                                    <div style={{ fontSize: 22, marginBottom: 8 }}>{l.emoji}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{l.label}</div>
                                    <div style={{ fontSize: 12, color: P.muted, lineHeight: 1.5 }}>{l.desc}</div>
                                    <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: P.acc1 }}>Explore →</div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* ── FAQ ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 80px", padding: "0 20px" }}
                        itemScope itemType="https://schema.org/FAQPage">
                        <h2 style={{
                            fontFamily: "'Yeseva One',serif", fontSize: "clamp(22px,4vw,32px)", fontWeight: 400,
                            color: "#fff", textAlign: "center", margin: "0 0 28px"
                        }}>
                            अक्सर पूछे जाने वाले सवाल
                        </h2>
                        {hindiFAQs.map((f, i) => <Faq key={i} q={f.q} a={f.a} i={i} />)}
                    </section>

                    <footer style={{ borderTop: `1px solid ${P.border}`, padding: "44px 20px", textAlign: "center" }}>
                        <div style={{
                            fontFamily: "'Yeseva One',serif", fontSize: 22, fontWeight: 400,
                            background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 14
                        }}>
                            BiosStyle 💛
                        </div>
                        <p lang="hi" style={{ fontFamily: "'Noto Sans Devanagari',sans-serif", fontSize: 13.5, color: "rgba(255,255,255,.28)", lineHeight: 1.75, maxWidth: 560, margin: "0 auto 10px" }}>
                            हमारी <strong style={{ color: "rgba(255,255,255,.42)" }}>self love captions in hindi for instagram</strong> और <strong style={{ color: "rgba(255,255,255,.42)" }}>panjabi self love captions for instagram</strong> collection regularly update होती है — BiosStyle.com पर।
                        </p>

                    </footer>

                </div>
            </div>
        </>
    );
}