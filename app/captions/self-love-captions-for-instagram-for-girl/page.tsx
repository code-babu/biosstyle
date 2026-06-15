"use client";

import SelfLovePage from "@/components/SelfLovePage";
import {
    girlsSelfLoveCaptions,
    girlCategories,
    girlsPageSEO,
    girlsFAQs,
    internalLinks,
} from "@/data/Selflovedata";

const config = {
    theme: {
        bg: "#080808",
        card: "rgba(255,255,255,0.033)",
        border: "rgba(255,255,255,0.07)",
        acc1: "#f9a8d4",
        acc2: "#c4b5fd",
        acc3: "#6ee7b7",
        text: "rgba(255,255,255,0.92)",
        muted: "rgba(255,255,255,0.52)",
        faint: "rgba(255,255,255,0.22)",
    },
    pageMeta: girlsPageSEO,
    hero: {
        eyebrow: "Self Love Captions for Girls — Free Copy",
        headline: {
            highlight: "Self Love Captions",
            suffix: "for Instagram for Girl",
        },
        subtitle: (
            <>
                The best <strong>self love captions for Instagram for girl</strong> — short, queen energy, baddie, soft girl, healing & savage. Made for her, by her.
            </>
        ),
        stats: [
            { value: `${girlsSelfLoveCaptions.length}+`, label: "Girl Captions" },
            { value: "9", label: "Moods" },
            { value: "Short", label: "Included" },
            { value: "Free", label: "Always" },
        ],
    },
    intro: {
        title: "Self love captions for every girl mood",
        paragraphs: [
            "Find caption lines that match your girl energy, from queen confidence to soft girl sweetness.",
            "Copy any caption instantly and use it for selfies, reels, bios, and mood posts.",
        ],
    },
    categories: girlCategories,
    captions: girlsSelfLoveCaptions,
    faqs: girlsFAQs,
    internalLinks,
    extraSections: ({ setCategory }: { setCategory: (category: string) => void }) => (
        <section style={{ maxWidth: 920, margin: "0 auto 64px", padding: "0 20px" }}>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 22, padding: "28px 32px" }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: "0 0 18px", fontStyle: "italic" }}>
                    Caption Mood Guide for Girls
                </h2>
                <div style={{ display: "grid", gap: 12 }}>
                    {[
                        { id: "short", emoji: "⚡", title: "Short Captions", desc: "Under 5 words — perfect for bios & reels" },
                        { id: "queen", emoji: "👑", title: "Queen Energy", desc: "Bold, regal, unapologetically powerful" },
                        { id: "baddie", emoji: "💅", title: "Baddie Vibes", desc: "Confidence level: 100" },
                        { id: "soft", emoji: "🌸", title: "Soft Girl", desc: "Tender, aesthetic, romanticized life" },
                        { id: "savage", emoji: "🔥", title: "Savage", desc: "She said what she said" },
                        { id: "healing", emoji: "🌿", title: "Healing Era", desc: "Growing, resting, choosing herself" },
                    ].map((item) => (
                        <button key={item.id} onClick={() => setCategory(item.id)}
                            style={{
                                width: "100%", textAlign: "left", background: "rgba(249,168,212,.05)", border: "1px solid rgba(249,168,212,.2)", borderRadius: 16,
                                padding: "18px 20px", color: "#fff", cursor: "pointer", outline: "none"
                            }}>
                            <div style={{ fontSize: 18, marginBottom: 6 }}>{item.emoji} {item.title}</div>
                            <div style={{ fontSize: 14, color: "rgba(255,255,255,.68)", lineHeight: 1.7 }}>{item.desc}</div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    ),
};

export default function SelfLoveGirlsPage() {
    return <SelfLovePage config={config} />;
}
