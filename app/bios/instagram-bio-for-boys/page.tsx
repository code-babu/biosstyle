"use client";

import { useState, } from "react";
import Head from "next/head";
import {
    pageMetadata,
    heroContent,
    allCategories,
    faqItems,
    seoIntro,
    seoTips,
    type BioCategory,
    type BioEntry,
} from "@/data/instagram-bio-for-boys";

// ─── JSON-LD structured data ──────────────────────────────────────────────────
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageMetadata.title,
    description: pageMetadata.description,
    url: pageMetadata.canonical,
    inLanguage: "en",
    dateModified: pageMetadata.lastModified,
    publisher: {
        "@type": "Organization",
        name: "BiosStyle",
        url: "https://biosstyle.com",
    },
    mainEntity: {
        "@type": "ItemList",
        name: "Instagram Bio for Boys",
        numberOfItems: 300,
        itemListElement: allCategories.map((cat, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: cat.title,
        })),
    },
};

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
};

// ─── Accent colour map ────────────────────────────────────────────────────────
const accentMap = {
    pink: {
        gradient: "from-[#ff4fd8] to-[#8b5cf6]",
        glow: "hover:shadow-[0_0_32px_rgba(255,79,216,0.35)]",
        badge: "bg-[#ff4fd8]/10 text-[#ff4fd8] border-[#ff4fd8]/20",
        pill: "bg-[#ff4fd8]/10 text-[#ff4fd8]",
    },
    purple: {
        gradient: "from-[#8b5cf6] to-[#06b6d4]",
        glow: "hover:shadow-[0_0_32px_rgba(139,92,246,0.35)]",
        badge: "bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20",
        pill: "bg-[#8b5cf6]/10 text-[#8b5cf6]",
    },
    cyan: {
        gradient: "from-[#06b6d4] to-[#8b5cf6]",
        glow: "hover:shadow-[0_0_32px_rgba(6,182,212,0.35)]",
        badge: "bg-[#06b6d4]/10 text-[#06b6d4] border-[#06b6d4]/20",
        pill: "bg-[#06b6d4]/10 text-[#06b6d4]",
    },
    mixed: {
        gradient: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
        glow: "hover:shadow-[0_0_32px_rgba(139,92,246,0.35)]",
        badge: "bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20",
        pill: "bg-[#8b5cf6]/10 text-[#8b5cf6]",
    },
};

// ─── CopyButton ───────────────────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button
            onClick={copy}
            aria-label="Copy bio to clipboard"
            className={`
        shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold
        transition-all duration-200 border
        ${copied
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }
      `}
        >
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}

