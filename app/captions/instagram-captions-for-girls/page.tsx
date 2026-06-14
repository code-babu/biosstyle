"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    generalCaptionCategories,
    captionTips,
    mainFaqs,
    subPages,
} from "@/data/instagram-captions-for-girls";

// ─── Helpers ──────────────────────────────────────────────────────────────────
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
            aria-label="Copy caption"
            style={{
                background: copied ? "linear-gradient(135deg,#06b6d4,#8b5cf6)" : "rgba(255,255,255,0.06)",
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

function CaptionCard({ caption }: { caption: string }) {
    return (
        <div
            style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "0.85rem",
                padding: "0.85rem 1rem",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "0.75rem",
                marginBottom: "0.55rem",
                transition: "border-color 0.2s, background 0.2s",
                lineHeight: 1.55,
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,79,216,0.28)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,79,216,0.04)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.025)";
            }}
        >
            <span style={{ color: "#e8e8f0", fontSize: "0.91rem", flex: 1 }}>{caption}</span>
            <CopyButton text={caption} />
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function InstagramCaptionsForGirlsPage() {
    const [activeTab, setActiveTab] = useState(generalCaptionCategories[0].id);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const active = generalCaptionCategories.find((c) => c.id === activeTab) ?? generalCaptionCategories[0];
    const totalCaptions = generalCaptionCategories.reduce((a, c) => a + c.captions.length, 0);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Instagram Captions for Girls – 500+ Best Captions (2026)",
        description:
            "Best Instagram captions for girls — attitude, self love, selfie, smile, cute, aesthetic, sassy & more. 500+ captions ready to copy.",
        url: "https://www.biosstyle.com/captions/instagram-captions-for-girls",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: mainFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    };

    return (
        <>
            <Head>
                <title>Instagram Captions for Girls – 500+ Best Captions for 2026 | Copy Free</title>
                <meta
                    name="description"
                    content="500+ best Instagram captions for girls — attitude, self love, cute, smile, selfie, sassy, classy & more. Caption for Instagram for girls, ready to copy in one click."
                />
                <meta
                    name="keywords"
                    content="instagram captions for girls, caption for instagram for girls, caption for instagram girls, short captions for instagram for girl, caption for girls instagram, caption for instagram post for girls, self captions for instagram for girl, captions for girls on instagram"
                />
                <link rel="canonical" href="https://www.biosstyle.com/captions/instagram-captions-for-girls" />
                <meta property="og:title" content="Instagram Captions for Girls – 500+ Best Captions (2026)" />
                <meta property="og:description" content="500+ caption for Instagram for girls — attitude, self love, cute, aesthetic, classy, sassy & more. Copy in one click, no login." />
                <meta property="og:type" content="website" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <main style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden" }}>
                {/* ambient */}
                <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: "radial-gradient(ellipse 70% 50% at 15% 8%, rgba(255,79,216,0.11) 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 85% 5%, rgba(6,182,212,0.09) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 96%, rgba(139,92,246,0.10) 0%, transparent 60%)" }} />

                <div style={{ position: "relative", zIndex: 1 }}>

                    {/* ══ HERO ══ */}
                    <section style={{ textAlign: "center", padding: "4.5rem 1.25rem 3rem", maxWidth: "880px", margin: "0 auto" }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", background: "rgba(255,79,216,0.10)", border: "1px solid rgba(255,79,216,0.25)", borderRadius: "999px", padding: "5px 18px", fontSize: "0.75rem", fontWeight: 700, color: "#f9a8d4", letterSpacing: "0.07em", marginBottom: "1.5rem", textTransform: "uppercase" }}>
                            <span>✨</span> {totalCaptions}+ Captions · Updated 2026 · One-Click Copy
                        </div>

                        <h1 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(2.1rem, 5.5vw, 3.8rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 1.1rem" }}>
                            <span style={{ background: "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                                Instagram Captions
                            </span>
                            <br />
                            <span style={{ color: "#f0f0f8" }}>for Girls (2026)</span>
                        </h1>

                        <p style={{ color: "#8888a8", fontSize: "clamp(0.93rem, 2.3vw, 1.08rem)", lineHeight: 1.73, maxWidth: "610px", margin: "0 auto 2rem" }}>
                            The biggest collection of <strong style={{ color: "#f9a8d4" }}>Instagram captions for girls</strong> — attitude, self-love, selfie, smile, cute, aesthetic, classy, sassy, and more. Every <strong style={{ color: "#f9a8d4" }}>caption for Instagram for girls</strong> is ready to copy. No ads, no login, no fluff.
                        </p>

                        {/* stat row */}
                        <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
                            {[{ n: `${totalCaptions}+`, l: "Captions" }, { n: "13", l: "Categories" }, { n: "1-Click", l: "Copy" }].map(({ n, l }) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.55rem", fontWeight: 900, background: "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{n}</div>
                                    <div style={{ color: "#60608a", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.04em" }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SUB-PAGE CARDS — internal linking ══ */}
                    <section style={{ maxWidth: "880px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                        <p style={{ color: "#60608a", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: "0.9rem", textAlign: "center" }}>Explore Specific Categories</p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "0.85rem" }}>
                            {subPages.map((sp) => (
                                <Link key={sp.href} href={sp.href} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1.1rem", display: "block", padding: "1.3rem 1.4rem", textDecoration: "none", transition: "border-color 0.2s, transform 0.2s" }}
                                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,79,216,0.35)"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
                                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLAnchorElement).style.transform = "none"; }}>
                                    <div style={{ fontSize: "1.6rem", marginBottom: "0.4rem" }}>{sp.emoji}</div>
                                    <div style={{ color: "#e0e0f8", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.25rem" }}>{sp.title}</div>
                                    <div style={{ color: "#70708a", fontSize: "0.8rem", marginBottom: "0.5rem", lineHeight: 1.5 }}>{sp.description}</div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO INTRO ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.25rem", padding: "2rem 2.2rem" }}>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.8rem", color: "#e0e0f8" }}>
                                Why Your Instagram Caption Matters as Much as Your Photo
                            </h2>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: "0 0 0.8rem" }}>
                                A stunning photo gets the first glance. A great <strong style={{ color: "#f9a8d4" }}>Instagram caption for girls</strong> earns the follow. The caption is where your personality lives — it's the voice behind the image. The best <strong style={{ color: "#f9a8d4" }}>captions for girls on Instagram</strong> feel specific to the person posting them, not generic copy-paste text that every second account is using.
                            </p>
                            <p style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.93rem", margin: 0 }}>
                                Whether you need a <strong style={{ color: "#f9a8d4" }}>short caption for Instagram for girl</strong> selfies, a self-love caption for a personal post, an attitude line for a power photo, or a smile caption for a happy moment — this collection has {totalCaptions}+ options across 13 categories, all one click away.
                            </p>
                        </div>
                    </section>

                    {/* ══ CAPTION LIBRARY ══ */}
                    <section id="caption-library" style={{ maxWidth: "980px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                            <span style={{ display: "inline-block", background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.28)", borderRadius: "999px", padding: "4px 16px", fontSize: "0.73rem", fontWeight: 700, color: "#c4b5fd", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.65rem" }}>Caption Library</span>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.5rem, 3.5vw, 2.3rem)", fontWeight: 800, margin: "0 0 0.45rem", letterSpacing: "-0.015em" }}>
                                Best Captions for Instagram for Girls — All Moods
                            </h2>
                            <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>13 categories · Click any caption to copy instantly</p>
                        </div>

                        {/* tabs — scroll on mobile, wrap on desktop */}
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.45rem", overflowX: "auto", paddingBottom: "0.5rem", marginBottom: "1.5rem", scrollbarWidth: "none" }}>
                            {generalCaptionCategories.map((cat) => (
                                <button key={cat.id} onClick={() => setActiveTab(cat.id)} style={{ background: activeTab === cat.id ? "linear-gradient(135deg,#ff4fd8,#8b5cf6)" : "rgba(255,255,255,0.05)", border: activeTab === cat.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)", borderRadius: "999px", color: activeTab === cat.id ? "#fff" : "#80809a", cursor: "pointer", fontSize: "0.79rem", fontWeight: 600, padding: "0.46rem 1.05rem", whiteSpace: "nowrap", transition: "all 0.18s" }}>
                                    {cat.emoji} {cat.title}
                                </button>
                            ))}
                        </div>

                        {/* active category */}
                        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "1.6rem" }}>
                            <div style={{ marginBottom: "1rem" }}>
                                <h3 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 700, margin: "0 0 0.2rem", color: "#e0e0f8" }}>{active.emoji} {active.title}</h3>
                                <p style={{ color: "#505070", fontSize: "0.79rem", margin: 0 }}>{active.description} · {active.captions.length} captions</p>
                            </div>
                            {active.captions.map((c) => <CaptionCard key={c} caption={c} />)}
                        </div>

                        {/* category overview grid */}
                        <div style={{ marginTop: "2.5rem" }}>
                            <h3 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: "#d8d8f0" }}>Browse All Caption Categories for Girls</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "0.7rem" }}>
                                {generalCaptionCategories.map((cat) => (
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

                    {/* ══ TIPS ══ */}
                    <section style={{ maxWidth: "960px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em" }}>
                            How to Write the Perfect Caption for Instagram Post for Girls
                        </h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))", gap: "0.85rem" }}>
                            {captionTips.map((tip) => (
                                <div key={tip.title} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1rem", padding: "1.3rem 1.4rem" }}>
                                    <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{tip.icon}</div>
                                    <h3 style={{ color: "#e0e0f8", fontSize: "0.94rem", fontWeight: 700, margin: "0 0 0.4rem" }}>{tip.title}</h3>
                                    <p style={{ color: "#70708a", fontSize: "0.83rem", lineHeight: 1.65, margin: 0 }}>{tip.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ SEO CONTENT ══ */}
                    <section style={{ maxWidth: "820px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "2rem 2.25rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Caption for Girls Instagram — Why One Size Doesn't Fit All</h2>
                                <p style={{ color: "#80809a", lineHeight: 1.78, margin: 0, fontSize: "0.91rem" }}>
                                    A <strong style={{ color: "#f9a8d4" }}>caption for girls on Instagram</strong> works best when it's matched to the specific photo mood. A selfie caption hits differently than a travel caption. A smile caption for Instagram for girls has a completely different energy than an attitude caption. That's exactly why we've organized our collection into 13 distinct categories — so you can always find the caption that actually fits, not just the one that's generic enough to technically work.
                                </p>
                            </div>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Self Captions for Instagram for Girl — The Most Underrated Category</h2>
                                <p style={{ color: "#80809a", lineHeight: 1.78, margin: 0, fontSize: "0.91rem" }}>
                                    <strong style={{ color: "#f9a8d4" }}>Self captions for Instagram for girls</strong> — meaning self-love, self-expression, and self-portrait captions — consistently outperform other caption types in saves and shares. When a girl posts a selfie with a caption that says 'Learning to love the girl in the mirror first 🪞💕', it resonates because it's honest. Saves signal to the Instagram algorithm that content is worth showing to more people. Self-love captions save at extraordinarily high rates.
                                </p>
                            </div>
                            <div>
                                <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.65rem", color: "#e0e0f8" }}>Short Captions for Instagram for Girl — Less is More</h2>
                                <p style={{ color: "#80809a", lineHeight: 1.78, margin: "0 0 0.65rem", fontSize: "0.91rem" }}>
                                    The most viral Instagram posts often have 1–5 word captions. <strong style={{ color: "#f9a8d4" }}>Short captions for Instagram for girls</strong> like 'Main character 🎬' or 'Just a vibe ⚡' perform well because they let the photo do the heavy lifting. They feel intentional, not lazy. The key: a short caption still needs to have personality — it's concentrated, not absent.
                                </p>
                                <ul style={{ color: "#80809a", lineHeight: 1.85, margin: 0, paddingLeft: "1.15rem", fontSize: "0.91rem" }}>
                                    <li>Use short captions for: selfies, fashion posts, mirror photos, aesthetic shots</li>
                                    <li>Use longer captions for: travel, milestones, emotional posts, storytelling</li>
                                    <li>Use attitude captions for: power poses, group photos, achievement posts</li>
                                    <li>Use smile captions for: candid shots, happy moments, celebration photos</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* ══ FAQ ══ */}
                    <section style={{ maxWidth: "780px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                        <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em" }}>
                            Frequently Asked Questions
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                            {mainFaqs.map((faq, i) => (
                                <div key={i} style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${openFaq === i ? "rgba(255,79,216,0.28)" : "rgba(255,255,255,0.07)"}`, borderRadius: "0.95rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ background: "transparent", border: "none", color: "#d8d8f0", cursor: "pointer", display: "flex", fontSize: "0.9rem", fontWeight: 700, justifyContent: "space-between", padding: "1.05rem 1.3rem", textAlign: "left", width: "100%", alignItems: "center", gap: "0.75rem" }}>
                                        <span>{faq.q}</span>
                                        <span style={{ color: "#ff4fd8", fontSize: "1.1rem", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                                    </button>
                                    {openFaq === i && (
                                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "#70708a", fontSize: "0.86rem", lineHeight: 1.78, padding: "0.95rem 1.3rem 1.1rem" }}>{faq.a}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ══ FOOTER CTA ══ */}
                    <section style={{ textAlign: "center", padding: "2.5rem 1.25rem 5rem", maxWidth: "600px", margin: "0 auto" }}>
                        <div style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,79,216,0.10) 0%, transparent 70%)", borderRadius: "1.5rem", padding: "2.5rem 2rem" }}>
                            <div style={{ fontSize: "2rem", marginBottom: "0.65rem" }}>✨</div>
                            <h2 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "1.55rem", fontWeight: 800, margin: "0 0 0.7rem", letterSpacing: "-0.01em" }}>
                                Found Your{" "}
                                <span style={{ background: "linear-gradient(135deg,#ff4fd8,#8b5cf6,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                                    Perfect Caption?
                                </span>
                            </h2>
                            <p style={{ color: "#70708a", fontSize: "0.89rem", lineHeight: 1.7, margin: "0 0 1.4rem" }}>
                                Bookmark this page — we add new Instagram captions for girls every month across all moods, seasons, and styles.
                            </p>
                            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                                <Link href="/captions/instagram-captions-for-girls-attitude" style={{ background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)", border: "none", borderRadius: "0.85rem", color: "#fff", cursor: "pointer", fontSize: "0.88rem", fontWeight: 700, padding: "0.75rem 1.6rem", textDecoration: "none", display: "inline-block" }}>
                                    😤 Attitude Captions
                                </Link>
                                <Link href="/captions/instagram-captions-for-girls-traditional" style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", borderRadius: "0.85rem", color: "#fff", cursor: "pointer", fontSize: "0.88rem", fontWeight: 700, padding: "0.75rem 1.6rem", textDecoration: "none", display: "inline-block" }}>
                                    🥻 Traditional Captions
                                </Link>
                            </div>
                        </div>
                    </section>

                </div>
            </main>
        </>
    );
}