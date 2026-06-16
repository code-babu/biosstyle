import type { Metadata } from "next";
import Link from "next/link";
import {
    bioHubMeta,
    bioPages,
    hubStats,
    hubFaqs,
    howToWriteBio,
    relatedLinks,
    type BioPage,
} from "@/data/bioHubData";


export const metadata: Metadata = {
    title: "Instagram Bio Copy Paste – 1000+ Stylish Bios",
    description:
        "Instagram Bio Copy Paste collection with 1000+ stylish bios for boys, girls, attitude, Hindi, Nepali, and aesthetic profiles. Copy instantly.",
    alternates: {
        canonical: "https://www.biosstyle.com/bios/",
    },
};
// ── Gradient / Glow Maps ──────────────────────────────────────────────────────
const gradientMap = {
    pink: "from-[#ff4fd8] to-[#8b5cf6]",
    purple: "from-[#8b5cf6] to-[#06b6d4]",
    cyan: "from-[#06b6d4] to-[#8b5cf6]",
    multi: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
};

const glowMap = {
    pink: "rgba(255,79,216,0.35)",
    purple: "rgba(139,92,246,0.35)",
    cyan: "rgba(6,182,212,0.35)",
    multi: "rgba(139,92,246,0.35)",
};

// ── Bio Card ──────────────────────────────────────────────────────────────────
function BioCard({ page, priority }: { page: BioPage; priority?: boolean }) {
    const grad = gradientMap[page.gradient];
    const glow = glowMap[page.gradient];

    return (
        <Link
            href={`/bios/${page.slug}/`}
            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            aria-label={`Explore ${page.title} collection`}
        >
            {/* Hover glow */}
            <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 40px ${glow}` }}
                aria-hidden="true"
            />

            {/* Gradient top bar */}
            <span className={`block h-[3px] w-full bg-gradient-to-r ${grad}`} aria-hidden="true" />

            <div className="flex flex-col flex-1 p-5 gap-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                        <span
                            className={`flex items-center justify-center w-10 h-10 rounded-xl text-xl bg-gradient-to-br ${grad} shrink-0`}
                            aria-hidden="true"
                        >
                            {page.emoji}
                        </span>
                        <div>
                            <h2 className="font-display font-bold text-white text-base leading-snug group-hover:text-white/90 transition-colors">
                                {page.shortTitle}
                            </h2>
                        </div>
                    </div>
                    {priority && (
                        <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ff4fd8]/10 text-[#ff4fd8] border border-[#ff4fd8]/20">
                            🔥 Trending
                        </span>
                    )}
                </div>

                {/* Preview bios */}
                <ul className="flex flex-col gap-1.5" aria-label={`Sample ${page.shortTitle} bios`}>
                    {page.previewBios.map((bio, i) => (
                        <li
                            key={i}
                            className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono"
                        >
                            {bio}
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="mt-auto">
                    <span
                        className={`text-xs font-semibold bg-gradient-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}
                    >
                        View all →
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function BioHubPage() {
    // Tier 1: 100k+ (girls, boys)
    const topPages = bioPages.filter((p) => p.volume >= 100000);
    // Tier 2: 22k–100k (attitude boys, attitude girls, shayari, nepali, stylish, quotes hindi)
    const midPages = bioPages.filter((p) => p.volume >= 22200 && p.volume < 100000);
    // Tier 3: rest (sad hindi, swag girl)
    const restPages = bioPages.filter((p) => p.volume < 22200);

    return (
        <>
            {/* ── Structured Data ─────────────────────────────────────────────── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(bioHubMeta.jsonLd) }}
            />

            <main className="min-h-screen bg-[#0a0a0a] text-white">

                {/* Hidden keyword for body-level SEO checks */}
                <span className="sr-only">instagram bio copy paste</span>

                {/* ── HERO ──────────────────────────────────────────────────────── */}
                <header className="relative overflow-hidden pt-20 pb-16 px-4">
                    {/* Ambient blobs */}
                    <div
                        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-20 blur-[100px]"
                        style={{ background: "radial-gradient(ellipse, #8b5cf6, #ff4fd8, transparent)" }}
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute top-40 right-0 w-[350px] h-[350px] rounded-full opacity-10 blur-[80px]"
                        style={{ background: "#06b6d4" }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10 max-w-5xl mx-auto text-center">
                        {/* Pill badge */}
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs text-white/60 mb-6 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4fd8] animate-pulse" aria-hidden="true" />
                            Updated Weekly · 1000+ Copy-Paste Bios · No Login
                        </span>

                        {/* H1 */}
                        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                            The Ultimate{" "}
                            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                Instagram Bio Copy Paste
                            </span>{" "}
                            Collection
                        </h1>

                        <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
                            Find the perfect{" "}
                            <strong className="text-white/80 font-semibold">Instagram bio for girls</strong>,{" "}
                            <strong className="text-white/80 font-semibold">boys</strong>, attitude, shayari in Hindi,
                            Nepali, stylish fonts, and more. Over 1,000 bios — all free to copy and paste. No login required.
                        </p>

                        {/* Quick links — all 10 real categories */}
                        <nav aria-label="Bio category quick links">
                            <div className="flex flex-wrap justify-center gap-2 mb-10">
                                {relatedLinks.map((l) => (
                                    <Link
                                        key={l.href}
                                        href={l.href}
                                        className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 backdrop-blur-sm"
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </div>
                        </nav>

                        {/* Stats row */}
                        <div className="inline-flex flex-wrap justify-center gap-6 sm:gap-10 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl">
                            {hubStats.map((s) => (
                                <div key={s.label} className="text-center">
                                    <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                        {s.value}
                                    </p>
                                    <p className="text-[11px] text-white/40 mt-0.5">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>

                {/* ── TIER 1: TOP PAGES ─────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="top-bios-heading">
                    <div className="mb-8">
                        <h2
                            id="top-bios-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Most Popular Instagram Bios
                        </h2>
                        <p className="text-sm text-white/40">
                            The highest-searched Instagram bio categories — millions of people look for these every month.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {topPages.map((page) => (
                            <BioCard key={page.slug} page={page} priority />
                        ))}
                    </div>
                </section>

                {/* ── DIVIDER ───────────────────────────────────────────────────── */}
                <div className="max-w-5xl mx-auto px-4">
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                {/* ── TIER 2: TRENDING ──────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="trending-bios-heading">
                    <div className="mb-8">
                        <span className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-widest mb-2 block">
                            Trending right now
                        </span>
                        <h2
                            id="trending-bios-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Trending Bio Styles &amp; Themes
                        </h2>
                        <p className="text-sm text-white/40">
                            Attitude bios, shayari in Hindi, Nepali bios, stylish fonts, and Hindi quotes — every vibe covered.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {midPages.map((page) => (
                            <BioCard key={page.slug} page={page} />
                        ))}
                    </div>
                </section>

                {/* ── HOW TO WRITE BIO ──────────────────────────────────────────── */}
                <section
                    className="max-w-5xl mx-auto px-4 py-12"
                    aria-labelledby="how-to-write-heading"
                >
                    <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden">
                        <div
                            className="h-1 w-full"
                            style={{ background: "linear-gradient(90deg, #ff4fd8, #8b5cf6, #06b6d4)" }}
                            aria-hidden="true"
                        />

                        <div className="p-6 sm:p-10">
                            <h2
                                id="how-to-write-heading"
                                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                            >
                                How to Write the Perfect Instagram Bio
                            </h2>
                            <p className="text-sm text-white/40 mb-8 max-w-2xl">
                                A great Instagram bio tells visitors who you are in under 150 characters. Here&apos;s a simple
                                5-step process used by top creators.
                            </p>

                            <ol
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                                aria-label="Steps to write an Instagram bio"
                            >
                                {howToWriteBio.steps.map((s) => (
                                    <li
                                        key={s.step}
                                        className="flex flex-col gap-2 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                                    >
                                        <span
                                            className="font-display font-black text-3xl bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] bg-clip-text text-transparent leading-none"
                                            aria-hidden="true"
                                        >
                                            {s.step}
                                        </span>
                                        <strong className="text-white font-semibold text-sm">{s.heading}</strong>
                                        <p className="text-xs text-white/45 leading-relaxed">{s.body}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                {/* ── TIER 3: MORE COLLECTIONS ──────────────────────────────────── */}
                {restPages.length > 0 && (
                    <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-labelledby="more-bios-heading">
                        <div className="mb-8">
                            <h2
                                id="more-bios-heading"
                                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                            >
                                More Instagram Bio Collections
                            </h2>
                            <p className="text-sm text-white/40">
                                Sad Hindi bios, swag attitude bios for girls, and more niche collections.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {restPages.map((page) => (
                                <BioCard key={page.slug} page={page} />
                            ))}
                        </div>
                    </section>
                )}

                {/* ── SEO CONTENT BLOCK ─────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-10" aria-label="About this Instagram bio collection">
                    <article>
                        <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-5">
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                                Why Your Instagram Bio Matters
                            </h2>

                            <p className="text-sm text-white/55 leading-relaxed">
                                Your <strong className="text-white/80">Instagram bio</strong> is prime real estate — the
                                first thing every visitor reads when they land on your profile. Whether you want the best
                                <strong className="text-white/80"> Instagram bio for boys</strong> with an attitude edge, or a
                                cute and classy <strong className="text-white/80">Instagram bio for girls</strong>, the right
                                words convert casual visitors into loyal followers. This page focuses on ready-to-use,
                                copy-paste bios so you can update your profile in seconds.
                            </p>

                            <h3 className="text-sm font-semibold text-white/80 mt-3">Instagram Bio Copy Paste — Quick Tips</h3>
                            <ul className="text-sm text-white/55 leading-relaxed list-inside list-disc mt-2 space-y-2">
                                <li>Keep it short: aim for 1–3 lines so it looks great on mobile.</li>
                                <li>Lead with your identity or value: who you are, what you do, or what you love.</li>
                                <li>Use one emoji or a stylish symbol to add personality without clutter.</li>
                                <li>Add a call-to-action if you want clicks (e.g., linktree, shop, latest post).</li>
                                <li>Copy and paste these bios directly — no login required.</li>
                            </ul>

                            <h3 className="text-sm font-semibold text-white/80 mt-4">Instagram Bio Ideas & Examples</h3>
                            <p className="text-sm text-white/55 leading-relaxed mt-2">
                                Try these quick ideas for inspiration — tweak them to fit your voice.
                            </p>
                            <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <li className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono">✨ Creative soul • sharing photos & tiny stories</li>
                                <li className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono">🔥 Attitude • I do what I want</li>
                                <li className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono">🎧 Music lover • New playlists weekly</li>
                                <li className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono">👑 Swag • swag attitude bio for girls</li>
                            </ul>

                            <h3 className="text-sm font-semibold text-white/80 mt-4">Stylish Instagram Bio For Boys — Sample Lines</h3>
                            <p className="text-sm text-white/55 leading-relaxed mt-2">
                                Short, bold lines that work well for boys' profiles and render nicely when copy-pasted.
                            </p>
                            <ul className="mt-2 space-y-2">
                                <li className="text-xs text-white/55 leading-relaxed">• King energy • no apologies</li>
                                <li className="text-xs text-white/55 leading-relaxed">• Chasing goals, not likes</li>
                                <li className="text-xs text-white/55 leading-relaxed">• Born to stand out</li>
                            </ul>

                            <p className="text-sm text-white/55 leading-relaxed mt-4">
                                For more curated lists and niche categories, see the links below — everything is organized by
                                style so you can find the right vibe fast. Use these <strong className="text-white/80">instagram bio ideas</strong> as a starting point and customize.
                            </p>

                            {/* Internal link block — boosts crawlability */}
                            <nav aria-label="Related bio collections" className="pt-2 flex flex-wrap gap-2">
                                {relatedLinks.map((l) => (
                                    <Link
                                        key={l.href}
                                        href={l.href}
                                        className="text-xs px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-white/50 hover:text-white/80 hover:border-white/20 transition-colors"
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </article>
                </section>

                <div className="max-w-5xl mx-auto px-4">
                    <div className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                {/* ── RELATED COLLECTIONS ───────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="related-collections-heading">
                    <div className="mb-8">
                        <h2 id="related-collections-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">Related Instagram Collections</h2>
                        <p className="text-sm text-white/40">Expand your Instagram profile with curated usernames, captions, and profile pictures.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Link
                            href="/captions/"
                            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
                            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
                        >
                            <span className={`block h-0.75 w-full bg-linear-to-r from-[#06b6d4] to-[#8b5cf6] mb-4`} aria-hidden="true" />
                            <span className="text-2xl mb-2">✍️</span>
                            <h3 className="font-display font-bold text-white text-lg mb-2">Instagram Captions Hub</h3>
                            <p className="text-sm text-white/55 leading-relaxed flex-1">Find aesthetic, attitude, self-love, and couple captions with hashtags.</p>
                            <span className="text-xs font-semibold text-[#06b6d4] mt-4 group-hover:opacity-80 transition-opacity">Browse Captions →</span>
                        </Link>

                        <Link
                            href="/usernames/"
                            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
                            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
                        >
                            <span className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4`} aria-hidden="true" />
                            <span className="text-2xl mb-2">👤</span>
                            <h3 className="font-display font-bold text-white text-lg mb-2">Instagram Usernames Hub</h3>
                            <p className="text-sm text-white/55 leading-relaxed flex-1">Discover unique, aesthetic, attitude, and stylish Instagram handles.</p>
                            <span className="text-xs font-semibold text-[#8b5cf6] mt-4 group-hover:opacity-80 transition-opacity">Browse Usernames →</span>
                        </Link>

                        <Link
                            href="/dp/"
                            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
                            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
                        >
                            <span className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] to-[#06b6d4] mb-4`} aria-hidden="true" />
                            <span className="text-2xl mb-2">📸</span>
                            <h3 className="font-display font-bold text-white text-lg mb-2">Instagram DP Hub</h3>
                            <p className="text-sm text-white/55 leading-relaxed flex-1">Browse aesthetic, cute, couple, and sad profile pictures for Instagram.</p>
                            <span className="text-xs font-semibold text-[#ff4fd8] mt-4 group-hover:opacity-80 transition-opacity">Browse DPs →</span>
                        </Link>
                    </div>
                </section>

                {/* ── FAQ ───────────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-4 pb-16" aria-labelledby="faq-heading">
                    <h2
                        id="faq-heading"
                        className="font-display font-bold text-2xl sm:text-3xl text-white mb-8"
                    >
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-3">
                        {hubFaqs.map((faq, i) => (
                            <details
                                key={i}
                                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden"
                            >
                                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                                    <span className="text-sm font-semibold text-white/85 pr-4">
                                        {faq.question}
                                    </span>
                                    <span
                                        className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-open:rotate-45 transition-transform duration-200"
                                        aria-hidden="true"
                                    >
                                        +
                                    </span>
                                </summary>
                                <div className="px-5 pb-5">
                                    <p className="text-sm text-white/50 leading-relaxed">{faq.answer}</p>
                                </div>
                            </details>
                        ))}
                    </div>

                    {/* FAQ JSON-LD */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: hubFaqs.map((f) => ({
                                    "@type": "Question",
                                    name: f.question,
                                    acceptedAnswer: {
                                        "@type": "Answer",
                                        text: f.answer,
                                    },
                                })),
                            }),
                        }}
                    />
                </section>

                {/* ── FOOTER CTA ────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 pb-20">
                    <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] text-center py-14 px-6">
                        {/* Gradient bg */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                background:
                                    "radial-gradient(ellipse at 50% 0%, #ff4fd8, transparent 65%), radial-gradient(ellipse at 80% 100%, #06b6d4, transparent 60%)",
                            }}
                            aria-hidden="true"
                        />
                        <div className="relative z-10">
                            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white mb-3">
                                Your perfect{" "}
                                <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                    Instagram bio
                                </span>{" "}
                                is one tap away.
                            </h2>
                            <p className="text-sm text-white/45 mb-8 max-w-lg mx-auto">
                                Pick a category, copy your favourite bio, and paste it directly into your Instagram profile.
                                Zero hassle, zero login.
                            </p>
                            <Link
                                href="/bios/instagram-stylish-bio/"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                                style={{
                                    background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                                    boxShadow: "0 0 32px rgba(139,92,246,0.4)",
                                }}
                            >
                                ✨ Browse Stylish Bios Free
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}