// ─── BioCard ──────────────────────────────────────────────────────────────────
function BioCard({ bio, accent }: { bio: BioEntry; accent: keyof typeof accentMap }) {
    const a = accentMap[accent];
    return (
        <article
            className={`
        group relative flex items-start gap-3 rounded-2xl p-4
        bg-white/[0.04] border border-white/[0.07]
        backdrop-blur-sm transition-all duration-300
        ${a.glow}
        hover:bg-white/[0.07] hover:border-white/[0.12]
      `}
        >
            {/* neon left accent bar */}
            <div className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b ${a.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            <p className="flex-1 text-sm leading-relaxed text-white/85 font-sans whitespace-pre-line">
                {bio.text}
            </p>
            <CopyButton text={bio.text} />
        </article>
    );
}

// ─── CategorySection ──────────────────────────────────────────────────────────
function CategorySection({ category }: { category: BioCategory }) {
    const a = accentMap[category.accent];
    const [expanded, setExpanded] = useState(false);
    const visibleBios = expanded ? category.bios : category.bios.slice(0, 6);

    return (
        <section id={category.id} aria-labelledby={`cat-heading-${category.id}`} className="scroll-mt-24">
            {/* header */}
            <div className="mb-5 flex items-start gap-3">
                <span
                    className={`
            mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl
            text-lg bg-gradient-to-br ${a.gradient} shadow-lg
          `}
                    aria-hidden="true"
                >
                    {category.emoji}
                </span>
                <div>
                    <h2
                        id={`cat-heading-${category.id}`}
                        className="font-display text-lg font-bold text-white leading-snug"
                    >
                        {category.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-white/50 leading-relaxed">
                        {category.description}
                    </p>
                </div>
            </div>

            {/* bio grid */}
            <div className="grid gap-3 sm:grid-cols-2">
                {visibleBios.map((bio) => (
                    <BioCard key={bio.id} bio={bio} accent={category.accent} />
                ))}
            </div>

            {/* show more */}
            {category.bios.length > 6 && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className={`
            mt-4 w-full rounded-2xl border py-2.5 text-sm font-semibold
            transition-all duration-200
            ${a.badge} hover:opacity-90
          `}
                >
                    {expanded
                        ? "Show Less ↑"
                        : `Show All ${category.bios.length} ${category.title.split(" ")[0]} Bios ↓`}
                </button>
            )}
        </section>
    );
}

// ─── FilterTabs ───────────────────────────────────────────────────────────────
const TAB_FILTERS = [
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

function FilterTabs({
    active,
    onChange,
}: {
    active: string;
    onChange: (v: string) => void;
}) {
    return (
        <nav
            aria-label="Filter bios by category"
            className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
        >
            {TAB_FILTERS.map((tab) => (
                <button
                    key={tab.value}
                    onClick={() => onChange(tab.value)}
                    className={`
            shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold
            transition-all duration-200 whitespace-nowrap
            ${active === tab.value
                            ? "bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                            : "bg-white/[0.04] text-white/60 border-white/10 hover:bg-white/[0.08] hover:text-white"
                        }
          `}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
    const [open, setOpen] = useState<string | null>(null);
    return (
        <section aria-labelledby="faq-heading" className="mt-16">
            <h2
                id="faq-heading"
                className="font-display text-2xl font-bold text-white mb-6"
            >
                Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-3">
                {faqItems.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl border border-white/[0.07] bg-white/[0.04] overflow-hidden"
                    >
                        <button
                            onClick={() => setOpen(open === item.id ? null : item.id)}
                            className="w-full flex items-center justify-between px-5 py-4 text-left"
                            aria-expanded={open === item.id}
                        >
                            <span className="text-sm font-semibold text-white/90">
                                {item.question}
                            </span>
                            <span
                                className={`ml-3 shrink-0 text-[#8b5cf6] text-lg transition-transform duration-200 ${open === item.id ? "rotate-45" : ""
                                    }`}
                            >
                                +
                            </span>
                        </button>
                        {open === item.id && (
                            <div className="px-5 pb-5">
                                <p className="text-sm text-white/55 leading-relaxed">
                                    {item.answer}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

// ─── StatBadge ────────────────────────────────────────────────────────────────
function StatBadge({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col items-center gap-0.5">
            <span className="font-display text-2xl font-black text-gradient-neon">
                {value}
            </span>
            <span className="text-xs text-white/45 font-medium">{label}</span>
        </div>
    );
}

// ─── Main Page Component ──────────────────────────────────────────────────────
export default function InstagramBioForBoysPage() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredCategories =
        activeFilter === "all"
            ? allCategories
            : allCategories.filter((c) => c.id === activeFilter);

    return (
        <>
            <Head>
                <title>{pageMetadata.title}</title>
                <meta name="description" content={pageMetadata.description} />
                <link rel="canonical" href={pageMetadata.canonical} />
                <meta property="og:title" content={pageMetadata.title} />
                <meta property="og:description" content={pageMetadata.description} />
                <meta property="og:url" content={pageMetadata.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={pageMetadata.ogImage} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageMetadata.title} />
                <meta name="twitter:description" content={pageMetadata.description} />
                <meta name="robots" content="index, follow" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                />
            </Head>

            {/* ── ambient background glows ── */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-[#ff4fd8]/8 blur-[120px]" />
                <div className="absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-[#8b5cf6]/10 blur-[100px]" />
                <div className="absolute bottom-1/4 -left-20 h-[400px] w-[400px] rounded-full bg-[#06b6d4]/8 blur-[100px]" />
            </div>

            <div className="min-h-screen bg-[#0a0a0a]">


                <main id="main-content">
                    <div className="mx-auto max-w-5xl px-4">

                        {/* ── HERO ── */}
                        <section
                            aria-label="Hero section"
                            className="relative pt-12 pb-10 text-center"
                        >
                            {/* badge */}
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff4fd8]/25 bg-[#ff4fd8]/8 px-4 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4fd8] animate-pulse" />
                                <span className="text-xs font-semibold text-[#ff4fd8] tracking-wide uppercase">
                                    {heroContent.badge}
                                </span>
                            </div>

                            {/* H1 — primary keyword */}
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-4">
                                <span className="text-gradient-neon">Instagram Bio</span>
                                <br />
                                <span className="text-white">for Boys</span>
                            </h1>

                            <p className="mx-auto max-w-xl text-base text-white/55 leading-relaxed mb-8">
                                {heroContent.subheading}
                            </p>

                            {/* Stats row */}
                            <div className="mx-auto mb-8 flex max-w-xs items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.04] px-6 py-4 backdrop-blur-sm">
                                {heroContent.stats.map((s) => (
                                    <StatBadge key={s.label} value={s.value} label={s.label} />
                                ))}
                            </div>

                            {/* CTA buttons */}
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                <a
                                    href="#bios"
                                    className="rounded-2xl bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(255,79,216,0.35)] hover:shadow-[0_0_40px_rgba(255,79,216,0.5)] hover:scale-[1.02] transition-all duration-200"
                                >
                                    Browse All Bios →
                                </a>
                                <a
                                    href="#attitude"
                                    className="rounded-2xl border border-white/[0.12] bg-white/[0.05] px-6 py-3 text-sm font-bold text-white/80 hover:bg-white/[0.09] hover:text-white transition-all duration-200"
                                >
                                    🔥 Attitude Bios
                                </a>
                            </div>
                        </section>

                        {/* ── SEO INTRO (text for crawlers + users) ── */}
                        <section
                            aria-label="About this collection"
                            className="mb-12 rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-8"
                        >
                            <h2 className="font-display text-xl font-bold text-white mb-3">
                                {seoIntro.heading}
                            </h2>
                            {seoIntro.paragraphs.map((para, i) => (
                                <p key={i} className={`text-sm text-white/55 leading-relaxed ${i < seoIntro.paragraphs.length - 1 ? "mb-3" : ""}`}>
                                    {para}
                                </p>
                            ))}
                        </section>

                        {/* ── BIOS SECTION ── */}
                        <section id="bios" aria-label="Bio collection" className="scroll-mt-20">
                            {/* Sticky filter bar */}
                            <div className="sticky top-[57px] z-30 -mx-4 px-4 py-3 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/[0.05] mb-8">
                                <FilterTabs active={activeFilter} onChange={setActiveFilter} />
                            </div>

                            {/* Categories */}
                            <div className="flex flex-col gap-12">
                                {filteredCategories.map((cat) => (
                                    <CategorySection key={cat.id} category={cat} />
                                ))}
                            </div>
                        </section>

                        {/* ── TIPS SECTION ── */}
                        <section aria-labelledby="tips-heading" className="mt-16">
                            <h2
                                id="tips-heading"
                                className="font-display text-2xl font-bold text-white mb-2"
                            >
                                {seoTips.heading}
                            </h2>
                            <p className="text-sm text-white/45 mb-6">
                                Not sure which bio for Instagram for boys fits you? Use these tips to narrow it down fast.
                            </p>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {seoTips.tips.map((tip) => (
                                    <div
                                        key={tip.title}
                                        className="group rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.07]"
                                    >
                                        <div className="mb-2 text-2xl">{tip.icon}</div>
                                        <h3 className="font-semibold text-white mb-1.5 text-sm">{tip.title}</h3>
                                        <p className="text-xs text-white/50 leading-relaxed">{tip.body}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* ── FAQ ── */}
                        <FAQ />

                        {/* ── RELATED LINKS (internal linking) ── */}
                        <section aria-labelledby="related-heading" className="mt-16 mb-12">
                            <h2 id="related-heading" className="font-display text-xl font-bold text-white mb-5">
                                More Bio Collections
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {[
                                    { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "👸" },
                                    { href: "/bios/instagram-bio-for-boys-attitude", label: "Attitude Bio for Boys", emoji: "⚡" },
                                    { href: "/bios/instagram-bio-for-girls-attitude", label: "Attitude Bio for Girls", emoji: "👑" },
                                    { href: "/bios/swag-attitude-bio-for-instagram-for-girl", label: "Swag Attitude Bio for Girls", emoji: "👑" },
                                    { href: "/bios/instagram-bio-shayari-hindi", label: "Instagram Bio Shayari Hindi", emoji: "📜" },
                                    { href: "/bios/quotes-in-hindi-for-instagram-bio", label: "Quotes in Hindi for Instagram Bio", emoji: "✨" },
                                ].map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4 text-xs font-semibold text-white/70 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.12] transition-all duration-200"
                                    >
                                        <span className="mr-2">{link.emoji}</span>
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </section>

                    </div>
                </main>


            </div>
        </>
    );
}