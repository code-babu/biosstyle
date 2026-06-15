"use client";

import { useState, useEffect, type ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import type { Caption, CaptionCategory } from "@/data/Selflovedata";

const BASE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Yeseva+One&family=Noto+Sans+Devanagari:wght@400;500;600&family=Noto+Sans+Gurmukhi:wght@400;500;600&display=swap');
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

export interface SelfLovePageTheme {
    bg: string;
    card: string;
    border: string;
    acc1: string;
    acc2: string;
    acc3: string;
    acc4?: string;
    text: string;
    muted: string;
    faint: string;
}

export interface SelfLovePageMeta {
    title: string;
    description: string;
    keywords: string;
    canonical: string;
    ogImage: string;
    inLanguage?: string[];
}

export interface SelfLoveHeroConfig {
    eyebrow: string;
    headline: {
        highlight: string;
        suffix: string;
    };
    subtitle: ReactNode;
    stats: Array<{ value: string; label: string }>;
    badgeText?: string;
}

export interface SelfLoveIntroConfig {
    title: string;
    paragraphs: ReactNode[];
}

export interface SelfLoveCardConfig {
    bodyFontFamily?: string;
    quoteFontFamily?: string;
    defaultLang?: string;
    copyButtonText?: string;
    copiedButtonText?: string;
    showQuoteMarks?: boolean;
    lengthBadgeMode?: "all" | "short-only" | "none";
}

export interface SelfLovePageConfig {
    theme: SelfLovePageTheme;
    showSearch?: boolean;
    searchPlaceholder?: string;

    pageMeta: SelfLovePageMeta;
    hero: SelfLoveHeroConfig;
    intro: SelfLoveIntroConfig;
    categories: CaptionCategory[];
    captions: Caption[];
    faqs: Array<{ q: string; a: string }>;
    internalLinks: Array<{ href: string; label: string; emoji: string; desc: string }>;
    extraSections?: (opts: { copiedId: number | null; copy: (text: string, id: number) => Promise<void>; setCategory: (category: string) => void }) => ReactNode;
    cardConfig?: SelfLoveCardConfig;
}

interface SelfLovePageProps {
    config: SelfLovePageConfig;
}

function hexToRGBA(hex: string, alpha: number) {
    const normalized = hex.replace("#", "");
    const value = normalized.length === 3
        ? normalized.split("").map(char => char + char).join("")
        : normalized.length === 6
            ? normalized
            : normalized.slice(0, 6);
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

function useCopy() {
    const [id, setId] = useState<number | null>(null);
    const copy = async (text: string, n: number) => {
        try {
            await navigator.clipboard.writeText(text);
            setId(n);
            window.setTimeout(() => setId(null), 2200);
        } catch {
            // ignore clipboard failures
        }
    };
    return { copiedId: id, copy };
}

function Bg({ theme }: { theme: SelfLovePageTheme }) {
    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden", background: theme.bg }}>
            <div style={{
                position: "absolute", top: "-16%", left: "-10%", width: 700, height: 700, borderRadius: "50%",
                background: `radial-gradient(circle,${theme.acc1}22 0%,transparent 68%)`, filter: "blur(55px)", animation: "floatA 24s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", top: "50%", right: "-14%", width: 540, height: 540, borderRadius: "50%",
                background: `radial-gradient(circle,${theme.acc2}18 0%,transparent 68%)`, filter: "blur(60px)", animation: "floatB 30s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-10%", left: "38%", width: 460, height: 460, borderRadius: "50%",
                background: `radial-gradient(circle,${theme.acc3}08 0%,transparent 68%)`, filter: "blur(70px)", animation: "floatC 36s ease-in-out infinite"
            }} />
            <div style={{
                position: "absolute", inset: 0, opacity: .02,
                backgroundImage: "linear-gradient(rgba(255,255,255,.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.7) 1px,transparent 1px)",
                backgroundSize: "72px 72px"
            }} />
            <div style={{
                position: "absolute", left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg,transparent,${theme.acc1}66,transparent)`, animation: "scanY 9s linear infinite"
            }} />
        </div>
    );
}

function Ticker({ theme, items }: { theme: SelfLovePageTheme; items: string[] }) {
    const doubled = [...items, ...items];
    return (
        <div style={{ overflow: "hidden", borderTop: `1px solid ${theme.border}`, borderBottom: `1px solid ${theme.border}`, padding: "10px 0" }}>
            <div style={{ display: "flex", gap: 28, whiteSpace: "nowrap", animation: "marquee 22s linear infinite", width: "max-content" }}>
                {doubled.map((text, index) => (
                    <span key={index} style={{
                        fontSize: 12, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase",
                        color: index % 2 === 0 ? theme.acc1 : theme.muted,
                        fontFamily: "'DM Mono',monospace"
                    }}>
                        {text}
                    </span>
                ))}
            </div>
        </div>
    );
}

function CaptionCard({
    item,
    index,
    copiedId,
    onCopy,
    theme,
    config,
}: {
    item: Caption;
    index: number;
    copiedId: number | null;
    onCopy: (text: string, id: number) => void;
    theme: SelfLovePageTheme;
    config: SelfLoveCardConfig;
}) {
    const done = copiedId === item.id;
    const isPunjabi = item.category === "punjabi";
    const bodyFontFamily = isPunjabi ? "'Noto Sans Gurmukhi',sans-serif" : config.bodyFontFamily ?? "'Playfair Display',serif";
    const quoteFontFamily = config.quoteFontFamily ?? bodyFontFamily;
    const lang = isPunjabi ? "pa" : config.defaultLang ?? "en";
    const showQuoteMarks = config.showQuoteMarks ?? true;
    const lengthBadgeMode = config.lengthBadgeMode ?? "all";
    const badgeVisible = lengthBadgeMode === "all" || (lengthBadgeMode === "short-only" && item.length === "short");
    const buttonLabel = done ? config.copiedButtonText ?? "Copied!" : config.copyButtonText ?? "Copy Caption";

    return (
        <div className="card" style={{
            display: "inline-block", width: "100%", marginBottom: 14,
            background: theme.card, border: `1px solid ${theme.border}`, borderRadius: 20, padding: 22,
            position: "relative", overflow: "hidden",
            animation: "cardIn .48s ease both", animationDelay: `${Math.min(index * .05, .5)}s`, opacity: 0,
        }}>
            <div aria-hidden style={{
                position: "absolute", top: 0, left: "20%", right: "20%", height: 1,
                background: `linear-gradient(90deg,transparent,${theme.acc1}66,${theme.acc2}44,transparent)`
            }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{item.emoji}</span>
                    <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                        color: theme.acc2, background: hexToRGBA(theme.acc2, 0.09),
                        border: `1px solid ${theme.acc2}26`, padding: "2px 9px", borderRadius: 20
                    }}>
                        {isPunjabi ? "punjabi" : item.category}
                    </span>
                </div>
                {badgeVisible && (
                    <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase",
                        color: item.length === "short" ? theme.acc3 : item.length === "medium" ? theme.acc1 : theme.acc2,
                        background: `rgba(${item.length === "short" ? "103,232,249" : item.length === "medium" ? "192,132,252" : "244,114,182"},.08)`,
                        border: `1px solid rgba(${item.length === "short" ? "103,232,249" : item.length === "medium" ? "192,132,252" : "244,114,182"},.18)`,
                        padding: "2px 9px", borderRadius: 20
                    }}>
                        {item.length}
                    </span>
                )}
            </div>
            <p lang={lang} style={{
                fontFamily: quoteFontFamily, fontSize: 15, lineHeight: 1.8,
                color: theme.text, whiteSpace: "pre-line", margin: "0 0 16px",
                fontStyle: showQuoteMarks ? "italic" : "normal", fontWeight: 600
            }}>
                {showQuoteMarks ? `"${item.text}"` : item.text}
            </p>
            <button className={`copy-btn${done ? " done" : ""}`} onClick={() => onCopy(item.text, item.id)}
                aria-label={`Copy caption: ${item.text.slice(0, 40)}`}
                style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 12, border: "none",
                    cursor: "pointer", fontSize: 13, fontWeight: 700, letterSpacing: ".03em",
                    background: done ? "linear-gradient(135deg,#10b981,#059669)" : `linear-gradient(135deg,${theme.acc1}2e,${theme.acc2}24)`,
                    color: done ? "#fff" : theme.muted,
                    boxShadow: done ? "0 4px 16px rgba(16,185,129,.28)" : "none", outline: "none"
                }}>
                {done ? (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}
                        style={{ animation: "checkPop .3s ease" }}><polyline points="20 6 9 17 4 12" /></svg>{buttonLabel}</>
                ) : (
                    <><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <rect x={9} y={9} width={13} height={13} rx={2} /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>{buttonLabel}</>
                )}
            </button>
        </div>
    );
}

function Faq({ q, a, i, theme }: { q: string; a: string; i: number; theme: SelfLovePageTheme }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{
            background: theme.card, border: `1px solid ${open ? theme.acc1 + "66" : theme.border}`,
            borderRadius: 16, overflow: "hidden", marginBottom: 10, transition: "border-color .3s",
            animation: "fadeUp .5s ease both", animationDelay: `${i * .08}s`
        }}>
            <button onClick={() => setOpen(!open)} style={{
                width: "100%", background: "none", border: "none",
                padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between",
                cursor: "pointer", textAlign: "left", gap: 14, fontFamily: "'Plus Jakarta Sans',sans-serif"
            }}>
                <span style={{ fontSize: 14.5, fontWeight: 600, color: theme.text, lineHeight: 1.5 }}>{q}</span>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={theme.acc1} strokeWidth={2.5}
                    style={{ flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(180deg)" : "rotate(0)" }}>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            {open && <div style={{ padding: "0 22px 18px" }}>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.72, color: theme.muted }}>{a}</p>
            </div>}
        </div>
    );
}

export default function SelfLovePage({ config }: SelfLovePageProps) {
    const { copiedId, copy } = useCopy();
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [vis, setVis] = useState(24);

    useEffect(() => {
        setVis(24);
    }, [cat, q, config.captions]);

    const setCategory = (category: string) => setCat(category);
    const searchValue = q.trim().toLowerCase();
    const filtered = config.captions.filter(c => {
        const categoryOk = cat === "all"
            ? true
            : cat === "short"
                ? c.length === "short"
                : c.category === cat;
        const queryOk = !searchValue
            ? true
            : c.text.toLowerCase().includes(searchValue)
            || c.category.toLowerCase().includes(searchValue)
            || c.tags.some(tag => tag.toLowerCase().includes(searchValue));
        return categoryOk && queryOk;
    });

    const jsonLd: Record<string, any> = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: config.pageMeta.title,
        description: config.pageMeta.description,
        url: config.pageMeta.canonical,
        keywords: config.pageMeta.keywords,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://www.biosstyle.com" },
        mainEntity: {
            "@type": "ItemList",
            name: config.pageMeta.title,
            numberOfItems: config.captions.length,
            itemListElement: config.captions.slice(0, 10).map((caption, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: caption.text.slice(0, 60).replace(/\n/g, " ")
            }))
        }
    };
    if (config.pageMeta.inLanguage) {
        jsonLd.inLanguage = config.pageMeta.inLanguage;
    }

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: config.faqs.map(faq => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a }
        }))
    };

    return (
        <>
            <Head>
                <title>{config.pageMeta.title}</title>
                <meta name="description" content={config.pageMeta.description} />
                <meta name="keywords" content={config.pageMeta.keywords} />
                <link rel="canonical" href={config.pageMeta.canonical} />
                <meta property="og:title" content={config.pageMeta.title} />
                <meta property="og:description" content={config.pageMeta.description} />
                <meta property="og:url" content={config.pageMeta.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={config.pageMeta.ogImage} />
                <meta name="twitter:card" content="summary_large_image" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            </Head>
            <style dangerouslySetInnerHTML={{ __html: BASE_CSS }} />
            <div style={{ position: "relative", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif" }}>
                <Bg theme={config.theme} />
                <div style={{ position: "relative", zIndex: 1 }}>
                    <section style={{ padding: "90px 20px 0", textAlign: "center", animation: "fadeUp .7s ease both" }}>
                        <div style={{ maxWidth: 860, margin: "0 auto" }}>
                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px",
                                borderRadius: 50, background: hexToRGBA(config.theme.acc1, 0.09),
                                border: `1px solid ${config.theme.acc1}22`, fontSize: 13, fontWeight: 700, color: config.theme.acc1,
                                letterSpacing: ".05em", marginBottom: 28, animation: "pulse 3s ease-in-out infinite"
                            }}>
                                <span>{config.hero.eyebrow.split(" — ")[0] || ""}</span>
                                <span>{config.hero.eyebrow}</span>
                            </div>
                            <h1 style={{
                                fontFamily: "'Playfair Display',serif", fontSize: "clamp(38px,7.5vw,76px)", fontWeight: 800,
                                lineHeight: 1.06, margin: "0 0 22px", letterSpacing: "-.02em"
                            }}>
                                <span style={{
                                    background: `linear-gradient(135deg,${config.theme.acc1} 0%,${config.theme.acc2} 50%,${config.theme.acc3} 100%)`,
                                    WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                                    backgroundSize: "200% auto", animation: "shimmerX 4s linear infinite"
                                }}>
                                    {config.hero.headline.highlight}
                                </span>
                                <br />
                                <span style={{ color: "#fff" }}>{config.hero.headline.suffix}</span>
                            </h1>
                            <div style={{ fontSize: "clamp(15px,2.4vw,18px)", lineHeight: 1.72, color: config.theme.muted, margin: "0 0 10px", maxWidth: 620, marginLeft: "auto", marginRight: "auto" }}>
                                {config.hero.subtitle}
                            </div>
                            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginBottom: 56 }}>
                                {config.hero.stats.map(stat => (
                                    <div key={stat.label} style={{
                                        background: "rgba(255,255,255,.04)", border: `1px solid ${config.theme.border}`,
                                        borderRadius: 14, padding: "14px 22px", textAlign: "center", minWidth: 90
                                    }}>
                                        <div style={{
                                            fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 800,
                                            background: `linear-gradient(135deg,${config.theme.acc1},${config.theme.acc2})`,
                                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent"
                                        }}>{stat.value}</div>
                                        <div style={{ fontSize: 11, color: "rgba(255,255,255,.36)", marginTop: 3, fontWeight: 500 }}>{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <Ticker theme={config.theme} items={["Self Love", "✨", "Healing Era", "🌿", "Glow Up", "💫", "Unapologetically Me", "🔥", "Main Character", "👑", "Unbothered", "🌙"]} />

                    <section style={{ maxWidth: 820, margin: "48px auto 0", padding: "0 20px", animation: "fadeUp .8s ease both", animationDelay: ".1s" }}>
                        <div style={{ background: config.theme.card, border: `1px solid ${config.theme.border}`, borderRadius: 22, padding: "28px 32px" }}>
                            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: "0 0 14px", fontStyle: "italic" }}>
                                {config.intro.title}
                            </h2>
                            {config.intro.paragraphs.map((paragraph, index) => (
                                <p key={index} style={{ fontSize: 15, lineHeight: 1.76, color: config.theme.muted, margin: index === config.intro.paragraphs.length - 1 ? 0 : "0 0 12px" }}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </section>

                    {config.showSearch !== false && (
                        <section style={{ maxWidth: 920, margin: "32px auto 0", padding: "0 20px", animation: "fadeUp .8s ease both", animationDelay: ".14s" }}>
                            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                                <label htmlFor="caption-search" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", borderWidth: 0 }}>
                                    Search captions
                                </label>
                                <input
                                    id="caption-search"
                                    value={q}
                                    onChange={e => setQ(e.target.value)}
                                    placeholder={config.searchPlaceholder ?? "Search captions by keyword, mood, or emoji"}
                                    style={{
                                        width: "100%", maxWidth: 760, background: config.theme.card,
                                        border: `1px solid ${config.theme.border}`, borderRadius: 18, padding: "16px 20px",
                                        color: config.theme.text, fontSize: 15, outline: "none"
                                    }}
                                />
                            </div>
                        </section>
                    )}

                    <div className="hide-scroll" style={{ maxWidth: 1200, margin: "24px auto 0", padding: "0 20px", overflowX: "auto" }}>
                        <div style={{ display: "flex", gap: 10, flexWrap: "nowrap" }}>
                            {config.categories.map(category => {
                                const active = cat === category.id;
                                return (
                                    <button key={category.id} className="cat-pill" onClick={() => setCat(category.id)} aria-pressed={active}
                                        style={{
                                            flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                                            borderRadius: 50, border: `1px solid ${active ? "transparent" : config.theme.border}`,
                                            background: active ? `linear-gradient(135deg,${config.theme.acc1},${config.theme.acc2})` : "rgba(255,255,255,.04)",
                                            color: active ? "#fff" : config.theme.muted, fontSize: 13, fontWeight: 700, cursor: "pointer", outline: "none",
                                            boxShadow: active ? `0 4px 22px rgba(192,132,252,.35)` : "none"
                                        }}
                                        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = `${config.theme.acc1}66`; e.currentTarget.style.color = "#fff" } }}
                                        onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = config.theme.border; e.currentTarget.style.color = config.theme.muted } }}>
                                        <span>{category.emoji}</span><span>{category.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <main id="captions" style={{ maxWidth: 1200, margin: "32px auto 0", padding: "0 20px 64px" }}>
                        {filtered.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "64px 20px", color: config.theme.muted }}>
                                <p style={{ fontSize: 40, margin: "0 0 12px" }}>💜</p>
                                <p style={{ fontSize: 16 }}>No captions found. Try a different filter.</p>
                            </div>
                        ) : (
                            <div className="masonry" style={{ columnCount: 1, columnGap: 14 }}>
                                {filtered.slice(0, vis).map((caption, index) => (
                                    <CaptionCard key={caption.id} item={caption} index={index} copiedId={copiedId} onCopy={copy} theme={config.theme} config={config.cardConfig ?? {}} />
                                ))}
                            </div>
                        )}
                        {vis < filtered.length && (
                            <div style={{ textAlign: "center", marginTop: 44 }}>
                                <button onClick={() => setVis(n => n + 24)}
                                    style={{
                                        padding: "14px 44px", borderRadius: 50,
                                        background: `linear-gradient(135deg,${config.theme.acc1}2e,${config.theme.acc2}24)`,
                                        border: `1px solid ${config.theme.acc1}66`, color: "#fff", fontSize: 15, fontWeight: 700,
                                        cursor: "pointer", outline: "none", letterSpacing: ".03em", transition: "all .3s"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${config.theme.acc1},${config.theme.acc2})`; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,.16)"; e.currentTarget.style.borderColor = "transparent" }}
                                    onMouseLeave={e => { e.currentTarget.style.background = `linear-gradient(135deg,${config.theme.acc1}2e,${config.theme.acc2}24)`; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = `${config.theme.acc1}66`; }}>
                                    Load More Captions ({filtered.length - vis} remaining)
                                </button>
                            </div>
                        )}
                    </main>

                    {config.extraSections?.({ copiedId, copy, setCategory })}

                    <section style={{ maxWidth: 1200, margin: "0 auto 64px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: "clamp(20px,3.5vw,30px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 10px", fontStyle: "italic"
                        }}>
                            More Instagram Collections
                        </h2>
                        <p style={{ textAlign: "center", fontSize: 14, color: config.theme.muted, margin: "0 0 26px" }}>
                            Build your complete Instagram presence with bios, shayari, and captions.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
                            {config.internalLinks.map(link => (
                                <Link key={link.href} href={link.href} className="link-card"
                                    style={{ display: "block", background: config.theme.card, border: `1px solid ${config.theme.border}`, borderRadius: 16, padding: "18px 20px", textDecoration: "none" }}>
                                    <div style={{ fontSize: 22, marginBottom: 8 }}>{link.emoji}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{link.label}</div>
                                    <div style={{ fontSize: 12, color: config.theme.muted, lineHeight: 1.5 }}>{link.desc}</div>
                                    <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: config.theme.acc1 }}>Explore →</div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <section style={{ maxWidth: 820, margin: "0 auto 80px", padding: "0 20px" }}>
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 700,
                            color: "#fff", textAlign: "center", margin: "0 0 28px", fontStyle: "italic"
                        }}>
                            Frequently Asked Questions
                        </h2>
                        {config.faqs.map((faqItem, index) => <Faq key={index} q={faqItem.q} a={faqItem.a} i={index} theme={config.theme} />)}
                    </section>

                    <footer style={{ borderTop: `1px solid ${config.theme.border}`, padding: "44px 20px", textAlign: "center" }}>
                        <div style={{
                            fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, fontStyle: "italic",
                            background: `linear-gradient(135deg,${config.theme.acc1},${config.theme.acc2})`,
                            WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16
                        }}>
                            BiosStyle ✨
                        </div>
                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.28)", lineHeight: 1.75, maxWidth: 580, margin: "0 auto 10px" }}>
                            Our <strong style={{ color: "rgba(255,255,255,.42)" }}>self love captions for Instagram</strong> collection is updated regularly. Short self love captions, savage self love captions for Instagram, instagram captions for self love — all free on <strong style={{ color: "rgba(255,255,255,.42)" }}>BiosStyle.com</strong>.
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
