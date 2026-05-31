"use client";

import { useState, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    META,
    CAPTION_CATEGORIES,
    FAQ,
    RELATED_CATEGORIES,
    RELATED_BIOS,
    type CaptionCategory,
} from "@/data/couple-captions-data";

// ─── tiny util ───────────────────────────────────────────────────────────────
function cn(...classes: (string | undefined | false | null)[]) {
    return classes.filter(Boolean).join(" ");
}

// ─── Copy button ─────────────────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    const handle = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button
            onClick={handle}
            aria-label="Copy caption"
            className={cn(
                "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200",
                "opacity-0 group-hover:opacity-100",
                copied
                    ? "bg-green-500/20 text-green-400"
                    : "bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white"
            )}
        >
            {copied ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            )}
        </button>
    );
}

// ─── Caption card ─────────────────────────────────────────────────────────────
function CaptionCard({ text }: { text: string }) {
    return (
        <div className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-200 break-inside-avoid mb-3">
            <p className="flex-1 text-sm leading-relaxed text-white/80 group-hover:text-white transition-colors">{text}</p>
            <CopyButton text={text} />
        </div>
    );
}

// ─── Category section ─────────────────────────────────────────────────────────
function CategorySection({ cat }: { cat: CaptionCategory }) {
    const [expanded, setExpanded] = useState(false);
    const shown = expanded ? cat.captions : cat.captions.slice(0, 8);

    return (
        <section id={cat.slug} className="scroll-mt-24">
            {/* header */}
            <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                    <h2 className="font-display text-xl font-bold text-white">{cat.label}</h2>
                    <p className="text-sm text-white/50 mt-0.5">{cat.description}</p>
                </div>
            </div>

            {/* masonry grid */}
            <div className="masonry-3">
                {shown.map((c, i) => (
                    <CaptionCard key={i} text={c} />
                ))}
            </div>

            {cat.captions.length > 8 && (
                <button
                    onClick={() => setExpanded((e) => !e)}
                    className="mt-2 text-sm text-neon-purple hover:text-neon-pink transition-colors font-medium"
                >
                    {expanded ? "Show less ↑" : `Show all ${cat.captions.length} captions ↓`}
                </button>
            )}

            <hr className="mt-8 mb-8 border-white/[0.06]" />
        </section>
    );
}

// ─── FAQ item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border border-white/[0.08] rounded-2xl overflow-hidden">
            <button
                onClick={() => setOpen((o) => !o)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/[0.03] transition-colors"
            >
                <span className="text-sm font-semibold text-white">{q}</span>
                <svg
                    className={cn("w-4 h-4 flex-shrink-0 text-neon-purple transition-transform duration-300", open && "rotate-180")}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {open && (
                <div className="px-5 pb-4">
                    <p className="text-sm text-white/60 leading-relaxed">{a}</p>
                </div>
            )}
        </div>
    );
}

