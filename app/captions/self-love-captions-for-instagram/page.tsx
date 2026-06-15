"use client";

import SelfLovePage from "@/components/SelfLovePage";
import {
    selfLoveCaptions,
    captionCategories,
    mainPageSEO,
    mainFAQs,
    internalLinks,
} from "@/data/Selflovedata";

const config = {
    theme: {
        bg: "#080808",
        card: "rgba(255,255,255,0.032)",
        border: "rgba(255,255,255,0.07)",
        acc1: "#c084fc",
        acc2: "#f472b6",
        acc3: "#67e8f9",
        text: "rgba(255,255,255,0.92)",
        muted: "rgba(255,255,255,0.52)",
        faint: "rgba(255,255,255,0.22)",
    },
    showSearch: true,
    searchPlaceholder: "Search captions by keyword, mood, or emoji",
    pageMeta: mainPageSEO,
    hero: {
        eyebrow: "Self Love Captions for Instagram — Free Copy",
        headline: {
            highlight: "Self Love",
            suffix: "Captions for Instagram",
        },
        subtitle: (
            <>
                The ultimate collection of <strong>self love captions for Instagram</strong> — short, savage, aesthetic, motivational, healing & funny.
                Copy the perfect caption in one click.
            </>
        ),
        stats: [
            { value: `${selfLoveCaptions.length}+`, label: "Captions" },
            { value: "10", label: "Categories" },
            { value: "Short→Long", label: "All Lengths" },
            { value: "Free", label: "Always" },
        ],
    },
    intro: {
        title: "A caption collection made for your glow up",
        paragraphs: [
            "Browse 10 categories of self love captions crafted to fit every mood.",
            "Quickly copy the perfect line for selfies, reels, stories and captions with one click.",
        ],
    },
    categories: captionCategories,
    captions: selfLoveCaptions,
    faqs: mainFAQs,
    internalLinks,
    extraSections: ({ copiedId, copy }: { copiedId: number | null; copy: (text: string, id: number) => Promise<void> }) => (
        <section style={{ maxWidth: 920, margin: "0 auto 64px", padding: "0 20px" }}>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 22, padding: "28px 32px" }}>
                <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: "0 0 18px", fontStyle: "italic" }}>
                    How to use self love captions on Instagram
                </h2>
                <div style={{ display: "grid", gap: 14 }}>
                    {[
                        { label: "Choose your mood", text: "Filter by category to find short, savage, aesthetic, healing or funny captions." },
                        { label: "Copy in one tap", text: "Use the button on any caption card to copy the text immediately." },
                        { label: "Paste on Instagram", text: "Open Instagram and paste the caption into your post or story." },
                    ].map((item) => (
                        <div key={item.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                            <div style={{ flexShrink: 0, width: 36, height: 36, borderRadius: 14, background: "linear-gradient(135deg,#c084fc,#f472b6)", display: "grid", placeItems: "center", color: "#fff", fontWeight: 700 }}>
                                {item.label.split(" ")[0].slice(0, 2)}
                            </div>
                            <div>
                                <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{item.label}</div>
                                <div style={{ fontSize: 14, color: "rgba(255,255,255,.62)", lineHeight: 1.7 }}>{item.text}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    ),
};

export default function SelfLoveCaptionsPage() {
    return <SelfLovePage config={config} />;
}
