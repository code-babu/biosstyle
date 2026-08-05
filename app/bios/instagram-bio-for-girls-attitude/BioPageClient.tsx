"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Sparkles } from "lucide-react";
import {
    heroContent,
    bioCategories,
    bioTips,
    faqItems,
    relatedPages,
} from "./data";
import {
    CategorySection,
    FAQSection,
    RelatedLinks,
    StatBadge,
    useCopy,
} from "@/components/BioPageComponents";

export default function InstagramBioForGirlsAttitudeClient() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const { copiedId, copy } = useCopy(1800);

    const visibleCategories = useMemo(
        () =>
            activeCategory === "all"
                ? bioCategories
                : bioCategories.filter((category) => category.id === activeCategory),
        [activeCategory]
    );

    const filteredCategories = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) {
            return visibleCategories;
        }

        return visibleCategories
            .map((category) => ({
                ...category,
                bios: category.bios.filter(
                    (bio) =>
                        bio.text.toLowerCase().includes(query) ||
                        bio.tags.some((tag) => tag.toLowerCase().includes(query))
                ),
            }))
            .filter((category) => category.bios.length > 0);
    }, [searchQuery, visibleCategories]);

    useEffect(() => {
        setActiveCategory("all");
    }, []);

    return (
        <div className="min-h-screen bg-[#08080b] text-white">
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pb-24">
                <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,79,216,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(6,182,212,0.15),_transparent_35%)]" />
                    <div className="relative z-10">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70">
                            <Sparkles size={16} className="text-pink-400" />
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
                    </div>
                </header>

                <section className="mt-10 rounded-[2rem] border border-white/10 bg-[#07070b]/95 p-6 backdrop-blur-xl shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setActiveCategory("all")}
                            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === "all"
                                    ? "bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] text-white border-transparent"
                                    : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
                                }`}
                        >
                            All
                        </button>
                        {bioCategories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category.id
                                        ? "bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] text-white border-transparent"
                                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
                                    }`}
                            >
                                {category.emoji} {category.title}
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
                            placeholder="Search attitude bios by mood or keyword..."
                            className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]/20"
                        />
                    </div>
                </section>

                <section className="mt-10 space-y-10">
                    {filteredCategories.length > 0 ? (
                        filteredCategories.map((category) => (
                            <CategorySection
                                key={category.id}
                                category={category}
                                copiedId={copiedId}
                                onCopy={copy}
                            />
                        ))
                    ) : (
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-white/70">
                            No bios matched your search. Try a different keyword or category.
                        </div>
                    )}
                </section>

                <section className="mt-16 grid gap-6 lg:grid-cols-2">
                    {bioTips.slice(0, 4).map((tip) => (
                        <div key={tip.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/75">
                            <p className="text-sm font-semibold text-white">{tip.title}</p>
                            <p className="mt-2 text-sm leading-relaxed">{tip.desc}</p>
                        </div>
                    ))}
                </section>

                <FAQSection faqItems={faqItems} />
                <RelatedLinks relatedPages={relatedPages} />
            </main>
        </div>
    );
}
