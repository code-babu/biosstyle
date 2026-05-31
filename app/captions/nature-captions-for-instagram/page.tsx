"use client";

import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    META,
    CAPTION_CATEGORIES,
    FAQ,
    RELATED_CATEGORIES,
    RELATED_BIOS,
    type NatureCaptionCategory,
} from "@/data/nature-captions-data";

function cn(...classes: (string | undefined | false | null)[]) {
    return classes.filter(Boolean).join(" ");
}

// ── Copy button ──────────────────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button
            onClick={() => {
                navigator.clipboard.writeText(text);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
            }}
            aria-label="Copy caption"
            className={cn(
                "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100",
                copied
                    ? "bg-green-500/20 text-green-400"
                    : "bg-white/5 hover:bg-white/10 text-white/40 hover:text-white"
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

// ── Caption card ─────────────────────────────────────────────────────────────
function CaptionCard({ text }: { text: string }) {
    return (
        <div className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-white/[0.13] transition-all duration-200 break-inside-avoid mb-3">
            <p className="flex-1 text-sm leading-relaxed text-white/75 group-hover:text-white transition-colors">{text}</p>
            <CopyButton text={text} />
        </div>
    );
}

// ── Category section ──────────────────────────────────────────────────────────
function CategorySection({ cat }: { cat: NatureCaptionCategory }) {
    const [expanded, setExpanded] = useState(false);
    const shown = expanded ? cat.captions : cat.captions.slice(0, 8);

    return (
        <section id={cat.slug} className="scroll-mt-24">
            <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl mt-0.5">{cat.emoji}</span>
                <div>
                    <h2 className="font-display text-xl font-bold text-white">{cat.label}</h2>
                    <p className="text-sm text-white/45 mt-0.5 leading-snug">{cat.description}</p>
                </div>
            </div>

            <div className="masonry-3">
                {shown.map((c, i) => <CaptionCard key={i} text={c} />)}
            </div>

            {cat.captions.length > 8 && (
                <button
                    onClick={() => setExpanded((e) => !e)}
                    className="mt-2 text-sm font-medium transition-colors"
                    style={{ color: expanded ? "#06b6d4" : "#8b5cf6" }}
                >
                    {expanded ? "Show less ↑" : `Show all ${cat.captions.length} captions ↓`}
                </button>
            )}

            <hr className="mt-8 mb-8 border-white/[0.06]" />
        </section>
    );
}

// ── FAQ item ──────────────────────────────────────────────────────────────────
function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="border border-white/[0.08] rounded-2xl overflow-hidden">
            <button
                onClick={() => setOpen((o) => !o)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/[0.03] transition-colors"
            >
                <span className="text-sm font-semibold text-white">{q}</span>
                <svg
                    className={cn("w-4 h-4 flex-shrink-0 transition-transform duration-300", open && "rotate-180")}
                    style={{ color: "#8b5cf6" }}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {open && (
                <div className="px-5 pb-5">
                    <p className="text-sm text-white/60 leading-relaxed">{a}</p>
                </div>
            )}
        </div>
    );
}

// ── Pill link ─────────────────────────────────────────────────────────────────
function Pill({ href, label, emoji }: { href: string; label: string; emoji: string }) {
    return (
        <Link
            href={href}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.18] text-sm text-white/65 hover:text-white transition-all duration-200 font-medium"
        >
            <span>{emoji}</span><span>{label}</span>
        </Link>
    );
}

// ── Stats bar ─────────────────────────────────────────────────────────────────
const STATS = [
    { value: `${CAPTION_CATEGORIES.reduce((a, c) => a + c.captions.length, 0)}+`, label: "Unique captions" },
    { value: `${CAPTION_CATEGORIES.length}`, label: "Categories" },
    { value: "2026", label: "Updated" },
    { value: "Free", label: "Copy instantly" },
];

