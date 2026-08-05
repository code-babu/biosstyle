"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Sparkles } from "lucide-react";
import { heroContent, categories, nepaliItems, faqItems } from "./data";
import type { BioCategory } from "../../data/nepaliBioData";
import { CategorySection, FAQSection, StatBadge, useCopy } from "../../components/BioPageComponents";
import type { SharedBioCategory } from "../../components/BioPageComponents";

export default function NepaliBioClient() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const { copiedId, copy } = useCopy(1800);

    const categorySections = useMemo<SharedBioCategory[]>(() => {
        const q = searchQuery.trim().toLowerCase();
        return categories
            .map((cat: BioCategory) => ({
                id: cat.id,
                title: cat.label,
                description: cat.nepali || "",
                emoji: cat.emoji || "",
                accent: "mixed" as const,
                bios: nepaliItems
                    .filter((b) => cat.id === "all" || b.category === cat.id)
                    .filter((b) => !q || b.text.toLowerCase().includes(q) || b.tags.some((t) => t.includes(q)))
                    .map((b) => ({ id: `np-${b.id}`, text: b.text, tags: b.tags || [] })),
            }))
            .filter((c) => c.bios.length > 0);
    }, [searchQuery]);

    const visible = useMemo(() => (activeCategory === "all" ? categorySections : categorySections.filter((c: SharedBioCategory) => c.id === activeCategory)), [activeCategory, categorySections]);

    useEffect(() => setActiveCategory("all"), []);

    return (
        <div className="min-h-screen bg-[#07070a] text-white">
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pb-24">
                <header className="mb-8">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70">
                        <Sparkles size={14} className="text-cyan-300" /> {heroContent.badge}
                    </div>
                    <h1 className="font-display text-4xl font-bold mt-4">{heroContent.heading}</h1>
                    <p className="text-white/60 mt-3 max-w-3xl">{heroContent.subheading}</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                        {heroContent.stats.map((s) => (<StatBadge key={s.label} value={s.value} label={s.label} />))}
                    </div>
                </header>

                <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <button onClick={() => setActiveCategory("all")} className={`rounded-full px-4 py-2 ${activeCategory === "all" ? "bg-linear-to-r from-[#ff4fd8] to-[#8b5cf6] text-white" : "bg-white/5 text-white/70"}`}>All</button>
                        {categories.map((cat: BioCategory) => (
                            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`rounded-full px-4 py-2 ${activeCategory === cat.id ? "bg-linear-to-r from-[#ff4fd8] to-[#8b5cf6] text-white" : "bg-white/5 text-white/70"}`}>{cat.emoji} {cat.label}</button>
                        ))}
                    </div>
                    <div className="relative max-w-2xl">
                        <span className="absolute left-4 top-3 text-white/40"><Search size={16} /></span>
                        <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search Nepali bios..." className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm" />
                    </div>
                </section>

                <section className="mt-10 space-y-10">
                    {visible.map((cat: SharedBioCategory) => (
                        <CategorySection key={cat.id} category={cat} copiedId={copiedId} onCopy={copy} />
                    ))}
                </section>

                <FAQSection faqItems={faqItems} />
            </main>
        </div>
    );
}
