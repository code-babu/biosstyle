"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    selfLoveCaptions,
    captionCategories,
    mainPageSEO,
    mainFAQs,
    internalLinks,
    Caption,
} from "@/data/Selflovedata";

// ─── Global styles ────────────────────────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
  *{box-sizing:border-box}
  ::selection{background:#c084fc;color:#0a0a0a}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:#080808}
  ::-webkit-scrollbar-thumb{background:rgba(192,132,252,.35);border-radius:4px}
  .hide-scroll::-webkit-scrollbar{display:none}
  .hide-scroll{-ms-overflow-style:none;scrollbar-width:none}

  @keyframes fadeUp   {from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
  @keyframes floatA   {0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(60px,80px)scale(1.09)}75%{transform:translate(-30px,25px)scale(.94)}}
  @keyframes floatB   {0%,100%{transform:translate(0,0)scale(1)}35%{transform:translate(-70px,-55px)scale(1.11)}70%{transform:translate(45px,35px)scale(.87)}}
  @keyframes floatC   {0%,100%{transform:translate(0,0)scale(1)}55%{transform:translate(35px,-45px)scale(1.13)}}
  @keyframes cardIn   {from{opacity:0;transform:translateY(24px)scale(.97)}to{opacity:1;transform:translateY(0)scale(1)}}
  @keyframes shimmerX {0%{background-position:-300% center}100%{background-position:300% center}}
  @keyframes checkPop {0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
  @keyframes rotateSlow{from{transform:rotate(0)}to{transform:rotate(360deg)}}
  @keyframes scanY    {0%{top:-10%}100%{top:110%}}
  @keyframes pulse    {0%,100%{opacity:.6}50%{opacity:1}}
  @keyframes marquee  {0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

  .card{transition:border-color .3s,transform .3s,box-shadow .3s}
  .card:hover{border-color:rgba(192,132,252,.45)!important;transform:translateY(-4px);box-shadow:0 28px 60px rgba(192,132,252,.14)}
  .cat-pill{transition:all .22s}
  .copy-btn{transition:all .25s}
  .copy-btn:hover:not(.done){background:linear-gradient(135deg,rgba(192,132,252,.55),rgba(244,114,182,.4))!important;color:#fff!important;box-shadow:0 6px 22px rgba(192,132,252,.32)!important}
  .link-card{transition:all .28s}
  .link-card:hover{border-color:rgba(192,132,252,.4)!important;background:rgba(192,132,252,.07)!important;transform:translateY(-3px)}

  @media(min-width:640px){.masonry{column-count:2!important}}
  @media(min-width:900px){.masonry{column-count:3!important}}
  @media(min-width:1200px){.masonry{column-count:4!important}}
`;

// ─── Palette ──────────────────────────────────────────────────────────────────
const P = {
    bg: "#080808",
    card: "rgba(255,255,255,0.032)",
    border: "rgba(255,255,255,0.07)",
    acc1: "#c084fc",   // violet
    acc2: "#f472b6",   // pink
    acc3: "#67e8f9",   // cyan
    text: "rgba(255,255,255,0.92)",
    muted: "rgba(255,255,255,0.52)",
    faint: "rgba(255,255,255,0.22)",
};

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useCopy() {
    const [id, setId] = useState<number | null>(null);
    const copy = async (text: string, n: number) => {
        try { await navigator.clipboard.writeText(text); setId(n); setTimeout(() => setId(null), 2200); } catch { }
    };
    return { copiedId: id, copy };
}

// ─── Background ───────────────────────────────────────────────────────────────
function Bg() {
    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden", background: P.bg }}>
            <div style={{
                position: "absolute", top: "-18%", left: "-10%", width: 700, height: 700, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(192,132,252,.13) 0%,transparent 68%)", filter: "blur(55px)", animation: "floatA 24s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", top: "50%", right: "-14%", width: 550, height: 550, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(244,114,182,.1) 0%,transparent 68%)", filter: "blur(60px)", animation: "floatB 30s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-10%", left: "38%", width: 450, height: 450, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(103,232,249,.08) 0%,transparent 68%)", filter: "blur(70px)", animation: "floatC 36s ease-in-out infinite"
            }} />
            {/* grid */}
            <div style={{
                position: "absolute", inset: 0, opacity: .022,
                backgroundImage: "linear-gradient(rgba(255,255,255,.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.7) 1px,transparent 1px)",
                backgroundSize: "72px 72px"
            }} />
            {/* scan */}
            <div style={{
                position: "absolute", left: 0, right: 0, height: 3,
                background: "linear-gradient(90deg,transparent,rgba(192,132,252,.4),transparent)",
                animation: "scanY 9s linear infinite"
            }} />
        </div>
    );
}

// ─── Marquee ticker ───────────────────────────────────────────────────────────
function Ticker() {
    const items = ["Self Love", "✨", "Healing Era", "🌿", "Glow Up", "💫", "Unapologetically Me", "🔥", "Main Character", "👑", "Unbothered", "🌙"];
    const doubled = [...items, ...items];
    return (
        <div style={{ overflow: "hidden", borderTop: `1px solid ${P.border}`, borderBottom: `1px solid ${P.border}`, padding: "10px 0", margin: "0 0 0" }}>
            <div style={{ display: "flex", gap: 32, whiteSpace: "nowrap", animation: "marquee 22s linear infinite", width: "max-content" }}>
                {doubled.map((t, i) => (
                    <span key={i} style={{
                        fontSize: 13, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase",
                        color: i % 2 === 0 ? P.acc1 : P.muted, fontFamily: "'DM Mono',monospace"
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
    const lenColor = item.length === "short" ? P.acc3 : item.length === "medium" ? P.acc1 : P.acc2;
    return (
        <div className="card" style={{
            display: "inline-block", width: "100%", marginBottom: 14,
            background: P.card, border: `1px solid ${P.border}`, borderRadius: 20, padding: 22,
            position: "relative", overflow: "hidden",
            animation: "cardIn .48s ease both", animationDelay: `${Math.min(index * .05, .5)}s`, opacity: 0,
        }}>
            {/* top glow */}
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "20%", right: "20%", height: 1,
                background: "linear-gradient(90deg,transparent,rgba(192,132,252,.6),rgba(244,114,182,.4),transparent)"
            }} />

            {/* header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{item.emoji}</span>
                    <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                        color: P.acc2, background: "rgba(244,114,182,.09)", border: "1px solid rgba(244,114,182,.2)",
                        padding: "2px 9px", borderRadius: 20
                    }}>
                        {item.category}
                    </span>
                </div>
                <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase",
                    color: lenColor, background: `rgba(${item.length === "short" ? "103,232,249" : item.length === "medium" ? "192,132,252" : "244,114,182"},.08)`,
                    border: `1px solid rgba(${item.length === "short" ? "103,232,249" : item.length === "medium" ? "192,132,252" : "244,114,182"},.18)`,
                    padding: "2px 9px", borderRadius: 20
                }}>
                    {item.length}
                </span>
            </div>

            {/* text */}
            <p style={{
                fontFamily: "'Playfair Display',serif", fontSize: 15, lineHeight: 1.8,
                color: P.text, whiteSpace: "pre-line", margin: "0 0 16px", fontStyle: "italic"
            }}>
                "{item.text}"
            </p>

            {/* copy */}
            <button className={`copy-btn${done ? " done" : ""}`} onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy caption: ${item.text.slice(0, 40)}`}
                style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 12, border: "none",
                    cursor: "pointer", fontSize: 13, fontWeight: 700, letterSpacing: ".03em",
                    background: done ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,rgba(192,132,252,.18),rgba(244,114,182,.14))",
                    color: done ? "#fff" : P.muted,
                    boxShadow: done ? "0 4px 16px rgba(16,185,129,.28)" : "none", outline: "none"
                }}>
                {done ? (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}
                        style={{ animation: "checkPop .3s ease" }}><polyline points="20 6 9 17 4 12" /></svg>Copied!</>
                ) : (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <rect x={9} y={9} width={13} height={13} rx={2} /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>Copy Caption</>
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
            background: P.card, border: `1px solid ${open ? "rgba(192,132,252,.38)" : P.border}`, borderRadius: 16,
            overflow: "hidden", marginBottom: 10, transition: "border-color .3s",
            animation: "fadeUp .5s ease both", animationDelay: `${i * .08}s`
        }}
            itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
            <meta itemProp="name" content={q} />
            <button onClick={() => setOpen(!open)} style={{
                width: "100%", background: "none", border: "none",
                padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between",
                cursor: "pointer", textAlign: "left", gap: 14, fontFamily: "'Plus Jakarta Sans',sans-serif"
            }}>
                <span style={{ fontSize: 14.5, fontWeight: 600, color: P.text, lineHeight: 1.5 }}>{q}</span>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={P.acc1} strokeWidth={2.5}
                    style={{ flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(180deg)" : "rotate(0)" }}>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            {open && <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer" style={{ padding: "0 22px 18px" }}>
                <p itemProp="text" style={{ margin: 0, fontSize: 14, lineHeight: 1.72, color: P.muted }}>{a}</p>
            </div>}
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SelfLoveCaptionsPage() {
    const { copiedId, copy } = useCopy();
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [vis, setVis] = useState(24);

    const filtered = selfLoveCaptions.filter(c => {
        const catOk = cat === "all" || c.category === cat;
        const sq = q.trim().toLowerCase();
        const qOk = !sq || c.text.toLowerCase().includes(sq) || c.category.includes(sq) || c.tags.some(t => t.includes(sq));
        return catOk && qOk;
    });
    useEffect(() => { setVis(24); }, [cat, q]);

    const jsonLd = {
        "@context": "https://schema.org", "@type": "WebPage",
        name: mainPageSEO.title, description: mainPageSEO.description,
        url: mainPageSEO.canonical, keywords: mainPageSEO.keywords,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        mainEntity: {
            "@type": "ItemList", name: "Self Love Captions for Instagram", numberOfItems: selfLoveCaptions.length,
            itemListElement: selfLoveCaptions.slice(0, 10).map((c, i) => ({
                "@type": "ListItem", position: i + 1, name: c.text.slice(0, 60).replace(/\n/g, " ")
            }))
        },
    };
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: mainFAQs.map(f => ({
            "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a }
        })),
    };

    return (
        <>
            <Head>
                <title>{mainPageSEO.title}</title>
                <meta name="description" content={mainPageSEO.description} />
                <meta name="keywords" content={mainPageSEO.keywords} />
                <link rel="canonical" href={mainPageSEO.canonical} />
                <meta property="og:title" content={mainPageSEO.title} />
                <meta property="og:description" content={mainPageSEO.description} />
                <meta property="og:url" content={mainPageSEO.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={mainPageSEO.ogImage} />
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
                        <div style={{ maxWidth: 860, margin: "0 auto" }}>

                            {/* eyebrow */}
                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px",
                                borderRadius: 50, background: "rgba(192,132,252,.09)", border: "1px solid rgba(192,132,252,.22)",
                                fontSize: 13, fontWeight: 700, color: P.acc1, letterSpacing: ".05em", marginBottom: 28,
                                animation: "pulse 3s ease-in-out infinite"
                            }}>
                                <span>💜</span><span>Self Love Captions for Instagram — Free Copy</span><span>✨</span>
                            </div>

                            {/* H1 */}
                            <h1 style={{
                                fontFamily: "'Playfair Display',serif", fontSize: "clamp(38px,7.5vw,76px)",
                                fontWeight: 800, lineHeight: 1.06, margin: "0 0 22px", letterSpacing: "-.02em"
                            }}>
                                <span style={{
                                    background: `linear-gradient(135deg,${P.acc1} 0%,${P.acc2} 50%,${P.acc3} 100%)`,
                                    WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                                    backgroundSize: "200% auto", animation: "shimmerX 4s linear infinite"
                                }}>
                                    Self Love
                                </span>
                                <br />
                                <span style={{ color: "#fff" }}>Captions for Instagram</span>
                            </h1>

                            <p style={{
                                fontSize: "clamp(15px,2.4vw,18px)", lineHeight: 1.72, color: P.muted,
                                margin: "0 0 10px", maxWidth: 620, marginLeft: "auto", marginRight: "auto"
                            }}>
                                The ultimate collection of <strong style={{ color: P.faint }}>self love captions for Instagram</strong> — short, savage, aesthetic, motivational, healing &amp; funny. Copy in one click.
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 44px" }}>
                                {selfLoveCaptions.length}+ captions • 10 categories • Updated 2024 • 100% Free
                            </p>

                            {/* stats */}
                            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginBottom: 56 }}>
                                {[{ v: `${selfLoveCaptions.length}+`, l: "Captions" }, { v: "10", l: "Categories" }, { v: "Short→Long", l: "All Lengths" }, { v: "Free", l: "Always" }].map(s => (
                                    <div key={s.l} style={{
                                        background: "rgba(255,255,255,.04)", border: `1px solid ${P.border}`,
                                        borderRadius: 14, padding: "14px 22px", textAlign: "center", minWidth: 90
                                    }}>
                                        <div style={{
                                            fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 800,
                                            background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent"
                                        }}>{s.v}</div>
                                        <div style={{ fontSize: 11, color: "rgba(255,255,255,.36)", marginTop: 3, fontWeight: 500 }}>{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ── TICKER ── */}
                    <Ticker />

                    {/* ── SEO INTRO ── */}
                    <section style={{ maxWidth: 820, margin: "48px auto 0", padding: "0 20px", animation: "fadeUp .8s ease both", animationDelay: ".1s" }}>
                        <div style={{ background: P.card, border: `1px solid ${P.border}`, borderRadius: 22, padding: "28px 32px" }}>
                            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: "0 0 14px", fontStyle: "italic" }}>
                                Why Self Love Captions Matter
                            </h2>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: P.muted, margin: "0 0 12px" }}>
                                The right <strong style={{ color: P.faint }}>caption for self love on Instagram</strong> can transform a simple photo into a moment of genuine connection. Whether you need <strong style={{ color: P.faint }}>short self love captions for Instagram</strong> for a quick selfie or a deep quote for a milestone post, the words you choose tell your story.
                            </p>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: P.muted, margin: 0 }}>
                                Our collection covers every mood — <strong style={{ color: P.faint }}>savage self love captions for Instagram</strong> when you're feeling bold, healing captions when you're growing, aesthetic lines for that artsy feed, and funny captions that make people smile. Browse by category and copy in one click — no sign-up needed.
                            </p>
                        </div>
                    </section>



                    {/* ── FILTER ── */}
                    <div className="hide-scroll" style={{ maxWidth: 1200, margin: "24px auto 0", padding: "0 20px", overflowX: "auto" }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "nowrap" }}>
                            {captionCategories.map(c => {
                                const active = cat === c.id;
                                return (
                                    <button key={c.id} className="cat-pill" onClick={() => setCat(c.id)} aria-pressed={active}
                                        style={{
                                            flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                                            borderRadius: 50, border: `1px solid ${active ? "transparent" : P.border}`,
                                            background: active ? `linear-gradient(135deg,${P.acc1},${P.acc2})` : "rgba(255,255,255,.04)",
                                            color: active ? "#fff" : P.muted, fontSize: 13, fontWeight: 700, cursor: "pointer", outline: "none",
                                            boxShadow: active ? `0 4px 22px rgba(192,132,252,.35)` : "none"
                                        }}
                                        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "rgba(192,132,252,.4)"; e.currentTarget.style.color = "#fff" } }}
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
                                <p style={{ fontSize: 40, margin: "0 0 12px" }}>💜</p>
                                <p style={{ fontSize: 16 }}>No captions found. Try a different search.</p>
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
                                        background: `linear-gradient(135deg,rgba(192,132,252,.18),rgba(244,114,182,.15))`,
                                        border: `1px solid rgba(192,132,252,.32)`, color: "#fff", fontSize: 15, fontWeight: 700,
                                        cursor: "pointer", outline: "none", letterSpacing: ".03em", transition: "all .3s"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${P.acc1},${P.acc2})`; e.currentTarget.style.boxShadow = "0 8px 32px rgba(192,132,252,.4)"; e.currentTarget.style.borderColor = "transparent" }}
                                    onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg,rgba(192,132,252,.18),rgba(244,114,182,.15))"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "rgba(192,132,252,.32)" }}>
                                    Load More Captions ({filtered.length - vis} remaining)
                                </button>
                            </div>
                        )}
                    </main>

                    {/* ── HOW TO USE ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 32px", fontStyle: "italic"
                        }}>
                            How to Use Self Love Captions on Instagram
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            {[
                                { n: "01", t: "Pick your vibe", d: "Filter by Short, Savage, Aesthetic, Healing — find the caption that matches your moment or mood." },
                                { n: "02", t: "Copy in one click", d: "Hit the Copy Caption button — the text lands instantly on your clipboard, formatted and ready." },
                                { n: "03", t: "Open Instagram", d: "Go to your Instagram post or story, tap the caption field, and paste." },
                                { n: "04", t: "Add hashtags & post", d: "Add relevant hashtags like #selflove #selfcare #glowup and share your moment. ✨" },
                            ].map(s => (
                                <div key={s.n} style={{
                                    display: "flex", gap: 20, alignItems: "flex-start", background: P.card,
                                    border: `1px solid ${P.border}`, borderRadius: 16, padding: "18px 22px"
                                }}>
                                    <div style={{
                                        flexShrink: 0, width: 44, height: 44, borderRadius: 13,
                                        background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontFamily: "'DM Mono',monospace", fontSize: 13, fontWeight: 500, color: "#fff"
                                    }}>
                                        {s.n}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{s.t}</div>
                                        <div style={{ fontSize: 14, color: P.muted, lineHeight: 1.65 }}>{s.d}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── RELATED PAGES (internal links) ── */}
                    <section style={{ maxWidth: 1200, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: "clamp(20px,3.5vw,30px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 10px", fontStyle: "italic"
                        }}>
                            More Instagram Bio &amp; Caption Collections
                        </h2>
                        <p style={{ textAlign: "center", fontSize: 14, color: P.muted, margin: "0 0 28px" }}>
                            Build your complete Instagram presence — bios, shayari &amp; captions all in one place.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
                            {internalLinks.map(l => (
                                <Link key={l.href} href={l.href} className="link-card"
                                    style={{
                                        display: "block", background: P.card, border: `1px solid ${P.border}`,
                                        borderRadius: 16, padding: "18px 20px", textDecoration: "none"
                                    }}>
                                    <div style={{ fontSize: 22, marginBottom: 8 }}>{l.emoji}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{l.label}</div>
                                    <div style={{ fontSize: 12, color: P.muted, lineHeight: 1.5 }}>{l.desc}</div>
                                    <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: P.acc1 }}>
                                        Explore →
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* ── RELATED CAPTION PAGES ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <div style={{
                            background: "rgba(192,132,252,.06)", border: "1px solid rgba(192,132,252,.18)",
                            borderRadius: 22, padding: "28px 32px"
                        }}>
                            <h2 style={{
                                fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "#fff",
                                margin: "0 0 8px", fontStyle: "italic"
                            }}>Looking for specific captions?</h2>
                            <p style={{ fontSize: 14, color: P.muted, margin: "0 0 18px", lineHeight: 1.65 }}>
                                We have dedicated pages for every audience — check out our{" "}
                                <Link href="/captions/self-love-captions-for-instagram-for-girl"
                                    style={{ color: P.acc1, textDecoration: "none", fontWeight: 600 }}>
                                    self love captions for girls
                                </Link>{" "}and{" "}
                                <Link href="/captions/self-love-captions-in-hindi-for-instagram"
                                    style={{ color: P.acc2, textDecoration: "none", fontWeight: 600 }}>
                                    self love captions in Hindi &amp; Punjabi
                                </Link>.
                            </p>
                            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                                {[
                                    { href: "/captions/self-love-captions-for-instagram-for-girl", label: "👑 For Girls", desc: "Short, queen & soft girl captions" },
                                    { href: "/captions/self-love-captions-in-hindi-for-instagram", label: "💜 Hindi & Punjabi", desc: "Hindi aur Punjabi self love captions" },
                                ].map(r => (
                                    <Link key={r.href} href={r.href} style={{
                                        flex: 1, minWidth: 180, background: "rgba(255,255,255,.04)",
                                        border: `1px solid ${P.border}`, borderRadius: 14, padding: "14px 18px",
                                        textDecoration: "none", transition: "all .25s", display: "block"
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(192,132,252,.4)"; e.currentTarget.style.background = "rgba(192,132,252,.08)" }}
                                        onMouseLeave={e => { e.currentTarget.style.borderColor = P.border; e.currentTarget.style.background = "rgba(255,255,255,.04)" }}>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{r.label}</div>
                                        <div style={{ fontSize: 12, color: P.muted }}>{r.desc}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ── FAQ ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 80px", padding: "0 20px" }}
                        itemScope itemType="https://schema.org/FAQPage">
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 30px", fontStyle: "italic"
                        }}>
                            Frequently Asked Questions
                        </h2>
                        {mainFAQs.map((f, i) => <Faq key={i} q={f.q} a={f.a} i={i} />)}
                    </section>

                    {/* ── FOOTER SEO ── */}
                    <footer style={{ borderTop: `1px solid ${P.border}`, padding: "44px 20px", textAlign: "center" }}>
                        <div style={{
                            fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, fontStyle: "italic",
                            background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16
                        }}>
                            BiosStyle ✨
                        </div>
                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.28)", lineHeight: 1.75, maxWidth: 580, margin: "0 auto 10px" }}>
                            Our <strong style={{ color: "rgba(255,255,255,.42)" }}>self love captions for Instagram</strong> collection is updated regularly. Short self love captions, savage self love captions for Instagram, instagram captions for self love — all free on{" "}
                            <strong style={{ color: "rgba(255,255,255,.42)" }}>BiosStyle.com</strong>.
                        </p>
                        <p style={{ fontSize: 11.5, color: "rgba(255,255,255,.18)", margin: 0 }}>
                            © {new Date().getFullYear()} BiosStyle.com — Made with 💜 for the self love era.
                        </p>
                    </footer>

                </div>
            </div>
        </>
    );
}