// ── Page ──────────────────────────────────────────────────────────────────────
export default function NatureCaptionsPage() {
    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState<string | null>(null);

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

    const totalCaptions = CAPTION_CATEGORIES.reduce((a, c) => a + c.captions.length, 0);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: META.title,
        description: META.description,
        url: META.canonical,
        publisher: { "@type": "Organization", name: "BiosStyle", url: "https://biosstyle.com" },
        breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://biosstyle.com" },
                { "@type": "ListItem", position: 2, name: "Captions", item: "https://biosstyle.com/captions" },
                { "@type": "ListItem", position: 3, name: "Nature Captions", item: META.canonical },
            ],
        },
        mainEntity: {
            "@type": "ItemList",
            name: "Nature Captions for Instagram",
            numberOfItems: totalCaptions,
            itemListElement: CAPTION_CATEGORIES.flatMap((cat, ci) =>
                cat.captions.slice(0, 3).map((caption, i) => ({
                    "@type": "ListItem",
                    position: ci * 3 + i + 1,
                    name: caption,
                }))
            ),
        },
        hasPart: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    return (
        <>
            <Head>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
                <link rel="canonical" href={META.canonical} />
                <meta name="keywords" content={META.keywords.join(", ")} />
                <meta property="og:title" content={META.title} />
                <meta property="og:description" content={META.description} />
                <meta property="og:url" content={META.canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BiosStyle" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={META.title} />
                <meta name="twitter:description" content={META.description} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <div
                className="min-h-screen"
                style={{
                    background: "#0a0a0a",
                    backgroundImage:
                        "radial-gradient(circle at 15% 10%, rgba(6,182,212,0.08) 0%, transparent 45%), radial-gradient(circle at 85% 15%, rgba(139,92,246,0.07) 0%, transparent 45%), radial-gradient(circle at 50% 85%, rgba(255,79,216,0.05) 0%, transparent 50%)",
                }}
            >
                {/* ── breadcrumb ──────────────────────────────────────── */}
                <nav className="max-w-5xl mx-auto px-4 pt-6">
                    <ol className="flex items-center gap-2 text-xs text-white/35">
                        <li><Link href="/" className="hover:text-white/60 transition-colors">Home</Link></li>
                        <li>/</li>
                        <li><Link href="/captions" className="hover:text-white/60 transition-colors">Captions</Link></li>
                        <li>/</li>
                        <li className="text-white/55">Nature Captions</li>
                    </ol>
                </nav>

                {/* ── HERO ────────────────────────────────────────────── */}
                <header className="max-w-5xl mx-auto px-4 pt-10 pb-10 text-center">
                    {/* badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs text-white/55 mb-6 font-medium"
                        style={{ background: "rgba(6,182,212,0.08)", borderColor: "rgba(6,182,212,0.2)" }}>
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: "#06b6d4" }} />
                        {totalCaptions}+ nature captions · Updated 2026
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                        <span className="text-gradient-neon">Nature Captions</span>
                        <br />
                        <span className="text-white">for Instagram</span>
                    </h1>

                    <p className="text-base sm:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed mb-8">
                        The most complete collection of <strong className="text-white/75 font-semibold">nature captions for Instagram</strong> —
                        short, one-word, love, beauty, photography, waterfall, river, trekking,
                        for girls, for boys, in Hindi, Marathi &amp; more. Every vibe. Just copy and post.
                    </p>



                    {/* stats row */}
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
                        {STATS.map((s) => (
                            <div key={s.label} className="text-center">
                                <p className="font-display text-2xl font-bold text-gradient-neon">{s.value}</p>
                                <p className="text-xs text-white/40 mt-0.5">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </header>

                {/* ── CATEGORY TABS ───────────────────────────────────── */}
                {!search && (
                    <div className="max-w-5xl mx-auto px-4 mb-8 overflow-x-auto scrollbar-hide">
                        <div className="flex gap-2 pb-2 min-w-max">
                            <button
                                onClick={() => setActiveTab(null)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                                    activeTab === null
                                        ? "text-white"
                                        : "text-white/45 hover:text-white"
                                )}
                                style={
                                    activeTab === null
                                        ? { background: "rgba(6,182,212,0.15)", borderColor: "rgba(6,182,212,0.4)" }
                                        : { background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }
                                }
                            >
                                All
                            </button>
                            {CAPTION_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id === activeTab ? null : cat.id)}
                                    className={cn(
                                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border whitespace-nowrap",
                                        activeTab === cat.id ? "text-white" : "text-white/45 hover:text-white"
                                    )}
                                    style={
                                        activeTab === cat.id
                                            ? { background: "rgba(6,182,212,0.15)", borderColor: "rgba(6,182,212,0.4)" }
                                            : { background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }
                                    }
                                >
                                    {cat.emoji} {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── MAIN ────────────────────────────────────────────── */}
                <main className="max-w-5xl mx-auto px-4 pb-20">

                    {/* SEO intro */}
                    {!search && !activeTab && (
                        <div className="glass rounded-2xl p-6 mb-10">
                            <p className="text-sm text-white/55 leading-7">
                                Whether you're posting a misty forest shot, a glowing sunset, a cascading waterfall, or a green hiking trail,
                                the right <strong className="text-white/75">caption for Instagram nature posts</strong> transforms a good photo into a memorable one.
                                This collection covers every angle: <strong className="text-white/75">short nature captions</strong> for minimal posts,
                                one-word captions for editorial looks, <strong className="text-white/75">nature love captions</strong> for heartfelt moments,
                                <strong className="text-white/75"> nature captions for girls</strong>, captions for boys,
                                <strong className="text-white/75"> nature photography captions</strong>, waterfall captions, river captions,
                                trekking captions, funny captions, and regional captions in <strong className="text-white/75">Hindi and Marathi</strong>.
                                Hover any caption to copy it instantly.
                            </p>
                        </div>
                    )}

                    {/* empty search state */}
                    {search && filtered.length === 0 && (
                        <div className="text-center py-20 text-white/35">
                            <p className="text-4xl mb-3">🌿</p>
                            <p className="font-display text-xl">No captions found for "<span className="text-white/55">{search}</span>"</p>
                            <button onClick={() => setSearch("")} className="mt-4 text-sm transition-colors" style={{ color: "#06b6d4" }}>
                                Clear search
                            </button>
                        </div>
                    )}

                    {/* sections */}
                    <div className="space-y-2">
                        {filtered.map((cat) => (
                            <CategorySection key={cat.id} cat={cat} />
                        ))}
                    </div>

                    {/* ── SEO prose block ──────────────────────────────── */}
                    {!search && !activeTab && (
                        <article
                            className="rounded-2xl p-6 mb-12 space-y-5 text-sm text-white/55 leading-7"
                            style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}
                        >
                            <h2 className="font-display text-lg font-bold text-white">How to Pick the Best Nature Caption for Instagram</h2>
                            <p>
                                The right <strong className="text-white/80">nature caption for Instagram</strong> amplifies what the image already says.
                                Here's how to choose:
                            </p>
                            <ul className="list-disc list-inside space-y-1.5">
                                <li><strong className="text-white/75">Match the energy.</strong> A serene misty forest calls for something quiet like "Stillness." A dramatic mountain summit deserves "The best view comes after the hardest climb."</li>
                                <li><strong className="text-white/75">Short captions win on Reels.</strong> When in doubt, use a one-word or two-word caption — it keeps the viewer's eye on the video.</li>
                                <li><strong className="text-white/75">For photography posts, add context.</strong> Nature photography captions that describe what you felt behind the lens perform better than pure quotes.</li>
                                <li><strong className="text-white/75">Regional language captions stand out.</strong> Hindi and Marathi nature captions get significantly more engagement from Indian audiences who connect better in their mother tongue.</li>
                                <li><strong className="text-white/75">Pair with the right hashtags.</strong> Use 5–10 niche hashtags like #naturelover, #intothewild, #earthpix, #natgeo, or #indiahikes alongside your caption.</li>
                            </ul>

                            <h3 className="font-display text-base font-bold text-white">Nature Captions by Photo Type</h3>
                            <p>
                                Use <strong className="text-white/80">waterfall captions</strong> for flowing water shots,{" "}
                                <strong className="text-white/80">river captions</strong> for serene riverside moments,{" "}
                                <strong className="text-white/80">green nature captions</strong> for forest and canopy photography, and{" "}
                                <strong className="text-white/80">trekking captions</strong> for trail and summit posts.
                                For golden hour and sunset nature shots, the beauty of nature captions section has the most lyrical options.
                            </p>

                            <h3 className="font-display text-base font-bold text-white">Unique Nature Captions That Rank &amp; Resonate</h3>
                            <p>
                                The most shared <strong className="text-white/80">nature captions for Instagram</strong> aren't generic quotes —
                                they're specific observations that make someone feel seen. Combine one of these captions with a detail from your photo:
                                the exact hill you climbed, the name of the waterfall, the time of day.
                                That specificity is what separates <strong className="text-white/80">unique nature captions</strong> from the rest.
                            </p>

                            <h3 className="font-display text-base font-bold text-white">Nature Captions for Girls vs Boys</h3>
                            <p>
                                <strong className="text-white/80">Nature captions for girls</strong> often lean toward the poetic and empowered — wildflower metaphors, strength-through-softness, and free-spirited imagery.
                                <strong className="text-white/80"> Nature captions for boys</strong> tend toward the rugged and grounded — mountains, trails, rivers, and the quiet confidence of being outside.
                                Both sections above have 20 options each so you can find your exact tone.
                            </p>
                        </article>
                    )}

                    {/* ── FAQ ─────────────────────────────────────────── */}
                    {!search && !activeTab && (
                        <section className="mb-16">
                            <h2 className="font-display text-2xl font-bold text-white mb-2">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-sm text-white/40 mb-6">Everything about nature captions for Instagram — answered.</p>
                            <div className="space-y-3">
                                {FAQ.map((f, i) => (
                                    <FAQItem key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* ── Related captions ────────────────────────────── */}
                    <section className="mb-10">
                        <h2 className="font-display text-xl font-bold text-white mb-4">More Caption Collections</h2>
                        <div className="flex flex-wrap gap-2">
                            {RELATED_CATEGORIES.map((c) => <Pill key={c.href} {...c} />)}
                        </div>
                    </section>

                    {/* ── Related bios ─────────────────────────────────── */}
                    <section className="mb-12">
                        <h2 className="font-display text-xl font-bold text-white mb-4">Instagram Bio Collections</h2>
                        <div className="flex flex-wrap gap-2">
                            {RELATED_BIOS.map((b) => <Pill key={b.href} {...b} />)}
                        </div>
                    </section>

                    {/* ── CTA ─────────────────────────────────────────── */}
                    <div
                        className="neon-border rounded-3xl p-8 text-center"
                        style={{ background: "rgba(6,182,212,0.05)" }}
                    >
                        <p className="text-3xl mb-3">🌿</p>
                        <h3 className="font-display text-2xl font-bold text-white mb-2">Found your caption?</h3>
                        <p className="text-sm text-white/45 mb-6">
                            Hover any caption above and hit the copy icon. Paste straight into Instagram. Done.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Link
                                href="/captions/aesthetic-captions-for-instagram"
                                className="px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all"
                                style={{ background: "rgba(6,182,212,0.18)", border: "1px solid rgba(6,182,212,0.35)" }}
                            >
                                Aesthetic Captions →
                            </Link>
                            <Link
                                href="/captions/self-love-captions-for-instagram"
                                className="px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all"
                                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                            >
                                Self Love Captions →
                            </Link>
                            <Link
                                href="/captions/instagram-captions-for-couples"
                                className="px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all"
                                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                            >
                                Couple Captions →
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}