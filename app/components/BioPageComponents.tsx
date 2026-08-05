"use client";

import { useState } from "react";
import Link from "next/link";

export type SharedBioEntry = {
    id: string;
    text: string;
    tags: string[];
};

export type SharedBioCategory = {
    id: string;
    title: string;
    description: string;
    emoji: string;
    accent: "pink" | "purple" | "cyan" | "mixed";
    bios: SharedBioEntry[];
};

const accentMap = {
    pink: {
        gradient: "from-[#ff4fd8] to-[#8b5cf6]",
        glow: "hover:shadow-[0_0_32px_rgba(255,79,216,0.35)]",
        badge: "bg-[#ff4fd8]/10 text-[#ff4fd8] border-[#ff4fd8]/20",
    },
    purple: {
        gradient: "from-[#8b5cf6] to-[#06b6d4]",
        glow: "hover:shadow-[0_0_32px_rgba(139,92,246,0.35)]",
        badge: "bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20",
    },
    cyan: {
        gradient: "from-[#06b6d4] to-[#8b5cf6]",
        glow: "hover:shadow-[0_0_32px_rgba(6,182,212,0.35)]",
        badge: "bg-[#06b6d4]/10 text-[#06b6d4] border-[#06b6d4]/20",
    },
    mixed: {
        gradient: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
        glow: "hover:shadow-[0_0_32px_rgba(139,92,246,0.35)]",
        badge: "bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20",
    },
} as const;

type UseCopyResult = {
    copiedId: string | null;
    copy: (id: string, text: string) => Promise<void>;
};

export function useCopy(timeout = 1800): UseCopyResult {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const copy = async (id: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), timeout);
        } catch {
            setCopiedId(null);
        }
    };

    return { copiedId, copy };
}

export function CopyButton({ isCopied, onCopy }: { isCopied: boolean; onCopy: () => void }) {
    return (
        <button
            type="button"
            onClick={onCopy}
            aria-label={isCopied ? "Copied bio" : "Copy bio to clipboard"}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 border ${isCopied
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
        >
            {isCopied ? "✓ Copied" : "Copy"}
        </button>
    );
}

export function BioCard({
    bio,
    accent,
    isCopied,
    onCopy,
}: {
    bio: SharedBioEntry;
    accent: SharedBioCategory["accent"];
    isCopied: boolean;
    onCopy: () => void;
}) {
    const accentStyles = accentMap[accent];

    return (
        <article
            className={`group relative flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-300 ${accentStyles.glow} hover:bg-white/[0.07] hover:border-white/[0.12]`}
            aria-label={`Bio line: ${bio.text}`}
        >
            <div className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b ${accentStyles.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <p className="text-sm leading-relaxed text-white/85 font-sans whitespace-pre-line">
                {bio.text}
            </p>
            <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                    {bio.tags.slice(0, 3).join(" • ")}
                </span>
                <CopyButton isCopied={isCopied} onCopy={onCopy} />
            </div>
        </article>
    );
}

export function CategorySection({
    category,
    copiedId,
    onCopy,
}: {
    category: SharedBioCategory;
    copiedId: string | null;
    onCopy: (id: string, text: string) => void;
}) {
    const accentStyles = accentMap[category.accent];
    const [expanded, setExpanded] = useState(false);
    const visibleBios = expanded ? category.bios : category.bios.slice(0, 6);

    return (
        <section id={category.id} aria-labelledby={`cat-heading-${category.id}`} className="scroll-mt-24">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                <span
                    className={`mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${accentStyles.gradient} text-lg shadow-lg`}
                    aria-hidden="true"
                >
                    {category.emoji}
                </span>

                <div>
                    <h2 id={`cat-heading-${category.id}`} className="font-display text-lg font-bold text-white leading-snug">
                        {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-white/50 leading-relaxed">
                        {category.description}
                    </p>
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                {visibleBios.map((bio) => (
                    <BioCard
                        key={bio.id}
                        bio={bio}
                        accent={category.accent}
                        isCopied={copiedId === bio.id}
                        onCopy={() => onCopy(bio.id, bio.text)}
                    />
                ))}
            </div>

            {category.bios.length > 6 && (
                <button
                    type="button"
                    onClick={() => setExpanded(!expanded)}
                    className={`mt-4 w-full rounded-2xl border py-2.5 text-sm font-semibold transition-all duration-200 ${accentStyles.badge} hover:opacity-90`}
                >
                    {expanded ? "Show Less ↑" : `Show All ${category.bios.length} ${category.title.split(" ")[0]} Bios ↓`}
                </button>
            )}
        </section>
    );
}

export const TAB_FILTERS = [
    { label: "All", value: "all" },
    { label: "🔥 Attitude", value: "attitude" },
    { label: "✨ Stylish", value: "stylish" },
    { label: "⚡ 2 Line", value: "two-line" },
    { label: "😎 Swag", value: "swag" },
    { label: "💪 Motivation", value: "motivational" },
    { label: "🇮🇳 Hindi", value: "hindi" },
    { label: "🎯 Simple", value: "simple" },
    { label: "😈 Savage", value: "savage" },
    { label: "❤️ Love", value: "love" },
];

export function FilterTabs({
    active,
    onChange,
}: {
    active: string;
    onChange: (value: string) => void;
}) {
    return (
        <nav aria-label="Filter bios by category" className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {TAB_FILTERS.map((tab) => (
                <button
                    key={tab.value}
                    type="button"
                    onClick={() => onChange(tab.value)}
                    className={`shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${active === tab.value
                            ? "bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                            : "bg-white/[0.04] text-white/60 border-white/10 hover:bg-white/[0.08] hover:text-white"
                        }`}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}

export function FAQSection({ faqItems }: { faqItems: { id: string; question: string; answer: string }[] }) {
    const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

    return (
        <section aria-labelledby="faq-heading" className="mt-16">
            <h2 id="faq-heading" className="font-display text-2xl font-bold text-white mb-6">
                Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-3">
                {faqItems.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                        <div key={item.id} className="rounded-2xl border border-white/[0.07] bg-white/[0.04] overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                                className="w-full flex items-center justify-between px-5 py-4 text-left"
                                aria-expanded={isOpen}
                                aria-controls={`${item.id}-panel`}
                            >
                                <span className="text-sm font-semibold text-white/90">{item.question}</span>
                                <span className={`ml-3 shrink-0 text-[#8b5cf6] text-lg transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>
                                    +
                                </span>
                            </button>
                            {isOpen && (
                                <div id={`${item.id}-panel`} className="px-5 pb-5">
                                    <p className="text-sm text-white/55 leading-relaxed">{item.answer}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export function StatBadge({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col items-center gap-0.5">
            <span className="font-display text-2xl font-black text-gradient-neon">{value}</span>
            <span className="text-xs text-white/45 font-medium">{label}</span>
        </div>
    );
}

export function RelatedLinks({ relatedPages }: { relatedPages: { href: string; label: string; emoji: string }[] }) {
    return (
        <section aria-labelledby="related-heading" className="mt-16 mb-12">
            <h2 id="related-heading" className="font-display text-xl font-bold text-white mb-5">
                More Bio Collections
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {relatedPages.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4 text-xs font-semibold text-white/70 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.12] transition-all duration-200"
                    >
                        <span className="mr-2">{link.emoji}</span>
                        {link.label}
                    </Link>
                ))}
            </div>
        </section>
    );
}
