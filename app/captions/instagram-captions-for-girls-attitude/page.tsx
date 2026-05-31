"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { attitudeCaptionCategories, captionTips, attitudeFaqs } from "@/data/instagram-captions-for-girls";

function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button onClick={copy} aria-label="Copy caption"
            style={{ background: copied ? "linear-gradient(135deg,#06b6d4,#8b5cf6)" : "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: "0.55rem", color: copied ? "#fff" : "#9090b0", cursor: "pointer", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.04em", padding: "4px 13px", transition: "all 0.2s", whiteSpace: "nowrap", flexShrink: 0 }}>
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}

function CaptionCard({ caption }: { caption: string }) {
    return (
        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "0.85rem", padding: "0.85rem 1rem", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.55rem", transition: "border-color 0.2s, background 0.2s", lineHeight: 1.55 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,79,216,0.28)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,79,216,0.04)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.025)"; }}>
            <span style={{ color: "#e8e8f0", fontSize: "0.91rem", flex: 1 }}>{caption}</span>
            <CopyButton text={caption} />
        </div>
    );
}

export default function AttitudeCaptionsGirlsPage() {
    const [activeTab, setActiveTab] = useState(attitudeCaptionCategories[0].id);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const active = attitudeCaptionCategories.find((c) => c.id === activeTab) ?? attitudeCaptionCategories[0];
    const totalCaptions = attitudeCaptionCategories.reduce((a, c) => a + c.captions.length, 0);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Attitude Captions for Instagram for Girl – 72+ Best Captions (2026)",
        description: "Best attitude captions for Instagram for girl — savage, queen, short attitude, killing & dark captions. Copy in one click.",
        url: "https://biosstyle.com/captions/instagram-captions-for-girls-attitude",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: attitudeFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    };

    return (
        <>
            <Head>
                <title>Attitude Captions for Instagram for Girl – 72+ Captions (2026) | Copy Free</title>
                <meta name="description" content="Best attitude captions for Instagram for girl. Savage, queen energy, killing, dark & short attitude caption for Instagram for girl. 72+ bios, one-click copy." />
                <meta name="keywords" content="attitude captions for instagram for girl, attitude caption for instagram for girl, short captions for instagram for girl attitude, girls attitude caption for instagram, caption for instagram for girls attitude, captions for instagram for girls attitude, killing captions for instagram for girl" />
                <link rel="canonical" href="https://biosstyle.com/captions/instagram-captions-for-girls-attitude" />
                <meta property="og:title" content="Attitude Captions for Instagram for Girl – 72+ Best (2026)" />
                <meta property="og:description" content="Savage, queen, killing & short attitude captions for Instagram for girl. Copy in one click." />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            </Head>

            <main style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden" }}>
                <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(255,79,216,0.12) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 90% 10%, rgba(139,92,246,0.10) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 50% 98%, rgba(6,182,212,0.08) 0%, transparent 60%)" }} />

                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* breadcrumb */}
                    <nav style={{ maxWidth: "960px", margin: "0 auto", padding: "1.25rem 1.25rem 0" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", color: "#60608a" }}>
                            <Link href="/" style={{ color: "#60608a", textDecoration: "none" }}>Home</Link>
                            <span>›</span>
                            <Link href="/instagram-captions-for-girls" style={{ color: "#60608a", textDecoration: "none" }}>Instagram Captions for Girls</Link>
                            <span>›</span>
                            <span style={{ color: "#f9a8d4" }}>Attitude</span>
                        </div>
                    </nav>

                    {/* ══ HERO ══ */}
                    <section style={{ textAlign: "center", padding: "3.5rem 1.25rem 3rem", maxWidth: "820px", margin: "0 auto" }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", background: "rgba(255,79,216,0.10)", border: "1px solid rgba(255,79,216,0.25)", borderRadius: "999px", padding: "5px 18px", fontSize: "0.75rem", fontWeight: 700, color: "#f9a8d4", letterSpacing: "0.07em", marginBottom: "1.5rem", textTransform: "uppercase" }}>
                            <span>😤</span> {totalCaptions}+ Attitude Captions · Updated 2026
                        </div>

                        <h1 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(2rem, 5.5vw, 3.6rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 1.1rem" }}>
                            <span style={{ background: "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Attitude Captions</span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>for Instagram for Girl (2026)</span>
                        </h1>

                        <p style={{ color: "#8888a8", fontSize: "clamp(0.92rem, 2.3vw, 1.07rem)", lineHeight: 1.72, maxWidth: "580px", margin: "0 auto 2rem" }}>
                            The boldest collection of <strong style={{ color: "#f9a8d4" }}>attitude captions for Instagram for girls</strong> — savage, queen energy, killing captions, dark aesthetic, short attitude one-liners, and more. Every <strong style={{ color: "#f9a8d4" }}>attitude caption for Instagram for girl</strong> is copy-ready. No watering down. No apologies.
                        </p>

                        <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
                            {[{ n: `${totalCaptions}+`, l: "Attitude Captions" }, { n: "6", l: "Categories" }, { n: "1-Click", l: "Copy" }].map(({ n, l }) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.55rem", fontWeight: 900, background: "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{n}</div>
                                    <div style={{ color: "#60608a", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.04em" }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO INTRO ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.25rem", padding: "1.85rem 2rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.25rem", fontWeight: 800, margin: "0 0 0.8rem", color: "#e0e0f8" }}>What Makes an Attitude Caption for Girls Actually Work?</h2>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: "0 0 0.75rem" }}>
                                A great <strong style={{ color: "#f9a8d4" }}>attitude caption for Instagram for girl</strong> isn't aggressive — it's magnetic. The difference between an attitude caption that gets saved and one that gets ignored is specificity. "I'm the best" is forgettable. "She's not cold. She's selective ❄️" is a whole personality in five words.
                            </p>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: 0 }}>
                                Our <strong style={{ color: "#f9a8d4" }}>captions for Instagram for girls with attitude</strong> cover six distinct moods — from savage and queen energy to short punchy one-liners and killing captions. Each one is crafted to make people stop scrolling, not just nod along.
                            </p>
                        </div>
                    </section>

                    {/* ══ CAPTION LIBRARY ══ */}
                    <section id="caption-library" style={{ maxWidth: "960px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, margin: "0 0 0.45rem", letterSpacing: "-0.015em" }}>
                                {totalCaptions}+ Attitude Captions for Girls on Instagram
                            </h2>
                            <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>6 attitude styles · Click any caption to copy</p>
                        </div>

                        {/* tabs — scroll on mobile, wrap on desktop */}
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.45rem", overflowX: "auto", paddingBottom: "0.5rem", marginBottom: "1.5rem", scrollbarWidth: "none" }}>
                            {attitudeCaptionCategories.map((cat) => (
                                <button key={cat.id} onClick={() => setActiveTab(cat.id)}
                                    style={{ background: activeTab === cat.id ? "linear-gradient(135deg,#ff4fd8,#8b5cf6)" : "rgba(255,255,255,0.05)", border: activeTab === cat.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)", borderRadius: "999px", color: activeTab === cat.id ? "#fff" : "#80809a", cursor: "pointer", fontSize: "0.79rem", fontWeight: 600, padding: "0.46rem 1.05rem", whiteSpace: "nowrap", transition: "all 0.18s" }}>
                                    {cat.emoji} {cat.title}
                                </button>
                            ))}
                        </div>

                        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "1.6rem" }}>
                            <div style={{ marginBottom: "1rem" }}>
                                <h3 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 700, margin: "0 0 0.2rem", color: "#e0e0f8" }}>{active.emoji} {active.title}</h3>
                                <p style={{ color: "#505070", fontSize: "0.79rem", margin: 0 }}>{active.description} · {active.captions.length} captions</p>
                            </div>
                            {active.captions.map((c) => <CaptionCard key={c} caption={c} />)}
                        </div>

                        {/* all categories grid */}
                        <div style={{ marginTop: "2.5rem" }}>
                            <h3 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: "#d8d8f0" }}>All Attitude Caption Styles for Girls</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "0.7rem" }}>
                                {attitudeCaptionCategories.map((cat) => (
                                    <button key={cat.id} onClick={() => { setActiveTab(cat.id); document.getElementById("caption-library")?.scrollIntoView({ behavior: "smooth" }); }}
                                        style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "0.85rem", cursor: "pointer", padding: "0.9rem 1rem", textAlign: "left", transition: "border-color 0.2s, background 0.2s" }}
                                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,79,216,0.28)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,79,216,0.05)"; }}
                                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.025)"; }}>
                                        <div style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{cat.emoji}</div>
                                        <div style={{ color: "#d0d0f0", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.12rem" }}>{cat.title}</div>
                                        <div style={{ color: "#505070", fontSize: "0.71rem" }}>{cat.captions.length} captions →</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ══ TIPS (attitude-specific) ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "2rem 2.25rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 1.1rem", color: "#e0e0f8" }}>Short Attitude Captions for Instagram for Girls — When Less Hits Hardest</h2>
                            <p style={{ color: "#80809a", lineHeight: 1.78, margin: "0 0 1rem", fontSize: "0.91rem" }}>
                                The best <strong style={{ color: "#f9a8d4" }}>short captions for Instagram for girl attitude</strong> are the ones that feel like a complete thought in 5 words or fewer. They're not lazy — they're precise. 'Plot twist: I won 🎬' packs more attitude than two paragraphs of explanation ever could.
                            </p>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Killing Captions for Instagram for Girls — What They Are</h2>
                            <p style={{ color: "#80809a", lineHeight: 1.78, margin: 0, fontSize: "0.91rem" }}>
                                <strong style={{ color: "#f9a8d4" }}>Killing captions for Instagram for girl</strong> are captions that absolutely destroy the scroll — they're stunning, magnetic, and slightly intimidating. Think: 'She walked in and the room forgot to breathe 😮' or 'Dangerously pretty. Devastatingly real 🌹'. They project a presence that makes people want to follow before they've even seen your grid.
                            </p>
                        </div>
                    </section>

                    {/* ══ FAQ ══ */}
                    <section style={{ maxWidth: "780px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em" }}>
                            FAQs — Attitude Captions for Girls Instagram
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                            {attitudeFaqs.map((faq, i) => (
                                <div key={i} style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${openFaq === i ? "rgba(255,79,216,0.28)" : "rgba(255,255,255,0.07)"}`, borderRadius: "0.95rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ background: "transparent", border: "none", color: "#d8d8f0", cursor: "pointer", display: "flex", fontSize: "0.9rem", fontWeight: 700, justifyContent: "space-between", padding: "1.05rem 1.3rem", textAlign: "left", width: "100%", alignItems: "center", gap: "0.75rem" }}>
                                        <span>{faq.q}</span>
                                        <span style={{ color: "#ff4fd8", fontSize: "1.1rem", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                                    </button>
                                    {openFaq === i && <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "#70708a", fontSize: "0.86rem", lineHeight: 1.78, padding: "0.95rem 1.3rem 1.1rem" }}>{faq.a}</div>}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ INTERNAL LINKS ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.15rem", fontWeight: 800, margin: "0 0 1rem", color: "#d0d0f0" }}>More Instagram Caption Collections</h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem" }}>
                            {[{ href: "/captions/instagram-captions-for-girls", emoji: "✨", title: "All Captions for Girls", desc: "The complete 500+ collection", col: "#f9a8d4" }, { href: "/captions/instagram-captions-for-girls-traditional", emoji: "🥻", title: "Traditional Captions", desc: "Saree, lehenga, Diwali & more", col: "#fcd34d" }].map((p) => (
                                <Link key={p.href} href={p.href} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1rem", display: "block", padding: "1.1rem 1.2rem", textDecoration: "none", transition: "border-color 0.2s" }}
                                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,79,216,0.28)"; }}
                                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
                                    <div style={{ fontSize: "1.4rem", marginBottom: "0.3rem" }}>{p.emoji}</div>
                                    <div style={{ color: "#d0d0f0", fontSize: "0.88rem", fontWeight: 700, marginBottom: "0.2rem" }}>{p.title}</div>
                                    <div style={{ color: "#70708a", fontSize: "0.77rem", marginBottom: "0.35rem" }}>{p.desc}</div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}