"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { traditionalCaptionCategories, traditionalFaqs } from "@/data/instagram-captions-for-girls";

function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button onClick={copy} aria-label="Copy caption"
            style={{ background: copied ? "linear-gradient(135deg,#f59e0b,#ef4444)" : "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: "0.55rem", color: copied ? "#fff" : "#9090b0", cursor: "pointer", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.04em", padding: "4px 13px", transition: "all 0.2s", whiteSpace: "nowrap", flexShrink: 0 }}>
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}

function CaptionCard({ caption }: { caption: string }) {
    return (
        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "0.85rem", padding: "0.85rem 1rem", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.55rem", transition: "border-color 0.2s, background 0.2s", lineHeight: 1.55 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(245,158,11,0.3)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(245,158,11,0.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.025)"; }}>
            <span style={{ color: "#e8e8f0", fontSize: "0.91rem", flex: 1 }}>{caption}</span>
            <CopyButton text={caption} />
        </div>
    );
}

export default function TraditionalCaptionsGirlsPage() {
    const [activeTab, setActiveTab] = useState(traditionalCaptionCategories[0].id);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const active = traditionalCaptionCategories.find((c) => c.id === activeTab) ?? traditionalCaptionCategories[0];
    const totalCaptions = traditionalCaptionCategories.reduce((a, c) => a + c.captions.length, 0);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Traditional Look Captions for Instagram for Girl – 96+ Captions (2026)",
        description: "Best traditional look captions for Instagram for girl. Saree, lehenga, suit, Navratri, Diwali & Eid captions. Copy in one click.",
        url: "https://biosstyle.com/captions/instagram-captions-for-girls-traditional",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: traditionalFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    };

    // warm gradient accent for this page
    const accentGrad = "linear-gradient(135deg,#f59e0b,#ef4444)";
    const accentColor = "#fcd34d";

    return (
        <>
            <Head>
                <title>Traditional Look Captions for Instagram for Girl – 96+ Captions (2026)</title>
                <meta name="description" content="Best traditional look captions for Instagram for girl. Saree, lehenga, Navratri garba, Diwali, Eid & outfit captions ready to copy. 96+ captions, one click." />
                <meta name="keywords" content="traditional look captions for instagram for girl, traditional outfit captions for instagram for girl, lehenga captions for instagram for girl, saree captions for instagram, navratri captions for instagram for girl, diwali captions for instagram for girl, outfit captions for instagram for girl, caption for suit girl for instagram, garba captions for instagram for girl, eid captions for instagram for girl, black dress caption for instagram for girl, suits captions for instagram for girl" />
                <link rel="canonical" href="https://biosstyle.com/captions/instagram-captions-for-girls-traditional" />
                <meta property="og:title" content="Traditional Look Captions for Instagram for Girl – 96+ (2026)" />
                <meta property="og:description" content="Saree, lehenga, Navratri, Diwali, Eid & outfit captions for girls on Instagram. 96+ ready to copy." />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            </Head>

            <main style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden" }}>
                {/* warm amber ambient — different from other pages */}
                <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(245,158,11,0.10) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 90% 10%, rgba(239,68,68,0.09) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 50% 98%, rgba(139,92,246,0.08) 0%, transparent 60%)" }} />

                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* breadcrumb */}
                    <nav style={{ maxWidth: "960px", margin: "0 auto", padding: "1.25rem 1.25rem 0" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", color: "#60608a" }}>
                            <Link href="/" style={{ color: "#60608a", textDecoration: "none" }}>Home</Link>
                            <span>›</span>
                            <Link href="/instagram-captions-for-girls" style={{ color: "#60608a", textDecoration: "none" }}>Instagram Captions for Girls</Link>
                            <span>›</span>
                            <span style={{ color: accentColor }}>Traditional & Outfit</span>
                        </div>
                    </nav>

                    {/* ══ HERO ══ */}
                    <section style={{ textAlign: "center", padding: "3.5rem 1.25rem 3rem", maxWidth: "820px", margin: "0 auto" }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", background: "rgba(245,158,11,0.10)", border: "1px solid rgba(245,158,11,0.28)", borderRadius: "999px", padding: "5px 18px", fontSize: "0.75rem", fontWeight: 700, color: "#fcd34d", letterSpacing: "0.07em", marginBottom: "1.5rem", textTransform: "uppercase" }}>
                            <span>🪔</span> {totalCaptions}+ Captions · Traditional & Outfit · 2026
                        </div>

                        <h1 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(2rem, 5.5vw, 3.6rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 1.1rem" }}>
                            <span style={{ background: "linear-gradient(135deg,#f59e0b 0%,#ef4444 50%,#8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Traditional Look Captions</span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>for Instagram for Girl (2026)</span>
                        </h1>

                        <p style={{ color: "#8888a8", fontSize: "clamp(0.92rem, 2.3vw, 1.07rem)", lineHeight: 1.72, maxWidth: "590px", margin: "0 auto 2rem" }}>
                            The most complete collection of <strong style={{ color: accentColor }}>traditional outfit captions for Instagram for girl</strong> — saree, lehenga, suit, Navratri garba, Diwali, Eid, black dress, and more. Every <strong style={{ color: accentColor }}>caption for traditional look for girl</strong> is copy-ready.
                        </p>

                        <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
                            {[{ n: `${totalCaptions}+`, l: "Captions" }, { n: "9", l: "Outfit Categories" }, { n: "1-Click", l: "Copy" }].map(({ n, l }) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.55rem", fontWeight: 900, background: accentGrad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{n}</div>
                                    <div style={{ color: "#60608a", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.04em" }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO INTRO ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.25rem", padding: "1.85rem 2rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.25rem", fontWeight: 800, margin: "0 0 0.8rem", color: "#e0e0f8" }}>Why Traditional Outfit Photos Need a Different Kind of Caption</h2>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: "0 0 0.75rem" }}>
                                A <strong style={{ color: accentColor }}>traditional look caption for Instagram for girl</strong> isn't just describing what you're wearing — it's honoring what the outfit represents. When you post in a saree or lehenga, the caption has a chance to connect culture, confidence, and personality in one line. The best <strong style={{ color: accentColor }}>traditional outfit captions for Instagram</strong> feel like they understand both the outfit and the woman wearing it.
                            </p>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: 0 }}>
                                From festival-specific captions like Navratri, Diwali, and Eid, to garment-specific ones for sarees, lehengas, and suits — and everyday outfit captions for any look — this page covers every traditional and outfit post a girl could need.
                            </p>
                        </div>
                    </section>

                    {/* ══ CAPTION LIBRARY ══ */}
                    <section id="caption-library" style={{ maxWidth: "960px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, margin: "0 0 0.45rem", letterSpacing: "-0.015em" }}>
                                {totalCaptions}+ Traditional & Outfit Captions for Girls
                            </h2>
                            <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>9 categories · Click any caption to copy instantly</p>
                        </div>

                        {/* tabs — scroll on mobile, wrap on desktop */}
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.45rem", overflowX: "auto", paddingBottom: "0.5rem", marginBottom: "1.5rem", scrollbarWidth: "none" }}>
                            {traditionalCaptionCategories.map((cat) => (
                                <button key={cat.id} onClick={() => setActiveTab(cat.id)}
                                    style={{ background: activeTab === cat.id ? accentGrad : "rgba(255,255,255,0.05)", border: activeTab === cat.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)", borderRadius: "999px", color: activeTab === cat.id ? "#fff" : "#80809a", cursor: "pointer", fontSize: "0.79rem", fontWeight: 600, padding: "0.46rem 1.05rem", whiteSpace: "nowrap", transition: "all 0.18s" }}>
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
                            <h3 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: "#d8d8f0" }}>Browse All Traditional Caption Categories</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "0.7rem" }}>
                                {traditionalCaptionCategories.map((cat) => (
                                    <button key={cat.id} onClick={() => { setActiveTab(cat.id); document.getElementById("caption-library")?.scrollIntoView({ behavior: "smooth" }); }}
                                        style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "0.85rem", cursor: "pointer", padding: "0.9rem 1rem", textAlign: "left", transition: "border-color 0.2s, background 0.2s" }}
                                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(245,158,11,0.3)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(245,158,11,0.06)"; }}
                                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.025)"; }}>
                                        <div style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{cat.emoji}</div>
                                        <div style={{ color: "#d0d0f0", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.12rem" }}>{cat.title}</div>
                                        <div style={{ color: "#505070", fontSize: "0.71rem" }}>{cat.captions.length} captions →</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ══ SEO CONTENT ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "2rem 2.25rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Saree Captions vs Lehenga Captions — Different Vibes</h2>
                                <p style={{ color: "#80809a", lineHeight: 1.78, margin: 0, fontSize: "0.91rem" }}>
                                    A saree photo calls for captions with elegance and heritage — 'Six yards of grace and a thousand yards of confidence 🥻✨'. A lehenga photo, especially for festivals or weddings, tends to be more celebratory and vibrant — 'She twirled and forgot every problem she had 🌀'. Matching your <strong style={{ color: accentColor }}>traditional look caption for Instagram</strong> to the specific garment makes the post feel curated, not random.
                                </p>
                            </div>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Festival Caption Strategy — Navratri, Diwali & Eid</h2>
                                <p style={{ color: "#80809a", lineHeight: 1.78, margin: 0, fontSize: "0.91rem" }}>
                                    Festival posts are among the highest-reach Instagram posts of the year. To maximize reach, post within the first hour of the festival starting, use 5–8 relevant hashtags, and use a caption that combines the personal (how you feel) with the universal (the festival spirit). Our <strong style={{ color: accentColor }}>Navratri captions for Instagram for girl</strong>, Diwali captions, and Eid captions are all written with this balance in mind.
                                </p>
                            </div>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Outfit Captions That Work for Any Look</h2>
                                <ul style={{ color: "#80809a", lineHeight: 1.85, margin: 0, paddingLeft: "1.15rem", fontSize: "0.91rem" }}>
                                    <li><strong style={{ color: accentColor }}>For ethnic wear (any):</strong> Focus on heritage, grace, and cultural pride</li>
                                    <li><strong style={{ color: accentColor }}>For black dress:</strong> Go bold — minimalist captions with maximum confidence</li>
                                    <li><strong style={{ color: accentColor }}>For festive outfits:</strong> Weave in the festival spirit — don't just describe the outfit</li>
                                    <li><strong style={{ color: accentColor }}>For suit/salwar:</strong> Simplicity + elegance — avoid over-explaining the look</li>
                                    <li><strong style={{ color: accentColor }}>General rule:</strong> The caption should make someone curious about the girl, not just the clothes</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* ══ FAQ ══ */}
                    <section style={{ maxWidth: "780px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em" }}>
                            FAQs — Traditional Captions for Instagram Girls
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                            {traditionalFaqs.map((faq, i) => (
                                <div key={i} style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${openFaq === i ? "rgba(245,158,11,0.28)" : "rgba(255,255,255,0.07)"}`, borderRadius: "0.95rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ background: "transparent", border: "none", color: "#d8d8f0", cursor: "pointer", display: "flex", fontSize: "0.9rem", fontWeight: 700, justifyContent: "space-between", padding: "1.05rem 1.3rem", textAlign: "left", width: "100%", alignItems: "center", gap: "0.75rem" }}>
                                        <span>{faq.q}</span>
                                        <span style={{ color: "#f59e0b", fontSize: "1.1rem", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                                    </button>
                                    {openFaq === i && <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "#70708a", fontSize: "0.86rem", lineHeight: 1.78, padding: "0.95rem 1.3rem 1.1rem" }}>{faq.a}</div>}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ INTERNAL LINKS ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.15rem", fontWeight: 800, margin: "0 0 1rem", color: "#d0d0f0" }}>More Instagram Caption Collections for Girls</h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem" }}>
                            {[{ href: "/captions/instagram-captions-for-girls", emoji: "✨", title: "All Captions for Girls", desc: "Complete 500+ caption library", col: "#f9a8d4" }, { href: "/captions/instagram-captions-for-girls-attitude", emoji: "😤", title: "Attitude Captions for Girls", desc: "Savage, queen & killing captions", col: "#c4b5fd" }].map((p) => (
                                <Link key={p.href} href={p.href} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1rem", display: "block", padding: "1.1rem 1.2rem", textDecoration: "none", transition: "border-color 0.2s" }}
                                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(245,158,11,0.28)"; }}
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