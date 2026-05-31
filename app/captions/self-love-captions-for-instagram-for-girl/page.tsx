"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    girlsSelfLoveCaptions,
    girlCategories,
    girlsPageSEO,
    girlsFAQs,
    internalLinks,
    Caption,
} from "@/data/Selflovedata";

// ─── Styles ───────────────────────────────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box}
  ::selection{background:#f9a8d4;color:#1a0010}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:#080808}
  ::-webkit-scrollbar-thumb{background:rgba(249,168,212,.35);border-radius:4px}
  .hide-scroll::-webkit-scrollbar{display:none}
  .hide-scroll{-ms-overflow-style:none;scrollbar-width:none}

  @keyframes fadeUp   {from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  @keyframes floatA   {0%,100%{transform:translate(0,0)}45%{transform:translate(50px,65px)}75%{transform:translate(-25px,20px)}}
  @keyframes floatB   {0%,100%{transform:translate(0,0)}38%{transform:translate(-60px,-45px)}72%{transform:translate(40px,30px)}}
  @keyframes floatC   {0%,100%{transform:translate(0,0)}55%{transform:translate(30px,-40px)}}
  @keyframes cardIn   {from{opacity:0;transform:translateY(22px)scale(.97)}to{opacity:1;transform:translateY(0)scale(1)}}
  @keyframes shimmerX {0%{background-position:-300% center}100%{background-position:300% center}}
  @keyframes checkPop {0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
  @keyframes petalSpin{from{transform:rotate(0)scale(1)}50%{transform:rotate(180deg)scale(1.2)}to{transform:rotate(360deg)scale(1)}}
  @keyframes scanY    {0%{top:-10%}100%{top:110%}}
  @keyframes marquee  {0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
  @keyframes pulse    {0%,100%{opacity:.65}50%{opacity:1}}

  .card{transition:border-color .3s,transform .3s,box-shadow .3s}
  .card:hover{border-color:rgba(249,168,212,.5)!important;transform:translateY(-4px);box-shadow:0 28px 60px rgba(249,168,212,.12)}
  .cat-pill{transition:all .22s}
  .copy-btn{transition:all .25s}
  .copy-btn:hover:not(.done){background:linear-gradient(135deg,rgba(249,168,212,.55),rgba(196,181,253,.45))!important;color:#fff!important;box-shadow:0 6px 22px rgba(249,168,212,.3)!important}
  .link-card{transition:all .28s;text-decoration:none!important}
  .link-card:hover{border-color:rgba(249,168,212,.45)!important;background:rgba(249,168,212,.07)!important;transform:translateY(-3px)}

  @media(min-width:640px){.masonry{column-count:2!important}}
  @media(min-width:900px){.masonry{column-count:3!important}}
  @media(min-width:1200px){.masonry{column-count:4!important}}
`;

const P = {
    bg: "#080808",
    card: "rgba(255,255,255,0.033)",
    border: "rgba(255,255,255,0.07)",
    acc1: "#f9a8d4",   // rose pink
    acc2: "#c4b5fd",   // lavender
    acc3: "#6ee7b7",   // mint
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
                background: "radial-gradient(circle,rgba(249,168,212,.12) 0%,transparent 68%)", filter: "blur(55px)", animation: "floatA 22s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", top: "45%", right: "-12%", width: 520, height: 520, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(196,181,253,.1) 0%,transparent 68%)", filter: "blur(60px)", animation: "floatB 28s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-8%", left: "36%", width: 420, height: 420, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(110,231,183,.07) 0%,transparent 68%)", filter: "blur(70px)", animation: "floatC 34s ease-in-out infinite"
            }} />
            {/* subtle dot grid */}
            <div style={{
                position: "absolute", inset: 0, opacity: .018,
                backgroundImage: "radial-gradient(rgba(249,168,212,.9) 1px,transparent 1px)", backgroundSize: "32px 32px"
            }} />
            <div style={{
                position: "absolute", left: 0, right: 0, height: 3,
                background: "linear-gradient(90deg,transparent,rgba(249,168,212,.4),transparent)", animation: "scanY 10s linear infinite"
            }} />
        </div>
    );
}

// ─── Petal decoration ─────────────────────────────────────────────────────────
function PetalDeco() {
    return (
        <svg aria-hidden viewBox="0 0 120 120" width={120} height={120}
            style={{ position: "absolute", top: -30, right: -20, opacity: .06, pointerEvents: "none", animation: "petalSpin 30s linear infinite" }}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                <ellipse key={i} cx={60} cy={30} rx={10} ry={25} fill="#f9a8d4"
                    transform={`rotate(${deg} 60 60)`} />
            ))}
        </svg>
    );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
function Ticker() {
    const items = ["Self Love", "🌸", "Girl Boss", "💅", "Queen Energy", "👑", "Healing Era", "🌿", "Soft Girl", "✨", "Unbothered", "💜", "Baddie", "🔥"];
    const doubled = [...items, ...items];
    return (
        <div style={{ overflow: "hidden", borderTop: `1px solid ${P.border}`, borderBottom: `1px solid ${P.border}`, padding: "10px 0" }}>
            <div style={{ display: "flex", gap: 28, whiteSpace: "nowrap", animation: "marquee 20s linear infinite", width: "max-content" }}>
                {doubled.map((t, i) => (
                    <span key={i} style={{
                        fontSize: 12, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase",
                        color: i % 2 === 0 ? P.acc1 : P.muted, fontFamily: "monospace"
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
    return (
        <div className="card" style={{
            display: "inline-block", width: "100%", marginBottom: 14,
            background: P.card, border: `1px solid ${P.border}`, borderRadius: 20, padding: 22,
            position: "relative", overflow: "hidden",
            animation: "cardIn .48s ease both", animationDelay: `${Math.min(index * .05, .5)}s`, opacity: 0,
        }}>
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
                background: "linear-gradient(90deg,transparent,rgba(249,168,212,.65),rgba(196,181,253,.45),transparent)"
            }} />
            <PetalDeco />

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>{item.emoji}</span>
                <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                    color: P.acc1, background: "rgba(249,168,212,.09)", border: "1px solid rgba(249,168,212,.2)",
                    padding: "2px 9px", borderRadius: 20
                }}>
                    {item.category}
                </span>
                {item.length === "short" && (
                    <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase",
                        color: P.acc3, background: "rgba(110,231,183,.08)", border: "1px solid rgba(110,231,183,.2)",
                        padding: "2px 9px", borderRadius: 20
                    }}>short</span>
                )}
            </div>

            <p style={{
                fontFamily: "'Cormorant Garamond',serif", fontSize: 16, lineHeight: 1.8,
                color: P.text, whiteSpace: "pre-line", margin: "0 0 16px", fontStyle: "italic", fontWeight: 600
            }}>
                "{item.text}"
            </p>

            <button className={`copy-btn${done ? " done" : ""}`} onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy: ${item.text.slice(0, 40)}`}
                style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 12, border: "none",
                    cursor: "pointer", fontSize: 13, fontWeight: 700, letterSpacing: ".03em",
                    background: done ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,rgba(249,168,212,.18),rgba(196,181,253,.14))",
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
            background: P.card, border: `1px solid ${open ? "rgba(249,168,212,.4)" : P.border}`,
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
export default function SelfLoveGirlsPage() {
    const { copiedId, copy } = useCopy();
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [vis, setVis] = useState(24);

    const filtered = girlsSelfLoveCaptions.filter(c => {
        const catOk = cat === "all" || (cat === "short" ? c.length === "short" : c.category === cat);
        const sq = q.trim().toLowerCase();
        const qOk = !sq || c.text.toLowerCase().includes(sq) || c.category.includes(sq);
        return catOk && qOk;
    });
    useEffect(() => { setVis(24); }, [cat, q]);

    const jsonLd = {
        "@context": "https://schema.org", "@type": "WebPage",
        name: girlsPageSEO.title, description: girlsPageSEO.description,
        url: girlsPageSEO.canonical, keywords: girlsPageSEO.keywords,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        mainEntity: {
            "@type": "ItemList", name: "Self Love Captions for Instagram for Girl",
            numberOfItems: girlsSelfLoveCaptions.length,
            itemListElement: girlsSelfLoveCaptions.slice(0, 10).map((c, i) => ({
                "@type": "ListItem", position: i + 1, name: c.text.slice(0, 60).replace(/\n/g, " ")
            }))
        },
    };
    const faqSchema = {
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: girlsFAQs.map(f => ({
            "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a }
        })),
    };

    return (
        <>
            <Head>
                <title>{girlsPageSEO.title}</title>
                <meta name="description" content={girlsPageSEO.description} />
                <meta name="keywords" content={girlsPageSEO.keywords} />
                <link rel="canonical" href={girlsPageSEO.canonical} />
                <meta property="og:title" content={girlsPageSEO.title} />
                <meta property="og:description" content={girlsPageSEO.description} />
                <meta property="og:url" content={girlsPageSEO.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={girlsPageSEO.ogImage} />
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
                                background: "rgba(249,168,212,.09)", border: "1px solid rgba(249,168,212,.22)",
                                fontSize: 13, fontWeight: 700, color: P.acc1, letterSpacing: ".05em", marginBottom: 28,
                                animation: "pulse 3s ease-in-out infinite"
                            }}>
                                <span>🌸</span><span>Self Love Captions for Girls — Free Copy</span><span>💜</span>
                            </div>

                            <h1 style={{
                                fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,7vw,72px)",
                                fontWeight: 700, lineHeight: 1.06, margin: "0 0 22px", letterSpacing: "-.02em"
                            }}>
                                <span style={{
                                    background: `linear-gradient(135deg,${P.acc1} 0%,${P.acc2} 55%,${P.acc3} 100%)`,
                                    WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                                    backgroundSize: "200% auto", animation: "shimmerX 4s linear infinite", fontStyle: "italic"
                                }}>
                                    Self Love Captions
                                </span>
                                <br />
                                <span style={{ color: "#fff" }}>for Instagram for Girl</span>
                            </h1>

                            <p style={{
                                fontSize: "clamp(15px,2.4vw,18px)", lineHeight: 1.72, color: P.muted,
                                margin: "0 0 10px", maxWidth: 600, marginLeft: "auto", marginRight: "auto"
                            }}>
                                The best <strong style={{ color: P.faint }}>self love captions for Instagram for girl</strong> — short, queen energy, baddie, soft girl, healing &amp; savage. Made for her, by her.
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 20px" }}>
                                Also featuring: <Link href="/captions/self-love-captions-for-instagram" style={{ color: P.acc1, textDecoration: "none", fontWeight: 600 }}>main collection</Link> &amp; <Link href="/captions/self-love-captions-in-hindi-for-instagram" style={{ color: P.acc2, textDecoration: "none", fontWeight: 600 }}>Hindi captions</Link>
                            </p>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,.28)", margin: "0 0 44px" }}>
                                {girlsSelfLoveCaptions.length}+ captions • 9 categories • Updated 2024
                            </p>

                            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginBottom: 56 }}>
                                {[{ v: `${girlsSelfLoveCaptions.length}+`, l: "Girl Captions" }, { v: "9", l: "Moods" }, { v: "Short", l: "Included" }, { v: "Free", l: "Always" }].map(s => (
                                    <div key={s.l} style={{
                                        background: "rgba(255,255,255,.04)", border: `1px solid ${P.border}`,
                                        borderRadius: 14, padding: "14px 22px", textAlign: "center", minWidth: 90
                                    }}>
                                        <div style={{
                                            fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700,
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
                            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: "0 0 14px", fontStyle: "italic" }}>
                                Self Love Captions for Girls — Every Mood Covered
                            </h2>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: P.muted, margin: "0 0 12px" }}>
                                Whether you need <strong style={{ color: P.faint }}>short self love captions for Instagram for girl</strong> for a quick selfie, a <strong style={{ color: P.faint }}>short self-love captions for Instagram for girl</strong> with queen energy, or a deep healing caption — this collection has you covered across 9 different moods.
                            </p>
                            <p style={{ fontSize: 15, lineHeight: 1.76, color: P.muted, margin: 0 }}>
                                From soft girl aesthetic to baddie confidence, from healing to savage — every girl deserves captions that match exactly how she's feeling. Copy any caption in one click.
                            </p>
                        </div>
                    </section>

                    {/* ── SEARCH ── */}
                    {/* <div style={{ maxWidth: 520, margin: "32px auto 0", padding: "0 20px" }}>
                        <div style={{ position: "relative" }}>
                            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="rgba(249,168,212,.65)" strokeWidth={2}
                                style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }}>
                                <circle cx={11} cy={11} r={8} /><path d="m21 21-4.35-4.35" />
                            </svg>
                            <input type="search" placeholder="Search captions for girls..." value={q} onChange={e => setQ(e.target.value)}
                                style={{
                                    width: "100%", padding: "14px 20px 14px 46px", background: "rgba(255,255,255,.05)",
                                    border: `1px solid ${P.border}`, borderRadius: 14, color: "#fff", fontSize: 15, outline: "none",
                                    fontFamily: "'Plus Jakarta Sans',sans-serif", transition: "border-color .3s"
                                }}
                                onFocus={e => e.target.style.borderColor = "rgba(249,168,212,.45)"}
                                onBlur={e => e.target.style.borderColor = P.border} />
                        </div>
                    </div> */}

                    {/* ── FILTER ── */}
                    <div className="hide-scroll" style={{ maxWidth: 1200, margin: "24px auto 0", padding: "0 20px", overflowX: "auto" }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "nowrap" }}>
                            {girlCategories.map(c => {
                                const active = cat === c.id;
                                return (
                                    <button key={c.id} className="cat-pill" onClick={() => setCat(c.id)} aria-pressed={active}
                                        style={{
                                            flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                                            borderRadius: 50, border: `1px solid ${active ? "transparent" : P.border}`,
                                            background: active ? `linear-gradient(135deg,${P.acc1},${P.acc2})` : "rgba(255,255,255,.04)",
                                            color: active ? "#fff" : P.muted, fontSize: 13, fontWeight: 700, cursor: "pointer", outline: "none",
                                            boxShadow: active ? "0 4px 22px rgba(249,168,212,.35)" : "none"
                                        }}
                                        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "rgba(249,168,212,.4)"; e.currentTarget.style.color = "#fff" } }}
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
                                <p style={{ fontSize: 40, margin: "0 0 12px" }}>🌸</p>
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
                                        background: "linear-gradient(135deg,rgba(249,168,212,.18),rgba(196,181,253,.15))",
                                        border: "1px solid rgba(249,168,212,.32)", color: "#fff", fontSize: 15, fontWeight: 700,
                                        cursor: "pointer", outline: "none", transition: "all .3s"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${P.acc1},${P.acc2})`; e.currentTarget.style.boxShadow = "0 8px 32px rgba(249,168,212,.4)"; e.currentTarget.style.borderColor = "transparent" }}
                                    onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg,rgba(249,168,212,.18),rgba(196,181,253,.15))"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "rgba(249,168,212,.32)" }}>
                                    Load More ({filtered.length - vis} remaining)
                                </button>
                            </div>
                        )}
                    </main>

                    {/* ── CATEGORY SPOTLIGHT ── */}
                    <section style={{ maxWidth: 820, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(20px,3.5vw,30px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 28px", fontStyle: "italic"
                        }}>
                            Caption Mood Guide for Girls
                        </h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 12 }}>
                            {[
                                { cat: "short", emoji: "⚡", title: "Short Captions", desc: "Under 5 words — perfect for bios & reels" },
                                { cat: "queen", emoji: "👑", title: "Queen Energy", desc: "Bold, regal, unapologetically powerful" },
                                { cat: "baddie", emoji: "💅", title: "Baddie Vibes", desc: "Confidence level: 100" },
                                { cat: "soft", emoji: "🌸", title: "Soft Girl", desc: "Tender, aesthetic, romanticized life" },
                                { cat: "savage", emoji: "🔥", title: "Savage", desc: "She said what she said" },
                                { cat: "healing", emoji: "🌿", title: "Healing Era", desc: "Growing, resting, choosing herself" },
                            ].map(s => (
                                <button key={s.cat} onClick={() => { setCat(s.cat); document.getElementById("captions")?.scrollIntoView({ behavior: "smooth" }) }}
                                    style={{
                                        background: P.card, border: `1px solid ${P.border}`, borderRadius: 16, padding: "18px 20px",
                                        textAlign: "left", cursor: "pointer", transition: "all .28s", outline: "none"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(249,168,212,.4)"; e.currentTarget.style.background = "rgba(249,168,212,.06)"; e.currentTarget.style.transform = "translateY(-3px)" }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = P.border; e.currentTarget.style.background = P.card; e.currentTarget.style.transform = "translateY(0)" }}>
                                    <div style={{ fontSize: 22, marginBottom: 8 }}>{s.emoji}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{s.title}</div>
                                    <div style={{ fontSize: 12, color: P.muted, lineHeight: 1.5 }}>{s.desc}</div>
                                    <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: P.acc1 }}>Browse →</div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* ── INTERNAL LINKS ── */}
                    <section style={{ maxWidth: 1200, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(20px,3.5vw,30px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 10px", fontStyle: "italic"
                        }}>
                            More Instagram Collections
                        </h2>
                        <p style={{ textAlign: "center", fontSize: 14, color: P.muted, margin: "0 0 26px" }}>
                            Complete your Instagram presence with bios, shayari, and quotes.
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
                            fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 28px", fontStyle: "italic"
                        }}>
                            Frequently Asked Questions
                        </h2>
                        {girlsFAQs.map((f, i) => <Faq key={i} q={f.q} a={f.a} i={i} />)}
                    </section>

                    <footer style={{ borderTop: `1px solid ${P.border}`, padding: "44px 20px", textAlign: "center" }}>
                        <div style={{
                            fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, fontStyle: "italic",
                            background: `linear-gradient(135deg,${P.acc1},${P.acc2})`,
                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 14
                        }}>
                            BiosStyle 🌸
                        </div>
                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.28)", lineHeight: 1.75, maxWidth: 560, margin: "0 auto 10px" }}>
                            Our <strong style={{ color: "rgba(255,255,255,.42)" }}>self love captions for Instagram for girl</strong> are updated regularly. Short self love captions, queen energy, healing &amp; baddie captions — all free on <strong style={{ color: "rgba(255,255,255,.42)" }}>BiosStyle.com</strong>.
                        </p>

                    </footer>

                </div>
            </div>
        </>
    );
}