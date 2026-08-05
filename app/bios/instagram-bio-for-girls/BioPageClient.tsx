"use client";

import { useState, useMemo, useEffect } from "react";
import { Sparkles, Copy, Check, ChevronDown, Search } from "lucide-react";
import {
    heroContent,
    bioCategories,
    bioEntries,
    bioTips,
    faqItems,
    relatedPages,
    type BioEntry,
} from "./data";
import {
    FilterTabs,
    FAQSection,
    RelatedLinks,
    StatBadge,
    useCopy,
} from "@/components/BioPageComponents";

function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    return (
        <div className="relative w-full max-w-xl mx-auto mt-8">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/40">
                <Search size={18} />
            </span>
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Search bios by keyword, emoji, or mood..."
                className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/35 focus:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]/20"
            />
        </div>
    );
}

export default function InstagramBioForGirlsClient() {
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const { copiedId, copy } = useCopy(2000);
    const [visibleCount, setVisibleCount] = useState(12);
    const [openFaqId, setOpenFaqId] = useState(faqItems[0]?.id ?? null);

    const filteredEntries = useMemo(() => {
        let list = bioEntries;
        if (activeCategory !== "all") {
            list = list.filter((entry) => entry.category === activeCategory);
        }
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter(
                (entry) =>
                    entry.text.toLowerCase().includes(q) ||
                    entry.tags.some((tag) => tag.toLowerCase().includes(q))
            );
        }
        return list;
    }, [activeCategory, searchQuery]);

    const visibleEntries = filteredEntries.slice(0, visibleCount);
    const hasMore = visibleCount < filteredEntries.length;

    useEffect(() => {
        setVisibleCount(12);
    }, [activeCategory, searchQuery]);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
                <header className="relative overflow-hidden grain pt-16 pb-12 md:pt-24 md:pb-16">
                    <div className="pointer-events-none absolute inset-0" style={{
                        background:
                            'radial-gradient(circle at 15% 30%, rgba(255,79,216,0.12) 0%, transparent 45%), radial-gradient(circle at 85% 20%, rgba(139,92,246,0.10) 0%, transparent 45%), radial-gradient(circle at 50% 80%, rgba(6,182,212,0.08) 0%, transparent 50%)',
                    }} />
                    <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-white/60 mb-5">
                            <Sparkles size={12} className="text-neon-pink" />
                            {heroContent.badge}
                        </div>
                        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-5">
                            {heroContent.heading}
                        </h1>
                        <p className="text-base sm:text-lg text-white/60 max-w-2xl leading-relaxed mb-8">
                            {heroContent.subheading}
                        </p>
                        <div className="grid gap-4 sm:grid-cols-3 mb-10">
                            {heroContent.stats.map((stat) => (
                                <StatBadge key={stat.label} value={stat.value} label={stat.label} />
                            ))}
                        </div>
                    </div>
                </header>

                <section className="mb-10">
                    <div className="sticky top-16 z-20 rounded-3xl border border-white/10 bg-[#09090a]/95 px-4 py-5 backdrop-blur-xl shadow-2xl shadow-black/30">
                        <FilterTabs active={activeCategory} onChange={setActiveCategory} />
                        <SearchInput value={searchQuery} onChange={setSearchQuery} />
                    </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                    {visibleEntries.map((entry) => (
                        <article key={entry.id} className="group relative glass rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 hover:border-white/20 neon-border">
                            <span className="inline-flex self-start items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-white/60 capitalize tracking-wide">
                                {bioCategories.find((c) => c.id === entry.category)?.emoji}
                                {entry.category.replace("-", " ")}
                            </span>
                            <p className="font-sans text-[15px] leading-7 text-white/90 whitespace-pre-line flex-1">
                                {entry.text}
                            </p>
                            <button
                                type="button"
                                onClick={() => copy(entry.id, entry.text)}
                                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${copiedId === entry.id ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/8 hover:border-white/20'}`}
                                aria-label={copiedId === entry.id ? 'Copied!' : 'Copy bio'}
                            >
                                {copiedId === entry.id ? <><Check size={14} strokeWidth={2.5} /> Copied!</> : <><Copy size={14} strokeWidth={2} /> Copy Bio</>}
                            </button>
                        </article>
                    ))}
                </section>

                {filteredEntries.length === 0 && (
                    <div className="text-center py-20 text-white/40">
                        <p className="text-lg mb-2">No bios found for "{searchQuery}"</p>
                        <button
                            type="button"
                            onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                            className="text-neon-pink text-sm hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {hasMore && (
                    <div className="flex justify-center mt-10">
                        <button
                            type="button"
                            onClick={() => setVisibleCount((prev) => prev + 12)}
                            className="inline-flex items-center gap-2 px-8 py-3.5 glass neon-border rounded-full text-sm font-medium text-white/80 hover:text-white transition-all duration-200 cursor-pointer hover:bg-white/5"
                        >
                            Load More Bios
                            <ChevronDown size={16} />
                        </button>
                    </div>
                )}

                <section className="mt-20" aria-labelledby="how-to-write-heading">
                    <h2 id="how-to-write-heading" className="font-display text-2xl sm:text-3xl font-bold mb-3">How to Write a Stylish Instagram Bio for Girls</h2>
                    <p className="text-white/55 text-sm sm:text-base max-w-2xl mb-8 leading-relaxed">
                        A great Instagram bio for girls communicates personality in under 150 characters. Here's how to craft one that stands out — whether you want attitude, aesthetic, or a simple bio for Instagram for girls.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bioTips.map((tip) => (
                            <div key={tip.title} className="glass rounded-2xl p-5 flex gap-4">
                                <span className="text-2xl shrink-0 mt-0.5" aria-hidden="true">{tip.emoji}</span>
                                <div>
                                    <h3 className="font-display font-semibold text-[15px] text-white mb-1">{tip.title}</h3>
                                    <p className="text-sm text-white/55 leading-relaxed">{tip.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-20 max-w-3xl" aria-labelledby="article-heading">
                    <h2 id="article-heading" className="font-display text-2xl sm:text-3xl font-bold mb-6">Best Instagram Bio for Girls — Complete Guide 2025</h2>
                    <div className="space-y-5 text-[15px] text-white/60 leading-relaxed">
                        <p>
                            Your <strong className="text-white/80">Instagram bio for girls</strong> is the first thing anyone sees when they visit your profile. In 150 characters you need to communicate your personality, mood, and vibe — all before a visitor decides whether to hit follow. That's why choosing the right bio matters.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">Attitude Bio for Instagram for Girl</h3>
                        <p>
                            An <strong className="text-white/80">attitude bio for Instagram for girls</strong> projects confidence without arrogance. The best attitude bios mix a touch of sass with genuine self-belief. Lines like "Queen who doesn't need a king" or "Diamonds don't apologise for shining" have become iconic because they're assertive yet poetic. Attitude bios work especially well paired with a classy DP or a strong aesthetic feed.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">Aesthetic Instagram Bio for Girls</h3>
                        <p>
                            Aesthetic bios are the most-searched category for girls on Instagram in 2025. A great <strong className="text-white/80">aesthetic bio for Instagram for girls</strong> evokes a mood — soft, dreamy, poetic — rather than listing facts. Think "Moonchild with a golden mind 🌙 · Plant mom · poetry lover · tea drinker ✨ · Growing slowly and glowing daily." The best aesthetic bios read like a short poem.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">Simple Instagram Bio for Girls</h3>
                        <p>
                            Not every girl wants dramatic fonts or neon energy. A <strong className="text-white/80">simple Instagram bio for girls</strong> is honest and relatable — and it often performs best in engagement. "Just a girl building her dreams ☕ Coffee lover · occasional overthinker 🤍 Work in progress — that's beautiful" resonates because it's real. Simple bios are perfect for personal accounts where authenticity is the brand.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">VIP Bio for Instagram Girls</h3>
                        <p>
                            The <strong className="text-white/80">Instagram VIP bio for girls</strong> category has exploded in 2025 as more creators and influencers want their profile to communicate premium positioning. VIP bios use words like "exclusive," "self-made," "rare breed," and "level up" to signal aspiration. They work best alongside a high-quality DP and consistent theme colours.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">Instagram Bio for Girls in Hindi</h3>
                        <p>
                            With over 200 million Instagram users in India, Hindi bios are among the fastest-growing categories. A well-crafted <strong className="text-white/80">Instagram bio in Hindi for girls</strong> mixes Hinglish energy with poetic shayari or bold self-expression. "दिल से दिल्ली · चाय + किताबें · ज़िन्दगी मेरी मर्ज़ी" connects deeply with the desi audience and positions the profile as both stylish and rooted.
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">Stylish Fonts in Instagram Bio for Girls</h3>
                        <p>
                            Stylish fonts instantly make a bio visually distinctive. Instagram supports Unicode-based stylish fonts. Use cursive (𝓈𝑜𝒻𝓉 𝑔𝒾𝓇𝓁 𝑒𝓇𝒶), bold (𝗦𝗘𝗟𝗙-𝗠𝗔𝗗𝗘), small-caps (ɢʟᴏᴡɪɴɢ ɪɴ ꜱɪʟᴇɴᴄᴇ), and more. Our stylish bio collection makes it easy to copy and paste the perfect bio.
                        </p>
                    </div>
                </section>

                <FAQSection faqItems={faqItems} />
                <RelatedLinks relatedPages={relatedPages} />
            </main>
        </div>
    );
}
