"use client";

import { useState, useMemo, useRef } from "react";
import { Sparkles, Search } from "lucide-react";
import {
    CategorySection,
    FAQSection,
    useCopy,
    StatBadge,
} from "@/components/BioPageComponents";
import { heroContent, categories, symbols, fonts, faqItems } from "./data";

const accentMap: Record<string, "pink" | "purple" | "cyan" | "mixed"> = {
    "boys-attitude": "pink",
    "girls-aesthetic": "purple",
    "cool-stylish": "mixed",
    motivational: "cyan",
    "funny-witty": "pink",
    "aesthetic-vibes": "purple",
    "luxury-boss": "mixed",
    "short-punchy": "cyan",
};

export default function InstagramStylishBioClient() {
    const [fontInput, setFontInput] = useState("Your Name");
    const [convertedFonts, setConvertedFonts] = useState<Record<string, string>>({});
    const [searchQuery, setSearchQuery] = useState("");
    const { copiedId, copy } = useCopy(1800);
    const generatorRef = useRef<HTMLDivElement>(null);

    const styledCategories = useMemo(
        () =>
            categories.map((category) => ({
                id: category.id,
                title: category.title,
                description: category.description,
                emoji: category.emoji,
                accent: accentMap[category.id] ?? "mixed",
                bios: category.bios
                    .filter((text) =>
                        searchQuery.trim()
                            ? text.toLowerCase().includes(searchQuery.toLowerCase())
                            : true
                    )
                    .map((text, index) => ({
                        id: `${category.id}-${String(index + 1).padStart(2, "0")}`,
                        text,
                        tags: [category.id],
                    })),
            })),
        [searchQuery]
    );

    const visibleCategories = useMemo(
        () => styledCategories.filter((category) => category.bios.length > 0),
        [styledCategories]
    );

    const handleConvert = () => {
        const conversions: Record<string, string> = {};
        fonts.forEach((font) => {
            conversions[font.name] = font.convert(fontInput);
        });
        setConvertedFonts(conversions);
    };

    return (
        <div className="min-h-screen bg-[#080a12] text-white">
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pb-24">
                <header className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70">
                        <Sparkles size={16} className="text-pink-300" />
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

                <section ref={generatorRef} className="mt-10 rounded-[2rem] border border-white/10 bg-[#0d111f]/95 p-6 backdrop-blur-xl">
                    <div className="max-w-3xl">
                        <div className="relative mt-4">
                            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/40">
                                <Search size={18} />
                            </span>
                            <input
                                value={fontInput}
                                onChange={(event) => setFontInput(event.target.value)}
                                placeholder="Type text to convert into fancy fonts..."
                                className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#ff4fd8]/20"
                            />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={handleConvert}
                                className="rounded-3xl bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(139,92,246,0.24)]"
                            >
                                Generate Fonts
                            </button>
                            <button
                                type="button"
                                onClick={() => setFontInput("")}
                                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 hover:bg-white/10"
                            >
                                Clear
                            </button>
                        </div>
                    </div>

                    {Object.keys(convertedFonts).length > 0 && (
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {Object.entries(convertedFonts).map(([name, converted]) => (
                                <div
                                    key={name}
                                    className="rounded-3xl border border-white/10 bg-white/5 p-5"
                                >
                                    <div className="mb-2 text-xs uppercase tracking-[0.2em] text-white/50">
                                        {name}
                                    </div>
                                    <p className="break-words text-base leading-relaxed text-white/90">{converted}</p>
                                    <button
                                        type="button"
                                        onClick={() => copy(name, converted)}
                                        className="mt-4 inline-flex items-center rounded-full bg-[#8b5cf6]/90 px-4 py-2 text-sm font-semibold text-white hover:bg-[#8b5cf6]"
                                    >
                                        {copiedId === name ? "Copied" : "Copy"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
                        <h2 className="font-semibold text-white mb-3">Decorative symbols</h2>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {symbols.map((symbol) => (
                                <button
                                    key={symbol}
                                    type="button"
                                    onClick={() => copy(symbol, symbol)}
                                    className="rounded-3xl border border-white/10 bg-[#0b0f18] p-4 text-left text-sm text-white/80 hover:border-white/20 hover:bg-white/5"
                                >
                                    <span className="block text-lg mb-2">{symbol}</span>
                                    <span className="text-xs text-white/40">Tap to copy</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mt-10 rounded-[2rem] border border-white/10 bg-[#0d111f]/95 p-6 backdrop-blur-xl">
                    <div className="mb-6 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => generatorRef.current?.scrollIntoView({ behavior: "smooth" })}
                            className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/15"
                        >
                            Back to Generator
                        </button>
                        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60">
                            Search matching stylish bios across categories
                        </span>
                    </div>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/40">
                            <Search size={18} />
                        </span>
                        <input
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search stylish bios by keyword or mood..."
                            className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#06b6d4]/20"
                        />
                    </div>
                </section>

                <section className="mt-10 space-y-10">
                    {visibleCategories.length > 0 ? (
                        visibleCategories.map((category) => (
                            <CategorySection
                                key={category.id}
                                category={category}
                                copiedId={copiedId}
                                onCopy={copy}
                            />
                        ))
                    ) : (
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-white/70">
                            No stylish bios found for that search query.
                        </div>
                    )}
                </section>

                <FAQSection faqItems={faqItems} />
            </main>
        </div>
    );
}
