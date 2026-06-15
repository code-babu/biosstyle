"use client";

import SelfLovePage from "@/components/SelfLovePage";
import {
    hindiSelfLoveCaptions,
    hindiCategories,
    hindiPageSEO,
    hindiFAQs,
    internalLinks,
} from "@/data/Selflovedata";

const config = {
    theme: {
        bg: "#080808",
        card: "rgba(255,255,255,0.033)",
        border: "rgba(255,255,255,0.07)",
        acc1: "#fbbf24",
        acc2: "#fb923c",
        acc3: "#34d399",
        acc4: "#a78bfa",
        text: "rgba(255,255,255,0.92)",
        muted: "rgba(255,255,255,0.52)",
        faint: "rgba(255,255,255,0.22)",
    },
    showSearch: true,
    searchPlaceholder: "Search Hindi or Punjabi captions",
    pageMeta: {
        ...hindiPageSEO,
        inLanguage: ["hi", "pa"],
    },
    hero: {
        eyebrow: "Hindi & Punjabi Self Love Captions — Free",
        headline: {
            highlight: "Self Love Captions",
            suffix: "Hindi & Punjabi में",
        },
        subtitle: (
            <>
                Best <strong>self love captions in hindi for instagram</strong> — attitude, motivational, deep, funny और Punjabi (ਪੰਜਾਬੀ) captions एक जगह।
            </>
        ),
        stats: [
            { value: `${hindiSelfLoveCaptions.length}+`, label: "Captions" },
            { value: "8", label: "Categories" },
            { value: "Hindi + Punjabi", label: "Languages" },
            { value: "Free", label: "Copy करें" },
        ],
    },
    intro: {
        title: "Hindi और Punjabi self love captions for Instagram",
        paragraphs: [
            "Hindi self love captions आपकी post को ज्यादा authentic बनाते हैं।",
            "हमारी collection में attitude, motivational, deep, funny और Punjabi captions उपलब्ध हैं।",
        ],
    },
    categories: hindiCategories,
    captions: hindiSelfLoveCaptions,
    faqs: hindiFAQs,
    internalLinks,
    cardConfig: {
        bodyFontFamily: "'Noto Sans Devanagari',sans-serif",
        quoteFontFamily: "'Noto Sans Devanagari',sans-serif",
        defaultLang: "hi",
        copyButtonText: "Copy करें",
        copiedButtonText: "कॉपी किया",
        showQuoteMarks: false,
    },
    extraSections: ({ copiedId, copy, setCategory }: { copiedId: number | null; copy: (text: string, id: number) => Promise<void>; setCategory: (category: string) => void }) => {
        const punjabiCaptions = hindiSelfLoveCaptions.filter((caption) => caption.category === "punjabi");
        return (
            <>
                <section style={{ maxWidth: 920, margin: "0 auto 64px", padding: "0 20px" }}>
                    <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 22, padding: "28px 32px" }}>
                        <h2 style={{ fontFamily: "'Yeseva One',serif", fontSize: 22, fontWeight: 400, color: "#fff", margin: "0 0 18px" }}>
                            🌾 Punjabi Self Love Captions for Instagram
                        </h2>
                        <p style={{ fontFamily: "'Noto Sans Devanagari',sans-serif", fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,.72)", margin: "0 0 12px" }}>
                            ਪੰਜਾਬੀ ਵਿੱਚ self love captions — Instagram ਲਈ। Copy ਕਰੋ ਅਤੇ directly paste ਕਰੋ।
                        </p>
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,.35)", margin: "0 0 20px" }}>
                            <strong style={{ color: "#a78bfa" }}>Panjabi self love captions for instagram</strong> — {punjabiCaptions.length} captions in Gurmukhi script.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10, marginBottom: 18 }}>
                            {punjabiCaptions.slice(0, 3).map((caption) => (
                                <div key={caption.id} style={{ background: "rgba(167,139,250,.08)", border: "1px solid rgba(167,139,250,.18)", borderRadius: 14, padding: "16px" }}>
                                    <p lang="pa" style={{ fontFamily: "'Noto Sans Gurmukhi',sans-serif", fontSize: 14, lineHeight: 1.8, color: "#fff", margin: "0 0 12px", whiteSpace: "pre-line" }}>
                                        {caption.text}
                                    </p>
                                    <button onClick={() => copy(caption.text, caption.id)}
                                        style={{ background: "none", border: "none", color: copiedId === caption.id ? "#10b981" : "#a78bfa", cursor: "pointer", fontWeight: 700, fontSize: 13, padding: 0 }}>
                                        {copiedId === caption.id ? "✓ Copied!" : "Copy ਕਰੋ →"}
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setCategory("punjabi")}
                            style={{ background: "#a78bfa", color: "#080808", border: "none", borderRadius: 14, padding: "12px 20px", cursor: "pointer", fontWeight: 700 }}>
                            Show All Punjabi Captions
                        </button>
                    </div>
                </section>

                <section style={{ maxWidth: 920, margin: "0 auto 64px", padding: "0 20px" }}>
                    <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 22, padding: "28px 32px" }}>
                        <h2 style={{ fontFamily: "'Yeseva One',serif", fontSize: 22, fontWeight: 400, color: "#fff", margin: "0 0 18px" }}>
                            💡 Hindi Caption Instagram पर कैसे Use करें
                        </h2>
                        <div style={{ display: "grid", gap: 12 }}>
                            {[
                                { title: "Caption select करें", detail: "ऊपर category filter करें — attitude, motivational, short, deep, funny, या Punjabi।" },
                                { title: "Copy button दबाएं", detail: "Copy करें button click करने पर text clipboard में आ जाता है।" },
                                { title: "Instagram post करें", detail: "Instagram पर post create करें → caption field में paste करें।" },
                                { title: "Hashtags add करें", detail: "#selflove #खुदसेप्यार #selflovequotes #hindiquotes जैसे hashtags add करें।" },
                            ].map((item, index) => (
                                <div key={item.title} style={{ display: "flex", gap: 16, alignItems: "flex-start", borderBottom: index < 3 ? "1px solid rgba(255,255,255,.08)" : "none", paddingBottom: index < 3 ? 12 : 0 }}>
                                    <div style={{ flexShrink: 0, width: 34, height: 34, borderRadius: 12, background: "linear-gradient(135deg,#fbbf24,#fb923c)", display: "grid", placeItems: "center", fontWeight: 700, color: "#000" }}>
                                        {index + 1}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4, fontFamily: "'Noto Sans Devanagari',sans-serif" }}>{item.title}</div>
                                        <div style={{ fontSize: 13, color: "rgba(255,255,255,.68)", lineHeight: 1.7, fontFamily: "'Noto Sans Devanagari',sans-serif" }}>{item.detail}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </>
        );
    },
};

export default function SelfLoveHindiPage() {
    return <SelfLovePage config={config} />;
}
