"use client";

import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { CATS, QUOTES_LIST, FILTERS, FAQS, TIPS_LIST, buildStyles, catColor } from "./data";

export default function QuotesInHindiClient() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const filtered = activeFilter === "All" ? QUOTES_LIST : QUOTES_LIST.filter((q) => q.category === activeFilter);

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2000);
        });
    };

    const s = (buildStyles as any)();

    return (
        <div style={s.page}>
            <header style={s.hero}>
                <div style={s.heroBg} aria-hidden />
                <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={s.badge}><span>✦</span><span>2026 Collection</span></div>
                    <h1 style={s.h1}>Quotes in Hindi for Instagram Bio</h1>
                    <p style={s.heroSub}>खुद को express करो अपनी भाषा में। यहाँ मिलेंगे सबसे बेहतरीन <strong style={{ color: "rgba(255,255,255,0.75)" }}>bio quotes for Instagram in Hindi</strong> — attitude, love, motivational और deep — सब एक जगह।</p>
                    <div style={s.statRow}>{[{ num: `${QUOTES_LIST.length}+`, label: "Hindi Quotes" }, { num: "9", label: "Categories" }, { num: "1-Click", label: "Copy" }, { num: "100%", label: "Free" }].map((stat) => (<div key={stat.label} style={s.statItem}><div style={s.statNum}>{stat.num}</div><div style={s.statLabel}>{stat.label}</div></div>))}</div>
                </div>
            </header>

            <div style={s.divider} aria-hidden />

            <section style={s.section}>
                <div style={s.introBox}><p style={s.introText}>Instagram bio आपका पहला impression होता है — और जब वो हिंदी में हो, तो वो और भी दिल को छू जाता है। अगर आप <strong style={{ color: "#e9d5ff" }}>best quotes for Instagram bio in Hindi</strong> ढूंढ रहे हैं, तो आप सही जगह आए हैं।</p></div>

                <div style={s.filterWrap} role="tablist" aria-label="Quote categories">
                    {FILTERS.map((tab) => (
                        <button key={tab} role="tab" aria-selected={activeFilter === tab} onClick={() => setActiveFilter(tab)} style={s.filterBtn(activeFilter === tab)}>{tab}</button>
                    ))}
                </div>

                <h2 style={{ ...s.sectionTitle, marginBottom: 4 }}>{activeFilter === "All" ? "सभी Hindi Instagram Bio Quotes" : `${activeFilter} — Quotes in Hindi for Instagram Bio`}</h2>
                <p style={s.sectionSub}>{filtered.length} quotes मिले — copy करें और अपनी Instagram bio में लगाएं।</p>

                <div style={{ columnCount: 2, columnGap: "1rem" }}>
                    {filtered.map((quote) => (
                        <QuoteCard key={quote.id} quote={quote} copied={copiedId === quote.id} onCopy={() => handleCopy(quote.hindi, quote.id)} styles={s} />
                    ))}
                </div>
            </section>

            <div style={s.divider} aria-hidden />

            <section style={s.section}>
                <h2 style={s.sectionTitle}>Instagram Bio Hindi Quotes: Pro Tips</h2>
                <p style={s.sectionSub}>सही quote चुनें और अपनी bio को unforgettable बनाएं।</p>
                <div style={s.tipsGrid}>{TIPS_LIST.map((tip) => (<div key={tip.title} style={s.tipCard}><div style={{ fontSize: 24, marginBottom: 10 }}>{tip.icon}</div><div style={s.tipTitle}>{tip.title}</div><p style={s.tipText}>{tip.text}</p></div>))}</div>
            </section>

            <div style={s.divider} aria-hidden />

            <section style={s.section}>
                <h2 style={s.sectionTitle}>और Bio Collections देखें</h2>
                <p style={s.sectionSub}>Hindi quotes के अलावा इन popular Instagram bio categories को भी explore करें।</p>
                <div style={s.relatedGrid}>{CATS.map((cat) => (<Link key={cat.href} href={cat.href} style={s.relatedCard}>{cat.label}</Link>))}</div>
            </section>

            <div style={s.divider} aria-hidden />

            <section style={s.section}>
                <h2 style={s.sectionTitle}>अक्सर पूछे जाने वाले सवाल</h2>
                <p style={s.sectionSub}>Hindi Instagram bio quotes के बारे में सब कुछ।</p>
                <div>{FAQS.map((item, i) => (<div key={i} style={s.faqItem}><button style={s.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{item.q}</span><span style={{ fontSize: 18, transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)", color: "#8b5cf6", flexShrink: 0 }}>+</span></button><div style={s.faqA(openFaq === i)}><p style={{ margin: 0 }}>{item.a}</p></div></div>))}</div>
            </section>

            <style>{`@media (min-width: 768px) { .masonry-quotes { column-count: 3 !important; } } @media (min-width: 1024px) { .masonry-quotes { column-count: 4 !important; } } .quote-card:hover { border-color: rgba(139,92,246,0.4) !important; box-shadow: 0 0 32px rgba(139,92,246,0.12) !important; transform: translateY(-2px); } .copy-btn:hover { background: rgba(139,92,246,0.15) !important; border-color: rgba(139,92,246,0.4) !important; color: #c4b5fd !important; }`}</style>
        </div>
    );
}

function QuoteCard({ quote, copied, onCopy, styles: s }: any) {
    return (
        <article className="quote-card" style={s.quoteCard} itemScope itemType="https://schema.org/Quotation">
            <span style={s.quoteMark} aria-hidden>"</span>
            <p style={s.quoteHindi} itemProp="text" lang="hi">{quote.hindi}</p>
            <p style={s.quoteEnglish}>{quote.english}</p>
            <div style={s.quoteFooter}><span style={s.catBadge(quote.category)}>{quote.category}</span><button className="copy-btn" style={s.copyBtn(copied)} onClick={onCopy} aria-label={`Copy quote: ${quote.hindi}`}>{copied ? (<><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>Copied!</>) : (<><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>Copy</>)}</button></div>
        </article>
    );
}