// ─── Related link pill ────────────────────────────────────────────────────────
function RelatedPill({ href, label, emoji }: { href: string; label: string; emoji: string }) {
    return (
        <Link
            href={href}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.18] text-sm text-white/70 hover:text-white transition-all duration-200 font-medium"
        >
            <span>{emoji}</span>
            <span>{label}</span>
        </Link>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CoupleCaptionsPage() {
    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState<string | null>(null);

    // search filter
    const filtered = search.trim()
        ? CAPTION_CATEGORIES.map((cat) => ({
            ...cat,
            captions: cat.captions.filter((c) =>
                c.toLowerCase().includes(search.toLowerCase())
            ),
        })).filter((cat) => cat.captions.length > 0)
        : activeTab
            ? CAPTION_CATEGORIES.filter((c) => c.id === activeTab)
            : CAPTION_CATEGORIES;

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": META.title,
        "description": META.description,
        "url": META.canonical,
        "publisher": { "@type": "Organization", "name": "BiosStyle", "url": "https://biosstyle.com" },
        "mainEntity": {
            "@type": "ItemList",
            "name": "Couple Captions for Instagram",
            "numberOfItems": CAPTION_CATEGORIES.reduce((a, c) => a + c.captions.length, 0),
            "itemListElement": CAPTION_CATEGORIES.flatMap((cat, ci) =>
                cat.captions.slice(0, 3).map((caption, i) => ({
                    "@type": "ListItem",
                    "position": ci * 3 + i + 1,
                    "name": caption,
                }))
            ),
        },
        "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biosstyle.com" },
                { "@type": "ListItem", "position": 2, "name": "Captions", "item": "https://biosstyle.com/captions" },
                { "@type": "ListItem", "position": 3, "name": "Couple Captions", "item": META.canonical },
            ],
        },
        "hasPart": FAQ.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
    };

    return (
        <>
            <Head>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
                <link rel="canonical" href={META.canonical} />
                <meta name="keywords" content={META.keywords.join(", ")} />
                {/* OG */}
                <meta property="og:title" content={META.title} />
                <meta property="og:description" content={META.description} />
                <meta property="og:url" content={META.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={META.title} />
                <meta name="twitter:description" content={META.description} />
                {/* Structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <div className="min-h-screen bg-[#0a0a0a]" style={{ backgroundImage: "radial-gradient(circle at 20% 10%, rgba(255,79,216,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(6,182,212,0.06) 0%, transparent 45%), radial-gradient(circle at 50% 80%, rgba(139,92,246,0.07) 0%, transparent 50%)" }}>

                {/* ── breadcrumb ───────────────────────────────────────── */}
                <nav className="max-w-5xl mx-auto px-4 pt-6 pb-0">
                    <ol className="flex items-center gap-2 text-xs text-white/40">
                        <li><Link href="/" className="hover:text-white/70 transition-colors">Home</Link></li>
                        <li>/</li>
                        <li><Link href="/captions" className="hover:text-white/70 transition-colors">Captions</Link></li>
                        <li>/</li>
                        <li className="text-white/60">Couple Captions</li>
                    </ol>
                </nav>

                {/* ── HERO ─────────────────────────────────────────────── */}
                <header className="max-w-5xl mx-auto px-4 pt-12 pb-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs text-white/60 mb-6 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-pink inline-block animate-pulse" />
                        {CAPTION_CATEGORIES.reduce((a, c) => a + c.captions.length, 0)}+ captions · Updated 2026
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                        <span className="text-gradient-neon">Couple Captions</span>
                        <br />
                        <span className="text-white">for Instagram</span>
                    </h1>

                    <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
                        Find the perfect <strong className="text-white/80 font-semibold">Instagram caption for your couple photo</strong> —
                        romantic, funny, sassy, wedding, beach, travel, Hindi &amp; more.
                        Every vibe covered. Just copy and post.
                    </p>

                    {/* search */}

                </header>

                {/* ── CATEGORY TABS ─────────────────────────────────────── */}
                {!search && (
                    <div className="max-w-5xl mx-auto px-4 mb-8 overflow-x-auto scrollbar-hide">
                        <div className="flex gap-2 pb-2 min-w-max">
                            <button
                                onClick={() => setActiveTab(null)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                                    activeTab === null
                                        ? "bg-neon-purple/20 border-neon-purple/50 text-white"
                                        : "bg-white/[0.04] border-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.08]"
                                )}
                            >
                                All
                            </button>
                            {CAPTION_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id === activeTab ? null : cat.id)}
                                    className={cn(
                                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border whitespace-nowrap",
                                        activeTab === cat.id
                                            ? "bg-neon-purple/20 border-neon-purple/50 text-white"
                                            : "bg-white/[0.04] border-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.08]"
                                    )}
                                >
                                    {cat.emoji} {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── MAIN CONTENT ──────────────────────────────────────── */}
                <main className="max-w-5xl mx-auto px-4 pb-20">

                    {/* intro paragraph for SEO */}
                    {!search && !activeTab && (
                        <div className="glass rounded-2xl p-6 mb-10">
                            <p className="text-sm text-white/60 leading-7">
                                Whether you're posting a romantic date night photo, a silly candid, a beach vacation pic, or your wedding highlights, you need a caption that matches the moment.
                                This is the most complete collection of <strong className="text-white/80">couple captions for Instagram</strong> — covering short captions, funny captions, cute love captions, sassy lines, wedding captions, travel quotes, beach vibes,
                                Hindi captions, festival specials (Diwali, Navratri, Halloween, New Year), dance reels, couple goals, and more.
                                Hover any caption to copy it instantly.
                            </p>
                        </div>
                    )}

                    {/* search empty state */}
                    {search && filtered.length === 0 && (
                        <div className="text-center py-20 text-white/40">
                            <p className="text-4xl mb-3">💔</p>
                            <p className="font-display text-xl">No captions found for "<span className="text-white/60">{search}</span>"</p>
                            <button onClick={() => setSearch("")} className="mt-4 text-sm text-neon-purple hover:text-neon-pink transition-colors">Clear search</button>
                        </div>
                    )}

                    {/* caption sections */}
                    <div className="space-y-2">
                        {filtered.map((cat) => (
                            <CategorySection key={cat.id} cat={cat} />
                        ))}
                    </div>

                    {/* ── SEO content block ─────────────────────────────── */}
                    {!search && !activeTab && (
                        <article className="glass rounded-2xl p-6 mb-12 space-y-4 text-sm text-white/60 leading-7">
                            <h2 className="font-display text-lg font-bold text-white">How to Choose the Best Couple Caption for Instagram</h2>
                            <p>
                                The right <strong className="text-white/80">couple photo caption for Instagram</strong> can turn a good post into a viral one. Here's how to pick:
                            </p>
                            <ul className="list-disc list-inside space-y-1">
                                <li><strong className="text-white/75">Match the mood.</strong> A goofy candid deserves a funny caption. A golden-hour portrait deserves something romantic.</li>
                                <li><strong className="text-white/75">Keep it short when in doubt.</strong> Short couple captions like "Better together" perform strongly because they let the image speak.</li>
                                <li><strong className="text-white/75">Use emojis sparingly.</strong> One or two relevant emojis add personality without cluttering your caption.</li>
                                <li><strong className="text-white/75">Include a call to action.</strong> A question or "tag your person" at the end drives comments and saves.</li>
                                <li><strong className="text-white/75">Pair with hashtags.</strong> Use 3–8 niche hashtags like #couplegoals, #instagramcouple, or #loveofmylife alongside your caption.</li>
                            </ul>
                            <p>
                                For <strong className="text-white/80">married couple captions for Instagram</strong>, milestone posts, or wedding highlights, go for timeless lines — they age much better than trendy phrases.
                                For <strong className="text-white/80">new couple captions</strong>, something honest and a little vulnerable always resonates.
                            </p>

                            <h3 className="font-display text-base font-bold text-white pt-2">Best Couple Captions by Occasion</h3>
                            <p>
                                Different moments call for different captions. Use <strong className="text-white/80">beach couple captions</strong> for summer vacation posts,
                                <strong className="text-white/80"> couple travel captions</strong> for destination pictures,
                                <strong className="text-white/80"> couple dance captions</strong> for reels, and
                                <strong className="text-white/80"> festival captions</strong> for Diwali, Navratri, or New Year posts.
                                For Hindi-speaking couples, our <strong className="text-white/80">couple captions for Instagram in Hindi</strong> section has emotionally resonant lines that hit differently in your mother tongue.
                            </p>

                            <h3 className="font-display text-base font-bold text-white pt-2">Unique Instagram Captions for Couples</h3>
                            <p>
                                The most engaging couple captions are specific and personal. Instead of overused quotes, try combining one of our lines with a detail unique to your relationship — an inside joke, a place you both love, or the date you met.
                                That specificity is what makes <strong className="text-white/80">unique Instagram captions for couples</strong> stand out from the crowd.
                            </p>
                        </article>
                    )}

                    {/* ── FAQ ─────────────────────────────────────────────── */}
                    {!search && !activeTab && (
                        <section className="mb-16">
                            <h2 className="font-display text-2xl font-bold text-white mb-6">
                                Frequently Asked Questions
                            </h2>
                            <div className="space-y-3">
                                {FAQ.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
                            </div>
                        </section>
                    )}

                    {/* ── Internal links — Related Captions ────────────────── */}
                    <section className="mb-12">
                        <h2 className="font-display text-xl font-bold text-white mb-4">More Caption Collections</h2>
                        <div className="flex flex-wrap gap-2">
                            {RELATED_CATEGORIES.map((c) => <RelatedPill key={c.href} {...c} />)}
                        </div>
                    </section>

                    {/* ── Internal links — Bio pages ────────────────────────── */}
                    <section className="mb-12">
                        <h2 className="font-display text-xl font-bold text-white mb-4">Instagram Bio Collections</h2>
                        <div className="flex flex-wrap gap-2">
                            {RELATED_BIOS.map((b) => <RelatedPill key={b.href} {...b} />)}
                        </div>
                    </section>

                    {/* ── CTA card ─────────────────────────────────────────── */}
                    <div
                        className="neon-border rounded-3xl p-8 text-center"
                        style={{ background: "rgba(139,92,246,0.06)" }}
                    >
                        <p className="text-3xl mb-3">💕</p>
                        <h3 className="font-display text-2xl font-bold text-white mb-2">Found your perfect caption?</h3>
                        <p className="text-sm text-white/50 mb-6">
                            Hover any caption above and click the copy icon. Paste directly into Instagram. Done.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Link href="/captions/aesthetic-captions-for-instagram" className="px-5 py-2.5 rounded-full bg-neon-purple/20 border border-neon-purple/40 text-white text-sm font-medium hover:bg-neon-purple/30 transition-all">
                                Aesthetic Captions →
                            </Link>
                            <Link href="/captions/self-love-captions-for-instagram" className="px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-white text-sm font-medium hover:bg-white/[0.1] transition-all">
                                Self Love Captions →
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}