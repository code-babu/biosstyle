"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { SAD_BIOS, SAD_CATEGORIES, RELATED_PAGES, SAD_BIO_FAQ, SAD_BIO_TIPS } from "./data";

function catAccent(cat: string) {
    const map: Record<string, any> = {
        Dard: { glow: "rgba(239,68,68,0.2)", border: "rgba(239,68,68,0.35)", text: "#fca5a5", bg: "rgba(239,68,68,0.1)" },
        Akela: { glow: "rgba(99,102,241,0.2)", border: "rgba(99,102,241,0.35)", text: "#c7d2fe", bg: "rgba(99,102,241,0.1)" },
    };
    return map[cat] ?? { glow: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.3)", text: "#ddd6fe", bg: "rgba(139,92,246,0.08)" };
}

function RainAmbient() {
    const drops = Array.from({ length: 18 }, (_, i) => ({
        left: `${(i * 5.8) % 100}%`,
        animationDelay: `${(i * 0.37) % 3}s`,
        animationDuration: `${2.4 + (i % 5) * 0.4}s`,
        opacity: 0.03 + (i % 4) * 0.015,
        height: `${55 + (i % 6) * 12}px`,
    }));

    return (
        <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
            {drops.map((d, i) => (
                <div key={i} style={{ position: "absolute", top: "-80px", left: d.left, width: 1, height: d.height, background: "linear-gradient(180deg, transparent, rgba(239,68,68,0.6), transparent)", animation: `rainDrop ${d.animationDuration} linear ${d.animationDelay} infinite`, opacity: d.opacity }} />
            ))}
        </div>
    );
}

export default function SadBioClient() {
    const [activeCategory, setActiveCategory] = useState<any | "All">("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered = activeCategory === "All" ? SAD_BIOS : SAD_BIOS.filter((b: any) => b.category === activeCategory);

    useEffect(() => {
        const obs = new IntersectionObserver((entries) => { entries.forEach((e) => { const id = Number((e.target as HTMLElement).dataset.id); if (e.isIntersecting) setVisibleCards((prev) => new Set([...prev, id])); }); }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
        cardRefs.current.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [filtered]);

    const handleCopy = (text: string, id: number) => { navigator.clipboard.writeText(text).then(() => { setCopiedId(id); setTimeout(() => setCopiedId(null), 2200); }); };

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif", overflowX: "hidden", position: "relative" }}>
            <span style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>sad bio for instagram in hindi</span>
            <RainAmbient />

            {/* Hero simplified */}
            <header style={{ position: "relative", padding: "88px 20px 68px", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "relative", zIndex: 2 }}>
                    <div aria-hidden style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", marginBottom: 20, display: "inline-block", filter: "drop-shadow(0 0 18px rgba(99,102,241,0.4))" }}>🌑</div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 999, padding: "6px 20px", fontSize: 12, color: "#fca5a5", marginBottom: 22, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        <span>💔</span>
                        <span>2026 Collection · {SAD_BIOS.length}+ Bios</span>
                    </div>
                    <h1 style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontSize: "clamp(2rem, 6.5vw, 4.2rem)", fontWeight: 900, lineHeight: 1.08, margin: "0 auto 22px", maxWidth: 860 }}>Sad Bio for Instagram in Hindi</h1>
                </div>
            </header>

            {/* Filters and list */}
            <main style={{ padding: "0 20px 120px", position: "relative", zIndex: 2 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                    <button onClick={() => setActiveCategory("All")} className="cat-btn" style={{ padding: "8px 14px", borderRadius: 16, background: activeCategory === "All" ? "rgba(139,92,246,0.18)" : "rgba(255,255,255,0.03)" }}>All</button>
                    {SAD_CATEGORIES.map((c: any) => (<button key={c.id} onClick={() => setActiveCategory(c.id)} className="cat-btn" style={{ padding: "8px 14px", borderRadius: 16, background: activeCategory === c.id ? "rgba(139,92,246,0.18)" : "rgba(255,255,255,0.03)" }}>{c.label}</button>))}
                </div>

                <div className="masonry" style={{ columnGap: "1rem" }}>
                    {filtered.map((bio: any, idx: number) => {
                        const isVisible = visibleCards.has(bio.id);
                        const accent = catAccent(bio.category);
                        return (
                            <div key={bio.id} data-id={bio.id} ref={(el) => {
                                if (el) {
                                    cardRefs.current.set(bio.id, el);
                                } else {
                                    cardRefs.current.delete(bio.id);
                                }
                            }} className={`bio-card ${isVisible ? "card-visible" : "card-hidden"}`} style={{ display: "inline-block", width: "100%", marginBottom: 16, background: "rgba(255,255,255,0.033)", border: `1px solid ${isVisible ? accent.border : "rgba(255,255,255,0.07)"}`, borderRadius: 16, padding: 18 }}>
                                <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "rgba(255,255,255,0.9)", whiteSpace: "pre-line", margin: 0 }}>{bio.hindi}</p>
                                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                                    <button className="copy-btn" onClick={() => { navigator.clipboard.writeText(bio.hindi).then(() => { setCopiedId(bio.id); setTimeout(() => setCopiedId(null), 2200); }); }} style={{ padding: "8px 12px", borderRadius: 10 }}>{copiedId === bio.id ? 'Copied' : 'Copy'}</button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ marginTop: 36 }}>
                    <h3 style={{ color: "#fff", fontWeight: 700 }}>अक्सर पूछे जाने वाले सवाल</h3>
                    <div style={{ marginTop: 10 }}>{SAD_BIO_FAQ.map((f: any, i: number) => (<div key={i} style={{ marginBottom: 8 }}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", textAlign: "left", padding: 12 }}>{f.q}</button>{openFaq === i && <p style={{ margin: 0 }}>{f.a}</p>}</div>))}</div>
                </div>
            </main>
        </div>
    );
}
