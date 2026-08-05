"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { GIRL_ATTITUDE_BIOS, GIRL_CATEGORIES, RELATED_PAGES, GIRL_ATTITUDE_FAQ, GIRL_ATTITUDE_TIPS } from "./data";

function getAccent(cat: string) {
    return { primary: "#f59e0b", glow: "rgba(245,158,11,0.22)", border: "rgba(245,158,11,0.4)" };
}

export default function SwagAttitudeClient() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set());
    const [langFilter, setLangFilter] = useState("All");
    const cardRefs = useRef<Map<number, HTMLElement>>(new Map());

    const filtered = GIRL_ATTITUDE_BIOS.filter((b: any) => {
        const catOk = activeCategory === "All" || b.category === activeCategory;
        const langOk = langFilter === "All" || b.language === langFilter;
        return catOk && langOk;
    });

    const handleCopy = useCallback((text: string, id: number) => { navigator.clipboard.writeText(text).then(() => { setCopiedId(id); setTimeout(() => setCopiedId(null), 2400); }); }, []);

    const attachCardRef = (id: number) => (el: HTMLElement | null) => {
        if (el) {
            cardRefs.current.set(id, el);
        } else {
            cardRefs.current.delete(id);
        }
    };

    useEffect(() => {
        setVisibleIds(new Set());
        const obs = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) setVisibleIds((prev) => new Set([...prev, Number((e.target as HTMLElement).dataset.id)])); }); }, { threshold: 0.07, rootMargin: "0px 0px -30px 0px" });
        cardRefs.current.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [filtered.length, activeCategory, langFilter]);

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Manrope', system-ui, sans-serif" }}>
            <header style={{ padding: "90px 20px 72px", textAlign: "center" }}>
                <h1 style={{ fontWeight: 900 }}>Swag Attitude Bio for Instagram for Girl</h1>
                <p style={{ color: "rgba(255,255,255,0.6)" }}>50+ swag attitude bios — queen, savage, baddie, boss girl.</p>
            </header>

            <main style={{ padding: "0 20px 120px" }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                    <button onClick={() => setActiveCategory("All")} style={{ padding: "8px 14px" }}>All</button>
                    {GIRL_CATEGORIES.map((c: any) => (<button key={c.id} onClick={() => setActiveCategory(c.id)} style={{ padding: "8px 14px" }}>{c.label}</button>))}
                </div>

                <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                    {(["All", "English", "Hindi", "Hinglish"]).map((l) => (<button key={l} onClick={() => setLangFilter(l)} style={{ padding: "6px 10px" }}>{l}</button>))}
                </div>

                <div className="masonry" style={{ columnGap: "1rem" }}>
                    {filtered.map((b: any) => (
                        <article key={b.id} data-id={b.id} ref={(el) => {
                            if (el) {
                                cardRefs.current.set(b.id, el);
                            } else {
                                cardRefs.current.delete(b.id);
                            }
                        }} className={`bio-card`} style={{ display: "inline-block", width: "100%", marginBottom: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 18 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                    <div style={{ fontSize: 14.5, lineHeight: 1.6 }}>{b.text}</div>
                                </div>
                                <div>
                                    <button onClick={() => handleCopy(b.text, b.id)} style={{ padding: "8px 12px", borderRadius: 10 }}>{copiedId === b.id ? 'Copied' : 'Copy'}</button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <section style={{ marginTop: 36 }}>
                    <h3>FAQ</h3>
                    <div>{GIRL_ATTITUDE_FAQ.map((f: any, i: number) => (<div key={i}><strong>{f.q}</strong><p>{f.a}</p></div>))}</div>
                </section>
            </main>
        </div>
    );
}
