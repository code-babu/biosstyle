"use client";

import { useState, useMemo } from "react";
import { Search, Sparkles } from "lucide-react";
import { FAQSection, useCopy, CategorySection, StatBadge } from "@/components/BioPageComponents";
import { heroContent, categories, shayariItems, faqItems } from "./data";

const accentMap: Record<string, "pink" | "purple" | "cyan" | "mixed"> = {
    all: "mixed",
    attitude: "pink",
    love: "purple",
    sad: "cyan",
    motivational: "mixed",
    funny: "pink",
    dosti: "purple",
    bewafa: "cyan",
    zindagi: "mixed",
};

export default function InstagramBioShayariHindiClient() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const { copiedId, copy } = useCopy(1800);

    const categorySections = useMemo(() => {
        return categories
            .map((category) => ({
                id: category.id,
                title: category.label,
                description: category.description,
                emoji: category.emoji,
                accent: accentMap[category.id] ?? "mixed",
                bios: shayariItems
                    .filter((item) => category.id === "all" || item.category === category.id)
                    .filter((item) => {
                        const query = searchQuery.trim().toLowerCase();
                        return (
                            !query ||
                            item.text.toLowerCase().includes(query) ||
                            item.emoji.includes(query) ||
                            item.mood.toLowerCase().includes(query)
                        );
                    })
                    .map((item) => ({
                        id: `shayari-${item.id}`,
                        text: item.text,
                        tags: [item.mood, item.category],
                    })),
            }))
            .filter((category) => category.bios.length > 0);
    }, [searchQuery]);

    const displayCategories = useMemo(() => {
        if (activeCategory === "all") {
            return categorySections;
        }
        return categorySections.filter((category) => category.id === activeCategory);
    }, [activeCategory, categorySections]);

    return (
        <div className="min-h-screen bg-[#09090f] text-white">
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pb-24">
                <header className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70">
                        <Sparkles size={16} className="text-cyan-300" />
                        {heroContent.badge}
                    </div>
                    <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                        {heroContent.heading}
                    </h1>
                    <p className="max-w-3xl text-sm sm:text-base text-white/70 leading-relaxed">
                        {heroContent.subheading}
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {heroContent.stats.map((stat) => (
                            <StatBadge key={stat.label} value={stat.value} label={stat.label} />
                        ))}
                    </div>
                </header>

                <section className="mt-10 rounded-[2rem] border border-white/10 bg-[#0f1420]/95 p-6 backdrop-blur-xl">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category.id
                                        ? "bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] text-white border-transparent"
                                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
                                    }`}
                            >
                                {category.emoji} {category.label}
                            </button>
                        ))}
                    </div>
                    <div className="mt-6 relative max-w-2xl">
                        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/40">
                            <Search size={18} />
                        </span>
                        <input
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search Hindi shayari by feeling, emoji, or line..."
                            className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#06b6d4]/20"
                        />
                    </div>
                </section>

                <section className="mt-10 space-y-10">
                    {displayCategories.length > 0 ? (
                        displayCategories.map((category) => (
                            <CategorySection
                                key={category.id}
                                category={category}
                                copiedId={copiedId}
                                onCopy={copy}
                            />
                        ))
                    ) : (
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-white/70">
                            No shayari matched your search. Try another keyword or mood.
                        </div>
                    )}
                </section>

                <FAQSection faqItems={faqItems} />
            </main>
        </div>
    );
}
